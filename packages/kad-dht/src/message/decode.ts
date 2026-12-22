import { MaxLengthError } from 'protons-runtime'
import { K, MAX_REQUEST_MULTIADDRS, MAX_RESPONSE_CLOSER, MAX_RESPONSE_FIELDS, MAX_RESPONSE_PROVIDERS } from '../constants.ts'
import { Message } from './dht.ts'
import type { DecodeOptions } from 'protons-runtime'
import type { Uint8ArrayList } from 'uint8arraylist'

/**
 * Requests only ever need to contain the sender, as a provider
 */
export const REQUEST_LIMITS: DecodeOptions<Message>['limits'] = {
  closer: K,
  closer$: {
    multiaddrs: MAX_REQUEST_MULTIADDRS
  },
  providers: K,
  providers$: {
    multiaddrs: MAX_REQUEST_MULTIADDRS
  }
}

/**
 * Responses vary widely in how many peers they contain and how many multiaddrs
 * each peer has, so limit the total instead of the multiaddrs of each peer
 */
export function decodeResponse (buf: Uint8Array | Uint8ArrayList): Message {
  const limits = {
    closer: MAX_RESPONSE_CLOSER,
    providers: MAX_RESPONSE_PROVIDERS
  }
  const fields = Message.stream(buf, { limits })
  let count = 0

  while (fields.next().done !== true) {
    count++

    if (count > MAX_RESPONSE_FIELDS) {
      throw new MaxLengthError(`Decode error - response had more than ${MAX_RESPONSE_FIELDS} fields`)
    }
  }

  return Message.decode(buf, { limits })
}
