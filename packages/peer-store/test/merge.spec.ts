/* eslint-env mocha */
/* eslint max-nested-callbacks: ["error", 6] */

import { generateKeyPair } from '@libp2p/crypto/keys'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import { MemoryDatastore } from 'datastore-core/memory'
import { TypedEventEmitter } from 'main-event'
import { pEvent } from 'p-event'
import { persistentPeerStore } from '../src/index.ts'
import { Peer as PeerPB } from '../src/pb/peer.ts'
import { peerIdToDatastoreKey } from '../src/utils/peer-id-to-datastore-key.ts'
import type { Libp2pEvents, PeerId, PeerStore, PeerData, PeerUpdate } from '@libp2p/interface'
import type { Datastore } from 'interface-datastore'
import type { TypedEventTarget } from 'main-event'

const addr1 = multiaddr('/ip4/127.0.0.1/tcp/8000')
const addr2 = multiaddr('/ip4/20.0.0.1/tcp/8001')
const addr3 = multiaddr('/ip4/127.0.0.1/tcp/8002')

describe('merge', () => {
  let peerId: PeerId
  let otherPeerId: PeerId
  let peerStore: PeerStore
  let events: TypedEventTarget<Libp2pEvents>
  let datastore: Datastore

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
    })
  })

  it('limits the number of addresses stored for a peer', async () => {
    peerStore = persistentPeerStore({
      peerId,
      events,
      datastore,
      logger: defaultLogger()
    }, {
      maxAddresses: 2
    })

    await peerStore.merge(otherPeerId, {
      multiaddrs: [addr1]
    })

    const peer = await peerStore.merge(otherPeerId, {
      addresses: [{
        multiaddr: addr2,
        isCertified: false
      }, {
        multiaddr: addr3,
        isCertified: true
      }]
    })

    // certified addresses are preferred, then existing addresses
    expect(peer.addresses.map(({ multiaddr }) => multiaddr.toString()).sort()).to.deep.equal([
      addr1.toString(),
      addr3.toString()
    ].sort())
  })

  it('limits the number of addresses stored for a peer by default', async () => {
    const peer = await peerStore.merge(otherPeerId, {
      multiaddrs: new Array(1_000).fill(0).map((_, i) => multiaddr(`/ip4/127.0.0.1/tcp/${i + 1}`))
    })

    expect(peer.addresses).to.have.lengthOf(100)
  })

  it('does not limit the number of addresses stored for the self peer', async () => {
    const peer = await peerStore.merge(peerId, {
      multiaddrs: new Array(1_000).fill(0).map((_, i) => multiaddr(`/ip4/127.0.0.1/tcp/${i + 1}`))
    })

    expect(peer.addresses).to.have.lengthOf(1_000)
  })

  it('preserves the observed time of existing addresses', async () => {
    await peerStore.merge(otherPeerId, {
      multiaddrs: [addr1]
    })

    const before = PeerPB.decode(await datastore.get(peerIdToDatastoreKey(otherPeerId)))

    await new Promise(resolve => setTimeout(resolve, 10))

    await peerStore.merge(otherPeerId, {
      multiaddrs: [addr2]
    })

    const after = PeerPB.decode(await datastore.get(peerIdToDatastoreKey(otherPeerId)))
    const find = (pb: PeerPB, ma: typeof addr1): number | undefined => pb.addresses.find(a => multiaddr(a.multiaddr).equals(ma))?.observed

    expect(find(after, addr1)).to.equal(find(before, addr1))
    expect(find(after, addr2)).to.be.greaterThan(find(before, addr1) ?? Infinity)
  })

  it('emits peer:update event on merge', async () => {
    const eventPromise = pEvent(events, 'peer:update')

    await peerStore.merge(otherPeerId, {
      multiaddrs: [addr1, addr2]
    })

    await eventPromise
  })

  it('emits self:peer:update event on merge for self peer', async () => {
    const eventPromise = pEvent(events, 'self:peer:update')

    await peerStore.merge(peerId, {
      multiaddrs: [addr1, addr2]
    })

    await eventPromise
  })

  it('merges multiaddrs', async () => {
    const peer: PeerData = {
      multiaddrs: [
        addr1,
        addr2
      ],
      metadata: {
        foo: Uint8Array.from([0, 1, 2])
      },
      tags: {
        tag1: { value: 10 }
      },
      protocols: [
        '/foo/bar'
      ],
      peerRecordEnvelope: Uint8Array.from([3, 4, 5])
    }

    const original = await peerStore.save(otherPeerId, peer)
    const updated = await peerStore.merge(otherPeerId, {
      multiaddrs: [
        addr3
      ]
    })

    expect(updated).to.have.property('addresses').that.deep.equals([{
      multiaddr: addr1,
      isCertified: false
    }, {
      multiaddr: addr3,
      isCertified: false
    }, {
      multiaddr: addr2,
      isCertified: false
    }])

    // other fields should be untouched
    expect(updated).to.have.property('metadata').that.deep.equals(original.metadata)
    expect(updated).to.have.property('tags').that.deep.equals(original.tags)
    expect(updated).to.have.property('protocols').that.deep.equals(original.protocols)
    expect(updated).to.have.property('peerRecordEnvelope').that.deep.equals(original.peerRecordEnvelope)
  })

  it('merges metadata', async () => {
    const peer: PeerData = {
      multiaddrs: [
        addr1,
        addr2
      ],
      metadata: {
        foo: Uint8Array.from([0, 1, 2]),
        baz: Uint8Array.from([6, 7, 8])
      },
      tags: {
        tag1: { value: 10 }
      },
      protocols: [
        '/foo/bar'
      ],
      peerRecordEnvelope: Uint8Array.from([3, 4, 5])
    }

    const original = await peerStore.save(otherPeerId, peer)
    const updated = await peerStore.merge(otherPeerId, {
      metadata: {
        bar: Uint8Array.from([3, 4, 5]),
        baz: undefined
      }
    })

    expect(updated).to.have.property('metadata').that.deep.equals(
      new Map([
        ['foo', Uint8Array.from([0, 1, 2])],
        ['bar', Uint8Array.from([3, 4, 5])]
      ])
    )

    // other fields should be untouched
    expect(updated).to.have.property('addresses').that.deep.equals(original.addresses)
    expect(updated).to.have.property('tags').that.deep.equals(original.tags)
    expect(updated).to.have.property('protocols').that.deep.equals(original.protocols)
    expect(updated).to.have.property('peerRecordEnvelope').that.deep.equals(original.peerRecordEnvelope)
  })

  it('emits peer:update event when merging metadata', async () => {
    await peerStore.merge(otherPeerId, {
      metadata: {
        foo: Uint8Array.from([0, 1, 2])
      }
    })

    const eventPromise = pEvent<'peer:update', CustomEvent<PeerUpdate>>(events, 'peer:update')

    await peerStore.merge(otherPeerId, {
      metadata: {
        bar: Uint8Array.from([3, 4, 5])
      }
    })

    const event = await eventPromise
    expect([...(event.detail.previous?.metadata.keys() ?? [])]).to.deep.equal(['foo'])
    expect([...event.detail.peer.metadata.keys()]).to.deep.equal(['bar', 'foo'])
  })

  it('emits peer:update event with the previous multiaddrs when merging multiaddrs', async () => {
    await peerStore.merge(otherPeerId, {
      multiaddrs: [addr1]
    })

    const eventPromise = pEvent<'peer:update', CustomEvent<PeerUpdate>>(events, 'peer:update')

    await peerStore.merge(otherPeerId, {
      multiaddrs: [addr2]
    })

    const event = await eventPromise
    expect(event.detail.previous?.addresses.map(({ multiaddr }) => multiaddr.toString())).to.deep.equal([
      addr1.toString()
    ])
    expect(event.detail.peer.addresses.map(({ multiaddr }) => multiaddr.toString())).to.deep.equal([
      addr1.toString(),
      addr2.toString()
    ])
  })

  it('merges tags', async () => {
    const peer: PeerData = {
      multiaddrs: [
        addr1,
        addr2
      ],
      metadata: {
        foo: Uint8Array.from([0, 1, 2])
      },
      tags: {
        tag1: { value: 10 },
        tag3: { value: 50 }
      },
      protocols: [
        '/foo/bar'
      ],
      peerRecordEnvelope: Uint8Array.from([3, 4, 5])
    }

    const original = await peerStore.patch(otherPeerId, peer)
    const updated = await peerStore.merge(otherPeerId, {
      tags: {
        tag2: { value: 20 },
        tag3: undefined
      }
    })

    expect(updated).to.have.property('tags').that.deep.equals(
      new Map([
        ['tag1', { value: 10 }],
        ['tag2', { value: 20 }]
      ])
    )

    // other fields should be untouched
    expect(updated).to.have.property('addresses').that.deep.equals(original.addresses)
    expect(updated).to.have.property('metadata').that.deep.equals(original.metadata)
    expect(updated).to.have.property('protocols').that.deep.equals(original.protocols)
    expect(updated).to.have.property('peerRecordEnvelope').that.deep.equals(original.peerRecordEnvelope)
  })

  it('merges protocols', async () => {
    const peer: PeerData = {
      multiaddrs: [
        addr1,
        addr2
      ],
      metadata: {
        foo: Uint8Array.from([0, 1, 2])
      },
      tags: {
        tag1: { value: 10 }
      },
      protocols: [
        '/foo/bar'
      ],
      peerRecordEnvelope: Uint8Array.from([3, 4, 5])
    }

    const original = await peerStore.save(otherPeerId, peer)
    const updated = await peerStore.merge(otherPeerId, {
      protocols: [
        '/bar/foo'
      ]
    })

    expect(updated).to.have.property('protocols').that.deep.equals([
      '/bar/foo',
      '/foo/bar'
    ])

    // other fields should be untouched
    expect(updated).to.have.property('addresses').that.deep.equals(original.addresses)
    expect(updated).to.have.property('metadata').that.deep.equals(original.metadata)
    expect(updated).to.have.property('tags').that.deep.equals(original.tags)
    expect(updated).to.have.property('peerRecordEnvelope').that.deep.equals(original.peerRecordEnvelope)
  })

  it('merges peer record envelope', async () => {
    const peer: PeerData = {
      multiaddrs: [
        addr1,
        addr2
      ],
      metadata: {
        foo: Uint8Array.from([0, 1, 2])
      },
      tags: {
        tag1: { value: 10 }
      },
      protocols: [
        '/foo/bar'
      ],
      peerRecordEnvelope: Uint8Array.from([3, 4, 5])
    }

    const original = await peerStore.save(otherPeerId, peer)
    const updated = await peerStore.merge(otherPeerId, {
      peerRecordEnvelope: Uint8Array.from([6, 7, 8])
    })

    expect(updated).to.have.property('peerRecordEnvelope').that.deep.equals(
      Uint8Array.from([6, 7, 8])
    )

    // other fields should be untouched
    expect(updated).to.have.property('addresses').that.deep.equals(original.addresses)
    expect(updated).to.have.property('metadata').that.deep.equals(original.metadata)
    expect(updated).to.have.property('tags').that.deep.equals(original.tags)
    expect(updated).to.have.property('protocols').that.deep.equals(original.protocols)
  })

  it('should ignore corrupt peer store data', async () => {
    const badPeer: PeerData = {
      multiaddrs: [
        addr1
      ]
    }
    await peerStore.save(otherPeerId, badPeer)
    const key = peerIdToDatastoreKey(otherPeerId)

    // store unparsable data
    await datastore.put(key, Uint8Array.from([0, 1, 2, 3, 4, 5]))

    // update the peer
    const peer: PeerData = {
      multiaddrs: [
        addr2
      ]
    }
    const updated = await peerStore.merge(otherPeerId, peer)

    expect(updated).to.have.property('addresses').that.deep.equals([{
      multiaddr: addr2,
      isCertified: false
    }])
  })
})
