import { defaultLogger } from '@libp2p/logger'
import { expect } from 'aegir/chai'
import { MessageType } from '../../../src/message/dht.ts'
import { PingHandler } from '../../../src/rpc/handlers/ping.ts'
import { createPeerIdWithPrivateKey } from '../../utils/create-peer-id.ts'
import type { Message } from '../../../src/message/dht.ts'
import type { DHTMessageHandler } from '../../../src/rpc/index.ts'
import type { PeerAndKey } from '../../utils/create-peer-id.ts'

const T = MessageType.PING

describe('rpc - handlers - Ping', () => {
  let sourcePeer: PeerAndKey
  let handler: DHTMessageHandler

  beforeEach(async () => {
    sourcePeer = await createPeerIdWithPrivateKey()
  })

  beforeEach(async () => {
    handler = new PingHandler({
      logger: defaultLogger()
    }, {
      logPrefix: ''
    })
  })

  it('replies with a ping', async () => {
    const msg: Message = {
      type: T,
      clusterLevel: 1,
      key: Uint8Array.from([0, 1, 2]),
      closer: [{
        id: sourcePeer.peerId.toMultihash().bytes,
        multiaddrs: []
      }],
      providers: []
    }
    const response = await handler.handle(sourcePeer.peerId, msg)

    expect(response).to.deep.equal({
      type: T,
      clusterLevel: 1,
      closer: [],
      providers: []
    })
  })
})
