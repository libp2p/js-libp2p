/**
 * Byte-exact Waggle wire vectors: hex-encoded protobuf payloads before the
 * unsigned-varint length prefix. Spec: pubsub/waggle.md at 9328b68
 * (libp2p/specs#732). `golden-vectors.json` in this directory mirrors this
 * data for other implementations; keep the two in sync.
 */

export interface TopicSubscriptionVector {
  name: string
  hex: string
  topicID?: string
  expect: 'accept' | 'reject'
}

export interface ObjectPiecesVector {
  name: string
  hex: string
  objectID?: string
  piecesMetadata?: string
  pieces?: string
  expect: 'accept' | 'reject'
}

export const topicSubscriptionVectors: TopicSubscriptionVector[] = [
  {
    name: 'single byte topic',
    hex: '0a0101',
    topicID: '01',
    expect: 'accept'
  },
  {
    name: 'utf8 topic my-topic',
    hex: '0a086d792d746f706963',
    topicID: '6d792d746f706963',
    expect: 'accept'
  },
  {
    name: 'unknown field ignored',
    hex: '0a01011007',
    topicID: '01',
    expect: 'accept'
  },
  {
    name: 'empty topicID',
    hex: '0a00',
    expect: 'reject'
  },
  {
    name: 'missing topicID (unknown field only; a zero-length frame is dropped by the length-prefix layer before decoding)',
    hex: '1007',
    expect: 'reject'
  }
]

export const objectPiecesVectors: ObjectPiecesVector[] = [
  {
    name: 'objectID with metadata and pieces',
    hex: '1201aa1a01cc2201bb',
    objectID: 'aa',
    piecesMetadata: 'cc',
    pieces: 'bb',
    expect: 'accept'
  },
  {
    name: 'metadata only',
    hex: '1201aa1a01cc',
    objectID: 'aa',
    piecesMetadata: 'cc',
    expect: 'accept'
  },
  {
    name: 'pieces only',
    hex: '1201aa2201bb',
    objectID: 'aa',
    pieces: 'bb',
    expect: 'accept'
  },
  {
    name: 'unknown field ignored',
    hex: '1201aa2201bb2807',
    objectID: 'aa',
    pieces: 'bb',
    expect: 'accept'
  },
  {
    name: 'missing objectID',
    hex: '1a01cc',
    expect: 'reject'
  },
  {
    name: 'empty objectID',
    hex: '12002201bb',
    expect: 'reject'
  },
  {
    name: 'neither metadata nor pieces',
    hex: '1201aa',
    expect: 'reject'
  }
]
