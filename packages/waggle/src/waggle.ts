import { TypedEventEmitter, serviceCapabilities, serviceDependencies } from '@libp2p/interface'
import { RateLimiter } from '@libp2p/utils'
import { equals as uint8ArrayEquals } from 'uint8arrays/equals'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { toString as uint8ArrayToString } from 'uint8arrays/to-string'
import { encodeObjectPieces } from './codec.ts'
import * as constants from './constants.ts'
import { AlreadySubscribedError, InvalidObjectIdError, InvalidTopicError, NotStartedError, NotSubscribedError } from './errors.ts'
import { ObjectStateStore } from './object-state.ts'
import { PeerStateManager } from './peer-state.ts'
import { planDissemination, planMetadataResponse } from './router.ts'
import { RandomPeerSelector } from './selector.ts'
import { DeliveryStream, SubscriptionStream } from './topic-stream.ts'
import type { CodecLimits, PiecesFrame } from './codec.ts'
import type { AdvertiseOptions, PublishOptions, PublishResult, TopicHandler, TopicOptions, Waggle, WaggleComponents, WaggleEvents, WaggleInit } from './index.ts'
import type { ObjectRecord } from './object-state.ts'
import type { PeerRecord } from './peer-state.ts'
import type { DisseminationTrigger, Fanouts, RouterHandler, RouterState, Send } from './router.ts'
import type { PeerSelector } from './selector.ts'
import type { Logger, PeerId, Startable, Stream, Connection } from '@libp2p/interface'

interface TopicEntry {
  topicId: Uint8Array
  handler: TopicHandler
  fanouts: Fanouts
  ttl?: number
}

interface PendingStep {
  objectId: Uint8Array
  triggers: Set<DisseminationTrigger>
  publishFanoutOverride?: number
  metadataFanoutOverride?: number
  resolvers: Array<(sentTo: PeerId[]) => void>
}

function topicKeyOf (topic: Uint8Array): string {
  return uint8ArrayToString(topic, 'base64')
}

function toTopicBytes (topic: Uint8Array | string): Uint8Array {
  return typeof topic === 'string' ? uint8ArrayFromString(topic) : topic
}

export class WaggleService extends TypedEventEmitter<WaggleEvents> implements Waggle, Startable {
  private readonly components: WaggleComponents
  private readonly log: Logger
  private readonly limits: CodecLimits
  private readonly firstFrameTimeout: number
  private readonly maxSubscriptions: number
  private readonly maxOutboundQueueBytes: number
  private readonly ttlSweepInterval: number
  private readonly defaultFanouts: Fanouts
  private readonly selector: PeerSelector
  private readonly peers: PeerStateManager
  private readonly objects: ObjectStateStore
  private readonly metadataRateLimiter: RateLimiter
  private readonly topics: Map<string, TopicEntry>
  private readonly pendingSteps: Map<string, Map<string, PendingStep>>
  private readonly reopenTimers: Set<ReturnType<typeof setTimeout>>
  private flushScheduled: boolean
  private sweepTimer?: ReturnType<typeof setInterval>
  private topologyId?: string
  private started: boolean

  constructor (components: WaggleComponents, init: WaggleInit = {}) {
    super()

    this.components = components
    this.log = components.logger.forComponent('libp2p:waggle')
    this.limits = {
      maxFrameSize: init.maxFrameSize ?? constants.DEFAULT_MAX_FRAME_SIZE,
      maxTopicIdLength: init.maxTopicIdLength ?? constants.DEFAULT_MAX_TOPIC_ID_LENGTH,
      maxObjectIdLength: init.maxObjectIdLength ?? constants.DEFAULT_MAX_OBJECT_ID_LENGTH,
      maxMetadataLength: init.maxMetadataLength ?? constants.DEFAULT_MAX_METADATA_LENGTH
    }
    this.firstFrameTimeout = init.firstFrameTimeout ?? constants.DEFAULT_FIRST_FRAME_TIMEOUT
    this.maxSubscriptions = init.maxSubscriptions ?? constants.DEFAULT_MAX_SUBSCRIPTIONS
    this.maxOutboundQueueBytes = init.maxOutboundQueueBytes ?? constants.DEFAULT_MAX_OUTBOUND_QUEUE_BYTES
    this.ttlSweepInterval = init.ttlSweepInterval ?? constants.DEFAULT_TTL_SWEEP_INTERVAL
    this.defaultFanouts = {
      publishFanout: init.publishFanout ?? constants.DEFAULT_PUBLISH_FANOUT,
      forwardFanout: init.forwardFanout ?? constants.DEFAULT_FORWARD_FANOUT,
      metadataFanout: init.metadataFanout ?? constants.DEFAULT_METADATA_FANOUT
    }
    this.selector = init.selector ?? new RandomPeerSelector()
    this.peers = new PeerStateManager()
    this.objects = new ObjectStateStore({
      ttl: init.objectTtl ?? constants.DEFAULT_OBJECT_TTL,
      maxObjectsPerTopic: init.maxObjectsPerTopic ?? constants.DEFAULT_MAX_OBJECTS_PER_TOPIC,
      maxObjectsPerPeerPerTopic: init.maxObjectsPerPeerPerTopic ?? constants.DEFAULT_MAX_OBJECTS_PER_PEER_PER_TOPIC
    })
    this.metadataRateLimiter = new RateLimiter({
      points: init.metadataRateLimitPoints ?? constants.DEFAULT_METADATA_RATE_LIMIT_POINTS,
      duration: init.metadataRateLimitDuration ?? constants.DEFAULT_METADATA_RATE_LIMIT_DURATION
    })
    this.topics = new Map()
    this.pendingSteps = new Map()
    this.reopenTimers = new Set()
    this.flushScheduled = false
    this.started = false
  }

  readonly [Symbol.toStringTag] = '@libp2p/waggle'

  readonly [serviceCapabilities]: string[] = [
    '@libp2p/waggle'
  ]

  readonly [serviceDependencies]: string[] = [
    '@libp2p/identify'
  ]

  isStarted (): boolean {
    return this.started
  }

  async start (): Promise<void> {
    if (this.started) {
      return
    }

    await this.components.registrar.handle(constants.PROTOCOL, (stream, connection) => {
      this.onIncomingStream(stream, connection)
    }, {
      maxInboundStreams: this.maxSubscriptions * 2,
      maxOutboundStreams: this.maxSubscriptions * 2
    })

    this.topologyId = await this.components.registrar.register(constants.PROTOCOL, {
      onConnect: (peerId, connection) => {
        this.onPeerConnected(peerId, connection)
      },
      onDisconnect: (peerId) => {
        this.onPeerDisconnected(peerId)
      }
    })

    for (const [topicKey, entry] of this.topics) {
      this.objects.addTopic(topicKey, entry.ttl)
    }

    this.sweepTimer = setInterval(() => {
      this.sweep()
    }, this.ttlSweepInterval)

    this.started = true
  }

  async stop (): Promise<void> {
    if (!this.started) {
      return
    }

    this.started = false

    clearInterval(this.sweepTimer)
    this.sweepTimer = undefined

    await this.components.registrar.unhandle(constants.PROTOCOL)

    if (this.topologyId != null) {
      this.components.registrar.unregister(this.topologyId)
      this.topologyId = undefined
    }

    for (const record of this.peers.allPeers()) {
      this.teardownPeer(record)
      this.peers.removePeer(record.peerId.toString())
    }

    for (const timer of this.reopenTimers) {
      clearTimeout(timer)
    }

    this.reopenTimers.clear()

    for (const [topicKey, topicSteps] of this.pendingSteps) {
      this.discardSteps(topicSteps)
      this.objects.removeTopic(topicKey)
    }

    for (const [topicKey] of this.topics) {
      this.objects.removeTopic(topicKey)
    }

    this.pendingSteps.clear()
    this.flushScheduled = false
  }

  async subscribe (topic: Uint8Array | string, handler: TopicHandler, opts: TopicOptions = {}): Promise<void> {
    const topicId = toTopicBytes(topic)
    const topicKey = topicKeyOf(topicId)

    if (topicId.byteLength === 0 || topicId.byteLength > this.limits.maxTopicIdLength) {
      throw new InvalidTopicError(`Topic must be 1-${this.limits.maxTopicIdLength} bytes, got ${topicId.byteLength}`)
    }

    if (this.topics.has(topicKey)) {
      throw new AlreadySubscribedError(`Already subscribed to topic ${uint8ArrayToString(topicId)}`)
    }

    this.topics.set(topicKey, {
      topicId,
      handler,
      ttl: opts.ttl,
      fanouts: {
        publishFanout: opts.publishFanout ?? this.defaultFanouts.publishFanout,
        forwardFanout: opts.forwardFanout ?? this.defaultFanouts.forwardFanout,
        metadataFanout: opts.metadataFanout ?? this.defaultFanouts.metadataFanout
      }
    })
    this.objects.addTopic(topicKey, opts.ttl)

    if (!this.started) {
      return
    }

    const records = this.peers.allPeers()

    for (let i = 0; i < records.length; i += constants.DEFAULT_OPEN_STREAM_CONCURRENCY) {
      const batch = records.slice(i, i + constants.DEFAULT_OPEN_STREAM_CONCURRENCY)

      const results = await Promise.allSettled(batch.map(async record => {
        await this.openSubscriptionStream(record, topicKey, topicId)
      }))

      for (let j = 0; j < results.length; j++) {
        const result = results[j]

        if (result.status === 'rejected') {
          this.log.error('could not open subscription stream to %p - %e', batch[j].peerId, result.reason)
        }
      }
    }
  }

  async unsubscribe (topic: Uint8Array | string): Promise<void> {
    const topicId = toTopicBytes(topic)
    const topicKey = topicKeyOf(topicId)

    if (!this.topics.delete(topicKey)) {
      return
    }

    this.objects.removeTopic(topicKey)

    const topicSteps = this.pendingSteps.get(topicKey)

    if (topicSteps != null) {
      this.discardSteps(topicSteps)
      this.pendingSteps.delete(topicKey)
    }

    await Promise.allSettled(this.peers.allPeers().map(async record => {
      const stream = record.subscriptionStreams.get(topicKey)

      if (stream != null) {
        this.peers.removeSubscriptionStream(record.peerId.toString(), topicKey, stream)
        await stream.close()
      }
    }))
  }

  getTopics (): Uint8Array[] {
    return [...this.topics.values()].map(entry => entry.topicId)
  }

  getSubscribers (topic: Uint8Array | string): PeerId[] {
    const topicKey = topicKeyOf(toTopicBytes(topic))

    return this.peers.getSubscribers(topicKey).map(record => record.peerId)
  }

  async publish (topic: Uint8Array | string, objectId: Uint8Array, opts: PublishOptions = {}): Promise<PublishResult> {
    if (!this.started) {
      throw new NotStartedError('Cannot publish before start()')
    }

    this.validateObjectId(objectId)

    const topicId = toTopicBytes(topic)
    const topicKey = topicKeyOf(topicId)

    if (!this.topics.has(topicKey)) {
      throw new NotSubscribedError(`Cannot publish to topic ${uint8ArrayToString(topicId)} without subscribing to it`)
    }

    this.objects.track(topicKey, uint8ArrayToString(objectId, 'base64'), objectId, Date.now())

    const sentTo = await this.scheduleStep(topicKey, objectId, 'publish', opts.fanout)

    return { sentTo }
  }

  async advertise (topic: Uint8Array | string, objectId: Uint8Array, opts: AdvertiseOptions = {}): Promise<void> {
    if (!this.started) {
      throw new NotStartedError('Cannot advertise before start()')
    }

    this.validateObjectId(objectId)

    const topicId = toTopicBytes(topic)
    const topicKey = topicKeyOf(topicId)

    if (!this.topics.has(topicKey)) {
      throw new NotSubscribedError(`Cannot advertise on topic ${uint8ArrayToString(topicId)} without subscribing to it`)
    }

    this.objects.track(topicKey, uint8ArrayToString(objectId, 'base64'), objectId, Date.now())

    await this.scheduleStep(topicKey, objectId, 'advertise', opts.fanout)
  }

  forget (topic: Uint8Array | string, objectId: Uint8Array): void {
    const topicKey = topicKeyOf(toTopicBytes(topic))

    this.objects.forget(topicKey, uint8ArrayToString(objectId, 'base64'))
  }

  private validateObjectId (objectId: Uint8Array): void {
    if (objectId.byteLength === 0 || objectId.byteLength > this.limits.maxObjectIdLength) {
      throw new InvalidObjectIdError(`Object id must be 1-${this.limits.maxObjectIdLength} bytes, got ${objectId.byteLength}`)
    }
  }

  private onIncomingStream (stream: Stream, connection: Connection): void {
    const peerId = connection.remotePeer
    const peer = peerId.toString()
    this.peers.addPeer(peerId)

    const delivery: DeliveryStream = new DeliveryStream(stream, this.limits, {
      firstFrameTimeout: this.firstFrameTimeout,
      maxQueueBytes: this.maxOutboundQueueBytes
    }, {
      onSubscription: (topicId) => {
        return this.onRemoteSubscription(peerId, delivery, topicId)
      },
      onViolation: (err, reason) => {
        this.safeDispatchEvent('protocol:violation', {
          detail: { peerId, reason, message: err.message }
        })
      },
      onSlow: () => {
        this.safeDispatchEvent('peer:slow', { detail: { peerId } })
      },
      onMetadataDropped: (objectKey) => {
        const topicKey = delivery.topicKey

        if (topicKey == null) {
          return
        }

        this.objects.get(topicKey, objectKey)?.lastSentMetadata.delete(peer)
      },
      onClose: (closure) => {
        const topicKey = delivery.topicKey

        if (topicKey != null && this.peers.removeDeliveryStream(peer, topicKey, delivery)) {
          const entry = this.topics.get(topicKey)
          const topicId = entry?.topicId ?? this.topicIdOfKey(topicKey)
          this.safeDispatchEvent('peer:unsubscribe', { detail: { peerId, topic: topicId, error: closure.error } })
        }

        this.maybeReapPeer(peerId)
      }
    })
  }

  /**
   * Drops a peer record once it has no streams in either direction and no
   * open connection, so peers that only ever opened a stream do not leak.
   */
  private maybeReapPeer (peerId: PeerId): void {
    const peer = peerId.toString()
    const record = this.peers.getPeer(peer)

    if (record == null || record.deliveryStreams.size > 0 || record.subscriptionStreams.size > 0) {
      return
    }

    if (this.components.connectionManager.getConnections(peerId).some(conn => conn.status === 'open')) {
      return
    }

    this.peers.removePeer(peer)
    this.objects.removePeer(peer)
  }

  private onRemoteSubscription (peerId: PeerId, delivery: DeliveryStream, topicId: Uint8Array): boolean {
    const peer = peerId.toString()

    if (!this.peers.hasPeer(peer)) {
      return false
    }

    const topicKey = topicKeyOf(topicId)

    if (this.peers.countDeliveryStreams(peer) >= this.maxSubscriptions && this.peers.getDeliveryStream(peer, topicKey) == null) {
      this.safeDispatchEvent('limit:exceeded', { detail: { peerId, topic: topicId, limit: 'topic-streams-per-peer' } })
      return false
    }

    delivery.topicKey = topicKey

    const previous = this.peers.setDeliveryStream(peer, topicKey, delivery)

    if (previous != null) {
      previous.abort(new Error('replaced by a newer subscription stream'))
      previous.topicKey = undefined
      return true
    }

    this.safeDispatchEvent('peer:subscribe', { detail: { peerId, topic: topicId } })

    return true
  }

  private onPeerConnected (peerId: PeerId, connection: Connection): void {
    const record = this.peers.addPeer(peerId)

    void (async () => {
      for (const [topicKey, entry] of this.topics) {
        if (!this.peers.hasSubscriptionStream(peerId.toString(), topicKey)) {
          await this.openSubscriptionStream(record, topicKey, entry.topicId, connection)
            .catch(err => {
              this.log.error('could not open subscription stream to %p - %e', peerId, err)
            })
        }
      }
    })()
  }

  private onPeerDisconnected (peerId: PeerId): void {
    if (this.components.connectionManager.getConnections(peerId).some(conn => conn.status === 'open')) {
      return
    }

    const peer = peerId.toString()
    const record = this.peers.removePeer(peer)

    if (record == null) {
      return
    }

    for (const [topicKey, delivery] of record.deliveryStreams) {
      delivery.abort(new Error('peer disconnected'))
      const topicId = this.topics.get(topicKey)?.topicId ?? this.topicIdOfKey(topicKey)
      this.safeDispatchEvent('peer:unsubscribe', { detail: { peerId, topic: topicId } })
    }

    for (const stream of record.subscriptionStreams.values()) {
      stream.abort(new Error('peer disconnected'))
    }

    this.objects.removePeer(peer)
  }

  private async openSubscriptionStream (record: PeerRecord, topicKey: string, topicId: Uint8Array, connection?: Connection): Promise<void> {
    const peer = record.peerId.toString()

    if (this.peers.hasSubscriptionStream(peer, topicKey)) {
      return
    }

    const conn = connection ?? this.components.connectionManager.getConnections(record.peerId).find(c => c.status === 'open')

    if (conn == null || conn.status !== 'open') {
      return
    }

    const signal = AbortSignal.timeout(constants.DEFAULT_OPEN_STREAM_TIMEOUT)
    const stream = await conn.newStream(constants.PROTOCOL, { signal })

    if (!this.started || !this.topics.has(topicKey) || !this.peers.hasPeer(peer)) {
      stream.abort(new Error('no longer subscribed to the topic or peer'))
      return
    }

    let subscription: SubscriptionStream

    try {
      subscription = this.createSubscriptionStream(stream, record, topicKey, topicId)
    } catch (err: any) {
      stream.abort(err)
      throw err
    }

    const previous = this.peers.setSubscriptionStream(peer, topicKey, subscription)
    previous?.abort(new Error('replaced by a newer subscription stream'))
  }

  private createSubscriptionStream (stream: Stream, record: PeerRecord, topicKey: string, topicId: Uint8Array): SubscriptionStream {
    const peer = record.peerId.toString()
    const ref: { current?: SubscriptionStream } = {}

    const subscription = new SubscriptionStream(stream, topicId, topicKey, this.limits, {
      onPieces: async (frame) => {
        await this.onInboundPieces(record.peerId, topicKey, topicId, frame)
      },
      onDecodeError: (err) => {
        this.safeDispatchEvent('protocol:violation', {
          detail: { peerId: record.peerId, reason: 'invalid-frame', message: err.message }
        })
      },
      onClose: (closure) => {
        if (ref.current != null) {
          this.peers.removeSubscriptionStream(peer, topicKey, ref.current)
        }

        if (closure.error != null && this.started && this.topics.has(topicKey) && this.peers.hasPeer(peer)) {
          this.scheduleSubscriptionReopen(record, topicKey, topicId)
        } else {
          this.maybeReapPeer(record.peerId)
        }
      }
    })

    ref.current = subscription

    return subscription
  }

  /**
   * Reopens a failed subscription stream after a delay, so a peer that resets
   * streams on sight cannot induce a tight open/reset loop.
   */
  private scheduleSubscriptionReopen (record: PeerRecord, topicKey: string, topicId: Uint8Array): void {
    if (!this.started) {
      return
    }

    const timer = setTimeout(() => {
      this.reopenTimers.delete(timer)

      if (!this.started || !this.topics.has(topicKey) || !this.peers.hasPeer(record.peerId.toString())) {
        return
      }

      void this.openSubscriptionStream(record, topicKey, topicId)
        .catch(err => {
          this.log.error('could not reopen subscription stream to %p, retrying - %e', record.peerId, err)
          this.scheduleSubscriptionReopen(record, topicKey, topicId)
        })
    }, constants.DEFAULT_RESUBSCRIBE_DELAY)

    this.reopenTimers.add(timer)
  }

  private async onInboundPieces (from: PeerId, topicKey: string, topicId: Uint8Array, frame: PiecesFrame): Promise<void> {
    const entry = this.topics.get(topicKey)

    if (entry == null) {
      this.safeDispatchEvent('pieces:unwanted', { detail: { from, topic: topicId } })
      return
    }

    const peer = from.toString()
    const record = await this.admitObject(from, peer, entry, topicKey, topicId, frame)

    if (record == null) {
      return
    }

    if (frame.pieces != null) {
      await this.handlePiecesFrame(from, peer, entry, topicKey, topicId, frame, record)
      return
    }

    const metadata = frame.piecesMetadata ?? new Uint8Array(0)
    const previous = record.views.get(peer)

    if (previous == null || !uint8ArrayEquals(previous, metadata)) {
      record.views.set(peer, metadata)
      this.safeDispatchEvent('metadata:receive', { detail: { from, topic: topicId, objectId: frame.objectId } })
    }

    this.respondToPeer(from, peer, topicKey, entry, record)
  }

  /**
   * Tracks the frame's object, applying the unknown-object rate limit, the
   * application's advertisement gate and the per-topic and per-peer caps.
   * Returns undefined when the frame must be dropped.
   */
  private async admitObject (from: PeerId, peer: string, entry: TopicEntry, topicKey: string, topicId: Uint8Array, frame: PiecesFrame): Promise<ObjectRecord | undefined> {
    const objectKey = uint8ArrayToString(frame.objectId, 'base64')
    const known = this.objects.get(topicKey, objectKey) != null

    if (!known && frame.pieces == null) {
      try {
        this.metadataRateLimiter.consume(peer)
      } catch {
        this.safeDispatchEvent('limit:exceeded', { detail: { peerId: from, topic: topicId, limit: 'metadata-rate' } })
        return undefined
      }

      if (entry.handler.onMetadata != null && frame.piecesMetadata != null) {
        let verdict

        try {
          verdict = await entry.handler.onMetadata({ from, objectId: frame.objectId, metadata: frame.piecesMetadata })
        } catch (err: any) {
          this.safeDispatchEvent('handler:error', { detail: { err, from, topic: topicId, objectId: frame.objectId } })
          return undefined
        }

        if (verdict !== 'track') {
          return undefined
        }
      }
    }

    const result = this.objects.track(topicKey, objectKey, frame.objectId, Date.now(), peer)

    if (result.rejection != null) {
      this.safeDispatchEvent('limit:exceeded', { detail: { peerId: from, topic: topicId, limit: result.rejection } })
      return undefined
    }

    return result.record
  }

  private async handlePiecesFrame (from: PeerId, peer: string, entry: TopicEntry, topicKey: string, topicId: Uint8Array, frame: PiecesFrame, record: ObjectRecord): Promise<void> {
    if (frame.pieces == null) {
      return
    }

    let result

    try {
      result = await entry.handler.onPieces({
        from,
        objectId: frame.objectId,
        pieces: frame.pieces,
        metadata: frame.piecesMetadata,
        view: record.views.get(peer)
      })
    } catch (err: any) {
      this.safeDispatchEvent('handler:error', { detail: { err, from, topic: topicId, objectId: frame.objectId } })
      this.safeDispatchEvent('pieces:ignore', { detail: { from, topic: topicId, objectId: frame.objectId } })
      return
    }

    if (result.verdict === 'reject') {
      this.safeDispatchEvent('pieces:reject', { detail: { from, topic: topicId, objectId: frame.objectId } })
      return
    }

    if (result.senderMetadata != null) {
      record.views.set(peer, result.senderMetadata)
    } else if (frame.piecesMetadata != null) {
      record.views.set(peer, frame.piecesMetadata)
    }

    if (frame.piecesMetadata != null) {
      this.safeDispatchEvent('metadata:receive', { detail: { from, topic: topicId, objectId: frame.objectId } })
    }

    if (result.verdict === 'ignore') {
      this.safeDispatchEvent('pieces:ignore', { detail: { from, topic: topicId, objectId: frame.objectId } })
      return
    }

    this.safeDispatchEvent('pieces:accept', { detail: { from, topic: topicId, objectId: frame.objectId } })

    if (frame.piecesMetadata != null) {
      this.respondToPeer(from, peer, topicKey, entry, record)
    }

    if (result.gainedPieces) {
      void this.scheduleStep(topicKey, frame.objectId, 'forward')
    }
  }

  private respondToPeer (peerId: PeerId, peer: string, topicKey: string, entry: TopicEntry, record: ObjectRecord): void {
    try {
      const routerState = this.routerState(topicKey, record)

      if (!routerState.subscribers.includes(peer)) {
        return
      }

      const send = planMetadataResponse(peer, routerState, this.routerHandler(entry, record))

      if (send != null) {
        this.applySends(topicKey, record, [send])
      }
    } catch (err: any) {
      this.safeDispatchEvent('handler:error', {
        detail: { err, from: peerId, topic: entry.topicId, objectId: record.objectId }
      })
    }
  }

  private async scheduleStep (topicKey: string, objectId: Uint8Array, trigger: DisseminationTrigger, fanoutOverride?: number): Promise<PeerId[]> {
    const objectKey = uint8ArrayToString(objectId, 'base64')
    let topicSteps = this.pendingSteps.get(topicKey)

    if (topicSteps == null) {
      topicSteps = new Map()
      this.pendingSteps.set(topicKey, topicSteps)
    }

    let existing = topicSteps.get(objectKey)

    if (existing == null) {
      existing = {
        objectId,
        triggers: new Set(),
        resolvers: []
      }
      topicSteps.set(objectKey, existing)
    }

    const pending = existing

    pending.triggers.add(trigger)

    if (fanoutOverride != null) {
      if (trigger === 'publish') {
        pending.publishFanoutOverride = fanoutOverride
      } else if (trigger === 'advertise') {
        pending.metadataFanoutOverride = fanoutOverride
      }
    }

    const promise = new Promise<PeerId[]>(resolve => {
      pending.resolvers.push(resolve)
    })

    if (!this.flushScheduled) {
      this.flushScheduled = true

      queueMicrotask(() => {
        this.flushSteps()
      })
    }

    return promise
  }

  private flushSteps (): void {
    this.flushScheduled = false

    const steps = [...this.pendingSteps.entries()]
    this.pendingSteps.clear()

    for (const [topicKey, topicSteps] of steps) {
      const entry = this.topics.get(topicKey)

      for (const pending of topicSteps.values()) {
        let sentTo: PeerId[] = []

        try {
          if (entry != null) {
            sentTo = this.runStep(topicKey, entry, pending)
          }
        } catch (err: any) {
          this.safeDispatchEvent('handler:error', {
            detail: { err, topic: entry?.topicId ?? this.topicIdOfKey(topicKey), objectId: pending.objectId }
          })
        } finally {
          for (const resolve of pending.resolvers) {
            resolve(sentTo)
          }
        }
      }
    }
  }

  private discardSteps (topicSteps: Map<string, PendingStep>): void {
    for (const pending of topicSteps.values()) {
      for (const resolve of pending.resolvers) {
        resolve([])
      }
    }
  }

  private runStep (topicKey: string, entry: TopicEntry, pending: PendingStep): PeerId[] {
    const objectKey = uint8ArrayToString(pending.objectId, 'base64')
    const record = this.objects.get(topicKey, objectKey)

    if (record == null) {
      return []
    }

    let trigger: DisseminationTrigger = 'advertise'

    if (pending.triggers.has('publish')) {
      trigger = 'publish'
    } else if (pending.triggers.has('forward')) {
      trigger = 'forward'
    }

    const fanouts: Fanouts = { ...entry.fanouts }

    if (pending.publishFanoutOverride != null) {
      fanouts.publishFanout = pending.publishFanoutOverride
    }

    if (pending.metadataFanoutOverride != null) {
      fanouts.metadataFanout = pending.metadataFanoutOverride
    }

    const sends = planDissemination(trigger, this.routerState(topicKey, record), this.routerHandler(entry, record), fanouts, (candidates, count) => {
      return this.selectPeers(candidates, count)
    })

    return this.applySends(topicKey, record, sends)
  }

  private routerState (topicKey: string, record: ObjectRecord): RouterState {
    return {
      subscribers: this.peers.getSubscribers(topicKey).map(peer => peer.peerId.toString()),
      views: record.views,
      lastSentMetadata: record.lastSentMetadata,
      advertisedTo: record.advertisedTo
    }
  }

  private routerHandler (entry: TopicEntry, record: ObjectRecord): RouterHandler {
    return {
      ourMetadata: entry.handler.getMetadata(record.objectId),
      getPieces: (view, peer) => {
        const peerId = this.peers.getPeer(peer)?.peerId

        if (peerId == null) {
          return undefined
        }

        return entry.handler.getPieces(record.objectId, view, peerId)
      }
    }
  }

  private selectPeers (candidates: string[], count: number): string[] {
    const peerIds = candidates
      .map(peer => this.peers.getPeer(peer)?.peerId)
      .filter((peerId): peerId is PeerId => peerId != null)

    return this.selector.select(peerIds, count).map(peerId => peerId.toString())
  }

  private applySends (topicKey: string, record: ObjectRecord, sends: Send[]): PeerId[] {
    const sentTo: PeerId[] = []

    for (const send of sends) {
      const delivery = this.peers.getDeliveryStream(send.peer, topicKey)

      if (delivery?.open !== true) {
        continue
      }

      const objectKey = uint8ArrayToString(record.objectId, 'base64')
      let frame

      try {
        frame = encodeObjectPieces({
          objectId: record.objectId,
          piecesMetadata: send.metadata,
          pieces: send.pieces
        }, this.limits)
      } catch (err: any) {
        this.log.error('could not encode frame for %s - %e', send.peer, err)
        continue
      }

      if (!delivery.send(objectKey, send.kind, frame)) {
        continue
      }

      record.advertisedTo.add(send.peer)

      if (send.metadata != null) {
        record.lastSentMetadata.set(send.peer, send.metadata)
      }

      if (send.remoteMetadataAfter != null) {
        record.views.set(send.peer, send.remoteMetadataAfter)
      }

      const peerId = this.peers.getPeer(send.peer)?.peerId

      if (peerId != null) {
        sentTo.push(peerId)
      }
    }

    return sentTo
  }

  private teardownPeer (record: PeerRecord): void {
    for (const delivery of record.deliveryStreams.values()) {
      delivery.abort(new Error('service stopped'))
    }

    for (const subscription of record.subscriptionStreams.values()) {
      subscription.abort(new Error('service stopped'))
    }

    this.objects.removePeer(record.peerId.toString())
  }

  private sweep (): void {
    for (const { topicKey, objectId } of this.objects.sweep(Date.now())) {
      const topicId = this.topics.get(topicKey)?.topicId ?? this.topicIdOfKey(topicKey)
      this.safeDispatchEvent('object:expire', { detail: { topic: topicId, objectId } })
    }
  }

  private topicIdOfKey (topicKey: string): Uint8Array {
    return uint8ArrayFromString(topicKey, 'base64')
  }
}
