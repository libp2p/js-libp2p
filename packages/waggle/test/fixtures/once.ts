export interface EventTargetLike {
  addEventListener(type: string, listener: (evt: Event) => void, options?: { once?: boolean }): void
}

export async function once <Detail = unknown> (emitter: EventTargetLike, type: string, timeout = 5_000): Promise<CustomEvent<Detail>> {
  return new Promise<CustomEvent<Detail>>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`timed out waiting for "${type}" event`))
    }, timeout)

    emitter.addEventListener(type, (evt) => {
      clearTimeout(timer)
      resolve(evt as CustomEvent<Detail>)
    }, { once: true })
  })
}
