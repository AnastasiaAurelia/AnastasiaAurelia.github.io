import { describe, expect, it } from 'vitest'
import {
  F121_PANELS,
  F122_ARROW_CAP,
  F122_EXACT,
  F124_ARC,
  F124_LAP,
  F124_SECTOR_TOTAL,
  FIELD_IDS,
  ROUTES,
  capArrow,
  f121Arrow,
  f121ArrowLength,
  f121Field,
  f121Magnitude,
  f122ArrowLength,
  f124Circle,
  f124Leg,
  fieldVec,
  i121Scale,
  lineIntegral,
  parabolaPieces,
  parabolaSum,
  routeWorkNumeric,
  sectorWorkNumeric,
  routePoint,
  routeVelocity,
  work,
  workLimits,
  workNumeric,
  workPartsA,
} from '../uc04/math-ch12'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('f12-1 four fields', () => {
  it('fields and magnitudes at (1, 0)', () => {
    expect(f121Field('a', 3, 4)).toEqual([0, -1])
    expect(f121Field('b', 1, 0)).toEqual([1, 0])
    expect(f121Field('c', 1, 0)).toEqual([-0, 1])
    expect(f121Field('d', 0, 0)).toBeNull()
    for (const p of F121_PANELS) expect(f121Magnitude(p, 1, 0)).toBe(1)
  })
  it('the swirl is the radial field turned 90° counterclockwise', () => {
    for (const [x, y] of [[1, 0], [0.5, -1.5], [-2, 1]]) {
      const [bx, by] = f121Field('b', x, y)!
      const c = f121Field('c', x, y)!
      close(c[0], -by)
      close(c[1], bx)
    }
  })
  it('arrow lengths: 0.4 at (2, 0) in b and c, 0.4 at (0.5, 0) and 0.1 at (2, 0) in d, 0.2 in a', () => {
    close(f121ArrowLength('b', 2, 0), 0.4)
    close(f121ArrowLength('c', 2, 0), 0.4)
    close(f121ArrowLength('d', 0.5, 0), 0.4)
    close(f121ArrowLength('d', 2, 0), 0.1)
    close(f121ArrowLength('a', -1, 1), 0.2)
  })
  it('no arrow at the origin for b, c, d; one for the constant field', () => {
    expect(f121Arrow('b', 0, 0)).toBeNull()
    expect(f121Arrow('c', 0, 0)).toBeNull()
    expect(f121Arrow('d', 0, 0)).toBeNull()
    expect(f121Arrow('a', 0, 0)).not.toBeNull()
    const a = f121Arrow('d', 0.5, 0)!
    close(a[1][0] - a[0][0], 0.4)
  })
})

describe('f12-2 pieces along the parabola', () => {
  it('displacement 7 and the eight contributions', () => {
    const q = parabolaPieces(8)
    expect(q[7].dr).toEqual([0.25, 0.9375])
    close(q[7].F[0], 9.37890625)
    expect(q.map((p) => p.contribution.toFixed(4))).toEqual(['0.0000', '0.0479', '0.1719', '0.4072', '0.8125', '1.4697', '2.4844', '3.9854'])
    close(parabolaSum(8), 9.3789, 5e-5)
  })
  it('the refinement table tends to 176/15', () => {
    const want: [number, number][] = [[4, 7.3125], [8, 9.3789], [16, 10.5198], [100, 11.5343], [10000, 11.7313]]
    for (const [n, v] of want) close(parabolaSum(n), v, 5e-5)
    close(F122_EXACT, 11.7333, 1e-4)
    close(lineIntegral((x, y) => [y * y, x], (t) => [t, t * t], (t) => [1, 2 * t], 0, 2), 176 / 15, 1e-9)
  })
  it('field arrows at reduced scale are below the cap', () => {
    const q = parabolaPieces(8)
    expect(Math.max(...q.map((p) => f122ArrowLength(p.F)))).toBeLessThan(F122_ARROW_CAP)
    close(f122ArrowLength(q[7].F), 0.04 * Math.hypot(9.3789, 1.75), 1e-3)
  })
})

describe('f12-3 four routes', () => {
  it('exact values agree with numerical line integrals', () => {
    expect(ROUTES.map((r) => r.work.toFixed(3))).toEqual(['11.733', '14.667', '8.000', '32.000'])
    for (const r of ROUTES) close(routeWorkNumeric(r), r.work, 1e-8)
  })
  it('routes start at (0, 0) and end at (2, 4)', () => {
    for (const r of ROUTES) {
      expect(r.at(0).map((v) => Math.abs(v))).toEqual([0, 0])
      expect(r.at(1)).toEqual([2, 4])
    }
  })
  it('capArrow scales and caps', () => {
    const a = capArrow([16, 2], 0.02, 0.35)
    close(Math.hypot(a[0], a[1]), 0.02 * Math.hypot(16, 2))
    close(Math.hypot(...capArrow([100, 0], 0.02, 0.35)), 0.35)
    expect(capArrow([0, 0], 0.02, 0.35)).toEqual([0, 0])
  })
})

describe('f12-4 swirl geometry', () => {
  it('24 tangent arrows of length 0.4', () => {
    const c = f124Circle()
    expect(c.length).toBe(24)
    for (const [p, q] of c) {
      close(Math.hypot(q[0] - p[0], q[1] - p[1]), 0.4)
      close((q[0] - p[0]) * p[0] + (q[1] - p[1]) * p[1], 0) // perpendicular to the radius
    }
  })
  it('work per lap 8π and the sector total 4π/3', () => {
    const F = (x: number, y: number): [number, number] => [-y, x]
    close(lineIntegral(F, (t) => [2 * Math.cos(t), 2 * Math.sin(t)], (t) => [-2 * Math.sin(t), 2 * Math.cos(t)], 0, 2 * Math.PI), F124_LAP, 1e-8)
    close(F124_LAP, 25.133, 1e-3)
    close(F124_ARC, 4.189, 1e-3)
    close(F124_SECTOR_TOTAL, 4.189, 1e-3)
    close(sectorWorkNumeric(), 4 * Math.PI / 3, 1e-8)
  })
  it('legs: five arrows, perpendicular to the straight legs', () => {
    for (const leg of [1, 2, 3] as const) expect(f124Leg(leg).length).toBe(5)
    const d1 = f124Leg(1).map(([p, q]) => [q[0] - p[0], q[1] - p[1]])
    d1.forEach((d) => close(d[0], 0))
    f124Leg(3).forEach(([p, q]) => close((q[0] - p[0]) * Math.cos(Math.PI / 3) + (q[1] - p[1]) * Math.sin(Math.PI / 3), 0))
    expect(f124Leg(1)[4][0]).toEqual([2, 0])
  })
})

describe('i12-1 route family', () => {
  it('spec values', () => {
    close(work('A', 2), 176 / 15)
    expect(work('A', 2).toFixed(3)).toBe('11.733')
    expect(work('A', 1).toFixed(3)).toBe('14.667')
    expect(work('B', 0.37)).toBe(8)
    expect(work('C', 1)).toBe(0)
    close(work('C', 2), 8 / 3)
    expect(work('C', 2).toFixed(3)).toBe('2.667')
    const [a, b] = workPartsA(2)
    expect(a.toFixed(3)).toBe('6.400')
    expect(b.toFixed(3)).toBe('5.333')
  })
  it('the closed forms match numerical line integrals along x = 2s, y = 4 s^p', () => {
    for (const f of FIELD_IDS) for (const p of [0.25, 0.5, 1, 1.7, 2, 4]) close(work(f, p), workNumeric(f, p), 1e-6)
  })
  it('limits and the bar range', () => {
    expect(workLimits('A')).toEqual([8, 32])
    expect(workLimits('B')).toEqual([8, 8])
    expect(workLimits('C')).toEqual([-8, 8])
    for (const p of [0.25, 1, 4]) {
      expect(work('A', p)).toBeGreaterThan(8)
      expect(work('A', p)).toBeLessThan(32)
      expect(Math.abs(work('C', p))).toBeLessThan(8)
    }
    close(work('A', 1e-9), 32, 1e-6)
    close(work('C', 1e9), 8, 1e-6)
  })
  it('route points and the arrow scale', () => {
    expect(routePoint(2, 1)).toEqual([2, 4])
    expect(routePoint(2, 0.5)).toEqual([1, 1])
    expect(routeVelocity(2, 0.5)).toEqual([2, 4])
    for (const f of FIELD_IDS) {
      const s = i121Scale(f)
      let m = 0
      for (let x = 0; x <= 2; x += 0.5) for (let y = 0; y <= 4; y += 0.5) { const F = fieldVec(f, x, y); m = Math.max(m, s * Math.hypot(F[0], F[1])) }
      close(m, 0.35)
    }
  })
})
