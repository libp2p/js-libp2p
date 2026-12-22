import { InvalidParametersError } from '@libp2p/interface'
import * as varint from 'uint8-varint'
import { Uint8ArrayList } from 'uint8arraylist'
import { InvalidDataLengthLengthError, InvalidMessageLengthError } from './stream-utils.ts'

const DEFAULT_MAX_BUFFER_SIZE = 1024 * 1024 * 4
const DEFAULT_MAX_DATA_LENGTH = 1024 * 1024 * 4

export interface LengthPrefixedDecoderInit {
  /**
   * How large the internal buffer is allowed to grow - attempting to store more
   * data than this will throw
   */
  maxBufferSize?: number

  /**
   * Throw an error if the message that would be read from the buffer is larger
   * than this value
   */
  maxDataLength?: number

  /**
   * Throw an error if the length prefix is longer than this many bytes
   *
   * @default the encoding length of `maxDataLength`
   */
  maxLengthLength?: number

  /**
   * Read the length prefix from the buffer, throwing a RangeError if more bytes
   * are needed
   */
  lengthDecoder?(data: Uint8ArrayList | Uint8Array): number

  /**
   * Return how many bytes it takes to encode the passed value
   */
  encodingLength?(length: number): number
}

/**
 * Decode length-prefixed data from a buffer
 */
export class LengthPrefixedDecoder {
  private readonly buffer: Uint8ArrayList
  private readonly maxBufferSize: number
  private readonly lengthDecoder: (data: Uint8ArrayList | Uint8Array) => number
  private readonly maxDataLength: number
  private readonly maxLengthLength: number
  private readonly encodingLength: (length: number) => number
  private readonly varintPrefix: boolean

  constructor (init: LengthPrefixedDecoderInit = {}) {
    this.buffer = new Uint8ArrayList()
    this.maxBufferSize = init.maxBufferSize ?? DEFAULT_MAX_BUFFER_SIZE
    this.maxDataLength = init.maxDataLength ?? DEFAULT_MAX_DATA_LENGTH
    this.lengthDecoder = init.lengthDecoder ?? varint.decode
    this.encodingLength = init.encodingLength ?? varint.encodingLength
    this.maxLengthLength = init.maxLengthLength ?? this.encodingLength(Math.min(this.maxDataLength, Number.MAX_SAFE_INTEGER))
    this.varintPrefix = this.lengthDecoder === varint.decode
  }

  /**
   * Decodes length-prefixed data
   */
  * decode (buf: Uint8Array | Uint8ArrayList): Generator<Uint8ArrayList> {
    this.buffer.append(buf)

    if (this.buffer.byteLength > this.maxBufferSize) {
      throw new InvalidParametersError(`Buffer length limit exceeded - ${this.buffer.byteLength}/${this.maxBufferSize}`)
    }

    // Loop to consume as many bytes from the buffer as possible
    // Eg: when a single chunk contains several frames
    while (true) {
      let dataLength: number

      try {
        dataLength = this.lengthDecoder(this.buffer)
      } catch (err) {
        if (err instanceof RangeError) {
          if (this.buffer.byteLength >= this.maxLengthLength) {
            throw new InvalidDataLengthLengthError(`Message length length too long - more than ${this.maxLengthLength} bytes`)
          }

          // ignore errors where we don't have enough data to read the length
          // prefix
          break
        }

        throw err
      }

      if (dataLength < 0 || dataLength > this.maxDataLength) {
        throw new InvalidMessageLengthError('Invalid message length')
      }

      // a varint may use more bytes than it needs, so count the bytes it used
      const lengthLength = this.varintPrefix ? varintByteLength(this.buffer) : this.encodingLength(dataLength)

      if (lengthLength > this.maxLengthLength) {
        throw new InvalidDataLengthLengthError(`Message length length too long - ${lengthLength} > ${this.maxLengthLength}`)
      }

      const chunkLength = lengthLength + dataLength

      if (this.buffer.byteLength >= chunkLength) {
        const buf = this.buffer.sublist(lengthLength, chunkLength)

        this.buffer.consume(chunkLength)

        if (buf.byteLength > 0) {
          yield buf
        }
      } else {
        break
      }
    }
  }
}

/**
 * The number of bytes used by the varint at the start of the buffer
 */
function varintByteLength (buf: Uint8ArrayList): number {
  let i = 0

  while (buf.get(i) >= 0x80) {
    i++
  }

  return i + 1
}
