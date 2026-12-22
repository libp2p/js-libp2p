/**
 * All Pubsub implementations must use this symbol as the name of a property
 * with a boolean `true` value
 */
export const pubSubSymbol = Symbol.for('@libp2p/pubsub')

/**
 * The default per-peer budget for tracking a peer's topic subscriptions. Each
 * topic costs its string length plus TOPIC_ENTRY_OVERHEAD, so this bounds the
 * number of topics as well as their size (~1000 topics at the 1 MiB default).
 */
export const MAX_TOPIC_BYTES_PER_PEER = 1024 * 1024

/**
 * A fixed per-topic cost added to the topic's string length, approximating the
 * Map/PeerSet bookkeeping needed to track a subscription
 */
export const TOPIC_ENTRY_OVERHEAD = 1024
