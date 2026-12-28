import { describe, expect, it } from 'vitest'
import {
  F92_MEAN,
  F92_PROJ,
  F92_RESID,
  F92_Z,
  F93_P1,
  F93_P2,
  F93_Q,
  chi2Crit,
  coinTests,
  compareT,
  decision,
  dot3,
  eigenSym2,
  euclid,
  fmtP3,
  gaussUpper,
  helmert,
  logLik,
  lrtLevel,
  normSq3,
  parabola,
  planePoint,
  waldBoundary,
  waldEllipse,
  waldLevel,
  waldStat,
  F93_HAT,
  F93_I,
  F93_N,
} from '../uc03/math-ch09'

const near = (a: number, b: number, d = 4) => expect(Math.abs(a - b)).toBeLessThan(0.5 * 10 ** -d)

describe('UC03 ch09 math — parity with the chapter checks', () => {
  it('f9-1 chi-square 95% quantiles', () => {
    const q = [3.841, 5.991, 7.815, 11.07, 18.307]
    ;[1, 2, 3, 5, 10].forEach((d, i) => near(chi2Crit(d), q[i], 3))
  })
  it('f9-2 projection, residual and Helmert coordinates', () => {
    expect(F92_MEAN).toBe(4)
    expect(F92_PROJ).toEqual([4, 4, 4])
    expect(F92_RESID).toEqual([-3, 0, 3])
    expect(normSq3(F92_PROJ)).toBe(48)
    expect(normSq3(F92_RESID)).toBe(18)
    expect(normSq3(F92_Z)).toBe(66)
    expect(dot3(F92_RESID, [1, 1, 1])).toBe(0)
    const w = helmert(F92_Z)
    near(w[0], 6.928, 3)
    near(w[1], -2.121, 3)
    near(w[2], -3.674, 3)
    expect(w.reduce((s, v) => s + v * v, 0)).toBeCloseTo(66, 9)
    const p = planePoint(3, -2)
    expect(p[0] + p[1] + p[2]).toBeCloseTo(0, 12)
  })
  it('i9-1 default and the SciPy check values', () => {
    const r = compareT(7, 0.05)
    near(r.qt, 2.3646, 4)
    near(r.qz, 1.96, 4)
    near(r.naive, 0.0908, 4)
    near(r.ratio, 1.82, 2)
    near(r.variance as number, 1.4, 3)
    const rows: [number, number, number, number][] = [
      [1, 12.7062, 0.3003, 0.05],
      [2, 4.3027, 0.1891, 0.05],
      [30, 2.0423, 0.0593, 0.05],
      [50, 2.0086, 0.0556, 0.05],
      [7, 3.4995, 0.0367, 0.01],
      [7, 1.8946, 0.144, 0.1],
    ]
    for (const [d, qt, lv, a] of rows) {
      const c = compareT(d, a)
      near(c.qt, qt, 4)
      near(c.naive, lv, 4)
    }
    near(compareT(7, 0.01).qz, 2.5758, 4)
    near(compareT(7, 0.1).qz, 1.6449, 4)
    near(compareT(1, 0.01).qt, 63.6567, 3)
    expect(compareT(1, 0.05).variance).toBeNull()
    expect(compareT(2, 0.05).variance).toBeNull()
    near(compareT(100, 0.05).variance as number, 100 / 98, 9)
    near(gaussUpper(0.05), 1.959963984540054, 9)
    for (const d of [1, 2, 5, 100]) for (const a of [0.1, 0.05, 0.01]) {
      const c = compareT(d, a)
      expect(c.qt).toBeGreaterThan(c.qz)
      expect(c.naive).toBeGreaterThan(a)
    }
  })
  it('f9-3 ellipse, axes and the two points', () => {
    const e = eigenSym2(F93_I)
    near(e.values[0], 2.53, 3)
    near(e.values[1], 0.47, 3)
    near(e.vectors[0][0], 0.862, 3)
    near(e.vectors[0][1], 0.507, 3)
    near(e.vectors[1][0], 0.507, 3)
    near(e.vectors[1][1], -0.862, 3)
    near(F93_Q, 5.991, 3)
    const w = waldEllipse()
    near(w.semi[0], 0.218, 3)
    near(w.semi[1], 0.505, 3)
    near(euclid(F93_P1), 0.3, 3)
    near(euclid(F93_P2), 0.403, 3)
    near(waldStat(F93_P1), 11.4, 2)
    near(waldStat(F93_P2), 3.82, 2)
    expect(waldStat(F93_P1)).toBeGreaterThan(F93_Q)
    expect(waldStat(F93_P2)).toBeLessThan(F93_Q)
    expect(F93_N).toBe(50)
    for (const p of waldBoundary()) near(waldStat(p, F93_N, F93_HAT, F93_I), F93_Q, 9)
  })
  it('f9-4 true levels of the chi-square-calibrated tests', () => {
    const rows: [number, number, number][] = [
      [3, 0.15, 0.251],
      [4, 0.115, 0.188],
      [5, 0.098, 0.154],
      [10, 0.07, 0.096],
      [20, 0.059, 0.071],
      [30, 0.056, 0.064],
      [50, 0.054, 0.058],
      [100, 0.052, 0.054],
    ]
    for (const [n, lrt, wald] of rows) {
      near(lrtLevel(n), lrt, 3)
      near(waldLevel(n), wald, 3)
    }
    near(lrtLevel(3), 0.15023658064804796, 9)
    near(waldLevel(3), 0.25066894382052646, 9)
    for (let n = 3; n <= 100; n++) {
      expect(waldLevel(n)).toBeGreaterThan(lrtLevel(n))
      expect(lrtLevel(n)).toBeGreaterThan(0.05)
    }
  })
  it('i9-2 coin statistics at the defaults and the boundary', () => {
    const t = coinTests(50, 32, 0.5)
    near(t.hat, 0.64, 9)
    near(t.lMax, -0.6534181947937018, 12)
    near(t.lNull, -0.6931471805599453, 12)
    near(t.tLR, 3.9728985766243508, 9)
    near(t.tW as number, 4.253472222222222, 9)
    near(t.tS, 3.92, 9)
    near(t.pLR, 0.0462, 4)
    near(t.pW as number, 0.0392, 4)
    near(t.pS, 0.0477, 4)
    near(t.qNull as number, -0.695952917015924, 9)
    near((t.tW as number) / t.tLR, 1.07, 2)
    expect([decision(t.pLR), decision(t.pW), decision(t.pS)]).toEqual(['reject', 'reject', 'reject'])
    const hi = coinTests(50, 45, 0.5)
    near(hi.tW as number, 88.89, 2)
    near(hi.tLR, 36.81, 2)
    const zero = coinTests(50, 0, 0.5)
    near(zero.tLR, 69.31, 2)
    expect(zero.tW).toBeNull()
    expect(zero.pW).toBeNull()
    expect(decision(zero.pW)).toBe('-')
    expect(Number.isFinite(zero.tS)).toBe(true)
    expect(parabola(0, 0.5)).toBeNull()
    near(logLik(0, 0.3), Math.log(0.7), 12)
    near(logLik(1, 0.3), Math.log(0.3), 12)
    const full = coinTests(50, 50, 0.95)
    expect(Number.isFinite(full.tLR)).toBe(true)
    expect(fmtP3(0.0004)).toBe('< 0.001')
    expect(fmtP3(0.046)).toBe('0.046')
    expect(fmtP3(null)).toBe('—')
    // the likelihood ratio equals Wald when the likelihood is nearly quadratic
    const quad = coinTests(500, 250, 0.51)
    expect(Math.abs((quad.tW as number) / quad.tLR - 1)).toBeLessThan(0.01)
  })
})
