import { StreamCloseEvent } from '@libp2p/interface'
import { expect } from 'aegir/chai'
import delay from 'delay'
import all from 'it-all'
import drain from 'it-drain'
import { pEvent } from 'p-event'
import Sinon from 'sinon'
import { Uint8ArrayList } from 'uint8arraylist'
import { streamPair } from '../src/stream-pair.ts'
import { echo, pipe, messageStreamToDuplex, byteStream, lpStream } from '../src/stream-utils.ts'

describe('messageStreamToDuplex', () => {
  it('should source all reads', async () => {
    const [outgoing, incoming] = await streamPair()

    const input = new Array(10).fill(0).map((val, index) => {
      return Uint8Array.from([0, 1, 2, 3, index])
    })

    const it = messageStreamToDuplex(incoming)

    const [
      output
    ] = await Promise.all([
      all(it.source),
      (async () => {
        for (const buf of input) {
          if (!outgoing.send(buf)) {
            await pEvent(outgoing, 'drain')
          }
        }

        await outgoing.close()
      })()
    ])

    expect(new Uint8ArrayList(...output).subarray()).to.equalBytes(new Uint8ArrayList(...input).subarray())
  })

  it('should sink all writes', async () => {
    const [outgoing, incoming] = await streamPair()

    const input = new Array(10).fill(0).map((val, index) => {
      return Uint8Array.from([0, 1, 2, 3, index])
    })

    const it = messageStreamToDuplex(outgoing)

    const output: Array<Uint8Array | Uint8ArrayList> = []

    incoming.addEventListener('message', (evt) => {
      output.push(evt.data)
    })

    it.sink(async function * () {
      yield * input
    }())

    await pEvent(incoming, 'remoteCloseWrite')

    expect(new Uint8ArrayList(...output).subarray()).to.equalBytes(new Uint8ArrayList(...input).subarray())
  })

  it('should throw from sink and source if stream is reset', async () => {
    const [outgoing] = await streamPair()

    const err = new Error('Urk!')
    const it = messageStreamToDuplex(outgoing)

    async function * source (): AsyncGenerator<Uint8Array> {
      yield Uint8Array.from([0, 1, 2, 3])
    }

    const [sinkError, sourceError] = await Promise.all([
      it.sink(source()).catch(err => err),
      drain(it.source).catch(err => err),
      // eslint-disable-next-line @typescript-eslint/await-thenable
      outgoing.abort(err)
    ])

    expect(sinkError).to.equal(err, 'did not throw from sink')
    expect(sourceError).to.equal(err, 'did not throw from source')
  })
})

describe('echo', () => {
  it('should echo message streams', async () => {
    const [outgoing, incoming] = await streamPair()

    void echo(incoming)

    const input = new Array(10).fill(0).map((val, index) => {
      return Uint8Array.from([0, 1, 2, 3, index])
    })

    const [output] = await Promise.all([
      all(outgoing),
      Promise.resolve().then(async () => {
        for (const buf of input) {
          if (!outgoing.send(buf)) {
            await pEvent(outgoing, 'drain')
          }
        }

        await outgoing.close()
      })
    ])

    expect(new Uint8ArrayList(...output).subarray()).to.equalBytes(new Uint8ArrayList(...input).subarray())
  })
})

describe('pipe', () => {
  it('should pipe from one channel to another', async () => {
    const [outgoing, incoming] = await streamPair()

    void echo(incoming)

    const input = [
      Uint8Array.from([0, 1, 2, 3]),
      Uint8Array.from([4, 5, 6, 7]),
      Uint8Array.from([8, 9, 0, 1])
    ]

    const output = await pipe(
      input,
      function * (source) {
        for (const buf of source) {
          yield Uint8Array.from(
            [...buf].map((val) => val + 1)
          )
        }
      },
      outgoing,
      (source) => all(source)
    )

    expect(new Uint8ArrayList(...output).subarray()).to.equalBytes(new Uint8ArrayList(
      Uint8Array.from([1, 2, 3, 4]),
      Uint8Array.from([5, 6, 7, 8]),
      Uint8Array.from([9, 10, 1, 2])
    ).subarray())
  })
})

describe('byte-stream', () => {
  it('should not silently discard buffered bytes on overflow', async () => {
    const [outgoing, incoming] = await streamPair()

    const maxBufferSize = 1024
    const incomingBytes = byteStream(incoming, { maxBufferSize })
    const outgoingBytes = byteStream(outgoing)

    // overflow the read buffer while nothing is reading. `hasBytes` is only
    // created by read(), so with no read pending the overflow rejection has
    // nowhere to go, while the buffer has already been discarded.
    for (let i = 0; i < 4; i++) {
      await outgoingBytes.write(new Uint8Array(512).fill(i + 1))
    }
    await delay(100)

    // 2048 bytes were written and none were consumed, so a read must either
    // produce them or fail. It must not quietly resume mid-stream.
    let bytes: number | undefined
    let error: Error | undefined

    try {
      const buf = await Promise.race([
        incomingBytes.read(),
        delay(500).then(async () => { throw new Error('read never settled') })
      ])
      bytes = buf?.byteLength
    } catch (err: any) {
      error = err
    }

    if (error != null) {
      // failing loudly is fine: the caller learns the stream lost data
      expect(error).to.have.property('message').that.includes('overflow')
    } else {
      expect(bytes, 'bytes were discarded without an error').to.equal(2048)
    }

    outgoing.abort(new Error('cleanup'))
  })

  it('should read bytes', async () => {
    const [outgoing, incoming] = await streamPair()

    const outgoingBytes = byteStream(outgoing)
    const incomingBytes = byteStream(incoming)

    const written = new Uint8ArrayList(Uint8Array.from([0, 1, 2, 3]))

    const [read] = await Promise.all([
      incomingBytes.read(),
      outgoingBytes.write(written)
    ])

    expect(read).to.deep.equal(written)
  })

  it('should read and write bytes', async () => {
    const [outgoing, incoming] = await streamPair()

    const outgoingBytes = byteStream(outgoing)
    const incomingBytes = byteStream(incoming)

    const writtenOutgoing = new Uint8ArrayList(Uint8Array.from([0, 1, 2, 3]))
    const writtenIncoming = new Uint8ArrayList(Uint8Array.from([4, 5, 6, 7]))

    const [readIncoming, , readOutgoing] = await Promise.all([
      incomingBytes.read(),
      outgoingBytes.write(writtenOutgoing),
      outgoingBytes.read(),
      incomingBytes.write(writtenIncoming)
    ])

    expect(readIncoming).to.deep.equal(writtenOutgoing)
    expect(readOutgoing).to.deep.equal(writtenIncoming)
  })

  it('should return null when the remote closes it\'s writable end', async () => {
    const [outgoing, incoming] = await streamPair()

    const incomingBytes = byteStream(incoming)

    const [
      bytes
    ] = await Promise.all([
      incomingBytes.read(),
      outgoing.close()
    ])

    expect(bytes).to.be.null()
  })

  it('should read buffered data before returning null when the remote closes it\'s writable end', async () => {
    const [outgoing, incoming] = await streamPair()

    const outgoingBytes = byteStream(outgoing)
    const incomingBytes = byteStream(incoming)

    const writtenOutgoing = new Uint8ArrayList(Uint8Array.from([0, 1, 2, 3]))

    await Promise.all([
      outgoingBytes.write(writtenOutgoing),
      new Promise((resolve) => incoming.addEventListener('message', resolve))
    ])

    await Promise.all([
      outgoing.close(),
      new Promise((resolve) => incoming.addEventListener('remoteCloseWrite', resolve))
    ])

    const readIncoming = await incomingBytes.read()

    expect(readIncoming).to.deep.equal(writtenOutgoing)
  })

  it('should preserve byte order on unwrap when the underlying stream has buffered data', async () => {
    // Same reorder happens if external code calls stream.push() then unwrap()
    // synchronously - push defers dispatch via setTimeout.
    const [outgoing, incoming] = await streamPair()

    const incomingBytes = byteStream(incoming)

    outgoing.send(Uint8Array.from([0, 1, 2, 3]))
    await delay(10)

    // pause so subsequent data sits in stream.readBuffer instead of reaching
    // the byteStream listener
    incoming.pause()

    outgoing.send(Uint8Array.from([4, 5, 6, 7]))
    await delay(10)

    const unwrapped = incomingBytes.unwrap()
    unwrapped.resume()

    const [read] = await Promise.all([
      all(unwrapped),
      outgoing.close()
    ])

    expect(new Uint8ArrayList(...read).subarray()).to.equalBytes(
      Uint8Array.from([0, 1, 2, 3, 4, 5, 6, 7])
    )
  })

  it('should not buffer data after unwrap if the message listener is not removed', async () => {
    const [outgoing, incoming] = await streamPair()

    // main-event@1.0.4 removeEventListener did not detach listeners
    Sinon.stub(incoming, 'removeEventListener')

    const maxBufferSize = 1024
    const incomingBytes = byteStream(incoming, { maxBufferSize })
    const unwrapped = incomingBytes.unwrap()

    const [read] = await Promise.all([
      all(unwrapped),
      (async () => {
        for (let i = 0; i < 4; i++) {
          outgoing.send(new Uint8Array(512).fill(i + 1))
          await delay(10)
        }

        await outgoing.close()
      })()
    ])

    expect(new Uint8ArrayList(...read).byteLength).to.equal(maxBufferSize * 2)
    expect(incoming.status).to.not.equal('aborted')
  })
})

describe('stream-pair', () => {
  it('should be consumable as async iterable', async () => {
    const [outgoing, incoming] = await streamPair()
    const data = Uint8Array.from([0, 1, 2, 3, 4])

    const [received] = await Promise.all([
      all(incoming),
      Promise.resolve().then(async () => {
        outgoing.send(data)
        await outgoing.close()
      })
    ])

    expect(received).to.have.lengthOf(1)
    expect(received[0].subarray()).to.equalBytes(data)
  })

  it('should be consumable as async iterable after closing for reading', async () => {
    const [, incoming] = await streamPair()

    await incoming.closeRead()
    await expect(all(incoming)).to.eventually.be.empty()
  })

  it('should wait for message listeners', async () => {
    const [outgoing, incoming] = await streamPair()

    expect(incoming.listenerCount('message')).to.equal(0, 'had listeners')
    const dispatchSpy = Sinon.spy(incoming.dispatchEvent)
    const safeDispatchSpy = Sinon.spy(incoming.safeDispatchEvent)

    const data = Uint8Array.from([0, 1, 2, 3, 4])

    const [
      bufs
    ] = await Promise.all([
      all(incoming),
      (async () => {
        outgoing.send(data)
        await outgoing.close()
      })()
    ])

    expect(dispatchSpy.called).to.be.false()
    expect(safeDispatchSpy.called).to.be.false()

    expect(bufs).to.have.lengthOf(1)
    expect(bufs[0].subarray()).to.equalBytes(data)
  })

  it('should reset if no listeners are added and the read buffer fills up', async () => {
    const maxReadBufferLength = 1
    const [outgoing, incoming] = await streamPair({
      inbound: {
        maxReadBufferLength
      }
    })

    expect(incoming.listenerCount('message')).to.equal(0, 'had listeners')

    const [outgoingCloseEvent, incomingCloseEvent] = await Promise.all([
      pEvent<'close', StreamCloseEvent>(outgoing, 'close'),
      pEvent<'close', StreamCloseEvent>(incoming, 'close'),
      (async () => {
        outgoing.send(new Uint8Array(maxReadBufferLength + 1))
        await outgoing.close()
        await delay(100)
      })()
    ])

    expect(outgoingCloseEvent.local).to.be.false()
    expect(outgoingCloseEvent.error).to.be.ok()
    expect(incomingCloseEvent.local).to.be.true()
    expect(incomingCloseEvent.error).to.be.ok()
  })
})

describe('stream-pair', () => {
  it('should push data', async () => {
    const [outgoing, incoming] = await streamPair()

    outgoing.send(Uint8Array.from([0, 1, 2, 3]))
    await delay(1)
    incoming.push(Uint8Array.from([4, 5, 6, 7]))

    const [
      read
    ] = await Promise.all([
      all(incoming),
      outgoing.close()
    ])

    expect(new Uint8ArrayList(...read).subarray()).to.equalBytes(
      Uint8Array.from([0, 1, 2, 3, 4, 5, 6, 7])
    )
  })

  it('should unshift data', async () => {
    const [outgoing, incoming] = await streamPair()

    outgoing.send(Uint8Array.from([0, 1, 2, 3]))
    await delay(1)
    incoming.unshift(Uint8Array.from([4, 5, 6, 7]))

    const [
      read
    ] = await Promise.all([
      all(incoming),
      outgoing.close()
    ])

    expect(new Uint8ArrayList(...read).subarray()).to.equalBytes(
      Uint8Array.from([4, 5, 6, 7, 0, 1, 2, 3])
    )
  })

  it('should return a promise from onDrain', async () => {
    const [outgoing] = await streamPair({
      delay: 100
    })

    // should resolve immediately when backpressure is not being applied
    await expect(outgoing.onDrain()).to.eventually.be.undefined()

    while (true) {
      if (outgoing.send(Uint8Array.from([0, 1, 2, 3])) === false) {
        break
      }
    }

    await expect(outgoing.onDrain()).to.eventually.be.undefined()
  })

  it('should abort a promise from onDrain via signal', async () => {
    const [outgoing] = await streamPair({
      delay: 100
    })

    // should resolve immediately when backpressure is not being applied
    await expect(outgoing.onDrain()).to.eventually.be.undefined()

    while (true) {
      if (outgoing.send(Uint8Array.from([0, 1, 2, 3])) === false) {
        break
      }
    }

    const controller = new AbortController()
    controller.abort()

    await expect(outgoing.onDrain({
      signal: controller.signal
    })).to.eventually.be.rejected
      .with.property('name', 'AbortError')
  })

  it('should abort a promise from onDrain via abort', async () => {
    const [outgoing] = await streamPair({
      delay: 100
    })

    while (true) {
      if (outgoing.send(Uint8Array.from([0, 1, 2, 3])) === false) {
        break
      }
    }

    await expect(
      Promise.all([
        outgoing.onDrain(),
        // eslint-disable-next-line @typescript-eslint/await-thenable
        outgoing.abort(new Error('Abort!'))
      ])
    ).to.eventually.be.rejected
      .with.property('message', 'Abort!')
  })

  it('should abort a promise from onDrain via reset', async () => {
    const [outgoing, incoming] = await streamPair({
      delay: 100
    })

    while (true) {
      if (outgoing.send(Uint8Array.from([0, 1, 2, 3])) === false) {
        break
      }
    }

    incoming.abort(new Error('Reset!'))

    await expect(outgoing.onDrain()).to.eventually.be.rejected
      .with.property('name', 'StreamResetError')
  })

  it('should wait for every drain from onDrain when backpressure is applied repeatedly', async () => {
    const [outgoing] = await streamPair({
      capacity: 1,
      delay: 10
    })

    for (let i = 0; i < 3; i++) {
      while (outgoing.send(Uint8Array.from([0, 1, 2, 3]))) {}

      let drained = false
      outgoing.addEventListener('drain', () => {
        drained = true
      }, {
        once: true
      })

      await outgoing.onDrain()

      expect(drained, `onDrain resolved before drain event ${i}`).to.be.true()
    }
  })

  it('should resolve all promises from onDrain when the stream drains', async () => {
    const [outgoing] = await streamPair({
      capacity: 1,
      delay: 10
    })

    while (outgoing.send(Uint8Array.from([0, 1, 2, 3]))) {}
    await outgoing.onDrain()

    while (outgoing.send(Uint8Array.from([0, 1, 2, 3]))) {}

    let drained = false
    outgoing.addEventListener('drain', () => {
      drained = true
    }, {
      once: true
    })

    await expect(Promise.all([
      outgoing.onDrain().then(() => drained),
      outgoing.onDrain().then(() => drained)
    ])).to.eventually.deep.equal([true, true])
  })

  it('should reject a promise from onDrain after the stream is aborted', async () => {
    const [outgoing] = await streamPair({
      capacity: 1,
      delay: 10
    })

    while (outgoing.send(Uint8Array.from([0, 1, 2, 3]))) {}

    outgoing.abort(new Error('Abort!'))

    await expect(outgoing.onDrain({
      signal: AbortSignal.timeout(1000)
    })).to.eventually.be.rejected
      .with.property('message', 'Abort!')
  })

  it('should reject a promise from onDrain after the stream is closed', async () => {
    const [outgoing] = await streamPair()

    await outgoing.close()

    await expect(outgoing.onDrain({
      signal: AbortSignal.timeout(1000)
    })).to.eventually.be.rejected
      .with.property('name', 'StreamClosedError')
  })

  it('should reject a promise from onDrain after the stream is aborted while waiting for a drain', async () => {
    const [outgoing] = await streamPair({
      capacity: 1,
      delay: 10
    })

    while (outgoing.send(Uint8Array.from([0, 1, 2, 3]))) {}
    await outgoing.onDrain()

    while (outgoing.send(Uint8Array.from([0, 1, 2, 3]))) {}

    const waiting = outgoing.onDrain()
    outgoing.abort(new Error('Abort!'))

    await expect(waiting).to.eventually.be.rejected
      .with.property('message', 'Abort!')
    await expect(outgoing.onDrain({
      signal: AbortSignal.timeout(1000)
    })).to.eventually.be.rejected
      .with.property('message', 'Abort!')
  })

  it('should not throw uncaught error on drain event when stream is closed', async () => {
    const [outgoing] = await streamPair({
      capacity: 1,
      delay: 100
    })

    while (outgoing.send(Uint8Array.from([0, 1, 2, 3]))) {}
    expect(outgoing.send(Uint8Array.from([4, 5, 6, 7]))).to.be.false()

    outgoing.writeStatus = 'closed'

    expect(() => {
      outgoing.dispatchEvent(new Event('drain'))
    }).to.not.throw()

    outgoing.abort(new Error('cleanup'))
  })

  it('should catch StreamStateError from sendData during closing', async () => {
    const [outgoing] = await streamPair({
      capacity: 1,
      delay: 100
    })
    const outgoingStream = outgoing as typeof outgoing & {
      sendData(data: Uint8ArrayList): { sentBytes: number, canSendMore: boolean }
    }

    while (outgoing.send(Uint8Array.from([0, 1, 2, 3]))) {}
    expect(outgoing.send(Uint8Array.from([4, 5, 6, 7]))).to.be.false()

    const err = new Error('Cannot write to a stream that is closing')
    err.name = 'StreamStateError'
    Sinon.stub(outgoingStream, 'sendData').throws(err)

    outgoing.writeStatus = 'closing'

    expect(() => {
      outgoing.dispatchEvent(new Event('drain'))
    }).to.not.throw()

    outgoing.abort(new Error('cleanup'))
  })

  it('should propagate StreamStateError from send() when sendData throws', async () => {
    const [outgoing] = await streamPair()
    const outgoingStream = outgoing as typeof outgoing & {
      sendData(data: Uint8ArrayList): { sentBytes: number, canSendMore: boolean }
    }

    const err = new Error('Cannot write to a stream that is closing')
    err.name = 'StreamStateError'
    Sinon.stub(outgoingStream, 'sendData').throws(err)

    expect(() => {
      outgoing.send(Uint8Array.from([0, 1, 2, 3]))
    }).to.throw().with.property('name', 'StreamStateError')

    outgoing.abort(new Error('cleanup'))
  })
})

describe('lp-stream', () => {
  async function readWithin (read: Promise<Uint8ArrayList>, ms = 1000): Promise<Uint8ArrayList> {
    return Promise.race([
      read,
      delay(ms).then(async () => { throw new Error('read never settled') })
    ])
  }

  it('should reject a length prefix longer than maxLengthLength', async () => {
    const [outgoing, incoming] = await streamPair()
    const lp = lpStream(incoming, { maxLengthLength: 2 })
    const read = readWithin(lp.read())

    outgoing.send(new Uint8Array(3).fill(0x80))

    await expect(read).to.eventually.be.rejected
      .with.property('name', 'InvalidDataLengthLengthError')
  })

  it('should reject a length prefix longer than the bytes needed for maxDataLength', async () => {
    const [outgoing, incoming] = await streamPair()
    const lp = lpStream(incoming, { maxDataLength: 100 })
    const read = readWithin(lp.read())

    outgoing.send(new Uint8Array(2).fill(0x80))

    await expect(read).to.eventually.be.rejected
      .with.property('name', 'InvalidDataLengthLengthError')
  })

  it('should reject a length prefix longer than 8 bytes by default', async () => {
    const [outgoing, incoming] = await streamPair()
    const lp = lpStream(incoming)
    const read = readWithin(lp.read())

    outgoing.send(new Uint8Array(9).fill(0x80))

    await expect(read).to.eventually.be.rejected
      .with.property('name', 'InvalidDataLengthLengthError')
  })

  it('should read a message whose length prefix is maxLengthLength bytes long', async () => {
    const [outgoing, incoming] = await streamPair()
    const lp = lpStream(incoming, { maxLengthLength: 2 })
    const data = new Uint8Array(200).fill(1)

    const [read] = await Promise.all([
      readWithin(lp.read()),
      lpStream(outgoing).write(data)
    ])

    expect(read.subarray()).to.equalBytes(data)
  })

  it('should prefer maxLengthLength over the limit derived from maxDataLength', async () => {
    const [outgoing, incoming] = await streamPair()
    const lp = lpStream(incoming, { maxDataLength: 100, maxLengthLength: 2 })
    const read = readWithin(lp.read())

    // a 2 byte varint encoding of 1, followed by one byte of data
    outgoing.send(Uint8Array.from([0x81, 0x00, 0x01]))

    expect((await read).subarray()).to.equalBytes(Uint8Array.from([0x01]))
  })

  it('should read a message whose length prefix is 8 bytes long by default', async () => {
    const [outgoing, incoming] = await streamPair()
    const lp = lpStream(incoming)
    const read = readWithin(lp.read())

    // an 8 byte varint encoding of 1, followed by one byte of data
    outgoing.send(Uint8Array.from([0x81, 0x80, 0x80, 0x80, 0x80, 0x80, 0x80, 0x00, 0x01]))

    expect((await read).subarray()).to.equalBytes(Uint8Array.from([0x01]))
  })
})
