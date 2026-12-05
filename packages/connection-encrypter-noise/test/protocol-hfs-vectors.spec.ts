/**
 * Test vector verification for Noise_XXhfs_25519+MLKEM768_ChaChaPoly_SHA256.
 *
 * Re-runs the handshake with the seeded keys from the committed vectors and
 * asserts exact equality of messages A, B and C, the final handshake hash and
 * both transport cipher keys. Never regenerate the vectors to make this pass:
 * they pin this implementation to the wire format that was interop-tested
 * across implementations.
 */

import { ml_kem768 as nobleMlKem768 } from '@noble/post-quantum/ml-kem.js'
import { expect } from 'aegir/chai'
import { Uint8ArrayList } from 'uint8arraylist'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { toString as uint8ArrayToString } from 'uint8arrays/to-string'
import { pureJsCrypto } from '../src/crypto/js.ts'
import { wrapCrypto } from '../src/crypto.ts'
import { XXhfsHandshakeState, NOISE_HFS_PROTOCOL_NAME } from '../src/protocol-hfs.ts'
import { ZEROLEN } from '../src/protocol.ts'
import { xxhfsVectors } from './fixtures/xxhfs-vectors.ts'
import type { ICryptoInterface } from '../src/crypto.ts'
import type { IKem, KemKeyPair } from '../src/kem.ts'
import type { KeyPair } from '../src/types.ts'
import type { XXhfsVector } from './fixtures/xxhfs-vectors.ts'

function fromHex (hex: string): Uint8Array {
  return uint8ArrayFromString(hex, 'base16')
}

function toHex (bytes: Uint8Array | Uint8ArrayList): string {
  return uint8ArrayToString(bytes instanceof Uint8ArrayList ? bytes.subarray() : bytes, 'base16')
}

/** A wrapped ICrypto whose generateX25519KeyPair returns a fixed keypair */
function makeSeededCrypto (ephemeral: KeyPair): ReturnType<typeof wrapCrypto> {
  const seeded: ICryptoInterface = {
    ...pureJsCrypto,
    generateX25519KeyPair: () => ephemeral
  }
  return wrapCrypto(seeded)
}

/** An IKem with a fixed KEM keypair and a fixed encapsulation seed */
function makeSeededKem (kemKp: KemKeyPair, encapSeed: Uint8Array): IKem {
  return {
    PUBKEY_LEN: 1184,
    CT_LEN: 1088,
    generateKemKeyPair: () => kemKp,
    encapsulate: (publicKey) => nobleMlKem768.encapsulate(publicKey, encapSeed),
    decapsulate: (cipherText, secretKey) => nobleMlKem768.decapsulate(cipherText, secretKey)
  }
}

interface VectorRun {
  msgA: Uint8Array
  msgB: Uint8Array
  msgC: Uint8Array
  handshakeHash: Uint8Array
  initiatorKeys: [Uint8Array, Uint8Array]
  responderKeys: [Uint8Array, Uint8Array]
}

/** Run both sides of a seeded XXhfs handshake described by a test vector */
function runVectorHandshake (v: XXhfsVector): VectorRun {
  const kemKp: KemKeyPair = { publicKey: fromHex(v.ephemeral_kem_i_public), secretKey: fromHex(v.ephemeral_kem_i_secret) }
  const encapSeed = fromHex(v.encap_seed_hex)

  const initiator = new XXhfsHandshakeState({
    crypto: makeSeededCrypto({ publicKey: fromHex(v.ephemeral_dh_i_public), privateKey: fromHex(v.ephemeral_dh_i_private) }),
    kem: makeSeededKem(kemKp, encapSeed),
    protocolName: NOISE_HFS_PROTOCOL_NAME,
    initiator: true,
    prologue: ZEROLEN,
    s: { publicKey: fromHex(v.static_i_public), privateKey: fromHex(v.static_i_private) }
  })
  // Both sides get the same seeded KEM, each using only its own half: only the
  // initiator calls generateKemKeyPair, and only the responder calls encapsulate
  // (with the fixed seed), so the vector is reproducible.
  const responder = new XXhfsHandshakeState({
    crypto: makeSeededCrypto({ publicKey: fromHex(v.ephemeral_dh_r_public), privateKey: fromHex(v.ephemeral_dh_r_private) }),
    kem: makeSeededKem(kemKp, encapSeed),
    protocolName: NOISE_HFS_PROTOCOL_NAME,
    initiator: false,
    prologue: ZEROLEN,
    s: { publicKey: fromHex(v.static_r_public), privateKey: fromHex(v.static_r_private) }
  })

  const msgA = initiator.writeMessageA(ZEROLEN).subarray()
  responder.readMessageA(new Uint8ArrayList(msgA))

  const msgB = responder.writeMessageB(ZEROLEN).subarray()
  initiator.readMessageB(new Uint8ArrayList(msgB))

  const msgC = initiator.writeMessageC(ZEROLEN).subarray()
  responder.readMessageC(new Uint8ArrayList(msgC))

  const handshakeHash = initiator.ss.h
  const [cs1, cs2] = initiator.ss.split()
  const [rcs1, rcs2] = responder.ss.split()

  return {
    msgA,
    msgB,
    msgC,
    handshakeHash,
    initiatorKeys: [cs1.k!, cs2.k!],
    responderKeys: [rcs1.k!, rcs2.k!]
  }
}

describe('Noise_XXhfs test vectors', () => {
  it(`fixture specifies protocol ${NOISE_HFS_PROTOCOL_NAME}`, () => {
    expect(xxhfsVectors.protocol).to.equal(NOISE_HFS_PROTOCOL_NAME)
  })

  it('fixture contains 5 vectors', () => {
    expect(xxhfsVectors.vectors).to.have.length(5)
  })

  xxhfsVectors.vectors.forEach((v) => {
    describe(`Vector ${v.vector_index}`, () => {
      let result: VectorRun

      before(() => {
        result = runVectorHandshake(v)
      })

      it('message A matches the expected bytes and length', () => {
        expect(toHex(result.msgA)).to.equal(v.msg_a)
        expect(result.msgA).to.have.lengthOf(v.msg_a_bytes)
      })

      it('message B matches the expected bytes and length', () => {
        expect(toHex(result.msgB)).to.equal(v.msg_b)
        expect(result.msgB).to.have.lengthOf(v.msg_b_bytes)
      })

      it('message C matches the expected bytes and length', () => {
        expect(toHex(result.msgC)).to.equal(v.msg_c)
        expect(result.msgC).to.have.lengthOf(v.msg_c_bytes)
      })

      it('final handshake hash matches', () => {
        expect(toHex(result.handshakeHash)).to.equal(v.handshake_hash)
      })

      it('cs1 (initiator to responder) cipher key matches', () => {
        expect(toHex(result.initiatorKeys[0])).to.equal(v.cs1_k)
      })

      it('cs2 (responder to initiator) cipher key matches', () => {
        expect(toHex(result.initiatorKeys[1])).to.equal(v.cs2_k)
      })

      it('both sides converge on the same cipher keys', () => {
        expect(toHex(result.responderKeys[0])).to.equal(v.cs1_k)
        expect(toHex(result.responderKeys[1])).to.equal(v.cs2_k)
      })
    })
  })
})
