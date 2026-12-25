import { defaultLogger } from '@libp2p/logger'
import { peerIdFromMultihash } from '@libp2p/peer-id'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import * as Digest from 'multiformats/hashes/digest'
import Sinon from 'sinon'
import { stubInterface } from 'sinon-ts'
import { MessageType } from '../../../src/message/dht.ts'
import { PeerRouting } from '../../../src/peer-routing/index.ts'
import { FindNodeHandler } from '../../../src/rpc/handlers/find-node.ts'
import { passthroughMapper, removePrivateAddressesMapper, removePublicAddressesMapper } from '../../../src/utils.ts'
import { createPeerIdWithPrivateKey } from '../../utils/create-peer-id.ts'
import type { Message } from '../../../src/message/dht.ts'
import type { DHTMessageHandler } from '../../../src/rpc/index.ts'
import type { PeerAndKey } from '../../utils/create-peer-id.ts'
import type { AddressManager } from '@libp2p/interface-internal'
import type { SinonStubbedInstance } from 'sinon'
import type { StubbedInstance } from 'sinon-ts'

const T = MessageType.FIND_NODE

describe('rpc - handlers - FindNode', () => {
  let peerId: PeerAndKey
  let sourcePeer: PeerAndKey
  let targetPeer: PeerAndKey
  let handler: DHTMessageHandler
  let peerRouting: SinonStubbedInstance<PeerRouting>
  let addressManager: StubbedInstance<AddressManager>

  beforeEach(async () => {
    peerId = await createPeerIdWithPrivateKey()
    sourcePeer = await createPeerIdWithPrivateKey()
    targetPeer = await createPeerIdWithPrivateKey()
    peerRouting = Sinon.createStubInstance(PeerRouting)
    addressManager = stubInterface<AddressManager>()

    handler = new FindNodeHandler({
      peerId: peerId.peerId,
      addressManager,
      logger: defaultLogger()
    }, {
      peerRouting,
      logPrefix: '',
      peerInfoMapper: passthroughMapper
    })
  })

  it('returns nodes close to self and includes self, if asked for self', async () => {
    const msg: Message = {
      type: T,
      key: peerId.peerId.toMultihash().bytes,
      closer: [],
      providers: []
    }

    addressManager.getAddresses.returns([
      multiaddr('/ip4/127.0.0.1/tcp/4002'),
      multiaddr('/ip4/192.168.1.5/tcp/4002'),
      multiaddr('/ip4/221.4.67.0/tcp/4002')
    ])

    peerRouting.getClosestPeersOffline
      .withArgs(peerId.peerId.toMultihash().bytes)
      .resolves([{
        id: targetPeer.peerId, // closer peer
        multiaddrs: [
          multiaddr('/ip4/127.0.0.1/tcp/4002'),
          multiaddr('/ip4/192.168.1.5/tcp/4002'),
          multiaddr('/ip4/221.4.67.0/tcp/4002')
        ]
      }])

    const response = await handler.handle(peerId.peerId, msg)

    if (response == null) {
      throw new Error('No response received from handler')
    }

    expect(response.closer).to.have.length(2)
    const peer = response.closer[0]

    expect(peerIdFromMultihash(Digest.decode(peer.id)).toString()).to.equal(targetPeer.peerId.toString())
    expect(peer.multiaddrs).to.not.be.empty()

    const self = response.closer[1]
    expect(peerIdFromMultihash(Digest.decode(self.id)).toString()).to.equal(peerId.peerId.toString())
  })

  it('lists self once when asked for self and self is in the peer store', async () => {
    const msg: Message = {
      type: T,
      key: peerId.peerId.toMultihash().bytes,
      closer: [],
      providers: []
    }

    addressManager.getAddresses.returns([
      multiaddr('/ip4/221.4.67.0/tcp/4002')
    ])

    // the peer store holds our own addresses, so the closest peers lookup
    // returns us as the target
    peerRouting.getClosestPeersOffline
      .withArgs(peerId.peerId.toMultihash().bytes)
      .resolves([{
        id: peerId.peerId,
        multiaddrs: [multiaddr('/ip4/221.4.67.0/tcp/4001')]
      }, {
        id: targetPeer.peerId,
        multiaddrs: [multiaddr('/ip4/221.4.67.1/tcp/4002')]
      }])

    const response = await handler.handle(sourcePeer.peerId, msg)

    if (response == null) {
      throw new Error('No response received from handler')
    }

    const ids = response.closer.map(peer => peerIdFromMultihash(Digest.decode(peer.id)).toString())
    expect(ids).to.have.members([peerId.peerId.toString(), targetPeer.peerId.toString()])
    expect(ids).to.have.lengthOf(2)

    const self = response.closer[ids.indexOf(peerId.peerId.toString())]
    expect(self.multiaddrs.map(ma => multiaddr(ma).toString())).to.deep.equal(['/ip4/221.4.67.0/tcp/4002'])
  })

  it('returns closer peers', async () => {
    const msg: Message = {
      type: T,
      key: targetPeer.peerId.toMultihash().bytes,
      closer: [],
      providers: []
    }

    peerRouting.getClosestPeersOffline
      .withArgs(targetPeer.peerId.toMultihash().bytes)
      .resolves([{
        id: targetPeer.peerId,
        multiaddrs: [
          multiaddr('/ip4/127.0.0.1/tcp/4002'),
          multiaddr('/ip4/192.168.1.5/tcp/4002'),
          multiaddr('/ip4/221.4.67.0/tcp/4002')
        ]
      }])

    const response = await handler.handle(sourcePeer.peerId, msg)

    if (response == null) {
      throw new Error('No response received from handler')
    }

    expect(response.closer).to.have.length(1)
    const peer = response.closer[0]

    expect(peerIdFromMultihash(Digest.decode(peer.id)).toString()).to.equal(targetPeer.peerId.toString())
    expect(peer.multiaddrs).to.not.be.empty()
  })

  it('does not return requesting peer in results', async () => {
    const msg: Message = {
      type: T,
      key: targetPeer.peerId.toMultihash().bytes,
      closer: [],
      providers: []
    }

    peerRouting.getClosestPeersOffline
      .withArgs(targetPeer.peerId.toMultihash().bytes)
      .resolves([])

    await handler.handle(sourcePeer.peerId, msg)

    expect(peerRouting.getClosestPeersOffline.getCall(0).args[1]?.exclude)
      .to.include(peerId.peerId, 'did not exclude server PeerId from results')
    expect(peerRouting.getClosestPeersOffline.getCall(0).args[1]?.exclude)
      .to.include(sourcePeer.peerId, 'did not exclude requesting peer id from results')
  })

  it('handles no peers found', async () => {
    const msg: Message = {
      type: T,
      key: targetPeer.peerId.toMultihash().bytes,
      closer: [],
      providers: []
    }

    peerRouting.getClosestPeersOffline.resolves([])

    const response = await handler.handle(sourcePeer.peerId, msg)

    expect(response).to.have.property('closer').that.is.empty()
  })

  it('returns only lan addresses', async () => {
    const msg: Message = {
      type: T,
      key: targetPeer.peerId.toMultihash().bytes,
      closer: [],
      providers: []
    }

    peerRouting.getClosestPeersOffline
      .withArgs(targetPeer.peerId.toMultihash().bytes)
      .resolves([{
        id: targetPeer.peerId,
        multiaddrs: [
          multiaddr('/ip4/127.0.0.1/tcp/4002'),
          multiaddr('/ip4/192.168.1.5/tcp/4002'),
          multiaddr('/ip4/221.4.67.0/tcp/4002')
        ]
      }])

    handler = new FindNodeHandler({
      peerId: peerId.peerId,
      addressManager,
      logger: defaultLogger()
    }, {
      peerRouting,
      logPrefix: '',
      peerInfoMapper: removePublicAddressesMapper
    })

    const response = await handler.handle(sourcePeer.peerId, msg)

    if (response == null) {
      throw new Error('No response received from handler')
    }

    expect(response.closer).to.have.length(1)
    const peer = response.closer[0]

    expect(peerIdFromMultihash(Digest.decode(peer.id)).toString()).to.equal(targetPeer.peerId.toString())
    expect(peer.multiaddrs.map(ma => multiaddr(ma).toString())).to.include('/ip4/192.168.1.5/tcp/4002')
    expect(peer.multiaddrs.map(ma => multiaddr(ma).toString())).to.not.include('/ip4/221.4.67.0/tcp/4002')
  })

  it('returns only wan addresses', async () => {
    const msg: Message = {
      type: T,
      key: targetPeer.peerId.toMultihash().bytes,
      closer: [],
      providers: []
    }

    peerRouting.getClosestPeersOffline
      .withArgs(targetPeer.peerId.toMultihash().bytes)
      .resolves([{
        id: targetPeer.peerId,
        multiaddrs: [
          multiaddr('/ip4/127.0.0.1/tcp/4002'),
          multiaddr('/ip4/192.168.1.5/tcp/4002'),
          multiaddr('/ip4/221.4.67.0/tcp/4002')
        ]
      }])

    handler = new FindNodeHandler({
      peerId: peerId.peerId,
      addressManager,
      logger: defaultLogger()
    }, {
      peerRouting,
      logPrefix: '',
      peerInfoMapper: removePrivateAddressesMapper
    })

    const response = await handler.handle(sourcePeer.peerId, msg)

    if (response == null) {
      throw new Error('No response received from handler')
    }

    expect(response.closer).to.have.length(1)
    const peer = response.closer[0]

    expect(peerIdFromMultihash(Digest.decode(peer.id)).toString()).to.equal(targetPeer.peerId.toString())
    expect(peer.multiaddrs.map(ma => multiaddr(ma).toString())).to.not.include('/ip4/192.168.1.5/tcp/4002')
    expect(peer.multiaddrs.map(ma => multiaddr(ma).toString())).to.include('/ip4/221.4.67.0/tcp/4002')
  })
})
