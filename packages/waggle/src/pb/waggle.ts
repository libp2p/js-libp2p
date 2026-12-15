import { decodeMessage, encodeMessage, message, streamMessage } from 'protons-runtime'
import type { Codec, DecodeOptions } from 'protons-runtime'
import type { Uint8ArrayList } from 'uint8arraylist'

export interface TopicSubscription {
  topicID?: Uint8Array<ArrayBuffer>
}

export namespace TopicSubscription {
  let _codec: Codec<TopicSubscription>

  export const codec = (): Codec<TopicSubscription> => {
    if (_codec == null) {
      _codec = message<TopicSubscription>((obj, w, opts = {}) => {
        if (opts.lengthDelimited !== false) {
          w.fork()
        }

        if (obj.topicID != null) {
          w.uint32(10)
          w.bytes(obj.topicID)
        }

        if (opts.lengthDelimited !== false) {
          w.ldelim()
        }
      }, (reader, length, opts = {}) => {
        const obj: any = {}

        const end = length == null ? reader.len : reader.pos + length

        while (reader.pos < end) {
          const tag = reader.uint32()

          switch (tag >>> 3) {
            case 1: {
              obj.topicID = reader.bytes()
              break
            }
            default: {
              reader.skipType(tag & 7)
              break
            }
          }
        }

        return obj
      }, function * (reader, length, prefix, opts = {}) {
        const end = length == null ? reader.len : reader.pos + length

        if (prefix !== '.') {
          yield {
            field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
            type: 'start',
            message: 'TopicSubscription'
          }
        }

        while (reader.pos < end) {
          const tag = reader.uint32()

          switch (tag >>> 3) {
            case 1: {
              yield {
                field: `${prefix}topicID`,
                value: reader.bytes()
              }
              break
            }
            default: {
              reader.skipType(tag & 7)
              break
            }
          }
        }

        if (prefix !== '.') {
          yield {
            field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
            type: 'end',
            message: 'TopicSubscription'
          }
        }
      })
    }

    return _codec
  }

  export interface TopicSubscriptionTopicIDFieldEvent {
    field: '.topicID'
    value: Uint8Array<ArrayBuffer>
  }

  export function encode (obj: Partial<TopicSubscription>): Uint8Array<ArrayBuffer> {
    return encodeMessage(obj, TopicSubscription.codec())
  }

  export function decode (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<TopicSubscription>): TopicSubscription {
    return decodeMessage(buf, TopicSubscription.codec(), opts)
  }

  export function stream (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<TopicSubscription>): Generator<TopicSubscriptionTopicIDFieldEvent> {
    return streamMessage(buf, TopicSubscription.codec(), opts)
  }
}

export interface ObjectPieces {
  objectID?: Uint8Array<ArrayBuffer>
  piecesMetadata?: Uint8Array<ArrayBuffer>
  pieces?: Uint8Array<ArrayBuffer>
}

export namespace ObjectPieces {
  let _codec: Codec<ObjectPieces>

  export const codec = (): Codec<ObjectPieces> => {
    if (_codec == null) {
      _codec = message<ObjectPieces>((obj, w, opts = {}) => {
        if (opts.lengthDelimited !== false) {
          w.fork()
        }

        if (obj.objectID != null) {
          w.uint32(18)
          w.bytes(obj.objectID)
        }

        if (obj.piecesMetadata != null) {
          w.uint32(26)
          w.bytes(obj.piecesMetadata)
        }

        if (obj.pieces != null) {
          w.uint32(34)
          w.bytes(obj.pieces)
        }

        if (opts.lengthDelimited !== false) {
          w.ldelim()
        }
      }, (reader, length, opts = {}) => {
        const obj: any = {}

        const end = length == null ? reader.len : reader.pos + length

        while (reader.pos < end) {
          const tag = reader.uint32()

          switch (tag >>> 3) {
            case 2: {
              obj.objectID = reader.bytes()
              break
            }
            case 3: {
              obj.piecesMetadata = reader.bytes()
              break
            }
            case 4: {
              obj.pieces = reader.bytes()
              break
            }
            default: {
              reader.skipType(tag & 7)
              break
            }
          }
        }

        return obj
      }, function * (reader, length, prefix, opts = {}) {
        const end = length == null ? reader.len : reader.pos + length

        if (prefix !== '.') {
          yield {
            field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
            type: 'start',
            message: 'ObjectPieces'
          }
        }

        while (reader.pos < end) {
          const tag = reader.uint32()

          switch (tag >>> 3) {
            case 2: {
              yield {
                field: `${prefix}objectID`,
                value: reader.bytes()
              }
              break
            }
            case 3: {
              yield {
                field: `${prefix}piecesMetadata`,
                value: reader.bytes()
              }
              break
            }
            case 4: {
              yield {
                field: `${prefix}pieces`,
                value: reader.bytes()
              }
              break
            }
            default: {
              reader.skipType(tag & 7)
              break
            }
          }
        }

        if (prefix !== '.') {
          yield {
            field: prefix.endsWith('.') ? prefix.substring(0, prefix.length - 1) : prefix,
            type: 'end',
            message: 'ObjectPieces'
          }
        }
      })
    }

    return _codec
  }

  export interface ObjectPiecesObjectIDFieldEvent {
    field: '.objectID'
    value: Uint8Array<ArrayBuffer>
  }

  export interface ObjectPiecesPiecesMetadataFieldEvent {
    field: '.piecesMetadata'
    value: Uint8Array<ArrayBuffer>
  }

  export interface ObjectPiecesPiecesFieldEvent {
    field: '.pieces'
    value: Uint8Array<ArrayBuffer>
  }

  export function encode (obj: Partial<ObjectPieces>): Uint8Array<ArrayBuffer> {
    return encodeMessage(obj, ObjectPieces.codec())
  }

  export function decode (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<ObjectPieces>): ObjectPieces {
    return decodeMessage(buf, ObjectPieces.codec(), opts)
  }

  export function stream (buf: Uint8Array | Uint8ArrayList, opts?: DecodeOptions<ObjectPieces>): Generator<ObjectPiecesObjectIDFieldEvent | ObjectPiecesPiecesMetadataFieldEvent | ObjectPiecesPiecesFieldEvent> {
    return streamMessage(buf, ObjectPieces.codec(), opts)
  }
}
