/**
 * UC11 chapter 4 — pure mathematics for f4-1 … f4-4, i4-1 and i4-2 (normal and lognormal laws, the call value as the
 * area under the survival function, Chebyshev versus the exact binomial, the central limit theorem).
 * No React: every number is unit-tested against the chapter's Python check values (uc11-ch04-math.test.ts).
 */
import { normCdf, normInv, normPdf } from '../uc02/math-ch10'
import { gammaP, lgamma } from '../uc03/special'

export { normCdf, normInv, normPdf }

/* ───────────── f4-1: the standard normal ───────────── */

export const BANDS = [1, 2, 3] as const
/** P(|Z| ≤ k) = Φ(k) − Φ(−k). */
export const bandProbability = (k: number): number => normCdf(k) - normCdf(-k)

/* ───────────── lognormal(μ, σ²) ───────────── */

/** Density of Y = e^X, X ~ N(μ, σ²): 0 for y ≤ 0. */
export function lognormalPdf(y: number, mu: number, sigma: number): number {
  if (!(y > 0)) return 0
  const z = (Math.log(y) - mu) / sigma
  return Math.exp(-0.5 * z * z) / (sigma * y * Math.sqrt(2 * Math.PI))
}

/** Survival function P(Y > y) = Φ(−(ln y − μ)/σ). */
export const lognormalSf = (y: number, mu: number, sigma: number): number => (y > 0 ? normCdf(-(Math.log(y) - mu) / sigma) : 1)

/** p-quantile exp(μ + σ Φ⁻¹(p)). */
export const lognormalQuantile = (p: number, mu: number, sigma: number): number => Math.exp(mu + sigma * normInv(p))

export interface LognormalStats {
  median: number
  mode: number
  mean: number
  sd: number
  skewness: number
  /** Excess kurtosis e^{4σ²} + 2e^{3σ²} + 3e^{2σ²} − 3. */
  kurtosis: number
}

export function lognormalStats(mu: number, sigma: number): LognormalStats {
  const s2 = sigma * sigma
  const mean = Math.exp(mu + s2 / 2)
  const w = Math.expm1(s2)
  return {
    median: Math.exp(mu),
    mode: Math.exp(mu - s2),
    mean,
    sd: mean * Math.sqrt(w),
    skewness: (Math.exp(s2) + 2) * Math.sqrt(w),
    kurtosis: Math.exp(4 * s2) + 2 * Math.exp(3 * s2) + 3 * Math.exp(2 * s2) - 3,
  }
}

/** f4-2: the lognormal(0.2, 0.4²) of the course slide. */
export const F42 = { mu: 0.2, sigma: 0.4, probs: [0.05, 0.25, 0.5, 0.75, 0.95] as const }
export function f42Percentiles(): { p: number; y: number; density: number }[] {
  return F42.probs.map((p) => {
    const y = lognormalQuantile(p, F42.mu, F42.sigma)
    return { p, y, density: lognormalPdf(y, F42.mu, F42.sigma) }
  })
}

/* ───────────── call value: Corollary 4.5 versus Theorem 4.3 ───────────── */

/** Call value C = m Φ(d₂ + σ) − K Φ(d₂) with d₂ = (μ − ln K)/σ, for the lognormal price with mean m. */
export function callClosedForm(mu: number, sigma: number, K: number): { C: number; d2: number; pExceed: number } {
  const m = Math.exp(mu + (sigma * sigma) / 2)
  const d2 = (mu - Math.log(K)) / sigma
  return { C: m * normCdf(d2 + sigma) - K * normCdf(d2), d2, pExceed: normCdf(d2) }
}

/** Composite Simpson rule for f on [a, b] with an even number n of panels. */
export function simpson(f: (x: number) => number, a: number, b: number, n: number): number {
  const m = n % 2 === 0 ? n : n + 1
  const h = (b - a) / m
  let s = f(a) + f(b)
  for (let i = 1; i < m; i++) s += f(a + i * h) * (i % 2 === 0 ? 2 : 4)
  return (s * h) / 3
}

/**
 * C_num = ∫_K^q [1 − F(y)] dy with q the (1 − 10⁻¹²) quantile. The integral is taken in u = ln y (smooth, no
 * singularity at 0): ∫ [1 − F(e^u)] e^u du from ln K to ln q. 0 when K ≥ q.
 */
export function callByIntegral(mu: number, sigma: number, K: number): number {
  const q = Math.exp(mu - sigma * normInv(1e-12))
  if (!(K < q)) return 0
  return simpson((u) => lognormalSf(Math.exp(u), mu, sigma) * Math.exp(u), Math.log(K), Math.log(q), 4000)
}

/** C_N = (m − K) Φ((m − K)/s) + s φ((m − K)/s): the call on a normal price with the same mean and sd. */
export function callNormal(m: number, s: number, K: number): number {
  const z = (m - K) / s
  return (m - K) * normCdf(z) + s * normPdf(z)
}

export interface I41Result {
  stats: LognormalStats
  pExceed: number
  C: number
  Cnum: number
  diff: number
  CN: number
  pNegative: number
  xMax: number
  capped: boolean
  /** Height of the plot: 1.1 × the density at the mode. */
  yMax: number
  /** True when P(X > K) < 10⁻⁶ (K beyond the 99.9999th percentile). */
  farOutOfTheMoney: boolean
  /** |C − C_num| ≤ 10⁻⁶. */
  converged: boolean
}

export const I41_DEFAULT = { mu: 0.2, sigma: 0.4, K: 1.5 }
export const X_MAX_CAP = 60

export function analyzeI41(mu: number, sigma: number, K: number): I41Result {
  const stats = lognormalStats(mu, sigma)
  const { C, pExceed } = callClosedForm(mu, sigma, K)
  const Cnum = callByIntegral(mu, sigma, K)
  const raw = Math.max(Math.exp(mu + 2.575829 * sigma), 1.2 * K)
  const capped = raw > X_MAX_CAP
  const diff = Math.abs(C - Cnum)
  return {
    stats,
    pExceed,
    C,
    Cnum,
    diff,
    CN: callNormal(stats.mean, stats.sd, K),
    pNegative: normCdf(-stats.mean / stats.sd),
    xMax: capped ? X_MAX_CAP : raw,
    capped,
    yMax: 1.1 * lognormalPdf(stats.mode, mu, sigma),
    farOutOfTheMoney: pExceed < 1e-6,
    converged: diff <= 1e-6,
  }
}

/* ───────────── f4-3: the call of Worked example 4.5 ───────────── */

export const F43 = { mu: Math.log(100) + 0.02, sigma: 0.15, K: 110, xLo: 50, xHi: 180 }
export const f43Density = (x: number): number => lognormalPdf(x, F43.mu, F43.sigma)
export const f43Survival = (x: number): number => lognormalSf(x, F43.mu, F43.sigma)
export const f43Payoff = (x: number): number => Math.max(0, x - F43.K)
/** Area under the survival curve on [K, 180] (3.530135) and on [K, ∞) (3.530641). */
export function f43Areas(): { shaded: number; full: number; tail: number } {
  const shaded = simpson(f43Survival, F43.K, F43.xHi, 4000)
  const full = callClosedForm(F43.mu, F43.sigma, F43.K).C
  return { shaded, full, tail: full - shaded }
}

/* ───────────── f4-4: Chebyshev versus the exact binomial ───────────── */

export const F44_N = [10, 25, 50, 100, 200, 400, 1000] as const

/** log C(n, k). */
const logChoose = (n: number, k: number): number => lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1)

/** P(|X̄_n − ½| > 0.1) for n fair flips: Σ over k with 5|2k − n| > n (integer test, no rounding at the boundary). */
export function exactMiss(n: number): number {
  let s = 0
  for (let k = 0; k <= n; k++) {
    if (5 * Math.abs(2 * k - n) > n) s += Math.exp(logChoose(n, k) - n * Math.LN2)
  }
  return Math.min(1, s)
}

/** Chebyshev bound σ²/(nε²) = 25/n, not clipped at 1. */
export const chebyshevBound = (n: number): number => 25 / n

/* ───────────── i4-2: central limit theorem ───────────── */

export type StepKind = 'exponential' | 'bernoulli'

/** Density of Z_n = (S_n − n)/√n for Exponential(1) steps (S_n ~ Gamma(n, 1)); 0 below −√n. */
export function expZDensity(n: number, z: number): number {
  const sq = Math.sqrt(n)
  const s = n + sq * z
  if (s < 0) return 0
  if (s === 0) return n === 1 ? sq : 0
  return sq * Math.exp((n - 1) * Math.log(s) - s - lgamma(n))
}

/** log P(S_n = k) for S_n ~ Binomial(n, p), computed in log space. */
export function logBinomPmf(n: number, k: number, p: number): number {
  if (k < 0 || k > n) return -Infinity
  if (p <= 0) return k === 0 ? 0 : -Infinity
  if (p >= 1) return k === n ? 0 : -Infinity
  return logChoose(n, k) + k * Math.log(p) + (n - k) * Math.log1p(-p)
}

export interface CltBar {
  k: number
  z: number
  /** Bar height P(S_n = k)/w, so that bar areas are probabilities. */
  height: number
  prob: number
  /** Bar centre z_k ≤ 1 (belongs to the shaded region). */
  inCdf: boolean
}

export interface CltResult {
  kind: StepKind
  n: number
  p: number
  exactCdf: number
  phi1: number
  diff: number
  skewness: number
  excessKurtosis: number
  /** n p (1 − p) (Bernoulli only, else NaN). */
  npq: number
  fewTrials: boolean
  /** Bernoulli bars with centres inside [−4, 4]. */
  bars: CltBar[]
  /** Total probability of bars whose centres fall outside [−4, 4]. */
  outside: number
  /** Exponential density curve samples, starting at z = −√n when that lies inside the window; null for Bernoulli. */
  curve: [number, number][] | null
  maxHeight: number
}

export const PHI_1 = normCdf(1)

export function analyzeClt(kind: StepKind, n: number, p: number): CltResult {
  const phi1 = PHI_1
  if (kind === 'exponential') {
    const exactCdf = gammaP(n, n + Math.sqrt(n))
    const lo = Math.max(-4, -Math.sqrt(n))
    const pts: [number, number][] = []
    const m = 400
    for (let i = 0; i <= m; i++) {
      const z = lo + ((4 - lo) * i) / m
      pts.push([z, expZDensity(n, z)])
    }
    const maxH = Math.max(...pts.map((q) => q[1]))
    return {
      kind,
      n,
      p,
      exactCdf,
      phi1,
      diff: exactCdf - phi1,
      skewness: 2 / Math.sqrt(n),
      excessKurtosis: 6 / n,
      npq: Number.NaN,
      fewTrials: false,
      bars: [],
      outside: 0,
      curve: pts,
      maxHeight: maxH,
    }
  }
  const npq = n * p * (1 - p)
  const sd = Math.sqrt(npq)
  const bars: CltBar[] = []
  let outside = 0
  let cdf = 0
  const kMax = Math.floor(n * p + sd + 1e-9)
  let maxH = 0
  for (let k = 0; k <= n; k++) {
    const prob = Math.exp(logBinomPmf(n, k, p))
    if (k <= kMax) cdf += prob
    const z = (k - n * p) / sd
    if (z >= -4 && z <= 4) {
      const height = prob * sd
      bars.push({ k, z, height, prob, inCdf: k <= kMax })
      maxH = Math.max(maxH, height)
    } else outside += prob
  }
  const exactCdf = Math.min(1, cdf)
  return {
    kind,
    n,
    p,
    exactCdf,
    phi1,
    diff: exactCdf - phi1,
    skewness: (1 - 2 * p) / sd,
    excessKurtosis: (1 - 6 * p * (1 - p)) / npq,
    npq,
    fewTrials: npq < 5,
    bars,
    outside,
    curve: null,
    maxHeight: maxH,
  }
}

/** Top of the vertical axis: 1.2 × max(plotted heights, 0.4). */
export const cltYMax = (r: CltResult): number => 1.2 * Math.max(r.maxHeight, 0.4)
