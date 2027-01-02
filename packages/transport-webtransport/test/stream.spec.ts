import { defaultLogger } from '@libp2p/logger'
import { expect } from 'aegir/chai'
import { pEvent } from 'p-event'
import { webtransportBiDiStreamToStream } from '../src/stream.ts'
import type { WebTransportStream } from '../src/stream.ts'

describe('WebTransport stream', () => {
  let remote: ReadableStreamDefaultController<Uint8Array>
  let cancelled: boolean
  let stream: WebTransportStream
  let received: number[]

  beforeEach(() => {
    cancelled = false
    received = []

    stream = webtransportBiDiStreamToStream({
      readable: new ReadableStream<Uint8Array>({
        start (controller) {
          remote = controller
        },
        cancel () {
          cancelled = true
        }
      }),
      writable: new WritableStream<Uint8Array>()
    }, '1', 'outbound', defaultLogger().forComponent('libp2p:test'))
  })

  function collect (): void {
    stream.addEventListener('message', (evt) => {
      received.push(...evt.data.subarray())
    })
  }

  // let the stream read everything the remote has sent
  async function settle (): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 10))
  }

  it('should keep reading after data arrives while paused', async () => {
    collect()
    stream.pause()

    remote.enqueue(Uint8Array.of(0))
    await settle()
    remote.enqueue(Uint8Array.of(1))
    await settle()

    expect(received).to.be.empty()

    stream.resume()
    remote.enqueue(Uint8Array.of(2))
    await settle()

    expect(stream).to.have.property('status', 'open')
    expect(received).to.deep.equal([0, 1, 2])

    await stream.close()
    remote.close()
    await pEvent(stream, 'close')

    expect(stream).to.have.property('status', 'closed')
  })

  it('should stop reading while paused after resuming before data arrives', async () => {
    collect()
    stream.pause()
    stream.resume()
    stream.pause()

    for (let i = 0; i < 5; i++) {
      remote.enqueue(Uint8Array.of(i))
      await settle()
    }

    // the read that was pending when the stream was paused completes
    expect(stream).to.have.property('readBufferLength', 1)

    stream.resume()
    await settle()

    expect(stream).to.have.property('status', 'open')
    expect(received).to.deep.equal([0, 1, 2, 3, 4])
  })

  it('should close the readable end while paused', async () => {
    stream.pause()
    remote.enqueue(Uint8Array.of(0))
    await settle()

    await stream.closeRead()

    expect(cancelled).to.be.true()
    expect(stream).to.have.property('readStatus', 'closed')

    await stream.close()
    await settle()

    expect(stream).to.have.property('status', 'closed')
  })
})
