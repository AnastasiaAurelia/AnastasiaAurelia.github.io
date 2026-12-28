/**
 * UC02 chapter 5 — pure mathematics for f5-1 … f5-4, i5-1 and i5-2 (continuous random variables).
 * No React: every number is unit-tested against the chapter's Python check values.
 */
import { normCdf, normPdf, normSf } from './math-ch10'

/* ───────────── f5-1: f(x) = x²/9 on [0, 3] ───────────── */

export const dens51 = (x: number): number => (x >= 0 && x <= 3 ? (x * x) / 9 : 0)
/** Exact area under f over [a, b] ∩ [0, 3] = (b³ − a³)/27. */
export function area51(a: number, b: number): number {
  const lo = Math.max(0, Math.min(a, b))
  const hi = Math.min(3, Math.max(a, b))
  return hi > lo ? (hi ** 3 - lo ** 3) / 27 : 0
}
export const F51 = { a: 1, b: 2, strip: { x: 2, delta: 0.1 } } as const
export const stripExact = (x = F51.strip.x, d = F51.strip.delta) => area51(x, x + d)
export const stripRect = (x = F51.strip.x, d = F51.strip.delta) => dens51(x) * d

/* ───────────── f5-2: discrete, continuous and mixed ───────────── */

export const F52_POINTS: [number, number][] = [
  [1, 1 / 4],
  [2, 1 / 2],
  [4, 1 / 4],
]
/** Discrete CDF (right-continuous: the value at a jump is the upper value). */
export const cdfDiscrete = (x: number): number => F52_POINTS.reduce((s, [v, m]) => (x >= v ? s + m : s), 0)
export const pdfTriangle = (x: number): number => (x < 0 || x > 4 ? 0 : x <= 2 ? x / 4 : (4 - x) / 4)
export const cdfTriangle = (x: number): number => (x <= 0 ? 0 : x >= 4 ? 1 : x <= 2 ? (x * x) / 8 : 1 - ((4 - x) * (4 - x)) / 8)
export const F52_MIXED = { massAt0: 1 / 2, massAt4: 1 / 3, density: 1 / 24 } as const
export const cdfMixed = (x: number): number => {
  if (x < 0) return 0
  if (x >= 4) return 1
  return 1 / 2 + x / 24
}
/** Left limit of the mixed CDF at x = 4 (2/3). */
export const MIXED_LEFT_LIMIT_4 = 1 / 2 + 4 / 24

/* ───────────── f5-3: exponential family ───────────── */

export const F53_RATES = [0.5, 1, 2] as const
export const expPdf = (lambda: number, x: number): number => (x < 0 ? 0 : lambda * Math.exp(-lambda * x))
export const expCdf = (lambda: number, x: number): number => (x < 0 ? 0 : 1 - Math.exp(-lambda * x))
export const expMean = (lambda: number): number => 1 / lambda
export const expMedian = (lambda: number): number => Math.LN2 / lambda
/** F at the mean is 1 − e⁻¹ for every rate. */
export const EXP_CDF_AT_MEAN = 1 - Math.exp(-1)

/* ───────────── i5-1: memorylessness ───────────── */

export type Law = 'exponential' | 'uniform'
export const I51_DEFAULT = { law: 'exponential' as Law, lambda: 0.5, b: 10, s: 2, t: 3 }
/** Survival function S(x) = P(T > x). */
export function tail(law: Law, lambda: number, b: number, x: number): number {
  if (x < 0) return 1
  return law === 'exponential' ? Math.exp(-lambda * x) : x >= b ? 0 : 1 - x / b
}
export interface MemoryResult {
  /** P(T > t). */
  tailT: number
  /** P(T > s + t | T > s), or null when S(s) = 0. */
  cond: number | null
  /** cond − tailT, or null when undefined. */
  diff: number | null
  /** True when S(s) = 0 (conditioning on an impossible event). */
  impossible: boolean
}
export function memoryCompute(law: Law, lambda: number, b: number, s: number, t: number): MemoryResult {
  const tailT = tail(law, lambda, b, t)
  const ss = tail(law, lambda, b, s)
  if (!(ss > 0)) return { tailT, cond: null, diff: null, impossible: true }
  const cond = tail(law, lambda, b, s + t) / ss
  return { tailT, cond, diff: tailT - cond, impossible: false }
}

/* ───────────── i5-2: normal probabilities in original and standard units ───────────── */

export const I52_DEFAULT = { mu: 70, sigma: 10, a: 60, b: 80 }
export interface NormalResult {
  lo: number
  hi: number
  za: number
  zb: number
  phiA: number
  phiB: number
  prob: number
  /** a = b: a single point. */
  single: boolean
  /** Interval entirely more than 6 sigma from mu. */
  far: boolean
  swapped: boolean
}
export function normalCompute(mu: number, sigma: number, a: number, b: number): NormalResult {
  const swapped = a > b
  const lo = swapped ? b : a
  const hi = swapped ? a : b
  const za = (lo - mu) / sigma
  const zb = (hi - mu) / sigma
  const phiA = normCdf(za)
  const phiB = normCdf(zb)
  // upper-tail form avoids cancellation when both limits are above the mean
  const prob = za > 0 ? normSf(za) - normSf(zb) : phiB - phiA
  return { lo, hi, za, zb, phiA, phiB, prob: Math.max(0, Math.min(1, prob)), single: lo === hi, far: za > 6 || zb < -6, swapped }
}
/** "0.6827", "< 0.0001" (positive but rounds to 0.0000), "0.0000" for a single point. */
export function probText(r: NormalResult): string {
  if (r.single) return '0.0000'
  if (r.prob > 0 && r.prob < 0.00005) return '< 0.0001'
  if (r.far) return '< 0.0001'
  return r.prob.toFixed(4)
}
/** Position of a limit relative to a plotting window. */
export const windowSide = (v: number, lo: number, hi: number): 'in' | 'left' | 'right' => (v < lo ? 'left' : v > hi ? 'right' : 'in')
export const normalDensity = (mu: number, sigma: number, x: number): number => normPdf((x - mu) / sigma) / sigma

/* ───────────── f5-4: the mixed waiting time of Example 5.11 ───────────── */

export const F54_MEAN = 5 / 3
/** E[X] = 0·1/2 + 4·1/3 + ∫₀⁴ x/24 dx = 4/3 + 1/3. */
export const mixedMean = (): number => 4 * F52_MIXED.massAt4 + (16 / 2) * F52_MIXED.density
