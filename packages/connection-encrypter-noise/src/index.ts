/**
 * @packageDocumentation
 *
 * This repository contains TypeScript implementation of noise protocol, an encryption protocol used in libp2p.
 *
 * Formerly published as [`@chainsafe/libp2p-noise`](https://www.npmjs.com/package/@chainsafe/libp2p-noise).
 *
 * ## Usage
 *
 * Install with `npm i @libp2p/noise`.
 *
 * Example of using default noise configuration and passing it to the libp2p config:
 *
 * ```ts
 * import { createLibp2p } from 'libp2p'
 * import { noise } from '@libp2p/noise'
 *
 * const libp2p = await createLibp2p({
 *   connectionEncrypters: [noise()],
 *   // ... other options
 * })
 * ```
 *
 * See the [NoiseInit](https://github.com/libp2p/js-libp2p/blob/main/packages/connection-encrypter-noise/src/noise.ts) interface for noise configuration options.
 *
 * To use a fixed x25519 static key instead of generating one per session, pass it as `staticNoiseKey`:
 *
 * ```ts
 * import { createLibp2p } from 'libp2p'
 * import { noise, pureJsCrypto } from '@libp2p/noise'
 *
 * const staticNoiseKey = pureJsCrypto.generateX25519KeyPair().privateKey
 *
 * const node = await createLibp2p({
 *   connectionEncrypters: [noise({ staticNoiseKey })]
 * })
 * ```
 *
 * ## Post-quantum hybrid
 *
 * `noiseHFS()` runs a hybrid handshake, `Noise_XXhfs_25519+MLKEM768_ChaChaPoly_SHA256`, that adds an ML-KEM-768 key encapsulation to the X25519 exchange. It protects against harvest-now-decrypt-later attacks: the session keys depend on both the X25519 and the ML-KEM-768 shared secrets, so a recorded session stays confidential as long as either one holds: a future quantum computer that breaks X25519 would also have to break ML-KEM-768. Identity and authentication are unchanged and remain classical (not post-quantum).
 *
 * Both peers must run it, as it is negotiated as its own protocol, `/noise-mlkem768-hfs/0.2.0`. List it before `noise()` to prefer it and fall back to classical `/noise` with peers that do not support it:
 *
 * ```ts
 * import { createLibp2p } from 'libp2p'
 * import { noise, noiseHFS } from '@libp2p/noise'
 *
 * const libp2p = await createLibp2p({
 *   connectionEncrypters: [noiseHFS(), noise()]
 * })
 * ```
 *
 * Negotiation is not authenticated, so an on-path attacker can strip `/noise-mlkem768-hfs/…` and leave both peers on classical `/noise` without either noticing. Where the post-quantum property is required, use strict mode. Listing only `noiseHFS()` offers and accepts no `/noise`, so dialing a peer that only supports classical noise fails:
 *
 * ```ts
 * import { createLibp2p } from 'libp2p'
 * import { noiseHFS } from '@libp2p/noise'
 *
 * const libp2p = await createLibp2p({
 *   connectionEncrypters: [noiseHFS()]
 * })
 * ```
 *
 * ## API
 *
 * This module exposes an implementation of the [ConnectionEncrypter](https://libp2p.github.io/js-libp2p/interfaces/_libp2p_interface.ConnectionEncrypter.html) interface.
 *
 * ## Bring your own crypto
 *
 * You can provide a custom crypto implementation (instead of the default, based on [@noble](https://paulmillr.com/noble/)) by adding a `crypto` field to the init argument passed to the `Noise` factory.
 *
 * The implementation must conform to the `ICryptoInterface`, defined in <https://github.com/libp2p/js-libp2p/blob/main/packages/connection-encrypter-noise/src/crypto.ts>
 */

import { Noise } from './noise.ts'
import type { IKem, KemKeyPair, KemEncapsulateResult } from './kem.ts'
import type { NoiseHFSInit } from './noise-hfs.ts'
import type { NoiseInit, NoiseExtensions } from './noise.ts'
import type { KeyPair } from './types.ts'
import type { ComponentLogger, ConnectionEncrypter, Metrics, PeerId, PrivateKey, Upgrader } from '@libp2p/interface'

export { pureJsCrypto } from './crypto/js.ts'
export type { ICryptoInterface } from './crypto.ts'
export { noiseHFS, NOISE_HFS_PROTOCOL_ID } from './noise-hfs.ts'
export { mlKem768 } from './kem.ts'
export type { NoiseInit, NoiseExtensions, KeyPair, NoiseHFSInit, IKem, KemKeyPair, KemEncapsulateResult }

export interface NoiseComponents {
  peerId: PeerId
  privateKey: PrivateKey
  logger: ComponentLogger
  upgrader: Upgrader
  metrics?: Metrics
}

export function noise (init: NoiseInit = {}): (components: NoiseComponents) => ConnectionEncrypter<NoiseExtensions> {
  return (components: NoiseComponents) => new Noise(components, init)
}
