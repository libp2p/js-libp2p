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

    // Some WebSocket implementations (notably React Native) don't expose
    // `bufferedAmount`. When unavailable, treat it as 0; we can't track
    // backpressure, but at least writes proceed instead of blocking forever
    // waiting for a 'drain' event, the implementation never emits.
    const bufferedAmount = typeof this.websocket.bufferedAmount === 'number'
      ? this.websocket.bufferedAmount
      : 0
    const canSendMore = bufferedAmount < this.maxBufferedAmount

    if (!canSendMore) {
      this.checkBufferedAmountTask.start()
    }

    return {
      sentBytes: data.byteLength,
      canSendMore
    }
  }

  sendReset (): void {
    // `close` may not fire until the closing handshake completes, so stop polling now
    this.checkBufferedAmountTask.stop()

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
    const bufferedAmount = typeof this.websocket.bufferedAmount === 'number'
      ? this.websocket.bufferedAmount
      : 0
    this.log('buffered amount now %d', bufferedAmount)
    if (bufferedAmount === 0) {
      this.checkBufferedAmountTask.stop()
      this.safeDispatchEvent('drain')
    }
  }
}

// Convert a stream into a MultiaddrConnection
// https://github.com/libp2p/interface-transport#multiaddrconnection
export function webSocketToMaConn (init: WebSocketMultiaddrConnectionInit): MultiaddrConnection {
  return new WebSocketMultiaddrConnection(init)
}
