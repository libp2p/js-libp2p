import { generateKeyPair } from '@libp2p/crypto/keys'
import { start, stop } from '@libp2p/interface'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import { TypedEventEmitter } from 'main-event'
import pDefer from 'p-defer'
import { stubInterface } from 'sinon-ts'
import { UPnPNAT } from '../src/upnp-nat.ts'
import type { UPnPNATInit } from '../src/index.ts'
import type { Gateway, UPnPNAT as UPnPNATClient } from '@achingbrain/nat-port-mapper'
import type { ComponentLogger, Libp2pEvents, NodeInfo, PeerId } from '@libp2p/interface'
import type { AddressManager } from '@libp2p/interface-internal'
import type { TypedEventTarget } from 'main-event'
import type { StubbedInstance } from 'sinon-ts'

interface StubbedUPnPNATComponents {
  peerId: PeerId
  nodeInfo: NodeInfo
  logger: ComponentLogger
  addressManager: StubbedInstance<AddressManager>
  events: TypedEventTarget<Libp2pEvents>
}

describe('UPnP NAT (TCP)', () => {
  const teardown: Array<() => Promise<void>> = []
  let client: StubbedInstance<UPnPNATClient>
  let gateway: StubbedInstance<Gateway>

  async function createNatManager (natManagerOptions: UPnPNATInit = {}): Promise<{ natManager: any, components: StubbedUPnPNATComponents }> {
    const components: StubbedUPnPNATComponents = {
      peerId: peerIdFromPrivateKey(await generateKeyPair('Ed25519')),
      nodeInfo: { name: 'test', version: 'test', userAgent: 'test' },
      logger: defaultLogger(),
      addressManager: stubInterface<AddressManager>(),
      events: new TypedEventEmitter()
    }

    gateway = stubInterface<Gateway>({
      family: 'IPv4'
    })
    client = stubInterface<UPnPNATClient>({
      findGateways: async function * (options) {
        yield gateway
      }
    })

    const natManager = new UPnPNAT(components, {
      portMappingClient: client,
      ...natManagerOptions
    })

    teardown.push(async () => {
      await stop(natManager)
    })

    return {
      natManager,
      components
    }
  }

  afterEach(async () => {
    await Promise.all(
      teardown.map(async t => {
        await t()
      })
    )
  })

  it('should map TCP connections to external ports', async () => {
    const {
      natManager,
      components
    } = await createNatManager()

    const internalHost = '192.168.1.12'
    const internalPort = 4002

    const externalHost = '82.3.1.5'
    const externalPort = 4003

    gateway.externalIp.resolves(externalHost)

    components.addressManager.getAddressesWithMetadata.returns([{
      multiaddr: multiaddr('/ip4/127.0.0.1/tcp/4002'),
      verified: true,
      type: 'transport',
      expires: Date.now() + 10_000
    }, {
      multiaddr: multiaddr(`/ip4/${internalHost}/tcp/${internalPort}`),
      verified: true,
      type: 'transport',
      expires: Date.now() + 10_000
    }])

    gateway.map.withArgs(internalPort, internalHost).resolves({
      internalHost,
      internalPort,
      externalHost,
      externalPort,
      protocol: 'TCP'
    })

    await start(natManager)
    await natManager.mapIpAddresses()

    expect(gateway.map.called).to.be.true()
    expect(gateway.map.getCall(0).args[0]).to.equal(internalPort)
    expect(gateway.map.getCall(0).args[1]).to.equal(internalHost)
    expect(gateway.map.getCall(0).args[2]).to.include({
      protocol: 'TCP'
    })
    expect(components.addressManager.addPublicAddressMapping.called).to.be.true()
  })

  it('should map TCP connections to external ports and trust them immediately', async () => {
    const {
      natManager,
      components
    } = await createNatManager()

    const internalHost = '192.168.1.12'
    const internalPort = 4002

    const externalHost = '82.3.1.5'
    const externalPort = 4003

    gateway.externalIp.resolves(externalHost)

    components.addressManager.getAddressesWithMetadata.returns([{
      multiaddr: multiaddr('/ip4/127.0.0.1/tcp/4002'),
      verified: true,
      type: 'transport',
      expires: Date.now() + 10_000
    }, {
      multiaddr: multiaddr(`/ip4/${internalHost}/tcp/${internalPort}`),
      verified: true,
      type: 'transport',
      expires: Date.now() + 10_000
    }])

    gateway.map.withArgs(internalPort, internalHost).resolves({
      internalHost,
      internalPort,
      externalHost,
      externalPort,
      protocol: 'TCP'
    })

    await start(natManager)
    await natManager.mapIpAddresses()

    expect(gateway.map.called).to.be.true()
    expect(gateway.map.getCall(0).args[0]).to.equal(internalPort)
    expect(gateway.map.getCall(0).args[1]).to.equal(internalHost)
    expect(gateway.map.getCall(0).args[2]).to.include({
      protocol: 'TCP'
    })
    expect(components.addressManager.addPublicAddressMapping.called).to.be.true()
  })

  it('should replace mappings every time the external address changes', async () => {
    const {
      natManager,
      components
    } = await createNatManager({
      externalAddressCheckInterval: 10,
      autoConfirmAddress: true
    })

    const internalHost = '192.168.1.12'
    const internalPort = 4002

    const externalHosts = ['82.3.1.5', '82.3.1.6', '82.3.1.7']
    const externalPort = 4003

    components.addressManager.getAddressesWithMetadata.returns([{
      multiaddr: multiaddr(`/ip4/${internalHost}/tcp/${internalPort}`),
      verified: true,
      type: 'transport',
      expires: Date.now() + 10_000
    }])

    gateway.externalIp.resolves(externalHosts[0])
    gateway.map.withArgs(internalPort, internalHost).resolves({
      internalHost,
      internalPort,
      externalHost: externalHosts[0],
      externalPort,
      protocol: 'TCP'
    })

    await start(natManager)
    await natManager.mapIpAddresses()

    const { addPublicAddressMapping, removePublicAddressMapping, confirmObservedAddr } = components.addressManager

    for (let i = 1; i < externalHosts.length; i++) {
      const mapped = pDefer()
      addPublicAddressMapping.callsFake(() => { mapped.resolve() })
      gateway.externalIp.resolves(externalHosts[i])
      await mapped.promise
    }

    expect(removePublicAddressMapping.args).to.deep.equal([
      [internalHost, internalPort, externalHosts[0], externalPort, 'tcp'],
      [internalHost, internalPort, externalHosts[1], externalPort, 'tcp']
    ])
    expect(addPublicAddressMapping.args).to.deep.equal(
      externalHosts.map(host => [internalHost, internalPort, host, externalPort, 'tcp'])
    )
    expect(confirmObservedAddr.callCount).to.equal(externalHosts.length)

    for (let i = 0; i < externalHosts.length; i++) {
      expect(confirmObservedAddr.getCall(i).args[0].toString()).to.equal(`/ip4/${externalHosts[i]}/tcp/${externalPort}`)
    }
  })

  it('should use the gateway search interval after finding a gateway', async function () {
    this.timeout(5_000)

    const searchedAgain = pDefer()
    let searches = 0

    const { natManager } = await createNatManager({
      gatewaySearchInterval: 10,
      portMappingClient: stubInterface<UPnPNATClient>({
        findGateways: async function * () {
          searches++

          if (searches === 2) {
            searchedAgain.resolve()
          }

          yield gateway
        }
      })
    })

    await start(natManager)
    await searchedAgain.promise
  })

  it('should not map TCP connections when double-NATed', async () => {
    const {
      natManager,
      components
    } = await createNatManager()

    gateway.externalIp.resolves('192.168.1.1')

    components.addressManager.getAddressesWithMetadata.returns([{
      multiaddr: multiaddr('/ip4/127.0.0.1/tcp/4002'),
      verified: true,
      type: 'transport',
      expires: Date.now() + 10_000
    }, {
      multiaddr: multiaddr('/ip4/192.168.1.12/tcp/4002'),
      verified: true,
      type: 'transport',
      expires: Date.now() + 10_000
    }])

    await start(natManager)
    await natManager.mapIpAddresses()

    expect(gateway.map.called).to.be.false()
    expect(components.addressManager.addPublicAddressMapping.called).to.be.false()
  })

  it('should not map non-ipv4 connections to external ports', async () => {
    const {
      natManager,
      components
    } = await createNatManager()

    gateway.externalIp.resolves('82.3.1.5')

    components.addressManager.getAddresses.returns([
      multiaddr('/ip6/fe80::9400:67ff:fe19:2a0f/tcp/0')
    ])

    components.addressManager.getAddressesWithMetadata.returns([{
      multiaddr: multiaddr('/ip6/fe80::9400:67ff:fe19:2a0f/tcp/0'),
      verified: true,
      type: 'transport',
      expires: Date.now() + 10_000
    }])

    await start(natManager)
    await natManager.mapIpAddresses()

    expect(gateway.map.called).to.be.false()
    expect(components.addressManager.addPublicAddressMapping.called).to.be.false()
  })

  it('should not map non-ipv6 loopback connections to external ports', async () => {
    const {
      natManager,
      components
    } = await createNatManager()

    gateway.externalIp.resolves('82.3.1.5')

    components.addressManager.getAddressesWithMetadata.returns([{
      multiaddr: multiaddr('/ip6/::1/tcp/0'),
      verified: true,
      type: 'transport',
      expires: Date.now() + 10_000
    }])

    await start(natManager)
    await natManager.mapIpAddresses()

    expect(gateway.map.called).to.be.false()
    expect(components.addressManager.addPublicAddressMapping.called).to.be.false()
  })

  it('should not map non-TCP connections to external ports', async () => {
    const {
      natManager,
      components
    } = await createNatManager()

    gateway.externalIp.resolves('82.3.1.5')

    components.addressManager.getAddressesWithMetadata.returns([{
      multiaddr: multiaddr('/ip4/192.168.1.12/udp/4001'),
      verified: true,
      type: 'transport',
      expires: Date.now() + 10_000
    }])

    await start(natManager)
    await natManager.mapIpAddresses()

    expect(gateway.map.called).to.be.false()
    expect(components.addressManager.addPublicAddressMapping.called).to.be.false()
  })

  it('should not map loopback connections to external ports', async () => {
    const {
      natManager,
      components
    } = await createNatManager()

    gateway.externalIp.resolves('82.3.1.5')

    components.addressManager.getAddressesWithMetadata.returns([{
      multiaddr: multiaddr('/ip4/127.0.0.1/tcp/4001'),
      verified: true,
      type: 'transport',
      expires: Date.now() + 10_000
    }])

    await start(natManager)
    await natManager.mapIpAddresses()

    expect(gateway.map.called).to.be.false()
    expect(components.addressManager.addPublicAddressMapping.called).to.be.false()
  })

  it('should not map non-thin-waist connections to external ports', async () => {
    const {
      natManager,
      components
    } = await createNatManager()

    gateway.externalIp.resolves('82.3.1.5')

    components.addressManager.getAddressesWithMetadata.returns([{
      multiaddr: multiaddr('/ip4/127.0.0.1/tcp/4001/sctp/0'),
      verified: true,
      type: 'transport',
      expires: Date.now() + 10_000
    }])

    await start(natManager)
    await natManager.mapIpAddresses()

    expect(gateway.map.called).to.be.false()
    expect(components.addressManager.addPublicAddressMapping.called).to.be.false()
  })
})
