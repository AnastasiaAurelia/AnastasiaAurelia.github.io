import { describe, expect, it } from 'vitest'
import { BASE8, BASE_SLOPES, isRate, lmRate, multipliers, solveIsLm } from '../uc18/math-ch08'

const on = { zlb: true, accommodate: false }

describe('UC18 ch8 — baseline IS-LM', () => {
  it('equilibrium and readouts', () => {
    const s = solveIsLm(BASE8, on)!
    expect(s.A).toBe(500)
    expect(s.k).toBeCloseTo(4, 12)
    expect(s.D).toBeCloseTo(0.5, 12)
    expect([s.Y, s.i, s.C, s.I, s.moneyDemand]).toEqual([1600, 4, 980, 220, 600])
    expect([s.dYdG, s.dYdT, s.dYdM]).toEqual([2, -1.2, 1])
    expect(s.crowdingShare).toBeCloseTo(0.5, 12)
    expect(s.identity).toBe(true)
  })
  it('IS and LM lines of f8-2 / f8-4', () => {
    expect(isRate(BASE8, 1600)).toBeCloseTo(4, 12)
    expect(isRate(BASE8, 1800)).toBeCloseTo(2, 12)
    expect(lmRate(BASE8, 1200)).toBeCloseTo(0, 12)
    expect(lmRate(BASE8, 1800)).toBeCloseTo(6, 12)
    expect(lmRate({ ...BASE8, M: 700 }, 1600)).toBeCloseTo(2, 12)
    expect(lmRate({ ...BASE8, M: 700 }, 2000)).toBeCloseTo(6, 12)
  })
})

describe('UC18 ch8 — policy examples', () => {
  it('G = 450: crowding out', () => {
    const s = solveIsLm({ ...BASE8, G: 450 }, on)!
    expect([s.Y, s.i, s.I, s.fixedRateEffect, s.crowdedOut]).toEqual([1700, 5, 210, 200, 100])
    expect(s.fixedRateY).toBe(1800)
  })
  it('M = 700', () => {
    const s = solveIsLm({ ...BASE8, M: 700 }, on)!
    expect([s.Y, s.i, s.I]).toEqual([1700, 3, 260])
  })
  it('c0 = 50 with M = 900 hits the zero lower bound', () => {
    const s = solveIsLm({ ...BASE8, c0: 50, M: 900 }, on)!
    expect(s.regime).toBe('zlb')
    expect([s.Y, s.i]).toEqual([1400, 0])
    expect([s.dYdG, s.dYdT, s.dYdM]).toEqual([4, -2.4, 0])
    expect(s.identity).toBe(true)
    const off = solveIsLm({ ...BASE8, c0: 50, M: 900 }, { zlb: false, accommodate: false })!
    expect(off.i).toBeCloseTo(-2, 12)
    expect(off.Y).toBeCloseTo(1600, 9)
  })
  it('accommodation holds i at 4', () => {
    const s = solveIsLm({ ...BASE8, G: 450 }, { zlb: true, accommodate: true })!
    expect([s.Y, s.i]).toEqual([1800, 4])
    expect(s.mNeeded).toBeCloseTo(700, 9)
    expect(s.crowdedOut).toBe(0)
  })
})

describe('UC18 ch8 — f8-5 liquidity trap points', () => {
  const after = { ...BASE8, c0: 50 }
  it('E1, E2, E3', () => {
    const e1 = solveIsLm(after, on)!
    expect([e1.Y, e1.i]).toEqual([1300, 1])
    const e2 = solveIsLm({ ...after, M: 700 }, on)!
    expect([e2.Y, e2.i]).toEqual([1400, 0])
    expect(solveIsLm({ ...after, M: 900 }, on)!.Y).toBe(1400)
    const e3 = solveIsLm({ ...after, M: 900, G: 450 }, on)!
    expect([e3.Y, e3.i]).toEqual([1600, 0])
  })
})

describe('UC18 ch8 — i8-2 multipliers', () => {
  it('defaults', () => {
    const m = multipliers(BASE_SLOPES)!
    expect([m.model1, m.fixedRate, m.isLm, m.tax, m.money]).toEqual([2.5, 4, 2, -1.2, 1])
    expect(m.crowdingShare).toBeCloseTo(0.5, 12)
    expect(m.isSlope).toBeCloseTo(-0.01, 12)
    expect(m.lmSlope).toBeCloseTo(0.01, 12)
    expect(m.margin).toBeLessThan(0)
  })
  it('f2 = 500', () => {
    const m = multipliers({ ...BASE_SLOPES, f2: 500 })!
    expect(m.isLm).toBeCloseTo(3.64, 2)
    expect(m.money).toBeCloseTo(0.18, 2)
    expect(m.crowdingShare * 100).toBeCloseTo(9.1, 1)
  })
  it('d2 = 0 gives a vertical IS and no money effect', () => {
    const m = multipliers({ ...BASE_SLOPES, d2: 0 })!
    expect(m.isSlope).toBeNull()
    expect([m.money, m.crowdingShare]).toEqual([0, 0])
    expect(m.isLm).toBeCloseTo(m.fixedRate, 12)
  })
  it('c1 + d1 >= 1 is rejected', () => {
    expect(multipliers({ ...BASE_SLOPES, c1: 0.8, d1: 0.3 })).toBeNull()
  })
  it('IS-LM beats Model 1 only when d1 > d2 f1/f2', () => {
    const hi = multipliers({ ...BASE_SLOPES, d1: 0.3, d2: 5 })!
    expect(hi.margin).toBeGreaterThan(0)
    expect(hi.isLm).toBeGreaterThan(hi.model1)
  })
})
