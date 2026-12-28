/**
 * UC02 chapter 12 — pure mathematics for f12-1 … f12-3, i12-1 and i12-2 (classical statistics, confidence
 * intervals, hypothesis testing). No React: every number is unit-tested against the chapter's check values.
 */
import { mulberry32 } from './math-ch07'
import { binomPmfArray, normCdf, normInv, normSf } from './math-ch10'

/* ───────────── f12-1: log-likelihood of five exponential lifetimes ───────────── */

export const F121_DATA = [0.8, 1.7, 0.4, 2.6, 1.0] as const
export const F121_N = 5
export const F121_SUM = 6.5
/** l(θ) = 5 ln θ − 6.5 θ for θ > 0 (NaN otherwise: the curve must not be drawn for θ ≤ 0). */
export const logLik = (theta: number) => (theta > 0 ? F121_N * Math.log(theta) - F121_SUM * theta : NaN)
export const F121_THETA_HAT = F121_N / F121_SUM
export const F121_MAX = logLik(F121_THETA_HAT)

/** The two θ where l(θ) = max − drop: bisection on each side of the maximum. */
export function levelCrossings(drop = 1): { left: number; right: number } {
  const target = F121_MAX - drop
  const g = (t: number) => logLik(t) - target
  let lo = 1e-9
  let hi = F121_THETA_HAT
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2
    if (g(m) < 0) lo = m
    else hi = m
  }
  const left = (lo + hi) / 2
  lo = F121_THETA_HAT
  hi = 50
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2
    if (g(m) > 0) lo = m
    else hi = m
  }
  return { left, right: (lo + hi) / 2 }
}

/* ───────────── f12-2: least squares ───────────── */

export const F122_DATA: [number, number][] = [[0.8, -2.3], [2.5, 20.9], [5, 103.5], [7.3, 215.8], [9.1, 334]]

export interface LineFit {
  slope: number
  intercept: number
  sse: number
  r2: number
}
/** Ordinary least squares of y on x (one regressor plus intercept). */
export function olsFit(xs: number[], ys: number[]): LineFit {
  const n = xs.length
  const mx = xs.reduce((s, v) => s + v, 0) / n
  const my = ys.reduce((s, v) => s + v, 0) / n
  let sxy = 0
  let sxx = 0
  for (let i = 0; i < n; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my)
    sxx += (xs[i] - mx) ** 2
  }
  const slope = sxy / sxx
  const intercept = my - slope * mx
  let sse = 0
  let sst = 0
  for (let i = 0; i < n; i++) {
    sse += (ys[i] - intercept - slope * xs[i]) ** 2
    sst += (ys[i] - my) ** 2
  }
  return { slope, intercept, sse, r2: 1 - sse / sst }
}

export interface F122Fit {
  linear: LineFit
  quad: LineFit
  residuals: number[]
}
/** Straight line y = a x + b and the quadratic y = c x² + d (the same formulas applied to the pairs (x², y)). */
export function f122Fit(data: [number, number][] = F122_DATA): F122Fit {
  const xs = data.map((d) => d[0])
  const ys = data.map((d) => d[1])
  const linear = olsFit(xs, ys)
  const quad = olsFit(xs.map((x) => x * x), ys)
  return { linear, quad, residuals: data.map(([x, y]) => y - (linear.intercept + linear.slope * x)) }
}

/* ───────────── f12-3: likelihood ratio test against a one-observation test ───────────── */

/** LRT on n = 9 observations: reject when ΣXᵢ > t. */
export const rocA = (t: number): [number, number] => [normSf(t / 3), normCdf((t - 9) / 3)]
/** Test on X₁ alone: reject when X₁ > c. */
export const rocB = (c: number): [number, number] => [normSf(c), normCdf(c - 1)]
export const F123_MARKS_A: { t: number }[] = [{ t: 4.935 }, { t: 3 }, { t: 6 }]
export const F123_MARKS_B: { c: number }[] = [{ c: 1.645 }, { c: 1 }]

/* ───────────── i12-1: what "95 % confidence" means ───────────── */

export type Level = '90' | '95' | '99'
export type SigmaMode = 'known' | 'plugin'
export const Z_LEVEL: Record<Level, number> = { '90': 1.645, '95': 1.96, '99': 2.576 }
export const I121_DEFAULT = { p: 0.3, n: 30, level: '95' as Level, mode: 'known' as SigmaMode, count: 50 }

export interface Interval {
  k: number
  phat: number
  half: number
  lo: number
  hi: number
  covers: boolean
  /** Half-width is exactly 0 (plug-in with all outcomes equal). */
  zeroWidth: boolean
}

export function intervalFor(k: number, n: number, p: number, level: Level, mode: SigmaMode): Interval {
  const phat = k / n
  const sigma = mode === 'known' ? Math.sqrt(p * (1 - p)) : Math.sqrt(phat * (1 - phat))
  const half = (Z_LEVEL[level] * sigma) / Math.sqrt(n)
  const lo = phat - half
  const hi = phat + half
  return { k, phat, half, lo, hi, covers: lo <= p && p <= hi, zeroWidth: half === 0 }
}

/** Exact coverage = Σ_k Binomial(n, p)(k) · 1[interval from k covers p]. */
export function exactCoverage(p: number, n: number, level: Level, mode: SigmaMode): number {
  const pmf = binomPmfArray(n, p)
  let s = 0
  for (let k = 0; k <= n; k++) if (intervalFor(k, n, p, level, mode).covers) s += pmf[k]
  return Math.min(1, s)
}

/** One seeded batch of `count` intervals (K drawn from Binomial(n, p) by inverting the CDF). */
export function drawBatch(p: number, n: number, level: Level, mode: SigmaMode, count: number, seed: number, pmf?: number[]): Interval[] {
  const P = pmf ?? binomPmfArray(n, p)
  const cum = new Array<number>(P.length)
  let run = 0
  for (let j = 0; j < P.length; j++) {
    run += P[j]
    cum[j] = run
  }
  const u = mulberry32(seed)
  const out: Interval[] = []
  for (let i = 0; i < count; i++) {
    const r = u()
    // smallest k with r < cum[k] (binary search); n if rounding leaves r above the last partial sum
    let lo = 0
    let hi = n
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (r < cum[mid]) hi = mid
      else lo = mid + 1
    }
    out.push(intervalFor(lo, n, p, level, mode))
  }
  return out
}

export const batchSeed = (batchIndex: number) => 20260 + 7919 * batchIndex

export function tally(intervals: Interval[]): { covered: number; total: number } {
  let covered = 0
  for (const iv of intervals) if (iv.covers) covered++
  return { covered, total: intervals.length }
}

/* ───────────── i12-2: threshold, α and β for the mean of n normal observations ───────────── */

export const I122_DEFAULT = { n: 9, mu1: 1, alpha: 0.05, alphaMode: true }
export const I122_AXIS: [number, number] = [-1.5, 3.5]
export const I122_T_RANGE: [number, number] = [-1, 3]

/** t = z_α/√n with Φ(z_α) = 1 − α. */
export const thresholdFromAlpha = (alpha: number, n: number) => normInv(1 - alpha) / Math.sqrt(n)
export const alphaOf = (t: number, n: number) => normSf(t * Math.sqrt(n))
export const betaOf = (t: number, n: number, mu1: number) => normCdf((t - mu1) * Math.sqrt(n))
/** (α, β) trade-off curve for the current n and μ₁: s = t√n runs over the real line. */
export const rocPoint = (s: number, n: number, mu1: number): [number, number] => [normSf(s), normCdf(s - mu1 * Math.sqrt(n))]

/** 4-decimal probability text; values that would round to 0 or 1 are worded instead. */
export function fmtProb(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (v < 0.00005) return 'less than 0.0001'
  if (v >= 0.99995) return 'greater than 0.9999'
  return v.toFixed(4)
}
