import { generateKeyPair } from '@libp2p/crypto/keys'
import { start, stop } from '@libp2p/interface'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { streamPair } from '@libp2p/utils'
import { expect } from 'aegir/chai'
import sinon from 'sinon'
import { stubInterface } from 'sinon-ts'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { FrameDecoder, encodeObjectPieces, encodeSubscription } from '../src/codec.ts'
import { PROTOCOL } from '../src/constants.ts'
import { WaggleService } from '../src/waggle.ts'
import { ChunkedObjectStore } from './fixtures/chunked-object.ts'
import { once } from './fixtures/once.ts'
import type { CodecLimits, Frame } from '../src/codec.ts'
import type { WaggleInit } from '../src/index.ts'
import type { Connection, PeerId, Stream } from '@libp2p/interface'
import type { ConnectionManager, Registrar } from '@libp2p/interface-internal'
import type { StubbedInstance } from 'sinon-ts'

const limits: CodecLimits = {
  maxFrameSize: 65_536,
  maxTopicIdLength: 1_024,
  maxObjectIdLength: 1_024,
  maxMetadataLength: 16_384
}

const topic = uint8ArrayFromString('test-topic')
const objectId = uint8ArrayFromString('object-1')

interface StubbedComponents {
  registrar: StubbedInstance<Registrar>
  connectionManager: StubbedInstance<ConnectionManager>
  logger: ReturnType<typeof defaultLogger>
}

interface RemotePeer {
  peerId: PeerId
  connection: StubbedInstance<Connection>
  incomingHandler(stream: Stream, connection: Connection): void
}

function createComponents (): StubbedComponents {
  return {
    registrar: stubInterface<Registrar>({
      register: sinon.stub().resolves('topology-id')
    }),
    connectionManager: stubInterface<ConnectionManager>({
      getConnections: () => []
    }),
    logger: defaultLogger()
  }
}

function createService (components: StubbedComponents, init: WaggleInit = {}): WaggleService {
  return new WaggleService(components, init)
}

function incomingHandlerOf (components: StubbedComponents): (stream: Stream, connection: Connection) => void {
  const handler = components.registrar.handle.getCall(0)?.args[1]

  if (handler == null) {
    throw new Error('handle was not called')
  }

  return handler as any
}

async function remotePeer (components: StubbedComponents): Promise<RemotePeer> {
  const peerId = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
  const connection = stubInterface<Connection>({
    status: 'open'
  })
  connection.remotePeer = peerId

  return {
    peerId,
    connection,
    incomingHandler: incomingHandlerOf(components)
  }
}

/**
 * Simulates the remote end subscribing to a topic on the service: opens a
 * stream pair, hands the inbound side to the service's stream handler, and
 * sends the subscription on the outbound side.
 */
async function remoteSubscribes (remote: RemotePeer, topicId: Uint8Array): Promise<{ remoteStream: Stream, frames: Frame[] }> {
  const [outbound, inbound] = await streamPair()

  remote.incomingHandler(inbound, remote.connection)
  outbound.send(encodeSubscription(topicId, limits))

  const frames: Frame[] = []
  const decoder = new FrameDecoder('opener', limits)

  outbound.addEventListener('message', (evt) => {
    for (const frame of decoder.decode(evt.data)) {
      frames.push(frame)
    }
  })

  return { remoteStream: outbound, frames }
}

async function until (predicate: () => boolean, timeout = 2_000): Promise<void> {
  const started = Date.now()

  while (!predicate()) {
    if (Date.now() - started > timeout) {
      throw new Error('condition not reached in time')
    }

    await new Promise(resolve => setTimeout(resolve, 10))
  }
}

describe('waggle service', () => {
  let components: StubbedComponents
  let service: WaggleService

  beforeEach(() => {
    components = createComponents()
    service = createService(components)
  })

  afterEach(async () => {
    sinon.restore()
    await stop(service)
  })

  it('registers the protocol with explicit stream limits on start', async () => {
    await start(service)

    expect(components.registrar.handle.calledWith(PROTOCOL)).to.be.true()

    const options = components.registrar.handle.getCall(0).args[2]
    expect(options).to.have.property('maxInboundStreams').that.is.a('number')
    expect(options).to.have.property('maxOutboundStreams').that.is.a('number')

    expect(components.registrar.register.calledWith(PROTOCOL)).to.be.true()
  })

  it('unregisters on stop', async () => {
    await start(service)
    await stop(service)

    expect(components.registrar.unhandle.calledWith(PROTOCOL)).to.be.true()
    expect(components.registrar.unregister.calledWith('topology-id')).to.be.true()
  })

  it('supports subscribe before start', async () => {
    const store = new ChunkedObjectStore({ chunkCount: 4 })

    await service.subscribe(topic, store.handler())

    expect(service.getTopics()).to.have.lengthOf(1)
    expect(service.getTopics()[0]).to.equalBytes(topic)

    await start(service)
  })

  it('throws on duplicate subscribe', async () => {
    const store = new ChunkedObjectStore({ chunkCount: 4 })

    await service.subscribe(topic, store.handler())
    await expect(service.subscribe(topic, store.handler())).to.eventually.be.rejected
      .with.property('name', 'AlreadySubscribedError')
  })

  it('throws when publishing without a subscription', async () => {
    await start(service)

    await expect(service.publish(topic, objectId)).to.eventually.be.rejected
      .with.property('name', 'NotSubscribedError')
  })

  it('throws on an invalid object id', async () => {
    const store = new ChunkedObjectStore({ chunkCount: 1 })

    await service.subscribe(topic, store.handler())
    await start(service)

    await expect(service.publish(topic, new Uint8Array(0))).to.eventually.be.rejected
      .with.property('name', 'InvalidObjectIdError')
    await expect(service.advertise(topic, new Uint8Array(2_048))).to.eventually.be.rejected
      .with.property('name', 'InvalidObjectIdError')
  })

  it('emits peer:subscribe and tracks subscribers when a remote subscribes', async () => {
    await start(service)

    const remote = await remotePeer(components)
    const subscribed = once<{ peerId: PeerId, topic: Uint8Array }>(service, 'peer:subscribe')

    await remoteSubscribes(remote, topic)

    const evt = await subscribed
    expect(evt.detail.peerId.toString()).to.equal(remote.peerId.toString())
    expect(evt.detail.topic).to.equalBytes(topic)

    expect(service.getSubscribers(topic).map(peerId => peerId.toString())).to.deep.equal([remote.peerId.toString()])
  })

  it('emits peer:unsubscribe when the remote closes its subscription stream', async () => {
    await start(service)

    const remote = await remotePeer(components)
    const { remoteStream } = await remoteSubscribes(remote, topic)

    await until(() => service.getSubscribers(topic).length === 1)

    const unsubscribed = once(service, 'peer:unsubscribe')
    await remoteStream.close()
    await unsubscribed

    expect(service.getSubscribers(topic)).to.have.lengthOf(0)
  })

  it('publishes pieces to a subscribed peer', async () => {
    const store = new ChunkedObjectStore({ chunkCount: 2 })
    store.put(objectId, 0, uint8ArrayFromString('chunk-0'))
    store.put(objectId, 1, uint8ArrayFromString('chunk-1'))

    await service.subscribe(topic, store.handler())
    await start(service)

    const remote = await remotePeer(components)
    const { frames } = await remoteSubscribes(remote, topic)

    await until(() => service.getSubscribers(topic).length === 1)

    const result = await service.publish(topic, objectId)

    expect(result.sentTo.map(peerId => peerId.toString())).to.deep.equal([remote.peerId.toString()])

    await until(() => frames.length === 1)
    const frame = frames[0]

    expect(frame.type).to.equal('pieces')

    if (frame.type === 'pieces') {
      expect(frame.objectId).to.equalBytes(objectId)
      expect(frame.pieces).to.be.ok()
      expect(frame.piecesMetadata).to.be.ok()
    }
  })

  it('coalesces publish and advertise for the same object into one frame', async () => {
    const store = new ChunkedObjectStore({ chunkCount: 1 })
    store.put(objectId, 0, uint8ArrayFromString('chunk-0'))

    await service.subscribe(topic, store.handler())
    await start(service)

    const remote = await remotePeer(components)
    const { frames } = await remoteSubscribes(remote, topic)

    await until(() => service.getSubscribers(topic).length === 1)

    const [published] = await Promise.all([
      service.publish(topic, objectId),
      service.advertise(topic, objectId)
    ])

    expect(published.sentTo).to.have.lengthOf(1)

    await until(() => frames.length === 1)
    await new Promise(resolve => setTimeout(resolve, 100))
    expect(frames).to.have.lengthOf(1)
  })

  it('opens a subscription stream when a peer connects and closes it on unsubscribe', async () => {
    const store = new ChunkedObjectStore({ chunkCount: 1 })

    await service.subscribe(topic, store.handler())
    await start(service)

    const peerId = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
    const [outbound, inbound] = await streamPair()
    const connection = stubInterface<Connection>({ status: 'open' })
    connection.remotePeer = peerId
    connection.newStream.resolves(outbound)

    const topology = components.registrar.register.getCall(0).args[1]
    topology.onConnect?.(peerId, connection)

    await until(() => connection.newStream.called)

    const receivedSubscription: Uint8Array[] = []
    const decoder = new FrameDecoder('acceptor', limits)

    inbound.addEventListener('message', (evt) => {
      for (const frame of decoder.decode(evt.data)) {
        if (frame.type === 'subscription') {
          receivedSubscription.push(frame.topicId)
        }
      }
    })

    await until(() => receivedSubscription.length === 1)
    expect(receivedSubscription[0]).to.equalBytes(topic)

    let remoteSawUnsubscribe = false

    inbound.addEventListener('remoteCloseWrite', () => {
      remoteSawUnsubscribe = true
    })
    inbound.addEventListener('close', () => {
      remoteSawUnsubscribe = true
    })

    await service.unsubscribe(topic)

    await until(() => remoteSawUnsubscribe)
    expect(outbound.writeStatus).to.not.equal('writable')
  })

  it('treats a throwing handler as ignore and emits handler:error', async () => {
    const store = new ChunkedObjectStore({ chunkCount: 1 })
    const handler = store.handler()
    handler.onPieces = () => {
      throw new Error('application bug')
    }

    await service.subscribe(topic, handler)
    await start(service)

    const peerId = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
    const [outbound, inbound] = await streamPair()
    const connection = stubInterface<Connection>({ status: 'open' })
    connection.remotePeer = peerId
    connection.newStream.resolves(outbound)

    const topology = components.registrar.register.getCall(0).args[1]
    topology.onConnect?.(peerId, connection)

    await until(() => connection.newStream.called)

    const errorEvent = once(service, 'handler:error')
    const ignoreEvent = once(service, 'pieces:ignore')

    inbound.send(encodeObjectPieces({
      objectId,
      pieces: uint8ArrayFromString('data')
    }, limits))

    await errorEvent
    await ignoreEvent
  })

  it('resolves an in-flight publish when the topic is unsubscribed in the same tick', async () => {
    const store = new ChunkedObjectStore({ chunkCount: 1 })
    store.put(objectId, 0, uint8ArrayFromString('chunk-0'))

    await service.subscribe(topic, store.handler())
    await start(service)

    const result = service.publish(topic, objectId)
    await service.unsubscribe(topic)

    const published = await result
    expect(published.sentTo).to.have.lengthOf(0)
  })

  it('resolves an in-flight publish when stop() races the flush', async () => {
    const store = new ChunkedObjectStore({ chunkCount: 1 })
    store.put(objectId, 0, uint8ArrayFromString('chunk-0'))

    await service.subscribe(topic, store.handler())
    await start(service)

    const result = service.publish(topic, objectId)
    await stop(service)

    await result
  })

  it('a throwing getMetadata neither crashes nor hangs publish', async () => {
    const store = new ChunkedObjectStore({ chunkCount: 1 })
    store.put(objectId, 0, uint8ArrayFromString('chunk-0'))
    const handler = store.handler()
    handler.getMetadata = () => {
      throw new Error('getMetadata bug')
    }

    await service.subscribe(topic, handler)
    await start(service)

    const remote = await remotePeer(components)
    await remoteSubscribes(remote, topic)
    await until(() => service.getSubscribers(topic).length === 1)

    const errorEvent = once(service, 'handler:error')
    const published = await service.publish(topic, objectId)

    expect(published.sentTo).to.have.lengthOf(0)
    await errorEvent
  })

  it('a throwing getPieces in the metadata-response path emits handler:error and keeps the stream', async () => {
    const store = new ChunkedObjectStore({ chunkCount: 1 })
    store.put(objectId, 0, uint8ArrayFromString('chunk-0'))
    const handler = store.handler()
    handler.getPieces = () => {
      throw new Error('getPieces bug')
    }

    await service.subscribe(topic, handler)
    await start(service)

    const remote = await remotePeer(components)
    await remoteSubscribes(remote, topic)
    await until(() => service.getSubscribers(topic).length === 1)

    const [outbound, inbound] = await streamPair()
    remote.connection.newStream.resolves(outbound)

    const topology = components.registrar.register.getCall(0).args[1]
    topology.onConnect?.(remote.peerId, remote.connection)
    await until(() => remote.connection.newStream.called)

    const errorEvent = once(service, 'handler:error')

    inbound.send(encodeObjectPieces({
      objectId,
      piecesMetadata: uint8ArrayFromString('their-view')
    }, limits))

    await errorEvent
    expect(outbound.status).to.equal('open')
  })

  it('still answers an identical re-advertisement, so lost replies can be retried', async () => {
    const store = new ChunkedObjectStore({ chunkCount: 2 })
    store.put(objectId, 0, uint8ArrayFromString('chunk-0'))
    store.put(objectId, 1, uint8ArrayFromString('chunk-1'))
    const handler = store.handler()
    let getPiecesCalls = 0
    handler.getPieces = (id, remoteMetadata, peer) => {
      getPiecesCalls++
      return undefined
    }

    await service.subscribe(topic, handler)
    await start(service)

    const remote = await remotePeer(components)
    await remoteSubscribes(remote, topic)
    await until(() => service.getSubscribers(topic).length === 1)

    const [outbound, inbound] = await streamPair()
    remote.connection.newStream.resolves(outbound)

    const topology = components.registrar.register.getCall(0).args[1]
    topology.onConnect?.(remote.peerId, remote.connection)
    await until(() => remote.connection.newStream.called)

    const advertisement = encodeObjectPieces({
      objectId,
      piecesMetadata: uint8ArrayFromString('same-view')
    }, limits)

    inbound.send(advertisement)
    await until(() => getPiecesCalls >= 1)
    const callsAfterFirst = getPiecesCalls

    inbound.send(advertisement)
    await until(() => getPiecesCalls > callsAfterFirst)
  })

  it('rate limits advertisements for unknown objects', async () => {
    components = createComponents()
    service = createService(components, {
      metadataRateLimitPoints: 2,
      metadataRateLimitDuration: 60
    })

    const store = new ChunkedObjectStore({ chunkCount: 1 })

    await service.subscribe(topic, store.handler())
    await start(service)

    const peerId = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
    const [outbound, inbound] = await streamPair()
    const connection = stubInterface<Connection>({ status: 'open' })
    connection.remotePeer = peerId
    connection.newStream.resolves(outbound)

    const topology = components.registrar.register.getCall(0).args[1]
    topology.onConnect?.(peerId, connection)
    await until(() => connection.newStream.called)

    const limitEvent = once(service, 'limit:exceeded')

    for (let i = 0; i < 3; i++) {
      inbound.send(encodeObjectPieces({
        objectId: uint8ArrayFromString(`unique-object-${i}`),
        piecesMetadata: uint8ArrayFromString('meta')
      }, limits))
    }

    const evt = await limitEvent
    expect(evt.detail).to.have.property('limit', 'metadata-rate')
  })
})
