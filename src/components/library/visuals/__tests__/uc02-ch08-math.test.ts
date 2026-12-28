import { describe, expect, it } from 'vitest'
import {
  BIAS_FACTOR,
  densityHistogram,
  erlangPdf,
  F82_A,
  F82_B,
  F82_COLLISIONS,
  F82_MERGED,
  F82_ORIGINAL,
  F84_DEATHS,
  F84_LAMBDA,
  f84ExpectedStages,
  F85_GAPS,
  F85_TIMES,
  F85_TOTAL,
  i81Compute,
  i81K,
  incidenceTheory,
  pascalMean,
  pascalMode,
  pascalPmf,
  pascalSd,
  poissonPmf,
  simulateIncidence,
  slotPath,
  type GapDist,
} from '../uc02/math-ch08'

describe('UC02 ch8 — f8-1 Pascal PMFs (p = 0.3)', () => {
  it('check values', () => {
    expect(pascalPmf(1, 0.3, 1)).toBeCloseTo(0.3, 12)
    expect(pascalPmf(2, 0.3, 2)).toBeCloseTo(0.09, 12)
    expect(pascalPmf(2, 0.3, 3)).toBeCloseTo(0.126, 12)
    expect(pascalPmf(2, 0.3, 4)).toBeCloseTo(0.1323, 12)
    expect(pascalPmf(2, 0.3, 5)).toBeCloseTo(0.12348, 12)
    expect(pascalPmf(3, 0.3, 7)).toBeCloseTo(0.09724, 5)
    expect(pascalPmf(5, 0.3, 14)).toBeCloseTo(0.07011, 5)
  })
  it('zero below k; modes; means', () => {
    expect(pascalPmf(3, 0.3, 2)).toBe(0)
    expect(pascalMode(1, 0.3)).toBe(1)
    expect(pascalMode(2, 0.3)).toBe(4)
    expect(pascalMode(3, 0.3)).toBe(7)
    expect(pascalMode(5, 0.3)).toBe(14)
    expect([1, 2, 3, 5].map((k) => Number(pascalMean(k, 0.3).toFixed(2)))).toEqual([3.33, 6.67, 10, 16.67])
    expect(pascalSd(2, 0.3)).toBeCloseTo(Math.sqrt(1.4) / 0.3, 12)
  })
  it('PMF sums to 1', () => {
    let s = 0
    for (let t = 5; t < 600; t++) s += pascalPmf(5, 0.3, t)
    expect(s).toBeCloseTo(1, 10)
  })
})

describe('UC02 ch8 — f8-2 splitting and merging', () => {
  it('split streams partition the original', () => {
    expect(F82_A).toEqual([2, 6, 9, 14, 20])
    expect(F82_B).toEqual([5, 13, 17])
    expect([...F82_A, ...F82_B].sort((a, b) => a - b)).toEqual(F82_ORIGINAL)
  })
  it('merged has 9 arrivals and collisions at 7 and 19', () => {
    expect(F82_MERGED).toEqual([1, 3, 7, 8, 11, 12, 15, 16, 19])
    expect(F82_COLLISIONS).toEqual([7, 19])
  })
})

describe('UC02 ch8 — i8-1 binomial vs Poisson', () => {
  it('defaults mu = 2, n = 10', () => {
    const r = i81Compute(2, 10)
    expect(r.coarse).toBe(false)
    expect(r.p).toBeCloseTo(0.2, 12)
    expect(r.binom0!).toBeCloseTo(0.1074, 4)
    expect(r.poisson0).toBeCloseTo(0.1353, 4)
    expect(r.tv!).toBeCloseTo(0.0522, 4)
    expect(r.multiple).toBeCloseTo(0.162, 4)
  })
  it('check values at mu = 2', () => {
    const a = i81Compute(2, 100)
    expect(a.tv!).toBeCloseTo(0.0046, 4)
    expect(a.multiple).toBeCloseTo(0.0195, 4)
    const b = i81Compute(2, 1000)
    expect(b.tv!).toBeCloseTo(0.0005, 4)
    expect(b.multiple).toBeCloseTo(0.002, 4)
  })
  it('TV decreases with n', () => {
    const t = [5, 10, 20, 50, 100, 200, 500, 1000].map((n) => i81Compute(2, n).tv!)
    for (let i = 1; i < t.length; i++) expect(t[i]).toBeLessThan(t[i - 1])
  })
  it('p > 1: coarse, no binomial readouts, Poisson kept', () => {
    const r = i81Compute(8, 5)
    expect(r.coarse).toBe(true)
    expect(r.binomial).toBeNull()
    expect(r.binom0).toBeNull()
    expect(r.tv).toBeNull()
    expect(r.poisson).toHaveLength(i81K(8) + 1)
    expect(Number.isFinite(r.multiple)).toBe(true)
  })
  it('p = 1: all binomial mass at k = n; mu = 5, n = 5', () => {
    const r = i81Compute(5, 5)
    expect(r.coarse).toBe(false)
    expect(r.binomial![5]).toBe(1)
    expect(r.binom0).toBe(0)
    expect(r.tv!).toBeGreaterThan(0)
  })
  it('K and Poisson PMF sum', () => {
    expect(i81K(0.5)).toBe(10)
    expect(i81K(8)).toBe(Math.ceil(8 + 4 * Math.sqrt(8)))
    let s = 0
    for (let k = 0; k < 60; k++) s += poissonPmf(8, k)
    expect(s).toBeCloseTo(1, 12)
  })
  it('slot path: deterministic, right length, density near p', () => {
    const a = slotPath(1000, 0.2, 5)
    expect(a).toEqual(slotPath(1000, 0.2, 5))
    expect(a).not.toEqual(slotPath(1000, 0.2, 6))
    const f = a.filter(Boolean).length / 1000
    expect(f).toBeGreaterThan(0.15)
    expect(f).toBeLessThan(0.25)
    expect(slotPath(10, 1, 1).every(Boolean)).toBe(true)
  })
})

describe('UC02 ch8 — f8-3 Erlang densities', () => {
  it('peak values', () => {
    expect(erlangPdf(1, 1, 0)).toBe(1)
    expect(erlangPdf(2, 1, 1)).toBeCloseTo(0.3679, 4)
    expect(erlangPdf(3, 1, 2)).toBeCloseTo(0.2707, 4)
    expect(erlangPdf(6, 1, 5)).toBeCloseTo(0.1755, 4)
    expect(erlangPdf(3, 1, 0)).toBe(0)
  })
  it('integrates to 1 with mean k', () => {
    let a = 0
    let m = 0
    const h = 0.001
    for (let y = h / 2; y < 60; y += h) {
      a += erlangPdf(6, 1, y) * h
      m += y * erlangPdf(6, 1, y) * h
    }
    expect(a).toBeCloseTo(1, 4)
    expect(m).toBeCloseTo(6, 3)
  })
})

describe('UC02 ch8 — f8-4 light bulbs', () => {
  it('expected stages 300, 450, 900 → 1650', () => {
    const s = f84ExpectedStages(F84_LAMBDA)
    expect(s.map((v) => Math.round(v))).toEqual([300, 450, 900])
    expect(s.reduce((a, b) => a + b, 0)).toBeCloseTo(1650, 9)
    expect(11 / (6 * F84_LAMBDA)).toBeCloseTo(1650, 9)
    expect(F84_DEATHS).toEqual([280, 760, 1900])
  })
})

describe('UC02 ch8 — i8-2 random incidence', () => {
  it('theory: defaults and the exponential check', () => {
    const t = incidenceTheory('twopoint', 7.5)
    expect(t.meanGap).toBe(7.5)
    expect(t.biasedGap).toBeCloseTo(8.3333, 4)
    expect(t.wait).toBeCloseTo(4.1667, 4)
    expect(t.longProb!).toBeCloseTo(2 / 3, 12)
    const e = incidenceTheory('exponential', 10)
    expect([e.meanGap, e.biasedGap, e.wait, e.longProb]).toEqual([10, 20, 10, null])
  })
  it('bias factors: bias = var/mean', () => {
    // var(T)/E[T] + E[T] equals the factor × m for each family (m = 1).
    const vars: Record<GapDist, number> = { fixed: 0, twopoint: 1 / 9, uniform: 1 / 3, exponential: 1, erlang2: 1 / 2 }
    for (const d of Object.keys(vars) as GapDist[]) expect(1 + vars[d]).toBeCloseTo(BIAS_FACTOR[d], 12)
  })
  it('simulation: gaps cover > 200 m, means close to theory', () => {
    for (const d of ['twopoint', 'uniform', 'exponential', 'erlang2'] as GapDist[]) {
      const sim = simulateIncidence(d, 10, 500, 42)
      expect(sim.total).toBeGreaterThan(2000)
      expect(sim.tooFew).toBe(false)
      expect(Math.abs(sim.meanGap! - 10)).toBeLessThan(1.5)
      const th = incidenceTheory(d, 10)
      expect(Math.abs(sim.meanObservedGap! - th.biasedGap)).toBeLessThan(0.2 * th.biasedGap)
      expect(sim.observers.every((o) => o.wait >= 0 && o.wait <= o.len + 1e-9)).toBe(true)
    }
  })
  it('fixed gaps: no bias, wait = m/2 on average', () => {
    const sim = simulateIncidence('fixed', 7.5, 500, 1)
    expect(sim.meanGap).toBe(7.5)
    expect(sim.meanObservedGap).toBe(7.5)
    expect(Math.abs(sim.meanWait! - 3.75)).toBeLessThan(0.4)
  })
  it('two-point long-gap fraction near 2/3', () => {
    const sim = simulateIncidence('twopoint', 7.5, 500, 9)
    expect(Math.abs(sim.longFrac! - 2 / 3)).toBeLessThan(0.08)
    expect(simulateIncidence('uniform', 7.5, 10, 9).longFrac).toBeNull()
  })
  it('deterministic per seed', () => {
    expect(simulateIncidence('exponential', 5, 20, 3).observers).toEqual(simulateIncidence('exponential', 5, 20, 3).observers)
  })
  it('histogram is a density', () => {
    const h = densityHistogram([1, 1, 2, 3], 4, 4)
    expect(h.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12)
  })
})

describe('UC02 ch8 — f8-5 buses', () => {
  it('timeline: 12 gaps, six of each, total 90', () => {
    expect(F85_GAPS.filter((g) => g === 5)).toHaveLength(6)
    expect(F85_GAPS.filter((g) => g === 10)).toHaveLength(6)
    expect(F85_TOTAL).toBe(90)
    expect(F85_TIMES).toEqual([0, 5, 15, 20, 25, 35, 45, 50, 60, 65, 75, 85, 90])
  })
  it('per bus 7.5 versus per instant 25/3', () => {
    const short = F85_GAPS.filter((g) => g === 5).length * 5
    const long = F85_GAPS.filter((g) => g === 10).length * 10
    expect([short, long]).toEqual([30, 60])
    expect((5 + 10) / 2).toBe(7.5)
    expect(5 * (short / 90) + 10 * (long / 90)).toBeCloseTo(25 / 3, 12)
  })
})
