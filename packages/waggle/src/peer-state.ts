import type { DeliveryStream, SubscriptionStream } from './topic-stream.ts'
import type { PeerId } from '@libp2p/interface'

export interface PeerRecord {
  peerId: PeerId
  deliveryStreams: Map<string, DeliveryStream>
  subscriptionStreams: Map<string, SubscriptionStream>
}

/**
 * Tracks Waggle-capable peers and their per-topic streams, keyed by peer id
 * string. Delivery streams are the remote's subscriptions to us, at most one
 * per `(peer, topic)` with newest-wins replacement. Subscription streams are
 * our subscriptions to the remote, reopened on another connection when theirs
 * dies.
 */
export class PeerStateManager {
  private readonly peers: Map<string, PeerRecord>

  constructor () {
    this.peers = new Map()
  }

  addPeer (peerId: PeerId): PeerRecord {
    const key = peerId.toString()
    let record = this.peers.get(key)

    if (record == null) {
      record = {
        peerId,
        deliveryStreams: new Map(),
        subscriptionStreams: new Map()
      }
      this.peers.set(key, record)
    }

    return record
  }

  getPeer (peer: string): PeerRecord | undefined {
    return this.peers.get(peer)
  }

  hasPeer (peer: string): boolean {
    return this.peers.has(peer)
  }

  removePeer (peer: string): PeerRecord | undefined {
    const record = this.peers.get(peer)
    this.peers.delete(peer)
    return record
  }

  allPeers (): PeerRecord[] {
    return [...this.peers.values()]
  }

  /**
   * Stores a delivery stream for a `(peer, topic)` and returns the one it
   * replaces, which the caller aborts without treating the peer as
   * unsubscribed.
   */
  setDeliveryStream (peer: string, topicKey: string, stream: DeliveryStream): DeliveryStream | undefined {
    const record = this.peers.get(peer)

    if (record == null) {
      return undefined
    }

    const previous = record.deliveryStreams.get(topicKey)
    record.deliveryStreams.set(topicKey, stream)
    return previous
  }

  /**
   * Removes a delivery stream if it is still the current one for its
   * `(peer, topic)`. Returns true when this ended the peer's subscription to
   * the topic.
   */
  removeDeliveryStream (peer: string, topicKey: string, stream: DeliveryStream): boolean {
    const record = this.peers.get(peer)

    if (record == null) {
      return false
    }

    if (record.deliveryStreams.get(topicKey) !== stream) {
      return false
    }

    record.deliveryStreams.delete(topicKey)
    return true
  }

  setSubscriptionStream (peer: string, topicKey: string, stream: SubscriptionStream): SubscriptionStream | undefined {
    const record = this.peers.get(peer)

    if (record == null) {
      return undefined
    }

    const previous = record.subscriptionStreams.get(topicKey)
    record.subscriptionStreams.set(topicKey, stream)
    return previous
  }

  removeSubscriptionStream (peer: string, topicKey: string, stream: SubscriptionStream): void {
    const record = this.peers.get(peer)

    if (record == null) {
      return
    }

    if (record.subscriptionStreams.get(topicKey) === stream) {
      record.subscriptionStreams.delete(topicKey)
    }
  }

  getDeliveryStream (peer: string, topicKey: string): DeliveryStream | undefined {
    return this.peers.get(peer)?.deliveryStreams.get(topicKey)
  }

  hasSubscriptionStream (peer: string, topicKey: string): boolean {
    const stream = this.peers.get(peer)?.subscriptionStreams.get(topicKey)
    return stream?.open === true
  }

  /**
   * The peers subscribed to a topic: those with a live delivery stream for it.
   */
  getSubscribers (topicKey: string): PeerRecord[] {
    const subscribers: PeerRecord[] = []

    for (const record of this.peers.values()) {
      const stream = record.deliveryStreams.get(topicKey)

      if (stream?.open === true) {
        subscribers.push(record)
      }
    }

    return subscribers
  }

  countDeliveryStreams (peer: string): number {
    return this.peers.get(peer)?.deliveryStreams.size ?? 0
  }
}
