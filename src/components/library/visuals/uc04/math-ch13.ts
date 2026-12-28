/**
 * UC04 chapter 13 — pure mathematics for f13-1 … f13-4, i13-1 and i13-2 (conservative fields and potentials).
 */
import { lineIntegral, simpson } from './math-ch12'

export type V2 = [number, number]

/** Lattice -1.5, -1, …, 1.5 style helper: lo, lo + step, …, hi. */
export const lattice = (lo: number, hi: number, step: number): number[] => {
  const n = Math.round((hi - lo) / step)
  return Array.from({ length: n + 1 }, (_, k) => Number((lo + k * step).toFixed(10)))
}

/* ───────── f13-1: F = <y, x> = grad(xy) ───────── */

export const F131_LATTICE = lattice(-1.5, 1.5, 0.5)
export const F131_SCALE = 0.3
export const F131_CAP = 0.45
export const F131_LEVELS = [-1, -0.5, -0.25, 0.25, 0.5, 1]
export const f131Potential = (x: number, y: number) => x * y
export const f131Field = (x: number, y: number): V2 => [y, x]
export const F131_B_ANGLE = Math.PI / 6
export const F131_O: V2 = [0, 0]
export const F131_A: V2 = [1, 0]
export const F131_B: V2 = [Math.cos(F131_B_ANGLE), Math.sin(F131_B_ANGLE)]
/** f at the three corners and the work on the three pieces C1 (O → A), C2 (arc A → B), C3 (B → O). */
export const F131_F = { O: 0, A: 0, B: Math.sqrt(3) / 4 }
export const F131_WORK: [number, number, number] = [F131_F.A - F131_F.O, F131_F.B - F131_F.A, F131_F.O - F131_F.B]
/** Numerical line integral of F along each piece (checks the potential differences). */
export function f131WorkNumeric(): [number, number, number] {
  const c1 = lineIntegral(f131Field, (t) => [t, 0], () => [1, 0], 0, 1)
  const c2 = lineIntegral(f131Field, (t) => [Math.cos(t), Math.sin(t)], (t) => [-Math.sin(t), Math.cos(t)], 0, F131_B_ANGLE)
  const c3 = lineIntegral(f131Field, (t) => [F131_B[0] * (1 - t), F131_B[1] * (1 - t)], () => [-F131_B[0], -F131_B[1]], 0, 1)
  return [c1, c2, c3]
}

/* ───────── f13-2: F = <2xy, x² + 3y²>, f = x² y + y³ ───────── */

export const f132Potential = (x: number, y: number) => x * x * y + y * y * y
export const f132Field = (x: number, y: number): V2 => [2 * x * y, x * x + 3 * y * y]
export const F132_LEVELS = [2, 4, 6, 8, 10]
export const F132_LATTICE_X = lattice(0, 1.25, 0.25)
export const F132_LATTICE_Y = lattice(0, 2.25, 0.5)
export const F132_SCALE = 0.04
export const F132_CAP = 0.3
export interface F132Route {
  id: 1 | 2 | 3
  /** Corner points of the route (start, optional corner, end). */
  pts: V2[]
  /** Work on each leg. */
  legs: number[]
}
export const F132_ROUTES: F132Route[] = [
  { id: 1, pts: [[0, 0], [1, 0], [1, 2]], legs: [0, 10] },
  { id: 2, pts: [[0, 0], [0, 2], [1, 2]], legs: [8, 2] },
  { id: 3, pts: [[0, 0], [1, 2]], legs: [10] },
]
/** Numerical work along a straight leg a → b. */
export function f132LegWork(a: V2, b: V2): number {
  return lineIntegral(f132Field, (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], () => [b[0] - a[0], b[1] - a[1]], 0, 1)
}

/** y ≥ 0 on the contour f = level of f13-2 at the given x (f is increasing in y for y ≥ 0; bisection); null when level < f(x, 0). */
export function f132ContourY(level: number, x: number): number | null {
  if (level < f132Potential(x, 0) - 1e-12) return null
  let lo = 0
  let hi = 4
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2
    if (f132Potential(x, mid) < level) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

/* ───────── f13-3: the swirl G = <−y, x>/(x² + y²) ───────── */

export const swirl = (x: number, y: number): V2 | null => {
  const r2 = x * x + y * y
  return r2 < 1e-12 ? null : [-y / r2, x / r2]
}
export const F133_LATTICE = lattice(-3.5, 3.5, 0.5)
/** Plane length of the arrow of G at (x, y): 0.45 / r capped at 0.45 (so proportional to |G| = 1/r); null at the origin. */
export function f133ArrowLength(x: number, y: number): number | null {
  const r = Math.hypot(x, y)
  return r < 1e-9 ? null : Math.min(0.45, 0.45 / r)
}
/** Arrow (tail, tip) at a lattice point; null at the origin. */
export function f133Arrow(x: number, y: number): [V2, V2] | null {
  const G = swirl(x, y)
  const L = f133ArrowLength(x, y)
  if (!G || L === null) return null
  const n = Math.hypot(G[0], G[1])
  return [[x, y], [x + (G[0] / n) * L, y + (G[1] / n) * L]]
}
export interface F133Curve {
  id: 'a' | 'b' | 'c'
  centre: V2
  radius: number
  circulation: number
  label: string
}
export const F133_CURVES: F133Curve[] = [
  { id: 'a', centre: [0, 0], radius: 1, circulation: 2 * Math.PI, label: 'circulation 2π' },
  { id: 'b', centre: [0, 0], radius: 2, circulation: 2 * Math.PI, label: 'circulation 2π' },
  { id: 'c', centre: [3, 0], radius: 1, circulation: 0, label: 'circulation 0' },
]
/** Circulation of G round a counterclockwise circle, by numerical integration. */
export function circulationOfSwirl(centre: V2, radius: number): number {
  const G = (x: number, y: number): V2 => swirl(x, y) ?? [0, 0]
  return lineIntegral(G, (t) => [centre[0] + radius * Math.cos(t), centre[1] + radius * Math.sin(t)], (t) => [-radius * Math.sin(t), radius * Math.cos(t)], 0, 2 * Math.PI)
}

/* ───────── f13-4: curl and the paddle wheel ───────── */

export type WheelId = 'a' | 'b' | 'c' | 'd'
export const F134_PANELS: WheelId[] = ['a', 'b', 'c', 'd']
export const F134_LATTICE = lattice(-2, 2, 0.5)
export const F134_SCALE = 0.2
export const F134_CAP = 0.4
export const F134_TITLE: Record<WheelId, string> = {
  a: '(a) constant, curl 0',
  b: '(b) radial, curl 0',
  c: '(c) shear, curl −1',
  d: '(d) rotation, curl +2',
}
export function f134Field(p: WheelId, x: number, y: number): V2 {
  return p === 'a' ? [3, -2] : p === 'b' ? [x, y] : p === 'c' ? [y, 0] : [-y, x]
}
/** Partial derivatives M_y, N_x and the curl N_x − M_y of each panel's field. */
export const F134_PARTIALS: Record<WheelId, { My: number; Nx: number; curl: number }> = {
  a: { My: 0, Nx: 0, curl: 0 },
  b: { My: 0, Nx: 0, curl: 0 },
  c: { My: 1, Nx: 0, curl: -1 },
  d: { My: -1, Nx: 1, curl: 2 },
}
/** Central-difference partials of the field of panel p (checks the table above). */
export function f134PartialsNumeric(p: WheelId, x = 0.3, y = -0.7, h = 1e-5): { My: number; Nx: number; curl: number } {
  const My = (f134Field(p, x, y + h)[0] - f134Field(p, x, y - h)[0]) / (2 * h)
  const Nx = (f134Field(p, x + h, y)[1] - f134Field(p, x - h, y)[1]) / (2 * h)
  return { My, Nx, curl: Nx - My }
}
export const F134_WHEEL_POINTS: V2[] = [[0, 0], [1, 1]]
export const F134_WHEEL_RADIUS = 0.25

/* ───────── i13-1: circulation round a circle for a linear field ───────── */

export interface LinearField {
  alpha: number
  beta: number
  gamma: number
  delta: number
}
export interface Circle {
  cx: number
  cy: number
  a: number
}
export const I131_DEFAULT = { alpha: 0, beta: -1, gamma: 1, delta: 0, a: 1, cx: 0, cy: 0 }
export const I131_LATTICE = lattice(-4, 4, 1)
export const I131_SCALE = 0.12
export const I131_CAP = 0.6
export const linearField = (f: LinearField, x: number, y: number): V2 => [f.alpha * x + f.beta * y, f.gamma * x + f.delta * y]
export const i131Curl = (f: LinearField) => f.gamma - f.beta
export const i131Area = (c: Circle) => Math.PI * c.a * c.a
/** Circulation by Simpson's rule with 2000 sub-intervals of t. */
export function i131Circulation(f: LinearField, c: Circle): number {
  return lineIntegral(
    (x, y) => linearField(f, x, y),
    (t) => [c.cx + c.a * Math.cos(t), c.cy + c.a * Math.sin(t)],
    (t) => [-c.a * Math.sin(t), c.a * Math.cos(t)],
    0,
    2 * Math.PI,
    2000,
  )
}
export const i131Prediction = (f: LinearField, c: Circle) => i131Curl(f) * i131Area(c)
/** Plot half-width: 5, or 6 when the circle leaves [−5, 5]². */
export const i131Window = (c: Circle): number => (Math.max(Math.abs(c.cx), Math.abs(c.cy)) + c.a > 5 + 1e-9 ? 6 : 5)
/** Zero threshold for printing: values within 0.0005 of 0 read 0 (never −0). */
export const cleanZero = (v: number, tol = 0.0005): number => (Math.abs(v) < tol ? 0 : v)
/** Status line of i13-1. */
export function i131Status(f: LinearField): string {
  const num = (v: number) => (Math.abs(v) < 1e-9 ? '0' : String(Number(v.toFixed(3))).replace('-', '−'))
  if (Math.abs(i131Curl(f)) < 0.05) return `Curl is 0: F is a gradient field; potential f = ${num(f.alpha / 2)} x² + ${num(f.beta)} x y + ${num(f.delta / 2)} y²`
  return 'Curl is not 0: F is not a gradient field'
}

/* ───────── i13-2: building a potential along the two broken lines ───────── */

export type PotentialFieldId = 'A' | 'B' | 'C'
export const I132_FIELDS: PotentialFieldId[] = ['A', 'B', 'C']
export const I132_FIELD_TEXT: Record<PotentialFieldId, string> = {
  A: 'A: F = ⟨2xy + cos x, x² + 3y²⟩',
  B: 'B: F = ⟨y, x²⟩',
  C: 'C: F = ⟨y e^(xy) + 2x, x e^(xy) + 1⟩',
}
export const I132_DEFAULT = { field: 'A' as PotentialFieldId, x1: 1, y1: 2 }
export const I132_LATTICE = lattice(-3, 3, 1)
export const I132_SCALE = 0.1
export const I132_CAP = 0.5
export function i132Field(f: PotentialFieldId, x: number, y: number): V2 {
  if (f === 'A') return [2 * x * y + Math.cos(x), x * x + 3 * y * y]
  if (f === 'B') return [y, x * x]
  return [y * Math.exp(x * y) + 2 * x, x * Math.exp(x * y) + 1]
}
export interface BrokenLines {
  /** Route X: along the x-axis to (x1, 0), then vertically. */
  x: [number, number]
  /** Route Y: up the y-axis to (0, y1), then horizontally. */
  y: [number, number]
}
/** Closed forms of the four legs. */
export function i132Legs(f: PotentialFieldId, x1: number, y1: number): BrokenLines {
  if (f === 'A') return { x: [Math.sin(x1), x1 * x1 * y1 + y1 ** 3], y: [y1 ** 3, x1 * x1 * y1 + Math.sin(x1)] }
  if (f === 'B') return { x: [0, x1 * x1 * y1], y: [0, x1 * y1] }
  const e = Math.exp(x1 * y1)
  return { x: [x1 * x1, e - 1 + y1], y: [y1, e - 1 + x1 * x1] }
}
/** The same legs by Simpson integration of M and N (parity check of the closed forms). */
export function i132LegsNumeric(f: PotentialFieldId, x1: number, y1: number): BrokenLines {
  const integ = (g: (t: number) => number, a: number, b: number) => simpson(g, a, b)
  const M = (x: number, y: number) => i132Field(f, x, y)[0]
  const N = (x: number, y: number) => i132Field(f, x, y)[1]
  return {
    x: [integ((s) => M(s, 0), 0, x1), integ((t) => N(x1, t), 0, y1)],
    y: [integ((t) => N(0, t), 0, y1), integ((s) => M(s, y1), 0, x1)],
  }
}
/** Candidate potential f_cand(x, y) = I_X(x, y) and its gradient (exact). */
export function i132Candidate(f: PotentialFieldId, x: number, y: number): number {
  const l = i132Legs(f, x, y).x
  return l[0] + l[1]
}
export function i132CandidateGrad(f: PotentialFieldId, x: number, y: number): V2 {
  if (f === 'A') return [2 * x * y + Math.cos(x), x * x + 3 * y * y]
  if (f === 'B') return [2 * x * y, x * x]
  return [2 * x + y * Math.exp(x * y), x * Math.exp(x * y) + 1]
}
export interface I132Result {
  legs: BrokenLines
  totalX: number
  totalY: number
  difference: number
  candidate: number
  grad: V2
  F: V2
  routesAgree: boolean
  gradientPasses: boolean
}
export function i132Compute(f: PotentialFieldId, x1: number, y1: number): I132Result {
  const legs = i132Legs(f, x1, y1)
  const totalX = legs.x[0] + legs.x[1]
  const totalY = legs.y[0] + legs.y[1]
  const grad = i132CandidateGrad(f, x1, y1)
  const F = i132Field(f, x1, y1)
  return {
    legs,
    totalX,
    totalY,
    difference: totalX - totalY,
    candidate: totalX,
    grad,
    F,
    routesAgree: Math.abs(totalX - totalY) < 1e-9,
    gradientPasses: Math.abs(grad[0] - F[0]) <= 1e-9 && Math.abs(grad[1] - F[1]) <= 1e-9,
  }
}
