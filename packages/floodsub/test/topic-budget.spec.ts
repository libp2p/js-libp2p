import { generateKeyPair } from '@libp2p/crypto/keys'
import { start, stop } from '@libp2p/interface'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { streamPair } from '@libp2p/utils'
import { expect } from 'aegir/chai'
import * as lp from 'it-length-prefixed'
import pWaitFor from 'p-wait-for'
import { stubInterface } from 'sinon-ts'
import { MAX_TOPIC_BYTES_PER_PEER, TOPIC_ENTRY_OVERHEAD } from '../src/constants.ts'
import { FloodSub } from '../src/floodsub.ts'
import { StrictNoSign } from '../src/index.ts'
import { RPC } from '../src/message/rpc.ts'
import { PeerStreams } from '../src/peer-streams.ts'
import type { PubSubRPC } from '../src/floodsub.ts'
import type { FloodSubInit, Subscription } from '../src/index.ts'
import type { Connection, PeerId, Stream } from '@libp2p/interface'
import type { Registrar } from '@libp2p/interface-internal'

// each topic costs its string length plus a fixed overhead, so budgets in these
// tests are expressed in units of that cost
const topicLength = 10
const perTopic = topicLength + TOPIC_ENTRY_OVERHEAD

const topic = (i: number): string => `t${i}`.padEnd(topicLength, 'x')

interface FloodSubInternals {
  _onIncomingStream(stream: Stream, connection: Connection): void
  _removePeer(peerId: PeerId): void
}

async function createPeer (): Promise<PeerId> {
  return peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
}

describe('topic budget', () => {
  let pubsub: FloodSub
  let peer: PeerId

  async function createPubSub (init: FloodSubInit = {}): Promise<FloodSub> {
    const privateKey = await generateKeyPair('Ed25519')
    const pubsub = new FloodSub({
      peerId: peerIdFromPrivateKey(privateKey),
      privateKey,
      registrar: stubInterface<Registrar>(),
      logger: defaultLogger()
    }, {
      globalSignaturePolicy: StrictNoSign,
      ...init
    })
    await start(pubsub)

    return pubsub
  }

  function connect (): void {
    pubsub.peers.set(peer, new PeerStreams(peer))
  }

  function disconnect (): void {
    (pubsub as unknown as FloodSubInternals)._removePeer(peer)
  }

  function subscribe (i: number, from = peer): void {
    pubsub.processRpcSubOpt(from, { subscribe: true, topic: topic(i) })
  }

  function unsubscribe (i: number, from = peer): void {
    pubsub.processRpcSubOpt(from, { subscribe: false, topic: topic(i) })
  }

  beforeEach(async () => {
    peer = await createPeer()
    pubsub = await createPubSub({
      maxTopicBytesPerPeer: perTopic * 2
    })
  })

  afterEach(async () => {
    await stop(pubsub)
  })

  it('accepts subscriptions that exactly fill the budget and ignores the rest', () => {
    subscribe(0)
    subscribe(1)
    subscribe(2)

    expect([...pubsub.topics.keys()]).to.deep.equal([topic(0), topic(1)])
  })

  it('charges for the length of the topic', () => {
    pubsub.processRpcSubOpt(peer, { subscribe: true, topic: 'x'.repeat(perTopic * 2) })
    expect(pubsub.topics.size).to.equal(0)

    // an ignored subscription is not charged for
    subscribe(0)
    subscribe(1)
    expect(pubsub.topics.size).to.equal(2)
  })

  it('charges and refunds topics shared with another peer', async () => {
    const other = await createPeer()
    subscribe(0, other)
    subscribe(3, other)

    // shared, still charged
    subscribe(0)
    subscribe(1)
    subscribe(2)
    expect(pubsub.topics.has(topic(2))).to.be.false()

    // refunded although the other peer remains
    unsubscribe(0)
    subscribe(2)
    expect(pubsub.topics.has(topic(2))).to.be.true()

    // shared, but over budget
    subscribe(3)
    expect(pubsub.topics.get(topic(3))?.has(peer)).to.be.false()
  })

  it('does not charge twice for a repeated subscription', () => {
    subscribe(0)
    subscribe(0)
    subscribe(1)

    expect(pubsub.topics.has(topic(1))).to.be.true()
  })

  it('refunds the topic cost on unsubscribe', () => {
    subscribe(0)
    subscribe(1)
    unsubscribe(0)
    subscribe(2)
    subscribe(3)

    expect([...pubsub.topics.keys()]).to.deep.equal([topic(1), topic(2)])
  })

  it('does not refund a topic the peer is not subscribed to', async () => {
    const other = await createPeer()
    subscribe(3, other)

    subscribe(0)
    subscribe(1)
    unsubscribe(3) // only the other peer is subscribed
    unsubscribe(4) // no peer is subscribed
    subscribe(2)

    expect(pubsub.topics.has(topic(2))).to.be.false()
  })

  it('tracks each peer separately', async () => {
    const other = await createPeer()

    subscribe(0)
    subscribe(1)
    subscribe(2, other)

    expect(pubsub.topics.get(topic(2))?.has(other)).to.be.true()
  })

  it('resets the budget when the peer disconnects', async () => {
    const other = await createPeer()
    subscribe(0, other)
    subscribe(1, other)

    connect()
    subscribe(2)
    subscribe(3)
    disconnect()
    expect([...pubsub.topics.keys()]).to.deep.equal([topic(0), topic(1)])

    // the other peer is still at its limit
    subscribe(2, other)
    expect(pubsub.topics.has(topic(2))).to.be.false()

    connect()
    subscribe(2)
    subscribe(3)
    expect(pubsub.topics.size).to.equal(4)
  })

  it('ignores subscriptions that arrive after the peer was removed', async () => {
    const [, inbound] = await streamPair()
    const peerStreams = pubsub.addPeer(peer, inbound)
    const rpc = (i: number): CustomEvent<PubSubRPC> => new CustomEvent('message', {
      detail: { subscriptions: [{ subscribe: true, topic: topic(i) }], messages: [] }
    })

    peerStreams.dispatchEvent(rpc(0))
    expect(pubsub.topics.has(topic(0))).to.be.true()

    disconnect()
    peerStreams.dispatchEvent(rpc(1))
    expect(pubsub.topics.size).to.equal(0)

    // the peer reconnected with new streams
    connect()
    peerStreams.dispatchEvent(rpc(1))
    expect(pubsub.topics.size).to.equal(0)
  })

  it('resets the budget on stop', async () => {
    subscribe(0)
    subscribe(1)
    await stop(pubsub)
    expect(pubsub.topics.size).to.equal(0)

    await start(pubsub)
    subscribe(2)
    subscribe(3)
    expect(pubsub.topics.size).to.equal(2)
  })

  it('only emits accepted subscription changes', async () => {
    const changes: Subscription[][] = []
    pubsub.addEventListener('subscription-change', (evt) => {
      changes.push(evt.detail.subscriptions)
    })

    await pubsub.processRpc(new PeerStreams(peer), {
      subscriptions: [
        { subscribe: true, topic: topic(0) },
        { subscribe: true, topic: topic(1) },
        { subscribe: true, topic: topic(2) },
        { subscribe: false, topic: topic(0) }
      ],
      messages: []
    })

    expect(changes).to.deep.equal([[
      { subscribe: true, topic: topic(0) },
      { subscribe: true, topic: topic(1) },
      { subscribe: false, topic: topic(0) }
    ]])
  })

  it('applies the default budget across many frames', async () => {
    await stop(pubsub)
    pubsub = await createPubSub()

    const frames = 5
    const perFrame = 1000
    let received = 0
    pubsub.addEventListener('subscription-change', () => { received++ })

    const [outbound, inbound] = await streamPair()
    ;(pubsub as unknown as FloodSubInternals)._onIncomingStream(inbound, stubInterface<Connection>({ remotePeer: peer }))

    for (let frame = 0; frame < frames; frame++) {
      outbound.send(lp.encode.single(RPC.encode({
        subscriptions: Array.from({ length: perFrame }, (_, i) => ({
          subscribe: true,
          topic: topic(frame * perFrame + i)
        })),
        messages: []
      })))
    }

    await pWaitFor(() => received === frames)
    expect(pubsub.topics.size).to.equal(Math.floor(MAX_TOPIC_BYTES_PER_PEER / perTopic))
    expect(pubsub.getPeers().some(p => p.equals(peer)), 'peer was disconnected').to.be.true()
  })
})
