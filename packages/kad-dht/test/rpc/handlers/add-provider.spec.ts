import { defaultLogger } from '@libp2p/logger'
import { persistentPeerStore } from '@libp2p/peer-store'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import { MemoryDatastore } from 'datastore-core'
import { TypedEventEmitter } from 'main-event'
import { CID } from 'multiformats/cid'
import * as raw from 'multiformats/codecs/raw'
import { identity } from 'multiformats/hashes/identity'
import { sha512 } from 'multiformats/hashes/sha2'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { MessageType } from '../../../src/message/dht.ts'
import { Providers } from '../../../src/providers.ts'
import { AddProviderHandler } from '../../../src/rpc/handlers/add-provider.ts'
import { createPeerIdsWithPrivateKey } from '../../utils/create-peer-id.ts'
import { createValues } from '../../utils/create-values.ts'
import type { Message } from '../../../src/message/dht.ts'
import type { DHTMessageHandler } from '../../../src/rpc/index.ts'
import type { PeerAndKey } from '../../utils/create-peer-id.ts'
import type { Libp2pEvents, PeerStore } from '@libp2p/interface'

describe('rpc - handlers - AddProvider', () => {
  let peerIds: PeerAndKey[]
  let values: Array<{ cid: CID, value: Uint8Array }>
  let handler: DHTMessageHandler
  let providers: Providers
  let peerStore: PeerStore

  before(async () => {
    [peerIds, values] = await Promise.all([
      createPeerIdsWithPrivateKey(3),
      createValues(2)
    ])
  })

  beforeEach(async () => {
    const datastore = new MemoryDatastore()
    peerStore = persistentPeerStore({
      peerId: peerIds[0].peerId,
      datastore: new MemoryDatastore(),
      events: new TypedEventEmitter<Libp2pEvents>(),
      logger: defaultLogger()
    })

    providers = new Providers({
      datastore,
      logger: defaultLogger()
    }, {
      logPrefix: '',
      datastorePrefix: '/dht'
    })

    handler = new AddProviderHandler({
      peerId: peerIds[0].peerId,
      peerStore,
      logger: defaultLogger()
    }, {
      providers,
      logPrefix: ''
    })
  })

  describe('invalid messages', () => {
    const tests: Array<{ message: Message, error: string }> = [{
      message: {
        type: MessageType.ADD_PROVIDER,
        key: new Uint8Array(0),
        closer: [],
        providers: []
      },
      error: 'InvalidMessageError'
    }, {
      message: {
        type: MessageType.ADD_PROVIDER,
        key: uint8ArrayFromString('hello world'),
        closer: [],
        providers: []
      },
      error: 'InvalidMessageError'
    }]

    tests.forEach((t) => {
      it(t.error.toString(), async () => {
        try {
          await handler.handle(peerIds[1].peerId, t.message)
        } catch (err: any) {
          expect(err).to.exist()
          expect(err).to.have.property('name', t.error)
          return
        }
        throw new Error()
      })
    })
  })

  it('rejects a key longer than 80 bytes', async () => {
    // an 81 byte multihash
    const key = identity.digest(new Uint8Array(79)).bytes

    await expect(handler.handle(peerIds[1].peerId, {
      type: MessageType.ADD_PROVIDER,
      key,
      closer: [],
      providers: [{
        id: peerIds[1].peerId.toMultihash().bytes,
        multiaddrs: [multiaddr('/ip4/127.0.0.1/tcp/1234').bytes]
      }]
    })).to.eventually.be.rejectedWith(/maximum is 80/)
      .and.have.property('name', 'InvalidMessageError')
  })

  it('accepts a key of exactly 80 bytes', async () => {
    // an 80 byte multihash
    const digest = identity.digest(new Uint8Array(78))
    expect(digest.bytes).to.have.lengthOf(80)

    await handler.handle(peerIds[1].peerId, {
      type: MessageType.ADD_PROVIDER,
      key: digest.bytes,
      closer: [],
      providers: [{
        id: peerIds[1].peerId.toMultihash().bytes,
        multiaddrs: [multiaddr('/ip4/127.0.0.1/tcp/1234').bytes]
      }]
    })

    const provs = await providers.getProviders(CID.createV1(raw.code, digest))
    expect(provs.map(p => p.toString())).to.deep.equal([peerIds[1].peerId.toString()])
  })

  it('ignore providers that do not match the sender', async () => {
    const cid = values[0].cid
    const msg: Message = {
      type: MessageType.ADD_PROVIDER,
      key: cid.multihash.bytes,
      closer: [],
      providers: []
    }

    const ma1 = multiaddr('/ip4/127.0.0.1/tcp/1234')
    const ma2 = multiaddr('/ip4/127.0.0.1/tcp/2345')

    msg.providers = [{
      id: peerIds[1].peerId.toMultihash().bytes,
      multiaddrs: [ma1.bytes]
    }, {
      id: peerIds[2].peerId.toMultihash().bytes,
      multiaddrs: [ma2.bytes]
    }]

    await handler.handle(peerIds[1].peerId, msg)

    const provs = await providers.getProviders(cid)
    expect(provs).to.have.length(1)
    expect(provs[0].toString()).to.equal(peerIds[1].peerId.toString())
  })

  it('accepts provider records for non sha2-256 multihashes', async () => {
    const cid = CID.createV1(raw.code, await sha512.digest(values[1].value))
    const msg: Message = {
      type: MessageType.ADD_PROVIDER,
      key: cid.multihash.bytes,
      closer: [],
      providers: [{
        id: peerIds[1].peerId.toMultihash().bytes,
        multiaddrs: [multiaddr('/ip4/127.0.0.1/tcp/1234').bytes]
      }]
    }

    await handler.handle(peerIds[1].peerId, msg)

    const provs = await providers.getProviders(cid)
    expect(provs).to.have.length(1)
    expect(provs[0].toString()).to.equal(peerIds[1].peerId.toString())
  })
})
