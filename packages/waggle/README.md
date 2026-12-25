# @libp2p/waggle

> Implementation of the Waggle pubsub protocol for incrementally reconstructed objects

**Status: experimental.** Waggle is a 1A working draft. This package implements
[`pubsub/waggle.md`](https://github.com/libp2p/specs/pull/732) at spec commit
`9328b68` and will change with the spec. Where the draft is silent (framing,
message typing, stream direction, cache ownership), this package follows the
existing Rust and Nim implementations.

Waggle disseminates application-defined objects as pieces. Peers exchange pieces
and opaque metadata describing what they have and want until all converge on the
complete object. There is no mesh, no IHAVE/IWANT, no heartbeat and no protocol
scoring: the library surfaces events and the application decides what pieces
mean, whether they are valid and how to treat peers.

## Example

```ts
import { identify } from '@libp2p/identify'
import { waggle } from '@libp2p/waggle'
import { createLibp2p } from 'libp2p'

const node = await createLibp2p({
  services: {
    identify: identify(),
    waggle: waggle()
  }
})

const myStore = {
  metadata: (objectId: Uint8Array): Uint8Array | undefined => undefined,
  diff: (objectId: Uint8Array, remoteMetadata?: Uint8Array): { pieces: Uint8Array } | undefined => undefined,
  ingest: async (objectId: Uint8Array, pieces: Uint8Array): Promise<boolean> => true
}

await node.services.waggle.subscribe('my-topic', {
  getMetadata: (objectId) => myStore.metadata(objectId),
  getPieces: (objectId, remoteMetadata) => myStore.diff(objectId, remoteMetadata),
  onPieces: async ({ objectId, pieces }) => {
    const gainedPieces = await myStore.ingest(objectId, pieces)
    return { verdict: 'accept', gainedPieces }
  }
})

const objectId = Uint8Array.from([0, 1, 2, 3])

await node.services.waggle.publish('my-topic', objectId)
```

The application owns the pieces. The library keeps bookkeeping only: which peer
advertised which view of which object, and what was last sent to whom. See the
`TopicHandler` docs in `src/index.ts` and the chunked-object example in
`test/fixtures/chunked-object.ts`.

## Streams and limits

Waggle opens one stream per topic per peer in each direction. The registrar
defaults of 32 inbound and 64 outbound streams per protocol per connection are
too low for many topics, so this package sets both limits from its
`maxSubscriptions` option (default 256). Yamux additionally allows 1,000 streams
per direction per connection by default; subscribing to more topics than that
requires raising the muxer limit too. The per-stream `inactivityTimeout` field
is not enforced by any muxer or transport at the verified commit, so idle topic
streams survive; TCP's socket-level inactivity timeout is connection-scoped and
reset by yamux keep-alives.

## Dissemination defaults

The spec gives no fanout numbers. The defaults here are placeholders pending
measurement: `publishFanout` 8, `forwardFanout` Infinity (every peer known to be
missing the piece), `metadataFanout` 6. All are configurable per topic, and 0 and
Infinity are valid values.

# Install

```console
$ npm i @libp2p/waggle
```

## Browser `<script>` tag

Loading this module through a script tag will make its exports available as
`Libp2pWaggle` in the global namespace.

```html
<script src="https://unpkg.com/@libp2p/waggle/dist/index.min.js"></script>
```

# API Docs

- <https://libp2p.github.io/js-libp2p/modules/_libp2p_waggle.html>

# License

Licensed under either of

- Apache 2.0, ([LICENSE-APACHE](https://github.com/libp2p/js-libp2p/blob/main/packages/waggle/LICENSE-APACHE) / <http://www.apache.org/licenses/LICENSE-2.0>)
- MIT ([LICENSE-MIT](https://github.com/libp2p/js-libp2p/blob/main/packages/waggle/LICENSE-MIT) / <http://opensource.org/licenses/MIT>)

# Contribution

Unless you explicitly state otherwise, any contribution intentionally submitted
for inclusion in the work by you, as defined in the Apache-2.0 license, shall be
dual licensed as above, without any additional terms or conditions.
