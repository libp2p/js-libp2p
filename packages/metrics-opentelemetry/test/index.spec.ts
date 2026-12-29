import { start, stop } from '@libp2p/interface'
import { defaultLogger } from '@libp2p/logger'
import { expect } from 'aegir/chai'
import { openTelemetryMetrics } from '../src/index.ts'
import { collectSystemMetrics } from '../src/system-metrics.ts'
import type { Metrics } from '@libp2p/interface'

describe('opentelemetry-metrics', () => {
  it('should wrap a method', async () => {
    const metrics = openTelemetryMetrics()({
      nodeInfo: {
        name: 'test',
        version: '1.0.0',
        userAgent: 'test/1.0.0 node/1.0.0'
      },
      logger: defaultLogger()
    })

    const target = {
      wrapped: function () {

      }
    }

    const wrapped = metrics.traceFunction('target.wrapped', target.wrapped, {
      optionsIndex: 0
    })

    expect(wrapped).to.not.equal(target.wrapped)
  })

  it('should retain metrics after stop', async () => {
    const metrics = openTelemetryMetrics()({
      nodeInfo: {
        name: 'test',
        version: '1.0.0',
        userAgent: 'test/1.0.0 node/1.0.0'
      },
      logger: defaultLogger()
    })

    await start(metrics)

    const m1 = metrics.registerCounterGroup('test_metric')
    const m2 = metrics.registerCounterGroup('test_metric')

    expect(m1).to.equal(m2, 'did not re-use metric')

    await stop(metrics)

    await start(metrics)

    const m3 = metrics.registerCounterGroup('test_metric')

    expect(m3).to.equal(m1, 'did not re-use metric')
  })

  it('should report used filesystem percentage', async () => {
    let calculate: (() => Promise<Record<string, number>>) | undefined
    const metrics = {
      registerMetricGroup: (name: string, opts?: { calculate? (): Promise<Record<string, number>> }) => {
        if (name === 'nodejs_fs_usage_bytes') {
          calculate = opts?.calculate
        }

        return {
          update: () => {},
          gauge: {
            record: () => {}
          }
        }
      },
      registerMetric: () => ({
        update: () => {}
      }),
      registerCounter: () => ({
        increment: () => {}
      }),
      registerHistogramGroup: () => ({
        observe: () => {}
      })
    } as unknown as Metrics

    collectSystemMetrics(metrics)

    expect(calculate).to.be.a('function')

    if (calculate == null) {
      throw new Error('did not register filesystem usage calculate callback')
    }

    const stats = await calculate()
    const total = stats.total
    const available = stats.available
    const used = stats.used
    const expectedUsed = ((total - available) / total) * 100

    expect(total).to.be.greaterThan(0)
    expect(used).to.be.closeTo(expectedUsed, 0.000001, 'used filesystem percentage was incorrect')
  })
})
