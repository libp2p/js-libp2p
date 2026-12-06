import { generateKeyPair } from '@libp2p/crypto/keys'
import { start, stop } from '@libp2p/interface'
import { keychain } from '@libp2p/keychain'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { CODE_CERTHASH, multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import { anySignal } from 'any-signal'
import { MemoryDatastore } from 'datastore-core'
import delay from 'delay'
import Sinon from 'sinon'
import { stubInterface } from 'sinon-ts'
import { isNode, isElectronMain } from 'wherearewe'
import { WebRTCDirectTransport } from '../src/private-to-public/transport.ts'
import type { WebRTCDirectTransportComponents } from '../src/private-to-public/transport.ts'
import type { Upgrader, Listener, Transport } from '@libp2p/interface'
import type { TransportManager } from '@libp2p/interface-internal'
import type { Multiaddr } from '@multiformats/multiaddr'

describe('WebRTCDirect Transport - certificates', () => {
  let components: WebRTCDirectTransportComponents
  let listener: Listener
  let upgrader: Upgrader
  let transport: Transport

  beforeEach(async () => {
    const privateKey = await generateKeyPair('Ed25519')
    const datastore = new MemoryDatastore()
    const logger = defaultLogger()

    components = {
      peerId: peerIdFromPrivateKey(privateKey),
      logger,
      transportManager: stubInterface<TransportManager>(),
      privateKey,
      upgrader: stubInterface<Upgrader>({
        createInboundAbortSignal: (signal) => {
          return anySignal([
            AbortSignal.timeout(5_000),
            signal
          ])
        }
      }),
      datastore,
      keychain: keychain()({
        datastore,
        logger
      })
    }

    upgrader = stubInterface<Upgrader>()
  })

  afterEach(async () => {
    await listener?.close()
    await stop(transport)
  })

  it('should reuse the same certificate after a restart', async function () {
    if (!isNode && !isElectronMain) {
      return this.skip()
    }

    const ipv4 = multiaddr('/ip4/127.0.0.1/udp/0')

    transport = new WebRTCDirectTransport(components)
    await start(transport)
    listener = transport.createListener({
      upgrader
    })
    await listener.listen(ipv4)

    const certHashes1 = getCerthashes(listener.getAddrs())
    await listener.close()
    await stop(transport)

    transport = new WebRTCDirectTransport(components)
    await start(transport)
    listener = transport.createListener({
      upgrader
    })
    await listener.listen(ipv4)

    const certHashes2 = getCerthashes(listener.getAddrs())
    await listener.close()
    await stop(transport)

    expect(certHashes1).to.have.lengthOf(1)
    expect(certHashes1).to.have.nested.property('[0]').that.is.a('string')
    expect(certHashes1).to.deep.equal(certHashes2)
  })

  it('should renew certificate that expires while stopped', async function () {
    if (!isNode && !isElectronMain) {
      return this.skip()
    }

    const ipv4 = multiaddr('/ip4/127.0.0.1/udp/0')

    transport = new WebRTCDirectTransport(components, {
      certificateLifespan: 500,
      certificateRenewalThreshold: 100
    })
    await start(transport)
    listener = transport.createListener({
      upgrader
    })
    await listener.listen(ipv4)

    const certHashes1 = getCerthashes(listener.getAddrs())

    await listener.close()
    await stop(transport)

    // wait fo the cert to expire
    await delay(1000)

    await start(transport)
    listener = transport.createListener({
      upgrader
    })
    await listener.listen(ipv4)

    const certHashes2 = getCerthashes(listener.getAddrs())

    await listener.close()
    await stop(transport)

    expect(certHashes1).to.have.lengthOf(1)
    expect(certHashes1).to.have.nested.property('[0]').that.is.a('string')
    expect(certHashes2).to.have.lengthOf(1)
    expect(certHashes2).to.have.nested.property('[0]').that.is.a('string')
    expect(certHashes1).to.not.deep.equal(certHashes2)
  })

  it('should renew certificate before expiry', async function () {
    if (!isNode && !isElectronMain) {
      return this.skip()
    }

    await stop(transport)

    const ipv4 = multiaddr('/ip4/127.0.0.1/udp/0')

    transport = new WebRTCDirectTransport({
      ...components,
      datastore: new MemoryDatastore()
    }, {
      certificateLifespan: 2000,
      certificateRenewalThreshold: 1900
    })
    await start(transport)
    listener = transport.createListener({
      upgrader
    })
    await listener.listen(ipv4)

    const certHashes1 = getCerthashes(listener.getAddrs())

    // wait until the certificate is still valid but we are within the renewal
    // threshold
    await delay(1000)

    const certHashes2 = getCerthashes(listener.getAddrs())

    await listener.close()
    await stop(transport)

    expect(certHashes1).to.have.lengthOf(1)
    expect(certHashes1).to.have.nested.property('[0]').that.is.a('string')
    expect(certHashes2).to.have.lengthOf(1)
    expect(certHashes2).to.have.nested.property('[0]').that.is.a('string')
    expect(certHashes1).to.not.deep.equal(certHashes2)
  })

  describe('renewal timer', () => {
    const DAY = 24 * 60 * 60 * 1000
    const RECHECK_INTERVAL = 60 * 60 * 1000
    const certificateLifespan = 30 * DAY
    const certificateRenewalThreshold = DAY
    // longer than setTimeout allows in a single call
    const renewTime = certificateLifespan - certificateRenewalThreshold

    let clock: Sinon.SinonFakeTimers
    let renewalTransport: WebRTCDirectTransport
    let getCertificate: Sinon.SinonSpy

    const renewals = (): Sinon.SinonSpyCall[] => getCertificate.getCalls().filter(call => call.args[0] === true)

    beforeEach(async function () {
      if (!isNode && !isElectronMain) {
        return this.skip()
      }

      // certificate expiry is truncated to the second so start on a whole one
      clock = Sinon.useFakeTimers({
        now: Date.UTC(2026, 0, 1),
        toFake: ['setTimeout', 'clearTimeout', 'Date']
      })

      // the keychain delays failed key lookups (there is no key on first
      // start), which would wait on the fake clock
      renewalTransport = new WebRTCDirectTransport({
        ...components,
        keychain: undefined
      }, {
        certificateLifespan,
        certificateRenewalThreshold
      })
      getCertificate = Sinon.spy(renewalTransport as any, 'getCertificate')
      await start(renewalTransport)
    })

    afterEach(async () => {
      try {
        await stop(renewalTransport)
      } finally {
        clock?.restore()
      }
    })

    it('should renew each certificate once its renewal time is reached', async () => {
      await clock.tickAsync(renewTime - 1)
      expect(renewals()).to.be.empty()

      await clock.tickAsync(1)
      expect(renewals()).to.have.lengthOf(1)
      await renewals()[0].returnValue

      await clock.tickAsync(renewTime - 1)
      expect(renewals()).to.have.lengthOf(1)

      await clock.tickAsync(1)
      expect(renewals()).to.have.lengthOf(2)
      await renewals()[1].returnValue
    })

    it('should not renew after stopping', async () => {
      await clock.tickAsync(RECHECK_INTERVAL * 3)
      expect(clock.countTimers()).to.equal(1)

      await stop(renewalTransport)
      expect(clock.countTimers()).to.equal(0)

      await clock.tickAsync(renewTime)
      expect(renewals()).to.be.empty()
    })

    it('should renew within an hour when the clock jumps forward to the renewal time', async () => {
      await clock.tickAsync(renewTime - DAY)

      // a suspended machine pauses timers but not the wall clock
      clock.setSystemTime(Date.now() + DAY)

      await clock.tickAsync(RECHECK_INTERVAL + 100)
      expect(renewals()).to.have.lengthOf(1)
      await renewals()[0].returnValue
    })
  })
})

function getCerthashes (addrs: Multiaddr[]): string[] {
  const output: string[] = []

  addrs
    .forEach(ma => {
      ma.getComponents()
        .forEach(c => {
          if (c.code === CODE_CERTHASH && c.value != null) {
            output.push(c.value)
          }
        })
    })

  return output
}
