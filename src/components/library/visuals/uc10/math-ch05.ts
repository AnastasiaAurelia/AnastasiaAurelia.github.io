/**
 * UC10 chapter 5 — pure mathematics for i5-1 (loop signs), i5-2 (goal seeking with a perception delay),
 * f5-3 (Bass adoption), f5-4 (three futures) and the loop tables of f5-2, f5-5 and f5-7.
 */

/* ───────────── loop type from link signs ───────────── */

export type Sign = 1 | -1

export const negativeCount = (signs: readonly number[]) => signs.filter((s) => s < 0).length
/** Reinforcing when the number of negative links is even, balancing when it is odd. */
export const loopType = (signs: readonly number[]): 'R' | 'B' => (negativeCount(signs) % 2 === 0 ? 'R' : 'B')

/* ───────────── i5-1 ───────────── */

export const I51_MAG = [1.2, 0.8, 1.5, 0.9] as const
export const I51_DEFAULT: Sign[] = [1, 1, 1, 1]

export interface I51Result {
  mneg: number
  type: 'R' | 'B'
  /** Loop gain g = product of s_i m_i. */
  gain: number
  /** Change at A after 0, 1 and 2 trips of a +1 push. */
  push: [number, number, number]
  sens: number[]
}

export function i51(signs: readonly Sign[]): I51Result {
  const sens = signs.map((s, i) => s * I51_MAG[i])
  const gain = sens.reduce((a, b) => a * b, 1)
  return { mneg: negativeCount(signs), type: loopType(signs), gain, push: [1, gain, gain * gain], sens }
}

/* ───────────── i5-2: dx/dt = (G − P)/τ, dP/dt = (x − P)/T ───────────── */

export const I52_G = 100
export const I52_DEFAULT = { tau: 2, T: 2 }

export type Damping = 'under' | 'critical' | 'over'

export interface Delay2 {
  tau: number
  T: number
  zeta: number
  kind: Damping
  /** x(t), dx/dt(t) */
  x: (t: number) => number
  dx: (t: number) => number
  /** P(t) = G − τ dx/dt */
  P: (t: number) => number
  /** First maximum of x, or null when x never exceeds G. */
  peak: { t: number; value: number } | null
}

export function delay2(tau: number, T: number, G = I52_G): Delay2 {
  const alpha = 1 / (2 * T)
  const w0sq = 1 / (tau * T)
  const zeta = 0.5 * Math.sqrt(tau / T)
  const k = G / tau - alpha * G
  let y: (t: number) => number
  let dy: (t: number) => number
  let kind: Damping
  let peak: Delay2['peak'] = null
  if (Math.abs(zeta - 1) < 1e-9) {
    kind = 'critical'
    y = (t) => Math.exp(-alpha * t) * (-G + k * t)
    dy = (t) => Math.exp(-alpha * t) * (-alpha * (-G + k * t) + k)
  } else if (zeta < 1) {
    kind = 'under'
    const om = Math.sqrt(w0sq - alpha * alpha)
    const B = k / om
    y = (t) => Math.exp(-alpha * t) * (-G * Math.cos(om * t) + B * Math.sin(om * t))
    dy = (t) => Math.exp(-alpha * t) * ((alpha * G + B * om) * Math.cos(om * t) + (G * om - alpha * B) * Math.sin(om * t))
    // dy = 0  ⇔  a cos θ + b sin θ = 0 with θ = ω t in (0, π)
    const a = alpha * G + B * om
    const b = G * om - alpha * B
    const th = Math.atan2(a, -b)
    const tp = th / om
    peak = { t: tp, value: G + y(tp) }
  } else {
    kind = 'over'
    const root = Math.sqrt(alpha * alpha - w0sq)
    const r1 = -alpha + root
    const r2 = -alpha - root
    const c1 = (G / tau + G * r2) / (r1 - r2)
    const c2 = -G - c1
    y = (t) => c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t)
    dy = (t) => c1 * r1 * Math.exp(r1 * t) + c2 * r2 * Math.exp(r2 * t)
  }
  return { tau, T, zeta, kind, x: (t) => G + y(t), dx: dy, P: (t) => G - tau * dy(t), peak }
}

export interface I52Result extends Delay2 {
  overshootPct: number | null
  typeText: string
}

export function i52(tau: number, T: number): I52Result {
  const d = delay2(tau, T)
  return {
    ...d,
    overshootPct: d.peak ? ((d.peak.value - I52_G) / I52_G) * 100 : null,
    typeText: d.kind === 'under' ? 'oscillates (underdamped)' : d.kind === 'critical' ? 'critical' : 'overdamped',
  }
}

/** Brute-force Euler check of the closed form (used by the tests). */
export function eulerDelay2(tau: number, T: number, tEnd: number, dt = 0.0005): { t: number[]; x: number[]; P: number[] } {
  let x = 0
  let P = 0
  const t = [0]
  const xs = [0]
  const Ps = [0]
  const n = Math.round(tEnd / dt)
  for (let i = 1; i <= n; i++) {
    const dx = (I52_G - P) / tau
    const dP = (x - P) / T
    x += dx * dt
    P += dP * dt
    t.push(i * dt)
    xs.push(x)
    Ps.push(P)
  }
  return { t, x: xs, P: Ps }
}

/** Plot range for x: at least 0..120 and above the peak. */
export function i52YMax(peak: number | null): number {
  const top = Math.max(120, peak ?? 0) * 1.05
  return Math.ceil(top / 20) * 20
}

/* ───────────── f5-3: Bass adoption ───────────── */

export const BASS = { N: 1000, a: 0.02, q: 0.5 }

/** Adopted fraction F(t) = (1 − e^{−(a+q) t}) / (1 + (q/a) e^{−(a+q) t}), F(0) = 0. */
export const bassF = (t: number, a = BASS.a, q = BASS.q) => (1 - Math.exp(-(a + q) * t)) / (1 + (q / a) * Math.exp(-(a + q) * t))
export const bassA = (t: number) => BASS.N * bassF(t)
/** Adoption rate (a + q F)(1 − F) N. */
export const bassRate = (t: number) => {
  const F = bassF(t)
  return (BASS.a + BASS.q * F) * (1 - F) * BASS.N
}
export const bassAdvertising = (t: number) => BASS.a * (1 - bassF(t)) * BASS.N
export const bassWordOfMouth = (t: number) => BASS.q * bassF(t) * (1 - bassF(t)) * BASS.N
/** Time at which the adopted fraction equals F (inverse of bassF). */
export function bassTimeOf(F: number, a = BASS.a, q = BASS.q): number {
  // F (1 + (q/a) E) = 1 − E, E = e^{−(a+q) t}  ⇒  E = (1 − F) / (1 + (q/a) F)
  return -Math.log((1 - F) / (1 + (q / a) * F)) / (a + q)
}
export const BASS_PEAK_FRACTION = (1 - BASS.a / BASS.q) / 2
export const BASS_PEAK_TIME = bassTimeOf(BASS_PEAK_FRACTION)
/** Word of mouth first exceeds advertising when q F > a, i.e. F = a / q. */
export const BASS_CROSS_FRACTION = BASS.a / BASS.q
export const BASS_CROSS_TIME = bassTimeOf(BASS_CROSS_FRACTION)

/* ───────────── f5-4: three futures ───────────── */

export type Future = 'plateau' | 'erosion' | 'reinvention'

/** dU/dt = k U (1 − U/C) − d U, Euler dt = 0.01, U(0) = 1; the parameters switch at year 12. Returns U at every step. */
export function runFuture(kind: Future, dt = 0.01, years = 24, k = 0.9): { t: number[]; U: number[] } {
  const n = Math.round(years / dt)
  const switchStep = Math.round(12 / dt)
  let U = 1
  const t = [0]
  const out = [1]
  for (let i = 0; i < n; i++) {
    const late = i >= switchStep
    const C = kind === 'reinvention' && late ? 3500 : 2000
    const d = kind === 'erosion' && late ? 0.25 : 0
    U += (k * U * (1 - U / C) - d * U) * dt
    t.push((i + 1) * dt)
    out.push(U)
  }
  return { t, U: out }
}
export const equilibrium = (C: number, d: number, k = 0.9) => C * (1 - d / k)

/* ───────────── loop tables ───────────── */

export interface LoopDef {
  code: string
  name: string
  /** Signs of the links round the loop, in order. */
  signs: Sign[]
  /** Variables round the loop, in order (informative). */
  path: string[]
  /** Expected type as stated in the chapter. */
  type: 'R' | 'B'
}

export const FACEBOOK_LOOPS: LoopDef[] = [
  { code: 'R1', name: 'Word of mouth', signs: [1, 1, 1], path: ['Active Users', 'Invitations and Tags', 'Join Rate'], type: 'R' },
  { code: 'R2', name: 'Network value', signs: [1, 1, 1, 1], path: ['Active Users', 'Friends Already on Site', 'Appeal of Site', 'Join Rate'], type: 'R' },
  { code: 'R3', name: 'Content', signs: [1, 1, 1, 1], path: ['Active Users', 'Content Shared', 'Appeal of Site', 'Join Rate'], type: 'R' },
  { code: 'R4', name: 'Reinvested revenue', signs: [1, 1, 1, 1, 1], path: ['Active Users', 'Advertising Revenue', 'Product and Marketing Spending', 'Appeal of Site', 'Join Rate'], type: 'R' },
  { code: 'B1', name: 'Market saturation', signs: [-1, 1, 1], path: ['Active Users', 'Potential Users', 'Join Rate'], type: 'B' },
  { code: 'B2', name: 'Ad clutter', signs: [1, 1, -1, 1, 1], path: ['Active Users', 'Advertising Revenue', 'Ad Load', 'Appeal of Site', 'Join Rate'], type: 'B' },
  { code: 'B3', name: 'Privacy backlash', signs: [1, -1, 1, 1], path: ['Active Users', 'Privacy Concern', 'Appeal of Site', 'Join Rate'], type: 'B' },
  { code: 'B4', name: "Competitor response", signs: [1, -1, 1], path: ['Active Users', "Competitors' Appeal", 'Join Rate'], type: 'B' },
]

export const HOUSING_MARKET_LOOPS: LoopDef[] = [
  { code: 'B1', name: 'Affordability and clearing', signs: [-1, -1, -1], path: ['Price', 'Demand for Houses', 'Houses for Sale'], type: 'B' },
  { code: 'B2', name: 'Construction response', signs: [1, 1, -1], path: ['Price', 'Housing Starts', 'Houses for Sale'], type: 'B' },
]

export const HOUSING_BUBBLE_LOOPS: LoopDef[] = [
  { code: 'R1', name: 'Capital-gains expectations', signs: [1, 1, -1, -1], path: ['Real House Price', 'Expected Appreciation', 'Demand for Houses', 'Unsold Inventory'], type: 'R' },
  { code: 'R2', name: 'Easy credit', signs: [1, 1, -1, -1], path: ['Real House Price', 'Credit Availability', 'Demand for Houses', 'Unsold Inventory'], type: 'R' },
  { code: 'R3', name: 'Fee chasing', signs: [1, 1, 1], path: ['Demand for Houses', 'Housing Finance Industry', 'Credit Availability'], type: 'R' },
  { code: 'B1', name: 'Affordability and clearing', signs: [-1, -1, -1], path: ['Real House Price', 'Demand for Houses', 'Unsold Inventory'], type: 'B' },
  { code: 'B2', name: 'Construction response', signs: [1, 1, -1], path: ['Real House Price', 'Housing Starts', 'Unsold Inventory'], type: 'B' },
  { code: 'R4', name: 'Foreclosure spiral', signs: [-1, 1, -1], path: ['Real House Price', 'Foreclosures', 'Unsold Inventory'], type: 'R' },
  { code: 'R5', name: 'Credit crunch', signs: [-1, -1, 1, -1, -1], path: ['Real House Price', 'Foreclosures', 'Credit Availability', 'Demand for Houses', 'Unsold Inventory'], type: 'R' },
]
