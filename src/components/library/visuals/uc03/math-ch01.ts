/**
 * UC03 chapter 1 — pure mathematics for f1-1 … f1-4, i1-1 and i1-2 (statistics as modelling).
 * No React: every number is unit-tested against the chapter's Python check values.
 */
import { binomPmfArray, normCdf } from '../uc02/math-ch10'
import { mulberry32 } from '../uc02/math-ch01'

export { binomPmfArray, normCdf, mulberry32 }

/** P(K ≥ k0) from a pmf array. */
export function upperTail(pmf: number[], k0: number): number {
  let s = 0
  for (let k = Math.max(0, k0); k < pmf.length; k++) s += pmf[k]
  return s
}

/* ───────────── f1-1 ───────────── */

/** Wald interval phat ± 1.96 sqrt(phat(1 − phat)/n). */
export function waldInterval(k: number, n: number): { centre: number; lo: number; hi: number; half: number } {
  const centre = k / n
  const half = 1.96 * Math.sqrt((centre * (1 - centre)) / n)
  return { centre, lo: centre - half, hi: centre + half, half }
}

export const F11 = { n: 100, p: 0.8, observed: 56, threshold: 65 } as const

/* ───────────── f1-2 ───────────── */

export interface EstimatorLaw {
  /** Support points (values of the estimator) and probabilities. */
  x: number[]
  prob: number[]
  mean: number
  sd: number
  bias: number
  mse: number
}

/** Moments of a discrete law, relative to the true value `truth`. */
export function lawOf(x: number[], prob: number[], truth: number): EstimatorLaw {
  const mean = prob.reduce((s, q, i) => s + q * x[i], 0)
  const variance = prob.reduce((s, q, i) => s + q * (x[i] - mean) ** 2, 0)
  const bias = mean - truth
  return { x, prob, mean, sd: Math.sqrt(variance), bias, mse: variance + bias * bias }
}

/** Sample proportion of n couples when the truth is p (all 124 couples in f1-2). */
export function proportionLaw(n: number, p: number): EstimatorLaw {
  return lawOf(
    Array.from({ length: n + 1 }, (_, k) => k / n),
    binomPmfArray(n, p),
    p,
  )
}

export const F12_P = 0.6
export const F12_ALL = proportionLaw(124, F12_P)
/** First two couples: proportion 0, 1/2, 1 with probabilities (1 − p)², 2p(1 − p), p². */
export const F12_FIRST_TWO = lawOf([0, 0.5, 1], [0.16, 0.48, 0.36], F12_P)
/** The constant guess 0.72. */
export const F12_CONSTANT = lawOf([0.72], [1], F12_P)

/* ───────────── f1-3 ───────────── */

export const SCORES = [65, 41, 70, 90, 58, 82, 76, 78, 59, 59, 84, 89, 134, 51, 72] as const

/** Plug-in mean and standard deviation (denominator n). */
export function plugInGaussian(xs: readonly number[]): { mean: number; sd: number } {
  const n = xs.length
  const mean = xs.reduce((s, v) => s + v, 0) / n
  const variance = xs.reduce((s, v) => s + (v - mean) ** 2, 0) / n
  return { mean, sd: Math.sqrt(variance) }
}

export const gaussPdf = (x: number, mean: number, sd: number) => Math.exp(-0.5 * ((x - mean) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI))

/* ───────────── f1-4 ───────────── */

export const WAITS = [2.1, 0.7, 4.5, 1.2, 0.3, 3.0, 1.8, 0.8] as const
export const waitRate = (xs: readonly number[]) => xs.length / xs.reduce((s, v) => s + v, 0)
export const expDensity = (t: number, rate: number) => (t < 0 ? 0 : rate * Math.exp(-rate * t))
export const expTailProb = (t: number, rate: number) => Math.exp(-rate * t)
export const expMedian = (rate: number) => Math.LN2 / rate

/* ───────────── i1-1 ───────────── */

export const I11_DEFAULT = { p: 0.6, n: 124, reps: 2000, show: true, seed: 1 } as const
export const I11_WINDOW = 0.05

export interface Estimate {
  /** Exact pmf of K ~ Binomial(n, p), k = 0..n. */
  pmf: number[]
  mean: number
  sd: number
  /** Worst-case bound 1/(2 sqrt n) on the standard deviation. */
  worst: number
  /** P(|K/n − p| ≤ 0.05), tolerance 1e-12. */
  within: number
}

export function exactEstimate(n: number, p: number): Estimate {
  const pmf = binomPmfArray(n, p)
  let within = 0
  for (let k = 0; k <= n; k++) if (Math.abs(k / n - p) <= I11_WINDOW + 1e-12) within += pmf[k]
  return { pmf, mean: p, sd: Math.sqrt((p * (1 - p)) / n), worst: 1 / (2 * Math.sqrt(n)), within }
}

/** Probability text: "< 0.0001" below 1e-4, otherwise 4 decimals. */
export function fmtProb4(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (v < 0.0001) return v <= 0 ? '0.0000' : '< 0.0001'
  return v.toFixed(4)
}

/**
 * `reps` seeded replications of the study: the number of cures K of each replication is drawn from
 * Binomial(n, p) by inverting the exact cdf with one uniform per replication. Returns counts[k].
 */
export function simulateCounts(n: number, p: number, reps: number, seed: number, pmf?: number[]): { counts: number[]; mean: number; sd: number } {
  const dist = pmf ?? binomPmfArray(n, p)
  const cdf: number[] = []
  let acc = 0
  for (let k = 0; k <= n; k++) {
    acc += dist[k]
    cdf.push(acc)
  }
  const rng = mulberry32(seed * 2654435761 + 12345)
  const counts = new Array<number>(n + 1).fill(0)
  for (let r = 0; r < reps; r++) {
    const u = rng() * acc
    let lo = 0
    let hi = n
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (cdf[mid] >= u) hi = mid
      else lo = mid + 1
    }
    counts[lo]++
  }
  let s = 0
  let s2 = 0
  for (let k = 0; k <= n; k++) {
    s += counts[k] * (k / n)
    s2 += counts[k] * (k / n) ** 2
  }
  const mean = s / reps
  return { counts, mean, sd: Math.sqrt(Math.max(0, s2 / reps - mean * mean)) }
}

/* ───────────── i1-2 ───────────── */

export const I12_DEFAULT = { lambda: 0.5, n: 8, reps: 5000, seed: 1 } as const
export const I12_BINS = 40

/** Theoretical mean n λ/(n − 1) of the estimate n / ΣT_i (n ≥ 2). */
export const rateMean = (n: number, lambda: number) => (n * lambda) / (n - 1)
/** Theoretical sd n λ/((n − 1) sqrt(n − 2)); null for n = 2 (infinite variance). */
export const rateSd = (n: number, lambda: number): number | null => (n >= 3 ? (n * lambda) / ((n - 1) * Math.sqrt(n - 2)) : null)

export interface RateSim {
  /** Counts of bins [j λ/10, (j+1) λ/10), j = 0..39, plus a last entry for estimates above 4 λ. */
  bins: number[]
  mean: number
  sd: number
}

/** `reps` seeded samples of n Exp(λ) waits; λ̂ = n / Σ times for each. */
export function simulateRates(lambda: number, n: number, reps: number, seed: number): RateSim {
  const rng = mulberry32(seed * 2246822519 + 777)
  const bins = new Array<number>(I12_BINS + 1).fill(0)
  const width = lambda / 10
  let s = 0
  let s2 = 0
  for (let r = 0; r < reps; r++) {
    let total = 0
    for (let i = 0; i < n; i++) total += -Math.log(1 - rng()) / lambda
    const est = n / total
    s += est
    s2 += est * est
    const j = Math.floor(est / width)
    bins[j >= I12_BINS ? I12_BINS : j]++
  }
  const mean = s / reps
  return { bins, mean, sd: Math.sqrt(Math.max(0, s2 / reps - mean * mean)) }
}
