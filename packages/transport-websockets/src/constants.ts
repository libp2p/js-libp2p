// Time to wait for a connection to close gracefully before destroying it manually
export const CLOSE_TIMEOUT = 500

// Default ms each inbound handshake stage may take before the socket is closed
export const INBOUND_HANDSHAKE_TIMEOUT = 15_000

// setTimeout fires at once for delays longer than this
export const MAX_TIMER_DELAY = 2 ** 31 - 1
