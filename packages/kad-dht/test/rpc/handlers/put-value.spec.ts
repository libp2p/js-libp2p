/* eslint-env mocha */
/* eslint max-nested-callbacks: ["error", 8] */

import { defaultLogger } from '@libp2p/logger'
import { Libp2pRecord } from '@libp2p/record'
import { expect } from 'aegir/chai'
import { MemoryDatastore } from 'datastore-core'
import delay from 'delay'
import sinon from 'sinon'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { MessageType } from '../../../src/message/dht.ts'
import { RecordLocks } from '../../../src/record/locks.ts'
import { PutValueHandler } from '../../../src/rpc/handlers/put-value.ts'
import * as utils from '../../../src/utils.ts'
import { createPeerIdWithPrivateKey } from '../../utils/create-peer-id.ts'
import type { Selectors, Validators } from '../../../src/index.ts'
import type { Message } from '../../../src/message/dht.ts'
import type { PeerAndKey } from '../../utils/create-peer-id.ts'
import type { Datastore } from 'interface-datastore'

const T = MessageType.PUT_VALUE

describe('rpc - handlers - PutValue', () => {
  let sourcePeer: PeerAndKey
  let handler: PutValueHandler
  let datastore: Datastore
  let validators: Validators
  let selectors: Selectors
  let recordLocks: RecordLocks

  beforeEach(async () => {
    sourcePeer = await createPeerIdWithPrivateKey()
    datastore = new MemoryDatastore()
    validators = {}
    selectors = {}
    recordLocks = new RecordLocks()

    const components = {
      datastore,
      logger: defaultLogger()
    }

    handler = new PutValueHandler(components, {
      validators,
      selectors,
      recordLocks,
      logPrefix: 'dht',
      datastorePrefix: '/dht'
    })
  })

  it('errors on missing record', async () => {
    const msg: Message = {
      type: T,
      key: uint8ArrayFromString('hello'),
      closer: [],
      providers: []
    }

    try {
      await handler.handle(sourcePeer.peerId, msg)
    } catch (err: any) {
      expect(err.name).to.equal('InvalidMessageError')
      return
    }

    throw new Error('should error on missing record')
  })

  it('stores the record in the datastore', async () => {
    const recordKey = uint8ArrayFromString('/val/hello')
    const msg: Message = {
      type: T,
      key: recordKey,
      closer: [],
      providers: []
    }
    const record = new Libp2pRecord(
      recordKey,
      uint8ArrayFromString('world'),
      new Date()
    )
    msg.record = record.serialize()
    validators.val = async () => {}

    const response = await handler.handle(sourcePeer.peerId, msg)
    expect(response).to.deep.equal(msg)

    const key = utils.bufferToRecordKey('/dht/record', recordKey)
    const res = await datastore.get(key)

    const rec = Libp2pRecord.deserialize(res)

    expect(rec).to.have.property('key').eql(recordKey)

    if (rec.timeReceived == null) {
      throw new Error('Libp2pRecord timeReceived not set')
    }

    // make sure some time has passed
    await delay(10)
    expect(rec.timeReceived.getTime()).to.be.lessThan(Date.now())
  })

  it('rejects a record whose key does not match the message key', async () => {
    const msg: Message = {
      type: T,
      key: uint8ArrayFromString('/val/hello'),
      closer: [],
      providers: [],
      record: new Libp2pRecord(
        uint8ArrayFromString('/val/other'),
        uint8ArrayFromString('world'),
        new Date()
      ).serialize()
    }
    validators.val = async () => {}

    await expect(handler.handle(sourcePeer.peerId, msg)).to.eventually.be.rejected
      .with.property('name', 'InvalidMessageError')
    expect(await datastore.has(utils.bufferToRecordKey('/dht/record', uint8ArrayFromString('/val/other')))).to.be.false()
  })

  it('rejects a record when the message has no key', async () => {
    const recordKey = uint8ArrayFromString('/val/hello')
    const msg: Message = {
      type: T,
      closer: [],
      providers: [],
      record: new Libp2pRecord(recordKey, uint8ArrayFromString('world'), new Date()).serialize()
    }
    validators.val = async () => {}

    await expect(handler.handle(sourcePeer.peerId, msg)).to.eventually.be.rejected
      .with.property('name', 'InvalidMessageError')
    expect(await datastore.has(utils.bufferToRecordKey('/dht/record', recordKey))).to.be.false()
  })

  it('does not store records whose key has no namespace', async () => {
    const craftedKey = new Uint8Array([0x01, 0x02, 0x03])
    const record = new Libp2pRecord(
      craftedKey,
      uint8ArrayFromString('world'),
      new Date()
    )
    const msg: Message = {
      type: T,
      key: craftedKey,
      record: record.serialize(),
      closer: [],
      providers: []
    }

    await expect(handler.handle(sourcePeer.peerId, msg)).to.eventually.be.rejected
      .with.property('name', 'InvalidParametersError')

    const key = utils.bufferToRecordKey('/dht/record', craftedKey)
    expect(await datastore.has(key)).to.equal(false)
  })

  describe('with a namespace selector', () => {
    const key = uint8ArrayFromString('/val/hello')
    const dsKey = utils.bufferToRecordKey('/dht/record', key)
    const storedAt = new Date('2020-01-01T00:00:00.000Z')

    // values are a single sequence number byte, the highest one wins
    const highestSeq = (k: Uint8Array, records: Uint8Array[]): number => {
      return records.reduce((best, record, i) => record[0] > records[best][0] ? i : best, 0)
    }

    async function storeExisting (value: Uint8Array): Promise<void> {
      await datastore.put(dsKey, new Libp2pRecord(key, value, storedAt).serialize())
    }

    function putMessage (value: Uint8Array, timeReceived = new Date()): Message {
      return {
        type: T,
        key,
        closer: [],
        providers: [],
        record: new Libp2pRecord(key, value, timeReceived).serialize()
      }
    }

    async function getStored (): Promise<Libp2pRecord> {
      return Libp2pRecord.deserialize(await datastore.get(dsKey))
    }

    beforeEach(() => {
      validators.val = async () => {}
      selectors.val = highestSeq
    })

    it('rejects an older record and keeps the stored one', async () => {
      await storeExisting(Uint8Array.of(2))

      await expect(handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(1))))
        .to.eventually.be.rejected.with.property('name', 'StaleRecordError')

      const stored = await getStored()
      expect(stored.value).to.equalBytes(Uint8Array.of(2))
      expect(stored.timeReceived.getTime()).to.equal(storedAt.getTime())
    })

    it('replaces the stored record with a newer one', async () => {
      await storeExisting(Uint8Array.of(1))

      await handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(2)))

      expect((await getStored()).value).to.equalBytes(Uint8Array.of(2))
    })

    it('stores again and refreshes timeReceived when the record is identical to the stored one', async () => {
      // a selector that always keeps the stored record must not stop a peer
      // that cannot re-sign a record from refreshing it
      selectors.val = () => 1
      await storeExisting(Uint8Array.of(1))

      // the sender's timestamp must not be kept
      await handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(1), storedAt))

      const stored = await getStored()
      expect(stored.value).to.equalBytes(Uint8Array.of(1))
      expect(stored.timeReceived.getTime()).to.be.greaterThan(storedAt.getTime())
    })

    it('passes the incoming value first and the stored value second', async () => {
      const selector = sinon.stub().returns(0)
      selectors.val = selector
      await storeExisting(Uint8Array.of(1))

      await handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(2)))

      expect(selector.calledOnce).to.be.true()
      expect(selector.getCall(0).args[0]).to.equalBytes(key)
      expect(selector.getCall(0).args[1]).to.deep.equal([Uint8Array.of(2), Uint8Array.of(1)])
    })

    it('does not store the record when reading the stored one fails', async () => {
      await storeExisting(Uint8Array.of(1))
      const err = new Error('Datastore failed')
      sinon.stub(datastore, 'get').rejects(err)
      const put = sinon.spy(datastore, 'put')

      await expect(handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(2))))
        .to.eventually.be.rejectedWith(err)
      expect(put.called).to.be.false()
    })

    it('accepts a newer record after refusing a stale one', async () => {
      await storeExisting(Uint8Array.of(2))

      await expect(handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(1))))
        .to.eventually.be.rejected.with.property('name', 'StaleRecordError')
      await handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(3)))

      expect((await getStored()).value).to.equalBytes(Uint8Array.of(3))
    })

    it('awaits async selectors', async () => {
      selectors.val = async (k, records) => highestSeq(k, records)
      await storeExisting(Uint8Array.of(1))

      await handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(2)))
      expect((await getStored()).value).to.equalBytes(Uint8Array.of(2))

      await expect(handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(1))))
        .to.eventually.be.rejected.with.property('name', 'StaleRecordError')
      expect((await getStored()).value).to.equalBytes(Uint8Array.of(2))
    })

    it('treats any non-zero selector result as keeping the stored record', async () => {
      selectors.val = () => -1
      await storeExisting(Uint8Array.of(1))

      await expect(handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(2))))
        .to.eventually.be.rejected.with.property('name', 'StaleRecordError')
      expect((await getStored()).value).to.equalBytes(Uint8Array.of(1))
    })

    it('refuses the record and keeps the stored one when the selector throws', async () => {
      const err = new Error('Selector failed')
      selectors.val = () => { throw err }
      await storeExisting(Uint8Array.of(1))

      await expect(handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(2))))
        .to.eventually.be.rejectedWith(err)
      expect((await getStored()).value).to.equalBytes(Uint8Array.of(1))

      // the key is not left locked
      selectors.val = highestSeq
      await handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(2)))
      expect((await getStored()).value).to.equalBytes(Uint8Array.of(2))
    })

    it('replaces a stored record that no longer validates', async () => {
      await storeExisting(Uint8Array.of(2))
      validators.val = async (k, value) => {
        if (value[0] === 2) {
          throw new Error('Expired')
        }
      }

      await handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(1)))

      expect((await getStored()).value).to.equalBytes(Uint8Array.of(1))
    })

    it('does not let a slower check for an older record overwrite a concurrent newer one', async () => {
      // slow the check for seq 1 so, without the lock, it would finish after seq 3 is written
      selectors.val = async (k, records) => {
        if (records[0][0] === 1) {
          await delay(50)
        }

        return highestSeq(k, records)
      }
      await storeExisting(Uint8Array.of(0))

      const results = await Promise.allSettled([
        handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(3))),
        handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(1)))
      ])

      expect(results.map(r => r.status)).to.deep.equal(['fulfilled', 'rejected'])
      expect((await getStored()).value).to.equalBytes(Uint8Array.of(3))
    })

    it('stops waiting for the record lock when the signal aborts', async () => {
      let release = (): void => {}
      const held = recordLocks.run(dsKey.toString(), async () => new Promise<void>(resolve => { release = resolve }))

      await expect(handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(1)), {
        signal: AbortSignal.timeout(10)
      })).to.eventually.be.rejected.with.property('name', 'TimeoutError')

      release()
      await held
      await recordLocks.run(dsKey.toString(), async () => {})

      expect(await datastore.has(dsKey)).to.be.false()
    })

    it('replaces a stored record that cannot be deserialized', async () => {
      await datastore.put(dsKey, uint8ArrayFromString('not a record'))

      await handler.handle(sourcePeer.peerId, putMessage(Uint8Array.of(1)))

      expect((await getStored()).value).to.equalBytes(Uint8Array.of(1))
    })
  })

  it('replaces the stored record when the namespace has no selector', async () => {
    const key = uint8ArrayFromString('/val/hello')
    const dsKey = utils.bufferToRecordKey('/dht/record', key)
    validators.val = async () => {}

    await datastore.put(dsKey, new Libp2pRecord(key, Uint8Array.of(2), new Date()).serialize())

    await handler.handle(sourcePeer.peerId, {
      type: T,
      key,
      closer: [],
      providers: [],
      record: new Libp2pRecord(key, Uint8Array.of(1), new Date()).serialize()
    })

    const stored = Libp2pRecord.deserialize(await datastore.get(dsKey))
    expect(stored.value).to.equalBytes(Uint8Array.of(1))
  })
})
