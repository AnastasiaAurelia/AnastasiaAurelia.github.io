import { describe, expect, it } from 'vitest'
import {
  F152_FAMILIES,
  F153_SLOPES,
  binaryMean,
  cloglogInv,
  cloglogLink,
  epidemicMean,
  f151Fits,
  inverseLink,
  latentProb,
  lineAbove,
  lineBelow,
  logisticPdf,
  meanRuns,
  noisePdf,
  noiseSd,
  pointAt,
  preyMean,
  probitLink,
  simulateResponses,
  varianceOf,
} from '../uc03/math-ch15'

const near = (a: number, b: number, d = 4) => expect(Math.abs(a - b)).toBeLessThan(0.5 * 10 ** -d)

describe('UC03 ch15 math — parity with the chapter checks', () => {
  it('f15-1 true means', () => {
    near(epidemicMean(0), 5)
    near(epidemicMean(5), 13.5914)
    near(epidemicMean(10), 36.9453)
    near(preyMean(0.5), 0.4)
    near(preyMean(1), 0.5333)
    near(binaryMean(5), 0.5)
  })
  it('f15-1 least-squares lines are computed from the points', () => {
    const f = f151Fits()
    // counts on t = 0..10: slope = sum (t-5) y / 110 = 376/110
    near(f.counts.slope, 376 / 110)
    near(f.counts.intercept, 189 / 11 - 5 * (376 / 110))
    // binary: the straight line leaves [0, 1] at both ends
    expect(lineAbove(f.binary, 1, 0, 10)).not.toBeNull()
    expect(lineBelow(f.binary, 0, 0, 10)).not.toBeNull()
    expect(f.prey.slope).toBeGreaterThan(0)
  })
  it('lineBelow / lineAbove intervals', () => {
    const fit = { slope: 2, intercept: -3, sse: 0, r2: 1 }
    const b = lineBelow(fit, 0, 0, 10)
    expect(b?.[0]).toBe(0)
    near(b?.[1] ?? NaN, 1.5)
    expect(lineAbove(fit, 100, 0, 10)).toBeNull()
  })
  it('f15-2 values at the marked theta', () => {
    const [bern, pois, gam] = F152_FAMILIES
    near(bern.mark, -0.8473)
    near(bern.b1(bern.mark), 0.3)
    near(bern.b2(bern.mark), 0.21)
    near(pois.mark, 1.0986)
    near(pois.b1(pois.mark), 3)
    near(pois.b2(pois.mark), 3)
    near(gam.b1(gam.mark), 2)
    near(gam.b2(gam.mark), 4)
    near(gam.b(-0.5), 0.6931)
  })
  it('f15-2 b is convex: b\'\' > 0 and the derivative relation holds numerically', () => {
    for (const f of F152_FAMILIES) {
      const h = 1e-5
      const t = f.mark
      near((f.b(t + h) - f.b(t - h)) / (2 * h), f.b1(t), 5)
      near((f.b1(t + h) - f.b1(t - h)) / (2 * h), f.b2(t), 5)
      expect(f.b2(t)).toBeGreaterThan(0)
    }
  })
  it('f15-3 link slopes', () => {
    near(F153_SLOPES.logitLink, 4)
    near(F153_SLOPES.probitLink, 2.5066)
    near(F153_SLOPES.logistic0, 0.25)
    near(F153_SLOPES.normal0, 0.3989)
    near(probitLink(0.5), 0)
    near(cloglogInv(cloglogLink(0.3)), 0.3, 10)
  })
})

describe('UC03 ch15 math — i15-1', () => {
  it('defaults at x0 = 5: eta, mu, variance, odds and multiplier', () => {
    const p = pointAt('bernoulli', 'logit', -3, 0.4, 4, 5)
    near(p.eta, -1)
    near(p.mu ?? NaN, 0.2689)
    near(p.variance ?? NaN, 0.1966)
    near(p.odds ?? NaN, 0.3679)
    near(p.oddsMultiplier ?? NaN, 1.4918)
  })
  it('variance functions', () => {
    near(varianceOf('bernoulli', 0.3, 1), 0.21)
    near(varianceOf('poisson', 3, 1), 3)
    near(varianceOf('gamma', 2, 4), 1)
  })
  it('links that need eta > 0 are undefined elsewhere, never NaN', () => {
    expect(inverseLink('reciprocal', -1)).toBeNull()
    expect(inverseLink('identity', 0)).toBeNull()
    near(inverseLink('reciprocal', 4) ?? NaN, 0.25)
    const p = pointAt('gamma', 'reciprocal', -3, 0.4, 4, 5)
    expect(p.state).toBe('undefined')
    expect(p.mu).toBeNull()
    const runs = meanRuns('gamma', 'reciprocal', -3, 0.4, 4)
    expect(runs.length).toBe(1)
    expect(runs[0][0].x).toBeGreaterThan(7.5)
    for (const r of runs) for (const q of r) expect(Number.isFinite(q.mu)).toBe(true)
  })
  it('huge means are flagged, not displayed', () => {
    const p = pointAt('poisson', 'log', 6, 1, 1, 20)
    expect(p.state).toBe('large')
    expect(p.variance).toBeNull()
  })
  it('the seeded sample is reproducible and has the right support', () => {
    const a = simulateResponses('bernoulli', 'logit', -3, 0.4, 4)
    const b = simulateResponses('bernoulli', 'logit', -3, 0.4, 4)
    expect(a).toEqual(b)
    expect(a.length).toBe(60)
    for (const s of a) expect([0, 1]).toContain(s.mu)
    for (const s of simulateResponses('poisson', 'log', 1, 0.1, 1)) expect(Number.isInteger(s.mu)).toBe(true)
    for (const s of simulateResponses('gamma', 'log', 1, 0.05, 0.5)) expect(s.mu).toBeGreaterThan(0)
  })
  it('Gamma sample mean tracks mu', () => {
    const s = simulateResponses('gamma', 'log', 1, 0, 50)
    const m = s.reduce((t, p) => t + p.mu, 0) / s.length
    expect(Math.abs(m - Math.E)).toBeLessThan(0.15)
  })
})

describe('UC03 ch15 math — i15-2', () => {
  it('defaults: Gaussian 0.7881, logistic 0.6900', () => {
    near(latentProb('gaussian', 0.8).p, 0.7881)
    near(latentProb('logistic', 0.8, 1).p, 0.69)
    near(noiseSd('gaussian'), 1)
    near(noiseSd('logistic', 1), 1.8138)
  })
  it('densities integrate to 1 and are symmetric', () => {
    for (const [n, s] of [['gaussian', 1], ['logistic', 1], ['logistic', 2.5]] as const) {
      let area = 0
      for (let y = -40; y < 40; y += 0.01) area += noisePdf(n, y + 0.005, s) * 0.01
      near(area, 1, 3)
      near(noisePdf(n, 1.3, s), noisePdf(n, -1.3, s), 12)
    }
    near(logisticPdf(0), 0.25)
  })
  it('extreme eta is finite and flagged as rounded', () => {
    const r = latentProb('gaussian', 6)
    expect(r.p.toFixed(4)).toBe('1.0000')
    expect(r.rounded).toBe(true)
    expect(r.p).toBeLessThanOrEqual(1)
    expect(Number.isFinite(r.logit)).toBe(true)
    expect(latentProb('gaussian', 0.8).rounded).toBe(false)
  })
  it('logit of the logistic probability is eta/s', () => {
    near(latentProb('logistic', 1.4, 2).logit, 0.7)
  })
})
