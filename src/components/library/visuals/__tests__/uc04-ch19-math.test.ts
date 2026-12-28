import { describe, expect, it } from 'vitest'
import {
  F193,
  FIELDS19,
  F194,
  I191_DEFAULT,
  TORUS,
  anglesOf,
  axle,
  bandCirculation,
  bowlFlux,
  capZ,
  exactCubicWheel,
  hemisphereFlux,
  hemisphereTiles,
  insideTorus,
  intoSurface,
  mobiusNormal,
  rimBasis,
  shrinkRange,
  tileBoundary,
  vortexCirculation,
  wavyZ,
  wheel,
  type FieldId,
  type V3,
} from '../uc04/math-ch19'

const field = (id: FieldId) => FIELDS19.find((f) => f.id === id)!
const D = I191_DEFAULT

describe('f19-1 compatible orientation', () => {
  it('n × T points into the surface (disk, hemisphere, cone)', () => {
    expect(intoSurface([0, 0, 1], [0, 1, 0])).toEqual([-1, 0, 0])
    expect(intoSurface([1, 0, 0], [0, 1, 0])).toEqual([0, 0, 1])
    const s = Math.SQRT1_2
    const v = intoSurface([-s, 0, s], [0, 1, 0])
    expect(v[0]).toBeCloseTo(-s, 12)
    expect(v[2]).toBeCloseTo(-s, 12)
  })
  it('Möbius normal carried once around returns reversed', () => {
    const a = mobiusNormal(0)
    const b = mobiusNormal(2 * Math.PI)
    expect(a[2]).toBeCloseTo(-1, 12)
    expect(b[2]).toBeCloseTo(1, 12)
    for (let k = 0; k < 3; k++) expect(a[k]).toBeCloseTo(-b[k], 12)
  })
})

describe('f19-2 tiles', () => {
  it('24 tiles; shared edge θ = 45° is traversed in opposite directions', () => {
    expect(hemisphereTiles().length).toBe(24)
    const rad = Math.PI / 180
    const left = tileBoundary([0, 45 * rad], [30 * rad, 60 * rad]).find((e) => e.name === 'theta1')!
    const right = tileBoundary([45 * rad, 90 * rad], [30 * rad, 60 * rad]).find((e) => e.name === 'theta0')!
    expect(left.pts[0][1]).toBeGreaterThan(left.pts[left.pts.length - 1][1]) // φ decreasing
    expect(right.pts[0][1]).toBeLessThan(right.pts[right.pts.length - 1][1]) // φ increasing
  })
  it('equator edge (φ1 = π/2) runs with increasing θ', () => {
    const e = tileBoundary([0, 1], [Math.PI / 3, Math.PI / 2]).find((x) => x.name === 'phi1')!
    expect(e.pts[e.pts.length - 1][0]).toBeGreaterThan(e.pts[0][0])
  })
  it('shrink keeps the centre', () => {
    const r = shrinkRange([30, 60])
    expect((r[0] + r[1]) / 2).toBeCloseTo(45, 12)
    expect(r[1] - r[0]).toBeCloseTo(25.5, 12)
  })
})

describe('i19-1 paddle wheel', () => {
  it('defaults: curl (0,0,3), w0 = 1.5, w_a = 1.6875, diff 0.1875, max 1.5 along k', () => {
    const w = wheel(field(D.field), [D.x0, D.y0, D.z0], D.phi, D.theta, D.a)
    expect(w.curl).toEqual([0, 0, 3])
    expect(w.predicted).toBeCloseTo(1.5, 12)
    expect(w.measured).toBeCloseTo(1.6875, 10)
    expect(w.difference).toBeCloseTo(0.1875, 10)
    expect(w.maxRate).toBeCloseTo(1.5, 12)
    expect(w.curlDir).toEqual([0, 0, 1])
  })
  it('field D closed form 1.5 (x0² + y0²) + 0.75 a²', () => {
    for (const [x0, y0, a] of [[1, 0, 0.5], [-1.3, 0.7, 1.9], [0, 0, 0.05]] as [number, number, number][]) {
      const w = wheel(field('D'), [x0, y0, 0], 0, 0, a)
      expect(w.measured).toBeCloseTo(exactCubicWheel(x0, y0, a), 9)
    }
  })
  it('field A: w0 = w_a = cos φ (0.5 at 60°); field B with k: −0.5', () => {
    const w = wheel(field('A'), [0, 0, 0], 60, 0, 0.5)
    expect(w.predicted).toBeCloseTo(0.5, 12)
    expect(w.measured).toBeCloseTo(0.5, 10)
    const b = wheel(field('B'), [0.3, -0.4, 1], 0, 0, 1.2)
    expect(b.predicted).toBeCloseTo(-0.5, 12)
    expect(b.measured).toBeCloseTo(-0.5, 10)
  })
  it('field C agrees with the prediction for every axle and radius', () => {
    for (const [phi, theta, a] of [[35, 80, 1.7], [120, 250, 0.3], [180, 0, 2]] as [number, number, number][]) {
      const w = wheel(field('C'), [0.5, -1, 1.5], phi, theta, a)
      expect(w.measured).toBeCloseTo(w.predicted, 9)
    }
  })
  it('pointing the axle along the curl gives the maximum |curl|/2', () => {
    const c = field('C').curl(0, 0, 0)
    const ang = anglesOf(c)!
    const w = wheel(field('C'), [0, 0, 0], ang.phi, ang.theta, 0.7)
    expect(w.predicted).toBeCloseTo(Math.sqrt(6) / 2, 12)
    expect(w.measured).toBeCloseTo(Math.sqrt(6) / 2, 9)
  })
  it('curl zero at the origin for field D: flagged, no NaN', () => {
    const w = wheel(field('D'), [0, 0, 0], 30, 40, 0.5)
    expect(w.zeroCurl).toBe(true)
    expect(w.curlDir).toBeNull()
    expect(anglesOf(w.curl)).toBeNull()
    expect(Number.isFinite(w.measured)).toBe(true)
  })
  it('rim basis is right-handed about u and defined for u = ±k', () => {
    for (const u of [axle(0, 0), axle(180, 0), axle(40, 70)] as V3[]) {
      const [e1, e2] = rimBasis(u)
      const c: V3 = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]
      for (let k = 0; k < 3; k++) expect(c[k]).toBeCloseTo(u[k], 12)
    }
    expect(rimBasis([0, 0, -1])[0]).toEqual([1, 0, 0])
  })
})

describe('f19-3 surface independence', () => {
  it('both fluxes are 8π and the closed surface nets zero', () => {
    expect(hemisphereFlux(F193.curl, 2)).toBeCloseTo(8 * Math.PI, 12)
    expect(bowlFlux()).toBeCloseTo(8 * Math.PI, 3)
    expect(hemisphereFlux(F193.curl, 2) - bowlFlux()).toBeCloseTo(0, 3)
  })
})

describe('f19-4 cylinder band', () => {
  it('both circulations are 24π (base circle and wavy curve)', () => {
    expect(bandCirculation(() => 0)).toBeCloseTo(F194.value, 6)
    expect(bandCirculation(wavyZ)).toBeCloseTo(F194.value, 5)
  })
  it('wavy height ranges over [2, 4]', () => {
    expect(wavyZ(Math.PI / 4)).toBeCloseTo(4, 12)
    expect(wavyZ((3 * Math.PI) / 4)).toBeCloseTo(2, 12)
  })
})

describe('f19-5 simple connectivity', () => {
  it('the cap misses the origin; L2 stays in the solid torus, L1 sits on its core', () => {
    expect(capZ(0)).toBe(0.5)
    expect(capZ(1)).toBe(0)
    expect(insideTorus([2, 0, 0])).toBe(true)
    expect(insideTorus([0, 0, 0])).toBe(false)
    for (let k = 0; k < 24; k++) {
      const t = (k * Math.PI) / 12
      expect(insideTorus([2 + TORUS.L2 * Math.cos(t), 0, TORUS.L2 * Math.sin(t)])).toBe(true)
      expect(insideTorus([TORUS.R * Math.cos(t), TORUS.R * Math.sin(t), 0])).toBe(true)
    }
  })
})

describe('i19-2 vortex', () => {
  it('defaults 6.2832 / links; x0 = 1.5 → 0; n = 2 → 12.5664', () => {
    const d = vortexCirculation(0.5, 1, 30, 1)
    expect(d.numeric).toBeCloseTo(6.2832, 4)
    expect(d.exact).toBeCloseTo(2 * Math.PI, 12)
    expect(d.links).toBe(true)
    const o = vortexCirculation(1.5, 1, 30, 1)
    expect(Math.abs(o.numeric!)).toBeLessThan(1e-9)
    expect(o.exact).toBe(0)
    expect(o.links).toBe(false)
    expect(vortexCirculation(0.5, 1, 30, 2).numeric).toBeCloseTo(12.5664, 4)
  })
  it('independent of tilt and size while linking; negative n reverses', () => {
    for (const [x0, a, al] of [[0, 0.3, 0], [-0.4, 2.5, 80], [0.9, 1, 45]] as [number, number, number][]) expect(vortexCirculation(x0, a, al, 1).numeric).toBeCloseTo(2 * Math.PI, 5)
    expect(vortexCirculation(0.5, 1, 30, -2).numeric).toBeCloseTo(-4 * Math.PI, 4)
    expect(vortexCirculation(0.5, 1, 30, 3).numeric).toBeCloseTo(6 * Math.PI, 4)
  })
  it('within 0.02 of the axis: no value', () => {
    const r = vortexCirculation(1.01, 1, 30, 1)
    expect(r.singular).toBe(true)
    expect(r.numeric).toBeNull()
    expect(vortexCirculation(-1, 1, 30, 1).singular).toBe(true)
    expect(vortexCirculation(1.03, 1, 30, 1).singular).toBe(false)
  })
})
