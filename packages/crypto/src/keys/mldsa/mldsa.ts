import { sha256 } from '@noble/hashes/sha2.js'
import { base58btc } from 'multiformats/bases/base58'
import { CID } from 'multiformats/cid'
import { create as createDigest } from 'multiformats/hashes/digest'
import { equals as uint8ArrayEquals } from 'uint8arrays/equals'
import * as pb from '../keys.ts'
import { encodeMLDSAPrivateKeyPKCS8, encodeMLDSAPublicKeySPKI } from './der.ts'
import * as crypto from './index.ts'
import type { MLDSAPublicKey as MLDSAPublicKeyInterface, MLDSAPrivateKey as MLDSAPrivateKeyInterface, MLDSAVariant, AbortOptions } from '@libp2p/interface'
import type { Digest } from 'multiformats/hashes/digest'
import type { Uint8ArrayList } from 'uint8arraylist'

const SHA2_256_CODE = 0x12
const LIBP2P_KEY_CODE = 0x72

function rawEquals (a: { raw: Uint8Array }, b?: any): boolean {
  if (b == null || !(b.raw instanceof Uint8Array)) {
    return false
  }

  return uint8ArrayEquals(a.raw, b.raw)
}

export class MLDSAPublicKey implements MLDSAPublicKeyInterface {
  public readonly type = 'MLDSA'
  public readonly variant: MLDSAVariant
  public readonly raw: Uint8Array
  private readonly key: Uint8Array
  private multihash?: Digest<0x12, number>

  /**
   * @param variant - the ML-DSA parameter set
   * @param key - the public key as FIPS 204 encodes it, without a container
   */
  constructor (variant: MLDSAVariant, key: Uint8Array) {
    this.variant = variant
    this.key = key
    this.raw = encodeMLDSAPublicKeySPKI(variant, key)
  }

  toMultihash (): Digest<0x12, number> {
    // an ML-DSA public key is far beyond the 42 byte limit for inlining a key
    // into a peer id, so the peer id is always the hash of the protobuf
    this.multihash ??= createDigest(SHA2_256_CODE, sha256(pb.PublicKey.encode({
      Type: pb.KeyType.PKIX,
      Data: this.raw
    })))

    return this.multihash
  }

  toCID (): CID<unknown, 0x72, 0x12, 1> {
    return CID.createV1(LIBP2P_KEY_CODE, this.toMultihash())
  }

  toString (): string {
    return base58btc.encode(this.toMultihash().bytes).substring(1)
  }

  equals (key?: any): boolean {
    return rawEquals(this, key)
  }

  verify (data: Uint8Array | Uint8ArrayList, sig: Uint8Array, options?: AbortOptions): boolean {
    options?.signal?.throwIfAborted()

    return crypto.verify(this.variant, this.key, sig, data)
  }
}

export class MLDSAPrivateKey implements MLDSAPrivateKeyInterface {
  public readonly type = 'MLDSA'
  public readonly variant: MLDSAVariant
  public readonly raw: Uint8Array
  public readonly publicKey: MLDSAPublicKey
  private readonly seed: Uint8Array

  /**
   * @param variant - the ML-DSA parameter set
   * @param seed - the 32 byte seed the key pair is derived from
   */
  constructor (variant: MLDSAVariant, seed: Uint8Array) {
    this.variant = variant
    this.seed = seed
    this.raw = encodeMLDSAPrivateKeyPKCS8(variant, seed)
    this.publicKey = new MLDSAPublicKey(variant, crypto.publicKeyFromSeed(variant, seed))
  }

  equals (key?: any): boolean {
    return rawEquals(this, key)
  }

  sign (data: Uint8Array | Uint8ArrayList, options?: AbortOptions): Uint8Array {
    options?.signal?.throwIfAborted()

    return crypto.sign(this.variant, this.seed, data)
  }
}
