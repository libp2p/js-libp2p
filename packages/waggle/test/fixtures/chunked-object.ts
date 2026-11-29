import { toString as uint8ArrayToString } from 'uint8arrays/to-string'
import type { TopicHandler } from '../../src/index.ts'

export interface ChunkEntry {
  index: number
  chunk: Uint8Array
}

export function encodePieces (entries: ChunkEntry[]): Uint8Array {
  let size = 0

  for (const entry of entries) {
    size += 3 + entry.chunk.byteLength
  }

  const out = new Uint8Array(size)
  let offset = 0

  for (const entry of entries) {
    out[offset++] = entry.index
    out[offset++] = entry.chunk.byteLength >> 8
    out[offset++] = entry.chunk.byteLength & 0xff
    out.set(entry.chunk, offset)
    offset += entry.chunk.byteLength
  }

  return out
}

export function decodePieces (data: Uint8Array): ChunkEntry[] {
  const entries: ChunkEntry[] = []
  let offset = 0

  while (offset < data.byteLength) {
    if (offset + 3 > data.byteLength) {
      throw new Error('truncated piece entry')
    }

    const index = data[offset]
    const length = (data[offset + 1] << 8) | data[offset + 2]
    offset += 3

    if (offset + length > data.byteLength) {
      throw new Error('truncated piece data')
    }

    entries.push({ index, chunk: data.subarray(offset, offset + length) })
    offset += length
  }

  return entries
}

export function emptyBitmap (chunkCount: number): Uint8Array {
  return new Uint8Array(Math.ceil(chunkCount / 8))
}

export function bitmapHas (bitmap: Uint8Array, index: number): boolean {
  return (bitmap[index >> 3] & (1 << (index & 7))) !== 0
}

export function bitmapSet (bitmap: Uint8Array, index: number): void {
  bitmap[index >> 3] |= (1 << (index & 7))
}

export function bitmapUnion (a: Uint8Array, b: Uint8Array): Uint8Array {
  const out = new Uint8Array(Math.max(a.byteLength, b.byteLength))

  for (let i = 0; i < out.byteLength; i++) {
    out[i] = (a[i] ?? 0) | (b[i] ?? 0)
  }

  return out
}

export interface ChunkedObjectStoreStats {
  framesReceived: number
  chunksReceived: number
  duplicateChunks: number
}

export interface ChunkedObjectStoreInit {
  chunkCount: number
  validate?(objectId: Uint8Array, entry: ChunkEntry): boolean
  maxChunksPerFrame?: number
}

/**
 * The reference Waggle application: objects are a fixed number of chunks,
 * metadata is a have-bitmap, and pieces are a list of (index, bytes) entries.
 */
export class ChunkedObjectStore {
  public readonly stats: ChunkedObjectStoreStats

  private readonly chunkCount: number
  private readonly validate?: (objectId: Uint8Array, entry: ChunkEntry) => boolean
  private readonly maxChunksPerFrame: number
  private readonly objects: Map<string, Array<Uint8Array | undefined>>

  constructor (init: ChunkedObjectStoreInit) {
    this.chunkCount = init.chunkCount
    this.validate = init.validate
    this.maxChunksPerFrame = init.maxChunksPerFrame ?? init.chunkCount
    this.objects = new Map()
    this.stats = {
      framesReceived: 0,
      chunksReceived: 0,
      duplicateChunks: 0
    }
  }

  private key (objectId: Uint8Array): string {
    return uint8ArrayToString(objectId, 'base64')
  }

  /**
   * Starts tracking an object with no chunks. Once tracked, `getMetadata`
   * returns the zero bitmap, and advertising that empty view is what requests
   * the object's pieces from peers.
   */
  ensure (objectId: Uint8Array): Array<Uint8Array | undefined> {
    const key = this.key(objectId)
    let chunks = this.objects.get(key)

    if (chunks == null) {
      chunks = new Array(this.chunkCount)
      this.objects.set(key, chunks)
    }

    return chunks
  }

  put (objectId: Uint8Array, index: number, chunk: Uint8Array): boolean {
    const chunks = this.ensure(objectId)

    if (chunks[index] != null) {
      return false
    }

    chunks[index] = chunk
    return true
  }

  has (objectId: Uint8Array): boolean {
    return this.objects.has(this.key(objectId))
  }

  complete (objectId: Uint8Array): boolean {
    const chunks = this.objects.get(this.key(objectId))

    if (chunks == null) {
      return false
    }

    for (let i = 0; i < this.chunkCount; i++) {
      if (chunks[i] == null) {
        return false
      }
    }

    return true
  }

  heldChunks (objectId: Uint8Array): number {
    const chunks = this.objects.get(this.key(objectId))

    if (chunks == null) {
      return 0
    }

    return chunks.filter(chunk => chunk != null).length
  }

  bitmap (objectId: Uint8Array): Uint8Array | undefined {
    const chunks = this.objects.get(this.key(objectId))

    if (chunks == null) {
      return undefined
    }

    const bitmap = emptyBitmap(this.chunkCount)

    for (let i = 0; i < this.chunkCount; i++) {
      if (chunks[i] != null) {
        bitmapSet(bitmap, i)
      }
    }

    return bitmap
  }

  handler (): TopicHandler {
    return {
      getMetadata: (objectId) => {
        return this.bitmap(objectId)
      },
      getPieces: (objectId, remoteMetadata) => {
        const chunks = this.objects.get(this.key(objectId))

        if (chunks == null) {
          return undefined
        }

        const remote = remoteMetadata ?? emptyBitmap(this.chunkCount)
        const entries: ChunkEntry[] = []

        for (let i = 0; i < this.chunkCount && entries.length < this.maxChunksPerFrame; i++) {
          const chunk = chunks[i]

          if (chunk != null && !bitmapHas(remote, i)) {
            entries.push({ index: i, chunk })
          }
        }

        if (entries.length === 0) {
          return undefined
        }

        const after = bitmapUnion(remote, this.bitmapOf(entries))

        return {
          pieces: encodePieces(entries),
          remoteMetadataAfter: after
        }
      },
      onPieces: ({ objectId, pieces, metadata, view }) => {
        this.stats.framesReceived++

        let entries: ChunkEntry[]

        try {
          entries = decodePieces(pieces)
        } catch {
          return { verdict: 'reject', gainedPieces: false }
        }

        let gainedPieces = false

        for (const entry of entries) {
          if (entry.index >= this.chunkCount) {
            return { verdict: 'reject', gainedPieces }
          }

          if (this.validate != null && !this.validate(objectId, entry)) {
            return { verdict: 'reject', gainedPieces }
          }

          this.stats.chunksReceived++

          if (this.put(objectId, entry.index, entry.chunk)) {
            gainedPieces = true
          } else {
            this.stats.duplicateChunks++
          }
        }

        const known = bitmapUnion(view ?? emptyBitmap(this.chunkCount), metadata ?? emptyBitmap(this.chunkCount))
        const senderMetadata = bitmapUnion(known, this.bitmapOf(entries))

        return {
          verdict: 'accept',
          gainedPieces,
          senderMetadata
        }
      },
      onMetadata: ({ objectId }) => {
        this.ensure(objectId)
        return 'track'
      }
    }
  }

  private bitmapOf (entries: ChunkEntry[]): Uint8Array {
    const bitmap = emptyBitmap(this.chunkCount)

    for (const entry of entries) {
      bitmapSet(bitmap, entry.index)
    }

    return bitmap
  }
}
