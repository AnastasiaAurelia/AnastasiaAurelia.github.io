import { describe, expect, it } from 'vitest'
import {
  F101_DATA,
  F101_EXTRA,
  F101_N,
  F102_DATA,
  F104_X,
  F104_Y,
  QQ_Y,
  bary,
  binom2,
  binomMle,
  bridgePath,
  cdf10,
  defaultThreshold,
  densityHist,
  drawSample,
  exceed,
  exitX,
  fmtFrac,
  ksCdf,
  ksQuantile95,
  ksReplicate,
  ksStat,
  ksTwoSample,
  permutationCount,
  pearson,
  qqCurve,
  qqLine,
  quantile95,
  simSeed,
  staircase,
} from '../uc03/math-ch10'

describe('UC03 ch10 — f10-1 simplex geometry', () => {
  it('maps vertices and the binomial curve into the triangle', () => {
    expect(bary([1, 0, 0])).toEqual([0, 0])
    expect(bary([0, 0, 1])).toEqual([1, 0])
    const top = bary([0, 1, 0])
    expect(top[0]).toBeCloseTo(0.5, 12)
    expect(top[1]).toBeCloseTo(0.8660254, 6)
    const apex = bary(binom2(0.5))
    expect(apex[0]).toBeCloseTo(0.5, 12)
    expect(apex[1]).toBeCloseTo(0.4330127, 6)
  })
  it('data point, MLE, fitted point and Pearson statistic', () => {
    const d = bary(F101_DATA)
    expect(d[0]).toBeCloseTo(0.55, 12)
    expect(d[1]).toBeCloseTo(0.2598076, 6)
    const th = binomMle(F101_DATA)
    expect(th).toBeCloseTo(0.55, 12)
    const fit = binom2(th)
    expect(fit[0]).toBeCloseTo(0.2025, 12)
    expect(fit[1]).toBeCloseTo(0.495, 12)
    expect(fit[2]).toBeCloseTo(0.3025, 12)
    const b = bary(fit)
    expect(b[0]).toBeCloseTo(0.55, 12)
    expect(b[1]).toBeCloseTo(0.4286826, 6)
    expect(pearson(F101_DATA, fit, F101_N)).toBeCloseTo(15.52, 2)
    expect(bary(F101_EXTRA)).toEqual([0.5, 0])
  })
})

describe('UC03 ch10 — KS statistic (f10-2, i10-1 default)', () => {
  it('Worked example 10.4: gap 0.295 at 0.58, √8 · 0.295 = 0.834', () => {
    const r = ksStat(F102_DATA, (t) => cdf10('unif', t))
    expect(r.d).toBeCloseTo(0.295, 12)
    expect(r.at).toBe(0.58)
    expect(r.side).toBe('upper')
    expect(r.index).toBe(7)
    expect(Math.sqrt(8) * r.d).toBeCloseTo(0.834, 3)
  })
  it('a tied pair is one jump of size 2/n', () => {
    const r = ksStat([0.2, 0.2, 0.9], (t) => t)
    expect(r.d).toBeCloseTo(2 / 3 - 0.2, 12)
  })
  it('staircase and bridge path are consistent', () => {
    const s = staircase([0.3, 0.6], 0, 1)
    expect(s[0]).toEqual([0, 0])
    expect(s[s.length - 1]).toEqual([1, 1])
    expect(s).toContainEqual([0.3, 0.5])
    const p = bridgePath([0.25, 0.75])
    expect(p[0]).toEqual([0, 0])
    expect(p[p.length - 1]).toEqual([1, 0])
    expect(p[2][1]).toBeCloseTo(Math.sqrt(2) * (0.5 - 0.25), 12)
  })
  it('samples are sorted, reproducible and in the support', () => {
    for (const d of ['unif', 'norm', 'exp'] as const) {
      const a = drawSample(d, 50, 3)
      expect(a).toEqual(drawSample(d, 50, 3))
      expect(a).not.toEqual(drawSample(d, 50, 4))
      expect([...a].sort((x, y) => x - y)).toEqual(a)
      expect(a.every(Number.isFinite)).toBe(true)
    }
    expect(drawSample('unif', 40, 1).every((v) => v > 0 && v < 1)).toBe(true)
    expect(drawSample('exp', 40, 1).every((v) => v > 0)).toBe(true)
  })
})

describe('UC03 ch10 — exact Kolmogorov distribution', () => {
  it('5 % critical values', () => {
    expect(ksQuantile95(8)).toBeCloseTo(0.454, 3)
    expect(ksQuantile95(10)).toBeCloseTo(0.409, 3)
    expect(defaultThreshold(10)).toBe(0.409)
    expect(ksQuantile95(5)).toBeCloseTo(0.563, 3)
    expect(ksQuantile95(20)).toBeCloseTo(0.294, 3)
  })
  it('cdf is monotone, 0 below 1/(2n) and 1 at 1; large n approaches 1.358/√n', () => {
    expect(ksCdf(10, 0.04)).toBe(0)
    expect(ksCdf(10, 1)).toBe(1)
    expect(ksCdf(10, 0.3)).toBeLessThan(ksCdf(10, 0.4))
    expect(ksCdf(10, 0.409)).toBeCloseTo(0.95, 2)
    // exact finite-n value at n = 400 is 1.3495; the asymptotic Kolmogorov quantile 1.358 is approached from below
    expect(Math.sqrt(400) * ksQuantile95(400)).toBeCloseTo(1.3495, 3)
    expect(Math.sqrt(400) * ksQuantile95(400)).toBeLessThan(1.358)
  })
})

describe('UC03 ch10 — i10-2 Lilliefors simulation', () => {
  it('n = 10, M = 10 000 reproduces the chapter numbers within Monte-Carlo error', () => {
    const n = 10
    const M = 10000
    const A = new Float64Array(M)
    const B = new Float64Array(M)
    ksReplicate(n, M, simSeed(n, M, 1), A, B, 0)
    const c = ksQuantile95(n)
    expect(exceed(A, c).frac).toBeGreaterThan(0.036)
    expect(exceed(A, c).frac).toBeLessThan(0.064)
    expect(exceed(B, c).frac).toBeLessThan(0.002)
    expect(quantile95(B)).toBeGreaterThan(0.25)
    expect(quantile95(B)).toBeLessThan(0.28)
    expect(Array.from(A).every((v) => v > 0 && v <= 1)).toBe(true)
    const h = densityHist(A, 1, 0.6)
    expect(h.dens.length).toBe(50)
    const area = h.dens.reduce((s, v) => s + v, 0) * (0.6 / 50)
    expect(area + h.beyond / M).toBeCloseTo(1, 10)
  })
  it('chunked replication equals a single run (same stream)', () => {
    const n = 6
    const A1 = new Float64Array(40)
    const B1 = new Float64Array(40)
    ksReplicate(n, 40, simSeed(n, 40, 2), A1, B1, 0)
    const A2 = new Float64Array(40)
    const B2 = new Float64Array(40)
    const rng = simSeed(n, 40, 2)
    ksReplicate(n, 15, rng, A2, B2, 0)
    ksReplicate(n, 25, rng, A2, B2, 15)
    expect(Array.from(A2)).toEqual(Array.from(A1))
    expect(Array.from(B2)).toEqual(Array.from(B1))
  })
  it('zero counts are worded, never 0', () => {
    expect(fmtFrac(0, 10000, 4)).toBe('< 0.0001')
    expect(fmtFrac(0, 2000, 3)).toBe('< 0.0005')
    expect(fmtFrac(500, 10000, 3)).toBe('0.050')
  })
})

describe('UC03 ch10 — f10-3 normal QQ curves', () => {
  it('values quoted in the spec', () => {
    expect(qqCurve.uniform(2)).toBeCloseTo(1.653, 3)
    expect(qqCurve.uniform(-2)).toBeCloseTo(-1.653, 3)
    expect(qqCurve.cauchy(2)).toBeCloseTo(13.97, 2)
    expect(qqCurve.cauchy(2.5)).toBeCloseTo(51.25, 2)
    expect(qqCurve.exponential(2)).toBeCloseTo(3.783, 3)
    expect(qqCurve.exponential(-2)).toBeCloseTo(0.023, 3)
    expect(qqCurve.laplace(2)).toBeCloseTo(2.185, 3)
    expect(qqCurve.laplace(-2)).toBeCloseTo(-2.185, 3)
    expect(qqCurve.gauss(1.3)).toBe(1.3)
    expect(qqLine.exponential(2)).toBe(3)
  })
  it('Cauchy leaves the ±15 box just after x = 2 and is symmetric; the others stay inside', () => {
    const x = exitX(qqCurve.cauchy, 15)
    expect(x).not.toBeNull()
    expect(x!).toBeGreaterThan(2)
    expect(x!).toBeLessThan(2.1)
    expect(qqCurve.cauchy(-x!)).toBeCloseTo(-15, 6)
    // Laplace only grazes the ±3 box in the far corners (3.10 at x = 2.5): clipped there, not rescaled
    expect(exitX(qqCurve.laplace, QQ_Y.laplace[1])).toBeCloseTo(2.448, 2)
    expect(exitX(qqCurve.uniform, QQ_Y.uniform[1])).toBeNull()
  })
})

describe('UC03 ch10 — f10-4 two-sample KS', () => {
  it('T = 19/30 at t = 5.0 with F = 5/6 and G = 1/5', () => {
    const r = ksTwoSample(F104_X, F104_Y)
    expect(r.num).toBe(19)
    expect(r.t).toBeCloseTo(19 / 30, 12)
    expect(r.at).toBe(5)
    expect(r.fAt).toBeCloseTo(5 / 6, 12)
    expect(r.gAt).toBeCloseTo(0.2, 12)
  })
  it('exact permutation p-value 82/462 and the 5 % rejection region T ≥ 4/5', () => {
    const p = permutationCount(F104_X, F104_Y, 19)
    expect(p.total).toBe(462)
    expect(p.atLeast).toBe(82)
    expect(82 / 462).toBeCloseTo(0.177, 3)
    expect(permutationCount(F104_X, F104_Y, 24).atLeast / 462).toBeLessThanOrEqual(0.05)
    // 22/462 = 0.0476 at T >= 4/5 (numerator 24); the next smaller attained numerator already exceeds 5 %
    expect(permutationCount(F104_X, F104_Y, 24).atLeast).toBe(22)
    expect(permutationCount(F104_X, F104_Y, 23).atLeast).toBe(22)
    expect(permutationCount(F104_X, F104_Y, 20).atLeast / 462).toBeGreaterThan(0.05)
  })
})
