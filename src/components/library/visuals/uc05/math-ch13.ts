/**
 * UC05 chapter 13 — pure mathematics for f13-1 … f13-3 (the Laplace integral, regions of convergence, poles and their
 * time functions), i13-1 (the running integral I(T)) and i13-2 (cover-up coefficients of (s + c)/((s − a)(s − b))).
 */
import type { Pt } from './math-ch10'

export type { Pt }

/** (e^x − 1)/x with the series 1 + x/2 for tiny x (so the removable singularity at x = 0 is exact). */
export const expm1Over = (x: number): number => (Math.abs(x) < 1e-9 ? 1 + x / 2 : Math.expm1(x) / x)

/** "Nice" axis range covering [lo, hi] with a step from 1, 2, 5 × 10^k (about `n` intervals); always includes 0. */
export function niceRange(lo: number, hi: number, n = 4): { lo: number; hi: number; step: number } {
  const a = Math.min(lo, 0)
  const b = Math.max(hi, 0)
  const span = Math.max(b - a, 1e-9)
  const raw = span / n
  const p = 10 ** Math.floor(Math.log10(raw))
  let step = 10 * p
  for (const m of [1, 2, 5, 10]) {
    if (m * p >= raw - 1e-12) {
      step = m * p
      break
    }
  }
  return { lo: Math.floor(a / step + 1e-9) * step, hi: Math.ceil(b / step - 1e-9) * step, step }
}

/* ───────────────────────── f13-1 ───────────────────────── */

export const F131_A = 1
export const F131_T = 6
export const F131_S = [3, 1, 0.5] as const
/** Integrand e^{at} e^{−st}. */
export const integrandExp = (a: number, s: number, t: number): number => Math.exp((a - s) * t)
/** ∫₀ᵀ e^{(a−s)t} dt, exact (T when s = a). */
export const areaExp = (a: number, s: number, T: number): number => T * expm1Over((a - s) * T)

/* ───────────────────────── i13-1 ───────────────────────── */

export type FnKind = 'exp' | 'sq' | 'cos' | 'box'
export const I131_FUNCS: { value: FnKind; label: string }[] = [
  { value: 'exp', label: 'f(t) = e^(at)' },
  { value: 'sq', label: 'f(t) = t²' },
  { value: 'cos', label: 'f(t) = cos(ωt)' },
  { value: 'box', label: 'box: f = 1 for 0 < t < 2, 0 after' },
]
export interface I131State {
  fn: FnKind
  a: number
  w: number
  s: number
  T: number
}
export const I131_DEFAULT: I131State = { fn: 'exp', a: 1, w: 2, s: 2, T: 5 }
export const I131_T_MAX = 20
export const I131_CAP = 25
export const BIG = 1e6
const SMALL = 1e-9

/** f(t) of the chosen option. */
export function i131F(s: I131State, t: number): number {
  switch (s.fn) {
    case 'exp':
      return Math.exp(s.a * t)
    case 'sq':
      return t * t
    case 'cos':
      return Math.cos(s.w * t)
    case 'box':
      return t > 0 && t < 2 ? 1 : 0
  }
}
/** The integrand f(t) e^{−st}. */
export const i131Integrand = (s: I131State, t: number): number => i131F(s, t) * Math.exp(-s.s * t)

/** Running integral I(T) = ∫₀ᵀ f(t) e^{−st} dt (closed forms of the spec). */
export function i131Running(st: I131State, T: number): number {
  const { s } = st
  switch (st.fn) {
    case 'exp':
      return T * expm1Over((st.a - s) * T)
    case 'sq': {
      if (Math.abs(s) < SMALL) return (T * T * T) / 3
      return 2 / s ** 3 - Math.exp(-s * T) * ((T * T) / s + (2 * T) / (s * s) + 2 / s ** 3)
    }
    case 'cos': {
      const w = st.w
      return (s + Math.exp(-s * T) * (w * Math.sin(w * T) - s * Math.cos(w * T))) / (s * s + w * w)
    }
    case 'box': {
      const m = Math.min(T, 2)
      return m * expm1Over(-s * m)
    }
  }
}

/** The limit F(s) when the integral converges, else null. */
export function i131Limit(st: I131State): number | null {
  const { s } = st
  switch (st.fn) {
    case 'exp':
      return s > st.a + SMALL ? 1 / (s - st.a) : null
    case 'sq':
      return s > SMALL ? 2 / s ** 3 : null
    case 'cos':
      return s > SMALL ? s / (s * s + st.w * st.w) : null
    case 'box':
      return 2 * expm1Over(-2 * s)
  }
}

/** Region of convergence as text. */
export function i131Region(st: I131State): string {
  const num = (v: number) => (Number.isInteger(v) ? String(v) : String(Number(v.toFixed(2)))).replace('-', '−')
  switch (st.fn) {
    case 'exp':
      return `converges for s > ${num(st.a)}`
    case 'sq':
    case 'cos':
      return 'converges for s > 0'
    case 'box':
      return 'converges for every s (the box ends at t = 2)'
  }
}

export interface I131Info {
  I: number
  F: number | null
  gap: number | null
  converges: boolean
  status: string
  region: string
  /** True when |I(T)| > 1e6 (shown as "greater than 1e6"). */
  huge: boolean
}
export function i131Info(st: I131State): I131Info {
  const I = i131Running(st, st.T)
  const F = i131Limit(st)
  const converges = F !== null
  let status = 'converges'
  if (!converges) {
    if (st.fn === 'exp' && Math.abs(st.s - st.a) < SMALL) status = 'diverges: I(T) = T'
    else if (st.fn === 'cos' && Math.abs(st.s) < SMALL) status = 'no limit: I(T) = sin(wT)/w oscillates'
    else status = 'diverges: I(T) keeps growing'
  }
  const huge = !Number.isFinite(I) || Math.abs(I) > BIG
  return { I, F, gap: converges && !huge ? F - I : null, converges, status, region: i131Region(st), huge }
}

/** Display of a number that may be astronomically large: 4 decimals, or "greater than 1e6" (true minus). */
export function bigFmt(v: number, digits = 4): string {
  if (!Number.isFinite(v) || Math.abs(v) > BIG) return v < 0 ? 'less than −1e6' : 'greater than 1e6'
  const r = Number(v.toFixed(digits))
  return (Object.is(r, -0) ? 0 : r).toFixed(digits).replace('-', '−')
}

/** Vertical range of the integrand plot: never clipped unless the cap ±25 is exceeded (then `clipped`). */
export function i131LeftRange(st: I131State): { lo: number; hi: number; step: number; clipped: boolean } {
  let mn = 0
  let mx = 0
  for (let i = 0; i <= 400; i++) {
    const v = i131Integrand(st, (I131_T_MAX * i) / 400)
    if (Number.isFinite(v)) {
      mn = Math.min(mn, v)
      mx = Math.max(mx, v)
    }
  }
  const clipped = mx > I131_CAP || mn < -I131_CAP
  const r = niceRange(Math.max(mn * 1.1, -I131_CAP), Math.min(Math.max(mx * 1.1, 0.5), I131_CAP))
  return { lo: r.lo, hi: Math.min(r.hi, Math.max(I131_CAP, 1)), step: r.step, clipped }
}

/** Vertical range of the I(T) plot (tracks the marker so it stays visible when I(T) explodes). */
export function i131RightRange(st: I131State): { lo: number; hi: number; step: number; clipped: boolean } {
  const F = i131Limit(st)
  let mn = 0
  let mx = Math.max(F ?? 0, 0)
  for (let i = 0; i <= 400; i++) {
    const v = i131Running(st, (I131_T_MAX * i) / 400)
    if (Number.isFinite(v)) {
      mn = Math.min(mn, v)
      mx = Math.max(mx, v)
    }
  }
  const here = Math.abs(i131Running(st, st.T))
  const cap = Math.max(3 * Math.max(here, Math.abs(F ?? 0)), 1)
  const clipped = mx > cap || -mn > cap
  const r = niceRange(Math.max(mn * 1.1, -cap), Math.min(Math.max(mx * 1.1, 0.5), cap))
  return { lo: r.lo, hi: r.hi, step: r.step, clipped }
}

/* ───────────────────────── f13-2 ───────────────────────── */

export interface F132Panel {
  tag: string
  f: string
  F: string
  poles: Pt[]
  /** Abscissa of convergence σ₀: the integral converges for Re(s) > σ₀. */
  sigma: number
}
export const F132_PANELS: F132Panel[] = [
  { tag: '(a)', f: 'f = e^(2t)', F: 'F = 1/(s − 2)', poles: [[2, 0]], sigma: 2 },
  { tag: '(b)', f: 'f = 1', F: 'F = 1/s', poles: [[0, 0]], sigma: 0 },
  { tag: '(c)', f: 'f = e^(−t)', F: 'F = 1/(s + 1)', poles: [[-1, 0]], sigma: -1 },
  { tag: '(d)', f: 'f = cos 2t', F: 'F = s/(s² + 4)', poles: [[0, 2], [0, -2]], sigma: 0 },
]
/** The abscissa of convergence is the largest real part among the poles. */
export const rightmost = (poles: Pt[]): number => Math.max(...poles.map((p) => p[0]))

/* ───────────────────────── f13-3 ───────────────────────── */

export interface F133Panel {
  tag: string
  poles: { at: Pt; mult: number }[]
  f: (t: number) => number
  tMax: number
  y: [number, number]
  ySteps: number
  env?: (t: number) => number
  series: 'lib-c1' | 'lib-c2' | 'lib-c3'
  title: string
  label: string
  fText: string
}
export const F133_PANELS: F133Panel[] = [
  { tag: '(1)', poles: [{ at: [-1, 0], mult: 1 }], f: (t) => Math.exp(-t), tMax: 8, y: [0, 1.1], ySteps: 0.5, series: 'lib-c1', title: 'pole at s = −1', label: 'decays', fText: 'e^(−t)' },
  { tag: '(2)', poles: [{ at: [0.5, 0], mult: 1 }], f: (t) => Math.exp(0.5 * t), tMax: 4, y: [0, 8], ySteps: 2, series: 'lib-c1', title: 'pole at s = 0.5', label: 'grows', fText: 'e^(0.5t), shown on 0 ≤ t ≤ 4' },
  { tag: '(3)', poles: [{ at: [0, 2], mult: 1 }, { at: [0, -2], mult: 1 }], f: (t) => Math.cos(2 * t), tMax: 8, y: [-1.2, 1.2], ySteps: 0.6, series: 'lib-c2', title: 'poles at s = ±2i', label: 'oscillates forever', fText: 'cos 2t' },
  { tag: '(4)', poles: [{ at: [-1, 3], mult: 1 }, { at: [-1, -3], mult: 1 }], f: (t) => Math.exp(-t) * Math.cos(3 * t), tMax: 8, y: [-1.1, 1.1], ySteps: 0.55, env: (t) => Math.exp(-t), series: 'lib-c2', title: 'poles at s = −1 ± 3i', label: 'decaying oscillation', fText: 'e^(−t) cos 3t' },
  { tag: '(5)', poles: [{ at: [-1, 0], mult: 2 }], f: (t) => t * Math.exp(-t), tMax: 8, y: [0, 0.5], ySteps: 0.1, series: 'lib-c3', title: 'double pole at s = −1', label: 'decays after a rise', fText: 't e^(−t)' },
  { tag: '(6)', poles: [{ at: [0, 2], mult: 2 }, { at: [0, -2], mult: 2 }], f: (t) => 0.25 * t * Math.sin(2 * t), tMax: 8, y: [-2.2, 2.2], ySteps: 1.1, env: (t) => t / 4, series: 'lib-c3', title: 'double poles at s = ±2i', label: 'oscillation growing linearly (resonance)', fText: '(1/4) t sin 2t' },
]

/* ───────────────────────── i13-2 ───────────────────────── */

export const I132_DEFAULT = { a: 1, b: -2, c: -7, t0: 1 }
export type I132State = typeof I132_DEFAULT
export const I132_T = 3
export const I132_CLIP = 50
const EQ = 1e-9

export interface I132Info {
  repeated: boolean
  A: number
  B: number
  /** For a repeated root: the coefficient of 1/(s − a) is 1 and of 1/(s − a)² is a + c. */
  second: number
  sum: number
  F0: number | null
  /** |A/(0 − a) + B/(0 − b) − F(0)| below 1e-9 (null when F(0) is undefined). */
  check: boolean | null
  f0: number
  nearly: boolean
  large: number
  zeroPole: boolean
}
export const i132F = (st: I132State, t: number): number => {
  if (Math.abs(st.a - st.b) < EQ) return (1 + (st.a + st.c) * t) * Math.exp(st.a * t)
  const A = (st.a + st.c) / (st.a - st.b)
  const B = (st.b + st.c) / (st.b - st.a)
  return A * Math.exp(st.a * t) + B * Math.exp(st.b * t)
}
export function i132Info(st: I132State): I132Info {
  const { a, b, c, t0 } = st
  const repeated = Math.abs(a - b) < EQ
  const zeroPole = Math.abs(a) < EQ || Math.abs(b) < EQ
  const A = repeated ? 1 : (a + c) / (a - b)
  const B = repeated ? a + c : (b + c) / (b - a)
  const F0 = zeroPole ? null : c / (a * b)
  let check: boolean | null = null
  if (F0 !== null) {
    const lhs = repeated ? 1 / (0 - a) + (a + c) / (a * a) : A / (0 - a) + B / (0 - b)
    check = Math.abs(lhs - F0) < 1e-9 * Math.max(1, Math.abs(F0))
  }
  return {
    repeated,
    A,
    B,
    second: a + c,
    sum: repeated ? NaN : A + B,
    F0,
    check,
    f0: i132F(st, t0),
    nearly: !repeated && Math.abs(a - b) < 0.2,
    large: repeated ? 0 : Math.max(Math.abs(A), Math.abs(B)),
    zeroPole,
  }
}

/** Vertical range for i13-2: fits f and the two components, at least [−1, 1], clamped to ±50 (`clipped`). */
export function i132Range(st: I132State): { lo: number; hi: number; step: number; clipped: boolean } {
  const info = i132Info(st)
  let mn = -1
  let mx = 1
  const take = (v: number) => {
    if (!Number.isFinite(v)) return
    mn = Math.min(mn, v)
    mx = Math.max(mx, v)
  }
  for (let i = 0; i <= 300; i++) {
    const t = (I132_T * i) / 300
    take(i132F(st, t))
    if (!info.repeated) {
      take(info.A * Math.exp(st.a * t))
      take(info.B * Math.exp(st.b * t))
    }
  }
  const clipped = mx > I132_CLIP || mn < -I132_CLIP
  const r = niceRange(Math.max(mn * 1.08, -I132_CLIP), Math.min(mx * 1.08, I132_CLIP))
  return { lo: r.lo, hi: r.hi, step: r.step, clipped }
}
