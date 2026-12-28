import { describe, expect, it } from 'vitest'
import {
  F185,
  I181_DEFAULT,
  I182_LIMITS,
  PRESETS,
  amountInside,
  amountSeries,
  boxFlux,
  cleanZero,
  cloudFacts,
  concentration,
  erf,
  f182Fluxes,
  harmonicU,
  integrate2,
  maxFn,
  ratioSeries,
  sphereMeanU,
  spherePoints,
  uOnSphere,
} from '../uc04/math-ch18'

const P = (n: 1 | 2 | 3 | 4) => PRESETS[n - 1]

describe('f18-2', () => {
  it('bottom −1, top +2, net 1 = R_z × volume', () => {
    const k = f182Fluxes()
    expect(k.bottom).toBe(-1)
    expect(k.top).toBe(2)
    expect(k.net).toBe(1)
    expect(k.net).toBe(k.rz * k.volume)
  })
})

describe('i18-1', () => {
  const D = I181_DEFAULT
  it('preset 1 default: faces 0.5625 / −0.25 (each axis), total 0.9375, ratio 7.5, div 6', () => {
    const r = boxFlux(P(1), D.x0, D.y0, D.z0, D.h)
    for (const f of ['x+', 'y+', 'z+'] as const) expect(r.faces[f]).toBeCloseTo(0.5625, 12)
    for (const f of ['x-', 'y-', 'z-'] as const) expect(r.faces[f]).toBeCloseTo(-0.25, 12)
    expect(r.total).toBeCloseTo(0.9375, 12)
    expect(r.volume).toBeCloseTo(0.125, 14)
    expect(r.ratio).toBeCloseTo(7.5, 10)
    expect(r.div).toBe(6)
    expect(r.difference).toBeCloseTo(1.5, 10)
  })
  it('preset 1: exact ratio 2x₀ + 2y₀ + 2z₀ + 3h for other boxes', () => {
    for (const [x, y, z, h] of [[-2, 0.5, 3, 0.7], [0, 0, 0, 1], [1, 1, 1, 0.01]] as [number, number, number, number][]) {
      expect(boxFlux(P(1), x, y, z, h).ratio).toBeCloseTo(2 * (x + y + z) + 3 * h, 6)
    }
  })
  it('preset 2: faces ±0.3125 in pairs, total 0', () => {
    const r = boxFlux(P(2), D.x0, D.y0, D.z0, D.h)
    expect(r.faces['x+']).toBeCloseTo(-0.3125, 12)
    expect(r.faces['x-']).toBeCloseTo(0.3125, 12)
    expect(r.faces['y+']).toBeCloseTo(0.3125, 12)
    expect(r.faces['y-']).toBeCloseTo(-0.3125, 12)
    expect(r.faces['z+']).toBeCloseTo(0, 14)
    expect(r.faces['z-']).toBeCloseTo(0, 14)
    expect(Math.abs(r.total)).toBeLessThan(1e-14)
    expect(r.div).toBe(0)
  })
  it('preset 3: ratio exactly 3 for every box', () => {
    for (const [x, y, z, h] of [[1, 1, 1, 0.5], [-3, 2, 0.1, 1], [2, -2, 2, 0.01]] as [number, number, number, number][])
      expect(boxFlux(P(3), x, y, z, h).ratio).toBeCloseTo(3, 6)
  })
  it('preset 4 at P₀ = (1, −2, 3): ratio → 15 as h → 0', () => {
    expect(boxFlux(P(4), 1, -2, 3, 0.01).div).toBe(15)
    expect(boxFlux(P(4), 1, -2, 3, 0.01).ratio).toBeCloseTo(15.0700833, 5) // exact: 15 + O(h)
    expect(Math.abs(boxFlux(P(4), 1, -2, 3, 0.01).ratio - 15)).toBeLessThan(0.1)
    const r1 = boxFlux(P(4), 1, -2, 3, 1).ratio
    const r2 = boxFlux(P(4), 1, -2, 3, 0.1).ratio
    expect(Math.abs(r2 - 15)).toBeLessThan(Math.abs(r1 - 15))
  })
  it('Gauss–Legendre is exact for degree-7 polynomials', () => {
    // ∫₀^2∫₀^2 u⁷ v³ du dv = (2⁸/8)(2⁴/4) = 32 × 4
    expect(integrate2((u, v) => u ** 7 * v ** 3, 0, 0, 2)).toBeCloseTo(128, 10)
  })
  it('ratio series spans h = 0.01 … 1 and display zero rule', () => {
    const s = ratioSeries(P(1), 1, 1, 1)
    expect(s[0].h).toBeCloseTo(0.01, 12)
    expect(s[s.length - 1].h).toBeCloseTo(1, 12)
    expect(cleanZero(-1e-9)).toBe(0)
    expect(Object.is(cleanZero(-4e-5), 0)).toBe(true)
    expect(cleanZero(0.0001)).toBe(0.0001)
  })
})

describe('i18-2', () => {
  it('erf agrees with known values', () => {
    expect(erf(0)).toBe(0)
    expect(erf(0.5)).toBeCloseTo(0.5204998778130465, 13)
    expect(erf(1)).toBeCloseTo(0.8427007929497149, 13)
    expect(erf(2)).toBeCloseTo(0.9953222650189527, 13)
    expect(erf(2.5)).toBeCloseTo(0.999593047982555, 13)
    expect(erf(3)).toBeCloseTo(0.9999779095030014, 13)
    expect(erf(-1)).toBeCloseTo(-0.8427007929497149, 13)
    expect(erf(7)).toBe(1)
  })
  it('defaults k = t = 1, r₀ = 2', () => {
    const c = cloudFacts(1, 1, 2)
    expect(c.s).toBeCloseTo(1, 14)
    expect(c.M).toBeCloseTo(0.4276, 4)
    expect(c.phi).toBeCloseTo(0.4151, 4)
    expect(c.dMdt).toBeCloseTo(-0.4151, 4)
    expect(c.uCentre).toBeCloseTo(0.02245, 5)
    expect(c.uSphere).toBeCloseTo(0.008258, 6)
    expect(Math.abs(c.balance)).toBeLessThan(1e-14)
    expect(c.notReached).toBe(false)
  })
  it('second check point k = t = 1, r₀ = 1 (Exercise 15)', () => {
    const c = cloudFacts(1, 1, 1)
    expect(c.M).toBeCloseTo(0.0811, 4)
    expect(c.phi).toBeCloseTo(0.1098, 4)
  })
  it('flux balances −dM/dt for any parameters, and dM/dt matches a finite difference of M', () => {
    for (const [k, t, r0] of [[0.1, 0.05, 6], [5, 10, 0.1], [2.3, 0.7, 3.1], [1, 0.05, 0.5]] as [number, number, number][]) {
      const c = cloudFacts(k, t, r0)
      expect(Math.abs(c.balance)).toBeLessThan(1e-12 + 1e-12 * Math.abs(c.phi))
      const dt = 1e-6
      const fd = (amountInside(r0, t + dt, k) - amountInside(r0, t - dt, k)) / (2 * dt)
      expect(fd).toBeCloseTo(c.dMdt, 5)
    }
  })
  it('large s: M = 1, Φ and dM/dt underflow, flagged "not reached", never NaN', () => {
    const c = cloudFacts(0.1, 0.05, 6)
    expect(c.M).toBeCloseTo(1, 12)
    expect(c.notReached).toBe(true)
    for (const v of [c.M, c.phi, c.dMdt, c.balance, c.uSphere, c.fn, c.s]) expect(Number.isFinite(v)).toBe(true)
  })
  it('u integrates to 1 over space (M → 1 for a huge ball)', () => {
    expect(amountInside(60, 1, 1)).toBeCloseTo(1, 12)
    // radial integral of u: ∫ 4πρ² u dρ = 1 by midpoint sum
    let s = 0
    const n = 20000
    const R = 30
    for (let i = 0; i < n; i++) {
      const rho = ((i + 0.5) * R) / n
      s += 4 * Math.PI * rho * rho * concentration(rho, 1.3, 0.7) * (R / n)
    }
    expect(s).toBeCloseTo(1, 6)
  })
  it('series and helpers', () => {
    const m = amountSeries(1, 2)
    expect(m[0].t).toBeCloseTo(I182_LIMITS.t.min, 12)
    expect(m[m.length - 1].t).toBeCloseTo(I182_LIMITS.t.max, 12)
    expect(m[0].M).toBeGreaterThan(m[m.length - 1].M)
    expect(maxFn(1, 2)).toBeGreaterThan(0)
    const pts = spherePoints(14, 3)
    expect(pts.length).toBe(14)
    for (const q of pts) expect(Math.hypot(...q.p)).toBeCloseTo(3, 12)
  })
})

describe('f18-5', () => {
  it('u = 4 − 3z² on the unit sphere: 4 at the equator, 1 at the poles, 3 at z = ±1/√3', () => {
    expect(harmonicU(1, 0, 0)).toBe(4)
    expect(harmonicU(0, 0, 1)).toBe(1)
    expect(harmonicU(0, 0, -1)).toBe(1)
    expect(uOnSphere(F185.levelZ)).toBeCloseTo(3, 14)
    expect(uOnSphere(-F185.levelZ)).toBeCloseTo(3, 14)
    const x = Math.sqrt(1 - 0.3 ** 2 - 0.4 ** 2)
    expect(harmonicU(x, 0.3, 0.4)).toBeCloseTo(uOnSphere(0.4), 14)
  })
  it('area-weighted mean is 3 = u(0, 0, 0)', () => {
    expect(sphereMeanU()).toBeCloseTo(3, 8)
    expect(harmonicU(0, 0, 0)).toBe(3)
  })
})
