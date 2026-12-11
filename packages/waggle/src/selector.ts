import type { PeerId } from '@libp2p/interface'

/**
 * Chooses up to `count` peers from `candidates` for a dissemination step.
 * Implementations must not return duplicates and must only return members of
 * `candidates`. Applications can supply their own selector, for example one
 * based on measured latency.
 */
export interface PeerSelector {
  select(candidates: PeerId[], count: number): PeerId[]
}

/**
 * The default selector: uniform random without replacement.
 */
export class RandomPeerSelector implements PeerSelector {
  select (candidates: PeerId[], count: number): PeerId[] {
    if (count <= 0) {
      return []
    }

    if (count >= candidates.length) {
      return [...candidates]
    }

    const pool = [...candidates]

    for (let i = 0; i < count; i++) {
      const j = i + Math.floor(Math.random() * (pool.length - i))
      const tmp = pool[i]
      pool[i] = pool[j]
      pool[j] = tmp
    }

    return pool.slice(0, count)
  }
}
