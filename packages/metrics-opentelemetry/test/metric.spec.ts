import { expect } from 'aegir/chai'
import { OpenTelemetryMetric } from '../src/metric.ts'
import type { Gauge } from '@opentelemetry/api'

function createGauge (): { gauge: Gauge, records: Array<Parameters<Gauge['record']>> } {
  const records: Array<Parameters<Gauge['record']>> = []
  const gauge: Gauge = {
    record (...args) {
      records.push(args)
    }
  }

  return { gauge, records }
}

describe('OpenTelemetryMetric', () => {
  it('should record gauge values without attributes', () => {
    const { gauge, records } = createGauge()
    const metric = new OpenTelemetryMetric(gauge)

    metric.update(5)
    metric.increment(2)
    metric.decrement()
    metric.reset()

    expect(records.map(([value]) => value)).to.deep.equal([0, 5, 7, 6, 0])
    expect(records.map(([, attributes]) => attributes)).to.deep.equal([undefined, undefined, undefined, undefined, undefined])
  })

  it('should record timer values without attributes', () => {
    const { gauge, records } = createGauge()
    const metric = new OpenTelemetryMetric(gauge)

    metric.timer()()

    expect(records).to.have.lengthOf(2)
    expect(records[1][0]).to.be.a('number').that.is.at.least(0)
    expect(records[1][1]).to.be.undefined()
  })
})
