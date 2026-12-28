import { describe, expect, it } from 'vitest'
import {
  F121,
  F122_LAMBDA,
  F122_POINTS,
  F123,
  F124,
  activeSet,
  bestK,
  breakpoints,
  contour,
  contourLevel121,
  diamond,
  drawData,
  excess,
  f123Sample,
  f124Best,
  f124Bias2,
  f124Bound,
  f124Hstar,
  f124Risk,
  f124Var,
  hardThreshold,
  kStar,
  lambdaMax,
  lassoPath,
  lassoSolve,
  localAverage,
  localRisk,
  lsSolution,
  mean,
  pEmpty,
  qObj,
  residCorr,
  ridgeSolve,
  rss121,
  softThreshold,
  windowEstimate,
  windowFit,
  windowSize,
  gridIndex,
  type Prob2,
} from '../uc03/math-ch12'

const close = (a: number[], b: number[], d = 4) => a.forEach((v, i) => expect(v).toBeCloseTo(b[i], d))

describe('UC03 ch12 — f12-1 rank-deficient least squares', () => {
  it('RSS along the line, minimum-norm point and contours', () => {
    expect(F121.rssMin).toBeCloseTo(1.9286, 4)
    expect(rss121(...F121.minNorm)).toBeCloseTo(27 / 14, 12)
    expect(rss121(...F121.other1)).toBeCloseTo(27 / 14, 12)
    expect(rss121(...F121.other2)).toBeCloseTo(27 / 14, 12)
    close(F121.minNorm, [0.1857, 0.3714])
    expect(Math.hypot(...F121.minNorm)).toBeCloseTo(0.4153, 4)
    expect(F121.minNorm[0] * 2 + F121.minNorm[1] * -1).toBeCloseTo(0, 12) // ⟂ null direction
    close(F121.deltas.map(contourLevel121), [2.4886, 4.1686, 6.9686], 4)
    // RSS verified from scratch: columns x1 and 2·x1, Y = (1, 3, 2)
    const b = [0.4, 0.3]
    const fit = F121.x1.map((x) => (b[0] + 2 * b[1]) * x)
    const direct = F121.y.reduce((s, y, i) => s + (y - fit[i]) ** 2, 0)
    expect(rss121(b[0], b[1])).toBeCloseTo(direct, 10)
  })
})

describe('UC03 ch12 — f12-2 thresholds (λ = 2)', () => {
  it('worked examples 12.3 and 12.4', () => {
    expect(F122_POINTS.map((z) => hardThreshold(z, F122_LAMBDA))).toEqual([3.1, 0, 1.6, 0])
    close(F122_POINTS.map((z) => softThreshold(z, F122_LAMBDA)), [2.1, 0, 0.6, 0], 12)
  })
  it('jump at √2 and zero zone [−1, 1]', () => {
    expect(hardThreshold(1.4142, 2)).toBe(0)
    expect(hardThreshold(1.4143, 2)).toBe(1.4143)
    expect(hardThreshold(-1.5, 2)).toBe(-1.5)
    expect(softThreshold(1, 2)).toBe(0)
    expect(softThreshold(-3, 2)).toBe(-2)
  })
})

describe('UC03 ch12 — i12-1 exact Lasso', () => {
  const def: Prob2 = { rho: 0.5, c: [2, 1.5] }
  it('defaults: LS, Lasso, active set, residual correlations, λmax', () => {
    close(lsSolution(def), [1.6667, 0.6667])
    const b = lassoSolve(def, 1)
    close(b, [1.3333, 0.3333])
    expect(activeSet(b)).toBe('{1, 2}')
    expect(Math.abs(b[0]) + Math.abs(b[1])).toBeCloseTo(1.6667, 4)
    expect(lambdaMax(def)).toBeCloseTo(4, 12)
    close(residCorr(def, b), [0.5, 0.5])
  })
  it('λ = 2, 3, 4 and λ = 0', () => {
    close(lassoSolve(def, 2), [1, 0])
    expect(activeSet(lassoSolve(def, 2))).toBe('{1}')
    close(lassoSolve(def, 3), [0.5, 0])
    const z = lassoSolve(def, 4)
    expect(z).toEqual([0, 0])
    expect(Object.is(z[0], -0)).toBe(false)
    expect(activeSet(z)).toBe('none')
    expect(lassoSolve(def, 7)).toEqual([0, 0])
    close(lassoSolve(def, 0), lsSolution(def), 10)
  })
  it('ρ = −0.4, c = (1.2, 0.3)', () => {
    const p: Prob2 = { rho: -0.4, c: [1.2, 0.3] }
    close(lsSolution(p), [1.5714, 0.9286])
    close(lassoSolve(p, 0.5), [1.1548, 0.5119])
    close(lassoSolve(p, 2), [0.2, 0])
    expect(lambdaMax(p)).toBeCloseTo(2.4, 12)
    const path = lassoPath(p, 2.9, 400)
    const bp = breakpoints(p, path)
    const b2 = bp.find((q) => q.j === 1)!
    expect(b2.lambda).toBeCloseTo(39 / 35, 8)
    expect(bp.find((q) => q.j === 0)!.lambda).toBeCloseTo(2.4, 8)
  })
  it('optimality: KKT conditions and no better point on a grid', () => {
    for (const p of [def, { rho: -0.8, c: [-1, 2.2] } as Prob2, { rho: 0.9, c: [0.5, 2.9] } as Prob2]) {
      for (const lam of [0.3, 1, 2.5, 4.4]) {
        const b = lassoSolve(p, lam)
        const r = residCorr(p, b)
        for (const j of [0, 1]) {
          if (b[j] !== 0) expect(Math.abs(r[j] - (lam / 2) * Math.sign(b[j]))).toBeLessThan(1e-9)
          else expect(Math.abs(r[j])).toBeLessThanOrEqual(lam / 2 + 1e-9)
        }
        const obj = (v: [number, number]) => qObj(p, v) + lam * (Math.abs(v[0]) + Math.abs(v[1]))
        const best = obj(b)
        for (let i = -30; i <= 30; i++) for (let j = -30; j <= 30; j++) expect(obj([i / 10, j / 10])).toBeGreaterThanOrEqual(best - 1e-9)
      }
    }
  })
  it('ridge, contours and diamond', () => {
    const r = ridgeSolve(def, 1)
    // (G + I) b = c
    expect(2 * r[0] + 0.5 * r[1]).toBeCloseTo(2, 12)
    expect(0.5 * r[0] + 2 * r[1]).toBeCloseTo(1.5, 12)
    const ls = lsSolution(def)
    for (const q of contour(def, ls, 2.25, 40)) expect(excess(def, ls, q)).toBeCloseTo(2.25, 8)
    expect(excess(def, ls, lassoSolve(def, 1))).toBeCloseTo(qObj(def, lassoSolve(def, 1)) - qObj(def, ls), 10)
    expect(diamond(0).every(([x, y]) => x === 0 && y === 0 || Math.abs(x) + Math.abs(y) === 0)).toBe(true)
    expect(diamond(2)[0]).toEqual([2, 0])
  })
})

describe('UC03 ch12 — f12-3 window estimator', () => {
  const { x, y } = f123Sample()
  it('sample is reproducible, 100 points, in range', () => {
    expect(f123Sample()).toEqual({ x, y })
    expect(x.length).toBe(100)
    expect(x.every((v) => v >= 0 && v < 1)).toBe(true)
    expect(y.every((v) => v > -0.3 && v < 0.55)).toBe(true)
  })
  it('h = 1: every window holds all points, f̂ ≡ Ȳ; empty windows give 0', () => {
    const fit = windowFit(x, y, 1)
    expect(fit.emptyFraction).toBe(0)
    const ybar = mean(y)
    expect(fit.curve.length).toBe(1001)
    fit.curve.forEach(([, v]) => expect(v).toBeCloseTo(ybar, 12))
    expect(windowEstimate([0.5], [3], 0.1, 0.9)).toEqual({ value: 0, empty: true, count: 0 })
    // |X − x| < h is strict
    expect(windowEstimate([0.5], [3], 0.25, 0.75).empty).toBe(true)
  })
  it('h = 0.005: roughly 0.99^100 ≈ 0.366 of interior windows are empty', () => {
    expect(pEmpty(0.005)).toBeCloseTo(0.366, 3)
    const fit = windowFit(x, y, 0.005)
    expect(fit.emptyFraction).toBeGreaterThan(0.25)
    expect(fit.emptyFraction).toBeLessThan(0.5)
    expect(fit.empty.length).toBeGreaterThan(5)
    expect(F123.hs).toEqual([0.005, 1, 0.2])
  })
  it('h = 0.2 follows the arch', () => {
    const fit = windowFit(x, y, 0.2)
    const mid = fit.curve[500][1]
    expect(mid).toBeGreaterThan(0.18)
    expect(mid).toBeLessThan(0.26)
    expect(fit.curve[0][1]).toBeLessThan(mid)
  })
})

describe('UC03 ch12 — i12-2 local average, exact bias and variance', () => {
  it('defaults f1, n = 100, σ = 0.1, k = 4, x0 = 0.5', () => {
    const i0 = gridIndex(100, 0.5)
    const r = localRisk('f1', 100, 0.1, 4, i0)
    expect(r.size).toBe(9)
    expect(r.bias).toBeCloseTo(-0.000667, 6)
    expect(r.variance).toBeCloseTo(0.001111, 6)
    expect(r.risk).toBeCloseTo(0.0011116, 7)
    expect(r.bound).toBeCloseTo(0.0041, 6)
    expect(kStar('f1', 100, 0.1)).toBeCloseTo(3.684, 3)
    const b = bestK('f1', 100, 0.1, i0)
    expect(b.k).toBe(16)
    expect(b.risk).toBeCloseTo(0.0003852, 7)
  })
  it('f1 at the boundary x0 = 0', () => {
    const r = localRisk('f1', 100, 0.1, 4, 0)
    expect(r.size).toBe(5)
    expect(r.bias).toBeCloseTo(0.0194, 6)
    expect(r.variance).toBeCloseTo(0.002, 6)
    expect(r.risk).toBeCloseTo(0.0023764, 7)
    const b = bestK('f1', 100, 0.1, 0)
    expect(b.k).toBe(5)
    expect(b.risk).toBeCloseTo(0.0022467, 7)
    expect(windowSize(100, 0, 4)).toBe(5)
    expect(windowSize(100, 98, 4)).toBe(4 + 1 + 2)
  })
  it('f2 at x0 = 0.5', () => {
    const r = localRisk('f2', 100, 0.1, 4, 50)
    expect(r.bias).toBeCloseTo(0.011436, 6)
    expect(r.variance).toBeCloseTo(0.001111, 6)
    expect(r.risk).toBeCloseTo(0.0012419, 7)
    expect(r.bound).toBeCloseTo(0.008185, 6)
    expect(kStar('f2', 100, 0.1)).toBeCloseTo(2.414, 3)
    const b = bestK('f2', 100, 0.1, 50)
    expect(b.k).toBe(5)
    expect(b.risk).toBeCloseTo(0.0011931, 7)
  })
  it('symmetry: at the inflection x0 = 0.25 the bias cancels; k = n is the overall mean', () => {
    const r = localRisk('f2', 100, 0.1, 4, 25)
    expect(Math.abs(r.bias)).toBeLessThan(1e-9)
    const y = drawData('f1', 40, 0.1, 2)
    expect(y.length).toBe(41)
    const all = localAverage(y, 40)
    expect(all.every((v) => Math.abs(v - mean(y)) < 1e-12)).toBe(true)
    expect(drawData('f1', 40, 0.1, 2)).toEqual(y)
    expect(drawData('f1', 40, 0.1, 3)).not.toEqual(y)
    expect(localAverage(y, 3)[20]).toBeCloseTo(mean(y.slice(17, 24)), 12)
    expect(localAverage(y, 3)[0]).toBeCloseTo(mean(y.slice(0, 4)), 12)
  })
  it('all quantities stay finite over the allowed range', () => {
    for (const fn of ['f1', 'f2'] as const)
      for (const n of [20, 100, 400])
        for (const i0 of [0, 1, n / 2, n]) {
          const r = localRisk(fn, n, 0.01, n, i0)
          expect(Object.values(r).every(Number.isFinite)).toBe(true)
        }
  })
})

describe('UC03 ch12 — f12-4 window density estimator for Beta(2, 2)', () => {
  it('reference values at h = 0.1', () => {
    expect(3 * 0.1 - 4 * 0.1 ** 3).toBeCloseTo(0.296, 12)
    expect(f124Bias2(0.1)).toBeCloseTo(0.0004, 12)
    expect(f124Var(0.1)).toBeCloseTo(0.0104192, 7)
    expect(f124Risk(0.1)).toBeCloseTo(0.0108192, 7)
    expect(f124Bound(0.1)).toBeCloseTo(0.15, 12)
  })
  it('minimum of the exact risk and of the bound', () => {
    const best = f124Best()
    expect(best.h).toBeCloseTo(0.1556, 3)
    expect(best.risk).toBeCloseTo(0.00746, 5)
    expect(f124Hstar()).toBeCloseTo(0.06934, 5)
    expect(f124Bound(f124Hstar())).toBeCloseTo(0.1298, 4)
    expect(f124Bound(f124Hstar())).toBeCloseTo(0.75 * 6 ** (4 / 3) * 500 ** (-2 / 3), 10)
    expect(F124.points).toBe(400)
  })
  it('the bound dominates the exact risk on the whole grid', () => {
    for (let i = 0; i < 400; i++) {
      const h = 0.01 + (0.44 * i) / 399
      expect(f124Bound(h)).toBeGreaterThanOrEqual(f124Risk(h))
    }
  })
})
