import { serviceCapabilities } from '@libp2p/interface'
import { AdaptiveTimeout, byteStream } from '@libp2p/utils'
import { setMaxListeners } from 'main-event'
import type { ComponentLogger, Connection, Logger, Metrics, Startable, Stream } from '@libp2p/interface'
import type { ConnectionManager } from '@libp2p/interface-internal'
import type { AdaptiveTimeoutInit } from '@libp2p/utils'

const DEFAULT_PING_INTERVAL_MS = 10000
const PROTOCOL_VERSION = '1.0.0'
const PROTOCOL_NAME = 'ping'
const PROTOCOL_PREFIX = 'ipfs'
const PING_LENGTH = 32
const DEFAULT_ABORT_CONNECTION_ON_PING_FAILURE = true

export interface ConnectionMonitorInit {
  /**
   * Whether the connection monitor is enabled
   *
   * @default true
   */
  enabled?: boolean

  /**
   * How often to ping remote peers in ms
   *
   * @default 10000
   */
  pingInterval?: number

  /**
   * Timeout settings for how long the ping is allowed to take before the
   * connection will be judged inactive and aborted.
   *
   * The timeout is adaptive to cope with slower networks or nodes that
   * have changing network characteristics, such as mobile.
   */
  pingTimeout?: Omit<AdaptiveTimeoutInit, 'metricsName' | 'metrics'>

  /**
   * If true, any connection that fails the ping will be aborted
   *
   * @default true
   */
  abortConnectionOnPingFailure?: boolean

  /**
   * Override the ping protocol prefix
   *
   * @default 'ipfs'
   */
  protocolPrefix?: string
}

export interface ConnectionMonitorComponents {
  logger: ComponentLogger
  connectionManager: ConnectionManager
  metrics?: Metrics
}

export class ConnectionMonitor implements Startable {
  private readonly protocol: string
  private readonly components: ConnectionMonitorComponents
  private readonly log: Logger
  private heartbeatInterval?: ReturnType<typeof setInterval>
  private readonly pingIntervalMs: number
  private abortController?: AbortController
  private readonly timeout: AdaptiveTimeout
  private readonly abortConnectionOnPingFailure: boolean
  private readonly pinging = new Set<string>()

  constructor (components: ConnectionMonitorComponents, init: ConnectionMonitorInit = {}) {
    this.components = components
    this.protocol = `/${init.protocolPrefix ?? PROTOCOL_PREFIX}/${PROTOCOL_NAME}/${PROTOCOL_VERSION}`

    this.log = components.logger.forComponent('libp2p:connection-monitor')
    this.pingIntervalMs = init.pingInterval ?? DEFAULT_PING_INTERVAL_MS
    this.abortConnectionOnPingFailure = init.abortConnectionOnPingFailure ?? DEFAULT_ABORT_CONNECTION_ON_PING_FAILURE
    this.timeout = new AdaptiveTimeout({
      ...(init.pingTimeout ?? {}),
      metrics: components.metrics,
      metricName: 'libp2p_connection_monitor_ping_time_milliseconds'
    })
  }

  readonly [Symbol.toStringTag] = '@libp2p/connection-monitor'

  readonly [serviceCapabilities]: string[] = [
    '@libp2p/connection-monitor'
  ]

  start (): void {
    this.abortController = new AbortController()
    setMaxListeners(Infinity, this.abortController.signal)

    this.heartbeatInterval = setInterval(() => {
      const connectionsByPeer = new Map<string, Connection[]>()

      for (const conn of this.components.connectionManager.getConnections()) {
        const peerId = conn.remotePeer.toString()
        let connections = connectionsByPeer.get(peerId)

        if (connections == null) {
          connections = []
          connectionsByPeer.set(peerId, connections)
        }

        connections.push(conn)
      }

      // ping the connections to each peer one after the other as the ping spec
      // allows at most one outbound ping stream per peer, but ping different
      // peers concurrently
      for (const [peerId, connections] of connectionsByPeer) {
        // the previous round of pings to this peer has not finished yet
        if (this.pinging.has(peerId)) {
          continue
        }

        this.pinging.add(peerId)

        Promise.resolve().then(async () => {
          for (const conn of connections) {
            if (this.abortController?.signal.aborted === true) {
              return
            }

            await this.pingConnection(conn)
          }
        })
          .catch(err => {
            this.log.error('error during heartbeat - %e', err)
          })
          .finally(() => {
            this.pinging.delete(peerId)
          })
      }
    }, this.pingIntervalMs)
  }

  private async pingConnection (conn: Connection): Promise<void> {
    let start = Date.now()
    const signal = this.timeout.getTimeoutSignal({
      signal: this.abortController?.signal
    })
    let stream: Stream | undefined

    try {
      stream = await conn.newStream(this.protocol, {
        signal,
        runOnLimitedConnection: true
      })
      const bs = byteStream(stream)
      start = Date.now()

      await Promise.all([
        bs.write(crypto.getRandomValues(new Uint8Array(PING_LENGTH)), {
          signal
        }),
        bs.read({
          bytes: PING_LENGTH,
          signal
        })
      ])

      conn.rtt = Date.now() - start

      await stream.close({
        signal
      })
    } catch (err: any) {
      stream?.abort(err)

      if (err.name === 'UnsupportedProtocolError') {
        // protocol was unsupported, but that's ok as it means the remote
        // peer was still alive. We ran multistream-select which means two
        // round trips (e.g. 1x for the mss header, then another for the
        // protocol) so divide the time it took by two
        conn.rtt = (Date.now() - start) / 2
      } else {
        this.log.error('error during heartbeat - %e', err)

        if (this.abortConnectionOnPingFailure) {
          this.log.error('aborting connection due to ping failure')
          conn.abort(err)
        } else {
          this.log('connection ping failed, but not aborting due to abortConnectionOnPingFailure flag')
        }
      }
    } finally {
      this.timeout.cleanUp(signal)
    }
  }

  stop (): void {
    this.abortController?.abort()

    if (this.heartbeatInterval != null) {
      clearInterval(this.heartbeatInterval)
    }
  }
}
