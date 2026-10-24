import { expect } from 'aegir/chai'
import { stubInterface } from 'sinon-ts'
import { registerMetrics } from '../src/metrics.ts'
import type { Metrics } from '@libp2p/interface'
import type { StubbedInstance } from 'sinon-ts'

describe('registerMetrics', () => {
  let metrics: StubbedInstance<Metrics>

  beforeEach(() => {
    metrics = stubInterface<Metrics>()
  })

  function registeredNames (): string[] {
    return metrics.registerCounter.getCalls().map(call => call.args[0])
  }

  it('uses the classical counter names by default', () => {
    registerMetrics(metrics)

    expect(registeredNames()).to.deep.equal([
      'libp2p_noise_xxhandshake_successes_total',
      'libp2p_noise_xxhandshake_error_total',
      'libp2p_noise_encrypted_packets_total',
      'libp2p_noise_decrypted_packets_total',
      'libp2p_noise_decrypt_errors_total'
    ])
  })

  it('prefixes every counter name with the given prefix', () => {
    registerMetrics(metrics, 'libp2p_noise_hfs')

    expect(registeredNames()).to.deep.equal([
      'libp2p_noise_hfs_xxhandshake_successes_total',
      'libp2p_noise_hfs_xxhandshake_error_total',
      'libp2p_noise_hfs_encrypted_packets_total',
      'libp2p_noise_hfs_decrypted_packets_total',
      'libp2p_noise_hfs_decrypt_errors_total'
    ])
  })
})
