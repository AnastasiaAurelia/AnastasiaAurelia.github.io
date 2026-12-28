/**
 * UC04 chapter 8 — pure mathematics for f8-1 … f8-4 and i8-1 (gradients and directional derivatives).
 */
import type { P3 } from './vec3'

const RAD = Math.PI / 180
const DEG = 180 / Math.PI
export const toRad = (d: number) => d * RAD
/** Angle in degrees reduced to [0, 360). */
export const wrap360 = (d: number) => {
  const r = ((d % 360) + 360) % 360
  return Number((r >= 359.9999995 ? 0 : r).toFixed(9))
}

/* ───────── f8-1: circles and ellipses ───────── */

export const F81_ARROW_SCALE = 0.4
/** Eight points of the circle of radius 2 with gradient ⟨2x, 2y⟩ of f = x² + y². */
export function f81Circle() {
  return Array.from({ length: 8 }, (_, k) => {
    const a = toRad(45 * k)
    const p: [number, number] = [2 * Math.cos(a), 2 * Math.sin(a)]
    return { angle: 45 * k, p, grad: [2 * p[0], 2 * p[1]] as [number, number], tangent: [-Math.sin(a), Math.cos(a)] as [number, number] }
  })
}
/** Eight points of the ellipse x² + 2y² = 4 (parameter θ) with gradient ⟨2x, 4y⟩. */
export function f81Ellipse() {
  return Array.from({ length: 8 }, (_, k) => {
    const a = toRad(45 * k)
    const p: [number, number] = [2 * Math.cos(a), Math.SQRT2 * Math.sin(a)]
    const grad: [number, number] = [2 * p[0], 4 * p[1]]
    // tangent ∝ ⟨−f_y, f_x⟩ (unit), equal to the derivative of the parametrisation up to scale
    const n = Math.hypot(grad[0], grad[1])
    return { angle: 45 * k, p, grad, tangent: [-grad[1] / n, grad[0] / n] as [number, number] }
  })
}
export const ellipseF = (x: number, y: number) => x * x + 2 * y * y
export const circleF = (x: number, y: number) => x * x + y * y
export const F81_CIRCLE_LEVELS = [1, 4, 9]
export const F81_ELLIPSE_LEVELS = [2, 4, 6, 8]

/* ───────── f8-2: ellipsoid x² + 2y² + 4z² = 25 ───────── */

export const F82_P0: P3 = [1, 2, 2]
export const F82_F = (x: number, y: number, z: number) => x * x + 2 * y * y + 4 * z * z
export const F82_GRAD: P3 = [2, 8, 16]
export const F82_NORMAL: P3 = [1, 4, 8]
/** In-plane unit vectors spanning the tangent plane x + 4y + 8z = 25. */
export const F82_E1: P3 = [4 / Math.sqrt(17), -1 / Math.sqrt(17), 0]
export const F82_E2: P3 = [0, 2 / Math.sqrt(5), -1 / Math.sqrt(5)]
export const F82_VELOCITY: P3 = [-4, 0, 0.5]
/** The section y = 2: x = √17 cos θ, z = (√17/2) sin θ. */
export const f82Section = (th: number): P3 => [Math.sqrt(17) * Math.cos(th), 2, (Math.sqrt(17) / 2) * Math.sin(th)]
export const F82_THETA0 = Math.atan2(4 / Math.sqrt(17), 1 / Math.sqrt(17))
/** Velocity of the section at θ: ⟨−√17 sin θ, 0, (√17/2) cos θ⟩. */
export const f82SectionVelocity = (th: number): P3 => [-Math.sqrt(17) * Math.sin(th), 0, (Math.sqrt(17) / 2) * Math.cos(th)]
/** Ellipsoid surface point at longitude φ and latitude λ. */
export const ellipsoid = (az: number, el: number): P3 => [5 * Math.cos(el) * Math.cos(az), Math.sqrt(12.5) * Math.cos(el) * Math.sin(az), 2.5 * Math.sin(el)]

/* ───────── f8-3: slice and direction graph ───────── */

export const f83F = (x: number, y: number) => x * x + 2 * y * y
export const F83_P: [number, number] = [1, 1]
export const F83_U: [number, number] = [0.6, 0.8]
/** f along the line P + s u: 3 + 4.4 s + 1.64 s². */
export const f83Slice = (s: number) => f83F(F83_P[0] + s * F83_U[0], F83_P[1] + s * F83_U[1])
export const f83Tangent = (s: number) => 3 + 4.4 * s
/** D(φ) with φ in degrees: 2 cos φ + 4 sin φ. */
export const f83D = (phiDeg: number) => 2 * Math.cos(toRad(phiDeg)) + 4 * Math.sin(toRad(phiDeg))
export const F83_GRAD_DIR = Math.atan2(4, 2) * DEG
export const F83_ZEROS = [wrap360(F83_GRAD_DIR + 90), wrap360(F83_GRAD_DIR - 90)]
export const F83_MIN_DIR = wrap360(F83_GRAD_DIR + 180)
export const F83_U_DIR = Math.atan2(0.8, 0.6) * DEG
export const F83_MAX = Math.sqrt(20)

/* ───────── f8-4: reading the gradient from contours ───────── */

/** Positive s with f(P + s g) = c along the unit gradient direction of f = x² + 2y² at P = (1, 1), or null. */
export function f84Walk(c: number): { s: number; end: [number, number] } | null {
  const g: [number, number] = [2 / Math.sqrt(20), 4 / Math.sqrt(20)]
  // f(s) = 3 + √20 s + (g₁² + 2g₂²) s²
  const a = g[0] * g[0] + 2 * g[1] * g[1]
  const b = Math.sqrt(20)
  const k = 3 - c
  const disc = b * b - 4 * a * k
  if (disc < 0) return null
  const s = (-b + Math.sqrt(disc)) / (2 * a)
  if (!(s > 0)) return null
  return { s, end: [1 + s * g[0], 1 + s * g[1]] }
}
export const F84_GRAD_NORM = Math.sqrt(20)
export const F84_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8]

/* ───────── i8-1 ───────── */

export type Fn8 = 'bowl' | 'saddle' | 'hill'
export const I8_FUNCTIONS: Record<Fn8, { title: string; f: (x: number, y: number) => number; grad: (x: number, y: number) => [number, number]; levels: number[] }> = {
  bowl: { title: 'f = x² + 2y²', f: (x, y) => x * x + 2 * y * y, grad: (x, y) => [2 * x, 4 * y], levels: [0.5, 1, 2, 3, 4, 6, 8, 10, 12, 16, 20] },
  saddle: { title: 'f = x² − y²', f: (x, y) => x * x - y * y, grad: (x, y) => [2 * x, -2 * y], levels: [-8, -4, -2, -1, 0, 1, 2, 4, 8] },
  hill: { title: 'f = 8 − x² − 2y²', f: (x, y) => 8 - x * x - 2 * y * y, grad: (x, y) => [-2 * x, -4 * y], levels: [-8, -4, 0, 2, 4, 6, 7, 8] },
}
export const I81_DEFAULT = { fn: 'bowl' as Fn8, p: 1, q: 1, phi: 0 }
export const I81_LIMIT = 3
export const I81_TOL = 1e-9

export interface Grad8 {
  f: number
  fx: number
  fy: number
  norm: number
  /** True when |∇f| < 1e-9. */
  critical: boolean
  /** Direction of ∇f in [0°, 360°), null at a critical point. */
  gradDir: number | null
  /** Direction of the level-curve tangent atan2(f_x, −f_y) in [0°, 360°), null at a critical point. */
  tangentDir: number | null
  u: [number, number]
  /** df/ds = ∇f · u (exactly 0 at a critical point). */
  dfds: number
  /** Angle between ∇f and u in [0°, 180°], null at a critical point. */
  theta: number | null
  /** |∇f| cos θ (equals df/ds), null at a critical point. */
  normCos: number | null
}

export function analyze8(fn: Fn8, p: number, q: number, phiDeg: number): Grad8 {
  const F = I8_FUNCTIONS[fn]
  const [fx, fy] = F.grad(p, q)
  const norm = Math.hypot(fx, fy)
  const u: [number, number] = [Math.cos(toRad(phiDeg)), Math.sin(toRad(phiDeg))]
  const critical = norm < I81_TOL
  const dot = fx * u[0] + fy * u[1]
  return {
    f: F.f(p, q),
    fx,
    fy,
    norm,
    critical,
    gradDir: critical ? null : wrap360(Math.atan2(fy, fx) * DEG),
    tangentDir: critical ? null : wrap360(Math.atan2(fx, -fy) * DEG),
    u,
    dfds: critical ? 0 : dot,
    theta: critical ? null : Math.acos(Math.min(1, Math.max(-1, dot / norm))) * DEG,
    normCos: critical ? null : norm * (Math.min(1, Math.max(-1, dot / norm))),
  }
}

/** D(φ′) = ∇f · ⟨cos φ′, sin φ′⟩ for the direction graph. */
export const directionGraph = (fx: number, fy: number, phiDeg: number) => fx * Math.cos(toRad(phiDeg)) + fy * Math.sin(toRad(phiDeg))

/** Length of the drawn gradient arrow: |∇f|/2, capped at 3 plot units. */
export const gradArrowLength = (norm: number) => Math.min(3, norm / 2)

/** Clamp a point to the plot window; `clamped` is true when it had to move. */
export function clampPoint8(p: number, q: number): { p: number; q: number; clamped: boolean } {
  const cp = Math.min(I81_LIMIT, Math.max(-I81_LIMIT, p))
  const cq = Math.min(I81_LIMIT, Math.max(-I81_LIMIT, q))
  return { p: cp, q: cq, clamped: cp !== p || cq !== q }
}
