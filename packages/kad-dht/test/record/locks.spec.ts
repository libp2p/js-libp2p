import { expect } from 'aegir/chai'
import delay from 'delay'
import { RecordLocks } from '../../src/record/locks.ts'

describe('record locks', () => {
  it('runs tasks for the same key in order', async () => {
    const locks = new RecordLocks()
    const order: string[] = []

    await Promise.all([
      locks.run('a', async () => {
        await delay(20)
        order.push('first')
      }),
      locks.run('a', async () => {
        order.push('second')
      })
    ])

    expect(order).to.deep.equal(['first', 'second'])
  })

  it('never runs two tasks for the same key at once', async () => {
    const locks = new RecordLocks()
    let running = 0
    let maxRunning = 0

    await Promise.all([30, 10, 0].map(async ms => locks.run('a', async () => {
      running++
      maxRunning = Math.max(maxRunning, running)
      await delay(ms)
      running--
    })))

    expect(maxRunning).to.equal(1)
  })

  it('runs tasks for different keys concurrently', async () => {
    const locks = new RecordLocks()
    const order: string[] = []

    await Promise.all([
      locks.run('a', async () => {
        await delay(20)
        order.push('a')
      }),
      locks.run('b', async () => {
        order.push('b')
      })
    ])

    expect(order).to.deep.equal(['b', 'a'])
  })

  it('runs the next task after a task rejects', async () => {
    const locks = new RecordLocks()
    const err = new Error('Task failed')

    const results = await Promise.allSettled([
      locks.run('a', async () => { throw err }),
      locks.run('a', async () => 'ok')
    ])

    expect(results).to.deep.equal([
      { status: 'rejected', reason: err },
      { status: 'fulfilled', value: 'ok' }
    ])
  })

  it('forgets a key once its tasks finish', async () => {
    const locks = new RecordLocks()

    await Promise.allSettled([
      locks.run('a', async () => {}),
      locks.run('a', async () => { throw new Error('Task failed') })
    ])

    // cleanup runs once the key's chain settles
    await delay(0)
    expect(locks['tails'].size).to.equal(0)
  })

  it('stops waiting for the lock when the signal aborts', async () => {
    const locks = new RecordLocks()
    let release = (): void => {}
    const held = locks.run('a', async () => new Promise<void>(resolve => { release = resolve }))
    let ran = false

    await expect(locks.run('a', async () => { ran = true }, {
      signal: AbortSignal.timeout(10)
    })).to.eventually.be.rejected.with.property('name', 'TimeoutError')

    release()
    await held
    await locks.run('a', async () => {})

    expect(ran).to.be.false()
    await delay(0)
    expect(locks['tails'].size).to.equal(0)
  })

  it('keeps the key locked when the holder\'s signal aborts while it runs', async () => {
    const locks = new RecordLocks()
    const controller = new AbortController()
    let release = (): void => {}
    const held = locks.run('a', async () => new Promise<void>(resolve => { release = resolve }), {
      signal: controller.signal
    })

    // let the holder take the lock before aborting its signal
    await delay(0)
    controller.abort()

    let ran = false
    const next = locks.run('a', async () => { ran = true })
    await delay(10)

    expect(ran).to.be.false()

    release()
    await expect(held).to.eventually.be.fulfilled()
    await next

    expect(ran).to.be.true()
  })

  it('keeps the key locked when a waiter aborts as it is granted the lock', async () => {
    // the window is a few microtasks wide, so sweep the abort across it
    for (let ticks = 0; ticks < 50; ticks++) {
      const locks = new RecordLocks()
      let running = 0
      let maxRunning = 0
      const task = async (): Promise<void> => {
        running++
        maxRunning = Math.max(maxRunning, running)
        await delay(1)
        running--
      }
      let release = (): void => {}
      const held = locks.run('a', async () => new Promise<void>(resolve => { release = resolve }))
      const controller = new AbortController()
      const waiter = locks.run('a', task, { signal: controller.signal })

      await delay(0)
      release()

      for (let i = 0; i < ticks; i++) {
        await Promise.resolve()
      }

      const reason = new Error('Aborted')
      controller.abort(reason)
      const next = locks.run('a', task)
      const [, waited] = await Promise.allSettled([held, waiter, next])

      expect(maxRunning, `abort after ${ticks} microtasks`).to.equal(1)

      if (waited.status === 'rejected') {
        expect(waited.reason, `abort after ${ticks} microtasks`).to.equal(reason)
      }

      await delay(0)
      expect(locks['tails'].size).to.equal(0)
    }
  })

  it('does not run a task whose signal is already aborted', async () => {
    const locks = new RecordLocks()
    const reason = new Error('Aborted')
    let ran = false

    await expect(locks.run('a', async () => { ran = true }, {
      signal: AbortSignal.abort(reason)
    })).to.eventually.be.rejectedWith(reason)

    let release = (): void => {}
    const held = locks.run('a', async () => new Promise<void>(resolve => { release = resolve }))

    await expect(locks.run('a', async () => { ran = true }, {
      signal: AbortSignal.abort(reason)
    })).to.eventually.be.rejectedWith(reason)

    release()
    await held

    expect(ran).to.be.false()
    await delay(0)
    expect(locks['tails'].size).to.equal(0)
  })

  it('keeps later waiters queued when a middle waiter aborts', async () => {
    const locks = new RecordLocks()
    const controller = new AbortController()
    let release = (): void => {}
    const held = locks.run('a', async () => new Promise<void>(resolve => { release = resolve }))
    const middle = locks.run('a', async () => {}, { signal: controller.signal })
    let ran = false
    const last = locks.run('a', async () => { ran = true })

    controller.abort()
    await expect(middle).to.eventually.be.rejected.with.property('name', 'AbortError')
    await delay(10)

    expect(ran).to.be.false()

    release()
    await Promise.all([held, last])

    expect(ran).to.be.true()
    await delay(0)
    expect(locks['tails'].size).to.equal(0)
  })

  it('does not share locks between instances', async () => {
    const first = new RecordLocks()
    const second = new RecordLocks()
    let release = (): void => {}
    const held = first.run('a', async () => new Promise<void>(resolve => { release = resolve }))
    let ran = false

    await second.run('a', async () => { ran = true })

    expect(ran).to.be.true()
    release()
    await held
  })

  it('keeps the key locked when the last waiter aborts while a task runs', async () => {
    const locks = new RecordLocks()
    let release = (): void => {}
    const held = locks.run('a', async () => new Promise<void>(resolve => { release = resolve }))

    await expect(locks.run('a', async () => {}, {
      signal: AbortSignal.timeout(10)
    })).to.eventually.be.rejected.with.property('name', 'TimeoutError')

    let ran = false
    const next = locks.run('a', async () => { ran = true })
    await delay(10)

    expect(ran).to.be.false()

    release()
    await Promise.all([held, next])

    expect(ran).to.be.true()
  })

  it('keeps the key locked when an earlier holder finishes while a later one runs', async () => {
    const locks = new RecordLocks()
    let releaseA = (): void => {}
    let releaseB = (): void => {}
    let bStarted = false
    const a = locks.run('a', async () => new Promise<void>(resolve => { releaseA = resolve }))
    const b = locks.run('a', async () => {
      bStarted = true
      await new Promise<void>(resolve => { releaseB = resolve })
    })

    // let a start so releaseA is assigned
    await delay(0)
    releaseA()
    await delay(10)
    expect(bStarted).to.be.true()

    let ran = false
    const c = locks.run('a', async () => { ran = true })
    await delay(10)

    expect(ran).to.be.false()

    releaseB()
    await Promise.all([a, b, c])

    expect(ran).to.be.true()
  })
})
