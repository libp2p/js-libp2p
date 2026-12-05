import { generateKeyPair } from '@libp2p/crypto/keys'
import { peerIdFromMultihash, peerIdFromPrivateKey, peerIdFromString } from '@libp2p/peer-id'
import { multiaddr } from '@multiformats/multiaddr'
import { expect } from 'aegir/chai'
import { base58btc } from 'multiformats/bases/base58'
import { CID } from 'multiformats/cid'
import * as Digest from 'multiformats/hashes/digest'
import { identity } from 'multiformats/hashes/identity'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { getTrailingPeerId, stripTrailingPeerId } from '../../src/index.ts'
import type { PeerId } from '@libp2p/interface'
import type { Multiaddr } from '@multiformats/multiaddr'

const SHA2_512_MULTIHASH = Digest.create(0x13, new Uint8Array(64).fill(1)).bytes
const PEER_ID = peerIdFromString('12D3KooWD3eckifWpRn9wQpMG9R9hX3sD158z7EqHWmweQAJU5SA')
const URL_PEER_ID = peerIdFromMultihash(identity.digest(uint8ArrayFromString('http://example.com/')))

/**
 * Create a `/p2p` multiaddr from raw value bytes, as if decoded from the wire
 */
function p2pFromValueBytes (value: Uint8Array): Multiaddr {
  return multiaddr(Uint8Array.from([0xa5, 0x03, value.length, ...value]))
}

// multiaddr accepts these but their /p2p values do not decode to a peer id
const MALFORMED: Record<string, () => Multiaddr> = {
  'a string that is neither base58btc nor a CID': () => multiaddr('/ip4/123.123.123.123/tcp/1234/p2p/garbage'),
  'an invalid base58btc string': () => multiaddr('/ip4/123.123.123.123/tcp/1234/p2p/QmNotBase58l0'),
  'a CID with a sha2-512 multihash': () => multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${CID.createV1(0x72, Digest.decode(SHA2_512_MULTIHASH))}`),
  'sha2-512 multihash bytes': () => p2pFromValueBytes(SHA2_512_MULTIHASH),
  'a truncated multihash': () => p2pFromValueBytes(Uint8Array.from([0x00, 0x05, 0x01])),
  'an identity multihash that is not a key or a URL': () => p2pFromValueBytes(Digest.create(0x00, Uint8Array.from([1, 2, 3, 4])).bytes)
}

describe('multiaddr stripTrailingPeerId', () => {
  let self: PeerId
  let relay: PeerId
  let rsa: PeerId

  before(async () => {
    self = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
    relay = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
    rsa = peerIdFromPrivateKey(await generateKeyPair('RSA', 512))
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

  it('strips a trailing RSA peer id when the passed peer id has no key', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${rsa}`)

    expect(stripTrailingPeerId(ma, peerIdFromString(rsa.toString())).toString()).to.equal('/ip4/123.123.123.123/tcp/1234')
  })

  it('strips an address that is only a self peer id', () => {
    const ma = multiaddr(`/p2p/${self}`)

    expect(stripTrailingPeerId(ma, self).getComponents()).to.be.empty()
  })

  it('strips a trailing URL peer id', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${URL_PEER_ID}`)

    expect(stripTrailingPeerId(ma, URL_PEER_ID).toString()).to.equal('/ip4/123.123.123.123/tcp/1234')
  })

  it('ignores a malformed peer id that is not trailing', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/garbage/p2p-circuit/p2p/${self}`)

    expect(stripTrailingPeerId(ma, self).toString()).to.equal('/ip4/123.123.123.123/tcp/1234/p2p/garbage/p2p-circuit')
  })

  for (const [name, create] of Object.entries(MALFORMED)) {
    it(`throws when the trailing peer id is ${name}`, () => {
      expect(() => stripTrailingPeerId(create(), PEER_ID)).to.throw().with.property('name', 'InvalidMultiaddrError')
    })
  }
})

describe('multiaddr getTrailingPeerId', () => {
  let peer: PeerId
  let relay: PeerId
  let rsa: PeerId

  before(async () => {
    peer = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
    relay = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))
    rsa = peerIdFromPrivateKey(await generateKeyPair('RSA', 512))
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

  it('returns a trailing RSA peer id', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${rsa}`)
    const peerId = getTrailingPeerId(ma)

    expect(peerId?.type).to.equal('RSA')
    expect(peerId?.equals(rsa)).to.be.true()
  })

  it('returns the peer id of an address that is only a peer id', () => {
    const ma = multiaddr(`/p2p/${peer}`)

    expect(getTrailingPeerId(ma)?.equals(peer)).to.be.true()
  })

  it('returns a trailing URL peer id', () => {
    const ma = multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/${URL_PEER_ID}`)
    const peerId = getTrailingPeerId(ma)

    expect(peerId?.type).to.equal('url')
    expect(peerId?.equals(URL_PEER_ID)).to.be.true()
  })

  it('ignores a malformed peer id that is not trailing', () => {
    expect(getTrailingPeerId(multiaddr(`/ip4/123.123.123.123/tcp/1234/p2p/garbage/p2p-circuit/p2p/${peer}`))?.equals(peer)).to.be.true()
    expect(getTrailingPeerId(multiaddr('/ip4/123.123.123.123/tcp/1234/p2p/garbage/p2p-circuit'))).to.be.undefined()
  })

  for (const [name, create] of Object.entries(MALFORMED)) {
    it(`throws when the trailing peer id is ${name}`, () => {
      expect(() => getTrailingPeerId(create())).to.throw().with.property('name', 'InvalidMultiaddrError')
      expect(() => getTrailingPeerId(create())).to.throw().with.property('cause').that.is.an.instanceOf(Error)
    })
  }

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
