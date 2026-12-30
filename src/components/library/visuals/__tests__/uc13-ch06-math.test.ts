import { describe, expect, it } from 'vitest'
import { BRIGHTWATER, EX66, IRONVALE, finalDebt, hillV, hillW, lossOf, policy } from '../uc13/math-ch06'

describe('UC13 ch6 f6-2 Ironvale hill', () => {
  const m = 0.3
  const th = 0.0005
  it('H points', () => {
    ;[[0, 0], [100, 25], [200, 40], [250, 43.75], [300, 45], [350, 43.75], [400, 40], [500, 25], [600, 0]].forEach(([d, v]) => expect(hillV(d, m, th)).toBeCloseTo(v, 9))
  })
  it('W points', () => {
    const w = (d: number) => hillW(d, m, th, 0.05, 392.5)
    ;[[0, -19.625], [200, 30.375], [250, 36.625], [300, 40.375], [350, 41.625], [392.5, 40.721875]].forEach(([d, v]) => expect(w(d)).toBeCloseTo(v, 6))
    expect(w(500)).toBeCloseTo(25, 9)
    expect(hillV(350, m, th) - w(350)).toBeCloseTo(2.125, 9)
  })
})

describe('UC13 ch6 i6-1 policy', () => {
  it('Ironvale defaults', () => {
    const o = policy(IRONVALE)
    expect(o.m).toBeCloseTo(0.3, 12)
    expect(o.dStar).toBeCloseTo(300, 9)
    expect(o.delta).toBeCloseTo(50, 9)
    expect(o.top).toBeCloseTo(350, 9)
    expect(o.x).toBe(392.5)
    expect(o.regime).toBe('equity')
    expect(o.d1).toBeCloseTo(350, 9)
    expect(o.equity).toBeCloseTo(42.5, 9)
    expect(o.payout).toBe(0)
    expect(o.loss).toBeCloseTo(3.375, 9)
    expect(o.routes.allDebt).toBeCloseTo(40.72, 2)
    expect(o.routes.equityToTarget).toBeCloseTo(40.375, 9)
    expect(o.routes.bestMix).toBeCloseTo(41.625, 9)
    expect(o.routes.allEquity).toBeCloseTo(36.625, 9)
  })
  it('Brightwater preset', () => {
    const o = policy(BRIGHTWATER)
    expect(o.dStar).toBeCloseTo(1200, 9)
    expect(o.delta).toBeCloseTo(200, 9)
    expect(o.x).toBe(1600)
    expect(o.d1).toBeCloseTo(1400, 9)
    expect(o.equity).toBeCloseTo(200, 9)
    expect(o.loss).toBeCloseTo(15, 9)
  })
  it('regimes i and ii, payout, c = 0, m = 0', () => {
    const below = policy({ ...IRONVALE, f: 20 })
    expect(below.regime).toBe('below')
    expect(below.d1).toBe(300)
    expect(below.equity).toBe(0)
    expect(below.payout).toBeCloseTo(30, 9)
    expect(below.loss).toBeCloseTo(0, 9)
    const band = policy({ ...IRONVALE, f: 100 })
    expect(band.regime).toBe('band')
    expect(band.d1).toBeCloseTo(350, 9)
    expect(band.equity).toBe(0)
    const pure = policy({ ...IRONVALE, c: 0 })
    expect(pure.delta).toBe(0)
    expect(pure.regime).toBe('equity')
    const none = policy({ ...IRONVALE, t: 0, a: 0 })
    expect(none.dStar).toBe(0)
    expect(Number.isFinite(none.loss)).toBe(true)
  })
  it('the optimum maximises W on a grid', () => {
    const o = policy({ ...IRONVALE, f: 200 })
    for (let d = 0; d <= 800; d += 5) expect(o.w(d)).toBeLessThanOrEqual(o.w(o.d1) + 1e-9)
  })
})

describe('UC13 ch6 f6-3 / f6-4 policy line and loss', () => {
  it('piecewise policy', () => {
    expect([0, 300, 320, 350, 600].map((x) => finalDebt(x, 300, 50))).toEqual([300, 300, 320, 350, 350])
    expect([0, 1200, 1300, 1400, 1800].map((x) => finalDebt(x, 1200, 200))).toEqual([1200, 1200, 1300, 1400, 1400])
    expect(Math.max(0, 392.5 - finalDebt(392.5, 300, 50))).toBeCloseTo(42.5, 9)
    expect(Math.max(0, finalDebt(870, 1200, 200) - 870)).toBe(330)
    expect(Math.max(0, 1600 - finalDebt(1600, 1200, 200))).toBe(200)
  })
  it('loss points', () => {
    ;[[300, 0], [350, 1.25], [392.5, 3.375], [425, 5], [492.5, 8.375], [600, 13.75]].forEach(([x, l]) => expect(lossOf(x, 0.0005, 0.05, 300)).toBeCloseTo(l, 9))
    expect(lossOf(100, 0.0005, 0.05, 300)).toBe(0)
  })
  it('loss is continuous with slope c at the join and matches policy().loss', () => {
    const eps = 1e-6
    expect((lossOf(350 + eps, 0.0005, 0.05, 300) - lossOf(350 - eps, 0.0005, 0.05, 300)) / (2 * eps)).toBeCloseTo(0.05, 4)
    expect(policy(IRONVALE).loss).toBeCloseTo(lossOf(392.5, 0.0005, 0.05, 300), 9)
    expect(policy(BRIGHTWATER).loss).toBeCloseTo(lossOf(1600, 0.000125, 0.05, 1200), 9)
  })
  it('Worked example 6.6 rises', () => {
    const rises = EX66.map((e) => lossOf(e.x1, 0.0005, 0.05, 300) - lossOf(e.x0, 0.0005, 0.05, 300))
    expect(rises[0]).toBeCloseTo(0, 9)
    expect(rises[1]).toBeCloseTo(3.375, 9)
    expect(rises[2]).toBeCloseTo(7.125, 9)
  })
})
