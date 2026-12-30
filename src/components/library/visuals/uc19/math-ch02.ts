/** UC19 chapter 2 — pure maths for f2-1 … f2-3, i2-1 and i2-2 (sampling distributions, confidence intervals, experiment design). */
import { mulberry32 } from '../uc02/math-ch01'
import { normPdf } from '../uc18/math-ch01'
import { F21_HIST, F22_STUDIES } from './data-ch02-03'

export { normPdf, mulberry32 }

/* ───────── f2-1: sample means of an Exponential(1) population ───────── */

export const F21_NS = [1, 6, 24, 96] as const
export const f21Se = (n: number): number => 1 / Math.sqrt(n)
export const f21Range = (n: number): [number, number] => (n === 1 ? [0, 4] : [0, 3])

export interface HistBar {
  x0: number
  x1: number
  /** Density = count / (total × bin width). */
  d: number
}
/** Density histogram from counts of equal-width bins over [lo, hi] (`total` observations, some possibly outside). */
export function countsToBars(counts: number[], lo: number, hi: number, total: number): HistBar[] {
  const w = (hi - lo) / counts.length
  return counts.map((c, i) => ({ x0: lo + i * w, x1: lo + (i + 1) * w, d: c / (total * w) }))
}
export const f21Bars = (n: number): HistBar[] => countsToBars(F21_HIST[n].counts, ...f21Range(n), 5000)
/** Top of the y axis: 1.1 × the tallest bar or the normal curve peak (0.3989 / sd). */
export function f21Top(n: number): number {
  const peak = 1 / (Math.sqrt(2 * Math.PI) * f21Se(n))
  return 1.1 * Math.max(peak, ...f21Bars(n).map((b) => b.d))
}

/* ───────── f2-2: forty confidence intervals ───────── */

export const F22_MU = 10
export interface Interval {
  study: number
  mean: number
  lo: number
  hi: number
  covers: boolean
}
export function f22Intervals(): Interval[] {
  return F22_STUDIES.map(([m, h], i) => ({ study: i + 1, mean: m, lo: m - h, hi: m + h, covers: m - h <= F22_MU && F22_MU <= m + h }))
}
export const f22Covering = (): number => f22Intervals().filter((s) => s.covers).length

/* ───────── i2-1: sampling-distribution laboratory ───────── */

export type PopKind = 'normal' | 'uniform' | 'exponential' | 'bernoulli'
export interface Population {
  mu: number
  variance: number
}
export function population(kind: PopKind, q: number): Population {
  switch (kind) {
    case 'normal':
      return { mu: 0, variance: 1 }
    case 'uniform':
      return { mu: 0.5, variance: 1 / 12 }
    case 'exponential':
      return { mu: 1, variance: 1 }
    default:
      return { mu: q, variance: q * (1 - q) }
  }
}
export const POP_LABEL: Record<PopKind, string> = {
  normal: 'Standard normal',
  uniform: 'Uniform on [0, 1]',
  exponential: 'Exponential, rate 1',
  bernoulli: 'Bernoulli',
}

/** Standard normal draw (Box–Muller) from a uniform stream. */
export function stdNormal(u: () => number): number {
  const a = 1 - u()
  return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * u())
}

export function drawOne(kind: PopKind, q: number, u: () => number): number {
  switch (kind) {
    case 'normal':
      return stdNormal(u)
    case 'uniform':
      return u()
    case 'exponential':
      return -Math.log(1 - u())
    default:
      return u() < q ? 1 : 0
  }
}

export type Statistic = 'mean' | 'variance'

/** Sample mean and variance (divisor n − 1; null when n < 2) of one sample. */
export function sampleStats(xs: number[]): { mean: number; s2: number | null } {
  const n = xs.length
  const m = xs.reduce((s, x) => s + x, 0) / n
  if (n < 2) return { mean: m, s2: null }
  let ss = 0
  for (const x of xs) ss += (x - m) ** 2
  return { mean: m, s2: ss / (n - 1) }
}

/** r replications of the chosen statistic (a seeded stream: the same arguments give the same numbers). */
export function simulateStat(kind: PopKind, q: number, n: number, r: number, stat: Statistic, seed: number): number[] {
  if (stat === 'variance' && n < 2) return []
  const u = mulberry32(seed * 2654435761 + 1432)
  const out: number[] = []
  const xs = new Array<number>(n)
  for (let j = 0; j < r; j++) {
    for (let i = 0; i < n; i++) xs[i] = drawOne(kind, q, u)
    const s = sampleStats(xs)
    out.push(stat === 'mean' ? s.mean : (s.s2 as number))
  }
  return out
}

export interface LabSummary {
  /** Average of the statistic over replications. */
  avg: number
  /** Variance of the statistic over replications (divisor r − 1). */
  variance: number
}
export function summarise(v: number[]): LabSummary | null {
  if (v.length < 2) return null
  const avg = v.reduce((s, x) => s + x, 0) / v.length
  const variance = v.reduce((s, x) => s + (x - avg) ** 2, 0) / (v.length - 1)
  return { avg, variance }
}

export interface Theory {
  /** True mean of the statistic (mu for the mean, sigma² for the variance). */
  centre: number
  /** Theoretical variance of the statistic, or null when it is not shown for this population. */
  variance: number | null
  /** Standard error sigma / sqrt(n) (the mean only). */
  se: number | null
}
export function theory(kind: PopKind, q: number, n: number, stat: Statistic): Theory {
  const pop = population(kind, q)
  if (stat === 'mean') return { centre: pop.mu, variance: pop.variance / n, se: Math.sqrt(pop.variance / n) }
  return { centre: pop.variance, variance: kind === 'normal' && n >= 2 ? (2 * pop.variance ** 2) / (n - 1) : null, se: null }
}

/** Histogram window: mean ± 4 theoretical standard errors, or [0, 4 sigma²] for the variance. */
export function labWindow(kind: PopKind, q: number, n: number, stat: Statistic): [number, number] {
  const pop = population(kind, q)
  if (stat === 'mean') {
    const se = Math.sqrt(pop.variance / n)
    return [pop.mu - 4 * se, pop.mu + 4 * se]
  }
  return [0, 4 * pop.variance]
}

export const LAB_BINS = 30
/** Density histogram of `values` in 30 equal bins over [lo, hi]; values outside the window are counted in `outside`. */
export function densityBars(values: number[], lo: number, hi: number, bins = LAB_BINS): { bars: HistBar[]; outside: number } {
  const w = (hi - lo) / bins
  const counts = new Array<number>(bins).fill(0)
  let outside = 0
  for (const v of values) {
    const k = Math.floor((v - lo) / w)
    if (k >= 0 && k < bins) counts[k]++
    else if (v === hi) counts[bins - 1]++
    else outside++
  }
  return { bars: countsToBars(counts, lo, hi, Math.max(1, values.length)), outside }
}

/** Bars at the possible values k/n of a Bernoulli sample mean (width 1/n, density = share × n). */
export function bernoulliMeanBars(values: number[], n: number): HistBar[] {
  const counts = new Array<number>(n + 1).fill(0)
  for (const v of values) counts[Math.round(v * n)]++
  const total = Math.max(1, values.length)
  return counts.map((c, k) => ({ x0: (k - 0.5) / n, x1: (k + 0.5) / n, d: (c / total) * n })).filter((b) => b.d > 0)
}

export const I21_DEFAULT = { kind: 'exponential' as PopKind, q: 0.3, n: 6, r: 1000, stat: 'mean' as Statistic, seed: 1 }

/* ───────── f2-3, i2-2: budgeted experiment design ───────── */

/** Variance of the treated-minus-control contrast for a fixed sample size: pi (1 − pi) / (N p (1 − p)). */
export const varFixedN = (p: number, N: number, pi: number): number => (pi * (1 - pi)) / (N * p * (1 - p))
/** Variance at a fixed budget: pi (1 − pi)(a + b p) / (R p (1 − p)). */
export const varBudget = (p: number, a: number, b: number, R: number, pi: number): number => (pi * (1 - pi) * (a + b * p)) / (R * p * (1 - p))
/** Variance-minimising treated share: (sqrt(a² + a b) − a) / b, or 1/2 when b = 0. */
export const optimalShare = (a: number, b: number): number => (b > 0 ? (Math.sqrt(a * a + a * b) - a) / b : 0.5)

export interface Design {
  N: number
  n1: number
  n0: number
  V: number
  se: number
  pStar: number
  /** Percentage reduction in se from using p* instead of 0.5. */
  reduction: number
  vStar: number
  vHalf: number
}
export function design(a: number, b: number, R: number, pi: number, p: number): Design {
  const N = R / (a + b * p)
  const V = varBudget(p, a, b, R, pi)
  const pStar = optimalShare(a, b)
  const vStar = varBudget(pStar, a, b, R, pi)
  const vHalf = varBudget(0.5, a, b, R, pi)
  return { N, n1: p * N, n0: (1 - p) * N, V, se: Math.sqrt(V), pStar, reduction: 100 * (1 - Math.sqrt(vStar / vHalf)), vStar, vHalf }
}

export const I22_DEFAULT = { a: 40, b: 60, R: 60000, pi: 0.4, p: 0.5 }
