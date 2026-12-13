import { createServer, Socket } from 'net'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { defaultLogger } from '@libp2p/logger'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import delay from 'delay'
import { pEvent } from 'p-event'
import Sinon from 'sinon'
import { Uint8ArrayList } from 'uint8arraylist'
import { toMultiaddrConnection } from '../src/socket-to-conn.ts'
import { multiaddrToNetConfig } from '../src/utils.ts'
import type { Multiaddr } from '@multiformats/multiaddr'
import type { Server, ServerOpts, SocketConstructorOpts } from 'node:net'

interface TestOptions {
  server?: ServerOpts
  client?: SocketConstructorOpts
}

interface TestFixture {
  server: Server
  serverSocket: Socket
  clientSocket: Socket
}

async function setup (opts?: TestOptions): Promise<TestFixture> {
  const server = createServer(opts?.server)
  server.listen(0)
  await pEvent(server, 'listening')

  const address = server.address()
  if (address == null || typeof address === 'string') {
    throw new Error('Wrong socket type')
  }

  const client = new Socket(opts?.client)
  client.connect(address.port, address.address)

  const [
    serverSocket
  ] = await Promise.all([
    pEvent<'connection', Socket>(server, 'connection'),
    pEvent(client, 'connect')
  ])

  return {
    server,
    serverSocket,
    clientSocket: client
  }
}

async function setupUnix (): Promise<TestFixture & { listenAddr: Multiaddr, cleanup(): void }> {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'libp2p-tcp-test-'))
  const listenAddr = multiaddr(`/unix/${encodeURIComponent(path.join(dir, 'test.sock'))}`)
  const cleanup = (): void => {
    fs.rmSync(dir, { recursive: true, force: true })
  }

  // on Windows a unix multiaddr binds a named pipe rather than a filesystem
  // path, so go through the same mapping the listener uses
  const config = multiaddrToNetConfig(listenAddr)

  if (!('path' in config) || typeof config.path !== 'string') {
    cleanup()
    throw new Error('Expected a unix socket path')
  }

  try {
    const server = createServer()
    server.listen(config.path)
    await pEvent(server, 'listening', { rejectionEvents: ['error'] })

    const client = new Socket()
    client.connect(config.path)

    const [
      serverSocket
    ] = await Promise.all([
      pEvent<'connection', Socket>(server, 'connection', { rejectionEvents: ['error'] }),
      pEvent(client, 'connect', { rejectionEvents: ['error'] })
    ])

    return {
      server,
      serverSocket,
      clientSocket: client,
      listenAddr,
      cleanup
    }
  } catch (err) {
    cleanup()
    throw err
  }
}

describe('socket-to-conn', () => {
  let server: Server
  let clientSocket: Socket
  let serverSocket: Socket

  afterEach(async () => {
    Sinon.restore()

    if (serverSocket != null) {
      serverSocket.destroy()
    }

    if (clientSocket != null) {
      clientSocket.destroy()
    }

    if (server != null) {
      server.close()
    }
  })

  it('should destroy a socket that is closed by the client', async () => {
    ({ server, clientSocket, serverSocket } = await setup())

    // promise that is resolved when client socket is closed
    const clientClosed = Promise.withResolvers<boolean>()

    // promise that is resolved when client socket errors
    const clientErrored = Promise.withResolvers<Error>()

    // promise that is resolved when our outgoing socket is closed
    const serverClosed = Promise.withResolvers<boolean>()

    // promise that is resolved when our outgoing socket errors
    const serverErrored = Promise.withResolvers<Error>()

    const inboundMaConn = toMultiaddrConnection({
      socket: serverSocket,
      inactivityTimeout: 100,
      direction: 'inbound',
      remoteAddr: multiaddr('/ip4/123.123.123.123/tcp/1234'),
      log: defaultLogger().forComponent('libp2p:test-maconn')
    })
    expect(inboundMaConn.status).to.equal('open')

    clientSocket.once('close', () => {
      clientClosed.resolve(true)
    })
    clientSocket.once('error', err => {
      clientErrored.resolve(err)
    })

    serverSocket.once('close', () => {
      serverClosed.resolve(true)
    })
    serverSocket.once('error', err => {
      serverErrored.resolve(err)
    })

    // send some data between the client and server
    clientSocket.write('hello')
    serverSocket.write('goodbye')

    // close the client for writing
    clientSocket.end()

    // server socket was closed for reading and writing
    await expect(serverClosed.promise).to.eventually.be.true()

    // the remote writable end closing was recorded
    // expect(inboundMaConn).to.have.property('remoteWriteStatus', 'closed')

    // by default our tcp connections are not allowed to be half-open so we
    // should have closed
    expect(inboundMaConn).to.have.property('status', 'closed')

    // server socket is destroyed
    expect(serverSocket.destroyed).to.be.true()
  })

  it('should destroy a socket that is forcibly closed by the client', async () => {
    ({ server, clientSocket, serverSocket } = await setup())

    // promise that is resolved when our outgoing socket is closed
    const serverClosed = Promise.withResolvers<boolean>()

    // promise that is resolved when our outgoing socket errors
    const serverErrored = Promise.withResolvers<any | undefined>()

    const inboundMaConn = toMultiaddrConnection({
      socket: serverSocket,
      inactivityTimeout: 100,
      direction: 'inbound',
      log: defaultLogger().forComponent('libp2p:test-maconn')
    })
    expect(inboundMaConn).to.have.property('status', 'open')

    serverSocket.once('close', () => {
      serverClosed.resolve(true)

      // it's possible for the server socket to close cleanly in response to the
      // client destroy if no data was being sent/read at the time
      serverErrored.resolve(undefined)
    })
    serverSocket.once('error', err => {
      serverErrored.resolve(err)
    })

    // send some data between the client and server
    clientSocket.write('hello')
    serverSocket.write('goodbye')

    // close the client for reading and writing immediately
    clientSocket.destroy()

    const error = await serverErrored.promise

    // if the error occurred, it can be of either type
    if (error != null && (error.name !== 'TimeoutError' && error.code !== 'ECONNRESET')) {
      expect.fail(`Promise rejected with unknown error type - ${error}`)
    }

    // server socket was closed for reading and writing
    await expect(serverClosed.promise).to.eventually.be.true()

    // the connection closing or aborting was recorded
    if (error == null) {
      expect(inboundMaConn).to.have.property('status', 'closed')
    } else {
      expect(inboundMaConn).to.have.property('status', 'aborted')
    }

    // server socket is destroyed
    expect(serverSocket.destroyed).to.be.true()
  })

  it('should destroy a socket that is half-closed by the client', async () => {
    ({ server, clientSocket, serverSocket } = await setup({
      client: {
        allowHalfOpen: true
      }
    }))

    clientSocket.setTimeout(100)

    // promise that is resolved when our outgoing socket is closed
    const serverClosed = Promise.withResolvers<boolean>()

    // promise that is resolved when the incoming socket is closed
    const clientClosed = Promise.withResolvers<boolean>()

    const inboundMaConn = toMultiaddrConnection({
      socket: serverSocket,
      inactivityTimeout: 100,
      direction: 'inbound',
      log: defaultLogger().forComponent('libp2p:test-maconn:inbound')
    })
    expect(inboundMaConn).to.have.property('status', 'open')

    serverSocket.once('close', () => {
      serverClosed.resolve(true)
    })

    clientSocket.once('close', () => {
      clientClosed.resolve(true)
    })
    clientSocket.once('timeout', () => {
      clientSocket.destroy()
    })

    // send some data between the client and server
    clientSocket.write('hello')
    serverSocket.write('goodbye')

    // close the client for writing
    clientSocket.end()

    await Promise.all([
      // server socket was closed for reading and writing
      expect(serverClosed.promise).to.eventually.be.true(),

      // remote socket was closed by server
      expect(clientClosed.promise).to.eventually.be.true()
    ])

    // the connection closing was recorded
    expect(inboundMaConn).to.have.property('status', 'closed')

    // server socket is destroyed
    expect(serverSocket.destroyed).to.be.true()
  })

  it('should destroy a socket after closing', async () => {
    ({ server, clientSocket, serverSocket } = await setup())

    // promise that is resolved when our outgoing socket is closed
    const serverClosed = Promise.withResolvers<boolean>()

    const inboundMaConn = toMultiaddrConnection({
      socket: serverSocket,
      direction: 'inbound',
      log: defaultLogger().forComponent('libp2p:test-maconn:inbound')
    })
    expect(inboundMaConn).to.have.property('status', 'open')

    serverSocket.once('close', () => {
      serverClosed.resolve(true)
    })

    // close the client writable end
    clientSocket.end()

    // send some data between the client and server
    inboundMaConn.send(Uint8Array.from([0, 1, 2, 3]))
    await inboundMaConn.close()

    // server socket should no longer be writable
    expect(serverSocket.writable).to.be.false()

    // server socket was closed for reading and writing
    await expect(serverClosed.promise).to.eventually.be.true()

    // the connection closing was recorded
    expect(inboundMaConn).to.have.property('status', 'closed')

    // server socket is destroyed
    expect(serverSocket.destroyed).to.be.true()
  })

  it('should destroy a socket when containing MultiaddrConnection is closed', async () => {
    ({ server, clientSocket, serverSocket } = await setup())

    // promise that is resolved when our outgoing socket is closed
    const serverClosed = Promise.withResolvers<boolean>()

    const inboundMaConn = toMultiaddrConnection({
      socket: serverSocket,
      direction: 'inbound',
      log: defaultLogger().forComponent('libp2p:test-maconn')
    })
    expect(inboundMaConn).to.have.property('status', 'open')

    clientSocket.once('error', () => {})

    serverSocket.once('close', () => {
      serverClosed.resolve(true)
    })

    // send some data between the client and server
    clientSocket.write('hello')
    serverSocket.write('goodbye')

    // close the client writable end
    clientSocket.end()

    await inboundMaConn.close()

    // server socket was closed for reading and writing
    await expect(serverClosed.promise).to.eventually.be.true()

    // the connection closing was recorded
    expect(inboundMaConn).to.have.property('status', 'closed')

    // server socket is destroyed
    expect(serverSocket.destroyed).to.be.true()
  })

  it('should not close MultiaddrConnection twice', async () => {
    ({ server, clientSocket, serverSocket } = await setup())
    // proxyServerSocket.writableLength returns 100 which cause socket cannot be destroyed immediately
    const proxyServerSocket = new Proxy(serverSocket, {
      get (target, prop, receiver) {
        if (prop === 'writableLength') {
          return 100
        }
        return Reflect.get(target, prop, receiver)
      }
    })

    // promise that is resolved when our outgoing socket is closed
    const serverClosed = Promise.withResolvers<boolean>()

    const inboundMaConn = toMultiaddrConnection({
      socket: proxyServerSocket,
      direction: 'inbound',
      log: defaultLogger().forComponent('libp2p:test-maconn')
    })
    expect(inboundMaConn).to.have.property('status', 'open')

    clientSocket.once('error', () => {})

    serverSocket.once('close', () => {
      serverClosed.resolve(true)
    })

    // send some data between the client and server
    clientSocket.write('hello')
    serverSocket.write('goodbye')

    // close the client writable end
    clientSocket.end()

    // the 2nd and 3rd call should return immediately
    inboundMaConn.close()
    inboundMaConn.close()
    inboundMaConn.close()

    // server socket was closed for reading and writing
    await expect(serverClosed.promise).to.eventually.be.true()

    // the connection closing was recorded
    expect(inboundMaConn).to.have.property('status', 'closed')

    // server socket is destroyed
    expect(serverSocket.destroyed).to.be.true()
  })

  it('should destroy a socket when incoming MultiaddrConnection is closed', async () => {
    ({ server, clientSocket, serverSocket } = await setup({
      server: {
        allowHalfOpen: true
      }
    }))

    // promise that is resolved when our outgoing socket is closed
    const serverClosed = Promise.withResolvers<boolean>()

    const inboundMaConn = toMultiaddrConnection({
      socket: serverSocket,
      direction: 'inbound',
      log: defaultLogger().forComponent('libp2p:test-maconn')
    })
    expect(inboundMaConn).to.have.property('status', 'open')

    clientSocket.once('error', () => {})

    serverSocket.once('close', () => {
      serverClosed.resolve(true)
    })

    // send some data between the client and server
    clientSocket.write('hello')
    serverSocket.write('goodbye')

    // close the client writable end
    clientSocket.end()

    await inboundMaConn.close()

    // server socket was closed for reading and writing
    await expect(serverClosed.promise).to.eventually.be.true()

    // the connection closing was recorded
    expect(inboundMaConn).to.have.property('status', 'closed')

    // server socket is destroyed
    expect(serverSocket.destroyed).to.be.true()
  })

  it('should destroy a socket when incoming MultiaddrConnection is aborted but remote keeps sending data', async () => {
    ({ server, clientSocket, serverSocket } = await setup({
      server: {
        allowHalfOpen: true
      }
    }))

    // promise that is resolved when our outgoing socket is closed
    const serverClosed = Promise.withResolvers<boolean>()

    const inboundMaConn = toMultiaddrConnection({
      socket: serverSocket,
      inactivityTimeout: 500,
      direction: 'inbound',
      log: defaultLogger().forComponent('libp2p:test-maconn')
    })
    expect(inboundMaConn).to.have.property('status', 'open')

    clientSocket.once('error', () => {})

    serverSocket.once('close', () => {
      serverClosed.resolve(true)
    })

    // send some data between the client and server
    clientSocket.write('hello')
    serverSocket.write('goodbye')

    const interval = setInterval(() => {
      clientSocket.write(`some data ${Date.now()}`)
    }, 10)

    // ensure the sockets are open fully
    await delay(1_000)

    inboundMaConn.abort(new Error('Not interested'))

    // server socket was closed for reading and writing
    await expect(serverClosed.promise).to.eventually.be.true()

    // the connection closing was recorded
    expect(inboundMaConn).to.have.property('status', 'aborted')

    // server socket is destroyed
    expect(serverSocket.destroyed).to.be.true()

    clearInterval(interval)
  })

  it('should destroy a socket by inactivity timeout', async () => {
    ({ server, clientSocket, serverSocket } = await setup())

    // promise that is resolved when our outgoing socket is closed
    const serverClosed = Promise.withResolvers<boolean>()

    // promise that resolves when reading from the outgoing socket times out
    const serverTimedOut = Promise.withResolvers<boolean>()

    const clientError = Promise.withResolvers<any>()

    const inboundMaConn = toMultiaddrConnection({
      socket: serverSocket,
      inactivityTimeout: 100,
      direction: 'inbound',
      log: defaultLogger().forComponent('libp2p:test-maconn')
    })
    expect(inboundMaConn).to.have.property('status', 'open')

    clientSocket.once('error', (err) => {
      clientError.resolve(err)
    })

    serverSocket.once('close', () => {
      serverClosed.resolve(true)
    })
    serverSocket.once('timeout', () => {
      serverTimedOut.resolve(true)
    })

    // send some data between the client and server
    clientSocket.write('hello')
    serverSocket.write('goodbye')

    // ...send no more data

    // wait for server to time out socket
    await Promise.all([
      // server socket timed out reading from the client
      expect(serverTimedOut.promise).to.eventually.be.true(),

      // server socket was closed for reading and writing
      expect(serverClosed.promise).to.eventually.be.true()
    ])

    const err = await clientError.promise

    // can be either error depending on platform and timing
    if (err.code !== 'ECONNRESET' && err.code !== 'EPIPE') {
      expect.fail('client connection did not close abruptly')
    }

    // server socket should no longer be writable
    expect(serverSocket.writable).to.be.false()

    // server socket is destroyed
    expect(serverSocket.destroyed).to.be.true()
  })

  it('should destroy a unix socket when the MultiaddrConnection is aborted', async () => {
    let listenAddr: Multiaddr
    let cleanup: () => void
    ({ server, clientSocket, serverSocket, listenAddr, cleanup } = await setupUnix())

    try {
      // the shape the listener creates
      const maConn = toMultiaddrConnection({
        socket: serverSocket,
        direction: 'inbound',
        localAddr: listenAddr,
        log: defaultLogger().forComponent('libp2p:test-maconn')
      })

      const socketClosed = pEvent(serverSocket, 'close', {
        signal: AbortSignal.timeout(2_000)
      })

      maConn.abort(new Error('Oh no!'))

      // resetAndDestroy() would throw ERR_INVALID_HANDLE_TYPE on the Pipe
      // handle and abort() would swallow it, leaving the socket open
      expect(serverSocket.destroyed).to.be.true()

      await socketClosed
    } finally {
      cleanup()
    }
  })

  it('should destroy an outbound unix socket when the MultiaddrConnection is aborted', async () => {
    let listenAddr: Multiaddr
    let cleanup: () => void
    ({ server, clientSocket, serverSocket, listenAddr, cleanup } = await setupUnix())

    try {
      // the shape the dialler creates - remoteAddr is passed directly instead
      // of being derived from localAddr, which is the other half of the
      // Unix.matches() discriminator
      const maConn = toMultiaddrConnection({
        socket: clientSocket,
        direction: 'outbound',
        remoteAddr: listenAddr,
        log: defaultLogger().forComponent('libp2p:test-maconn')
      })

      const socketClosed = pEvent(clientSocket, 'close', {
        signal: AbortSignal.timeout(2_000)
      })

      maConn.abort(new Error('Oh no!'))

      expect(clientSocket.destroyed).to.be.true()

      await socketClosed
    } finally {
      cleanup()
    }
  })

  it('should close the socket when a reset races graceful shutdown', async () => {
    ({ server, clientSocket, serverSocket } = await setup())

    clientSocket.once('error', () => {})

    // resetting a socket whose shutdown is already in flight fails with EINVAL
    const socketErrors: Error[] = []
    serverSocket.on('error', err => {
      socketErrors.push(err)
    })

    const resetSpy = Sinon.spy(serverSocket, 'resetAndDestroy')

    const inboundMaConn = toMultiaddrConnection({
      socket: serverSocket,
      direction: 'inbound',
      log: defaultLogger().forComponent('libp2p:test-maconn')
    })
    expect(inboundMaConn).to.have.property('status', 'open')

    // resolves only on 'close', so it stays true to the test name even if the
    // socket also errors
    const serverClosed = pEvent(serverSocket, 'close', {
      rejectionEvents: [],
      signal: AbortSignal.timeout(5_000)
    })
    // sinks, so an assertion failing before the awaits below cannot turn these
    // into unhandled rejections. awaiting them still rejects
    serverClosed.catch(() => {})

    // nothing has been written, so close() reaches sendClose() -> destroySoon()
    // synchronously and puts a shutdown request in flight
    const closePromise = inboundMaConn.close()
    closePromise.catch(() => {})
    expect(serverSocket.writableEnded).to.be.true()
    expect(serverSocket.destroyed).to.be.false()

    inboundMaConn.abort(new Error('close timed out'))

    // the guard has to destroy the socket here. waiting only for 'close' would
    // also pass if sendReset() did nothing, because destroySoon() closes the
    // socket a tick later anyway
    expect(resetSpy.called).to.be.false()
    expect(serverSocket.destroyed).to.be.true()

    // must stay above the awaits below, it is the fastest and clearest failure
    expect(socketErrors).to.be.empty()

    // without the guard the socket never emits 'close' and the handle is leaked
    await expect(serverClosed).to.eventually.be.fulfilled()
    await expect(closePromise).to.eventually.be.fulfilled()
  })

  it('should write a multi-chunk send to the socket handle in one call', async () => {
    ({ server, clientSocket, serverSocket } = await setup())

    const maConn = toMultiaddrConnection({
      socket: clientSocket,
      direction: 'outbound',
      log: defaultLogger().forComponent('libp2p:test-maconn')
    })

    // net.Socket passes each _write/_writev call to libuv as one write request
    const writeSpy = Sinon.spy(clientSocket, '_write')
    const writevSpy = Sinon.spy(clientSocket, '_writev')

    // e.g. a Noise frame: a 2-byte length prefix then the ciphertext
    const data = new Uint8ArrayList(
      Uint8Array.from([0, 4]),
      Uint8Array.from([1, 2, 3, 4])
    )

    const received = pEvent<'data', Buffer>(serverSocket, 'data')
    expect(maConn.send(data)).to.be.true()

    expect(writeSpy.callCount).to.equal(0)
    expect(writevSpy.callCount).to.equal(1)
    expect(writevSpy.getCall(0).args[0]).to.have.lengthOf(2)

    expect(await received).to.equalBytes(Uint8Array.from([0, 4, 1, 2, 3, 4]))
  })

  it('should only report backpressure for a multi-chunk send when the socket buffer is full', async () => {
    ({ server, clientSocket, serverSocket } = await setup())

    const maConn = toMultiaddrConnection({
      socket: clientSocket,
      direction: 'outbound',
      log: defaultLogger().forComponent('libp2p:test-maconn')
    })

    const writevSpy = Sinon.spy(clientSocket, '_writev')

    // a frame one byte over the high water mark, like a max size Noise frame
    const data = new Uint8ArrayList(
      Uint8Array.from([1, 2]),
      new Uint8Array(clientSocket.writableHighWaterMark - 1).fill(3)
    )

    const received = new Uint8ArrayList()
    const receivedAll = Promise.withResolvers<void>()
    serverSocket.on('data', buf => {
      received.append(buf)

      if (received.byteLength >= data.byteLength) {
        receivedAll.resolve()
      }
    })

    const canSendMore = maConn.send(data)

    expect(canSendMore).to.equal(clientSocket.writableLength < clientSocket.writableHighWaterMark)
    expect(writevSpy.callCount).to.equal(1)
    expect(writevSpy.getCall(0).args[0]).to.have.lengthOf(2)

    await receivedAll.promise
    expect(received.subarray()).to.equalBytes(data.subarray())
  })

  it('should report backpressure when flushing a multi-chunk send fails', async () => {
    ({ server, clientSocket, serverSocket } = await setup())

    const maConn = toMultiaddrConnection({
      socket: clientSocket,
      direction: 'outbound',
      log: defaultLogger().forComponent('libp2p:test-maconn')
    })

    // fail the flush synchronously, like an EPIPE from the kernel
    Sinon.stub(clientSocket, '_writev').callsFake((chunks, cb) => {
      cb(new Error('write EPIPE'))
    })

    const data = new Uint8ArrayList(
      Uint8Array.from([0, 4]),
      Uint8Array.from([1, 2, 3, 4])
    )

    expect(maConn.send(data)).to.be.false()

    await pEvent(maConn, 'close')
    expect(maConn).to.have.property('status', 'aborted')
  })

  it('should deliver every byte of multi-chunk sends that fill the socket buffer', async () => {
    ({ server, clientSocket, serverSocket } = await setup())

    const maConn = toMultiaddrConnection({
      socket: clientSocket,
      direction: 'outbound',
      log: defaultLogger().forComponent('libp2p:test-maconn')
    })

    const sent = new Uint8ArrayList()
    let i = 0

    const sendFrame = (): boolean => {
      const data = new Uint8ArrayList(
        Uint8Array.from([i % 256, (i + 1) % 256]),
        new Uint8Array(8_192).fill(i % 256)
      )
      sent.append(data)
      i++

      return maConn.send(data)
    }

    // the remote reads nothing until this synchronous loop yields, so the
    // socket fills up. the cap is a safety net for very large kernel buffers
    while (sendFrame()) {
      if (sent.byteLength > 256 * 1024 * 1024) {
        throw new Error('socket never reported backpressure')
      }
    }

    // queue more than the socket holds so sends after a drain stop part way
    // through the write buffer
    const filled = sent.byteLength

    while (sent.byteLength < filled * 3) {
      sendFrame()
    }

    const received = new Uint8ArrayList()
    const receivedAll = Promise.withResolvers<void>()
    serverSocket.on('data', buf => {
      received.append(buf)

      if (received.byteLength >= sent.byteLength) {
        receivedAll.resolve()
      }
    })

    const timeout = setTimeout(() => {
      receivedAll.reject(new Error(`Received ${received.byteLength} of ${sent.byteLength} bytes`))
    }, 10_000)

    try {
      await receivedAll.promise
    } finally {
      clearTimeout(timeout)
    }

    expect(received.subarray()).to.equalBytes(sent.subarray())
  })

  it('should still reset a socket aborted before graceful close starts', async () => {
    ({ server, clientSocket, serverSocket } = await setup())

    clientSocket.once('error', () => {})

    const resetSpy = Sinon.spy(serverSocket, 'resetAndDestroy')

    const inboundMaConn = toMultiaddrConnection({
      socket: serverSocket,
      direction: 'inbound',
      log: defaultLogger().forComponent('libp2p:test-maconn')
    })

    // the writable end is still open, so the reset path must be used
    expect(serverSocket.writableEnded).to.be.false()

    inboundMaConn.abort(new Error('Not interested'))

    // assert the reset landed, not just that the method was reached. abort()
    // swallows a failing resetAndDestroy() and would leave the socket open
    expect(resetSpy).to.have.property('callCount', 1)
    expect(serverSocket.destroyed).to.be.true()
  })
})
