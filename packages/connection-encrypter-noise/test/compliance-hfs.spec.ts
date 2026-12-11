import { generateKeyPair } from '@libp2p/crypto/keys'
import tests from '@libp2p/interface-compliance-tests/connection-encryption'
import { defaultLogger } from '@libp2p/logger'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { stubInterface } from 'sinon-ts'
import { NoiseHFS } from '../src/noise-hfs.ts'
import type { Upgrader } from '@libp2p/interface'

describe('spec compliance tests (hfs)', function () {
  tests({
    async setup (opts) {
      const privateKey = opts?.privateKey ?? await generateKeyPair('Ed25519')
      const peerId = peerIdFromPrivateKey(privateKey)

      return new NoiseHFS({
        privateKey,
        peerId,
        logger: defaultLogger(),
        upgrader: stubInterface<Upgrader>({
          getStreamMuxers: () => new Map()
        })
      })
    },
    async teardown () {}
  })
})
