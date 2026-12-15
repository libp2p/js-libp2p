import { generateKeyPair } from '@libp2p/crypto/keys'
import { start, stop, FaultTolerance } from '@libp2p/interface'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { persistentPeerStore } from '@libp2p/peer-store'
import { getNetConfig } from '@libp2p/utils'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import { MemoryDatastore } from 'datastore-core'
import delay from 'delay'
import { TypedEventEmitter } from 'main-event'
import { pEvent } from 'p-event'
import pWaitFor from 'p-wait-for'
import Sinon from 'sinon'
import { stubInterface } from 'sinon-ts'
import { AddressManager } from '../../src/address-manager/index.ts'
import { DefaultTransportManager } from '../../src/transport-manager.ts'
import type { Components } from '../../src/components.ts'
import type { Connection, Transport, Upgrader, Listener, ListenerEvents } from '@libp2p/interface'
import type { Multiaddr } from '@multiformats/multiaddr'

const listenAddr = multiaddr('/ip4/127.0.0.1/tcp/0')
const addrs = [
  multiaddr('/memory/address-1'),
  multiaddr('/memory/address-2')
]
const testTransportTag = 'test-transport'

describe('Transport Manager', () => {
  let tm: DefaultTransportManager
  let components: Components
  let transport: Transport

  beforeEach(async () => {
    const events = new TypedEventEmitter()
    components = {
      peerId: peerIdFromPrivateKey(await generateKeyPair('Ed25519')),
      events,
      upgrader: stubInterface<Upgrader>({
        upgradeInbound: Sinon.stub().resolves(),
        upgradeOutbound: async (ma) => stubInterface<Connection>(ma)
      }),
      logger: defaultLogger(),
      datastore: new MemoryDatastore()
    } as any
    components.addressManager = new AddressManager(components, { listen: [listenAddr.toString()] })
    components.peerStore = persistentPeerStore(components)

    components.transportManager = tm = new DefaultTransportManager(components, {
      faultTolerance: FaultTolerance.NO_FATAL
    })
    await start(tm)

    transport = stubInterface<Transport>({
      dial: async () => stubInterface<Connection>(),
      dialFilter: (addrs) => {
        return addrs.filter(ma => ma.toString().startsWith('/memory'))
      },
      listenFilter: (addrs) => {
        return addrs.filter(ma => ma.toString().startsWith('/memory'))
      },
      createListener: () => {
        let addr: Multiaddr | undefined
        const closeListeners: Array<() => void> = []

        return stubInterface<Listener>({
          listen: async (a) => {
            addr = a
          },
          getAddrs: () => addr != null ? [addr] : [],
          close: async () => {
            addr = undefined
            closeListeners.forEach(fn => {
              fn()
            })
          },
          addEventListener: (event, handler: any) => {
            if (event === 'close') {
              closeListeners.push(handler)
            }
          }
        })
      }
    })
    transport[Symbol.toStringTag] = testTransportTag
  })

  afterEach(async () => {
    await tm.removeAll()
    await stop(tm)
    expect(tm.getTransports()).to.be.empty()
  })

  it('should be able to add and remove a transport', async () => {
    expect(tm.getTransports()).to.have.lengthOf(0)
    tm.add(transport)

    expect(tm.getTransports()).to.have.lengthOf(1)
    await tm.remove(testTransportTag)
    expect(tm.getTransports()).to.have.lengthOf(0)
  })

  it('should not be able to add a transport twice', async () => {
    tm.add(transport)

    expect(() => {
      tm.add(transport)
    })
      .to.throw()
      .and.to.have.property('name', 'InvalidParametersError')
  })

  it('should fail to dial an unsupported address', async () => {
    tm.add(transport)
    const addr = multiaddr('/ip4/127.0.0.1/tcp/0')
    await expect(tm.dial(addr))
      .to.eventually.be.rejected()
      .and.to.have.property('name', 'TransportUnavailableError')
  })

  it('should fail to listen with no valid address', async () => {
    tm = new DefaultTransportManager(components)
    tm.add(transport)

    await expect(start(tm))
      .to.eventually.be.rejected()
      .and.to.have.property('name', 'UnsupportedListenAddressesError')

    await stop(tm)
  })

  it('should be able to add and remove a transport', async () => {
    expect(tm.getTransports()).to.have.lengthOf(0)
    tm.add(transport)
    expect(tm.getTransports()).to.have.lengthOf(1)
    await tm.remove(testTransportTag)
    expect(tm.getTransports()).to.have.lengthOf(0)
  })

  it('should be able to listen', async () => {
    expect(tm.getTransports()).to.be.empty()

    tm.add(transport)

    expect(tm.getTransports()).to.have.lengthOf(1)

    const spyListener = Sinon.spy(transport, 'createListener')
    await tm.listen(addrs)

    expect(tm.getAddrs().length).to.equal(addrs.length)
    await tm.stop()
    expect(spyListener.called).to.be.true()
  })

  it('should throw if no transports support configured addresses', async () => {
    components.addressManager = new AddressManager(components, {
      listen: [
        '/ip4/0.0.0.0/tcp/0',
        '/ip4/0.0.0.0/tcp/0/ws'
      ]
    })

    const transportManager = new DefaultTransportManager(components)

    const transport = stubInterface<Transport>({
      listenFilter: () => []
    })
    transportManager.add(transport)

    await expect(start(transportManager)).to.eventually.be.rejected
      .with.property('name', 'UnsupportedListenAddressesError')
  })

  it('should detect lack of IPv6 support', async () => {
    components.addressManager = new AddressManager(components, {
      listen: [
        '/ip4/0.0.0.0/tcp/0',
        '/ip6/::/tcp/0'
      ]
    })

    const transportManager = new DefaultTransportManager(components)

    const transport = stubInterface<Transport>({
      listenFilter: (addrs) => addrs,
      createListener: () => {
        return stubInterface<Listener>({
          listen: async (ma) => {
            if (getNetConfig(ma).type === 'ip6') {
              throw new Error('Listen on IPv6 failed')
            }
          }
        })
      }
    })
    transportManager.add(transport)

    await start(transportManager)
  })

  it('should be able to dial', async () => {
    tm.add(transport)
    await tm.listen(addrs)
    const addr = tm.getAddrs().shift()

    if (addr == null) {
      throw new Error('Could not find addr')
    }

    const connection = await tm.dial(addr)
    expect(connection).to.exist()
    await connection.close()
  })

  it('should stop listening on an address', async () => {
    tm.add(transport)
    await tm.listen(addrs)

    expect(tm.getAddrs()).to.have.lengthOf(addrs.length)

    await tm.unlisten([addrs[0]])

    expect(tm.getListeners()).to.have.lengthOf(addrs.length - 1)
    expect(tm.getAddrs().map(ma => ma.toString())).to.deep.equal([addrs[1].toString()])
  })

  it('should ignore addresses that are not being listened on', async () => {
    tm.add(transport)
    await tm.listen(addrs)

    await tm.unlisten([multiaddr('/memory/address-3')])

    expect(tm.getListeners()).to.have.lengthOf(addrs.length)
  })

  it('should stop listening on an address the listener is bound to', async () => {
    const { transport, listeners } = microtaskTransport({
      bind: (ma) => multiaddr(ma.toString().replace('address', 'bound'))
    })
    tm.add(transport)
    await tm.listen(addrs)

    await tm.unlisten([multiaddr('/memory/bound-1')])

    expect(listeners.map(l => l.closed)).to.deep.equal([1, 0])
    expect(tm.getListeners()).to.deep.equal([listeners[1]])

    // the requested address still matches after binding elsewhere
    await tm.unlisten([addrs[1]])

    expect(listeners.map(l => l.closed)).to.deep.equal([1, 1])
    expect(tm.getListeners()).to.be.empty()
  })

  it('should not untrack other listeners when unlisten calls overlap', async () => {
    const { transport, listeners } = microtaskTransport()
    tm.add(transport)
    await tm.listen(addrs)

    const closed = Sinon.stub()
    components.events.addEventListener('transport:close', closed)

    await Promise.all([
      tm.unlisten([addrs[0]]),
      tm.unlisten([addrs[0]])
    ])
    await delay(10)

    expect(closed.calledOnce).to.be.true()
    expect(closed.firstCall.args[0].detail).to.equal(listeners[0])
    expect(listeners[0].closed).to.equal(1)
    expect(listeners[1].closed).to.equal(0)
    expect(tm.getListeners()).to.deep.equal([listeners[1]])
  })

  it('should close every matching listener when one fails to close', async () => {
    const { transport, listeners } = microtaskTransport({
      close: async (listener) => {
        if (listener.addr?.equals(addrs[0]) === true) {
          throw new Error('Urk!')
        }
      }
    })
    tm.add(transport)
    await tm.listen(addrs)

    await expect(tm.unlisten(addrs)).to.eventually.be.rejected
      .with.property('name', 'AggregateError')

    expect(listeners.map(l => l.closed)).to.deep.equal([1, 1])
    expect(tm.getListeners()).to.be.empty()
  })

  it('should close a listener after it finishes starting up', async () => {
    const bound = Promise.withResolvers<void>()
    const { transport, listeners } = microtaskTransport({
      listen: async () => bound.promise
    })
    tm.add(transport)

    const listening = tm.listen([addrs[0]])
    const closing = tm.unlisten([addrs[0]])
    bound.resolve()
    await Promise.all([listening, closing])

    expect(listeners[0].closed).to.equal(1)
    expect(listeners[0].getAddrs()).to.be.empty()
    expect(tm.getListeners()).to.be.empty()
  })

  it('should not track listeners that failed to listen', async () => {
    const { transport, listeners } = microtaskTransport({
      listen: async () => {
        throw new Error('Urk!')
      }
    })
    tm.add(transport)

    await tm.listen([addrs[0]])

    expect(listeners).to.have.lengthOf(1)
    expect(tm.getListeners()).to.be.empty()
  })

  it('should not close a listener that fails to listen during unlisten', async () => {
    const bound = Promise.withResolvers<void>()
    const { transport, listeners } = microtaskTransport({
      listen: async () => bound.promise
    })
    tm.add(transport)

    const listening = tm.listen([addrs[0]])
    const closing = tm.unlisten([addrs[0]])
    bound.reject(new Error('Urk!'))
    await Promise.all([listening, closing])

    expect(listeners[0].closed).to.equal(0)
    expect(tm.getListeners()).to.be.empty()
  })

  it('should remove listeners when they stop listening', async () => {
    tm.add(transport)

    expect(tm.getListeners()).to.have.lengthOf(0)

    const spyListener = Sinon.spy(transport, 'createListener')

    await tm.listen(addrs)

    expect(spyListener.callCount).to.equal(addrs.length)

    // wait for listeners to start listening
    await pWaitFor(async () => {
      return tm.getListeners().length === addrs.length
    })

    // wait for listeners to stop listening
    const closePromise = Promise.all(
      spyListener.getCalls().map(async call => {
        return pEvent(call.returnValue, 'close')
      })
    )

    await Promise.all(
      tm.getListeners().map(async l => { await l.close() })
    )

    await closePromise

    expect(tm.getListeners()).to.have.lengthOf(0)

    await tm.stop()
  })
})

interface MicrotaskListenerInit {
  bind?(ma: Multiaddr): Multiaddr
  listen?(listener: MicrotaskListener): Promise<void>
  close?(listener: MicrotaskListener): Promise<void>
}

/**
 * Like the memory transport's listener, dispatches 'close' in a microtask on
 * every call to close()
 */
class MicrotaskListener extends TypedEventEmitter<ListenerEvents> implements Listener {
  public addr?: Multiaddr
  public closed = 0
  private readonly init: MicrotaskListenerInit

  constructor (init: MicrotaskListenerInit) {
    super()
    this.init = init
  }

  async listen (ma: Multiaddr): Promise<void> {
    await this.init.listen?.(this)
    this.addr = this.init.bind?.(ma) ?? ma
  }

  getAddrs (): Multiaddr[] {
    return this.addr == null ? [] : [this.addr]
  }

  updateAnnounceAddrs (): void {

  }

  async close (): Promise<void> {
    this.closed++

    try {
      await this.init.close?.(this)
    } finally {
      this.addr = undefined
      queueMicrotask(() => {
        this.safeDispatchEvent('close')
      })
    }
  }
}

function microtaskTransport (init: MicrotaskListenerInit = {}): { transport: Transport, listeners: MicrotaskListener[] } {
  const listeners: MicrotaskListener[] = []
  const transport = stubInterface<Transport>({
    listenFilter: (addrs) => addrs.filter(ma => ma.toString().startsWith('/memory')),
    createListener: () => {
      const listener = new MicrotaskListener(init)
      listeners.push(listener)

      return listener
    }
  })
  transport[Symbol.toStringTag] = testTransportTag

  return { transport, listeners }
}
