/* eslint-env mocha */
import { isPrivateKey, isPublicKey } from '@libp2p/interface'
import { expect } from 'aegir/chai'
import { Uint8ArrayList } from 'uint8arraylist'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { generateKeyPair, generateKeyPairFromSeed, privateKeyFromProtobuf, privateKeyFromRaw, privateKeyToProtobuf, publicKeyFromProtobuf, publicKeyFromRaw, publicKeyToProtobuf } from '../../src/keys/index.ts'
import * as pb from '../../src/keys/keys.ts'
import fixture from '../fixtures/go-mldsa65.ts'
import type { MLDSAPrivateKey, MLDSAVariant } from '@libp2p/interface'

const SIZES: Record<MLDSAVariant, { spki: number, signature: number }> = {
  MLDSA44: { spki: 1334, signature: 2420 },
  MLDSA65: { spki: 1974, signature: 3309 },
  MLDSA87: { spki: 2614, signature: 4627 }
}

const PKCS8_SEED_LENGTH = 54

describe('ML-DSA keys', function () {
  this.timeout(20 * 1000)

  for (const variant of Object.keys(SIZES) as MLDSAVariant[]) {
    describe(variant, () => {
      let key: MLDSAPrivateKey
      const data = uint8ArrayFromString('hello world')

      before(async () => {
        key = await generateKeyPair('MLDSA', variant)
      })

      it('generates a key of the requested variant', () => {
        expect(key).to.have.property('type', 'MLDSA')
        expect(key).to.have.property('variant', variant)
        expect(key.publicKey).to.have.property('type', 'MLDSA')
        expect(key.publicKey).to.have.property('variant', variant)
        expect(key.raw).to.have.lengthOf(PKCS8_SEED_LENGTH)
        expect(key.publicKey.raw).to.have.lengthOf(SIZES[variant].spki)
      })

      it('is recognised as a private and a public key', () => {
        expect(isPrivateKey(key)).to.be.true()
        expect(isPublicKey(key.publicKey)).to.be.true()
      })

      it('signs and verifies', async () => {
        const sig = await key.sign(data)

        expect(sig).to.have.lengthOf(SIZES[variant].signature)
        expect(await key.publicKey.verify(data, sig)).to.be.true()
      })

      it('signs and verifies a list', async () => {
        const list = new Uint8ArrayList(uint8ArrayFromString('hello '), uint8ArrayFromString('world'))
        const sig = await key.sign(list)

        expect(await key.publicKey.verify(data, sig)).to.be.true()
        expect(await key.publicKey.verify(list, sig)).to.be.true()
      })

      it('fails to verify other data', async () => {
        const sig = await key.sign(data)

        expect(await key.publicKey.verify(uint8ArrayFromString('hello mars'), sig)).to.be.false()
      })

      it('fails to verify a tampered signature', async () => {
        const sig = Uint8Array.from(await key.sign(data))
        sig[10] ^= 1

        expect(await key.publicKey.verify(data, sig)).to.be.false()
      })

      it('fails to verify a signature of the wrong length', async () => {
        const sig = await key.sign(data)

        expect(await key.publicKey.verify(data, sig.subarray(1))).to.be.false()
        expect(await key.publicKey.verify(data, new Uint8Array(64))).to.be.false()
      })

      it('fails to verify with another key', async () => {
        const other = await generateKeyPair('MLDSA', variant)
        const sig = await key.sign(data)

        expect(await other.publicKey.verify(data, sig)).to.be.false()
      })

      it('round trips the public key through protobuf as a PKIX key', () => {
        const buf = publicKeyToProtobuf(key.publicKey)

        expect(pb.PublicKey.decode(buf)).to.have.property('Type', pb.KeyType.PKIX)
        expect(buf).to.have.lengthOf(SIZES[variant].spki + 5)

        const decoded = publicKeyFromProtobuf(buf)

        expect(decoded).to.have.property('type', 'MLDSA')
        expect(decoded).to.have.property('variant', variant)
        expect(decoded.equals(key.publicKey)).to.be.true()
      })

      it('round trips the private key through protobuf as a PKCS8 key', () => {
        const buf = privateKeyToProtobuf(key)

        expect(pb.PrivateKey.decode(buf)).to.have.property('Type', pb.KeyType.PKCS8)

        const decoded = privateKeyFromProtobuf(buf)

        expect(decoded).to.have.property('type', 'MLDSA')
        expect(decoded.equals(key)).to.be.true()
        expect(decoded.publicKey.equals(key.publicKey)).to.be.true()
      })

      it('round trips through raw bytes', () => {
        expect(publicKeyFromRaw(key.publicKey.raw).equals(key.publicKey)).to.be.true()
        expect(privateKeyFromRaw(key.raw).equals(key)).to.be.true()
      })

      it('has a sha2-256 multihash of the protobuf public key', () => {
        const multihash = key.publicKey.toMultihash()

        expect(multihash).to.have.property('code', 0x12)
        expect(multihash.digest).to.have.lengthOf(32)
        expect(key.publicKey.toCID().multihash.bytes).to.equalBytes(multihash.bytes)
      })

      it('is not equal to another key', async () => {
        const other = await generateKeyPair('MLDSA', variant)

        expect(key.equals(other)).to.be.false()
        expect(key.publicKey.equals(other.publicKey)).to.be.false()
      })
    })
  }

  it('generates ML-DSA-65 keys by default', async () => {
    const key = await generateKeyPair('MLDSA')

    expect(key).to.have.property('variant', 'MLDSA65')
  })

  it('rejects an unknown variant', async () => {
    // @ts-expect-error not a variant
    await expect(generateKeyPair('MLDSA', 'MLDSA99')).to.eventually.be.rejected()
  })

  it('generates the same key from the same seed', async () => {
    const a = await generateKeyPairFromSeed('MLDSA', fixture.seed)
    const b = await generateKeyPairFromSeed('MLDSA', fixture.seed)

    expect(a.equals(b)).to.be.true()
    expect(a).to.have.property('variant', 'MLDSA65')
  })

  it('rejects a seed of the wrong length', async () => {
    await expect(generateKeyPairFromSeed('MLDSA', new Uint8Array(31))).to.eventually.be.rejected()
  })

  it('rejects a PKIX key that is not ML-DSA', () => {
    const ed25519 = uint8ArrayFromString('302a300506032b6570032100' + '00'.repeat(32), 'base16')
    const buf = pb.PublicKey.encode({ Type: pb.KeyType.PKIX, Data: ed25519 })

    expect(() => publicKeyFromProtobuf(buf)).to.throw()
  })

  it('rejects a PKCS8 key in the public key message', async () => {
    const key = await generateKeyPair('MLDSA')
    const buf = pb.PublicKey.encode({ Type: pb.KeyType.PKCS8, Data: key.raw })

    expect(() => publicKeyFromProtobuf(buf)).to.throw()
  })

  it('rejects a PKIX key in the private key message', async () => {
    const key = await generateKeyPair('MLDSA')
    const buf = pb.PrivateKey.encode({ Type: pb.KeyType.PKIX, Data: key.publicKey.raw })

    expect(() => privateKeyFromProtobuf(buf)).to.throw()
  })

  describe('go interop', () => {
    it('derives the peer id multihash the Go standard library derives', async () => {
      const key = await generateKeyPairFromSeed('MLDSA', fixture.seed)

      expect(key.publicKey.toMultihash().bytes).to.equalBytes(fixture.peerIdMultihash)
    })

    it('verifies a signature made by the Go standard library', async () => {
      const key = await generateKeyPairFromSeed('MLDSA', fixture.seed)

      expect(await key.publicKey.verify(fixture.message, fixture.signature)).to.be.true()
    })
  })
})
