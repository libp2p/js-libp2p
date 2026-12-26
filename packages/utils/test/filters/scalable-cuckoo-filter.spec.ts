import { expect } from 'aegir/chai'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { ScalableCuckooFilter, createScalableCuckooFilter } from '../../src/filters/scalable-cuckoo-filter.ts'

describe('scalable-cuckoo-filter', () => {
  let keys: Uint8Array[]
  let cuckoo: ScalableCuckooFilter

  beforeEach(() => {
    keys = []
    cuckoo = new ScalableCuckooFilter({
      filterSize: 1500,
      bucketSize: 6,
      fingerprintSize: 4
    })
  })

  function addKeys (count: number): void {
    for (let i = 0; i < count; i++) {
      const key = uint8ArrayFromString(`key-${i}`)
      keys.push(key)

      expect(cuckoo.add(key)).to.be.true()
    }
  }

  it('add 150k keys', () => {
    addKeys(150000)

    // collisions may occur
    expect(cuckoo.count).to.be.greaterThan(140000)
    expect(cuckoo).to.have.nested.property('filterSeries.length')
      .that.is.greaterThan(1)
  })

  it('check keys are in filter', () => {
    addKeys(5000)

    for (const key of keys) {
      expect(cuckoo.has(key)).to.be.true()
    }
  })

  it('removes keys', () => {
    addKeys(5000)

    for (const key of keys) {
      expect(cuckoo.remove(key)).to.be.true()
      expect(cuckoo.has(key)).to.be.false()
    }

    expect(cuckoo.count).to.equal(0)
  })

  it('optimizes input', () => {
    const filter = createScalableCuckooFilter(100000, 0.001)
    const key = crypto.getRandomValues(new Uint8Array(32))

    filter.add(key)

    expect(filter.has(key)).to.equal(true)
  })
})
