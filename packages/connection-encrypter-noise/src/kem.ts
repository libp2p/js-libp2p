import { ml_kem768 as nobleMlKem768 } from '@noble/post-quantum/ml-kem.js'

/**
 * Key Encapsulation Mechanism (KEM) interface for the Noise HFS hybrid handshake.
 *
 * KEM is fundamentally asymmetric: encapsulate() runs at the sender, decapsulate()
 * runs at the receiver. This is why a KEM cannot be expressed through the symmetric
 * ICrypto.dh(keypair, publicKey) interface: dh() works identically for both parties,
 * but encap/decap are different operations called by different parties.
 *
 * In the XXhfs pattern:
 * - Initiator: calls generateKemKeyPair() and sends publicKey as the e1 token in message A
 * - Responder: calls encapsulate(re1) and sends cipherText as the ekem1 token in message B
 * - Initiator: calls decapsulate(cipherText, e1.secretKey) to recover sharedSecret
 * - Both: call MixKey(sharedSecret), so quantum-safe key material enters ck
 */

export interface KemKeyPair {
  /** KEM encapsulation (public) key: 1184 bytes for ML-KEM-768 */
  publicKey: Uint8Array
  /**
   * KEM decapsulation (secret) key: 2400 bytes for ML-KEM-768.
   * Named secretKey (not privateKey) to distinguish it from an X25519 KeyPair.
   */
  secretKey: Uint8Array
}

export interface KemEncapsulateResult {
  /** Ciphertext to transmit to the holder of the decapsulation key (1088 bytes for ML-KEM-768) */
  cipherText: Uint8Array
  /** Shared secret: 32 bytes, derivable only by the holder of the matching secretKey */
  sharedSecret: Uint8Array
}

/**
 * Key Encapsulation Mechanism backend for Noise HFS.
 *
 * This is an alternative ML-KEM-768 implementation (e.g. a native backend), not a
 * way to choose a different KEM: the sizes are fixed by the protocol and a
 * different KEM is not interoperable with it.
 *
 * Implementations: mlKem768 (ML-KEM-768 via `@noble/post-quantum`)
 */
export interface IKem {
  /** Generate a KEM ephemeral key pair for use as the e1 token */
  generateKemKeyPair(): KemKeyPair

  /**
   * Encapsulate: derive a shared secret and return it with a ciphertext.
   * Called by the party that does NOT own the key pair.
   * Throws on a malformed or wrong-length public key.
   */
  encapsulate(remotePublicKey: Uint8Array): KemEncapsulateResult

  /**
   * Decapsulate: recover the shared secret from a ciphertext using the secret key.
   * Called by the party that owns the key pair.
   * Throws on a malformed or wrong-length ciphertext or secret key.
   * Note: ML-KEM decapsulation never throws on a well-formed but wrong ciphertext or key;
   * it returns a pseudorandom value instead (implicit rejection, per FIPS 203 §6.3,
   * Algorithm 18).
   */
  decapsulate(cipherText: Uint8Array, secretKey: Uint8Array): Uint8Array

  /** Byte length of the encapsulation (public) key */
  readonly PUBKEY_LEN: number
  /** Byte length of the ciphertext produced by encapsulate() */
  readonly CT_LEN: number
}

/** Raw ML-KEM-768 (FIPS 203), delegating to `@noble/post-quantum` */
export const mlKem768: IKem = {
  PUBKEY_LEN: 1184,
  CT_LEN: 1088,

  generateKemKeyPair (): KemKeyPair {
    const { publicKey, secretKey } = nobleMlKem768.keygen()
    return { publicKey, secretKey }
  },

  encapsulate (remotePublicKey: Uint8Array): KemEncapsulateResult {
    const { cipherText, sharedSecret } = nobleMlKem768.encapsulate(remotePublicKey)
    return { cipherText, sharedSecret }
  },

  decapsulate (cipherText: Uint8Array, secretKey: Uint8Array): Uint8Array {
    return nobleMlKem768.decapsulate(cipherText, secretKey)
  }
}
