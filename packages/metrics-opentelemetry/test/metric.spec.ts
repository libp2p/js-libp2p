import { expect } from 'aegir/chai'
import { OpenTelemetryMetric } from '../src/metric.ts'
import type { Gauge } from '@opentelemetry/api'

describe('OpenTelemetryMetric', () => {
  it('should record gauge values without attributes', () => {
    const records: Array<Parameters<Gauge['record']>> = []
    const gauge: Gauge = {
      record (...args) {
        records.push(args)
      }
    }
    const metric = new OpenTelemetryMetric(gauge)

    metric.update(5)
    metric.increment(2)
    metric.decrement()
    metric.reset()

    expect(records).to.deep.equal([[0], [5], [7], [6], [0]])
  })
})
