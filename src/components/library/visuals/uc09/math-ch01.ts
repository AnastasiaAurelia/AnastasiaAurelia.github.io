import { lgamma } from '../uc03/special'

/**
 * UC09 chapter 1 — pure mathematics for f1-1 … f1-4, i1-1 and i1-2 (discrete distributions, the binomial law,
 * sampling without replacement). Checked against exact Python (math.comb) in __tests__/uc09-ch01-math.test.ts.
 */

/* ───────────── probability tables (f1-1, i1-1) ───────────── */

export const TABLE_X = [0, 1, 2, 3, 4, 5, 6] as const
/** The help-desk table: tickets in the 9:00 hour. */
export const HELP_DESK = [0.05, 0.15, 0.3, 0.25, 0.15, 0.07, 0.03] as const
export const I11_PRESETS = {
  helpDesk: [...HELP_DESK],
  extremes: [0.5, 0, 0, 0, 0, 0, 0.5],
  single: [0, 0, 0, 1, 0, 0, 0],
  uniform: [1, 1, 1, 1, 1, 1, 1],
} as const
export const I11_DEFAULT = { weights: [...HELP_DESK], a: 2, b: 4 }

export interface TableStats {
  p: number[]
  mean: number
  ex2: number
  variance: number
  sd: number
}

/** Normalise non-negative weights and compute the moments of X over the values 0..n−1. Null when every weight is 0 (or one is invalid). */
export function tableStats(weights: readonly number[]): TableStats | null {
  if (weights.some((w) => !Number.isFinite(w) || w < 0)) return null
  const total = weights.reduce((a, b) => a + b, 0)
  if (!(total > 0)) return null
  const p = weights.map((w) => w / total)
  const mean = p.reduce((s, q, x) => s + x * q, 0)
  const ex2 = p.reduce((s, q, x) => s + x * x * q, 0)
  const variance = Math.max(0, ex2 - mean * mean)
  return { p, mean, ex2, variance, sd: Math.sqrt(variance) }
}

/** P(a ≤ X ≤ b) over integer positions; null when a > b. */
export function rangeProb(p: readonly number[], a: number, b: number): number | null {
  if (a > b) return null
  let s = 0
  for (let k = Math.max(0, a); k <= Math.min(p.length - 1, b); k++) s += p[k]
  return s
}

/* ───────────── binomial (f1-2, i1-2, f1-3) ───────────── */

export const logChoose = (n: number, k: number) => lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1)

/** Whole pmf of Bin(n, p), k = 0..n, via log-gamma (exact enough for n ≤ a few hundred); p = 0 and p = 1 are point masses. */
export function binomPmf(n: number, p: number): number[] {
  const out = new Array<number>(n + 1).fill(0)
  if (p <= 0) {
    out[0] = 1
    return out
  }
  if (p >= 1) {
    out[n] = 1
    return out
  }
  const lp = Math.log(p)
  const lq = Math.log1p(-p)
  for (let k = 0; k <= n; k++) out[k] = Math.exp(logChoose(n, k) + k * lp + (n - k) * lq)
  return out
}

export const binomMean = (n: number, p: number) => n * p
export const binomSd = (n: number, p: number) => Math.sqrt(n * p * (1 - p))

/** Moments of a pmf over k = 0..n computed from the pmf itself (used to cross-check the formulas). */
export function pmfMoments(pmf: readonly number[]): { mean: number; sd: number } {
  const mean = pmf.reduce((s, q, k) => s + k * q, 0)
  const ex2 = pmf.reduce((s, q, k) => s + k * k * q, 0)
  return { mean, sd: Math.sqrt(Math.max(0, ex2 - mean * mean)) }
}

export interface I12State {
  n: number
  p: number
  a: number
  b: number
  /** Count failures instead of successes (p ↔ 1 − p). */
  failures: boolean
}
export const I12_DEFAULT: I12State = { n: 20, p: 0.38, a: 7, b: 7, failures: false }

export interface I12Result {
  /** Probability of success for the counted event (p, or 1 − p when counting failures). */
  pc: number
  pmf: number[]
  mean: number
  sd: number
  /** Null when a > b. */
  range: number | null
  atMost: number
  atLeast: number
  /** Effective (clamped) interval. */
  a: number
  b: number
  badOrder: boolean
}

export const clampInt = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, Math.round(v)))

export function i12(s: I12State): I12Result {
  const n = clampInt(s.n, 1, 60)
  const pc = s.failures ? 1 - s.p : s.p
  const pmf = binomPmf(n, pc)
  const a = clampInt(s.a, 0, n)
  const b = clampInt(s.b, 0, n)
  const sum = (lo: number, hi: number) => {
    let t = 0
    for (let k = lo; k <= hi; k++) t += pmf[k]
    return t
  }
  return {
    pc,
    pmf,
    mean: binomMean(n, pc),
    sd: binomSd(n, pc),
    range: a > b ? null : sum(a, b),
    atMost: sum(0, b),
    atLeast: sum(a, n),
    a,
    b,
    badOrder: a > b,
  }
}

/** Y-axis top: the largest probability rounded up to the next 0.05 (at least 0.05). */
export const axisTop = (pmf: readonly number[]) => Math.max(0.05, Math.ceil(Math.max(...pmf) * 20 - 1e-9) / 20)

/** The sixteen S/F strings of four trials, ordered by number of successes then lexicographically (S before F). */
export function strings4(): { s: string; k: number }[] {
  const out: { s: string; k: number }[] = []
  for (let m = 0; m < 16; m++) {
    const s = [3, 2, 1, 0].map((i) => ((m >> i) & 1 ? 'F' : 'S')).join('')
    out.push({ s, k: s.split('S').length - 1 })
  }
  return out.sort((x, y) => x.k - y.k || (x.s < y.s ? -1 : 1))
}
export const F12 = { n: 4, p: 0.3 }

export const F13 = { n: 15, pS: 0.45, pD: 0.55, kS: 6, kD: 9 }
export const F14 = { n: 20, share: 0.38, small: { N: 50, K: 19 }, large: { N: 5000, K: 1900 } }

/* ───────────── hypergeometric (f1-4) ───────────── */

/** P(S = k) for a sample of n without replacement from N items of which K are successes, k = 0..n. */
export function hyperPmf(N: number, K: number, n: number): number[] {
  const out = new Array<number>(n + 1).fill(0)
  const lo = Math.max(0, n - (N - K))
  const hi = Math.min(n, K)
  const base = logChoose(N, n)
  for (let k = lo; k <= hi; k++) out[k] = Math.exp(logChoose(K, k) + logChoose(N - K, n - k) - base)
  return out
}

/** Standard deviation of the hypergeometric: sqrt(n (K/N)(1 − K/N)(N − n)/(N − 1)). */
export const hyperSd = (N: number, K: number, n: number) => Math.sqrt(((n * K) / N) * (1 - K / N) * ((N - n) / (N - 1)))
