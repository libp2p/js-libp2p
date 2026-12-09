import { defaultLogger } from '@libp2p/logger'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import Sinon from 'sinon'
import { webSocketToMaConn } from '../src/websocket-to-conn.ts'
import type { MultiaddrConnection } from '@libp2p/interface'
import type { SinonFakeTimers, SinonSpy } from 'sinon'

// called from node.ts and browser.ts, a side-effect import would be tree-shaken
export function registerWebSocketPollTests (): void {
  describe('WebSocket buffered amount poll', () => {
    let clock: SinonFakeTimers
    let websocket: EventTarget & {
      bufferedAmount: number
      send: SinonSpy
      close: SinonSpy
    }
    let connection: MultiaddrConnection

    beforeEach(() => {
      clock = Sinon.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
      // never emits `close` by itself, like a browser socket stuck in the
      // closing handshake
      websocket = Object.assign(new EventTarget(), {
        bufferedAmount: 2,
        send: Sinon.spy(),
        close: Sinon.spy()
      })
      connection = webSocketToMaConn({
        websocket: websocket as unknown as WebSocket,
        remoteAddr: multiaddr('/ip4/127.0.0.1/tcp/1234/ws'),
        direction: 'outbound',
        log: defaultLogger().forComponent('libp2p:websockets:test'),
        maxBufferedAmount: 1,
        bufferedAmountPollInterval: 10
      })
    })

    afterEach(async () => {
      try {
        websocket.dispatchEvent(Object.assign(new Event('close'), { code: 1000, reason: '', wasClean: true }))
        await clock.tickAsync(0)
      } finally {
        clock.restore()
      }
    })

    it('stops polling when the connection is aborted', async () => {
      expect(connection.send(new Uint8Array([1]))).to.equal(false)
      expect(clock.countTimers()).to.equal(1)

      connection.abort(new Error('controlled abort'))

      expect(connection.status).to.equal('aborted')
      expect(websocket.close.callCount).to.equal(1)
      expect(clock.countTimers()).to.equal(0)
      await clock.tickAsync(30)
      expect(clock.countTimers()).to.equal(0)
    })

    it('polls until the buffered amount drains', async () => {
      const drained = Sinon.spy()
      connection.addEventListener('drain', drained)
      expect(connection.send(new Uint8Array([1]))).to.equal(false)
      await clock.tickAsync(10)
      expect(clock.countTimers()).to.equal(1)
      expect(drained.callCount).to.equal(0)

      websocket.bufferedAmount = 0
      await clock.tickAsync(10)

      expect(drained.callCount).to.equal(1)
      expect(clock.countTimers()).to.equal(0)
      expect(connection.status).to.equal('open')
    })
  })
}
