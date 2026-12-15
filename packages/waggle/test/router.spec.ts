import { expect } from 'aegir/chai'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { planDissemination, planMetadataResponse } from '../src/router.ts'
import { ChunkedObjectStore, bitmapHas, emptyBitmap } from './fixtures/chunked-object.ts'
import type { RouterHandler, RouterState, Selector, Send } from '../src/router.ts'

const takeFirst: Selector = (candidates, count) => candidates.slice(0, count)

const objectId = uint8ArrayFromString('object-1')

function state (overrides: Partial<RouterState> = {}): RouterState {
  return {
    subscribers: [],
    views: new Map(),
    lastSentMetadata: new Map(),
    advertisedTo: new Set(),
    ...overrides
  }
}

function handler (overrides: Partial<RouterHandler> = {}): RouterHandler {
  return {
    ourMetadata: uint8ArrayFromString('meta'),
    getPieces: () => undefined,
    ...overrides
  }
}

const fanouts = { publishFanout: 2, forwardFanout: Infinity, metadataFanout: 2 }

describe('router', () => {
  it('sends pieces to peers whose view is missing them', () => {
    const sends = planDissemination('forward', state({
      subscribers: ['a', 'b'],
      views: new Map([['a', uint8ArrayFromString('view-a')]])
    }), handler({
      getPieces: (view) => view == null ? undefined : { pieces: uint8ArrayFromString('data') }
    }), fanouts, takeFirst)

    const pieces = sends.filter(send => send.kind === 'pieces')
    expect(pieces).to.have.lengthOf(1)
    expect(pieces[0].peer).to.equal('a')
    expect(sends.filter(send => send.kind === 'metadata').map(send => send.peer)).to.deep.equal(['b'])
  })

  it('caps piece sends at forwardFanout', () => {
    const sends = planDissemination('forward', state({
      subscribers: ['a', 'b', 'c'],
      views: new Map([
        ['a', uint8ArrayFromString('v')],
        ['b', uint8ArrayFromString('v')],
        ['c', uint8ArrayFromString('v')]
      ])
    }), handler({
      getPieces: () => ({ pieces: uint8ArrayFromString('data') })
    }), { ...fanouts, forwardFanout: 2 }, takeFirst)

    expect(sends.filter(send => send.kind === 'pieces')).to.have.lengthOf(2)
  })

  it('advertises to unseen peers on forward but never eager-pushes pieces', () => {
    const sends = planDissemination('forward', state({
      subscribers: ['a']
    }), handler({
      getPieces: () => ({ pieces: uint8ArrayFromString('data') })
    }), fanouts, takeFirst)

    expect(sends).to.have.lengthOf(1)
    expect(sends[0].kind).to.equal('metadata')
  })

  it('eager-pushes to publishFanout unseen peers and advertises to metadataFanout more on publish', () => {
    const sends = planDissemination('publish', state({
      subscribers: ['a', 'b', 'c', 'd', 'e']
    }), handler({
      getPieces: () => ({ pieces: uint8ArrayFromString('data') })
    }), { publishFanout: 2, forwardFanout: Infinity, metadataFanout: 2 }, takeFirst)

    const pieces = sends.filter(send => send.kind === 'pieces')
    const metadata = sends.filter(send => send.kind === 'metadata')

    expect(pieces).to.have.lengthOf(2)
    expect(metadata).to.have.lengthOf(2)
    expect(new Set(sends.map(send => send.peer)).size).to.equal(4)
  })

  it('respects fanout 0', () => {
    const sends = planDissemination('publish', state({
      subscribers: ['a', 'b']
    }), handler({
      getPieces: () => ({ pieces: uint8ArrayFromString('data') })
    }), { publishFanout: 0, forwardFanout: 0, metadataFanout: 0 }, takeFirst)

    expect(sends).to.have.lengthOf(0)
  })

  it('respects fanout Infinity', () => {
    const peers = Array.from({ length: 50 }, (_, i) => `peer-${i}`)
    const sends = planDissemination('publish', state({
      subscribers: peers
    }), handler({
      getPieces: () => ({ pieces: uint8ArrayFromString('data') })
    }), { publishFanout: Infinity, forwardFanout: Infinity, metadataFanout: 0 }, takeFirst)

    expect(sends.filter(send => send.kind === 'pieces')).to.have.lengthOf(50)
  })

  it('updates previously advertised peers when our metadata changed', () => {
    const sends = planDissemination('forward', state({
      subscribers: ['a'],
      advertisedTo: new Set(['a']),
      lastSentMetadata: new Map([['a', uint8ArrayFromString('old')]])
    }), handler(), fanouts, takeFirst)

    expect(sends).to.have.lengthOf(1)
    expect(sends[0].kind).to.equal('metadata')
  })

  it('never resends byte-identical metadata', () => {
    const ourMetadata = uint8ArrayFromString('meta')
    const sends = planDissemination('forward', state({
      subscribers: ['a'],
      advertisedTo: new Set(['a']),
      lastSentMetadata: new Map([['a', uint8ArrayFromString('meta')]])
    }), handler({ ourMetadata }), fanouts, takeFirst)

    expect(sends).to.have.lengthOf(0)
  })

  it('advertise sends metadata only, skipping identical last-sent', () => {
    const sends = planDissemination('advertise', state({
      subscribers: ['a', 'b'],
      lastSentMetadata: new Map([['a', uint8ArrayFromString('meta')]])
    }), handler(), { ...fanouts, metadataFanout: Infinity }, takeFirst)

    expect(sends).to.have.lengthOf(1)
    expect(sends[0].peer).to.equal('b')
    expect(sends[0].kind).to.equal('metadata')
  })

  it('metadata response returns the pieces the view lacks', () => {
    const send = planMetadataResponse('a', state({
      subscribers: ['a'],
      views: new Map([['a', uint8ArrayFromString('view')]])
    }), handler({
      getPieces: () => ({ pieces: uint8ArrayFromString('data') })
    }))

    expect(send).to.be.ok()
    expect(send?.kind).to.equal('pieces')
  })

  it('metadata response is reciprocal when the peer has no view of us', () => {
    const send = planMetadataResponse('a', state({
      subscribers: ['a'],
      views: new Map([['a', uint8ArrayFromString('view')]])
    }), handler({
      getPieces: () => undefined
    }))

    expect(send).to.be.ok()
    expect(send?.kind).to.equal('metadata')
  })

  it('metadata response is silent when nothing is missing and our view was already sent', () => {
    const send = planMetadataResponse('a', state({
      subscribers: ['a'],
      views: new Map([['a', uint8ArrayFromString('view')]]),
      lastSentMetadata: new Map([['a', uint8ArrayFromString('meta')]])
    }), handler({
      getPieces: () => undefined
    }))

    expect(send).to.be.undefined()
  })
})

interface SimNode {
  id: string
  store: ChunkedObjectStore
  records: Map<string, { views: Map<string, Uint8Array>, lastSentMetadata: Map<string, Uint8Array>, advertisedTo: Set<string> }>
}

describe('router convergence', () => {
  it('terminates: zero frames flow after convergence', async () => {
    const chunkCount = 16
    const nodeCount = 8
    const nodes = new Map<string, SimNode>()

    for (let i = 0; i < nodeCount; i++) {
      nodes.set(`n${i}`, {
        id: `n${i}`,
        store: new ChunkedObjectStore({ chunkCount }),
        records: new Map()
      })
    }

    const origin = nodes.get('n0')

    if (origin == null) {
      throw new Error('missing origin')
    }

    for (let i = 0; i < chunkCount; i++) {
      origin.store.put(objectId, i, uint8ArrayFromString(`chunk-${i}`))
    }

    const neighbours = (id: string): string[] => [...nodes.keys()].filter(other => other !== id)

    let rotation = 0
    const rotating: Selector = (candidates, count) => {
      if (count >= candidates.length) {
        return [...candidates]
      }

      const out: string[] = []
      const start = rotation++

      for (let i = 0; i < count; i++) {
        out.push(candidates[(start + i) % candidates.length])
      }

      return out
    }

    const recordOf = (node: SimNode, peer: string): { views: Map<string, Uint8Array>, lastSentMetadata: Map<string, Uint8Array>, advertisedTo: Set<string> } => {
      let record = node.records.get('object')

      if (record == null) {
        record = { views: new Map(), lastSentMetadata: new Map(), advertisedTo: new Set() }
        node.records.set('object', record)
      }

      void peer
      return record
    }

    const runStep = (node: SimNode, trigger: 'publish' | 'forward'): Send[] => {
      const record = recordOf(node, '')
      const topicHandler = node.store.handler()

      return planDissemination(trigger, {
        subscribers: neighbours(node.id),
        views: record.views,
        lastSentMetadata: record.lastSentMetadata,
        advertisedTo: record.advertisedTo
      }, {
        ourMetadata: topicHandler.getMetadata(objectId),
        getPieces: (view) => topicHandler.getPieces(objectId, view, undefined as any)
      }, { publishFanout: 3, forwardFanout: Infinity, metadataFanout: 3 }, rotating)
    }

    const applyAndDeliver = async (from: SimNode, sends: Send[]): Promise<number> => {
      let delivered = 0

      for (const send of sends) {
        const record = recordOf(from, send.peer)
        record.advertisedTo.add(send.peer)

        if (send.metadata != null) {
          record.lastSentMetadata.set(send.peer, send.metadata)
        }

        if (send.remoteMetadataAfter != null) {
          record.views.set(send.peer, send.remoteMetadataAfter)
        }

        const target = nodes.get(send.peer)

        if (target == null) {
          continue
        }

        delivered++

        const targetRecord = recordOf(target, from.id)
        const targetHandler = target.store.handler()

        if (send.metadata != null) {
          targetRecord.views.set(from.id, send.metadata)
        }

        let gained = false

        if (send.pieces != null) {
          const result = await targetHandler.onPieces({
            from: undefined as any,
            objectId,
            pieces: send.pieces,
            metadata: send.metadata,
            view: targetRecord.views.get(from.id)
          })

          gained = result.gainedPieces

          if (result.senderMetadata != null) {
            targetRecord.views.set(from.id, result.senderMetadata)
          }
        } else if (send.metadata != null) {
          await targetHandler.onMetadata?.({ from: undefined as any, objectId, metadata: send.metadata })
          targetRecord.views.set(from.id, send.metadata)
        }

        if (send.metadata != null) {
          const response = planMetadataResponse(from.id, {
            subscribers: neighbours(target.id),
            views: targetRecord.views,
            lastSentMetadata: targetRecord.lastSentMetadata,
            advertisedTo: targetRecord.advertisedTo
          }, {
            ourMetadata: targetHandler.getMetadata(objectId),
            getPieces: (view) => targetHandler.getPieces(objectId, view, undefined as any)
          })

          if (response != null) {
            delivered += await applyAndDeliver(target, [response])
          }
        }

        if (gained) {
          delivered += await applyAndDeliver(target, runStep(target, 'forward'))
        }
      }

      return delivered
    }

    await applyAndDeliver(origin, runStep(origin, 'publish'))

    for (const node of nodes.values()) {
      expect(node.store.complete(objectId)).to.equal(true, `node ${node.id} did not converge`)
    }

    for (const node of nodes.values()) {
      await applyAndDeliver(node, runStep(node, 'forward'))
    }

    let residual = 0

    for (const node of nodes.values()) {
      residual += await applyAndDeliver(node, runStep(node, 'forward'))
    }

    expect(residual).to.equal(0, 'frames flowed after convergence')

    const bitmap = origin.store.bitmap(objectId) ?? emptyBitmap(chunkCount)

    for (let i = 0; i < chunkCount; i++) {
      expect(bitmapHas(bitmap, i)).to.be.true()
    }
  })
})
