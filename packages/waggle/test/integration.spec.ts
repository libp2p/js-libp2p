import { identify } from '@libp2p/identify'
import { stop } from '@libp2p/interface'
import { memory } from '@libp2p/memory'
import { plaintext } from '@libp2p/plaintext'
import { yamux } from '@libp2p/yamux'
import { expect } from 'aegir/chai'
import { createLibp2p } from 'libp2p'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { waggle } from '../src/index.ts'
import { ChunkedObjectStore } from './fixtures/chunked-object.ts'
import type { Waggle, WaggleInit } from '../src/index.ts'
import type { Libp2p } from '@libp2p/interface'

const topic = uint8ArrayFromString('integration-topic')
const objectId = uint8ArrayFromString('integration-object')

interface TestNode {
  node: Libp2p<{ waggle: Waggle }>
  store: ChunkedObjectStore
}

let addressCounter = 0

async function createNode (init: WaggleInit = {}, chunkCount = 64): Promise<TestNode> {
  const store = new ChunkedObjectStore({ chunkCount })

  const node = await createLibp2p({
    addresses: {
      listen: [`/memory/waggle-it-${process.pid}-${addressCounter++}`]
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

  return { node, store }
}

async function createNetwork (count: number, degree: number, init: WaggleInit = {}, chunkCount = 64): Promise<TestNode[]> {
  const nodes: TestNode[] = []

  for (let i = 0; i < count; i++) {
    nodes.push(await createNode(init, chunkCount))
  }

  const connected = new Set<string>()

  const connect = async (a: number, b: number): Promise<void> => {
    const key = a < b ? `${a}-${b}` : `${b}-${a}`

    if (a === b || connected.has(key)) {
      return
    }

    connected.add(key)
    await nodes[a].node.dial(nodes[b].node.getMultiaddrs())
  }

  for (let i = 0; i < count; i++) {
    await connect(i, (i + 1) % count)
  }

  for (let i = 0; i < count; i++) {
    while (nodes[i].node.getConnections().length < degree) {
      const j = Math.floor(Math.random() * count)

      if (j === i) {
        continue
      }

      await connect(i, j)
    }
  }

  return nodes
}

async function subscribeAll (nodes: TestNode[]): Promise<void> {
  await Promise.all(nodes.map(async ({ node, store }) => {
    await node.services.waggle.subscribe(topic, store.handler())
  }))
}

async function until (predicate: () => boolean, timeout: number, what: string): Promise<void> {
  const started = Date.now()

  while (!predicate()) {
    if (Date.now() - started > timeout) {
      throw new Error(`timed out waiting for ${what}`)
    }

    await new Promise(resolve => setTimeout(resolve, 50))
  }
}

async function waitForMeshes (nodes: TestNode[], timeout = 30_000): Promise<void> {
  await until(() => {
    return nodes.every(({ node }) => {
      const connections = new Set(node.getConnections().map(conn => conn.remotePeer.toString()))
      const subscribers = new Set(node.services.waggle.getSubscribers(topic).map(peerId => peerId.toString()))

      for (const peer of connections) {
        if (!subscribers.has(peer)) {
          return false
        }
      }

      return true
    })
  }, timeout, 'every connected peer to appear as a subscriber')
}

function fillOrigin (origin: TestNode, chunkCount: number, from = 0, to = chunkCount): void {
  for (let i = from; i < to; i++) {
    origin.store.put(objectId, i, uint8ArrayFromString(`chunk-${i}-${'x'.repeat(32)}`))
  }
}

describe('integration', function () {
  this.timeout(240_000)

  let nodes: TestNode[]

  afterEach(async () => {
    await stop(...nodes.map(({ node }) => node))
    nodes = []
  })

  it('converges 30 nodes from a single origin', async () => {
    const chunkCount = 64
    nodes = await createNetwork(30, 4, {}, chunkCount)
    await subscribeAll(nodes)
    await waitForMeshes(nodes)

    fillOrigin(nodes[0], chunkCount)
    await nodes[0].node.services.waggle.publish(topic, objectId)

    await until(() => nodes.every(({ store }) => store.complete(objectId)), 120_000, 'all nodes to converge')

    let unique = 0
    let duplicates = 0
    let frames = 0

    for (const { store } of nodes) {
      unique += store.heldChunks(objectId)
      duplicates += store.stats.duplicateChunks
      frames += store.stats.framesReceived
    }

    const expectedUnique = chunkCount * (nodes.length - 1) + chunkCount
    expect(unique).to.equal(expectedUnique)

    // eslint-disable-next-line no-console
    console.info(`single origin: duplicate-piece ratio ${(duplicates / (unique + duplicates)).toFixed(3)}, frames per node ${(frames / nodes.length).toFixed(1)}`)
  })

  it('converges when different nodes start with disjoint chunks', async () => {
    const chunkCount = 32
    nodes = await createNetwork(10, 4, {}, chunkCount)
    await subscribeAll(nodes)
    await waitForMeshes(nodes)

    fillOrigin(nodes[0], chunkCount, 0, chunkCount / 2)
    fillOrigin(nodes[1], chunkCount, chunkCount / 2, chunkCount)

    await Promise.all([
      nodes[0].node.services.waggle.publish(topic, objectId),
      nodes[1].node.services.waggle.publish(topic, objectId)
    ])

    await until(() => nodes.every(({ store }) => store.complete(objectId)), 120_000, 'all nodes to converge from split origin')
  })

  it('survives churn mid-dissemination', async () => {
    const chunkCount = 64
    nodes = await createNetwork(12, 5, {}, chunkCount)
    await subscribeAll(nodes)
    await waitForMeshes(nodes)

    fillOrigin(nodes[0], chunkCount)
    await nodes[0].node.services.waggle.publish(topic, objectId)

    await nodes[10].node.services.waggle.unsubscribe(topic)
    await stop(nodes[11].node)

    const survivors = nodes.slice(0, 10)

    await until(() => survivors.every(({ store }) => store.complete(objectId)), 120_000, 'survivors to converge under churn')

    const departed = new Set([nodes[10].node.peerId.toString(), nodes[11].node.peerId.toString()])

    const listsDepartedPeer = (node: TestNode): boolean => {
      return node.node.services.waggle.getSubscribers(topic).some(peerId => departed.has(peerId.toString()))
    }

    await until(() => !survivors.some(listsDepartedPeer), 30_000, 'departed peers to be cleaned from subscriber lists')
  })

  it('fanout 0 sends nothing', async () => {
    const chunkCount = 4
    nodes = await createNetwork(3, 2, {
      publishFanout: 0,
      forwardFanout: 0,
      metadataFanout: 0
    }, chunkCount)
    await subscribeAll(nodes)
    await waitForMeshes(nodes)

    fillOrigin(nodes[0], chunkCount)
    const result = await nodes[0].node.services.waggle.publish(topic, objectId)

    expect(result.sentTo).to.have.lengthOf(0)

    await new Promise(resolve => setTimeout(resolve, 500))

    expect(nodes[1].store.has(objectId)).to.be.false()
    expect(nodes[2].store.has(objectId)).to.be.false()
  })

  it('fanout Infinity eagerly reaches every subscriber', async () => {
    const chunkCount = 4
    nodes = await createNetwork(5, 4, {
      publishFanout: Infinity
    }, chunkCount)
    await subscribeAll(nodes)
    await waitForMeshes(nodes)

    fillOrigin(nodes[0], chunkCount)
    const result = await nodes[0].node.services.waggle.publish(topic, objectId)

    expect(result.sentTo.length).to.equal(nodes[0].node.services.waggle.getSubscribers(topic).length)

    await until(() => nodes.every(({ store }) => store.complete(objectId)), 60_000, 'all nodes to converge with Infinity fanout')
  })

  it('keeps idle topic streams alive past the muxer inactivity timeout', async () => {
    const chunkCount = 4
    const stores = [new ChunkedObjectStore({ chunkCount }), new ChunkedObjectStore({ chunkCount })]
    nodes = []

    for (let i = 0; i < 2; i++) {
      nodes.push({
        store: stores[i],
        node: await createLibp2p({
          addresses: {
            listen: [`/memory/waggle-idle-${process.pid}-${addressCounter++}`]
          },
          transports: [
            memory()
          ],
          connectionEncrypters: [
            plaintext()
          ],
          streamMuxers: [
            yamux({
              streamOptions: {
                inactivityTimeout: 1_000
              }
            })
          ],
          services: {
            identify: identify(),
            waggle: waggle()
          }
        })
      })
    }

    await nodes[0].node.dial(nodes[1].node.getMultiaddrs())
    await subscribeAll(nodes)
    await waitForMeshes(nodes)

    const idleFor = 3_000

    await new Promise(resolve => setTimeout(resolve, idleFor))

    expect(nodes[0].node.services.waggle.getSubscribers(topic)).to.have.lengthOf(1)

    fillOrigin(nodes[0], chunkCount)
    await nodes[0].node.services.waggle.publish(topic, objectId)

    await until(() => nodes[1].store.complete(objectId), 30_000, 'delivery over an idle stream')
  })
})
