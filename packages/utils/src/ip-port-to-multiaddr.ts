import { isIPv4, isIPv6 } from '@chainsafe/is-ip'
import { InvalidParametersError } from '@libp2p/interface'
import { multiaddr } from '@multiformats/multiaddr'
import type { Multiaddr } from '@multiformats/multiaddr'

/**
 * Transform an IP, Port pair into a multiaddr
 */
export function ipPortToMultiaddr (ip: string, port: number | string): Multiaddr {
  if (typeof ip !== 'string') {
    throw new InvalidParametersError(`invalid ip provided: ${ip}`)
  }

  if (typeof port === 'string') {
    port = /^[0-9]+$/.test(port) ? Number(port) : NaN
  }

  if (!Number.isInteger(port) || port < 0 || port > 65535) {
    throw new InvalidParametersError(`invalid port provided: ${port}`)
  }

  if (isIPv4(ip)) {
    return multiaddr(`/ip4/${ip}/tcp/${port}`)
  }

  if (isIPv6(ip)) {
    return multiaddr(`/ip6/${ip}/tcp/${port}`)
  }

  throw new InvalidParametersError(`invalid ip:port for creating a multiaddr: ${ip}:${port}`)
}
