/* eslint-env mocha */

import { multiaddrConnectionPair, pipe } from '@libp2p/utils'
import { expect } from 'aegir/chai'
import drain from 'it-drain'
import { pushable } from 'it-pushable'
import { pEvent } from 'p-event'
import { Uint8ArrayList } from 'uint8arraylist'
import { defaultConfig } from '../src/config.ts'
import { Flag, FrameType, GoAwayCode } from '../src/frame.ts'
import { YamuxMuxer } from '../src/muxer.ts'
import { StreamState, YamuxStream } from '../src/stream.ts'
import { sleep } from './util.ts'
import type { FrameHeader } from '../src/frame.ts'
import type { MultiaddrConnection, StreamMessageEvent } from '@libp2p/interface'
import type { Pushable } from 'it-pushable'

describe('stream', () => {
  let inboundConnection: MultiaddrConnection
  let outboundConnection: MultiaddrConnection
  let client: YamuxMuxer
  let server: YamuxMuxer

  beforeEach(() => {
    ([inboundConnection, outboundConnection] = multiaddrConnectionPair())
    client = new YamuxMuxer(inboundConnection, {
      maxEarlyStreams: 2000
    })
    server = new YamuxMuxer(outboundConnection, {
      maxEarlyStreams: 2000
    })
  })

  afterEach(async () => {
    await client?.close().catch(err => {
      client.abort(err)
    })
    await server?.close().catch(err => {
      server.abort(err)
    })
  })

  it('test send data - small', async () => {
    const [
      s1, c1
    ] = await Promise.all([
      pEvent<'stream', CustomEvent<YamuxStream>>(server, 'stream').then(evt => evt.detail),
      client.createStream()
    ])

    await Promise.all([
      Promise.resolve().then(async () => {
        for (let i = 0; i < 10; i++) {
          const sendMore = c1.send(new Uint8Array(256))

          if (!sendMore) {
            await pEvent(c1, 'drain')
          }
        }

        await c1.close()
      }),
      drain(s1)
    ])

    // window updates are sent once half the window is used, so both sides
    // keep more than half
    expect(c1['sendWindowCapacity']).to.be.gt(defaultConfig.streamOptions.initialStreamWindowSize / 2)
    expect(s1['recvWindowCapacity']).to.be.gt(defaultConfig.streamOptions.initialStreamWindowSize / 2)
  })

  it('test send data - large', async () => {
    const [
      s1, c1
    ] = await Promise.all([
      pEvent<'stream', CustomEvent<YamuxStream>>(server, 'stream').then(evt => evt.detail),
      client.createStream()
    ])

    await Promise.all([
      Promise.resolve().then(async () => {
        // amount of data is greater than initial window size
        // and each payload is also greater than the max message size
        // this will payload chunking and also waiting for window updates before
        // continuing to send
        for (let i = 0; i < 10; i++) {
          const sendMore = c1.send(new Uint8Array(defaultConfig.streamOptions.initialStreamWindowSize))

          if (!sendMore) {
            await pEvent(c1, 'drain')
          }
        }

        await c1.close()
      }),
      drain(s1)
    ])

    // window updates are sent once half the window is used, so both sides
    // keep more than half
    expect(c1['sendWindowCapacity']).to.be.gt(defaultConfig.streamOptions.initialStreamWindowSize / 2)
    expect(s1['recvWindowCapacity']).to.be.gt(defaultConfig.streamOptions.initialStreamWindowSize / 2)
  })

  it('test send data - large with increasing recv window size', async () => {
    const [
      s1, c1
    ] = await Promise.all([
      pEvent<'stream', CustomEvent<YamuxStream>>(server, 'stream').then(evt => evt.detail),
      client.createStream(),
      server.ping()
    ])

    await Promise.all([
      Promise.resolve().then(async () => {
        // amount of data is greater than initial window size
        // and each payload is also greater than the max message size
        // this will payload chunking and also waiting for window updates before
        // continuing to send
        for (let i = 0; i < 10; i++) {
          const sendMore = c1.send(new Uint8Array(defaultConfig.streamOptions.initialStreamWindowSize))

          if (!sendMore) {
            await pEvent(c1, 'drain')
          }
        }
        await c1.close()
      }),
      drain(s1)
    ])

    // window updates are sent once half the window is used, so both sides
    // keep more than half
    expect(c1['sendWindowCapacity']).to.be.gt(defaultConfig.streamOptions.initialStreamWindowSize / 2)
    expect(s1['recvWindowCapacity']).to.be.gt(defaultConfig.streamOptions.initialStreamWindowSize / 2)
  })

  it('test many streams', async () => {
    for (let i = 0; i < 1000; i++) {
      await client.createStream()
    }
    await sleep(100)

    expect(client.streams.length).to.equal(1000)
    expect(server.streams.length).to.equal(1000)
  })

  it('test many streams - ping pong', async () => {
    server.addEventListener('stream', (evt) => {
      // echo on incoming streams
      pipe(evt.detail, evt.detail)
    })

    const numStreams = 10

    const p: Array<Pushable<Uint8Array>> = []
    for (let i = 0; i < numStreams; i++) {
      client.createStream()
      p.push(pushable())
    }
    await sleep(100)

    for (let i = 0; i < numStreams; i++) {
      const s = client.streams[i]
      void pipe(p[i], s)
      p[i].push(new Uint8Array(16))
    }
    await sleep(100)

    expect(client.streams.length).to.equal(numStreams)
    expect(server.streams.length).to.equal(numStreams)

    await client.close()
  })

  it('test stream close', async () => {
    server.addEventListener('stream', (evt) => {
      // close incoming streams
      evt.detail.close()
    })

    const c1 = await client.createStream()
    await c1.close()
    await sleep(100)

    expect(c1.state).to.equal(StreamState.Finished)

    expect(client.streams).to.be.empty()
    expect(server.streams).to.be.empty()
  })

  it('test stream close write', async () => {
    const c1 = await client.createStream()
    await c1.close()
    await sleep(100)

    expect(c1.state).to.equal(StreamState.SYNSent)
    expect(c1.writeStatus).to.equal('closed')

    const s1 = server.streams[0]
    expect(s1).to.not.be.undefined()
    expect(s1.state).to.equal(StreamState.SYNReceived)
  })

  it('test stream close read', async () => {
    const c1 = await client.createStream()
    await c1.closeRead()
    await sleep(5)

    const s1 = server.streams[0]
    expect(s1).to.not.be.undefined()
    expect(s1.readStatus).to.equal('readable')
    expect(s1.writeStatus).to.equal('writable')
  })

  it('lets the remote finish writing after a paused stream closes its readable end', async () => {
    const [
      s1, c1
    ] = await Promise.all([
      pEvent<'stream', CustomEvent<YamuxStream>>(server, 'stream').then(evt => evt.detail),
      client.createStream()
    ])

    s1.pause()
    await s1.closeRead()

    const windowSize = defaultConfig.streamOptions.initialStreamWindowSize

    for (let sent = 0; sent < windowSize * 2; sent += 64 * 1024) {
      if (!c1.send(new Uint8Array(64 * 1024))) {
        await pEvent(c1, 'drain', {
          signal: AbortSignal.timeout(5_000)
        })
      }
    }

    await c1.close({
      signal: AbortSignal.timeout(5_000)
    })

    expect(c1.writeStatus).to.equal('closed')
    expect(s1.readBufferLength).to.equal(0)
  })

  it('test stream close write', async () => {
    const c1 = await client.createStream()
    await c1.close()
    await sleep(5)

    expect(c1.readStatus).to.equal('readable')
    expect(c1.writeStatus).to.equal('closed')

    const s1 = server.streams[0]
    expect(s1).to.not.be.undefined()
    expect(s1.readStatus).to.equal('readable')
    expect(s1.writeStatus).to.equal('writable')
  })

  it('test window overflow', async () => {
    const [
      s1, c1
    ] = await Promise.all([
      pEvent<'stream', CustomEvent<YamuxStream>>(server, 'stream').then(evt => evt.detail),
      client.createStream()
    ])

    await expect(
      Promise.all([
        (async () => {
          const data = new Array(10).fill(new Uint8Array(s1['recvWindowCapacity'] * 2))

          for (const buf of data) {
            c1['maxMessageSize'] = s1['recvWindowCapacity'] * 2
            c1['sendWindowCapacity'] = s1['recvWindowCapacity'] * 2
            const sendMore = c1.send(buf)

            if (!sendMore) {
              await pEvent(c1, 'drain')
            }
          }

          await c1.close()
        })(),
        drain(s1)
      ])
    ).to.eventually.be.rejected()
      .with.property('name', 'ReceiveWindowExceededError')

    expect(client).to.have.property('remoteGoAway', GoAwayCode.ProtocolError)
    expect(server).to.have.property('localGoAway', GoAwayCode.ProtocolError)
  })

  it('does not grant more receive window than the read buffer can hold', async () => {
    const [
      s1, c1
    ] = await Promise.all([
      pEvent<'stream', CustomEvent<YamuxStream>>(server, 'stream').then(evt => evt.detail),
      client.createStream()
    ])

    const maxReadBufferLength = s1.maxReadBufferLength
    let closeError: Error | undefined
    s1.addEventListener('close', (evt) => {
      closeError = evt.error
    })

    // data is consumed well within 4 RTTs so the receive window grows
    // @ts-expect-error getRTT is readonly
    s1['getRTT'] = () => 60_000

    // read quickly so the window grows to its cap
    const fastBytes = 2 * maxReadBufferLength
    let received = 0
    const receivedAll = Promise.withResolvers<void>()
    const onMessage = (evt: StreamMessageEvent): void => {
      received += evt.data.byteLength

      if (received === fastBytes) {
        receivedAll.resolve()
      }
    }
    s1.addEventListener('message', onMessage)

    for (let sent = 0; sent < fastBytes; sent += 64 * 1024) {
      if (!c1.send(new Uint8Array(64 * 1024))) {
        await pEvent(c1, 'drain')
      }
    }

    await receivedAll.promise
    // once the ping returns the client has processed the last window update
    await server.ping()

    expect(s1['recvWindow']).to.be.gte(maxReadBufferLength)

    // the reader stops reading, the sender uses the window it was granted
    s1.removeEventListener('message', onMessage)
    s1.pause()

    const credit = c1['sendWindowCapacity']
    expect(credit).to.equal(s1['recvWindowCapacity'])

    c1.send(new Uint8Array(credit))
    // once the ping returns the server has processed all the data
    await client.ping()

    expect(c1['sendWindowCapacity']).to.equal(0)
    expect(closeError, closeError?.message).to.be.undefined()
    expect(s1.status).to.equal('open')
    expect(s1.readBufferLength).to.equal(credit)
  })

  it('keeps a reader that pauses in its message listener within the read buffer limit', async () => {
    const [
      s1, c1
    ] = await Promise.all([
      pEvent<'stream', CustomEvent<YamuxStream>>(server, 'stream').then(evt => evt.detail),
      client.createStream()
    ])

    const maxReadBufferLength = defaultConfig.streamOptions.initialStreamWindowSize * 2
    s1.maxReadBufferLength = maxReadBufferLength

    let closeError: Error | undefined
    s1.addEventListener('close', (evt) => {
      closeError = evt.error
    })

    const total = maxReadBufferLength * 4
    let received = 0
    const receivedAll = Promise.withResolvers<void>()

    s1.addEventListener('message', (evt) => {
      received += evt.data.byteLength

      if (received === total) {
        receivedAll.resolve()
        return
      }

      s1.pause()
      setTimeout(() => {
        if (s1.status === 'open') {
          s1.resume()
        }
      }, 10)
    })
    s1.addEventListener('close', () => {
      receivedAll.resolve()
    })

    for (let sent = 0; sent < total; sent += 64 * 1024) {
      if (!c1.send(new Uint8Array(64 * 1024))) {
        await Promise.race([
          pEvent(c1, 'drain'),
          receivedAll.promise
        ])
      }

      if (closeError != null) {
        break
      }
    }

    await receivedAll.promise

    expect(closeError, closeError?.message).to.be.undefined()
    expect(received).to.equal(total)
  })

  describe('window updates', () => {
    const windowSize = defaultConfig.streamOptions.initialStreamWindowSize
    const frameSize = 1024

    let s1: YamuxStream
    let sent: FrameHeader[]

    function receive (length: number = frameSize): void {
      s1.handleData({
        header: { type: FrameType.Data, flag: 0, streamID: s1.streamId, length },
        data: new Uint8ArrayList(new Uint8Array(length))
      })
    }

    function windowUpdates (): FrameHeader[] {
      return sent.filter(header => header.type === FrameType.WindowUpdate)
    }

    beforeEach(async () => {
      [s1] = await Promise.all([
        pEvent<'stream', CustomEvent<YamuxStream>>(server, 'stream').then(evt => evt.detail),
        client.createStream()
      ])

      sent = []
      const sendFrame = s1['sendFrame']
      // @ts-expect-error sendFrame is readonly
      s1['sendFrame'] = (header: FrameHeader, data?: Uint8ArrayList): boolean => {
        sent.push(header)
        return sendFrame(header, data)
      }
      // no RTT yet, so the receive window does not grow
      // @ts-expect-error getRTT is readonly
      s1['getRTT'] = () => -1
    })

    it('sends the ACK flag immediately', () => {
      receive()

      expect(windowUpdates()).to.deep.equal([{
        type: FrameType.WindowUpdate,
        flag: Flag.ACK,
        streamID: s1.streamId,
        length: frameSize
      }])
    })

    it('waits until half the receive window is used before sending an update', () => {
      receive()
      sent = []

      for (let i = 0; i < (windowSize / 2 / frameSize) - 1; i++) {
        receive()
      }

      expect(windowUpdates()).to.be.empty()
      expect(s1['recvWindowCapacity']).to.equal(windowSize / 2 + frameSize)

      receive()

      expect(windowUpdates()).to.deep.equal([{
        type: FrameType.WindowUpdate,
        flag: 0,
        streamID: s1.streamId,
        length: windowSize / 2
      }])
      expect(s1['recvWindowCapacity']).to.equal(windowSize)
    })

    it('grows the receive window once per update', () => {
      receive()
      sent = []

      // data is consumed well within 4 RTTs
      // @ts-expect-error getRTT is readonly
      s1['getRTT'] = () => 60_000

      for (let i = 0; i < windowSize / 2 / frameSize; i++) {
        receive()
      }

      expect(s1['recvWindow']).to.equal(windowSize * 2)
      expect(windowUpdates()).to.deep.equal([{
        type: FrameType.WindowUpdate,
        flag: 0,
        streamID: s1.streamId,
        length: windowSize * 2 - windowSize / 2
      }])
    })

    it('does not grow the receive window past the read buffer limit', () => {
      receive()
      sent = []

      s1.maxReadBufferLength = windowSize * 3 / 2
      // @ts-expect-error getRTT is readonly
      s1['getRTT'] = () => 60_000

      for (let i = 0; i < windowSize / 2 / frameSize; i++) {
        receive()
      }

      expect(s1['recvWindow']).to.equal(windowSize * 3 / 2)
      expect(windowUpdates()).to.deep.equal([{
        type: FrameType.WindowUpdate,
        flag: 0,
        streamID: s1.streamId,
        length: windowSize * 3 / 2 - windowSize / 2
      }])
    })

    it('does not send a negative update when the max window is below the initial window', () => {
      receive()
      sent = []

      s1['maxStreamWindowSize'] = windowSize / 4
      // @ts-expect-error getRTT is readonly
      s1['getRTT'] = () => 60_000

      // the window shrinks to the max once half of it is used
      for (let i = 0; i < (windowSize * 7 / 8) / frameSize; i++) {
        receive()
      }

      expect(s1['recvWindow']).to.equal(windowSize / 4)
      expect(windowUpdates()).to.deep.equal([{
        type: FrameType.WindowUpdate,
        flag: 0,
        streamID: s1.streamId,
        length: windowSize / 8
      }])
    })

    it('sends a held back update on resume', () => {
      receive()
      sent = []

      s1.pause()

      for (let i = 0; i < windowSize / frameSize; i++) {
        receive()
      }

      expect(windowUpdates()).to.be.empty()
      expect(s1['recvWindowCapacity']).to.equal(0)

      s1.resume()

      expect(windowUpdates()).to.deep.equal([{
        type: FrameType.WindowUpdate,
        flag: 0,
        streamID: s1.streamId,
        length: windowSize
      }])
      expect(s1['recvWindowCapacity']).to.equal(windowSize)
    })

    it('sends a held back update when a paused stream closes its readable end', async () => {
      receive()
      sent = []

      s1.pause()

      for (let i = 0; i < windowSize / frameSize; i++) {
        receive()
      }

      expect(windowUpdates()).to.be.empty()

      await s1.closeRead()

      expect(windowUpdates()).to.deep.equal([{
        type: FrameType.WindowUpdate,
        flag: 0,
        streamID: s1.streamId,
        length: windowSize
      }])
      expect(s1['recvWindowCapacity']).to.equal(windowSize)
    })

    it('sends a held back update when a paused stream closes its readable end with an aborted signal', async () => {
      receive()
      sent = []

      s1.pause()

      for (let i = 0; i < windowSize / frameSize; i++) {
        receive()
      }

      await expect(s1.closeRead({
        signal: AbortSignal.abort()
      })).to.eventually.be.rejected()

      expect(windowUpdates()).to.have.lengthOf(1)
      expect(s1['recvWindowCapacity']).to.equal(windowSize)
    })

    it('closes the readable end of a paused stream after the connection closed', async () => {
      receive()

      s1.pause()

      for (let i = 0; i < windowSize / frameSize; i++) {
        receive()
      }

      await Promise.all([
        inboundConnection.close(),
        outboundConnection.close()
      ])
      expect(s1.status).to.equal('closed')
      expect(s1.readStatus).to.equal('paused')

      sent = []
      await s1.closeRead()

      expect(windowUpdates()).to.be.empty()
      expect(s1.readStatus).to.equal('closed')
    })

    it('sends the ACK flag without extra window while paused', () => {
      s1.pause()
      receive()

      expect(windowUpdates()).to.deep.equal([{
        type: FrameType.WindowUpdate,
        flag: Flag.ACK,
        streamID: s1.streamId,
        length: 0
      }])
      expect(s1['recvWindowCapacity']).to.equal(windowSize - frameSize)
    })

    it('does not send an update on resume when a message listener pauses again', () => {
      receive()
      sent = []

      s1.pause()

      for (let i = 0; i < windowSize / frameSize; i++) {
        receive()
      }

      s1.addEventListener('message', () => {
        s1.pause()
      })

      s1.resume()

      expect(s1.readStatus).to.equal('paused')
      expect(windowUpdates()).to.be.empty()
      expect(s1['recvWindowCapacity']).to.equal(0)
    })

    it('does not send an update on resume when less than half the window is used', () => {
      receive()
      sent = []

      s1.pause()
      receive()
      s1.resume()

      expect(windowUpdates()).to.be.empty()
    })
  })

  describe('pause before the first frame', () => {
    async function pausedInboundStream (): Promise<[YamuxStream, YamuxStream]> {
      const s1Promise = new Promise<YamuxStream>(resolve => {
        server.addEventListener('stream', (evt) => {
          const stream = evt.detail as YamuxStream
          // pause before the inbound stream has sent anything
          stream.pause()
          resolve(stream)
        }, { once: true })
      })

      const c1 = await client.createStream()
      const s1 = await s1Promise
      await sleep(10)

      expect(c1.state).to.equal(StreamState.SYNSent)

      return [s1, c1]
    }

    it('sends the ACK for an inbound stream that writes while paused', async () => {
      const [s1, c1] = await pausedInboundStream()

      s1.send(new Uint8Array(16))
      await sleep(10)

      expect(c1.state).to.equal(StreamState.Established)
    })

    it('sends the ACK for an inbound stream that is resumed', async () => {
      const [s1, c1] = await pausedInboundStream()

      s1.resume()
      await sleep(10)

      expect(c1.state).to.equal(StreamState.Established)
    })

    it('establishes an outbound stream paused while waiting for the ACK', async () => {
      const s1Promise = pEvent<'stream', CustomEvent<YamuxStream>>(server, 'stream').then(evt => evt.detail)

      const c1 = await client.createStream()
      c1.pause()
      c1.send(Uint8Array.from([0, 1, 2, 3]))

      const s1 = await s1Promise
      const received = new Uint8ArrayList()
      s1.addEventListener('message', (evt) => {
        received.append(evt.data)
      })
      await sleep(10)

      expect(received.subarray()).to.equalBytes(Uint8Array.from([0, 1, 2, 3]))
      expect(c1.state).to.equal(StreamState.Established)
    })

    it('sends the SYN for an outbound stream paused in the same tick it is created', async () => {
      const sent: FrameHeader[] = []
      const sendFrame = client['sendFrame'].bind(client)
      client['sendFrame'] = (header: FrameHeader, data?: Uint8ArrayList): boolean => {
        sent.push(header)
        return sendFrame(header, data)
      }

      // createStream resolves after the SYN is sent, so call onCreateStream
      // directly to pause before it
      const c1 = client.onCreateStream()
      c1.pause()
      await Promise.resolve()

      expect(sent.filter(header => header.streamID === c1.streamId)).to.deep.equal([{
        type: FrameType.WindowUpdate,
        flag: Flag.SYN,
        streamID: c1.streamId,
        length: 0
      }])
      c1.abort(new Error('done'))
    })
  })

  it('test stream sink error', async () => {
    // make the 'drain' event slow to fire
    // @ts-expect-error private fields
    inboundConnection.local.delay = 1000

    const c1 = await client.createStream()

    // send more data than the window size, will trigger a wait
    while (c1.send(new Uint8Array(defaultConfig.streamOptions.initialStreamWindowSize))) {

    }

    // the client should fail to close gracefully because there is unsent data
    // that will never be sent
    await expect(client.close({
      signal: AbortSignal.timeout(10)
    })).to.eventually.be.rejected()
  })
})
