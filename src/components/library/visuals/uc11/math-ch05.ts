/**
 * UC11 chapter 5 — pure mathematics for f5-1 … f5-4, i5-1 and i5-2 (random walks, the multiplicative game,
 * gambler's ruin, a rating Markov chain). No React; unit-tested in uc11-ch05-math.test.ts.
 * Simulated figures use the library's seeded mulberry32 stream (the published figure is reproducible; the
 * chapter's Python used numpy, so the individual paths differ but every stated check holds).
 */
import { normCdf } from '../uc02/math-ch10'
import { mulberry32 } from '../uc02/math-ch07'

/* ───────────── f5-1: fair walk with ±k√n bands ───────────── */

export const F51_SEED = 2024
export const F51_PATHS = 10
export const F51_STEPS = 1000

/** Paths S_0 … S_N of the fair ±1 walk; path j uses its own stream so a path never depends on the others. */
export function fairWalks(seed: number, paths: number, steps: number): number[][] {
  return Array.from({ length: paths }, (_, j) => {
    const rng = mulberry32(seed * 1009 + j * 7919 + 1)
    const s = [0]
    for (let i = 0; i < steps; i++) s.push(s[i] + (rng() < 0.5 ? 1 : -1))
    return s
  })
}

/** Fraction of the (path, time n ≥ 1) points with |S_n| > c √n. */
export function exceedFraction(paths: number[][], c: number): number {
  let bad = 0
  let total = 0
  for (const p of paths) {
    for (let n = 1; n < p.length; n++) {
      total++
      if (Math.abs(p[n]) > c * Math.sqrt(n)) bad++
    }
  }
  return total === 0 ? 0 : bad / total
}

/* ───────────── i5-1: three-valued walk ───────────── */

export const I51_DEFAULT = { p: 0.55, q: 0.45, N: 1000, paths: 20, seed: 7 }

export interface DriftStats {
  /** p + q ≤ 1 (else nothing is drawn). */
  valid: boolean
  mu: number
  var: number
  mean: number
  sd: number
  /** 4σ²/μ² (Infinity when μ = 0, NaN when σ² = 0 and μ = 0). */
  crossover: number
  /** Normal approximation Φ(Nμ/(σ√N)); null when σ = 0 or μ = 0 (handled by the cases below). */
  pPositive: number | null
  kind: 'ok' | 'invalid' | 'allZero' | 'noDrift' | 'deterministic'
}

export function driftStats(p: number, q: number, N: number): DriftStats {
  const eps = 1e-9
  const mu = p - q
  const v = p + q - mu * mu
  const base = { mu, var: Math.max(0, v), mean: N * mu, sd: Math.sqrt(Math.max(0, v) * N) }
  if (p + q > 1 + eps) return { valid: false, ...base, crossover: Number.NaN, pPositive: null, kind: 'invalid' }
  if (p + q < eps) return { valid: true, mu: 0, var: 0, mean: 0, sd: 0, crossover: Number.NaN, pPositive: null, kind: 'allZero' }
  if (v < eps) return { valid: true, ...base, var: 0, sd: 0, crossover: 0, pPositive: mu > 0 ? 1 : 0, kind: 'deterministic' }
  if (Math.abs(mu) < eps) return { valid: true, ...base, crossover: Number.POSITIVE_INFINITY, pPositive: null, kind: 'noDrift' }
  return { valid: true, ...base, crossover: (4 * v) / (mu * mu), pPositive: normCdf((N * mu) / (Math.sqrt(v) * Math.sqrt(N))), kind: 'ok' }
}

/** Paths of the three-valued walk (uniform u: u < p → +1, u ≥ 1 − q → −1, else 0); path j has its own stream. */
export function threeValuedWalks(p: number, q: number, N: number, paths: number, seed: number): number[][] {
  return Array.from({ length: paths }, (_, j) => {
    const rng = mulberry32(seed * 100003 + j * 7919 + 17)
    const s = new Array<number>(N + 1)
    s[0] = 0
    for (let i = 0; i < N; i++) {
      const u = rng()
      s[i + 1] = s[i] + (u < p ? 1 : u >= 1 - q ? -1 : 0)
    }
    return s
  })
}

/** Vertical range [min(nμ − 3σ√n), max(nμ + 3σ√n)] over n ≤ N, always including 0; ±1 when there is no spread at all. */
export function driftRange(mu: number, sigma: number, N: number): [number, number] {
  // With s = √n the edges are μ s² ∓ 3σ s: parabolas in s, so the extremes are at s = 0, s = √N or the vertex 3σ/(2|μ|).
  const sN = Math.sqrt(N)
  const sVertex = mu !== 0 ? (3 * sigma) / (2 * Math.abs(mu)) : Number.POSITIVE_INFINITY
  const ss = sVertex < sN ? [0, sVertex, sN] : [0, sN]
  let lo = 0
  let hi = 0
  for (const s of ss) {
    lo = Math.min(lo, mu * s * s - 3 * sigma * s)
    hi = Math.max(hi, mu * s * s + 3 * sigma * s)
  }
  if (hi - lo < 1e-9) return [-1, 1]
  return [lo, hi]
}

/* ───────────── f5-2: the multiplicative game ───────────── */

export const F52_SEED = 13
export const F52_PATHS = 100
export const F52_ROUNDS = 50
export const F52_FLOOR = 1e-6

/** Wealth paths M_0 … M_n for factors 1.5 / 0.5 (each equally likely). */
export function multiplicativeWalks(seed: number, paths: number, rounds: number): number[][] {
  return Array.from({ length: paths }, (_, j) => {
    const rng = mulberry32(seed * 7001 + j * 104729 + 3)
    const m = [1]
    for (let i = 0; i < rounds; i++) m.push(m[i] * (rng() < 0.5 ? 1.5 : 0.5))
    return m
  })
}

/** Quantile of K ~ Binomial(n, ½): the smallest k with P(K ≤ k) ≥ q. */
export function binomHalfQuantile(n: number, q: number): number {
  let c = 0
  let logC = 0 // log C(n, 0)
  for (let k = 0; k <= n; k++) {
    if (k > 0) logC += Math.log((n - k + 1) / k)
    c += Math.exp(logC - n * Math.LN2)
    if (c >= q - 1e-12) return k
  }
  return n
}

/** Exact q-quantile of M_n = 1.5^K 0.5^{n−K}. */
export const wealthQuantile = (n: number, q: number): number => {
  const k = binomHalfQuantile(n, q)
  return 1.5 ** k * 0.5 ** (n - k)
}

/** Smooth median curve 0.75^(n/2). */
export const wealthMedian = (n: number): number => 0.75 ** (n / 2)

/** P(M_n ≥ 1) = P(K ≥ ⌈n ln 2/ln 3⌉) for K ~ Binomial(n, ½). */
export function probAhead(n: number): number {
  const kMin = Math.ceil((n * Math.LN2) / Math.log(3) - 1e-12)
  let s = 0
  let logC = 0
  for (let k = 0; k <= n; k++) {
    if (k > 0) logC += Math.log((n - k + 1) / k)
    if (k >= kMin) s += Math.exp(logC - n * Math.LN2)
  }
  return s
}

/* ───────────── f5-3 / i5-2: gambler's ruin ───────────── */

export const FAIR_EPS = 1e-9

/** h(k) = P(reach +A before −B from k) (stable for r > 1 and r < 1); k ∈ {−B, …, A}. */
export function ruinWin(p: number, A: number, B: number, k: number): number {
  if (Math.abs(p - 0.5) < FAIR_EPS) return (k + B) / (A + B)
  const r = (1 - p) / p
  if (r > 1) {
    const t = r ** (-A - B)
    return (r ** (k - A) - t) / (1 - t)
  }
  return (r ** (k + B) - 1) / (r ** (A + B) - 1)
}

/** 1 − h(k) without cancellation. */
export function ruinLose(p: number, A: number, B: number, k: number): number {
  if (Math.abs(p - 0.5) < FAIR_EPS) return (A - k) / (A + B)
  const r = (1 - p) / p
  if (r > 1) {
    const t = r ** (-A - B)
    return (1 - r ** (k - A)) / (1 - t)
  }
  return (r ** (A + B) - r ** (k + B)) / (r ** (A + B) - 1)
}

/** Expected number of further steps g(k). */
export function ruinDuration(p: number, A: number, B: number, k: number): number {
  if (Math.abs(p - 0.5) < FAIR_EPS) return (A - k) * (k + B)
  const q = 1 - p
  return ((A - k) * ruinWin(p, A, B, k) - (k + B) * ruinLose(p, A, B, k)) / (p - q)
}

export interface RuinResult {
  ks: number[]
  h: number[]
  fair: number[]
  g: number[]
  win0: number
  lose0: number
  dur0: number
  ratio: number | null
  gain: number
  gMax: number
}

export function analyzeRuin(p: number, A: number, B: number): RuinResult {
  const ks: number[] = []
  for (let k = -B; k <= A; k++) ks.push(k)
  const h = ks.map((k) => ruinWin(p, A, B, k))
  const g = ks.map((k) => ruinDuration(p, A, B, k))
  const win0 = ruinWin(p, A, B, 0)
  const lose0 = ruinLose(p, A, B, 0)
  return {
    ks,
    h,
    fair: ks.map((k) => (k + B) / (A + B)),
    g,
    win0,
    lose0,
    dur0: ruinDuration(p, A, B, 0),
    ratio: Math.abs(p - 0.5) < FAIR_EPS ? null : (1 - p) / p,
    gain: A * win0 - B * lose0,
    gMax: Math.max(...g),
  }
}

/** f5-3: the p = 0.53 surface z(A, B) = (r^B − 1)/(r^{A+B} − 1) (real-valued A, B ≥ 1 for the contour map). */
export const F53_P = 0.53
export const F53_LEVELS = [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 0.96, 0.97, 0.98, 0.99]
export function f53Surface(A: number, B: number): number {
  const r = (1 - F53_P) / F53_P
  return (r ** B - 1) / (r ** (A + B) - 1)
}

/** Display of a probability: 4 significant figures, scientific below 0.001, "< 1e-12" under 10⁻¹². */
export function fmtProbSig(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (v < 1e-12) return '< 1e-12'
  if (v < 1e-3) return v.toExponential(3).replace('e-', 'e−')
  return v.toPrecision(4)
}

/* ───────────── f5-4: rating chain ───────────── */

export const RATINGS = ['IG', 'HY', 'CCC', 'D'] as const
export const RATING_P: number[][] = [
  [0.92, 0.07, 0.005, 0.005],
  [0.05, 0.85, 0.06, 0.04],
  [0.01, 0.15, 0.6, 0.24],
  [0, 0, 0, 1],
]

export function matMul(a: number[][], b: number[][]): number[][] {
  return a.map((row) => b[0].map((_, j) => row.reduce((s, v, k) => s + v * b[k][j], 0)))
}

export function matPow(m: number[][], n: number): number[][] {
  let out: number[][] = m.map((_, i) => m.map((__, j) => (i === j ? 1 : 0)))
  for (let i = 0; i < n; i++) out = matMul(out, m)
  return out
}

/** (P^n)_{i,D} for n = 0 … nMax, for the three non-default starting ratings. */
export function cumulativeDefault(nMax = 10): number[][] {
  const out: number[][] = [0, 1, 2].map(() => [])
  let pw = matPow(RATING_P, 0)
  for (let n = 0; n <= nMax; n++) {
    for (let i = 0; i < 3; i++) out[i].push(pw[i][3])
    pw = matMul(pw, RATING_P)
  }
  return out
}
