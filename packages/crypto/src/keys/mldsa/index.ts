import { InvalidParametersError } from '@libp2p/interface'
import { ml_dsa44, ml_dsa65, ml_dsa87 } from '@noble/post-quantum/ml-dsa.js' // eslint-disable-line camelcase
import { randomBytes } from '@noble/post-quantum/utils.js'
import { MLDSA_SEED_LENGTH } from './der.ts'
import type { MLDSAVariant } from '@libp2p/interface'
import type { Uint8ArrayList } from 'uint8arraylist'

/**
 * ML-DSA primitives. This file is the only place that touches the signature
 * implementation, so a platform backend can replace it without other changes.
 *
 * TODO(pqc): use WebCrypto where the runtime has ML-DSA (recent Node.js 24 and
 * later); no browser has it at the time of writing.
 */

const IMPLEMENTATIONS = {
  MLDSA44: ml_dsa44, // eslint-disable-line camelcase
  MLDSA65: ml_dsa65, // eslint-disable-line camelcase
  MLDSA87: ml_dsa87 // eslint-disable-line camelcase
} as const

export const DEFAULT_MLDSA_VARIANT: MLDSAVariant = 'MLDSA65'

function getImplementation (variant: MLDSAVariant): (typeof IMPLEMENTATIONS)[MLDSAVariant] {
  const implementation = IMPLEMENTATIONS[variant]

  if (implementation == null) {
    throw new InvalidParametersError(`Unsupported ML-DSA variant "${variant}"`)
  }

  return implementation
}

function toBytes (data: Uint8Array | Uint8ArrayList): Uint8Array {
  return data instanceof Uint8Array ? data : data.subarray()
}

export function generateSeed (): Uint8Array {
  return randomBytes(MLDSA_SEED_LENGTH)
}

/**
 * Derive the raw public key from a seed
 */
export function publicKeyFromSeed (variant: MLDSAVariant, seed: Uint8Array): Uint8Array {
  if (!(seed instanceof Uint8Array) || seed.byteLength !== MLDSA_SEED_LENGTH) {
    throw new InvalidParametersError(`ML-DSA seed must be a Uint8Array of ${MLDSA_SEED_LENGTH} bytes`)
  }

  return getImplementation(variant).keygen(seed).publicKey
}

/**
 * Sign the message itself (pure ML-DSA, FIPS 204 section 5.2) with an empty
 * context string. Signing is randomised.
 */
export function sign (variant: MLDSAVariant, seed: Uint8Array, msg: Uint8Array | Uint8ArrayList): Uint8Array {
  const implementation = getImplementation(variant)

  return implementation.sign(toBytes(msg), implementation.keygen(seed).secretKey)
}

export function verify (variant: MLDSAVariant, publicKey: Uint8Array, sig: Uint8Array, msg: Uint8Array | Uint8ArrayList): boolean {
  const implementation = getImplementation(variant)

  // a signature of any other length cannot be valid, and is reported as
  // invalid instead of as an error
  if (!(sig instanceof Uint8Array) || sig.byteLength !== implementation.lengths.signature) {
    return false
  }

  return implementation.verify(sig, toBytes(msg), publicKey)
}
