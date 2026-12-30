import { describe, expect, it } from 'vitest'
import { BASE_YIELDS, F84, H_FLY, H_OUTRIGHT, H_STEEPENER, I81_DEFAULT, I81_N, I81_SEED, SCORE_SD, cloud, curveChange, ellipsePoints, exposures, f81Slopes, normalPairs, pca2 } from '../uc11/math-ch08'

const near = (a: number, b: number, d = 4) => expect(a).toBeCloseTo(b, d)

describe('UC11 ch8 — 2 × 2 principal axes', () => {
  const p = pca2(25, 18, 12)
  it('Worked example 8.1', () => {
    near(p.l1, 34)
    near(p.l2, 9)
    near(p.theta, 36.87, 2)
    near(p.g1[0], 0.8)
    near(p.g1[1], 0.6)
    near(p.share1 * 100, 79.07, 2)
    near(p.rho, 0.566, 3)
    near(p.ratio, 3.78, 2)
    expect(p.state).toBe('ok')
    expect(p.nearlyEqual).toBe(false)
  })
  it('f8-1 slopes and ellipse', () => {
    const s = f81Slopes()
    near(s.yOnX, 0.48)
    near(s.xOnY, 1.5)
    near(s.pc1, 0.75)
    // every point of the one-sd ellipse satisfies xᵀΣ⁻¹x = 1
    for (const [x, y] of ellipsePoints(p, 1, 24)) {
      const det = 25 * 18 - 144
      near((18 * x * x - 2 * 12 * x * y + 25 * y * y) / det, 1, 9)
    }
  })
  it('standardised: eigenvalues 1 ± |ρ|, angle ±45°', () => {
    const r = pca2(25, 18, 12, true)
    near(r.l1, 1 + 0.5657, 3)
    near(r.theta, 45, 9)
    near(pca2(25, 18, -12, true).theta, -45, 9)
  })
  it('edge cases', () => {
    expect(pca2(4, 4, 5).state).toBe('invalid')
    const s = pca2(4, 9, 6)
    expect(s.state).toBe('singular')
    expect(s.ratio).toBe(Infinity)
    near(s.share1 * 100, 100, 9)
    expect(pca2(5, 5, 0).state).toBe('isotropic')
    const n = pca2(10, 9, 0.5)
    expect(n.nearlyEqual).toBe(true)
    near(pca2(10, 10, 3).theta, 45, 9)
    near(pca2(10, 20, 0).theta, 90, 9)
  })
  it('cloud is Cholesky L u from fixed draws and has the right sample covariance', () => {
    const u = normalPairs(I81_N, I81_SEED)
    expect(u.length).toBe(300)
    const pts = cloud(u, I81_DEFAULT.s11, I81_DEFAULT.s22, I81_DEFAULT.s12)
    const mean = pts.reduce((m, q) => [m[0] + q[0] / 300, m[1] + q[1] / 300], [0, 0])
    expect(Math.abs(mean[0])).toBeLessThan(1)
    const c11 = pts.reduce((s, q) => s + (q[0] - mean[0]) ** 2, 0) / 299
    expect(Math.abs(c11 - 25)).toBeLessThan(7)
    // same draws, different matrix: deterministic and continuous
    expect(cloud(u, 25, 18, 12)).toEqual(pts)
    expect(Math.abs(cloud(u, 25.5, 18, 12)[7][0] - pts[7][0])).toBeLessThan(0.3)
  })
})

describe('UC11 ch8 — i8-2 curve move', () => {
  it('score standard deviations', () => {
    near(SCORE_SD[0], 16.1163, 3)
    near(SCORE_SD[1], 5.3256, 3)
    near(SCORE_SD[2], 2.987, 3)
  })
  it('defaults', () => {
    const r = curveChange(10, 0, 0)
    ;[1.09, 3.9, 3.7, 3.11].forEach((v, i) => near([r.dy[0], r.dy[3], r.dy[7], r.dy[8]][i], v, 2))
    near(r.slope, -0.2, 2)
    near(r.std[0], 0.62, 2)
    near(r.size, 0.62, 2)
    expect(r.noMove).toBe(false)
    expect(r.extreme).toBe(false)
    near(r.newCurve[0], BASE_YIELDS[0] + 0.0109, 4)
  })
  it('no move and extreme flags', () => {
    expect(curveChange(0, 0, 0).noMove).toBe(true)
    expect(curveChange(0, 0, 13).extreme).toBe(true)
    expect(curveChange(50, 0, 0).extreme).toBe(false)
  })
})

describe('UC11 ch8 — f8-4 exposures', () => {
  it('computed from the two-decimal loadings reproduce the printed exposures', () => {
    ;[H_OUTRIGHT, H_STEEPENER, H_FLY].forEach((h, i) => exposures(h).forEach((e, k) => near(e, F84[i].e[k], 3)))
  })
})
