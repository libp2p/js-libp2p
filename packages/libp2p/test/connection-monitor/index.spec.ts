import { generateKeyPair } from '@libp2p/crypto/keys'
import { ConnectionClosedError, UnsupportedProtocolError, start, stop } from '@libp2p/interface'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { echoStream } from '@libp2p/utils'
import { expect } from 'aegir/chai'
import delay from 'delay'
import pWaitFor from 'p-wait-for'
import Sinon from 'sinon'
import { stubInterface } from 'sinon-ts'
import { ConnectionMonitor } from '../../src/connection-monitor.ts'
import type { ComponentLogger, Stream, Connection } from '@libp2p/interface'
import type { ConnectionManager } from '@libp2p/interface-internal'
import type { StubbedInstance } from 'sinon-ts'

interface StubbedConnectionMonitorComponents {
  logger: ComponentLogger
  connectionManager: StubbedInstance<ConnectionManager>
}

describe('connection monitor', () => {
  let monitor: ConnectionMonitor
  let components: StubbedConnectionMonitorComponents

  beforeEach(() => {
    components = {
      logger: defaultLogger(),
      connectionManager: stubInterface<ConnectionManager>()
    }
  })

  afterEach(async () => {
    await stop(monitor)
  })

  it('should monitor the liveness of a connection', async () => {
    monitor = new ConnectionMonitor(components, {
      pingInterval: 10
    })

    await start(monitor)

    const connection = stubInterface<Connection>()
    const stream = await echoStream()
    connection.newStream.withArgs('/ipfs/ping/1.0.0').resolves(stream)

    components.connectionManager.getConnections.returns([connection])

    await pWaitFor(() => typeof connection.rtt === 'number')

    expect(connection.rtt).to.be.gte(0)
  })

  it('should monitor the liveness of a connection with a custom ping protocol prefix', async () => {
    monitor = new ConnectionMonitor(components, {
      pingInterval: 10,
      protocolPrefix: 'foobar'
    })

    await start(monitor)

    const connection = stubInterface<Connection>()
    const stream = await echoStream()
    connection.newStream.withArgs('/foobar/ping/1.0.0').resolves(stream)

    components.connectionManager.getConnections.returns([connection])

    await pWaitFor(() => typeof connection.rtt === 'number')

    expect(connection.rtt).to.be.gte(0)
  })

  it('should clean up timeout signal listeners after each heartbeat', async () => {
    monitor = new ConnectionMonitor(components, {
      pingInterval: 10
    })

    await start(monitor)

    const cleanUpSpy = Sinon.spy((monitor as any).timeout, 'cleanUp')

    const connection = stubInterface<Connection>()
    const stream = await echoStream()
    connection.newStream.withArgs('/ipfs/ping/1.0.0').resolves(stream)

    components.connectionManager.getConnections.returns([connection])

    await pWaitFor(() => cleanUpSpy.callCount >= 1)

    expect(cleanUpSpy.callCount).to.be.gte(1)
  })

  it('should monitor the liveness of a connection that does not support ping', async () => {
    monitor = new ConnectionMonitor(components, {
      pingInterval: 10
    })

    await start(monitor)

    const connection = stubInterface<Connection>()
    connection.newStream.withArgs('/ipfs/ping/1.0.0').callsFake(async () => {
      await delay(10)
      throw new UnsupportedProtocolError('Unsupported protocol')
    })

    components.connectionManager.getConnections.returns([connection])

    await pWaitFor(() => typeof connection.rtt === 'number')

    expect(connection.rtt).to.be.gte(0)
  })

  it('should abort a connection that times out', async () => {
    monitor = new ConnectionMonitor(components, {
      pingInterval: 50,
      pingTimeout: {
        maxTimeout: 50
      }
    })

    await start(monitor)

    const connection = stubInterface<Connection>()
    connection.newStream.withArgs('/ipfs/ping/1.0.0').callsFake(async (protocols, opts) => {
      await delay(200)
      opts?.signal?.throwIfAborted()
      return stubInterface<Stream>()
    })

    components.connectionManager.getConnections.returns([connection])

    await delay(500)

    expect(connection.abort).to.have.property('called', true)
  })

  it('should abort a connection that fails', async () => {
    monitor = new ConnectionMonitor(components, {
      pingInterval: 10
    })

    await start(monitor)

    const connection = stubInterface<Connection>()
    connection.newStream.withArgs('/ipfs/ping/1.0.0').callsFake(async (protocols, opts) => {
      throw new ConnectionClosedError('Connection closed')
    })

    components.connectionManager.getConnections.returns([connection])

    await delay(500)

    expect(connection.abort).to.have.property('called', true)
  })

  it('should abort the probe stream when the ping exchange fails', async () => {
    monitor = new ConnectionMonitor(components, {
      pingInterval: 10
    })

    const stream = stubInterface<Stream>()
    stream.send.throws(new Error('write failed'))

    const connection = stubInterface<Connection>()
    connection.newStream.withArgs('/ipfs/ping/1.0.0').resolves(stream)
    components.connectionManager.getConnections.returns([connection])

    await start(monitor)

    await pWaitFor(() => stream.abort.called)

    expect(stream.abort.firstCall.args[0]).to.have.property('message', 'write failed')
  })

  it('should not abort a connection that fails when abortConnectionOnPingFailure is false', async () => {
    monitor = new ConnectionMonitor(components, {
      pingInterval: 10,
      abortConnectionOnPingFailure: false
    })

    await start(monitor)

    const connection = stubInterface<Connection>()
    connection.newStream.withArgs('/ipfs/ping/1.0.0').callsFake(async (protocols, opts) => {
      throw new ConnectionClosedError('Connection closed')
    })

    components.connectionManager.getConnections.returns([connection])

    await delay(500)

    expect(connection.abort).to.have.property('called', false)
  })

  it('should ping connections to the same peer one at a time', async () => {
    monitor = new ConnectionMonitor(components, {
      pingInterval: 10
    })

    const peer = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))

    let inFlight = 0
    let maxInFlight = 0

    const connections = await Promise.all([1, 2, 3].map(async () => {
      const connection = stubInterface<Connection>({
        remotePeer: peer
      })
      connection.newStream.withArgs('/ipfs/ping/1.0.0').callsFake(async () => {
        inFlight++
        maxInFlight = Math.max(maxInFlight, inFlight)

        const stream = await echoStream()
        const close = stream.close.bind(stream)
        stream.close = async (options) => {
          inFlight--
          await close(options)
        }

        return stream
      })

      return connection
    }))

    components.connectionManager.getConnections.returns(connections)

    await start(monitor)

    await pWaitFor(() => connections.every(conn => typeof conn.rtt === 'number'))

    expect(maxInFlight).to.equal(1)
  })

  it('should abort a connection that fails when abortConnectionOnPingFailure is true', async () => {
    monitor = new ConnectionMonitor(components, {
      pingInterval: 10,
      abortConnectionOnPingFailure: true
    })

    await start(monitor)

    const connection = stubInterface<Connection>()
    connection.newStream.withArgs('/ipfs/ping/1.0.0').callsFake(async (protocols, opts) => {
      throw new ConnectionClosedError('Connection closed')
    })

    components.connectionManager.getConnections.returns([connection])

    await delay(100)

    expect(connection.abort).to.have.property('called', true)
  })
})
