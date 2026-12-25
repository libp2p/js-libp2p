/* eslint-env mocha */
import { generateKeyPair, generateKeyPairFromSeed } from '@libp2p/crypto/keys'
import { isPeerId } from '@libp2p/interface'
import { expect } from 'aegir/chai'
import { base36 } from 'multiformats/bases/base36'
import { base58btc } from 'multiformats/bases/base58'
import { peerIdFromCID, peerIdFromMultihash, peerIdFromPrivateKey, peerIdFromPublicKey, peerIdFromString } from '../src/index.ts'
import type { MLDSAPrivateKey, MLDSAVariant, PeerId } from '@libp2p/interface'

// the peer id the Go 1.27.3 standard library derives for the ML-DSA-65 key
// made from the seed 00 01 .. 1f, as a base58btc sha2-256 multihash
const GO_SEED = Uint8Array.from({ length: 32 }, (_, i) => i)
const GO_MULTIHASH_HEX = '12208c162b337393f7396e0e4a3147737dc11473067f0a78f1b478e784649ed62191'

const variants: MLDSAVariant[] = ['MLDSA44', 'MLDSA65', 'MLDSA87']

describe('ML-DSA PeerId', () => {
  variants.forEach(variant => {
    describe(variant, () => {
      let key: MLDSAPrivateKey
      let peerId: PeerId

      before(async () => {
        key = await generateKeyPair('MLDSA', variant)
        peerId = peerIdFromPrivateKey(key)
      })

      it('creates a PeerId that carries the public key', () => {
        expect(isPeerId(peerId)).to.be.true()
        expect(peerId).to.have.property('type', 'MLDSA')
        expect(peerId.publicKey?.equals(key.publicKey)).to.be.true()
      })

      it('creates the same PeerId from the public key', () => {
        expect(peerIdFromPublicKey(key.publicKey).equals(peerId)).to.be.true()
      })

      it('uses a sha2-256 multihash', () => {
        expect(peerId.toMultihash()).to.have.property('code', 0x12)
        expect(peerId.toMultihash().bytes).to.equalBytes(key.publicKey.toMultihash().bytes)
      })

      it('stringifies to the public key', () => {
        expect(peerId.toString()).to.equal(key.publicKey.toString())
        expect(base58btc.decode(`z${peerId.toString()}`)).to.be.ok()
      })

      it('equals the PeerId parsed from its string, multihash and CID', () => {
        expect(peerIdFromString(peerId.toString()).equals(peerId)).to.be.true()
        expect(peerIdFromMultihash(peerId.toMultihash()).equals(peerId)).to.be.true()
        expect(peerIdFromCID(peerId.toCID()).equals(peerId)).to.be.true()
        expect(peerIdFromString(peerId.toCID().toString(base36)).equals(peerId)).to.be.true()
      })

      // A hashed peer id does not say which kind of key was hashed. Parsing
      // one yields a PeerId with no public key, typed as RSA because RSA was
      // the only hashed kind before. This pins that behaviour.
      it('cannot tell an ML-DSA peer id from an RSA one without the key', () => {
        const parsed = peerIdFromString(peerId.toString())

        expect(parsed).to.have.property('type', 'RSA')
        expect(parsed.publicKey).to.be.undefined()
      })
    })
  })

  it('derives the peer id the Go standard library derives', async () => {
    const key = await generateKeyPairFromSeed('MLDSA', GO_SEED)
    const peerId = peerIdFromPrivateKey(key)

    expect(Buffer.from(peerId.toMultihash().bytes).toString('hex')).to.equal(GO_MULTIHASH_HEX)
  })
})
