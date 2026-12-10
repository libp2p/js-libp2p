import { decodeMLDSAPrivateKeyPKCS8, decodeMLDSAPublicKeySPKI } from './der.ts'
import * as crypto from './index.ts'
import { MLDSAPrivateKey as MLDSAPrivateKeyClass, MLDSAPublicKey as MLDSAPublicKeyClass } from './mldsa.ts'
import type { MLDSAPrivateKey, MLDSAPublicKey, MLDSAVariant } from '@libp2p/interface'

/**
 * Create a public key from a DER-encoded SubjectPublicKeyInfo
 */
export function unmarshalMLDSAPublicKey (bytes: Uint8Array): MLDSAPublicKey {
  const { variant, key } = decodeMLDSAPublicKeySPKI(bytes)

  return new MLDSAPublicKeyClass(variant, key)
}

/**
 * Create a private key from a DER-encoded OneAsymmetricKey
 */
export function unmarshalMLDSAPrivateKey (bytes: Uint8Array): MLDSAPrivateKey {
  const { variant, seed } = decodeMLDSAPrivateKeyPKCS8(bytes)

  return new MLDSAPrivateKeyClass(variant, seed)
}

export async function generateMLDSAKeyPair (variant: MLDSAVariant = crypto.DEFAULT_MLDSA_VARIANT): Promise<MLDSAPrivateKey> {
  return new MLDSAPrivateKeyClass(variant, crypto.generateSeed())
}

export async function generateMLDSAKeyPairFromSeed (seed: Uint8Array, variant: MLDSAVariant = crypto.DEFAULT_MLDSA_VARIANT): Promise<MLDSAPrivateKey> {
  // copy the seed so later changes to the caller's buffer do not reach the key
  return new MLDSAPrivateKeyClass(variant, Uint8Array.from(seed ?? []))
}
