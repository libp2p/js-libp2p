import { defaultLogger } from '@libp2p/logger'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import { TypedEventEmitter } from 'main-event'
import Sinon from 'sinon'
import { webSockets } from '../src/index.ts'
import { webSocketToMaConn } from '../src/websocket-to-conn.ts'

describe('libp2p-websockets', () => {
  it('.createServer throws in browser', () => {
    expect(webSockets()({
      events: new TypedEventEmitter(),
      logger: defaultLogger()
    }).createListener).to.throw()
  })

  it('stops polling the buffered amount when aborted', () => {
    const clock = Sinon.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })

    try {
      const websocket = Object.assign(new EventTarget(), {
        bufferedAmount: 2,
        send: Sinon.stub(),
        close: Sinon.stub()
      })
      const maConn = webSocketToMaConn({
        websocket: websocket as unknown as WebSocket,
        remoteAddr: multiaddr('/ip4/127.0.0.1/tcp/1234/ws'),
        direction: 'outbound',
        log: defaultLogger().forComponent('libp2p:websockets:test'),
        maxBufferedAmount: 1
      })

      maConn.send(Uint8Array.from([0]))
      expect(clock.countTimers()).to.equal(1)

      maConn.abort(new Error('aborted'))
      expect(clock.countTimers()).to.equal(0)
    } finally {
      clock.restore()
    }
  })
})
