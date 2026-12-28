import { describe, expect, it } from 'vitest'
import {
  F71_BANDS,
  F72_MLE_COV,
  F72_MOMENT_COV,
  corr2,
  ellipsePoints,
  f71Band,
  gammaRatio,
  gammaSecond,
  gammaShapeMle,
  halfExtents,
  mse,
  pairedHistogram,
  predicted7,
  simulate7,
} from '../uc03/math-ch07'
import { betaInc, chi2Cdf, chi2Pdf, chi2Upper, digamma, gammaP, lgamma, tCdf, tPdf, tTwoSided, tUpper, trigamma } from '../uc03/special'

const near = (a: number, b: number, d = 4) => expect(Math.abs(a - b)).toBeLessThan(0.5 * 10 ** -d)

describe('UC03 special functions — parity with SciPy', () => {
  it('lgamma, digamma, trigamma', () => {
    near(lgamma(0.5), 0.5723649429247, 11)
    near(lgamma(7.5), 7.534364236758734, 11)
    near(lgamma(50), 144.56574394634487, 9)
    near(digamma(3), 0.9227843350984671, 12)
    near(digamma(0.5), -1.9635100260214235, 12)
    near(trigamma(3), 0.39493406684822646, 12)
    near(trigamma(0.5), Math.PI ** 2 / 2, 12)
    near(trigamma(3), Math.PI ** 2 / 6 - 1 - 1 / 4, 12)
    expect(Number.isNaN(digamma(0))).toBe(true)
  })
  it('chi-square density, cdf, critical values', () => {
    near(chi2Pdf(1, 1), 0.24197072451914337, 12)
    near(chi2Pdf(3, 2), 0.11156508007421491, 12)
    near(chi2Pdf(1, 3), 0.24197072451914337, 12)
    near(chi2Pdf(3, 5), 0.15418032980376928, 12)
    near(chi2Pdf(8, 10), 0.09768340740658221, 12)
    expect(chi2Pdf(0, 2)).toBe(0.5)
    expect(chi2Pdf(0, 1)).toBe(Infinity)
    const q = [3.841458820694124, 5.991464547107979, 7.814727903251179, 11.070497693516351, 18.307038053275146]
    ;[1, 2, 3, 5, 10].forEach((d, i) => near(chi2Upper(0.05, d), q[i], 9))
    near(chi2Cdf(5.991464547107979, 2), 0.95, 12)
    near(gammaP(3, 2), 1 - Math.exp(-2) * (1 + 2 + 2), 12)
  })
  it('Student t', () => {
    near(tPdf(0, 7), 0.3849914508322673, 12)
    near(tPdf(3, 7), 0.014104682517216098, 12)
    near(tCdf(0.3, 3), 0.6081183539800405, 10)
    near(tCdf(1.5, 3), 0.8847080673775886, 10)
    near(tCdf(-2.2, 3), 0.05758597598823534, 10)
    near(tUpper(0.05, 7), 2.364624251592784, 9)
    near(tUpper(0.05, 1), 12.706204736174694, 8)
    near(tUpper(0.01, 1), 63.656741162871526, 7)
    near(tTwoSided(1.959963984540054, 7), 0.0908245148461326, 10)
    near(betaInc(2, 3, 0.4), 0.5248, 10)
  })
})

describe('UC03 ch07 math — parity with the chapter checks', () => {
  it('f7-1 exact and delta images', () => {
    const [b2, b05] = F71_BANDS
    near(b2.sd, 0.1, 12)
    near(b2.exact[0], 1.6667, 4)
    near(b2.exact[1], 2.5, 12)
    near(b2.tangent[0], 1.6, 12)
    near(b2.tangent[1], 2.4, 12)
    near(b2.slope, -4, 12)
    near(b05.sd, 0.4, 12)
    near(b05.exact[0], 0.4167, 4)
    near(b05.exact[1], 0.625, 12)
    near(b05.tangent[0], 0.4, 12)
    near(b05.tangent[1], 0.6, 12)
    near(b05.slope, -0.25, 12)
    near(b2.relative, 0.2, 12)
    near(f71Band(0.5).relative, 0.2, 12)
  })
  it('f7-2 covariances, half-extents and correlations', () => {
    near(F72_MOMENT_COV[0][0], 0.24, 10)
    near(F72_MOMENT_COV[0][1], 0.16, 10)
    near(F72_MOMENT_COV[1][1], 0.12, 10)
    near(F72_MLE_COV[0][0], 0.16233573, 7)
    near(F72_MLE_COV[0][1], 0.10822382, 7)
    near(F72_MLE_COV[1][1], 0.08548255, 7)
    const hm = halfExtents(F72_MOMENT_COV)
    const hl = halfExtents(F72_MLE_COV)
    near(hm[0], 1.1991461509257326, 9)
    near(hm[1], 0.8479, 4)
    near(hl[0], 0.9862194313429165, 8)
    near(hl[1], 0.7156574919978117, 8)
    near(corr2(F72_MOMENT_COV), 0.9428, 4)
    near(corr2(F72_MLE_COV), 0.9187, 4)
    const pts = ellipsePoints([3, 2], F72_MLE_COV)
    expect(Math.max(...pts.map((p) => p[0]))).toBeLessThan(3 + hl[0] + 1e-9)
    expect(Math.max(...pts.map((p) => p[0]))).toBeGreaterThan(3 + hl[0] - 1e-3)
    // the MLE ellipse lies inside the moment ellipse: every boundary point has a smaller moment-quadratic form
    const inv = (c: number[][]) => {
      const det = c[0][0] * c[1][1] - c[0][1] ** 2
      return [[c[1][1] / det, -c[0][1] / det], [-c[0][1] / det, c[0][0] / det]]
    }
    const mi = inv(F72_MOMENT_COV)
    for (const [x, y] of pts) {
      const u = x - 3
      const v = y - 2
      expect(u * (mi[0][0] * u + mi[0][1] * v) + v * (mi[1][0] * u + mi[1][1] * v)).toBeLessThan(5.9915)
    }
  })
  it('f7-3 Poisson variances', () => {
    near(gammaSecond(0.5), 0.625, 12)
    near(gammaSecond(2), 2.32, 12)
    near(gammaSecond(6), 6.42603550295858, 10)
    near(gammaRatio(0.5), 1.25, 12)
    near(gammaRatio(2), 1.16, 12)
    for (let l = 0.05; l <= 6; l += 0.05) expect(gammaRatio(l)).toBeLessThanOrEqual(1.25 + 1e-12)
  })
  it('i7-1 predicted values at the defaults', () => {
    const u = predicted7('uniform', 1, 50)
    near(u.a, 0.006667, 6)
    near(u.b, 0.000754, 6)
    near(u.b / u.a, 0.11, 2)
    const p = predicted7('poisson', 2, 50)
    near(p.a, 0.04, 4)
    near(p.b, 0.0464, 4)
    near(p.b / p.a, 1.16, 2)
    const g = predicted7('gamma', 3, 100)
    near(g.a, 0.24, 4)
    near(g.b, 0.16233573, 7)
    near(g.b / g.a, 0.68, 2)
  })
})

describe('UC03 ch07 math — simulation', () => {
  it('is seeded and reproducible', () => {
    const a = simulate7('poisson', 2, 50, 3, 200)
    const b = simulate7('poisson', 2, 50, 3, 200)
    expect(Array.from(a.A)).toEqual(Array.from(b.A))
    expect(Array.from(simulate7('poisson', 2, 50, 4, 200).A)).not.toEqual(Array.from(a.A))
  })
  it('uniform: the empirical risks track the exact risks', () => {
    const s = simulate7('uniform', 1, 50, 1)
    expect(s.A.length).toBe(2000)
    const ma = mse(s.A, 1) as number
    const mb = mse(s.B, 1) as number
    expect(Math.abs(ma / 0.006667 - 1)).toBeLessThan(0.15)
    expect(Math.abs(mb / 0.000754 - 1)).toBeLessThan(0.15)
    expect(Math.max(...s.B)).toBeLessThanOrEqual(1)
  })
  it('poisson: the empirical variances track the asymptotic ones; all-zero samples are counted', () => {
    const s = simulate7('poisson', 2, 50, 1)
    expect(Math.abs((mse(s.A, 2) as number) / 0.04 - 1)).toBeLessThan(0.15)
    expect(Math.abs((mse(s.B, 2) as number) / 0.0464 - 1)).toBeLessThan(0.2)
    const z = simulate7('poisson', 0.2, 5, 1)
    expect(Math.abs(z.zeros / 2000 - Math.exp(-1))).toBeLessThan(0.04)
    expect(z.A.length).toBe(2000)
    expect(z.A.filter((v) => v === 0).length).toBe(z.zeros)
  })
  it('gamma: Newton solves the likelihood equation; empirical variances track theory', () => {
    // data-free check: ln a − ψ(a) = c has the root a = 3 for c = ln 3 − ψ(3)
    const c = Math.log(3) - digamma(3)
    const r = gammaShapeMle(c, 1)
    expect(r.converged).toBe(true)
    near(r.value, 3, 8)
    const s = simulate7('gamma', 3, 100, 1)
    expect(s.failed + s.A.length).toBe(2000)
    expect(s.notConverged).toBe(0)
    expect(Math.abs((mse(s.A, 3) as number) / 0.24 - 1)).toBeLessThan(0.25)
    expect(Math.abs((mse(s.B, 3) as number) / 0.1623 - 1)).toBeLessThan(0.25)
    for (const v of [...s.A, ...s.B]) expect(Number.isFinite(v) && v > 0).toBe(true)
    const small = simulate7('gamma', 0.5, 5, 2, 400)
    for (const v of [...small.A, ...small.B]) expect(Number.isFinite(v)).toBe(true)
  })
  it('paired histogram: shared bins, densities integrate to the share inside the range', () => {
    const s = simulate7('uniform', 1, 50, 1)
    const h = pairedHistogram(s.A, s.B, 1)
    expect(h.a.length).toBe(h.b.length)
    expect(h.range[0]).toBeLessThanOrEqual(1)
    expect(h.range[1]).toBeGreaterThanOrEqual(1)
    const area = (arr: number[]) => arr.reduce((t, v) => t + v * h.width, 0)
    expect(area(h.a)).toBeGreaterThan(0.9)
    expect(area(h.b)).toBeGreaterThan(0.9)
    expect(area(h.a)).toBeLessThanOrEqual(1 + 1e-9)
    const lat = pairedHistogram(simulate7('poisson', 2, 50, 1).A, simulate7('poisson', 2, 50, 1).B, 2, 1 / 50)
    expect(Math.abs(lat.width * 50 - Math.round(lat.width * 50))).toBeLessThan(1e-9)
    const degenerate = pairedHistogram(new Float64Array([0, 0]), new Float64Array([0, 0]), 0.2, 1 / 5)
    expect(degenerate.x.every(Number.isFinite)).toBe(true)
  })
})
