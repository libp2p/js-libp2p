import { start, stop } from '@libp2p/interface'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromString } from '@libp2p/peer-id'
import { CODE_P2P, multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import { stubInterface } from 'sinon-ts'
import { bootstrap } from '../src/index.ts'
import peerList from './fixtures/default-peers.ts'
import partialValidPeerList from './fixtures/some-invalid-peers.ts'
import type { ComponentLogger, PeerStore } from '@libp2p/interface'
import type { ConnectionManager } from '@libp2p/interface-internal'
import type { StubbedInstance } from 'sinon-ts'

export interface StubbedBootstrapComponents {
  peerStore: PeerStore
  logger: ComponentLogger
  connectionManager: StubbedInstance<ConnectionManager>
}

describe('bootstrap', () => {
  let components: StubbedBootstrapComponents
  let peerStore: StubbedInstance<PeerStore>

  beforeEach(async () => {
    peerStore = stubInterface<PeerStore>()

    components = {
      peerStore,
      logger: defaultLogger(),
      connectionManager: stubInterface<ConnectionManager>()
    }
  })

  it('should throw if no peer list is provided', () => {
    // @ts-expect-error missing args
    expect(() => bootstrap()())
      .to.throw('Bootstrap requires a list of peer addresses')
  })

  it('should discover bootstrap peers', async function () {
    this.timeout(5 * 1000)
    const r = bootstrap({
      list: peerList,
      timeout: 100
    })(components)

    const p = new Promise((resolve) => {
      r.addEventListener('peer', resolve, {
        once: true
      })
    })
    await start(r)

    await p
    await stop(r)
  })

  it('should dial bootstrap peers', async function () {
    this.timeout(5 * 1000)
    const r = bootstrap({
      list: peerList,
      timeout: 100
    })(components)

    await start(r)

    await new Promise<void>(resolve => {
      const interval = setInterval(() => {
        if (components.connectionManager.openConnection.callCount === 1) {
          clearInterval(interval)
          resolve()
        }
      }, 100)
    })

    await stop(r)
  })

  it('should tag bootstrap peers', async function () {
    this.timeout(5 * 1000)

    const tagName = 'tag-tag'
    const tagValue = 10
    const tagTTL = 50

    const r = bootstrap({
      list: peerList,
      timeout: 100,
      tagName,
      tagValue,
      tagTTL
    })(components)

    const p = new Promise((resolve) => {
      r.addEventListener('peer', resolve, {
        once: true
      })
    })
    await start(r)

    await p

    const bootstrapper0ma = multiaddr(peerList[0])
    const bootstrapper0PeerIdStr = bootstrapper0ma.getComponents()
      .find(c => c.code === CODE_P2P)?.value

    if (bootstrapper0PeerIdStr == null) {
      throw new Error('bootstrapper had no PeerID')
    }

    const bootstrapper0PeerId = peerIdFromString(bootstrapper0PeerIdStr)

    expect(peerStore.merge).to.have.property('called', true)

    const call = peerStore.merge.getCall(0)
    expect(call).to.have.deep.nested.property('args[0]', bootstrapper0PeerId)
    expect(call).to.have.deep.nested.property('args[1]', {
      tags: {
        [tagName]: {
          value: tagValue,
          ttl: tagTTL
        }
      },
      multiaddrs: [
        bootstrapper0ma
      ]
    })

    await stop(r)
  })

  it('should tag bootstrap peers without an expiry when tagTTL is Infinity', async () => {
    components.connectionManager.openConnection.resolves()

    const r = bootstrap({
      list: [peerList[0]],
      timeout: 0,
      tagTTL: Infinity
    })(components)

    const discovered = new Promise(resolve => {
      r.addEventListener('peer', resolve, { once: true })
    })

    await start(r)
    await discovered
    await stop(r)

    expect(peerStore.merge.firstCall.args[1].tags).to.deep.equal({
      bootstrap: { value: 50, ttl: undefined }
    })
  })

  it('should fail on malformed peers in peer list', async function () {
    expect(() => {
      bootstrap({
        list: partialValidPeerList,
        timeout: 100
      })(components)
    }).to.throw()
      .with.property('name', 'ValidationError')
  })
})
