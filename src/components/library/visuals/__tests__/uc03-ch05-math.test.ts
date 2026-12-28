import { describe, expect, it } from 'vitest'
import {
  F51_TV,
  F52_SAMPLES,
  F54_MAX,
  I51_DEFAULT,
  bernoulliAStar,
  bernoulliLogLik,
  bernoulliSlope,
  distances,
  f53Critical,
  f53Poly,
  fmtKl,
  fmtLik,
  fmtRatio,
  gaussianAStar,
  gaussianCrossings,
  heights,
  intervalsText,
  klHat,
  klTrue,
  logLik,
  mean,
  normPdf,
  poissonAStar,
  tvGaussian,
  uniformLik,
} from '../uc03/math-ch05'

const near = (a: number, b: number, d = 4) => expect(Math.abs(a - b)).toBeLessThan(0.5 * 10 ** -d)

/** Trapezoid ∫ |f1 − f2| / 2 on a wide grid (independent check of the closed forms). */
function numericTv(m1: number, s1: number, m2: number, s2: number): number {
  const lo = Math.min(m1 - 12 * s1, m2 - 12 * s2)
  const hi = Math.max(m1 + 12 * s1, m2 + 12 * s2)
  const N = 400000
  const h = (hi - lo) / N
  let s = 0
  for (let i = 0; i <= N; i++) {
    const x = lo + i * h
    const v = Math.abs(normPdf((x - m1) / s1) / s1 - normPdf((x - m2) / s2) / s2)
    s += i === 0 || i === N ? v / 2 : v
  }
  return (s * h) / 2
}

describe('UC03 ch05 math — parity with the chapter checks', () => {
  it('f5-1: TV of N(0,1) and N(1,1)', () => {
    near(F51_TV, 0.3829)
  })
  it('i5-1 Bernoulli defaults', () => {
    const d = distances('bernoulli', I51_DEFAULT)
    near(d.tv, 0.4)
    near(d.klPQ, 0.5108)
    near(d.klQP, 0.3681)
    near(d.pinskerPQ, 0.5054)
    near(d.pinskerQP, 0.429)
    expect(bernoulliAStar(0.5, 0.9).text).toBe('{0}')
    expect(bernoulliAStar(0.9, 0.5).text).toBe('{1}')
    expect(bernoulliAStar(0.5, 0.5).text).toBe('empty')
  })
  it('i5-1 Poisson defaults', () => {
    const d = distances('poisson', I51_DEFAULT)
    near(d.tv, 0.4386)
    near(d.klPQ, 0.6137)
    near(d.klQP, 0.7726)
    expect(poissonAStar(2, 4).text).toBe('{0, 1, 2}')
    expect(poissonAStar(4, 2).text).toMatch(/^k ≥ 3$/)
  })
  it('i5-1 Gaussian defaults and the unequal-variance preset', () => {
    const d = distances('gaussian', I51_DEFAULT)
    near(d.tv, 0.3829)
    near(d.klPQ, 0.5)
    near(d.klQP, 0.5)
    near(d.pinskerPQ, 0.5)
    expect(intervalsText(gaussianAStar(0, 1, 1, 1))).toBe('(−∞, 0.500)')
    const u = distances('gaussian', { ...I51_DEFAULT, m1: 0, s1: 1, m2: 0, s2: 2 })
    near(u.tv, 0.3227)
    near(u.klPQ, 0.3181)
    near(u.klQP, 0.8069)
    expect(intervalsText(gaussianAStar(0, 1, 0, 2))).toBe('(−1.360, 1.360)')
    const cr = gaussianCrossings(0, 1, 0, 2)
    near(cr[0], -1.3596, 3)
  })
  it('Gaussian TV matches an independent numerical integral', () => {
    for (const [m1, s1, m2, s2] of [
      [0, 1, 0, 2],
      [0, 1, 1.5, 0.5],
      [-2, 3, 1, 0.7],
      [0, 0.2, 0.3, 5],
    ] as const) near(tvGaussian(m1, s1, m2, s2), numericTv(m1, s1, m2, s2), 5)
  })
  it('identical parameters give exactly zero and Pinsker dominates TV', () => {
    for (const fam of ['bernoulli', 'poisson', 'gaussian'] as const) {
      const d = distances(fam, { ...I51_DEFAULT, b: 0.5, l2: 2, m2: 0, s2: 1 })
      expect([d.tv, d.klPQ, d.klQP]).toEqual([0, 0, 0])
      expect(d.identical).toBe(true)
    }
    for (const [a, b] of [[0.1, 0.8], [0.5, 0.55], [0.01, 0.99]]) {
      const d = distances('bernoulli', { ...I51_DEFAULT, a, b })
      expect(d.pinskerPQ).toBeGreaterThanOrEqual(d.tv)
      expect(d.pinskerQP).toBeGreaterThanOrEqual(d.tv)
    }
  })
  it('KL display cap', () => {
    expect(fmtKl(1e6)).toBe('> 99.9999')
    expect(fmtKl(Infinity)).toBe('> 99.9999')
    expect(fmtKl(0.5)).toBe('0.5000')
    expect(distances('bernoulli', { ...I51_DEFAULT, a: 0.01, b: 0.99 }).klPQ).toBeLessThan(5)
  })
  it('f5-2 reference values', () => {
    for (const [l, v] of [[1.5, 0.5794], [2, 0.2164], [2.5, 0.047], [3, 0], [3.5, 0.0375], [4, 0.137], [5.5, 0.6816]] as const) near(klTrue(l), v)
    near(klHat(1.5, 2.6), 0.3022)
    near(klHat(2, 2.6), 0.0542)
    near(klHat(4, 2.6), 0.252)
    near(klHat(5.5, 2.6), 0.924)
    for (const s of F52_SAMPLES) expect(klHat(3, s.xbar)).toBeCloseTo(0, 12)
    near(klHat(2.6, 2.6), -0.0279)
    near(klHat(3.15, 3.15), -0.0037)
    near(klHat(2.98, 2.98), -0.00007, 5)
  })
  it('i5-2 defaults', () => {
    const xs = [0.6, 1.9, 2.4, 3.3, 4.3]
    const h = heights(xs, 1)
    for (const [a, b] of [[h[0], 0.3683], [h[1], 0.2661], [h[2], 0.1497], [h[3], 0.0283], [h[4], 0.0017]]) near(a, b)
    near(logLik(xs, 1), -14.1497)
    expect(fmtLik(logLik(xs, 1))).toBe('7.16e-7')
    near(mean(xs), 2.5, 3)
    near(logLik(xs, 2.5), -8.5247)
    expect(fmtLik(logLik(xs, 2.5))).toBe('1.99e-4')
    expect(fmtRatio(logLik(xs, 2.5), logLik(xs, 1))).toBe('277.3')
  })
  it('i5-2 extreme theta stays finite and worded', () => {
    const xs = [0.6, 1.9, 2.4, 3.3, 4.3]
    const l = logLik(xs, 1e4)
    expect(fmtLik(l)).toBe('< 1e-300')
    expect(fmtRatio(logLik(xs, 2.5), l)).toBe('> 1e300')
    expect(fmtRatio(-8.5, -30)).toMatch(/e\+9$/)
  })
  it('f5-3 panel 6 critical points', () => {
    const c = f53Critical()
    expect(c).toHaveLength(5)
    const xs = [0.641, 1.438, 2.248, 3.055, 3.785]
    const ys = [-2.528, 0.947, -0.525, 0.889, -1.68]
    c.forEach((p, i) => {
      near(p.x, xs[i], 3)
      near(p.y, ys[i], 3)
    })
    expect(f53Poly(0.4)).toBeCloseTo(0, 9)
  })
  it('f5-4 uniform and Bernoulli likelihoods', () => {
    expect(F54_MAX).toBe(3.1)
    expect(uniformLik(3.0)).toBe(0)
    near(uniformLik(3.1), 0.003493, 6)
    near(uniformLik(3.5), 0.001904, 6)
    near(uniformLik(4), 0.000977, 6)
    near(uniformLik(6), 0.000129, 6)
    near(bernoulliLogLik(0.7), -6.1086)
    near(bernoulliLogLik(0.5), -6.9315)
    near(bernoulliLogLik(0.2), -11.935, 3)
    near(bernoulliLogLik(0.97), -10.733, 3)
    near(bernoulliSlope(0.5), 8, 9)
    expect(Math.abs(bernoulliSlope(0.7))).toBeLessThan(1e-12)
  })
})
