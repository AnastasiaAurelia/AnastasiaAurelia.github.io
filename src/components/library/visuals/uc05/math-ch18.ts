/**
 * UC05 chapter 18 — pure mathematics for f18-1 (Wronskians), i18-1 (the Wronskian as the area of a parallelogram carried by
 * the flow), f18-2 (partial sums of the exponential series), f18-3 (columns of e^{At}), f18-4 and i18-2 (two tanks driven by a
 * decaying supply: variation of parameters).
 */
import { expm2 } from '@/components/library/visuals/uc01/math-ch12'
import type { Mat2, Pt } from './lin2'

/* ───────────────────────── f18-1 ───────────────────────── */

/** W(t) = −2t² for the solutions t³(1, 1) and t⁻¹(1, −1) of x' = (1/t)[[1, 2], [2, 1]] x (t > 0). */
export const wronskianA = (t: number): number => -2 * t * t
/** W(t) = t for (1, 0) and (0, t). */
export const wronskianB = (t: number): number => t
/** W ≡ 0 for (1, t) and (t, t²). */
export const wronskianC = (): number => 0

/* ───────────────────────── i18-1 ───────────────────────── */

export interface I181State {
  a: number
  b: number
  c: number
  d: number
  x1: Pt
  x2: Pt
  t: number
}
export const I181_DEFAULT: I181State = { a: 1, b: 4, c: 1, d: 1, x1: [1, 0], x2: [0, 1], t: 0.5 }
export const I181_PRESETS: { id: string; label: string; A: Mat2 }[] = [
  { id: 'trace0', label: 'trace 0', A: [[0, 1], [-4, 0]] },
  { id: 'trace-neg', label: 'trace negative', A: [[-1, -2], [2, -1]] },
]
export const I181_T_MAX = 1.5
export const I181_BIG = 1e6
export const I181_FLAT = 1e-12

export const det2 = (u: Pt, v: Pt): number => u[0] * v[1] - v[0] * u[1]
const mul = (E: Mat2, p: Pt): Pt => [E[0][0] * p[0] + E[0][1] * p[1], E[1][0] * p[0] + E[1][1] * p[1]]

export interface I181Frame {
  A: Mat2
  trace: number
  E: Mat2
  X1: Pt
  X2: Pt
  W0: number
  W: number
  predicted: number
  /** Largest absolute entry of e^{At}. */
  size: number
  tooBig: boolean
  flat: boolean
}

export function i181Frame(s: I181State, t = s.t): I181Frame {
  const A: Mat2 = [[s.a, s.b], [s.c, s.d]]
  const E = expm2(A, t)
  const X1 = mul(E, s.x1)
  const X2 = mul(E, s.x2)
  const trace = s.a + s.d
  const W0 = det2(s.x1, s.x2)
  const size = Math.max(...E.flat().map((v) => (Number.isFinite(v) ? Math.abs(v) : Infinity)))
  return { A, trace, E, X1, X2, W0, W: det2(X1, X2), predicted: W0 * Math.exp(t * trace), size, tooBig: !(size <= I181_BIG), flat: Math.abs(W0) < I181_FLAT }
}

/** The path s ↦ e^{As} x0 for s between 0 and t (n + 1 samples). */
export function i181Trail(s: I181State, x0: Pt, t: number, n = 60): Pt[] {
  const A: Mat2 = [[s.a, s.b], [s.c, s.d]]
  const out: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const q = mul(expm2(A, (t * i) / n), x0)
    if (Number.isFinite(q[0]) && Number.isFinite(q[1])) out.push(q)
  }
  return out
}

/** W with 4 significant figures; scientific (e.g. 1.234e-5) when 0 < |W| < 1e-3 or |W| ≥ 1e4; "0" for exact zero. */
export function fmtW(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return '0'
  const a = Math.abs(v)
  if (a < 1e-3 || a >= 1e4) return v.toExponential(3).replace('e+', 'e').replace(/-/g, '−')
  return String(Number(v.toPrecision(4))).replace('-', '−')
}

/* ───────────────────────── f18-2 ───────────────────────── */

export const cosh = (t: number): number => Math.cosh(t)
/** Partial sums of the (1, 1) entry of e^{At}, A = [[0, 1], [1, 0]]: terms through t². */
export const S2 = (t: number): number => 1 + (t * t) / 2
export const S4 = (t: number): number => S2(t) + t ** 4 / 24
export const S8 = (t: number): number => S4(t) + t ** 6 / 720 + t ** 8 / 40320

/* ───────────────────────── f18-3 ───────────────────────── */

export const F183_A: Mat2 = [[-1, -2], [2, -1]]
export const col1 = (t: number): Pt => [Math.exp(-t) * Math.cos(2 * t), Math.exp(-t) * Math.sin(2 * t)]
export const col2 = (t: number): Pt => [-Math.exp(-t) * Math.sin(2 * t), Math.exp(-t) * Math.cos(2 * t)]
export const colSum = (t: number): Pt => [col1(t)[0] + col2(t)[0], col1(t)[1] + col2(t)[1]]
export const F183_TIMES = [0, 0.25, 0.5, 0.75, 1]

/* ───────────────────────── f18-4 / i18-2: the two tanks ───────────────────────── */

export const TANK_A: Mat2 = [[-3, 2], [3, -4]]
export const TANK_T_END = 8

/** e^{At} = (1/5)[[3e^{-t} + 2e^{-6t}, 2e^{-t} − 2e^{-6t}], [3e^{-t} − 3e^{-6t}, 2e^{-t} + 3e^{-6t}]]. */
export function tankExp(t: number): Mat2 {
  const a = Math.exp(-t)
  const b = Math.exp(-6 * t)
  return [[(3 * a + 2 * b) / 5, (2 * a - 2 * b) / 5], [(3 * a - 3 * b) / 5, (2 * a + 3 * b) / 5]]
}

/** φ(z) = expm1(z)/z with φ(0) = 1; the series 1 + z/2 + z²/6 for |z| < 1e-6, so no cancellation. */
export function phi(z: number): number {
  return Math.abs(z) < 1e-6 ? 1 + z / 2 + (z * z) / 6 : Math.expm1(z) / z
}
/** g(t) = ∫₀ᵗ e^{zs} ds = t φ(z t) = (e^{zt} − 1)/z, equal to t at z = 0. */
export const gInt = (z: number, t: number): number => t * phi(z * t)

/** Salt amounts for A = [[−3, 2], [3, −4]], supply (c e^{−kt}, 0): x(t) = e^{At} x(0) + (c/5)(3 g1 e^{−t} + 2 g2 e^{−6t}, 3 g1 e^{−t} − 3 g2 e^{−6t}). */
export function tanks(c: number, k: number, x0: number, y0: number, t: number): { free: Pt; forced: Pt; total: Pt } {
  const E = tankExp(t)
  const free: Pt = [E[0][0] * x0 + E[0][1] * y0, E[1][0] * x0 + E[1][1] * y0]
  const g1 = gInt(1 - k, t)
  const g2 = gInt(6 - k, t)
  const e1 = Math.exp(-t)
  const e6 = Math.exp(-6 * t)
  const forced: Pt = [(c / 5) * (3 * g1 * e1 + 2 * g2 * e6), (c / 5) * (3 * g1 * e1 - 3 * g2 * e6)]
  return { free, forced, total: [free[0] + forced[0], free[1] + forced[1]] }
}

/** f18-4: c = 5, k = 1, empty tanks: x(t) = 3t e^{-t} + (2/5)(e^{-t} − e^{-6t}), y(t) = 3t e^{-t} − (3/5)(e^{-t} − e^{-6t}). */
export const f184X = (t: number): number => 3 * t * Math.exp(-t) + 0.4 * (Math.exp(-t) - Math.exp(-6 * t))
export const f184Y = (t: number): number => 3 * t * Math.exp(-t) - 0.6 * (Math.exp(-t) - Math.exp(-6 * t))
export const f184Res = (t: number): number => 3 * t * Math.exp(-t)

/** Maximum of f on [a, b] found on a grid of step h (ties: the earlier time). */
export function gridMax(f: (t: number) => number, a: number, b: number, h = 0.001): { t: number; v: number } {
  const n = Math.round((b - a) / h)
  let best = { t: a, v: f(a) }
  for (let i = 1; i <= n; i++) {
    const t = a + i * h
    const v = f(t)
    if (v > best.v) best = { t, v }
  }
  return best
}

export interface I182State {
  c: number
  k: number
  x0: number
  y0: number
  T: number
  total: boolean
  split: boolean
}
export const I182_DEFAULT: I182State = { c: 5, k: 1, x0: 0, y0: 0, T: 2, total: false, split: false }

export interface I182Info {
  x: number
  y: number
  total: number
  maxX: { t: number; v: number }
  maxY: { t: number; v: number }
  /** Largest value plotted (x, y and, when shown, the total). */
  top: number
  yMax: number
  resonant: 'resonant with eigenvalue −1' | 'resonant with eigenvalue −6' | null
  zero: boolean
  equilibrium: Pt | null
}

export function i182Info(s: I182State): I182Info {
  const at = tanks(s.c, s.k, s.x0, s.y0, s.T)
  const fx = (t: number) => tanks(s.c, s.k, s.x0, s.y0, t).total[0]
  const fy = (t: number) => tanks(s.c, s.k, s.x0, s.y0, t).total[1]
  const maxX = gridMax(fx, 0, TANK_T_END)
  const maxY = gridMax(fy, 0, TANK_T_END)
  const maxT = s.total ? gridMax((t) => fx(t) + fy(t), 0, TANK_T_END, 0.01) : { t: 0, v: 0 }
  const top = Math.max(maxX.v, maxY.v, maxT.v)
  return {
    x: at.total[0],
    y: at.total[1],
    total: at.total[0] + at.total[1],
    maxX,
    maxY,
    top,
    yMax: Math.max(1.5, 1.1 * top),
    resonant: Math.abs(s.k - 1) < 0.025 ? 'resonant with eigenvalue −1' : Math.abs(s.k - 6) < 0.025 ? 'resonant with eigenvalue −6' : null,
    zero: s.c === 0 && s.x0 === 0 && s.y0 === 0,
    equilibrium: s.k === 0 ? [(2 * s.c) / 3, s.c / 2] : null,
  }
}
