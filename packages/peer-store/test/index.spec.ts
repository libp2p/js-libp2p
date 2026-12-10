/* eslint-env mocha */
/* eslint max-nested-callbacks: ["error", 6] */

import { generateKeyPair } from '@libp2p/crypto/keys'
import { start, stop } from '@libp2p/interface'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { RecordEnvelope, PeerRecord } from '@libp2p/peer-record'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import { MemoryDatastore } from 'datastore-core/memory'
import delay from 'delay'
import { TypedEventEmitter } from 'main-event'
import sinon from 'sinon'
import { persistentPeerStore } from '../src/index.ts'
import { Peer as PeerPB } from '../src/pb/peer.ts'
import { peerIdToDatastoreKey } from '../src/utils/peer-id-to-datastore-key.ts'
import type { PersistentPeerStoreComponents } from '../src/index.ts'
import type { Libp2pEvents, Peer, PeerId, PrivateKey, PeerStore } from '@libp2p/interface'
import type { Multiaddr } from '@multiformats/multiaddr'
import type { Datastore } from 'interface-datastore'
import type { TypedEventTarget } from 'main-event'

const addr1 = multiaddr('/ip4/127.0.0.1/tcp/8000')

function slowDownPuts (datastore: Datastore, ms: number): void {
  const put = datastore.put.bind(datastore)

  datastore.put = async (...args) => {
    await delay(ms)
    return put(...args)
  }
}

describe('PersistentPeerStore', () => {
  let key: PrivateKey
  let otherKey: PrivateKey
  let peerId: PeerId
  let otherPeerId: PeerId
  let peerStore: PeerStore
  let events: TypedEventTarget<Libp2pEvents>
  let components: PersistentPeerStoreComponents

  beforeEach(async () => {
    key = await generateKeyPair('Ed25519')
    peerId = peerIdFromPrivateKey(key)
    otherKey = await generateKeyPair('Ed25519')
    otherPeerId = peerIdFromPrivateKey(otherKey)
    events = new TypedEventEmitter()
    components = {
      peerId,
      events,
      datastore: new MemoryDatastore(),
      logger: defaultLogger()
    }
    peerStore = persistentPeerStore(components)
  })

  it('has an empty map of peers', async () => {
    const peers = await peerStore.all()
    expect(peers.length).to.equal(0)
  })

  describe('has', () => {
    it('has peer data', async () => {
      await expect(peerStore.has(otherPeerId)).to.eventually.be.false()
      await peerStore.save(otherPeerId, {
        multiaddrs: [
          addr1
        ]
      })
      await expect(peerStore.has(otherPeerId)).to.eventually.be.true()
    })
  })

  describe('delete', () => {
    it('deletes peer data', async () => {
      await expect(peerStore.has(otherPeerId)).to.eventually.be.false()
      await peerStore.save(otherPeerId, {
        multiaddrs: [
          addr1
        ]
      })
      await expect(peerStore.has(otherPeerId)).to.eventually.be.true()
      await peerStore.delete(otherPeerId)
      await expect(peerStore.has(otherPeerId)).to.eventually.be.false()
    })

    it('does not allow deleting the self peer', async () => {
      await expect(peerStore.has(peerId)).to.eventually.be.false()
      await peerStore.save(peerId, {
        multiaddrs: [
          addr1
        ]
      })
      await peerStore.delete(peerId)
      await expect(peerStore.has(peerId)).to.eventually.be.true()
    })
  })

  describe('tags', () => {
    it('tags a peer', async () => {
      const name = 'a-tag'
      const peer = await peerStore.save(otherPeerId, {
        tags: {
          [name]: {}
        }
      })

      expect(peer).to.have.property('tags')
        .that.deep.equals(new Map([[name, { value: 0 }]]), 'Peer did not contain tag')
    })

    it('tags a peer with a value', async () => {
      const name = 'a-tag'
      const value = 50
      const peer = await peerStore.save(peerId, {
        tags: {
          [name]: { value }
        }
      })

      expect(peer).to.have.property('tags')
        .that.deep.equals(new Map([[name, { value }]]), 'Peer did not contain tag with a value')
    })

    it('tags a peer with a valid value', async () => {
      const name = 'a-tag'

      await expect(peerStore.save(peerId, {
        tags: {
          [name]: { value: -1 }
        }
      }), 'PeerStore contain tag for peer where value was too small')
        .to.eventually.be.rejected().with.property('name', 'InvalidParametersError')

      await expect(peerStore.save(peerId, {
        tags: {
          [name]: { value: 101 }
        }
      }), 'PeerStore contain tag for peer where value was too large')
        .to.eventually.be.rejected().with.property('name', 'InvalidParametersError')

      await expect(peerStore.save(peerId, {
        tags: {
          [name]: { value: 5.5 }
        }
      }), 'PeerStore contain tag for peer where value was not an integer')
        .to.eventually.be.rejected().with.property('name', 'InvalidParametersError')
    })

    it('tags a peer with an expiring value', async () => {
      const name = 'a-tag'
      const value = 50
      const peer = await peerStore.save(peerId, {
        tags: {
          [name]: {
            value,
            ttl: 50
          }
        }
      })

      expect(peer).to.have.property('tags')
        .that.has.key(name)

      await delay(100)

      const updatedPeer = await peerStore.get(peerId)

      expect(updatedPeer).to.have.property('tags')
        .that.does.not.have.key(name)
    })

    it('un-tags a peer', async () => {
      const name = 'a-tag'
      const peer = await peerStore.save(peerId, {
        tags: {
          [name]: {}
        }
      })

      expect(peer).to.have.property('tags')
        .that.has.key(name)

      const updatedPeer = await peerStore.patch(peerId, {
        tags: {}
      })

      expect(updatedPeer).to.have.property('tags')
        .that.does.not.have.key(name)
    })
  })

  describe('peer record', () => {
    it('consumes a peer record, creating a peer', async () => {
      const peerRecord = new PeerRecord({
        peerId,
        multiaddrs: [
          multiaddr('/ip4/127.0.0.1/tcp/1234')
        ]
      })
      const signedPeerRecord = await RecordEnvelope.seal(peerRecord, key)

      await expect(peerStore.has(peerId)).to.eventually.be.false()
      await peerStore.consumePeerRecord(signedPeerRecord.marshal())
      await expect(peerStore.has(peerId)).to.eventually.be.true()

      const peer = await peerStore.get(peerId)
      expect(peer.addresses.map(({ multiaddr, isCertified }) => ({
        isCertified,
        multiaddr: multiaddr.toString()
      }))).to.deep.equal([{
        isCertified: true,
        multiaddr: '/ip4/127.0.0.1/tcp/1234'
      }])
    })

    it('overwrites old addresses with those from a peer record', async () => {
      await peerStore.patch(peerId, {
        multiaddrs: [
          multiaddr('/ip4/127.0.0.1/tcp/1234')
        ]
      })

      const peerRecord = new PeerRecord({
        peerId,
        multiaddrs: [
          multiaddr('/ip4/127.0.0.1/tcp/4567')
        ]
      })
      const signedPeerRecord = await RecordEnvelope.seal(peerRecord, key)

      await peerStore.consumePeerRecord(signedPeerRecord.marshal())

      await expect(peerStore.has(peerId)).to.eventually.be.true()

      const peer = await peerStore.get(peerId)
      expect(peer.addresses.map(({ multiaddr, isCertified }) => ({
        isCertified,
        multiaddr: multiaddr.toString()
      }))).to.deep.equal([{
        isCertified: true,
        multiaddr: '/ip4/127.0.0.1/tcp/4567'
      }])
    })

    it('ignores older peer records', async () => {
      const oldSignedPeerRecord = await RecordEnvelope.seal(new PeerRecord({
        peerId,
        multiaddrs: [
          multiaddr('/ip4/127.0.0.1/tcp/1234')
        ],
        seqNumber: 1n
      }), key)

      const newSignedPeerRecord = await RecordEnvelope.seal(new PeerRecord({
        peerId,
        multiaddrs: [
          multiaddr('/ip4/127.0.0.1/tcp/4567')
        ],
        seqNumber: 2n
      }), key)

      await expect(peerStore.consumePeerRecord(newSignedPeerRecord.marshal())).to.eventually.equal(true)
      await expect(peerStore.consumePeerRecord(oldSignedPeerRecord.marshal())).to.eventually.equal(false)

      const peer = await peerStore.get(peerId)
      expect(peer.addresses.map(({ multiaddr, isCertified }) => ({
        isCertified,
        multiaddr: multiaddr.toString()
      }))).to.deep.equal([{
        isCertified: true,
        multiaddr: '/ip4/127.0.0.1/tcp/4567'
      }])
    })

    it('ignores record for unexpected peer', async () => {
      const signedPeerRecord = await RecordEnvelope.seal(new PeerRecord({
        peerId,
        multiaddrs: [
          multiaddr('/ip4/127.0.0.1/tcp/4567')
        ]
      }), key)

      await expect(peerStore.has(peerId)).to.eventually.be.false()
      await expect(peerStore.consumePeerRecord(signedPeerRecord.marshal(), {
        expectedPeer: otherPeerId
      })).to.eventually.equal(false)
      await expect(peerStore.has(peerId)).to.eventually.be.false()
    })

    it('ignores record where the signing key does not match the peer in the record', async () => {
      const signingKey = await generateKeyPair('Ed25519')
      const signingPeerId = peerIdFromPrivateKey(signingKey)

      // the record names `otherPeerId` but is signed by `signingPeerId`
      const signedPeerRecord = await RecordEnvelope.seal(new PeerRecord({
        peerId: otherPeerId,
        multiaddrs: [
          multiaddr('/ip4/127.0.0.1/tcp/4567')
        ]
      }), signingKey)

      await expect(peerStore.consumePeerRecord(signedPeerRecord.marshal(), {
        expectedPeer: signingPeerId
      })).to.eventually.equal(false)
      await expect(peerStore.has(otherPeerId)).to.eventually.be.false()
    })

    it('does not overwrite addresses with a record signed by another peer', async () => {
      const signingKey = await generateKeyPair('Ed25519')

      const signedPeerRecord = await RecordEnvelope.seal(new PeerRecord({
        peerId: otherPeerId,
        multiaddrs: [
          multiaddr('/ip4/127.0.0.1/tcp/1234')
        ],
        seqNumber: 2n
      }), otherKey)

      await expect(peerStore.consumePeerRecord(signedPeerRecord.marshal())).to.eventually.equal(true)

      // the record names `otherPeerId` but is signed by `signingKey` - the sequence
      // number is higher than the stored one so it cannot be what rejects the record
      const mismatchedSignedPeerRecord = await RecordEnvelope.seal(new PeerRecord({
        peerId: otherPeerId,
        multiaddrs: [
          multiaddr('/ip4/127.0.0.1/tcp/4567')
        ],
        seqNumber: 10n
      }), signingKey)

      await expect(peerStore.consumePeerRecord(mismatchedSignedPeerRecord.marshal())).to.eventually.equal(false)

      const peer = await peerStore.get(otherPeerId)
      expect(peer.addresses.map(({ multiaddr, isCertified }) => ({
        isCertified,
        multiaddr: multiaddr.toString()
      }))).to.deep.equal([{
        isCertified: true,
        multiaddr: '/ip4/127.0.0.1/tcp/1234'
      }])
      expect(peer).to.have.property('peerRecordEnvelope')
        .that.deep.equals(signedPeerRecord.marshal())
    })

    it('allows queries', async () => {
      await peerStore.save(otherPeerId, {
        multiaddrs: [
          addr1
        ]
      })

      const allPeers = await peerStore.all({
        filters: [
          () => true
        ]
      })

      expect(allPeers).to.not.be.empty()

      const noPeers = await peerStore.all({
        filters: [
          () => false
        ]
      })

      expect(noPeers).to.be.empty()
    })
  })

  describe('expiry', () => {
    it('should expire multiaddrs', async () => {
      const peerStore = persistentPeerStore(components, {
        maxAddressAge: 100
      })

      await peerStore.save(otherPeerId, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/1234')
        ]
      })

      await expect(peerStore.get(otherPeerId)).to.eventually.have.property('addresses')
        .with.lengthOf(1)

      await delay(500)

      await expect(peerStore.get(otherPeerId)).to.eventually.have.property('addresses')
        .with.lengthOf(0, 'did not expire multiaddrs')
    })

    it('should not expire a newly added multiaddr early', async () => {
      const peerStore = persistentPeerStore(components, {
        maxAddressAge: 1500
      })

      await peerStore.merge(otherPeerId, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/1234')
        ]
      })

      // age the first multiaddr but keep it alive, so it is still present
      // when the second is added
      await delay(1000)

      // the second multiaddr is observed now, so should outlive the first
      await peerStore.merge(otherPeerId, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/5678')
        ]
      })

      // enough to expire the first multiaddr, but not the second
      await delay(1000)

      const peer = await peerStore.get(otherPeerId)
      expect(peer.addresses.map(({ multiaddr }) => multiaddr.toString())).to.deep.equal([
        '/ip4/123.123.123.123/tcp/5678'
      ], 'expired a newly added multiaddr')
    })

    describe('restoring expired multiaddrs', () => {
      const maxAddressAge = 100
      let clock: sinon.SinonFakeTimers

      beforeEach(() => {
        peerStore = persistentPeerStore(components, { maxAddressAge })
        clock = sinon.useFakeTimers({ now: Date.now(), toFake: ['Date'] })
      })

      afterEach(() => {
        clock.restore()
      })

      async function expectRestored (store: (peerId: PeerId, data: { multiaddrs: Multiaddr[] }) => Promise<Peer>): Promise<void> {
        await store(otherPeerId, { multiaddrs: [addr1] })
        clock.tick(maxAddressAge)

        await expect(peerStore.get(otherPeerId)).to.eventually.have.property('addresses')
          .with.lengthOf(0, 'did not expire multiaddr')

        const listener = sinon.stub()
        events.addEventListener('peer:update', listener)

        await store(otherPeerId, { multiaddrs: [addr1] })
        clock.tick(maxAddressAge - 1)

        const peer = await peerStore.get(otherPeerId)
        expect(peer.addresses.map(({ multiaddr }) => multiaddr.toString())).to.deep.equal([
          addr1.toString()
        ], 'did not restore expired multiaddr')

        expect(listener.callCount).to.equal(1, 'did not emit peer:update')
        expect(listener.getCall(0).args[0].detail.previous.addresses).to.be.empty()
      }

      it('should restore an expired multiaddr when it is merged again', async () => {
        await expectRestored(async (peerId, data) => peerStore.merge(peerId, data))
      })

      it('should restore an expired multiaddr when it is patched again', async () => {
        await expectRestored(async (peerId, data) => peerStore.patch(peerId, data))
      })

      it('should not restore an expired multiaddr that is not stored again', async () => {
        await peerStore.merge(otherPeerId, { multiaddrs: [addr1] })
        clock.tick(maxAddressAge)

        await peerStore.merge(otherPeerId, { tags: { foo: { value: 5 } } })

        await expect(peerStore.get(otherPeerId)).to.eventually.have.property('addresses')
          .with.lengthOf(0, 'restored a multiaddr that was not stored again')
      })
    })

    it('should not expire self peer multiaddrs', async () => {
      const peerStore = persistentPeerStore(components, {
        maxAddressAge: 100
      })

      await peerStore.patch(components.peerId, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/1234')
        ]
      })

      await expect(peerStore.get(components.peerId)).to.eventually.have.property('addresses')
        .with.lengthOf(1)

      await delay(500)

      await expect(peerStore.get(components.peerId)).to.eventually.have.property('addresses')
        .with.lengthOf(1, 'deleted own multiaddrs')
    })

    it('should keep self peer multiaddrs when merging after maxAddressAge', async () => {
      const clock = sinon.useFakeTimers({ now: Date.now(), toFake: ['Date'] })

      try {
        const peerStore = persistentPeerStore(components, {
          maxAddressAge: 100
        })
        const listener = sinon.stub()
        events.addEventListener('self:peer:update', listener)

        await peerStore.patch(components.peerId, { multiaddrs: [addr1] })
        clock.tick(500)

        await peerStore.patch(components.peerId, { multiaddrs: [addr1] })
        expect(listener.callCount).to.equal(1, 'emitted self:peer:update for unchanged addresses')

        await peerStore.merge(components.peerId, { protocols: ['/foo/1.0.0'] })

        await expect(peerStore.get(components.peerId)).to.eventually.have.property('addresses')
          .with.lengthOf(1, 'dropped own multiaddrs')
      } finally {
        clock.restore()
      }
    })

    it('should evict expired peers from .has', async () => {
      const peerStore = persistentPeerStore(components, {
        maxAddressAge: 50,
        maxPeerAge: 100
      })

      await peerStore.save(otherPeerId, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/1234')
        ]
      })

      await expect(peerStore.has(otherPeerId)).to.eventually.be.true()

      await delay(500)

      await expect(peerStore.has(otherPeerId)).to.eventually.be.false('did not evict expired peer')
    })

    it('should evict expired peers from .get', async () => {
      const peerStore = persistentPeerStore(components, {
        maxAddressAge: 50,
        maxPeerAge: 100
      })

      await peerStore.save(otherPeerId, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/1234')
        ]
      })

      await expect(peerStore.get(otherPeerId)).to.eventually.be.ok()

      await delay(500)

      await expect(peerStore.get(otherPeerId)).to.eventually.be.rejected()
        .with.property('name', 'NotFoundError')
    })

    it('should evict expired peers from .all', async () => {
      const peerStore = persistentPeerStore(components, {
        maxAddressAge: 50,
        maxPeerAge: 100
      })

      await peerStore.save(otherPeerId, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/1234')
        ]
      })

      expect((await peerStore.all()).map(peer => peer.id))
        .to.deep.include(otherPeerId)

      await delay(500)

      expect((await peerStore.all()).map(peer => peer.id))
        .to.not.deep.include(otherPeerId)
    })

    it('should evict before merging', async () => {
      const peerStore = persistentPeerStore(components, {
        maxAddressAge: 50,
        maxPeerAge: 100
      })

      await peerStore.save(otherPeerId, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/1234')
        ],
        tags: {
          tagA: {
            value: 100
          }
        }
      })

      const peer1 = await peerStore.get(otherPeerId)
      expect(peer1.tags.has('tagA')).to.be.true()

      await delay(500)

      await peerStore.merge(otherPeerId, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/1234')
        ],
        tags: {
          tagB: {
            value: 100
          }
        }
      })

      const peer2 = await peerStore.get(otherPeerId)
      expect(peer2.tags.has('tagA')).to.be.false('did not evict before merge')
      expect(peer2.tags.has('tagB')).to.be.true()
    })

    it('should evict before patching', async () => {
      const peerStore = persistentPeerStore(components, {
        maxAddressAge: 50,
        maxPeerAge: 100
      })

      await peerStore.save(otherPeerId, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/1234')
        ],
        tags: {
          tagA: {
            value: 100
          }
        }
      })

      const peer1 = await peerStore.get(otherPeerId)
      expect(peer1.tags.has('tagA')).to.be.true()

      await delay(500)

      await peerStore.patch(otherPeerId, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/1234')
        ]
      })

      const peer2 = await peerStore.get(otherPeerId)
      expect(peer2.tags.has('tagA')).to.be.false('did not evict before patch')
    })

    it('should keep peer data if it is updated', async () => {
      const peerStore = persistentPeerStore(components, {
        maxAddressAge: 50,
        maxPeerAge: 200
      })

      await peerStore.save(otherPeerId, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/1234')
        ]
      })

      await expect(peerStore.has(otherPeerId)).to.eventually.be.true()

      // update peer beyond `maxPeerAge and it should still be present
      for (let i = 0; i < 10; i++) {
        // enough to expire multiaddrs but not peers
        await delay(50)

        await expect(peerStore.has(otherPeerId)).to.eventually.be.true(`did not have peer after ${i * 100}ms`)

        // update peer
        await peerStore.merge(otherPeerId, {
          multiaddrs: [
            multiaddr('/ip4/123.123.123.123/tcp/1234')
          ]
        })
      }
    })

    it('should not expire a connected peer', async () => {
      const peerStore = persistentPeerStore(components, {
        maxAddressAge: 50,
        maxPeerAge: 100
      })

      await peerStore.save(otherPeerId, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/1234')
        ]
      })

      events.safeDispatchEvent('peer:connect', { detail: otherPeerId })

      await delay(500)

      await expect(peerStore.get(otherPeerId)).to.eventually.be.ok('expired a connected peer')
      expect((await peerStore.all()).map(peer => peer.id))
        .to.deep.include(otherPeerId)
    })

    it('should measure peer age from the moment it disconnected', async () => {
      const peerStore = persistentPeerStore(components, {
        maxAddressAge: 50,
        maxPeerAge: 200
      })

      await peerStore.save(otherPeerId, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/1234')
        ]
      })

      events.safeDispatchEvent('peer:connect', { detail: otherPeerId })

      // connected for longer than `maxPeerAge` with no writes to the record
      await delay(500)

      events.safeDispatchEvent('peer:disconnect', { detail: otherPeerId })

      // a read queued behind the disconnect write
      await expect(peerStore.get(otherPeerId)).to.eventually.be.ok('expired a peer as it disconnected')

      await delay(50)

      await expect(peerStore.get(otherPeerId)).to.eventually.be.ok('expired a peer before maxPeerAge had passed since it disconnected')

      await delay(500)

      await expect(peerStore.get(otherPeerId)).to.eventually.be.rejected()
        .with.property('name', 'NotFoundError')
    })

    it('should keep a peer that reconnects while its disconnect is being recorded', async () => {
      const peerStore = persistentPeerStore(components, {
        maxAddressAge: 50,
        maxPeerAge: 100
      })

      await peerStore.save(otherPeerId, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/1234')
        ]
      })

      events.safeDispatchEvent('peer:connect', { detail: otherPeerId })
      events.safeDispatchEvent('peer:disconnect', { detail: otherPeerId })
      events.safeDispatchEvent('peer:connect', { detail: otherPeerId })

      await delay(500)

      await expect(peerStore.get(otherPeerId)).to.eventually.be.ok('expired a reconnected peer')
    })

    it('should not create a record when a peer with no record disconnects', async () => {
      events.safeDispatchEvent('peer:connect', { detail: otherPeerId })
      events.safeDispatchEvent('peer:disconnect', { detail: otherPeerId })

      await delay(50)

      await expect(peerStore.has(otherPeerId)).to.eventually.be.false()
    })

    it('should treat a peer as connected until its disconnect has been recorded', async () => {
      // not shared with the peer store from `beforeEach`, which would take the
      // peer's lock first
      const events = new TypedEventEmitter<Libp2pEvents>()
      const peerStore = persistentPeerStore({
        ...components,
        events
      }, {
        maxAddressAge: 50,
        maxPeerAge: 100
      })

      await peerStore.save(otherPeerId, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/1234')
        ]
      })

      events.safeDispatchEvent('peer:connect', { detail: otherPeerId })

      await delay(300)

      slowDownPuts(components.datastore, 100)
      events.safeDispatchEvent('peer:disconnect', { detail: otherPeerId })
      await delay(10)

      // `all` takes no lock so it runs while the disconnect is being written
      expect((await peerStore.all()).map(peer => peer.id))
        .to.deep.include(otherPeerId, 'expired a peer while its disconnect was being recorded')
    })
  })

  describe('stop', () => {
    const init = {
      maxAddressAge: 50,
      maxPeerAge: 200
    }
    // not shared with the peer store from the outer `beforeEach`, which would
    // take each peer's lock first
    let connectionEvents: TypedEventTarget<Libp2pEvents>
    let store: PeerStore

    async function saveRecord (id: PeerId): Promise<void> {
      await store.save(id, {
        multiaddrs: [
          multiaddr('/ip4/123.123.123.123/tcp/1234')
        ]
      })
    }

    async function storedUpdated (id: PeerId): Promise<number | undefined> {
      return PeerPB.decode(await components.datastore.get(peerIdToDatastoreKey(id))).updated
    }

    beforeEach(() => {
      connectionEvents = new TypedEventEmitter()
      store = persistentPeerStore({
        ...components,
        events: connectionEvents
      }, init)
    })

    it('should record the disconnect of peers that are connected when it stops', async () => {
      await saveRecord(otherPeerId)
      connectionEvents.safeDispatchEvent('peer:connect', { detail: otherPeerId })

      // connected for longer than `maxPeerAge` with no writes to the record
      await delay(500)

      // libp2p closes connections on stop without emitting `peer:disconnect`
      await stop(store)

      // a restarted node reading the same datastore
      const restarted = persistentPeerStore({
        ...components,
        events: new TypedEventEmitter()
      }, init)

      await expect(restarted.get(otherPeerId)).to.eventually.be.ok('expired a peer that was connected when the node stopped')
    })

    it('should record the disconnect of every connected peer', async () => {
      const peers = [
        otherPeerId,
        peerIdFromPrivateKey(await generateKeyPair('Ed25519')),
        peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
      ]

      for (const id of peers) {
        await saveRecord(id)
        connectionEvents.safeDispatchEvent('peer:connect', { detail: id })
      }

      await delay(10)
      const stopping = Date.now()
      await stop(store)

      for (const id of peers) {
        expect(await storedUpdated(id)).to.be.at.least(stopping, `did not record the disconnect of ${id}`)
      }
    })

    it('should not rewrite peers that disconnected before it stops', async () => {
      await saveRecord(otherPeerId)
      connectionEvents.safeDispatchEvent('peer:connect', { detail: otherPeerId })
      connectionEvents.safeDispatchEvent('peer:disconnect', { detail: otherPeerId })

      // let the disconnect be recorded
      await delay(50)
      const disconnected = await storedUpdated(otherPeerId)

      await delay(10)
      await stop(store)

      expect(await storedUpdated(otherPeerId)).to.equal(disconnected)
    })

    it('should not create a record for a connected peer that has none', async () => {
      connectionEvents.safeDispatchEvent('peer:connect', { detail: otherPeerId })

      await stop(store)

      expect(await components.datastore.has(peerIdToDatastoreKey(otherPeerId))).to.be.false()
    })

    it('should record the other disconnects when one fails', async () => {
      const failingPeer = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))

      for (const id of [failingPeer, otherPeerId]) {
        await saveRecord(id)
        connectionEvents.safeDispatchEvent('peer:connect', { detail: id })
      }

      const get = components.datastore.get.bind(components.datastore)
      const failingKey = peerIdToDatastoreKey(failingPeer).toString()
      components.datastore.get = async (key, options) => {
        if (key.toString() === failingKey) {
          throw new Error('Urk!')
        }

        return get(key, options)
      }

      await delay(10)
      const stopping = Date.now()
      await expect(stop(store)).to.eventually.be.undefined()

      expect(await storedUpdated(otherPeerId)).to.be.at.least(stopping)
    })

    it('should not lose a write that is in progress when it stops', async () => {
      await saveRecord(otherPeerId)
      connectionEvents.safeDispatchEvent('peer:connect', { detail: otherPeerId })

      slowDownPuts(components.datastore, 100)
      const merging = store.merge(otherPeerId, {
        tags: {
          tagA: {}
        }
      })
      await delay(10)

      await stop(store)
      await merging

      const record = PeerPB.decode(await components.datastore.get(peerIdToDatastoreKey(otherPeerId)))
      expect(record.tags.has('tagA')).to.be.true('the disconnect overwrote a merge')
    })

    it('should finish recording disconnects before it stops', async () => {
      await saveRecord(otherPeerId)

      const stamped = Date.now()
      connectionEvents.safeDispatchEvent('peer:connect', { detail: otherPeerId })
      await delay(10)

      slowDownPuts(components.datastore, 100)
      connectionEvents.safeDispatchEvent('peer:disconnect', { detail: otherPeerId })

      await stop(store)

      expect(await storedUpdated(otherPeerId)).to.be.greaterThan(stamped, 'stopped before the disconnect was recorded')
    })

    it('should not write anything when stopped twice', async () => {
      await saveRecord(otherPeerId)
      connectionEvents.safeDispatchEvent('peer:connect', { detail: otherPeerId })

      await stop(store)

      const put = sinon.spy(components.datastore, 'put')
      await stop(store)

      expect(put.called).to.be.false()
    })

    it('should not treat peers as connected after it stops', async () => {
      await saveRecord(otherPeerId)
      connectionEvents.safeDispatchEvent('peer:connect', { detail: otherPeerId })

      await stop(store)
      await start(store)
      await delay(500)

      await expect(store.get(otherPeerId)).to.eventually.be.rejected()
        .with.property('name', 'NotFoundError')
    })

    it('should track connections again after it restarts', async () => {
      await saveRecord(otherPeerId)

      await stop(store)
      await start(store)

      connectionEvents.safeDispatchEvent('peer:connect', { detail: otherPeerId })
      await delay(500)

      await expect(store.get(otherPeerId)).to.eventually.be.ok('expired a peer connected after a restart')

      const disconnecting = Date.now()
      connectionEvents.safeDispatchEvent('peer:disconnect', { detail: otherPeerId })
      await delay(50)

      expect(await storedUpdated(otherPeerId)).to.be.at.least(disconnecting)
    })
  })

  it('should return peerInfo', async () => {
    const peerStore = persistentPeerStore(components)

    await peerStore.save(otherPeerId, {
      multiaddrs: [
        multiaddr('/ip4/123.123.123.123/tcp/1234')
      ]
    })

    await expect(peerStore.getInfo(otherPeerId)).to.eventually.deep.equal({
      id: otherPeerId,
      multiaddrs: [
        multiaddr('/ip4/123.123.123.123/tcp/1234')
      ]
    })
  })

  it('should not include peer id in multiaddrs in returned peerInfo', async () => {
    const peerStore = persistentPeerStore(components)

    await peerStore.save(otherPeerId, {
      multiaddrs: [
        multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${otherPeerId}`)
      ]
    })

    await expect(peerStore.getInfo(otherPeerId)).to.eventually.deep.equal({
      id: otherPeerId,
      multiaddrs: [
        multiaddr('/ip4/123.123.123.123/tcp/1234')
      ]
    })
  })

  it('should serialize peerInfo', async () => {
    const peerStore = persistentPeerStore(components)

    await peerStore.save(otherPeerId, {
      multiaddrs: [
        multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${otherPeerId}`)
      ]
    })

    expect(JSON.parse(JSON.stringify(await peerStore.getInfo(otherPeerId)))).to.deep.equal({
      id: otherPeerId.toString(),
      multiaddrs: [
        '/ip4/123.123.123.123/tcp/1234'
      ]
    })
  })

  it('should allow concurrent merging', async () => {
    const peerStore = persistentPeerStore(components)

    expect(peerStore).to.have.nested.property('store.locks')
      .that.has.property('size', 0)

    const p1 = peerStore.merge(otherPeerId, {
      multiaddrs: [
        multiaddr('/ip4/123.123.123.123/tcp/1234')
      ]
    })

    const p2 = peerStore.merge(otherPeerId, {
      multiaddrs: [
        multiaddr('/ip4/123.123.123.123/tcp/4567')
      ]
    })

    expect(peerStore).to.have.nested.property('store.locks')
      .that.has.property('size', 1)

    await Promise.all([p1, p2])

    const peer = await peerStore.get(otherPeerId)

    expect(peer.addresses).to.have.lengthOf(2)
    expect(peerStore).to.have.nested.property('store.locks')
      .that.has.property('size', 0)
  })
})
