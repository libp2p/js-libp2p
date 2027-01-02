import { Buffer } from 'buffer'
import { generateKeyPair } from '@libp2p/crypto/keys'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromPrivateKey, peerIdFromString } from '@libp2p/peer-id'
import { multiaddrConnectionPair, lpStream } from '@libp2p/utils'
import { expect } from 'aegir/chai'
import { NOISE_MSG_MAX_LENGTH_BYTES } from '../src/constants.ts'
import { defaultCrypto } from '../src/crypto/index.ts'
import { wrapCrypto } from '../src/crypto.ts'
import { performHandshakeInitiator, performHandshakeResponder } from '../src/performHandshake.ts'
import { createHandshakePayload } from '../src/utils.ts'
import type { HandshakeResult } from '../src/types.ts'
import type { PrivateKey, PeerId } from '@libp2p/interface'

interface Peer {
  privateKey: PrivateKey
  peerId: PeerId
}

async function createPeer (type: 'MLDSA' | 'Ed25519'): Promise<Peer> {
  const privateKey = type === 'MLDSA' ? await generateKeyPair('MLDSA') : await generateKeyPair('Ed25519')

  return { privateKey, peerId: peerIdFromPrivateKey(privateKey) }
}

async function handshake (initiator: Peer, responder: Peer, expected: { responder?: PeerId, initiator?: PeerId } = {}): Promise<[HandshakeResult, HandshakeResult]> {
  const duplex = multiaddrConnectionPair()
  const prologue = Buffer.alloc(0)

  return Promise.all([
    performHandshakeInitiator({
      log: defaultLogger().forComponent('test'),
      connection: lpStream(duplex[0]),
      crypto: wrapCrypto(defaultCrypto),
      privateKey: initiator.privateKey,
      prologue,
      remotePeer: expected.responder,
      s: defaultCrypto.generateX25519KeyPair()
    }),
    performHandshakeResponder({
      log: defaultLogger().forComponent('test'),
      connection: lpStream(duplex[1]),
      crypto: wrapCrypto(defaultCrypto),
      privateKey: responder.privateKey,
      prologue,
      remotePeer: expected.initiator,
      s: defaultCrypto.generateX25519KeyPair()
    })
  ])
}

function expectSecureChannel (initiator: HandshakeResult, responder: HandshakeResult): void {
  const there = responder.decrypt(initiator.encrypt(Buffer.from('to the responder')))
  const back = initiator.decrypt(responder.encrypt(Buffer.from('to the initiator')))

  expect(Buffer.from(there.subarray()).toString()).to.equal('to the responder')
  expect(Buffer.from(back.subarray()).toString()).to.equal('to the initiator')
}

describe('handshake with ML-DSA identity keys', function () {
  this.timeout(20 * 1000)

  let mldsaA: Peer
  let mldsaB: Peer
  let ed25519: Peer

  before(async () => {
    [mldsaA, mldsaB, ed25519] = await Promise.all([createPeer('MLDSA'), createPeer('MLDSA'), createPeer('Ed25519')])
  })

  it('completes between two ML-DSA-65 peers', async () => {
    const [initiator, responder] = await handshake(mldsaA, mldsaB, { responder: mldsaB.peerId, initiator: mldsaA.peerId })

    expectSecureChannel(initiator, responder)
    expect(initiator.remotePeer?.equals(mldsaB.peerId)).to.be.true()
    expect(responder.remotePeer?.equals(mldsaA.peerId)).to.be.true()
    expect(initiator.remotePeer).to.have.property('type', 'MLDSA')
  })

  it('completes when the expected peer id was parsed from a string and has no key', async () => {
    const expected = peerIdFromString(mldsaB.peerId.toString())
    const [initiator, responder] = await handshake(mldsaA, mldsaB, { responder: expected })

    expectSecureChannel(initiator, responder)
    expect(initiator.remotePeer?.publicKey?.equals(mldsaB.privateKey.publicKey)).to.be.true()
  })

  it('completes between an ML-DSA initiator and an Ed25519 responder', async () => {
    const [initiator, responder] = await handshake(mldsaA, ed25519, { responder: ed25519.peerId, initiator: mldsaA.peerId })

    expectSecureChannel(initiator, responder)
  })

  it('completes between an Ed25519 initiator and an ML-DSA responder', async () => {
    const [initiator, responder] = await handshake(ed25519, mldsaB, { responder: mldsaB.peerId, initiator: ed25519.peerId })

    expectSecureChannel(initiator, responder)
  })

  it('fails when the responder is not the expected ML-DSA peer', async () => {
    await expect(handshake(mldsaA, mldsaB, { responder: mldsaA.peerId })).to.eventually.be.rejected()
  })

  it('carries an identity payload that fits in one Noise message', async () => {
    const staticKey = defaultCrypto.generateX25519KeyPair().publicKey
    const mldsaPayload = await createHandshakePayload(mldsaA.privateKey, staticKey)
    const ed25519Payload = await createHandshakePayload(ed25519.privateKey, staticKey)

    // 1979 byte key protobuf + 3309 byte signature + 6 bytes of field framing
    expect(mldsaPayload.byteLength).to.equal(5294)
    // 36 byte key protobuf + 64 byte signature + 4 bytes of field framing
    expect(ed25519Payload.byteLength).to.equal(104)
    expect(mldsaPayload.byteLength).to.be.lessThan(NOISE_MSG_MAX_LENGTH_BYTES)
  })
})
