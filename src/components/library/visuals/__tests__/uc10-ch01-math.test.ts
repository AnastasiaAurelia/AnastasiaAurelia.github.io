import { describe, expect, it } from 'vitest'
import { DIVERGE_LIMIT, F12_SERIES, F13, I11_DEFAULT, I12_DEFAULT, delayReadouts, f13Curve, gapSeries, halfRange, tug, tugEquilibrium } from '../uc10/math-ch01'

const near = (a: number[], b: number[]) => {
  expect(a.length).toBe(b.length)
  a.forEach((v, i) => expect(v).toBeCloseTo(b[i], 10))
}

describe('UC10 ch01 math', () => {
  it('f1-2 series match the chapter recurrence', () => {
    const [a, b, c, d] = F12_SERIES.map((s) => gapSeries(s.k, s.d, 10, 16).e)
    near(a.slice(0, 7), [10, 5, 2.5, 1.25, 0.625, 0.3125, 0.15625])
    near(b.slice(0, 11), [10, 8, 6, 4.4, 3.2, 2.32, 1.68, 1.216, 0.88, 0.6368, 0.4608])
    near(c.slice(0, 13), [10, 5, 0, -2.5, -2.5, -1.25, 0, 0.625, 0.625, 0.3125, 0, -0.15625, -0.15625])
    near(d.slice(0, 9), [10, -2, -14, -11.6, 5.2, 19.12, 12.88, -10.064, -25.52])
  })
  it('i1-1 default readouts', () => {
    const { k, d, E0 } = I11_DEFAULT
    const run = gapSeries(k, d, E0, 40)
    const r = delayReadouts(k, d, E0, run)
    expect(r.overshoot).toBeCloseTo(2.5, 12)
    expect(r.overshootPct).toBeCloseTo(25, 12)
    expect(r.settle).toBe(9)
    expect(r.period).toBeCloseTo(8, 10)
    expect(r.factor).toBeCloseTo(Math.SQRT1_2, 12)
    expect(r.kind).toBe('complex')
    expect(r.signChanges).toBeGreaterThan(3)
  })
  it('k = 1, d = 1: the swing neither grows nor decays (period 6, factor 1)', () => {
    const r = delayReadouts(1, 1, 10, gapSeries(1, 1, 10, 40))
    expect(r.period).toBeCloseTo(6, 10)
    expect(r.factor).toBe(1)
    expect(Math.max(...gapSeries(1, 1, 10, 40).e.map(Math.abs))).toBeCloseTo(10, 10)
  })
  it('edge cases: real roots, d = 0, d >= 2, divergence stops the run', () => {
    expect(delayReadouts(0.2, 1, 10, gapSeries(0.2, 1, 10, 40)).kind).toBe('real')
    expect(delayReadouts(0.2, 1, 10, gapSeries(0.2, 1, 10, 40)).period).toBeNull()
    expect(delayReadouts(0.5, 0, 10, gapSeries(0.5, 0, 10, 40)).kind).toBe('none')
    expect(delayReadouts(0.5, 2, 10, gapSeries(0.5, 2, 10, 40)).kind).toBe('other')
    const big = gapSeries(2.5, 1, 20, 40)
    expect(big.divergedAt).not.toBeNull()
    expect(Math.abs(big.e[big.e.length - 1])).toBeGreaterThan(DIVERGE_LIMIT)
    expect(big.e.every(Number.isFinite)).toBe(true)
    expect(delayReadouts(2.5, 1, 20, big).settle).toBeNull()
    expect(halfRange([1, -2])).toBe(12)
    expect(halfRange([30, -2])).toBe(32)
  })
  it('f1-3 marked points', () => {
    expect(f13Curve(1, 3)).toBeCloseTo(35, 12)
    expect(f13Curve(2, 3)).toBeCloseTo(44, 12)
    expect(f13Curve(3, 3)).toBeCloseTo(50, 12)
    expect(f13Curve(1, 9)).toBeCloseTo(26, 12)
    expect(f13Curve(0, 3)).toBe(F13.gB)
    expect(f13Curve(1e6, 3)).toBeLessThan(80)
  })
  it('i1-2 defaults and edge cases', () => {
    const r = tug(I12_DEFAULT)
    expect(r.xStar).toBeCloseTo(35, 12)
    expect(r.K).toBe(4)
    expect(r.halfTime!).toBeCloseTo(0.17328679513998632, 12)
    expect(r.gapA).toBeCloseTo(45, 12)
    expect(r.pushA).toBeCloseTo(45, 12)
    expect(r.pushB).toBeCloseTo(-45, 12)
    expect(r.coverage!).toBeCloseTo(0.25, 12)
    expect(r.x(0)).toBeCloseTo(20, 12)
    expect(r.x(1e3)).toBeCloseTo(35, 10)
    const idle = tug({ ...I12_DEFAULT, kA: 0, kB: 0 })
    expect(idle.idle).toBe(true)
    expect(idle.x(2)).toBe(20)
    expect(tugEquilibrium(0, 0, 80, 20)).toBeNull()
    expect(tug({ ...I12_DEFAULT, x0: 80 }).coverage).toBeNull()
  })
})
