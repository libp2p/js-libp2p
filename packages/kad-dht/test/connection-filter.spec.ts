import { pbStream, streamPair } from '@libp2p/utils'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import delay from 'delay'
import { sha256 } from 'multiformats/hashes/sha2'
import { stubInterface } from 'sinon-ts'
import { privateConnectionsFilter, removePublicAddressesMapper } from '../src/index.ts'
import { Message, MessageType } from '../src/message/dht.ts'
import { createPeerIdWithPrivateKey } from './utils/create-peer-id.ts'
import { TestDHT } from './utils/test-dht.ts'
import type { KadDHTPeer } from './utils/test-dht.ts'
import type { KadDHTInit } from '../src/index.ts'
import type { Connection, PeerId } from '@libp2p/interface'

const PRIVATE = multiaddr('/ip4/192.168.1.20/tcp/4001')
const PUBLIC = multiaddr('/ip4/8.8.8.8/tcp/4001')

// the documented LAN-only configuration
const LAN_INIT: Partial<KadDHTInit> = {
  protocol: '/ipfs/lan/kad/1.0.0',
  peerInfoMapper: removePublicAddressesMapper,
  connectionFilter: privateConnectionsFilter,
  clientMode: false
}

describe('connection filter', () => {
  let testDHT: TestDHT
  let server: KadDHTPeer
  let neighbor: PeerId
  let remote: PeerId

  beforeEach(async () => {
    testDHT = new TestDHT()
    server = await testDHT.spawn(LAN_INIT)
    neighbor = (await createPeerIdWithPrivateKey()).peerId
    remote = (await createPeerIdWithPrivateKey()).peerId
  })

  afterEach(async () => {
    await testDHT.teardown()
  })

  // simulate identify and the registrar for a peer that also announces a
  // private address
  async function connect (server: KadDHTPeer, peerId: PeerId, remoteAddr = PRIVATE): Promise<void> {
    await server.components.peerStore.merge(peerId, {
      multiaddrs: [PRIVATE, PUBLIC]
    })

    for (const call of server.components.registrar.register.getCalls()) {
      await call.args[1].onConnect?.(peerId, stubInterface<Connection>({
        remotePeer: peerId,
        remoteAddr
      }))
    }

    // the routing table is updated asynchronously
    await delay(100)
  }

  async function request (server: KadDHTPeer, type: MessageType, remoteAddr = PRIVATE): Promise<Message> {
    const [outbound, inbound] = await streamPair()

    void server.dht['rpc'].onIncomingStream(inbound, stubInterface<Connection>({
      remotePeer: remote,
      remoteAddr
    }))

    const pb = pbStream(outbound).pb(Message)
    const { bytes: key } = await sha256.digest(Uint8Array.from([0, 1, 2, 3]))
    await pb.write({ type, key, closer: [], providers: [] })

    return pb.read({
      signal: AbortSignal.timeout(5_000)
    })
  }

  const requests = [
    MessageType.FIND_NODE,
    MessageType.GET_PROVIDERS,
    MessageType.GET_VALUE
  ]

  requests.forEach(type => {
    it(`answers ${type} from a private address`, async () => {
      await connect(server, neighbor)

      const { closer } = await request(server, type)
      expect(closer).to.have.lengthOf(1)
      expect(closer[0].id).to.equalBytes(neighbor.toMultihash().bytes)
      expect(closer[0].multiaddrs).to.deep.equal([PRIVATE.bytes])
    })

    it(`does not answer ${type} from a public address`, async () => {
      await connect(server, neighbor)

      await expect(request(server, type, PUBLIC)).to.eventually.be.rejected
        .and.not.have.property('name', 'TimeoutError')
    })
  })

  it('adds a peer that connects from a private address to the routing table', async () => {
    await connect(server, remote)

    await expect(server.dht.routingTable.find(remote)).to.eventually.be.ok()
  })

  it('does not add a peer that connects from a public address to the routing table', async () => {
    await connect(server, remote, PUBLIC)

    await expect(server.dht.routingTable.find(remote)).to.eventually.not.be.ok()
  })

  it('accepts all connections by default', async () => {
    const server = await testDHT.spawn()
    await connect(server, neighbor, PUBLIC)

    await expect(server.dht.routingTable.find(neighbor)).to.eventually.be.ok()
    await expect(request(server, MessageType.FIND_NODE, PUBLIC)).to.eventually.have.property('closer').with.lengthOf(1)
  })

  describe('privateConnectionsFilter', () => {
    const addresses: Array<[string, boolean]> = [
      ['/ip4/192.168.1.20/tcp/4001', true],
      ['/ip4/127.0.0.1/tcp/4001', true],
      ['/ip6/fd00::1/tcp/4001', true],
      ['/ip4/8.8.8.8/tcp/4001', false],
      ['/ip6/2001:4860:4860::8888/tcp/4001', false],
      ['/ip4/192.168.1.20/tcp/4001/p2p/12D3KooWEyoppNCUx8Yx66oV9fJnriXwCcXwDDUA2kj6vnc6iDEp/p2p-circuit', false]
    ]

    addresses.forEach(([address, accepted]) => {
      it(`${accepted ? 'accepts' : 'refuses'} ${address}`, () => {
        expect(privateConnectionsFilter(stubInterface<Connection>({
          remoteAddr: multiaddr(address)
        }))).to.equal(accepted)
      })
    })
  })
})
