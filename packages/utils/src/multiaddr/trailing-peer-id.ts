import { CODE_P2P, multiaddr } from '@multiformats/multiaddr'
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
 * the peer id as it appears in the multiaddr, otherwise return `undefined`
 *
 * @example
 *
 * ```TypeScript
 * import { getTrailingPeerId } from '@libp2p/utils'
 * import { multiaddr } from '@multiformats/multiaddr'
 *
 * getTrailingPeerId(multiaddr('/ip4/123.123.123.123/tcp/1234/p2p/12D3KooW...'))
 * // '12D3KooW...'
 * ```
 */
export function getTrailingPeerId (ma: Multiaddr): string | undefined {
  const last = ma.getComponents().at(-1)

  if (last?.code === CODE_P2P) {
    return last.value
  }
}
