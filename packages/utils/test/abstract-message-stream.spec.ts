import { defaultLogger } from '@libp2p/logger'
import { expect } from 'aegir/chai'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { AbstractMessageStream } from '../src/abstract-message-stream.ts'
import type { SendResult } from '../src/abstract-message-stream.ts'
import type { AbortOptions } from '@libp2p/interface'
import type { Uint8ArrayList } from 'uint8arraylist'

/**
 * Records the frames that would be sent to the muxer so tests can assert on
 * pause/resume ordering
 */
class RecordingStream extends AbstractMessageStream {
  public readonly frames: string[] = []

  sendData (data: Uint8ArrayList): SendResult {
    return {
      sentBytes: data.byteLength,
      canSendMore: true
    }
  }

  sendReset (): void {
    this.frames.push('reset')
  }

  sendPause (): void {
    this.frames.push('pause')
  }

  sendResume (): void {
    this.frames.push('resume')
  }

  async close (options?: AbortOptions): Promise<void> {
    this.status = 'closed'
    this.readStatus = 'closed'
    this.writeStatus = 'closed'

    options?.signal?.throwIfAborted()
  }
}

describe('abstract message stream', () => {
  let stream: RecordingStream

  beforeEach(() => {
    stream = new RecordingStream({
      log: defaultLogger().forComponent('abstract-message-stream')
    })
  })

  it('should not resume the muxer when a message handler pauses the stream', () => {
    stream.pause()
    stream.addEventListener('message', () => {
      stream.pause()
    })

    // data that arrived while the stream was paused is held in the read buffer
    stream.onData(uint8ArrayFromString('hello world'))

    stream.frames.length = 0
    stream.resume()

    // the handler paused the stream while the buffered data was being
    // dispatched so the muxer must be left paused, otherwise it will keep
    // sending data the stream is not reading
    expect(stream.readStatus).to.equal('paused')
    expect(stream.frames).to.deep.equal(['pause'])
  })

  it('should resume the muxer when the message handler does not pause the stream', () => {
    stream.pause()
    stream.addEventListener('message', () => {})

    stream.onData(uint8ArrayFromString('hello world'))

    stream.frames.length = 0
    stream.resume()

    expect(stream.readStatus).to.equal('readable')
    expect(stream.frames).to.deep.equal(['resume'])
  })

  it('should not resume the muxer when a message handler closes the stream', () => {
    stream.pause()
    stream.addEventListener('message', () => {
      stream.readStatus = 'closed'
    })

    stream.onData(uint8ArrayFromString('hello world'))

    stream.frames.length = 0
    stream.resume()

    expect(stream.frames).to.deep.equal([])
  })
})
