import { publicKeyFromRaw } from '@libp2p/crypto/keys'
import { peerIdFromPublicKey, peerIdFromString } from '@libp2p/peer-id'
import { expect } from 'aegir/chai'
import { PeerDistanceList } from '../src/peer-distance-list.ts'
import { KBucket } from '../src/routing-table/k-bucket.ts'
import type { GetClosestPeersOptions, Peer } from '../src/routing-table/k-bucket.ts'
import type { PeerId } from '@libp2p/interface'

const KAD_ID_LENGTH = 32
// not the default, so the default count is checked against the table's own size
const K_BUCKET_SIZE = 7

/**
 * Seeded PRNG (mulberry32) so a failing case can be reproduced
 */
function prng (seed: number): () => number {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function randomBytes (rand: () => number, length: number): Uint8Array {
  const buf = new Uint8Array(length)

  for (let i = 0; i < length; i++) {
    buf[i] = Math.floor(rand() * 256)
  }

  return buf
}

function createPeerId (rand: () => number): PeerId {
  return peerIdFromPublicKey(publicKeyFromRaw(randomBytes(rand, 32)))
}

/**
 * A copy of `base` with its last `differingBytes` bytes randomized
 */
function nearKadId (rand: () => number, base: Uint8Array, differingBytes: number): Uint8Array {
  const kadId = base.slice()
  kadId.set(randomBytes(rand, differingBytes), KAD_ID_LENGTH - differingBytes)

  return kadId
}

/**
 * The `KBucket.closest` implementation before it stopped using
 * `PeerDistanceList`, kept as the reference output
 */
function referenceClosest (kb: KBucket, id: Uint8Array, options?: GetClosestPeersOptions): PeerId[] {
  const list = new PeerDistanceList(id, options?.count ?? K_BUCKET_SIZE)

  for (const peer of kb.toIterable()) {
    if (options?.exclude?.some(p => p.equals(peer.peerId)) === true) {
      continue
    }

    list.addWithKadId({ id: peer.peerId, multiaddrs: [] }, peer.kadId)
  }

  return list.peers.map(({ peer }) => peer.id)
}

function createKBucket (peers: Peer[]): KBucket {
  const kb = new KBucket({
    peerId: peers[0]?.peerId
  }, {
    kBucketSize: K_BUCKET_SIZE,
    ping: async function * () {},
    verify: async () => true
  })

  kb.root = {
    prefix: '',
    depth: 0,
    peers
  }

  return kb
}

describe('KBucket', () => {
  describe('closest', () => {
    const scenarios: Array<{ name: string, kadIds(rand: () => number, target: Uint8Array): Uint8Array[] }> = [{
      name: 'random kad ids',
      kadIds: (rand) => new Array(200).fill(0).map(() => randomBytes(rand, KAD_ID_LENGTH))
    }, {
      name: 'kad ids that nearly tie with each other',
      kadIds: (rand) => {
        const base = randomBytes(rand, KAD_ID_LENGTH)

        return new Array(200).fill(0).map(() => nearKadId(rand, base, 1 + Math.floor(rand() * 2)))
      }
    }, {
      name: 'kad ids that nearly tie with the target',
      kadIds: (rand, target) => new Array(200).fill(0).map(() => nearKadId(rand, target, 1 + Math.floor(rand() * 2)))
    }, {
      name: 'kad ids at the same distance (duplicated kad ids, including the target)',
      kadIds: (rand, target) => {
        const distinct = [
          target,
          ...new Array(40).fill(0).map(() => nearKadId(rand, target, 1))
        ]

        return new Array(100).fill(0).map(() => distinct[Math.floor(rand() * distinct.length)])
      }
    }, {
      name: 'a small table',
      kadIds: (rand) => new Array(7).fill(0).map(() => randomBytes(rand, KAD_ID_LENGTH))
    }, {
      name: 'an empty table',
      kadIds: () => []
    }]

    for (const scenario of scenarios) {
      it(`returns the same peers in the same order as PeerDistanceList for ${scenario.name}`, () => {
        for (let seed = 0; seed < 5; seed++) {
          const rand = prng(seed)
          const target = randomBytes(rand, KAD_ID_LENGTH)
          const peers: Peer[] = scenario.kadIds(rand, target).map(kadId => ({
            kadId,
            peerId: createPeerId(rand),
            lastPing: 0
          }))
          const kb = createKBucket(peers)

          // separate PeerId instances, as callers pass
          const excludeSets: Array<PeerId[] | undefined> = [
            undefined,
            [],
            peers.filter(() => rand() < 0.2).map(p => p.peerId),
            [...referenceClosest(kb, target, { count: 5 }), createPeerId(rand)]
          ].map(set => set?.map(p => peerIdFromString(p.toString())))

          for (const count of [undefined, NaN, -1, 0, 1, 2, 5, 19, 20, 21, 40, peers.length, peers.length + 3, Infinity]) {
            for (const exclude of excludeSets) {
              const options = { count, exclude }

              expect([...kb.closest(target, options)].map(p => p.toString()))
                .to.deep.equal(referenceClosest(kb, target, options).map(p => p.toString()), `seed ${seed}, count ${count}, exclude ${exclude?.length}`)
            }
          }
        }
      })
    }

    it('throws when a kad id length does not match the target length', () => {
      const rand = prng(42)
      const kb = createKBucket([{
        kadId: randomBytes(rand, KAD_ID_LENGTH),
        peerId: createPeerId(rand),
        lastPing: 0
      }])

      for (const length of [KAD_ID_LENGTH - 1, KAD_ID_LENGTH + 1]) {
        expect(() => [...kb.closest(randomBytes(rand, length))])
          .to.throw().with.property('name', 'InvalidParametersError')
      }
    })

    it('returns the same peers in the same order as PeerDistanceList for a trie built by add', async () => {
      const rand = prng(1234)
      const kb = new KBucket({
        peerId: createPeerId(rand)
      }, {
        prefixLength: 32,
        ping: async function * () {},
        verify: async () => true
      })

      for (let i = 0; i < 500; i++) {
        await kb.add(createPeerId(rand))
      }

      expect(kb.count()).to.be.greaterThan(100)

      for (let i = 0; i < 50; i++) {
        const target = randomBytes(rand, KAD_ID_LENGTH)

        for (const count of [1, 20, 50]) {
          expect([...kb.closest(target, { count })].map(p => p.toString()))
            .to.deep.equal(referenceClosest(kb, target, { count }).map(p => p.toString()), `target ${i}, count ${count}`)
        }
      }
    })
  })
})
