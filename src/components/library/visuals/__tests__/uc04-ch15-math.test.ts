import { describe, expect, it } from 'vitest'
import {
  F151_A,
  F151_B,
  F151_CIRCLE,
  F151_DT,
  F151_FIELD,
  F151_PARALLELOGRAM,
  F152_ANNULUS,
  F152_HOLES,
  F153_CURVES,
  F154_PANELS,
  F154_SIMPLY,
  F154_LOOP,
  f151ArcNormal,
  f152EllipseNormal,
  f153Arrow,
  f153Integral,
  f153MinDistance,
  fluxOf,
  i152Ratio,
  inRegion,
  shoelaceArea,
  squareFlux,
  squareFluxNumeric,
} from '../uc04/math-ch15'

describe('f15-1', () => {
  it('parallelogram area = L (F·n) Δt = 2', () => {
    expect(shoelaceArea(F151_PARALLELOGRAM)).toBeCloseTo(2, 12)
    const f = fluxOf(F151_FIELD[0], F151_FIELD[1], F151_A, F151_B)
    expect(f.L).toBe(2)
    expect(f.n).toEqual([1, -0])
    expect(f.fn).toBe(2)
    expect(f.flux * F151_DT).toBe(2)
    // vertices are C translated by −F Δt
    expect(F151_PARALLELOGRAM[2]).toEqual([F151_B[0] - F151_FIELD[0] * F151_DT, F151_B[1] - F151_FIELD[1] * F151_DT])
  })
  it('the normal is the tangent turned clockwise: outward on the unit circle', () => {
    for (const c of F151_CIRCLE) {
      expect(c.n[0]).toBeCloseTo(c.p[0], 12)
      expect(c.n[1]).toBeCloseTo(c.p[1], 12)
    }
    const n = f151ArcNormal(0.5)
    expect(n[0]).toBeCloseTo(0.7071, 4)
    expect(n[1]).toBeCloseTo(-0.7071, 4)
  })
})

describe('i15-1: flux of a uniform field', () => {
  it('defaults: flux −5, F·n = −1.5811, area −1.25', () => {
    const f = fluxOf(1, 2, [0, 0], [3, 1])
    expect(f.L).toBeCloseTo(3.1623, 4)
    expect(f.T?.[0]).toBeCloseTo(0.9487, 4)
    expect(f.n?.[0]).toBeCloseTo(0.3162, 4)
    expect(f.n?.[1]).toBeCloseTo(-0.9487, 4)
    expect(f.fn).toBeCloseTo(-1.5811, 4)
    expect(f.flux).toBe(-5)
    expect(f.fn! * f.L).toBeCloseTo(-5, 12)
    expect(f.signedArea).toBeCloseTo(-1.25, 12)
    expect(f.direction).toBe('right-to-left')
  })
  it('swapping the end points flips the sign; parallel segment gives none', () => {
    expect(fluxOf(1, 2, [3, 1], [0, 0]).flux).toBe(5)
    const par = fluxOf(1, 2, [0, 0], [1, 2])
    expect(par.flux).toBe(0)
    expect(par.direction).toBe('none')
  })
  it('edge cases: zero length, zero field', () => {
    const z = fluxOf(1, 2, [1, 1], [1, 1])
    expect(z.state).toBe('zero-length')
    expect(z.T).toBeNull()
    expect(z.fn).toBeNull()
    expect(z.flux).toBe(0)
    expect(fluxOf(0, 0, [0, 0], [1, 1]).state).toBe('zero-field')
    expect(Number.isFinite(fluxOf(0, 0, [0, 0], [1, 1]).flux)).toBe(true)
  })
})

describe('i15-2: divergence as flux per unit area', () => {
  it('defaults of the spec', () => {
    const s = squareFlux(1, 1, 0.5)
    expect(s.right).toBeCloseTo(0.78125, 12)
    expect(s.left).toBeCloseTo(-0.28125, 12)
    expect(s.top).toBeCloseTo(0.825521, 6)
    expect(s.bottom).toBeCloseTo(-0.570313, 6)
    expect(s.total).toBeCloseTo(0.755208, 6)
    expect(s.ratio).toBeCloseTo(3.020833, 6)
    expect(s.div).toBe(3)
    expect(s.error).toBeCloseTo(0.020833, 6)
  })
  it('total = h² (2 x0 + y0² + h²/12) and error = h²/12', () => {
    for (const [x, y, h] of [[-2, 2, 2], [0.3, -1.1, 0.05], [2, -2, 1.3]]) {
      const s = squareFlux(x, y, h)
      expect(s.total).toBeCloseTo(h * h * (2 * x + y * y + (h * h) / 12), 10)
      expect(s.error).toBeCloseTo((h * h) / 12, 10)
    }
  })
  it('closed forms equal numerical flux integrals', () => {
    for (const [x, y, h] of [[1, 1, 0.5], [-1.3, 0.4, 1.7], [2, -2, 2]]) {
      const a = squareFlux(x, y, h)
      const n = squareFluxNumeric(x, y, h)
      expect(n.right).toBeCloseTo(a.right, 8)
      expect(n.left).toBeCloseTo(a.left, 8)
      expect(n.top).toBeCloseTo(a.top, 8)
      expect(n.bottom).toBeCloseTo(a.bottom, 8)
    }
  })
  it('ratio tends to div as h → 0 (h is never 0)', () => {
    expect(Math.abs(i152Ratio(1, 1, 0.05) - 3)).toBeLessThan(0.001)
    expect(Number.isFinite(i152Ratio(-2, 0, 0.05))).toBe(true)
  })
})

describe('f15-2: regions with holes', () => {
  it('holes are inside the ellipse and the cuts avoid them', () => {
    for (const h of F152_HOLES) expect(Math.abs(h.c[0]) + h.r).toBeLessThan(4)
    expect(F152_ANNULUS).toEqual({ r1: 0.7, r2: 2 })
  })
  it('ellipse normals point outward', () => {
    for (const a of [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4]) {
      const n = f152EllipseNormal(a)
      expect(Math.hypot(n[0], n[1])).toBeCloseTo(1, 12)
      expect(n[0] * Math.cos(a)).toBeGreaterThan(0)
    }
  })
})

describe('f15-3: winding numbers', () => {
  it('integrals 0, 2π, 2π, 4π', () => {
    for (const c of F153_CURVES) expect(f153Integral(c)).toBeCloseTo(c.exact, 5)
  })
  it('every curve stays at least 0.9 from the origin and closes up', () => {
    for (const c of F153_CURVES) {
      expect(f153MinDistance(c)).toBeGreaterThanOrEqual(0.9)
      const a = c.p(c.t[0])
      const b = c.p(c.t[1] - (c.id === 2 ? 1e-12 : 0))
      expect(Math.hypot(a[0] - b[0], a[1] - b[1])).toBeLessThan(1e-6)
    }
  })
  it('arrows: omitted near the origin, length 0.25/r capped at 0.4', () => {
    expect(f153Arrow(0, 0)).toBeNull()
    const a = f153Arrow(2, 0)!
    expect(a[1][0] - a[0][0]).toBeCloseTo(0, 12)
    expect(a[1][1] - a[0][1]).toBeCloseTo(0.125, 12)
    const b = f153Arrow(0.5, 0)!
    expect(Math.hypot(b[1][0] - b[0][0], b[1][1] - b[0][1])).toBeCloseTo(0.4, 12)
  })
})

describe('f15-4: six regions', () => {
  it('verdicts and membership', () => {
    expect(F154_PANELS.filter((p) => F154_SIMPLY[p])).toEqual(['a', 'd', 'e'])
    expect(inRegion('a', 0, 0)).toBe(true)
    expect(inRegion('b', 0, 0)).toBe(false)
    expect(inRegion('c', 0, 0)).toBe(false)
    expect(inRegion('d', 1, 0)).toBe(false)
    expect(inRegion('d', -1, 0)).toBe(true)
    expect(inRegion('e', 1, 1)).toBe(true)
    expect(inRegion('e', -1, 1)).toBe(false)
    expect(inRegion('f', 0, 0)).toBe(false)
    expect(inRegion('f', 1.8, 0)).toBe(true)
  })
  it('each marked loop lies in its region (so the loop is a loop of the region)', () => {
    for (const p of F154_PANELS) {
      const r = F154_LOOP[p]
      if (r === undefined) continue
      for (let k = 0; k < 64; k++) expect(inRegion(p, r * Math.cos((k * Math.PI) / 32), r * Math.sin((k * Math.PI) / 32))).toBe(true)
    }
  })
})
