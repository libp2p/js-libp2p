import { UnsupportedOperationError } from '@libp2p/interface'
import { AbstractMultiaddrConnection, repeatingTask } from '@libp2p/utils'
import { Uint8ArrayList } from 'uint8arraylist'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { withArrayBuffer } from 'uint8arrays/with-array-buffer'
import type { AbortOptions, MultiaddrConnection } from '@libp2p/interface'
import type { AbstractMultiaddrConnectionInit, RepeatingTask, SendResult } from '@libp2p/utils'

const DEFAULT_MAX_BUFFERED_AMOUNT = 1024 * 1024 * 4
const DEFAULT_BUFFERED_AMOUNT_POLL_INTERVAL = 10

export interface WebSocketMultiaddrConnectionInit extends Omit<AbstractMultiaddrConnectionInit, 'name'> {
  websocket: WebSocket
  maxBufferedAmount?: number
  bufferedAmountPollInterval?: number
}

class WebSocketMultiaddrConnection extends AbstractMultiaddrConnection {
  private websocket: WebSocket
  private maxBufferedAmount: number
  private checkBufferedAmountTask: RepeatingTask

  constructor (init: WebSocketMultiaddrConnectionInit) {
    super(init)

    this.websocket = init.websocket
    this.maxBufferedAmount = init.maxBufferedAmount ?? DEFAULT_MAX_BUFFERED_AMOUNT
    this.checkBufferedAmountTask = repeatingTask(this.checkBufferedAmount.bind(this), init.bufferedAmountPollInterval ?? DEFAULT_BUFFERED_AMOUNT_POLL_INTERVAL)

    this.websocket.addEventListener('close', (evt) => {
      this.log('closed - code %d, reason "%s", wasClean %s', evt.code, evt.reason, evt.wasClean)
      this.checkBufferedAmountTask.stop()

      if (!evt.wasClean) {
        this.onRemoteReset()
        return
      }

      this.onTransportClosed()
    }, { once: true })

    this.websocket.addEventListener('message', (evt) => {
      try {
        let buf: Uint8Array

        if (typeof evt.data === 'string') {
          buf = uint8ArrayFromString(evt.data)
        } else if (evt.data instanceof ArrayBuffer) {
          buf = new Uint8Array(evt.data, 0, evt.data.byteLength)
        } else {
          this.abort(new Error('Incorrect binary type'))
          return
        }

        this.onData(buf)
      } catch (err: any) {
        this.log.error('error receiving data - %e', err)
      }
    })
  }

  sendData (data: Uint8ArrayList): SendResult {
    for (const buf of data) {
      this.websocket.send(withArrayBuffer(buf))
    }

    const canSendMore = this.websocket.bufferedAmount < this.maxBufferedAmount

    if (!canSendMore) {
      this.checkBufferedAmountTask.start()
    }

    return {
      sentBytes: data.byteLength,
      canSendMore
    }
  }

  sendReset (): void {
    // 1006 (abnormal closure) may not be sent in a close frame, so `close(1006)`
    // throws. `ws` sockets can be torn down without a closing handshake, the
    // browser API can only start one
    const websocket: WebSocket & { terminate?(): void } = this.websocket

    if (typeof websocket.terminate === 'function') {
      websocket.terminate()
    } else {
      websocket.close()
    }
  }

  async sendClose (options?: AbortOptions): Promise<void> {
    this.websocket.close()
    options?.signal?.throwIfAborted()
  }

  sendPause (): void {
    // read backpressure is not supported
  }

  sendResume (): void {
    // read backpressure is not supported
  }

  private checkBufferedAmount (): void {
    this.log('buffered amount now %d', this.websocket.bufferedAmount)

    if (this.websocket.bufferedAmount === 0) {
      this.checkBufferedAmountTask.stop()
      this.safeDispatchEvent('drain')
    }
  }
}

// Convert a stream into a MultiaddrConnection
// https://github.com/libp2p/interface-transport#multiaddrconnection
export function webSocketToMaConn (init: WebSocketMultiaddrConnectionInit): MultiaddrConnection {
  const bufferedAmount = init.websocket.bufferedAmount

  if (typeof bufferedAmount !== 'number' || !Number.isFinite(bufferedAmount) || bufferedAmount < 0) {
    // Without a buffer count it is impossible to apply write backpressure. Do
    // not silently treat a missing implementation as an empty write queue.
    try {
      init.websocket.close()
    } catch {
      // Preserve the capability error if the runtime also rejects close().
    }

    throw new UnsupportedOperationError('The WebSocket implementation must provide a finite, non-negative bufferedAmount to support write backpressure')
  }

  return new WebSocketMultiaddrConnection(init)
}
