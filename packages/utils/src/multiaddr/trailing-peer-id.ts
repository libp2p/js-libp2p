import { peerIdFromMultihash } from '@libp2p/peer-id'
import { CODE_P2P, registry } from '@multiformats/multiaddr'
import * as Digest from 'multiformats/hashes/digest'
import { equals as uint8ArrayEquals } from 'uint8arrays/equals'
import type { PeerId } from '@libp2p/interface'
import type { Multiaddr } from '@multiformats/multiaddr'

/**
 * If the last component of the passed multiaddr is `/p2p/<peerId>`, return
 * the multihash bytes of the peer id
 */
function trailingMultihash (ma: Multiaddr): Uint8Array | undefined {
  const last = ma.getComponents().at(-1)
  const { valueToBytes } = registry.getProtocol(CODE_P2P)

  if (last?.code !== CODE_P2P || last.value == null || valueToBytes == null) {
    return
  }

  return valueToBytes(last.value)
}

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
  const multihash = trailingMultihash(ma)

  if (multihash != null && uint8ArrayEquals(multihash, peerId.toMultihash().bytes)) {
    // safe because multihash is only defined when p2p is the last component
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
  const multihash = trailingMultihash(ma)

  if (multihash != null) {
    return peerIdFromMultihash(Digest.decode(multihash))
  }
}
