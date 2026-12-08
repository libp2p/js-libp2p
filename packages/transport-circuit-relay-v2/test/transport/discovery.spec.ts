/* eslint-env mocha */

import { generateKeyPair } from '@libp2p/crypto/keys'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import { TypedEventEmitter } from 'main-event'
import { stubInterface } from 'sinon-ts'
import { RelayDiscovery } from '../../src/transport/discovery.ts'
import type { RelayDiscoveryComponents } from '../../src/index.ts'
import type { AbortOptions, Libp2pEvents, PeerInfo, PeerStore } from '@libp2p/interface'
import type { ConnectionManager, RandomWalk } from '@libp2p/interface-internal'
import type { StubbedInstance } from 'sinon-ts'

describe('relay discovery', () => {
  let components: RelayDiscoveryComponents
  let connectionManager: StubbedInstance<ConnectionManager>
  let randomWalk: StubbedInstance<RandomWalk>
  let events: TypedEventEmitter<Libp2pEvents>
  let discovery: RelayDiscovery
  let peer: PeerInfo

  beforeEach(async () => {
    connectionManager = stubInterface<ConnectionManager>()
    randomWalk = stubInterface<RandomWalk>()
    events = new TypedEventEmitter<Libp2pEvents>()

    const peerStore = stubInterface<PeerStore>()
    peerStore.all.resolves([])

    components = {
      peerStore,
      connectionManager,
      transportManager: stubInterface(),
      registrar: stubInterface(),
      logger: defaultLogger(),
      randomWalk,
      events
    }

    discovery = new RelayDiscovery(components)

    peer = {
      id: peerIdFromPrivateKey(await generateKeyPair('Ed25519')),
      multiaddrs: [multiaddr('/ip4/123.123.123.123/tcp/1234')]
    }
  })

  afterEach(() => {
    discovery.stopDiscovery()
  })

  // resolves with the signal passed to the next isDialable call
  async function isDialableSignal (): Promise<AbortSignal | undefined> {
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('isDialable was not called'))
      }, 1000)

      connectionManager.isDialable.callsFake(async (multiaddrs, options?: AbortOptions) => {
        clearTimeout(timeout)
        resolve(options?.signal)
        return false
      })
    })
  }

  it('should pass the discovery signal when checking if a random walk peer is dialable', async () => {
    randomWalk.walk.callsFake(async function * () {
      yield peer
    })

    const signalPromise = isDialableSignal()
    discovery.startDiscovery()

    const signal = await signalPromise
    expect(signal).to.be.an.instanceOf(AbortSignal)
    expect(signal?.aborted).to.be.false()

    discovery.stopDiscovery()
    expect(signal?.aborted).to.be.true()
  })

  it('should pass the discovery signal when checking if a discovered peer is dialable', async () => {
    let walkStarted: () => void = () => {}
    const walking = new Promise<void>(resolve => { walkStarted = resolve })

    // park the walk so the queue exists and isDialable is only reached via peer:discovery
    randomWalk.walk.callsFake(async function * (options?: AbortOptions) {
      walkStarted()
      await new Promise((resolve, reject) => {
        options?.signal?.addEventListener('abort', () => { reject(options.signal?.reason) })
      })
      yield peer
    })

    discovery.startDiscovery()
    await walking

    const signalPromise = isDialableSignal()
    events.safeDispatchEvent('peer:discovery', { detail: peer })

    const signal = await signalPromise
    expect(signal).to.be.an.instanceOf(AbortSignal)
    expect(signal?.aborted).to.be.false()

    discovery.stopDiscovery()
    expect(signal?.aborted).to.be.true()
  })
})
