/**
 * UC05 chapter 8 — pure mathematics for f8-1 … f8-5, i8-1 (p(iω), gain and phase lag) and i8-2 (steady state +
 * transient of m x″ + b x′ + k x = B cos ωt). Free solutions come from math-ch07 (exact, from the roots).
 */
import { decayRate, rootsOf, solution, type Pt, type Roots, type Sol } from './math-ch07'

/** p(iω) = (k − m ω²) + i b ω as [re, im]. */
export const pOf = (m: number, b: number, k: number, w: number): Pt => [k - m * w * w, b * w]

/** Phase lag φ = atan2(bω, k − mω²) in [0, π] (for b, ω ≥ 0). */
export const phaseLag = (m: number, b: number, k: number, w: number): number => Math.atan2(b * w, k - m * w * w)

/** |p(iω)| and the gain 1/|p(iω)|; null where p(iω) = 0 (resonance of the undamped system). */
export function gainOf(m: number, b: number, k: number, w: number): number | null {
  const [re, im] = pOf(m, b, k, w)
  const mag = Math.hypot(re, im)
  return mag < 1e-9 ? null : 1 / mag
}

/* ───────────────────────── f8-1 (m = 1, b = 1, k = 2) ───────────────────────── */

export const F81 = { m: 1, b: 1, k: 2 }
/** Marked frequencies: ω = 0, 1, √2, 2, 3 and the point p(iω) they map to. */
export const F81_MARKS: { w: number; label: string }[] = [
  { w: 0, label: '0' },
  { w: 1, label: '1' },
  { w: Math.SQRT2, label: '√2' },
  { w: 2, label: '2' },
  { w: 3, label: '3' },
]
export const f81P = (w: number): Pt => pOf(F81.m, F81.b, F81.k, w)

/* ───────────────────────── f8-2 (m = 1, k = 4) ───────────────────────── */

export const F82_B = [0.4, 1, 2, 4] as const
export const f82Gain = (b: number, w: number): number => 1 / Math.hypot(4 - w * w, b * w)
export const f82Phase = (b: number, w: number): number => Math.atan2(b * w, 4 - w * w)
/** Peak of the gain of m = 1, k = 4 at damping b (only when b² < 8): ω = √(4 − b²/2). */
export const f82PeakW = (b: number): number | null => (b * b < 8 ? Math.sqrt(4 - (b * b) / 2) : null)

/* ───────────────────────── f8-3 (resonance of x″ + 4x) ───────────────────────── */

export const F83_OMEGAS = [3, 2.5, 2.1] as const
export const f83Xp = (w: number, t: number): number => Math.cos(w * t) / (4 - w * w)
export const f83Resonant = (t: number): number => (t / 4) * Math.sin(2 * t)

/* ───────────────────────── f8-4 (stability) ───────────────────────── */

export const F84_B = [-1, 0, 1] as const
/** x(t) of x″ + b x′ + 4x = 0, x(0) = 1, x′(0) = 0. */
export const f84Sol = (b: number): Sol => solution(1, b, 4, 1, 0)
export const f84OmegaD = (b: number): number => Math.sqrt(4 - (b * b) / 4)
/** Envelope factor √(1 + b²/(4ω_d²)) of the amplitude form. */
export const f84EnvFactor = (b: number): number => Math.sqrt(1 + (b * b) / (4 * f84OmegaD(b) ** 2))

/* ───────────────────────── f8-5 (x″ + 2x′ + 5x = 5 cos 2t) ───────────────────────── */

export const f85Xp = (t: number): number => (5 / 17) * (Math.cos(2 * t) + 4 * Math.sin(2 * t))
export const f85Xa = (t: number): number => f85Xp(t) + Math.exp(-t) * (-(5 / 17) * Math.cos(2 * t) - (45 / 34) * Math.sin(2 * t))
export const f85Xb = (t: number): number => f85Xp(t) + Math.exp(-t) * ((46 / 17) * Math.cos(2 * t) - (14 / 17) * Math.sin(2 * t))
export const f85In = (t: number): number => 5 * Math.cos(2 * t)
export const F85_AMP = 5 / Math.sqrt(17)

/* ───────────────────────── i8-1 ───────────────────────── */

export const I81_DEFAULT = { m: 1, b: 1, k: 4, w: 1.5 }
export type I81State = typeof I81_DEFAULT

export interface I81Info {
  re: number
  im: number
  mag: number
  /** p(iω) = 0 (undamped, driven at ω₀) */
  resonance: boolean
  gain: number | null
  phi: number | null
  deg: number | null
  /** φ/ω; null at ω = 0 and at resonance */
  timeLag: number | null
  omega0: number
  stable: boolean
}

export function i81Info(s: I81State): I81Info {
  const [re, im] = pOf(s.m, s.b, s.k, s.w)
  const mag = Math.hypot(re, im)
  const resonance = mag < 1e-9
  const phi = resonance ? null : Math.atan2(im, re)
  return {
    re,
    im,
    mag,
    resonance,
    gain: resonance ? null : 1 / mag,
    phi,
    deg: phi === null ? null : (phi * 180) / Math.PI,
    timeLag: phi === null || s.w === 0 ? null : phi / s.w,
    omega0: Math.sqrt(s.k / s.m),
    stable: s.b > 0,
  }
}

/**
 * Window of the complex-plane panel (equal axes): the specified −20…20 by −2…14 by default, enlarged
 * (same shape) when the current point, the origin or k would fall outside it.
 */
export function i81Window(s: I81State): { x: Pt; y: Pt } {
  const [re, im] = pOf(s.m, s.b, s.k, s.w)
  const X = Math.max(20, niceCeil(1.15 * Math.max(Math.abs(re), Math.abs(im) / 0.7, Math.abs(s.k))))
  return { x: [-X, X], y: [-0.1 * X, 0.7 * X] }
}

/** Number with `sig` significant digits but at least `min` decimals (1.75 → "1.75", 2.3049 → "2.305"), true minus. */
export function sigText(v: number, sig = 4, min = 2): string {
  if (!Number.isFinite(v)) return 'not applicable'
  if (v === 0) return (0).toFixed(min)
  const mag = Math.floor(Math.log10(Math.abs(v)))
  const dec = Math.max(min, sig - 1 - mag)
  const r = Number(v.toFixed(dec))
  let s = (Object.is(r, -0) ? 0 : r).toFixed(dec)
  // drop trailing zeros beyond the minimum number of decimals (1.750 → 1.75)
  for (let d = dec; d > min && s.endsWith('0'); d--) s = s.slice(0, -1)
  return s.replace('-', '−')
}

/** Smallest of 1, 2, 5 × 10^n that is ≥ v. */
export function niceCeil(v: number): number {
  const p = 10 ** Math.floor(Math.log10(v))
  for (const m of [1, 2, 5, 10]) if (m * p >= v - 1e-12) return m * p
  return 10 * p
}

/* ───────────────────────── i8-2 ───────────────────────── */

export const I82_DEFAULT = { m: 1, b: 2, k: 5, B: 5, w: 2, x0: 0, v0: 0 }
export type I82State = typeof I82_DEFAULT
export const I82_T = 20
export const I82_CAP = 50

export interface I82Model {
  roots: Roots
  stable: boolean
  /** b = 0 and ω = √(k/m): p(iω) = 0 */
  resonance: boolean
  /** b = 0 away from resonance: no decay, no steady state in the strict sense */
  undamped: boolean
  unstable: boolean
  gain: number | null
  amp: number | null
  phi: number | null
  xp0: number | null
  /** m x″ + b x′ + k x = B cos ωt: the particular solution (resonant form at resonance) */
  xp: (t: number) => number
  xh: (t: number) => number
  x: (t: number) => number
  input: (t: number) => number
  /** decay rate b/(2m) of the transient (only meaningful for b > 0) */
  p: number
  t1pct: number | null
  /** λ = −max Re(roots) */
  lambda: number
}

export function i82Model(s: I82State): I82Model {
  const b = Math.abs(s.b) < 1e-9 ? 0 : s.b
  const { m, k, B, w } = s
  const P = k - m * w * w
  const Q = b * w
  const resonance = b === 0 && Math.abs(P) < 1e-9 * Math.max(1, k)
  const den = P * P + Q * Q
  let xp: (t: number) => number
  let xpv: (t: number) => number
  if (resonance) {
    xp = (t) => (B * t * Math.sin(w * t)) / (2 * m * w)
    xpv = (t) => (B / (2 * m * w)) * (Math.sin(w * t) + w * t * Math.cos(w * t))
  } else {
    xp = (t) => (B * (P * Math.cos(w * t) + Q * Math.sin(w * t))) / den
    xpv = (t) => (B * w * (-P * Math.sin(w * t) + Q * Math.cos(w * t))) / den
  }
  const hom = solution(m, b, k, s.x0 - xp(0), s.v0 - xpv(0))
  const p = b / (2 * m)
  const gain = resonance ? null : 1 / Math.sqrt(den)
  return {
    roots: rootsOf(m, b, k),
    stable: b > 0,
    resonance,
    undamped: b === 0,
    unstable: b < 0,
    gain,
    amp: gain === null ? null : B * gain,
    phi: resonance ? null : Math.atan2(Q, P),
    xp0: resonance ? null : xp(0),
    xp,
    xh: hom.x,
    x: (t) => xp(t) + hom.x(t),
    input: (t) => B * Math.cos(w * t),
    p,
    t1pct: b > 0 ? Math.log(100) / p : null,
    lambda: decayRate(m, b, k),
  }
}
