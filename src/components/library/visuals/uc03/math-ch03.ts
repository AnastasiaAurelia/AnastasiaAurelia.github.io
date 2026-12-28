/**
 * UC03 chapter 3 — pure mathematics for f3-1, i3-1, f3-2, i3-2 and f3-3 (models and estimators).
 * No React: every number is unit-tested against the chapter's Python check values.
 */
import { binomPmfArray, normCdf, normPdf } from '../uc02/math-ch10'
import { logFact } from '../uc02/math-ch08'
import { mulberry32 } from '../uc02/math-ch01'
import { lawOf, type EstimatorLaw } from './math-ch01'

export { binomPmfArray, normCdf, normPdf, lawOf }
export type { EstimatorLaw }

/* ───────────── f3-1: Poisson model and the siblings tally ───────────── */

export const poissonPmf = (k: number, lambda: number): number => Math.exp(-lambda + k * Math.log(lambda) - logFact(k))

export const SIBLINGS_COUNTS: readonly number[] = [11, 15, 10, 3, 1, 0, 0, 0, 0]
export const SIBLINGS_N = 40
export const siblingsFreq = SIBLINGS_COUNTS.map((c) => c / SIBLINGS_N)
export const siblingsMean = SIBLINGS_COUNTS.reduce((s, c, k) => s + c * k, 0) / SIBLINGS_N
export const F31_LAMBDAS = [0.5, 1.2, 3] as const

/* ───────────── i3-1: the sign model ───────────── */

export const I31_DEFAULT = { mu: 1, sigma: 2, k: 3 } as const
export const MU_RANGE: [number, number] = [-6, 6]
export const SIGMA_RANGE: [number, number] = [0.25, 6]

export const signRatio = (mu: number, sigma: number) => mu / sigma
/** P(X = 1) = Φ(μ/σ). */
export const signProb = (mu: number, sigma: number) => normCdf(mu / sigma)

export interface Twin {
  mu: number
  sigma: number
  p: number
  /** True when the twin lies inside the plotted (μ, σ) rectangle. */
  inside: boolean
}

export function twinPoint(mu: number, sigma: number, k: number): Twin {
  const m = k * mu
  const s = k * sigma
  const inside = m >= MU_RANGE[0] - 1e-9 && m <= MU_RANGE[1] + 1e-9 && s >= SIGMA_RANGE[0] - 1e-9 && s <= SIGMA_RANGE[1] + 1e-9
  return { mu: m, sigma: s, p: signProb(m, s), inside }
}

/** Gaussian density N(mu, sigma²) at y. */
export const gaussDensity = (y: number, mu: number, sigma: number) => normPdf((y - mu) / sigma) / sigma

/* ───────────── f3-2: Bernoulli estimators, n = 10, p = 0.3 ───────────── */

export const F32 = { n: 10, p: 0.3 } as const
export const F32_MEAN_LAW: EstimatorLaw = lawOf(
  Array.from({ length: 11 }, (_, j) => j / 10),
  binomPmfArray(10, 0.3),
  0.3,
)
export const F32_CONSTANT_LAW: EstimatorLaw = lawOf([0.5], [1], 0.3)
export const F32_FIRST_LAW: EstimatorLaw = lawOf([0, 1], [0.7, 0.3], 0.3)

/* ───────────── i3-2: the uniform model ───────────── */

export const I32_DEFAULT = { n: 10, theta: 1, reps: 2000, seed: 1 } as const
export const I32_BINS = 30

export interface Moments {
  bias: number
  variance: number
  risk: number
}

/** Exact bias / variance / quadratic risk of the three estimators of θ. */
export function uniformExact(n: number, theta: number): { max: Moments; corrected: Moments; twiceMean: Moments } {
  const t2 = theta * theta
  const max: Moments = { bias: -theta / (n + 1), variance: (n * t2) / ((n + 1) ** 2 * (n + 2)), risk: (2 * t2) / ((n + 1) * (n + 2)) }
  const cv = t2 / (n * (n + 2))
  const tv = t2 / (3 * n)
  return { max, corrected: { bias: 0, variance: cv, risk: cv }, twiceMean: { bias: 0, variance: tv, risk: tv } }
}

export interface UniformSim {
  /** Replicated values of M, M̃ and T. */
  m: Float64Array
  mt: Float64Array
  t: Float64Array
}

/** `reps` seeded samples of n uniforms on [0, θ]; the samples are drawn on [0, 1] and scaled, so a seed fixes the picture up to θ. */
export function simulateUniform(n: number, theta: number, reps: number, seed: number): UniformSim {
  const rng = mulberry32(seed * 2654435761 + 4242)
  const m = new Float64Array(reps)
  const mt = new Float64Array(reps)
  const t = new Float64Array(reps)
  for (let r = 0; r < reps; r++) {
    let mx = 0
    let s = 0
    for (let i = 0; i < n; i++) {
      const u = rng()
      if (u > mx) mx = u
      s += u
    }
    m[r] = mx * theta
    mt[r] = ((n + 1) / n) * mx * theta
    t[r] = (2 * s * theta) / n
  }
  return { m, mt, t }
}

/** Empirical bias, variance (denominator R) and mean squared error against θ. */
export function empirical(values: ArrayLike<number>, theta: number): { mean: number; bias: number; variance: number; risk: number } {
  const R = values.length
  let s = 0
  for (let i = 0; i < R; i++) s += values[i]
  const mean = s / R
  let v = 0
  let risk = 0
  for (let i = 0; i < R; i++) {
    v += (values[i] - mean) ** 2
    risk += (values[i] - theta) ** 2
  }
  return { mean, bias: mean - theta, variance: v / R, risk: risk / R }
}

/**
 * Density histogram (area 1) of `values` on `bins` equal bins of [0, 1.6 θ]; values at or beyond 1.6 θ are collected in the
 * last bin. `overflow` counts the values that were moved there.
 */
export function densityHistogram(values: ArrayLike<number>, theta: number, bins = I32_BINS): { heights: number[]; width: number; overflow: number } {
  const hi = 1.6 * theta
  const width = hi / bins
  const counts = new Array<number>(bins).fill(0)
  let overflow = 0
  for (let i = 0; i < values.length; i++) {
    let j = Math.floor(values[i] / width)
    if (j >= bins) {
      overflow++
      j = bins - 1
    }
    if (j < 0) j = 0
    counts[j]++
  }
  return { heights: counts.map((c) => c / (values.length * width)), width, overflow }
}

/* ───────────── f3-3: risk curves for n = 25 ───────────── */

export const F33_N = 25
export const riskMean = (p: number) => (p * (1 - p)) / F33_N
export const riskConstant = (p: number) => (p - 0.5) ** 2
export const riskLaplace = (p: number) => ((1 - 2 * p) ** 2 + F33_N * p * (1 - p)) / 27 ** 2
export const riskFirst = (p: number) => p * (1 - p)

/** p where the constant 1/2 and the sample mean have equal risk: 0.5 ± 0.5/√26. */
export const F33_CROSS: [number, number] = [0.5 - 0.5 / Math.sqrt(26), 0.5 + 0.5 / Math.sqrt(26)]
/** p where the Laplace estimator and the sample mean have equal risk: roots of p(1 − p) = 25/204. */
export const F33_LAPLACE_ROOTS: [number, number] = [0.5 - Math.sqrt(0.25 - 25 / 204), 0.5 + Math.sqrt(0.25 - 25 / 204)]
