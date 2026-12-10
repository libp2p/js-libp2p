import 'reflect-metadata'
import { generateKeyPair } from '@libp2p/crypto/keys'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { multiaddrConnectionPair } from '@libp2p/utils'
import { Crypto } from '@peculiar/webcrypto'
import * as x509 from '@peculiar/x509'
import { expect } from 'aegir/chai'
import { stubInterface } from 'sinon-ts'
import { tls } from '../src/index.ts'
import { generateCertificate, verifyPeerCertificate } from '../src/utils.ts'
import type { ConnectionEncrypter, PrivateKey, StreamMuxerFactory, Upgrader } from '@libp2p/interface'

x509.cryptoProvider.set(new Crypto())

async function certificateFor (key: PrivateKey): Promise<Uint8Array> {
  const { cert } = await generateCertificate(key)

  return new Uint8Array(new x509.X509Certificate(cert).rawData)
}

describe('certificate of an ML-DSA identity', () => {
  let key: PrivateKey

  before(async () => {
    key = await generateKeyPair('MLDSA')
  })

  it('verifies and yields the peer id of the identity key', async () => {
    const peerId = await verifyPeerCertificate(await certificateFor(key))

    expect(peerId.equals(peerIdFromPrivateKey(key))).to.be.true()
    expect(peerId.publicKey?.type).to.equal('MLDSA')
  })

  it('is rejected when another peer was expected', async () => {
    const other = peerIdFromPrivateKey(await generateKeyPair('MLDSA'))

    await expect(verifyPeerCertificate(await certificateFor(key), other)).to.eventually.be.rejected
      .with.property('name', 'UnexpectedPeerError')
  })

  it('is about 5.2 KB larger than the certificate of an Ed25519 identity', async () => {
    const mldsa = await certificateFor(key)
    const ed25519 = await certificateFor(await generateKeyPair('Ed25519'))

    // 1,979 - 36 bytes of key, 3,309 - 64 bytes of signature, plus DER lengths.
    // The ECDSA signature on each certificate varies by a few bytes.
    expect(mldsa.byteLength - ed25519.byteLength).to.be.within(5190, 5215)
  })

  it('completes a TLS handshake between two ML-DSA peers', async () => {
    const encrypterFor = (privateKey: PrivateKey): ConnectionEncrypter => tls()({
      privateKey,
      logger: defaultLogger(),
      upgrader: stubInterface<Upgrader>({
        getStreamMuxers () {
          return new Map([['/test/muxer', stubInterface<StreamMuxerFactory>({
            protocol: '/test/muxer'
          })]])
        }
      })
    })
    const remoteKey = await generateKeyPair('MLDSA')
    const [outbound, inbound] = multiaddrConnectionPair()

    const [local, remote] = await Promise.all([
      encrypterFor(key).secureOutbound(outbound, {
        remotePeer: peerIdFromPrivateKey(remoteKey)
      }),
      encrypterFor(remoteKey).secureInbound(inbound)
    ])

    expect(local.remotePeer.equals(peerIdFromPrivateKey(remoteKey))).to.be.true()
    expect(remote.remotePeer.equals(peerIdFromPrivateKey(key))).to.be.true()
  })
})
