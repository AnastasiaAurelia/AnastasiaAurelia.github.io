import { describe, expect, it } from 'vitest'
import { F31_CURVES, burden, demandElastic, demandInelastic, demandLine, demandUnit, elasticClass, equilibrium, f32Panel, f33Q, f33R, porkDemandShift, porkSupplyShift, porkTax, priceShare, revenueAdvice } from '../uc17/math-ch03'

describe('UC17 ch3 — f3-1 five demand curves', () => {
  it('all pass through (40, 10) and give the printed quantities at P = 11', () => {
    expect(demandInelastic(10)).toBe(40)
    expect(demandUnit(10)).toBe(40)
    expect(demandElastic(10)).toBe(40)
    expect(F31_CURVES.map((c) => c.qAt11.toFixed(2))).toEqual(['40.00', '38.00', '36.36', '32.00', '0.00'])
    expect(F31_CURVES.map((c) => c.elasticity)).toEqual(['0', '−0.5', '−1', '−2', '−∞'])
  })
})

describe('UC17 ch3 — f3-2 cost shock', () => {
  it('steep and flat demand', () => {
    const s = f32Panel('steep')
    expect(s.e1).toEqual({ p: 10, q: 40 })
    expect(s.e2).toEqual({ p: 12, q: 36 })
    expect(s.pctQ).toBeCloseTo(-10, 9)
    const f = f32Panel('flat')
    expect(f.e1).toEqual({ p: 10, q: 40 })
    expect(f.e2).toEqual({ p: 11, q: 32 })
    expect(f.pctQ).toBeCloseTo(-20, 9)
  })
  it('price shares 2/3 and 1/3', () => {
    expect(priceShare(1, 0.5)).toBeCloseTo(2 / 3, 9)
    expect(priceShare(1, 2)).toBeCloseTo(1 / 3, 9)
  })
})

describe('UC17 ch3 — f3-3 revenue along Q = 24 − 2P', () => {
  it('five dots', () => {
    const prices = [1, 3, 6, 9, 11]
    expect(prices.map(f33Q)).toEqual([22, 18, 12, 6, 2])
    expect(prices.map((p) => f33R(f33Q(p)))).toEqual([22, 54, 72, 54, 22])
    expect(prices.map((p) => Number((-2 * p / f33Q(p)).toFixed(2)))).toEqual([-0.09, -0.33, -1, -3, -11])
  })
})

describe('UC17 ch3 — i3-1 demand line', () => {
  it('default readouts', () => {
    const d = demandLine(24, 2, 3)
    expect(d.q).toBe(18)
    expect(d.elasticity!.toFixed(2)).toBe('-0.33')
    expect(elasticClass(d.elasticity)).toBe('inelastic')
    expect(d.revenue).toBe(54)
    expect(d.dRdP).toBe(12)
    expect(revenueAdvice(d.dRdP)).toBe('raising the price raises revenue')
    expect([d.maxPrice, d.maxRevenue, d.chokePrice]).toEqual([6, 72, 12])
  })
  it('maximum at a/(2b), elasticity −1 there for any a, b', () => {
    for (const [a, b] of [[10, 0.5], [24, 2], [60, 6], [37, 1.5]]) {
      const d = demandLine(a, b, a / (2 * b))
      expect(d.elasticity).toBeCloseTo(-1, 9)
      expect(elasticClass(d.elasticity)).toBe('unit elastic')
      expect(d.revenue).toBeCloseTo(d.maxRevenue, 9)
      expect(revenueAdvice(d.dRdP)).toBe('revenue is at its maximum')
    }
  })
  it('endpoints never produce NaN or infinity', () => {
    const z = demandLine(24, 2, 0)
    expect(z.elasticity).toBe(-0)
    expect(z.revenue).toBe(0)
    const c = demandLine(24, 2, 12)
    expect(c.q).toBe(0)
    expect(c.elasticity).toBeNull()
    expect(c.revenue).toBe(0)
    expect(elasticClass(c.elasticity)).toBe('undefined')
    expect(demandLine(24, 2, 99).q).toBe(0)
  })
  it('elastic above the midpoint, inelastic below', () => {
    expect(elasticClass(demandLine(24, 2, 9).elasticity)).toBe('elastic')
    expect(revenueAdvice(demandLine(24, 2, 9).dRdP)).toBe('lowering the price raises revenue')
  })
})

describe('UC17 ch3 — pork market (f3-4, f3-5)', () => {
  it('tax of 1.05', () => {
    const t = porkTax()
    expect(t.e1.p).toBeCloseTo(3.3, 9)
    expect(t.e1.q).toBeCloseTo(220, 9)
    expect(t.e2.p).toBeCloseTo(4, 9)
    expect(t.e2.q).toBeCloseTo(206, 9)
    expect(t.sellersPrice).toBeCloseTo(2.95, 9)
    expect(t.buyersShare).toBeCloseTo(0.7, 9)
    expect(t.sellersShare).toBeCloseTo(0.35, 9)
    expect(t.revenue).toBeCloseTo(216.3, 9)
  })
  it('demand shift traces supply (+0.60), supply shift traces demand (−0.30)', () => {
    const d = porkDemandShift()
    expect(d.e2.q).toBeCloseTo(246.6667, 3)
    expect(d.e2.p).toBeCloseTo(3.9667, 3)
    expect(d.pctP).toBeCloseTo(20.2, 1)
    expect(d.pctQ).toBeCloseTo(12.1, 1)
    expect(d.ratio).toBeCloseTo(0.6, 2)
    const s = porkSupplyShift()
    expect(s.pctP).toBeCloseTo(21.2, 1)
    expect(s.pctQ).toBeCloseTo(-6.4, 1)
    expect(s.ratio).toBeCloseTo(-0.3, 2)
  })
  it('parallel lines have no equilibrium', () => {
    expect(equilibrium(10, -1, 0, 1)).toBeNull()
  })
})

describe('UC17 ch3 — i3-2 tax burden', () => {
  it('default readouts', () => {
    const b = burden(1.6, 1.1, 15)
    expect(b.status).toBe('ok')
    expect((b.sB * 100).toFixed(1)).toBe('40.7')
    expect((b.sS * 100).toFixed(1)).toBe('59.3')
    expect(b.dPb.toFixed(2)).toBe('6.11')
    expect(b.dPs.toFixed(2)).toBe('-8.89')
    expect(b.dQ.toFixed(2)).toBe('-9.78')
    expect(b.revenuePct.toFixed(2)).toBe('13.53')
  })
  it('shares always add to one and prices to the tax', () => {
    const b = burden(0.7, 2.3, 10)
    expect(b.sB + b.sS).toBeCloseTo(1, 12)
    expect(b.dPb - b.dPs).toBeCloseTo(10, 9)
  })
  it('edge cases', () => {
    expect(burden(0, 0, 15).status).toBe('both-inelastic')
    const d0 = burden(0, 1, 15)
    expect([d0.sB, d0.dQ]).toEqual([1, -0])
    const s0 = burden(1, 0, 15)
    expect([s0.sB, s0.dQ]).toEqual([0, -0])
    const dInf = burden(1, 1.1, 10, true, false)
    expect(dInf.sB).toBe(0)
    expect(dInf.dQ).toBeCloseTo(-11, 9)
    const sInf = burden(1.6, 1, 10, false, true)
    expect(sInf.sB).toBe(1)
    expect(sInf.dQ).toBeCloseTo(-16, 9)
    expect(burden(1, 1, 10, true, true).status).toBe('both-elastic')
  })
  it('flags a collapse instead of showing a negative quantity or revenue', () => {
    const c = burden(10, 10, 30)
    expect(c.status).toBe('collapse')
    expect(Number.isNaN(c.revenuePct)).toBe(true)
  })
})
