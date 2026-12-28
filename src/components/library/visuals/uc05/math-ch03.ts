/**
 * UC05 chapter 3 — pure mathematics for f3-1, i3-1, f3-2, f3-3 and i3-2
 * (cumulative deposits, superposition for x' + 2x = q, the root beer, transient and steady state).
 */

export type Pt = [number, number]

/* ───────────────────────── f3-1 ───────────────────────── */

/** Staircase Q(t) = 100 floor(12 t) of monthly deposits on [0, 5/12); the value at 5/12 is 500. */
export function stairQ(t: number): number {
  return 100 * Math.floor(12 * t + 1e-9)
}

/** Continuous deposits Q(t) = 1200 t. */
export const lineQ = (t: number): number => 1200 * t

/** Jump times j/12, j = 1 … 5, where the line and the staircase meet (Q = 100 j). */
export const JUMPS = [1, 2, 3, 4, 5].map((j) => ({ t: j / 12, Q: 100 * j }))

/* ───────────────────────── i3-1 ───────────────────────── */

export const I31_DEFAULT = { a: 2, b: 3, c: 0 }
export const I31_T_END = 4
export const I31_FAMILY_C = [-2, -1, 0, 1, 2] as const

/** x_A = a/2, the response to the constant input a. */
export const respConst = (a: number): number => a / 2
/** x_B = b t e^(−2t), the response to b e^(−2t). */
export const respExp = (b: number, t: number): number => b * t * Math.exp(-2 * t)
/** c e^(−2t), the homogeneous solution. */
export const homog = (c: number, t: number): number => c * Math.exp(-2 * t)
/** Combined input q(t) = a + b e^(−2t). */
export const inputQ = (a: number, b: number, t: number): number => a + b * Math.exp(-2 * t)
/** Total response x = a/2 + b t e^(−2t) + c e^(−2t). */
export const totalX = (a: number, b: number, c: number, t: number): number => respConst(a) + respExp(b, t) + homog(c, t)
/** x'(t) from the derivative of the formula (not a difference quotient). */
export const totalDx = (_a: number, b: number, c: number, t: number): number => b * Math.exp(-2 * t) * (1 - 2 * t) - 2 * c * Math.exp(-2 * t)
/** Residual x' + 2x − q at time t, computed from the plotted formula; zero up to rounding. */
export const residualAt = (a: number, b: number, c: number, t: number): number => totalDx(a, b, c, t) + 2 * totalX(a, b, c, t) - inputQ(a, b, t)

export interface SuperposInfo {
  x1: number
  x0: number
  residual1: number
  /** 'none' (b = 0), 'peak' (b > 0) or 'trough' (b < 0) of the exponential-part response, always at t = 1/2. */
  peakKind: 'none' | 'peak' | 'trough'
  peakValue: number
  nullCase: boolean
}

export function superposInfo(a: number, b: number, c: number): SuperposInfo {
  return {
    x1: totalX(a, b, c, 1),
    x0: a / 2 + c,
    residual1: residualAt(a, b, c, 1),
    peakKind: b === 0 ? 'none' : b > 0 ? 'peak' : 'trough',
    peakValue: b / (2 * Math.E),
    nullCase: a === 0 && b === 0 && c === 0,
  }
}

/** Vertical range covering all given values, always including 0, with a 10 percent margin. */
export function paddedRange(values: number[]): [number, number] {
  let lo = 0
  let hi = 0
  for (const v of values) {
    if (!Number.isFinite(v)) continue
    lo = Math.min(lo, v)
    hi = Math.max(hi, v)
  }
  if (hi - lo < 1e-9) return [-1, 1]
  const m = 0.1 * (hi - lo)
  return [lo - m, hi + m]
}

/* ───────────────────────── f3-2 ───────────────────────── */

export const F32_C = [-2, -1, 0, 1, 2, 3] as const
/** x = 2 + c e^(−2t). */
export const f32X = (c: number, t: number): number => 2 + c * Math.exp(-2 * t)

/* ───────────────────────── f3-3 ───────────────────────── */

/** Outside temperature 60 + 6t (degrees F, t in hours after 10 a.m.). */
export const rootBeerOutside = (t: number): number => 60 + 6 * t
/** Drink temperature x(t) = 42 + 6t − 10 e^(−t/3). */
export const rootBeerX = (t: number): number => 42 + 6 * t - 10 * Math.exp(-t / 3)
/** Steady state 42 + 6t. */
export const rootBeerSteady = (t: number): number => 42 + 6 * t

/** First time x(t) = level (x is increasing), by bisection on [0, 6]; null if never reached. */
export function rootBeerCrossing(level: number): number | null {
  if (rootBeerX(0) > level || rootBeerX(6) < level) return null
  let lo = 0
  let hi = 6
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2
    if (rootBeerX(mid) < level) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

/* ───────────────────────── i3-2 ───────────────────────── */

export const I32_DEFAULT = { tau: 3, x0: 32, T0: 60, a: 6, b: 0, w: 1, tStar: 3.5 }
export const I32_T_END = 12

export interface CoolingParams {
  tau: number
  x0: number
  T0: number
  a: number
  b: number
  w: number
}

/** T_ext(t) = T0 + a t + b cos(w t). */
export const tExt = (p: CoolingParams, t: number): number => p.T0 + p.a * t + p.b * Math.cos(p.w * t)

/** Steady state x_ss(t) = T0 − a τ + a t + b k (k cos wt + w sin wt)/(k² + w²), k = 1/τ. */
export function steadyState(p: CoolingParams, t: number): number {
  const k = 1 / p.tau
  return p.T0 - p.a * p.tau + p.a * t + (p.b * k * (k * Math.cos(p.w * t) + p.w * Math.sin(p.w * t))) / (k * k + p.w * p.w)
}

/** Transient coefficient C = x0 − x_ss(0). */
export const transientC = (p: CoolingParams): number => p.x0 - steadyState(p, 0)

/** Transient C e^(−t/τ). */
export const transient = (p: CoolingParams, t: number): number => transientC(p) * Math.exp(-t / p.tau)

/** Full solution x(t) = x_ss(t) + C e^(−t/τ). */
export const coolingX = (p: CoolingParams, t: number): number => steadyState(p, t) + transient(p, t)

export interface CoolingInfo {
  k: number
  /** a τ, or null when a = 0. */
  lag: number | null
  xss0: number
  C: number
  noTransient: boolean
  /** τ ln 100: time for the transient to fall below 1 percent of |C|. */
  onePercent: number
  onePercentBeyond: boolean
  xAt: number
  xssAt: number
  /** b k / sqrt(k² + w²) and arctan(w/k); null when b = 0. */
  ampl: number | null
  phase: number | null
}

export function coolingInfo(p: CoolingParams, tStar: number): CoolingInfo {
  const k = 1 / p.tau
  const C = transientC(p)
  const onePercent = p.tau * Math.log(100)
  return {
    k,
    lag: p.a === 0 ? null : p.a * p.tau,
    xss0: steadyState(p, 0),
    C,
    noTransient: Math.abs(C) < 1e-9,
    onePercent,
    onePercentBeyond: onePercent > I32_T_END,
    xAt: coolingX(p, tStar),
    xssAt: steadyState(p, tStar),
    ampl: p.b > 0 ? (p.b * k) / Math.hypot(k, p.w) : null,
    phase: p.b > 0 ? Math.atan(p.w / k) : null,
  }
}
