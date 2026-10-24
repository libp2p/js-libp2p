import { InvalidParametersError } from '@libp2p/interface'
import { defaultLogger } from '@libp2p/logger'
import { lpStream, multiaddrConnectionPair } from '@libp2p/utils'
import { expect } from 'aegir/chai'
import { randomBytes } from 'iso-random-stream'
import sinon from 'sinon'
import { stubInterface } from 'sinon-ts'
import { equals as uint8ArrayEquals } from 'uint8arrays/equals'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { toString as uint8ArrayToString } from 'uint8arrays/to-string'
import { InvalidCryptoExchangeError } from '../src/errors.ts'
import { noiseHFS, NOISE_HFS_PROTOCOL_ID, mlKem768 } from '../src/index.ts'
import { NoiseHFS } from '../src/noise-hfs.ts'
import { Noise } from '../src/noise.ts'
import { createPeerIdsFromFixtures } from './fixtures/peer.ts'
import type { Counter, Metrics, PeerId, PrivateKey, Upgrader } from '@libp2p/interface'

describe('NoiseHFS', () => {
  let remotePeer: { peerId: PeerId, privateKey: PrivateKey }
  let localPeer: { peerId: PeerId, privateKey: PrivateKey }

  before(async () => {
    [localPeer, remotePeer] = await createPeerIdsFromFixtures(2)
  })

  function components (peer: { peerId: PeerId, privateKey: PrivateKey }, metrics?: Metrics): any {
    return {
      ...peer,
      logger: defaultLogger(),
      metrics,
      upgrader: stubInterface<Upgrader>({
        getStreamMuxers: () => new Map()
      })
    }
  }

  async function handshake (init: Noise, resp: Noise, signal?: AbortSignal): Promise<any> {
    const [inboundConnection, outboundConnection] = multiaddrConnectionPair()
    return Promise.all([
      init.secureOutbound(outboundConnection, { remotePeer: remotePeer.peerId, signal }),
      resp.secureInbound(inboundConnection, { remotePeer: localPeer.peerId, signal })
    ])
  }

  it('has the HFS protocol id', () => {
    expect(noiseHFS()(components(localPeer)).protocol).to.equal(NOISE_HFS_PROTOCOL_ID)
    expect(NOISE_HFS_PROTOCOL_ID).to.equal('/noise-mlkem768-hfs/0.2.0')
  })

  it('communicates through encrypted streams', async () => {
    const [outbound, inbound] = await handshake(
      new NoiseHFS(components(localPeer)),
      new NoiseHFS(components(remotePeer))
    )

    const wrappedInbound = lpStream(inbound.connection)
    const wrappedOutbound = lpStream(outbound.connection)

    await wrappedOutbound.write(uint8ArrayFromString('test'))
    const response = await wrappedInbound.read()
    expect(uint8ArrayToString(response.subarray())).to.equal('test')
  })

  it('handles 64 KiB payloads', async () => {
    const [outbound, inbound] = await handshake(
      new NoiseHFS(components(localPeer)),
      new NoiseHFS(components(remotePeer))
    )

    const payload = randomBytes(64 * 1024)
    const wrappedInbound = lpStream(inbound.connection)
    const wrappedOutbound = lpStream(outbound.connection)

    await wrappedOutbound.write(payload)
    const response = await wrappedInbound.read()
    expect(uint8ArrayEquals(response.subarray(), payload)).to.be.true()
  })

  it('fails when classical and HFS peers handshake directly', async () => {
    const signal = AbortSignal.timeout(5000)

    // Promise.all rejects with the first rejection: the HFS responder cannot
    // parse the classical message A (no e1 token)
    const err = await handshake(
      new Noise(components(localPeer)),
      new NoiseHFS(components(remotePeer)),
      signal
    ).then(() => undefined, (e) => e)

    expect(err).to.be.an.instanceOf(InvalidCryptoExchangeError)
    expect(err).to.have.property('message').that.matches(/pq-handshake stage 0/)
  })

  it('rejects a kem with non-ML-KEM-768 sizes', () => {
    const kem = { ...mlKem768, PUBKEY_LEN: 800 }

    expect(() => new NoiseHFS(components(localPeer), { kem })).to.throw(InvalidParametersError, /1184/)
  })

  it('rejects a kem with a non-ML-KEM-768 ciphertext size', () => {
    const kem = { ...mlKem768, CT_LEN: 768 }

    expect(() => new NoiseHFS(components(localPeer), { kem })).to.throw(InvalidParametersError, /1088/)
  })

  it('uses a custom kem', async () => {
    const generateKemKeyPair = sinon.spy(mlKem768.generateKemKeyPair.bind(mlKem768))
    const kem = { ...mlKem768, generateKemKeyPair }

    await handshake(
      new NoiseHFS(components(localPeer), { kem }),
      new NoiseHFS(components(remotePeer), { kem })
    )

    expect(generateKemKeyPair).to.have.property('callCount', 1)
  })

  it('counts HFS handshakes separately', async () => {
    const counters = new Map<string, Counter>()
    const metrics = stubInterface<Metrics>({
      registerCounter: (name: string) => {
        const counter = stubInterface<Counter>()
        counters.set(name, counter)
        return counter
      }
    })

    await handshake(
      new NoiseHFS(components(localPeer, metrics)),
      new NoiseHFS(components(remotePeer))
    )

    const hfs = counters.get('libp2p_noise_hfs_xxhandshake_successes_total')
    expect(hfs).to.exist()
    expect(hfs?.increment).to.have.property('called', true)
    expect(counters.has('libp2p_noise_xxhandshake_successes_total')).to.be.false()
  })
})
