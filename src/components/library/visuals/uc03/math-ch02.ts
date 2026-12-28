/**
 * UC03 chapter 2 — pure mathematics for f2-1 … f2-4, i2-1 and i2-2 (limit theorems for inference).
 * No React: every number is unit-tested against the chapter's Python check values.
 */
import { binomPmfArray, normCdf, normPdf, normSf } from '../uc02/math-ch10'
import { logFact } from '../uc02/math-ch08'
import { mulberry32 } from '../uc02/math-ch01'

export { normCdf, normPdf }

/* ───────────── tail probability, bounds and approximation (i2-1, f2-3) ───────────── */

/** Exact P(|K/n − p| ≥ ε), K ~ Binomial(n, p): pmf summed over k with |k/n − p| ≥ ε − 1e-12. */
export function exactDeviation(n: number, p: number, eps: number, pmf?: number[]): number {
  const dist = pmf ?? binomPmfArray(n, p)
  let s = 0
  for (let k = 0; k <= n; k++) if (Math.abs(k / n - p) >= eps - 1e-12) s += dist[k]
  return Math.min(1, s)
}

export const chebyshev = (n: number, p: number, eps: number) => (p * (1 - p)) / (n * eps * eps)
export const hoeffding = (n: number, eps: number) => 2 * Math.exp(-2 * n * eps * eps)
export const cltApprox = (n: number, p: number, eps: number) => 2 * normSf((eps * Math.sqrt(n)) / Math.sqrt(p * (1 - p)))

/** Probability text: "< 0.0001" below 1e-4, otherwise 4 decimals. */
export function fmtProb4(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (v < 0.0001) return v <= 0 ? '0.0000' : '< 0.0001'
  return v.toFixed(4)
}

/** A bound as text; values above 1 carry the note that they carry no information. */
export function fmtBound(v: number): { text: string; vacuous: boolean } {
  if (!Number.isFinite(v)) return { text: '—', vacuous: false }
  return { text: fmtProb4(v), vacuous: v > 1 }
}

/* ───────────── i2-1: seeded running averages ───────────── */

export const I21_DEFAULT = { p: 0.5, eps: 0.05, paths: 20, horizon: 2000, n: 400, seed: 1 } as const
export const I21_MAX_PATHS = 200
export const I21_MAX_HORIZON = 5000

export interface PathBundle {
  paths: number
  horizon: number
  /** cum[i * (horizon + 1) + k] = number of successes among the first k draws of path i. */
  cum: Uint16Array
}

/** `paths` seeded Bernoulli(p) sequences of length `horizon`; path i has its own stream, so adding paths keeps the earlier ones. */
export function simulatePaths(p: number, paths: number, horizon: number, seed: number): PathBundle {
  const cum = new Uint16Array(paths * (horizon + 1))
  for (let i = 0; i < paths; i++) {
    const rng = mulberry32(seed * 1000003 + i * 7919 + 17)
    const base = i * (horizon + 1)
    let s = 0
    for (let k = 1; k <= horizon; k++) {
      if (rng() < p) s++
      cum[base + k] = s
    }
  }
  return { paths, horizon, cum }
}

/** Running average of path i after k draws. */
export const runningAverage = (b: PathBundle, i: number, k: number) => b.cum[i * (b.horizon + 1) + k] / k

/** Plot abscissae 1..horizon: every integer up to 40, then ~360 log-spaced integers (the x axis is logarithmic). */
export function plotKs(horizon: number): number[] {
  const set = new Set<number>()
  for (let k = 1; k <= Math.min(40, horizon); k++) set.add(k)
  const steps = 360
  for (let j = 0; j <= steps; j++) set.add(Math.min(horizon, Math.max(1, Math.round(10 ** ((j / steps) * Math.log10(horizon))))))
  set.add(horizon)
  return [...set].sort((a, b) => a - b)
}

/** Fraction of paths with |Xbar_n − p| ≥ ε (same tolerance as the exact sum). */
export function fractionOutside(b: PathBundle, p: number, n: number, eps: number): number {
  let out = 0
  for (let i = 0; i < b.paths; i++) if (Math.abs(runningAverage(b, i, n) - p) >= eps - 1e-12) out++
  return out / b.paths
}

/* ───────────── standardized binomial (f2-2, i2-2) ───────────── */

export interface Staircase {
  /** x_k = (k − np)/sqrt(np(1 − p)), k = 0..n. */
  x: number[]
  /** F(x_k) = P(K ≤ k) (value just after the jump). */
  after: number[]
  /** F(x_k−) = P(K ≤ k − 1) (value just before the jump). */
  before: number[]
  pmf: number[]
  sigma: number
}

export function binomialStaircase(n: number, p: number): Staircase {
  const pmf = binomPmfArray(n, p)
  const sigma = Math.sqrt(n * p * (1 - p))
  const x: number[] = []
  const after: number[] = []
  const before: number[] = []
  let acc = 0
  for (let k = 0; k <= n; k++) {
    x.push((k - n * p) / sigma)
    before.push(Math.min(1, acc))
    acc += pmf[k]
    after.push(Math.min(1, acc))
  }
  return { x, after, before, pmf, sigma }
}

/** Largest vertical gap sup |F_n − Φ|, with the point and side where it occurs. */
export function staircaseGap(s: Staircase): { gap: number; at: number; side: 'before' | 'after'; fn: number } {
  let gap = -1
  let at = 0
  let side: 'before' | 'after' = 'after'
  let fn = 0
  for (let k = 0; k < s.x.length; k++) {
    const phi = normCdf(s.x[k])
    const dA = Math.abs(s.after[k] - phi)
    const dB = Math.abs(s.before[k] - phi)
    if (dA > gap) {
      gap = dA
      at = s.x[k]
      side = 'after'
      fn = s.after[k]
    }
    if (dB > gap) {
      gap = dB
      at = s.x[k]
      side = 'before'
      fn = s.before[k]
    }
  }
  return { gap, at, side, fn }
}

export const Z_975 = 1.959964

/** P(|Z_n| ≤ 1.959964) for the standardized binomial: pmf summed over k with |x_k| ≤ 1.959964. */
export function binomialWithin196(s: Staircase): number {
  let t = 0
  for (let k = 0; k < s.x.length; k++) if (Math.abs(s.x[k]) <= Z_975) t += s.pmf[k]
  return Math.min(1, t)
}

/* ───────────── Exponential(1): Z_n = sqrt(n)(Xbar − 1), n Xbar ~ Gamma(n, 1) ───────────── */

/** Density of Z_n at x: sqrt(n) f_Gamma(n + x sqrt(n)), f_Gamma(t) = t^(n−1) e^(−t)/(n − 1)!; 0 when t ≤ 0 (n = 1: 1 at t = 0+). */
export function expZDensity(n: number, x: number): number {
  const t = n + x * Math.sqrt(n)
  if (t < 0) return 0
  if (t === 0) return n === 1 ? Math.sqrt(n) : 0
  return Math.sqrt(n) * Math.exp((n - 1) * Math.log(t) - t - logFact(n - 1))
}

/** Gamma(n, 1) cdf for integer n: P(Poisson(t) ≥ n) = 1 − Σ_{j<n} e^(−t) t^j / j!, summed in log space. */
export function gammaCdfInt(n: number, t: number): number {
  if (t <= 0) return 0
  const lt = Math.log(t)
  let s = 0
  for (let j = 0; j < n; j++) s += Math.exp(-t + j * lt - logFact(j))
  return Math.min(1, Math.max(0, 1 - s))
}

/** Exact cdf of Z_n at x for the exponential case. */
export const expZCdf = (n: number, x: number) => gammaCdfInt(n, n + x * Math.sqrt(n))

/** P(|Z_n| ≤ 1.959964) by Gamma cdf difference. */
export const expWithin196 = (n: number) => gammaCdfInt(n, n + Z_975 * Math.sqrt(n)) - gammaCdfInt(n, n - Z_975 * Math.sqrt(n))

export const GRID_POINTS = 200001

/**
 * sup |F_n − Φ| for the exponential case on a grid of 200001 points of [−6, 6]; the cdf comes from a cumulative
 * trapezoid of the exact density (starting at the left end of the support), exact closed form for n = 1.
 */
export function expSupGap(n: number): number {
  const lo = -6
  const hi = 6
  const h = (hi - lo) / (GRID_POINTS - 1)
  let gap = 0
  if (n === 1) {
    for (let i = 0; i < GRID_POINTS; i++) {
      const x = lo + i * h
      const F = x < -1 ? 0 : 1 - Math.exp(-(x + 1))
      gap = Math.max(gap, Math.abs(F - normCdf(x)))
    }
    return gap
  }
  let F = 0
  let prev = expZDensity(n, lo)
  for (let i = 0; i < GRID_POINTS; i++) {
    const x = lo + i * h
    const f = expZDensity(n, x)
    if (i > 0) F += 0.5 * (prev + f) * h
    prev = f
    gap = Math.max(gap, Math.abs(F - normCdf(x)))
  }
  return gap
}

/** Piecewise-linear polyline of the exponential Z_n density on [−4, 4]. */
export function expZCurve(n: number, points = 400): [number, number][] {
  const pts: [number, number][] = []
  const start = Math.max(-4, -Math.sqrt(n))
  if (n === 1) pts.push([-1, 0])
  for (let i = 0; i <= points; i++) {
    const x = start + ((4 - start) * i) / points
    pts.push([x, expZDensity(n, x)])
  }
  return pts
}

/* ───────────── f2-4: delta method for g(x) = 1/x ───────────── */

export const F24 = { lambda: 0.25, theta: 4, n: 64, sigma: 4, sdT: 0.5, slope: -1 / 16, sdY: 0.03125 } as const

export const g = (x: number) => 1 / x
export const tangent = (x: number) => 0.25 - (x - 4) / 16
/** Density of Y = 1/X, X ~ N(4, 0.5²): φ((1/y − 4)/0.5)/(0.5 y²). */
export const imageDensity = (y: number) => (y <= 0 ? 0 : normPdf((1 / y - 4) / 0.5) / (0.5 * y * y))
/** Density of N(0.25, 0.03125²) (the linearised image). */
export const linearImageDensity = (y: number) => normPdf((y - 0.25) / F24.sdY) / F24.sdY
