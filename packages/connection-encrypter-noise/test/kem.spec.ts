import { expect } from 'aegir/chai'
import { equals as uint8ArrayEquals } from 'uint8arrays/equals'
import { mlKem768 } from '../src/kem.ts'

/**
 * Unit tests for the IKem interface and mlKem768 (ML-KEM-768, FIPS 203).
 *
 * Sizes: publicKey=1184B, secretKey=2400B, cipherText=1088B, sharedSecret=32B
 *
 * ML-KEM decapsulate() never throws on a well-formed but wrong ciphertext or key
 * (implicit rejection, FIPS 203 §6.3, Algorithm 18); it returns a pseudorandom value instead, so the
 * wrong-input tests assert that the secret differs, not that anything throws.
 */
describe('IKem / mlKem768', () => {
  describe('constants', () => {
    it('PUBKEY_LEN is 1184 bytes (encapsulation key)', () => {
      expect(mlKem768.PUBKEY_LEN).to.equal(1184)
    })

    it('CT_LEN is 1088 bytes (ciphertext)', () => {
      expect(mlKem768.CT_LEN).to.equal(1088)
    })
  })

  describe('generateKemKeyPair', () => {
    it('returns keys of the correct lengths', () => {
      const kp = mlKem768.generateKemKeyPair()
      expect(kp.publicKey).to.be.instanceOf(Uint8Array)
      expect(kp.secretKey).to.be.instanceOf(Uint8Array)
      expect(kp.publicKey).to.have.lengthOf(1184)
      expect(kp.secretKey).to.have.lengthOf(2400)
    })

    it('generates different key pairs on each call', () => {
      const kp1 = mlKem768.generateKemKeyPair()
      const kp2 = mlKem768.generateKemKeyPair()
      expect(uint8ArrayEquals(kp1.publicKey, kp2.publicKey)).to.be.false()
      expect(uint8ArrayEquals(kp1.secretKey, kp2.secretKey)).to.be.false()
    })
  })

  describe('encapsulate', () => {
    it('returns a cipherText and sharedSecret of the correct lengths', () => {
      const { publicKey } = mlKem768.generateKemKeyPair()
      const result = mlKem768.encapsulate(publicKey)
      expect(result.cipherText).to.be.instanceOf(Uint8Array)
      expect(result.sharedSecret).to.be.instanceOf(Uint8Array)
      expect(result.cipherText).to.have.lengthOf(1088)
      expect(result.sharedSecret).to.have.lengthOf(32)
    })

    it('produces different ciphertexts for the same key on each call', () => {
      const { publicKey } = mlKem768.generateKemKeyPair()
      const r1 = mlKem768.encapsulate(publicKey)
      const r2 = mlKem768.encapsulate(publicKey)
      expect(uint8ArrayEquals(r1.cipherText, r2.cipherText)).to.be.false()
    })
  })

  describe('encapsulate + decapsulate', () => {
    it('recovers the same shared secret', () => {
      const kp = mlKem768.generateKemKeyPair()
      const { cipherText, sharedSecret } = mlKem768.encapsulate(kp.publicKey)
      const recovered = mlKem768.decapsulate(cipherText, kp.secretKey)
      expect(recovered).to.have.lengthOf(32)
      expect(uint8ArrayEquals(sharedSecret, recovered)).to.be.true()
    })

    it('returns a different shared secret for the wrong secretKey without throwing', () => {
      const kp1 = mlKem768.generateKemKeyPair()
      const kp2 = mlKem768.generateKemKeyPair()
      const { cipherText, sharedSecret } = mlKem768.encapsulate(kp1.publicKey)
      const recovered = mlKem768.decapsulate(cipherText, kp2.secretKey)
      expect(recovered).to.have.lengthOf(32)
      expect(uint8ArrayEquals(sharedSecret, recovered)).to.be.false()
    })

    it('returns a different shared secret for a tampered cipherText without throwing', () => {
      const kp = mlKem768.generateKemKeyPair()
      const { cipherText, sharedSecret } = mlKem768.encapsulate(kp.publicKey)
      const tampered = cipherText.slice()
      tampered[0] ^= 0xff
      const recovered = mlKem768.decapsulate(tampered, kp.secretKey)
      expect(recovered).to.have.lengthOf(32)
      expect(uint8ArrayEquals(sharedSecret, recovered)).to.be.false()
    })
  })
})
