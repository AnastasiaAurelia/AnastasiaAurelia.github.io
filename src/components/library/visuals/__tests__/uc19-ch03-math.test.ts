import { describe, expect, it } from 'vitest'
import { F33_HIST } from '../uc19/data-ch02-03'
import { F34_DATA, F34_SALE_YEAR, SIX_WORKERS, f33Bars, f33Peak, f33Sd, ols, popRegression, simulateSlope, slopeDesign, slopeSe, slopeTheory, sstX, ssrLine } from '../uc19/math-ch03'

describe('UC19 ch3 — f3-1 population regression', () => {
  it('beta = 23/190, alpha = 0.923684, gaps and the point of means', () => {
    const r = popRegression()
    expect(r.EX).toBeCloseTo(13.6, 12)
    expect(r.EY).toBeCloseTo(2.57, 12)
    expect(r.beta).toBeCloseTo(23 / 190, 12)
    expect(r.alpha).toBeCloseTo(0.923684, 6)
    expect(r.line.map((v) => +v.toFixed(5))).toEqual([2.37632, 2.61842, 2.86053])
    expect(r.gap.map((v) => +v.toFixed(5))).toEqual([0.02368, -0.11842, 0.03947])
    expect(r.alpha + r.beta * r.EX).toBeCloseTo(r.EY, 12)
    expect(r.alpha + r.beta * 11).toBeCloseTo(2.25526, 5)
    expect(r.alpha + r.beta * 17).toBeCloseTo(2.98158, 5)
    // probability-weighted gaps sum to zero
    expect(0.5 * r.gap[0] + 0.2 * r.gap[1] + 0.3 * r.gap[2]).toBeCloseTo(0, 12)
  })
})

describe('UC19 ch3 — f3-2 / i3-1 OLS on the six workers', () => {
  it('alpha 0.2, beta 1.15, SSR 3.10, R² 0.9446, residuals', () => {
    const f = ols(SIX_WORKERS)
    expect(f.beta).toBeCloseTo(1.15, 12)
    expect(f.alpha).toBeCloseTo(0.2, 12)
    expect(f.ssr).toBeCloseTo(3.1, 10)
    expect(f.r2).toBeCloseTo(0.9446, 4)
    expect(f.fitted.map((v) => +v.toFixed(1))).toEqual([9.4, 11.7, 14, 14, 16.3, 18.6])
    expect(f.resid.map((v) => +v.toFixed(1))).toEqual([-0.4, 0.3, -1, 1, 0.7, -0.6])
    expect(f.xbar).toBe(12)
    expect(f.ybar).toBe(14)
    expect(f.resid.reduce((s, e) => s + e, 0)).toBeCloseTo(0, 12)
    expect(f.resid.reduce((s, e, i) => s + SIX_WORKERS[i].x * e, 0)).toBeCloseTo(0, 12)
  })
  it('manual line a = 2, b = 1: residuals −1 0 −1 1 1 0 and SSR 4', () => {
    expect(ssrLine(SIX_WORKERS, 2, 1)).toBeCloseTo(4, 12)
    expect(SIX_WORKERS.map((p) => p.y - 2 - p.x)).toEqual([-1, 0, -1, 1, 1, 0])
  })
  it('no line beats OLS', () => {
    const f = ols(SIX_WORKERS)
    for (const [a, b] of [[0, 1.2], [0.5, 1.1], [3, 0.9], [-5, 1.5], [f.alpha! + 0.01, f.beta!]]) {
      expect(ssrLine(SIX_WORKERS, a, b)).toBeGreaterThanOrEqual(f.ssr! - 1e-12)
    }
  })
  it('edge cases: equal x, equal y, two points', () => {
    const vertical = ols([{ x: 3, y: 1 }, { x: 3, y: 5 }])
    expect(vertical.beta).toBeNull()
    expect(vertical.ssr).toBeNull()
    const flat = ols([{ x: 1, y: 4 }, { x: 2, y: 4 }, { x: 5, y: 4 }])
    expect(flat.beta).toBeCloseTo(0, 12)
    expect(flat.r2).toBeNull()
    const two = ols([{ x: 1, y: 2 }, { x: 4, y: 11 }])
    expect(two.beta).toBeCloseTo(3, 12)
    expect(two.ssr).toBeCloseTo(0, 12)
  })
})

describe('UC19 ch3 — f3-3 two designs (seed 314)', () => {
  it('theory: SST 165 and 660, sd and normal peaks', () => {
    expect(sstX(slopeDesign(20, 1))).toBeCloseTo(165, 9)
    expect(sstX(slopeDesign(20, 2))).toBeCloseTo(660, 9)
    expect(f33Sd('A')).toBeCloseTo(0.1557, 6)
    expect(f33Sd('B')).toBeCloseTo(0.07785, 6)
    expect(f33Peak('A')).toBeCloseTo(2.5622, 3)
    expect(f33Peak('B')).toBeCloseTo(5.1245, 3)
  })
  it('embedded histograms: 5000 slopes centred on 0.5 with the theoretical sd', () => {
    for (const d of ['A', 'B'] as const) {
      const h = F33_HIST[d]
      expect(h.counts).toHaveLength(50)
      expect(h.counts.reduce((a, b) => a + b, 0) + h.outside).toBe(5000)
      expect(h.mean).toBeCloseTo(0.5, 2)
      expect(Math.abs(h.sd - f33Sd(d)) / f33Sd(d)).toBeLessThan(0.06)
      expect(f33Bars(d).reduce((s, b) => s + b.d * (b.x1 - b.x0), 0)).toBeCloseTo(1, 2)
    }
  })
})

describe('UC19 ch3 — f3-4 wine regression', () => {
  it('slope 0.031386, intercept 3.32807, se 0.0026, R² 0.924, reference intercept 3.3850', () => {
    const f = ols(F34_DATA)
    expect(f.n).toBe(14)
    expect(f.beta).toBeCloseTo(0.031386, 5)
    expect(f.alpha).toBeCloseTo(3.32807, 4)
    expect(f.r2).toBeCloseTo(0.924, 3)
    expect(slopeSe(F34_DATA)).toBeCloseTo(0.0026, 4)
    expect(f.xbar).toBeCloseTo(41.071, 3)
    expect(f.ybar).toBeCloseTo(4.6171, 4)
    expect(f.ybar - 0.03 * f.xbar).toBeCloseTo(3.385, 3)
    expect(f.alpha! + f.beta! * 110).toBeCloseTo(6.781, 3)
    expect([4, 24, 44, 64, 84, 104].map((j) => F34_SALE_YEAR - j)).toEqual([1982, 1962, 1942, 1922, 1902, 1882])
  })
})

describe('UC19 ch3 — i3-2 slope laboratory', () => {
  it('default theoretical readouts', () => {
    const t = slopeTheory(20, 1, 2, 'normal')
    expect(t.sst).toBeCloseTo(165, 9)
    expect(t.trueSd).toBeCloseTo(0.1557, 4)
    expect(t.conventional).toBeCloseTo(0.1557, 4)
    const h = slopeTheory(20, 1, 2, 'heteroskedastic')
    expect(h.trueSd).toBeCloseTo(0.16814, 5)
    expect(h.trueSd! ** 2).toBeCloseTo(0.028272, 6)
    expect(h.conventional).toBeCloseTo(0.1557, 4)
  })
  it('SST_X = k² (n/10) 82.5, including the smallest design', () => {
    expect(sstX(slopeDesign(10, 0.25))).toBeCloseTo(0.0625 * 82.5, 9)
    expect(sstX(slopeDesign(400, 3))).toBeCloseTo(9 * 40 * 82.5, 6)
  })
  it('simulation is seeded and centred; robust ses behave under heteroskedasticity', () => {
    const a = simulateSlope(20, 1, 2, 'normal', 1500, 1)!
    const b = simulateSlope(20, 1, 2, 'normal', 1500, 1)!
    expect(a.betas).toEqual(b.betas)
    expect(Math.abs(a.meanBeta - 0.5)).toBeLessThan(0.02)
    expect(Math.abs(a.sdBeta - 0.1557) / 0.1557).toBeLessThan(0.1)
    expect(a.covConv).toBeGreaterThan(0.92)
    expect(a.covConv).toBeLessThan(0.98)
    const h = simulateSlope(40, 1, 3, 'heteroskedastic', 3000, 2)!
    expect(h.covRobust).toBeGreaterThan(h.covConv - 0.005)
    const sk = simulateSlope(60, 1, 2, 'skewed', 1500, 3)!
    expect(Math.abs(sk.meanBeta - 0.5)).toBeLessThan(0.03)
    expect(sk.sample.x).toHaveLength(60)
  })
  it('heteroskedastic errors keep the average variance sigma²', () => {
    const xs = slopeDesign(20, 1)
    const sds = xs.map((x) => (2 * Math.abs(x)) / Math.sqrt(38.5))
    expect(sds.reduce((s, v) => s + v * v, 0) / sds.length).toBeCloseTo(4, 9)
  })
})
