import { describe, expect, it } from 'vitest'
import {
  binomialStaircase,
  binomialWithin196,
  chebyshev,
  cltApprox,
  exactDeviation,
  expSupGap,
  expWithin196,
  expZCdf,
  expZDensity,
  fmtBound,
  fractionOutside,
  hoeffding,
  imageDensity,
  linearImageDensity,
  plotKs,
  runningAverage,
  simulatePaths,
  staircaseGap,
} from '../uc03/math-ch02'

describe('UC03 ch02 math — parity with the chapter checks', () => {
  it('i2-1 defaults at n = 400, p = 0.5, ε = 0.05', () => {
    expect(exactDeviation(400, 0.5, 0.05)).toBeCloseTo(0.051, 4)
    expect(chebyshev(400, 0.5, 0.05)).toBeCloseTo(0.25, 4)
    expect(hoeffding(400, 0.05)).toBeCloseTo(0.2707, 4)
    expect(cltApprox(400, 0.5, 0.05)).toBeCloseTo(0.0455, 4)
  })
  it('f2-3 table points (n = 124, p = 0.5)', () => {
    const cases: [number, number, number, number, number][] = [
      [0.05, 0.806, 1.076, 0.2655, 0.2429],
      [0.1, 0.202, 0.1675, 0.0259, 0.0244],
      [0.15, 0.0896, 0.00755, 0.000836, 0.00082],
      [0.2, 0.0504, 0.0000984, 0.0000084, 0.0000083],
    ]
    for (const [e, cheb, hoef, clt, ex] of cases) {
      expect(chebyshev(124, 0.5, e)).toBeCloseTo(cheb, 3)
      expect(Math.abs(hoeffding(124, e) - hoef) / hoef).toBeLessThan(0.005)
      // chapter values are rounded to 3 significant figures: compare with a relative tolerance
      expect(Math.abs(cltApprox(124, 0.5, e) - clt) / clt).toBeLessThan(0.005)
      expect(Math.abs(exactDeviation(124, 0.5, e) - ex) / ex).toBeLessThan(0.02)
    }
  })
  it('bounds above 1 are flagged, never NaN', () => {
    expect(fmtBound(1.076).vacuous).toBe(true)
    expect(fmtBound(NaN).text).toBe('—')
    expect(fmtBound(0.2).vacuous).toBe(false)
  })
  it('f2-2: largest staircase gaps 0.2339, 0.0888, 0.0284', () => {
    expect(staircaseGap(binomialStaircase(3, 0.3)).gap).toBeCloseTo(0.2339, 4)
    expect(staircaseGap(binomialStaircase(30, 0.3)).gap).toBeCloseTo(0.0888, 4)
    expect(staircaseGap(binomialStaircase(300, 0.3)).gap).toBeCloseTo(0.0284, 4)
  })
  it('i2-2: P(|Z_n| ≤ 1.96) and exponential gaps', () => {
    expect(binomialWithin196(binomialStaircase(30, 0.3))).toBeCloseTo(0.9298, 4)
    expect(expWithin196(30)).toBeCloseTo(0.9519, 4)
    expect(expSupGap(30)).toBeCloseTo(0.0243, 4)
    expect(expSupGap(5)).toBeCloseTo(0.0596, 4)
    expect(Number.isFinite(expSupGap(1))).toBe(true)
    expect(expZCdf(1, -1)).toBeCloseTo(0, 12)
    expect(expZCdf(1, 0)).toBeCloseTo(1 - Math.exp(-1), 12)
  })
  it('exponential density integrates to one (n = 1 and n = 30)', () => {
    for (const n of [1, 30]) {
      let s = 0
      const h = 0.001
      for (let x = -6; x < 40; x += h) s += expZDensity(n, x) * h
      expect(s).toBeCloseTo(1, 2)
    }
  })
  it('f2-4: delta-method densities', () => {
    expect(imageDensity(0)).toBe(0)
    expect(linearImageDensity(0.25)).toBeCloseTo(1 / (0.03125 * Math.sqrt(2 * Math.PI)), 6)
    let s = 0
    for (let y = 0.1; y < 0.5; y += 0.0001) s += imageDensity(y) * 0.0001
    expect(s).toBeCloseTo(1, 3)
  })
  it('paths: seeded, extendable and consistent', () => {
    const a = simulatePaths(0.5, 20, 2000, 1)
    const b = simulatePaths(0.5, 30, 2000, 1)
    for (let i = 0; i < 20; i++) expect(runningAverage(a, i, 2000)).toBe(runningAverage(b, i, 2000))
    expect(runningAverage(a, 0, 1) === 0 || runningAverage(a, 0, 1) === 1).toBe(true)
    const one = simulatePaths(0.5, 1, 100, 1)
    expect([0, 1]).toContain(fractionOutside(one, 0.5, 50, 0.01))
    const many = simulatePaths(0.5, 200, 5000, 1)
    expect(fractionOutside(many, 0.5, 5000, 0.05)).toBeLessThan(0.01)
    const ks = plotKs(2000)
    expect(ks[0]).toBe(1)
    expect(ks[ks.length - 1]).toBe(2000)
    expect(plotKs(100).every((k) => k >= 1 && k <= 100)).toBe(true)
  })
})
