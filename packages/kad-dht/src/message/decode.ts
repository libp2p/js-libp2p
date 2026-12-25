import { MaxLengthError } from 'protons-runtime'
import { MAX_REQUEST_MULTIADDRS, MAX_REQUEST_PEERS, MAX_RESPONSE_CLOSER, MAX_RESPONSE_FIELDS, MAX_RESPONSE_PROVIDERS } from '../constants.ts'
import { Message } from './dht.ts'
import type { DecodeOptions } from 'protons-runtime'
import type { Uint8ArrayList } from 'uint8arraylist'

/**
 * Requests only ever need to contain the sender, as a provider
 */
export const REQUEST_LIMITS: DecodeOptions<Message>['limits'] = {
  closer: MAX_REQUEST_PEERS,
  closer$: {
    multiaddrs: MAX_REQUEST_MULTIADDRS
  },
  providers: MAX_REQUEST_PEERS,
  providers$: {
    multiaddrs: MAX_REQUEST_MULTIADDRS
  }
}

/**
 * The multiaddrs of each peer are not limited here because they vary widely,
 * `decodeResponse` limits the total number of fields instead
 */
export const RESPONSE_LIMITS: DecodeOptions<Message>['limits'] = {
  closer: MAX_RESPONSE_CLOSER,
  providers: MAX_RESPONSE_PROVIDERS
}

/**
 * Decode a response, limiting the total number of fields across all peers
 */
export function decodeResponse (buf: Uint8Array | Uint8ArrayList): Message {
  const fields = Message.stream(buf, { limits: RESPONSE_LIMITS })
  let count = 0

  while (fields.next().done !== true) {
    count++

    if (count > MAX_RESPONSE_FIELDS) {
      throw new MaxLengthError(`Decode error - response had more than ${MAX_RESPONSE_FIELDS} fields`)
    }
  }

  return Message.decode(buf, { limits: RESPONSE_LIMITS })
}
