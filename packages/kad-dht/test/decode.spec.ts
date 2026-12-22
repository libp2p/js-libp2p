import { expect } from 'aegir/chai'
import { MAX_REQUEST_MULTIADDRS, MAX_REQUEST_PEERS, MAX_RESPONSE_CLOSER, MAX_RESPONSE_FIELDS, MAX_RESPONSE_PROVIDERS } from '../src/constants.ts'
import { decodeResponse, REQUEST_LIMITS } from '../src/message/decode.ts'
import { Message } from '../src/message/dht.ts'
import { CLOSER_FIELD, PROVIDERS_FIELD, repeatEntry } from './utils/repeat-entry.ts'
import type { PeerInfo } from '../src/message/dht.ts'

function peers (count: number, multiaddrs: number): PeerInfo[] {
  return new Array(count).fill({
    id: Uint8Array.from([0]),
    multiaddrs: new Array(multiaddrs).fill(Uint8Array.from([0]))
  })
}

describe('decode', () => {
  describe('requests', () => {
    it('accepts the maximum number of peers and multiaddrs', () => {
      const message = Message.decode(Message.encode({
        closer: peers(MAX_REQUEST_PEERS, MAX_REQUEST_MULTIADDRS),
        providers: peers(MAX_REQUEST_PEERS, MAX_REQUEST_MULTIADDRS)
      }), { limits: REQUEST_LIMITS })

      expect(message.closer).to.have.lengthOf(MAX_REQUEST_PEERS)
      expect(message.providers).to.have.lengthOf(MAX_REQUEST_PEERS)
    })
  })

  describe('responses', () => {
    it('limits the number of closer peers', () => {
      expect(decodeResponse(repeatEntry(CLOSER_FIELD, MAX_RESPONSE_CLOSER)).closer)
        .to.have.lengthOf(MAX_RESPONSE_CLOSER)
      expect(() => decodeResponse(repeatEntry(CLOSER_FIELD, MAX_RESPONSE_CLOSER + 1)))
        .to.throw().with.property('name', 'MaxLengthError')
    })

    it('limits the number of providers', () => {
      expect(decodeResponse(repeatEntry(PROVIDERS_FIELD, MAX_RESPONSE_PROVIDERS)).providers)
        .to.have.lengthOf(MAX_RESPONSE_PROVIDERS)
      expect(() => decodeResponse(repeatEntry(PROVIDERS_FIELD, MAX_RESPONSE_PROVIDERS + 1)))
        .to.throw().with.property('name', 'MaxLengthError')
    })

    it('limits the number of fields across all peers', () => {
      // each peer has an id and 199 multiaddrs
      const half = MAX_RESPONSE_FIELDS / 200 / 2
      const response = {
        closer: peers(half, 199),
        providers: peers(half, 199)
      }

      expect(decodeResponse(Message.encode(response)).providers).to.have.lengthOf(half)
      expect(() => decodeResponse(Message.encode({ ...response, key: Uint8Array.from([0]) })))
        .to.throw().with.property('name', 'MaxLengthError')
    })
  })
})
