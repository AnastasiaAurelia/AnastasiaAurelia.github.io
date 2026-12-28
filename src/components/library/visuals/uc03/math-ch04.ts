/**
 * UC03 chapter 4 — pure mathematics for i4-1, f4-1 … f4-4 and i4-2 (confidence intervals for the Bernoulli mean).
 * No React: every number is unit-tested against the chapter's Python check values.
 */
import { binomPmfArray, normCdf, normInv, normPdf } from '../uc02/math-ch10'
import { mulberry32 } from '../uc02/math-ch01'

export { normCdf, normInv, normPdf }

/* ───────────── the four intervals ───────────── */

export type Method = 'J1' | 'J2' | 'J3' | 'JH'
export const METHODS: Method[] = ['J1', 'J2', 'J3', 'JH']
export const METHOD_NAMES: Record<Method, string> = { J1: 'Conservative', J2: 'Solve for p', J3: 'Plug-in', JH: 'Hoeffding' }
export const ALPHAS = [0.1, 0.05, 0.01] as const
/** Tolerance on the interval endpoints when testing "p in interval". */
export const TOL = 1e-12

/** q = Φ⁻¹(1 − α/2). */
export const quantile = (alpha: number) => normInv(1 - alpha / 2)

/** Interval [lo, hi] (unclipped) of the chosen method for K/n = xbar. */
export function interval(method: Method, xbar: number, n: number, alpha: number): [number, number] {
  const q = quantile(alpha)
  switch (method) {
    case 'J1': {
      const h = q / (2 * Math.sqrt(n))
      return [xbar - h, xbar + h]
    }
    case 'J2': {
      const c = (q * q) / n
      const r = Math.sqrt(c * xbar * (1 - xbar) + (c * c) / 4)
      return [(xbar + c / 2 - r) / (1 + c), (xbar + c / 2 + r) / (1 + c)]
    }
    case 'J3': {
      const h = q * Math.sqrt((xbar * (1 - xbar)) / n)
      return [xbar - h, xbar + h]
    }
    case 'JH': {
      const h = Math.sqrt(Math.log(2 / alpha) / (2 * n))
      return [xbar - h, xbar + h]
    }
  }
}

/** Intervals for K = 0..n. */
export function intervalTable(method: Method, n: number, alpha: number): { lo: Float64Array; hi: Float64Array } {
  const lo = new Float64Array(n + 1)
  const hi = new Float64Array(n + 1)
  for (let k = 0; k <= n; k++) {
    const [a, b] = interval(method, k / n, n, alpha)
    lo[k] = a
    hi[k] = b
  }
  return { lo, hi }
}

/** Exact coverage Σ_k pmf(k) 1{lo(k) − tol ≤ p ≤ hi(k) + tol}. */
export function exactCoverage(method: Method, n: number, p: number, alpha: number, pmf?: number[], table?: { lo: Float64Array; hi: Float64Array }): number {
  const dist = pmf ?? binomPmfArray(n, p)
  const t = table ?? intervalTable(method, n, alpha)
  let s = 0
  for (let k = 0; k <= n; k++) if (t.lo[k] - TOL <= p && p <= t.hi[k] + TOL) s += dist[k]
  return Math.min(1, s)
}

/** Expected length E_p[min(hi, 1) − max(lo, 0)] of the interval clipped to [0, 1]. */
export function expectedLength(method: Method, n: number, p: number, alpha: number, pmf?: number[], table?: { lo: Float64Array; hi: Float64Array }): number {
  const dist = pmf ?? binomPmfArray(n, p)
  const t = table ?? intervalTable(method, n, alpha)
  let s = 0
  for (let k = 0; k <= n; k++) s += dist[k] * (Math.min(t.hi[k], 1) - Math.max(t.lo[k], 0))
  return s
}

/** Limiting coverage of J1: 2Φ(q / (2 sqrt(p(1 − p)))) − 1. */
export const limitingCoverageJ1 = (p: number, alpha: number) => 2 * normCdf(quantile(alpha) / (2 * Math.sqrt(p * (1 - p)))) - 1

/** Probability that the plug-in interval is a single point: (1 − p)^n + p^n. */
export const degenerateProb = (n: number, p: number) => (1 - p) ** n + p ** n

/** Grid p = 0.001 … 0.999 (step 0.001), exactly as multiples of 1/1000. */
export const GRID: number[] = Array.from({ length: 999 }, (_, i) => (i + 1) / 1000)

export interface CoverageGrid {
  ps: number[]
  cov: Record<Method, Float64Array>
  len: Record<Method, Float64Array>
}

/** Exact coverage and expected clipped length of all four methods on the grid (pmf computed once per p). */
export function coverageGrid(n: number, alpha: number): CoverageGrid {
  const tables = Object.fromEntries(METHODS.map((m) => [m, intervalTable(m, n, alpha)])) as Record<Method, { lo: Float64Array; hi: Float64Array }>
  const cov = Object.fromEntries(METHODS.map((m) => [m, new Float64Array(GRID.length)])) as Record<Method, Float64Array>
  const len = Object.fromEntries(METHODS.map((m) => [m, new Float64Array(GRID.length)])) as Record<Method, Float64Array>
  GRID.forEach((p, i) => {
    const pmf = binomPmfArray(n, p)
    for (const m of METHODS) {
      cov[m][i] = exactCoverage(m, n, p, alpha, pmf, tables[m])
      len[m][i] = expectedLength(m, n, p, alpha, pmf, tables[m])
    }
  })
  return { ps: GRID, cov, len }
}

/** Minimum of a grid series over p in [0.010, 0.990]; ties (symmetry p ↔ 1 − p) report the smaller p. */
export function minOverGrid(values: Float64Array): { value: number; p: number } {
  let best = Infinity
  let at = 0.01
  for (let i = 9; i <= 989; i++) {
    if (values[i] < best - 1e-12) {
      best = values[i]
      at = GRID[i]
    }
  }
  return { value: best, p: at }
}

/* ───────────── i4-1: seeded samples ───────────── */

export const I41_DEFAULT = { p: 0.3, n: 50, alpha: 0.05, method: 'J3' as Method, seed: 1, shown: 100 } as const
export const I41_SHOWN = 100

/** Cumulative distribution of Binomial(n, p) for inversion sampling. */
export function binomCdf(n: number, p: number): Float64Array {
  const pmf = binomPmfArray(n, p)
  const cdf = new Float64Array(n + 1)
  let s = 0
  for (let k = 0; k <= n; k++) {
    s += pmf[k]
    cdf[k] = s
  }
  cdf[n] = 1
  return cdf
}

/** Smallest k with cdf[k] ≥ u (binary search). */
export function invertCdf(cdf: Float64Array, u: number): number {
  let a = 0
  let b = cdf.length - 1
  while (a < b) {
    const m = (a + b) >> 1
    if (cdf[m] >= u) b = m
    else a = m + 1
  }
  return a
}

/** The first `count` samples K_j ~ Binomial(n, p) of the seeded stream (the prefix does not change when count grows). */
export function sampleKs(n: number, p: number, seed: number, count: number): Int32Array {
  const rng = mulberry32(seed * 2654435761 + 12345)
  const cdf = binomCdf(n, p)
  const out = new Int32Array(count)
  for (let j = 0; j < count; j++) out[j] = invertCdf(cdf, rng())
  return out
}

export interface DrawnInterval {
  k: number
  xbar: number
  lo: number
  hi: number
  hit: boolean
  /** Plug-in interval collapsed to a point (K = 0 or K = n). */
  collapsed: boolean
}

export function drawInterval(method: Method, k: number, n: number, p: number, alpha: number): DrawnInterval {
  const xbar = k / n
  const [lo, hi] = interval(method, xbar, n, alpha)
  return { k, xbar, lo, hi, hit: lo - TOL <= p && p <= hi + TOL, collapsed: method === 'J3' && (k === 0 || k === n) }
}

/** Running tally over the first `count` samples. */
export function tally(method: Method, ks: Int32Array, n: number, p: number, alpha: number): number {
  let hits = 0
  for (let j = 0; j < ks.length; j++) if (drawInterval(method, ks[j], n, p, alpha).hit) hits++
  return hits
}

/* ───────────── f4-1, f4-2, f4-4 fixed numbers ───────────── */

export const F41_LEVELS = [
  { level: '90%', alpha: 0.1, q: 1.645 },
  { level: '95%', alpha: 0.05, q: 1.96 },
  { level: '99%', alpha: 0.01, q: 2.576 },
] as const

export const F42 = { n: 40, xbar: 0.15, q: 1.96 } as const

/** Roots of (xbar − p)² = c p (1 − p), i.e. the ends of J2. */
export function f42Roots(n = F42.n, xbar = F42.xbar, q = F42.q): { c: number; lo: number; hi: number } {
  const c = (q * q) / n
  const a = 1 + c
  const b = -(2 * xbar + c)
  const d = xbar * xbar
  const disc = Math.sqrt(b * b - 4 * a * d)
  return { c, lo: (-b - disc) / (2 * a), hi: (-b + disc) / (2 * a) }
}

/** Exact cdf of Y_n = n(1 − M_n/θ): 1 − (1 − t/n)^n on [0, n] (1 beyond). */
export const pivotCdf = (n: number, t: number) => (t <= 0 ? 0 : t >= n ? 1 : 1 - (1 - t / n) ** n)
export const expCdf1 = (t: number) => (t <= 0 ? 0 : 1 - Math.exp(-t))

/** Worked example 4.8: n = 25, M = 7.8. */
export function f44Example(n = 25, m = 7.8, alpha = 0.05): { asymptotic: [number, number]; exact: [number, number]; unbiased: number } {
  return {
    asymptotic: [m, m / (1 - Math.log(1 / alpha) / n)],
    exact: [m, m / alpha ** (1 / n)],
    unbiased: ((n + 1) / n) * m,
  }
}

/** Fixed points quoted by the f4-3 panels. */
export const F43_POINTS = [0.05, 0.1, 0.2, 0.5] as const
