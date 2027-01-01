import { defaultLogger } from '@libp2p/logger'
import { expect } from 'aegir/chai'
import client, { Registry } from 'prom-client'
import { prometheusMetrics } from '../src/index.ts'
import { randomMetricName } from './fixtures/random-metric-name.ts'

describe('metrics', () => {
  it('should set a metric', async () => {
    const metricName = randomMetricName()
    const metricValue = 5
    const metrics = prometheusMetrics()({
      logger: defaultLogger()
    })
    const metric = metrics.registerMetric(metricName)
    metric.update(metricValue)

    const report = await client.register.metrics()
    expect(report).to.include(`# TYPE ${metricName} gauge`, 'did not include metric type')
    expect(report).to.include(`${metricName} ${metricValue}`, 'did not include updated metric')
  })

  it('should increment a metric without a value', async () => {
    const metricName = randomMetricName()
    const metrics = prometheusMetrics()({
      logger: defaultLogger()
    })
    const metric = metrics.registerMetric(metricName)
    metric.increment()

    await expect(client.register.metrics()).to.eventually.include(`${metricName} 1`, 'did not include updated metric')
  })

  it('should increment a metric with a value', async () => {
    const metricName = randomMetricName()
    const metricValue = 5
    const metrics = prometheusMetrics()({
      logger: defaultLogger()
    })
    const metric = metrics.registerMetric(metricName)
    metric.increment(metricValue)

    await expect(client.register.metrics()).to.eventually.include(`${metricName} ${metricValue}`, 'did not include updated metric')
  })

  it('should decrement a metric without a value', async () => {
    const metricName = randomMetricName()
    const metrics = prometheusMetrics()({
      logger: defaultLogger()
    })
    const metric = metrics.registerMetric(metricName)
    metric.decrement()

    await expect(client.register.metrics()).to.eventually.include(`${metricName} -1`, 'did not include updated metric')
  })

  it('should decrement a metric with a value', async () => {
    const metricName = randomMetricName()
    const metricValue = 5
    const metrics = prometheusMetrics()({
      logger: defaultLogger()
    })
    const metric = metrics.registerMetric(metricName)
    metric.decrement(metricValue)

    await expect(client.register.metrics()).to.eventually.include(`${metricName} -${metricValue}`, 'did not include updated metric')
  })

  it('should calculate a metric', async () => {
    const metricName = randomMetricName()
    const metricValue = 5
    const metrics = prometheusMetrics()({
      logger: defaultLogger()
    })
    metrics.registerMetric(metricName, {
      calculate: () => {
        return metricValue
      }
    })

    await expect(client.register.metrics()).to.eventually.include(`${metricName} ${metricValue}`, 'did not include updated metric')
  })

  it('should promise to calculate a metric', async () => {
    const metricName = randomMetricName()
    const metricValue = 5
    const metrics = prometheusMetrics()({
      logger: defaultLogger()
    })
    metrics.registerMetric(metricName, {
      calculate: async () => {
        return metricValue
      }
    })

    await expect(client.register.metrics()).to.eventually.include(`${metricName} ${metricValue}`, 'did not include updated metric')
  })

  it('should reset a metric', async () => {
    const metricName = randomMetricName()
    const metricValue = 5
    const metrics = prometheusMetrics()({
      logger: defaultLogger()
    })
    const metric = metrics.registerMetric(metricName)
    metric.update(metricValue)

    await expect(client.register.metrics()).to.eventually.include(`${metricName} ${metricValue}`)

    metric.reset()

    await expect(client.register.metrics()).to.eventually.include(`${metricName} 0`, 'did not include updated metric')
  })

  it('should allow use of the same metric from multiple reporters', async () => {
    const metricName = randomMetricName()
    const metricLabel = randomMetricName('label_')
    const metricValue1 = 5
    const metricValue2 = 7
    const metrics = prometheusMetrics()({
      logger: defaultLogger()
    })
    const metric1 = metrics.registerMetric(metricName, {
      label: metricLabel
    })
    metric1.update(metricValue1)
    const metric2 = metrics.registerMetric(metricName, {
      label: metricLabel
    })
    metric2.update(metricValue2)

    await expect(client.register.metrics()).to.eventually.include(`${metricName} ${metricValue2}`)
  })

  it('should report used filesystem percentage', async () => {
    const registry = new Registry()
    prometheusMetrics({
      registry,
      collectDefaultMetrics: false
    })({
      logger: defaultLogger()
    })

    const report = await registry.metrics()
    const getValue = (filesystem: string): number => {
      const match = report.match(new RegExp(`^nodejs_fs_usage_bytes\\{filesystem="${filesystem}"\\} (.+)$`, 'm'))

      if (match == null) {
        throw new Error(`did not include filesystem ${filesystem} metric`)
      }

      return Number(match[1])
    }

    const total = getValue('total')
    const available = getValue('available')
    const used = getValue('used')
    const expectedUsed = ((total - available) / total) * 100

    expect(total).to.be.greaterThan(0)
    expect(used).to.be.closeTo(expectedUsed, 0.000001, 'used filesystem percentage was incorrect')
  })
})
