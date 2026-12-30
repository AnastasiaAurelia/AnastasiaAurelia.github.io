import { describe, expect, it } from 'vitest'
import { APEX_FIXED_DIVIDEND, APEX_PAYOUT, APEX_SHARES, BASE_STEPS, D_POOL, D_STAR, VARIATION_STEPS, apex, badIfCopies, clearingPrice, cumulative, goodIfBelievedGood, payoutRoutes, payoutValues, priceSplit } from '../uc13/math-ch07'

describe('UC13 ch7 f7-1 price split', () => {
  it('Policy A and B', () => {
    const a = priceSplit(6, 50, 0.12)
    expect(a.pvD).toBeCloseTo(5.357, 3)
    expect(a.pvP).toBeCloseTo(44.643, 3)
    expect(a.total).toBeCloseTo(50, 9)
    const b = priceSplit(9, 47, 0.12)
    expect(b.pvD).toBeCloseTo(8.036, 3)
    expect(b.pvP).toBeCloseTo(41.964, 3)
    expect(b.total).toBeCloseTo(50, 9)
    expect(b.pvD - a.pvD).toBeCloseTo(2.679, 3)
  })
})

describe('UC13 ch7 f7-2 payout routes', () => {
  it('keeps 60, 56, 42', () => {
    const [i, r, d] = payoutRoutes()
    expect([i.kept, i.personalTax, i.corporateTax]).toEqual([60, 40, 0])
    expect(r.kept).toBeCloseTo(56, 9)
    expect(r.personalTax).toBeCloseTo(14, 9)
    expect(r.corporateTax).toBeCloseTo(30, 9)
    expect(d.kept).toBeCloseTo(42, 9)
    expect(d.personalTax).toBeCloseTo(28, 9)
    expect(i.kept - d.kept).toBeCloseTo(18, 9)
    for (const x of [i, r, d]) expect(x.kept + x.personalTax + x.corporateTax).toBeCloseTo(100, 9)
  })
})

describe('UC13 ch7 f7-3 signalling', () => {
  it('thresholds', () => {
    expect(D_STAR).toBeCloseTo(50, 9)
    expect(D_POOL).toBeCloseTo(100, 9)
    expect(goodIfBelievedGood(50)).toBeCloseTo(110, 9)
    expect(badIfCopies(50)).toBeCloseTo(80, 9)
    expect(goodIfBelievedGood(160)).toBeCloseTo(88, 9)
    expect(badIfCopies(150)).toBeCloseTo(0, 9)
  })
})

describe('UC13 ch7 f7-4 Dutch auction', () => {
  it('baseline clears at 26, variation at 27', () => {
    expect(clearingPrice(BASE_STEPS, 200)).toBe(26)
    expect(clearingPrice(VARIATION_STEPS, 200)).toBe(27)
    expect(clearingPrice(VARIATION_STEPS, 300)).toBeNull()
    expect(cumulative(BASE_STEPS, 24.9)).toBe(0)
    expect(cumulative(BASE_STEPS, 25)).toBe(50)
    expect(cumulative(BASE_STEPS, 26)).toBe(200)
    expect(cumulative(BASE_STEPS, 28)).toBe(280)
    expect(200_000 * 26).toBe(5_200_000)
  })
})

describe('UC13 ch7 i7-1 payout values', () => {
  it('defaults', () => {
    const o = payoutValues({ td: 0.4, tg: 0.2, w: 0.3 })
    expect(o.dividend).toBeCloseTo(60, 9)
    expect(o.repurchase).toBeCloseTo(80, 9)
    expect(o.retain).toBeCloseTo(56, 9)
    expect(o.winner).toBe('Repurchase')
    expect(o.wStar).toBeCloseTo(0.25, 9)
  })
  it('perfect markets are all equal', () => {
    const o = payoutValues({ td: 0, tg: 0, w: 0 })
    expect(o.allEqual).toBe(true)
    expect(o.winner).toBe('Tie')
    expect(o.leaders).toHaveLength(3)
  })
  it('td below tg gives negative threshold; dividend beats retention', () => {
    const o = payoutValues({ td: 0.1, tg: 0.3, w: 0.3 })
    expect(o.wStar).toBeLessThan(0)
    expect(o.dividend).toBeGreaterThan(o.retain)
    expect(o.winner).toBe('Dividend')
  })
  it('equal tax rates tie dividend and repurchase', () => {
    expect(payoutValues({ td: 0.2, tg: 0.2, w: 0.1 }).winner).toBe('Tie')
  })
})

describe('UC13 ch7 i7-2 Apex', () => {
  it('derived constants', () => {
    expect(APEX_SHARES).toBeCloseTo(157.007, 3)
    expect(APEX_PAYOUT).toBeCloseTo(0.598592, 6)
    expect(APEX_FIXED_DIVIDEND).toBeCloseTo(266.912, 3)
  })
  it('ratio rule defaults', () => {
    const o = apex({ g: 0.11, m: 0.07, c: 0, rule: 'ratio' })
    expect(o.netIncome).toBeCloseTo(295.1, 1)
    expect(o.dividends).toBeCloseTo(176.7, 1)
    expect(o.payout).toBeCloseTo(0.599, 3)
    expect(o.retained).toBeCloseTo(118.5, 1)
    expect(o.netWorth).toBeCloseTo(1591.3, 1)
    expect(o.assets).toBeCloseTo(2565.8, 1)
    expect(o.payables).toBeCloseTo(980.8, 1)
    expect(o.debt).toBeCloseTo(-6.3, 1)
    expect(o.need).toBeCloseTo(-20.2, 1)
    expect(o.balanced).toBe(true)
  })
  it('fixed rule defaults', () => {
    const o = apex({ g: 0.11, m: 0.07, c: 0, rule: 'fixed' })
    expect(o.dividends).toBeCloseTo(266.9, 1)
    expect(o.payout).toBeCloseTo(0.904, 3)
    expect(o.retained).toBeCloseTo(28.2, 1)
    expect(o.netWorth).toBeCloseTo(1501.0, 1)
    expect(o.debt).toBeCloseTo(83.9, 1)
    expect(o.need).toBeCloseTo(70.0, 1)
  })
  it('fixed dividend above earnings makes retained negative', () => {
    expect(apex({ g: 0, m: 0.03, c: 0, rule: 'fixed' }).retained).toBeLessThan(0)
  })
})
