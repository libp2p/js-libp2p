import { generateKeyPair } from '@libp2p/crypto/keys'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import { stubInterface } from 'sinon-ts'
import { Uint8ArrayList } from 'uint8arraylist'
import { webTransport } from '../src/index.ts'
import { webtransportMuxer } from '../src/muxer.ts'
import type { WebTransportComponents } from '../src/index.ts'
import type WebTransport from '../src/webtransport.ts'
import type { MultiaddrConnection, Upgrader } from '@libp2p/interface'

describe('WebTransport Transport', () => {
  let components: WebTransportComponents

  beforeEach(async () => {
    const privateKey = await generateKeyPair('Ed25519')

    components = {
      peerId: peerIdFromPrivateKey(privateKey),
      privateKey,
      logger: defaultLogger(),
      upgrader: stubInterface<Upgrader>()
    }
  })

  it('transport filter filters out invalid dial multiaddrs', async () => {
    const valid = [
      multiaddr('/ip4/1.2.3.4/udp/1234/quic-v1/webtransport/certhash/uEiAUqV7kzvM1wI5DYDc1RbcekYVmXli_Qprlw3IkiEg6tQ/certhash/uEiAUqV7kzvM1wI5DYDc1RbcekYVmXli_Qprlw3IkiEg6tQ/p2p/12D3KooWGDMwwqrpcYKpKCgxuKT2NfqPqa94QnkoBBpqvCaiCzWd')
    ]
    const invalid = [
      multiaddr('/ip4/1.2.3.4/udp/1234/quic-v1/webtransport/certhash/uEiAUqV7kzvM1wI5DYDc1RbcekYVmXli_Qprlw3IkiEg6tQ/certhash/uEiAUqV7kzvM1wI5DYDc1RbcekYVmXli_Qprlw3IkiEg6tQ/p2p/12D3KooWGDMwwqrpcYKpKCgxuKT2NfqPqa94QnkoBBpqvCaiCzWd/p2p-circuit/p2p/12D3KooWGDMwwqrpcYKpKCgxuKT2NfqPqa94QnkoBBpqvCaiCzWd'),
      multiaddr('/ip4/1.2.3.4/udp/1234/webrtc-direct/certhash/uEiAUqV7kzvM1wI5DYDc1RbcekYVmXli_Qprlw3IkiEg6tQ/p2p/12D3KooWGDMwwqrpcYKpKCgxuKT2NfqPqa94QnkoBBpqvCaiCzWd')
    ]

    const t = webTransport()(components)

    expect(t.dialFilter([
      ...valid,
      ...invalid
    ])).to.deep.equal(valid)
  })
})

describe('WebTransportStreamMuxer', () => {
  function createStubWebTransport (closeImpl: () => void = () => {}): {
    wt: WebTransport
    closeCalls: number
  } {
    const state = { closeCalls: 0 }
    const wt = {
      incomingBidirectionalStreams: new ReadableStream<WebTransportBidirectionalStream>({
        start () {}
      }),
      close () {
        state.closeCalls++
        closeImpl()
      },
      async createBidirectionalStream (): Promise<WebTransportBidirectionalStream> {
        throw new Error('Not stubbed')
      },
      closed: new Promise<WebTransportCloseInfo>(() => {}),
      ready: Promise.resolve()
    }

    return {
      wt: wt as unknown as WebTransport,
      get closeCalls () {
        return state.closeCalls
      }
    }
  }

  it('defers webTransport.close() to a microtask in sendReset', async () => {
    const stub = createStubWebTransport()
    const maConn = stubInterface<MultiaddrConnection>({
      log: defaultLogger().forComponent('test')
    })
    const muxer = webtransportMuxer(stub.wt).createStreamMuxer(maConn) as unknown as {
      sendReset (): void
    }

    muxer.sendReset()
    expect(stub.closeCalls).to.equal(0)

    await Promise.resolve()
    expect(stub.closeCalls).to.equal(1)
  })

  it('catches errors thrown by webTransport.close() in sendReset', async () => {
    const stub = createStubWebTransport(() => {
      throw new Error('close failed')
    })
    const maConn = stubInterface<MultiaddrConnection>({
      log: defaultLogger().forComponent('test')
    })
    const muxer = webtransportMuxer(stub.wt).createStreamMuxer(maConn) as unknown as {
      sendReset (): void
    }

    muxer.sendReset()
    expect(stub.closeCalls).to.equal(0)

    await Promise.resolve()
    expect(stub.closeCalls).to.equal(1)
  })

  it('aborts a stream writer synchronously without closing webTransport synchronously', async () => {
    let abortCalled = false
    const stub = createStubWebTransport()
    const writable = new WritableStream<Uint8Array>({
      write () {
        return new Promise<void>(() => {})
      }
    })
    const originalGetWriter = writable.getWriter.bind(writable)
    writable.getWriter = () => {
      const writer = originalGetWriter()
      const originalAbort = writer.abort.bind(writer)
      writer.abort = (reason?: unknown) => {
        abortCalled = true
        return originalAbort(reason)
      }
      return writer
    }
    const wtStream = {
      writable,
      readable: new ReadableStream<Uint8Array>({
        start () {}
      })
    }
    stub.wt.createBidirectionalStream = async () => wtStream

    const maConn = stubInterface<MultiaddrConnection>({
      log: defaultLogger().forComponent('test')
    })
    const muxer = webtransportMuxer(stub.wt).createStreamMuxer(maConn)
    const stream = await muxer.createStream()

    stream.send(new Uint8ArrayList(Uint8Array.from([1])))
    muxer.abort(new Error('abort'))

    expect(abortCalled).to.equal(true)
    expect(stub.closeCalls).to.equal(0)
  })
})
