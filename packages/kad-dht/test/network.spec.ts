import { streamPair } from '@libp2p/utils'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import all from 'it-all'
import * as lp from 'it-length-prefixed'
import pDefer from 'p-defer'
import Sinon from 'sinon'
import * as varint from 'uint8-varint'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { K, MAX_MESSAGE_LENGTH, MAX_RESPONSE_CLOSER } from '../src/constants.ts'
import { Message, MessageType } from '../src/message/dht.ts'
import { createPeerIdsWithPrivateKey } from './utils/create-peer-id.ts'
import { CLOSER_FIELD, repeatEntry } from './utils/repeat-entry.ts'
import { TestDHT } from './utils/test-dht.ts'
import type { QueryEvent } from '../src/index.ts'
import type { KadDHTPeer } from './utils/test-dht.ts'
import type { DialTarget, PeerInfo } from '@libp2p/interface'
import type { ConnectionManager } from '@libp2p/interface-internal'
import type { Uint8ArrayList } from 'uint8arraylist'

describe('Network', () => {
  let dht: KadDHTPeer
  let testDHT: TestDHT
  let openStream: ConnectionManager['openStream']

  before(async function () {
    this.timeout(10 * 1000)
    testDHT = new TestDHT()
    dht = await testDHT.spawn({
      clientMode: false
    })
    openStream = dht.dht.components.connectionManager.openStream
  })

  afterEach(() => {
    dht.dht.components.connectionManager.openStream = openStream
  })

  after(async () => { await testDHT.teardown() })

  describe('sendRequest', () => {
    it('send and response echo', async () => {
      const msg: Partial<Message> = {
        type: MessageType.PING,
        key: uint8ArrayFromString('hello')
      }

      const events = await all(dht.dht.network.sendRequest(dht.components.peerId, msg, {
        path: {
          index: -1,
          queued: 0,
          running: 0,
          total: 0
        }
      }))
      const response = events
        .filter(event => event.name === 'PEER_RESPONSE')
        .pop()
      expect(response).to.have.property('messageType', MessageType.PING)
    })

    it('send and response different messages', async () => {
      const defer = pDefer()
      let i = 0
      const finish = (): void => {
        if (i++ === 1) {
          defer.resolve()
        }
      }

      const msg: Partial<Message> = {
        type: MessageType.PING,
        key: uint8ArrayFromString('hello')
      }

      // mock it
      dht.dht.components.connectionManager.openStream = async (peer: DialTarget) => {
        const [outboundStream, inboundStream] = await streamPair()

        inboundStream.addEventListener('message', (evt) => {
          for (const buf of lp.decode([evt.data])) {
            expect(Message.decode(buf).type).to.eql(MessageType.PING)
            finish()
          }
        })

        queueMicrotask(() => {
          const msg: Partial<Message> = {
            type: MessageType.FIND_NODE,
            key: uint8ArrayFromString('world')
          }

          inboundStream.send(lp.encode.single(Message.encode(msg)))
        })

        return outboundStream
      }

      const events = await all(dht.dht.network.sendRequest(dht.components.peerId, msg, {
        path: {
          index: -1,
          queued: 0,
          running: 0,
          total: 0
        }
      }))
      const response = events
        .filter(event => event.name === 'PEER_RESPONSE')
        .pop()

      expect(response).to.have.property('messageType', MessageType.FIND_NODE)
      finish()

      return defer.promise
    })

    async function requestWithResponse (response: Uint8Array | Uint8ArrayList): Promise<QueryEvent[]> {
      dht.dht.components.connectionManager.openStream = async () => {
        const [outboundStream, inboundStream] = await streamPair()

        queueMicrotask(() => {
          inboundStream.send(response)
        })

        return outboundStream
      }

      return all(dht.dht.network.sendRequest(dht.components.peerId, {
        type: MessageType.GET_PROVIDERS,
        key: uint8ArrayFromString('hello')
      }, {
        path: {
          index: -1,
          queued: 0,
          running: 0,
          total: 0
        }
      }))
    }

    it('accepts a response with many providers', async () => {
      const id = dht.components.peerId.toMultihash().bytes
      const events = await requestWithResponse(lp.encode.single(Message.encode({
        type: MessageType.GET_PROVIDERS,
        providers: [{
          id,
          multiaddrs: new Array(2_000).fill(multiaddr('/ip4/127.0.0.1/tcp/4001').bytes)
        }, ...new Array(5_000).fill({ id, multiaddrs: [] })]
      })))
      const response = events.find(event => event.name === 'PEER_RESPONSE')

      expect(response).to.have.property('providers').with.lengthOf(5_001)
      expect(response).to.have.nested.property('providers[0].multiaddrs').with.lengthOf(2_000)
    })

    it('adds closer peers to the routing table but not providers', async () => {
      const [closer, provider] = await createPeerIdsWithPrivateKey(2)
      const multiaddrs = [multiaddr('/ip4/127.0.0.1/tcp/4001').bytes]
      const queueUpdate = Sinon.stub(dht.dht.routingTable, 'queueRoutingTableUpdate')
      const discovered: string[] = []
      const onPeer = (evt: CustomEvent<PeerInfo>): void => {
        discovered.push(evt.detail.id.toString())
      }
      dht.dht.addEventListener('peer', onPeer)

      try {
        await requestWithResponse(lp.encode.single(Message.encode({
          type: MessageType.GET_PROVIDERS,
          closer: [{ id: closer.peerId.toMultihash().bytes, multiaddrs }],
          providers: [{ id: provider.peerId.toMultihash().bytes, multiaddrs }]
        })))

        expect(queueUpdate.args.map(([peerId]) => peerId.toString())).to.deep.equal([closer.peerId.toString()])
        expect(discovered).to.deep.equal([closer.peerId.toString(), provider.peerId.toString()])
      } finally {
        queueUpdate.restore()
        dht.dht.removeEventListener('peer', onPeer)
      }
    })

    it('announces a limited number of providers', async () => {
      const provider = {
        id: dht.components.peerId.toMultihash().bytes,
        multiaddrs: [multiaddr('/ip4/127.0.0.1/tcp/4001').bytes]
      }
      const onProvider = Sinon.stub()
      dht.dht.network.addEventListener('provider', onProvider)

      try {
        const events = await requestWithResponse(lp.encode.single(Message.encode({
          type: MessageType.GET_PROVIDERS,
          providers: new Array(K + 1).fill(provider)
        })))

        expect(onProvider.callCount).to.equal(K)
        expect(events.find(event => event.name === 'PEER_RESPONSE'))
          .to.have.property('providers').with.lengthOf(K + 1)
      } finally {
        dht.dht.network.removeEventListener('provider', onProvider)
      }
    })

    it('refuses a response with too many peers', async () => {
      const events = await requestWithResponse(lp.encode.single(repeatEntry(CLOSER_FIELD, MAX_RESPONSE_CLOSER + 1)))

      expect(events.find(event => event.name === 'QUERY_ERROR'))
        .to.have.nested.property('error.name', 'MaxLengthError')
    })

    it('refuses a response that is too long before reading all of it', async () => {
      const events = await requestWithResponse(varint.encode(MAX_MESSAGE_LENGTH + 1))

      expect(events.find(event => event.name === 'QUERY_ERROR'))
        .to.have.nested.property('error.name', 'InvalidDataLengthError')
    })
  })
})
