/**
 * @packageDocumentation
 *
 * An implementation of the Waggle pubsub protocol for disseminating
 * incrementally reconstructed objects, after the working draft in
 * [libp2p/specs#732](https://github.com/libp2p/specs/pull/732) at spec commit
 * `9328b68`.
 *
 * Waggle treats partial views of application-defined objects as first class:
 * peers exchange pieces and opaque metadata describing what they have and want
 * until all converge on the complete object. There is no mesh, no gossip
 * control messages, no heartbeat and no protocol-level scoring. The library
 * surfaces dissemination events and the application supplies a
 * {@link TopicHandler} per topic that defines what pieces mean, whether they
 * are valid, and what a peer with a given view is missing.
 *
 * This package is experimental and tracks a draft specification. Where the
 * draft is silent it follows the existing Rust and Nim implementations.
 *
 * @example
 *
 * ```TypeScript
 * import { createLibp2p } from 'libp2p'
 * import { identify } from '@libp2p/identify'
 * import { waggle } from '@libp2p/waggle'
 *
 * const node = await createLibp2p({
 *   services: {
 *     identify: identify(),
 *     waggle: waggle()
 *   }
 * })
 *
 * await node.services.waggle.subscribe('my-topic', handler)
 * await node.services.waggle.publish('my-topic', objectId)
 * ```
 */

import { WaggleService } from './waggle.ts'
import type { PeerSelector } from './selector.ts'
import type { ComponentLogger, PeerId, TypedEventTarget } from '@libp2p/interface'
import type { ConnectionManager, Registrar } from '@libp2p/interface-internal'

export { PROTOCOL as multicodec } from './constants.ts'
export * from './errors.ts'
export type { PeerSelector } from './selector.ts'
export { RandomPeerSelector } from './selector.ts'

export type MaybePromise<T> = T | Promise<T>

export type PiecesVerdict = 'accept' | 'ignore' | 'reject'

export type MetadataVerdict = 'track' | 'ignore' | 'reject'

export type ProtocolViolationReason = 'invalid-frame' | 'frame-after-subscription' | 'no-subscription'

export type LimitKind = 'topic-streams-per-peer' | 'object-count-per-topic' | 'object-count-per-peer' | 'metadata-rate'

export interface PiecesEventDetail {
  from: PeerId
  topic: Uint8Array
  objectId: Uint8Array
}

export interface WaggleEvents {
  'peer:subscribe': CustomEvent<{ peerId: PeerId, topic: Uint8Array }>
  'peer:unsubscribe': CustomEvent<{ peerId: PeerId, topic: Uint8Array, error?: Error }>
  'pieces:accept': CustomEvent<PiecesEventDetail>
  'pieces:ignore': CustomEvent<PiecesEventDetail>
  'pieces:reject': CustomEvent<PiecesEventDetail>
  'pieces:unwanted': CustomEvent<{ from: PeerId, topic: Uint8Array }>
  'metadata:receive': CustomEvent<PiecesEventDetail>
  'protocol:violation': CustomEvent<{ peerId: PeerId, reason: ProtocolViolationReason, message: string }>
  'limit:exceeded': CustomEvent<{ peerId?: PeerId, topic?: Uint8Array, limit: LimitKind }>
  'peer:slow': CustomEvent<{ peerId: PeerId }>
  'object:expire': CustomEvent<{ topic: Uint8Array, objectId: Uint8Array }>
  'handler:error': CustomEvent<{ err: Error, from?: PeerId, topic: Uint8Array, objectId?: Uint8Array }>
}

/**
 * Answers the questions the library cannot: whether a piece is new, valid, and
 * what a peer with a given view is missing. The library keeps bookkeeping and
 * moves bytes; the handler owns the pieces and their meaning.
 */
export interface TopicHandler {
  /**
   * Our current view of the object, as opaque metadata bytes. Return undefined
   * when we hold nothing for this object.
   */
  getMetadata(objectId: Uint8Array): Uint8Array | undefined

  /**
   * The pieces we hold that a peer with the given view lacks. An undefined
   * `remoteMetadata` means we have no view of the peer, so eager pushing is
   * this method's choice. `remoteMetadataAfter` is the view to assume for the
   * peer once the returned pieces are delivered, which prevents resending.
   * Return undefined to send nothing.
   */
  getPieces(objectId: Uint8Array, remoteMetadata: Uint8Array | undefined, peer: PeerId): { pieces: Uint8Array, remoteMetadataAfter?: Uint8Array } | undefined

  /**
   * Validate and ingest received pieces. `gainedPieces` drives forwarding:
   * only an accepted frame that gained pieces triggers the dissemination step.
   * `senderMetadata`, when returned, replaces our stored view of the sender;
   * derive it from `view` (the stored view before this frame) so that
   * knowledge of the sender's state only ever grows — replacing a fuller view
   * with just the delivered pieces makes peers re-send each other pieces
   * forever.
   */
  onPieces(evt: { from: PeerId, objectId: Uint8Array, pieces: Uint8Array, metadata?: Uint8Array, view?: Uint8Array }): MaybePromise<{ verdict: PiecesVerdict, gainedPieces: boolean, senderMetadata?: Uint8Array }>

  /**
   * Optional gate on advertisements for objects we do not track yet, to bound
   * peer-initiated state. 'track' starts tracking the object, anything else
   * drops the advertisement.
   */
  onMetadata?(evt: { from: PeerId, objectId: Uint8Array, metadata: Uint8Array }): MaybePromise<MetadataVerdict>
}

export interface TopicOptions {
  /**
   * How long object bookkeeping for this topic lives without activity
   */
  ttl?: number

  /**
   * How many peers with no view of an object receive eager pieces on publish
   */
  publishFanout?: number

  /**
   * How many peers known to be missing a piece it is forwarded to
   */
  forwardFanout?: number

  /**
   * How many peers receive metadata-only advertisements
   */
  metadataFanout?: number
}

export interface PublishOptions {
  /**
   * Overrides the topic's publish fanout for this call
   */
  fanout?: number
}

export interface AdvertiseOptions {
  /**
   * Overrides the topic's metadata fanout for this call
   */
  fanout?: number
}

export interface PublishResult {
  sentTo: PeerId[]
}

export interface Waggle extends TypedEventTarget<WaggleEvents> {
  /**
   * Subscribe to a topic: opens a subscription stream to every connected
   * Waggle peer and registers the handler that gives the topic's pieces their
   * meaning
   */
  subscribe(topic: Uint8Array | string, handler: TopicHandler, opts?: TopicOptions): Promise<void>

  /**
   * Unsubscribe from a topic: closes our subscription streams and drops the
   * topic's bookkeeping
   */
  unsubscribe(topic: Uint8Array | string): Promise<void>

  getTopics(): Uint8Array[]

  /**
   * The peers currently subscribed to the topic
   */
  getSubscribers(topic: Uint8Array | string): PeerId[]

  /**
   * Local state for this object gained pieces: run the dissemination step.
   * Steps for the same object in the same tick coalesce into one frame per
   * peer, so the result reflects the coalesced step.
   */
  publish(topic: Uint8Array | string, objectId: Uint8Array, opts?: PublishOptions): Promise<PublishResult>

  /**
   * Send a metadata-only advertisement for an object, application-driven.
   * There is no automatic re-gossip; this is how late subscribers and retries
   * are served.
   */
  advertise(topic: Uint8Array | string, objectId: Uint8Array, opts?: AdvertiseOptions): Promise<void>

  /**
   * Drop all bookkeeping for an object
   */
  forget(topic: Uint8Array | string, objectId: Uint8Array): void
}

export interface WaggleComponents {
  registrar: Registrar
  connectionManager: ConnectionManager
  logger: ComponentLogger
}

export interface WaggleInit {
  /**
   * The largest accepted length-prefixed frame, enforced before allocation
   */
  maxFrameSize?: number

  maxTopicIdLength?: number

  maxObjectIdLength?: number

  maxMetadataLength?: number

  /**
   * How long a remote peer has to send its `TopicSubscription` after opening a
   * stream
   */
  firstFrameTimeout?: number

  /**
   * The maximum topics per peer in each direction; also sets the registrar
   * stream limits
   */
  maxSubscriptions?: number

  maxObjectsPerTopic?: number

  maxObjectsPerPeerPerTopic?: number

  /**
   * Default object bookkeeping lifetime, overridable per topic
   */
  objectTtl?: number

  ttlSweepInterval?: number

  /**
   * The outbound queue budget per `(peer, topic)` in bytes
   */
  maxOutboundQueueBytes?: number

  /**
   * Rate limit on advertisements for unknown objects, in advertisements per
   * peer per `metadataRateLimitDuration` seconds
   */
  metadataRateLimitPoints?: number

  metadataRateLimitDuration?: number

  publishFanout?: number

  forwardFanout?: number

  metadataFanout?: number

  /**
   * Chooses which peers receive pieces and metadata; defaults to uniform
   * random without replacement
   */
  selector?: PeerSelector
}

export function waggle (init: WaggleInit = {}): (components: WaggleComponents) => Waggle {
  return (components) => new WaggleService(components, init)
}
