import { start, stop } from '@libp2p/interface'
import { defaultLogger } from '@libp2p/logger'
import { expect } from 'aegir/chai'
import { openTelemetryMetrics } from '../src/index.ts'
import type { Metrics, TraceOptions } from '@libp2p/interface'

describe('opentelemetry-metrics', () => {
  let metrics: Metrics

  beforeEach(() => {
    metrics = openTelemetryMetrics()({
      nodeInfo: {
        name: 'test',
        version: '1.0.0',
        userAgent: 'test/1.0.0 node/1.0.0'
      },
      logger: defaultLogger()
    })
  })

  it('should wrap a method', async () => {
    const target = {
      wrapped: function () {

      }
    }

    const wrapped = metrics.traceFunction('target.wrapped', target.wrapped, {
      optionsIndex: 0
    })

    expect(wrapped).to.not.equal(target.wrapped)
  })

  it('should reject with the original error when a traced promise rejects', async () => {
    const err = new Error('test error')
    const wrapped = metrics.traceFunction('target.fail', async (_options: TraceOptions) => {
      throw err
    })

    await expect(wrapped({ trace: metrics.createTrace() })).to.eventually.be.rejectedWith(err)
  })

  it('should preserve a rejection without a reason', async () => {
    const pending = Promise.withResolvers<void>()
    const wrapped = metrics.traceFunction('target.fail', (_options: TraceOptions) => pending.promise)
    const result = wrapped({ trace: metrics.createTrace() })

    pending.reject()

    await expect(result).to.eventually.be.rejected().and.be.undefined()
  })

  it('should retain metrics after stop', async () => {
    await start(metrics)

    const m1 = metrics.registerCounterGroup('test_metric')
    const m2 = metrics.registerCounterGroup('test_metric')

    expect(m1).to.equal(m2, 'did not re-use metric')

    await stop(metrics)

    await start(metrics)

    const m3 = metrics.registerCounterGroup('test_metric')

    expect(m3).to.equal(m1, 'did not re-use metric')
  })
})
