import { describe, expect, it } from 'vitest'
import { F21_HIST } from '../uc19/data-ch02-03'
import { F21_NS, countsToBars, densityBars, design, f21Bars, f21Se, f21Top, f22Covering, f22Intervals, labWindow, optimalShare, population, sampleStats, simulateStat, summarise, theory, varBudget, varFixedN, bernoulliMeanBars } from '../uc19/math-ch02'

describe('UC19 ch2 — f2-1 embedded simulation (NumPy default_rng 1432)', () => {
  it('standard errors and curve peaks', () => {
    expect(F21_NS.map((n) => +f21Se(n).toFixed(4))).toEqual([1, 0.4082, 0.2041, 0.1021])
    // the spec rounds the peak 0.3989/sd; the exact maximum is 1/(sqrt(2 pi) sd)
    const spec = [0.399, 0.977, 1.954, 3.907]
    F21_NS.forEach((n, i) => expect(1 / (Math.sqrt(2 * Math.PI) * f21Se(n))).toBeCloseTo(spec[i], 2))
  })
  it('histograms hold 5000 means and sit near mu = 1, sd = 1/sqrt(n)', () => {
    for (const n of F21_NS) {
      const h = F21_HIST[n]
      expect(h.counts).toHaveLength(40)
      expect(h.counts.reduce((a, b) => a + b, 0) + h.outside).toBe(5000)
      expect(h.mean).toBeCloseTo(1, 1)
      expect(h.sd).toBeCloseTo(f21Se(n), 1)
      const area = f21Bars(n).reduce((s, b) => s + b.d * (b.x1 - b.x0), 0)
      expect(area).toBeLessThanOrEqual(1 + 1e-12)
      expect(area).toBeGreaterThan(0.97)
      expect(f21Top(n)).toBeGreaterThan(1.1 * 0.3989 / f21Se(n) - 1e-9)
    }
  })
})

describe('UC19 ch2 — f2-2 confidence intervals (seed 2007)', () => {
  it('37 of 40 intervals contain the true mean 10', () => {
    expect(f22Intervals()).toHaveLength(40)
    expect(f22Covering()).toBe(37)
    const s = f22Intervals()[0]
    expect(s.hi - s.lo).toBeGreaterThan(0)
  })
})

describe('UC19 ch2 — f2-3 / i2-2 experiment design', () => {
  it('f2-3 curve values quoted in the spec', () => {
    const f = (p: number) => varFixedN(p, 1000, 0.4)
    expect(f(0.1)).toBeCloseTo(0.002667, 6)
    expect(f(0.2)).toBeCloseTo(0.0015, 7)
    expect(f(0.3)).toBeCloseTo(0.0011429, 7)
    expect(f(0.5)).toBeCloseTo(0.00096, 8)
    expect(f(0.8)).toBeCloseTo(0.0015, 7)
    const g = (p: number) => varBudget(p, 40, 60, 60000, 0.4)
    expect(g(0.1)).toBeCloseTo(0.0020444, 7)
    expect(g(0.5)).toBeCloseTo(0.00112, 8)
    expect(g(optimalShare(40, 60))).toBeCloseTo(0.001066, 6)
  })
  it('optimal share', () => {
    expect(optimalShare(40, 60)).toBeCloseTo(0.3874, 4)
    expect(optimalShare(40, 0)).toBe(0.5)
    expect(optimalShare(10, 1e6)).toBeLessThan(0.5)
  })
  it('i2-2 defaults', () => {
    const d = design(40, 60, 60000, 0.4, 0.5)
    expect(d.N).toBeCloseTo(857.14, 2)
    expect(d.n1).toBeCloseTo(428.57, 2)
    expect(d.n0).toBeCloseTo(428.57, 2)
    expect(d.V).toBeCloseTo(0.00112, 8)
    expect(d.se).toBeCloseTo(0.0335, 4)
    expect(d.pStar).toBeCloseTo(0.3874, 4)
    expect(d.reduction).toBeCloseTo(2.4, 1)
  })
  it('b = 0: balance is best and there is no reduction', () => {
    const d = design(40, 0, 60000, 0.4, 0.5)
    expect(d.pStar).toBe(0.5)
    expect(d.reduction).toBeCloseTo(0, 9)
  })
})

describe('UC19 ch2 — i2-1 sampling laboratory', () => {
  it('population moments', () => {
    expect(population('normal', 0.3)).toEqual({ mu: 0, variance: 1 })
    expect(population('uniform', 0.3).variance).toBeCloseTo(1 / 12, 12)
    expect(population('exponential', 0.3)).toEqual({ mu: 1, variance: 1 })
    expect(population('bernoulli', 0.3).variance).toBeCloseTo(0.21, 12)
  })
  it('default theoretical readouts: mu = 1, sigma²/n = 0.16667, se = 0.40825', () => {
    const t = theory('exponential', 0.3, 6, 'mean')
    expect(t.centre).toBe(1)
    expect(t.variance).toBeCloseTo(0.16667, 5)
    expect(t.se).toBeCloseTo(0.40825, 5)
  })
  it('variance statistic: 2 sigma^4/(n-1) only for the normal population', () => {
    expect(theory('normal', 0.3, 6, 'variance').variance).toBeCloseTo(0.4, 12)
    expect(theory('exponential', 0.3, 6, 'variance').variance).toBeNull()
    expect(theory('normal', 0.3, 1, 'variance').variance).toBeNull()
  })
  it('sample variance uses n − 1 and is undefined for n = 1', () => {
    expect(sampleStats([7, 3, 9, 5]).s2).toBeCloseTo(20 / 3, 12)
    expect(sampleStats([4]).s2).toBeNull()
    expect(simulateStat('normal', 0.3, 1, 100, 'variance', 1)).toEqual([])
  })
  it('simulation is seeded and consistent with theory', () => {
    const a = simulateStat('exponential', 0.3, 6, 2000, 'mean', 1)
    const b = simulateStat('exponential', 0.3, 6, 2000, 'mean', 1)
    expect(a).toEqual(b)
    expect(simulateStat('exponential', 0.3, 6, 50, 'mean', 2)).not.toEqual(simulateStat('exponential', 0.3, 6, 50, 'mean', 1))
    const s = summarise(a)!
    expect(s.avg).toBeGreaterThan(0.93)
    expect(s.avg).toBeLessThan(1.07)
    expect(s.variance / (1 / 6)).toBeGreaterThan(0.85)
    expect(s.variance / (1 / 6)).toBeLessThan(1.15)
    const v = summarise(simulateStat('normal', 0.3, 6, 4000, 'variance', 3))!
    expect(v.avg).toBeGreaterThan(0.95)
    expect(v.avg).toBeLessThan(1.05)
    expect(summarise([1])).toBeNull()
  })
  it('windows and histograms', () => {
    expect(labWindow('exponential', 0.3, 6, 'mean')[0]).toBeCloseTo(1 - 4 * 0.40825, 4)
    expect(labWindow('uniform', 0.3, 6, 'variance')).toEqual([0, 4 / 12])
    const { bars, outside } = densityBars([0.1, 0.2, 0.9, 2], 0, 1)
    expect(outside).toBe(1)
    expect(bars).toHaveLength(30)
    expect(bars.reduce((s, b) => s + b.d * (b.x1 - b.x0), 0)).toBeCloseTo(3 / 4, 12)
    const disc = bernoulliMeanBars([0, 0.5, 0.5, 1], 2)
    expect(disc.map((b) => +(b.d * (b.x1 - b.x0)).toFixed(2))).toEqual([0.25, 0.5, 0.25])
    expect(countsToBars([1, 3], 0, 2, 4).map((b) => b.d)).toEqual([0.25, 0.75])
  })
})
