import { generateKeyPair } from '@libp2p/crypto/keys'
import { defaultLogger, logger } from '@libp2p/logger'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { streamPair, pbStream } from '@libp2p/utils'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import delay from 'delay'
import { TypedEventEmitter } from 'main-event'
import { pEvent } from 'p-event'
import pRetry from 'p-retry'
import Sinon from 'sinon'
import { stubInterface } from 'sinon-ts'
import { SIGNALING_PROTOCOL } from '../src/constants.ts'
import { initiateConnection } from '../src/private-to-private/initiate-connection.ts'
import { Message } from '../src/private-to-private/pb/message.ts'
import { handleIncomingStream } from '../src/private-to-private/signaling-stream-handler.ts'
import { WebRTCTransport, splitAddr } from '../src/private-to-private/transport.ts'
import { RTCPeerConnection, RTCSessionDescription } from '../src/webrtc/index.ts'
import type { Logger, Connection, Stream, ComponentLogger, Upgrader, MultiaddrConnection } from '@libp2p/interface'
import type { ConnectionManager, Registrar, TransportManager } from '@libp2p/interface-internal'
import type { Multiaddr } from '@multiformats/multiaddr'
import type { StubbedInstance } from 'sinon-ts'

interface Initiator {
  multiaddr: Multiaddr
  connectionManager: StubbedInstance<ConnectionManager>
  transportManager: StubbedInstance<TransportManager>
  connection: StubbedInstance<Connection>
  stream: Stream
  log: Logger
  logger: ComponentLogger
}

interface Recipient {
  peerConnection: RTCPeerConnection
  connection: StubbedInstance<Connection>
  abortController: AbortController
  signal: AbortSignal
  stream: Stream
  log: Logger
}

interface PrivateToPrivateComponents {
  initiator: Initiator
  recipient: Recipient
}

async function getComponents (): Promise<PrivateToPrivateComponents> {
  const relayPeerId = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
  const initiatorPeerId = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
  const receiverPeerId = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
  const receiverMultiaddr = multiaddr(`/ip4/123.123.123.123/tcp/123/p2p/${relayPeerId}/p2p-circuit/webrtc/p2p/${receiverPeerId}`)
  const [initiatorStream, receiverStream] = await streamPair()

  const recipientAbortController = new AbortController()

  return {
    initiator: {
      multiaddr: receiverMultiaddr,
      connectionManager: stubInterface<ConnectionManager>(),
      transportManager: stubInterface<TransportManager>(),
      connection: stubInterface<Connection>(),
      stream: initiatorStream,
      log: logger('test'),
      logger: defaultLogger()
    },
    recipient: {
      peerConnection: new RTCPeerConnection(),
      connection: stubInterface<Connection>({
        remoteAddr: multiaddr(`/ip4/123.123.123.123/tcp/123/p2p/${relayPeerId}/p2p-circuit/p2p/${initiatorPeerId}`)
      }),
      abortController: recipientAbortController,
      signal: recipientAbortController.signal,
      stream: receiverStream,
      log: logger('test')
    }
  }
}

describe('webrtc basic', () => {
  let initiator: Initiator
  let recipient: Recipient
  let initiatorPeerConnection: RTCPeerConnection

  afterEach(() => {
    Sinon.restore()
    initiatorPeerConnection?.close()
    recipient?.peerConnection?.close()
  })

  it('should connect', async () => {
    ({ initiator, recipient } = await getComponents())

    // no existing connection
    initiator.connectionManager.getConnections.returns([])

    // transport manager dials recipient
    initiator.transportManager.dial.resolves(initiator.connection)

    // signaling stream opens successfully
    initiator.connection.newStream.withArgs(SIGNALING_PROTOCOL).resolves(initiator.stream)

    ;[{ peerConnection: initiatorPeerConnection }] = await expect(
      Promise.all([
        initiateConnection(initiator),
        handleIncomingStream(recipient.stream, recipient.connection, recipient)
      ])
    ).to.eventually.be.fulfilled()

    await pRetry(async () => {
      expect(initiatorPeerConnection.connectionState).eq('connected')
      expect(recipient.peerConnection.connectionState).eq('connected')
    })
  })

  it('should connect when the recipient closes the init channel first', async () => {
    ({ initiator, recipient } = await getComponents())

    // no existing connection
    initiator.connectionManager.getConnections.returns([])

    // transport manager dials recipient
    initiator.transportManager.dial.resolves(initiator.connection)

    // signaling stream opens successfully
    initiator.connection.newStream.withArgs(SIGNALING_PROTOCOL).resolves(initiator.stream)

    // the recipient closes the init channel as soon as it arrives, as its muxer
    // does once the recipient's side is connected
    recipient.peerConnection.ondatachannel = ({ channel }) => {
      if (channel.label === 'init') {
        channel.close()
      }
    }

    // the initiator only sees its peer connection connected once the init
    // channel has closed
    const createDataChannel = RTCPeerConnection.prototype.createDataChannel
    Sinon.stub(RTCPeerConnection.prototype, 'createDataChannel').callsFake(function (this: RTCPeerConnection, label, options) {
      const channel = createDataChannel.call(this, label, options)
      const closed = pEvent(channel, 'close', {
        rejectionEvents: []
      })
      let onConnectionStateChange: ((event: Event) => void) | null = null

      Object.defineProperty(this, 'onconnectionstatechange', {
        configurable: true,
        get: () => null,
        set: (listener: ((event: Event) => void) | null) => {
          onConnectionStateChange = listener
        }
      })

      this.addEventListener('connectionstatechange', (event) => {
        void closed.then(() => onConnectionStateChange?.call(this, event))
      })

      return channel
    })

    ;[{ peerConnection: initiatorPeerConnection }] = await expect(
      Promise.all([
        initiateConnection({
          ...initiator,
          signal: AbortSignal.timeout(5_000)
        }),
        handleIncomingStream(recipient.stream, recipient.connection, recipient)
      ])
    ).to.eventually.be.fulfilled()
  })

  it('should connect when the init channel closes before it opens', async () => {
    ({ initiator, recipient } = await getComponents())

    // no existing connection
    initiator.connectionManager.getConnections.returns([])

    // transport manager dials recipient
    initiator.transportManager.dial.resolves(initiator.connection)

    // signaling stream opens successfully
    initiator.connection.newStream.withArgs(SIGNALING_PROTOCOL).resolves(initiator.stream)

    // the initiator's init channel is still connecting when the peer connection
    // connects, then a remote close arrives and the channel never opens
    class ClosesBeforeOpenChannel extends EventTarget {
      readyState: RTCDataChannelState = 'connecting'
      private closing = false

      addEventListener (type: string, listener: EventListenerOrEventListenerObject | null, options?: AddEventListenerOptions | boolean): void {
        super.addEventListener(type, listener, options)

        if (type === 'open' && !this.closing) {
          this.closing = true

          setTimeout(() => {
            this.readyState = 'closed'
            this.dispatchEvent(new Event('close'))
          })
        }
      }

      close (): void {}
    }

    const createDataChannel = RTCPeerConnection.prototype.createDataChannel
    Sinon.stub(RTCPeerConnection.prototype, 'createDataChannel').callsFake(function (this: RTCPeerConnection, label, options) {
      // keep the real channel so the offer still has a data channel section
      createDataChannel.call(this, label, options)

      return new ClosesBeforeOpenChannel() as unknown as ReturnType<RTCPeerConnection['createDataChannel']>
    })

    ;[{ peerConnection: initiatorPeerConnection }] = await expect(
      Promise.all([
        initiateConnection({
          ...initiator,
          signal: AbortSignal.timeout(5_000)
        }),
        handleIncomingStream(recipient.stream, recipient.connection, recipient)
      ])
    ).to.eventually.be.fulfilled()
  })

  it('should survive aborting during connection', async () => {
    ({ initiator, recipient } = await getComponents())
    const abortController = new AbortController()

    // no existing connection
    initiator.connectionManager.getConnections.returns([])

    // transport manager dials recipient
    initiator.transportManager.dial.resolves(initiator.connection)

    initiator.connection.newStream.callsFake(async () => {
      // the operation is aborted
      abortController.abort(new Error('Oh noes!'))
      // opening the stream takes some time
      await delay(100)
      // signaling stream opens successfully
      return initiator.stream
    })

    await expect(Promise.all([
      initiateConnection({
        ...initiator,
        signal: abortController.signal
      }),
      handleIncomingStream(recipient.stream, recipient.connection, recipient)
    ]))
      .to.eventually.be.rejected.with.property('message').that.matches(/Oh noes!/)
  })
})

describe('webrtc receiver', () => {
  let initiator: Initiator
  let recipient: Recipient

  afterEach(() => {
    recipient?.peerConnection?.close()
  })

  it('should fail receiving on invalid sdp offer', async () => {
    ({ initiator, recipient } = await getComponents())
    const receiverPeerConnectionPromise = handleIncomingStream(recipient.stream, recipient.connection, recipient)
    const stream = pbStream(initiator.stream).pb(Message)

    await stream.write({ type: Message.Type.SDP_OFFER, data: 'bad' })
    await expect(receiverPeerConnectionPromise).to.be.rejectedWith(/Failed to set remoteDescription/)
  })
})

describe('webrtc dialer', () => {
  let initiator: Initiator
  let recipient: Recipient

  afterEach(() => {
    recipient?.peerConnection?.close()
  })

  it('should fail receiving on invalid sdp answer', async () => {
    ({ initiator, recipient } = await getComponents())

    // existing connection already exists
    initiator.connectionManager.getConnections.returns([
      initiator.connection
    ])

    // signaling stream opens successfully
    initiator.connection.newStream.withArgs(SIGNALING_PROTOCOL).resolves(initiator.stream)

    const initiatorPeerConnectionPromise = initiateConnection(initiator)
    const stream = pbStream(recipient.stream).pb(Message)

    const offerMessage = await stream.read()
    expect(offerMessage.type).to.eq(Message.Type.SDP_OFFER)

    await stream.write({ type: Message.Type.SDP_ANSWER, data: 'bad' })
    await expect(initiatorPeerConnectionPromise).to.be.rejectedWith(/Failed to set remoteDescription/)
  })

  it('should fail on receiving a candidate before an answer', async () => {
    ({ initiator, recipient } = await getComponents())

    // existing connection already exists
    initiator.connectionManager.getConnections.returns([
      initiator.connection
    ])

    // signaling stream opens successfully
    initiator.connection.newStream.withArgs(SIGNALING_PROTOCOL).resolves(initiator.stream)

    const initiatorPeerConnectionPromise = initiateConnection(initiator)

    const stream = pbStream(recipient.stream).pb(Message)

    const pc = new RTCPeerConnection()
    pc.onicecandidate = ({ candidate }) => {
      void stream.write({ type: Message.Type.ICE_CANDIDATE, data: JSON.stringify(candidate?.toJSON()) })
    }

    const offerMessage = await stream.read()
    expect(offerMessage.type).to.eq(Message.Type.SDP_OFFER)
    const offer = new RTCSessionDescription({ type: 'offer', sdp: offerMessage.data })
    await pc.setRemoteDescription(offer)

    const answer = await pc.createAnswer()
    await pc.setLocalDescription(answer)

    await expect(initiatorPeerConnectionPromise).to.be.rejectedWith(/Remote should send an SDP answer/)

    pc.close()
  })
})

describe('webrtc shutdown', () => {
  let initiator: Initiator
  let recipient: Recipient
  let maConns: MultiaddrConnection[]

  beforeEach(async () => {
    ({ initiator, recipient } = await getComponents())
    maConns = []

    // no existing connection
    initiator.connectionManager.getConnections.returns([])

    // transport manager dials recipient
    initiator.transportManager.dial.resolves(initiator.connection)

    // signaling stream opens successfully
    initiator.connection.newStream.withArgs(SIGNALING_PROTOCOL).resolves(initiator.stream)
  })

  afterEach(async () => {
    Sinon.restore()
    await Promise.all(maConns.map(async maConn => maConn.close()))
  })

  function createTransport (upgrader: Upgrader): WebRTCTransport {
    return new WebRTCTransport({
      transportManager: initiator.transportManager,
      connectionManager: initiator.connectionManager,
      peerId: Sinon.stub() as any,
      registrar: stubInterface<Registrar>(),
      upgrader,
      logger: defaultLogger(),
      events: new TypedEventEmitter()
    })
  }

  /**
   * Returns a function that counts the abort listeners added to the
   * transport's shutdown signal that have not been removed
   */
  function trackShutdownListeners (transport: WebRTCTransport): () => number {
    const signal: AbortSignal = (transport as any).shutdownController.signal
    const listeners = new Set<unknown>()
    const addEventListener = signal.addEventListener.bind(signal)
    const removeEventListener = signal.removeEventListener.bind(signal)

    Sinon.stub(signal, 'addEventListener').callsFake((type: string, listener: any, options?: any) => {
      if (type === 'abort') {
        listeners.add(listener)
      }

      addEventListener(type, listener, options)
    })
    Sinon.stub(signal, 'removeEventListener').callsFake((type: string, listener: any, options?: any) => {
      if (type === 'abort') {
        listeners.delete(listener)
      }

      removeEventListener(type, listener, options)
    })

    return () => listeners.size
  }

  /**
   * Connects a dialing and a listening transport and returns the
   * multiaddr connections each side upgraded
   */
  async function connect (dialer: WebRTCTransport, dialUpgrader: Upgrader, listener: WebRTCTransport): Promise<{ outbound: MultiaddrConnection, inbound: MultiaddrConnection }> {
    const signal = AbortSignal.timeout(10_000)

    await Promise.all([
      dialer.dial(initiator.multiaddr, {
        upgrader: dialUpgrader,
        signal
      }),
      listener._onProtocol(recipient.stream, recipient.connection, signal)
    ])

    const [outbound, inbound] = maConns

    return { outbound, inbound }
  }

  function upgrader (onUpgrade: (maConn: MultiaddrConnection) => Promise<void> = async () => {}): Upgrader {
    return stubInterface<Upgrader>({
      upgradeOutbound: async (maConn: MultiaddrConnection) => {
        maConns[0] = maConn
        await onUpgrade(maConn)
        return stubInterface<Connection>()
      },
      upgradeInbound: async (maConn: MultiaddrConnection) => {
        maConns[1] = maConn
        await onUpgrade(maConn)
      }
    })
  }

  it('should remove the shutdown listener when a connection closes', async () => {
    const dialer = createTransport(stubInterface<Upgrader>())
    const listener = createTransport(upgrader())
    const dialerListeners = trackShutdownListeners(dialer)
    const listenerListeners = trackShutdownListeners(listener)

    const { outbound, inbound } = await connect(dialer, upgrader(), listener)

    expect(dialerListeners()).to.equal(1)
    expect(listenerListeners()).to.equal(1)

    await outbound.close()
    await inbound.close()

    expect(dialerListeners()).to.equal(0, 'dialer leaked a shutdown listener')
    expect(listenerListeners()).to.equal(0, 'listener leaked a shutdown listener')
  })

  it('should not add a shutdown listener for a connection that closed during the upgrade', async () => {
    // close each side once both have finished signaling, or one side would
    // close the peer connection while the other is still connecting
    let upgrading = 0
    let bothUpgrading: () => void = () => {}
    const upgraded = new Promise<void>(resolve => { bothUpgrading = resolve })
    const closeDuringUpgrade = async (maConn: MultiaddrConnection): Promise<void> => {
      if (++upgrading === 2) {
        bothUpgrading()
      }

      await upgraded
      await maConn.close()
    }

    const dialer = createTransport(stubInterface<Upgrader>())
    const listener = createTransport(upgrader(closeDuringUpgrade))
    const dialerListeners = trackShutdownListeners(dialer)
    const listenerListeners = trackShutdownListeners(listener)

    await connect(dialer, upgrader(closeDuringUpgrade), listener)

    expect(dialerListeners()).to.equal(0, 'dialer leaked a shutdown listener')
    expect(listenerListeners()).to.equal(0, 'listener leaked a shutdown listener')
  })

  it('should close open connections on shutdown', async () => {
    const dialer = createTransport(stubInterface<Upgrader>())
    const listener = createTransport(upgrader())

    const { outbound, inbound } = await connect(dialer, upgrader(), listener)

    expect(outbound.status).to.equal('open')
    expect(inbound.status).to.equal('open')

    await Promise.all([
      pEvent(outbound, 'close'),
      pEvent(inbound, 'close'),
      dialer.createListener({ upgrader: stubInterface<Upgrader>() }).close(),
      listener.createListener({ upgrader: stubInterface<Upgrader>() }).close()
    ])

    expect(outbound.status).to.equal('closed')
    expect(inbound.status).to.equal('closed')
  })
})

describe('webrtc filter', () => {
  it('can filter multiaddrs to dial', async () => {
    const transport = new WebRTCTransport({
      transportManager: stubInterface<TransportManager>(),
      connectionManager: stubInterface<ConnectionManager>(),
      peerId: Sinon.stub() as any,
      registrar: stubInterface<Registrar>(),
      upgrader: stubInterface<Upgrader>(),
      logger: defaultLogger(),
      events: new TypedEventEmitter()
    })

    const valid = [
      multiaddr('/ip4/127.0.0.1/tcp/1234/ws/p2p/12D3KooWFqpHsdZaL4NW6eVE3yjhoSDNv7HJehPZqj17kjKntAh2/p2p-circuit/webrtc/p2p/12D3KooWF2P1k8SVRL1cV1Z9aNM8EVRwbrMESyRf58ceQkaht4AF')
    ]

    expect(transport.dialFilter(valid)).length(1)
  })
})

describe('webrtc splitAddr', () => {
  it('can split a ws relay addr', async () => {
    const ma = multiaddr('/ip4/127.0.0.1/tcp/49173/ws/p2p/12D3KooWFqpHsdZaL4NW6eVE3yjhoSDNv7HJehPZqj17kjKntAh2/p2p-circuit/webrtc/p2p/12D3KooWF2P1k8SVRL1cV1Z9aNM8EVRwbrMESyRf58ceQkaht4AF')

    const { circuitAddress, targetPeer } = splitAddr(ma)

    expect(circuitAddress.toString()).to.eq('/ip4/127.0.0.1/tcp/49173/ws/p2p/12D3KooWFqpHsdZaL4NW6eVE3yjhoSDNv7HJehPZqj17kjKntAh2/p2p-circuit/p2p/12D3KooWF2P1k8SVRL1cV1Z9aNM8EVRwbrMESyRf58ceQkaht4AF')
    expect(targetPeer.toString()).to.eq('12D3KooWF2P1k8SVRL1cV1Z9aNM8EVRwbrMESyRf58ceQkaht4AF')
  })

  it('can split a webrtc-direct relay addr', async () => {
    const ma = multiaddr('/ip4/127.0.0.1/udp/9090/webrtc-direct/certhash/uEiBUr89tH2P9paTCPn-AcfVZcgvIvkwns96t4h55IpxFtA/p2p/12D3KooWB64sJqc3T3VCaubQCrfCvvfummrAA9z1vEXHJT77ZNJh/p2p-circuit/webrtc/p2p/12D3KooWFNBgv86tcpcYUHQz9FWGTrTmpMgr8feZwQXQySVTo3A7')

    const { circuitAddress, targetPeer } = splitAddr(ma)

    expect(circuitAddress.toString()).to.eq('/ip4/127.0.0.1/udp/9090/webrtc-direct/certhash/uEiBUr89tH2P9paTCPn-AcfVZcgvIvkwns96t4h55IpxFtA/p2p/12D3KooWB64sJqc3T3VCaubQCrfCvvfummrAA9z1vEXHJT77ZNJh/p2p-circuit/p2p/12D3KooWFNBgv86tcpcYUHQz9FWGTrTmpMgr8feZwQXQySVTo3A7')
    expect(targetPeer.toString()).to.eq('12D3KooWFNBgv86tcpcYUHQz9FWGTrTmpMgr8feZwQXQySVTo3A7')
  })
})
