import { generateKeyPair, publicKeyToProtobuf } from '@libp2p/crypto/keys'
import { expect } from 'aegir/chai'
import { concat as uint8ArrayConcat } from 'uint8arrays/concat'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import * as validator from '../../src/record/validators.ts'
import type { PrivateKey } from '@libp2p/interface'

describe('public key records of ML-DSA peers', () => {
  let key: PrivateKey

  const recordKey = (k: PrivateKey): Uint8Array => uint8ArrayConcat([
    uint8ArrayFromString('/pk/'),
    k.publicKey.toMultihash().bytes
  ])

  before(async () => {
    key = await generateKeyPair('MLDSA')
  })

  it('accepts the key stored under its own hash', async () => {
    await validator.validators.pk(recordKey(key), publicKeyToProtobuf(key.publicKey))
  })

  it('rejects the key stored under the hash of another key', async () => {
    const other = await generateKeyPair('MLDSA')

    await expect(validator.validators.pk(recordKey(other), publicKeyToProtobuf(key.publicKey)))
      .to.eventually.be.rejected.with.property('name', 'InvalidParametersError')
  })
})
