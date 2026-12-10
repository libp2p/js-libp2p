/* eslint-env mocha */
import { sha256 } from '@noble/hashes/sha2.js'
import { ml_dsa44 as mldsa44, ml_dsa65 as mldsa65, ml_dsa87 as mldsa87 } from '@noble/post-quantum/ml-dsa.js'
import { expect } from 'aegir/chai'
import { concat as uint8ArrayConcat } from 'uint8arrays/concat'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { toString as uint8ArrayToString } from 'uint8arrays/to-string'
import * as pb from '../../src/keys/keys.ts'
import { decodeMLDSAPrivateKeyPKCS8, decodeMLDSAPublicKeySPKI, encodeMLDSAPrivateKeyPKCS8, encodeMLDSAPublicKeySPKI } from '../../src/keys/mldsa/der.ts'
import type { MLDSAVariant } from '../../src/keys/mldsa/der.ts'

// Reference values produced by the Go 1.27.3 standard library (crypto/mldsa
// and crypto/x509) from the seed 00 01 .. 1f.
const SEED = Uint8Array.from({ length: 32 }, (_, i) => i)

interface Vector {
  variant: MLDSAVariant
  keygen(seed: Uint8Array): { publicKey: Uint8Array }
  spkiPrefix: string
  spkiLength: number
  pkcs8: string
  peerIdMultihash: string
}

const vectors: Vector[] = [{
  variant: 'MLDSA44',
  keygen: mldsa44.keygen,
  spkiPrefix: '30820532300b06096086480165030403110382052100',
  spkiLength: 1334,
  pkcs8: '3034020100300b060960864801650304031104228020000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f',
  peerIdMultihash: '1220bae485f03d3c63cf83801083fc64e104d732d60e2d08cd6bcb37c48f08c51047'
}, {
  variant: 'MLDSA65',
  keygen: mldsa65.keygen,
  spkiPrefix: '308207b2300b0609608648016503040312038207a100',
  spkiLength: 1974,
  pkcs8: '3034020100300b060960864801650304031204228020000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f',
  peerIdMultihash: '12208c162b337393f7396e0e4a3147737dc11473067f0a78f1b478e784649ed62191'
}, {
  variant: 'MLDSA87',
  keygen: mldsa87.keygen,
  spkiPrefix: '30820a32300b060960864801650304031303820a2100',
  spkiLength: 2614,
  pkcs8: '3034020100300b060960864801650304031304228020000102030405060708090a0b0c0d0e0f101112131415161718191a1b1c1d1e1f',
  peerIdMultihash: '12200f3b88dfef0921590d40e16fd81c81d35c7cbf9afeca0f3e4e5ce5f6a3e286b0'
}]

const hex = (buf: Uint8Array): string => uint8ArrayToString(buf, 'base16')

describe('ML-DSA DER encodings', () => {
  for (const vector of vectors) {
    describe(vector.variant, () => {
      const publicKey = vector.keygen(SEED).publicKey
      const spki = encodeMLDSAPublicKeySPKI(vector.variant, publicKey)

      it('encodes the public key as the RFC 9881 SubjectPublicKeyInfo', () => {
        expect(spki).to.have.lengthOf(vector.spkiLength)
        expect(hex(spki.subarray(0, 22))).to.equal(vector.spkiPrefix)
        expect(spki.subarray(22)).to.equalBytes(publicKey)
      })

      it('derives the same peer id multihash as the Go standard library', () => {
        const protobuf = pb.PublicKey.encode({ Type: pb.KeyType.PKIX, Data: spki })
        const multihash = uint8ArrayConcat([Uint8Array.from([0x12, 0x20]), sha256(protobuf)])

        expect(hex(multihash)).to.equal(vector.peerIdMultihash)
      })

      it('round trips the public key', () => {
        const decoded = decodeMLDSAPublicKeySPKI(spki)

        expect(decoded.variant).to.equal(vector.variant)
        expect(decoded.key).to.equalBytes(publicKey)
      })

      it('rejects trailing bytes', () => {
        expect(() => decodeMLDSAPublicKeySPKI(uint8ArrayConcat([spki, Uint8Array.from([0])]))).to.throw()
      })

      it('rejects a truncated key', () => {
        expect(() => decodeMLDSAPublicKeySPKI(spki.subarray(0, spki.byteLength - 1))).to.throw()
      })

      it('rejects NULL algorithm parameters', () => {
        // 30 0d 06 09 <oid> 05 00 in place of 30 0b 06 09 <oid>, with the
        // outer length raised by two to stay well formed
        const outerLength = spki.byteLength - 4 + 2
        const withNull = uint8ArrayConcat([
          Uint8Array.from([0x30, 0x82, outerLength >> 8, outerLength & 0xff, 0x30, 0x0d]),
          spki.subarray(6, 17),
          Uint8Array.from([0x05, 0x00]),
          spki.subarray(17)
        ])

        expect(() => decodeMLDSAPublicKeySPKI(withNull)).to.throw()
      })

      it('rejects another algorithm identifier', () => {
        const other = Uint8Array.from(spki)
        other[16] = 0x20

        expect(() => decodeMLDSAPublicKeySPKI(other)).to.throw()
      })

      it('encodes the private key as the seed-only OneAsymmetricKey', () => {
        expect(hex(encodeMLDSAPrivateKeyPKCS8(vector.variant, SEED))).to.equal(vector.pkcs8)
      })

      it('round trips the private key seed', () => {
        const decoded = decodeMLDSAPrivateKeyPKCS8(uint8ArrayFromString(vector.pkcs8, 'base16'))

        expect(decoded.variant).to.equal(vector.variant)
        expect(decoded.seed).to.equalBytes(SEED)
      })
    })
  }

  it('rejects a public key of the wrong length for the variant', () => {
    expect(() => encodeMLDSAPublicKeySPKI('MLDSA65', new Uint8Array(1312))).to.throw()
  })

  it('rejects a seed of the wrong length', () => {
    expect(() => encodeMLDSAPrivateKeyPKCS8('MLDSA65', new Uint8Array(31))).to.throw()
  })

  it('rejects an Ed25519 SubjectPublicKeyInfo', () => {
    const ed25519 = uint8ArrayFromString('302a300506032b6570032100' + '00'.repeat(32), 'base16')

    expect(() => decodeMLDSAPublicKeySPKI(ed25519)).to.throw()
  })
})
