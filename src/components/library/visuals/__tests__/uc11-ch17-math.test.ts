import { describe, expect, it } from 'vitest'
import {
  F17,
  F175,
  I171_DEFAULT,
  I172_DEFAULT,
  THEORY_OUTSIDE,
  bandHi,
  bandLo,
  bernoulliInvalid,
  bmReadouts,
  bmWithinBudget,
  countHistogram,
  dailyVariance,
  densityCrossing,
  f171Sim,
  f174Data,
  funnelEntry,
  gbmMean,
  gbmMedian,
  gridOf,
  lowerBandMin,
  mixtureDensity,
  mixtureWeights,
  normalSameVariance,
  poissonInverse,
  poissonPmf,
  poissonTheory,
  poissonWithinBudget,
  probTwoOrMore,
  simulateBm,
  simulatePoisson,
  stepProbabilities,
  tailProbabilities,
  thetaOf,
} from '../uc11/math-ch17'

describe('UC11 ch17 — Brownian grid (f17-1, i17-1)', () => {
  it('grid and increments', () => {
    const g = gridOf(4, 252)
    expect(g.m).toBe(1008)
    expect(g.dt).toBeCloseTo(1 / 252, 15)
    const r = bmReadouts(simulateBm(I171_DEFAULT))
    expect(r.dt).toBeCloseTo(0.003968, 6)
    expect(r.incMean).toBeCloseTo(0.0011905, 7)
    expect(r.incSd).toBeCloseTo(0.025198, 6)
    // non-integer T·s: m = round(Ts), Δt = T/m
    const odd = gridOf(0.25, 10)
    expect(odd.m).toBe(3)
    expect(odd.dt).toBeCloseTo(0.25 / 3, 12)
  })
  it('defaults readouts match the spec', () => {
    const r = bmReadouts(simulateBm(I171_DEFAULT))
    expect(r.band[0]).toBeCloseTo(-0.4, 12)
    expect(r.band[1]).toBeCloseTo(2.8, 12)
    expect(THEORY_OUTSIDE).toBeCloseTo(0.0455, 4)
    expect(r.se).toBeCloseTo(0.3578, 4)
    expect(r.theoryMean).toBeCloseTo(1.2, 12)
    expect(r.median).toBeCloseTo(3.3201, 4)
    expect(r.gbmMean).toBeCloseTo(4.5722, 4)
    expect(r.pAboveMean).toBeCloseTo(0.3446, 4)
    expect(r.rBand[0]).toBeCloseTo(-0.1, 12)
    expect(r.rBand[1]).toBeCloseTo(0.7, 12)
    expect(r.pRNeg).toBeCloseTo(0.0668, 4)
    expect(r.yearsFor005).toBeCloseTo(256, 9)
  })
  it('f17-1 checks: band at t = 1 and 4, minimum of the lower curve', () => {
    expect(bandLo(0.3, 0.4, 1)).toBeCloseTo(-0.5, 12)
    expect(bandHi(0.3, 0.4, 1)).toBeCloseTo(1.1, 12)
    expect(bandLo(0.3, 0.4, 4)).toBeCloseTo(-0.4, 12)
    expect(bandHi(0.3, 0.4, 4)).toBeCloseTo(2.8, 12)
    const m = lowerBandMin(0.3, 0.4)!
    expect(m.t).toBeCloseTo(16 / 9, 12)
    expect(m.value).toBeCloseTo(-0.5333, 4)
    expect(lowerBandMin(-0.2, 0.4)).toBeNull()
  })
  it('f17-2 checks at t = 4', () => {
    expect(Math.exp(bandLo(0.3, 0.4, 4))).toBeCloseTo(0.6703, 4)
    expect(gbmMedian(0.3, 4)).toBeCloseTo(3.3201, 4)
    expect(Math.exp(bandHi(0.3, 0.4, 4))).toBeCloseTo(16.4446, 4)
    expect(gbmMean(0.3, 0.4, 4)).toBeCloseTo(4.5722, 4)
  })
  it('f17-3 checks: funnel entry times and early band', () => {
    const e = funnelEntry(0.3, 0.4, 3)
    expect(e.upper).toBeCloseTo((0.8 / 2.7) ** 2, 12)
    expect(e.upper).toBeCloseTo(0.0878, 4)
    expect(e.lower).toBeCloseTo(0.0588, 4)
    expect(0.3 + 0.8 / Math.sqrt(1 / 252)).toBeCloseTo(13.0, 1)
    expect(0.8 / Math.sqrt(1 / 252)).toBeCloseTo(12.7, 1)
  })
  it('simulated paths start at 0, are reproducible, and the first P do not depend on P', () => {
    const a = f171Sim(5)
    const b = f171Sim(50)
    expect(a.m).toBe(1008)
    expect(a.paths[0][0]).toBe(0)
    for (let j = 0; j < 5; j++) expect(Array.from(a.paths[j])).toEqual(Array.from(b.paths[j]))
    expect(Array.from(simulateBm(I171_DEFAULT).paths[0])).toEqual(Array.from(simulateBm(I171_DEFAULT).paths[0]))
    expect(Array.from(simulateBm({ ...I171_DEFAULT, seed: 2 }).paths[0])).not.toEqual(Array.from(simulateBm(I171_DEFAULT).paths[0]))
  })
  it('the grid values have the exact distribution: sample mean and SD of W(T)', () => {
    const sim = simulateBm({ mu: 0.3, sigma: 0.4, T: 4, s: 12, P: 200, seed: 3 })
    const end = sim.paths.map((w) => w[sim.m])
    const mean = end.reduce((s, v) => s + v, 0) / end.length
    const sd = Math.sqrt(end.reduce((s, v) => s + (v - mean) ** 2, 0) / (end.length - 1))
    expect(Math.abs(mean - 1.2)).toBeLessThan(4 * 0.8 / Math.sqrt(200))
    expect(Math.abs(sd - 0.8)).toBeLessThan(0.15)
    const sim50 = f171Sim(50)
    const out = bmReadouts(sim50).outsideSim
    expect(out).toBeGreaterThanOrEqual(0)
    expect(out).toBeLessThanOrEqual(1)
    expect(F17.T).toBe(4)
  })
  it('budget: m·P ≤ 2·10⁵', () => {
    expect(bmWithinBudget(4, 252, 5)).toBe(true)
    expect(bmWithinBudget(10, 1000, 200)).toBe(false)
    expect(bmWithinBudget(10, 1000, 20)).toBe(true)
  })
})

describe('UC11 ch17 — Poisson (f17-4, i17-2)', () => {
  const d = I172_DEFAULT
  it('default readouts', () => {
    const th = poissonTheory(d)
    expect(th.theta).toBeCloseTo(0.095238, 6)
    expect(th.theta).toBeCloseTo(2 / 21, 12)
    expect(th.pTwo).toBeCloseTo(0.004257, 6)
    expect(th.expectedTwo).toBeCloseTo(1.073, 3)
    expect(th.meanN).toBe(24)
    expect(th.varN).toBe(24)
    expect(th.varBernoulli).toBeCloseTo(21.714, 3)
    expect(th.meanGapDays).toBeCloseTo(10.5, 12)
    const [p0, p1, p2] = stepProbabilities(2 / 21)
    expect(p0).toBeCloseTo(0.909156, 6)
    expect(p1).toBeCloseTo(0.086586, 6)
    expect(p2).toBeCloseTo(0.004257, 6)
    expect(probTwoOrMore(2 / 21)).toBeCloseTo(p2, 12)
  })
  it('compound defaults', () => {
    const th = poissonTheory({ ...d, process: 'compound' })
    expect(th.mean).toBe(0)
    expect(th.variance).toBeCloseTo(0.0096, 8)
    const comp = poissonTheory({ ...d, process: 'compensated' })
    expect(comp.mean).toBe(0)
    expect(comp.variance).toBe(24)
  })
  it('band at t = 1 is [14.20, 33.80]', () => {
    expect(24 - 2 * Math.sqrt(24)).toBeCloseTo(14.2, 1)
    expect(24 + 2 * Math.sqrt(24)).toBeCloseTo(33.8, 1)
  })
  it('inverse-transform Poisson reproduces the pmf', () => {
    expect(poissonInverse(2, 0)).toBe(0)
    expect(poissonInverse(2, 0.1353)).toBe(0)
    expect(poissonInverse(2, 0.1354)).toBe(1)
    expect(poissonInverse(0, 0.99)).toBe(0)
    expect(poissonInverse(125, 0.5)).toBeGreaterThan(100)
    expect(poissonPmf(6, 6)).toBeCloseTo(0.1606, 4)
    expect(poissonPmf(24, 24)).toBeCloseTo(0.0812, 4)
  })
  it('Methods 1 and 3 reproduce mean and variance λT; Method 2 has variance λT(1 − λΔt)', () => {
    const big = { ...d, R: 20000 }
    const m1 = simulatePoisson({ ...big, method: 'grid' })
    const m3 = simulatePoisson({ ...big, method: 'gaps' })
    const m2 = simulatePoisson({ ...big, method: 'bernoulli' })
    expect(Math.abs(m1.mean - 24)).toBeLessThan(0.2)
    expect(Math.abs(m3.mean - 24)).toBeLessThan(0.2)
    expect(Math.abs(m2.mean - 24)).toBeLessThan(0.2)
    expect(Math.abs(m1.variance - 24)).toBeLessThan(1)
    expect(Math.abs(m3.variance - 24)).toBeLessThan(1)
    expect(Math.abs(m2.variance - 21.714)).toBeLessThan(1)
    expect(m2.variance).toBeLessThan(m1.variance)
  })
  it('compound and compensated processes', () => {
    const c = simulatePoisson({ ...d, process: 'compound', a: 0.01, b: 0.02, R: 8000 })
    const th = poissonTheory({ ...d, process: 'compound', a: 0.01, b: 0.02 })
    expect(Math.abs(c.mean - th.mean)).toBeLessThan(0.02)
    expect(Math.abs(c.variance - th.variance) / th.variance).toBeLessThan(0.1)
    const k = simulatePoisson({ ...d, process: 'compensated', R: 8000 })
    expect(Math.abs(k.mean)).toBeLessThan(0.3)
    expect(Math.abs(k.variance - 24)).toBeLessThan(2)
    // exponential gaps with compound jumps
    const g = simulatePoisson({ ...d, method: 'gaps', process: 'compound', a: 0.01, b: 0.02, R: 8000 })
    expect(Math.abs(g.mean - th.mean)).toBeLessThan(0.02)
  })
  it('Bernoulli edge cases and budget', () => {
    expect(bernoulliInvalid({ ...d, m: 10, method: 'bernoulli' })).toBe(true) // θ = 2.4
    expect(bernoulliInvalid({ ...d, m: 24, method: 'bernoulli' })).toBe(false) // θ = 1
    expect(bernoulliInvalid({ ...d, m: 10, method: 'grid' })).toBe(false)
    const full = simulatePoisson({ ...d, m: 24, method: 'bernoulli', R: 500 })
    expect(thetaOf({ ...d, m: 24 })).toBe(1)
    expect(full.variance).toBe(0)
    expect(full.mean).toBe(24)
    expect(poissonWithinBudget({ ...d, m: 5000, R: 20000 })).toBe(false)
    expect(poissonWithinBudget({ ...d, m: 252, R: 2000 })).toBe(true)
    expect(poissonWithinBudget({ ...d, method: 'gaps', lambda: 100, T: 5, R: 20000 })).toBe(true)
    expect(poissonWithinBudget({ ...d, method: 'gaps', lambda: 100, T: 5, R: 50000 })).toBe(false)
  })
  it('paths: counting is a non-decreasing step function from 0; compensated ends at N(T) − λT', () => {
    const s = simulatePoisson({ ...d, R: 500 })
    for (const p of s.paths) {
      expect(p.pts[0]).toEqual([0, 0])
      for (let i = 1; i < p.pts.length; i++) expect(p.pts[i][1]).toBeGreaterThanOrEqual(p.pts[i - 1][1])
      expect(p.pts[p.pts.length - 1][0]).toBe(1)
    }
    const c = simulatePoisson({ ...d, process: 'compensated', R: 500 })
    for (let j = 0; j < c.paths.length; j++) {
      const n = c.paths[j].events.reduce((x, e) => x + e.jump, 0)
      expect(c.paths[j].pts[c.paths[j].pts.length - 1][1]).toBeCloseTo(n - 24, 9)
    }
  })
  it('histogram frequencies sum to at most one and cover the range', () => {
    const s = simulatePoisson({ ...d, R: 2000 })
    const h = countHistogram(s.terminal, 8, 42)
    expect(h.reduce((x, y) => x + y, 0)).toBeGreaterThan(0.99)
    expect(h.reduce((x, y) => x + y, 0)).toBeLessThanOrEqual(1 + 1e-12)
  })
  it('f17-4: the chosen seed has a step of height ≥ 2', () => {
    const f = f174Data()
    expect(f.paths).toHaveLength(5)
    expect(f.paths.some((p) => p.events.some((e) => e.count >= 2))).toBe(true)
    expect(f.maxN).toBeLessThanOrEqual(60)
  })
})

describe('UC11 ch17 — jump-diffusion density (f17-5)', () => {
  it('weights sum to one and variance matches', () => {
    expect(mixtureWeights().reduce((s, v) => s + v, 0)).toBeCloseTo(1, 12)
    expect(dailyVariance()).toBeCloseTo(1.9841e-4, 8)
    expect(Math.sqrt(dailyVariance())).toBeCloseTo(0.014086, 6)
  })
  it('check densities', () => {
    expect(normalSameVariance(0)).toBeCloseTo(28.32, 2)
    expect(mixtureDensity(0)).toBeCloseTo(30.25, 2)
    expect(normalSameVariance(0.03)).toBeCloseTo(2.932, 3)
    expect(mixtureDensity(0.03)).toBeCloseTo(2.398, 3)
    expect(normalSameVariance(0.05)).toBeCloseTo(0.05201, 5)
    expect(mixtureDensity(0.05)).toBeCloseTo(0.189, 3)
    expect(normalSameVariance(0.08)).toBeCloseTo(2.8e-6, 7)
    expect(mixtureDensity(0.08)).toBeCloseTo(7.13e-3, 5)
  })
  it('tail probabilities and crossing', () => {
    const t = tailProbabilities(F175.cut)
    expect(t.mixture).toBeCloseTo(0.003657, 6)
    expect(t.normal).toBeCloseTo(0.000386, 6)
    expect(t.mixture / t.normal).toBeCloseTo(9.5, 1)
    const x = densityCrossing()
    expect(x).toBeGreaterThan(0.03)
    expect(x).toBeLessThan(0.05)
    expect(x / Math.sqrt(dailyVariance())).toBeGreaterThan(2.6)
    expect(x / Math.sqrt(dailyVariance())).toBeLessThan(2.9)
    expect(Math.abs(mixtureDensity(x) - normalSameVariance(x))).toBeLessThan(1e-6)
  })
})
