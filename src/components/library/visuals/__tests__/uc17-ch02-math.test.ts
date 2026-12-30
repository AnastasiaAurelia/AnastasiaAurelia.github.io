import { describe, expect, it } from 'vitest'
import { I21_DEFAULT, PORK, control, demandP, demandQ, efficiencyLoss, fixed, market21, porkDemand1A, porkDemand2A, porkDemandB, porkSupply1B, porkSupply2B, porkSupplyA, shiftText, supplyP, supplyQ, supplyQAtTop, tax } from '../uc17/math-ch02'

describe('UC17 ch2 — apple juice market', () => {
  it('equilibrium (57, 6.2) and the f2-1 guides', () => {
    expect(demandQ(6.2)).toBeCloseTo(57, 9)
    expect(supplyQ(6.2)).toBeCloseTo(57, 9)
    expect(demandP(57)).toBeCloseTo(6.2, 9)
    expect(supplyP(57)).toBeCloseTo(6.2, 9)
    expect([supplyQ(5), demandQ(5)]).toEqual([45, 75])
    expect([demandQ(7), supplyQ(7)]).toEqual([45, 65])
    expect(supplyQAtTop()).toBe(100)
  })
})

describe('UC17 ch2 — pork illustration (f2-2)', () => {
  it('lines pass through the lecture points', () => {
    expect(porkSupplyA(220)).toBeCloseTo(3, 9)
    expect(porkSupplyA(228)).toBeCloseTo(3.5, 9)
    expect(porkDemand2A(228)).toBeCloseTo(3.5, 9)
    expect(porkDemand2A(232)).toBeCloseTo(3, 9)
    expect(porkDemand1A(220)).toBeCloseTo(3, 9)
    expect(porkDemandB(220)).toBeCloseTo(3, 9)
    expect(porkDemandB(215)).toBeCloseTo(3.55, 9)
    expect(porkSupply1B(220)).toBeCloseTo(3, 9)
    expect(porkSupply2B(205)).toBeCloseTo(3, 9)
    expect(porkSupply2B(215)).toBeCloseTo(3.55, 9)
    expect(PORK.a.excessDemand).toBe(232 - 220)
    expect(PORK.b.excessDemand).toBe(220 - 205)
  })
})

describe('UC17 ch2 — i2-1 input and substitute prices', () => {
  it('defaults and check values', () => {
    const m = market21(1, 5)
    expect(m.pStar).toBeCloseTo(6.2, 9)
    expect(m.qStar).toBeCloseTo(57, 9)
    const a = market21(2, 5)
    expect(a.pStar).toBeCloseTo(6.4, 9)
    expect(a.qStar).toBeCloseTo(54, 9)
    const t = market21(1, 3)
    expect(t.pStar).toBeCloseTo(5.4, 9)
    expect(t.qStar).toBeCloseTo(49, 9)
  })
  it('Q* ≥ 28 and P* > 0 over the whole control range', () => {
    for (let pa = 0; pa <= 4; pa += 0.25) for (let pt = 0; pt <= 10; pt += 0.25) {
      const m = market21(pa, pt)
      expect(m.pStar).toBeGreaterThan(0)
      expect(m.qStar).toBeGreaterThanOrEqual(28 - 1e-9)
    }
  })
  it('names the shift', () => {
    expect(shiftText(I21_DEFAULT.pa, I21_DEFAULT.pt)).toBe('No shift')
    expect(shiftText(2, 5)).toBe('Supply shifts left')
    expect(shiftText(0, 5)).toBe('Supply shifts right')
    expect(shiftText(1, 7)).toBe('Demand shifts right')
    expect(shiftText(1, 3)).toBe('Demand shifts left')
    expect(shiftText(2, 7)).toMatch(/^Both shift/)
  })
  it('never prints a signed zero', () => {
    expect(fixed(-0.0001, 2, true)).toBe('0.00')
    expect(fixed(-0, 1, true)).toBe('0.0')
    expect(fixed(0.2, 2, true)).toBe('+0.20')
    expect(fixed(-3, 1, true)).toBe('−3.0')
  })
})

describe('UC17 ch2 — controls and tax (f2-3, f2-4, i2-2)', () => {
  it('ceiling at 5', () => {
    const c = control('ceiling', 5)
    expect(c).toMatchObject({ binds: true, qd: 75, qs: 45, gap: 30, traded: 45 })
    expect(c.marginalBuyerPrice).toBeCloseTo(7, 9)
    expect(c.loss).toBeCloseTo(12, 9)
  })
  it('floor at 7', () => {
    const c = control('floor', 7)
    expect(c).toMatchObject({ binds: true, qd: 45, qs: 65, gap: 20, traded: 45 })
    expect(c.loss).toBeCloseTo(12, 9)
  })
  it('non-binding controls leave the market at (57, 6.2) with zero loss', () => {
    for (const c of [control('ceiling', 6.2), control('ceiling', 9), control('floor', 6.2), control('floor', 1)]) {
      expect(c).toMatchObject({ binds: false, traded: 57, loss: 0, gap: 0 })
    }
  })
  it('traded quantity is never negative or above 57', () => {
    for (let k = 0.5; k <= 10; k += 0.1) for (const m of ['ceiling', 'floor'] as const) {
      const c = control(m, k)
      expect(c.traded).toBeGreaterThanOrEqual(0)
      expect(c.traded).toBeLessThanOrEqual(57)
    }
  })
  it('efficiency loss formula', () => {
    expect(efficiencyLoss(45)).toBeCloseTo(12, 9)
    expect(efficiencyLoss(51)).toBeCloseTo(3, 9)
    expect(efficiencyLoss(57)).toBe(0)
  })
  it('tax of 1 and the extreme tax of 5', () => {
    const t = tax(1)
    expect(t.pBuyer).toBeCloseTo(6.6, 9)
    expect(t.pSeller).toBeCloseTo(5.6, 9)
    expect(t.q).toBe(51)
    expect(t.revenue).toBe(51)
    expect(t.buyerShare).toBe(40)
    expect(t.loss).toBe(3)
    expect(demandP(t.q)).toBeCloseTo(t.pBuyer, 9)
    expect(supplyP(t.q)).toBeCloseTo(t.pSeller, 9)
    expect(tax(5).q).toBe(27)
    expect(tax(0).buyerShare).toBeNull()
  })
})
