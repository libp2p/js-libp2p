import { expect } from 'aegir/chai'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { ObjectStateStore } from '../src/object-state.ts'

const objectId = uint8ArrayFromString('object-1')

function store (overrides: Partial<{ ttl: number, maxObjectsPerTopic: number, maxObjectsPerPeerPerTopic: number }> = {}): ObjectStateStore {
  return new ObjectStateStore({
    ttl: 1_000,
    maxObjectsPerTopic: 4,
    maxObjectsPerPeerPerTopic: 2,
    ...overrides
  })
}

describe('object state', () => {
  it('does not track objects for unknown topics', () => {
    const objects = store()
    const result = objects.track('topic', 'obj', objectId, 0)

    expect(result.record).to.be.undefined()
    expect(result.created).to.be.false()
  })

  it('tracks and retrieves an object', () => {
    const objects = store()
    objects.addTopic('topic')

    const result = objects.track('topic', 'obj', objectId, 0)

    expect(result.created).to.be.true()
    expect(objects.get('topic', 'obj')).to.equal(result.record)
  })

  it('expires objects after their topic ttl', () => {
    const objects = store()
    objects.addTopic('topic', 500)
    objects.track('topic', 'obj', objectId, 0)

    expect(objects.sweep(499)).to.have.lengthOf(0)
    expect(objects.sweep(500)).to.have.lengthOf(1)
    expect(objects.get('topic', 'obj')).to.be.undefined()
  })

  it('activity refreshes expiry', () => {
    const objects = store()
    objects.addTopic('topic')
    objects.track('topic', 'obj', objectId, 0)
    objects.track('topic', 'obj', objectId, 900)

    expect(objects.sweep(1_500)).to.have.lengthOf(0)
    expect(objects.sweep(1_900)).to.have.lengthOf(1)
  })

  it('enforces the per-topic object cap for peer-initiated objects', () => {
    const objects = store({ maxObjectsPerTopic: 2, maxObjectsPerPeerPerTopic: 10 })
    objects.addTopic('topic')

    expect(objects.track('topic', 'a', objectId, 0, 'p1').created).to.be.true()
    expect(objects.track('topic', 'b', objectId, 0, 'p2').created).to.be.true()

    const rejected = objects.track('topic', 'c', objectId, 0, 'p3')
    expect(rejected.created).to.be.false()
    expect(rejected.rejection).to.equal('object-count-per-topic')
  })

  it('enforces the per-peer object cap', () => {
    const objects = store({ maxObjectsPerPeerPerTopic: 2, maxObjectsPerTopic: 10 })
    objects.addTopic('topic')

    objects.track('topic', 'a', objectId, 0, 'p1')
    objects.track('topic', 'b', objectId, 0, 'p1')

    const rejected = objects.track('topic', 'c', objectId, 0, 'p1')
    expect(rejected.rejection).to.equal('object-count-per-peer')

    expect(objects.track('topic', 'c', objectId, 0, 'p2').created).to.be.true()
  })

  it('local tracking bypasses the caps', () => {
    const objects = store({ maxObjectsPerTopic: 1, maxObjectsPerPeerPerTopic: 1 })
    objects.addTopic('topic')

    expect(objects.track('topic', 'a', objectId, 0).created).to.be.true()
    expect(objects.track('topic', 'b', objectId, 0).created).to.be.true()
  })

  it('forget releases per-peer budget', () => {
    const objects = store({ maxObjectsPerPeerPerTopic: 1, maxObjectsPerTopic: 10 })
    objects.addTopic('topic')

    objects.track('topic', 'a', objectId, 0, 'p1')
    expect(objects.track('topic', 'b', objectId, 0, 'p1').rejection).to.equal('object-count-per-peer')

    objects.forget('topic', 'a')
    expect(objects.track('topic', 'b', objectId, 0, 'p1').created).to.be.true()
  })

  it('sweep releases per-peer budget', () => {
    const objects = store({ maxObjectsPerPeerPerTopic: 1, maxObjectsPerTopic: 10 })
    objects.addTopic('topic')

    objects.track('topic', 'a', objectId, 0, 'p1')
    objects.sweep(2_000)

    expect(objects.track('topic', 'b', objectId, 2_000, 'p1').created).to.be.true()
  })

  it('removePeer clears views, last-sent, advertised and budget', () => {
    const objects = store()
    objects.addTopic('topic')

    const record = objects.track('topic', 'a', objectId, 0, 'p1').record

    if (record == null) {
      throw new Error('expected record')
    }

    record.views.set('p1', uint8ArrayFromString('view'))
    record.lastSentMetadata.set('p1', uint8ArrayFromString('meta'))
    record.advertisedTo.add('p1')

    objects.removePeer('p1')

    expect(record.views.has('p1')).to.be.false()
    expect(record.lastSentMetadata.has('p1')).to.be.false()
    expect(record.advertisedTo.has('p1')).to.be.false()
  })

  it('removeTopic drops all object state for the topic', () => {
    const objects = store()
    objects.addTopic('topic')
    objects.track('topic', 'a', objectId, 0)

    objects.removeTopic('topic')

    expect(objects.get('topic', 'a')).to.be.undefined()
    expect(objects.track('topic', 'a', objectId, 0).created).to.be.false()
  })

  it('a flood of unique objects from one peer stays bounded', () => {
    const objects = store({ maxObjectsPerPeerPerTopic: 8, maxObjectsPerTopic: 1_000 })
    objects.addTopic('topic')

    let created = 0

    for (let i = 0; i < 10_000; i++) {
      if (objects.track('topic', `obj-${i}`, objectId, 0, 'attacker').created) {
        created++
      }
    }

    expect(created).to.equal(8)
  })
})
