import { describe, expect, it } from 'vitest'
import { EQUATIONS, niceStep, polygon, reference, separatrix, separatrixAt, stepCount, trace } from '../uc05/ode'
import { errorInfo, F21_MIN, F23_SEPARATRIX_Y0, F24_EXACT, f23Solution, f24Polygon, fenceLower, fenceUpper, funnelPolygon, fXmY, isoclineTickPoints, observedOrder, orderStudy, PROBLEMS, solSquare, solXmY, tableRows, targetRange } from '../uc05/math-ch02'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC05 ch2 — f2-1 direction field of y\' = x − y', () => {
  it('y = x − 1 + 3e^(−x) solves it, has its minimum at (ln 3, ln 3) on the nullcline; C = 0 is the isocline m = 1', () => {
    const x = 0.8
    const d = (solXmY(3, x + 1e-6) - solXmY(3, x - 1e-6)) / 2e-6
    close(d, fXmY(x, solXmY(3, x)), 1e-6)
    close(solXmY(3, 0), 2)
    close(solXmY(3, F21_MIN[0]), F21_MIN[1])
    close(fXmY(F21_MIN[0], F21_MIN[1]), 0)
    for (const x of [-1, 0, 2, 4]) close(fXmY(x, solXmY(0, x)), 1)
  })
  it('bold segments sit at x = −0.5, 0.5, … inside the window', () => {
    expect(isoclineTickPoints(0).map((p) => p[0])).toEqual([-0.5, 0.5, 1.5, 2.5, 3.5])
    expect(isoclineTickPoints(-1).map((p) => p[0])).toEqual([-0.5, 0.5, 1.5, 2.5])
    for (const m of [-1, 0, 1, 2]) for (const p of isoclineTickPoints(m)) close(fXmY(p[0], p[1]), m)
  })
})

describe('UC05 ch2 — i2-1 equations, traces and niceStep', () => {
  it('the menu has the five equations of the spec', () => {
    expect(EQUATIONS.map((e) => e.label)).toEqual(['y′ = y² − x', 'y′ = x − 2y', 'y′ = x − y', 'y′ = y² − x²', 'y′ = y'])
    expect(EQUATIONS[0].f(2, 3)).toBe(7)
    expect(EQUATIONS[4].f(9, 3)).toBe(3)
  })
  it('trace of y\' = y through (0, 1) is e^x and exists for all x in the window', () => {
    const t = trace(EQUATIONS[4].f, 0, 1, -4, 4)
    expect(t.blowRight).toBeNull()
    expect(t.blowLeft).toBeNull()
    const last = t.pts[t.pts.length - 1]
    close(last[1], Math.exp(last[0]), 1e-6 * Math.exp(last[0]))
    for (let i = 1; i < t.pts.length; i++) expect(t.pts[i][0]).toBeGreaterThan(t.pts[i - 1][0])
  })
  it('trace of y\' = y² − x through (0, 1.5) blows up to the right near x = 0.5…0.6 and never returns NaN', () => {
    const t = trace(EQUATIONS[0].f, 0, 1.5, -4, 4)
    expect(t.blowRight).not.toBeNull()
    expect(t.blowRight ?? 0).toBeGreaterThan(0.2)
    expect(t.blowRight ?? 9).toBeLessThan(1)
    for (const p of t.pts) expect(Number.isFinite(p[0]) && Number.isFinite(p[1])).toBe(true)
  })
  it('niceStep gives 0.5 for the default window (span 8) and scales with zoom', () => {
    close(niceStep(8), 0.5)
    close(niceStep(4), 0.25)
    close(niceStep(40), 2.5)
  })
})

describe('UC05 ch2 — f2-2, f2-3', () => {
  it('f2-2 B: c/(1 − c x) solves y\' = y² and blows up at 1/c', () => {
    for (const c of [0.5, 1, 2, -1]) {
      const x = 0.3
      const d = (solSquare(c, x + 1e-6) - solSquare(c, x - 1e-6)) / 2e-6
      close(d, solSquare(c, x) ** 2, 1e-4 * Math.max(1, solSquare(c, x) ** 2))
    }
    expect(solSquare(2, 0.49)).toBeGreaterThan(90)
  })
  it('f2-3: the separatrix through (0, 0.72901113) hugs +√x up to x = 10 and passes y(−0.98) = 0.0388', () => {
    const pts = separatrix(-1, 10)
    expect(pts[pts.length - 1][0]).toBeCloseTo(10, 6)
    close(separatrixAt(0), F23_SEPARATRIX_Y0, 1e-7)
    close(separatrixAt(-0.98), 0.0388, 5e-4)
    const end = pts[pts.length - 1]
    close(end[1], Math.sqrt(10) + 1 / 40, 0.02)
  })
  it('f2-3: solutions below the separatrix fall into the funnel, those above reach y = 4', () => {
    const below = f23Solution(0.5)
    const last = below[below.length - 1]
    close(last[0], 10, 1e-6)
    expect(last[1]).toBeGreaterThan(fenceLower(10) - 1e-6)
    expect(last[1]).toBeLessThan(fenceUpper(10) + 1e-6)
    const above = f23Solution(0.8)
    expect(above[above.length - 1][1]).toBe(4)
    expect(above[above.length - 1][0]).toBeLessThan(10)
    const deep = f23Solution(-3)
    expect(deep[deep.length - 1][0]).toBeCloseTo(10, 6)
  })
  it('f2-3: tangent point (5/4, −1/2) and funnel geometry; the dot (6, −2.3) is inside the funnel', () => {
    close(fenceUpper(1.25), -0.5)
    close(1 / (2 * Math.sqrt(0.25)), 1)
    expect(-2.3).toBeGreaterThan(fenceLower(6))
    expect(-2.3).toBeLessThan(fenceUpper(6))
    expect(funnelPolygon().length).toBe(2 * 81)
  })
})

describe('UC05 ch2 — f2-4 Euler polygons (TS↔Python parity values of the spec)', () => {
  it('h = 0.5: (0,1), (0.5,0.5), (1,0.5), error 0.2358', () => {
    const p = f24Polygon(0.5)
    expect(p.pts).toEqual([[0, 1], [0.5, 0.5], [1, 0.5]])
    close(p.err, 0.2358, 5e-5)
  })
  it('h = 0.2: 1, 0.8, 0.68, 0.624, 0.6192, 0.65536, error 0.0804', () => {
    const p = f24Polygon(0.2)
    const ys = [1, 0.8, 0.68, 0.624, 0.6192, 0.65536]
    p.pts.forEach((q, i) => close(q[1], ys[i], 1e-12))
    close(p.err, 0.0804, 5e-5)
    close(F24_EXACT(1), 0.7358, 5e-5)
  })
})

describe('UC05 ch2 — i2-2 Euler explorer', () => {
  it('defaults: estimate 0.655360, reference 0.735759, error 0.080399, too low', () => {
    const p = PROBLEMS[0]
    const N = stepCount(p.x0, 1, 0.2)
    expect(N).toBe(5)
    const poly = polygon(p.f, 'euler', p.x0, p.y0, 0.2, N)
    const ref = reference(p.f, p.x0, p.y0, 1)
    close(poly.pts[N][1], 0.65536, 1e-12)
    close(ref.yAtX ?? 0, 0.735759, 1e-6)
    const e = errorInfo(ref.yAtX ?? 0, poly.pts[N][1])
    close(e.error, 0.080399, 1e-6)
    expect(e.side).toBe('too low')
  })
  it('halving h roughly halves Euler (ratio ≈ 2), quarters Heun, divides RK4 by 16, on y\' = y, X = 1', () => {
    const f = PROBLEMS[3].f
    const ref = Math.E
    const err = (m: 'euler' | 'heun' | 'rk4', h: number) => ref - (polygon(f, m, 0, 1, h, Math.round(1 / h)).pts.pop() ?? [0, 0])[1]
    close(err('euler', 0.1) / err('euler', 0.05), 2, 0.1)
    close(err('heun', 0.1) / err('heun', 0.05), 4, 0.2)
    close(err('rk4', 0.1) / err('rk4', 0.05), 16, 1)
  })
  it('problem 5 (y\' = y², y(0) = 1): the reference blows up at x = 1, so there is no value at X = 1', () => {
    const p = PROBLEMS[4]
    const ref = reference(p.f, p.x0, p.y0, 1)
    expect(ref.yAtX).toBeNull()
    expect(ref.blowX ?? 0).toBeGreaterThan(0.99)
    expect(ref.blowX ?? 9).toBeLessThan(1.01)
    const ok = reference(p.f, p.x0, p.y0, 0.5)
    close(ok.yAtX ?? 0, 2, 1e-6)
  })
  it('problem 5 with a huge step: the polygon runs off to infinity and stops with a finite x', () => {
    const p = PROBLEMS[4]
    const poly = polygon(p.f, 'euler', 0, 1, 1, 8)
    expect(poly.runOffX).not.toBeNull()
    for (const q of poly.pts) expect(Number.isFinite(q[1])).toBe(true)
  })
  it('problem 3 crosses the separatrix for h = 0.5 and 0.25 but not for 0.125 (chapter text)', () => {
    const p = PROBLEMS[2]
    const crosses = (h: number) => {
      const poly = polygon(p.f, 'euler', p.x0, p.y0, h, Math.round(8 / h))
      return poly.runOffX !== null && poly.runOffX < 5
    }
    expect(crosses(0.5)).toBe(true)
    expect(crosses(0.25)).toBe(true)
    expect(crosses(0.125)).toBe(false)
  })
  it('problem 3 with h = 0.5 first vertex is (−0.48, 0.49) as in the chapter', () => {
    const p = PROBLEMS[2]
    const poly = polygon(p.f, 'euler', p.x0, p.y0, 0.5, 4)
    close(poly.pts[1][0], -0.48, 1e-12)
    close(poly.pts[1][1], 0.49, 1e-12)
  })
  it('all seven problems start where the spec says; the target range is [x0 + 0.1, x0 + 8] with default x0 + 1', () => {
    expect(PROBLEMS.map((p) => [p.x0, p.y0])).toEqual([[0, 1], [0, -1], [-0.98, 0], [0, 1], [0, 1], [-2, -1], [-1, -1]])
    const r = targetRange(PROBLEMS[2])
    close(r.min, -0.88)
    close(r.max, 7.02)
    close(r.def, 0.02)
  })
  it('table rows carry (n, x_n, y_n, f, increment); Euler increment is h f', () => {
    const p = PROBLEMS[0]
    const poly = polygon(p.f, 'euler', 0, 1, 0.2, 5)
    const rows = tableRows(p.f, poly.pts, 'euler', 0.2)
    expect(rows).toHaveLength(6)
    close(rows[0].f, -1)
    close(rows[0].hf, -0.2)
    close(rows[5].hf, 0.2 * rows[5].f)
  })
  it('error wording: too low / too high / exact', () => {
    expect(errorInfo(1, 0.5).side).toBe('too low')
    expect(errorInfo(1, 1.5).side).toBe('too high')
    expect(errorInfo(1, 1).side).toBe('exact')
  })
})

describe('UC05 ch2 — f2-5 orders (values quoted in the spec)', () => {
  const pts = orderStudy()
  const at = (n: number) => pts.find((p) => p.n === n)!
  it('n = 5, 10, 20, 40: Euler 0.2300, 0.1245, 0.0650, 0.0332; Heun 1.557e-2, 4.201e-3, 1.091e-3, 2.779e-4', () => {
    close(at(5).err.euler, 0.23, 5e-5)
    close(at(10).err.euler, 0.1245, 5e-5)
    close(at(20).err.euler, 0.065, 5e-5)
    close(at(40).err.euler, 0.0332, 5e-5)
    close(at(5).err.heun, 1.557e-2, 5e-6)
    close(at(10).err.heun, 4.201e-3, 5e-7)
    close(at(20).err.heun, 1.091e-3, 5e-7)
    close(at(40).err.heun, 2.779e-4, 5e-7)
  })
  it('observed orders ≈ 1, 2, 4; no RK4 point falls below the round-off floor in this range', () => {
    close(observedOrder(pts, 'euler'), 1, 0.05)
    close(observedOrder(pts, 'heun'), 2, 0.05)
    close(observedOrder(pts, 'rk4'), 4, 0.1)
    expect(pts.every((p) => p.err.rk4 > 1e-14)).toBe(true)
  })
})
