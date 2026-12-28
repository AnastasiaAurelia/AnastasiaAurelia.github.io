import { describe, expect, it } from 'vitest'
import { makeView } from '@/components/library/view3d'
import {
  f91Crossings,
  f91Grads,
  f92Circle,
  F92_GRAD_F,
  F92_GRAD_G,
  F92_P,
  F92_U,
  F92_V,
  f92Velocity,
  f93PathA,
  f93PathB,
  f93W,
  f93WA,
  f93WAslope,
  F93_TANGENT_A,
  F93_TANGENT_B,
  f94Moved,
  f94Rates,
  F94_BASE,
  i91F,
  nearestCandidate,
  PYR_BEST,
  PYR_CENTROID,
  pyrConstraint,
  pyrFeet,
  pyrInside,
  pyrPhi,
  pyrProject,
  pyrSideArea,
  pyrU,
  pyrZeroCount,
  reduceAngle,
  viewFromDirection,
  walk,
} from '../uc04/math-ch09'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)
const dot = (a: number[], b: number[]) => a.reduce((s, v, i) => s + v * b[i], 0)

describe('UC04 ch9 — f9-1 closest point of xy = 8', () => {
  it('level circles meet the hyperbola as in the spec', () => {
    expect(f91Crossings(8)).toEqual([])
    const t = f91Crossings(16)
    expect(t.length).toBe(1)
    close(t[0], 2 * Math.SQRT2, 1e-6)
    const c32 = f91Crossings(32)
    close(c32[0], 5.46, 5e-3)
    close(c32[1], 1.46, 5e-3)
    const c50 = f91Crossings(50)
    close(c50[0], 6.98, 5e-3)
    close(c50[1], 1.15, 5e-3)
    // each crossing is on both curves
    for (const k of [32, 50]) for (const x of f91Crossings(k)) close(x * x + (8 / x) ** 2, k, 1e-9)
  })
  it('∇f = 2∇g at the tangency', () => {
    const r = 2 * Math.SQRT2
    const { gf, gg } = f91Grads(r, r)
    close(gf[0], 5.657, 1e-3)
    close(gg[0], 2.828, 1e-3)
    close(gf[0], 2 * gg[0])
    close(gf[1], 2 * gg[1])
  })
})

describe('UC04 ch9 — f9-2 sphere', () => {
  it('great circles lie on the sphere, pass through P, velocities ⟂ both gradients', () => {
    for (const d of [F92_U, F92_V]) {
      for (const t of [-0.9, 0, 0.4, 0.9]) {
        const p = f92Circle(d, t)
        close(dot(p, p), 9, 1e-12)
      }
      expect(f92Circle(d, 0)).toEqual(F92_P)
      const v = f92Velocity(d)
      close(dot(v, F92_GRAD_F), 0, 1e-12)
      close(dot(v, F92_GRAD_G), 0, 1e-12)
    }
    const vu = f92Velocity(F92_U)
    close(vu[0], 2.68, 5e-3)
    close(vu[1], -1.34, 5e-3)
    const vv = f92Velocity(F92_V)
    close(vv[0], 0.89, 5e-3)
    close(vv[1], 1.79, 5e-3)
    close(vv[2], -2.24, 5e-3)
    expect(F92_GRAD_G.map((g) => g / 2)).toEqual(F92_GRAD_F)
    close(dot(F92_P, [1, 2, 2]), 9)
  })
  it('viewFromDirection reproduces the requested camera direction', () => {
    const [az, el] = viewFromDirection([2, 1.2, 1])
    const cam = makeView(az, el).toCamera
    const n = Math.hypot(2, 1.2, 1)
    close(cam[0], 2 / n, 1e-9)
    close(cam[1], 1.2 / n, 1e-9)
    close(cam[2], 1 / n, 1e-9)
  })
})

describe('UC04 ch9 — i9-1 walking the circle', () => {
  it('defaults at t = 60°', () => {
    const w = walk(60)
    close(w.x, 0.5, 5e-4)
    close(w.y, 0.866, 5e-4)
    close(w.f, 1.5, 1e-9)
    close(w.fx, -1, 1e-9)
    close(w.fy, 5.196, 5e-4)
    close(w.gx, 1, 1e-9)
    close(w.gy, 1.732, 5e-4)
    close(w.cross, -6.928, 5e-4)
    close(w.dfdt, 3.464, 5e-4)
    close(w.dfdt, 2 * Math.sqrt(3))
    expect(w.parallel).toBe(false)
    expect(w.lambda).toBeNull()
  })
  it('the four candidates and their multipliers', () => {
    const w0 = walk(0)
    expect(w0.gradFZero).toBe(true)
    expect(w0.parallel).toBe(true)
    close(w0.lambda!, 0)
    close(w0.f, -1)
    for (const [t, f, lam] of [[120, 3.5, 3], [240, 3.5, 3], [180, 3, 2]] as const) {
      const w = walk(t)
      expect(w.parallel).toBe(true)
      close(w.f, f, 1e-9)
      close(w.lambda!, lam, 1e-9)
    }
  })
  it('F(t) agrees with f on the circle and df/dt with a numeric derivative', () => {
    for (const t of [0, 33, 90, 200, 359]) {
      close(i91F(t), walk(t).f, 1e-12)
      const h = 1e-5
      const num = (i91F(t + (h * 180) / Math.PI) - i91F(t - (h * 180) / Math.PI)) / (2 * h)
      close(num, walk(t).dfdt, 1e-6)
    }
  })
  it('no other integer angle is parallel', () => {
    const hits = Array.from({ length: 361 }, (_, t) => t).filter((t) => walk(t).parallel)
    expect(hits).toEqual([0, 120, 180, 240, 360])
  })
  it('snapping and modular reduction', () => {
    expect(nearestCandidate(60)).toBe(0)
    expect(nearestCandidate(100)).toBe(120)
    expect(nearestCandidate(150)).toBe(120)
    expect(nearestCandidate(151)).toBe(180)
    expect(nearestCandidate(359)).toBe(0)
    expect(nearestCandidate(215)).toBe(240)
    expect(reduceAngle(400)).toBe(40)
    expect(reduceAngle(-30)).toBe(330)
    expect(reduceAngle(360)).toBe(360)
    expect(reduceAngle(90)).toBe(90)
  })
})

describe('UC04 ch9 — i9-2 golden pyramid', () => {
  it('centroid defaults', () => {
    const u = pyrU(...PYR_CENTROID)
    close(u[0], 1)
    close(u[1], 4 / 3)
    close(u[2], 0.8)
    close(pyrConstraint(u), 6)
    close(pyrSideArea(u), 24.769, 5e-4)
    close(pyrSideArea(u) - PYR_BEST, 0.0302, 5e-5)
    const phi = pyrPhi(u)
    close(phi[0], 0.243, 5e-4)
    close(phi[1], 0.316, 5e-4)
    close(phi[2], 0.196, 5e-4)
  })
  it('optimum at the incentre (1, 1)', () => {
    const u = pyrU(1, 1)
    expect(u).toEqual([1, 1, 1])
    close(pyrSideArea(u), PYR_BEST, 1e-12)
    close(PYR_BEST, 24.739, 5e-4)
    pyrPhi(u).forEach((p) => close(p, 1 / Math.sqrt(17), 1e-12))
  })
  it('corner values and the constraint is 6 anywhere in the base', () => {
    close(pyrSideArea(pyrU(0, 0)), 25.66, 5e-3)
    close(pyrSideArea(pyrU(4, 0)), 26.49, 5e-3)
    close(pyrSideArea(pyrU(0, 3)), 26.0, 5e-3)
    for (let i = 0; i <= 20; i++) for (let j = 0; j <= 20; j++) {
      const q1 = (4 * i) / 20
      const q2 = (3 * j) / 20
      if (!pyrInside(q1, q2)) continue
      const u = pyrU(q1, q2)
      close(pyrConstraint(u), 6, 1e-9)
      expect(pyrSideArea(u)).toBeGreaterThanOrEqual(PYR_BEST - 1e-9)
    }
  })
  it('projection to the nearest point of the closed triangle', () => {
    expect(pyrProject(1, 1)).toEqual([1, 1])
    expect(pyrProject(-1, 1)).toEqual([0, 1])
    expect(pyrProject(1, -2)).toEqual([1, 0])
    const [a, b] = pyrProject(4, 3)
    close(3 * a + 4 * b, 12, 1e-6)
    close(a, 2.56, 1e-6)
    close(b, 1.08, 1e-6)
    expect(pyrProject(-5, -5)).toEqual([0, 0])
    expect(pyrProject(NaN, 1)).toEqual([1, 1])
  })
  it('feet of perpendiculars and edge detection', () => {
    const f = pyrFeet(1, 1)
    close(f[2][0], 1.6, 1e-12)
    close(f[2][1], 1.8, 1e-12)
    expect(pyrZeroCount(pyrU(1, 1))).toBe(0)
    expect(pyrZeroCount(pyrU(0, 1))).toBe(1)
    expect(pyrZeroCount(pyrU(0, 0))).toBe(2)
    expect(pyrZeroCount(pyrU(4, 0))).toBe(2)
  })
})

describe('UC04 ch9 — f9-3 paraboloid', () => {
  it('(∂w/∂x)_y = 10 and (∂w/∂x)_z = 0', () => {
    close(f93WA(1), 6)
    close(f93WA(1.2), 8.3936, 1e-9)
    close(f93WAslope(1), 10)
    for (const a of [0, 0.4, Math.PI / 4, 1.2, Math.PI / 2]) close(f93W(...f93PathB(a)), 6, 1e-12)
    expect(f93PathA(1)).toEqual([1, 1, 2])
    const b = f93PathB(Math.PI / 4)
    close(b[0], 1, 1e-12)
    close(b[1], 1, 1e-12)
    // paths lie on the paraboloid
    for (const s of [0, 0.5, 1, 1.4]) { const p = f93PathA(s); close(p[2], p[0] ** 2 + p[1] ** 2) }
    for (const a of [0.2, 1]) { const p = f93PathB(a); close(p[2], p[0] ** 2 + p[1] ** 2, 1e-12) }
    expect(F93_TANGENT_A).toEqual([1, 0, 2])
    expect(F93_TANGENT_B).toEqual([-1, 1, 0])
  })
})

describe('UC04 ch9 — f9-4 right triangle', () => {
  it('areas of the moved triangles', () => {
    close(F94_BASE.area, 2)
    close(f94Moved(1).area, 2.317, 5e-4)
    close(f94Moved(2).area, 2.856, 5e-4)
    close(f94Moved(3).area, 1.879, 5e-4)
    const m1 = f94Moved(1).B
    close(m1[0], 1.622, 5e-4)
    close(m1[1], 2.317, 5e-4)
    close(f94Moved(2).B[1], 2.856, 5e-4)
    close(f94Moved(3).C[0], 1.622, 5e-4)
  })
  it('the three rates at 45° are 2, 4, 0', () => {
    const r = f94Rates(2, 2 * Math.SQRT2, 45)
    close(r[0], 2)
    close(r[1], 4)
    close(r[2], 0, 1e-12)
    // numeric check of panel 2 and 3 areas as functions of θ
    const h = 1e-6
    const a2 = (th: number) => 0.5 * 4 * Math.tan((th * Math.PI) / 180)
    const a3 = (th: number) => 0.25 * 8 * Math.sin((2 * th * Math.PI) / 180)
    close(((a2(45 + h) - a2(45 - h)) / (2 * h)) * (180 / Math.PI), 4, 1e-4)
    close(((a3(45 + h) - a3(45 - h)) / (2 * h)) * (180 / Math.PI), 0, 1e-4)
  })
})
