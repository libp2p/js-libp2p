import { peerIdFromMultihash } from '@libp2p/peer-id'
import { CODE_P2P, multiaddr } from '@multiformats/multiaddr'
import * as Digest from 'multiformats/hashes/digest'
import * as varint from 'uint8-varint'
import { equals as uint8ArrayEquals } from 'uint8arrays/equals'
import type { PeerId } from '@libp2p/interface'
import type { Multiaddr } from '@multiformats/multiaddr'

/**
 * If the last component of the passed multiaddr is `/p2p/<peerId>`, remove
 * it, otherwise return the multiaddr unchanged
 *
 * @example
 *
 * ```TypeScript
 * import { stripTrailingPeerId } from '@libp2p/utils'
 * import { multiaddr } from '@multiformats/multiaddr'
 *
 * stripTrailingPeerId(multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${peerId}`), peerId)
 * // /ip4/123.123.123.123/tcp/1234
 * ```
 */
export function stripTrailingPeerId (ma: Multiaddr, peerId: PeerId): Multiaddr {
  const last = ma.getComponents().at(-1)

  if (last?.code !== CODE_P2P) {
    return ma
  }

  // compare p2p multiaddrs by bytes
  if (uint8ArrayEquals(multiaddr([last]).bytes, multiaddr(`/p2p/${peerId}`).bytes)) {
    return ma.decapsulateCode(CODE_P2P)
  }

  return ma
}

/**
 * If the last component of the passed multiaddr is `/p2p/<peerId>`, return
 * the peer id, otherwise return `undefined`. Throws if the peer id cannot be
 * decoded.
 *
 * @example
 *
 * ```TypeScript
 * import { getTrailingPeerId } from '@libp2p/utils'
 * import { multiaddr } from '@multiformats/multiaddr'
 *
 * getTrailingPeerId(multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${peerId}`))
 * // PeerId(12D3KooW...)
 * ```
 */
export function getTrailingPeerId (ma: Multiaddr): PeerId | undefined {
  const last = ma.getComponents().at(-1)

  if (last?.code !== CODE_P2P) {
    return
  }

  // skip the protocol code and length prefix to get the multihash
  const bytes = multiaddr([last]).bytes
  const offset = varint.encodingLength(CODE_P2P)
  const multihash = bytes.subarray(offset + varint.encodingLength(varint.decode(bytes, offset)))

  return peerIdFromMultihash(Digest.decode(multihash))
}
