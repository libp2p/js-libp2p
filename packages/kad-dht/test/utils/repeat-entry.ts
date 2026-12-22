// protobuf tags of the repeated peer fields in a DHT message
export const CLOSER_FIELD = 0x42
export const PROVIDERS_FIELD = 0x4a

/**
 * Encode a DHT message that repeats an empty peer
 */
export function repeatEntry (field: number, count: number): Uint8Array {
  const buf = new Uint8Array(count * 2)

  for (let i = 0; i < buf.byteLength; i += 2) {
    buf[i] = field
  }

  return buf
}
