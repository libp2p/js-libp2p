/* eslint-disable no-console */
import { identify } from '@libp2p/identify'
import { plaintext } from '@libp2p/plaintext'
import { tcp } from '@libp2p/tcp'
import { yamux } from '@libp2p/yamux'
import { multiaddr } from '@multiformats/multiaddr'
import { createLibp2p } from 'libp2p'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { toString as uint8ArrayToString } from 'uint8arrays/to-string'
import { waggle } from '../../src/index.ts'

const topic = uint8ArrayFromString('interop-topic')
const remoteAddr = process.argv[2]

if (remoteAddr == null) {
  console.error('usage: js-peer.ts <rust-peer-multiaddr>')
  process.exit(2)
}

function hex (value?: Uint8Array): string {
  return value == null ? '' : uint8ArrayToString(value, 'base16')
}

const node = await createLibp2p({
  transports: [
    tcp()
  ],
  connectionEncrypters: [
    plaintext()
  ],
  streamMuxers: [
    yamux()
  ],
  services: {
    identify: identify(),
    waggle: waggle()
  }
})

const service = node.services.waggle

service.addEventListener('peer:subscribe', (evt) => {
  console.log(`JS-SUBSCRIBED ${evt.detail.peerId} topic=${hex(evt.detail.topic)}`)
})

service.addEventListener('peer:unsubscribe', (evt) => {
  console.log(`JS-UNSUBSCRIBED ${evt.detail.peerId}`)
})

service.addEventListener('protocol:violation', (evt) => {
  console.log(`JS-VIOLATION ${evt.detail.reason} ${evt.detail.message}`)
})

const served = new Set<string>()

await service.subscribe(topic, {
  getMetadata: () => uint8ArrayFromString('js-meta'),
  getPieces: (objectId, remoteMetadata, peer) => {
    const key = `${uint8ArrayToString(objectId, 'base16')}-${peer}`

    if (served.has(key)) {
      return undefined
    }

    served.add(key)
    return { pieces: uint8ArrayFromString('js-pieces') }
  },
  onPieces: ({ from, objectId, pieces, metadata }) => {
    console.log(`JS-PIECES ${from} object=${hex(objectId)} metadata=${hex(metadata)} pieces=${hex(pieces)}`)
    return { verdict: 'accept', gainedPieces: false }
  },
  onMetadata: () => 'track'
})

await node.dial(multiaddr(remoteAddr))
console.log('JS-DIALED')

const objectId = uint8ArrayFromString('js-obj')

setTimeout(() => {
  void service.publish(topic, objectId)
    .then(result => {
      console.log(`JS-PUBLISHED sentTo=${result.sentTo.length}`)
    })
    .catch(err => {
      console.log(`JS-PUBLISH-FAILED ${err.message}`)
    })
}, 2_000)

setTimeout(() => {
  void service.unsubscribe(topic)
    .then(() => {
      console.log('JS-DONE')
      return node.stop()
    })
    .then(() => process.exit(0))
}, 5_000)
