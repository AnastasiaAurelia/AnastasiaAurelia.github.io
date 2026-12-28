/**
 * UC04 chapter 4 — pure mathematics for f4-1 … f4-5, i4-1 and i4-2 (parametric curves and motion).
 * Everything here is plain functions so the numbers quoted by the chapter can be checked in unit tests.
 */
import { dot3, type P3 } from './vec3'

export type V2 = [number, number]

/* ───────────── f4-1: two schedules on one line ───────────── */

export const F41_P0: V2 = [1, 2]
/** r(t) = P0 + t·d. */
export const lineAt = (p0: V2, d: V2, t: number): V2 => [p0[0] + t * d[0], p0[1] + t * d[1]]
export const F41_DIR_A: V2 = [2, 1]
export const F41_DIR_B: V2 = [4, 2]
export const F41_T_A = [0, 1, 2, 3, 4] as const
export const F41_T_B = [0, 1, 2, 3] as const
/** Both rows reach (9, 6): row A at t = 4, row B at t = 2. */
export const F41_SHARED: V2 = [9, 6]
/** Vertical offset of the dot rows from the line (row A above, row B below). */
export const F41_OFFSET = 0.35

/* ───────────── f4-2: line meets plane ───────────── */

export const F42_R0: P3 = [2, 1, 0]
export const F42_V: P3 = [1, -2, 3]
export const F42_N: P3 = [2, 1, -1]
export const F42_D = 7
export const lineAt3 = (r0: P3, v: P3, t: number): P3 => [r0[0] + t * v[0], r0[1] + t * v[1], r0[2] + t * v[2]]

export interface LinePlane {
  /** N·v: zero means the line is parallel to the plane. */
  nDotV: number
  /** d − N·r0. */
  rhs: number
  /** Crossing parameter, or null for a parallel line. */
  t: number | null
  point: P3 | null
}

/** Substitute r(t) = r0 + t v into N·x = d: (N·v) t = d − N·r0. */
export function linePlane(r0: P3, v: P3, N: P3, d: number): LinePlane {
  const nDotV = dot3(N, v)
  const rhs = d - dot3(N, r0)
  if (Math.abs(nDotV) < 1e-12) return { nDotV, rhs, t: null, point: null }
  const t = rhs / nDotV
  return { nDotV, rhs, t, point: lineAt3(r0, v, t) }
}

/* ───────────── f4-3: same path, different schedules ───────────── */

export const F43_T1 = [0, 0.5, 1, 1.5, 2] as const
export const circlePoint = (angle: number): V2 => [Math.cos(angle), Math.sin(angle)]
/** Panel 1: r = (cos t, sin t). Panel 2: r = (cos 3t, sin 3t). */
export const F43_P1 = (t: number): V2 => circlePoint(t)
export const F43_P2 = (t: number): V2 => circlePoint(3 * t)
/** Panel 3: x = 3cos²t, y = 3sin²t — always on x + y = 3, only the first-quadrant segment is visited. */
export const F43_P3 = (t: number): V2 => [3 * Math.cos(t) ** 2, 3 * Math.sin(t) ** 2]
export const F43_T3 = [0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4, Math.PI] as const

/* ───────────── f4-4: inscribed polygons of one cycloid arch ───────────── */

export const cycloidPoint = (theta: number): V2 => [theta - Math.sin(theta), 1 - Math.cos(theta)]
export const CYCLOID_ARCH = 2 * Math.PI
/** Vertices of the inscribed chain with n equal steps in θ over one arch (n + 1 points). */
export function cycloidPolygon(n: number): V2[] {
  return Array.from({ length: n + 1 }, (_, i) => cycloidPoint((CYCLOID_ARCH * i) / n))
}
export function polylineLength(pts: V2[]): number {
  let s = 0
  for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])
  return s
}
export const F44_N = [2, 4, 8, 16] as const
export const F44_LIMIT = 8
export const cycloidChordLength = (n: number) => polylineLength(cycloidPolygon(n))

/* ───────────── f4-5: equal areas on the ellipse r = (3 cos 2t, 2 sin 2t) ───────────── */

export const ellipsePoint = (t: number): V2 => [3 * Math.cos(2 * t), 2 * Math.sin(2 * t)]
export const ellipseVelocity = (t: number): V2 => [-6 * Math.sin(2 * t), 4 * Math.cos(2 * t)]
export const ellipseSpeed = (t: number) => Math.hypot(...ellipseVelocity(t))
/** dA/dt = ½|x y′ − y x′| = 6 for every t. */
export const ELLIPSE_AREA_RATE = 6
export const ellipseAreaRate = (t: number): number => {
  const [x, y] = ellipsePoint(t)
  const [vx, vy] = ellipseVelocity(t)
  return Math.abs(x * vy - y * vx) / 2
}
export const WEDGE_DURATION = Math.PI / 8
/** Wedge k covers t ∈ [kπ/4, kπ/4 + π/8], k = 0…3. */
export const wedgeRange = (k: number): [number, number] => [(k * Math.PI) / 4, (k * Math.PI) / 4 + WEDGE_DURATION]
export const wedgeArea = (k: number): number => ELLIPSE_AREA_RATE * (wedgeRange(k)[1] - wedgeRange(k)[0])
/** The wedge as a polygon: the origin followed by `steps + 1` points of the arc. */
export function wedgePolygon(k: number, steps = 24): V2[] {
  const [t0, t1] = wedgeRange(k)
  return [[0, 0], ...Array.from({ length: steps + 1 }, (_, i) => ellipsePoint(t0 + ((t1 - t0) * i) / steps))]
}
export function shoelace(pts: V2[]): number {
  let s = 0
  for (let i = 0; i < pts.length; i++) {
    const [x0, y0] = pts[i]
    const [x1, y1] = pts[(i + 1) % pts.length]
    s += x0 * y1 - x1 * y0
  }
  return Math.abs(s) / 2
}

/* ───────────── i4-1: rolling wheel and the cycloid ───────────── */

export const I41_MAX = 4 * Math.PI
export const I41_DEFAULT = Math.PI / 2
/** Speed below this counts as "at rest on the ground". */
export const I41_REST = 0.0005

export interface CycloidFacts {
  centre: V2
  pos: V2
  vel: V2
  acc: V2
  /** 2|sin(θ/2)|. */
  speed: number
  /** The rim point is at rest on the ground (cusp). */
  atRest: boolean
  /** dy/dx = cot(θ/2), or null at the cusp where the tangent is vertical. */
  slope: number | null
}

export function cycloidFacts(theta: number): CycloidFacts {
  const vel: V2 = [1 - Math.cos(theta), Math.sin(theta)]
  const speed = 2 * Math.abs(Math.sin(theta / 2))
  const atRest = speed < I41_REST
  return {
    centre: [theta, 1],
    pos: cycloidPoint(theta),
    vel,
    acc: [Math.sin(theta), Math.cos(theta)],
    speed,
    atRest,
    slope: atRest ? null : Math.cos(theta / 2) / Math.sin(theta / 2),
  }
}

/* ───────────── i4-2: ladybug on a moving car ───────────── */

export const I42_C_DEFAULT = 3
export const I42_T_DEFAULT = Math.PI / 4
export const I42_T_MAX = 3.1416
export const bugPosition = (c: number, t: number): V2 => [c * t + Math.cos(t), Math.sin(t)]
export const bugVelocity = (c: number, t: number): V2 => [c - Math.sin(t), Math.cos(t)]
/** sqrt(c² + 1 − 2c sin t); max(0, …) only guards rounding. */
export const bugSpeed = (c: number, t: number): number => Math.sqrt(Math.max(0, c * c + 1 - 2 * c * Math.sin(t)))

export interface BugFacts {
  pos: V2
  vel: V2
  /** The bug's walking velocity relative to the car (−sin t, cos t). */
  walk: V2
  speed: number
  /** Smallest and largest speed over the whole walk, from the formula. */
  min: number
  max: number
  notes: string[]
}

export function bugFacts(c: number, t: number): BugFacts {
  const speed = bugSpeed(c, t)
  const notes: string[] = []
  if (Math.abs(c) < 1e-9) notes.push('car at rest: the bug just walks around the semicircle, speed 1')
  else if (c > 0 && c < 1 - 1e-9) notes.push('the bug is carried backwards on the roof')
  if (Math.abs(c - 1) < 1e-9 && speed < I41_REST) notes.push('speed = 0: the bug is momentarily at rest relative to the road')
  return {
    pos: bugPosition(c, t),
    vel: bugVelocity(c, t),
    walk: [-Math.sin(t), Math.cos(t)],
    speed,
    // c = 0: the formula gives |0 − 1| = 1 and √(0 + 1) = 1, the constant speed.
    min: Math.abs(c - 1),
    max: Math.sqrt(c * c + 1),
    notes,
  }
}
