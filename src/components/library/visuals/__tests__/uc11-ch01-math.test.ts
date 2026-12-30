import { describe, expect, it } from 'vitest'
import { analyzeShock, annualStaircase, balanceAnnual, balanceContinuous, balanceMonthly, bondPrice, bondPriceClosed, cashFlows, monthlyPoints, priceD1, priceD2, shockCurves } from '../uc11/math-ch01'

const close = (a: number, b: number, tol = 5e-5) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC11 ch1 — f1-1 compounding', () => {
  it('spec check values at t = 5 and t = 30', () => {
    close(balanceAnnual(5), 1.3382)
    close(balanceMonthly(5), 1.3489)
    close(balanceContinuous(5), 1.3499)
    close(balanceAnnual(30), 5.7435)
    close(balanceMonthly(30), 6.0226)
    close(balanceContinuous(30), 6.0496)
  })
  it('staircase is flat between year ends and jumps at integers', () => {
    const s = annualStaircase(30)
    expect(s[0]).toEqual([0, 1])
    expect(s[1][0]).toBe(1)
    expect(s[1][1]).toBe(1)
    expect(s[2]).toEqual([1, 1.06])
    close(s[s.length - 1][1], 5.7435)
    expect(monthlyPoints(30)).toHaveLength(361)
  })
})

describe('UC11 ch1 — f1-2 cash flows', () => {
  const cf = cashFlows(100, 5, 10, 0.05)
  it('present values and totals', () => {
    const pv = [4.7619, 4.5351, 4.3192, 4.1135, 3.9176, 3.7311, 3.5534, 3.3842, 3.223]
    pv.forEach((v, i) => close(cf.rows[i].pv, v))
    close(cf.rows[9].pv, 64.4609)
    close(cf.price, 100, 1e-9)
    close(cf.couponPv, 38.6087)
    close(cf.notionalPv, 61.3913)
  })
})

describe('UC11 ch1 — f1-3 price–yield', () => {
  const table: [number, number[]][] = [
    [0, [82.0348, 61.3913, 46.3193]],
    [3, [108.9826, 84.5565, 66.4496]],
    [6, [135.9303, 107.7217, 86.5798]],
    [9, [162.8781, 130.8869, 106.7101]],
  ]
  it.each(table)('coupon %d check values at 2%, 5%, 8%', (C, vals) => {
    ;[0.02, 0.05, 0.08].forEach((y, i) => close(bondPrice(C, 10, y), vals[i]))
  })
  it('y = 0 limit is nC + 100 and the sum equals the closed form', () => {
    expect(bondPrice(6, 10, 0)).toBe(160)
    expect(bondPriceClosed(6, 10, 0)).toBe(160)
    for (const y of [0.001, 0.03, 0.12]) expect(Math.abs(bondPrice(5, 10, y) - bondPriceClosed(5, 10, y))).toBeLessThan(1e-9)
  })
  it('par at yield = coupon and undefined at y ≤ −1', () => {
    for (const C of [3, 6, 9]) close(bondPrice(C, 10, C / 100), 100, 1e-9)
    expect(Number.isNaN(bondPrice(5, 10, -1))).toBe(true)
  })
})

describe('UC11 ch1 — i1-1 duration and convexity', () => {
  it('defaults match the spec readouts', () => {
    const a = analyzeShock(5, 10, 5, 1)
    expect(a.base.toFixed(4)).toBe('100.0000')
    expect(a.duration.toFixed(4)).toBe('7.7217')
    expect(a.convexity.toFixed(4)).toBe('74.9977')
    expect(a.exactPct.toFixed(4)).toBe('-7.3601')
    expect(a.durPct.toFixed(4)).toBe('-7.7217')
    expect(a.durErr.toFixed(4)).toBe('-0.3616')
    expect(a.convPct.toFixed(4)).toBe('-7.3467')
    // The spec prints +0.0134, which is the difference of the two ROUNDED percentages (−7.3467 − (−7.3601));
    // the unrounded error is 0.013341 (also in the Python check), displayed as 0.0133.
    expect(a.convErr.toFixed(4)).toBe('0.0133')
    expect(Math.abs(a.convErr - 0.0133405)).toBeLessThan(1e-6)
    expect(a.inRange).toBe(true)
  })
  it('closed-form derivatives agree with finite differences', () => {
    const h = 1e-5
    const d1 = (bondPrice(5, 10, 0.05 + h) - bondPrice(5, 10, 0.05 - h)) / (2 * h)
    expect(Math.abs(d1 - priceD1(5, 10, 0.05))).toBeLessThan(1e-4)
    const d2 = (bondPrice(5, 10, 0.05 + h) - 2 * bondPrice(5, 10, 0.05) + bondPrice(5, 10, 0.05 - h)) / (h * h)
    expect(Math.abs(d2 - priceD2(5, 10, 0.05))).toBeLessThan(1e-1)
  })
  it('zero coupon: D = n/(1+y), flagged', () => {
    const a = analyzeShock(0, 10, 5, 1)
    expect(a.zeroCoupon).toBe(true)
    close(a.duration, 10 / 1.05, 1e-9)
  })
  it('extreme ranges stay finite and out-of-range shocks are flagged', () => {
    for (const [C, n, y0, s] of [[12, 30, 0.5, -4], [0, 1, 12, 4], [0.5, 30, 0.5, 4]]) {
      const a = analyzeShock(C, n, y0, s)
      expect([a.base, a.duration, a.convexity, a.exactPct, a.convPct].every(Number.isFinite)).toBe(true)
    }
    expect(analyzeShock(5, 10, 5, -105).inRange).toBe(false)
  })
  it('curve window is y0 ± 4 points with a padded range', () => {
    const c = shockCurves(5, 10, 5)
    expect(c.x[0]).toBe(1)
    expect(c.x[c.x.length - 1]).toBe(9)
    expect(c.yRange[0]).toBeLessThan(Math.min(...c.exact))
    expect(c.yRange[1]).toBeGreaterThan(Math.max(...c.exact))
    expect(shockCurves(5, 10, 0.5).x[0]).toBeCloseTo(-3.5, 9)
  })
})
