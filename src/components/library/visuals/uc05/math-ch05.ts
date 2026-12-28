/**
 * UC05 chapter 5 — pure mathematics for f5-1 … f5-4, i5-1 (first-order system driven by a cosine) and i5-2
 * (Bode plots of the first-order system).
 */

export type Pt = [number, number]

/* ───────────────────────── f5-1: x' + 2x = 2 cos 2t ───────────────────────── */

export const F51_K = 2
export const F51_X0 = [2, 0, -1.5] as const
/** Steady state x_p = (cos 2t + sin 2t)/2 = (1/√2) cos(2t − π/4). */
export const f51Steady = (t: number): number => (Math.cos(2 * t) + Math.sin(2 * t)) / 2
export const F51_AMPLITUDE = 1 / Math.SQRT2
/** x_p(t) written as the single cosine (1/√2) cos(2t − π/4). */
export const f51SteadyCos = (t: number): number => F51_AMPLITUDE * Math.cos(2 * t - Math.PI / 4)
/** The constant C of x = x_p + C e^(−2t) for x(0) = x0: C = x0 − x_p(0) = x0 − 1/2. */
export const f51C = (x0: number): number => x0 - f51Steady(0)
export const f51X = (x0: number, t: number): number => f51Steady(t) + f51C(x0) * Math.exp(-F51_K * t)
export const f51Input = (t: number): number => 2 * Math.cos(2 * t)
/** Largest transient left at time t over the three starting values. */
export const f51MaxTransient = (t: number): number => Math.max(...F51_X0.map((x0) => Math.abs(f51C(x0)))) * Math.exp(-F51_K * t)

/* ───────────────────────── f5-2: box of heat ───────────────────────── */

export const F52 = { k: 0.5, a: 2, b: 5, level: 20, y0: 0 }
export const f52Input = (t: number): number => (t >= F52.a && t <= F52.b ? F52.level : 0)
/** Response of y' + k y = k q(t) to the box input, y(0) = 0. */
export function f52Response(t: number): number {
  const { k, a, b, level } = F52
  if (t < a) return 0
  if (t <= b) return level - level * Math.exp(-k * (t - a))
  return level * Math.exp(-k * (t - b)) - level * Math.exp(-k * (t - a))
}

/* ───────────────────────── f5-3 / i5-1: gain and phase ───────────────────────── */

/** g = k/√(k² + ω²). */
export const gain = (k: number, w: number): number => k / Math.hypot(k, w)
/** φ = atan2(ω, k) ∈ [0, π/2] for k, ω ≥ 0. */
export const phaseLag = (k: number, w: number): number => Math.atan2(w, k)
/** Complex gain of the normalised system: kH = k/(k + iω) = (k² − i k ω)/(k² + ω²). */
export const normalisedGain = (k: number, w: number): [number, number] => {
  const d = k * k + w * w
  return [(k * k) / d, (-k * w) / d]
}
/** H = 1/(k + iω) = (k − iω)/(k² + ω²). */
export const complexGain = (k: number, w: number): [number, number] => {
  const d = k * k + w * w
  return [k / d, -w / d]
}

export const F53 = { k: 3, w: 4 }

/* ───────────────────────── f5-4 ───────────────────────── */

export const F54_K = [0.25, 0.5, 0.75, 1, 1.25, 1.5] as const
/** −φ(ω)/π, the phase shift in multiples of π (negative). */
export const phaseShiftPi = (k: number, w: number): number => -Math.atan(w / k) / Math.PI
export const F54_CORNER_GAIN = Math.SQRT1_2

/* ───────────────────────── i5-1 ───────────────────────── */

export const I51_DEFAULT = { k: 2, w: 2, x0: 0 }
export const I51_T_END = 20
export const I51_Y = 1.5

/** x(t) = g cos(ωt − φ) + (x0 − g cos φ) e^(−kt) for x' + kx = k cos ωt. */
export function i51Output(k: number, w: number, x0: number, t: number): number {
  const g = gain(k, w)
  const phi = phaseLag(k, w)
  return g * Math.cos(w * t - phi) + (x0 - g * Math.cos(phi)) * Math.exp(-k * t)
}
export const i51Steady = (k: number, w: number, t: number): number => gain(k, w) * Math.cos(w * t - phaseLag(k, w))
export const i51Input = (w: number, t: number): number => Math.cos(w * t)

export interface I51Info {
  g: number
  phi: number
  phiDeg: number
  lag: number
  period: number
  tau: number
  gainRe: number
  gainIm: number
  /** The time-lag marker (t = 0 → t = φ/ω) fits in the window. */
  lagVisible: boolean
}

export function i51Info(k: number, w: number): I51Info {
  const phi = phaseLag(k, w)
  const [re, im] = normalisedGain(k, w)
  const lag = phi / w
  return { g: gain(k, w), phi, phiDeg: (phi * 180) / Math.PI, lag, period: (2 * Math.PI) / w, tau: 1 / k, gainRe: re, gainIm: im, lagVisible: lag < I51_T_END }
}

/** Residual x' + kx − k cos ωt of the formula at time t (x' from the derivative of the formula); zero up to rounding. */
export function i51Residual(k: number, w: number, x0: number, t: number): number {
  const g = gain(k, w)
  const phi = phaseLag(k, w)
  const c = x0 - g * Math.cos(phi)
  const x = i51Output(k, w, x0, t)
  const dx = -g * w * Math.sin(w * t - phi) - k * c * Math.exp(-k * t)
  return dx + k * x - k * Math.cos(w * t)
}

/* ───────────────────────── i5-2: Bode ───────────────────────── */

export const I52_DEFAULT = { k: 1, wm: 1, db: false, asym: true }
export const BODE_LOG_RANGE: [number, number] = [-2, 2]

/** Gain in decibels, 20 log10 g (= −10 log10(1 + (ω/k)²), never −∞ for positive k, ω). */
export const gainDb = (k: number, w: number): number => -10 * Math.log10(1 + (w / k) * (w / k))
/** Phase lag in degrees, atan(ω/k) · 180/π, in (0, 90). */
export const phaseDeg = (k: number, w: number): number => (Math.atan(w / k) * 180) / Math.PI
/** Gain asymptote: 1 for ω ≤ k, k/ω for ω ≥ k. */
export const gainAsymptote = (k: number, w: number): number => (w <= k ? 1 : k / w)
/** Phase asymptote in degrees: 0 below k/10, 90 above 10k, the straight line through (k, 45) in log ω between. */
export function phaseAsymptoteDeg(k: number, w: number): number {
  if (w <= k / 10) return 0
  if (w >= 10 * k) return 90
  return 45 + 45 * Math.log10(w / k)
}

export interface BodeInfo {
  ratio: number
  g: number
  db: number
  phiDeg: number
  phiRad: number
  asym: number
  /** (asymptote − exact)/exact in percent. */
  relErrPct: number
  atCorner: boolean
}

export function bodeInfo(k: number, w: number): BodeInfo {
  const g = gain(k, w)
  const asym = gainAsymptote(k, w)
  return {
    ratio: w / k,
    g,
    db: gainDb(k, w),
    phiDeg: phaseDeg(k, w),
    phiRad: Math.atan(w / k),
    asym,
    relErrPct: ((asym - g) / g) * 100,
    atCorner: Math.abs(w / k - 1) < 1e-9,
  }
}
