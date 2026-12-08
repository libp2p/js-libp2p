import { generateKeyPair } from '@libp2p/crypto/keys'
import { peerIdFromPrivateKey } from '@libp2p/peer-id'
import { expect } from 'aegir/chai'
import { fromString as uint8ArrayFromString } from 'uint8arrays/from-string'
import { StrictSign } from '../../src/index.ts'
import { RPC } from '../../src/message/rpc.ts'
import { ValidateError } from '../../src/types.ts'
import { buildRawMessage, validateToRawMessage } from '../../src/utils/buildRawMessage.ts'
import { getPublishConfigFromPeerId } from '../../src/utils/publishConfig.ts'
import type { PrivateKey } from '@libp2p/interface'

describe('StrictSign with an ML-DSA identity', () => {
  const topic = 'test-topic'
  const data = uint8ArrayFromString('hello')
  let privateKey: PrivateKey

  async function signedMessage (key: PrivateKey): Promise<RPC.Message> {
    const config = getPublishConfigFromPeerId(StrictSign, peerIdFromPrivateKey(key), key)
    const { raw } = await buildRawMessage(config, topic, data, data)

    // over the wire and back
    return RPC.Message.decode(RPC.Message.encode(raw))
  }

  before(async () => {
    privateKey = await generateKeyPair('MLDSA')
  })

  it('signs a message that validates, and carries the key', async () => {
    const raw = await signedMessage(privateKey)
    const result = await validateToRawMessage(StrictSign, raw)

    expect(result.valid).to.equal(true)
    // the peer id is a hash, so the key has to travel with the message
    expect(raw.key).to.have.lengthOf(1979)
    expect(raw.signature).to.have.lengthOf(3309)

    if (result.valid && result.message.type === 'signed') {
      expect(result.message.from.equals(peerIdFromPrivateKey(privateKey))).to.equal(true)
      expect(result.message.key.type).to.equal('MLDSA')
    } else {
      expect.fail('expected a signed message')
    }
  })

  it('rejects changed data', async () => {
    const raw = await signedMessage(privateKey)
    raw.data = uint8ArrayFromString('hellp')

    expect(await validateToRawMessage(StrictSign, raw)).to.deep.equal({ valid: false, error: ValidateError.InvalidSignature })
  })

  it('rejects the key of another peer', async () => {
    const raw = await signedMessage(privateKey)
    const other = await signedMessage(await generateKeyPair('MLDSA'))
    raw.key = other.key

    expect(await validateToRawMessage(StrictSign, raw)).to.deep.equal({ valid: false, error: ValidateError.InvalidPeerId })
  })

  it('rejects a message without the key', async () => {
    const raw = await signedMessage(privateKey)
    raw.key = undefined

    expect(await validateToRawMessage(StrictSign, raw)).to.deep.equal({ valid: false, error: ValidateError.InvalidPeerId })
  })
})
