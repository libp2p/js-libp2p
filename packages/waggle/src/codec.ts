import { LengthPrefixedDecoder } from '@libp2p/utils'
import * as varint from 'uint8-varint'
import { Uint8ArrayList } from 'uint8arraylist'
import { InvalidFrameError, ProtocolViolationError } from './errors.ts'
import { ObjectPieces, TopicSubscription } from './pb/waggle.ts'

export interface CodecLimits {
  maxFrameSize: number
  maxTopicIdLength: number
  maxObjectIdLength: number
  maxMetadataLength: number
}

export interface SubscriptionFrame {
  type: 'subscription'
  topicId: Uint8Array
}

export interface PiecesFrame {
  type: 'pieces'
  objectId: Uint8Array
  piecesMetadata?: Uint8Array
  pieces?: Uint8Array
}

export type Frame = SubscriptionFrame | PiecesFrame

/**
 * The role the local node has on a stream. The stream opener sends exactly one
 * `TopicSubscription` and then only reads, so an `opener` decodes every
 * received frame as `ObjectPieces`, and an `acceptor` decodes the first frame
 * as `TopicSubscription` and treats any later frame as a protocol violation.
 */
export type StreamRole = 'opener' | 'acceptor'

function prefix (payload: Uint8Array): Uint8ArrayList {
  const length = new Uint8Array(varint.encodingLength(payload.byteLength))
  varint.encode(payload.byteLength, length)
  return new Uint8ArrayList(length, payload)
}

function pbBytes (value: Uint8Array): Uint8Array<ArrayBuffer>
function pbBytes (value?: Uint8Array): Uint8Array<ArrayBuffer> | undefined
function pbBytes (value?: Uint8Array): Uint8Array<ArrayBuffer> | undefined {
  return value as Uint8Array<ArrayBuffer> | undefined
}

export function encodeSubscription (topicId: Uint8Array, limits: CodecLimits): Uint8ArrayList {
  if (topicId.byteLength === 0) {
    throw new InvalidFrameError('topicID must not be empty')
  }

  if (topicId.byteLength > limits.maxTopicIdLength) {
    throw new InvalidFrameError(`topicID of ${topicId.byteLength} bytes exceeds limit of ${limits.maxTopicIdLength}`)
  }

  return prefix(TopicSubscription.encode({ topicID: pbBytes(topicId) }))
}

export function encodeObjectPieces (frame: Omit<PiecesFrame, 'type'>, limits: CodecLimits): Uint8ArrayList {
  if (frame.objectId.byteLength === 0) {
    throw new InvalidFrameError('objectID must not be empty')
  }

  if (frame.objectId.byteLength > limits.maxObjectIdLength) {
    throw new InvalidFrameError(`objectID of ${frame.objectId.byteLength} bytes exceeds limit of ${limits.maxObjectIdLength}`)
  }

  if (frame.piecesMetadata == null && frame.pieces == null) {
    throw new InvalidFrameError('one of piecesMetadata or pieces must be present')
  }

  if (frame.piecesMetadata != null && frame.piecesMetadata.byteLength > limits.maxMetadataLength) {
    throw new InvalidFrameError(`piecesMetadata of ${frame.piecesMetadata.byteLength} bytes exceeds limit of ${limits.maxMetadataLength}`)
  }

  const encoded = prefix(ObjectPieces.encode({
    objectID: pbBytes(frame.objectId),
    piecesMetadata: pbBytes(frame.piecesMetadata),
    pieces: pbBytes(frame.pieces)
  }))

  if (encoded.byteLength > limits.maxFrameSize) {
    throw new InvalidFrameError(`frame of ${encoded.byteLength} bytes exceeds limit of ${limits.maxFrameSize}`)
  }

  return encoded
}

/**
 * Decodes length-prefixed Waggle frames from stream data with positional
 * message typing. Frame sizes are enforced by the length prefix before the
 * frame is buffered.
 */
export class FrameDecoder {
  private readonly role: StreamRole
  private readonly limits: CodecLimits
  private readonly decoder: LengthPrefixedDecoder
  private subscriptionSeen: boolean

  constructor (role: StreamRole, limits: CodecLimits) {
    this.role = role
    this.limits = limits
    this.subscriptionSeen = false
    this.decoder = new LengthPrefixedDecoder({
      maxDataLength: limits.maxFrameSize,
      maxBufferSize: limits.maxFrameSize * 2
    })
  }

  * decode (chunk: Uint8Array | Uint8ArrayList): Generator<Frame> {
    for (const payload of this.decoder.decode(chunk)) {
      if (this.role === 'acceptor') {
        if (this.subscriptionSeen) {
          throw new ProtocolViolationError('received a frame from the stream opener after its subscription')
        }

        this.subscriptionSeen = true
        yield this.decodeSubscription(payload)
        continue
      }

      yield this.decodePieces(payload)
    }
  }

  private decodeSubscription (payload: Uint8ArrayList): SubscriptionFrame {
    let message: TopicSubscription

    try {
      message = TopicSubscription.decode(payload)
    } catch (err: any) {
      throw new InvalidFrameError(`could not decode TopicSubscription - ${err.message}`)
    }

    if (message.topicID == null || message.topicID.byteLength === 0) {
      throw new InvalidFrameError('topicID missing or empty')
    }

    if (message.topicID.byteLength > this.limits.maxTopicIdLength) {
      throw new InvalidFrameError(`topicID of ${message.topicID.byteLength} bytes exceeds limit of ${this.limits.maxTopicIdLength}`)
    }

    return {
      type: 'subscription',
      topicId: message.topicID
    }
  }

  private decodePieces (payload: Uint8ArrayList): PiecesFrame {
    let message: ObjectPieces

    try {
      message = ObjectPieces.decode(payload)
    } catch (err: any) {
      throw new InvalidFrameError(`could not decode ObjectPieces - ${err.message}`)
    }

    if (message.objectID == null || message.objectID.byteLength === 0) {
      throw new InvalidFrameError('objectID missing or empty')
    }

    if (message.objectID.byteLength > this.limits.maxObjectIdLength) {
      throw new InvalidFrameError(`objectID of ${message.objectID.byteLength} bytes exceeds limit of ${this.limits.maxObjectIdLength}`)
    }

    if (message.piecesMetadata == null && message.pieces == null) {
      throw new InvalidFrameError('one of piecesMetadata or pieces must be present')
    }

    if (message.piecesMetadata != null && message.piecesMetadata.byteLength > this.limits.maxMetadataLength) {
      throw new InvalidFrameError(`piecesMetadata of ${message.piecesMetadata.byteLength} bytes exceeds limit of ${this.limits.maxMetadataLength}`)
    }

    return {
      type: 'pieces',
      objectId: message.objectID,
      piecesMetadata: message.piecesMetadata,
      pieces: message.pieces
    }
  }
}
