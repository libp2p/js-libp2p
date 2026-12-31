/* eslint-env mocha */
/* eslint max-nested-callbacks: ["error", 8] */

import { Libp2pRecord } from '@libp2p/record'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import delay from 'delay'
import all from 'it-all'
import drain from 'it-drain'
import filter from 'it-filter'
import last from 'it-last'
import sinon from 'sinon'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { toString as uint8ArrayToString } from 'uint8arrays/to-string'
import { MessageType } from '../src/index.ts'
import { peerResponseEvent } from '../src/query/events.ts'
import * as kadUtils from '../src/utils.ts'
import { createPeerIdsWithPrivateKey } from './utils/create-peer-id.ts'
import { sortDHTs } from './utils/sort-closest-peers.ts'
import { TestDHT } from './utils/test-dht.ts'
import type { PeerAndKey } from './utils/create-peer-id.ts'
import type { FinalPeerEvent, QueryEvent, ValueEvent } from '../src/index.ts'
import type { PutValueHandler } from '../src/rpc/handlers/put-value.ts'
import type { AbortOptions, PeerId } from '@libp2p/interface'

// index of the highest value when compared as strings, like the default test selector
function highestString (records: Uint8Array[]): number {
  const strings = records.map(record => uint8ArrayToString(record))
  const highest = strings.toSorted((a, b) => a.localeCompare(b)).at(-1)

  return strings.indexOf(highest ?? '')
}

async function findEvent (events: AsyncIterable<QueryEvent>, name: 'FINAL_PEER'): Promise<FinalPeerEvent>
async function findEvent (events: AsyncIterable<QueryEvent>, name: 'VALUE'): Promise<ValueEvent>
async function findEvent (events: AsyncIterable<QueryEvent>, name: string): Promise<QueryEvent> {
  const eventTypes = new Set<string>()

  const event = await last(
    filter(events, event => {
      eventTypes.add(event.name)
      return event.name === name
    })
  )

  if (event == null) {
    throw new Error(`No ${name} event found, saw ${Array.from(eventTypes).join()}`)
  }

  return event
}

describe('KadDHT', () => {
  let peerIds: PeerAndKey[]
  let testDHT: TestDHT

  beforeEach(() => {
    testDHT = new TestDHT()
  })

  afterEach(async () => {
    await testDHT.teardown()
  })

  before(async function () {
    this.timeout(10 * 1000)
    peerIds = await createPeerIdsWithPrivateKey(3)
  })

  describe('start and stop', () => {
    it('default mode', async () => {
      // off by default
      const dht = await testDHT.spawn({ clientMode: undefined }, false)

      await dht.dht.start()
      // by default we start in client mode
      expect(dht.components.registrar.handle).to.have.property('callCount', 0)

      await dht.dht.setMode('server')
      // now we should be in server mode
      expect(dht.components.registrar.handle).to.have.property('callCount', 1)

      await dht.dht.stop()
    })

    it('server mode', async () => {
      // turn client mode off explicitly
      const dht = await testDHT.spawn({ clientMode: false }, false)

      await dht.dht.start()
      // should have started in server mode
      expect(dht.components.registrar.handle).to.have.property('callCount', 1)

      await dht.dht.setMode('server')
      // we were already in server mode, should have been a no-op
      expect(dht.components.registrar.handle).to.have.property('callCount', 1)

      await dht.dht.stop()
    })

    it('client mode', async () => {
      // turn client mode on explicitly
      const dht = await testDHT.spawn({ clientMode: true }, false)

      await dht.dht.start()
      await dht.dht.stop()

      // should not have registered handler in client mode
      expect(dht.components.registrar.handle).to.have.property('callCount', 0)
    })

    it('should not fail when already started', async () => {
      const dht = await testDHT.spawn(undefined, false)

      await dht.dht.start()
      await dht.dht.start()
      await dht.dht.start()

      await dht.dht.stop()
    })

    it('should not fail to stop when was not started', async () => {
      const dht = await testDHT.spawn(undefined, false)

      await dht.dht.stop()
    })

    it('should enqueue peer connect routing updates via routing table', async () => {
      const dht = await testDHT.spawn(undefined, false)

      const queueRoutingTableUpdateSpy = sinon.spy((dht.dht as any).routingTable, 'queueRoutingTableUpdate')

      await dht.dht.onPeerConnect({
        id: peerIds[0].peerId,
        multiaddrs: [multiaddr('/ip4/127.0.0.1/tcp/1234')]
      })

      expect(queueRoutingTableUpdateSpy).to.have.property('calledOnce', true)
      expect(queueRoutingTableUpdateSpy.firstCall.args[0].toString()).to.equal(peerIds[0].peerId.toString())
    })

    it('should not count queue wait time towards onPeerConnectTimeout', async function () {
      this.timeout(5_000)

      const dht = await testDHT.spawn({
        onPeerConnectTimeout: 10,
        routingTableUpdateQueueConcurrency: 1
      }, false)

      const routingTable = (dht.dht as any).routingTable
      const originalAdd = routingTable.add.bind(routingTable)

      let releaseFirstAdd: () => void = () => {}
      let firstAddStarted: () => void = () => {}
      const firstAddStartedPromise = new Promise<void>((resolve) => {
        firstAddStarted = resolve
      })

      const addStub = sinon.stub(routingTable, 'add').callsFake(async (...args: unknown[]) => {
        const [peerId, options] = args as [PeerId, AbortOptions | undefined]

        if (peerId.equals(peerIds[0].peerId)) {
          firstAddStarted()
          await new Promise<void>((resolve) => {
            releaseFirstAdd = resolve
          })
        }

        return originalAdd(peerId, options)
      })

      try {
        await dht.dht.onPeerConnect({
          id: peerIds[0].peerId,
          multiaddrs: [multiaddr('/ip4/127.0.0.1/tcp/1234')]
        })

        await firstAddStartedPromise

        await dht.dht.onPeerConnect({
          id: peerIds[1].peerId,
          multiaddrs: [multiaddr('/ip4/127.0.0.1/tcp/1235')]
        })

        await new Promise(resolve => setTimeout(resolve, 25))
        releaseFirstAdd()

        await routingTable.routingTableUpdateQueue.onIdle()
        expect(await dht.dht.routingTable.find(peerIds[1].peerId)).to.equal(peerIds[1].peerId)
      } finally {
        addStub.restore()
      }
    })
  })

  describe('content fetching', () => {
    it('put - get same node', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/v/hello')
      const value = uint8ArrayFromString('world')

      const dht = await testDHT.spawn()

      // Exchange data through the dht
      await drain(dht.dht.put(key, value))

      const res = await last(dht.dht.get(key))
      expect(res).to.have.property('value').that.equalBytes(value)
    })

    it('put - stores and sends a valid record', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/v/hello')
      const value = uint8ArrayFromString('world')

      const [dhtA, dhtB] = await Promise.all([
        testDHT.spawn(),
        testDHT.spawn()
      ])

      await testDHT.connect(dhtA, dhtB)

      const sendRequestSpy = sinon.spy(dhtA.dht.network, 'sendRequest')

      await drain(dhtA.dht.put(key, value))

      expect(await dhtA.components.datastore.has(kadUtils.bufferToRecordKey('/dht/record', key))).to.be.true()
      expect(sendRequestSpy.getCalls().some(call => call.args[0].equals(dhtB.components.peerId) && call.args[1].type === MessageType.PUT_VALUE))
        .to.be.true('did not send PUT_VALUE to dhtB')
    })

    it('put - rejects a record with no validator before storing or sending it', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/unknown/hello')
      const value = uint8ArrayFromString('world')

      const [dhtA, dhtB] = await Promise.all([
        testDHT.spawn(),
        testDHT.spawn()
      ])

      await testDHT.connect(dhtA, dhtB)

      const getClosestPeersSpy = sinon.spy(dhtA.dht.peerRouting, 'getClosestPeers')
      const sendRequestSpy = sinon.spy(dhtA.dht.network, 'sendRequest')

      await expect(drain(dhtA.dht.put(key, value))).to.eventually.be.rejected
        .with.property('name', 'InvalidParametersError')

      expect(await dhtA.components.datastore.has(kadUtils.bufferToRecordKey('/dht/record', key))).to.be.false()
      expect(getClosestPeersSpy).to.have.property('called', false)
      expect(sendRequestSpy).to.have.property('called', false)
    })

    it('put - rejects an invalid record before storing or sending it', async function () {
      this.timeout(10 * 1000)

      const error = new Error('invalid record')
      const key = uint8ArrayFromString('/v/hello')
      const value = uint8ArrayFromString('world')
      const validator = sinon.stub().rejects(error)

      const [dhtA, dhtB] = await Promise.all([
        testDHT.spawn({
          validators: {
            v: validator
          }
        }),
        testDHT.spawn()
      ])

      await testDHT.connect(dhtA, dhtB)

      const getClosestPeersSpy = sinon.spy(dhtA.dht.peerRouting, 'getClosestPeers')
      const sendRequestSpy = sinon.spy(dhtA.dht.network, 'sendRequest')

      await expect(drain(dhtA.dht.put(key, value))).to.eventually.be.rejectedWith(error)
      expect(validator.firstCall.args[0]).to.equalBytes(key)
      expect(validator.firstCall.args[1]).to.equalBytes(value)

      expect(await dhtA.components.datastore.has(kadUtils.bufferToRecordKey('/dht/record', key))).to.be.false()
      expect(getClosestPeersSpy).to.have.property('called', false)
      expect(sendRequestSpy).to.have.property('called', false)
    })

    it('put - get', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/v/hello')
      const value = uint8ArrayFromString('world')

      const [dhtA, dhtB] = await Promise.all([
        testDHT.spawn(),
        testDHT.spawn()
      ])

      // Connect nodes
      await testDHT.connect(dhtA, dhtB)

      // Exchange data through the dht
      await drain(dhtA.dht.put(key, value))

      const res = await findEvent(dhtB.dht.get(key), 'VALUE')
      expect(res).to.have.property('value').that.equalBytes(value)
    })

    it('put - get calls progress handler', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/v/hello')
      const value = uint8ArrayFromString('world')

      const [dhtA, dhtB] = await Promise.all([
        testDHT.spawn(),
        testDHT.spawn()
      ])

      // Connect nodes
      await testDHT.connect(dhtA, dhtB)

      const putProgress = sinon.stub()

      // Exchange data through the dht
      await drain(dhtA.dht.put(key, value, {
        onProgress: putProgress
      }))

      expect(putProgress).to.have.property('called', true)

      const getProgress = sinon.stub()

      await drain(dhtB.dht.get(key, {
        onProgress: getProgress
      }))

      expect(getProgress).to.have.property('called', true)
    })

    it('put - reports how many peers stored the record', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/v/hello')
      const value = uint8ArrayFromString('world')

      const [dhtA, dhtB, dhtC] = await Promise.all([
        testDHT.spawn({ kBucketSize: 5 }),
        testDHT.spawn(),
        testDHT.spawn({
          // refuse to store the record
          validators: {
            v: sinon.stub().rejects(new Error('fake error'))
          }
        })
      ])

      await Promise.all([
        testDHT.connect(dhtA, dhtB),
        testDHT.connect(dhtA, dhtC)
      ])

      const onProgress = sinon.stub()
      await drain(dhtA.dht.put(key, value, { onProgress }))

      const events = onProgress.args.map(([evt]) => evt).filter(evt => evt.type === 'kad-dht:put:end')
      expect(events.map(evt => evt.detail)).to.deep.equal([{ key, k: 5, attempted: 2, n: 1 }])
    })

    it('put - reports when no peer stored the record', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/v/hello')
      const value = uint8ArrayFromString('world')

      const [dhtA, dhtB] = await Promise.all([
        testDHT.spawn(),
        testDHT.spawn({
          // refuse to store the record
          validators: {
            v: sinon.stub().rejects(new Error('fake error'))
          }
        })
      ])

      await testDHT.connect(dhtA, dhtB)

      const onProgress = sinon.stub()
      await drain(dhtA.dht.put(key, value, { onProgress }))

      const events = onProgress.args.map(([evt]) => evt).filter(evt => evt.type === 'kad-dht:put:end')
      expect(events.map(evt => evt.detail)).to.deep.equal([{ key, k: 20, attempted: 1, n: 0 }])
    })

    it('put - should require a minimum number of peers to have successful puts', async function () {
      this.timeout(10 * 1000)

      const error = new Error('fake error')
      const key = uint8ArrayFromString('/v/hello')
      const value = uint8ArrayFromString('world')

      const [dhtA, dhtB, dhtC, dhtD] = await Promise.all([
        testDHT.spawn(),
        testDHT.spawn(),
        testDHT.spawn(),
        testDHT.spawn({
          // Stub verify record
          validators: {
            v: sinon.stub().rejects(error)
          }
        })
      ])

      await Promise.all([
        testDHT.connect(dhtA, dhtB),
        testDHT.connect(dhtA, dhtC),
        testDHT.connect(dhtA, dhtD)
      ])

      // DHT operations
      await drain(dhtA.dht.put(key, value))

      const res = await last(dhtB.dht.get(key))
      expect(res).to.have.property('value').that.equalBytes(value)
    })

    it('put - get using key from provided validator and selector', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/ipns/hello')
      const value = uint8ArrayFromString('world')

      const [dhtA, dhtB] = await Promise.all([
        testDHT.spawn({
          validators: {
            ipns: sinon.stub().resolves()
          },
          selectors: {
            ipns: sinon.stub().returns(0)
          }
        }),
        testDHT.spawn({
          validators: {
            ipns: sinon.stub().resolves()
          },
          selectors: {
            ipns: sinon.stub().returns(0)
          }
        })
      ])

      await testDHT.connect(dhtA, dhtB)

      // DHT operations
      await drain(dhtA.dht.put(key, value))

      const res = await last(dhtB.dht.get(key))
      expect(res).to.have.property('value').that.equalBytes(value)
    })

    it('put - get with custom namespace selector keeps highest seq across 3 peers', async function () {
      this.timeout(20 * 1000)

      const key = uint8ArrayFromString('/ns/hello')
      const encode = (seq: number, value: string): Uint8Array => uint8ArrayFromString(JSON.stringify({ seq, value }))
      const getSeq = (buf: Uint8Array): number => JSON.parse(uint8ArrayToString(buf)).seq

      const testOptions = {
        validators: {
          ns: sinon.stub().resolves()
        },
        selectors: {
          ns: (_key: Uint8Array, records: Uint8Array[]) => {
            let bestIndex = 0
            let bestSeq = -1

            for (let i = 0; i < records.length; i++) {
              const seq = getSeq(records[i])

              if (seq > bestSeq) {
                bestIndex = i
                bestSeq = seq
              }
            }

            return bestIndex
          }
        }
      }

      const [dhtA, dhtB, dhtC] = await Promise.all([
        testDHT.spawn(testOptions),
        testDHT.spawn(testOptions),
        testDHT.spawn(testOptions)
      ])

      await Promise.all([
        testDHT.connect(dhtA, dhtB),
        testDHT.connect(dhtB, dhtC),
        testDHT.connect(dhtA, dhtC)
      ])

      await drain(dhtA.dht.put(key, encode(1, 'old-v1')))
      await drain(dhtB.dht.put(key, encode(2, 'new-v2')))

      // C already holds seq 2 from B so its own stale put is refused
      await expect(drain(dhtC.dht.put(key, encode(1, 'stale-v1-late')))).to.eventually.be.rejected
        .with.property('name', 'StaleRecordError')

      const [resA, resB, resC] = await Promise.all([
        findEvent(dhtA.dht.get(key), 'VALUE'),
        findEvent(dhtB.dht.get(key), 'VALUE'),
        findEvent(dhtC.dht.get(key), 'VALUE')
      ])

      expect(getSeq(resA.value)).to.equal(2)
      expect(getSeq(resB.value)).to.equal(2)
      expect(getSeq(resC.value)).to.equal(2)
    })

    it('put - remote peers refuse a stale record and keep the newer one', async function () {
      this.timeout(20 * 1000)

      const key = uint8ArrayFromString('/v/hello')
      const newerValue = uint8ArrayFromString('world2')
      const olderValue = uint8ArrayFromString('world1')

      const [dhtA, dhtB, dhtC] = await Promise.all([
        testDHT.spawn(),
        testDHT.spawn(),
        testDHT.spawn()
      ])

      await testDHT.connect(dhtA, dhtB)
      await drain(dhtA.dht.put(key, newerValue))

      await Promise.all([
        testDHT.connect(dhtC, dhtA),
        testDHT.connect(dhtC, dhtB)
      ])

      const events = await all(dhtC.dht.put(key, olderValue))
      const refusedBy = new Set(events
        .filter(event => event.name === 'QUERY_ERROR')
        .map(event => event.from.toString()))

      expect([...refusedBy]).to.have.members([dhtA.components.peerId.toString(), dhtB.components.peerId.toString()])

      for (const dht of [dhtA, dhtB]) {
        const rec = await dht.dht['contentFetching'].getLocal(key)
        expect(rec.value).to.equalBytes(newerValue)
      }
    })

    it('put - get should fail if unrecognized key prefix in get', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/v2/hello')
      const value = uint8ArrayFromString('world')

      const [dhtA, dhtB] = await Promise.all([
        testDHT.spawn(),
        testDHT.spawn()
      ])

      await testDHT.connect(dhtA, dhtB)

      await drain(dhtA.dht.put(key, value))

      await expect(last(dhtA.dht.get(key))).to.eventually.be.rejected
        .with.property('name', 'MissingSelectorError')
    })

    it('put - same node should refuse a stale local put when selector exists', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/v/hello')
      const newerValue = uint8ArrayFromString('world2')
      const olderValue = uint8ArrayFromString('world1')
      const dht = await testDHT.spawn()

      await drain(dht.dht.put(key, newerValue))
      const getClosestPeers = sinon.spy(dht.dht.peerRouting, 'getClosestPeers')

      await expect(drain(dht.dht.put(key, olderValue))).to.eventually.be.rejected
        .with.property('name', 'StaleRecordError')
      expect(getClosestPeers.called).to.be.false()

      const res = await last(dht.dht.get(key))
      expect(res).to.have.property('value').that.equalBytes(newerValue)
    })

    it('put - same node should accept a newer local put when selector exists', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/v/hello')
      const olderValue = uint8ArrayFromString('world1')
      const newerValue = uint8ArrayFromString('world2')
      const dht = await testDHT.spawn()

      await drain(dht.dht.put(key, olderValue))
      await drain(dht.dht.put(key, newerValue))

      const res = await last(dht.dht.get(key))
      expect(res).to.have.property('value').that.equalBytes(newerValue)
    })

    it('put - same node should re-store an identical local put', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/v/hello')
      const value = uint8ArrayFromString('world')
      const dht = await testDHT.spawn({
        selectors: {
          // always keep the stored record
          v: async () => 1
        }
      })

      await drain(dht.dht.put(key, value))
      const first = await dht.dht['contentFetching'].getLocal(key)

      await delay(10)
      await drain(dht.dht.put(key, value))
      const second = await dht.dht['contentFetching'].getLocal(key)

      expect(second.value).to.equalBytes(value)
      expect(second.timeReceived.getTime()).to.be.greaterThan(first.timeReceived.getTime())
    })

    it('put - local puts and incoming puts share record locks', async function () {
      const dht = await testDHT.spawn()

      expect(dht.dht['contentFetching']['recordLocks'])
        .to.equal((dht.dht['rpc']['handlers'][MessageType.PUT_VALUE.toString()] as PutValueHandler)['recordLocks'])
    })

    it('get - correcting the local record does not replace a preferred one', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/v/hello')
      const dht = await testDHT.spawn()

      // a newer record arrived while the query that chose `best` was running
      await drain(dht.dht.put(key, uint8ArrayFromString('world3')))

      await drain(dht.dht['contentFetching'].sendCorrectionRecord(key, [{
        name: 'VALUE',
        type: 5,
        from: dht.components.peerId,
        value: uint8ArrayFromString('world1'),
        path: { index: 0, queued: 0, running: 0, total: 1 }
      }], uint8ArrayFromString('world2'), {
        path: { index: 0, queued: 0, running: 0, total: 1 }
      }))

      const res = await dht.dht['contentFetching'].getLocal(key)
      expect(res.value).to.equalBytes(uint8ArrayFromString('world3'))
    })

    it('get - corrects a stale local record', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/v/hello')
      const dht = await testDHT.spawn()

      await drain(dht.dht.put(key, uint8ArrayFromString('world1')))

      await drain(dht.dht['contentFetching'].sendCorrectionRecord(key, [{
        name: 'VALUE',
        type: 5,
        from: dht.components.peerId,
        value: uint8ArrayFromString('world1'),
        path: { index: 0, queued: 0, running: 0, total: 1 }
      }], uint8ArrayFromString('world2'), {
        path: { index: 0, queued: 0, running: 0, total: 1 }
      }))

      const res = await dht.dht['contentFetching'].getLocal(key)
      expect(res.value).to.equalBytes(uint8ArrayFromString('world2'))
    })

    it('put - a slow local put does not overwrite a concurrent newer one', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/v/hello')
      const dht = await testDHT.spawn({
        selectors: {
          // the check for world1 finishes after world3 would have been written without the lock
          v: async (k, records) => {
            if (uint8ArrayToString(records[0]) === 'world1') {
              await delay(50)
            }

            return highestString(records)
          }
        }
      })

      await drain(dht.dht.put(key, uint8ArrayFromString('world0')))
      await Promise.allSettled([
        drain(dht.dht.put(key, uint8ArrayFromString('world1'))),
        drain(dht.dht.put(key, uint8ArrayFromString('world3')))
      ])

      const res = await dht.dht['contentFetching'].getLocal(key)
      expect(res.value).to.equalBytes(uint8ArrayFromString('world3'))
    })

    it('get - a slow local correction does not overwrite a concurrent newer put', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/v/hello')
      const dht = await testDHT.spawn({
        selectors: {
          // the check for world2 finishes after world3 would have been written without the lock
          v: async (k, records) => {
            if (uint8ArrayToString(records[0]) === 'world2') {
              await delay(50)
            }

            return highestString(records)
          }
        }
      })

      await drain(dht.dht.put(key, uint8ArrayFromString('world1')))
      await Promise.allSettled([
        drain(dht.dht['contentFetching'].sendCorrectionRecord(key, [{
          name: 'VALUE',
          type: 5,
          from: dht.components.peerId,
          value: uint8ArrayFromString('world1'),
          path: { index: 0, queued: 0, running: 0, total: 1 }
        }], uint8ArrayFromString('world2'), {
          path: { index: 0, queued: 0, running: 0, total: 1 }
        })),
        drain(dht.dht.put(key, uint8ArrayFromString('world3')))
      ])

      const res = await dht.dht['contentFetching'].getLocal(key)
      expect(res.value).to.equalBytes(uint8ArrayFromString('world3'))
    })

    it('put - same node should allow overwrites when selector is unavailable', async function () {
      this.timeout(10 * 1000)

      const key = uint8ArrayFromString('/v2/hello')
      const firstValue = uint8ArrayFromString('world2')
      const secondValue = uint8ArrayFromString('world1')
      const dht = await testDHT.spawn()

      await drain(dht.dht.put(key, firstValue))
      await drain(dht.dht.put(key, secondValue))

      const res = await dht.dht['contentFetching'].getLocal(key)
      expect(res.value).to.equalBytes(secondValue)
    })

    it('put - get with update', async function () {
      this.timeout(20 * 1000)

      const key = uint8ArrayFromString('/v/hello')
      const valueA = uint8ArrayFromString('world2')
      const valueB = uint8ArrayFromString('world1')

      const [dhtA, dhtB] = await Promise.all([
        testDHT.spawn(),
        testDHT.spawn()
      ])

      const dhtASpy = sinon.spy(dhtA.dht.network, 'sendRequest')

      // put before peers connected
      await drain(dhtA.dht.put(key, valueA))
      await drain(dhtB.dht.put(key, valueB))

      // connect peers
      await testDHT.connect(dhtA, dhtB)

      // get values
      const resA = await last(dhtA.dht.get(key))
      const resB = await last(dhtB.dht.get(key))

      // first is selected because the selector sorts alphabetically and chooses
      // the last value
      expect(resA).to.have.property('value').that.equalBytes(valueA)
      expect(resB).to.have.property('value').that.equalBytes(valueA)

      let foundGetValue = false
      let foundPutValue = false

      for (const call of dhtASpy.getCalls()) {
        if (call.args[0].equals(dhtB.components.peerId) && call.args[1].type === 'GET_VALUE') {
          // query B
          foundGetValue = true
        }

        if (call.args[0].equals(dhtB.components.peerId) && call.args[1].type === 'PUT_VALUE') {
          // update B
          foundPutValue = true
        }
      }

      expect(foundGetValue).to.be.true('did not get value from dhtB')
      expect(foundPutValue).to.be.true('did not update value on dhtB')
    })

    it('layered get', async function () {
      this.timeout(40 * 1000)

      const key = uint8ArrayFromString('/v/hello')
      const value = uint8ArrayFromString('world')

      const dhts = await sortDHTs(await Promise.all([
        testDHT.spawn(),
        testDHT.spawn(),
        testDHT.spawn(),
        testDHT.spawn()
      ]), await kadUtils.convertBuffer(key))

      // Connect all
      await Promise.all([
        testDHT.connect(dhts[0], dhts[1]),
        testDHT.connect(dhts[1], dhts[2]),
        testDHT.connect(dhts[2], dhts[3])
      ])

      // DHT operations
      await drain(dhts[3].dht.put(key, value))

      const res = await last(dhts[0].dht.get(key))
      expect(res).to.have.property('value').that.equalBytes(value)
    })

    it('getMany with number of values = 1 goes out to swarm if there is no local value', async () => {
      const key = uint8ArrayFromString('/v/hello')
      const value = uint8ArrayFromString('world')
      const rec = new Libp2pRecord(key, value, new Date())
      const dht = await testDHT.spawn()

      // Simulate returning a peer id to query
      sinon.stub(dht.dht.routingTable, 'closestPeers').returns([peerIds[1].peerId])
      // Simulate going out to the network and returning the record
      sinon.stub(dht.dht.peerRouting, 'getValueOrPeers').callsFake(async function * (peer) {
        yield peerResponseEvent({
          messageType: MessageType.GET_VALUE,
          from: peer,
          record: rec,
          path: {
            index: -1,
            queued: 0,
            running: 0,
            total: 0
          }
        })
      })

      const res = await last(dht.dht.get(key))
      expect(res).to.have.property('value').that.equalBytes(value)
    })
  })

  describe('peer routing', () => {
    it('findPeer', async function () {
      this.timeout(240 * 1000)

      const dhts = await Promise.all([
        testDHT.spawn(),
        testDHT.spawn(),
        testDHT.spawn(),
        testDHT.spawn()
      ])

      await Promise.all([
        testDHT.connect(dhts[0], dhts[1]),
        testDHT.connect(dhts[0], dhts[2]),
        testDHT.connect(dhts[0], dhts[3])
      ])

      const ids = dhts.map((d) => d.components.peerId)

      const finalPeer = await findEvent(dhts[0].dht.findPeer(ids[ids.length - 1]), 'FINAL_PEER')

      expect(finalPeer.peer.id.equals(ids[ids.length - 1])).to.eql(true)
    })

    it('getClosestPeers', async function () {
      this.timeout(240 * 1000)

      const nDHTs = 30
      const dhts = await Promise.all(
        new Array(nDHTs).fill(0).map(async () => testDHT.spawn())
      )

      const connected: Array<Promise<void>> = []

      for (let i = 0; i < dhts.length - 1; i++) {
        connected.push(testDHT.connect(dhts[i], dhts[(i + 1) % dhts.length]))
      }

      await Promise.all(connected)

      const res = await all(filter(dhts[1].dht.getClosestPeers(uint8ArrayFromString('foo')), event => event.name === 'FINAL_PEER'))

      expect(res).to.not.be.empty()
    })

    it('should not include requester in getClosestPeers PEER_RESPONSE', async function () {
      this.timeout(240 * 1000)

      const nDHTs = 30
      const dhts = await Promise.all(
        new Array(nDHTs).fill(0).map(async () => testDHT.spawn())
      )

      const connected: Array<Promise<void>> = []

      for (let i = 0; i < dhts.length - 1; i++) {
        connected.push(testDHT.connect(dhts[i], dhts[(i + 1) % dhts.length]))
      }

      await Promise.all(connected)

      const res = await all(dhts[1].dht.getClosestPeers(dhts[2].components.peerId.toMultihash().bytes))
      expect(res).to.not.be.empty()

      // should not include requester in the response, only other peers that it
      // knows who are closer
      for (const event of res) {
        if (event.name !== 'PEER_RESPONSE') {
          continue
        }

        expect(event.closer.map(peer => peer.id.toString()))
          .to.not.include(dhts[1].components.peerId.toString())
      }
    })
  })

  describe('errors', () => {
    it('get should correctly handle an unexpected error', async function () {
      this.timeout(240 * 1000)

      const error = new Error('fake error')

      const [dhtA, dhtB] = await Promise.all([
        testDHT.spawn(),
        testDHT.spawn()
      ])

      await testDHT.connect(dhtA, dhtB)

      const stub = sinon.stub(dhtA.components.connectionManager, 'openStream').rejects(error)

      const errors = await all(filter(dhtA.dht.get(uint8ArrayFromString('/v/hello')), event => event.name === 'QUERY_ERROR'))

      expect(errors).to.have.lengthOf(1)
      expect(errors).to.have.nested.property('[0].error', error)

      stub.restore()
    })
  })
})
