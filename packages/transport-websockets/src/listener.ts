import http from 'node:http'
import https from 'node:https'
import net from 'node:net'
import { getNetConfig, getThinWaistAddresses, ipPortToMultiaddr as toMultiaddr } from '@libp2p/utils'
import { multiaddr } from '@multiformats/multiaddr'
import { WebSockets, WebSocketsSecure } from '@multiformats/multiaddr-matcher'
import { TypedEventEmitter, setMaxListeners } from 'main-event'
import { pEvent } from 'p-event'
import * as ws from 'ws'
import { INBOUND_HANDSHAKE_TIMEOUT, MAX_TIMER_DELAY } from './constants.ts'
import { toWebSocket } from './utils.ts'
import { webSocketToMaConn } from './websocket-to-conn.ts'
import type { ComponentLogger, Logger, Listener, ListenerEvents, CreateListenerOptions, CounterGroup, MetricGroup, Metrics, TLSCertificate, Libp2pEvents, Upgrader, MultiaddrConnection } from '@libp2p/interface'
import type { Multiaddr } from '@multiformats/multiaddr'
import type { TypedEventTarget } from 'main-event'
import type { Server } from 'node:http'
import type { Duplex } from 'node:stream'
import type tls from 'node:tls'

export interface WebSocketListenerComponents {
  logger: ComponentLogger
  events: TypedEventTarget<Libp2pEvents>
  metrics?: Metrics
}

export interface WebSocketListenerInit extends CreateListenerOptions {
  server?: Server
  cert?: string
  key?: string
  http?: http.ServerOptions
  https?: http.ServerOptions
  maxBufferedAmount?: number
  bufferedAmountPollInterval?: number
  inboundHandshakeTimeout?: number
}

export interface WebSocketListenerMetrics {
  status?: MetricGroup
  errors?: CounterGroup
  events?: CounterGroup
}

export class WebSocketListener extends TypedEventEmitter<ListenerEvents> implements Listener {
  private components: WebSocketListenerComponents
  private readonly log: Logger
  private readonly server: net.Server
  private readonly wsServer: ws.WebSocketServer
  private readonly metrics: WebSocketListenerMetrics
  private readonly sockets: Set<net.Socket>
  private readonly handshakeTimeouts: WeakMap<Duplex, ReturnType<typeof setTimeout>>
  private readonly inboundHandshakeTimeout: number
  private readonly upgrader: Upgrader
  private readonly httpOptions?: http.ServerOptions
  private readonly httpsOptions?: https.ServerOptions
  private readonly shutdownController: AbortController
  private http?: http.Server
  private https?: https.Server
  private addr?: string
  private listeningMultiaddr?: Multiaddr
  private maxBufferedAmount?: number
  private bufferedAmountPollInterval?: number

  constructor (components: WebSocketListenerComponents, init: WebSocketListenerInit) {
    super()

    this.components = components
    this.log = components.logger.forComponent('libp2p:websockets:listener')
    this.upgrader = init.upgrader
    this.httpOptions = init.http
    this.httpsOptions = init.https ?? init.http
    this.maxBufferedAmount = init.maxBufferedAmount
    this.bufferedAmountPollInterval = init.bufferedAmountPollInterval
    this.inboundHandshakeTimeout = toTimerDelay(init.inboundHandshakeTimeout ?? INBOUND_HANDSHAKE_TIMEOUT)
    this.sockets = new Set()
    this.handshakeTimeouts = new WeakMap()
    this.shutdownController = new AbortController()
    setMaxListeners(Infinity, this.shutdownController.signal)

    this.wsServer = new ws.WebSocketServer({
      noServer: true
    })
    this.wsServer.addListener('connection', this.onWsServerConnection.bind(this))

    this.metrics = {
      status: components.metrics?.registerMetricGroup('libp2p_websockets_listener_status_info', {
        label: 'address',
        help: 'Current status of the WebSocket listener socket'
      }),
      errors: components.metrics?.registerMetricGroup('libp2p_websockets_listener_errors_total', {
        label: 'address',
        help: 'Total count of WebSocket listener errors by type'
      }),
      events: components.metrics?.registerMetricGroup('libp2p_websockets_listener_events_total', {
        label: 'address',
        help: 'Total count of WebSocket listener events by type'
      })
    }

    // sockets start paused so their first byte can pick the http or https server
    this.server = net.createServer({
      pauseOnConnect: true
    }, (socket) => {
      this.onSocketConnection(socket)
        .catch(err => {
          this.log.error('error handling socket - %e', err)
          socket.destroy()
        })
    })

    components.events.addEventListener('certificate:provision', this.onCertificateProvision.bind(this))
    components.events.addEventListener('certificate:renew', this.onCertificateRenew.bind(this))
  }

  async onSocketConnection (socket: net.Socket): Promise<void> {
    this.metrics.events?.increment({ [`${this.addr} connection`]: true })
    this.trackSocket(socket)
    this.startHandshakeTimeout(socket)

    const buffer = await readFirstByte(socket)

    if (buffer == null) {
      this.log.trace('inbound socket from %s:%s closed without sending any data', socket.remoteAddress, socket.remotePort)
      socket.destroy()
      return
    }

    // a TLS handshake starts with a non-printable byte, an HTTP request with a printable one
    // https://github.com/mscdex/httpolyglot/blob/1c6c4af65f4cf95a32c918d0fdcc532e0c095740/lib/index.js#L92
    const byte = buffer[0]
    const isTls = byte < 32 || byte >= 127
    const server = isTls ? this.https : this.http

    if (server == null) {
      this.log.error('no appropriate listener configured for byte %d', byte)
      socket.destroy()
      return
    }

    if (isTls) {
      // the https server times the TLS handshake, then the TLS socket gets its own timer
      this.stopHandshakeTimeout(socket)
    }

    // put the byte back so the server reads the whole request
    socket.unshift(buffer)

    // the http and https servers never listen themselves, they are handed sockets here
    server.emit('connection', socket)
  }

  /**
   * Tracks the socket so the listener can close it, and counts its events
   */
  private trackSocket (socket: net.Socket): void {
    this.sockets.add(socket)

    socket.on('close', () => {
      this.metrics.events?.increment({ [`${this.addr} close`]: true })
      this.sockets.delete(socket)
    })

    socket.on('error', (err) => {
      this.log.error('socket error - %e', err)
      this.metrics.events?.increment({ [`${this.addr} error`]: true })
      socket.destroy()
    })

    socket.once('timeout', () => {
      this.metrics.events?.increment({ [`${this.addr} timeout`]: true })
    })

    socket.once('end', () => {
      this.metrics.events?.increment({ [`${this.addr} end`]: true })
    })
  }

  /**
   * Destroys the socket unless stopHandshakeTimeout is called in time
   */
  private startHandshakeTimeout (socket: net.Socket): void {
    if (this.inboundHandshakeTimeout === 0) {
      return
    }

    this.handshakeTimeouts.set(socket, setTimeout(() => {
      this.onHandshakeTimeout(socket)
    }, this.inboundHandshakeTimeout))

    socket.once('close', () => {
      this.stopHandshakeTimeout(socket)
    })
  }

  private onHandshakeTimeout (socket: net.Socket): void {
    this.log('closing inbound socket from %s:%s that did not complete the WebSocket handshake within %dms', socket.remoteAddress, socket.remotePort, this.inboundHandshakeTimeout)
    this.metrics.events?.increment({ [`${this.addr} handshake_timeout`]: true })
    socket.destroy()
  }

  private stopHandshakeTimeout (socket: Duplex): void {
    clearTimeout(this.handshakeTimeouts.get(socket))
    this.handshakeTimeouts.delete(socket)
  }

  onWsServerConnection (socket: ws.WebSocket, req: http.IncomingMessage): void {
    let addr: string | ws.AddressInfo | null
    let maConn: MultiaddrConnection | undefined
    socket.binaryType = 'arraybuffer'

    // the WebSocket handshake is complete, the libp2p upgrader takes over from here
    this.stopHandshakeTimeout(req.socket)

    // `ws` emits 'error' when the remote breaks the protocol (e.g. a close frame
    // with a reserved code such as 1006), then closes the socket - without a
    // listener the error is thrown and takes the whole process down
    socket.on('error', (err) => {
      this.log.error('websocket error - %e', err)
      this.metrics.errors?.increment({ [`${this.addr} inbound_websocket_error`]: true })

      // ws only destroys the socket once the remote closes its side or the
      // close timer fires, so abort the connection now
      maConn?.abort(err)
    })

    try {
      addr = this.server.address()

      if (typeof addr === 'string') {
        throw new Error('Cannot listen on unix sockets')
      }

      if (addr == null) {
        throw new Error('Server was closing or not running')
      }
    } catch (err: any) {
      this.log.error('error obtaining remote socket address - %e', err)
      req.destroy(err)
      socket.close()
      return
    }

    try {
      maConn = webSocketToMaConn({
        websocket: toWebSocket(socket),
        remoteAddr: toMultiaddr(req.socket.remoteAddress ?? '0.0.0.0', req.socket.remotePort ?? 0).encapsulate('/ws'),
        metrics: this.metrics?.events,
        metricPrefix: `${this.addr} `,
        direction: 'inbound',
        log: this.components.logger.forComponent('libp2p:websockets:connection'),
        maxBufferedAmount: this.maxBufferedAmount,
        bufferedAmountPollInterval: this.bufferedAmountPollInterval
      })
    } catch (err: any) {
      this.log.error('inbound connection failed - %e', err)
      this.metrics.errors?.increment({ [`${this.addr} inbound_to_connection`]: true })
      socket.close()
      return
    }

    this.log('new inbound connection %s', maConn.remoteAddr)

    this.upgrader.upgradeInbound(maConn, {
      signal: this.shutdownController.signal
    })
      .catch(async err => {
        this.log.error('inbound connection failed to upgrade - %e', err)
        this.metrics.errors?.increment({ [`${this.addr} inbound_upgrade`]: true })

        maConn.close()
      })
  }

  onUpgrade (req: http.IncomingMessage, socket: Duplex, head: Buffer): void {
    this.wsServer.handleUpgrade(req, socket, head, this.onWsServerConnection.bind(this))
  }

  onTLSClientError (err: Error & { code?: string }, socket: tls.TLSSocket): void {
    if (err.code === 'ERR_TLS_HANDSHAKE_TIMEOUT') {
      this.log('closing inbound socket from %s:%s that did not complete the TLS handshake in time', socket.remoteAddress, socket.remotePort)
      this.metrics.events?.increment({ [`${this.addr} handshake_timeout`]: true })
    } else {
      this.log.error('TLS client error - %e', err)
    }

    socket.destroy()
  }

  async listen (ma: Multiaddr): Promise<void> {
    if (WebSockets.exactMatch(ma)) {
      this.http = http.createServer(this.httpOptions ?? {}, this.httpRequestHandler.bind(this))
      this.http.addListener('upgrade', this.onUpgrade.bind(this))
    } else if (WebSocketsSecure.exactMatch(ma)) {
      this.https = this.createHttpsServer(this.httpsOptions)
    }

    const config = getNetConfig(ma)
    this.addr = `${config.host}:${config.port}`

    this.server.listen({
      ...config,
      ipv6Only: config.type === 'ip6'
    })

    await new Promise<void>((resolve, reject) => {
      const onListening = (): void => {
        removeListeners()
        resolve()
      }
      const onError = (err: Error): void => {
        this.metrics.errors?.increment({ [`${this.addr} listen_error`]: true })
        removeListeners()
        reject(err)
      }
      const onDrop = (): void => {
        this.metrics.events?.increment({ [`${this.addr} drop`]: true })
      }
      const removeListeners = (): void => {
        this.server.removeListener('listening', onListening)
        this.server.removeListener('error', onError)
        this.server.removeListener('drop', onDrop)
      }

      this.server.addListener('listening', onListening)
      this.server.addListener('error', onError)
      this.server.addListener('drop', onDrop)
    })

    this.listeningMultiaddr = ma
    this.safeDispatchEvent('listening')
  }

  onCertificateProvision (event: CustomEvent<TLSCertificate>): void {
    if (this.https != null) {
      this.log('auto-tls certificate found but already listening on https')
      return
    }

    this.log('auto-tls certificate found, starting https server')
    this.https = this.createHttpsServer({
      ...this.httpsOptions,
      ...event.detail
    })

    this.safeDispatchEvent('listening')
  }

  onCertificateRenew (event: CustomEvent<TLSCertificate>): void {
    // stop accepting new connections
    this.https?.close()

    this.log('auto-tls certificate renewed, restarting https server')
    this.https = this.createHttpsServer({
      ...this.httpsOptions,
      ...event.detail
    })
  }

  private createHttpsServer (options?: https.ServerOptions): https.Server {
    const server = https.createServer({
      handshakeTimeout: this.inboundHandshakeTimeout,
      ...options
    }, this.httpRequestHandler.bind(this))
    server.prependListener('secureConnection', (socket: tls.TLSSocket) => {
      this.startHandshakeTimeout(socket)
    })
    server.addListener('upgrade', this.onUpgrade.bind(this))
    server.addListener('tlsClientError', this.onTLSClientError.bind(this))

    return server
  }

  async close (): Promise<void> {
    this.server.close()
    this.http?.close()
    this.https?.close()
    this.wsServer.close()

    // close all connections, must be done after closing the server to prevent
    // race conditions where a new connection is accepted while we are closing
    // the existing ones
    this.http?.closeAllConnections()
    this.https?.closeAllConnections()

    ;[...this.sockets].forEach(socket => {
      socket.destroy()
    })

    // abort and in-flight connection upgrades
    this.shutdownController.abort()

    const events = [
      pEvent(this.server, 'close'),
      pEvent(this.wsServer, 'close')
    ]

    if (this.http != null) {
      events.push(pEvent(this.http, 'close'))
    }

    if (this.https != null) {
      events.push(pEvent(this.https, 'close'))
    }

    await Promise.all(events)

    this.safeDispatchEvent('close')
  }

  /**
   * Returns the number of active inbound connections keyed by listen address,
   * for the `libp2p_websockets_inbound_connections_total` metric the transport
   * reports on behalf of all of its listeners
   */
  getConnectionCounts (): Record<string, number> {
    if (this.addr == null) {
      return {}
    }

    return {
      [this.addr]: this.sockets.size
    }
  }

  getAddrs (): Multiaddr[] {
    const address = this.server.address()

    if (address == null) {
      return []
    }

    if (typeof address === 'string') {
      return [multiaddr(`/unix/${encodeURIComponent(address)}/ws`)]
    }

    const multiaddrs: Multiaddr[] = getThinWaistAddresses(this.listeningMultiaddr, address.port)
    const insecureMultiaddrs: Multiaddr[] = []

    if (this.http != null) {
      multiaddrs.forEach(ma => {
        insecureMultiaddrs.push(ma.encapsulate('/ws'))
      })
    }

    const secureMultiaddrs: Multiaddr[] = []

    if (this.https != null) {
      multiaddrs.forEach(ma => {
        secureMultiaddrs.push(ma.encapsulate('/tls/ws'))
      })
    }

    return [
      ...insecureMultiaddrs,
      ...secureMultiaddrs
    ]
  }

  updateAnnounceAddrs (): void {

  }

  private httpRequestHandler (req: http.IncomingMessage, res: http.ServerResponse): void {
    res.writeHead(400)
    res.write('Only WebSocket connections are supported')
    res.end()
  }
}

/**
 * Resolves with the first byte the remote sends, or null if the socket ends,
 * errors or closes before sending any
 */
async function readFirstByte (socket: net.Socket): Promise<Buffer | null> {
  // reading also makes the paused socket start receiving data
  const buffer = socket.read(1)

  if (buffer != null) {
    return buffer
  }

  try {
    await pEvent(socket, 'readable', {
      rejectionEvents: ['error', 'close']
    })
  } catch {
    return null
  }

  // null if the remote ended the socket without sending anything
  return socket.read(1)
}

/**
 * Returns a delay setTimeout can represent, or 0 to disable the timer
 */
function toTimerDelay (ms: number): number {
  if (!Number.isFinite(ms) || ms <= 0) {
    return 0
  }

  return Math.min(ms, MAX_TIMER_DELAY)
}

export function createListener (components: WebSocketListenerComponents, init: WebSocketListenerInit): WebSocketListener {
  return new WebSocketListener(components, init)
}
