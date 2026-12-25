import { expect } from 'aegir/chai'
import { ipPortToMultiaddr } from '../src/ip-port-to-multiaddr.ts'

describe('IP and port to Multiaddr', () => {
  it('creates multiaddr from valid IPv4 IP and port', () => {
    const ip = '127.0.0.1'
    const port = '9090'
    expect(ipPortToMultiaddr(ip, port).toString()).to.equal(`/ip4/${ip}/tcp/${port}`)
  })

  it('creates multiaddr from valid IPv4 IP and numeric port', () => {
    const ip = '127.0.0.1'
    const port = 9090
    expect(ipPortToMultiaddr(ip, port).toString()).to.equal(`/ip4/${ip}/tcp/${port}`)
  })

  it('creates multiaddr from valid IPv4 in IPv6 IP and port', () => {
    const ip = '0:0:0:0:0:0:101.45.75.219'
    const port = '9090'
    expect(ipPortToMultiaddr(ip, port).toString()).to.equal(`/ip6/::652d:4bdb/tcp/${port}`)
  })

  it('creates multiaddr from valid IPv6 IP and port', () => {
    const ip = '::1'
    const port = '9090'
    expect(ipPortToMultiaddr(ip, port).toString()).to.equal(`/ip6/${ip}/tcp/${port}`)
  })

  it('throws for missing IP address', () => {
    // @ts-expect-error invalid args
    expect(() => ipPortToMultiaddr()).to.throw('invalid ip provided')
      .with.property('name', 'InvalidParametersError')
  })

  it('throws for invalid IP address', () => {
    const ip = 'not-an-ip'
    const port = '234'
    expect(() => ipPortToMultiaddr(ip, port)).to.throw('invalid ip:port for creating a multiaddr').with.property('name', 'InvalidParametersError')
  })

  it('accepts TCP port boundaries', () => {
    expect(ipPortToMultiaddr('127.0.0.1', 0).toString()).to.equal('/ip4/127.0.0.1/tcp/0')
    expect(ipPortToMultiaddr('::1', '65535').toString()).to.equal('/ip6/::1/tcp/65535')
  })

  it('rejects malformed or out-of-range ports', () => {
    for (const port of ['42abc', '42.5', '', -1, 1.5, 65536]) {
      expect(() => ipPortToMultiaddr('127.0.0.1', port)).to.throw('invalid port provided')
    }
  })

  it('throws for invalid port', () => {
    const ip = '127.0.0.1'
    const port = 'garbage'
    expect(() => ipPortToMultiaddr(ip, port)).to.throw('invalid port provided').with.property('name', 'InvalidParametersError')
  })
})
