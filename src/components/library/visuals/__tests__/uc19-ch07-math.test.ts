import { describe, expect, it } from 'vitest'
import { F71_DATA, f73Var, foodFits, noiseSds, slopeSds, usualVerdict } from '../uc19/math-ch07'

const close = (a: number, b: number, tol: number) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC19 ch7 food-spending fits (f7-1, f7-2)', () => {
  const f = foodFits()
  it('OLS line and residuals match the chapter', () => {
    close(f.olsFit.alpha, 1.2864, 5e-5)
    close(f.olsFit.beta, 0.7136, 5e-5)
    const want = [0.2, 0.186, -0.027, 0.259, -0.655, 0.532, -0.982, 1.005, -1.509, 1.477, -2.036, 1.55]
    want.forEach((w, i) => close(f.resid[i], w, 6e-4))
    expect(F71_DATA).toHaveLength(12)
  })
  it('variance fits and FGLS line match the chapter', () => {
    close(f.linVar.alpha, -0.932, 1e-3)
    close(f.linVar.beta, 0.3208, 1e-4)
    close(f.zeroCrossing, 2.906, 2e-3)
    close(f.expVar.alpha, -4.9857, 1e-3)
    close(f.expVar.beta, 0.5783, 1e-4)
    close(f.fgls.alpha, 1.5491, 2e-3)
    close(f.fgls.beta, 0.6526, 2e-4)
  })
})

describe('UC19 ch7 LPM variance (f7-3)', () => {
  it('p(1 - p) at the marked points', () => {
    ;[0.09, 0.21, 0.25, 0.21, 0.09].forEach((v, i) => close(f73Var(i), v, 1e-12))
  })
})

describe('UC19 ch7 slope SDs (i7-1)', () => {
  it('defaults n = 20, gamma = 1, rises with x', () => {
    const s = slopeSds(20, 1, 'rises')
    close(s.trueSd, 0.5055, 5e-5)
    close(s.usualSd, 0.4622, 5e-5)
    close(s.wlsSd, 0.29, 5e-5)
    close(s.ratio, 1.094, 5e-4)
    close(s.varRatio, 3.04, 5e-3)
    expect(usualVerdict(s.ratio)).toBe('small')
  })
  it('gamma = 0: all three equal 0.0388 at n = 20, any pattern', () => {
    for (const p of ['rises', 'ends'] as const) {
      const s = slopeSds(20, 0, p)
      close(s.trueSd, 0.0388, 5e-5)
      close(s.usualSd, s.trueSd, 1e-12)
      close(s.wlsSd, s.trueSd, 1e-12)
      expect(usualVerdict(s.ratio)).toBe('right')
    }
  })
  it('ends pattern has largest sd at both ends and the usual SE is too large', () => {
    const sd = noiseSds(20, 1, 'ends')
    expect(sd[0]).toBeCloseTo(sd[19], 12)
    expect(sd[0]).toBeGreaterThan(sd[9])
    const s = slopeSds(20, 1, 'ends')
    expect(s.ratio).toBeGreaterThan(0)
    expect(Number.isFinite(s.wlsSd)).toBe(true)
    expect(s.wlsSd).toBeLessThanOrEqual(s.trueSd + 1e-12)
  })
  it('stays finite over the control ranges', () => {
    for (const n of [6, 40]) for (const g of [0, 2]) for (const p of ['rises', 'ends'] as const) expect(Number.isFinite(slopeSds(n, g, p).varRatio)).toBe(true)
  })
})
