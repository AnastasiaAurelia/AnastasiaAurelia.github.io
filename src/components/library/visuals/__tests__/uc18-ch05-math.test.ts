import { describe, expect, it } from 'vitest'
import { COLLATERAL_DEFAULT, availableNetWorth, collateral, exactEquilibrium, exactPath, halfLife, landDev, linear, linearQ, linearX, multiplier, neededNetWorth, noCapitalLossX, priceDev, priceFrom } from '../uc18/math-ch05'

const P = { R: 1.1, eta: 0.25 }

describe('UC18 ch5 — exact running example', () => {
  const e = exactEquilibrium(P, 0.01)!
  it('date-0 equilibrium', () => {
    expect(e.k0).toBeCloseTo(48.424, 3)
    expect(e.q0).toBeCloseTo(10.97085, 4)
    expect(e.n0).toBeCloseTo(48.0424, 3)
  })
  it('path', () => {
    const p = exactPath(P, e, 12)
    const k = [48.7328, 48.9821, 49.183, 49.3447, 49.4746]
    k.forEach((v, i) => expect(p.k[i + 1]).toBeCloseTo(v, 3))
    const q = [10.9766, 10.9812, 10.985, 10.9879, 10.9903]
    q.forEach((v, i) => expect(p.q[i + 1]).toBeCloseTo(v, 3))
    expect(landDev(p.k[0])).toBeCloseTo(-3.152, 3)
    expect(landDev(p.k[1])).toBeCloseTo(-2.534, 3)
    expect(landDev(p.k[5])).toBeCloseTo(-1.051, 3)
    expect(priceDev(p.q[0], 1.1)).toBeCloseTo(-0.265, 3)
    expect(priceDev(p.q[5], 1.1)).toBeCloseTo(-0.088, 3)
  })
  it('f5-3 curves', () => {
    expect(neededNetWorth(44, 0.25)).toBeCloseTo(42.68, 12)
    expect(neededNetWorth(46, 0.25)).toBeCloseTo(45.08, 12)
    expect(neededNetWorth(48, 0.25)).toBeCloseTo(47.52, 12)
    expect(neededNetWorth(50, 0.25)).toBeCloseTo(50, 12)
    expect(availableNetWorth(44, P)).toBeCloseTo(44.3019, 3)
    expect(availableNetWorth(46, P)).toBeCloseTo(46.2476, 3)
    expect(availableNetWorth(48, P)).toBeCloseTo(48.1458, 3)
    expect(availableNetWorth(50, P)).toBeCloseTo(50, 6)
    expect(priceFrom(44, P)).toBeCloseTo(10.88604, 4)
    expect(priceFrom(46, P)).toBeCloseTo(10.92495, 4)
    expect(priceFrom(48, P)).toBeCloseTo(10.96292, 4)
    expect(availableNetWorth(44, P, 0.01)).toBeCloseTo(43.8019, 3)
    expect(availableNetWorth(50, P, 0.01)).toBeCloseTo(49.5, 6)
  })
  it('slopes at the steady state', () => {
    const h = 1e-3
    const sNeed = (neededNetWorth(50 + h, 0.25) - neededNetWorth(50 - h, 0.25)) / (2 * h)
    const sAvail = (availableNetWorth(50 + h, P) - availableNetWorth(50 - h, P)) / (2 * h)
    expect(sNeed).toBeCloseTo(1.25, 4)
    expect(sAvail).toBeCloseTo(0.917, 3)
    expect(0.5 / (sNeed - sAvail)).toBeCloseTo(1.5, 2)
  })
})

describe('UC18 ch5 — i5-1 linear formulas and edge cases', () => {
  const l = linear(1.1, 0.25, 0.01)
  it('defaults', () => {
    expect(l.lambda).toBeCloseTo(11, 12)
    expect(l.M).toBeCloseTo(3, 12)
    expect(l.x0).toBeCloseTo(-0.03, 12)
    expect(l.q0).toBeCloseTo(-0.0025, 12)
    expect(l.netWorth0).toBeCloseTo(-0.0375, 12)
    expect(l.lostFruit).toBeCloseTo(-0.01, 12)
    expect(l.capitalLoss).toBeCloseTo(-0.0275, 12)
    expect(l.rho).toBeCloseTo(0.8, 12)
    expect(l.halfLife).toBeCloseTo(3.106, 3)
    expect(halfLife(0.25)).toBeCloseTo(3.1063, 4)
    expect(l.cumulative).toBeCloseTo(-0.15, 12)
    expect(linearX(l, 3)).toBeCloseTo(-0.03 * 0.512, 12)
    expect(linearQ(l, 0)).toBeCloseTo(-0.0025, 12)
    expect(linearQ(l, 1)).toBeCloseTo(-0.002, 12)
    expect(noCapitalLossX(0.25, 0.01, 0)).toBeCloseTo(-0.008, 12)
    expect(multiplier(1.02, 0.25)).toBeGreaterThan(multiplier(1.1, 0.25))
  })
  it('exact root exists at Δ = 0.04, x0 = −16.19%; none at 0.05 (R = 1.1, η = 0.25)', () => {
    const e4 = exactEquilibrium(P, 0.04)!
    expect(landDev(e4.k0)).toBeCloseTo(-16.19, 2)
    expect(exactEquilibrium(P, 0.05)).toBeNull()
  })
  it('R = 1.05, η = 1: root at 0.0015, none at 0.002', () => {
    expect(exactEquilibrium({ R: 1.05, eta: 1 }, 0.0015)).not.toBeNull()
    expect(exactEquilibrium({ R: 1.05, eta: 1 }, 0.002)).toBeNull()
  })
  it('no shock', () => {
    const e = exactEquilibrium(P, 0)!
    expect(e.k0).toBe(50)
    expect(linear(1.1, 0.25, 0).x0).toBeCloseTo(0, 12)
  })
})

describe('UC18 ch5 — i5-2 collateral calculator', () => {
  it('defaults', () => {
    const c = collateral(COLLATERAL_DEFAULT)
    expect(c.d).toBeCloseTo(1, 12)
    expect(c.k).toBeCloseTo(50, 9)
    expect(c.b).toBeCloseTo(500, 9)
    expect(c.repay).toBeCloseTo(550, 9)
    expect(c.assets).toBeCloseTo(550, 9)
    expect(c.leverage).toBeCloseTo(11, 9)
    expect(c.debtShare).toBeCloseTo(10 / 11, 9)
    expect(c.dk).toBeCloseTo(-0.5, 12)
    expect(c.valueChange).toBeCloseTo(-5.5, 12)
  })
  it('worked example 5.2 and θ = 0', () => {
    const c = collateral({ ...COLLATERAL_DEFAULT, qNext: 10.89, dW: 0 })
    expect(c.d).toBeCloseTo(1.1, 9)
    expect(c.k).toBeCloseTo(45.4545, 3)
    expect(c.leverage).toBeCloseTo(10, 9)
    const n = collateral({ ...COLLATERAL_DEFAULT, theta: 0 })
    expect(n.leverage).toBeCloseTo(1, 12)
    expect(n.b).toBe(0)
  })
  it('edge cases', () => {
    expect(collateral({ ...COLLATERAL_DEFAULT, qNext: 13 }).bounded).toBe(false)
    expect(collateral({ ...COLLATERAL_DEFAULT, qNext: 13 }).k).toBeNull()
    expect(collateral({ ...COLLATERAL_DEFAULT, W: 0 }).k).toBe(0)
    expect(collateral({ ...COLLATERAL_DEFAULT, W: 0 }).leverage).toBeNull()
    expect(collateral({ ...COLLATERAL_DEFAULT, W: 0 }).exhausted).toBe(true)
    expect(collateral({ ...COLLATERAL_DEFAULT, W: 0 }).kAfter).toBeNull()
  })
})
