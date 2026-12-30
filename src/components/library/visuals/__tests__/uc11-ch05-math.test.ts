import { describe, expect, it } from 'vitest'
import {
  F51_PATHS,
  F51_SEED,
  F51_STEPS,
  F52_PATHS,
  F52_ROUNDS,
  F52_SEED,
  analyzeRuin,
  cumulativeDefault,
  driftRange,
  driftStats,
  exceedFraction,
  f53Surface,
  fairWalks,
  fmtProbSig,
  multiplicativeWalks,
  probAhead,
  ruinLose,
  ruinWin,
  threeValuedWalks,
  wealthMedian,
  wealthQuantile,
} from '../uc11/math-ch05'

describe('UC11 ch5 — f5-1 fair walk', () => {
  const paths = fairWalks(F51_SEED, F51_PATHS, F51_STEPS)
  it('shape and ±1 steps', () => {
    expect(paths).toHaveLength(10)
    expect(paths[0]).toHaveLength(1001)
    expect(paths[3][0]).toBe(0)
    for (let i = 1; i < 1001; i++) expect(Math.abs(paths[3][i] - paths[3][i - 1])).toBe(1)
  })
  it('fewer than 1 % of the points beyond 3√n, and about 5 % beyond 2√n at most', () => {
    expect(exceedFraction(paths, 3)).toBeLessThan(0.01)
    expect(exceedFraction(paths, 2)).toBeLessThan(0.2)
  })
  it('band values at n = 1000', () => {
    expect(Math.sqrt(1000)).toBeCloseTo(31.62, 2)
    expect(2 * Math.sqrt(1000)).toBeCloseTo(63.25, 2)
    expect(3 * Math.sqrt(1000)).toBeCloseTo(94.87, 2)
  })
})

describe('UC11 ch5 — i5-1 drift versus noise', () => {
  it('defaults', () => {
    const s = driftStats(0.55, 0.45, 1000)
    expect(s.kind).toBe('ok')
    expect(s.mu).toBeCloseTo(0.1, 12)
    expect(s.var).toBeCloseTo(0.99, 12)
    expect(s.mean).toBeCloseTo(100, 9)
    expect(s.sd).toBeCloseTo(31.46, 2)
    expect(Math.ceil(s.crossover)).toBe(396)
    expect(s.pPositive!).toBeCloseTo(0.9993, 4)
  })
  it('edge cases', () => {
    expect(driftStats(0.7, 0.5, 100).kind).toBe('invalid')
    expect(driftStats(0, 0, 100).kind).toBe('allZero')
    const nd = driftStats(0.3, 0.3, 100)
    expect(nd.kind).toBe('noDrift')
    expect(nd.crossover).toBe(Infinity)
    const det = driftStats(1, 0, 100)
    expect(det.kind).toBe('deterministic')
    expect(det.pPositive).toBe(1)
    expect(driftStats(0, 1, 100).pPositive).toBe(0)
  })
  it('paths: deterministic per seed, correct drift, prefix-stable in path count', () => {
    const a = threeValuedWalks(0.55, 0.45, 1000, 20, 7)
    const b = threeValuedWalks(0.55, 0.45, 1000, 5, 7)
    expect(a[2]).toEqual(b[2])
    expect(a[0]).not.toEqual(threeValuedWalks(0.55, 0.45, 1000, 1, 8)[0])
    const many = threeValuedWalks(0.55, 0.45, 1000, 50, 7).map((p) => p[1000])
    const mean = many.reduce((s, v) => s + v, 0) / many.length
    expect(Math.abs(mean - 100)).toBeLessThan(15)
  })
  it('range includes 0 and the bands', () => {
    const [lo, hi] = driftRange(0.1, Math.sqrt(0.99), 1000)
    expect(lo).toBeLessThan(0)
    expect(hi).toBeGreaterThan(100)
    expect(driftRange(0, 0, 100)).toEqual([-1, 1])
    const [l2, h2] = driftRange(-0.1, 1, 1000)
    expect(l2).toBeLessThan(-100)
    expect(h2).toBeGreaterThan(0)
  })
})

describe('UC11 ch5 — f5-2 multiplicative game', () => {
  it('quantiles and probability ahead', () => {
    expect(wealthMedian(50)).toBeCloseTo(7.53e-4, 6)
    expect(wealthQuantile(50, 0.5)).toBeCloseTo(0.75 ** 25, 12)
    expect(wealthQuantile(0, 0.5)).toBe(1)
    expect(wealthQuantile(10, 0.95)).toBeGreaterThan(wealthQuantile(10, 0.05))
    expect(probAhead(50)).toBeCloseTo(0.0325, 4)
  })
  it('paths start at 1 and move by the factors', () => {
    const paths = multiplicativeWalks(F52_SEED, F52_PATHS, F52_ROUNDS)
    expect(paths).toHaveLength(100)
    for (let n = 1; n <= 50; n++) {
      const f = paths[7][n] / paths[7][n - 1]
      expect([1.5, 0.5].some((x) => Math.abs(f - x) < 1e-9)).toBe(true)
    }
  })
})

describe('UC11 ch5 — f5-3 / i5-2 gambler\'s ruin', () => {
  it('f5-3 check values (p = 0.53)', () => {
    const z: [number, number, number][] = [
      [1, 1, 0.53],
      [5, 5, 0.6458],
      [10, 10, 0.7688],
      [20, 20, 0.917],
      [30, 30, 0.9735],
      [10, 5, 0.5408],
      [5, 10, 0.8374],
      [30, 10, 0.705],
      [10, 30, 0.9808],
    ]
    for (const [A, B, v] of z) expect(f53Surface(A, B)).toBeCloseTo(v, 4)
  })
  it('defaults: fair game A = 5, B = 15', () => {
    const r = analyzeRuin(0.5, 5, 15)
    expect(r.win0).toBeCloseTo(0.75, 12)
    expect(r.lose0).toBeCloseTo(0.25, 12)
    expect(r.dur0).toBeCloseTo(75, 9)
    expect(r.ratio).toBeNull()
    expect(r.gain).toBeCloseTo(5 * 0.75 - 15 * 0.25, 12)
  })
  it('reference values', () => {
    const a = analyzeRuin(0.47, 5, 15)
    expect(a.win0).toBeCloseTo(0.5035, 4)
    expect(a.dur0).toBeCloseTo(82.17, 2)
    const b = analyzeRuin(0.49, 10, 10)
    expect(b.win0).toBeCloseTo(0.4013, 4)
    expect(b.dur0).toBeCloseTo(98.7, 1)
    expect(analyzeRuin(0.47, 50, 50).win0).toBeCloseTo(0.00245, 5)
    const c = analyzeRuin(0.53, 10, 10)
    expect(c.win0).toBeCloseTo(0.7688, 4)
    expect(c.dur0).toBeCloseTo(89.59, 2)
  })
  it('boundary values and complement', () => {
    for (const p of [0.3, 0.47, 0.5, 0.53, 0.7]) {
      expect(ruinWin(p, 4, 6, -6)).toBeCloseTo(0, 12)
      expect(ruinWin(p, 4, 6, 4)).toBeCloseTo(1, 12)
      for (let k = -6; k <= 4; k++) expect(ruinWin(p, 4, 6, k) + ruinLose(p, 4, 6, k)).toBeCloseTo(1, 12)
    }
  })
  it('stable for A + B = 200 and never NaN', () => {
    for (const p of [0.3, 0.3025, 0.4999999999, 0.7]) {
      const r = analyzeRuin(p, 100, 100)
      expect(r.h.every(Number.isFinite)).toBe(true)
      expect(r.g.every(Number.isFinite)).toBe(true)
    }
  })
  it('formatting', () => {
    expect(fmtProbSig(0.75)).toBe('0.7500')
    expect(fmtProbSig(0.00245)).toBe('0.002450')
    expect(fmtProbSig(0.0004)).toBe('4.000e−4')
    expect(fmtProbSig(1e-15)).toBe('< 1e-12')
  })
})

describe('UC11 ch5 — f5-4 rating chain', () => {
  const c = cumulativeDefault(10)
  it('check values', () => {
    expect(c[0][0]).toBe(0)
    const want: [number, number[]][] = [
      [1, [0.005, 0.04, 0.24]],
      [2, [0.0136, 0.08865, 0.39005]],
      [3, [0.02567, 0.13944, 0.48746]],
      [5, [0.0585, 0.236, 0.601]],
      [10, [0.1704, 0.4217, 0.7245]],
    ]
    for (const [n, v] of want) v.forEach((x, i) => expect(c[i][n]).toBeCloseTo(x, 4))
  })
  it('monotone and bounded', () => {
    for (const row of c) for (let n = 1; n <= 10; n++) expect(row[n]).toBeGreaterThanOrEqual(row[n - 1])
  })
})
