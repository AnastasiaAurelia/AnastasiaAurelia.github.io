import { describe, expect, it } from 'vitest'
import {
  F41_COUNTS,
  F43_MEAN,
  F43_MEAN_SQ,
  F43_SQ_MEAN,
  F43_VAR,
  F45_MEAN_X,
  F45_MEAN_Y,
  F45_X,
  I41_DEFAULT,
  axisTop,
  binCoupons,
  binomMass,
  conditionalY,
  couponApprox,
  couponBinWidth,
  couponMean,
  geomK,
  geomMass,
  harmonic,
  joint,
  leverArms,
  marginalX,
  marginalY,
  meanYGivenX,
  minCount,
  minDie,
  pmfAt,
  pmfMoments,
  pmfSeries,
  poisMass,
  poissonOverlay,
  simulateCoupons,
  stageMeans,
  topMasses,
  uniMass,
} from '../uc02/math-ch04'

/** Check values are the chapter's Python verification (exact fractions, scipy-style PMFs). */
describe('UC02 ch4 — f4-1 minimum of two dice', () => {
  it('pieces 7, 5, 3, 1 of 16', () => {
    expect(F41_COUNTS).toEqual([7, 5, 3, 1])
    let n = 0
    for (let f = 1; f <= 4; f++) for (let s = 1; s <= 4; s++) if (minDie(f, s) === 2) n++
    expect(n).toBe(minCount(2))
    expect(F41_COUNTS.reduce((a, b) => a + b, 0)).toBe(16)
  })
})

describe('UC02 ch4 — standard PMFs (f4-2, i4-1)', () => {
  it('binomial, Poisson, geometric, uniform values', () => {
    expect(binomMass(10, 0.2, 2)).toBeCloseTo(0.301989888, 9)
    expect(binomMass(100, 0.03, 2)).toBeCloseTo(0.2251529629, 9)
    expect(poisMass(3, 2)).toBeCloseTo(0.2240418077, 9)
    expect(poisMass(2, 2)).toBeCloseTo(0.2706705665, 9)
    expect(geomMass(0.25, 4)).toBeCloseTo(0.75 ** 3 * 0.25, 12)
    expect(uniMass(1, 6, 3)).toBeCloseTo(1 / 6, 12)
    expect(uniMass(1, 6, 7)).toBe(0)
    expect(binomMass(10, 0.2, 11)).toBe(0)
  })
  it('defaults: mean 2, variance 1.6, sd 1.2649, P(X = 2) = 0.3020', () => {
    const m = pmfMoments(I41_DEFAULT)
    expect(m.mean).toBeCloseTo(2, 12)
    expect(m.variance).toBeCloseTo(1.6, 12)
    expect(Math.sqrt(m.variance)).toBeCloseTo(1.2649, 4)
    expect(pmfAt(I41_DEFAULT, 2)).toBeCloseTo(0.302, 3)
  })
  it('overlay: Poisson P(X = 2) = 0.2707 and the largest gap (Python: 0.031319)', () => {
    const s = pmfSeries(I41_DEFAULT)
    const o = poissonOverlay(10, 0.2, s.ks)!
    expect(poisMass(o.lambda, 2)).toBeCloseTo(0.2707, 4)
    expect(o.maxGap).toBeCloseTo(0.0313193215, 8)
  })
  it('overlay is off for np > 30; the gap shrinks for n = 400, p = 0.025', () => {
    expect(poissonOverlay(400, 0.1, [0])).toBeNull()
    const a = poissonOverlay(20, 0.5, [0])!.maxGap
    const b = poissonOverlay(400, 0.025, [0])!.maxGap
    expect(a).toBeCloseTo(0.05108702, 7)
    expect(b).toBeCloseTo(0.00159315, 7)
    expect(b).toBeLessThan(a / 10)
  })
  it('moments of every family, masses sum to the displayed coverage', () => {
    expect(pmfMoments({ ...I41_DEFAULT, family: 'geometric', p: 0.25 })).toEqual({ mean: 4, variance: 12 })
    expect(pmfMoments({ ...I41_DEFAULT, family: 'poisson', lambda: 3.5 })).toEqual({ mean: 3.5, variance: 3.5 })
    const u = pmfMoments({ ...I41_DEFAULT, family: 'uniform', a: 1, b: 6 })
    expect(u.mean).toBe(3.5)
    expect(u.variance).toBeCloseTo(35 / 12, 12)
    for (const fam of ['binomial', 'geometric', 'poisson', 'uniform'] as const) {
      const s = pmfSeries({ ...I41_DEFAULT, family: fam, p: 0.25 })
      expect(s.coverage).toBeGreaterThan(0.998)
      expect(s.mass.every((v) => Number.isFinite(v) && v >= 0)).toBe(true)
    }
  })
  it('geometric range: 99.9 %, capped at 60, tiny for p = 0.99', () => {
    expect(geomK(0.25)).toBe(25)
    expect(geomK(0.01)).toBe(60)
    expect(geomK(0.99)).toBe(2)
    const s = pmfSeries({ ...I41_DEFAULT, family: 'geometric', p: 0.01 })
    expect(s.trimmed).toBe(true)
    expect(s.ks.length).toBe(60)
  })
  it('large binomials stay finite and the far tail is trimmed', () => {
    const s = pmfSeries({ ...I41_DEFAULT, n: 400, p: 0.025 })
    expect(s.ks[s.ks.length - 1]).toBeLessThan(400)
    expect(s.coverage).toBeGreaterThan(1 - 2e-6)
    expect(pmfSeries({ ...I41_DEFAULT, n: 400, p: 0.99 }).mass.every(Number.isFinite)).toBe(true)
  })
  it('axis top rounds up to the next 0.05; top three masses', () => {
    expect(axisTop([0.302, 0.1])).toBeCloseTo(0.35, 12)
    expect(axisTop([0.3])).toBeCloseTo(0.35, 12)
    expect(axisTop([0.2999])).toBeCloseTo(0.3, 12)
    const t = topMasses([0, 1, 2, 3], [0.1, 0.4, 0.4, 0.1])
    expect(t.map((x) => x.k)).toEqual([1, 2, 0])
  })
})

describe('UC02 ch4 — f4-3 balance point', () => {
  it('lever arms and the variance gap', () => {
    const a = leverArms()
    expect(a[0]).toBeCloseTo(-0.3828125, 7)
    expect(a[1]).toBeCloseTo(0.0390625, 7)
    expect(a[2]).toBeCloseTo(0.2109375, 7)
    expect(a[3]).toBeCloseTo(0.1328125, 7)
    expect(a.reduce((s, v) => s + v, 0)).toBeCloseTo(0, 12)
    expect(F43_SQ_MEAN - F43_MEAN_SQ).toBeCloseTo(F43_VAR, 12)
    expect(F43_VAR).toBeCloseTo(0.859375, 10)
    expect(F43_MEAN).toBe(1.875)
    expect(F43_MEAN_SQ).toBeCloseTo(3.515625, 10)
  })
})

describe('UC02 ch4 — f4-4 joint PMF', () => {
  it('marginals, conditional PMF, mean and the failed product', () => {
    expect([1, 2, 3].map((y) => Math.round(marginalY(y) * 20))).toEqual([10, 6, 4])
    expect([1, 2, 3].map((x) => Math.round(marginalX(x) * 20))).toEqual([6, 6, 8])
    expect([1, 2, 3].map((y) => conditionalY(3, y))).toEqual([5 / 8, 2 / 8, 1 / 8])
    expect(meanYGivenX(3)).toBeCloseTo(1.5, 12)
    expect(joint(1, 2)).toBeCloseTo(1 / 20, 12)
    expect(marginalX(1) * marginalY(2)).toBeCloseTo(9 / 100, 12)
    let total = 0
    for (let x = 1; x <= 3; x++) for (let y = 1; y <= 3; y++) total += joint(x, y)
    expect(total).toBeCloseTo(1, 12)
  })
})

describe('UC02 ch4 — i4-2 coupon collector', () => {
  it('K = 6 reference values (Python: 14.70, 10.75, 14.21)', () => {
    expect(harmonic(6)).toBeCloseTo(2.45, 12)
    expect(couponMean(6)).toBeCloseTo(14.7, 10)
    const a = couponApprox(6)
    expect(a.klnk).toBeCloseTo(10.7505568, 6)
    expect(a.withGamma).toBeCloseTo(14.2138510, 6)
    expect(stageMeans(6).map((v) => Number(v.toFixed(2)))).toEqual([1, 1.2, 1.5, 2, 3, 6])
  })
  it('K = 2, K = 12 and K = 50', () => {
    expect(couponMean(2)).toBe(3)
    expect(stageMeans(2)).toEqual([1, 2])
    expect(couponMean(12)).toBeCloseTo(37.2385281, 6)
    expect(couponMean(50)).toBeCloseTo(224.9602669, 6)
    expect(stageMeans(50).reduce((s, v) => s + v, 0)).toBeCloseTo(couponMean(50), 9)
  })
  it('bin width: 1 up to K = 12, then ceil(K/6)', () => {
    expect(couponBinWidth(12)).toBe(1)
    expect(couponBinWidth(13)).toBe(3)
    expect(couponBinWidth(50)).toBe(9)
  })
  it('simulation is seeded and within 3 standard errors of the exact mean', () => {
    const a = simulateCoupons(6, 2000, 7)!
    const b = simulateCoupons(6, 2000, 7)!
    expect(a.mean).toBe(b.mean)
    expect(Math.abs(a.mean - 14.7)).toBeLessThan(3 * a.se)
    expect(a.counts.reduce((s, c) => s + c, 0)).toBe(2000)
    expect(a.counts.slice(0, 6).every((c) => !c)).toBe(true)
    const bins = binCoupons(a.counts, 6, 1)
    expect(bins.reduce((s, x) => s + x.count, 0)).toBe(2000)
    const wide = binCoupons(simulateCoupons(30, 500, 3)!.counts, 30, couponBinWidth(30))
    expect(wide.reduce((s, x) => s + x.count, 0)).toBe(500)
  })
  it('refuses N·K above 2,000,000 draws', () => {
    expect(simulateCoupons(50, 50000, 7)).toBeNull()
    expect(simulateCoupons(2, 100, 7)!.mean).toBeGreaterThanOrEqual(2)
  })
})

describe('UC02 ch4 — f4-5 random student versus random bus', () => {
  it('E[X] = 2907/74 = 39.28 exceeds E[Y] = 37', () => {
    expect(F45_X.reduce((s, v) => s + v, 0)).toBeCloseTo(1, 12)
    expect(F45_X[0]).toBeCloseTo(0.1689, 4)
    expect(F45_X[3]).toBeCloseTo(0.3378, 4)
    expect(F45_MEAN_X).toBeCloseTo(39.2837838, 6)
    expect([25, 33, 40, 50].reduce((s, v, i) => s + v * F45_X[i], 0)).toBeCloseTo(F45_MEAN_X, 10)
    expect(F45_MEAN_Y).toBe(37)
  })
})
