import { describe, expect, it } from 'vitest'
import { BUYER_VALUES, SELLER_COSTS, collateral, collateralCurve, collateralPrice, demandStairs, gainsPolygon, leverage, marketAt, maxGains, priceChangePct, roeAfterFall, supplyStairs } from '../uc12/math-ch01'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC12 ch1 — f1-1 leverage', () => {
  it('worked-example points', () => {
    close(leverage(0.2), 5)
    close(leverage(0.1), 10)
    close(leverage(0.05), 20)
    close(leverage(0.03), 100 / 3)
    close(roeAfterFall(0.2), -0.2)
    close(roeAfterFall(0.1), -0.4)
    close(roeAfterFall(0.03), -4 / 3)
  })
  it('margin equal to the fall loses all equity', () => {
    close(roeAfterFall(0.04), -1)
    expect(roeAfterFall(0.03)).toBeLessThan(-1)
  })
})

describe('UC12 ch1 — f1-2 / i1-2 market', () => {
  it('maximum gains are 101', () => {
    expect(maxGains()).toBe(101)
    const g = [38, 29, 20, 12, 2]
    expect(g.reduce((a, b) => a + b, 0)).toBe(101)
  })
  it('default price 20', () => {
    const m = marketAt(20)
    expect([m.demand, m.supply, m.volume, m.excess, m.gains]).toEqual([6, 3, 3, 3, 87])
    expect(m.state).toBe('excess demand')
  })
  it('reference prices', () => {
    expect(marketAt(27)).toMatchObject({ demand: 5, supply: 5, volume: 5, gains: 101, state: 'market clears' })
    expect(marketAt(30)).toMatchObject({ demand: 4, supply: 5, volume: 4, gains: 99, state: 'excess supply' })
    expect(marketAt(0)).toMatchObject({ demand: 8, supply: 0, volume: 0, gains: 0 })
  })
  it('clearing band is exactly 26–28 (weak inequalities)', () => {
    for (let p = 0; p <= 50; p += 0.5) {
      const m = marketAt(p)
      expect(m.gains === 101).toBe(p >= 26 && p <= 28)
    }
  })
  it('a price equal to a value or cost counts that trader as willing', () => {
    expect(marketAt(28).demand).toBe(5)
    expect(marketAt(26).supply).toBe(5)
    expect(marketAt(50).demand).toBe(0)
    expect(marketAt(50).supply).toBe(8)
  })
  it('staircases and gains polygon', () => {
    expect(demandStairs(BUYER_VALUES)[0]).toEqual([0, 46])
    expect(demandStairs(BUYER_VALUES).at(-1)).toEqual([8, 0])
    expect(supplyStairs(SELLER_COSTS)[0]).toEqual([0, 0])
    const poly = gainsPolygon(BUYER_VALUES, SELLER_COSTS, 5)
    // shoelace area of the polygon equals the gains
    let a = 0
    poly.forEach((p, i) => {
      const n = poly[(i + 1) % poly.length]
      a += p[0] * n[1] - n[0] * p[1]
    })
    close(Math.abs(a) / 2, 101)
    expect(gainsPolygon(BUYER_VALUES, SELLER_COSTS, 0)).toEqual([])
  })
})

describe('UC12 ch1 — i1-1 collateral model', () => {
  it('reference values', () => {
    close(collateralPrice(0.05), 1)
    close(collateralPrice(0.2), 0.5)
    close(collateralPrice(0.25), 0.4)
    close(collateralPrice(0.5), 0.4)
  })
  it('defaults', () => {
    const s = collateral(0.1)
    close(s.price, 1)
    close(s.leverage, 10)
    close(s.capacity, 100)
    close(s.heldByOptimists, 100)
    close(s.heldByOthers, 0)
    close(priceChangePct(0.1), 0)
  })
  it('priced-out region: others hold units', () => {
    const s = collateral(0.5)
    close(s.capacity, 20)
    close(s.heldByOptimists, 50)
    close(s.heldByOthers, 50)
    close(priceChangePct(0.2), -50)
  })
  it('curve is non-increasing and finite on the whole range', () => {
    const c = collateralCurve()
    c.forEach(([, p], i) => {
      expect(Number.isFinite(p)).toBe(true)
      if (i > 0) expect(p).toBeLessThanOrEqual(c[i - 1][1] + 1e-12)
    })
    expect(c[0][0]).toBeCloseTo(0.02)
    expect(c.at(-1)![0]).toBeCloseTo(0.5)
  })
})
