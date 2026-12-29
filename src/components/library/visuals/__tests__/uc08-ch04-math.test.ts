import { describe, expect, it } from 'vitest'
import {
  G2,
  I41_DEFAULTS,
  boundSeries,
  firstBelow,
  gapText,
  i41Facts,
  i41MeanGap,
  i41Run,
  i42Facts,
  kaczmarzBound,
  kaczmarzMean,
  kaczmarzRun,
  leavesWindow,
  normalGen,
  project,
  stairPoints,
  stepAt,
  type Sampling,
} from '../uc08/math-ch04'
import {
  F41_MEAN_AT,
  F41_NF,
  F41_R1,
  F41_R2,
  F41_STD_AT,
  F42_HIST,
  F43_CROSS,
  F43_EV1,
  F43_EV10,
  F43_EV200,
  F43_FINAL,
  F43_IT1,
  F43_IT10,
  F43_IT200,
  F44_GAP_DA,
  F44_GAP_SGD,
  F44_NNZ_DA,
  F44_NNZ_SGD,
} from '../uc08/data-ch04'

const d = (v: number, n = 4) => Number(v.toFixed(n))

describe('UC08 ch4 i4-1 stochastic subgradient method', () => {
  const base = { sigma: 1, rule: 'inv' as const, alpha0: 1, K: 500, start: [2, 1.5] as [number, number], seed: 1 }
  it('default readouts: R, G², bound, multiplier', () => {
    const f = i41Facts(base)
    expect(f.R).toBe(2.5)
    expect(f.g2).toBe(7)
    expect(d(Math.sqrt(f.g2))).toBe(2.6458)
    expect(d(f.bound)).toBe(1.3066)
    expect(d(f.multiplier)).toBe(1.4)
    expect(f.noNoise).toBe(false)
  })
  it('floor α0 G²/2: 0.35 and 1.15', () => {
    expect(d(i41Facts({ ...base, rule: 'const', alpha0: 0.1 }).floor, 6)).toBe(0.35)
    expect(d(i41Facts({ ...base, sigma: 3, rule: 'const', alpha0: 0.1 }).floor, 6)).toBe(1.15)
    expect(G2(3)).toBe(23)
  })
  it('bound decreases with k and R = 0 case', () => {
    const b = boundSeries('inv', 1, 500, 2.5, 7)
    expect(b[499]).toBeCloseTo(1.3066, 4)
    for (let k = 1; k < 500; k++) expect(b[k]).toBeLessThanOrEqual(b[k - 1] + 1e-12)
    expect(i41Facts({ ...base, start: [0, 0] }).startAtOptimum).toBe(true)
    expect(boundSeries('inv', 1, 500, 0, 7)[499]).toBeGreaterThan(0)
  })
  it('seeded runs are reproducible and the best gap beats the bound', () => {
    const a = i41Run(base)
    const b = i41Run(base)
    expect(Array.from(a.gap)).toEqual(Array.from(b.gap))
    expect(a.best[499]).toBeLessThan(1.3066)
    expect(a.avgGap[499]).toBeLessThan(1.3066 * 1.5)
    expect(i41Run({ ...base, seed: 2 }).gap[100]).not.toBe(a.gap[100])
    for (let k = 1; k < 500; k++) expect(a.best[k]).toBeLessThanOrEqual(a.best[k - 1])
  })
  it('noise-free run is deterministic subgradient: first step from (2, 1.5) is (1, −0.5)', () => {
    const r = i41Run({ ...base, sigma: 0, K: 3 })
    expect(r.xs[1]).toEqual([1, -0.5])
    expect(r.gap[0]).toBe(5)
  })
  it('a gap of exactly 0 is possible and printed as exact zero', () => {
    const r = i41Run({ ...base, sigma: 0, start: [0, 0], K: 5 })
    expect(r.gap[4]).toBe(0)
    expect(gapText(0)).toBe('0 (exact)')
    expect(gapText(2.5e-6)).toBe('2.50×10⁻⁶')
    expect(gapText(1.17)).toBe('1.1700')
    expect(gapText(NaN)).toBe('—')
  })
  it('steady-state floor of the constant step (50 runs × 5000 steps, mean of the last 1000)', () => {
    for (const [sigma, target] of [[1, 0.35], [3, 1.15]] as const) {
      let tot = 0
      for (let s = 1; s <= 50; s++) {
        const r = i41Run({ ...base, sigma, rule: 'const', alpha0: 0.1, K: 5000, seed: s })
        let m = 0
        for (let k = 4000; k < 5000; k++) m += r.gap[k] / 1000
        tot += m / 50
      }
      expect(Math.abs(tot - target)).toBeLessThan(0.04)
    }
  })
  it('mean over 50 runs matches single-run scale and window detection', () => {
    const m = i41MeanGap({ ...base, K: 200 })
    expect(m).toHaveLength(200)
    expect(m[0]).toBeCloseTo(5, 12) // f(2, 1.5) = 5 identical in every run
    expect(leavesWindow(i41Run({ ...base, rule: 'const', alpha0: 2 }).xs)).toBe(true)
    expect(I41_DEFAULTS.start).toEqual([2, 1.5])
  })
  it('normal stream has mean ≈ 0 and variance ≈ 1', () => {
    const g = normalGen(7)
    let s = 0
    let s2 = 0
    const n = 20000
    for (let i = 0; i < n; i++) {
      const v = g()
      s += v
      s2 += v * v
    }
    expect(Math.abs(s / n)).toBeLessThan(0.03)
    expect(Math.abs(s2 / n - 1)).toBeLessThan(0.05)
  })
})

describe('UC08 ch4 i4-2 randomized Kaczmarz', () => {
  const x0: [number, number] = [0, 0]
  const xs: [number, number] = [1, 2]
  const f = i42Facts(x0, xs, -45, Math.SQRT2, 'norm')
  it('default readouts', () => {
    expect(f.rows[2][0]).toBeCloseTo(1, 12)
    expect(f.rows[2][1]).toBeCloseTo(-1, 12)
    expect(f.b.map((v) => d(v, 6))).toEqual([1, 3, -1])
    expect(d(f.froSq)).toBe(5)
    expect(d(f.sigmaMinSq)).toBe(2)
    expect(f.probs.map((v) => d(v, 3))).toEqual([0.2, 0.4, 0.4])
    expect(d(f.factor as number)).toBe(0.6)
    expect(f.stepsText).toBe('26')
    expect(d(f.oneStep as number)).toBe(2.8)
    expect(d(f.e0Sq)).toBe(5)
  })
  it('uniform sampling factor 1 − 1/3 and cyclic has no bound', () => {
    const u = i42Facts(x0, xs, -45, Math.SQRT2, 'uniform')
    expect(d(u.factor as number)).toBe(0.6667)
    expect(u.probs.map((v) => d(v, 3))).toEqual([0.333, 0.333, 0.333])
    const c = i42Facts(x0, xs, -45, Math.SQRT2, 'cyclic')
    expect(c.factor).toBeNull()
    expect(c.stepsText).toBe('—')
    expect(c.oneStep).toBeNull()
  })
  it('worked example: x1 from row 2 is (1.5, 1.5); then row 3 gives exactly x⋆', () => {
    const x1 = project([0, 0], f.rows[1], f.b[1])
    expect(x1).toEqual([1.5, 1.5])
    const x2 = project(x1, f.rows[2], f.b[2])
    expect(x2[0]).toBeCloseTo(1, 12)
    expect(x2[1]).toBeCloseTo(2, 12)
  })
  it('one-step errors per row are 4, 0.5, 4.5', () => {
    const e = [0, 1, 2].map((j) => {
      const p = project([0, 0], f.rows[j], f.b[j])
      return (p[0] - 1) ** 2 + (p[1] - 2) ** 2
    })
    expect(e.map((v) => d(v))).toEqual([4, 0.5, 4.5])
  })
  it('simulated mean error obeys the bound', () => {
    const T = 10
    const mean = kaczmarzMean(f, x0, xs, 'norm', T, 3, 2000)
    const bound = kaczmarzBound(0.6, 5, T)
    for (let t = 1; t <= T; t++) expect(mean[t]).toBeLessThanOrEqual(bound[t] * 1.05)
    expect(Math.abs(mean[1] - 2.8)).toBeLessThan(0.15)
  })
  it('stationary start is exact: error 0 forever and no NaN', () => {
    const f0 = i42Facts(xs, xs, -45, Math.SQRT2, 'norm')
    expect(f0.stepsText).toBe('0')
    const run = kaczmarzRun(f0, xs, xs, 'norm', 20, 1)
    expect(Math.max(...run.err)).toBeLessThan(1e-28)
  })
  it('step count text for slow convergence and parallel rows stay finite', () => {
    for (const phi of [0, 45, 89, -89]) {
      for (const smp of ['norm', 'uniform', 'cyclic'] as Sampling[]) {
        const g = i42Facts(x0, xs, phi, 0.2, smp)
        expect(Number.isFinite(g.sigmaMinSq)).toBe(true)
        expect(g.stepsText).not.toMatch(/NaN|Infinity/)
      }
    }
  })
})

describe('UC08 ch4 static figure data (from the verified numpy runs)', () => {
  it('f4-1 values at k = 250, 1000, 5000', () => {
    expect(d(stepAt(F41_NF, 250), 3)).toBe(0.051)
    expect(d(stepAt(F41_NF, 1000), 3)).toBe(0.023)
    expect(d(stepAt(F41_NF, 5000), 3)).toBe(0.012)
    expect(d(F41_MEAN_AT[0], 3)).toBe(0.221)
    expect(d(F41_MEAN_AT[3], 3)).toBe(0.079)
    expect(d(F41_MEAN_AT[19], 3)).toBe(0.037)
    expect(d(F41_STD_AT[0], 3)).toBe(0.196)
    expect(d(F41_STD_AT[3], 3)).toBe(0.065)
    expect(d(F41_STD_AT[19], 3)).toBe(0.025)
    expect(F41_MEAN_AT).toHaveLength(20)
    expect(F41_R1[0][0]).toBe(1)
    expect(F41_R2[0][0]).toBe(1)
    const pts = stairPoints(F41_NF, 5000)
    for (const p of pts) expect(Number.isFinite(p[1])).toBe(true)
  })
  it('f4-2 Monte Carlo means and 20,000 samples', () => {
    expect(d(F42_HIST.ce.mean, 3)).toBe(4.116)
    expect(d(F42_HIST.st.mean, 3)).toBe(3.237)
    expect(d(F42_HIST.saa.mean, 3)).toBe(3.256)
    for (const k of ['ce', 'st', 'saa'] as const) {
      const h = F42_HIST[k]
      expect(h.counts.reduce((a, b) => a + b, 0) + h.over + h.under).toBe(20000)
      expect(h.counts).toHaveLength(80)
    }
    expect(d((F42_HIST.ce.mean / F42_HIST.st.mean - 1) * 100, 0)).toBe(27)
  })
  it('f4-3 left-panel values at k = 400 and crossings', () => {
    expect(F43_IT1).toHaveLength(400)
    expect(d(F43_IT1[399], 3)).toBe(0.031)
    expect(d(F43_IT10[399], 4)).toBe(0.004)
    expect(F43_IT200[399]).toBeCloseTo(0.000014, 6)
    expect(F43_CROSS[1]).toEqual([189, 506])
    expect(F43_CROSS[10]).toEqual([390, 1060])
    expect(F43_CROSS[200]).toEqual([600, 1200])
    expect(d(F43_FINAL[1], 4)).toBe(0.0014)
    expect(d(F43_FINAL[10], 4)).toBe(0.0009)
    expect(d(F43_FINAL[200], 5)).toBe(0.00011)
    expect(F43_EV1[F43_EV1.length - 1][0]).toBe(20000)
    expect(F43_EV10[F43_EV10.length - 1][0]).toBe(20000)
    expect(F43_EV200[F43_EV200.length - 1][0]).toBe(20000)
    expect(firstBelow(F43_IT200, 0.1)).toBe(10)
    expect(firstBelow(F43_IT200, 1e-30)).toBeNull()
  })
  it('f4-4 gap and support at k = 200', () => {
    expect(F44_GAP_SGD).toHaveLength(200)
    expect(d(F44_GAP_SGD[199], 2)).toBe(0.43)
    expect(d(F44_NNZ_SGD[199], 1)).toBe(26.8)
    expect(d(F44_GAP_DA[199], 3)).toBe(0.085)
    expect(d(F44_NNZ_DA[199], 2)).toBe(2.65)
    expect(d(F44_NNZ_DA[9], 1)).toBeLessThanOrEqual(2.1)
  })
})
