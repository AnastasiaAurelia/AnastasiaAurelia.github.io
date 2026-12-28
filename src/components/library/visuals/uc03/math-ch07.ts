/**
 * UC03 chapter 7 — pure mathematics for f7-1, f7-2, f7-3 and i7-1 (method of moments).
 * No React: every number is unit-tested against the chapter's Python check values.
 */
import { mulberry32 } from '../uc02/math-ch01'
import { gammaSample } from './math-ch06'
import { digamma, trigamma } from './special'

/* ───────────── f7-1: the inverse moment map for the exponential model ───────────── */

export const F71_N = 25
export const F71_M_RANGE: [number, number] = [0.25, 2.5]
export const F71_LAMBDA_MAX = 4.2
/** Inverse moment map ψ⁻¹(m) = 1/m. */
export const psiInv = (m: number) => 1 / m

export interface F71Band {
  lambdaStar: number
  mStar: number
  /** sd of the sample mean, (1/λ*)/√n. */
  sd: number
  /** Moment band [m* − sd, m* + sd]. */
  mBand: [number, number]
  /** Exact image through the curve: [1/(m* + sd), 1/(m* − sd)]. */
  exact: [number, number]
  /** Delta-method (tangent) image λ* ± λ*² sd. */
  tangent: [number, number]
  /** Tangent slope −1/m*² = −λ*². */
  slope: number
  /** Relative width of the tangent band, λ*² sd / λ* = 1/√n. */
  relative: number
}

export function f71Band(lambdaStar: number, n = F71_N): F71Band {
  const mStar = 1 / lambdaStar
  const sd = mStar / Math.sqrt(n)
  return {
    lambdaStar,
    mStar,
    sd,
    mBand: [mStar - sd, mStar + sd],
    exact: [1 / (mStar + sd), 1 / (mStar - sd)],
    tangent: [lambdaStar - lambdaStar ** 2 * sd, lambdaStar + lambdaStar ** 2 * sd],
    slope: -1 / (mStar * mStar),
    relative: (lambdaStar ** 2 * sd) / lambdaStar,
  }
}
export const F71_BANDS: F71Band[] = [f71Band(2), f71Band(0.5)]

/* ───────────── f7-2: confidence ellipses for the gamma (shape, rate) ───────────── */

export const F72_CENTRE: [number, number] = [3, 2]
export const F72_N = 100
/** χ²₂ 95 % critical value, −2 ln 0.05. */
export const CHI2_2_95 = -2 * Math.log(0.05)
export type Mat2 = [[number, number], [number, number]]

/** Asymptotic covariance Γ of the moment estimator of (α, β): [[2α(α+1), 2β(α+1)], [2β(α+1), β²(2α+3)/α]]. */
export const momentGamma = (a: number, b: number): Mat2 => [
  [2 * a * (a + 1), 2 * b * (a + 1)],
  [2 * b * (a + 1), (b * b * (2 * a + 3)) / a],
]
/** Fisher information of Gamma(α, β) in (α, β). */
export const gammaFisher = (a: number, b: number): Mat2 => [
  [trigamma(a), -1 / b],
  [-1 / b, a / (b * b)],
]
export const inv2 = (m: Mat2): Mat2 => {
  const det = m[0][0] * m[1][1] - m[0][1] * m[1][0]
  return [
    [m[1][1] / det, -m[0][1] / det],
    [-m[1][0] / det, m[0][0] / det],
  ]
}
export const scale2 = (m: Mat2, s: number): Mat2 => [
  [m[0][0] * s, m[0][1] * s],
  [m[1][0] * s, m[1][1] * s],
]
export const F72_MOMENT_COV: Mat2 = scale2(momentGamma(3, 2), 1 / F72_N)
export const F72_MLE_COV: Mat2 = scale2(inv2(gammaFisher(3, 2)), 1 / F72_N)
export const corr2 = (c: Mat2) => c[0][1] / Math.sqrt(c[0][0] * c[1][1])
/** Half-extents of {v : vᵀ C⁻¹ v ≤ q} along the two axes: √(q C_ii). */
export const halfExtents = (c: Mat2, q = CHI2_2_95): [number, number] => [Math.sqrt(q * c[0][0]), Math.sqrt(q * c[1][1])]

/** Boundary points (closed polygon, `n` + 1 points) of {θ : (θ − centre)ᵀ C⁻¹ (θ − centre) ≤ q} (Cholesky parametrisation). */
export function ellipsePoints(centre: [number, number], c: Mat2, q = CHI2_2_95, n = 240): [number, number][] {
  const l11 = Math.sqrt(c[0][0])
  const l21 = c[1][0] / l11
  const l22 = Math.sqrt(c[1][1] - l21 * l21)
  const r = Math.sqrt(q)
  const out: [number, number][] = []
  for (let i = 0; i <= n; i++) {
    const t = (2 * Math.PI * i) / n
    const u = r * Math.cos(t)
    const v = r * Math.sin(t)
    out.push([centre[0] + l11 * u, centre[1] + l21 * u + l22 * v])
  }
  return out
}

/* ───────────── f7-3: Poisson, mean against second-moment estimator ───────────── */

export const F73_RANGE: [number, number] = [0.05, 6]
export const gammaMean = (lambda: number) => lambda
/** Asymptotic variance of the second-moment estimator: (λ + 6λ² + 4λ³)/(1 + 2λ)². */
export const gammaSecond = (lambda: number) => (lambda + 6 * lambda ** 2 + 4 * lambda ** 3) / (1 + 2 * lambda) ** 2
/** Γ₂/Γ₁ = 1 + 2λ/(1 + 2λ)². */
export const gammaRatio = (lambda: number) => 1 + (2 * lambda) / (1 + 2 * lambda) ** 2

/* ───────────── i7-1: sampling distributions of a moment estimator and its competitor ───────────── */

export type Model7 = 'uniform' | 'poisson' | 'gamma'
export const MODEL7_NAMES: Record<Model7, string> = { uniform: 'Uniform [0, θ]', poisson: 'Poisson', gamma: 'Gamma' }
export const R7 = 2000
export const GAMMA_BETA = 2
export const PARAM7: Record<Model7, { label: string; min: number; max: number; step: number; def: number }> = {
  uniform: { label: 'Upper end θ', min: 0.5, max: 10, step: 0.5, def: 1 },
  poisson: { label: 'Rate λ', min: 0.2, max: 20, step: 0.1, def: 2 },
  gamma: { label: 'Shape α (rate β fixed at 2)', min: 0.5, max: 20, step: 0.1, def: 3 },
}
export const N7_DEFAULT: Record<Model7, number> = { uniform: 50, poisson: 50, gamma: 100 }
export const I71_DEFAULT = { model: 'uniform' as Model7, seed: 1 }
export const ESTIMATORS7: Record<Model7, [string, string]> = {
  uniform: ['A: 2·X̄ (moments)', 'B: max Xᵢ (MLE)'],
  poisson: ['A: X̄ (first moment)', 'B: second-moment estimator'],
  gamma: ['A: moment estimate of α', 'B: maximum likelihood estimate of α'],
}

export interface Predicted7 {
  a: number
  b: number
  /** 'risk' = exact quadratic risk (Uniform); 'variance' = asymptotic variance Γ/n (Poisson, Gamma). */
  kind: 'risk' | 'variance'
}
export function predicted7(model: Model7, param: number, n: number): Predicted7 {
  if (model === 'uniform') return { a: (param * param) / (3 * n), b: (2 * param * param) / ((n + 1) * (n + 2)), kind: 'risk' }
  if (model === 'poisson') return { a: param / n, b: gammaSecond(param) / n, kind: 'variance' }
  const k = param / (GAMMA_BETA * GAMMA_BETA)
  return { a: (2 * param * (param + 1)) / n, b: k / (trigamma(param) * k - 1 / (GAMMA_BETA * GAMMA_BETA)) / n, kind: 'variance' }
}

/** Poisson cdf table of rate `mu` covering all but < 1e-16 of the mass. */
function poissonTable(mu: number): Float64Array {
  const hi = Math.ceil(mu + 12 * Math.sqrt(mu) + 30)
  const cdf = new Float64Array(hi + 1)
  let p = Math.exp(-mu)
  let s = 0
  for (let k = 0; k <= hi; k++) {
    if (k > 0) p *= mu / k
    s += p
    cdf[k] = s
  }
  cdf[hi] = 1
  return cdf
}
function invertTable(cdf: Float64Array, u: number): number {
  let a = 0
  let b = cdf.length - 1
  while (a < b) {
    const m = (a + b) >> 1
    if (cdf[m] >= u) b = m
    else a = m + 1
  }
  return a
}
/** Gamma(shape, 1) for any shape > 0 (Marsaglia–Tsang; shape < 1 by the boost G(a + 1) U^(1/a)). */
export function gammaDraw(shape: number, rng: () => number): number {
  if (shape >= 1) return gammaSample(shape, rng)
  return gammaSample(shape + 1, rng) * Math.pow(1 - rng(), 1 / shape)
}

export interface MleResult {
  value: number
  converged: boolean
}
/** MLE of the gamma shape by Newton iteration for ln a − ψ(a) = c, started at `start` (max 50 iterations, tolerance 1e-10). */
export function gammaShapeMle(c: number, start: number): MleResult {
  let a = start
  for (let i = 0; i < 50; i++) {
    const f = Math.log(a) - digamma(a) - c
    const fp = 1 / a - trigamma(a)
    let next = a - f / fp
    if (!(next > 0) || !Number.isFinite(next)) next = a / 2
    const done = Math.abs(next - a) < 1e-10
    a = next
    if (done) return { value: a, converged: true }
  }
  return { value: a, converged: false }
}

export interface Sim7 {
  /** Estimates of A and B for the samples that did not fail (same length). */
  A: Float64Array
  B: Float64Array
  /** Samples whose estimates were excluded (Gamma: m̂₂ − X̄² ≤ 0 or a numerical failure). */
  failed: number
  /** Gamma: Newton iterations that did not converge (their last iterate is kept). */
  notConverged: number
  /** Poisson: samples with all counts 0 (A = B = 0). */
  zeros: number
}

/** R seeded samples of size n; estimators A and B of the same parameter for the same data. */
export function simulate7(model: Model7, param: number, n: number, seed: number, R = R7): Sim7 {
  const rng = mulberry32(seed * 2654435761 + 4242)
  const A = new Float64Array(R)
  const B = new Float64Array(R)
  let count = 0
  let failed = 0
  let notConverged = 0
  let zeros = 0
  if (model === 'uniform') {
    for (let r = 0; r < R; r++) {
      let s = 0
      let mx = 0
      for (let i = 0; i < n; i++) {
        const x = param * rng()
        s += x
        if (x > mx) mx = x
      }
      A[count] = (2 * s) / n
      B[count] = mx
      count++
    }
  } else if (model === 'poisson') {
    const cdf = poissonTable(param)
    for (let r = 0; r < R; r++) {
      let s = 0
      let s2 = 0
      for (let i = 0; i < n; i++) {
        const x = invertTable(cdf, rng())
        s += x
        s2 += x * x
      }
      const m2 = s2 / n
      A[count] = s / n
      B[count] = (-1 + Math.sqrt(1 + 4 * m2)) / 2
      if (s === 0) zeros++
      count++
    }
  } else {
    for (let r = 0; r < R; r++) {
      let s = 0
      let s2 = 0
      let sl = 0
      let bad = false
      for (let i = 0; i < n; i++) {
        const x = gammaDraw(param, rng) / GAMMA_BETA
        if (!(x > 0) || !Number.isFinite(x)) bad = true
        s += x
        s2 += x * x
        sl += Math.log(x)
      }
      const xbar = s / n
      const v = s2 / n - xbar * xbar
      const c = Math.log(xbar) - sl / n
      if (bad || !(v > 0) || !(c > 0) || !Number.isFinite(v) || !Number.isFinite(c)) {
        failed++
        continue
      }
      const a = (xbar * xbar) / v
      const mle = gammaShapeMle(c, a)
      if (!(mle.value > 0) || !Number.isFinite(mle.value)) {
        failed++
        continue
      }
      if (!mle.converged) notConverged++
      A[count] = a
      B[count] = mle.value
      count++
    }
  }
  return { A: A.slice(0, count), B: B.slice(0, count), failed, notConverged, zeros }
}

/** Mean squared error of the estimates against the true parameter (null for an empty list). */
export function mse(values: ArrayLike<number>, truth: number): number | null {
  if (!values.length) return null
  let s = 0
  for (let i = 0; i < values.length; i++) s += (values[i] - truth) ** 2
  return s / values.length
}

/** Quantile q ∈ [0, 1] of an ascending-sorted array (linear interpolation). */
export function quantileSorted(sorted: ArrayLike<number>, q: number): number {
  const pos = q * (sorted.length - 1)
  const i = Math.floor(pos)
  const f = pos - i
  return i + 1 < sorted.length ? sorted[i] * (1 - f) + sorted[i + 1] * f : sorted[i]
}

export interface PairedHistogram {
  /** Centres of the bins. */
  x: number[]
  width: number
  /** Density heights (counts / (samples × width)) of A and of B. */
  a: number[]
  b: number[]
  range: [number, number]
}

/**
 * Two histograms of the same bins: bin width = (central 98 % range of the pooled estimates)/40, x-range = that central
 * range extended to contain the true value. For a lattice estimator (Poisson, spacing 1/n) the width is rounded up to a
 * whole number of lattice steps and the bin edges sit midway between lattice points, so no bin is systematically empty.
 */
export function pairedHistogram(A: Float64Array, B: Float64Array, truth: number, lattice?: number): PairedHistogram {
  const pooled = Float64Array.from([...A, ...B]).sort()
  let lo = pooled.length ? quantileSorted(pooled, 0.01) : truth
  let hi = pooled.length ? quantileSorted(pooled, 0.99) : truth
  lo = Math.min(lo, truth)
  hi = Math.max(hi, truth)
  const core = pooled.length ? quantileSorted(pooled, 0.99) - quantileSorted(pooled, 0.01) : 0
  let width = core / 40
  if (!(width > 0)) width = Math.max(Math.abs(truth), 1) * 0.02
  let origin = lo
  if (lattice) {
    width = Math.max(1, Math.round(width / lattice)) * lattice
    origin = (Math.floor(lo / lattice + 1e-9) - 0.5) * lattice
  }
  const nb = Math.max(1, Math.ceil((hi - origin) / width - 1e-9))
  const a = new Array<number>(nb).fill(0)
  const b = new Array<number>(nb).fill(0)
  const put = (arr: number[], v: number) => {
    const j = Math.floor((v - origin) / width + 1e-9)
    if (j >= 0 && j < nb) arr[j]++
  }
  for (let i = 0; i < A.length; i++) put(a, A[i])
  for (let i = 0; i < B.length; i++) put(b, B[i])
  const norm = A.length ? A.length * width : 1
  return { x: a.map((_, j) => origin + (j + 0.5) * width), width, a: a.map((c) => c / norm), b: b.map((c) => c / norm), range: [origin, origin + nb * width] }
}

/** "0.006667" (Uniform risks) or "0.0000" (variances). */
export const fmtRisk7 = (v: number | null, model: Model7) => (v === null || !Number.isFinite(v) ? '—' : v.toFixed(model === 'uniform' ? 6 : 4))
export const fmtRatio7 = (v: number | null) => (v === null || !Number.isFinite(v) ? '—' : v.toFixed(2))
