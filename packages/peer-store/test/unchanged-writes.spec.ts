/* eslint-env mocha */

import { generateKeyPair } from '@libp2p/crypto/keys'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import { MemoryDatastore } from 'datastore-core/memory'
import { TypedEventEmitter } from 'main-event'
import sinon from 'sinon'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { persistentPeerStore } from '../src/index.ts'
import { Peer as PeerPB } from '../src/pb/peer.ts'
import { peerIdToDatastoreKey } from '../src/utils/peer-id-to-datastore-key.ts'
import type { Libp2pEvents, PeerData, PeerId, PeerStore } from '@libp2p/interface'
import type { TypedEventTarget } from 'main-event'
import type { SinonFakeTimers, SinonSpy } from 'sinon'

const addr1 = multiaddr('/ip4/123.123.123.123/tcp/1234')
const addr2 = multiaddr('/ip4/123.123.123.123/tcp/5678')

const MAX_PEER_AGE = 100_000
const REFRESH_INTERVAL = MAX_PEER_AGE / 10
const MAX_ADDRESS_AGE = REFRESH_INTERVAL * 2

describe('unchanged writes', () => {
  let peerId: PeerId
  let otherPeerId: PeerId
  let peerStore: PeerStore
  let events: TypedEventTarget<Libp2pEvents>
  let datastore: MemoryDatastore
  let put: SinonSpy
  let clock: SinonFakeTimers

  beforeEach(async () => {
    peerId = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
    otherPeerId = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
    events = new TypedEventEmitter()
    datastore = new MemoryDatastore()
    peerStore = persistentPeerStore({
      peerId,
      events,
      datastore,
      logger: defaultLogger()
    }, {
      maxPeerAge: MAX_PEER_AGE,
      maxAddressAge: MAX_ADDRESS_AGE
    })
    clock = sinon.useFakeTimers({
      now: Date.now(),
      toFake: ['Date']
    })
    put = sinon.spy(datastore, 'put')
  })

  afterEach(() => {
    clock.restore()
  })

  async function storedUpdated (): Promise<number | undefined> {
    return PeerPB.decode(await datastore.get(peerIdToDatastoreKey(otherPeerId))).updated
  }

  it('does not write an identical merge within the refresh interval', async () => {
    await peerStore.merge(otherPeerId, { multiaddrs: [addr1] })
    const updated = await storedUpdated()
    expect(put.callCount).to.equal(1)

    clock.tick(REFRESH_INTERVAL - 1)

    const peer = await peerStore.merge(otherPeerId, { multiaddrs: [addr1] })

    expect(put.callCount).to.equal(1, 'rewrote an unchanged peer')
    expect(await storedUpdated()).to.equal(updated)
    expect(peer.addresses.map(({ multiaddr }) => multiaddr.toString())).to.deep.equal([
      addr1.toString()
    ])
    await expect(peerStore.get(otherPeerId)).to.eventually.deep.equal(peer)
  })

  it('does not write an identical patch within the refresh interval', async () => {
    await peerStore.patch(otherPeerId, { multiaddrs: [addr1] })
    expect(put.callCount).to.equal(1)

    clock.tick(REFRESH_INTERVAL - 1)

    await peerStore.patch(otherPeerId, { multiaddrs: [addr1] })

    expect(put.callCount).to.equal(1, 'rewrote an unchanged peer')
  })

  it('writes an identical save to refresh address observed times', async () => {
    await peerStore.save(otherPeerId, { multiaddrs: [addr1] })
    expect(put.callCount).to.equal(1)

    clock.tick(1)

    await peerStore.save(otherPeerId, { multiaddrs: [addr1] })

    expect(put.callCount).to.equal(2, 'did not refresh observed time')
  })

  it('writes an identical merge after the refresh interval', async () => {
    await peerStore.merge(otherPeerId, { multiaddrs: [addr1] })
    const updated = await storedUpdated()

    clock.tick(REFRESH_INTERVAL)

    await peerStore.merge(otherPeerId, { multiaddrs: [addr1] })

    expect(put.callCount).to.equal(2, 'did not refresh peer')
    expect(updated).to.be.a('number')
    expect(await storedUpdated()).to.be.greaterThan(updated as number)
  })

  it('writes an identical merge when the stored update is in the future', async () => {
    await peerStore.merge(otherPeerId, { multiaddrs: [addr1] })

    // clock went backwards
    clock.setSystemTime(Date.now() - 1_000)

    await peerStore.merge(otherPeerId, { multiaddrs: [addr1] })

    expect(put.callCount).to.equal(2, 'did not correct future update time')
    expect(await storedUpdated()).to.equal(Date.now())
  })

  it('writes a changed merge within the refresh interval', async () => {
    await peerStore.merge(otherPeerId, { multiaddrs: [addr1] })

    clock.tick(1)

    const peer = await peerStore.merge(otherPeerId, { multiaddrs: [addr2] })

    expect(put.callCount).to.equal(2, 'did not write changed peer')
    expect(peer.addresses.map(({ multiaddr }) => multiaddr.toString()).sort()).to.deep.equal([
      addr1.toString(),
      addr2.toString()
    ].sort())
  })

  const changes: Array<[string, Partial<PeerData>]> = [
    ['protocols', { protocols: ['/foo/1.0.0'] }],
    ['metadata', { metadata: { foo: uint8ArrayFromString('bar') } }],
    ['tag value', { tags: { foo: { value: 10 } } }],
    ['tag expiry', { tags: { foo: { value: 5, ttl: 60_000 } } }],
    ['peer record envelope', { peerRecordEnvelope: uint8ArrayFromString('envelope') }]
  ]

  for (const [name, data] of changes) {
    it(`writes a changed ${name} within the refresh interval`, async () => {
      await peerStore.merge(otherPeerId, {
        multiaddrs: [addr1],
        tags: { foo: { value: 5 } }
      })

      clock.tick(1)

      const peer = await peerStore.merge(otherPeerId, data)

      expect(put.callCount).to.equal(2, `did not write changed ${name}`)
      await expect(peerStore.get(otherPeerId)).to.eventually.deep.equal(peer)
    })
  }

  it('keeps a peer that is only refreshed by identical merges', async () => {
    await peerStore.merge(otherPeerId, { multiaddrs: [addr1] })

    // past maxAddressAge, so only `updated` keeps the peer alive
    for (let elapsed = REFRESH_INTERVAL / 2; elapsed <= MAX_PEER_AGE * 2; elapsed += REFRESH_INTERVAL / 2) {
      clock.tick(REFRESH_INTERVAL / 2)

      await expect(peerStore.has(otherPeerId)).to.eventually.be.true(`evicted peer after ${elapsed}ms`)

      await peerStore.merge(otherPeerId, { multiaddrs: [addr1] })
    }
  })

  it('emits peer:update only when the peer changes', async () => {
    const listener = sinon.stub()
    events.addEventListener('peer:update', listener)

    await peerStore.merge(otherPeerId, { multiaddrs: [addr1] })
    expect(listener.callCount).to.equal(1)

    // unchanged, not written
    await peerStore.merge(otherPeerId, { multiaddrs: [addr1] })
    expect(listener.callCount).to.equal(1)

    // unchanged, written to refresh
    clock.tick(REFRESH_INTERVAL)
    await peerStore.merge(otherPeerId, { multiaddrs: [addr1] })
    expect(put.callCount).to.equal(2)
    expect(listener.callCount).to.equal(1)

    // changed
    await peerStore.merge(otherPeerId, { multiaddrs: [addr2] })
    expect(listener.callCount).to.equal(2)
  })
})
