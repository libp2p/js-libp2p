import { InvalidParametersError } from '@libp2p/interface'
import { concat as uint8ArrayConcat } from 'uint8arrays/concat'
import { equals as uint8ArrayEquals } from 'uint8arrays/equals'
import type { MLDSAVariant } from '@libp2p/interface'

/**
 * DER encodings of ML-DSA keys as defined by RFC 9881.
 *
 * Both encodings are a fixed prefix followed by the key bytes, so they are
 * produced and checked by comparing bytes and not by a general ASN.1 parser.
 * Anything that is not the single canonical encoding is rejected: a peer id is
 * the hash of the encoded public key, so two encodings of one key would be two
 * peer ids.
 */

export type { MLDSAVariant }

export const MLDSA_SEED_LENGTH = 32

interface VariantParameters {
  /**
   * The last byte of the OID 2.16.840.1.101.3.4.3.x
   */
  oidSuffix: number
  publicKeyLength: number
}

const VARIANTS: Record<MLDSAVariant, VariantParameters> = {
  MLDSA44: { oidSuffix: 17, publicKeyLength: 1312 },
  MLDSA65: { oidSuffix: 18, publicKeyLength: 1952 },
  MLDSA87: { oidSuffix: 19, publicKeyLength: 2592 }
}

// SEQUENCE { OBJECT IDENTIFIER 2.16.840.1.101.3.4.3.x } with the parameters
// field absent, as RFC 9881 requires
const ALGORITHM_IDENTIFIER_LENGTH = 13

function algorithmIdentifier (variant: MLDSAVariant): Uint8Array {
  return Uint8Array.from([0x30, 0x0b, 0x06, 0x09, 0x60, 0x86, 0x48, 0x01, 0x65, 0x03, 0x04, 0x03, VARIANTS[variant].oidSuffix])
}

// every ML-DSA public key is between 256 and 65535 bytes long, so both lengths
// in the SubjectPublicKeyInfo take the two byte long form
function spkiPrefix (variant: MLDSAVariant): Uint8Array {
  // the BIT STRING holds one "unused bits" byte followed by the key
  const bitStringLength = VARIANTS[variant].publicKeyLength + 1
  const sequenceLength = ALGORITHM_IDENTIFIER_LENGTH + 4 + bitStringLength

  return uint8ArrayConcat([
    Uint8Array.from([0x30, 0x82, sequenceLength >> 8, sequenceLength & 0xff]),
    algorithmIdentifier(variant),
    Uint8Array.from([0x03, 0x82, bitStringLength >> 8, bitStringLength & 0xff, 0x00])
  ])
}

// OneAsymmetricKey { version 0, algorithm, privateKey OCTET STRING } where the
// OCTET STRING holds the "seed" alternative: [0] IMPLICIT OCTET STRING (32)
function pkcs8SeedPrefix (variant: MLDSAVariant): Uint8Array {
  return uint8ArrayConcat([
    Uint8Array.from([0x30, 0x34, 0x02, 0x01, 0x00]),
    algorithmIdentifier(variant),
    Uint8Array.from([0x04, 0x22, 0x80, 0x20])
  ])
}

const VARIANT_NAMES = Object.keys(VARIANTS) as MLDSAVariant[]
const SPKI_PREFIXES = VARIANT_NAMES.map(variant => ({ variant, prefix: spkiPrefix(variant) }))
const PKCS8_SEED_PREFIXES = VARIANT_NAMES.map(variant => ({ variant, prefix: pkcs8SeedPrefix(variant) }))

function matchPrefix (buf: Uint8Array, candidates: Array<{ variant: MLDSAVariant, prefix: Uint8Array }>, bodyLength: (variant: MLDSAVariant) => number): { variant: MLDSAVariant, body: Uint8Array } | undefined {
  for (const { variant, prefix } of candidates) {
    if (buf.byteLength !== prefix.byteLength + bodyLength(variant)) {
      continue
    }

    if (uint8ArrayEquals(buf.subarray(0, prefix.byteLength), prefix)) {
      return { variant, body: buf.subarray(prefix.byteLength) }
    }
  }
}

/**
 * Returns true if the bytes are the canonical SubjectPublicKeyInfo of an
 * ML-DSA public key
 */
export function isMLDSAPublicKeySPKI (buf: Uint8Array): boolean {
  return matchPrefix(buf, SPKI_PREFIXES, getMLDSAPublicKeyLength) != null
}

/**
 * Returns true if the bytes are a seed-only OneAsymmetricKey of an ML-DSA
 * private key
 */
export function isMLDSAPrivateKeyPKCS8 (buf: Uint8Array): boolean {
  return matchPrefix(buf, PKCS8_SEED_PREFIXES, () => MLDSA_SEED_LENGTH) != null
}

export function getMLDSAPublicKeyLength (variant: MLDSAVariant): number {
  return VARIANTS[variant].publicKeyLength
}

/**
 * Encode a raw ML-DSA public key as a DER SubjectPublicKeyInfo
 */
export function encodeMLDSAPublicKeySPKI (variant: MLDSAVariant, key: Uint8Array): Uint8Array {
  const expected = getMLDSAPublicKeyLength(variant)

  if (key.byteLength !== expected) {
    throw new InvalidParametersError(`${variant} public key must be ${expected} bytes, got ${key.byteLength}`)
  }

  return uint8ArrayConcat([spkiPrefix(variant), key])
}

/**
 * Decode a DER SubjectPublicKeyInfo that holds an ML-DSA public key. Throws
 * unless the input is exactly the canonical RFC 9881 encoding.
 */
export function decodeMLDSAPublicKeySPKI (buf: Uint8Array): { variant: MLDSAVariant, key: Uint8Array } {
  if (!(buf instanceof Uint8Array)) {
    throw new InvalidParametersError('SubjectPublicKeyInfo must be a Uint8Array')
  }

  const match = matchPrefix(buf, SPKI_PREFIXES, getMLDSAPublicKeyLength)

  if (match == null) {
    throw new InvalidParametersError('Not a canonical ML-DSA SubjectPublicKeyInfo')
  }

  return { variant: match.variant, key: match.body }
}

/**
 * Encode an ML-DSA private key seed as a DER OneAsymmetricKey, using the
 * seed-only form
 */
export function encodeMLDSAPrivateKeyPKCS8 (variant: MLDSAVariant, seed: Uint8Array): Uint8Array {
  if (seed.byteLength !== MLDSA_SEED_LENGTH) {
    throw new InvalidParametersError(`ML-DSA seed must be ${MLDSA_SEED_LENGTH} bytes, got ${seed.byteLength}`)
  }

  return uint8ArrayConcat([pkcs8SeedPrefix(variant), seed])
}

/**
 * Decode a DER OneAsymmetricKey that holds an ML-DSA private key.
 *
 * RFC 9881 allows three forms of the private key: the 32 byte seed, the
 * expanded key, or both. Only the seed form is read here.
 */
export function decodeMLDSAPrivateKeyPKCS8 (buf: Uint8Array): { variant: MLDSAVariant, seed: Uint8Array } {
  if (!(buf instanceof Uint8Array)) {
    throw new InvalidParametersError('OneAsymmetricKey must be a Uint8Array')
  }

  const match = matchPrefix(buf, PKCS8_SEED_PREFIXES, () => MLDSA_SEED_LENGTH)

  if (match != null) {
    return { variant: match.variant, seed: match.body }
  }

  // TODO(policy): the expanded-key and "both" forms land here. See the note
  // in FINDINGS.md (F-11) before deciding whether to accept either.
  throw new InvalidParametersError('Not a seed-only ML-DSA OneAsymmetricKey')
}
