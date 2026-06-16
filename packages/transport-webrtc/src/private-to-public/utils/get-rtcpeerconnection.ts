import { InvalidParametersError } from '@libp2p/interface'
import { Crypto } from '@peculiar/webcrypto'
import { nonstandard } from '@webrtc-node/webrtc'
import { DEFAULT_ICE_SERVERS, MAX_MESSAGE_SIZE } from '../../constants.ts'
import { DataChannelMuxerFactory } from '../../muxer.ts'
import { RTCPeerConnection } from '../../webrtc/index.ts'
import { generateTransportCertificate } from './generate-certificates.ts'
import { isIcePwd, isIceUfrag } from './stun.ts'
import type { DataChannelOptions, TransportCertificate } from '../../index.ts'
import type { CounterGroup, Logger } from '@libp2p/interface'
import type { RTCPeerConnection as NodeRTCPeerConnection } from '@webrtc-node/webrtc'

const crypto = new Crypto()

// the nonstandard functions take the class as @webrtc-node/webrtc declares it
function native (peerConnection: globalThis.RTCPeerConnection): NodeRTCPeerConnection {
  return peerConnection as unknown as NodeRTCPeerConnection
}

interface DirectRTCPeerConnectionInit {
  configuration: RTCConfiguration
  ufrag: string
  pwd: string
  certificate: TransportCertificate

  /**
   * Join the UDP mux that is listening on this port
   */
  enableIceUdpMux: boolean
  muxPort?: number
}

export class DirectRTCPeerConnection extends RTCPeerConnection {
  private readonly ufrag: string
  private readonly pwd: string

  constructor (init: DirectRTCPeerConnectionInit) {
    super({
      ...init.configuration,
      certificates: [
        nonstandard.importCertificate({
          certificatePem: init.certificate.pem,
          privateKeyPem: init.certificate.privateKey
        })
      ]
    })

    this.ufrag = init.ufrag
    this.pwd = init.pwd

    nonstandard.configurePeerConnection(native(this), {
      // the noise handshake authenticates the remote fingerprint
      disableFingerprintVerification: true,
      enableIceUdpMux: init.enableIceUdpMux,
      iceUdpMuxPort: init.muxPort,
      maxMessageSize: MAX_MESSAGE_SIZE
    })
  }

  async createOffer (): Promise<globalThis.RTCSessionDescriptionInit | any> {
    // have to set the ICE credentials before creating the offer
    this.setLocalCredentials()

    return super.createOffer()
  }

  async createAnswer (): Promise<globalThis.RTCSessionDescriptionInit | any> {
    // have to set the ICE credentials before creating the answer
    this.setLocalCredentials()

    return super.createAnswer()
  }

  // The ICE credentials have to be set before the description is created. On the
  // server they come from an attacker-controlled STUN username, so reject an
  // invalid value with a recoverable error first. The browser path uses a native
  // RTCPeerConnection and never reaches this class.
  private setLocalCredentials (): void {
    if (this.connectionState !== 'new') {
      return
    }

    if (!isIceUfrag(this.ufrag) || !isIcePwd(this.pwd)) {
      throw new InvalidParametersError('ufrag or pwd is not a valid ICE credential')
    }

    nonstandard.setLocalIceCredentials(native(this), {
      iceUfrag: this.ufrag,
      icePwd: this.pwd
    })
  }

  // RTCPeerConnection does not fire an event when it is closed locally, but the
  // listener relies on one to stop tracking the connection
  close (): void {
    const wasClosed = this.connectionState === 'closed'

    super.close()

    if (!wasClosed) {
      queueMicrotask(() => {
        this.dispatchEvent(new Event('connectionstatechange'))
      })
    }
  }

  remoteFingerprint (): nonstandard.CertificateFingerprint | null {
    return nonstandard.getRemoteFingerprint(native(this))
  }
}

export interface CreateDialerRTCPeerConnectionOptions {
  rtcConfiguration?: RTCConfiguration | (() => RTCConfiguration | Promise<RTCConfiguration>)
  certificate?: TransportCertificate
  events?: CounterGroup
  log?: Logger
  dataChannel?: DataChannelOptions
  maxEarlyStreams?: number
  pwd?: string

  /**
   * The port of the UDP mux that received the STUN binding request. Without it
   * the agent joins the oldest open mux, which may be bound to another address
   * family
   */
  muxPort?: number
}

export async function createDialerRTCPeerConnection (role: 'client', ufrag: string, options?: CreateDialerRTCPeerConnectionOptions): Promise<{ peerConnection: globalThis.RTCPeerConnection, muxerFactory: DataChannelMuxerFactory }>
export async function createDialerRTCPeerConnection (role: 'server', ufrag: string, options?: CreateDialerRTCPeerConnectionOptions): Promise<{ peerConnection: DirectRTCPeerConnection, muxerFactory: DataChannelMuxerFactory }>
export async function createDialerRTCPeerConnection (role: 'client' | 'server', ufrag: string, options: CreateDialerRTCPeerConnectionOptions = {}): Promise<{ peerConnection: globalThis.RTCPeerConnection | DirectRTCPeerConnection, muxerFactory: DataChannelMuxerFactory }> {
  if (options.certificate == null) {
    // ECDSA is preferred over RSA here. From our testing we find that P-256
    // elliptic curve is supported by Pion, webrtc-rs, as well as Chromium
    // (P-228 and P-384 was not supported in Chromium). We use the same hash
    // function as found in the multiaddr if it is supported.
    const keyPair = await crypto.subtle.generateKey({
      name: 'ECDSA',
      namedCurve: 'P-256'
    }, true, ['sign', 'verify'])

    options.certificate = await generateTransportCertificate(keyPair, {
      days: 365
    })
  }

  const rtcConfig = typeof options.rtcConfiguration === 'function' ? await options.rtcConfiguration() : options.rtcConfiguration
  const pwd = options.pwd ?? ufrag

  const peerConnection = new DirectRTCPeerConnection({
    configuration: {
      ...rtcConfig,
      iceServers: rtcConfig?.iceServers ?? DEFAULT_ICE_SERVERS.map(urls => ({ urls }))
    },
    ufrag,
    pwd,
    certificate: options.certificate,
    enableIceUdpMux: role === 'server',
    muxPort: options.muxPort
  })

  const muxerFactory = new DataChannelMuxerFactory({
    peerConnection,
    metrics: options.events,
    log: options.log,
    dataChannelOptions: options.dataChannel,
    maxEarlyStreams: options.maxEarlyStreams
  })

  return {
    peerConnection,
    muxerFactory
  }
}
