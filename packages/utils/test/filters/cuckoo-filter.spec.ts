import { expect } from 'aegir/chai'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { CuckooFilter } from '../../src/filters/cuckoo-filter.ts'

describe('cuckoo-filter', () => {
  let keys: Uint8Array[]
  let cuckoo: CuckooFilter

  beforeEach(() => {
    keys = Array.from({ length: 1500 }, (_, i) => uint8ArrayFromString(`key-${i}`))
    cuckoo = new CuckooFilter({
      filterSize: 1500,
      bucketSize: 6,
      fingerprintSize: 4
    })
  })

  it('add 1500 keys', () => {
    for (const key of keys) {
      expect(cuckoo.add(key)).to.be.true()
    }

    expect(cuckoo.count).to.equal(1500)
  })

  it('check keys are in filter', () => {
    keys.forEach(key => cuckoo.add(key))

    for (const key of keys) {
      expect(cuckoo.has(key)).to.be.true()
    }
  })

  it('keeps every key when buckets fill up', () => {
    // 85% full
    cuckoo = new CuckooFilter({
      filterSize: 440,
      bucketSize: 4,
      fingerprintSize: 4
    })

    for (const key of keys) {
      expect(cuckoo.add(key)).to.be.true()
    }

    for (const key of keys) {
      expect(cuckoo.has(key)).to.be.true()
    }
  })

  it('removes keys', () => {
    keys.forEach(key => cuckoo.add(key))

    for (const key of keys) {
      expect(cuckoo.remove(key)).to.be.true()
      expect(cuckoo.has(key)).to.be.false()
    }

    expect(cuckoo.count).to.equal(0)
  })

  it('becomes unreliable', () => {
    while (true) {
      cuckoo.add(crypto.getRandomValues(new Uint8Array(36)))

      if (!cuckoo.reliable) {
        break
      }
    }
  })
})
