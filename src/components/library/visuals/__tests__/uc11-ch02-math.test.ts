import { describe, expect, it } from 'vitest'
import {
  DEFAULT_MAT,
  LEVELS,
  PRESETS,
  analyzeChain,
  angleBetween,
  applyMat,
  chainTrajectory,
  eigenInfo,
  ellipsePoint,
  fibLogs,
  fibRatios,
  fibReference,
  fibonacci,
  isAligned,
  replication,
  semiAxes,
  stepsToTolerance,
  svdInfo,
  unitCircleZone,
  unitVector,
  variance,
  viewHalfWidth,
} from '../uc11/math-ch02'

const close = (a: number, b: number, tol = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(tol)
const preset = (name: string) => PRESETS.find((p) => p.name === name)!.m

describe('UC11 ch2 — f2-1 replication', () => {
  it('−10/17 bonds and 2/3 shares, determinant 3060', () => {
    const r = replication()
    close(r.b, -10 / 17, 1e-12)
    close(r.s, 2 / 3, 1e-12)
    expect(r.det).toBe(3060)
    close(r.bondScaled[0], -60, 1e-9)
    close(r.stockScaled[1], 80, 1e-9)
    close(r.bondScaled[0] + r.stockScaled[0], 0, 1e-9)
    close(r.bondScaled[1] + r.stockScaled[1], 20, 1e-9)
  })
})

describe('UC11 ch2 — i2-1 eigen / singular explorer (buy/sell defaults)', () => {
  const e = eigenInfo(DEFAULT_MAT)
  const s = svdInfo(DEFAULT_MAT)
  it('eigenvalues 1 and 0.5 with directions 33.69° and 315°', () => {
    expect(e.kind).toBe('real')
    close(e.values[0], 1)
    close(e.values[1], 0.5)
    close(e.lines[0].angle, 33.690068, 1e-5)
    close(e.lines[1].angle, 315, 1e-9)
    close(e.trace, 1.5)
    close(e.det, 0.5)
  })
  it('A^T A and singular values', () => {
    close(s.ata[0][0], 0.68)
    close(s.ata[0][1], 0.38)
    close(s.ata[1][1], 0.58)
    close(s.sigma1, 1.006616)
    close(s.sigma2, 0.496714)
    close(s.angle1!, 41.25, 0.01)
  })
  it('θ = 0: Av = (0.8, 0.2), stretch 0.824621', () => {
    const av = applyMat(DEFAULT_MAT, unitVector(0))
    close(av[0], 0.8)
    close(av[1], 0.2)
    close(Math.hypot(av[0], av[1]), 0.824621)
  })
  it('max stretch is attained at v1 and is ≥ max |λ|', () => {
    const av1 = s.av1!
    close(Math.hypot(av1[0], av1[1]), s.sigma1, 1e-9)
    expect(s.sigma1).toBeGreaterThanOrEqual(e.maxAbs)
  })
  it('aligned badge at eigen-directions', () => {
    const v = unitVector(e.lines[0].angle)
    expect(isAligned(angleBetween(v, applyMat(DEFAULT_MAT, v)))).toBe(true)
    expect(isAligned(angleBetween(unitVector(0), applyMat(DEFAULT_MAT, unitVector(0))))).toBe(false)
  })
})

describe('UC11 ch2 — i2-1 edge cases', () => {
  it('rotation: complex ±i, no real lines, σ1 = σ2 so direction undefined', () => {
    const m = preset('Rotation 90°')
    const e = eigenInfo(m)
    expect(e.kind).toBe('complex')
    expect(e.lines).toHaveLength(0)
    close(e.complex!.q, 1)
    close(e.complex!.p, 0)
    close(e.maxAbs, 1)
    const s = svdInfo(m)
    expect(s.equal).toBe(true)
    expect(s.angle1).toBeNull()
  })
  it('nilpotent: repeated, one eigen-direction, singular', () => {
    const m = preset('Nilpotent N')
    const e = eigenInfo(m)
    expect(e.kind).toBe('repeated-defective')
    expect(e.lines).toHaveLength(1)
    close(e.lines[0].angle, 0)
    close(svdInfo(m).sigma2, 0)
    expect(Math.abs(e.det)).toBeLessThan(1e-12)
  })
  it('shear J2: repeated eigenvalue 1, one line, σ1 = golden ratio', () => {
    const e = eigenInfo(preset('Shear J2'))
    expect(e.kind).toBe('repeated-defective')
    close(e.values[0], 1)
    close(svdInfo(preset('Shear J2')).sigma1, (1 + Math.sqrt(5)) / 2, 1e-9)
  })
  it('scalar matrix: every direction is an eigenvector; zero matrix', () => {
    expect(eigenInfo({ a: 2, b: 0, c: 0, d: 2 }).kind).toBe('repeated-scalar')
    expect(eigenInfo({ a: 0, b: 0, c: 0, d: 0 }).kind).toBe('zero')
    const s = svdInfo({ a: 0, b: 0, c: 0, d: 0 })
    expect(s.zero).toBe(true)
    expect(angleBetween([1, 0], [0, 0])).toBeNull()
  })
  it('Fibonacci and symmetric presets', () => {
    const f = eigenInfo(preset('Fibonacci'))
    close(f.values[0], (1 + Math.sqrt(5)) / 2, 1e-9)
    const sym = eigenInfo(preset('Symmetric'))
    close(sym.values[0], 3)
    close(sym.values[1], 1)
    close(svdInfo(preset('Symmetric')).sigma1, 3, 1e-9)
  })
  it('all entries on a coarse grid give finite numbers', () => {
    const vals = [-3, -1.5, -0.05, 0, 0.05, 1, 3]
    for (const a of vals) for (const b of vals) for (const c of vals) for (const d of vals) {
      const m = { a, b, c, d }
      const e = eigenInfo(m)
      const s = svdInfo(m)
      expect(Number.isFinite(e.maxAbs) && Number.isFinite(s.sigma1) && Number.isFinite(s.sigma2)).toBe(true)
      expect(s.sigma1).toBeGreaterThanOrEqual(e.maxAbs - 1e-9)
    }
  })
  it('view window rescales to 1.1 σ1 only when needed', () => {
    expect(viewHalfWidth(1)).toBe(2.5)
    close(viewHalfWidth(4), 4.4)
  })
})

describe('UC11 ch2 — f2-2 eigenvalue zones', () => {
  it('classifies the chapter eigenvalues', () => {
    expect(unitCircleZone(1, 0)).toBe('one')
    expect(unitCircleZone(0.5, 0)).toBe('inside')
    expect(unitCircleZone(1.618034, 0)).toBe('outside')
    expect(unitCircleZone(0, 1)).toBe('circle')
    expect(unitCircleZone(-1, 0)).toBe('circle')
    expect(unitCircleZone(0.95247, 0)).toBe('inside')
  })
})

describe('UC11 ch2 — f2-3 Fibonacci', () => {
  it('ratios and logs match the spec', () => {
    const r = fibRatios(15)
    const spec = [1, 2, 1.5, 1.666667, 1.6, 1.625, 1.615385, 1.619048, 1.617647, 1.618182, 1.617978, 1.618056, 1.618026, 1.618037, 1.618033]
    spec.forEach((v, i) => close(r[i], v, 6e-7))
    const l = fibLogs(20)
    close(l[9], 4.007333, 1e-6)
    close(l[19], 8.819518, 1e-6)
    expect(fibonacci(20)[19]).toBe(6765)
    close(fibReference(10), 0.481212 * 10 - 0.804719, 1e-5)
  })
})

describe('UC11 ch2 — f2-4 / i2-2 two-state chain', () => {
  it('defaults: λ2 = 0.5, π* = (0.6, 0.4), π1(5) = 0.6125, 19 steps', () => {
    const r = analyzeChain({ a: 0.8, b: 0.3, p0: 1, T: 20 })
    close(r.lambda2, 0.5)
    close(r.stationary!, 0.6)
    close(r.at5, 0.6125)
    expect(r.steps).toBe(19)
    expect(r.kind).toBe('general')
  })
  it('iteration equals the closed form', () => {
    const r = analyzeChain({ a: 0.8, b: 0.3, p0: 1, T: 20 })
    r.traj.forEach((p, t) => close(p, r.formula![t], 1e-12))
    const r2 = analyzeChain({ a: 0.2, b: 0.9, p0: 0.3, T: 40 })
    r2.traj.forEach((p, t) => close(p, r2.formula![t], 1e-12))
  })
  it('f2-4 series: from buy and from sell', () => {
    const buy = chainTrajectory(0.8, 0.3, 1, 5)
    ;[1, 0.8, 0.7, 0.65, 0.625, 0.6125].forEach((v, t) => close(buy[t], v, 1e-12))
    const sell = chainTrajectory(0.8, 0.3, 0, 5)
    ;[0, 0.3, 0.45, 0.525, 0.5625, 0.58125].forEach((v, t) => close(sell[t], v, 1e-12))
    close(0.4 * 0.5 ** 18, 1.53e-6, 1e-8)
    close(0.4 * 0.5 ** 19, 7.63e-7, 1e-9)
  })
  it('A = I: not unique, steps null', () => {
    const r = analyzeChain({ a: 1, b: 0, p0: 0.3, T: 10 })
    expect(r.kind).toBe('identity')
    expect(r.stationary).toBeNull()
    expect(r.steps).toBeNull()
    expect(r.traj.every((p) => p === 0.3)).toBe(true)
  })
  it('alternating chain: never, oscillation', () => {
    const r = analyzeChain({ a: 0, b: 1, p0: 1, T: 6 })
    expect(r.kind).toBe('alternating')
    expect(r.steps).toBe('never')
    expect(r.traj).toEqual([1, 0, 1, 0, 1, 0, 1])
    expect(analyzeChain({ a: 0, b: 1, p0: 0.5, T: 6 }).steps).toBe(0)
  })
  it('λ2 = 0 converges in one step; already stationary gives 0; negative λ2 overshoots', () => {
    const r = analyzeChain({ a: 0.4, b: 0.4, p0: 1, T: 10 })
    expect(r.kind).toBe('instant')
    expect(r.steps).toBe(1)
    close(r.traj[1], 0.4, 1e-12)
    expect(analyzeChain({ a: 0.8, b: 0.3, p0: 0.6, T: 10 }).steps).toBe(0)
    const n = analyzeChain({ a: 0.2, b: 0.7, p0: 1, T: 10 })
    expect(n.lambda2).toBeLessThan(0)
    expect(n.traj[1]).toBeLessThan(n.stationary!)
    expect(n.traj[2]).toBeGreaterThan(n.stationary!)
  })
  it('steps is the smallest t with gap |λ|^t < 1e-6', () => {
    for (const [lam, gap] of [[0.5, 0.4], [0.9, 0.7], [-0.3, 1], [0.99, 0.5]]) {
      const t = stepsToTolerance(lam, gap)
      expect(gap * Math.abs(lam) ** t).toBeLessThan(1e-6)
      if (t > 0) expect(gap * Math.abs(lam) ** (t - 1)).toBeGreaterThanOrEqual(1e-6)
    }
  })
  it('a = b = 0 and a = b = 1 stay finite', () => {
    for (const [a, b] of [[0, 0], [1, 1], [1, 0.5], [0, 0.5]]) {
      const r = analyzeChain({ a, b, p0: 0.5, T: 20 })
      expect(r.traj.every(Number.isFinite)).toBe(true)
      expect(Number.isFinite(r.stationary!)).toBe(true)
    }
  })
})

describe('UC11 ch2 — f2-5 variance ellipses', () => {
  it('semi-axes and level-curve membership', () => {
    const ax = semiAxes(0.04)
    close(ax[0], 2 / 3, 1e-9)
    close(ax[1], 1, 1e-9)
    for (const c of LEVELS) for (const phi of [0, 0.7, 2, 4.4]) close(variance(ellipsePoint(c, phi)), c, 1e-12)
  })
  it('minimum-variance and equal-weight portfolios', () => {
    close(variance([2 / 3, 1 / 3]), 0.04, 1e-12)
    close(variance([0.5, 0.5]), 0.0425, 1e-12)
  })
})
