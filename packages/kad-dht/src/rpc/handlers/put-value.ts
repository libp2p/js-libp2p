import { InvalidMessageError } from '@libp2p/interface'
import { Libp2pRecord } from '@libp2p/record'
import { equals as uint8ArrayEquals } from 'uint8arrays/equals'
import { StaleRecordError } from '../../errors.ts'
import { isStaleRecord } from '../../record/selectors.ts'
import { verifyRecord } from '../../record/validators.ts'
import { bufferToRecordKey } from '../../utils.ts'
import type { Selectors, Validators } from '../../index.ts'
import type { Message } from '../../message/dht.ts'
import type { RecordLocks } from '../../record/locks.ts'
import type { DHTMessageHandler } from '../index.ts'
import type { AbortOptions, ComponentLogger, Logger, PeerId } from '@libp2p/interface'
import type { Datastore } from 'interface-datastore'

export interface PutValueHandlerInit {
  validators: Validators
  selectors: Selectors
  recordLocks: RecordLocks
  logPrefix: string
  datastorePrefix: string
}

export interface PutValueHandlerComponents {
  datastore: Datastore
  logger: ComponentLogger
}

export class PutValueHandler implements DHTMessageHandler {
  private readonly components: PutValueHandlerComponents
  private readonly validators: Validators
  private readonly selectors: Selectors
  private readonly recordLocks: RecordLocks
  private readonly log: Logger
  private readonly datastorePrefix: string

  constructor (components: PutValueHandlerComponents, init: PutValueHandlerInit) {
    const { validators, selectors, recordLocks } = init

    this.components = components
    this.log = components.logger.forComponent(`${init.logPrefix}:rpc:handlers:put-value`)
    this.datastorePrefix = `${init.datastorePrefix}/record`
    this.validators = validators
    this.selectors = selectors
    this.recordLocks = recordLocks
  }

  async handle (peerId: PeerId, msg: Message, options?: AbortOptions): Promise<Message> {
    const key = msg.key
    this.log('%p asked us to store value for key %b', peerId, key)

    if (msg.record == null) {
      this.log.error('empty record from %p', peerId)
      throw new InvalidMessageError(`Empty record from: ${peerId}`)
    }

    try {
      const deserializedRecord = Libp2pRecord.deserialize(msg.record)

      // the message key and the record key must be the same key
      if (key == null || !uint8ArrayEquals(key, deserializedRecord.key)) {
        throw new InvalidMessageError('PUT_VALUE record key did not match the message key')
      }

      await verifyRecord(this.validators, deserializedRecord, options)

      const recordKey = bufferToRecordKey(this.datastorePrefix, deserializedRecord.key)

      await this.recordLocks.run(recordKey.toString(), async () => {
        if (await isStaleRecord(deserializedRecord.key, deserializedRecord.value, recordKey, {
          datastore: this.components.datastore,
          selectors: this.selectors,
          validators: this.validators,
          log: this.log
        }, options)) {
          throw new StaleRecordError()
        }

        deserializedRecord.timeReceived = new Date()
        await this.components.datastore.put(recordKey, deserializedRecord.serialize().subarray(), options)
      }, options)

      this.log('accepted put for key %b under %s', key, recordKey)

      return msg
    } catch (err: any) {
      this.log('failed to accept put for key %b - %e', key, err)
      throw err
    }
  }
}
