import { describe, expect, it } from 'vitest'
import {
  analyze8,
  clampPoint8,
  directionGraph,
  F82_E1,
  F82_E2,
  F82_F,
  F82_GRAD,
  F82_NORMAL,
  F82_P0,
  F82_THETA0,
  F82_VELOCITY,
  f82Section,
  f82SectionVelocity,
  f81Circle,
  f81Ellipse,
  F83_GRAD_DIR,
  F83_MAX,
  F83_ZEROS,
  f83D,
  f83Slice,
  f83Tangent,
  f84Walk,
  gradArrowLength,
  wrap360,
} from '../uc04/math-ch08'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)
const dot = (a: number[], b: number[]) => a.reduce((s, v, i) => s + v * b[i], 0)

describe('UC04 ch8 — f8-1', () => {
  it('gradient is perpendicular to the level curve and points to larger f', () => {
    for (const pt of [...f81Circle(), ...f81Ellipse()]) {
      close(dot(pt.grad, pt.tangent), 0, 1e-12)
    }
    f81Circle().forEach((pt) => close(Math.hypot(...pt.grad), 4))
    const e = f81Ellipse()
    close(e[1].p[0], 1.414, 1e-3)
    close(e[1].p[1], 1, 1e-12)
    close(e[1].grad[0], 2.828, 1e-3)
    close(e[1].grad[1], 4)
    close(e[2].grad[1], 5.657, 1e-3)
    // the 8 points lie on x² + 2y² = 4
    e.forEach((pt) => close(pt.p[0] ** 2 + 2 * pt.p[1] ** 2, 4, 1e-12))
  })
})

describe('UC04 ch8 — f8-2 ellipsoid', () => {
  it('P0 is on the surface and the normal is parallel to the gradient', () => {
    close(F82_F(...F82_P0), 25)
    expect(F82_GRAD.map((v) => v / 2)).toEqual(F82_NORMAL)
    close(F82_NORMAL[0] + 4 * 0, 1)
    expect(dot(F82_NORMAL, F82_E1)).toBeCloseTo(0, 12)
    expect(dot(F82_NORMAL, F82_E2)).toBeCloseTo(0, 12)
  })
  it('plane through P0: x + 4y + 8z = 25', () => {
    close(dot(F82_NORMAL, F82_P0), 25)
  })
  it('section y = 2 passes through P0 with velocity ⟨−4, 0, 0.5⟩ lying in the plane', () => {
    const p = f82Section(F82_THETA0)
    close(p[0], 1, 1e-12)
    close(p[2], 2, 1e-12)
    const v = f82SectionVelocity(F82_THETA0)
    close(v[0], -4, 1e-12)
    close(v[2], 0.5, 1e-12)
    expect(F82_VELOCITY).toEqual([-4, 0, 0.5])
    close(dot(F82_NORMAL, v), 0, 1e-12)
    close(dot(F82_GRAD, v), 0, 1e-12)
  })
})

describe('UC04 ch8 — f8-3 slice and direction graph', () => {
  it('slice values and tangent', () => {
    close(f83Slice(0), 3)
    close(f83Slice(1), 9.04)
    close(f83Slice(-0.6), 0.95, 5e-4)
    close(f83Tangent(0.5) - 3, 2.2)
    close(f83Slice(0.3), 3 + 4.4 * 0.3 + 1.64 * 0.09)
  })
  it('D(φ) key points', () => {
    close(F83_MAX, 4.472, 1e-3)
    close(F83_GRAD_DIR, 63.435, 1e-3)
    close(f83D(F83_GRAD_DIR), Math.sqrt(20), 1e-9)
    close(f83D(0), 2)
    close(f83D(90), 4)
    close(f83D(53.130102354), 4.4, 1e-6)
    expect(F83_ZEROS.map((z) => Number(z.toFixed(3)))).toEqual([153.435, 333.435])
    F83_ZEROS.forEach((z) => close(f83D(z), 0, 1e-9))
    close(f83D(243.435), -4.472, 1e-3)
  })
})

describe('UC04 ch8 — f8-4 contour spacing', () => {
  it('walks to the contours f = 4 and f = 3.2', () => {
    const a = f84Walk(4)!
    close(a.s, 0.2065, 5e-5)
    close(a.end[0], 1.0923, 5e-5)
    close(a.end[1], 1.1847, 5e-5)
    const b = f84Walk(3.2)!
    close(b.s, 0.04394, 5e-6)
    close(b.end[0], 1.0197, 5e-5)
    close(b.end[1], 1.0393, 5e-5)
    close(1 / a.s, 4.84, 5e-3)
    close(0.2 / b.s, 4.55, 5e-3)
  })
  it('unreachable contour gives null', () => {
    expect(f84Walk(-5)).toBeNull()
  })
})

describe('UC04 ch8 — i8-1', () => {
  it('bowl defaults', () => {
    const g = analyze8('bowl', 1, 1, 0)
    close(g.f, 3)
    expect([g.fx, g.fy]).toEqual([2, 4])
    close(g.norm, 4.472, 1e-3)
    close(g.gradDir!, 63.4, 0.05)
    close(g.u[0], 1)
    close(g.dfds, 2)
    close(g.theta!, 63.4, 0.05)
    close(g.normCos!, 2)
    close(g.tangentDir!, 153.4, 0.05)
    close(analyze8('bowl', 1, 1, g.tangentDir!).dfds, 0, 1e-9)
  })
  it('saddle at (1, 1)', () => {
    const g = analyze8('saddle', 1, 1, 0)
    expect([g.f, g.fx, g.fy]).toEqual([0, 2, -2])
    close(g.norm, 2.828, 1e-3)
    close(g.gradDir!, 315, 1e-9)
  })
  it('hill gradient points towards the peak', () => {
    const g = analyze8('hill', 1, 1, 0)
    expect([g.fx, g.fy]).toEqual([-2, -4])
    close(g.f, 5)
  })
  it('critical points: no direction, df/ds = 0 for every φ, no NaN', () => {
    for (const fn of ['bowl', 'saddle', 'hill'] as const) {
      for (const phi of [0, 77, 200]) {
        const g = analyze8(fn, 0, 0, phi)
        expect(g.critical).toBe(true)
        expect(g.dfds).toBe(0)
        expect(g.gradDir).toBeNull()
        expect(g.theta).toBeNull()
        expect(g.tangentDir).toBeNull()
      }
    }
  })
  it('df/ds = |∇f| cos θ everywhere', () => {
    for (const fn of ['bowl', 'saddle', 'hill'] as const) {
      for (const [p, q] of [[1, 1], [-2, 0.5], [2.5, -1.5]]) {
        for (const phi of [0, 45, 133, 270, 359]) {
          const g = analyze8(fn, p, q, phi)
          close(g.dfds, g.normCos!, 1e-9)
          close(g.dfds, directionGraph(g.fx, g.fy, phi), 1e-9)
        }
      }
    }
  })
  it('helpers', () => {
    close(gradArrowLength(4.472), 2.236, 1e-3)
    expect(gradArrowLength(100)).toBe(3)
    expect(clampPoint8(5, 0)).toEqual({ p: 3, q: 0, clamped: true })
    expect(clampPoint8(1, 1).clamped).toBe(false)
    expect(wrap360(-90)).toBe(270)
    expect(wrap360(360)).toBe(0)
  })
})
