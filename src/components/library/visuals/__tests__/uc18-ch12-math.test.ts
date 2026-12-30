import { describe, expect, it } from 'vitest'
import { BASE_YIELDS, currentAccount, flowDifference, jCurve, marshallLerner, netExports, nxSlope, realRateSteps, uipRate, yieldImplied } from '../uc18/math-ch12'

describe('UC18 ch12 — f12-1, f12-2 accounting', () => {
  it('CA 2009 = −378', () => {
    expect(currentAccount()).toBe(-378)
    expect(-374 + 350).toBe(-24)
    expect(-24 - 230).toBe(-254)
    expect(-254 - 124).toBe(-378)
    expect(350 - 230).toBe(120)
  })
  it('flows 1222 − 1600 = −378', () => {
    expect(flowDifference()).toBe(-378)
    expect(flowDifference()).toBe(currentAccount())
  })
})

describe('UC18 ch12 — f12-3 real exchange rate', () => {
  it('7.08 % real appreciation', () => {
    const r = realRateSteps()
    expect(r.nominal).toBeCloseTo(1.05, 12)
    expect(r.levels[2]).toBeCloseTo(1.0815, 12)
    expect(r.foreign).toBeCloseTo(0.990099, 6)
    expect(r.final).toBeCloseTo(1.0708, 4)
    expect(r.approximation).toBeCloseTo(7, 9)
  })
})

describe('UC18 ch12 — f12-4 J-curve', () => {
  it('NX path t = 0..8', () => {
    const expected = [-5.52, -3.88, -2.22, -0.56, 1.12, 2.8, 4.49, 4.49, 4.49]
    expected.forEach((v, t) => expect(jCurve(t).nx).toBeCloseTo(v, 2))
  })
  it('elasticity sum 0.5 → 1.4 and sign flips between t = 3 and 4', () => {
    expect(jCurve(0).sum).toBeCloseTo(0.5, 12)
    expect(jCurve(6).sum).toBeCloseTo(1.4, 12)
    expect(jCurve(3).sum).toBeLessThan(1)
    expect(jCurve(4).sum).toBeGreaterThan(1)
    expect(jCurve(3).nx).toBeLessThan(0)
    expect(jCurve(4).nx).toBeGreaterThan(0)
  })
  it('endpoints in the chapter text: 102.13 − 107.65 and 108.79 − 104.30', () => {
    expect(100 * 0.9 ** -0.2).toBeCloseTo(102.13, 2)
    expect(100 * 0.9 ** -0.7).toBeCloseTo(107.65, 2)
    expect(100 * 0.9 ** -0.8).toBeCloseTo(108.79, 2)
    expect(100 * 0.9 ** -0.4).toBeCloseTo(104.3, 2)
  })
})

describe('UC18 ch12 — i12-1 Marshall-Lerner', () => {
  it('defaults: ξ = 0.7, m = 0.5, d = 10 %', () => {
    expect(netExports(0.9, 0.7, 0.5)).toBeCloseTo(2.24, 2)
    expect(nxSlope(0.7, 0.5)).toBeCloseTo(-20, 9)
    expect(marshallLerner(0.7, 0.5)).toBe('holds')
  })
  it('d = 0 gives exactly zero and balanced trade for any elasticities', () => {
    for (const [xi, m] of [[0, 0], [2, 2], [0.7, 0.5]]) expect(netExports(1, xi, m)).toBeCloseTo(0, 12)
  })
  it('status classes and numerical slope', () => {
    expect(marshallLerner(0.4, 0.4)).toBe('fails')
    expect(marshallLerner(0.5, 0.5)).toBe('borderline')
    expect(marshallLerner(0.5, 0.504)).toBe('borderline')
    const h = 1e-6
    const numeric = (netExports(1 + h, 0.7, 0.5)! - netExports(1 - h, 0.7, 0.5)!) / (2 * h)
    expect(numeric).toBeCloseTo(nxSlope(0.7, 0.5), 4)
  })
  it('depreciation improves NX iff ξ + m > 1', () => {
    expect(netExports(0.9, 0.3, 0.3)!).toBeLessThan(0)
    expect(netExports(0.9, 1, 1)!).toBeGreaterThan(0)
  })
  it('never NaN on the plotted range', () => {
    for (const eps of [0.7, 1, 1.3]) for (const [xi, m] of [[0, 0], [2, 2], [0, 2], [2, 0]]) expect(Number.isFinite(netExports(eps, xi, m)!)).toBe(true)
    expect(netExports(0, 1, 1)).toBeNull()
  })
})

describe('UC18 ch12 — f12-5 UIP', () => {
  it('points', () => {
    expect(uipRate(0.8, 0, 0.02)).toBeCloseTo(0.7843, 4)
    expect(uipRate(0.8, 0.02, 0.02)).toBeCloseTo(0.8, 12)
    expect(uipRate(0.8, 0.05, 0.02)).toBeCloseTo(0.8235, 4)
    expect(uipRate(0.8, 0.1, 0.02)).toBeCloseTo(0.8627, 4)
    expect(uipRate(0.84, 0.05, 0.02)).toBeCloseTo(0.8647, 4)
  })
})

describe('UC18 ch12 — i12-2 yield curves', () => {
  it('defaults', () => {
    const r = yieldImplied(BASE_YIELDS)!
    expect(r.E1e).toBeCloseTo(0.5, 12)
    expect(r.E2e).toBeCloseTo(0.5196, 4)
    expect(r.total * 100).toBeCloseTo(3.92, 2)
    expect(r.year1).toBeCloseTo(0, 12)
    expect(r.f * 100).toBeCloseTo(4.01, 2)
    expect(r.fs * 100).toBeCloseTo(8.09, 2)
    expect(r.residual).toBeLessThan(1e-9)
  })
  it('chapter example: UK 4 % vs US 2 %: E2e ≈ 1.635', () => {
    const r = yieldImplied({ i1: 0.03, i1s: 0.03, y2: 0.04, y2s: 0.02, E0: 1.7 })!
    expect(r.E2e).toBeCloseTo(1.635, 3)
  })
  it('consistency holds for any admissible inputs', () => {
    for (const i1 of [0, 0.05, 0.1]) for (const y2s of [0, 0.04, 0.1]) expect(yieldImplied({ i1, i1s: 0.01, y2: 0.03, y2s, E0: 1.2 })!.residual).toBeLessThan(1e-9)
  })
  it('rates at or below −90 % are rejected', () => {
    expect(yieldImplied({ ...BASE_YIELDS, y2: -0.9 })).toBeNull()
    expect(yieldImplied({ ...BASE_YIELDS, i1s: -0.95 })).toBeNull()
    expect(yieldImplied({ ...BASE_YIELDS, y2: -0.89 })).not.toBeNull()
  })
})
