import { stop } from '@libp2p/interface'
import { expect } from 'aegir/chai'
import delay from 'delay'
import { pEvent } from 'p-event'
import pWaitFor from 'p-wait-for'
import { GossipsubDhi } from '../src/constants.ts'
import { createTopicScoreParams } from '../src/score/index.ts'
import { connectAllPubSubNodes, connectPubsubNodes, createComponentsArray } from './utils/create-pubsub.ts'
import type { GossipSubAndComponents } from './utils/create-pubsub.ts'

describe('mesh overlay', () => {
  const scoredTopic = 'scored-topic'
  let nodes: GossipSubAndComponents[]

  // Create pubsub nodes
  beforeEach(async () => {
    nodes = await createComponentsArray({
      number: GossipsubDhi + 2,
      connected: false,
      init: {
        scoreParams: {
          IPColocationFactorThreshold: GossipsubDhi + 3,
          topics: {
            [scoredTopic]: createTopicScoreParams()
          }
        }
      }
    })
  })

  afterEach(async () => {
    await stop(...nodes.reduce<any[]>((acc, curr) => acc.concat(curr.pubsub, ...Object.entries(curr.components)), []))
  })

  it('should add mesh peers below threshold', async function () {
    this.timeout(10e3)

    // test against node0
    const node0 = nodes[0]
    const topic = 'Z'

    // add subscriptions to each node
    nodes.forEach((node) => { node.pubsub.subscribe(topic) })

    // connect N (< GossipsubD) nodes to node0
    const N = 4
    await connectAllPubSubNodes(nodes.slice(0, N + 1))

    await delay(50)
    // await mesh rebalancing
    await new Promise((resolve) => {
      (node0.pubsub).addEventListener('gossipsub:heartbeat', resolve, {
        once: true
      })
    }
    )

    const mesh = (node0.pubsub).mesh.get(topic)
    expect(mesh).to.have.property('size', N)
  })

  it('should remove mesh peers once above threshold', async function () {
    this.timeout(10e4)
    // test against node0
    const node0 = nodes[0]
    const topic = 'Z'

    // add subscriptions to each node
    nodes.forEach((node) => { node.pubsub.subscribe(topic) })

    await connectAllPubSubNodes(nodes)

    // await mesh rebalancing
    await pEvent(node0.pubsub, 'gossipsub:heartbeat')

    const mesh = (node0.pubsub).mesh.get(topic)
    expect(mesh).to.have.property('size').that.is.lte(GossipsubDhi)
  })

  it('should score peers as mesh members when joining and leaving a topic', async function () {
    this.timeout(10e3)

    const [node0, node1] = nodes
    const id1 = node1.components.peerId.toString()
    const isScoredInMesh = (): boolean | undefined => node0.pubsub.dumpPeerScoreStats()[id1]?.topics[scoredTopic]?.inMesh

    // node1 is a known subscriber before node0 subscribes, so join() grafts it
    node1.pubsub.subscribe(scoredTopic)
    await connectPubsubNodes(node0, node1)
    await pWaitFor(() =>
      node0.pubsub.streamsOutbound.has(id1) &&
      node0.pubsub.getSubscribers(scoredTopic).some((peer) => peer.toString() === id1)
    )

    node0.pubsub.subscribe(scoredTopic)
    expect(node0.pubsub.getMeshPeers(scoredTopic)).to.include(id1)
    expect(isScoredInMesh()).to.equal(true)

    node0.pubsub.unsubscribe(scoredTopic)
    expect(node0.pubsub.getMeshPeers(scoredTopic)).to.not.include(id1)
    expect(isScoredInMesh()).to.equal(false)
  })
})
