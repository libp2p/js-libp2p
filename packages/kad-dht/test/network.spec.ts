import { streamPair } from '@libp2p/utils'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import all from 'it-all'
import * as lp from 'it-length-prefixed'
import pDefer from 'p-defer'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { MAX_RESPONSE_FIELDS, MAX_RESPONSE_PEERS } from '../src/constants.ts'
import { Message, MessageType } from '../src/message/dht.ts'
import { CLOSER_FIELD, PROVIDERS_FIELD, repeatEntry } from './utils/repeat-entry.ts'
import { TestDHT } from './utils/test-dht.ts'
import type { QueryEvent } from '../src/index.ts'
import type { KadDHTPeer } from './utils/test-dht.ts'
import type { DialTarget } from '@libp2p/interface'

describe('Network', () => {
  let dht: KadDHTPeer
  let testDHT: TestDHT

  before(async function () {
    this.timeout(10 * 1000)
    testDHT = new TestDHT()
    dht = await testDHT.spawn({
      clientMode: false
    })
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

    async function requestWithResponse (response: Uint8Array): Promise<QueryEvent[]> {
      dht.dht.components.connectionManager.openStream = async () => {
        const [outboundStream, inboundStream] = await streamPair()

        queueMicrotask(() => {
          inboundStream.send(lp.encode.single(response))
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
      const events = await requestWithResponse(Message.encode({
        type: MessageType.GET_PROVIDERS,
        providers: [{
          id,
          multiaddrs: new Array(1_000).fill(multiaddr('/ip4/127.0.0.1/tcp/4001').bytes)
        }, ...new Array(5_000).fill({ id, multiaddrs: [] })]
      }))
      const response = events.find(event => event.name === 'PEER_RESPONSE')

      expect(response).to.have.property('providers').with.lengthOf(5_001)
      expect(response).to.have.nested.property('providers[0].multiaddrs').with.lengthOf(1_000)
    })

    it('refuses a response with too many peers', async () => {
      for (const field of [CLOSER_FIELD, PROVIDERS_FIELD]) {
        const events = await requestWithResponse(repeatEntry(field, MAX_RESPONSE_PEERS + 1))

        expect(events.find(event => event.name === 'QUERY_ERROR'))
          .to.have.nested.property('error.name', 'MaxLengthError')
      }
    })

    it('refuses a response with too many multiaddrs across all peers', async () => {
      const id = dht.components.peerId.toMultihash().bytes
      const peers = 100
      const events = await requestWithResponse(Message.encode({
        type: MessageType.GET_PROVIDERS,
        providers: new Array(peers).fill({
          id,
          multiaddrs: new Array(MAX_RESPONSE_FIELDS / peers).fill(multiaddr('/ws').bytes)
        })
      }))

      expect(events.find(event => event.name === 'QUERY_ERROR'))
        .to.have.nested.property('error.name', 'MaxLengthError')
    })
  })
})
