/**
 * UC05 chapter 11 — pure mathematics for f11-1 … f11-4, i11-1 (Fourier partial sums of six periodic functions, mean-square
 * error, Gibbs overshoot) and i11-2 (steady periodic response of x″ + b x′ + ω0² x = f(t) harmonic by harmonic).
 */
import type { Pt } from './math-ch10'

export type { Pt }
export const TWO_PI = 2 * Math.PI

/** Wrap t into [−π, π]. */
export const wrapPi = (t: number): number => t - TWO_PI * Math.round(t / TWO_PI)

/** Unit square wave sq(t): −1 on (−π, 0), +1 on (0, π), 0 at the jumps, period 2π. */
export function sq(t: number): number {
  const r = wrapPi(t)
  if (Math.abs(r) < 1e-12 || Math.abs(Math.abs(r) - Math.PI) < 1e-12) return 0
  return r > 0 ? 1 : -1
}

/** Si(π) = ∫0^π sin x/x dx by Simpson's rule. */
export function siPi(n = 2000): number {
  const f = (x: number) => (x === 0 ? 1 : Math.sin(x) / x)
  const h = Math.PI / n
  let s = f(0) + f(Math.PI)
  for (let i = 1; i < n; i++) s += f(i * h) * (i % 2 ? 4 : 2)
  return (s * h) / 3
}
/** Gibbs limit (2/π) Si(π) = 1.17898… : the height of the first peak of the unit square wave's partial sums as N → ∞. */
export const GIBBS_LIMIT = (2 / Math.PI) * siPi()

/* ───────────────────────── piecewise curves with jumps ───────────────────────── */

export interface Pieces {
  /** Smooth pieces, each ending at the one-sided limits of the neighbouring jumps. */
  pieces: Pt[][]
  /** Vertical jump segments [x, yFrom, yTo]. */
  jumps: [number, number, number][]
  /** One-sided limits at the jumps: left and right values. */
  limits: { x: number; left: number; right: number }[]
}

/**
 * Samples `f` on [x0, x1] between its jumps. Jumps occur at `phases` + k·period (phases in [0, period)); each smooth piece
 * is evaluated slightly inside its ends so that the one-sided limits are used there.
 */
export function piecewise(f: (t: number) => number, period: number, phases: number[], x0: number, x1: number, perPiece = 80): Pieces {
  const eps = 1e-9 * period
  const cuts: number[] = []
  for (let k = Math.floor(x0 / period) - 1; k <= Math.ceil(x1 / period) + 1; k++) {
    for (const p of phases) {
      const x = p + k * period
      if (x > x0 + 1e-12 && x < x1 - 1e-12) cuts.push(x)
    }
  }
  cuts.sort((a, b) => a - b)
  const edges = [x0, ...cuts, x1]
  const pieces: Pt[][] = []
  const jumps: [number, number, number][] = []
  const limits: { x: number; left: number; right: number }[] = []
  for (let i = 0; i + 1 < edges.length; i++) {
    const a = edges[i]
    const b = edges[i + 1]
    // every piece is evaluated just inside its ends, so a jump is never sampled at its midpoint value
    const lo = a + eps
    const hi = b - eps
    const pts: Pt[] = []
    for (let j = 0; j <= perPiece; j++) {
      const x = lo + ((hi - lo) * j) / perPiece
      pts.push([x, f(x)])
    }
    pieces.push(pts)
    if (i > 0) {
      const left = pieces[i - 1][pieces[i - 1].length - 1][1]
      const right = pts[0][1]
      jumps.push([a, left, right])
      limits.push({ x: a, left, right })
    }
  }
  return { pieces, jumps, limits }
}

/* ───────────────────────── Fourier coefficients of the six functions of i11-1 ───────────────────────── */

export type FourierKey = 'square' | 'sawtooth' | 'triangle' | 'parabola' | 'onoff' | 'shifted'

export interface FourierFn {
  key: FourierKey
  name: string
  /** a0/2 */
  c0: number
  a: (n: number) => number
  b: (n: number) => number
  /** Mean square (1/2π)∫f². */
  M2: number
  /** All even harmonics are zero. */
  oddOnly: boolean
  hasJump: boolean
  /** Value of the plateau next to the jump that carries the overshoot (jump functions only). */
  plateau: number
  /** Size of the jump (positive). */
  jump: number
  /** Vertical range of the top panel. */
  y: [number, number]
  /** Interval searched for the highest point of S_N (jump functions only). */
  window: [number, number]
  profile: (t: number) => number
  phases: number[]
  /** Name of the leading coefficient: 'a' or 'b'. */
  lead: 'a' | 'b'
}

const odd = (n: number) => n % 2 === 1
/** (−1)^k for an integer k. */
const altSign = (k: number): number => (k % 2 === 0 ? 1 : -1)

export const FOURIER: Record<FourierKey, FourierFn> = {
  square: { key: 'square', name: 'Square wave', c0: 0, a: () => 0, b: (n) => (odd(n) ? 4 / (n * Math.PI) : 0), M2: 1, oddOnly: true, hasJump: true, plateau: 1, jump: 2, y: [-1.4, 1.4], window: [0, Math.PI], profile: sq, phases: [0, Math.PI], lead: 'b' },
  sawtooth: { key: 'sawtooth', name: 'Sawtooth', c0: 0, a: () => 0, b: (n) => (2 * (n % 2 ? 1 : -1)) / n, M2: (Math.PI * Math.PI) / 3, oddOnly: false, hasJump: true, plateau: Math.PI, jump: TWO_PI, y: [-4.2, 4.2], window: [Math.PI / 2, Math.PI], profile: (t) => wrapPi(t), phases: [Math.PI], lead: 'b' },
  triangle: { key: 'triangle', name: 'Triangle wave', c0: Math.PI / 2, a: (n) => (odd(n) ? -4 / (Math.PI * n * n) : 0), b: () => 0, M2: (Math.PI * Math.PI) / 3, oddOnly: true, hasJump: false, plateau: 0, jump: 0, y: [-0.5, 3.6], window: [0, Math.PI], profile: (t) => Math.abs(wrapPi(t)), phases: [], lead: 'a' },
  parabola: { key: 'parabola', name: 'Parabola', c0: (Math.PI * Math.PI) / 3, a: (n) => (4 * (n % 2 ? -1 : 1)) / (n * n), b: () => 0, M2: Math.PI ** 4 / 5, oddOnly: false, hasJump: false, plateau: 0, jump: 0, y: [-1, 10.5], window: [0, Math.PI], profile: (t) => wrapPi(t) ** 2, phases: [], lead: 'a' },
  onoff: { key: 'onoff', name: 'On-off wave', c0: 0.5, a: () => 0, b: (n) => (odd(n) ? 2 / (n * Math.PI) : 0), M2: 0.5, oddOnly: true, hasJump: true, plateau: 1, jump: 1, y: [-1.4, 1.4], window: [0, Math.PI], profile: (t) => (1 + sq(t)) / 2, phases: [0, Math.PI], lead: 'b' },
  shifted: { key: 'shifted', name: 'Shifted square', c0: 0, a: (n) => (odd(n) ? (4 / (n * Math.PI)) * altSign((n - 1) / 2) : 0), b: () => 0, M2: 1, oddOnly: true, hasJump: true, plateau: 1, jump: 2, y: [-1.4, 1.4], window: [0, Math.PI], profile: (t) => sq(t + Math.PI / 2), phases: [Math.PI / 2, (3 * Math.PI) / 2], lead: 'a' },
}
export const FOURIER_ORDER: FourierKey[] = ['square', 'sawtooth', 'triangle', 'parabola', 'onoff', 'shifted']

/** S_N(t) = a0/2 + Σ_{n=1}^{N} (a_n cos nt + b_n sin nt). */
export function partialSum(fn: FourierFn, N: number, t: number): number {
  let s = fn.c0
  for (let n = 1; n <= N; n++) s += fn.a(n) * Math.cos(n * t) + fn.b(n) * Math.sin(n * t)
  return s
}

/** Amplitude √(a_n² + b_n²). */
export const amplitude = (fn: FourierFn, n: number): number => Math.hypot(fn.a(n), fn.b(n))

/** rms error from (11.7): √(M2 − (a0/2)² − ½ Σ_{n≤N}(a_n² + b_n²)), the radicand floored at 0. */
export function rmsError(fn: FourierFn, N: number): number {
  let s = 0
  for (let n = 1; n <= N; n++) s += fn.a(n) ** 2 + fn.b(n) ** 2
  return Math.sqrt(Math.max(0, fn.M2 - fn.c0 * fn.c0 - 0.5 * s))
}

/** The first `count` nonzero coefficients, as [label, n, value]. */
export function firstCoefficients(fn: FourierFn, count = 5): { label: string; n: number; value: number }[] {
  const out: { label: string; n: number; value: number }[] = []
  for (let n = 1; out.length < count && n < 200; n++) {
    const v = fn.lead === 'a' ? fn.a(n) : fn.b(n)
    if (v !== 0) out.push({ label: `${fn.lead}${n}`, n, value: v })
  }
  return out
}

/** Largest value of f on [lo, hi] and where: grid search then golden-section refinement. */
export function maxOn(f: (t: number) => number, lo: number, hi: number, n = 2000): Pt {
  let bi = 0
  let bv = -Infinity
  for (let i = 0; i <= n; i++) {
    const v = f(lo + ((hi - lo) * i) / n)
    if (v > bv) {
      bv = v
      bi = i
    }
  }
  let a = lo + ((hi - lo) * Math.max(0, bi - 1)) / n
  let b = lo + ((hi - lo) * Math.min(n, bi + 1)) / n
  const g = (Math.sqrt(5) - 1) / 2
  let c = b - g * (b - a)
  let d = a + g * (b - a)
  let fc = f(c)
  let fd = f(d)
  for (let k = 0; k < 80; k++) {
    if (fc > fd) {
      b = d
      d = c
      fd = fc
      c = b - g * (b - a)
      fc = f(c)
    } else {
      a = c
      c = d
      fc = fd
      d = a + g * (b - a)
      fd = f(d)
    }
  }
  const x = (a + b) / 2
  const y = f(x)
  return y >= bv ? [x, y] : [lo + ((hi - lo) * bi) / n, bv]
}

export interface I111Info {
  rms: number
  coefficients: { label: string; n: number; value: number }[]
  /** Highest point of S_N next to a jump, or null for continuous functions. */
  peak: Pt | null
  overshoot: number | null
  overshootPct: number | null
  evenZero: boolean
}

export function i111Info(key: FourierKey, N: number): I111Info {
  const fn = FOURIER[key]
  const peak = fn.hasJump ? maxOn((t) => partialSum(fn, N, t), fn.window[0], fn.window[1]) : null
  const overshoot = peak ? peak[1] - fn.plateau : null
  return {
    rms: rmsError(fn, N),
    coefficients: firstCoefficients(fn),
    peak,
    overshoot,
    overshootPct: overshoot === null ? null : (100 * overshoot) / fn.jump,
    evenZero: fn.oddOnly && N % 2 === 0,
  }
}

export const I111_DEFAULT: { fn: FourierKey; N: number; error: boolean } = { fn: 'square', N: 9, error: false }
export const I111_N_BARS = 40

/* ───────────────────────── f11-1 / f11-3 ───────────────────────── */

export const F111_N = [1, 3, 9, 33] as const
/** Highest first peak of S_N of the unit square wave to the right of 0. */
export const f111Peak = (N: number): Pt => maxOn((t) => partialSum(FOURIER.square, N, t), 1e-6, Math.PI / 2 + 0.2)

/** S_10 of the sawtooth t on (−π, π): 2 Σ (−1)^(n+1) sin(nt)/n. */
export const f113Saw10 = (t: number): number => partialSum(FOURIER.sawtooth, 10, t)
export const F113_N = [9, 33, 99] as const

/* ───────────────────────── f11-2 (relatives of the square wave) ───────────────────────── */

export const SQ_ODD_N = 9
const oddSum = (t: number, f: (n: number, t: number) => number): number => {
  let s = 0
  for (let n = 1; n <= SQ_ODD_N; n += 2) s += f(n, t)
  return s
}
export const f112A = (t: number): number => sq(t)
export const f112B = (t: number): number => (1 + sq(t)) / 2
export const f112C = (t: number): number => sq(Math.PI * t)
export const f112D = (t: number): number => sq(t + Math.PI / 2)
export const f112AS = (t: number): number => (4 / Math.PI) * oddSum(t, (n, x) => Math.sin(n * x) / n)
export const f112BS = (t: number): number => 0.5 + (2 / Math.PI) * oddSum(t, (n, x) => Math.sin(n * x) / n)
export const f112CS = (t: number): number => (4 / Math.PI) * oddSum(t, (n, x) => Math.sin(n * Math.PI * x) / n)
export const f112DS = (t: number): number => (4 / Math.PI) * oddSum(t, (n, x) => (altSign((n - 1) / 2) * Math.cos(n * x)) / n)

/* ───────────────────────── f11-4 (x″ + 26x = sq t) ───────────────────────── */

export const F114_N = [1, 3, 5, 7, 9, 11] as const
export const F114_W0 = Math.sqrt(26)
export const f114In = (n: number): number => 4 / (n * Math.PI)
/** Signed coefficient of sin(nt) in the steady periodic solution. */
export const f114Coef = (n: number): number => 4 / (Math.PI * n * (26 - n * n))
export const f114Out = (n: number): number => Math.abs(f114Coef(n))
export const f114Gain = (w: number): number => 1 / Math.abs(26 - w * w)
export function f114Xsp(t: number): number {
  let s = 0
  for (let n = 1; n <= 99; n += 2) s += Math.sin(n * t) / (n * (26 - n * n))
  return (4 / Math.PI) * s
}

/* ───────────────────────── i11-2 ───────────────────────── */

export type I112Input = 'square' | 'triangle' | 'sawtooth' | 'onoff'
export const I112_INPUTS: { value: I112Input; label: string }[] = [
  { value: 'square', label: 'Square wave' },
  { value: 'triangle', label: 'Triangle wave' },
  { value: 'sawtooth', label: 'Sawtooth' },
  { value: 'onoff', label: 'On-off wave' },
]
export const I112_DEFAULT: { input: I112Input; w0: number; b: number } = { input: 'square', w0: 5, b: 0.4 }
export type I112State = typeof I112_DEFAULT
export const I112_NMAX = 99
export const I112_BARS = 15

export interface Harmonic {
  n: number
  /** Input amplitude √(a² + b²). */
  inAmp: number
  /** Gain 1/|p(in)| (null when p(in) = 0). */
  gain: number | null
  /** Phase lag in degrees (exactly 0 or 180 for b = 0); null when p(in) = 0. */
  lagDeg: number | null
  /** Output amplitude (0 when the harmonic is absent). */
  out: number
  /** Output harmonic as P cos nt + Q sin nt. */
  P: number
  Q: number
}

export interface I112Model {
  fn: FourierFn
  harmonics: Harmonic[]
  constant: number
  /** n at which b = 0 and ω0 = n and the input has a nonzero coefficient (no periodic solution). */
  noPeriodic: number | null
  /** n at which b = 0 and ω0 = n but the input has a zero coefficient. */
  absent: number | null
  dominant: number | null
  nearest: number | null
}

export function i112Model(s: I112State): I112Model {
  const fn = FOURIER[s.input]
  const w2 = s.w0 * s.w0
  const harmonics: Harmonic[] = []
  let noPeriodic: number | null = null
  let absent: number | null = null
  for (let n = 1; n <= I112_NMAX; n++) {
    const an = fn.a(n)
    const bn = fn.b(n)
    const inAmp = Math.hypot(an, bn)
    const re = w2 - n * n
    const exact = s.b === 0 && Math.abs(s.w0 - n) < 1e-9
    if (exact) {
      if (inAmp > 0) noPeriodic = noPeriodic ?? n
      else absent = absent ?? n
      harmonics.push({ n, inAmp, gain: null, lagDeg: null, out: 0, P: 0, Q: 0 })
      continue
    }
    const mag = Math.hypot(re, s.b * n)
    const gain = 1 / mag
    const phi = s.b === 0 ? (re > 0 ? 0 : Math.PI) : Math.atan2(s.b * n, re)
    const lagDeg = s.b === 0 ? (re > 0 ? 0 : 180) : (phi * 180) / Math.PI
    const c = Math.cos(phi)
    const sn = Math.sin(phi)
    harmonics.push({ n, inAmp, gain, lagDeg, out: gain * inAmp, P: gain * (an * c - bn * sn), Q: gain * (an * sn + bn * c) })
  }
  let dominant: number | null = null
  let best = 0
  let nearest: number | null = null
  let nd = Infinity
  for (const h of harmonics) {
    if (h.out > best * (1 + 1e-12)) {
      best = h.out
      dominant = h.n
    }
    if (h.inAmp > 0 && Math.abs(s.w0 - h.n) < nd - 1e-12) {
      nd = Math.abs(s.w0 - h.n)
      nearest = h.n
    }
  }
  return { fn, harmonics, constant: fn.c0 / w2, noPeriodic, absent, dominant, nearest }
}

/** Steady periodic response x_sp(t) = constant + Σ (P_n cos nt + Q_n sin nt). */
export function i112Response(m: I112Model, t: number): number {
  let s = m.constant
  for (const h of m.harmonics) if (h.out !== 0) s += h.P * Math.cos(h.n * t) + h.Q * Math.sin(h.n * t)
  return s
}

/** Gain curve 1/|p(iΩ)| for the oscillator; null where p = 0. */
export const i112GainCurve = (w0: number, b: number, W: number): number | null => {
  const mag = Math.hypot(w0 * w0 - W * W, b * W)
  return mag < 1e-12 ? null : 1 / mag
}

/** Log-axis mapping of a gain onto [0, 1] for the range 0.01 … 100 (null above/below is clamped by the caller). */
export const logFrac = (g: number): number => (Math.log10(g) + 2) / 4
