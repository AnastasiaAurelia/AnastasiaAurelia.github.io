/**
 * UC05 chapter 2 — pure mathematics for f2-1 … f2-5, i2-1 (isoclines; see ode.ts) and i2-2 (Euler explorer):
 * direction fields, isoclines, existence and uniqueness pictures, the funnel of y' = y² − x, Euler polygons and
 * the orders of Euler, Heun and RK4.
 */

import { polygon, stepY, type Method, type Pt, type Rhs } from './ode'

/* ───────────────────────── f2-1: y' = x − y ───────────────────────── */

export const fXmY: Rhs = (x, y) => x - y
export const F21_WINDOW = { x: [-1, 4] as [number, number], y: [-1, 4] as [number, number] }
export const F21_M = [-1, 0, 1, 2] as const
/** Isocline of slope m of y' = x − y: the line y = x − m. */
export const isoclineXmY = (m: number, x: number): number => x - m
/** y = x − 1 + C e^(−x). */
export const solXmY = (C: number, x: number): number => x - 1 + C * Math.exp(-x)
/** Bold-segment abscissae x = −0.5, 0.5, …, 3.5 along an isocline y = x − m that fall inside the window. */
export function isoclineTickPoints(m: number): Pt[] {
  const out: Pt[] = []
  for (let x = -0.5; x <= 3.5 + 1e-9; x += 1) {
    const y = isoclineXmY(m, x)
    if (y >= F21_WINDOW.y[0] && y <= F21_WINDOW.y[1]) out.push([x, y])
  }
  return out
}
/** The minimum of the C = 3 curve: x = ln 3 where y' = 0 (on the nullcline y = x). */
export const F21_MIN: Pt = [Math.log(3), Math.log(3)]

/* ───────────────────────── f2-2 ───────────────────────── */

export const F22_C = [-1, 0, 1, 3] as const
export const F22_B_C = [0.5, 1, 2] as const
export const F22_B_NEG = -1
export const F22_C_SLOPES = [-2, -1, 0, 1, 2] as const
/** y = c/(1 − c x), solution of y' = y² through (0, c). */
export const solSquare = (c: number, x: number): number => c / (1 - c * x)
/** Two hand-drawn curves crossing at (1, 1.5): the forbidden picture of panel A. */
export const forbiddenA = (x: number): number => 1.5 + 0.9 * (x - 1)
export const forbiddenB = (x: number): number => 1.5 - 0.7 * (x - 1) + 0.35 * (x - 1) * (x - 1)

/* ───────────────────────── f2-3: y' = y² − x ───────────────────────── */

export const fY2mX: Rhs = (x, y) => y * y - x
export const F23_WINDOW = { x: [-1, 10] as [number, number], y: [-5, 4] as [number, number] }
export const F23_STARTS: Pt[] = [
  [0, -3],
  [0, -1],
  [0, 0.5],
  [0, 0.8],
  [0, 1.5],
]
export const F23_SEPARATRIX_Y0 = 0.72901113
/** Tangency of the isocline m = −1 with a solution: (5/4, −1/2). */
export const F23_TANGENT: Pt = [1.25, -0.5]
/** Lower and upper fences: L = −√x (nullcline), U = −√(x − 1) (isocline m = −1, x ≥ 5/4 for the funnel). */
export const fenceLower = (x: number): number => -Math.sqrt(x)
export const fenceUpper = (x: number): number => -Math.sqrt(x - 1)
/** Funnel polygon between the fences for x from 5/4 to 10. */
export function funnelPolygon(n = 80): Pt[] {
  const a = 1.25
  const b = 10
  const upper: Pt[] = []
  const lower: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n
    upper.push([x, fenceUpper(x)])
    lower.push([x, fenceLower(x)])
  }
  return [...upper, ...lower.reverse()]
}

/** Solution of y' = y² − x from (0, y0) by RK4 (h = 0.01), until x = 10 or y leaves the window's y-range. */
export function f23Solution(y0: number, h = 0.01): Pt[] {
  const pts: Pt[] = [[0, y0]]
  let y = y0
  const N = Math.round(10 / h)
  for (let n = 0; n < N; n++) {
    const x = n * h
    y = stepY(fY2mX, 'rk4', x, y, h)
    if (!Number.isFinite(y) || y >= F23_WINDOW.y[1] || y <= F23_WINDOW.y[0]) {
      pts.push([x + h, Math.max(F23_WINDOW.y[0], Math.min(F23_WINDOW.y[1], Number.isFinite(y) ? y : F23_WINDOW.y[1]))])
      break
    }
    pts.push([x + h, y])
  }
  return pts
}

/* ───────────────────────── f2-4 ───────────────────────── */

export const F24_EXACT = (x: number): number => x - 1 + 2 * Math.exp(-x)

export interface Polygon24 {
  h: number
  pts: Pt[]
  /** y(1) − y_N, the signed error at x = 1. */
  err: number
}

export function f24Polygon(h: number): Polygon24 {
  const N = Math.round(1 / h)
  const { pts } = polygon(fXmY, 'euler', 0, 1, h, N)
  return { h, pts, err: F24_EXACT(1) - pts[pts.length - 1][1] }
}

/* ───────────────────────── i2-2: Euler explorer ───────────────────────── */

export interface Problem {
  id: string
  label: string
  f: Rhs
  x0: number
  y0: number
  /** Short label for the right-hand side, for the table header. */
  rhs: string
}

export const PROBLEMS: Problem[] = [
  { id: '1', label: "(1) y′ = x − y, y(0) = 1", f: fXmY, x0: 0, y0: 1, rhs: 'x − y' },
  { id: '2', label: "(2) y′ = y² − x, y(0) = −1", f: fY2mX, x0: 0, y0: -1, rhs: 'y² − x' },
  { id: '3', label: "(3) y′ = y² − x, y(−0.98) = 0", f: fY2mX, x0: -0.98, y0: 0, rhs: 'y² − x' },
  { id: '4', label: "(4) y′ = y, y(0) = 1", f: (_x, y) => y, x0: 0, y0: 1, rhs: 'y' },
  { id: '5', label: "(5) y′ = y², y(0) = 1", f: (_x, y) => y * y, x0: 0, y0: 1, rhs: 'y²' },
  { id: '6', label: "(6) y′ = 0.5y + 1, y(−2) = −1", f: (_x, y) => 0.5 * y + 1, x0: -2, y0: -1, rhs: '0.5y + 1' },
  { id: '7', label: "(7) y′ = y² − 2y + 1, y(−1) = −1", f: (_x, y) => y * y - 2 * y + 1, x0: -1, y0: -1, rhs: 'y² − 2y + 1' },
]

export const I22_DEFAULT = { problem: '1', h: 0.2, methods: ['euler'] as Method[] }

/** Default target X = x0 + 1; the slider runs over [x0 + 0.1, x0 + 8]. */
export const targetRange = (p: Problem): { min: number; max: number; def: number } => ({ min: p.x0 + 0.1, max: p.x0 + 8, def: p.x0 + 1 })

export interface TableRow {
  n: number
  x: number
  y: number
  f: number
  /** Increment actually added in this step, y_(n+1) − y_n (h f for Euler). */
  hf: number
}

/** Rows (n, x_n, y_n, f(x_n, y_n), increment) of a polygon's points; the last point has no increment. */
export function tableRows(f: Rhs, pts: Pt[], method: Method, h: number): TableRow[] {
  return pts.map(([x, y], n) => ({
    n,
    x,
    y,
    f: f(x, y),
    hf: n < pts.length - 1 ? pts[n + 1][1] - y : method === 'euler' ? h * f(x, y) : Number.NaN,
  }))
}

export type ErrorSide = 'too low' | 'too high' | 'exact'
/** Error = reference − estimate and its wording. */
export function errorInfo(reference: number, estimate: number): { error: number; side: ErrorSide } {
  const error = reference - estimate
  return { error, side: Math.abs(error) < 5e-7 ? 'exact' : error > 0 ? 'too low' : 'too high' }
}

/* ───────────────────────── f2-5: orders of the methods ───────────────────────── */

export const F25_N = [5, 10, 20, 40, 80, 160] as const
export const F25_ROUNDOFF = 1e-14

export interface OrderPoint {
  n: number
  h: number
  /** |e − y_n| per method. */
  err: Record<Method, number>
}

/** y' = y, y(0) = 1: absolute errors at x = 1 for n steps of size 1/n. */
export function orderStudy(ns: readonly number[] = F25_N): OrderPoint[] {
  const f: Rhs = (_x, y) => y
  return ns.map((n) => {
    const h = 1 / n
    const run = (m: Method) => {
      let y = 1
      for (let i = 0; i < n; i++) y = stepY(f, m, i * h, y, h)
      return Math.abs(Math.E - y)
    }
    return { n, h, err: { euler: run('euler'), heun: run('heun'), rk4: run('rk4') } }
  })
}

/** Least-squares slope of log10(err) against log10(h): the observed order. */
export function observedOrder(points: OrderPoint[], m: Method): number {
  const xs = points.filter((p) => p.err[m] > F25_ROUNDOFF).map((p) => [Math.log10(p.h), Math.log10(p.err[m])])
  const n = xs.length
  const mx = xs.reduce((s, p) => s + p[0], 0) / n
  const my = xs.reduce((s, p) => s + p[1], 0) / n
  const num = xs.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0)
  const den = xs.reduce((s, p) => s + (p[0] - mx) ** 2, 0)
  return num / den
}

/** Reference lines err = A h^s used in the figure (A chosen to sit just above the data). */
export const F25_REF: { slope: number; A: number }[] = [
  { slope: 1, A: 3 },
  { slope: 2, A: 1.5 },
  { slope: 4, A: 0.1 },
]
