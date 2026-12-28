/**
 * UC04 chapter 5 — pure mathematics for f5-1 … f5-7, i5-1 and i5-2 (functions of several variables, partial
 * derivatives, tangent planes, the linear approximation). Also `levelPoints`, shared with chapter 6's contour plots.
 */
import { contourSegments, rayHit, type P2 } from '../../contour'
import { fmtTrim } from '../../format'
import type { P3 } from './vec3'

export type V2 = [number, number]
export type Fn2 = (x: number, y: number) => number

/* ───────────── labelling level curves ───────────── */

/**
 * A point on the level curve f = level, for placing its label: the nearest crossing of the curve with the ray from
 * `origin` at `angleDeg`, found by marching squares over the box. Levels that miss the ray are omitted.
 */
export function levelPoints(f: Fn2, x: [number, number], y: [number, number], levels: number[], origin: V2, angleFor: (level: number) => number, cells = 160): { level: number; at: V2 }[] {
  const out: { level: number; at: V2 }[] = []
  for (const level of levels) {
    const hit = rayHit(contourSegments(f, x, y, cells, cells, level), origin as P2, angleFor(level))
    if (hit) out.push({ level, at: hit })
  }
  return out
}

/* ───────────── the dome z = 6 − x² − 2y² ───────────── */

export const dome: Fn2 = (x, y) => 6 - x * x - 2 * y * y
export const domeFx: Fn2 = (x) => -2 * x
export const domeFy: Fn2 = (_x, y) => -4 * y
/** Level curve dome = c is the ellipse x² + 2y² = 6 − c: semi-axes (√(6−c), √((6−c)/2)); null when c > 6. */
export function domeEllipse(c: number): { a: number; b: number } | null {
  const r = 6 - c
  if (r < 0) return null
  return { a: Math.sqrt(r), b: Math.sqrt(r / 2) }
}
export const domeLevelPoint = (c: number, s: number): P3 => {
  const e = domeEllipse(c)!
  return [e.a * Math.cos(s), e.b * Math.sin(s), c]
}
/** f5-1 traces and sample points. */
export const F51_SAMPLES: P3[] = [[0, 0, 6], [1, 1, 3], [2, 0, 2], [0, 2, -2]]
export const F51_LEVELS = [4, 0] as const
/** Zeros of the traces: x = 0 → y = ±√3; y = 0 → x = ±√6. */
export const F51_ZEROS = { yTrace: Math.sqrt(3), xTrace: Math.sqrt(6) }

/** f5-3: the six levels, their x- and y-intercepts, and the gaps between successive x-intercepts from the peak. */
export const F53_LEVELS = [5, 4, 3, 2, 0, -2] as const
export const f53XIntercepts = () => F53_LEVELS.map((c) => domeEllipse(c)!.a)
export const f53YIntercepts = () => F53_LEVELS.map((c) => domeEllipse(c)!.b)
/** Gaps along the positive x-axis: peak (x = 0, c = 6) to c = 5, then 5 → 4, 4 → 3, 3 → 2. */
export function f53Gaps(): number[] {
  const xs = [0, ...f53XIntercepts()]
  return [1, 2, 3, 4].map((i) => xs[i] - xs[i - 1])
}

/* ───────────── f5-2 ───────────── */

export const bowl: Fn2 = (x, y) => x * x + y * y
export const domeCap: Fn2 = (x, y) => 4 - x * x - y * y
export const saddle: Fn2 = (x, y) => y * y - x * x

/* ───────────── f5-4 contour signatures ───────────── */

export const planeNegY: Fn2 = (_x, y) => -y
export const hyperSaddle: Fn2 = (x, y) => y * y - x * x
export const productXY: Fn2 = (x, y) => x * y
export const F54_A_LEVELS = [-2, -1, 0, 1, 2]
export const F54_B_LEVELS = [5, 4, 3, 2, 0, -2]
export const F54_C_LEVELS = [-4, -2, 0, 2, 4]
export const F54_D_LEVELS = [-6, -3, -1, 0, 1, 3, 6]

/* ───────────── f5-5 ───────────── */

export const F55_P: P3 = [1, 1, 3]
/** Trace in the plane y = 1: z = 4 − x²; tangent z = 3 − 2(x − 1). */
export const f55TraceX = (x: number) => dome(x, 1)
export const f55TangentX = (x: number) => 3 - 2 * (x - 1)
/** Trace in the plane x = 1: z = 5 − 2y²; tangent z = 3 − 4(y − 1). */
export const f55TraceY = (y: number) => dome(1, y)
export const f55TangentY = (y: number) => 3 - 4 * (y - 1)
export const F55_SLOPES = { fx: domeFx(1, 1), fy: domeFy(1, 1) }

/* ───────────── i5-1: four surfaces ───────────── */

export interface Surface {
  id: 1 | 2 | 3 | 4
  name: string
  f: Fn2
  fx: Fn2
  fy: Fn2
  /** Range of f over the domain [−3, 3]², used for the trace plots and the integer contour levels. */
  zRange: [number, number]
}
export const SURFACES: Surface[] = [
  { id: 1, name: '6 − x² − 2y²', f: dome, fx: domeFx, fy: domeFy, zRange: [-21, 6] },
  { id: 2, name: 'y² − x²', f: (x, y) => y * y - x * x, fx: (x) => -2 * x, fy: (_x, y) => 2 * y, zRange: [-9, 9] },
  { id: 3, name: 'xy', f: (x, y) => x * y, fx: (_x, y) => y, fy: (x) => x, zRange: [-9, 9] },
  { id: 4, name: 'x² + y²', f: (x, y) => x * x + y * y, fx: (x) => 2 * x, fy: (_x, y) => 2 * y, zRange: [0, 18] },
]
export const I51_DOMAIN = 3
export const I51_DEFAULT = { surface: 1, x0: 1, y0: 1 }
/** Integer contour levels covering [lo, hi]. */
export const integerLevels = (lo: number, hi: number): number[] => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i)

export interface Partials {
  f: number
  fx: number
  fy: number
  /** Both slopes vanish: horizontal tangent plane. */
  critical: boolean
  /** Normal vector (f_x, f_y, −1). */
  normal: P3
  text: string
}

/** "z = 3 − 2(x − 1) − 4(y − 1)": the tangent plane with the numbers substituted (up to 3 decimals, true minus). */
export function tangentPlaneText(f0: number, fx: number, fy: number, x0: number, y0: number): string {
  const term = (c: number, v: string, v0: number) => {
    const sign = c < 0 ? '−' : '+'
    const a = fmtTrim(Math.abs(c))
    const shift = v0 === 0 ? v : `(${v} ${v0 < 0 ? '+' : '−'} ${fmtTrim(Math.abs(v0))})`
    return ` ${sign} ${a}${shift}`
  }
  return `z = ${fmtTrim(f0)}${term(fx, 'x', x0)}${term(fy, 'y', y0)}`
}

export function partialsAt(s: Surface, x0: number, y0: number): Partials {
  const f = s.f(x0, y0)
  const fx = s.fx(x0, y0) + 0
  const fy = s.fy(x0, y0) + 0
  return { f, fx, fy, critical: Math.abs(fx) < 1e-9 && Math.abs(fy) < 1e-9, normal: [fx, fy, -1], text: tangentPlaneText(f, fx, fy, x0, y0) }
}

/** Clamp to the displayed domain [−3, 3]. */
export const clampDomain = (v: number) => Math.min(I51_DOMAIN, Math.max(-I51_DOMAIN, v))

/* ───────────── f5-6: tangent plane to z = x²/y at (4, 2, 8) ───────────── */

export const F56_SURFACE: Fn2 = (x, y) => (x * x) / y
export const F56_PLANE: Fn2 = (x, y) => 4 * x - 4 * y
export const F56_P: P3 = [4, 2, 8]
export const F56_NORMAL: P3 = [4, -4, -1]
/** Normal arrow tip: P + 0.25 N = (5, 1, 7.75). */
export const F56_NORMAL_TIP: P3 = [F56_P[0] + 0.25 * F56_NORMAL[0], F56_P[1] + 0.25 * F56_NORMAL[1], F56_P[2] + 0.25 * F56_NORMAL[2]]
/** Tangent lines to the traces y = 2 (direction (1, 0, 4)) and x = 4 (direction (0, 1, −4)), ±1 unit about P. */
export const F56_LINE_X: [P3, P3] = [[3, 2, 4], [5, 2, 12]]
export const F56_LINE_Y: [P3, P3] = [[4, 1, 12], [4, 3, 4]]

/* ───────────── i5-2: linear approximation ───────────── */

export interface ApproxFn {
  id: 1 | 2 | 3
  name: string
  f: Fn2
  fx: Fn2
  fy: Fn2
  base: V2
}
export const APPROX_FNS: ApproxFn[] = [
  { id: 1, name: '√(x² + y²)', f: (x, y) => Math.hypot(x, y), fx: (x, y) => x / Math.hypot(x, y), fy: (x, y) => y / Math.hypot(x, y), base: [3, 4] },
  { id: 2, name: 'xy', f: (x, y) => x * y, fx: (_x, y) => y, fy: (x) => x, base: [2, 3] },
  { id: 3, name: 'x·eʸ + y', f: (x, y) => x * Math.exp(y) + y, fx: (_x, y) => Math.exp(y), fy: (x, y) => x * Math.exp(y) + 1, base: [2, 0] },
]
export const I52_DEFAULT = { fn: 1, x0: 3, y0: 4, t: 0.03, dx: 2, dy: -1 }

export interface Approx {
  /** Partials at the base point; null at the cone's vertex. */
  fx: number | null
  fy: number | null
  dx: number
  dy: number
  trueChange: number
  estimate: number | null
  error: number | null
  /** error / t², or null (shown "n/a") when the error is below 1e-12 in absolute value. */
  errOverT2: number | null
  /** The cone's sharp point: no tangent plane. */
  vertex: boolean
  /** t = 0 or direction (0, 0). */
  noStep: boolean
}

export function approx(fn: ApproxFn, x0: number, y0: number, t: number, ddx: number, ddy: number): Approx {
  const dx = t * ddx
  const dy = t * ddy
  const vertex = fn.id === 1 && Math.abs(x0) < 1e-12 && Math.abs(y0) < 1e-12
  const noStep = t < 1e-12 || (Math.abs(ddx) < 1e-12 && Math.abs(ddy) < 1e-12)
  const f0 = fn.f(x0, y0)
  const trueChange = noStep ? 0 : fn.f(x0 + dx, y0 + dy) - f0
  if (vertex) return { fx: null, fy: null, dx, dy, trueChange, estimate: null, error: null, errOverT2: null, vertex, noStep }
  const fx = fn.fx(x0, y0)
  const fy = fn.fy(x0, y0)
  const estimate = fx * dx + fy * dy
  const error = trueChange - estimate
  return { fx, fy, dx, dy, trueChange, estimate, error, errOverT2: Math.abs(error) < 1e-12 || t < 1e-12 ? null : error / (t * t), vertex, noStep }
}

/** log10 t and log10 |error| for t = 0.01 … 1 (step 0.01); points with zero error are dropped (not plottable on a log axis). */
export function errorCurve(fn: ApproxFn, x0: number, y0: number, ddx: number, ddy: number): V2[] {
  const out: V2[] = []
  for (let k = 1; k <= 100; k++) {
    const t = k / 100
    const a = approx(fn, x0, y0, t, ddx, ddy)
    if (a.error === null || Math.abs(a.error) < 1e-12) continue
    out.push([Math.log10(t), Math.log10(Math.abs(a.error))])
  }
  return out
}

/* ───────────── f5-7: the cone ───────────── */

export const cone: Fn2 = (x, y) => Math.hypot(x, y)
export const F57_Q: P3 = [1.2, 1.6, 2]
export const F57_PLANE: Fn2 = (x, y) => 0.6 * x + 0.8 * y
/** The V of the trace y = 0: z = |x|, slopes −1 (x < 0) and +1 (x > 0). */
export const f57Trace = (x: number) => Math.abs(x)
/** The contact ray from the vertex through Q, up to the window edge |x|, |y| ≤ 2. */
export const F57_RAY_END: P3 = [1.5, 2, 2.5]

/** Points of the 3-D curve s ↦ p(s) for s = a … b in `n` steps (n + 1 points). */
export function curve3(p: (s: number) => P3, a: number, b: number, n = 48): P3[] {
  return Array.from({ length: n + 1 }, (_, i) => p(a + ((b - a) * i) / n))
}

/**
 * Like `levelPoints`, but each level tries the angles in `angles` (rotated by the level's index, so neighbouring
 * levels get different directions and their labels do not pile up) and keeps the first that meets the curve.
 */
export function levelPointsRotating(f: Fn2, x: [number, number], y: [number, number], levels: number[], origin: V2, angles: number[], cells = 160): { level: number; at: V2 }[] {
  const out: { level: number; at: V2 }[] = []
  levels.forEach((level, i) => {
    const segs = contourSegments(f, x, y, cells, cells, level)
    for (let k = 0; k < angles.length; k++) {
      const hit = rayHit(segs, origin as P2, angles[(i + k) % angles.length])
      if (hit) {
        out.push({ level, at: hit })
        return
      }
    }
  })
  return out
}
