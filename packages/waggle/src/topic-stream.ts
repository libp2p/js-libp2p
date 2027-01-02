import { FrameDecoder, encodeSubscription } from './codec.ts'
import type { CodecLimits, PiecesFrame } from './codec.ts'
import type { ProtocolViolationReason } from './index.ts'
import type { Stream } from '@libp2p/interface'
import type { Uint8ArrayList } from 'uint8arraylist'

export interface StreamClosure {
  error?: Error
}

export interface SubscriptionStreamCallbacks {
  onPieces(frame: PiecesFrame): void | Promise<void>
  onDecodeError(err: Error): void
  onClose(closure: StreamClosure): void
}

const MAX_PENDING_FRAMES = 256

/**
 * The stream we opened to subscribe to a topic. It carries exactly one
 * outgoing `TopicSubscription` frame and after that only receives
 * `ObjectPieces` from the peer. Frames are processed sequentially through a
 * bounded queue; a peer that outruns the handler by more than
 * `MAX_PENDING_FRAMES` has its stream aborted. Stream-level pause is not
 * used: the read side can enter a closing state on a remote half-close that
 * makes resuming throw and strands buffered frames.
 */
export class SubscriptionStream {
  public readonly topicKey: string

  private readonly stream: Stream
  private readonly decoder: FrameDecoder
  private readonly callbacks: SubscriptionStreamCallbacks
  private readonly frames: PiecesFrame[]
  private processing: boolean
  private closed: boolean
  private remoteEnded: boolean

  constructor (stream: Stream, topicId: Uint8Array, topicKey: string, limits: CodecLimits, callbacks: SubscriptionStreamCallbacks) {
    this.stream = stream
    this.topicKey = topicKey
    this.decoder = new FrameDecoder('opener', limits)
    this.callbacks = callbacks
    this.frames = []
    this.processing = false
    this.closed = false
    this.remoteEnded = false

    stream.addEventListener('message', (evt) => {
      this.onData(evt.data)
    })

    stream.addEventListener('close', (evt) => {
      if (this.closed) {
        return
      }

      this.closed = true
      callbacks.onClose({ error: evt.error })
    })

    stream.addEventListener('remoteCloseWrite', () => {
      this.remoteEnded = true

      if (!this.processing && this.frames.length === 0) {
        this.finishRemoteEnd()
      }
    })

    stream.send(encodeSubscription(topicId, limits))
  }

  get open (): boolean {
    return !this.closed && this.stream.status === 'open'
  }

  private onData (data: Uint8Array | Uint8ArrayList): void {
    try {
      for (const frame of this.decoder.decode(data)) {
        if (frame.type === 'pieces') {
          this.frames.push(frame)
        }
      }
    } catch (err: any) {
      this.callbacks.onDecodeError(err)
      this.stream.abort(err)
      return
    }

    if (this.frames.length > MAX_PENDING_FRAMES) {
      this.stream.abort(new Error('peer sent frames faster than the handler can process them'))
      return
    }

    this.maybeProcess()
  }

  private maybeProcess (): void {
    if (this.processing || this.closed) {
      return
    }

    if (this.frames.length === 0) {
      if (this.remoteEnded) {
        this.finishRemoteEnd()
      }

      return
    }

    this.processing = true

    void this.processFrames()
      .catch(err => {
        this.stream.abort(err)
      })
      .finally(() => {
        this.processing = false

        if (!this.closed) {
          this.maybeProcess()
        }
      })
  }

  private finishRemoteEnd (): void {
    if (this.closed) {
      return
    }

    this.closed = true
    this.callbacks.onClose({})

    void this.stream.close()
      .catch(err => {
        this.stream.abort(err)
      })
  }

  private async processFrames (): Promise<void> {
    while (this.frames.length > 0 && !this.closed) {
      const frame = this.frames.shift()

      if (frame == null) {
        break
      }

      await this.callbacks.onPieces(frame)
    }
  }

  async close (): Promise<void> {
    if (this.closed) {
      return
    }

    this.closed = true

    await this.stream.close()
      .catch(err => {
        this.stream.abort(err)
      })
  }

  abort (err: Error): void {
    if (this.closed) {
      return
    }

    this.closed = true
    this.stream.abort(err)
  }
}

export type QueueEntryKind = 'metadata' | 'pieces'

interface QueueEntry {
  objectKey: string
  kind: QueueEntryKind
  frame: Uint8ArrayList
}

export interface DeliveryStreamCallbacks {
  onSubscription(topicId: Uint8Array): boolean
  onViolation(err: Error, reason: ProtocolViolationReason): void
  onSlow(): void
  onMetadataDropped(objectKey: string): void
  onClose(closure: StreamClosure): void
}

export interface DeliveryStreamInit {
  firstFrameTimeout: number
  maxQueueBytes: number
}

/**
 * A stream a remote peer opened to subscribe to a topic. It carries exactly
 * one incoming `TopicSubscription` frame, read under a timeout, and after that
 * only sends `ObjectPieces` to the peer from a bounded queue. Under pressure a
 * queued metadata frame for the same object is superseded in place, then the
 * oldest queued metadata frames are dropped, then new frames are refused and
 * the peer is reported as slow.
 */
export class DeliveryStream {
  public topicKey?: string

  private readonly stream: Stream
  private readonly decoder: FrameDecoder
  private readonly callbacks: DeliveryStreamCallbacks
  private readonly maxQueueBytes: number
  private readonly queue: QueueEntry[]
  private queueBytes: number
  private firstFrameTimer?: ReturnType<typeof setTimeout>
  private closed: boolean

  constructor (stream: Stream, limits: CodecLimits, init: DeliveryStreamInit, callbacks: DeliveryStreamCallbacks) {
    this.stream = stream
    this.decoder = new FrameDecoder('acceptor', limits)
    this.callbacks = callbacks
    this.maxQueueBytes = init.maxQueueBytes
    this.queue = []
    this.queueBytes = 0
    this.closed = false

    this.firstFrameTimer = setTimeout(() => {
      const err = new Error('no subscription received within the first-frame timeout')
      callbacks.onViolation(err, 'no-subscription')
      stream.abort(err)
    }, init.firstFrameTimeout)

    stream.addEventListener('message', (evt) => {
      this.onData(evt.data)
    })

    stream.addEventListener('drain', () => {
      this.flush()
    })

    stream.addEventListener('close', (evt) => {
      this.onStreamClose(evt.error)
    })

    stream.addEventListener('remoteCloseWrite', () => {
      this.onRemoteUnsubscribe()
    })
  }

  /**
   * The opener closing its writable end is the unsubscribe signal; the stream
   * may still be open for our writes, so a full 'close' may never arrive.
   */
  private onRemoteUnsubscribe (): void {
    if (this.closed) {
      return
    }

    this.closed = true
    clearTimeout(this.firstFrameTimer)
    this.drainQueue()
    this.callbacks.onClose({})

    void this.stream.close()
      .catch(err => {
        this.stream.abort(err)
      })
  }

  get open (): boolean {
    return !this.closed && this.stream.status === 'open'
  }

  get subscribed (): boolean {
    return this.topicKey != null
  }

  private onData (data: Uint8Array | Uint8ArrayList): void {
    try {
      for (const frame of this.decoder.decode(data)) {
        if (frame.type !== 'subscription') {
          continue
        }

        clearTimeout(this.firstFrameTimer)
        this.firstFrameTimer = undefined

        if (!this.callbacks.onSubscription(frame.topicId)) {
          this.stream.abort(new Error('subscription rejected'))
          return
        }
      }
    } catch (err: any) {
      this.callbacks.onViolation(err, err.name === 'ProtocolViolationError' ? 'frame-after-subscription' : 'invalid-frame')
      this.stream.abort(err)
    }
  }

  send (objectKey: string, kind: QueueEntryKind, frame: Uint8ArrayList): boolean {
    if (this.closed || this.stream.writeStatus !== 'writable') {
      return false
    }

    let superseded = false

    if (kind === 'metadata') {
      for (let i = 0; i < this.queue.length; i++) {
        if (this.queue[i].kind === 'metadata' && this.queue[i].objectKey === objectKey) {
          this.queueBytes -= this.queue[i].frame.byteLength
          this.queue.splice(i, 1)
          superseded = true
          break
        }
      }
    }

    if (!this.stream.writableNeedsDrain && this.queue.length === 0 && this.trySendNow(frame)) {
      return true
    }

    while (this.queueBytes + frame.byteLength > this.maxQueueBytes) {
      if (!this.dropOldestMetadata()) {
        break
      }
    }

    if (this.queueBytes + frame.byteLength > this.maxQueueBytes) {
      if (superseded) {
        this.callbacks.onMetadataDropped(objectKey)
      }

      this.callbacks.onSlow()
      return false
    }

    this.queue.push({ objectKey, kind, frame })
    this.queueBytes += frame.byteLength

    return true
  }

  private trySendNow (frame: Uint8ArrayList): boolean {
    try {
      this.stream.send(frame)
      return true
    } catch {
      return false
    }
  }

  private dropOldestMetadata (): boolean {
    for (let i = 0; i < this.queue.length; i++) {
      if (this.queue[i].kind === 'metadata') {
        const dropped = this.queue[i]
        this.queueBytes -= dropped.frame.byteLength
        this.queue.splice(i, 1)
        this.callbacks.onMetadataDropped(dropped.objectKey)
        return true
      }
    }

    return false
  }

  private flush (): void {
    while (this.queue.length > 0 && !this.stream.writableNeedsDrain) {
      const entry = this.queue[0]

      this.queue.shift()
      this.queueBytes -= entry.frame.byteLength

      try {
        if (!this.stream.send(entry.frame)) {
          break
        }
      } catch {
        this.queue.unshift(entry)
        this.queueBytes += entry.frame.byteLength
        break
      }
    }
  }

  /**
   * Reports queued metadata frames that will never be sent, so the caller can
   * roll back its last-sent bookkeeping, then discards the queue.
   */
  private drainQueue (): void {
    const entries = this.queue.splice(0, this.queue.length)
    this.queueBytes = 0

    for (const entry of entries) {
      if (entry.kind === 'metadata') {
        this.callbacks.onMetadataDropped(entry.objectKey)
      }
    }
  }

  private onStreamClose (error?: Error): void {
    if (this.closed) {
      return
    }

    this.closed = true
    clearTimeout(this.firstFrameTimer)
    this.drainQueue()
    this.callbacks.onClose({ error })
  }

  async close (): Promise<void> {
    if (this.closed) {
      return
    }

    this.closed = true
    clearTimeout(this.firstFrameTimer)
    this.drainQueue()

    await this.stream.close()
      .catch(err => {
        this.stream.abort(err)
      })
  }

  abort (err: Error): void {
    if (this.closed) {
      return
    }

    this.closed = true
    clearTimeout(this.firstFrameTimer)
    this.drainQueue()
    this.stream.abort(err)
  }
}
