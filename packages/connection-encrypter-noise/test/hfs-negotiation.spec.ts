import { memory } from '@libp2p/memory'
import { yamux } from '@libp2p/yamux'
import { expect } from 'aegir/chai'
import { createLibp2p } from 'libp2p'
import { noise, noiseHFS, NOISE_HFS_PROTOCOL_ID } from '../src/index.ts'
import type { Libp2p } from '@libp2p/interface'
import type { Libp2pOptions } from 'libp2p'

describe('HFS negotiation', () => {
  let nodes: Libp2p[] = []
  let counter = 0

  async function node (connectionEncrypters: Libp2pOptions['connectionEncrypters']): Promise<Libp2p> {
    const libp2p = await createLibp2p({
      addresses: {
        listen: [`/memory/hfs-negotiation-${Date.now()}-${counter++}`]
      },
      transports: [memory()],
      connectionEncrypters,
      streamMuxers: [yamux()]
    })
    nodes.push(libp2p)

    return libp2p
  }

  afterEach(async () => {
    const toStop = nodes
    nodes = []
    await Promise.all(toStop.map(async n => n.stop()))
  })

  it('prefers HFS when both peers offer it', async () => {
    const a = await node([noiseHFS(), noise()])
    const b = await node([noiseHFS(), noise()])

    const connection = await a.dial(b.getMultiaddrs())

    expect(connection.encryption).to.equal(NOISE_HFS_PROTOCOL_ID)
  })

  it('falls back to /noise against a classical-only peer', async () => {
    const a = await node([noiseHFS(), noise()])
    const b = await node([noise()])

    const connection = await a.dial(b.getMultiaddrs())

    expect(connection.encryption).to.equal('/noise')
  })

  it('strict mode refuses a classical-only peer', async () => {
    const a = await node([noiseHFS()])
    const b = await node([noise()])

    const err = await a.dial(b.getMultiaddrs(), { signal: AbortSignal.timeout(5000) }).then(
      () => { throw new Error('dial should have been refused') },
      (e: unknown) => e
    )

    // multistream-select found no shared encrypter: not an abort, a timeout
    // or a handshake failure (the upgrader keeps only the message)
    expect(err).to.have.property('name', 'EncryptionFailedError')
    expect(err).to.have.property('message')
      .that.includes('could not negotiate')
      .and.includes(NOISE_HFS_PROTOCOL_ID)
    expect(a.getConnections()).to.be.empty()
  })

  it('strict mode is not accepted by a classical-only dialer', async () => {
    const a = await node([noise()])
    const b = await node([noiseHFS()])

    const err = await a.dial(b.getMultiaddrs(), { signal: AbortSignal.timeout(5000) }).then(
      () => { throw new Error('dial should have been refused') },
      (e: unknown) => e
    )

    // the dialer only offers /noise, which the strict listener does not support
    expect(err).to.have.property('name', 'EncryptionFailedError')
    expect(err).to.have.property('message')
      .that.includes('could not negotiate /noise')
      .and.not.includes(NOISE_HFS_PROTOCOL_ID)
    expect(a.getConnections()).to.be.empty()
  })

  it('strict mode accepts an HFS peer', async () => {
    const a = await node([noiseHFS()])
    const b = await node([noiseHFS(), noise()])

    const connection = await a.dial(b.getMultiaddrs())

    expect(connection.encryption).to.equal(NOISE_HFS_PROTOCOL_ID)
  })
})
