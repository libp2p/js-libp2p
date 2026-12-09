import { InvalidParametersError } from '@libp2p/interface'
import { Libp2pRecord } from '@libp2p/record'
import { equals as uint8ArrayEquals } from 'uint8arrays/equals'
import { toString as uint8ArrayToString } from 'uint8arrays/to-string'
import { MissingSelectorError } from '../errors.ts'
import { verifyRecord } from './validators.ts'
import type { SelectFn, Selectors, Validators } from '../index.ts'
import type { AbortOptions, Logger } from '@libp2p/interface'
import type { Datastore, Key } from 'interface-datastore'

/**
 * Returns the selector for the key's namespace, ignoring inherited properties
 */
export function getRecordSelector (selectors: Selectors, key: Uint8Array): SelectFn | undefined {
  const parts = uint8ArrayToString(key).split('/')

  if (parts.length < 3) {
    return
  }

  const namespace = parts[1]

  return Object.hasOwn(selectors, namespace) ? selectors[namespace] : undefined
}

export interface StoredRecordContext {
  datastore: Datastore
  selectors: Selectors
  validators: Validators
  log: Logger
}

/**
 * Returns true when the record stored under `dsKey` is preferred by the
 * namespace selector over `value`.
 *
 * An identical value is never stale, so republishing a record refreshes it.
 * A stored record that cannot be deserialized or no longer validates never
 * blocks a replacement.
 */
export async function isStaleRecord (key: Uint8Array, value: Uint8Array, dsKey: Key, context: StoredRecordContext, options?: AbortOptions): Promise<boolean> {
  const selector = getRecordSelector(context.selectors, key)

  if (selector == null) {
    return false
  }

  let raw: Uint8Array

  try {
    raw = await context.datastore.get(dsKey, options)
  } catch (err: any) {
    if (err.name === 'NotFoundError') {
      return false
    }

    throw err
  }

  let existing: Libp2pRecord

  try {
    existing = Libp2pRecord.deserialize(raw)
  } catch (err) {
    context.log.error('stored record for key %b is corrupt, allowing replacement - %e', key, err)
    return false
  }

  if (uint8ArrayEquals(existing.value, value)) {
    return false
  }

  try {
    await verifyRecord(context.validators, existing, options)
  } catch (err) {
    options?.signal?.throwIfAborted()
    context.log('stored record for key %b no longer validates, allowing replacement - %e', key, err)
    return false
  }

  return await selector(key, [value, existing.value]) !== 0
}

/**
 * Select the best record out of the given records
 */
export async function bestRecord (selectors: Selectors, k: Uint8Array, records: Uint8Array[]): Promise<number> {
  if (records.length === 0) {
    throw new InvalidParametersError('No records given')
  }

  const selector = getRecordSelector(selectors, k)

  if (selector == null) {
    const kStr = uint8ArrayToString(k)
    const parts = kStr.split('/')

    if (parts.length < 3) {
      throw new InvalidParametersError('Record key does not have a selector function')
    }

    throw new MissingSelectorError(`No selector function configured for key type "${parts[1]}"`)
  }

  if (records.length === 1) {
    return 0
  }

  return selector(k, records)
}

/**
 * Best record selector, for public key records.
 * Simply returns the first record, as all valid public key
 * records are equal
 */
function publicKey (k: Uint8Array, records: Uint8Array[]): number {
  return 0
}

export const selectors: Selectors = {
  pk: publicKey
}
