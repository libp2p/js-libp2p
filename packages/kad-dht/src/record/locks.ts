import { raceSignal } from 'race-signal'
import type { AbortOptions } from '@libp2p/interface'

/**
 * Runs tasks for the same key one after another so a stored record cannot
 * change between reading it and writing its replacement
 */
export class RecordLocks {
  private readonly tails = new Map<string, Promise<void>>()

  /**
   * `options.signal` only aborts waiting for the lock, `fn` must observe it itself
   */
  async run <T> (key: string, fn: () => Promise<T>, options?: AbortOptions): Promise<T> {
    const previous = this.tails.get(key) ?? Promise.resolve()
    let release = (): void => {}
    const current = new Promise<void>(resolve => {
      release = resolve
    })
    const tail = previous.then(async () => current)
    this.tails.set(key, tail)

    try {
      await raceSignal(previous, options?.signal)
      return await fn()
    } finally {
      release()

      // wait for the tail so an aborted waiter cannot unlock a key an earlier holder still uses
      void tail.then(() => {
        if (this.tails.get(key) === tail) {
          this.tails.delete(key)
        }
      })
    }
  }
}
