import { describe, expect, it } from 'vitest'
import {
  clampFitPoint,
  comb3,
  G81,
  G82,
  F82_PATCH,
  FIT_DEFAULT,
  fitLine,
  fitOrigin,
  newPoint,
  PROJ_DEFAULT,
  PROJ_PRESETS,
  projection,
  projectOntoPlane,
  projMessage,
  signedArea,
  TEAM_A,
  TEAM_POS,
  teamRatings,
  trialLine,
  view3,
} from '../uc01/math-ch08'

const close = (a: number[], b: number[], tol = 1e-9) => a.forEach((v, i) => expect(v).toBeCloseTo(b[i], -Math.log10(tol)))

describe('UC01 ch8 — f8-1 schematic', () => {
  it('x = x_r + x_n relative to the origin of the left panel', () => {
    const [o, xr, xn, x] = [G81.oL, G81.xr, G81.xn, G81.x]
    close([xr[0] - o[0] + xn[0] - o[0], xr[1] - o[1] + xn[1] - o[1]], [x[0] - o[0], x[1] - o[1]])
  })
  it('floors are centred on their origins', () => {
    const c = (pts: number[][]) => [pts.reduce((s, p) => s + p[0], 0) / 4, pts.reduce((s, p) => s + p[1], 0) / 4]
    close(c(G81.rowFloor), G81.oL)
    close(c(G81.colFloor), G81.oR)
  })
})

describe('UC01 ch8 — i8-1 projection explorer', () => {
  it('defaults', () => {
    const r = projection(PROJ_DEFAULT.a, PROJ_DEFAULT.b)
    expect([r.aTb, r.aTa, r.xhat]).toEqual([5, 5, 1])
    expect(r.p).toEqual([2, 1])
    expect(r.e).toEqual([-1, 2])
    expect(r.aTe).toBe(0)
    expect([r.bb, r.pp, r.ee]).toEqual([10, 5, 5])
    close(r.P.flat(), [0.8, 0.4, 0.4, 0.2])
    expect(r.P[0][0] + r.P[1][1]).toBeCloseTo(1, 12)
    close(r.Q.flat(), [0.2, -0.4, -0.4, 0.8])
    expect(r.kase).toBe('general')
    expect(r.showMarker).toBe(true)
  })
  it('stretch / reverse leave p and P unchanged', () => {
    const base = projection(PROJ_DEFAULT.a, PROJ_DEFAULT.b)
    const s = projection(PROJ_PRESETS.stretch.a, PROJ_PRESETS.stretch.b)
    expect([s.aTb, s.aTa, s.xhat]).toEqual([10, 20, 0.5])
    expect(s.p).toEqual([2, 1])
    close(s.P.flat(), base.P.flat())
    const r = projection(PROJ_PRESETS.reverse.a, PROJ_PRESETS.reverse.b)
    expect(r.xhat).toBe(-1)
    expect(r.p).toEqual([2, 1])
    close(r.P.flat(), base.P.flat())
  })
  it('b perpendicular preset', () => {
    const r = projection(PROJ_PRESETS.perpendicular.a, PROJ_PRESETS.perpendicular.b)
    expect(r.kase).toBe('perpendicular')
    expect(r.xhat).toBe(0)
    expect(r.p).toEqual([0, 0])
    expect(r.e).toEqual([-1, 2])
    expect(r.showMarker).toBe(false)
    expect(projMessage(r.kase)).toBe('b is perpendicular to a: p = 0 and e = b.')
  })
  it('Pythagoras and aᵀe = 0 hold for scattered inputs', () => {
    for (const [a, b] of [[[1.3, -2.2], [-3.1, 0.7]], [[-0.4, 0.3], [3.9, 3.9]], [[3, 0.1], [-2, -2]]] as [[number, number], [number, number]][]) {
      const r = projection(a, b)
      expect(Math.abs(r.aTe)).toBeLessThan(1e-12)
      expect(r.pp + r.ee).toBeCloseTo(r.bb, 10)
      expect(Math.sqrt(r.bb) * Math.abs(r.cos)).toBeCloseTo(Math.sqrt(r.pp), 10)
    }
  })
  it('edge cases: a ≈ 0, b = 0, b on the line', () => {
    const z = projection([0.03, 0.02], [1, 1])
    expect(z.kase).toBe('a-zero')
    expect(Number.isNaN(z.xhat)).toBe(true)
    expect(projMessage(z.kase)).toBe('a must be a nonzero vector: the zero vector does not determine a line.')
    const b0 = projection([2, 1], [0, 0])
    expect(b0.kase).toBe('b-zero')
    expect(Number.isNaN(b0.thetaDeg)).toBe(true)
    expect(b0.p).toEqual([0, 0])
    const on = projection([2, 1], [-4, -2])
    expect(on.kase).toBe('on-line')
    expect(on.e).toEqual([0, 0])
    expect(on.thetaDeg).toBeCloseTo(180, 3)
  })
  it('angle for the defaults: cos θ = 5/(√5√10)', () => {
    const r = projection([2, 1], [1, 3])
    expect(r.cos).toBeCloseTo(Math.SQRT1_2, 12)
    expect(r.thetaDeg).toBeCloseTo(45, 9)
  })
})

describe('UC01 ch8 — f8-2 perspective', () => {
  it('page coordinates to 3 decimals', () => {
    const r3 = (v: number[]) => view3(v).map((x) => Number(x.toFixed(3)))
    expect(r3([0, 0, 0])).toEqual([0, 0])
    expect(r3(G82.a1)).toEqual([1.414, 0])
    expect(r3(G82.a2)).toEqual([0.707, 0.612])
    expect(r3([1, 2, 1])).toEqual([2.121, 0.612])
    expect(r3(G82.b)).toEqual([2.121, 3.612])
    expect(F82_PATCH.map((p) => p.map((x) => Number(x.toFixed(3))))).toEqual([[-1.273, -0.367], [2.121, -0.367], [3.818, 1.102], [0.424, 1.102]])
  })
  it('projection: x̂ = (1, 1), p = (1, 2, 1), e = (2, −2, 2), 18 = 6 + 12', () => {
    const r = projectOntoPlane(G82.a1, G82.a2, G82.b)
    expect(r.gram).toEqual([[2, 1], [1, 2]])
    expect(r.rhs).toEqual([3, 3])
    close(r.xhat, [1, 1])
    close(r.p, [1, 2, 1])
    close(r.e, [2, -2, 2])
    expect([r.bb, r.pp, r.ee]).toEqual([18, 6, 12].map((v) => v))
    close(comb3(1, G82.a1, 1, G82.a2), [1, 2, 1])
  })
  it('e is drawn vertical of length 3 = 0.866·‖e‖ and perpendicular to the plane in the view', () => {
    const p = view3([1, 2, 1])
    const b = view3(G82.b)
    expect(b[0]).toBeCloseTo(p[0], 9)
    expect(b[1] - p[1]).toBeCloseTo(3, 2)
    expect(0.866 * 2 * Math.sqrt(3)).toBeCloseTo(3, 2)
  })
})

describe('UC01 ch8 — f8-3 / i8-2 line fitter', () => {
  const pts = FIT_DEFAULT
  it('default fit', () => {
    const f = fitLine(pts)
    expect([f.S0, f.S1, f.S2, f.T0, f.T1, f.det]).toEqual([4, 6, 14, 8, 17, 20])
    expect([f.C, f.D]).toEqual([0.5, 1])
    expect(f.p).toEqual([0.5, 1.5, 2.5, 3.5])
    expect(f.e).toEqual([0.5, -0.5, -0.5, 0.5])
    expect([f.sumE, f.sumTE, f.sse]).toEqual([0, 0, 1])
    expect(f.centre).toEqual([1.5, 2])
    expect(f.C + f.D * f.centre[0]).toBeCloseTo(f.centre[1], 12)
    expect(f.singular).toBe(false)
  })
  it('‖b‖² = 22 = ‖p‖² + ‖e‖² = 21 + 1', () => {
    const f = fitLine(pts)
    expect(pts.reduce((s, q) => s + q[1] ** 2, 0)).toBe(22)
    expect(f.p.reduce((s, v) => s + v * v, 0)).toBe(21)
    expect(f.sse).toBe(1)
  })
  it('origin model', () => {
    const o = fitOrigin(pts)
    expect(o.D).toBeCloseTo(17 / 14, 12)
    expect(o.sse).toBeCloseTo(19 / 14, 12)
    expect(o.sumE).toBeCloseTo(5 / 7, 12)
    expect(o.sumTE).toBeCloseTo(0, 12)
  })
  it('trial line: defaults gap = 1 = ‖A(x̂ − x)‖²', () => {
    const f = fitLine(pts)
    const t = trialLine(pts, f, 0, 1)
    expect(t.errors).toEqual([1, 0, 0, 1])
    expect([t.sse, t.gap, t.check]).toEqual([2, 1, 1])
  })
  it('gap equals the check value for arbitrary trial lines and data', () => {
    const data: [number, number][] = [[0.3, 2.2], [1.7, -0.4], [2.2, 5.1], [4.9, 3.3], [6.1, 7.5]]
    const f = fitLine(data)
    for (const [c, d] of [[-3, 2.5], [5, -2], [0.7, 0.35]]) {
      const t = trialLine(data, f, c, d)
      expect(t.gap).toBeCloseTo(t.check, 9)
      expect(t.gap).toBeGreaterThanOrEqual(-1e-12)
    }
    expect(Math.abs(f.sumE)).toBeLessThan(1e-12)
    expect(Math.abs(f.sumTE)).toBeLessThan(1e-12)
  })
  it('singular when all t equal; origin model degenerate when all t are 0', () => {
    const f = fitLine([[2, 1], [2, 3], [2, 5]])
    expect(f.singular).toBe(true)
    expect(Number.isNaN(f.C)).toBe(true)
    expect(f.centre).toEqual([2, 3])
    expect(fitOrigin([[0, 1], [0, 2], [0, 3]]).degenerate).toBe(true)
  })
  it('exact fit detected; duplicate points allowed', () => {
    expect(fitLine([[0, 1], [1, 3], [2, 5]]).exact).toBe(true)
    expect(fitLine([[0, 1], [0, 1], [1, 2]]).singular).toBe(false)
  })
  it('Add point: t = min(6.5, max t + 1), b = mean rounded to 0.1; clamping to the window', () => {
    expect(newPoint(pts)).toEqual([4, 2])
    expect(newPoint([[6, 1], [5, 2], [4, 3]])[0]).toBe(6.5)
    expect(clampFitPoint([9, -5])).toEqual([7, -2])
    expect(clampFitPoint([1.04, 2.26])).toEqual([1, 2.3])
  })
})

describe('UC01 ch8 — f8-4 team ratings', () => {
  it('ratings (0, 7/3, 8/3), errors (2/3)(1, 1, −1), sum of squares 4/3', () => {
    const r = teamRatings()
    close(r.x, [0, 7 / 3, 8 / 3])
    close(r.centred, [-5 / 3, 2 / 3, 1])
    close(r.predicted, [7 / 3, 1 / 3, 8 / 3])
    close(r.e, [2 / 3, 2 / 3, -2 / 3])
    expect(r.sse).toBeCloseTo(4 / 3, 12)
    close(r.centroid, [2, 3.2 / 3])
  })
  it('error is a loop current: Aᵀe = 0; loop is counter-clockwise', () => {
    const e = teamRatings().e
    const ate = [0, 1, 2].map((j) => TEAM_A.reduce((s, row, k) => s + row[j] * e[k], 0))
    close(ate, [0, 0, 0])
    expect(signedArea(TEAM_POS)).toBeGreaterThan(0)
    expect(3 + 1 - 2).toBe(2)
  })
})
