import { InvalidParametersError, serviceCapabilities } from '@libp2p/interface'
import { mlKem768 } from './kem.ts'
import { Noise } from './noise.ts'
import { xxhfsPattern } from './protocol-hfs.ts'
import type { NoiseComponents } from './index.ts'
import type { IKem } from './kem.ts'
import type { NoiseExtensions, NoiseInit } from './noise.ts'
import type { ConnectionEncrypter } from '@libp2p/interface'

const ML_KEM_768_PUBKEY_LEN = 1184
const ML_KEM_768_CT_LEN = 1088

/**
 * Protocol ID from libp2p/specs#727. Provisional until the spec settles it.
 */
export const NOISE_HFS_PROTOCOL_ID = '/noise-mlkem768-hfs/0.2.0'

export interface NoiseHFSInit extends NoiseInit {
  /**
   * An alternative ML-KEM-768 implementation (e.g. a native backend). Defaults to
   * the bundled one. A different KEM is not interoperable with this protocol, so
   * a backend whose key or ciphertext sizes differ from ML-KEM-768 is rejected.
   */
  kem?: IKem
}

/**
 * Post-quantum hybrid connection encrypter running
 * `Noise_XXhfs_25519+MLKEM768_ChaChaPoly_SHA256`
 */
export class NoiseHFS extends Noise {
  constructor (components: NoiseComponents, init: NoiseHFSInit = {}) {
    const kem = init.kem ?? mlKem768

    if (kem.PUBKEY_LEN !== ML_KEM_768_PUBKEY_LEN || kem.CT_LEN !== ML_KEM_768_CT_LEN) {
      throw new InvalidParametersError(`The kem must be ML-KEM-768 (public key ${ML_KEM_768_PUBKEY_LEN} bytes, ciphertext ${ML_KEM_768_CT_LEN} bytes), got ${kem.PUBKEY_LEN} and ${kem.CT_LEN}`)
    }

    super(components, init, {
      protocol: NOISE_HFS_PROTOCOL_ID,
      pattern: xxhfsPattern(kem),
      metricsPrefix: 'libp2p_noise_hfs',
      logName: 'libp2p:noise-hfs'
    })
  }

  override readonly [Symbol.toStringTag]: string = '@libp2p/noise-hfs'

  override readonly [serviceCapabilities]: string[] = [
    '@libp2p/connection-encryption',
    '@libp2p/noise-hfs'
  ]
}

export function noiseHFS (init: NoiseHFSInit = {}): (components: NoiseComponents) => ConnectionEncrypter<NoiseExtensions> {
  return (components: NoiseComponents) => new NoiseHFS(components, init)
}
