import { expect } from 'aegir/chai'
import all from 'it-all'
import { decode, encode } from 'uint8-varint'
import { Uint8ArrayList } from 'uint8arraylist'
import { LengthPrefixedDecoder } from '../src/length-prefixed-decoder.ts'

describe('length-prefixed-decoder', () => {
  it('should decode', () => {
    const buf1 = Uint8Array.from([0, 1, 2, 3, 4])
    const buf2 = Uint8Array.from([5, 6, 7, 8, 9])

    const input = [
      encode(buf1.byteLength),
      buf1,
      encode(buf2.byteLength),
      buf2
    ]

    const decoder = new LengthPrefixedDecoder()
    const result = all(decoder.decode(new Uint8ArrayList(...input)))

    expect(result).to.deep.equal([
      new Uint8ArrayList(buf1),
      new Uint8ArrayList(buf2)
    ])
  })

  it('should decode a length prefix split across chunks', () => {
    const data = new Uint8Array(200).fill(1)
    const prefix = encode(data.byteLength)
    const decoder = new LengthPrefixedDecoder({ maxDataLength: 1024 })

    expect(all(decoder.decode(prefix.subarray(0, 1)))).to.be.empty()
    expect(all(decoder.decode(new Uint8ArrayList(prefix.subarray(1), data)))).to.deep.equal([
      new Uint8ArrayList(data)
    ])
  })

  it('should reject a length prefix longer than the bytes needed for maxDataLength', () => {
    const decoder = new LengthPrefixedDecoder({ maxDataLength: 100 })

    expect(() => all(decoder.decode(Uint8Array.from([0x80, 0x80]))))
      .to.throw().with.property('name', 'InvalidDataLengthLengthError')
  })

  it('should reject a length prefix longer than maxLengthLength', () => {
    const decoder = new LengthPrefixedDecoder({ maxLengthLength: 2 })

    expect(() => all(decoder.decode(Uint8Array.from([0x80, 0x80, 0x80]))))
      .to.throw().with.property('name', 'InvalidDataLengthLengthError')
  })

  it('should reject a length prefix that reaches maxLengthLength one byte at a time', () => {
    const decoder = new LengthPrefixedDecoder({ maxLengthLength: 2 })

    expect(all(decoder.decode(Uint8Array.from([0x80])))).to.be.empty()
    expect(() => all(decoder.decode(Uint8Array.from([0x80]))))
      .to.throw().with.property('name', 'InvalidDataLengthLengthError')
  })

  it('should decode without a maxDataLength limit', () => {
    const decoder = new LengthPrefixedDecoder({ maxDataLength: Infinity })

    expect(all(decoder.decode(Uint8Array.from([0x01, 0x01])))).to.deep.equal([
      new Uint8ArrayList(Uint8Array.from([0x01]))
    ])
  })

  it('should decode a fixed length prefix', () => {
    const decoder = new LengthPrefixedDecoder({
      lengthDecoder: (buf) => {
        if (buf.byteLength < 2) {
          throw new RangeError('Not enough bytes')
        }

        const bytes = buf.subarray(0, 2)

        return (bytes[0] << 8) + bytes[1]
      },
      encodingLength: () => 2
    })

    const result = all(decoder.decode(Uint8Array.from([0x00, 0x02, 0xaa, 0xbb, 0x00, 0x01, 0xcc])))

    expect(result).to.deep.equal([
      new Uint8ArrayList(Uint8Array.from([0xaa, 0xbb])),
      new Uint8ArrayList(Uint8Array.from([0xcc]))
    ])
  })

  it('should consume every byte of a non-minimal length prefix', () => {
    const decoder = new LengthPrefixedDecoder({ maxLengthLength: 2 })

    // a 2 byte varint encoding of 1 then one byte of data, then a second message
    const result = all(decoder.decode(Uint8Array.from([0x81, 0x00, 0x01, 0x01, 0x02])))

    expect(result).to.deep.equal([
      new Uint8ArrayList(Uint8Array.from([0x01])),
      new Uint8ArrayList(Uint8Array.from([0x02]))
    ])
  })

  it('should consume every byte of a non-minimal length prefix read by a varint lengthDecoder', () => {
    const decoder = new LengthPrefixedDecoder({ maxLengthLength: 2, lengthDecoder: decode })

    // a 2 byte varint encoding of 1 then one byte of data, then a second message
    const result = all(decoder.decode(Uint8Array.from([0x81, 0x00, 0x01, 0x01, 0x02])))

    expect(result).to.deep.equal([
      new Uint8ArrayList(Uint8Array.from([0x01])),
      new Uint8ArrayList(Uint8Array.from([0x02]))
    ])
  })

  it('should reject a non-minimal length prefix longer than maxLengthLength', () => {
    const decoder = new LengthPrefixedDecoder({ maxDataLength: 100 })

    // a 2 byte varint encoding of 1 then one byte of data
    expect(() => all(decoder.decode(Uint8Array.from([0x81, 0x00, 0x01]))))
      .to.throw().with.property('name', 'InvalidDataLengthLengthError')
  })
})
