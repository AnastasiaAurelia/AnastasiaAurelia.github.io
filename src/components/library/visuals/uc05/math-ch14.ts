/**
 * UC05 chapter 14 — pure mathematics for f14-1 (a delayed impulse response), f14-4 and i14-1 (the stocked lake under
 * three input schedules, exact solutions) and i14-2 (closed-loop poles and weight function of s/(s² + (1 + g)s + 4)).
 */
import type { Pt } from './math-ch10'
import { niceRange } from './math-ch13'

export type { Pt }

/* ───────────────────────── f14-1 ───────────────────────── */

/** Unit impulse response of x′ + 3x = f. */
export const f141W = (t: number): number => (t > 0 ? Math.exp(-3 * t) : 0)
/** Response to δ(t − 2): w(t − 2). */
export const f141X = (t: number): number => f141W(t - 2)

/* ───────────────────────── stocking schedules (f14-4, i14-1) ───────────────────────── */

export type Scenario = 'single' | 'periodic' | 'impulse'
export const SCENARIOS: { value: Scenario; label: string }[] = [
  { value: 'single', label: 'single half-year' },
  { value: 'periodic', label: 'periodic on/off' },
  { value: 'impulse', label: 'impulse train' },
]
export interface LakeParams {
  k: number
  r: number
  A: number
}
export const LAKE_DEFAULT: LakeParams = { k: 2, r: 6, A: 1 }
export const LAKE_T_MAX = 6

/** Scenario 1: stocking at rate r on 0 < t < 1/2 only. */
export function xSingle({ k, r, A }: LakeParams, t: number): number {
  if (t < 0) return 0
  let x = A * Math.exp(-k * t) + (r / k) * (1 - Math.exp(-k * t))
  if (t >= 0.5) x -= (r / k) * (1 - Math.exp(-k * (t - 0.5)))
  return x
}
/** Scenario 2: rate r on 0 < t < 1/2, 1 < t < 3/2, … (sum of the switch terms with j/2 ≤ t). */
export function xPeriodic({ k, r, A }: LakeParams, t: number): number {
  if (t < 0) return 0
  let x = A * Math.exp(-k * t)
  for (let j = 0; j / 2 <= t + 1e-12; j++) x += (j % 2 === 0 ? 1 : -1) * (r / k) * (1 - Math.exp(-k * (t - j / 2)))
  return x
}
/** Scenario 3: a dump of r/2 at every integer time 0, 1, 2, …; at a dump time the value just after is returned. */
export function xImpulse({ k, r, A }: LakeParams, t: number): number {
  if (t < 0) return 0
  let x = A * Math.exp(-k * t)
  for (let j = 0; j <= t + 1e-12; j++) x += (r / 2) * Math.exp(-k * (t - j))
  return x
}
export function xOf(s: Scenario, p: LakeParams, t: number): number {
  return s === 'single' ? xSingle(p, t) : s === 'periodic' ? xPeriodic(p, t) : xImpulse(p, t)
}
/** The value just before an impulse time j (left limit), scenario 3. */
export function xImpulseLeft({ k, r, A }: LakeParams, t: number): number {
  let x = A * Math.exp(-k * t)
  for (let j = 0; j < t - 1e-12; j++) x += (r / 2) * Math.exp(-k * (t - j))
  return x
}

export interface LakeInfo {
  x3: number
  /** r/(2k), periodic and impulse schedules only. */
  average: number | null
  max: number | null
  min: number | null
  zero: boolean
  noStocking: boolean
}
/** Long-run cycle bounds: periodic (r/k)/(1 + e^{−k/2}) and ×e^{−k/2}; impulse (r/2)/(1 − e^{−k}) and ×e^{−k}. */
export function lakeBounds(s: Scenario, { k, r }: LakeParams): { max: number; min: number } | null {
  if (s === 'periodic') {
    const max = r / k / (1 + Math.exp(-k / 2))
    return { max, min: max * Math.exp(-k / 2) }
  }
  if (s === 'impulse') {
    const max = r / 2 / (1 - Math.exp(-k))
    return { max, min: max * Math.exp(-k) }
  }
  return null
}
export function lakeInfo(s: Scenario, p: LakeParams): LakeInfo {
  const b = p.r > 0 ? lakeBounds(s, p) : null
  return {
    x3: xOf(s, p, 3),
    average: s === 'single' ? null : p.r / (2 * p.k),
    max: b ? b.max : null,
    min: b ? b.min : null,
    zero: p.r === 0 && p.A === 0,
    noStocking: p.r === 0,
  }
}

/** Event times (jumps / corners) of the solution inside [0, 6], used for exact sampling and the vertical range. */
export function lakeBreaks(s: Scenario): number[] {
  if (s === 'single') return [0.5]
  if (s === 'periodic') return Array.from({ length: 12 }, (_, j) => (j + 1) / 2)
  return [1, 2, 3, 4, 5, 6]
}

/** Pieces of the solution for plotting: continuous stretches (impulse: broken at every dump). */
export function lakePieces(s: Scenario, p: LakeParams, tMax = LAKE_T_MAX, perPiece = 40): Pt[][] {
  const cuts = [0, ...lakeBreaks(s).filter((c) => c < tMax), tMax]
  const out: Pt[][] = []
  for (let i = 0; i + 1 < cuts.length; i++) {
    const a = cuts[i]
    const b = cuts[i + 1]
    const pts: Pt[] = []
    for (let q = 0; q <= perPiece; q++) {
      const t = a + ((b - a) * q) / perPiece
      let v: number
      if (s === 'impulse') v = q === perPiece ? xImpulseLeft(p, t) : xImpulse(p, t)
      else v = xOf(s, p, t)
      pts.push([t, v])
    }
    out.push(pts)
  }
  return out
}

/** Vertical range for i14-1: 0 to 1.1 × max x on [0, 6], rounded up to a whole number (at least 1). */
export function lakeTop(s: Scenario, p: LakeParams): number {
  let m = 0
  const ts = [0, ...lakeBreaks(s), LAKE_T_MAX]
  for (const t of ts) m = Math.max(m, xOf(s, p, Math.min(t, LAKE_T_MAX)))
  for (let i = 0; i <= 600; i++) m = Math.max(m, xOf(s, p, (LAKE_T_MAX * i) / 600))
  return Math.max(1, Math.ceil(1.1 * m - 1e-9))
}

/** Input shapes for the strip under the curve: rate boxes (scenarios 1, 2) as [t0, t1] on-intervals. */
export function lakeOnIntervals(s: Scenario, tMax = LAKE_T_MAX): [number, number][] {
  if (s === 'single') return [[0, 0.5]]
  const out: [number, number][] = []
  for (let j = 0; j < 2 * tMax; j += 2) out.push([j / 2, Math.min(tMax, j / 2 + 0.5)])
  return out
}

/* f14-4 marks (k = 2, r = 6, A = 1) */
export const F144_P: LakeParams = LAKE_DEFAULT
export const F144_MARKS = {
  single: [0.5, 1],
  periodic: [0.5, 1, 1.5, 2, 2.5],
  impulse: [1, 2],
} as const

/* ───────────────────────── i14-2 ───────────────────────── */

export const I142_DEFAULT = { g: 0 }
export const I142_T_MAX = 8
export const I142_CLIP = 1000
const EPS = 1e-9

export type Behaviour = 'oscillating, decaying' | 'critically damped' | 'overdamped, decaying' | 'oscillating, growing' | 'growing' | 'undamped oscillation'
export interface Roots {
  /** Complex pair (re ± i im) or two real roots (im = 0 and re1/re2). */
  complex: boolean
  re: number
  im: number
  r1: number
  r2: number
  double: boolean
}
/** Roots of s² + (1 + g)s + 4. */
export function i142Roots(g: number): Roots {
  const p = 1 + g
  const disc = p * p - 16
  if (Math.abs(disc) < EPS) return { complex: false, re: -p / 2, im: 0, r1: -p / 2, r2: -p / 2, double: true }
  if (disc < 0) return { complex: true, re: -p / 2, im: Math.sqrt(-disc) / 2, r1: -p / 2, r2: -p / 2, double: false }
  const q = Math.sqrt(disc)
  return { complex: false, re: -p / 2, im: 0, r1: (-p + q) / 2, r2: (-p - q) / 2, double: false }
}
export function i142Behaviour(g: number): Behaviour {
  const p = 1 + g
  if (Math.abs(p) < EPS) return 'undamped oscillation'
  if (Math.abs(Math.abs(p) - 4) < EPS) return 'critically damped'
  if (p * p < 16) return p > 0 ? 'oscillating, decaying' : 'oscillating, growing'
  return p > 4 ? 'overdamped, decaying' : 'growing'
}
/** Closed-loop weight function w_g(t) = L⁻¹[ s/(s² + (1 + g)s + 4) ]. */
export function i142W(g: number, t: number): number {
  const p = 1 + g
  const R = i142Roots(g)
  if (R.double) return (1 - (p * t) / 2) * Math.exp((-p * t) / 2)
  if (R.complex) {
    const alpha = p / 2
    const beta = Math.sqrt(4 - alpha * alpha)
    return Math.exp(-alpha * t) * (Math.cos(beta * t) - (alpha / beta) * Math.sin(beta * t))
  }
  return (R.r1 * Math.exp(R.r1 * t) - R.r2 * Math.exp(R.r2 * t)) / (R.r1 - R.r2)
}
/** Roots as text with 3 decimals: "−0.500 ± 1.936 i" or "−0.628 and −6.372" (double: "−2.000 (double)"). */
export function i142RootText(g: number, f: (v: number, d: number) => string): string {
  const R = i142Roots(g)
  if (R.complex) return `${f(R.re, 3)} ± ${f(R.im, 3)} i`
  if (R.double) return `${f(R.r1, 3)} (double root)`
  return `${f(R.r1, 3)} and ${f(R.r2, 3)}`
}
export interface I142Range {
  lo: number
  hi: number
  step: number
  clipped: boolean
}
export function i142Range(g: number): I142Range {
  let mn = -0.1
  let mx = 1
  for (let i = 0; i <= 400; i++) {
    const v = i142W(g, (I142_T_MAX * i) / 400)
    if (Number.isFinite(v)) {
      mn = Math.min(mn, v)
      mx = Math.max(mx, v)
    }
  }
  const clipped = mx > I142_CLIP || mn < -I142_CLIP
  const r = niceRange(Math.max(mn * 1.1, -I142_CLIP), Math.min(mx * 1.1, I142_CLIP))
  return { lo: r.lo, hi: Math.min(r.hi, I142_CLIP), step: r.step, clipped }
}
/** Snap a gain to one decimal so the equality tests at 1 + g = 0, ±4 are exact. */
export const snapG = (g: number): number => Math.round(g * 10) / 10
