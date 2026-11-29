import { expect } from 'aegir/chai'
import * as varint from 'uint8-varint'
import { Uint8ArrayList } from 'uint8arraylist'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { toString as uint8ArrayToString } from 'uint8arrays/to-string'
import { FrameDecoder, encodeObjectPieces, encodeSubscription } from '../src/codec.ts'
import { objectPiecesVectors, topicSubscriptionVectors } from './fixtures/golden-vectors.ts'
import type { CodecLimits, Frame } from '../src/codec.ts'

const limits: CodecLimits = {
  maxFrameSize: 1024,
  maxTopicIdLength: 64,
  maxObjectIdLength: 64,
  maxMetadataLength: 64
}

function hex (value: string): Uint8Array {
  return value === '' ? new Uint8Array(0) : uint8ArrayFromString(value, 'base16')
}

function withPrefix (payload: Uint8Array): Uint8Array {
  const length = new Uint8Array(varint.encodingLength(payload.byteLength))
  varint.encode(payload.byteLength, length)
  const framed = new Uint8Array(length.byteLength + payload.byteLength)
  framed.set(length, 0)
  framed.set(payload, length.byteLength)
  return framed
}

function decodeAll (decoder: FrameDecoder, data: Uint8Array): Frame[] {
  return [...decoder.decode(data)]
}

function stripPrefix (framed: Uint8ArrayList): Uint8Array {
  const bytes = framed.subarray()
  const length = varint.decode(bytes)
  const offset = varint.encodingLength(length)
  return bytes.subarray(offset)
}

describe('codec golden vectors', () => {
  for (const vector of topicSubscriptionVectors) {
    it(`decodes TopicSubscription: ${vector.name}`, () => {
      const decoder = new FrameDecoder('acceptor', limits)
      const attempt = (): Frame[] => decodeAll(decoder, withPrefix(hex(vector.hex)))

      if (vector.expect === 'reject') {
        expect(attempt).to.throw()
        return
      }

      const frames = attempt()
      expect(frames).to.have.lengthOf(1)
      expect(frames[0].type).to.equal('subscription')

      if (frames[0].type === 'subscription') {
        expect(uint8ArrayToString(frames[0].topicId, 'base16')).to.equal(vector.topicID)
      }
    })
  }

  for (const vector of objectPiecesVectors) {
    it(`decodes ObjectPieces: ${vector.name}`, () => {
      const decoder = new FrameDecoder('opener', limits)
      const attempt = (): Frame[] => decodeAll(decoder, withPrefix(hex(vector.hex)))

      if (vector.expect === 'reject') {
        expect(attempt).to.throw()
        return
      }

      const frames = attempt()
      expect(frames).to.have.lengthOf(1)
      const frame = frames[0]
      expect(frame.type).to.equal('pieces')

      if (frame.type !== 'pieces') {
        return
      }

      expect(uint8ArrayToString(frame.objectId, 'base16')).to.equal(vector.objectID)

      if ('piecesMetadata' in vector && vector.piecesMetadata != null) {
        expect(frame.piecesMetadata).to.be.ok()
        expect(uint8ArrayToString(frame.piecesMetadata ?? new Uint8Array(), 'base16')).to.equal(vector.piecesMetadata)
      } else {
        expect(frame.piecesMetadata).to.be.undefined()
      }

      if ('pieces' in vector && vector.pieces != null) {
        expect(uint8ArrayToString(frame.pieces ?? new Uint8Array(), 'base16')).to.equal(vector.pieces)
      } else {
        expect(frame.pieces).to.be.undefined()
      }
    })
  }

  it('encodes TopicSubscription byte-exactly', () => {
    const framed = encodeSubscription(hex('01'), limits)
    expect(uint8ArrayToString(stripPrefix(framed), 'base16')).to.equal('0a0101')
  })

  it('encodes ObjectPieces byte-exactly with canonical field order', () => {
    const framed = encodeObjectPieces({
      objectId: hex('aa'),
      piecesMetadata: hex('cc'),
      pieces: hex('bb')
    }, limits)
    expect(uint8ArrayToString(stripPrefix(framed), 'base16')).to.equal('1201aa1a01cc2201bb')
  })

  it('round-trips every accepted vector through encode', () => {
    for (const vector of objectPiecesVectors) {
      if (vector.expect !== 'accept' || vector.name.includes('unknown')) {
        continue
      }

      const framed = encodeObjectPieces({
        objectId: hex(vector.objectID ?? ''),
        piecesMetadata: 'piecesMetadata' in vector && vector.piecesMetadata != null ? hex(vector.piecesMetadata) : undefined,
        pieces: 'pieces' in vector && vector.pieces != null ? hex(vector.pieces) : undefined
      }, limits)

      expect(uint8ArrayToString(stripPrefix(framed), 'base16')).to.equal(vector.hex)
    }
  })
})

describe('codec limits and typing', () => {
  it('rejects an oversize frame before buffering the payload', () => {
    const decoder = new FrameDecoder('opener', limits)
    const length = new Uint8Array(varint.encodingLength(limits.maxFrameSize + 1))
    varint.encode(limits.maxFrameSize + 1, length)

    expect(() => decodeAll(decoder, length)).to.throw()
  })

  it('rejects a frame from the stream opener after its subscription', () => {
    const decoder = new FrameDecoder('acceptor', limits)
    decodeAll(decoder, withPrefix(hex('0a0101')))

    expect(() => decodeAll(decoder, withPrefix(hex('1201aa2201bb'))))
      .to.throw().with.property('name', 'ProtocolViolationError')
  })

  it('decodes multiple frames from one chunk', () => {
    const decoder = new FrameDecoder('opener', limits)
    const one = withPrefix(hex('1201aa2201bb'))
    const two = withPrefix(hex('1201aa1a01cc'))
    const chunk = new Uint8Array(one.byteLength + two.byteLength)
    chunk.set(one, 0)
    chunk.set(two, one.byteLength)

    const frames = decodeAll(decoder, chunk)
    expect(frames).to.have.lengthOf(2)
  })

  it('decodes a frame split across chunks', () => {
    const decoder = new FrameDecoder('opener', limits)
    const framed = withPrefix(hex('1201aa1a01cc2201bb'))

    expect(decodeAll(decoder, framed.subarray(0, 3))).to.have.lengthOf(0)
    const frames = decodeAll(decoder, framed.subarray(3))
    expect(frames).to.have.lengthOf(1)
  })

  it('rejects oversize topicID on encode', () => {
    expect(() => encodeSubscription(new Uint8Array(limits.maxTopicIdLength + 1), limits)).to.throw()
  })

  it('rejects empty objectID on encode', () => {
    expect(() => encodeObjectPieces({ objectId: new Uint8Array(0), pieces: hex('bb') }, limits)).to.throw()
  })

  it('rejects a frame with neither metadata nor pieces on encode', () => {
    expect(() => encodeObjectPieces({ objectId: hex('aa') }, limits)).to.throw()
  })

  it('rejects oversize metadata on decode', () => {
    const decoder = new FrameDecoder('opener', limits)
    const oversize = encodeRaw(hex('aa'), hex('cc'.repeat(limits.maxMetadataLength + 1)))

    expect(() => decodeAll(decoder, withPrefix(oversize))).to.throw()
  })
})

function encodeRaw (objectId: Uint8Array, metadata: Uint8Array): Uint8Array {
  const objectIdLength = new Uint8Array(varint.encodingLength(objectId.byteLength))
  varint.encode(objectId.byteLength, objectIdLength)
  const metadataLength = new Uint8Array(varint.encodingLength(metadata.byteLength))
  varint.encode(metadata.byteLength, metadataLength)

  const list = new Uint8ArrayList(
    Uint8Array.of(0x12), objectIdLength, objectId,
    Uint8Array.of(0x1a), metadataLength, metadata
  )

  return list.subarray()
}
