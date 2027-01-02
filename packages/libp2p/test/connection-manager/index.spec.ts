import { generateKeyPair } from '@libp2p/crypto/keys'
import { InvalidParametersError, KEEP_ALIVE, start, stop } from '@libp2p/interface'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import delay from 'delay'
import pDefer from 'p-defer'
import pWaitFor from 'p-wait-for'
import sinon from 'sinon'
import { stubInterface } from 'sinon-ts'
import { DefaultConnectionManager } from '../../src/connection-manager/index.ts'
import { createLibp2p } from '../../src/index.ts'
import { getComponent } from '../fixtures/get-component.ts'
import { createDefaultConnectionManagerComponents } from './utils.ts'
import type { StubbedDefaultConnectionManagerComponents } from './utils.ts'
import type { Libp2p, Connection, MultiaddrConnection } from '@libp2p/interface'

const defaultOptions = {
  maxConnections: 10,
  inboundUpgradeTimeout: 10000
}

describe('Connection Manager', () => {
  let libp2p: Libp2p
  let connectionManager: DefaultConnectionManager
  let components: StubbedDefaultConnectionManagerComponents

  beforeEach(async () => {
    libp2p = await createLibp2p()
    components = await createDefaultConnectionManagerComponents()
  })

  afterEach(async () => {
    await stop(connectionManager, libp2p)
  })

  it('should correctly parse and store allow and deny lists as IpNet objects in ConnectionManager', () => {
    // Define common IPs and CIDRs for reuse
    const ipAllowDeny = [
      '/ip4/83.13.55.32', // Single IP address
      '/ip4/83.13.55.32/ipcidr/32', // CIDR notation for a single IP
      '/ip4/192.168.1.1/ipcidr/24' // CIDR notation for a network
    ]

    // Initialize mock input for the allow and deny lists
    const mockInit = {
      allow: [...ipAllowDeny],
      deny: [...ipAllowDeny]
    }

    // Create an instance of the DefaultConnectionManager with the mock initialization
    const connectionManager = new DefaultConnectionManager(components, mockInit)

    // Define the expected IpNet objects that should result from parsing the allow and deny lists
    const expectedIpNets = [
      {
        mask: new Uint8Array([255, 255, 255, 255]), // Netmask for a single IP address
        network: new Uint8Array([83, 13, 55, 32]) // Network address for '83.13.55.32'
      },
      {
        mask: new Uint8Array([255, 255, 255, 255]), // Netmask for a single IP address
        network: new Uint8Array([83, 13, 55, 32]) // Network address for '83.13.55.32'
      },
      {
        mask: new Uint8Array([255, 255, 255, 0]), // Netmask for a /24 CIDR block
        network: new Uint8Array([192, 168, 1, 0]) // Network address for '192.168.1.0'
      }
    ]

    // Test that the 'allow' list is correctly parsed and stored as IpNet objects

    expect(connectionManager['allow']).to.deep.equal(expectedIpNets)

    // Test that the 'deny' list is correctly parsed and stored as IpNet objects

    expect(connectionManager['deny']).to.deep.equal(expectedIpNets)
  })

  it('should fail if the connection manager has mismatched connection limit options', async () => {
    await expect(
      createLibp2p({
        connectionManager: {
          maxConnections: -1
        }
      })
    ).to.eventually.rejected('maxConnections must be greater')
  })

  it('should return the max allowed connections', async () => {
    const maxConnections = 10

    connectionManager = new DefaultConnectionManager(components, {
      ...defaultOptions,
      maxConnections
    })

    expect(connectionManager.getMaxConnections()).to.equal(maxConnections)
  })

  it('should reconnect to important peers on startup', async () => {
    const peerId = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))

    await libp2p.stop()

    const connectionManager = getComponent(libp2p, 'connectionManager')
    const connectionManagerOpenConnectionSpy = sinon.spy(connectionManager, 'openConnection')

    await libp2p.start()

    expect(connectionManagerOpenConnectionSpy.called).to.be.false('Attempted to connect to peers')

    await libp2p.peerStore.merge(peerId, {
      tags: {
        [KEEP_ALIVE]: {}
      }
    })

    await libp2p.stop()
    await libp2p.start()

    await pWaitFor(() => connectionManagerOpenConnectionSpy.called, {
      interval: 100
    })

    expect(connectionManagerOpenConnectionSpy.called).to.be.true('Did not attempt to connect to important peer')
    expect(connectionManagerOpenConnectionSpy.getCall(0).args[0].toString()).to.equal(peerId.toString(), 'Attempted to connect to the wrong peer')
  })

  it('should deny connections from denylist multiaddrs (IPv4)', async () => {
    const remoteAddr = multiaddr('/ip4/83.13.55.32/tcp/59283')
    connectionManager = new DefaultConnectionManager(components, {
      ...defaultOptions,
      deny: [
        '/ip4/83.13.55.32'
      ]
    })
    await connectionManager.start()

    const maConn = stubInterface<MultiaddrConnection>({
      remoteAddr
    })

    expect(connectionManager.acceptIncomingConnection(maConn))
      .to.be.false()
  })

  it('should allow connections from allowlist multiaddrs (IPv6)', async () => {
    const remoteAddr = multiaddr('/ip6/2001:db8::1/tcp/59283')
    const connectionManager = new DefaultConnectionManager(components, {
      ...defaultOptions,
      maxConnections: 1,
      allow: [
        '/ip6/2001:db8::1'
      ]
    })
    await connectionManager.start()

    sinon.stub(connectionManager.dialQueue, 'dial').resolves(stubInterface<Connection>({
      remotePeer: peerIdFromPrivateKey(await generateKeyPair('Ed25519')),
      status: 'open'
    }))

    // max out the connection limit
    await connectionManager.openConnection(peerIdFromPrivateKey(await generateKeyPair('Ed25519')))
    expect(connectionManager.getConnections()).to.have.lengthOf(1)

    // an inbound connection is opened from an address in the allow list
    const maConn = stubInterface<MultiaddrConnection>({
      remoteAddr
    })

    expect(connectionManager.acceptIncomingConnection(maConn))
      .to.be.true()
  })

  it('should deny connections from denylist multiaddrs (IPv6)', async () => {
    const remoteAddr = multiaddr('/ip6/2001:db8::1/tcp/59283')
    const connectionManager = new DefaultConnectionManager(components, {
      ...defaultOptions,
      deny: [
        '/ip6/2001:db8::1'
      ]
    })
    await connectionManager.start()

    const maConn = stubInterface<MultiaddrConnection>({
      remoteAddr
    })

    expect(connectionManager.acceptIncomingConnection(maConn))
      .to.be.false()
  })

  it('should deny connections when maxConnections is exceeded', async () => {
    connectionManager = new DefaultConnectionManager(components, {
      ...defaultOptions,
      maxConnections: 1
    })
    await connectionManager.start()

    sinon.stub(connectionManager.dialQueue, 'dial').resolves(stubInterface<Connection>({
      remotePeer: peerIdFromPrivateKey(await generateKeyPair('Ed25519')),
      status: 'open'
    }))

    // max out the connection limit
    await connectionManager.openConnection(peerIdFromPrivateKey(await generateKeyPair('Ed25519')))
    expect(connectionManager.getConnections()).to.have.lengthOf(1)

    // an inbound connection is opened
    const maConn = stubInterface<MultiaddrConnection>({
      remoteAddr: multiaddr('/ip4/83.13.55.32/tcp/59283')
    })

    expect(connectionManager.acceptIncomingConnection(maConn))
      .to.be.false()
  })

  it('should deny connections from peers that connect too frequently', async () => {
    connectionManager = new DefaultConnectionManager(components, {
      ...defaultOptions,
      inboundConnectionThreshold: 1
    })
    await connectionManager.start()

    sinon.stub(connectionManager.dialQueue, 'dial').resolves(stubInterface<Connection>({
      status: 'open'
    }))

    // an inbound connection is opened
    const maConn = stubInterface<MultiaddrConnection>({
      // has to be thin waist, which it will be since we've not done the peer id handshake
      // yet in the code being exercised by this test
      remoteAddr: multiaddr('/ip4/34.4.63.125/tcp/4001')
    })

    expect(connectionManager.acceptIncomingConnection(maConn))
      .to.be.true()

    // connect again within a second
    expect(connectionManager.acceptIncomingConnection(maConn))
      .to.be.false()
  })

  it('should allow connections from allowlist multiaddrs (IPv4)', async () => {
    const remoteAddr = multiaddr('/ip4/83.13.55.32/tcp/59283')
    connectionManager = new DefaultConnectionManager(components, {
      ...defaultOptions,
      maxConnections: 1,
      allow: [
        '/ip4/83.13.55.32'
      ]
    })
    await connectionManager.start()

    sinon.stub(connectionManager.dialQueue, 'dial').resolves(stubInterface<Connection>({
      remotePeer: peerIdFromPrivateKey(await generateKeyPair('Ed25519')),
      status: 'open'
    }))

    // max out the connection limit
    await connectionManager.openConnection(peerIdFromPrivateKey(await generateKeyPair('Ed25519')))
    expect(connectionManager.getConnections()).to.have.lengthOf(1)

    // an inbound connection is opened from an address in the allow list
    const maConn = stubInterface<MultiaddrConnection>({
      remoteAddr
    })

    expect(connectionManager.acceptIncomingConnection(maConn))
      .to.be.true()
  })

  it('should allow connections from allowlist subnet (IPv4)', async () => {
    const remoteAddr = multiaddr('/ip4/83.13.55.32/tcp/59283')
    const connectionManager = new DefaultConnectionManager(components, {
      ...defaultOptions,
      maxConnections: 1,
      allow: [
        '/ip4/83.13.55.0/ipcidr/24' // Allow IPv4 subnet /24
      ]
    })
    await connectionManager.start()

    const maConn = stubInterface<MultiaddrConnection>({
      remoteAddr
    })

    expect(connectionManager.acceptIncomingConnection(maConn))
      .to.be.true()
  })

  it('should deny connections from denylist subnet (IPv4)', async () => {
    const remoteAddr = multiaddr('/ip4/83.13.55.32/tcp/59283')
    const connectionManager = new DefaultConnectionManager(components, {
      ...defaultOptions,
      deny: [
        '/ip4/83.13.55.0/ipcidr/24' // Deny IPv4 subnet /24
      ]
    })
    await connectionManager.start()

    const maConn = stubInterface<MultiaddrConnection>({
      remoteAddr
    })

    expect(connectionManager.acceptIncomingConnection(maConn))
      .to.be.false()
  })

  it('should allow connections from allowlist subnet (IPv6)', async () => {
    const remoteAddr = multiaddr('/ip6/2001:db8::1/tcp/59283')
    const connectionManager = new DefaultConnectionManager(components, {
      ...defaultOptions,
      maxConnections: 1,
      allow: [
        '/ip6/2001:db8::/ipcidr/64' // Allow an IPv6 subnet
      ]
    })
    await connectionManager.start()

    const maConn = stubInterface<MultiaddrConnection>({
      remoteAddr
    })

    expect(connectionManager.acceptIncomingConnection(maConn))
      .to.be.true()
  })

  it('should deny connections from denylist subnet (IPv6)', async () => {
    const remoteAddr = multiaddr('/ip6/2001:db8::1/tcp/59283')
    const connectionManager = new DefaultConnectionManager(components, {
      ...defaultOptions,
      deny: [
        '/ip6/2001:db8::/ipcidr/64' // Deny an IPv6 subnet
      ]
    })
    await connectionManager.start()

    const maConn = stubInterface<MultiaddrConnection>({
      remoteAddr
    })

    expect(connectionManager.acceptIncomingConnection(maConn))
      .to.be.false()
  })

  it('should limit the number of inbound pending connections', async () => {
    connectionManager = new DefaultConnectionManager(components, {
      ...defaultOptions,
      maxIncomingPendingConnections: 1
    })
    await connectionManager.start()

    sinon.stub(connectionManager.dialQueue, 'dial').resolves(stubInterface<Connection>({
      remotePeer: peerIdFromPrivateKey(await generateKeyPair('Ed25519')),
      status: 'open'
    }))

    // start the upgrade
    const maConn1 = stubInterface<MultiaddrConnection>({
      remoteAddr: multiaddr('/ip4/34.4.63.125/tcp/4001')
    })

    expect(connectionManager.acceptIncomingConnection(maConn1))
      .to.be.true()

    // start the upgrade
    const maConn2 = stubInterface<MultiaddrConnection>({
      remoteAddr: multiaddr('/ip4/34.4.63.126/tcp/4001')
    })

    // should be false because we have not completed the upgrade of maConn1
    expect(connectionManager.acceptIncomingConnection(maConn2))
      .to.be.false()

    // finish the maConn1 pending upgrade
    connectionManager.afterUpgradeInbound(maConn1)

    // should be true because we have now completed the upgrade of maConn1
    expect(connectionManager.acceptIncomingConnection(maConn2))
      .to.be.true()
  })

  it('should share pending upgrade slots across ports and release them per host', () => {
    connectionManager = new DefaultConnectionManager(components, {
      maxIncomingPendingConnections: 3,
      maxIncomingPendingConnectionsPerHost: 2
    })

    const first = stubInterface<MultiaddrConnection>({ remoteAddr: multiaddr('/ip4/192.0.2.1/tcp/1001') })
    const second = stubInterface<MultiaddrConnection>({ remoteAddr: multiaddr('/ip4/192.0.2.1/tcp/1002') })
    const mapped = stubInterface<MultiaddrConnection>({ remoteAddr: multiaddr('/ip6/::ffff:192.0.2.1/tcp/1003') })
    const other = stubInterface<MultiaddrConnection>({ remoteAddr: multiaddr('/ip6/2001:db8::1/tcp/1001') })

    expect(connectionManager.acceptIncomingConnection(first)).to.be.true()
    expect(connectionManager.acceptIncomingConnection(second)).to.be.true()
    expect(connectionManager.acceptIncomingConnection(mapped)).to.be.false()
    expect(connectionManager.acceptIncomingConnection(other)).to.be.true()

    connectionManager.afterUpgradeInbound(other)
    expect(connectionManager.acceptIncomingConnection(mapped)).to.be.false()
    connectionManager.afterUpgradeInbound(first)
    expect(connectionManager.acceptIncomingConnection(mapped)).to.be.true()
    connectionManager.afterUpgradeInbound(second)
    connectionManager.afterUpgradeInbound(mapped)
    expect(connectionManager.acceptIncomingConnection(second)).to.be.true()
  })

  it('should keep allowlisted upgrades outside the per-host limit', () => {
    connectionManager = new DefaultConnectionManager(components, {
      allow: ['/ip6/2001:db8::1'],
      maxIncomingPendingConnections: 1,
      maxIncomingPendingConnectionsPerHost: 1
    })
    const first = stubInterface<MultiaddrConnection>({ remoteAddr: multiaddr('/ip6/2001:db8::1/tcp/1001') })
    const second = stubInterface<MultiaddrConnection>({ remoteAddr: multiaddr('/ip6/2001:db8::1/tcp/1002') })
    const other = stubInterface<MultiaddrConnection>({ remoteAddr: multiaddr('/ip4/192.0.2.1/tcp/1001') })

    expect(connectionManager.acceptIncomingConnection(first)).to.be.true()
    expect(connectionManager.acceptIncomingConnection(second)).to.be.true()
    expect(connectionManager.acceptIncomingConnection(other)).to.be.false()
    connectionManager.afterUpgradeInbound(first)
    connectionManager.afterUpgradeInbound(second)
    expect(connectionManager.acceptIncomingConnection(other)).to.be.true()
  })

  it('should release outstanding slots on restart without releasing new upgrades', async () => {
    connectionManager = new DefaultConnectionManager(components, { maxIncomingPendingConnectionsPerHost: 1 })
    const previous = stubInterface<MultiaddrConnection>({ remoteAddr: multiaddr('/ip6/2001:db8::1/tcp/1001') })
    const current = stubInterface<MultiaddrConnection>({ remoteAddr: multiaddr('/ip6/2001:db8::1/tcp/1002') })

    await connectionManager.start()
    expect(connectionManager.acceptIncomingConnection(previous)).to.be.true()
    await connectionManager.stop()
    await connectionManager.start()
    expect(connectionManager.acceptIncomingConnection(current)).to.be.true()
    connectionManager.afterUpgradeInbound(previous)
    expect(connectionManager.acceptIncomingConnection(previous)).to.be.false()
    connectionManager.afterUpgradeInbound(current)
    expect(connectionManager.acceptIncomingConnection(previous)).to.be.true()
  })

  it('should require a positive per-host limit', () => {
    expect(() => new DefaultConnectionManager(components, { maxIncomingPendingConnectionsPerHost: 0 }))
      .to.throw('maxIncomingPendingConnectionsPerHost must be a positive integer')
  })

  it('should allow parallel upgrades from one IP by default', () => {
    connectionManager = new DefaultConnectionManager(components, { maxIncomingPendingConnections: 2 })
    for (const port of [1001, 1002]) {
      const maConn = stubInterface<MultiaddrConnection>({ remoteAddr: multiaddr(`/ip6/2001:db8::1/tcp/${port}`) })
      expect(connectionManager.acceptIncomingConnection(maConn)).to.be.true()
    }
  })

  it('should apply only the global limit to transports without an IP', () => {
    connectionManager = new DefaultConnectionManager(components, {
      maxIncomingPendingConnections: 2,
      maxIncomingPendingConnectionsPerHost: 1
    })
    const connections = [1, 2, 3].map(i => stubInterface<MultiaddrConnection>({ remoteAddr: multiaddr(`/unix/socket${i}`) }))
    expect(connectionManager.acceptIncomingConnection(connections[0])).to.be.true()
    expect(connectionManager.acceptIncomingConnection(connections[1])).to.be.true()
    expect(connectionManager.acceptIncomingConnection(connections[2])).to.be.false()
  })

  it('should allow dialing peers when an existing limited connection exists', async () => {
    connectionManager = new DefaultConnectionManager(components, {
      ...defaultOptions,
      maxIncomingPendingConnections: 1
    })
    await connectionManager.start()

    const targetPeer = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
    const addr = multiaddr(`/ip4/123.123.123.123/tcp/123/p2p/${targetPeer}`)

    const existingConnection = stubInterface<Connection>({
      limits: {
        bytes: 100n
      },
      remotePeer: targetPeer,
      remoteAddr: multiaddr(`/ip4/123.123.123.123/tcp/123/p2p-circuit/p2p/${targetPeer}`),
      status: 'open'
    })
    const newConnection = stubInterface<Connection>({
      remotePeer: targetPeer,
      remoteAddr: addr,
      status: 'open'
    })

    sinon.stub(connectionManager.dialQueue, 'dial')
      .withArgs(addr)
      .resolves(newConnection)

    // we have an existing limited connection
    const map = connectionManager.getConnectionsMap()
    map.set(targetPeer, [
      existingConnection
    ])

    const conn = await connectionManager.openConnection(addr)

    expect(conn).to.equal(newConnection)
  })

  it('should return the existing connection to all callers when a shared dial opens a duplicate', async () => {
    connectionManager = new DefaultConnectionManager(components, defaultOptions)
    await connectionManager.start()

    const targetPeer = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
    const addr = multiaddr(`/ip4/123.123.123.123/tcp/123/p2p/${targetPeer}`)

    const existingConnection = stubInterface<Connection>({
      id: 'existing',
      remotePeer: targetPeer,
      remoteAddr: addr,
      status: 'open'
    })
    const newConnection = stubInterface<Connection>({
      id: 'new',
      remotePeer: targetPeer,
      remoteAddr: addr,
      status: 'open'
    })
    newConnection.abort.callsFake(() => {
      newConnection.status = 'aborted'
    })

    // both dials resolve to the same connection
    const deferred = pDefer<Connection>()
    sinon.stub(connectionManager.dialQueue, 'dial').returns(deferred.promise)

    const conns = Promise.all([
      connectionManager.openConnection(addr),
      connectionManager.openConnection(addr)
    ])

    // another connection to the same address opens while the dial is pending
    connectionManager.getConnectionsMap().set(targetPeer, [
      existingConnection
    ])
    deferred.resolve(newConnection)

    await expect(conns).to.eventually.deep.equal([
      existingConnection,
      existingConnection
    ])
    expect(newConnection.abort.callCount).to.equal(1)
  })

  it('should throw when setMaxConnections is less than 1', async () => {
    connectionManager = new DefaultConnectionManager(components, {
      ...defaultOptions,
      maxConnections: 10
    })

    expect(() => connectionManager.setMaxConnections(0)).to.throw(InvalidParametersError, 'greater than 0')
  })

  it('should trigger pruning when reducing max connections', async () => {
    connectionManager = new DefaultConnectionManager(components, {
      ...defaultOptions,
      maxConnections: 10
    })

    const pruneSpy = sinon.spy(connectionManager.connectionPruner, 'maybePruneConnections')

    connectionManager.setMaxConnections(5)

    expect(pruneSpy.calledOnce).to.be.true()
  })

  it('should not trigger pruning when increasing max connections', async () => {
    connectionManager = new DefaultConnectionManager(components, {
      ...defaultOptions,
      maxConnections: 10
    })

    const pruneSpy = sinon.spy(connectionManager.connectionPruner, 'maybePruneConnections')

    connectionManager.setMaxConnections(20)

    expect(pruneSpy.called).to.be.false()
  })

  it('should filter connections on disconnect, removing the closed one', async () => {
    connectionManager = new DefaultConnectionManager(components, {
      maxConnections: 1000,
      inboundUpgradeTimeout: 1000
    })

    await start(connectionManager)

    const remotePeer = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))

    const conn1 = stubInterface<Connection>({
      remoteAddr: multiaddr('/ip4/34.4.63.125/tcp/4001'),
      remotePeer,
      status: 'open'
    })
    const conn2 = stubInterface<Connection>({
      remoteAddr: multiaddr('/ip4/34.4.63.126/tcp/4001'),
      remotePeer,
      status: 'open'
    })

    expect(connectionManager.getConnections(remotePeer)).to.have.lengthOf(0)

    // Add connection to the connectionManager
    components.events.safeDispatchEvent('connection:open', { detail: conn1 })
    components.events.safeDispatchEvent('connection:open', { detail: conn2 })

    expect(connectionManager.getConnections(remotePeer)).to.have.lengthOf(2)

    conn2.status = 'closed'
    components.events.safeDispatchEvent('connection:close', { detail: conn2 })

    expect(connectionManager.getConnections(remotePeer)).to.have.lengthOf(1)

    expect(conn1.close.called).to.be.false()
  })

  it('should emit peer:connect before peer:disconnect when a connection closes while its public key is stored', async () => {
    connectionManager = new DefaultConnectionManager(components, defaultOptions)
    await start(connectionManager)

    const remotePeer = peerIdFromPrivateKey(await generateKeyPair('RSA', 512))
    const patch = pDefer<any>()
    components.peerStore.patch.returns(patch.promise)

    const emitted: string[] = []
    components.events.addEventListener('peer:connect', () => emitted.push('peer:connect'))
    components.events.addEventListener('peer:disconnect', () => emitted.push('peer:disconnect'))

    const conn = stubInterface<Connection>({
      remoteAddr: multiaddr('/ip4/34.4.63.125/tcp/4001'),
      remotePeer,
      status: 'open'
    })

    components.events.safeDispatchEvent('connection:open', { detail: conn })

    conn.status = 'closed'
    components.events.safeDispatchEvent('connection:close', { detail: conn })

    patch.resolve(undefined)
    await delay(10)

    expect(components.peerStore.patch.calledOnce).to.be.true('did not store the public key')
    expect(emitted).to.deep.equal(['peer:connect', 'peer:disconnect'])
  })

  it('should emit peer:connect when storing the public key fails', async () => {
    connectionManager = new DefaultConnectionManager(components, defaultOptions)
    await start(connectionManager)

    const remotePeer = peerIdFromPrivateKey(await generateKeyPair('RSA', 512))
    components.peerStore.patch.rejects(new Error('Urk!'))

    const onConnect = sinon.stub()
    components.events.addEventListener('peer:connect', onConnect)

    components.events.safeDispatchEvent('connection:open', {
      detail: stubInterface<Connection>({
        remoteAddr: multiaddr('/ip4/34.4.63.125/tcp/4001'),
        remotePeer,
        status: 'open'
      })
    })

    await delay(10)

    expect(onConnect.called).to.be.true('did not emit peer:connect')
  })

  it('should close connections on stop', async () => {
    const connectionManager = new DefaultConnectionManager(components, {
      maxConnections: 1000,
      inboundUpgradeTimeout: 1000
    })

    await start(connectionManager)

    const remotePeer = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))

    const conn1 = stubInterface<Connection>({
      remoteAddr: multiaddr('/ip4/34.4.63.125/tcp/4001'),
      remotePeer,
      status: 'open'
    })
    const conn2 = stubInterface<Connection>({
      remoteAddr: multiaddr('/ip4/34.4.63.126/tcp/4001'),
      remotePeer,
      status: 'open'
    })

    // Add connection to the connectionManager
    components.events.safeDispatchEvent('connection:open', { detail: conn1 })
    components.events.safeDispatchEvent('connection:open', { detail: conn2 })

    expect(connectionManager.getConnections(remotePeer)).to.have.lengthOf(2)

    await connectionManager.stop()

    expect(conn1.close.called).to.be.true()
    expect(conn2.close.called).to.be.true()

    expect(connectionManager.getConnections(remotePeer)).to.have.lengthOf(0)
  })

  it('should not open connections after stopping', async () => {
    connectionManager = new DefaultConnectionManager(components, defaultOptions)

    await start(connectionManager)
    await stop(connectionManager)

    await expect(connectionManager.openConnection(multiaddr('/ip4/127.0.0.1/tcp/4001'))).to.eventually.be.rejected
      .with.property('name', 'NotStartedError')
    expect(components.transportManager.dial.called).to.be.false()
  })
})
