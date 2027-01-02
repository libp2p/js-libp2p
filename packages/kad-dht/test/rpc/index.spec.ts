import { start } from '@libp2p/interface'
import { defaultLogger } from '@libp2p/logger'
import { persistentPeerStore } from '@libp2p/peer-store'
import { Libp2pRecord } from '@libp2p/record'
import { pbStream, streamPair } from '@libp2p/utils'
import { expect } from 'aegir/chai'
import { MemoryDatastore } from 'datastore-core'
import * as lp from 'it-length-prefixed'
import { TypedEventEmitter } from 'main-event'
import pDefer from 'p-defer'
import Sinon from 'sinon'
import { stubInterface } from 'sinon-ts'
import * as varint from 'uint8-varint'
import { Uint8ArrayList } from 'uint8arraylist'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { MAX_MESSAGE_LENGTH, MAX_REQUEST_MULTIADDRS, MAX_REQUEST_PEERS } from '../../src/constants.ts'
import { Message, MessageType } from '../../src/message/dht.ts'
import { PeerRouting } from '../../src/peer-routing/index.ts'
import { Providers } from '../../src/providers.ts'
import { RecordLocks } from '../../src/record/locks.ts'
import { RoutingTable } from '../../src/routing-table/index.ts'
import { RPC } from '../../src/rpc/index.ts'
import { bufferToRecordKey, passthroughMapper } from '../../src/utils.ts'
import { createPeerIdWithPrivateKey } from '../utils/create-peer-id.ts'
import { CLOSER_FIELD, PROVIDERS_FIELD, repeatEntry } from '../utils/repeat-entry.ts'
import type { Selectors, Validators } from '../../src/index.ts'
import type { RPCComponents } from '../../src/rpc/index.ts'
import type { PeerAndKey } from '../utils/create-peer-id.ts'
import type { Libp2pEvents, Connection, PeerStore } from '@libp2p/interface'
import type { AddressManager } from '@libp2p/interface-internal'
import type { Datastore } from 'interface-datastore'
import type { SinonStubbedInstance } from 'sinon'

describe('rpc', () => {
  let peerId: PeerAndKey
  let rpc: RPC
  let providers: SinonStubbedInstance<Providers>
  let peerRouting: SinonStubbedInstance<PeerRouting>
  let validators: Validators
  let selectors: Selectors
  let datastore: Datastore
  let routingTable: RoutingTable
  let recordLocks: RecordLocks
  let components: RPCComponents

  beforeEach(async () => {
    peerId = await createPeerIdWithPrivateKey()
    datastore = new MemoryDatastore()

    components = {
      peerId: peerId.peerId,
      datastore,
      peerStore: stubInterface<PeerStore>(),
      addressManager: stubInterface<AddressManager>(),
      logger: defaultLogger()
    }
    components.peerStore = persistentPeerStore({
      ...components,
      events: new TypedEventEmitter<Libp2pEvents>()
    })

    await start(...Object.values(components))

    providers = Sinon.createStubInstance(Providers)
    peerRouting = Sinon.createStubInstance(PeerRouting)
    routingTable = Sinon.createStubInstance(RoutingTable)
    validators = {}
    selectors = {}
    recordLocks = new RecordLocks()

    rpc = new RPC(components, {
      routingTable,
      providers,
      peerRouting,
      validators,
      selectors,
      recordLocks,
      logPrefix: '',
      metricsPrefix: '',
      datastorePrefix: '',
      peerInfoMapper: passthroughMapper
    })
  })

  it('calls back with the response', async () => {
    const defer = pDefer()
    const msg: Partial<Message> = {
      type: MessageType.GET_VALUE,
      key: uint8ArrayFromString('hello')
    }

    const validateMessage = (res: Uint8ArrayList[]): void => {
      const msg = Message.decode(res[0])
      expect(msg).to.have.property('key').eql(uint8ArrayFromString('hello'))
      expect(msg).to.have.property('closer').eql([])
      defer.resolve()
    }

    peerRouting.getClosestPeersOffline.resolves([])

    const [outboundStream, incomingStream] = await streamPair()

    outboundStream.addEventListener('message', (evt) => {
      const res: Uint8ArrayList[] = []

      for (const buf of lp.decode([evt.data])) {
        res.push(buf)
      }

      validateMessage(res)
    })

    queueMicrotask(() => {
      outboundStream.send(lp.encode.single(Message.encode(msg)))
    })

    rpc.onIncomingStream(
      incomingStream,
      stubInterface<Connection>()
    )

    await defer.promise
  })

  it('closes the stream gracefully when the remote closes its writable end', async () => {
    const msg: Message = {
      type: MessageType.GET_VALUE,
      key: uint8ArrayFromString('hello'),
      closer: [],
      providers: []
    }

    peerRouting.getClosestPeersOffline.resolves([])

    const [outboundStream, incomingStream] = await streamPair()
    const messages = pbStream(outboundStream).pb(Message)

    const handled = rpc.onIncomingStream(
      incomingStream,
      stubInterface<Connection>()
    )

    await messages.write(msg)
    // the handler waits for a second message once we have the response
    const response = await messages.read()
    expect(response).to.have.property('key').eql(uint8ArrayFromString('hello'))

    await outboundStream.close()
    await handled

    expect(incomingStream.status).to.equal('closed')
  })

  it('resets the stream when a handler throws', async function () {
    this.timeout(5000)

    const [outboundStream, incomingStream] = await streamPair()

    // a PUT_VALUE message with no record makes PutValueHandler.handle throw
    const msg: Partial<Message> = {
      type: MessageType.PUT_VALUE,
      key: uint8ArrayFromString('hello')
    }

    queueMicrotask(() => {
      outboundStream.send(lp.encode.single(Message.encode(msg)))
    })

    await rpc.onIncomingStream(
      incomingStream,
      stubInterface<Connection>()
    )

    expect(incomingStream.status).to.equal('aborted')
  })

  it('refuses a request with too many peers', async () => {
    for (const field of [CLOSER_FIELD, PROVIDERS_FIELD]) {
      const [outboundStream, incomingStream] = await streamPair()

      queueMicrotask(() => {
        outboundStream.send(lp.encode.single(repeatEntry(field, MAX_REQUEST_PEERS + 1)))
      })

      await expect(rpc.onIncomingStream(incomingStream, stubInterface<Connection>()))
        .to.eventually.be.rejected.with.property('name', 'MaxLengthError')
    }
  })

  it('refuses a request with too many multiaddrs for a peer', async () => {
    for (const field of ['closer', 'providers']) {
      const [outboundStream, incomingStream] = await streamPair()
      const msg: Partial<Message> = {
        type: MessageType.PING,
        [field]: [{
          id: peerId.peerId.toMultihash().bytes,
          multiaddrs: new Array(MAX_REQUEST_MULTIADDRS + 1).fill(new Uint8Array())
        }]
      }

      queueMicrotask(() => {
        outboundStream.send(lp.encode.single(Message.encode(msg)))
      })

      await expect(rpc.onIncomingStream(incomingStream, stubInterface<Connection>()))
        .to.eventually.be.rejected.with.property('name', 'MaxLengthError')
    }
  })

  it('refuses a request that is too long before reading all of it', async () => {
    const [outboundStream, incomingStream] = await streamPair()

    queueMicrotask(() => {
      outboundStream.send(varint.encode(MAX_MESSAGE_LENGTH + 1))
    })

    await expect(rpc.onIncomingStream(incomingStream, stubInterface<Connection>()))
      .to.eventually.be.rejected.with.property('name', 'InvalidDataLengthError')
  })

  it('stops an incoming put waiting for a record lock when the message times out', async function () {
    this.timeout(5000)

    const key = uint8ArrayFromString('/val/hello')
    const dsKey = bufferToRecordKey('/record', key)
    validators.val = async () => {}
    const timingOutRpc = new RPC(components, {
      routingTable,
      providers,
      peerRouting,
      validators,
      selectors,
      recordLocks,
      logPrefix: '',
      metricsPrefix: '',
      datastorePrefix: '',
      peerInfoMapper: passthroughMapper,
      incomingMessageTimeout: 300
    })

    let release = (): void => {}
    const held = recordLocks.run(dsKey.toString(), async () => new Promise<void>(resolve => { release = resolve }))

    const [outboundStream, incomingStream] = await streamPair()
    const msg: Partial<Message> = {
      type: MessageType.PUT_VALUE,
      key,
      record: new Libp2pRecord(key, uint8ArrayFromString('world'), new Date()).serialize()
    }

    queueMicrotask(() => {
      outboundStream.send(lp.encode.single(Message.encode(msg)))
    })

    await timingOutRpc.onIncomingStream(
      incomingStream,
      stubInterface<Connection>()
    )

    release()
    await held
    await recordLocks.run(dsKey.toString(), async () => {})

    expect(incomingStream.status).to.equal('aborted')
    expect(await datastore.has(dsKey)).to.be.false()
  })
})
