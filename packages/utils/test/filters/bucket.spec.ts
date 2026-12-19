import { expect } from 'aegir/chai'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { Bucket } from '../../src/filters/bucket.ts'
import { Fingerprint } from '../../src/filters/fingerprint.ts'
import { fnv1a } from '../../src/filters/hashes.ts'

describe('bucket', () => {
  it('returns false when adding to a full bucket', () => {
    const bucket = new Bucket(2)
    const fp1 = new Fingerprint(uint8ArrayFromString('a'), fnv1a, 1)
    const fp2 = new Fingerprint(uint8ArrayFromString('b'), fnv1a, 1)
    const fp3 = new Fingerprint(uint8ArrayFromString('c'), fnv1a, 1)

    expect(bucket.add(fp1)).to.be.true()
    expect(bucket.add(fp2)).to.be.true()
    expect(bucket.add(fp3)).to.be.false()
    expect(bucket.has(fp3)).to.be.false()
  })
})
