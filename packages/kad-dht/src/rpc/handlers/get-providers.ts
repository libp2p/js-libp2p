import { InvalidMessageError } from '@libp2p/interface'
import all from 'it-all'
import map from 'it-map'
import { CID } from 'multiformats/cid'
import * as raw from 'multiformats/codecs/raw'
import * as Digest from 'multiformats/hashes/digest'
import { MAX_PROVIDER_KEY_LENGTH } from '../../constants.ts'
import { MessageType } from '../../message/dht.ts'
import type { PeerInfoMapper } from '../../index.ts'
import type { Message } from '../../message/dht.ts'
import type { PeerRouting } from '../../peer-routing/index.ts'
import type { Providers } from '../../providers.ts'
import type { DHTMessageHandler } from '../index.ts'
import type { ComponentLogger, Logger, PeerId, PeerInfo, PeerStore } from '@libp2p/interface'
import type { Multiaddr } from '@multiformats/multiaddr'

export interface GetProvidersHandlerInit {
  peerRouting: PeerRouting
  providers: Providers
  logPrefix: string
  peerInfoMapper: PeerInfoMapper
}

export interface GetProvidersHandlerComponents {
  peerId: PeerId
  peerStore: PeerStore
  logger: ComponentLogger
}

export class GetProvidersHandler implements DHTMessageHandler {
  private readonly peerId: PeerId
  private readonly peerRouting: PeerRouting
  private readonly providers: Providers
  private readonly peerStore: PeerStore
  private readonly peerInfoMapper: PeerInfoMapper
  private readonly log: Logger

  constructor (components: GetProvidersHandlerComponents, init: GetProvidersHandlerInit) {
    const { peerRouting, providers, logPrefix } = init

    this.log = components.logger.forComponent(`${logPrefix}:rpc:handlers:get-providers`)
    this.peerId = components.peerId
    this.peerStore = components.peerStore
    this.peerRouting = peerRouting
    this.providers = providers
    this.peerInfoMapper = init.peerInfoMapper
  }

  async handle (peerId: PeerId, msg: Message): Promise<Message> {
    if (msg.key == null) {
      throw new InvalidMessageError('Invalid GET_PROVIDERS message received - key was missing')
    }

    if (msg.key.byteLength > MAX_PROVIDER_KEY_LENGTH) {
      throw new InvalidMessageError(`Invalid GET_PROVIDERS message received - key was ${msg.key.byteLength} bytes, the maximum is ${MAX_PROVIDER_KEY_LENGTH}`)
    }

    let cid
    try {
      // the key is a multihash, not a CID, and may use any hash function
      cid = CID.createV1(raw.code, Digest.decode(msg.key))
    } catch (err: any) {
      throw new InvalidMessageError('Invalid multihash')
    }

    this.log('%p asking for providers for %s', peerId, cid)

    const [providerPeers, closerPeers] = await Promise.all([
      all(map(await this.providers.getProviders(cid), async (peerId): Promise<PeerInfo> => {
        try {
          const peer = await this.peerStore.get(peerId)

          return {
            id: peer.id,
            multiaddrs: peer.addresses.map(({ multiaddr }) => multiaddr)
          }
        } catch (err: any) {
          if (err.name !== 'NotFoundError') {
            throw err
          }

          this.log('no peer store entry for provider %p of %s', peerId, cid)

          // the peer store can forget a provider before its record expires,
          // without addresses it is filtered out of the response below
          return {
            id: peerId,
            multiaddrs: []
          }
        }
      })),
      this.peerRouting.getClosestPeersOffline(msg.key, {
        exclude: [peerId, this.peerId]
      })
    ])

    const response: Message = {
      type: MessageType.GET_PROVIDERS,
      key: msg.key,
      clusterLevel: msg.clusterLevel,
      closer: closerPeers
        .map(this.peerInfoMapper)
        .filter(({ id, multiaddrs }) => multiaddrs.length > 0)
        .map(peerInfo => ({
          id: peerInfo.id.toMultihash().bytes,
          multiaddrs: peerInfo.multiaddrs.map(ma => ma.bytes)
        })),
      providers: providerPeers
        .map(this.peerInfoMapper)
        .filter(({ id, multiaddrs }) => multiaddrs.length > 0)
        .map(peerInfo => ({
          id: peerInfo.id.toMultihash().bytes,
          multiaddrs: peerInfo.multiaddrs.map(ma => ma.bytes)
        }))
    }

    this.log('got %s providers %s closerPeers', response.providers.length, response.closer.length)

    return response
  }

  async _getAddresses (peerId: PeerId): Promise<Multiaddr[]> {
    return []
  }
}
