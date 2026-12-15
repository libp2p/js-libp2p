import { equals } from 'uint8arrays/equals'

export type DisseminationTrigger = 'publish' | 'forward' | 'advertise'

export interface Send {
  peer: string
  kind: 'pieces' | 'metadata'
  pieces?: Uint8Array
  metadata?: Uint8Array
  remoteMetadataAfter?: Uint8Array
}

export interface Fanouts {
  publishFanout: number
  forwardFanout: number
  metadataFanout: number
}

export interface RouterState {
  subscribers: string[]
  views: ReadonlyMap<string, Uint8Array>
  lastSentMetadata: ReadonlyMap<string, Uint8Array>
  advertisedTo: ReadonlySet<string>
}

export interface RouterHandler {
  ourMetadata: Uint8Array | undefined
  getPieces(view: Uint8Array | undefined, peer: string): { pieces: Uint8Array, remoteMetadataAfter?: Uint8Array } | undefined
}

export type Selector = (candidates: string[], count: number) => string[]

function metadataFor (peer: string, state: RouterState, handler: RouterHandler): Uint8Array | undefined {
  if (handler.ourMetadata == null) {
    return undefined
  }

  const lastSent = state.lastSentMetadata.get(peer)

  if (lastSent != null && equals(lastSent, handler.ourMetadata)) {
    return undefined
  }

  return handler.ourMetadata
}

function cap (candidates: string[], fanout: number, selector: Selector): string[] {
  if (fanout === Infinity || fanout >= candidates.length) {
    return candidates
  }

  if (fanout <= 0) {
    return []
  }

  return selector(candidates, fanout)
}

/**
 * The dissemination step as a pure decision over the current state. It never
 * mutates state; the caller applies the returned sends and records their
 * consequences.
 *
 * Peers with a stored view are offered the pieces that view lacks, capped by
 * `forwardFanout`. Peers previously advertised to and not already covered get
 * a metadata update when ours changed. On a local publish, `publishFanout`
 * unseen peers get eager pieces. On both publish and forward, `metadataFanout`
 * further unseen peers get metadata only, which is the spec's discovery step
 * and what makes full dissemination achievable. An advertise trigger sends
 * metadata only, to `metadataFanout` peers whose last-sent metadata differs.
 * Metadata byte-identical to the last metadata sent to that peer is never
 * sent again.
 */
export function planDissemination (trigger: DisseminationTrigger, state: RouterState, handler: RouterHandler, fanouts: Fanouts, selector: Selector): Send[] {
  const sends: Send[] = []
  const covered = new Set<string>()

  if (trigger === 'advertise') {
    const candidates = state.subscribers.filter(peer => metadataFor(peer, state, handler) != null)

    for (const peer of cap(candidates, fanouts.metadataFanout, selector)) {
      sends.push({ peer, kind: 'metadata', metadata: handler.ourMetadata })
    }

    return sends
  }

  const withView = state.subscribers.filter(peer => state.views.has(peer))
  const pieceCandidates: Send[] = []

  for (const peer of withView) {
    const result = handler.getPieces(state.views.get(peer), peer)

    if (result == null) {
      continue
    }

    pieceCandidates.push({
      peer,
      kind: 'pieces',
      pieces: result.pieces,
      metadata: metadataFor(peer, state, handler),
      remoteMetadataAfter: result.remoteMetadataAfter
    })
  }

  const selected = cap(pieceCandidates.map(send => send.peer), fanouts.forwardFanout, selector)
  const selectedSet = new Set(selected)

  for (const send of pieceCandidates) {
    if (selectedSet.has(send.peer)) {
      sends.push(send)
      covered.add(send.peer)
    }
  }

  for (const peer of state.advertisedTo) {
    if (covered.has(peer) || !state.subscribers.includes(peer)) {
      continue
    }

    const metadata = metadataFor(peer, state, handler)

    if (metadata != null) {
      sends.push({ peer, kind: 'metadata', metadata })
      covered.add(peer)
    }
  }

  const unseen = state.subscribers.filter(peer => !covered.has(peer) && !state.views.has(peer) && !state.advertisedTo.has(peer))
  let remaining = unseen

  if (trigger === 'publish') {
    const eager = cap(unseen, fanouts.publishFanout, selector)
    const eagerSet = new Set(eager)

    for (const peer of eager) {
      const result = handler.getPieces(undefined, peer)

      if (result == null) {
        continue
      }

      sends.push({
        peer,
        kind: 'pieces',
        pieces: result.pieces,
        metadata: metadataFor(peer, state, handler),
        remoteMetadataAfter: result.remoteMetadataAfter
      })
      covered.add(peer)
    }

    remaining = unseen.filter(peer => !eagerSet.has(peer))
  }

  for (const peer of cap(remaining, fanouts.metadataFanout, selector)) {
    const metadata = metadataFor(peer, state, handler)

    if (metadata != null) {
      sends.push({ peer, kind: 'metadata', metadata })
      covered.add(peer)
    }
  }

  return sends
}

/**
 * The response to inbound metadata from one peer: the pieces its view lacks,
 * and, when it holds no view of us for this object, our metadata so it can
 * push what we lack. Advertising a view is the request; there is no request
 * message.
 */
export function planMetadataResponse (peer: string, state: RouterState, handler: RouterHandler): Send | undefined {
  const result = handler.getPieces(state.views.get(peer), peer)

  if (result != null) {
    return {
      peer,
      kind: 'pieces',
      pieces: result.pieces,
      metadata: metadataFor(peer, state, handler),
      remoteMetadataAfter: result.remoteMetadataAfter
    }
  }

  if (!state.lastSentMetadata.has(peer)) {
    const metadata = metadataFor(peer, state, handler)

    if (metadata != null) {
      return { peer, kind: 'metadata', metadata }
    }
  }

  return undefined
}
