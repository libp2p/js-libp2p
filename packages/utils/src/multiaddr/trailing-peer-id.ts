import { InvalidMultiaddrError } from '@libp2p/interface'
import { peerIdFromMultihash } from '@libp2p/peer-id'
import { CODE_P2P, registry } from '@multiformats/multiaddr'
import * as Digest from 'multiformats/hashes/digest'
import type { PeerId } from '@libp2p/interface'
import type { Multiaddr } from '@multiformats/multiaddr'

/**
 * If the last component of the passed multiaddr is `/p2p/<peerId>`, return
 * the peer id, otherwise return `undefined`. Throws an
 * `InvalidMultiaddrError` if the peer id cannot be decoded.
 *
 * @example
 *
 * ```TypeScript
 * import { peerIdFromString } from '@libp2p/peer-id'
 * import { getTrailingPeerId } from '@libp2p/utils'
 * import { multiaddr } from '@multiformats/multiaddr'
 *
 * const peerId = peerIdFromString('12D3KooW...')
 *
 * getTrailingPeerId(multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${peerId}`))
 * // PeerId(12D3KooW...)
 * ```
 */
export function getTrailingPeerId (ma: Multiaddr): PeerId | undefined {
  const last = ma.getComponents().at(-1)
  const { valueToBytes } = registry.getProtocol(CODE_P2P)

  if (last?.code !== CODE_P2P || last.value == null || valueToBytes == null) {
    return
  }

  try {
    return peerIdFromMultihash(Digest.decode(valueToBytes(last.value)))
  } catch (err: any) {
    const error = new InvalidMultiaddrError(`Invalid peer id in multiaddr ${ma}: ${err.message}`)
    error.cause = err
    throw error
  }
}

/**
 * If the multiaddr ends with `/p2p/<peerId>` for the passed `peerId`, remove
 * it, otherwise return the multiaddr unchanged. Throws an
 * `InvalidMultiaddrError` if the trailing peer id cannot be decoded.
 *
 * @example
 *
 * ```TypeScript
 * import { peerIdFromString } from '@libp2p/peer-id'
 * import { stripTrailingPeerId } from '@libp2p/utils'
 * import { multiaddr } from '@multiformats/multiaddr'
 *
 * const peerId = peerIdFromString('12D3KooW...')
 *
 * stripTrailingPeerId(multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${peerId}`), peerId)
 * // Multiaddr(/ip4/123.123.123.123/tcp/1234)
 * ```
 */
export function stripTrailingPeerId (ma: Multiaddr, peerId: PeerId): Multiaddr {
  if (peerId.equals(getTrailingPeerId(ma))) {
    // safe because a peer id is only returned when p2p is the last component
    return ma.decapsulateCode(CODE_P2P)
  }

  return ma
}
