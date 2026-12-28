import { describe, expect, it } from 'vitest'
import {
  CHI2_2_95,
  F111_CROSS,
  F111_LINE,
  F111_MIN_RISK,
  F112_X,
  F112_Y,
  F113_FIT,
  F113_NORMAL,
  F113_P,
  F113_RESID,
  F113_Y,
  F115,
  candidateIsLs,
  dot3,
  ellipse95,
  f111Cloud,
  f111Gap,
  f115Ellipse,
  f115Form,
  fwerBonferroni,
  fwerUncorrected,
  fwerUnion,
  inflation,
  lsFit,
  norm3,
  penalty,
  planePoint,
  pointsHit,
  quadForm,
  residuals,
  rss,
  simulatePairs,
} from '../uc03/math-ch11'
import { betaInc, tUpper } from '../uc03/special'

describe('UC03 ch11 — f11-1 best line for Y = X² + η', () => {
  it('line, crossings and gaps', () => {
    expect(F111_LINE(0)).toBeCloseTo(-0.1667, 4)
    expect(F111_LINE(1)).toBeCloseTo(0.8333, 4)
    expect(F111_CROSS[0]).toBeCloseTo(0.2113, 4)
    expect(F111_CROSS[1]).toBeCloseTo(0.7887, 4)
    expect(F111_LINE(F111_CROSS[0])).toBeCloseTo(0.0447, 4)
    expect(F111_LINE(F111_CROSS[1])).toBeCloseTo(0.622, 3)
    expect(f111Gap(0)).toBeCloseTo(1 / 6, 12)
    expect(f111Gap(1)).toBeCloseTo(1 / 6, 12)
    expect(f111Gap(0.5)).toBeCloseTo(-1 / 12, 12)
    expect(f111Gap(F111_CROSS[0])).toBeCloseTo(0, 12)
    expect(F111_MIN_RISK).toBeCloseTo(0.0156, 4)
  })
  it('the fixed cloud is reproducible, finite and has 200 points in [0, 1]', () => {
    const a = f111Cloud()
    expect(a).toEqual(f111Cloud())
    expect(a.length).toBe(200)
    expect(a.every(([x, y]) => x >= 0 && x < 1 && Number.isFinite(y))).toBe(true)
    // all points inside the figure's y-window
    expect(a.every(([, y]) => y > -0.35 && y < 1.25)).toBe(true)
  })
})

describe('UC03 ch11 — f11-2 / i11-1 least squares', () => {
  const fit = lsFit(F112_X, F112_Y)
  it('LS line 1.3 + 0.9x, RSS 1.9, residuals, point of averages', () => {
    expect(fit.ok).toBe(true)
    expect(fit.a).toBeCloseTo(1.3, 12)
    expect(fit.b).toBeCloseTo(0.9, 12)
    expect([fit.xbar, fit.ybar]).toEqual([3, 4])
    expect(rss(F112_X, F112_Y, fit.a, fit.b)).toBeCloseTo(1.9, 12)
    const r = residuals(F112_X, F112_Y, fit.a, fit.b)
    const want = [-0.2, -0.1, 1.0, -0.9, 0.2]
    r.forEach((v, i) => expect(v).toBeCloseTo(want[i], 12))
    expect(rss(F112_X, F112_Y, 1, 1)).toBeCloseTo(2, 12)
  })
  it('RSS(t) = RSS_LS + penalty for arbitrary candidates and arbitrary data', () => {
    expect(penalty(F112_X, fit, 1, 1)).toBeCloseTo(0.1, 12)
    expect(pointsHit(F112_X, F112_Y, 1, 1)).toBe(3)
    for (const [ac, bc] of [[-3, 2], [4.5, -1.5], [1.3, 0.9], [0, 0]]) {
      expect(rss(F112_X, F112_Y, ac, bc)).toBeCloseTo(rss(F112_X, F112_Y, fit.a, fit.b) + penalty(F112_X, fit, ac, bc), 10)
    }
    const x = [0.5, 1.7, 2.2, 5.9, 4.1]
    const y = [-1.5, 7.2, 3.3, 0.4, 9.9]
    const f2 = lsFit(x, y)
    expect(rss(x, y, 2, -0.7)).toBeCloseTo(rss(x, y, f2.a, f2.b) + penalty(x, f2, 2, -0.7), 10)
  })
  it('S_xx = 0 is not identifiable; candidate = LS to 3 decimals is detected', () => {
    const bad = lsFit([2, 2, 2, 2, 2], F112_Y)
    expect(bad.ok).toBe(false)
    expect(Number.isNaN(bad.b)).toBe(true) // the UI must show "—", never this value
    expect(candidateIsLs(fit, 1.3, 0.9)).toBe(true)
    expect(candidateIsLs(fit, 1.3004, 0.9)).toBe(true)
    expect(candidateIsLs(fit, 1, 1)).toBe(false)
    expect(candidateIsLs(bad, 1, 1)).toBe(false)
  })
})

describe('UC03 ch11 — f11-3 projection in R³', () => {
  it('P Y = (1.5, 2, 2.5), residual ∝ (1, −2, 1), Pythagoras 14 = 12.5 + 1.5', () => {
    expect(F113_FIT).toEqual([1.5, 2, 2.5].map((v) => expect.closeTo(v, 12)))
    expect(F113_RESID[0]).toBeCloseTo(-0.5, 12)
    expect(F113_RESID[1]).toBeCloseTo(1, 12)
    expect(F113_RESID[2]).toBeCloseTo(-0.5, 12)
    expect(norm3(F113_Y)).toBeCloseTo(Math.sqrt(14), 12)
    expect(norm3(F113_FIT) ** 2).toBeCloseTo(12.5, 12)
    expect(norm3(F113_RESID) ** 2).toBeCloseTo(1.5, 12)
    expect(norm3(F113_Y)).toBeCloseTo(3.742, 3)
    expect(norm3(F113_FIT)).toBeCloseTo(3.536, 3)
    expect(norm3(F113_RESID)).toBeCloseTo(1.225, 3)
    expect(dot3(F113_FIT, F113_RESID)).toBeCloseTo(0, 12)
    expect(dot3(F113_RESID, F113_NORMAL)).toBeCloseTo(-0.5 * 6, 12)
  })
  it('P is symmetric and idempotent; the fit lies in the plane', () => {
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) expect(F113_P[i][j]).toBeCloseTo(F113_P[j][i], 12)
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++) expect(F113_P[i].reduce((s, v, k) => s + v * F113_P[k][j], 0)).toBeCloseTo(F113_P[i][j], 12)
    // plane normal (1, −2, 1) is orthogonal to every plane point
    expect(dot3(planePoint(1.7, -0.9), F113_NORMAL)).toBeCloseTo(0, 12)
    // fit = 2·1 + 0.5·x: s = 2, t = 0.5
    expect(planePoint(2, 0.5)).toEqual([1.5, 2, 2.5])
  })
})

describe('UC03 ch11 — i11-2 variance inflation', () => {
  it('defaults and the quoted check values', () => {
    const d = inflation(0, 20, 1)
    expect(d.inflation).toBeCloseTo(1, 3)
    expect(d.gamma2).toBeCloseTo(0.05, 4)
    expect(d.sd).toBeCloseTo(0.2236, 4)
    expect(d.half).toBeCloseTo(0.4383, 4)
    expect(d.corr).toBe(0)
    const a = inflation(0.9, 20, 1)
    expect(a.inflation).toBeCloseTo(5.263, 3)
    expect(a.gamma2).toBeCloseTo(0.2632, 4)
    expect(a.sd).toBeCloseTo(0.513, 4)
    expect(a.half).toBeCloseTo(1.0054, 4)
    expect(a.corr).toBeCloseTo(-0.9, 12)
    const b = inflation(0.5, 20, 1)
    expect(b.inflation).toBeCloseTo(1.333, 3)
    expect(b.gamma2).toBeCloseTo(0.0667, 4)
    expect(b.sd).toBeCloseTo(0.2582, 4)
    expect(b.half).toBeCloseTo(0.5061, 4)
    expect(inflation(0.99, 20, 1).inflation).toBeCloseTo(50.25, 2)
    expect(inflation(-0.99, 20, 1).inflation).toBeCloseTo(50.25, 2)
  })
  it('ellipse boundary satisfies dᵀ (n/σ²) [[1, r], [r, 1]] d = 5.991465', () => {
    for (const [r, n, s] of [[0, 20, 1], [0.9, 20, 1], [-0.6, 50, 2.5], [0.99, 5, 0.1]]) {
      for (const p of ellipse95(r, n, s, 60)) expect(quadForm(p, r, n, s)).toBeCloseTo(CHI2_2_95, 8)
    }
  })
  it('semi-axes: σ√(5.991465/(n(1 ± r)))', () => {
    const e = inflation(0.5, 20, 1)
    expect(e.semiPlus).toBeCloseTo(Math.sqrt(5.991465 / 30), 12)
    expect(e.semiMinus).toBeCloseTo(Math.sqrt(5.991465 / 10), 12)
  })
  it('simulated pairs have the stated covariance (large m) and are reproducible', () => {
    const p = simulatePairs(0.7, 20, 1, 3, 20000)
    expect(p).toEqual(simulatePairs(0.7, 20, 1, 3, 20000))
    const v = 1 / (20 * (1 - 0.49))
    const m = p.length
    const v2 = p.reduce((s, q) => s + q[0] * q[0], 0) / m
    const v3 = p.reduce((s, q) => s + q[1] * q[1], 0) / m
    const c = p.reduce((s, q) => s + q[0] * q[1], 0) / m
    expect(v2 / v).toBeCloseTo(1, 1)
    expect(v3 / v).toBeCloseTo(1, 1)
    expect(c / v).toBeCloseTo(-0.7, 1)
    expect(simulatePairs(0.7, 20, 1, 4)).not.toEqual(simulatePairs(0.7, 20, 1, 3))
    expect(simulatePairs(0.7, 20, 1, 4).length).toBe(300)
  })
})

describe('UC03 ch11 — f11-4 family-wise error rate', () => {
  it('quoted values', () => {
    expect(fwerUncorrected(1)).toBeCloseTo(0.05, 12)
    expect(fwerUncorrected(10)).toBeCloseTo(0.401, 3)
    expect(fwerUncorrected(13)).toBeCloseTo(0.4867, 4)
    expect(fwerUncorrected(14)).toBeCloseTo(0.5123, 4)
    expect(fwerUncorrected(20)).toBeCloseTo(0.6415, 4)
    expect(fwerUnion(20)).toBe(1)
    expect(fwerUnion(7)).toBeCloseTo(0.35, 12)
    expect(fwerBonferroni(10)).toBeCloseTo(0.0489, 4)
    expect(fwerBonferroni(20)).toBeCloseTo(0.0488, 4)
    for (let k = 1; k <= 20; k++) expect(fwerBonferroni(k)).toBeLessThanOrEqual(0.05 + 1e-12)
    expect(fwerUncorrected(13)).toBeLessThan(0.5)
  })
})

describe('UC03 ch11 — f11-5 F ellipse and Bonferroni rectangle', () => {
  it('constants are consistent with the F(2, 3) and t(3) laws', () => {
    // P(F_{2,3} > q) = 0.05 via the incomplete beta
    const q = F115.fQuantile
    expect(1 - betaInc(1, 1.5, (2 * q) / (2 * q + 3))).toBeCloseTo(0.05, 6)
    expect(2 * F115.sigma2 * q).toBeCloseTo(F115.rhs, 5)
    expect(tUpper(0.025, 3)).toBeCloseTo(F115.tQuantile, 5)
    expect(tUpper(0.05, 3) * F115.se[0]).toBeCloseTo(F115.tInterval[0], 5)
    expect(tUpper(0.05, 3) * F115.se[1]).toBeCloseTo(F115.tInterval[1], 5)
  })
  it('ellipse axes, rectangle and the origin outside both', () => {
    expect(Math.sqrt(F115.rhs / F115.a2)).toBeCloseTo(F115.semi[0], 5)
    expect(Math.sqrt(F115.rhs / F115.a3)).toBeCloseTo(F115.semi[1], 5)
    for (const p of f115Ellipse(40)) expect(f115Form(p)).toBeCloseTo(F115.rhs, 5)
    expect(F115.centre[0] - F115.tQuantile * F115.se[0]).toBeCloseTo(F115.rect[0][0], 5)
    expect(F115.centre[0] + F115.tQuantile * F115.se[0]).toBeCloseTo(F115.rect[0][1], 5)
    expect(F115.centre[1] - F115.tQuantile * F115.se[1]).toBeCloseTo(F115.rect[1][0], 5)
    expect(F115.centre[1] + F115.tQuantile * F115.se[1]).toBeCloseTo(F115.rect[1][1], 5)
    expect(f115Form([0, 0])).toBeCloseTo(F115.originForm, 12)
    expect(F115.originForm).toBeGreaterThan(F115.rhs)
    expect(F115.rect[0][0] > 0).toBe(true) // origin is left of the rectangle
  })
})
