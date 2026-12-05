import { generateKeyPair } from '@libp2p/crypto/keys'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import { getTrailingPeerId, stripTrailingPeerId } from '../../src/index.ts'
import type { PeerId } from '@libp2p/interface'

describe('multiaddr stripTrailingPeerId', () => {
  let self: PeerId
  let relay: PeerId

  before(async () => {
    self = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
    relay = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
  })

  it('strips a trailing self peer id', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${self}`)

    expect(stripTrailingPeerId(ma, self).toString()).to.equal('/ip4/123.123.123.123/tcp/1234')
  })

  it('strips a trailing self peer id encoded as a CID', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${self.toCID()}`)

    expect(stripTrailingPeerId(ma, self).toString()).to.equal('/ip4/123.123.123.123/tcp/1234')
  })

  it('leaves an address without a peer id unchanged', () => {
    const ma = multiaddr('/ip4/123.123.123.123/tcp/1234')

    expect(stripTrailingPeerId(ma, self).toString()).to.equal(ma.toString())
  })

  it('leaves an address with a different trailing peer id unchanged', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${relay}`)

    expect(stripTrailingPeerId(ma, self).toString()).to.equal(ma.toString())
  })

  it('strips a trailing self peer id from a circuit address', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${relay}/p2p-circuit/p2p/${self}`)

    expect(stripTrailingPeerId(ma, self).toString()).to.equal(`/ip4/123.123.123.123/tcp/1234/p2p/${relay}/p2p-circuit`)
  })

  it('leaves an address where self is the relay unchanged', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${self}/p2p-circuit`)

    expect(stripTrailingPeerId(ma, self).toString()).to.equal(ma.toString())
  })

  it('strips only the trailing self peer id when self is also the relay', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${self}/p2p-circuit/p2p/${self}`)

    expect(stripTrailingPeerId(ma, self).toString()).to.equal(`/ip4/123.123.123.123/tcp/1234/p2p/${self}/p2p-circuit`)
  })

  it('strips a trailing self peer id from a webrtc circuit address', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${relay}/p2p-circuit/webrtc/p2p/${self}`)

    expect(stripTrailingPeerId(ma, self).toString()).to.equal(`/ip4/123.123.123.123/tcp/1234/p2p/${relay}/p2p-circuit/webrtc`)
  })
})

describe('multiaddr getTrailingPeerId', () => {
  let peer: PeerId
  let relay: PeerId

  before(async () => {
    peer = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
    relay = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
  })

  it('returns a trailing peer id', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${peer}`)

    expect(getTrailingPeerId(ma)).to.equal(peer.toString())
  })

  it('returns a trailing peer id encoded as a CID unchanged', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${peer.toCID()}`)

    expect(getTrailingPeerId(ma)).to.equal(peer.toCID().toString())
  })

  it('returns undefined for an address without a peer id', () => {
    const ma = multiaddr('/ip4/123.123.123.123/tcp/1234')

    expect(getTrailingPeerId(ma)).to.be.undefined()
  })

  it('returns the target peer id of a circuit address', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${relay}/p2p-circuit/p2p/${peer}`)

    expect(getTrailingPeerId(ma)).to.equal(peer.toString())
  })

  it('returns undefined for a circuit address without a target peer id', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${relay}/p2p-circuit`)

    expect(getTrailingPeerId(ma)).to.be.undefined()
  })

  it('returns the target peer id of a webrtc circuit address', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${relay}/p2p-circuit/webrtc/p2p/${peer}`)

    expect(getTrailingPeerId(ma)).to.equal(peer.toString())
  })
})
