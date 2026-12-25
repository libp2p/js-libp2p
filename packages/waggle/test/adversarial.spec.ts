import { identify } from '@libp2p/identify'
import { stop } from '@libp2p/interface'
import { memory } from '@libp2p/memory'
import { plaintext } from '@libp2p/plaintext'
import { yamux } from '@libp2p/yamux'
import { expect } from 'aegir/chai'
import { createLibp2p } from 'libp2p'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { encodeObjectPieces, encodeSubscription } from '../src/codec.ts'
import { PROTOCOL } from '../src/constants.ts'
import { waggle } from '../src/index.ts'
import { ChunkedObjectStore } from './fixtures/chunked-object.ts'
import { once } from './fixtures/once.ts'
import type { CodecLimits } from '../src/codec.ts'
import type { Waggle, WaggleInit } from '../src/index.ts'
import type { Connection, Libp2p, Stream } from '@libp2p/interface'

const limits: CodecLimits = {
  maxFrameSize: 65_536,
  maxTopicIdLength: 1_024,
  maxObjectIdLength: 1_024,
  maxMetadataLength: 16_384
}

const topic = uint8ArrayFromString('adversarial-topic')

let addressCounter = 0

async function victimNode (init: WaggleInit = {}): Promise<{ node: Libp2p<{ waggle: Waggle }>, store: ChunkedObjectStore }> {
  const store = new ChunkedObjectStore({ chunkCount: 4 })

  const node = await createLibp2p({
    addresses: {
      listen: [`/memory/waggle-adv-${process.pid}-${addressCounter++}`]
    },
    transports: [
      memory()
    ],
    connectionEncrypters: [
      plaintext()
    ],
    streamMuxers: [
      yamux()
    ],
    services: {
      identify: identify(),
      waggle: waggle(init)
    }
  })

  await node.services.waggle.subscribe(topic, store.handler())

  return { node, store }
}

async function attackerNode (): Promise<Libp2p> {
  return createLibp2p({
    transports: [
      memory()
    ],
    connectionEncrypters: [
      plaintext()
    ],
    streamMuxers: [
      yamux()
    ],
    services: {
      identify: identify()
    }
  })
}

async function streamClosed (stream: Stream): Promise<void> {
  if (stream.status !== 'open') {
    return
  }

  await once(stream, 'close')
}

describe('adversarial', function () {
  this.timeout(60_000)

  let victim: Libp2p<{ waggle: Waggle }>
  let attacker: Libp2p
  let connection: Connection

  beforeEach(async () => {
    ({ node: victim } = await victimNode({
      firstFrameTimeout: 500
    }))
    attacker = await attackerNode()
    connection = await attacker.dial(victim.getMultiaddrs())
  })

  afterEach(async () => {
    await stop(victim, attacker)
  })

  it('aborts a stream that never sends a first frame', async () => {
    const stream = await connection.newStream(PROTOCOL)

    await streamClosed(stream)
    expect(stream.status).to.not.equal('open')
  })

  it('aborts a stream whose first frame is garbage', async () => {
    const violation = once(victim.services.waggle, 'protocol:violation')
    const stream = await connection.newStream(PROTOCOL)

    stream.send(Uint8Array.of(0x05, 0xff, 0xff, 0xff, 0xff, 0xff))

    await violation
    await streamClosed(stream)
  })

  it('aborts a stream whose first frame is ObjectPieces', async () => {
    const violation = once(victim.services.waggle, 'protocol:violation')
    const stream = await connection.newStream(PROTOCOL)

    stream.send(encodeObjectPieces({
      objectId: uint8ArrayFromString('object'),
      pieces: uint8ArrayFromString('data')
    }, limits))

    await violation
    await streamClosed(stream)
  })

  it('aborts and reports a violation for frames after the subscription', async () => {
    const stream = await connection.newStream(PROTOCOL)
    stream.send(encodeSubscription(topic, limits))

    const subscribed = once(victim.services.waggle, 'peer:subscribe')
    await subscribed

    const violation = once<{ reason: string }>(victim.services.waggle, 'protocol:violation')

    stream.send(encodeObjectPieces({
      objectId: uint8ArrayFromString('object'),
      pieces: uint8ArrayFromString('rogue')
    }, limits))

    const evt = await violation
    expect(evt.detail.reason).to.equal('frame-after-subscription')
    await streamClosed(stream)
  })

  it('newest subscription stream wins without dropping the subscription', async () => {
    const first = await connection.newStream(PROTOCOL)
    first.send(encodeSubscription(topic, limits))

    await once(victim.services.waggle, 'peer:subscribe')
    expect(victim.services.waggle.getSubscribers(topic)).to.have.lengthOf(1)

    const second = await connection.newStream(PROTOCOL)
    second.send(encodeSubscription(topic, limits))

    await streamClosed(first)

    expect(victim.services.waggle.getSubscribers(topic)).to.have.lengthOf(1)
    expect(second.status).to.equal('open')
  })

  it('bounds the number of topic streams per peer', async () => {
    await stop(victim, attacker)
    ;({ node: victim } = await victimNode({
      maxSubscriptions: 4,
      firstFrameTimeout: 5_000
    }))
    attacker = await attackerNode()
    connection = await attacker.dial(victim.getMultiaddrs())

    const limitEvent = once(victim.services.waggle, 'limit:exceeded')

    for (let i = 0; i < 8; i++) {
      try {
        const stream = await connection.newStream(PROTOCOL)
        stream.send(encodeSubscription(uint8ArrayFromString(`topic-${i}`), limits))
      } catch {
        break
      }
    }

    const evt = await limitEvent
    expect(evt.detail).to.have.property('limit', 'topic-streams-per-peer')
  })

  it('allows replacing an existing topic stream at the subscription cap', async () => {
    await stop(victim, attacker)
    ;({ node: victim } = await victimNode({
      maxSubscriptions: 2,
      firstFrameTimeout: 5_000
    }))
    attacker = await attackerNode()
    connection = await attacker.dial(victim.getMultiaddrs())

    const first = await connection.newStream(PROTOCOL)
    first.send(encodeSubscription(uint8ArrayFromString('topic-a'), limits))
    await once(victim.services.waggle, 'peer:subscribe')

    const second = await connection.newStream(PROTOCOL)
    second.send(encodeSubscription(uint8ArrayFromString('topic-b'), limits))
    await once(victim.services.waggle, 'peer:subscribe')

    const replacement = await connection.newStream(PROTOCOL)
    replacement.send(encodeSubscription(uint8ArrayFromString('topic-a'), limits))

    await streamClosed(first)
    expect(replacement.status).to.equal('open')
    expect(victim.services.waggle.getSubscribers(uint8ArrayFromString('topic-a'))).to.have.lengthOf(1)
  })

  it('bounds state under a flood of unique object ids', async () => {
    await stop(victim, attacker)
    ;({ node: victim } = await victimNode({
      metadataRateLimitPoints: 16,
      metadataRateLimitDuration: 60,
      maxObjectsPerPeerPerTopic: 8
    }))
    attacker = await attackerNode()
    const delivery = prepareAttackerDelivery(attacker)
    connection = await attacker.dial(victim.getMultiaddrs())

    const stream = await connection.newStream(PROTOCOL)
    stream.send(encodeSubscription(topic, limits))
    await once(victim.services.waggle, 'peer:subscribe')

    const limitEvent = once<{ limit: string }>(victim.services.waggle, 'limit:exceeded')

    const inbound = await delivery

    for (let i = 0; i < 64; i++) {
      inbound.send(encodeObjectPieces({
        objectId: uint8ArrayFromString(`flood-object-${i}`),
        piecesMetadata: uint8ArrayFromString('meta')
      }, limits))
    }

    const evt = await limitEvent
    expect(['metadata-rate', 'object-count-per-peer']).to.include(evt.detail.limit)
  })

  it('a throwing handler does not kill the node', async () => {
    await stop(victim, attacker)

    const store = new ChunkedObjectStore({ chunkCount: 4 })
    const handler = store.handler()
    handler.onPieces = () => {
      throw new Error('boom')
    }

    victim = (await (async () => {
      const node = await createLibp2p({
        addresses: {
          listen: [`/memory/waggle-adv-${process.pid}-${addressCounter++}`]
        },
        transports: [memory()],
        connectionEncrypters: [plaintext()],
        streamMuxers: [yamux()],
        services: {
          identify: identify(),
          waggle: waggle()
        }
      })
      await node.services.waggle.subscribe(topic, handler)
      return node
    })())
    attacker = await attackerNode()
    const delivery = prepareAttackerDelivery(attacker)
    connection = await attacker.dial(victim.getMultiaddrs())

    const errorEvent = once(victim.services.waggle, 'handler:error')
    const inbound = await delivery

    inbound.send(encodeObjectPieces({
      objectId: uint8ArrayFromString('object'),
      pieces: uint8ArrayFromString('data')
    }, limits))

    await errorEvent

    expect(victim.status).to.equal('started')

    const secondFrame = once(victim.services.waggle, 'handler:error')
    inbound.send(encodeObjectPieces({
      objectId: uint8ArrayFromString('object'),
      pieces: uint8ArrayFromString('more-data')
    }, limits))
    await secondFrame
  })
})

/**
 * The victim subscribes by opening a stream to the attacker; the attacker
 * accepts it and can then push ObjectPieces frames back down it. The handler
 * must be registered before dialing, so identify advertises the protocol and
 * the victim's topology opens the subscription stream.
 */
function prepareAttackerDelivery (attacker: Libp2p): Promise<Stream> {
  const incoming = Promise.withResolvers<Stream>()

  void attacker.handle(PROTOCOL, (stream) => {
    incoming.resolve(stream)
  }, {
    maxInboundStreams: 16
  }).catch(err => {
    incoming.reject(err)
  })

  return incoming.promise.then(async stream => {
    await once(stream, 'message', 30_000)
    return stream
  })
}
