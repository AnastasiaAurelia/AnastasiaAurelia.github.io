import { describe, expect, it } from 'vitest'
import {
  F6_XSTAR,
  P0_BOX,
  P0_CUTS,
  POLYGONS,
  TRAP,
  analyticCenter,
  cgBound,
  centroid,
  chebyshev,
  clampInside,
  clipPoly,
  coneFraction,
  cuttingRun,
  extremes,
  f62Panels,
  keptFraction,
  kelley,
  kelleyGap,
  mveCenter,
  mveFactor,
  oracle,
  polyArea,
  polyCuts,
  polygonCenters,
  rhoCurve,
  triRho,
  type Method,
  type P2,
} from '../uc08/math-ch06'
import { F65_AC_AREA, F65_AC_GAP, F65_CG_AREA, F65_CG_GAP, F65_CHEB_AREA, F65_CHEB_GAP, F65_MVE_AREA, F65_MVE_GAP } from '../uc08/data-ch06'

const d = (v: number, n = 4) => Number(v.toFixed(n))
const pt = (p: P2, n = 4) => [d(p[0], n), d(p[1], n)]

describe('UC08 ch6 running example and polygons', () => {
  it('oracle: pieces, ties by lowest index, minimizer', () => {
    expect(oracle([2, 1])).toMatchObject({ f: 3, piece: 1 })
    expect(oracle([0, 0])).toMatchObject({ f: 2, piece: 3 })
    expect(oracle(F6_XSTAR).f).toBeCloseTo(1, 12)
    expect(oracle(F6_XSTAR).piece).toBe(1)
  })
  it('clipping, area, centroid', () => {
    expect(polyArea(P0_BOX)).toBe(16)
    const p1 = clipPoly(P0_BOX, [1, -2], 0)
    expect(polyArea(p1)).toBeCloseTo(8, 12)
    const c = centroid(p1) as P2
    expect(c[0]).toBeCloseTo(-1 / 3, 12)
    expect(c[1]).toBeCloseTo(11 / 12, 12)
  })
  it('clamp keeps the point interior', () => {
    const r = clampInside(polyCuts(POLYGONS.triangle.verts), [0, 0])
    expect(r.clamped).toBe(true)
    expect(r.q[0]).toBeGreaterThanOrEqual(0.001 - 1e-9)
    expect(r.q[1]).toBeGreaterThanOrEqual(0.001 - 1e-9)
    expect(clampInside(polyCuts(POLYGONS.triangle.verts), [1 / 3, 1 / 3]).clamped).toBe(false)
  })
})

describe('UC08 ch6 f6-1 cuts', () => {
  it('neutral and deep cut areas', () => {
    expect(polyArea(clipPoly(P0_BOX, [1, 1], 3))).toBeGreaterThan(polyArea(clipPoly(P0_BOX, [1, 1], 1.5)))
  })
})

describe('UC08 ch6 f6-2 four panels', () => {
  it('kept fractions 0.96, 0.04, 5/9, 4/9', () => {
    const k = f62Panels().map((p) => p.kept)
    expect(d(k[0], 6)).toBe(0.96)
    expect(d(k[1], 6)).toBe(0.04)
    expect(k[2]).toBeCloseTo(5 / 9, 12)
    expect(k[3]).toBeCloseTo(4 / 9, 12)
  })
})

describe('UC08 ch6 f6-3 centroid cuts and cones', () => {
  it('triangle attains 5/9 and 4/9', () => {
    for (const t of [0, 90, 225]) expect(triRho(t)).toBeCloseTo(5 / 9, 12)
    for (const t of [180, 270, 45]) expect(triRho(t)).toBeCloseTo(4 / 9, 12)
  })
  it('rho(θ) + rho(θ+180°) = 1', () => {
    for (const t of [10, 33.3, 123, 300]) expect(triRho(t) + triRho(t + 180)).toBeCloseTo(1, 12)
  })
  it('cone fractions', () => {
    expect(coneFraction(1)).toBeCloseTo(0.5, 12)
    expect(coneFraction(2)).toBeCloseTo(5 / 9, 12)
    expect(d(coneFraction(3))).toBe(0.5781)
    expect(d(coneFraction(4))).toBe(0.5904)
    expect(d(coneFraction(10))).toBe(0.6145)
    expect(d(coneFraction(30))).toBe(0.6261)
    expect(1 - 1 / Math.E).toBeGreaterThan(coneFraction(30))
    expect(mveFactor(1)).toBe(0)
    expect(mveFactor(2)).toBe(0.5)
  })
})

describe('UC08 ch6 f6-4 the four centers of P1', () => {
  const p1 = clipPoly(P0_BOX, [1, -2], 0)
  const cuts = [...P0_CUTS, { a: [1, -2] as P2, b: 0 }]
  it('polygon is the trapezoid', () => {
    expect(polyArea(TRAP)).toBeCloseTo(8, 12)
    expect(polyArea(p1)).toBeCloseTo(8, 12)
  })
  it('Chebyshev center and radius', () => {
    const ch = chebyshev(cuts, p1)!
    expect(ch.center[0]).toBeCloseTo((5 - 3 * Math.sqrt(5)) / 2, 8)
    expect(ch.center[1]).toBeCloseTo((3 * Math.sqrt(5) - 5) / 2, 8)
    expect(ch.r).toBeCloseTo((9 - 3 * Math.sqrt(5)) / 2, 9)
    expect(ch.tie).toBe(false)
  })
  it('analytic center (−0.6498, 1.0515)', () => {
    const ch = chebyshev(cuts, p1)!
    expect(pt(analyticCenter(cuts, ch.center, ch.r)!)).toEqual([-0.6498, 1.0515])
  })
  it('MVE center (0, 1) and B', () => {
    const ch = chebyshev(cuts, p1)!
    const m = mveCenter(cuts, ch.center, ch.r)!
    expect(m.center[0]).toBeCloseTo(0, 4)
    expect(m.center[1]).toBeCloseTo(1, 4)
    expect(m.B[0]).toBeCloseTo(1.9702, 3)
    expect(m.B[1]).toBeCloseTo(0.3437, 3)
    expect(m.B[2]).toBeCloseTo(0.9391, 3)
    expect(Math.PI * (m.B[0] * m.B[2] - m.B[1] ** 2)).toBeCloseTo(5.441, 2)
  })
  it('triangle centers', () => {
    const c = polygonCenters(POLYGONS.triangle)
    expect(pt(c.cg)).toEqual([0.3333, 0.3333])
    expect(pt(c.ac)).toEqual([0.3333, 0.3333])
    expect(pt(c.mve)).toEqual([0.3333, 0.3333])
    expect(pt(c.cheb)).toEqual([0.2929, 0.2929])
  })
  it('trapezoid centers match the spec', () => {
    const c = polygonCenters(POLYGONS.trapezoid)
    expect(pt(c.cg)).toEqual([-0.3333, 0.9167])
    expect(pt(c.cheb)).toEqual([-0.8541, 0.8541])
    expect(pt(c.ac)).toEqual([-0.6498, 1.0515])
    expect(c.mve[0]).toBeCloseTo(0, 4)
    expect(c.mve[1]).toBeCloseTo(1, 4)
  })
})

describe('UC08 ch6 i6-2 worst case', () => {
  it('triangle at the centroid: worst 5/9 first at 0°, best 4/9', () => {
    const q: P2 = [1 / 3, 1 / 3]
    const tri = POLYGONS.triangle.verts
    const e = extremes(tri, q, rhoCurve(tri, q))
    expect(e.worst).toBeCloseTo(5 / 9, 9)
    expect(e.worstAt).toBe(0)
    expect(e.best).toBeCloseTo(4 / 9, 9)
    expect(-Math.log2(e.worst)).toBeCloseTo(0.848, 3)
  })
  it('triangle presets: Chebyshev center 4√2 − 5, corner 0.96', () => {
    const tri = POLYGONS.triangle.verts
    const qc: P2 = [1 - Math.SQRT2 / 2, 1 - Math.SQRT2 / 2]
    expect(extremes(tri, qc, rhoCurve(tri, qc)).worst).toBeCloseTo(4 * Math.SQRT2 - 5, 4)
    const qk: P2 = [0.1, 0.1]
    expect(extremes(tri, qk, rhoCurve(tri, qk)).worst).toBeCloseTo(0.96, 6)
  })
  it('square center: every cut keeps exactly 1/2', () => {
    const sq = POLYGONS.square.verts
    const q: P2 = [0.5, 0.5]
    const e = extremes(sq, q, rhoCurve(sq, q))
    expect(e.worst).toBeCloseTo(0.5, 9)
    expect(e.best).toBeCloseTo(0.5, 9)
  })
  it('degenerate kept region gives 0, never NaN', () => {
    expect(keptFraction(POLYGONS.triangle.verts, [0, 0], [1, 1])).toBe(0)
  })
})

describe('UC08 ch6 f6-6 Kelley', () => {
  it('bounds table and the next iterate', () => {
    const r = kelley(8)
    expect(r.L.slice(0, 4)).toEqual([-8, -2, -0.5, -0.125])
    expect(r.U.slice(0, 4)).toEqual([4, 1, 0.25, 0.0625])
    expect(r.x.slice(0, 5)).toEqual([2, -1, 0.5, -0.25, 0.125])
    for (let k = 1; k <= 8; k++) expect(r.U[k - 1] - r.L[k - 1]).toBeCloseTo(kelleyGap(k), 12)
    expect(kelleyGap(8)).toBeLessThan(1e-3)
    expect(kelleyGap(7)).toBeGreaterThan(1e-3)
  })
})

const FIRST6: Record<Method, [number, number][]> = {
  cg: [[0, 0], [-0.3333, 0.9167], [0.6249, 1.0231], [0.0215, 0.5493], [0.3806, 0.5493], [0.3806, 0.7887]],
  cheb: [[0, 0], [-0.8541, 0.8541], [0.2639, 1.118], [1.1245, 1.3212], [0.7598, 0.9565], [0.4827, 0.6794]],
  ac: [[0, 0], [-0.6498, 1.0515], [0.5094, 1.0843], [-0.2506, 0.4653], [0.2757, 0.4886], [0.2383, 0.8097]],
  mve: [[0, 0], [0, 1], [0.9378, 1.1432], [0.3603, 0.6937], [0.018, 0.3513], [0.2462, 0.3513]],
}

describe('UC08 ch6 i6-1 cutting-plane run (parity with ch06_verify.py)', () => {
  for (const m of ['cg', 'cheb', 'ac', 'mve'] as Method[]) {
    it(`${m}: first six query points`, () => {
      const run = cuttingRun({ method: m, deep: false, s: 1 })
      const tol = m === 'mve' ? 3 : 4
      FIRST6[m].forEach((p, i) => {
        const q = run[i].next!.center
        expect(d(q[0], tol)).toBeCloseTo(p[0], tol)
        expect(d(q[1], tol)).toBeCloseTo(p[1], tol)
      })
    })
  }
  it('CG f values and default readouts', () => {
    const run = cuttingRun({ method: 'cg', deep: false, s: 1 })
    expect(run[0].area).toBe(16)
    expect(run[0].cuts).toHaveLength(4)
    expect(run[0].next).toMatchObject({ f: 2, piece: 3 })
    expect([1, 2, 3, 4, 5, 6].map((k) => d(run[k - 1].next!.f))).toEqual([2, 2.5833, 1.648, 1.5062, 1.2819, 1.1693])
    expect(run[1].area / run[0].area).toBeCloseTo(0.5, 12)
  })
  it('deep cuts with CG', () => {
    const run = cuttingRun({ method: 'cg', deep: true, s: 1 })
    expect([1, 2, 3, 4, 5, 6].map((k) => d(run[k - 1].next!.f))).toEqual([2, 2.5833, 1.9054, 1.0315, 1.3544, 1.5826])
    expect([0, 1, 2, 3, 4, 5].map((k) => d(run[k].area))).toEqual([16, 8, 3.0833, 1.4069, 0.6253, 0.1563])
  })
  it('matches the f6-5 series for 25 queries', () => {
    const series: [Method, number[], number[]][] = [
      ['cg', F65_CG_GAP, F65_CG_AREA],
      ['mve', F65_MVE_GAP, F65_MVE_AREA],
      ['cheb', F65_CHEB_GAP, F65_CHEB_AREA],
      ['ac', F65_AC_GAP, F65_AC_AREA],
    ]
    for (const [m, gap, area] of series) {
      const run = cuttingRun({ method: m, deep: false, s: 1 })
      expect(run).toHaveLength(26)
      for (const k of [1, 6, 12, 25]) {
        const fb = run[k].fbest!
        expect(Math.abs(fb - 1 - gap[k - 1])).toBeLessThan(1e-3 * Math.max(gap[k - 1], 1e-4) + 1e-6)
        expect(Math.abs(run[k].area / area[k - 1] - 1)).toBeLessThan(m === 'mve' ? 5e-2 : 1e-3)
      }
    }
  })
  it('affine invariance of CG, analytic; Chebyshev changes (s = 4: second query (0, 1.3090))', () => {
    for (const m of ['cg', 'ac'] as Method[]) {
      const a = cuttingRun({ method: m, deep: false, s: 1 })
      const b = cuttingRun({ method: m, deep: false, s: 4 })
      for (let k = 0; k < 8; k++) {
        expect(b[k].next!.center[0]).toBeCloseTo(a[k].next!.center[0], 5)
        expect(b[k].next!.center[1]).toBeCloseTo(a[k].next!.center[1], 5)
      }
    }
    const ch = cuttingRun({ method: 'cheb', deep: false, s: 4 })
    expect(pt(ch[1].next!.center)).toEqual([0, 1.309])
    expect(ch[0].next!.info.tie).toBe(true)
  })
  it('CG guarantee is above the observed area', () => {
    const run = cuttingRun({ method: 'cg', deep: false, s: 1 })
    for (let k = 1; k <= 25; k++) expect(run[k].area).toBeLessThan(cgBound(k))
    expect(cgBound(25)).toBeCloseTo(1.7e-4, 5)
  })
})
