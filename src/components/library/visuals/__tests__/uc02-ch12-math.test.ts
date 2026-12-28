import { describe, expect, it } from 'vitest'
import {
  alphaOf,
  batchSeed,
  betaOf,
  drawBatch,
  exactCoverage,
  f122Fit,
  F121_MAX,
  F121_THETA_HAT,
  fmtProb,
  intervalFor,
  levelCrossings,
  logLik,
  olsFit,
  rocA,
  rocB,
  rocPoint,
  tally,
  thresholdFromAlpha,
} from '../uc02/math-ch12'

const r4 = (v: number) => Number(v.toFixed(4))

describe('UC02 ch12 — f12-1 log-likelihood', () => {
  it('key values', () => {
    expect(r4(logLik(0.1))).toBe(-12.1629)
    expect(logLik(0.1)).toBeCloseTo(-12.163, 3)
    expect(logLik(3)).toBeCloseTo(-14.007, 3)
    expect(F121_THETA_HAT).toBeCloseTo(10 / 13, 14)
    expect(r4(F121_THETA_HAT)).toBe(0.7692)
    expect(r4(F121_MAX)).toBe(-6.3118)
  })
  it('is undefined (not drawn) for θ ≤ 0', () => {
    expect(Number.isNaN(logLik(0))).toBe(true)
    expect(Number.isNaN(logLik(-1))).toBe(true)
  })
  it('the maximum is at θ̂', () => {
    expect(logLik(F121_THETA_HAT)).toBeGreaterThan(logLik(F121_THETA_HAT - 0.01))
    expect(logLik(F121_THETA_HAT)).toBeGreaterThan(logLik(F121_THETA_HAT + 0.01))
  })
  it('one-unit drop crosses near 0.38 and 1.36 and the right arm is longer', () => {
    const { left, right } = levelCrossings(1)
    expect(left).toBeCloseTo(0.38, 2)
    expect(right).toBeCloseTo(1.36, 2)
    expect(logLik(left)).toBeCloseTo(F121_MAX - 1, 10)
    expect(logLik(right)).toBeCloseTo(F121_MAX - 1, 10)
    expect(right - F121_THETA_HAT).toBeGreaterThan(F121_THETA_HAT - left)
  })
})

describe('UC02 ch12 — f12-2 least squares', () => {
  const fit = f122Fit()
  it('linear fit', () => {
    expect(r4(fit.linear.slope)).toBe(40.5348)
    expect(r4(fit.linear.intercept)).toBe(-65.8617)
    expect(fit.linear.sse).toBeCloseTo(3455.0, 0)
    expect(fit.linear.r2).toBeCloseTo(0.956, 3)
  })
  it('quadratic fit (regress y on x²)', () => {
    expect(r4(fit.quad.slope)).toBe(4.0912)
    expect(r4(fit.quad.intercept)).toBe(-3.0745)
    expect(fit.quad.sse).toBeCloseTo(28.07, 2)
    expect(fit.quad.r2).toBeCloseTo(0.9996, 4)
    expect(fit.quad.intercept + fit.quad.slope * 100).toBeCloseTo(406.04, 2)
  })
  it('residuals of the line sum to zero and are orthogonal to x', () => {
    expect(fit.residuals).toHaveLength(5)
    expect(fit.residuals.reduce((s, v) => s + v, 0)).toBeCloseTo(0, 9)
    const xs = [0.8, 2.5, 5, 7.3, 9.1]
    expect(fit.residuals.reduce((s, v, i) => s + v * xs[i], 0)).toBeCloseTo(0, 9)
    expect(fit.residuals.reduce((s, v) => s + v * v, 0)).toBeCloseTo(fit.linear.sse, 9)
  })
  it('exact line recovered', () => {
    const f = olsFit([0, 1, 2, 3], [1, 3, 5, 7])
    expect(f.slope).toBeCloseTo(2, 12)
    expect(f.intercept).toBeCloseTo(1, 12)
    expect(f.r2).toBeCloseTo(1, 12)
  })
})

describe('UC02 ch12 — f12-3 ROC curves', () => {
  it('marked points on the LRT curve (n = 9)', () => {
    const [a1, b1] = rocA(4.935)
    expect([r4(a1), r4(b1)]).toEqual([0.05, 0.0877])
    const [a2, b2] = rocA(3)
    expect([r4(a2), r4(b2)]).toEqual([0.1587, 0.0228])
    const [a3, b3] = rocA(6)
    expect([r4(a3), r4(b3)]).toEqual([0.0228, 0.1587])
  })
  it('marked points on the single-observation curve', () => {
    const [a1, b1] = rocB(1.645)
    expect([r4(a1), r4(b1)]).toEqual([0.05, 0.7405])
    const [a2, b2] = rocB(1)
    expect([r4(a2), r4(b2)]).toEqual([0.1587, 0.5])
  })
  it('the LRT curve lies below the single-observation curve at every α', () => {
    for (let t = -8; t <= 20; t += 0.5) {
      const [a, b] = rocA(t)
      // single-observation β at the same α
      const [, bB] = rocB(invSf(Math.min(Math.max(a, 1e-12), 1 - 1e-12)))
      expect(b).toBeLessThanOrEqual(bB + 1e-12)
    }
  })
})

/** Φ⁻¹(1 − α) by bisection on the upper tail (test helper independent of the module under test). */
function invSf(alpha: number): number {
  let lo = -10
  let hi = 10
  for (let i = 0; i < 100; i++) {
    const m = (lo + hi) / 2
    // 1 − Φ(m) via rocB's first coordinate
    if (rocB(m)[0] > alpha) lo = m
    else hi = m
  }
  return (lo + hi) / 2
}

describe('UC02 ch12 — i12-1 confidence intervals', () => {
  it('exact coverage at the defaults (p = 0.3, n = 30, 95 %)', () => {
    expect(r4(exactCoverage(0.3, 30, '95', 'known'))).toBe(0.9298)
    expect(r4(exactCoverage(0.3, 30, '95', 'plugin'))).toBe(0.9529)
  })
  it('exact coverage at n = 100', () => {
    expect(r4(exactCoverage(0.3, 100, '95', 'known'))).toBe(0.9372)
    expect(r4(exactCoverage(0.3, 100, '95', 'plugin'))).toBe(0.9502)
  })
  it('interval construction', () => {
    const iv = intervalFor(9, 30, 0.3, '95', 'known')
    expect(iv.phat).toBeCloseTo(0.3, 14)
    expect(iv.half).toBeCloseTo((1.96 * Math.sqrt(0.21)) / Math.sqrt(30), 12)
    expect(iv.covers).toBe(true)
    // plug-in with all outcomes equal: zero width, a miss
    const z0 = intervalFor(0, 30, 0.3, '95', 'plugin')
    expect(z0.zeroWidth).toBe(true)
    expect(z0.covers).toBe(false)
    const zn = intervalFor(30, 30, 0.3, '95', 'plugin')
    expect(zn.zeroWidth).toBe(true)
    expect(zn.covers).toBe(false)
  })
  it('independent brute-force coverage (direct binomial sum)', () => {
    const logC = (n: number, k: number) => {
      let s = 0
      for (let i = 1; i <= k; i++) s += Math.log((n - k + i) / i)
      return s
    }
    for (const [p, n, level, mode] of [[0.05, 5, '90', 'known'], [0.5, 12, '99', 'plugin'], [0.95, 40, '95', 'known']] as const) {
      let s = 0
      for (let k = 0; k <= n; k++) {
        const iv = intervalFor(k, n, p, level, mode)
        if (iv.covers) s += Math.exp(logC(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p))
      }
      expect(exactCoverage(p, n, level, mode)).toBeCloseTo(s, 10)
    }
  })
  it('seeded batches are reproducible and long-run coverage approaches the exact value', () => {
    const a = drawBatch(0.3, 30, '95', 'known', 50, batchSeed(0))
    const b = drawBatch(0.3, 30, '95', 'known', 50, batchSeed(0))
    expect(a).toEqual(b)
    expect(a).toHaveLength(50)
    expect(drawBatch(0.3, 30, '95', 'known', 50, batchSeed(1))).not.toEqual(a)
    let covered = 0
    let total = 0
    for (let i = 0; i < 400; i++) {
      const t = tally(drawBatch(0.3, 30, '95', 'known', 200, batchSeed(i)))
      covered += t.covered
      total += t.total
    }
    expect(covered / total).toBeGreaterThan(0.92)
    expect(covered / total).toBeLessThan(0.94)
  })
  it('every drawn k lies in 0..n', () => {
    for (const iv of drawBatch(0.95, 5, '99', 'plugin', 200, 7)) {
      expect(iv.k).toBeGreaterThanOrEqual(0)
      expect(iv.k).toBeLessThanOrEqual(5)
    }
  })
})

describe('UC02 ch12 — i12-2 threshold trade-off', () => {
  it('defaults: n = 9, μ₁ = 1, α = 0.05', () => {
    const t = thresholdFromAlpha(0.05, 9)
    expect(t).toBeCloseTo(0.548, 3)
    expect(t * 9).toBeCloseTo(4.935, 3)
    expect(r4(alphaOf(t, 9))).toBe(0.05)
    expect(r4(betaOf(t, 9, 1))).toBe(0.0877)
  })
  it('β at other sample sizes (same α, μ₁)', () => {
    for (const [n, beta] of [[1, 0.7405], [4, 0.3613], [16, 0.0093]] as const) {
      const t = thresholdFromAlpha(0.05, n)
      // the spec's values use the rounded z = 1.645; with the exact z the n = 4 value is 0.3612 (|Δ| < 1e-4)
      expect(Math.abs(betaOf(t, n, 1) - beta)).toBeLessThan(1.5e-4)
    }
  })
  it('moving the threshold trades one error for the other', () => {
    expect(alphaOf(0.8, 9)).toBeLessThan(alphaOf(0.5, 9))
    expect(betaOf(0.8, 9, 1)).toBeGreaterThan(betaOf(0.5, 9, 1))
  })
  it('the trade-off curve passes through the current (α, β)', () => {
    const t = thresholdFromAlpha(0.05, 9)
    const [a, b] = rocPoint(t * 3, 9, 1)
    expect(a).toBeCloseTo(0.05, 12)
    expect(b).toBeCloseTo(betaOf(t, 9, 1), 12)
  })
  it('worded probabilities near 0 and 1', () => {
    expect(fmtProb(0.0877)).toBe('0.0877')
    expect(fmtProb(0.00004)).toBe('less than 0.0001')
    expect(fmtProb(0)).toBe('less than 0.0001')
    expect(fmtProb(0.99996)).toBe('greater than 0.9999')
    expect(fmtProb(NaN)).toBe('—')
  })
  it('extreme alpha keeps finite thresholds', () => {
    for (const a of [0.001, 0.5]) for (const n of [1, 50]) expect(Number.isFinite(thresholdFromAlpha(a, n))).toBe(true)
  })
})
