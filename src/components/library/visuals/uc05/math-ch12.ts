/**
 * UC05 chapter 12 — pure mathematics for f12-1 … f12-5, i12-1 (box response of x′ + kx → impulse response) and
 * i12-2 (the convolution integral built from slices).
 */
import type { Pt } from './math-ch10'

export type { Pt }

/** Unit step u(t) (value 1 at t = 0 so that u is right-continuous). */
export const u = (t: number): number => (t >= 0 ? 1 : 0)

/* ───────────────────────── f12-1 ───────────────────────── */

export const f121F = (t: number): number => 1 + 0.5 * Math.sin(2 * t)

/* ───────────────────────── f12-2 ───────────────────────── */

export const F122_H = [1, 0.5, 0.25] as const
export const f122Q = (h: number, t: number): number => (t > 0 && t < h ? 1 / h : 0)
export const f122Ramp = (h: number, t: number): number => (t <= 0 ? 0 : t >= h ? 1 : t / h)

/* ───────────────────────── f12-3 (worked example 12.3) ───────────────────────── */

export const f123F = (t: number): number => (t < 0 ? Math.exp(t) : t < 2 ? 3 - t : t * t - 5)
/** Regular part of f′: e^t, −1, 2t on the three pieces. */
export const f123R = (t: number): number => (t < 0 ? Math.exp(t) : t < 2 ? -1 : 2 * t)
export const F123_JUMPS = [
  { t: 0, from: 1, to: 3, size: 2 },
  { t: 2, from: 1, to: -1, size: -2 },
] as const

/* ───────────────────────── i12-1 ───────────────────────── */

export const I121_DEFAULT = { h: 0.5, k: 1 }
export type I121State = typeof I121_DEFAULT
export const I121_T: [number, number] = [-0.5, 5]

/** (e^x − 1)/x, evaluated by its series 1 + x/2 for tiny x to avoid cancellation. */
export const expm1Over = (x: number): number => (Math.abs(x) < 1e-6 ? 1 + x / 2 : Math.expm1(x) / x)

/** Response x_h(t) of x′ + kx = q_h(t) from rest, q_h = (1/h) on (0, h). */
export function boxResponse(h: number, k: number, t: number): number {
  if (t <= 0) return 0
  if (t < h) return (1 - Math.exp(-k * t)) / (h * k)
  return C3(h, k) * Math.exp(-k * t)
}
/** Tail coefficient C3 = (e^{kh} − 1)/(hk). */
export const C3 = (h: number, k: number): number => expm1Over(k * h)
/** Impulse response w(t) = e^{−kt} u(t). */
export const impulseResponse = (k: number, t: number): number => (t < 0 ? 0 : Math.exp(-k * t))

export interface I121Info {
  peak: number
  c3: number
  gap: number
  kh: number
  status: string | null
}
export function i121Info(s: I121State): I121Info {
  const kh = s.k * s.h
  const c3 = C3(s.h, s.k)
  return {
    peak: boxResponse(s.h, s.k, s.h),
    c3,
    gap: (c3 - 1) * Math.exp(-kh),
    kh,
    status: kh <= 0.1 + 1e-9 ? 'kh small: the box looks like an impulse to this system' : kh >= 1 - 1e-9 ? 'kh large: the box is long compared with the decay time 1/k' : null,
  }
}
/** Upper limit of the left panel: max(1/h, 1)·1.1 capped at 21. */
export const i121Top = (h: number): number => Math.min(21, Math.max(1 / h, 1) * 1.1)

/* ───────────────────────── f12-4 (2x″ + 8x′ + 58x) ───────────────────────── */

export const f124V = (t: number): number => (t < 0 ? 0 : (1 / 58) * (1 - Math.exp(-2 * t) * (Math.cos(5 * t) + 0.4 * Math.sin(5 * t))))
export const f124W = (t: number): number => (t < 0 ? 0 : 0.1 * Math.exp(-2 * t) * Math.sin(5 * t))
export const F124_EQ = 1 / 58
export const F124_PEAK_T = Math.PI / 5
export const F124_PEAK = (1 + Math.exp((-2 * Math.PI) / 5)) / 58
export const F124_OVERSHOOT_PCT = (100 * (F124_PEAK - F124_EQ)) / F124_EQ
export const F124_ZEROS = [1, 2, 3, 4].map((k) => (k * Math.PI) / 5)

/* ───────────────────────── f12-5 (y″ + 4y, box of width π/2) ───────────────────────── */

export const F125_W = Math.PI / 2
export const f125V = (t: number): number => (t < 0 ? 0 : 0.25 * (1 - Math.cos(2 * t)))
export const f125Delayed = (t: number): number => (t < F125_W ? 0 : -f125V(t - F125_W))
export const f125Y = (t: number): number => (t < 0 ? 0 : t <= F125_W ? 0.25 * (1 - Math.cos(2 * t)) : -0.5 * Math.cos(2 * t))

/* ───────────────────────── i12-2 ───────────────────────── */

export const I122_DELTAS = [1, 1 / 2, 1 / 4, 1 / 8, 1 / 16, 1 / 32] as const
export const I122_DELTA_LABELS = ['1', '1/2', '1/4', '1/8', '1/16', '1/32'] as const
export const I122_DEFAULT = { a: 0.5, b: 1, delta: 1 / 8, T: 6 }
export type I122State = typeof I122_DEFAULT
export const I122_T_MAX = 12
export const I122_DRAW_LIMIT = 200

export const i122F = (b: number, t: number): number => 1 + Math.cos(b * t)
/** Exact convolution x(t) = (1 − e^{−at})/a + (a cos bt + b sin bt − a e^{−at})/(a² + b²). */
export function i122X(a: number, b: number, t: number): number {
  if (t <= 0) return 0
  const e = Math.exp(-a * t)
  return (1 - e) / a + (a * Math.cos(b * t) + b * Math.sin(b * t) - a * e) / (a * a + b * b)
}
/** Snap T to a multiple of Δ within [0, 12]. */
export const snapT = (T: number, delta: number): number => Math.min(I122_T_MAX, Math.max(0, Math.round(T / delta + 1e-9) * delta))
/** Number n of slices τ_k = kΔ with τ_k < T. */
export const sliceCount = (T: number, delta: number): number => (T <= 0 ? 0 : Math.ceil(T / delta - 1e-9))
/** Slice k: its time and the deposit f(τ_k) Δ. */
export const sliceTime = (k: number, delta: number): number => k * delta
/** Contribution of slice k at time t: f(τ_k) Δ e^{−a(t − τ_k)} for t > τ_k (and t = τ_k itself counts as zero). */
export function contribution(a: number, b: number, delta: number, k: number, t: number): number {
  const tau = k * delta
  return t <= tau ? 0 : i122F(b, tau) * delta * Math.exp(-a * (t - tau))
}
/** Riemann sum S(t) over the first n slices. */
export function riemann(a: number, b: number, delta: number, n: number, t: number): number {
  let s = 0
  for (let k = 0; k < n; k++) s += contribution(a, b, delta, k, t)
  return s
}
/** Step-like S(t) for 0 ≤ t ≤ Tend: jumps at each slice time, exponential decay between them. */
export function riemannCurve(a: number, b: number, delta: number, n: number, Tend: number, perStep = 6): Pt[] {
  const pts: Pt[] = []
  let level = 0
  for (let k = 0; k <= n; k++) {
    const t0 = k * delta
    if (t0 >= Tend + 1e-12) break
    if (k < n) {
      pts.push([t0, level])
      level += i122F(b, t0) * delta
      pts.push([t0, level])
    }
    const t1 = Math.min(Tend, (k + 1) * delta)
    if (t1 <= t0) break
    for (let j = 1; j <= perStep; j++) {
      const t = t0 + ((t1 - t0) * j) / perStep
      pts.push([t, level * Math.exp(-a * (t - t0))])
    }
    level = level * Math.exp(-a * (t1 - t0))
  }
  return pts
}
/** One contribution curve from τ_k to Tend. */
export function contributionCurve(a: number, b: number, delta: number, k: number, Tend: number, n = 8): Pt[] {
  const tau = k * delta
  const pts: Pt[] = [[tau, 0]]
  const amp = i122F(b, tau) * delta
  for (let j = 0; j <= n; j++) {
    const t = tau + ((Tend - tau) * j) / n
    pts.push([t, amp * Math.exp(-a * (t - tau))])
  }
  return pts
}
/** Steady-state phase lag arctan(b/a)/b in time units (limit 1/a for b = 0). */
export const i122Lag = (a: number, b: number): number => (b === 0 ? 1 / a : Math.atan(b / a) / b)

export interface I122Info {
  n: number
  first: number
  S: number
  x: number
  error: number
  lag: number
}
export function i122Info(s: I122State): I122Info {
  const n = sliceCount(s.T, s.delta)
  return { n, first: i122F(s.b, 0) * s.delta, S: riemann(s.a, s.b, s.delta, n, s.T), x: i122X(s.a, s.b, s.T), error: riemann(s.a, s.b, s.delta, n, s.T) - i122X(s.a, s.b, s.T), lag: i122Lag(s.a, s.b) }
}
