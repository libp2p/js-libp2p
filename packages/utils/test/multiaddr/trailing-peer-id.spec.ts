import { generateKeyPair } from '@libp2p/crypto/keys'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import { base58btc } from 'multiformats/bases/base58'
import { CID } from 'multiformats/cid'
import { sha512 } from 'multiformats/hashes/sha2'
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

    expect(getTrailingPeerId(ma)?.equals(peer)).to.be.true()
  })

  it('returns a trailing peer id encoded as a base32 CID', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${peer.toCID()}`)

    expect(getTrailingPeerId(ma)?.equals(peer)).to.be.true()
  })

  it('returns a trailing peer id encoded as a base58btc CID', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${peer.toCID().toString(base58btc)}`)

    expect(getTrailingPeerId(ma)?.equals(peer)).to.be.true()
  })

  it('returns a trailing peer id from a multiaddr created from bytes', () => {
    const ma = multiaddr(multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${peer}`).bytes)

    expect(getTrailingPeerId(ma)?.equals(peer)).to.be.true()
  })

  it('throws when the trailing peer id cannot be decoded', async () => {
    const digest = await sha512.digest(Uint8Array.from([0, 1, 2, 3]))
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${CID.createV1(0x72, digest)}`)

    expect(() => getTrailingPeerId(ma)).to.throw()
  })

  it('returns undefined for an address without a peer id', () => {
    const ma = multiaddr('/ip4/123.123.123.123/tcp/1234')

    expect(getTrailingPeerId(ma)).to.be.undefined()
  })

  it('returns the target peer id of a circuit address', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${relay}/p2p-circuit/p2p/${peer}`)

    expect(getTrailingPeerId(ma)?.equals(peer)).to.be.true()
  })

  it('returns undefined for a circuit address without a target peer id', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${relay}/p2p-circuit`)

    expect(getTrailingPeerId(ma)).to.be.undefined()
  })

  it('returns the target peer id of a webrtc circuit address', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${relay}/p2p-circuit/webrtc/p2p/${peer}`)

    expect(getTrailingPeerId(ma)?.equals(peer)).to.be.true()
  })
})
