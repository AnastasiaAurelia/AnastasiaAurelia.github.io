/**
 * UC04 chapter 9 — pure mathematics for f9-1 … f9-4, i9-1 and i9-2 (Lagrange multipliers, non-independent variables).
 */
import type { P3 } from './vec3'

const RAD = Math.PI / 180

/** Orthographic view (azimuth, elevation in degrees, see view3d.makeView) of a camera sitting in direction `d`. */
export function viewFromDirection(d: P3): [number, number] {
  const n = Math.hypot(d[0], d[1], d[2])
  const el = (Math.asin(d[2] / n) * 180) / Math.PI
  const az = (Math.atan2(d[1], d[0]) * 180) / Math.PI + 90
  return [az, el]
}

/* ───────── f9-1: closest point of xy = 8 to the origin ───────── */

export const F91_LEVELS = [8, 16, 32, 50]
export const F91_R = 2 * Math.SQRT2
export const f91F = (x: number, y: number) => x * x + y * y
/** |x| of the intersections of x² + y² = k with xy = 8: roots of x⁴ − k x² + 64 = 0 (empty when k < 16). */
export function f91Crossings(k: number): number[] {
  const disc = k * k - 256
  if (disc < -1e-9) return []
  const s = Math.sqrt(Math.max(0, disc))
  const xs = [(k + s) / 2, (k - s) / 2].map(Math.sqrt)
  return Math.abs(s) < 1e-9 ? [xs[0]] : xs
}
export const F91_ARROW_SCALE = 0.35
/** ∇f = ⟨2x, 2y⟩ and ∇g = ⟨y, x⟩ at a point of the hyperbola. */
export const f91Grads = (x: number, y: number) => ({ gf: [2 * x, 2 * y] as [number, number], gg: [y, x] as [number, number] })

/* ───────── f9-2: sphere x² + y² + z² = 9 and f = x + 2y + 2z ───────── */

export const F92_P: P3 = [1, 2, 2]
export const F92_VIEW_DIR: P3 = [2, 1.2, 1]
export const F92_U: P3 = [2, -1, 0]
export const F92_V: P3 = [2, 4, -5]
const unit = (a: P3): P3 => {
  const n = Math.hypot(...a)
  return [a[0] / n, a[1] / n, a[2] / n]
}
/** Great circle r(t) = cos t P + sin t · 3 û. */
export const f92Circle = (dir: P3, t: number): P3 => {
  const u = unit(dir)
  return [Math.cos(t) * F92_P[0] + 3 * Math.sin(t) * u[0], Math.cos(t) * F92_P[1] + 3 * Math.sin(t) * u[1], Math.cos(t) * F92_P[2] + 3 * Math.sin(t) * u[2]]
}
/** Velocity at t = 0: 3 û. */
export const f92Velocity = (dir: P3): P3 => {
  const u = unit(dir)
  return [3 * u[0], 3 * u[1], 3 * u[2]]
}
export const F92_GRAD_G: P3 = [2, 4, 4]
export const F92_GRAD_F: P3 = [1, 2, 2]
export const F92_T_RANGE: [number, number] = [-0.9, 0.9]

/* ───────── i9-1: f = x² − 2x + 3y² on the unit circle ───────── */

export const I91_LEVELS = [-1, -0.5, 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4]
export const I91_DEFAULT = { t: 60, level: true }
export const I91_CANDIDATES = [0, 120, 180, 240] as const
export const I91_PARALLEL_TOL = 1e-3
export const f91f = (x: number, y: number) => x * x - 2 * x + 3 * y * y
/** F(t) = f(cos t, sin t) = 1 + 2 sin²t − 2 cos t, t in degrees. */
export const i91F = (tDeg: number) => 1 + 2 * Math.sin(tDeg * RAD) ** 2 - 2 * Math.cos(tDeg * RAD)

export interface Walk {
  t: number
  x: number
  y: number
  f: number
  fx: number
  fy: number
  gx: number
  gy: number
  /** f_x g_y − f_y g_x. */
  cross: number
  /** df/dt per radian along the counterclockwise circle = −cross / 2. */
  dfdt: number
  parallel: boolean
  /** Multiplier ∇f = λ∇g when parallel; null otherwise. */
  lambda: number | null
  gradFZero: boolean
}

export function walk(tDeg: number): Walk {
  const t = tDeg * RAD
  const x = Math.cos(t)
  const y = Math.sin(t)
  const fx = 2 * x - 2
  const fy = 6 * y
  const gx = 2 * x
  const gy = 2 * y
  const cross = fx * gy - fy * gx
  const parallel = Math.abs(cross) < I91_PARALLEL_TOL
  const gradFZero = Math.hypot(fx, fy) < 1e-9
  let lambda: number | null = null
  if (parallel) lambda = gradFZero ? 0 : Math.abs(gx) >= Math.abs(gy) ? fx / gx : fy / gy
  return { t: tDeg, x, y, f: f91f(x, y), fx, fy, gx, gy, cross, dfdt: -cross / 2, parallel, lambda, gradFZero }
}

/** Candidate nearest to t on the circle of angles (distance measured around the circle). */
export function nearestCandidate(tDeg: number): number {
  const m = wrapDeg(tDeg)
  let best: number = I91_CANDIDATES[0]
  let bd = Infinity
  for (const c of I91_CANDIDATES) {
    const d = Math.min(Math.abs(m - c), 360 - Math.abs(m - c))
    if (d < bd - 1e-12) {
      bd = d
      best = c
    }
  }
  return best
}
/** t reduced modulo 360 into [0, 360). */
export const wrapDeg = (d: number) => ((d % 360) + 360) % 360
/** A typed angle: values outside [0, 360] are reduced modulo 360; 360 itself stays. */
export const reduceAngle = (d: number) => (d >= 0 && d <= 360 ? d : Number(wrapDeg(d).toFixed(9)))

/* ───────── i9-2: the golden pyramid ───────── */

export const PYR_VERTS: [number, number][] = [[0, 0], [4, 0], [0, 3]]
export const PYR_SIDES = [4, 3, 5] as const
export const PYR_H = 4
export const PYR_AREA = 6
export const PYR_OPT: [number, number] = [1, 1]
export const PYR_CENTROID: [number, number] = [4 / 3, 1]
export const PYR_BEST = 6 * Math.sqrt(17)
export const PYR_EDGE_TOL = 1e-9

/** Distances from Q to the sides y = 0, x = 0 and 3x + 4y = 12 (signed positive inside the base). */
export const pyrU = (q1: number, q2: number): [number, number, number] => [q2, q1, (12 - 3 * q1 - 4 * q2) / 5]
export const pyrConstraint = (u: [number, number, number]) => 0.5 * (4 * u[0] + 3 * u[1] + 5 * u[2])
/** Total area of the three side faces. */
export const pyrSideArea = (u: [number, number, number]) => 0.5 * (4 * Math.sqrt(u[0] ** 2 + 16) + 3 * Math.sqrt(u[1] ** 2 + 16) + 5 * Math.sqrt(u[2] ** 2 + 16))
export const pyrPhi = (u: [number, number, number]) => u.map((v) => v / Math.sqrt(v * v + 16)) as [number, number, number]
export const pyrInside = (q1: number, q2: number, tol = 1e-12) => q1 >= -tol && q2 >= -tol && 3 * q1 + 4 * q2 <= 12 + tol

/** Nearest point of the closed triangle (the point itself when inside). */
export function pyrProject(q1: number, q2: number): [number, number] {
  if (!Number.isFinite(q1) || !Number.isFinite(q2)) return [...PYR_OPT]
  if (pyrInside(q1, q2)) return [q1, q2]
  let best: [number, number] = [0, 0]
  let bd = Infinity
  for (let i = 0; i < 3; i++) {
    const a = PYR_VERTS[i]
    const b = PYR_VERTS[(i + 1) % 3]
    const ab = [b[0] - a[0], b[1] - a[1]]
    const t = Math.min(1, Math.max(0, ((q1 - a[0]) * ab[0] + (q2 - a[1]) * ab[1]) / (ab[0] ** 2 + ab[1] ** 2)))
    const p: [number, number] = [a[0] + t * ab[0], a[1] + t * ab[1]]
    const d = (p[0] - q1) ** 2 + (p[1] - q2) ** 2
    if (d < bd) {
      bd = d
      best = p
    }
  }
  return [Number(best[0].toFixed(9)), Number(best[1].toFixed(9))]
}

/** Feet of the perpendiculars from Q on the three sides. */
export function pyrFeet(q1: number, q2: number): [number, number][] {
  const u3 = (12 - 3 * q1 - 4 * q2) / 5
  return [[q1, 0], [0, q2], [q1 + (3 / 5) * u3, q2 + (4 / 5) * u3]]
}

/** How many of the u_i vanish: 0 interior, 1 on a side, 2 at a vertex. */
export const pyrZeroCount = (u: [number, number, number]) => u.filter((v) => Math.abs(v) < PYR_EDGE_TOL).length

/** Range of f over the base, used for the heat map. */
export const PYR_F_RANGE: [number, number] = [PYR_BEST, 26.5]

/* ───────── f9-3: paraboloid, two ways to differentiate ───────── */

export const F93_P: P3 = [1, 1, 2]
export const F93_VIEW_DIR: P3 = [2.5, -1.5, 1.2]
export const f93W = (x: number, y: number, z: number) => x * x + y * y + z * z
/** Path A: y = 1 held fixed, (s, 1, s² + 1). */
export const f93PathA = (s: number): P3 => [s, 1, s * s + 1]
/** w along path A: s² + 1 + (s² + 1)². */
export const f93WA = (s: number) => s * s + 1 + (s * s + 1) ** 2
export const f93WAslope = (s: number) => 2 * s + 4 * s * (s * s + 1)
/** Path B: z = 2 held fixed, (√2 cos α, √2 sin α, 2). */
export const f93PathB = (a: number): P3 => [Math.SQRT2 * Math.cos(a), Math.SQRT2 * Math.sin(a), 2]
export const F93_TANGENT_A: P3 = [1, 0, 2]
export const F93_TANGENT_B: P3 = [-1, 1, 0]

/* ───────── f9-4: right triangle with the angle increased by 10° ───────── */

export const F94_DTHETA = 10
export const F94_THETA = 45
export interface Tri {
  O: [number, number]
  C: [number, number]
  B: [number, number]
  area: number
}
const triArea = (C: [number, number], B: [number, number]) => 0.5 * Math.abs(C[0] * B[1] - C[1] * B[0])
const mk = (C: [number, number], B: [number, number]): Tri => ({ O: [0, 0], C, B, area: triArea(C, B) })
export const F94_BASE: Tri = mk([2, 0], [2, 2])
/** The triangle after θ → θ + Δθ with a and b fixed, a fixed (right angle kept), or b fixed (right angle kept). */
export function f94Moved(panel: 1 | 2 | 3, dDeg = F94_DTHETA): Tri {
  const th = (F94_THETA + dDeg) * RAD
  const b = 2 * Math.SQRT2
  if (panel === 1) return mk([2, 0], [b * Math.cos(th), b * Math.sin(th)])
  if (panel === 2) return mk([2, 0], [2, 2 * Math.tan(th)])
  return mk([b * Math.cos(th), 0], [b * Math.cos(th), b * Math.sin(th)])
}
/** The three rates at 45°: ∂A/∂θ with (a, b) fixed, a fixed, b fixed = ½ab cos θ, ½a² sec²θ, ½b² cos 2θ. */
export const F94_RATES = [2, 4, 0] as const
export const f94Rates = (aSide: number, bSide: number, thetaDeg: number) => {
  const th = thetaDeg * RAD
  return [0.5 * aSide * bSide * Math.cos(th), (0.5 * aSide * aSide) / Math.cos(th) ** 2, 0.5 * bSide * bSide * Math.cos(2 * th)] as const
}
