export interface ObjectStateInit {
  ttl: number
  maxObjectsPerTopic: number
  maxObjectsPerPeerPerTopic: number
}

export interface ObjectRecord {
  objectId: Uint8Array
  views: Map<string, Uint8Array>
  lastSentMetadata: Map<string, Uint8Array>
  advertisedTo: Set<string>
  trackedFor: Set<string>
  expiresAt: number
}

export type TrackRejection = 'object-count-per-topic' | 'object-count-per-peer'

export interface TrackResult {
  record?: ObjectRecord
  created: boolean
  rejection?: TrackRejection
}

interface TopicObjects {
  ttl: number
  objects: Map<string, ObjectRecord>
  perPeerCounts: Map<string, number>
}

/**
 * Bookkeeping per `(topic, object)`: remote views as opaque bytes, the last
 * metadata sent per peer, the peers advertised to, and expiry. No piece
 * payloads are stored; the application owns the pieces.
 */
export class ObjectStateStore {
  private readonly init: ObjectStateInit
  private readonly topics: Map<string, TopicObjects>

  constructor (init: ObjectStateInit) {
    this.init = init
    this.topics = new Map()
  }

  addTopic (topicKey: string, ttl?: number): void {
    if (!this.topics.has(topicKey)) {
      this.topics.set(topicKey, {
        ttl: ttl ?? this.init.ttl,
        objects: new Map(),
        perPeerCounts: new Map()
      })
    }
  }

  removeTopic (topicKey: string): void {
    this.topics.delete(topicKey)
  }

  track (topicKey: string, objectKey: string, objectId: Uint8Array, now: number, fromPeer?: string): TrackResult {
    const topic = this.topics.get(topicKey)

    if (topic == null) {
      return { created: false }
    }

    const existing = topic.objects.get(objectKey)

    if (existing != null) {
      if (fromPeer != null && !existing.trackedFor.has(fromPeer)) {
        const count = topic.perPeerCounts.get(fromPeer) ?? 0

        if (count >= this.init.maxObjectsPerPeerPerTopic) {
          return { record: existing, created: false, rejection: 'object-count-per-peer' }
        }

        existing.trackedFor.add(fromPeer)
        topic.perPeerCounts.set(fromPeer, count + 1)
      }

      existing.expiresAt = now + topic.ttl

      return { record: existing, created: false }
    }

    if (fromPeer != null) {
      if (topic.objects.size >= this.init.maxObjectsPerTopic) {
        return { created: false, rejection: 'object-count-per-topic' }
      }

      const count = topic.perPeerCounts.get(fromPeer) ?? 0

      if (count >= this.init.maxObjectsPerPeerPerTopic) {
        return { created: false, rejection: 'object-count-per-peer' }
      }

      topic.perPeerCounts.set(fromPeer, count + 1)
    }

    const record: ObjectRecord = {
      objectId,
      views: new Map(),
      lastSentMetadata: new Map(),
      advertisedTo: new Set(),
      trackedFor: fromPeer == null ? new Set() : new Set([fromPeer]),
      expiresAt: now + topic.ttl
    }

    topic.objects.set(objectKey, record)

    return { record, created: true }
  }

  get (topicKey: string, objectKey: string): ObjectRecord | undefined {
    return this.topics.get(topicKey)?.objects.get(objectKey)
  }

  forget (topicKey: string, objectKey: string): void {
    const topic = this.topics.get(topicKey)

    if (topic == null) {
      return
    }

    const record = topic.objects.get(objectKey)

    if (record == null) {
      return
    }

    for (const peer of record.trackedFor) {
      this.decrementPeerCount(topic, peer)
    }

    topic.objects.delete(objectKey)
  }

  removePeer (peer: string): void {
    for (const topic of this.topics.values()) {
      topic.perPeerCounts.delete(peer)

      for (const record of topic.objects.values()) {
        record.views.delete(peer)
        record.lastSentMetadata.delete(peer)
        record.advertisedTo.delete(peer)
        record.trackedFor.delete(peer)
      }
    }
  }

  sweep (now: number): Array<{ topicKey: string, objectId: Uint8Array }> {
    const expired: Array<{ topicKey: string, objectId: Uint8Array }> = []

    for (const [topicKey, topic] of this.topics) {
      for (const [objectKey, record] of topic.objects) {
        if (record.expiresAt <= now) {
          for (const peer of record.trackedFor) {
            this.decrementPeerCount(topic, peer)
          }

          topic.objects.delete(objectKey)
          expired.push({ topicKey, objectId: record.objectId })
        }
      }
    }

    return expired
  }

  private decrementPeerCount (topic: TopicObjects, peer: string): void {
    const count = topic.perPeerCounts.get(peer)

    if (count == null) {
      return
    }

    if (count <= 1) {
      topic.perPeerCounts.delete(peer)
    } else {
      topic.perPeerCounts.set(peer, count - 1)
    }
  }
}
