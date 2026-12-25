import { TLSSocket, connect } from 'node:tls'
import { generateKeyPair } from '@libp2p/crypto/keys'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromMultihash, peerIdFromPrivateKey } from '@libp2p/peer-id'
import { multiaddrConnectionPair, streamPair } from '@libp2p/utils'
import { expect } from 'aegir/chai'
import sinon from 'sinon'
import { stubInterface } from 'sinon-ts'
import { InvalidCertificateError } from '../src/errors.ts'
import { tls } from '../src/index.ts'
import { generateCertificate, toNodeDuplex } from '../src/utils.ts'
import type { StreamMuxerFactory, ConnectionEncrypter, PeerId, PrivateKey, Upgrader } from '@libp2p/interface'

/**
 * Returns a valid libp2p certificate for the passed key followed by a second,
 * unrelated certificate
 */
async function generateCertificateChain (privateKey: PrivateKey): Promise<{ cert: string, key: string }> {
  const { cert, key } = await generateCertificate(privateKey)
  const extra = await generateCertificate(await generateKeyPair('Ed25519'))

  return {
    cert: `${cert}\n${extra.cert}`,
    key
  }
}

describe('tls', () => {
  let localPeer: PeerId
  let remotePeer: PeerId
  let remoteKeyPair: PrivateKey
  let sockets: TLSSocket[]
  let wrongPeer: PeerId
  let localEncrypter: ConnectionEncrypter
  let remoteEncrypter: ConnectionEncrypter

  beforeEach(async () => {
    sockets = []
    wrongPeer = peerIdFromPrivateKey(await generateKeyPair('Ed25519'))

    const localKeyPair = await generateKeyPair('Ed25519')
    localPeer = peerIdFromPrivateKey(localKeyPair)

    localEncrypter = tls()({
      privateKey: localKeyPair,
      logger: defaultLogger(),
      upgrader: stubInterface<Upgrader>({
        getStreamMuxers () {
          return new Map([['/test/muxer', stubInterface<StreamMuxerFactory>({
            protocol: '/test/muxer'
          })]])
        }
      })
    })

    remoteKeyPair = await generateKeyPair('Ed25519')
    remotePeer = peerIdFromPrivateKey(remoteKeyPair)

    remoteEncrypter = tls()({
      privateKey: remoteKeyPair,
      logger: defaultLogger(),
      upgrader: stubInterface<Upgrader>({
        getStreamMuxers () {
          return new Map([['/test/muxer', stubInterface<StreamMuxerFactory>({
            protocol: '/test/muxer'
          })]])
        }
      })
    })
  })

  afterEach(() => {
    sinon.restore()
    sockets.forEach(socket => socket.destroy())
  })

  it('should verify the public key and id match', async () => {
    const [outbound, inbound] = multiaddrConnectionPair()

    const [outboundErr] = await Promise.all([
      localEncrypter.secureOutbound(outbound, {
        remotePeer: wrongPeer
      })
        .catch(err => err),
      remoteEncrypter.secureInbound(inbound, {
        remotePeer: localPeer
      })
        .catch(err => err)
    ])

    expect(outboundErr).to.have.property('name', 'UnexpectedPeerError')
  })

  it('should reject an RSA peer when a different peer is expected', async () => {
    const keyPair = await generateKeyPair('RSA', 512)
    const peer = peerIdFromPrivateKey(keyPair)
    remotePeer = peerIdFromMultihash(peer.toMultihash())

    localEncrypter = tls()({
      privateKey: keyPair,
      logger: defaultLogger(),
      upgrader: stubInterface<Upgrader>({
        getStreamMuxers () {
          return new Map([['/test/muxer', stubInterface<StreamMuxerFactory>()]])
        }
      })
    })

    const [inbound, outbound] = await streamPair()

    const [inboundErr, outboundErr] = await Promise.all([
      localEncrypter.secureInbound(inbound, {
        remotePeer
      })
        .catch(err => err),
      remoteEncrypter.secureOutbound(outbound, {
        remotePeer: localPeer
      })
        .catch(err => err)
    ])

    expect(inboundErr).to.have.property('name', 'StreamResetError')
    expect(outboundErr).to.have.property('name', 'UnexpectedPeerError')
  })

  it('should reject a client that sends no certificate', async () => {
    const [outbound, inbound] = multiaddrConnectionPair()

    // the handshake is rejected so the raw socket errors
    sockets.push(connect({
      socket: toNodeDuplex(outbound),
      minVersion: 'TLSv1.3',
      rejectUnauthorized: false,
      ALPNProtocols: ['libp2p']
    }).on('error', () => {}))

    await expect(localEncrypter.secureInbound(inbound)).to.eventually.be.rejectedWith(InvalidCertificateError, 'did not send a certificate')
  })

  it('should reject a client that sends more than one certificate', async () => {
    const [outbound, inbound] = multiaddrConnectionPair()

    sockets.push(connect({
      socket: toNodeDuplex(outbound),
      ...await generateCertificateChain(remoteKeyPair),
      minVersion: 'TLSv1.3',
      rejectUnauthorized: false,
      ALPNProtocols: ['libp2p']
    }).on('error', () => {}))

    await expect(localEncrypter.secureInbound(inbound)).to.eventually.be.rejectedWith(InvalidCertificateError, 'more than one certificate')
  })

  it('should reject a server that sends more than one certificate', async () => {
    const [outbound, inbound] = multiaddrConnectionPair()

    sockets.push(new TLSSocket(toNodeDuplex(inbound), {
      ...await generateCertificateChain(remoteKeyPair),
      isServer: true,
      minVersion: 'TLSv1.3',
      rejectUnauthorized: false,
      ALPNProtocols: ['libp2p']
    }).on('error', () => {}))

    await expect(localEncrypter.secureOutbound(outbound, { remotePeer })).to.eventually.be.rejectedWith(InvalidCertificateError, 'more than one certificate')
  })

  it('should select an early muxer', async () => {
    const [outbound, inbound] = await streamPair()

    const result = await Promise.all([
      localEncrypter.secureOutbound(outbound, {
        remotePeer
      }),
      remoteEncrypter.secureInbound(inbound, {
        remotePeer: localPeer
      })
    ])

    expect(result).to.have.nested.property('[0].streamMuxer.protocol', '/test/muxer')
    expect(result).to.have.nested.property('[1].streamMuxer.protocol', '/test/muxer')
  })

  it('should not select an early muxer when it is skipped', async () => {
    const [outbound, inbound] = await streamPair()

    const result = await Promise.all([
      localEncrypter.secureOutbound(outbound, {
        remotePeer,
        skipStreamMuxerNegotiation: true
      }),
      remoteEncrypter.secureInbound(inbound, {
        remotePeer: localPeer,
        skipStreamMuxerNegotiation: true
      })
    ])

    expect(result).to.have.nested.property('[0].streamMuxer', undefined)
    expect(result).to.have.nested.property('[1].streamMuxer', undefined)
  })
})
