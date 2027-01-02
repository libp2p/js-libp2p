import { expect } from 'aegir/chai'
import delay from 'delay'
import { pEvent } from 'p-event'
import { streamPair } from '../src/stream-pair.ts'
import type { Stream, StreamCloseEvent } from '@libp2p/interface'

describe('message stream inactivity timeout', () => {
  let outbound: Stream
  let inbound: Stream

  afterEach(() => {
    outbound?.abort(new Error('test finished'))
    inbound?.abort(new Error('test finished'))
  })

  it('should abort an idle stream', async () => {
    ([outbound, inbound] = await streamPair({
      outbound: {
        inactivityTimeout: 100
      }
    }))

    const [evt] = await Promise.all([
      pEvent<'close', StreamCloseEvent>(outbound, 'close', {
        timeout: 5_000
      }),
      pEvent(inbound, 'close', {
        timeout: 5_000
      })
    ])

    expect(evt).to.have.nested.property('error.name', 'InactivityTimeoutError')
    expect(outbound).to.have.property('status', 'aborted')
    expect(inbound).to.have.property('status', 'reset')
  })

  it('should not abort a stream that sends or receives data', async () => {
    ([outbound, inbound] = await streamPair({
      outbound: {
        inactivityTimeout: 500
      },
      inbound: {
        inactivityTimeout: 500
      }
    }))

    for (let i = 0; i < 10; i++) {
      outbound.send(Uint8Array.of(i))
      await delay(100)
    }

    expect(outbound).to.have.property('status', 'open')
    expect(inbound).to.have.property('status', 'open')
  })

  it('should apply a timeout that is set after opening the stream', async () => {
    ([outbound, inbound] = await streamPair())

    outbound.inactivityTimeout = 100

    const evt = await pEvent<'close', StreamCloseEvent>(outbound, 'close', {
      timeout: 5_000
    })

    expect(evt).to.have.nested.property('error.name', 'InactivityTimeoutError')
  })

  it('should not time out by default', async () => {
    ([outbound, inbound] = await streamPair())

    expect(outbound).to.have.property('inactivityTimeout', Infinity)
  })

  it('should not time out when the timeout is removed', async () => {
    ([outbound, inbound] = await streamPair({
      outbound: {
        inactivityTimeout: 100
      }
    }))

    outbound.inactivityTimeout = Infinity
    await delay(300)

    expect(outbound).to.have.property('status', 'open')
  })
})
