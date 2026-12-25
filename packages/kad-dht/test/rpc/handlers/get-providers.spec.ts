import { defaultLogger } from '@libp2p/logger'
import { peerIdFromMultihash } from '@libp2p/peer-id'
import { persistentPeerStore } from '@libp2p/peer-store'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import { MemoryDatastore } from 'datastore-core'
import { TypedEventEmitter } from 'main-event'
import { CID } from 'multiformats/cid'
import * as raw from 'multiformats/codecs/raw'
import * as Digest from 'multiformats/hashes/digest'
import { identity } from 'multiformats/hashes/identity'
import { sha512 } from 'multiformats/hashes/sha2'
import Sinon from 'sinon'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { MessageType } from '../../../src/message/dht.ts'
import { PeerRouting } from '../../../src/peer-routing/index.ts'
import { Providers } from '../../../src/providers.ts'
import { GetProvidersHandler } from '../../../src/rpc/handlers/get-providers.ts'
import { passthroughMapper } from '../../../src/utils.ts'
import { createPeerIdWithPrivateKey } from '../../utils/create-peer-id.ts'
import { createValues } from '../../utils/create-values.ts'
import type { Message } from '../../../src/message/dht.ts'
import type { GetProvidersHandlerComponents } from '../../../src/rpc/handlers/get-providers.ts'
import type { PeerAndKey } from '../../utils/create-peer-id.ts'
import type { Value } from '../../utils/create-values.ts'
import type { Libp2pEvents, PeerInfo, PeerStore } from '@libp2p/interface'
import type { SinonStubbedInstance } from 'sinon'

const T = MessageType.GET_PROVIDERS

describe('rpc - handlers - GetProviders', () => {
  let peerId: PeerAndKey
  let sourcePeer: PeerAndKey
  let closerPeer: PeerAndKey
  let providerPeer: PeerAndKey
  let peerStore: PeerStore
  let providers: SinonStubbedInstance<Providers>
  let peerRouting: SinonStubbedInstance<PeerRouting>
  let handler: GetProvidersHandler
  let values: Value[]

  beforeEach(async () => {
    peerId = await createPeerIdWithPrivateKey()
    sourcePeer = await createPeerIdWithPrivateKey()
    closerPeer = await createPeerIdWithPrivateKey()
    providerPeer = await createPeerIdWithPrivateKey()
    values = await createValues(1)

    peerRouting = Sinon.createStubInstance(PeerRouting)
    providers = Sinon.createStubInstance(Providers)
    peerStore = persistentPeerStore({
      peerId: peerId.peerId,
      datastore: new MemoryDatastore(),
      events: new TypedEventEmitter<Libp2pEvents>(),
      logger: defaultLogger()
    })

    const components: GetProvidersHandlerComponents = {
      peerId: peerId.peerId,
      peerStore,
      logger: defaultLogger()
    }

    handler = new GetProvidersHandler(components, {
      peerRouting,
      providers,
      logPrefix: '',
      peerInfoMapper: passthroughMapper
    })
  })

  it('errors with an invalid key ', async () => {
    const msg: Message = {
      type: T,
      key: uint8ArrayFromString('hello'),
      closer: [],
      providers: []
    }

    await expect(handler.handle(sourcePeer.peerId, msg)).to.eventually.be.rejected
      .with.property('name', 'InvalidMessageError')
  })

  it('excludes the requester and the server from the routing table peers', async () => {
    const key = values[0].cid.multihash.bytes

    providers.getProviders.resolves([])
    peerRouting.getClosestPeersOffline.resolves([])

    await handler.handle(sourcePeer.peerId, {
      type: T,
      key,
      closer: [],
      providers: []
    })

    expect(peerRouting.getClosestPeersOffline.getCall(0).args[1]?.exclude)
      .to.include(peerId.peerId, 'did not exclude server PeerId from results')
    expect(peerRouting.getClosestPeersOffline.getCall(0).args[1]?.exclude)
      .to.include(sourcePeer.peerId, 'did not exclude requesting peer id from results')
  })

  it('rejects a key longer than 80 bytes', async () => {
    // an 81 byte multihash
    const key = identity.digest(new Uint8Array(79)).bytes
    providers.getProviders.resolves([])
    peerRouting.getClosestPeersOffline.resolves([])

    await expect(handler.handle(sourcePeer.peerId, {
      type: T,
      key,
      closer: [],
      providers: []
    })).to.eventually.be.rejectedWith(/maximum is 80/)
      .and.have.property('name', 'InvalidMessageError')
  })

  it('responds with providers and closer peers', async () => {
    const v = values[0]
    const msg: Message = {
      type: T,
      key: v.cid.multihash.bytes,
      closer: [],
      providers: []
    }

    const closer: PeerInfo[] = [{
      id: closerPeer.peerId,
      multiaddrs: [
        multiaddr('/ip4/127.0.0.1/tcp/4002'),
        multiaddr('/ip4/192.168.2.6/tcp/4002'),
        multiaddr('/ip4/21.31.57.23/tcp/4002')
      ]
    }]

    const provider: PeerInfo[] = [{
      id: providerPeer.peerId,
      multiaddrs: [
        multiaddr('/ip4/127.0.0.1/tcp/4002'),
        multiaddr('/ip4/192.168.1.5/tcp/4002'),
        multiaddr('/ip4/135.4.67.0/tcp/4002')
      ]
    }]

    providers.getProviders.withArgs(v.cid).resolves([providerPeer.peerId])
    peerRouting.getClosestPeersOffline.withArgs(msg.key).resolves(closer)

    await peerStore.merge(providerPeer.peerId, {
      multiaddrs: provider[0].multiaddrs
    })
    await peerStore.merge(closerPeer.peerId, {
      multiaddrs: closer[0].multiaddrs
    })

    const response = await handler.handle(sourcePeer.peerId, msg)

    if (response == null) {
      throw new Error('No response received from handler')
    }

    expect(response.key).to.be.eql(v.cid.multihash.bytes)
    expect(response.providers).to.have.lengthOf(1)
    expect(peerIdFromMultihash(Digest.decode(response.providers[0].id)).toString()).to.equal(provider[0].id.toString())
    expect(response.closer).to.have.lengthOf(1)
    expect(peerIdFromMultihash(Digest.decode(response.closer[0].id)).toString()).to.equal(closer[0].id.toString())
  })

  it('responds with providers for non sha2-256 multihashes', async () => {
    const cid = CID.createV1(raw.code, await sha512.digest(values[0].value))
    const msg: Message = {
      type: T,
      key: cid.multihash.bytes,
      closer: [],
      providers: []
    }

    providers.getProviders.withArgs(cid).resolves([providerPeer.peerId])
    peerRouting.getClosestPeersOffline.withArgs(msg.key).resolves([])

    await peerStore.merge(providerPeer.peerId, {
      multiaddrs: [multiaddr('/ip4/135.4.67.0/tcp/4002')]
    })

    const response = await handler.handle(sourcePeer.peerId, msg)

    expect(response.key).to.be.eql(cid.multihash.bytes)
    expect(response.providers).to.have.lengthOf(1)
    expect(peerIdFromMultihash(Digest.decode(response.providers[0].id)).toString()).to.equal(providerPeer.peerId.toString())
  })

  it('skips providers that are no longer in the peer store', async () => {
    const v = values[0]
    const gone = await createPeerIdWithPrivateKey()

    providers.getProviders.resolves([gone.peerId, providerPeer.peerId])
    peerRouting.getClosestPeersOffline.resolves([{
      id: closerPeer.peerId,
      multiaddrs: [multiaddr('/ip4/127.0.0.1/tcp/4002')]
    }])
    await peerStore.merge(providerPeer.peerId, {
      multiaddrs: [multiaddr('/ip4/135.4.67.0/tcp/4002')]
    })

    const response = await handler.handle(sourcePeer.peerId, {
      type: T,
      key: v.cid.multihash.bytes,
      closer: [],
      providers: []
    })

    expect(response.providers).to.have.lengthOf(1)
    expect(peerIdFromMultihash(Digest.decode(response.providers[0].id)).toString()).to.equal(providerPeer.peerId.toString())
    expect(response.closer).to.have.lengthOf(1)
    expect(peerIdFromMultihash(Digest.decode(response.closer[0].id)).toString()).to.equal(closerPeer.peerId.toString())
  })

  it('fails when the peer store fails for another reason', async () => {
    const v = values[0]

    providers.getProviders.resolves([providerPeer.peerId])
    peerRouting.getClosestPeersOffline.resolves([])
    Sinon.stub(peerStore, 'get').rejects(new Error('datastore failure'))

    await expect(handler.handle(sourcePeer.peerId, {
      type: T,
      key: v.cid.multihash.bytes,
      closer: [],
      providers: []
    })).to.eventually.be.rejectedWith('datastore failure')
  })
})
