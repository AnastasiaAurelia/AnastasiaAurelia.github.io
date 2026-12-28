import { describe, expect, it } from 'vitest'
import {
  F142_CIRCLES,
  F143_A,
  F143_B,
  F144_AREA,
  F141_LEFT_THETAS,
  I141_DEFAULT_VERTICES,
  SHAPES,
  analyzePolygon,
  dedupe,
  f141EightVelocity,
  f141LeftMarker,
  f141Point,
  f142Circulation,
  f142CirculationNumeric,
  f143Bounds,
  f144Arch,
  gaussLegendre,
  isSimple,
  penPoint,
  planimeter,
  shoelace,
  tracePoints,
  triangulate,
  triangleIntegral,
  windingAbout,
  type GreenFieldId,
  type V2,
} from '../uc04/math-ch14'

describe('f14-1', () => {
  it('left-hand markers point to the inside of the counterclockwise boundary', () => {
    for (const th of F141_LEFT_THETAS) {
      const [p, q] = f141LeftMarker(th)
      expect(Math.hypot(q[0] - p[0], q[1] - p[1])).toBeCloseTo(0.4, 12)
      // the tip is closer to the origin (the region is star-shaped about it)
      expect(Math.hypot(q[0], q[1])).toBeLessThan(Math.hypot(p[0], p[1]))
    }
    expect(f141Point(0)[0]).toBeCloseTo(2.5, 12)
  })
  it('figure eight velocities at the spec parameters', () => {
    const v1 = f141EightVelocity(Math.PI / 8)
    expect(v1[0]).toBeCloseTo(4 * Math.cos(Math.PI / 4), 12)
    expect(v1[1]).toBeGreaterThan(0)
    const v2 = f141EightVelocity((9 * Math.PI) / 8)
    expect(v2[0]).toBeGreaterThan(0)
    expect(v2[1]).toBeLessThan(0)
  })
})

describe('f14-2: circulations round the circles', () => {
  it('closed form and numerical integral agree with the printed labels', () => {
    for (const c of F142_CIRCLES) {
      expect(f142Circulation(c.rho)).toBeCloseTo(c.exact, 9)
      expect(f142CirculationNumeric(c.rho)).toBeCloseTo(c.exact, 6)
    }
    expect(f142Circulation(2)).toBeCloseTo(87.96, 2)
    expect(f142Circulation(3)).toBeCloseTo(127.23, 2)
    expect(f142Circulation(4)).toBeCloseTo(50.27, 2)
  })
  it('radius 3 is the maximiser', () => {
    expect(f142Circulation(3)).toBeGreaterThan(f142Circulation(2.9))
    expect(f142Circulation(3)).toBeGreaterThan(f142Circulation(3.1))
  })
})

describe('f14-3 and f14-4', () => {
  it('f1 ≤ 0.8 < 2.0 ≤ f2 on [0.5, 3.5]', () => {
    expect(F143_A).toBe(0.5)
    expect(F143_B).toBe(3.5)
    const b = f143Bounds()
    expect(b.f1Max).toBeLessThanOrEqual(0.8)
    expect(b.f2Min).toBeGreaterThanOrEqual(2.0 - 1e-6)
  })
  it('cycloid arch ends and top', () => {
    expect(f144Arch(0)).toEqual([0, 0])
    expect(f144Arch(Math.PI)[0]).toBeCloseTo(Math.PI, 12)
    expect(f144Arch(Math.PI)[1]).toBeCloseTo(2, 12)
    expect(f144Arch(2 * Math.PI)[0]).toBeCloseTo(2 * Math.PI, 12)
    expect(f144Arch((3 * Math.PI) / 2)[0]).toBeCloseTo(5.712, 3)
    expect(F144_AREA).toBeCloseTo(9.42478, 4)
  })
})

describe('quadrature building blocks', () => {
  it('Gauss–Legendre 20 integrates polynomials exactly', () => {
    const g = gaussLegendre(20)
    expect(g.w.reduce((a, b) => a + b, 0)).toBeCloseTo(2, 13)
    expect(g.x.reduce((s, x, i) => s + g.w[i] * x ** 38, 0)).toBeCloseTo(2 / 39, 12)
  })
  it('triangle rule: area and first moments', () => {
    const a: V2 = [0, 0]
    const b: V2 = [3, 0]
    const c: V2 = [0, 3]
    expect(triangleIntegral(() => 1, a, b, c)).toBeCloseTo(4.5, 12)
    expect(triangleIntegral((x) => x, a, b, c)).toBeCloseTo(4.5, 12)
    expect(triangleIntegral((x, y) => x * y, a, b, c)).toBeCloseTo(81 / 24, 12)
  })
  it('ear clipping covers the area of a non-convex polygon', () => {
    const P: V2[] = [[0, 0], [4, 0], [4, 3], [2, 1], [0, 3]]
    const tris = triangulate(P)
    expect(tris).toHaveLength(3)
    const area = tris.reduce((s, t) => s + shoelace(t), 0)
    expect(area).toBeCloseTo(shoelace(P), 12)
  })
})

describe('i14-1: Green on the default polygon', () => {
  const V = I141_DEFAULT_VERTICES
  const run = (f: GreenFieldId, v: V2[] = V) => analyzePolygon(f, v)
  it('default readouts of the spec', () => {
    const r = run(1)
    expect(r.area).toBeCloseTo(13, 12)
    expect(r.orientation).toBe('counterclockwise')
    expect(r.line).toBeCloseTo(61 / 3, 9)
    expect(r.double).toBeCloseTo(61 / 3, 9)
    expect(Math.abs(r.difference ?? 1)).toBeLessThan(1e-9)
    expect(run(2).line).toBeCloseTo(26, 9)
    expect(run(2).double).toBeCloseTo(26, 9)
    expect(run(3).line).toBeCloseTo(291.5, 8)
    expect(run(3).double).toBeCloseTo(291.5, 8)
    expect(run(4).line).toBeCloseTo(61 / 3, 8)
    expect(run(4).double).toBeCloseTo(61 / 3, 8)
  })
  it('clockwise: the shown double integral is minus the region integral and still equals the line integral', () => {
    const r = run(1, [...V].reverse())
    expect(r.orientation).toBe('clockwise')
    expect(r.line).toBeCloseTo(-61 / 3, 9)
    expect(r.double).toBeCloseTo(-61 / 3, 9)
    expect(Math.abs(r.difference ?? 1)).toBeLessThan(1e-9)
  })
  it('a random convex and a non-convex polygon agree for all four smooth fields', () => {
    const polys: V2[][] = [
      [[-2, -1], [1, -2], [3, 1], [0, 3]],
      [[-3, -3], [3, -3], [3, 3], [0, 0.5], [-3, 3]],
    ]
    for (const P of polys) for (const f of [1, 2, 3, 4] as const) {
      const r = run(f, P)
      expect(r.kind).toBe('ok')
      expect(Math.abs(r.difference ?? 1)).toBeLessThan(1e-7)
    }
  })
  it('self-crossing curve: not simple, double integral replaced', () => {
    const bow: V2[] = [[0, 0], [3, 3], [3, 0], [0, 3], [-1, 1]]
    expect(isSimple(bow)).toBe(false)
    const r = run(1, bow)
    expect(r.kind).toBe('crossing')
    expect(r.double).toBeNull()
    expect(r.line).not.toBeNull()
    expect(r.message).toContain('not simple')
  })
  it('degenerate polygons', () => {
    const r = run(1, [[0, 0], [1, 1], [2, 2], [3, 3], [-1, -1]])
    expect(r.kind).toBe('degenerate')
    expect(r.area).toBe(0)
    expect(r.line).toBe(0)
    expect(r.double).toBe(0)
    const dup = run(1, [[1, 1], [1, 1], [2, 2], [3, 3], [0, 0]])
    expect(dup.kind).toBe('degenerate')
  })
  it('vortex: origin on the boundary, inside, outside', () => {
    const onB = run(5)
    expect(onB.line).toBeNull()
    expect(onB.lineNote).toContain('passes through (0, 0)')
    expect(onB.double).toBeNull()
    const inside: V2[] = [[-1, -1], [2, -1], [2, 2], [-1, 2], [-2, 0.5]]
    const r = run(5, inside)
    expect(r.line).toBeCloseTo(2 * Math.PI, 12)
    expect(r.double).toBeNull()
    expect(r.doubleNote).toContain('inside the region')
    const rc = run(5, [...inside].reverse())
    expect(rc.line).toBeCloseTo(-2 * Math.PI, 12)
    const out = run(5, [[1, 1], [3, 1], [3, 3], [1, 3]])
    expect(out.line ?? 1).toBeCloseTo(0, 12)
    expect(out.double).toBeCloseTo(0, 12)
  })
  it('winding number and dedupe', () => {
    expect(windingAbout(V, [1, 1])).toBe(1)
    expect(windingAbout(V, [9, 9])).toBe(0)
    expect(dedupe([[0, 0], [0, 0], [1, 0], [0, 0]])).toEqual([[0, 0], [1, 0]])
  })
})

describe('i14-2: planimeter', () => {
  const near = (v: number, w: number, d = 3) => expect(v).toBeCloseTo(w, d)
  it('ellipse default: all three equal 6π', () => {
    const p = planimeter('ellipse', 3, 2, false, 1)
    near(p.X, 6 * Math.PI, 8)
    near(p.Y, 6 * Math.PI, 8)
    near(p.H, 6 * Math.PI, 8)
    near(p.exactArea, 18.85, 2)
  })
  it('ellipse at s = 0.125', () => {
    const p = planimeter('ellipse', 3, 2, false, 0.125)
    near(p.X, 3.856)
    near(p.Y, 0.856)
    near(p.H, 2.356)
    near(p.xyPen, 3.0)
    near(p.X - p.Y, p.xyPen, 8)
  })
  it('clockwise gives the negatives', () => {
    const p = planimeter('ellipse', 3, 2, true, 1)
    near(p.X, -18.85, 2)
    near(p.Y, -18.85, 2)
    near(p.H, -18.85, 2)
    near(p.exactArea, -18.85, 2)
    expect(penPoint('ellipse', 3, 2, true, 0)[0]).toBeCloseTo(3, 12)
  })
  it('cycloid a = 1: 0 at s = 0.5, 3π at s = 1', () => {
    const h = planimeter('cycloid', 1, 2, false, 0.5)
    near(h.X, 0)
    near(h.Y, 0)
    near(h.H, 0)
    const f = planimeter('cycloid', 1, 2, false, 1)
    near(f.X, 3 * Math.PI)
    near(f.Y, 3 * Math.PI)
    near(f.H, 3 * Math.PI)
    near(f.exactArea, 9.425)
  })
  it('pentagon: 13 at s = 1', () => {
    const f = planimeter('pentagon', 1, 1, false, 1)
    near(f.X, 13)
    near(f.Y, 13)
    near(f.H, 13)
    expect(shoelace([[0, 0], [3, 0], [4, 2], [2, 4], [-1, 2]])).toBe(13)
  })
  it('s = 0: everything is 0', () => {
    for (const sh of SHAPES) {
      const p = planimeter(sh, 1.5, 1, false, 0)
      expect(p.X).toBe(0)
      expect(p.Y).toBe(0)
      expect(p.H).toBe(0)
    }
  })
  it('for every shape X − Y = x y (pen) at any s, both directions; closed curves end at the start', () => {
    for (const sh of SHAPES) for (const cw of [false, true]) for (const s of [0.1, 0.37, 0.5, 0.83, 1]) {
      const p = planimeter(sh, 1.7, 1.2, cw, s)
      near(p.X - p.Y, p.xyPen, 6)
    }
    for (const sh of SHAPES) {
      const t = tracePoints(sh, 1.2, 1.4, false, 1)
      expect(Math.hypot(t[0][0] - t[t.length - 1][0], t[0][1] - t[t.length - 1][1])).toBeLessThan(1e-9)
    }
  })
})
