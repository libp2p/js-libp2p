/* eslint-env mocha */
/* eslint max-nested-callbacks: ["error", 6] */

import { once } from 'node:events'
import fs from 'node:fs'
import http from 'node:http'
import net from 'node:net'
import { connect as connectTls } from 'node:tls'
import { ConnectionFailedError } from '@libp2p/interface'
import { defaultLogger } from '@libp2p/logger'
import { getNetConfig } from '@libp2p/utils'
import { multiaddr } from '@multiformats/multiaddr'
import { WebSockets, WebSocketsSecure } from '@multiformats/multiaddr-matcher'
import { expect } from 'aegir/chai'
import { isLoopbackAddr } from 'is-loopback-addr'
import { TypedEventEmitter } from 'main-event'
import { pEvent } from 'p-event'
import pWaitFor from 'p-wait-for'
import Sinon from 'sinon'
import { stubInterface } from 'sinon-ts'
import { setGlobalDispatcher, Agent } from 'undici'
import { WebSocket, WebSocketServer } from 'ws'
import { webSockets } from '../src/index.ts'
import { webSocketToMaConn } from '../src/websocket-to-conn.ts'
import type { WebSocketsInit } from '../src/index.ts'
import type { Connection, Libp2pEvents, Listener, MetricGroup, Metrics, Transport, Upgrader, TLSCertificate } from '@libp2p/interface'
import type { AddressInfo, Socket } from 'node:net'
import type { StubbedInstance } from 'sinon-ts'

// allow connecting to self-signed certificates
setGlobalDispatcher(new Agent({
  connect: {
    rejectUnauthorized: false
  }
}))

describe('WebSocket abort cleanup', () => {
  let server: http.Server
  let sockets: Set<Socket>
  let wss: WebSocketServer
  let ma: ReturnType<typeof multiaddr>

  beforeEach(async () => {
    sockets = new Set()
    server = http.createServer()
    wss = new WebSocketServer({ noServer: true })
    server.on('connection', socket => {
      sockets.add(socket)
      socket.on('error', () => {})
      socket.once('close', () => sockets.delete(socket))
    })
    const listening = once(server, 'listening')
    server.listen(0, '127.0.0.1')
    await listening
    const address = server.address()
    if (address == null || typeof address === 'string') {
      throw new Error('Expected a TCP listen address')
    }
    ma = multiaddr(`/ip4/127.0.0.1/tcp/${address.port}/ws`)
  })

  afterEach(async () => {
    // a failed run can leave sockets open, which would stop the server closing
    for (const client of wss.clients) {
      client.terminate()
    }
    for (const socket of sockets) {
      socket.destroy()
    }
    await Promise.all([
      new Promise<void>((resolve, reject) => wss.close(error => error != null ? reject(error) : resolve())),
      new Promise<void>((resolve, reject) => server.close(error => error != null ? reject(error) : resolve()))
    ])
  })

  it('closes an aborted opening dial with a delayed handshake', async () => {
    const ws = webSockets()({ events: new TypedEventEmitter(), logger: defaultLogger() })
    const upgrader = stubInterface<Upgrader>()
    const controller = new AbortController()
    const upgrade = pEvent<'upgrade', [http.IncomingMessage, Socket, Buffer]>(server, 'upgrade', { timeout: 2000, multiArgs: true })
    const dialing = ws.dial(ma, { upgrader, signal: controller.signal })
    const rejected = expect(dialing).to.eventually.be.rejectedWith(ConnectionFailedError, 'Could not connect')
    const [request, socket, head] = await upgrade
    const socketClosed = pEvent(socket, 'close', { rejectionEvents: [], timeout: 2000 })
    expect(socket.destroyed).to.equal(false)
    controller.abort()
    const err = await rejected
    expect(err).to.have.property('cause', controller.signal.reason)

    // a rejected dial must not leave the socket open if the server completes the handshake
    if (!socket.destroyed) {
      wss.handleUpgrade(request, socket, head, () => {})
    }
    await socketClosed
    expect(socket.destroyed).to.equal(true)
    expect(upgrader.upgradeOutbound).to.have.property('callCount', 0)
  })

  it('stops polling the buffered amount when aborted', () => {
    const clock = Sinon.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })

    try {
      const websocket = Object.assign(new EventTarget(), {
        bufferedAmount: 2,
        send: Sinon.stub(),
        close: Sinon.stub()
      })
      const maConn = webSocketToMaConn({
        websocket: websocket as unknown as globalThis.WebSocket,
        remoteAddr: multiaddr('/ip4/127.0.0.1/tcp/1234/ws'),
        direction: 'outbound',
        log: defaultLogger().forComponent('libp2p:websockets:test'),
        maxBufferedAmount: 1
      })

      maConn.send(Uint8Array.from([0]))
      expect(clock.countTimers()).to.equal(1)

      maConn.abort(new Error('aborted'))
      expect(clock.countTimers()).to.equal(0)
    } finally {
      clock.restore()
    }
  })
})

describe('instantiate the transport', () => {
  it('create', () => {
    const ws = webSockets()({
      events: new TypedEventEmitter(),
      logger: defaultLogger()
    })
    expect(ws).to.exist()
  })
})

describe('listen', () => {
  let upgrader: StubbedInstance<Upgrader>

  beforeEach(() => {
    upgrader = stubInterface<Upgrader>({
      upgradeInbound: Sinon.stub().resolves(),
      upgradeOutbound: async (maConn) => {
        return stubInterface<Connection>({
          remoteAddr: maConn.remoteAddr
        })
      }
    })
  })

  describe('ip4', () => {
    let ws: Transport
    const ma = multiaddr('/ip4/127.0.0.1/tcp/47382/ws')
    let listener: Listener

    beforeEach(() => {
      ws = webSockets()({
        events: new TypedEventEmitter(),
        logger: defaultLogger()
      })
    })

    afterEach(async () => {
      await listener.close()
    })

    it('listen, check for promise', async () => {
      listener = ws.createListener({ upgrader })
      await listener.listen(ma)
    })

    it('listen, check for listening event', (done) => {
      listener = ws.createListener({ upgrader })

      listener.addEventListener('listening', () => {
        done()
      })

      void listener.listen(ma)
    })

    it('should return an empty address list when `getAddrs` called before listening has finished', async () => {
      listener = ws.createListener({ upgrader })

      void listener.listen(ma)

      // call getAddrs before sockets have opened
      expect(listener.getAddrs()).to.be.empty()
    })

    it('should error on starting two listeners on same address', async () => {
      listener = ws.createListener({ upgrader })
      const dumbServer = http.createServer()
      const options = getNetConfig(ma)
      await new Promise<void>(resolve => dumbServer.listen(options.port, options.host, resolve))
      await expect(listener.listen(ma)).to.eventually.rejectedWith('listen EADDRINUSE')
      await new Promise<void>(resolve => dumbServer.close(() => { resolve() }))
    })

    it('listen, check for the close event', (done) => {
      const listener = ws.createListener({ upgrader })

      listener.addEventListener('listening', () => {
        listener.addEventListener('close', () => { done() })
        void listener.close()
      })

      void listener.listen(ma)
    })

    it('survives a client breaking the websocket protocol', async () => {
      listener = ws.createListener({ upgrader })
      await listener.listen(ma)

      const uncaught = Sinon.spy()
      const listeners = process.listeners('uncaughtException')
      process.removeAllListeners('uncaughtException')
      process.on('uncaughtException', uncaught)

      try {
        const socket = net.connect(47382, '127.0.0.1')
        await pEvent(socket, 'connect')
        socket.write('GET / HTTP/1.1\r\nHost: localhost\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\nSec-WebSocket-Version: 13\r\n\r\n')
        await pEvent(socket, 'data')

        // a masked close frame with code 1006, which an endpoint must never send
        const mask = Uint8Array.from([1, 2, 3, 4])
        const payload = Uint8Array.from([0x03, 0xee]).map((b, i) => b ^ mask[i % 4])
        socket.write(Uint8Array.from([0x88, 0x80 | payload.length, ...mask, ...payload]))
        await pEvent(socket, 'close')
      } finally {
        process.removeListener('uncaughtException', uncaught)
        listeners.forEach(l => process.on('uncaughtException', l))
      }

      expect(uncaught.called).to.be.false()
    })

    it('closes the socket when an inbound connection is aborted', async () => {
      listener = ws.createListener({ upgrader })
      await listener.listen(ma)

      const client = new WebSocket('ws://127.0.0.1:47382')

      try {
        await pEvent(client, 'open')
        await pWaitFor(() => upgrader.upgradeInbound.called, { timeout: { milliseconds: 1000, message: 'upgradeInbound was not called' } })
        const maConn = upgrader.upgradeInbound.firstCall.args[0]

        const closed = pEvent(client, 'close', { timeout: 2000 })
        maConn.abort(new Error('aborted locally'))
        await closed
      } finally {
        client.terminate()
      }
    })

    it('aborts the connection when the websocket errors', async () => {
      listener = ws.createListener({ upgrader })
      await listener.listen(ma)

      // half open, so the client never closes its side: without an abort the
      // server only destroys the socket when the ws close timer fires (30s)
      const socket = net.connect({ port: 47382, host: '127.0.0.1', allowHalfOpen: true })

      try {
        await pEvent(socket, 'connect')
        socket.write('GET / HTTP/1.1\r\nHost: localhost\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\nSec-WebSocket-Version: 13\r\n\r\n')
        await pEvent(socket, 'data')
        await pWaitFor(() => upgrader.upgradeInbound.called, { timeout: { milliseconds: 1000, message: 'upgradeInbound was not called' } })
        const maConn = upgrader.upgradeInbound.firstCall.args[0]

        // a masked close frame with code 1006, which an endpoint must never send
        const mask = Uint8Array.from([1, 2, 3, 4])
        const payload = Uint8Array.from([0x03, 0xee]).map((b, i) => b ^ mask[i % 4])
        socket.write(Uint8Array.from([0x88, 0x80 | payload.length, ...mask, ...payload]))

        await pWaitFor(() => maConn.status === 'aborted', { timeout: { milliseconds: 2000, message: 'connection was not aborted' } })
        // the server side socket is gone, not waiting on the close timer
        // @ts-expect-error private field
        const wsServer: WebSocketServer = listener.wsServer
        await pWaitFor(() => wsServer.clients.size === 0, { timeout: { milliseconds: 2000, message: 'websocket was not closed' } })
      } finally {
        socket.destroy()
      }
    })

    it('listen on addr with /ipfs/QmHASH', async () => {
      const ma = multiaddr('/ip4/127.0.0.1/tcp/47382/ws/ipfs/Qmb6owHp6eaWArVbcJJbQSyifyJBttMMjYV76N2hMbf5Vw')
      listener = ws.createListener({ upgrader })

      await listener.listen(ma)
    })

    it('listen on port 0', async () => {
      const ma = multiaddr('/ip4/127.0.0.1/tcp/0/ws/ipfs/Qmb6owHp6eaWArVbcJJbQSyifyJBttMMjYV76N2hMbf5Vw')
      listener = ws.createListener({ upgrader })

      await listener.listen(ma)
      const addrs = listener.getAddrs()
      expect(addrs.map((a) => getNetConfig(a).port)).to.not.include(0)
    })

    it('listen on any Interface', async () => {
      const ma = multiaddr('/ip4/0.0.0.0/tcp/0/ws/ipfs/Qmb6owHp6eaWArVbcJJbQSyifyJBttMMjYV76N2hMbf5Vw')
      listener = ws.createListener({ upgrader })

      await listener.listen(ma)
      const addrs = listener.getAddrs()
      expect(addrs.map((a) => getNetConfig(a).host)).to.not.include('0.0.0.0')
    })

    it('getAddrs', async () => {
      listener = ws.createListener({ upgrader })
      await listener.listen(ma)
      const addrs = listener.getAddrs()
      expect(addrs.length).to.equal(1)
      expect(addrs[0]).to.deep.equal(ma)
    })

    it('getAddrs on port 0 listen', async () => {
      const addr = multiaddr('/ip4/127.0.0.1/tcp/0/ws')
      listener = ws.createListener({ upgrader })
      await listener.listen(addr)
      const addrs = listener.getAddrs()
      expect(addrs.length).to.equal(1)
      expect(addrs.map((a) => getNetConfig(a).port)).to.not.include('0')
    })

    it('getAddrs from listening on 0.0.0.0', async () => {
      const addr = multiaddr('/ip4/0.0.0.0/tcp/47382/ws')
      listener = ws.createListener({ upgrader })
      await listener.listen(addr)
      const addrs = listener.getAddrs()
      expect(addrs.map((a) => getNetConfig(a).host)).to.not.include('0.0.0.0')
    })

    it('getAddrs from listening on 0.0.0.0 and port 0', async () => {
      const addr = multiaddr('/ip4/0.0.0.0/tcp/0/ws')
      listener = ws.createListener({ upgrader })
      await listener.listen(addr)
      const addrs = listener.getAddrs()
      expect(addrs.map((a) => getNetConfig(a).host)).to.not.include('0.0.0.0')
      expect(addrs.map((a) => getNetConfig(a).port)).to.not.include('0')
    })

    it('getAddrs preserves p2p Id', async () => {
      const ma = multiaddr('/ip4/127.0.0.1/tcp/47382/ws')
      listener = ws.createListener({ upgrader })

      await listener.listen(ma)
      const addrs = listener.getAddrs()
      expect(addrs.length).to.equal(1)
      expect(addrs[0]).to.deep.equal(ma)
    })
  })

  describe('ip6', () => {
    let ws: Transport
    const ma = multiaddr('/ip6/::1/tcp/9091/ws')

    beforeEach(() => {
      ws = webSockets()({
        events: new TypedEventEmitter(),
        logger: defaultLogger()
      })
    })

    it('listen, check for promise', async () => {
      const listener = ws.createListener({ upgrader })
      await listener.listen(ma)
      await listener.close()
    })

    it('listen, check for listening event', (done) => {
      const listener = ws.createListener({ upgrader })

      listener.addEventListener('listening', () => {
        void listener.close().then(done, done)
      })

      void listener.listen(ma)
    })

    it('listen, check for the close event', (done) => {
      const listener = ws.createListener({ upgrader })

      listener.addEventListener('listening', () => {
        listener.addEventListener('close', () => { done() })
        void listener.close()
      })

      void listener.listen(ma)
    })

    it('listen on addr with /ipfs/QmHASH', async () => {
      const ma = multiaddr('/ip6/::1/tcp/9091/ws/ipfs/Qmb6owHp6eaWArVbcJJbQSyifyJBttMMjYV76N2hMbf5Vw')
      const listener = ws.createListener({ upgrader })
      await listener.listen(ma)
      await listener.close()
    })
  })
})

describe('inbound handshake timeout', () => {
  const inboundHandshakeTimeout = 200
  let upgrader: StubbedInstance<Upgrader>
  let metrics: StubbedInstance<MetricGroup>
  let listener: Listener | undefined

  async function listen (ma: string, init: WebSocketsInit = {}): Promise<number> {
    const ws = webSockets({ inboundHandshakeTimeout, ...init })({
      events: new TypedEventEmitter(),
      logger: defaultLogger(),
      metrics: stubInterface<Metrics>({
        registerMetricGroup: () => metrics
      })
    })
    listener = ws.createListener({ upgrader })
    await listener.listen(multiaddr(ma))

    return Number(getNetConfig(listener.getAddrs()[0]).port)
  }

  async function connect (port: number): Promise<net.Socket> {
    const socket = net.connect(port, '127.0.0.1')
    await pEvent(socket, 'connect')

    return socket
  }

  async function delay (ms: number): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, ms))
  }

  function handshakeTimeouts (): number {
    return metrics.increment.getCalls().filter(call => Object.keys(call.args[0]).some(key => key.endsWith('handshake_timeout'))).length
  }

  const tls = {
    https: {
      cert: fs.readFileSync('./test/fixtures/certificate.pem'),
      key: fs.readFileSync('./test/fixtures/key.pem')
    }
  }

  beforeEach(() => {
    upgrader = stubInterface<Upgrader>({
      upgradeInbound: Sinon.stub().resolves()
    })
    metrics = stubInterface<MetricGroup>()
  })

  afterEach(async () => {
    await listener?.close()
    listener = undefined
  })

  it('closes an inbound socket that sends no data', async () => {
    const socket = await connect(await listen('/ip4/127.0.0.1/tcp/0/ws'))

    try {
      await pEvent(socket, 'close', { timeout: inboundHandshakeTimeout * 10 })
      expect(handshakeTimeouts()).to.equal(1)
    } finally {
      socket.destroy()
    }
  })

  it('closes an inbound socket that does not finish the HTTP upgrade request', async () => {
    const socket = await connect(await listen('/ip4/127.0.0.1/tcp/0/ws'))

    try {
      socket.write('GET / HTTP/1.1\r\n')
      await pEvent(socket, 'close', { timeout: inboundHandshakeTimeout * 10 })
    } finally {
      socket.destroy()
    }
  })

  it('closes an inbound socket that sends the upgrade request too slowly', async () => {
    const socket = await connect(await listen('/ip4/127.0.0.1/tcp/0/ws'))
    socket.on('error', () => {})
    const request = 'GET / HTTP/1.1\r\nHost: localhost\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\nSec-WebSocket-Version: 13\r\n\r\n'
    let sent = 0
    const interval = setInterval(() => {
      if (!socket.destroyed) {
        socket.write(request.charAt(sent++))
      }
    }, inboundHandshakeTimeout / 10)

    try {
      await pEvent(socket, 'close', { rejectionEvents: [], timeout: inboundHandshakeTimeout * 10 })
    } finally {
      clearInterval(interval)
      socket.destroy()
    }
  })

  it('closes an inbound socket that only sends requests without an upgrade', async () => {
    const socket = await connect(await listen('/ip4/127.0.0.1/tcp/0/ws'))
    socket.on('error', () => {})
    socket.resume()
    const interval = setInterval(() => {
      if (!socket.destroyed) {
        socket.write('GET / HTTP/1.1\r\nHost: localhost\r\nConnection: keep-alive\r\n\r\n')
      }
    }, inboundHandshakeTimeout / 2)

    try {
      await pEvent(socket, 'close', { rejectionEvents: [], timeout: inboundHandshakeTimeout * 10 })
    } finally {
      clearInterval(interval)
      socket.destroy()
    }
  })

  it('closes an inbound socket that does not finish the TLS handshake', async () => {
    const socket = await connect(await listen('/ip4/127.0.0.1/tcp/0/tls/ws', tls))

    try {
      // the first byte of a TLS handshake record
      socket.write(Uint8Array.from([0x16]))
      await pEvent(socket, 'close', { timeout: inboundHandshakeTimeout * 10 })
      expect(handshakeTimeouts()).to.equal(1)
    } finally {
      socket.destroy()
    }
  })

  it('closes an inbound socket that does not send an upgrade request after the TLS handshake', async () => {
    const port = await listen('/ip4/127.0.0.1/tcp/0/tls/ws', tls)
    const socket = connectTls({ port, host: '127.0.0.1', rejectUnauthorized: false })

    try {
      await pEvent(socket, 'secureConnect')
      await pEvent(socket, 'close', { timeout: inboundHandshakeTimeout * 10 })
    } finally {
      socket.destroy()
    }
  })

  it('keeps a websocket open after the handshake timeout', async () => {
    const port = await listen('/ip4/127.0.0.1/tcp/0/ws')
    const client = new WebSocket(`ws://127.0.0.1:${port}`)

    try {
      await pEvent(client, 'open')
      await pWaitFor(() => upgrader.upgradeInbound.called, { timeout: { milliseconds: 1000, message: 'upgradeInbound was not called' } })
      await delay(inboundHandshakeTimeout * 3)

      expect(client.readyState).to.equal(WebSocket.OPEN)
    } finally {
      client.terminate()
    }
  })

  it('keeps a secure websocket open after the handshake timeout', async () => {
    const port = await listen('/ip4/127.0.0.1/tcp/0/tls/ws', tls)
    const client = new WebSocket(`wss://127.0.0.1:${port}`, { rejectUnauthorized: false })

    try {
      await pEvent(client, 'open')
      await pWaitFor(() => upgrader.upgradeInbound.called, { timeout: { milliseconds: 1000, message: 'upgradeInbound was not called' } })
      await delay(inboundHandshakeTimeout * 3)

      expect(client.readyState).to.equal(WebSocket.OPEN)
    } finally {
      client.terminate()
    }
  })

  for (const timeout of [0, Infinity, 2 ** 31]) {
    it(`does not close inbound sockets with an inboundHandshakeTimeout of ${timeout}`, async () => {
      const socket = await connect(await listen('/ip4/127.0.0.1/tcp/0/ws', {
        inboundHandshakeTimeout: timeout
      }))
      let closed = false
      socket.on('close', () => { closed = true })

      try {
        await delay(inboundHandshakeTimeout * 3)

        expect(closed).to.be.false()
      } finally {
        socket.destroy()
      }
    })
  }

  it('uses https.handshakeTimeout for the TLS handshake when it is set', async () => {
    const socket = await connect(await listen('/ip4/127.0.0.1/tcp/0/tls/ws', {
      https: {
        ...tls.https,
        handshakeTimeout: 60_000
      }
    }))
    let closed = false
    socket.on('close', () => { closed = true })

    try {
      // the first byte of a TLS handshake record
      socket.write(Uint8Array.from([0x16]))
      await delay(inboundHandshakeTimeout * 3)

      expect(closed).to.be.false()
    } finally {
      socket.destroy()
    }
  })

  it('does not time out inbound sockets that were reset before they were accepted', async () => {
    const port = await listen('/ip4/127.0.0.1/tcp/0/ws')

    await Promise.all(Array.from({ length: 20 }, async () => {
      const socket = await connect(port)
      socket.resetAndDestroy()
    }))

    await delay(inboundHandshakeTimeout * 3)

    expect(handshakeTimeouts()).to.equal(0)
  })

  it('closes inbound sockets that have not sent any data when the listener closes', async () => {
    const socket = await connect(await listen('/ip4/127.0.0.1/tcp/0/ws', {
      inboundHandshakeTimeout: 60_000
    }))

    try {
      // @ts-expect-error private field
      const server: net.Server = listener.server
      await pWaitFor(async () => {
        const count = await new Promise<number>((resolve, reject) => {
          server.getConnections((err, count) => { err == null ? resolve(count) : reject(err) })
        })

        return count === 1
      }, { timeout: { milliseconds: 1000, message: 'socket was not accepted' } })

      const closed = pEvent(socket, 'close', { timeout: 1000 })
      const closing = listener?.close()
      listener = undefined

      await closed
      await closing
    } finally {
      socket.destroy()
    }
  })
})

describe('dial', () => {
  let upgrader: StubbedInstance<Upgrader>

  beforeEach(() => {
    upgrader = stubInterface<Upgrader>({
      upgradeInbound: Sinon.stub().resolves(),
      upgradeOutbound: async (maConn) => {
        return stubInterface<Connection>({
          remoteAddr: maConn.remoteAddr
        })
      }
    })
  })

  describe('ip4', () => {
    let ws: Transport
    let listener: Listener
    const ma = multiaddr('/ip4/127.0.0.1/tcp/9091/ws')

    beforeEach(async () => {
      ws = webSockets()({
        events: new TypedEventEmitter(),
        logger: defaultLogger()
      })
      listener = ws.createListener({
        upgrader
      })
      await listener.listen(ma)
    })

    afterEach(async () => {
      await listener.close()
    })

    it('dial', async () => {
      await expect(ws.dial(ma, {
        upgrader,
        signal: AbortSignal.timeout(5_000)
      })).to.eventually.be.ok()
    })

    it('dial with p2p Id', async () => {
      const ma = multiaddr('/ip4/127.0.0.1/tcp/9091/ws/p2p/Qmb6owHp6eaWArVbcJJbQSyifyJBttMMjYV76N2hMbf5Vw')

      await expect(ws.dial(ma, {
        upgrader,
        signal: AbortSignal.timeout(5_000)
      })).to.eventually.be.ok()
    })

    it('dial should throw on immediate abort', async () => {
      const ma = multiaddr('/ip4/127.0.0.1/tcp/0/ws')
      const controller = new AbortController()

      const conn = ws.dial(ma, { signal: controller.signal, upgrader })
      controller.abort()

      await expect(conn).to.eventually.be.rejected()
    })

    it('failed dial rejects with an Error, not a raw ErrorEvent', async () => {
      // find a free port, then close it so the dial is refused
      const server = net.createServer()
      server.listen(0, '127.0.0.1')
      await once(server, 'listening')
      const { port } = server.address() as AddressInfo
      await new Promise<void>(resolve => server.close(() => { resolve() }))

      const ma = multiaddr(`/ip4/127.0.0.1/tcp/${port}/ws`)

      const err = await expect(ws.dial(ma, {
        upgrader,
        signal: AbortSignal.timeout(5_000)
      })).to.eventually.be.rejectedWith(ConnectionFailedError, 'Could not connect')
      expect(err).to.have.property('cause').that.is.an.instanceOf(Event)
    })

    it('should resolve port 0', async () => {
      const ma = multiaddr('/ip4/127.0.0.1/tcp/0/ws')
      const ws = webSockets()({
        events: new TypedEventEmitter(),
        logger: defaultLogger()
      })

      const listener = ws.createListener({ upgrader })

      // Listen on the multiaddr
      await listener.listen(ma)

      const localAddrs = listener.getAddrs()
      expect(localAddrs.length).to.equal(1)

      // Dial to that address
      await ws.dial(localAddrs[0], {
        upgrader,
        signal: AbortSignal.timeout(5_000)
      })

      // Wait for the incoming dial to be handled
      await pWaitFor(() => {
        return upgrader.upgradeInbound.callCount === 1
      })

      // close the listener
      await listener.close()
    })
  })

  describe('ip4 no loopback', () => {
    let ws: Transport
    let listener: Listener
    const ma = multiaddr('/ip4/0.0.0.0/tcp/0/ws')

    beforeEach(async () => {
      ws = webSockets()({
        events: new TypedEventEmitter(),
        logger: defaultLogger()
      })
      listener = ws.createListener({
        upgrader
      })
      await listener.listen(ma)
    })

    afterEach(async () => {
      await listener.close()
    })

    it('dial', async () => {
      const addrs = listener.getAddrs().filter((ma) => {
        const { host } = getNetConfig(ma)

        return !isLoopbackAddr(host)
      })

      if (addrs.length === 0) {
        return
      }

      // Dial first no loopback address
      await expect(ws.dial(addrs[0], {
        upgrader,
        signal: AbortSignal.timeout(5_000)
      }))
        .to.eventually.be.ok()
    })
  })

  describe('ip4 with wss', () => {
    let ws: Transport
    let listener: Listener
    const ma = multiaddr('/ip4/127.0.0.1/tcp/37284/tls/ws')

    beforeEach(async () => {
      ws = webSockets({
        https: {
          cert: fs.readFileSync('./test/fixtures/certificate.pem'),
          key: fs.readFileSync('./test/fixtures/key.pem')
        }
      })({
        events: new TypedEventEmitter(),
        logger: defaultLogger()
      })
      listener = ws.createListener({
        upgrader
      })
      await listener.listen(ma)
    })

    afterEach(async () => {
      await listener.close()
    })

    it('should listen on wss address', () => {
      const addrs = listener.getAddrs()

      expect(addrs).to.have.lengthOf(1)
      expect(ma.equals(addrs[0])).to.eql(true)
    })

    it('dial ip4', async () => {
      await expect(ws.dial(ma, {
        upgrader,
        signal: AbortSignal.timeout(5_000)
      }))
        .to.eventually.be.ok()
    })
  })

  describe('ip6', () => {
    let ws: Transport
    let listener: Listener
    const ma = multiaddr('/ip6/::1/tcp/9091/ws')

    beforeEach(async () => {
      ws = webSockets()({
        events: new TypedEventEmitter(),
        logger: defaultLogger()
      })
      listener = ws.createListener({
        upgrader
      })
      await listener.listen(ma)
    })

    afterEach(async () => {
      await listener.close()
    })

    it('dial ip6', async () => {
      await expect(ws.dial(ma, {
        upgrader,
        signal: AbortSignal.timeout(5_000)
      }))
        .to.eventually.be.ok()
    })

    it('dial with p2p Id', async () => {
      const ma = multiaddr('/ip6/::1/tcp/9091/ws/p2p/Qmb6owHp6eaWArVbcJJbQSyifyJBttMMjYV76N2hMbf5Vw')
      await expect(ws.dial(ma, {
        upgrader,
        signal: AbortSignal.timeout(5_000)
      }))
        .to.eventually.be.ok()
    })
  })
})

describe('auto-tls (IPv4)', () => {
  let ws: Transport
  let listener: Listener
  let events: TypedEventEmitter<Libp2pEvents>
  const ma = multiaddr('/ip4/127.0.0.1/tcp/37284/ws')

  beforeEach(async () => {
    events = new TypedEventEmitter()

    const upgrader = stubInterface<Upgrader>({
      upgradeInbound: Sinon.stub().resolves(),
      upgradeOutbound: async () => {
        return stubInterface<Connection>()
      }
    })

    ws = webSockets()({
      events,
      logger: defaultLogger()
    })
    listener = ws.createListener({
      upgrader
    })
    await listener.listen(ma)
  })

  afterEach(async () => {
    await listener.close()
  })

  it('should listen on wss after a certificate is found', async () => {
    const addrs = listener.getAddrs()
    expect(addrs).to.have.lengthOf(1)
    expect(WebSockets.exactMatch(addrs[0])).to.be.true()
    const listeningPromise = pEvent(listener, 'listening')

    events.safeDispatchEvent<TLSCertificate>('certificate:provision', {
      detail: {
        key: fs.readFileSync('./test/fixtures/key.pem', {
          encoding: 'utf-8'
        }),
        cert: fs.readFileSync('./test/fixtures/certificate.pem', {
          encoding: 'utf-8'
        })
      }
    })

    await listeningPromise

    const addrs2 = listener.getAddrs()
    expect(addrs2).to.have.lengthOf(2)
    expect(WebSockets.exactMatch(addrs2[0])).to.be.true()
    expect(WebSocketsSecure.exactMatch(addrs2[1])).to.be.true()

    const wsOptions = getNetConfig(addrs2[0])
    const wssOptions = getNetConfig(addrs2[1])

    expect(wsOptions.host).to.equal(wssOptions.host)
    expect(wsOptions.port).to.equal(wssOptions.port)
  })
})

describe('auto-tls (IPv6)', () => {
  let ws: Transport
  let listener: Listener
  let events: TypedEventEmitter<Libp2pEvents>
  const ma = multiaddr('/ip6/::1/tcp/37284/ws')

  beforeEach(async () => {
    events = new TypedEventEmitter()

    const upgrader = stubInterface<Upgrader>({
      upgradeInbound: Sinon.stub().resolves(),
      upgradeOutbound: async () => {
        return stubInterface<Connection>()
      }
    })

    ws = webSockets()({
      events,
      logger: defaultLogger()
    })
    listener = ws.createListener({
      upgrader
    })
    await listener.listen(ma)
  })

  afterEach(async () => {
    await listener.close()
  })

  it('should listen on wss after a certificate is found', async () => {
    const addrs = listener.getAddrs()
    expect(addrs).to.have.lengthOf(1)
    expect(WebSockets.exactMatch(addrs[0])).to.be.true()
    const listeningPromise = pEvent(listener, 'listening')

    events.safeDispatchEvent<TLSCertificate>('certificate:provision', {
      detail: {
        key: fs.readFileSync('./test/fixtures/key.pem', {
          encoding: 'utf-8'
        }),
        cert: fs.readFileSync('./test/fixtures/certificate.pem', {
          encoding: 'utf-8'
        })
      }
    })

    await listeningPromise

    const addrs2 = listener.getAddrs()
    expect(addrs2).to.have.lengthOf(2)
    expect(WebSockets.exactMatch(addrs2[0])).to.be.true()
    expect(WebSocketsSecure.exactMatch(addrs2[1])).to.be.true()

    const wsOptions = getNetConfig(addrs2[0])
    const wssOptions = getNetConfig(addrs2[1])

    expect(wsOptions.host).to.equal(wssOptions.host)
    expect(wsOptions.port).to.equal(wssOptions.port)
  })
})

describe('metrics', () => {
  const INBOUND_CONNECTIONS = 'libp2p_websockets_inbound_connections_total'
  const cleanup: Array<() => Promise<any> | any> = []
  let calculate: Map<string, () => Record<string, number>>
  let metrics: Metrics
  let ws: Transport

  beforeEach(() => {
    // like `@libp2p/prometheus-metrics`, keep the first group registered under
    // a name and drop the `calculate` function of any later registration
    calculate = new Map()
    metrics = stubInterface<Metrics>()
    ;(metrics.registerMetricGroup as any) = (name: string, opts: { calculate?(): Record<string, number> } = {}): any => {
      if (opts.calculate != null && !calculate.has(name)) {
        calculate.set(name, opts.calculate)
      }

      if (opts.calculate == null) {
        return { update: () => {}, increment: () => {} }
      }
    }
    ;(metrics.registerCounterGroup as any) = () => ({ increment: () => {} })

    ws = webSockets()({
      events: new TypedEventEmitter(),
      logger: defaultLogger(),
      metrics
    })
  })

  afterEach(async () => {
    await Promise.all(cleanup.map(fn => fn()))
    cleanup.length = 0
  })

  async function listen (port: number): Promise<{ listener: Listener, address: string }> {
    const listener = ws.createListener({
      upgrader: stubInterface<Upgrader>({
        upgradeInbound: Sinon.stub().resolves()
      })
    })
    cleanup.push(async () => listener.close())
    await listener.listen(multiaddr(`/ip4/127.0.0.1/tcp/${port}/ws`))

    return { listener, address: `127.0.0.1:${port}` }
  }

  async function connect (address: string): Promise<void> {
    const [host, port] = address.split(':')
    const socket = net.connect({ host, port: Number(port) })
    cleanup.unshift(() => socket.destroy())

    await pEvent(socket, 'connect')

    // the listener tracks the socket once it has seen the first byte
    socket.write('G')
  }

  it('reports inbound connections of every listener', async () => {
    const first = await listen(47391)
    const second = await listen(47392)

    await connect(first.address)
    await connect(second.address)
    await connect(second.address)

    await pWaitFor(() => {
      const counts = calculate.get(INBOUND_CONNECTIONS)?.() ?? {}
      return counts[first.address] === 1 && counts[second.address] === 2
    }, { timeout: 2000 })

    expect(calculate.get(INBOUND_CONNECTIONS)?.()).to.deep.equal({
      [first.address]: 1,
      [second.address]: 2
    })
  })

  it('stops reporting a listener once it is closed', async () => {
    const first = await listen(47391)
    const second = await listen(47392)

    await connect(second.address)
    await first.listener.close()

    await pWaitFor(() => calculate.get(INBOUND_CONNECTIONS)?.()[second.address] === 1, { timeout: 2000 })

    expect(calculate.get(INBOUND_CONNECTIONS)?.()).to.deep.equal({
      [second.address]: 1
    })
  })
})
