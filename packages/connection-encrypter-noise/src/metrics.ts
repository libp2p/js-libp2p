import type { Counter, Metrics } from '@libp2p/interface'

export type MetricsRegistry = Record<string, Counter>

export function registerMetrics (metrics: Metrics, prefix = 'libp2p_noise'): MetricsRegistry {
  return {
    xxHandshakeSuccesses: metrics.registerCounter(
      `${prefix}_xxhandshake_successes_total`, {
        help: 'Total count of noise xxHandshakes successes_'
      }),

    xxHandshakeErrors: metrics.registerCounter(
      `${prefix}_xxhandshake_error_total`, {
        help: 'Total count of noise xxHandshakes errors'
      }),

    encryptedPackets: metrics.registerCounter(
      `${prefix}_encrypted_packets_total`, {
        help: 'Total count of noise encrypted packets successfully'
      }),

    decryptedPackets: metrics.registerCounter(
      `${prefix}_decrypted_packets_total`, {
        help: 'Total count of noise decrypted packets'
      }),

    decryptErrors: metrics.registerCounter(
      `${prefix}_decrypt_errors_total`, {
        help: 'Total count of noise decrypt errors'
      })
  }
}
