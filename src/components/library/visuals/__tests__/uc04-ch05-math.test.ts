import { describe, expect, it } from 'vitest'
import {
  APPROX_FNS,
  approx,
  clampDomain,
  dome,
  domeEllipse,
  errorCurve,
  F55_SLOPES,
  F56_NORMAL_TIP,
  F56_PLANE,
  F56_SURFACE,
  f53Gaps,
  f53XIntercepts,
  f53YIntercepts,
  f55TangentX,
  f55TangentY,
  f55TraceX,
  f55TraceY,
  integerLevels,
  levelPoints,
  partialsAt,
  SURFACES,
  tangentPlaneText,
} from '../uc04/math-ch05'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC04 ch5 — f5-1 / f5-3 dome geometry', () => {
  it('sample points lie on the dome and the slices have the quoted semi-axes', () => {
    for (const [x, y, z] of [[0, 0, 6], [1, 1, 3], [2, 0, 2], [0, 2, -2]]) close(dome(x, y), z)
    const e4 = domeEllipse(4)!
    close(e4.a, 1.414, 5e-4)
    close(e4.b, 1, 1e-9)
    const e0 = domeEllipse(0)!
    close(e0.a, 2.449, 5e-4)
    close(e0.b, 1.732, 5e-4)
    expect(domeEllipse(7)).toBeNull()
  })
  it('f5-3 intercepts and gaps', () => {
    const xs = f53XIntercepts()
    const ys = f53YIntercepts()
    const wantX = [1.0, 1.414, 1.732, 2.0, 2.449, 2.828]
    const wantY = [0.707, 1.0, 1.225, 1.414, 1.732, 2.0]
    xs.forEach((x, i) => close(x, wantX[i], 5e-4))
    ys.forEach((y, i) => close(y, wantY[i], 5e-4))
    const g = f53Gaps()
    ;[1.0, 0.414, 0.318, 0.268].forEach((v, i) => close(g[i], v, 5e-4))
  })
})

describe('UC04 ch5 — f5-5 slopes', () => {
  it('fx(1,1) = −2, fy(1,1) = −4 and the tangent lines touch the traces at P', () => {
    expect(F55_SLOPES).toEqual({ fx: -2, fy: -4 })
    close(f55TraceX(1), 3)
    close(f55TraceY(1), 3)
    close(f55TangentX(1), 3)
    close(f55TangentX(2), 1)
    close(f55TangentY(2), -1)
    close(f55TraceX(0.5), 4 - 0.25)
    close(f55TraceY(2), 5 - 8)
  })
})

describe('UC04 ch5 — i5-1 partials', () => {
  it('defaults: f = 3, fx = −2, fy = −4 and the tangent plane text', () => {
    const p = partialsAt(SURFACES[0], 1, 1)
    expect([p.f, p.fx, p.fy]).toEqual([3, -2, -4])
    expect(p.text).toBe('z = 3 − 2(x − 1) − 4(y − 1)')
    expect(p.critical).toBe(false)
    expect(p.normal).toEqual([-2, -4, -1])
  })
  it('formulas of the four options', () => {
    const at = (i: number, x: number, y: number) => partialsAt(SURFACES[i], x, y)
    expect([at(1, 2, 3).fx, at(1, 2, 3).fy]).toEqual([-4, 6])
    expect([at(2, 2, 3).fx, at(2, 2, 3).fy]).toEqual([3, 2])
    expect([at(3, 2, 3).fx, at(3, 2, 3).fy]).toEqual([4, 6])
  })
  it('critical points are flagged, negative base points are written with +, no −0', () => {
    expect(partialsAt(SURFACES[0], 0, 0).critical).toBe(true)
    expect(partialsAt(SURFACES[0], 0, 0).text).toBe('z = 6 + 0x + 0y')
    expect(tangentPlaneText(1, 2, -3, -1.5, 0)).toBe('z = 1 + 2(x + 1.5) − 3y')
    expect(partialsAt(SURFACES[2], 0, 0).critical).toBe(true)
  })
  it('clamping and integer levels', () => {
    expect(clampDomain(4.2)).toBe(3)
    expect(clampDomain(-9)).toBe(-3)
    expect(integerLevels(-2, 2)).toEqual([-2, -1, 0, 1, 2])
  })
})

describe('UC04 ch5 — f5-6 tangent plane', () => {
  it('the plane touches the surface at (4, 2, 8) and the normal tip is (5, 1, 7.75)', () => {
    close(F56_SURFACE(4, 2), 8)
    close(F56_PLANE(4, 2), 8)
    expect(F56_NORMAL_TIP).toEqual([5, 1, 7.75])
    // second-order contact: surface − plane = (x − 4 y... ) vanishes only at P in the window
    for (const [x, y] of [[3, 2], [4, 3], [5, 1.5]]) expect(F56_SURFACE(x, y) - F56_PLANE(x, y)).toBeGreaterThan(0)
  })
})

describe('UC04 ch5 — i5-2 approximation (Python parity)', () => {
  const f1 = APPROX_FNS[0]
  it('defaults: fx = 0.6, fy = 0.8, estimate 0.012, true change 0.012435, error 0.000435', () => {
    const a = approx(f1, 3, 4, 0.03, 2, -1)
    close(a.fx!, 0.6)
    close(a.fy!, 0.8)
    close(a.dx, 0.06)
    close(a.dy, -0.03)
    close(a.estimate!, 0.012, 1e-12)
    close(a.trueChange, 0.012435, 5e-7)
    close(a.error!, 0.000435, 5e-7)
    expect(a.errOverT2).not.toBeNull()
  })
  it('the error is second order: halving t quarters it', () => {
    const e1 = approx(f1, 3, 4, 0.2, 2, -1).error!
    const e2 = approx(f1, 3, 4, 0.1, 2, -1).error!
    close(e1 / e2, 4, 0.15)
  })
  it('xy: error = Δx·Δy exactly', () => {
    const a = approx(APPROX_FNS[1], 2, 3, 0.5, 2, -1)
    close(a.error!, a.dx * a.dy, 1e-12)
  })
  it('x e^y + y at (2, 0): partials 1 and 3', () => {
    const a = approx(APPROX_FNS[2], 2, 0, 0.1, 1, 1)
    close(a.fx!, 1)
    close(a.fy!, 3)
  })
  it('the cone vertex has no partials, estimate or error; zero step is flagged', () => {
    const v = approx(f1, 0, 0, 0.5, 1, 1)
    expect(v.vertex).toBe(true)
    expect(v.fx).toBeNull()
    expect(v.estimate).toBeNull()
    expect(v.error).toBeNull()
    close(v.trueChange, Math.hypot(0.5, 0.5))
    expect(approx(f1, 3, 4, 0.5, 0, 0).noStep).toBe(true)
  })
  it('error/t² is n/a for a vanishing error, and the log-log curve has slope 2', () => {
    expect(approx(APPROX_FNS[1], 2, 3, 0.5, 1, 0).errOverT2).toBeNull()
    const c = errorCurve(f1, 3, 4, 2, -1)
    const slope = (c[c.length - 1][1] - c[0][1]) / (c[c.length - 1][0] - c[0][0])
    close(slope, 2, 0.1)
    expect(errorCurve(APPROX_FNS[1], 2, 3, 1, 0)).toEqual([])
  })
})

describe('UC04 ch5 — level labels', () => {
  it('finds a point on each requested level along a ray and skips missed levels', () => {
    const pts = levelPoints(dome, [-3, 3], [-3, 3], [5, 2, 100], [0, 0], () => 0)
    expect(pts.map((p) => p.level)).toEqual([5, 2])
    close(pts[0].at[0], 1, 0.03)
    close(pts[1].at[0], 2, 0.03)
    close(pts[0].at[1], 0, 1e-9)
  })
})
