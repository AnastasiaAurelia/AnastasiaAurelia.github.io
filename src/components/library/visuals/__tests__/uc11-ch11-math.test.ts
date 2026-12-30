import { describe, expect, it } from 'vitest'
import {
  F111_ASSETS,
  F112,
  F112_DRIFT,
  F113_POINTS,
  I111_DEFAULT,
  amplification,
  frontier,
  gainLossRatio,
  gaussTail,
  loopGain,
  loopStatus,
  minVarWeight,
  mix,
  partialSums,
  powerTail,
  sharpe,
  tangent,
  tippingFraction,
  type TwoAsset,
} from '../uc11/math-ch11'

const A = (rho: number): TwoAsset => ({ ...F111_ASSETS, rho })

describe('f11-1 two-asset frontier', () => {
  it('key values from the spec', () => {
    const p3 = mix(A(0.3), 0.6)
    expect(p3.sigma).toBeCloseTo(0.11349, 5)
    expect(p3.R).toBeCloseTo(0.064, 12)
    expect(mix(A(1), 0.6).sigma).toBeCloseTo(0.14, 12)
    expect(mix(A(0), 0.6).sigma).toBeCloseTo(0.1, 12)
    expect(mix(A(-1), 0.6).sigma).toBeCloseTo(0.02, 12)
  })
  it('minimum-variance points', () => {
    const m0 = mix(A(0), minVarWeight(A(0))!)
    expect(m0.sigma).toBeCloseTo(0.0894, 4)
    expect(m0.R).toBeCloseTo(0.052, 12)
    const m3 = mix(A(0.3), minVarWeight(A(0.3))!)
    expect(minVarWeight(A(0.3))).toBeCloseTo(0.8947, 4)
    expect(m3.sigma).toBeCloseTo(0.0979, 4)
    expect(m3.R).toBeCloseTo(0.0463, 4)
    const mm = mix(A(-1), minVarWeight(A(-1))!)
    expect(minVarWeight(A(-1))).toBeCloseTo(2 / 3, 12)
    expect(mm.sigma).toBeLessThan(1e-9)
    expect(mm.R).toBeCloseTo(0.06, 12)
  })
  it('frontier grid', () => {
    const f = frontier(A(0))
    expect(f.length).toBe(201)
    expect(f[0].w1).toBe(0)
    expect(f[200].w1).toBe(1)
    expect(Math.min(...f.map((p) => p.sigma))).toBeGreaterThan(0.089)
  })
  it('ρ = 1 and σ1 = σ2 has no unique minimum-variance weight; ρ = 1, σ1 ≠ σ2 is a boundary weight', () => {
    expect(minVarWeight({ ...A(1), s1: 0.1, s2: 0.1 })).toBeNull()
    expect(minVarWeight(A(1))).toBeCloseTo(2, 9)
  })
})

describe('i11-1 defaults', () => {
  const d = I111_DEFAULT
  const a: TwoAsset = { R1: d.R1, R2: d.R2, s1: d.s1, s2: d.s2, rho: d.rho }
  it('current mix and Sharpe', () => {
    const c = mix(a, d.w1)
    expect(c.R).toBeCloseTo(0.064, 12)
    expect(c.sigma).toBeCloseTo(0.1135, 4)
    expect(sharpe(c.R, c.sigma, d.rf)!).toBeCloseTo(0.388, 3)
  })
  it('tangent portfolio', () => {
    const t = tangent(a, d.rf)
    expect(t.kind).toBe('ok')
    expect(t.w1!).toBeCloseTo(0.32, 2)
    expect(t.w2!).toBeCloseTo(0.68, 2)
    expect(t.R!).toBeCloseTo(0.0808, 4)
    expect(t.sigma!).toBeCloseTo(0.1488, 4)
    expect(t.sharpe!).toBeCloseTo(0.409, 3)
  })
  it('tangent edge cases', () => {
    expect(tangent({ ...a, rho: 1 }, 0.02).kind).toBe('singular')
    expect(tangent({ ...a, rho: -1 }, 0.02).kind).toBe('singular')
    expect(tangent(a, 0.06).kind).toBe('ok')
    expect(tangent({ ...a, R1: 0.01, R2: 0.02 }, 0.05).kind).toBe('rfAboveBoth')
    // Σ⁻¹(μ − Rf·1) sums to zero when the excess returns are exactly offsetting
    expect(['zeroDenominator', 'ok']).toContain(tangent({ ...a, R1: 0.04, R2: 0.04, s1: 0.1, s2: 0.1 }, 0.04).kind)
  })
  it('Sharpe undefined at zero volatility', () => {
    expect(sharpe(0.06, 0, 0.02)).toBeNull()
  })
})

describe('f11-2 rebalancing', () => {
  it('sleeve values', () => {
    expect(F112.hold.y1.total).toBe(1.25)
    expect(F112.hold.y2.total).toBe(1)
    expect(F112.rebalance.after.a1).toBe(0.625)
    expect(F112.rebalance.y2.total).toBe(1.5625)
    expect(F112_DRIFT).toBeCloseTo(0.8, 12)
  })
  it('follows from the returns', () => {
    const a1 = 0.5 * 2 * 0.5
    expect(a1).toBe(0.5)
    expect(0.625 * 0.5).toBe(0.3125)
    expect(0.625 * 2).toBe(1.25)
  })
})

describe('f11-3 gain-loss', () => {
  it('ratios', () => {
    const [x, y, c] = F113_POINTS
    expect(gainLossRatio(x.G, x.L)).toBeCloseTo(0.111, 3)
    expect(gainLossRatio(y.G, y.L)).toBeCloseTo(0.098, 3)
    expect(gainLossRatio(c.G, c.L)).toBeCloseTo(0.2, 12)
    expect(x.G - x.L).toBeCloseTo(x.mean, 12)
  })
})

describe('i11-2 feedback loop', () => {
  it('default readouts', () => {
    const g = loopGain(1, 0.2, 1.2, 0.5)
    expect(g).toBeCloseTo(0.7, 12)
    expect(amplification(g)!).toBeCloseTo(3.33, 2)
    expect(tippingFraction(1, 0.2, 1.2)).toEqual({ kind: 'ok', value: expect.closeTo(0.8, 12) })
    expect(loopStatus(g)).toBe('stable')
  })
  it('status near and beyond the tipping point', () => {
    expect(loopStatus(1.0005)).toBe('tipping')
    expect(loopStatus(0.9995)).toBe('tipping')
    expect(loopStatus(1.2)).toBe('unstable')
    expect(amplification(1.2)).toBeNull()
  })
  it('tipping fraction edge cases', () => {
    expect(tippingFraction(1, 0.5, 0.5).kind).toBe('notMoreReactive')
    expect(tippingFraction(1, 0.5, 0.4).kind).toBe('notMoreReactive')
    expect(tippingFraction(0.2, 0, 1).kind).toBe('never') // 1/A = 5 > B_H
    expect(tippingFraction(3, 0.5, 1).kind).toBe('alwaysUnstable') // 1/A − B_L < 0
  })
  it('partial sums', () => {
    const s = partialSums(0.7, 30)
    expect(s.length).toBe(31)
    expect(s[0]).toBe(1)
    expect(s[1]).toBeCloseTo(1.7, 12)
    expect(s[30]).toBeCloseTo(1 / 0.3, 3)
    expect(partialSums(1, 30)[30]).toBe(31)
    expect(partialSums(2, 3)).toEqual([1, 3, 7, 15])
  })
})

describe('f11-4 tails', () => {
  it('power law', () => {
    expect(powerTail(2)).toBeCloseTo(0.447, 3)
    expect(powerTail(4)).toBeCloseTo(0.2, 3)
    expect(powerTail(10)).toBeCloseTo(0.069, 3)
    expect(powerTail(4) / powerTail(2)).toBeCloseTo(2 ** -1.161, 12)
    expect(powerTail(20) / powerTail(10)).toBeCloseTo(2 ** -1.161, 12)
  })
  it('Gaussian', () => {
    expect(gaussTail(2)).toBeCloseTo(0.02275, 5)
    expect(gaussTail(4)).toBeCloseTo(3.17e-5, 7)
    expect(gaussTail(2) / gaussTail(4)).toBeCloseTo(718, 0)
    expect(gaussTail(5)).toBeCloseTo(2.87e-7, 9)
  })
})
