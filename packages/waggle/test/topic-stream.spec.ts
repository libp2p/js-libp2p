import { streamPair } from '@libp2p/utils'
import { expect } from 'aegir/chai'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { encodeObjectPieces } from '../src/codec.ts'
import { DeliveryStream, SubscriptionStream } from '../src/topic-stream.ts'
import type { CodecLimits, PiecesFrame } from '../src/codec.ts'
import type { DeliveryStreamCallbacks, SubscriptionStreamCallbacks } from '../src/topic-stream.ts'
import type { Stream } from '@libp2p/interface'
import type { Uint8ArrayList } from 'uint8arraylist'

const limits: CodecLimits = {
  maxFrameSize: 4_096,
  maxTopicIdLength: 64,
  maxObjectIdLength: 64,
  maxMetadataLength: 256
}

const topicId = uint8ArrayFromString('topic-1')
const objectId = uint8ArrayFromString('object-1')

async function until (predicate: () => boolean, timeout = 2_000): Promise<void> {
  const started = Date.now()

  while (!predicate()) {
    if (Date.now() - started > timeout) {
      throw new Error('condition not reached in time')
    }

    await new Promise(resolve => setTimeout(resolve, 10))
  }
}

function subscriptionCallbacks (overrides: Partial<SubscriptionStreamCallbacks> = {}): SubscriptionStreamCallbacks & { frames: PiecesFrame[], closures: Array<{ error?: Error }>, decodeErrors: Error[] } {
  const frames: PiecesFrame[] = []
  const closures: Array<{ error?: Error }> = []
  const decodeErrors: Error[] = []

  return {
    frames,
    closures,
    decodeErrors,
    onPieces: (frame) => {
      frames.push(frame)
    },
    onDecodeError: (err) => {
      decodeErrors.push(err)
    },
    onClose: (closure) => {
      closures.push(closure)
    },
    ...overrides
  }
}

function deliveryCallbacks (overrides: Partial<DeliveryStreamCallbacks> = {}): DeliveryStreamCallbacks & { subscriptions: Uint8Array[], violations: Array<{ err: Error, reason: string }>, closures: Array<{ error?: Error }>, slow: number[], droppedMetadata: string[] } {
  const subscriptions: Uint8Array[] = []
  const violations: Array<{ err: Error, reason: string }> = []
  const closures: Array<{ error?: Error }> = []
  const slow: number[] = []
  const droppedMetadata: string[] = []

  return {
    subscriptions,
    violations,
    closures,
    slow,
    droppedMetadata,
    onSubscription: (topic) => {
      subscriptions.push(topic)
      return true
    },
    onViolation: (err, reason) => {
      violations.push({ err, reason })
    },
    onSlow: () => {
      slow.push(1)
    },
    onMetadataDropped: (objectKey) => {
      droppedMetadata.push(objectKey)
    },
    onClose: (closure) => {
      closures.push(closure)
    },
    ...overrides
  }
}

describe('topic streams', () => {
  it('delivers the subscription to the acceptor and pieces back to the opener', async () => {
    const [outbound, inbound] = await streamPair()
    const subCb = subscriptionCallbacks()
    const delCb = deliveryCallbacks()

    const subscription = new SubscriptionStream(outbound, topicId, 'key', limits, subCb)
    const delivery = new DeliveryStream(inbound, limits, { firstFrameTimeout: 1_000, maxQueueBytes: 65_536 }, delCb)

    await until(() => delCb.subscriptions.length === 1)
    expect(delCb.subscriptions[0]).to.equalBytes(topicId)

    const sent = delivery.send('obj', 'pieces', encodeObjectPieces({ objectId, pieces: uint8ArrayFromString('data') }, limits))
    expect(sent).to.be.true()

    await until(() => subCb.frames.length === 1)
    expect(subCb.frames[0].objectId).to.equalBytes(objectId)
    expect(subCb.frames[0].pieces).to.equalBytes(uint8ArrayFromString('data'))

    await subscription.close()
    await delivery.close()
  })

  it('aborts and reports a no-subscription violation when no subscription arrives in time', async () => {
    const [, inbound] = await streamPair()
    const delCb = deliveryCallbacks()

    const delivery = new DeliveryStream(inbound, limits, { firstFrameTimeout: 50, maxQueueBytes: 65_536 }, delCb)

    await until(() => delCb.closures.length === 1)
    expect(delivery.open).to.be.false()
    expect(delCb.violations).to.have.lengthOf(1)
    expect(delCb.violations[0].reason).to.equal('no-subscription')
  })

  it('aborts and reports a violation when the opener sends a frame after its subscription', async () => {
    const [outbound, inbound] = await streamPair()
    const delCb = deliveryCallbacks()

    const sub = new SubscriptionStream(outbound, topicId, 'key', limits, subscriptionCallbacks())
    const del = new DeliveryStream(inbound, limits, { firstFrameTimeout: 1_000, maxQueueBytes: 65_536 }, delCb)
    void sub
    void del

    await until(() => delCb.subscriptions.length === 1)

    outbound.send(encodeObjectPieces({ objectId, pieces: uint8ArrayFromString('rogue') }, limits))

    await until(() => delCb.violations.length === 1)
    expect(delCb.violations[0].err).to.have.property('name', 'ProtocolViolationError')
    expect(delCb.violations[0].reason).to.equal('frame-after-subscription')
    await until(() => delCb.closures.length === 1)
  })

  it('rejects a subscription when the handler refuses it', async () => {
    const [outbound, inbound] = await streamPair()
    const subCb = subscriptionCallbacks()

    const sub = new SubscriptionStream(outbound, topicId, 'key', limits, subCb)
    const del = new DeliveryStream(inbound, limits, { firstFrameTimeout: 1_000, maxQueueBytes: 65_536 }, deliveryCallbacks({
      onSubscription: () => false
    }))
    void sub
    void del

    await until(() => subCb.closures.length === 1)
  })

  it('processes frames sequentially while an async handler runs', async () => {
    const [outbound, inbound] = await streamPair()
    const order: string[] = []
    let release: (() => void) | undefined

    const subCb = subscriptionCallbacks({
      onPieces: async (frame) => {
        order.push(`start-${frame.pieces == null ? 'meta' : new TextDecoder().decode(frame.pieces)}`)
        await new Promise<void>(resolve => {
          release = resolve
        })
        order.push('end')
      }
    })
    const delCb = deliveryCallbacks()

    const sub = new SubscriptionStream(outbound, topicId, 'key', limits, subCb)
    const delivery = new DeliveryStream(inbound, limits, { firstFrameTimeout: 1_000, maxQueueBytes: 65_536 }, delCb)
    void sub

    await until(() => delCb.subscriptions.length === 1)

    delivery.send('a', 'pieces', encodeObjectPieces({ objectId, pieces: uint8ArrayFromString('one') }, limits))
    delivery.send('b', 'pieces', encodeObjectPieces({ objectId, pieces: uint8ArrayFromString('two') }, limits))

    await until(() => order.length === 1)
    expect(order).to.deep.equal(['start-one'])

    release?.()
    await until(() => order.length >= 3)
    expect(order.slice(0, 3)).to.deep.equal(['start-one', 'end', 'start-two'])

    release?.()
    await until(() => order.length === 4)
  })

  it('a decode error on the subscription stream fires onClose so the service can clean up', async () => {
    const [outbound, inbound] = await streamPair()
    const subCb = subscriptionCallbacks()

    const sub = new SubscriptionStream(outbound, topicId, 'key', limits, subCb)
    void sub

    inbound.send(Uint8Array.of(0x04, 0xff, 0xff, 0xff, 0xff))

    await until(() => subCb.decodeErrors.length === 1)
    await until(() => subCb.closures.length === 1)
    expect(subCb.closures[0].error).to.be.ok()
  })

  it('frames received before a half-close are processed before onClose', async () => {
    const [outbound, inbound] = await streamPair()
    const delCb = deliveryCallbacks()
    const processed: string[] = []

    const subCb = subscriptionCallbacks({
      onPieces: async (frame) => {
        await new Promise(resolve => setTimeout(resolve, 100))
        processed.push(new TextDecoder().decode(frame.pieces ?? new Uint8Array()))
      }
    })

    const sub = new SubscriptionStream(outbound, topicId, 'key', limits, subCb)
    void sub
    const delivery = new DeliveryStream(inbound, limits, { firstFrameTimeout: 1_000, maxQueueBytes: 65_536 }, delCb)

    await until(() => delCb.subscriptions.length === 1)

    delivery.send('a', 'pieces', encodeObjectPieces({ objectId, pieces: uint8ArrayFromString('one') }, limits))
    delivery.send('b', 'pieces', encodeObjectPieces({ objectId, pieces: uint8ArrayFromString('two') }, limits))

    await delivery.close()

    await until(() => processed.length === 2)
    expect(processed).to.deep.equal(['one', 'two'])
    await until(() => subCb.closures.length === 1)
  })

  it('queued metadata is reported dropped when the delivery stream closes', async () => {
    const { stream, state } = fakeStream()
    state.needsDrain = true

    const delCb = deliveryCallbacks()
    const frame = encodeObjectPieces({ objectId, piecesMetadata: uint8ArrayFromString('m') }, limits)
    const delivery = new DeliveryStream(stream, limits, { firstFrameTimeout: 10_000, maxQueueBytes: 65_536 }, delCb)

    expect(delivery.send('obj', 'metadata', frame)).to.be.true()

    await delivery.close()

    expect(delCb.droppedMetadata).to.deep.equal(['obj'])
  })

  it('distinguishes clean close from reset', async () => {
    const [outbound, inbound] = await streamPair()
    const subCb = subscriptionCallbacks()
    const delCb = deliveryCallbacks()

    const sub = new SubscriptionStream(outbound, topicId, 'key', limits, subCb)
    const delivery = new DeliveryStream(inbound, limits, { firstFrameTimeout: 1_000, maxQueueBytes: 65_536 }, delCb)
    void sub

    await until(() => delCb.subscriptions.length === 1)

    await delivery.close()
    await until(() => subCb.closures.length === 1)
    expect(subCb.closures[0].error).to.be.undefined()

    const [outbound2, inbound2] = await streamPair()
    const subCb2 = subscriptionCallbacks()
    const delCb2 = deliveryCallbacks()

    const sub2 = new SubscriptionStream(outbound2, topicId, 'key', limits, subCb2)
    const del2 = new DeliveryStream(inbound2, limits, { firstFrameTimeout: 1_000, maxQueueBytes: 65_536 }, delCb2)
    void sub2
    void del2

    await until(() => delCb2.subscriptions.length === 1)

    outbound2.abort(new Error('boom'))

    await until(() => delCb2.closures.length === 1)
    expect(delCb2.closures[0].error).to.be.ok()
  })
})

interface FakeStreamHandlers {
  message: Array<(evt: { data: Uint8Array | Uint8ArrayList }) => void>
  drain: Array<() => void>
  close: Array<(evt: { error?: Error }) => void>
}

function fakeStream (): { stream: Stream, handlers: FakeStreamHandlers, state: { needsDrain: boolean, sent: number, aborted?: Error } } {
  const handlers: FakeStreamHandlers = { message: [], drain: [], close: [] }
  const state = { needsDrain: false, sent: 0, aborted: undefined as Error | undefined }

  const stream: any = {
    status: 'open',
    writeStatus: 'writable',
    get writableNeedsDrain () {
      return state.needsDrain
    },
    addEventListener (type: string, handler: any) {
      if (type === 'message' || type === 'drain' || type === 'close') {
        handlers[type].push(handler)
      }
    },
    send () {
      state.sent++
      return !state.needsDrain
    },
    async close () {},
    abort (err: Error) {
      state.aborted = err
    }
  }

  return { stream, handlers, state }
}

describe('delivery stream queue policy', () => {
  it('supersedes a queued metadata frame for the same object in place', () => {
    const { stream, state } = fakeStream()
    state.needsDrain = true

    const delivery = new DeliveryStream(stream, limits, { firstFrameTimeout: 10_000, maxQueueBytes: 65_536 }, deliveryCallbacks())

    const first = encodeObjectPieces({ objectId, piecesMetadata: uint8ArrayFromString('m1') }, limits)
    const second = encodeObjectPieces({ objectId, piecesMetadata: uint8ArrayFromString('m2-longer') }, limits)

    expect(delivery.send('obj', 'metadata', first)).to.be.true()
    expect(delivery.send('obj', 'metadata', second)).to.be.true()
    expect(state.sent).to.equal(0)

    void delivery.close()
  })

  it('drops the oldest metadata frames under pressure, then refuses pieces and reports slow', () => {
    const { stream, state } = fakeStream()
    state.needsDrain = true

    const delCb = deliveryCallbacks()
    const small = encodeObjectPieces({ objectId, piecesMetadata: uint8ArrayFromString('m') }, limits)
    const budget = small.byteLength * 2
    const delivery = new DeliveryStream(stream, limits, { firstFrameTimeout: 10_000, maxQueueBytes: budget }, delCb)

    expect(delivery.send('a', 'metadata', small)).to.be.true()
    expect(delivery.send('b', 'metadata', small)).to.be.true()
    expect(delivery.send('c', 'metadata', small)).to.be.true()

    const big = encodeObjectPieces({ objectId, pieces: new Uint8Array(budget * 2) }, {
      ...limits,
      maxFrameSize: budget * 4
    })

    expect(delivery.send('d', 'pieces', big)).to.be.false()
    expect(delCb.slow).to.have.lengthOf(1)

    void delivery.close()
  })

  it('supersede respects the queue budget', () => {
    const { stream, state } = fakeStream()
    state.needsDrain = true

    const delCb = deliveryCallbacks()
    const small = encodeObjectPieces({ objectId, piecesMetadata: uint8ArrayFromString('m') }, limits)
    const budget = small.byteLength + 8
    const delivery = new DeliveryStream(stream, limits, { firstFrameTimeout: 10_000, maxQueueBytes: budget }, delCb)

    expect(delivery.send('obj', 'metadata', small)).to.be.true()

    const big = encodeObjectPieces({ objectId, piecesMetadata: new Uint8Array(budget * 2) }, {
      ...limits,
      maxMetadataLength: budget * 4,
      maxFrameSize: budget * 8
    })

    expect(delivery.send('obj', 'metadata', big)).to.be.false()
    expect(delCb.droppedMetadata).to.include('obj')
    expect(delCb.slow).to.have.lengthOf(1)

    void delivery.close()
  })

  it('reports dropped metadata so bookkeeping can roll back', () => {
    const { stream, state } = fakeStream()
    state.needsDrain = true

    const delCb = deliveryCallbacks()
    const small = encodeObjectPieces({ objectId, piecesMetadata: uint8ArrayFromString('m') }, limits)
    const budget = small.byteLength * 2
    const delivery = new DeliveryStream(stream, limits, { firstFrameTimeout: 10_000, maxQueueBytes: budget }, delCb)

    expect(delivery.send('a', 'metadata', small)).to.be.true()
    expect(delivery.send('b', 'metadata', small)).to.be.true()
    expect(delivery.send('c', 'metadata', small)).to.be.true()

    expect(delCb.droppedMetadata).to.deep.equal(['a'])

    void delivery.close()
  })

  it('refuses sends after the stream closes', async () => {
    const { stream } = fakeStream()
    const delivery = new DeliveryStream(stream, limits, { firstFrameTimeout: 10_000, maxQueueBytes: 65_536 }, deliveryCallbacks())

    await delivery.close()

    const frame = encodeObjectPieces({ objectId, piecesMetadata: uint8ArrayFromString('m') }, limits)
    expect(delivery.send('obj', 'metadata', frame)).to.be.false()
  })
})
