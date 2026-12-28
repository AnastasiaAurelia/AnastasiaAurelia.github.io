/**
 * UC02 chapter 4 — pure mathematics for f4-1 … f4-5, i4-1 and i4-2 (discrete random variables).
 * No React: every number is unit-tested against the chapter's Python check values.
 */
import { logChoose, poissonPmf } from './math-ch08'
import { mulberry32 } from './math-ch07'

/* ───────────── f4-1: the minimum of two four-sided dice ───────────── */

/** Value of X = min(first, second) for the outcome (f, s). */
export const minDie = (f: number, s: number) => Math.min(f, s)
/** Number of the 16 outcomes with min = v (v = 1…4): 2(4 − v) + 1 = 9 − 2v. */
export const minCount = (v: number) => (v >= 1 && v <= 4 ? 9 - 2 * v : 0)
export const F41_COUNTS = [1, 2, 3, 4].map(minCount) // 7, 5, 3, 1

/* ───────────── standard PMFs ───────────── */

export const binomMass = (n: number, p: number, k: number): number => {
  if (k < 0 || k > n || !Number.isInteger(k)) return 0
  if (p <= 0) return k === 0 ? 1 : 0
  if (p >= 1) return k === n ? 1 : 0
  return Math.exp(logChoose(n, k) + k * Math.log(p) + (n - k) * Math.log1p(-p))
}
export const geomMass = (p: number, k: number): number => (k < 1 || !Number.isInteger(k) ? 0 : Math.exp((k - 1) * Math.log1p(-p)) * p)
export const poisMass = (lambda: number, k: number): number => (k < 0 || !Number.isInteger(k) ? 0 : poissonPmf(lambda, k))
export const uniMass = (a: number, b: number, k: number): number => (k < a || k > b || !Number.isInteger(k) ? 0 : 1 / (b - a + 1))

/** f4-2 panels (exact numbers quoted by the spec). */
export const F42 = {
  bernoulliP: 0.3,
  binom: { n: 10, p: 0.2 },
  geom: { p: 0.25, kMax: 15 },
  uniform: { a: 1, b: 6 },
  approx: { n: 100, p: 0.03, lambda: 3, kMax: 10 },
} as const

/* ───────────── i4-1: PMF explorer ───────────── */

export type Family = 'binomial' | 'geometric' | 'poisson' | 'uniform'
export interface PmfSpec {
  family: Family
  n: number
  p: number
  lambda: number
  a: number
  b: number
}
export const I41_DEFAULT: PmfSpec = { family: 'binomial', n: 10, p: 0.2, lambda: 2, a: 1, b: 6 }
export const I41_K_DEFAULT = 2
/** The Poisson overlay is only offered while np ≤ this. */
export const I41_OVERLAY_MAX = 30
export const I41_GEOM_CAP = 60

export interface PmfSeries {
  ks: number[]
  mass: number[]
  mean: number
  variance: number
  sd: number
  /** Probability covered by the displayed range (1 when everything is shown). */
  coverage: number
  /** True when the displayed range had to be cut (cap 60 for the geometric, tail trimming for large n). */
  trimmed: boolean
}

/** Exact mean and variance of the family (formulas of the chapter). */
export function pmfMoments(s: PmfSpec): { mean: number; variance: number } {
  switch (s.family) {
    case 'binomial':
      return { mean: s.n * s.p, variance: s.n * s.p * (1 - s.p) }
    case 'geometric':
      return { mean: 1 / s.p, variance: (1 - s.p) / (s.p * s.p) }
    case 'poisson':
      return { mean: s.lambda, variance: s.lambda }
    case 'uniform':
      return { mean: (s.a + s.b) / 2, variance: ((s.b - s.a + 1) ** 2 - 1) / 12 }
  }
}

/** P(X = k) for the spec (0 outside the support). */
export function pmfAt(s: PmfSpec, k: number): number {
  switch (s.family) {
    case 'binomial':
      return binomMass(s.n, s.p, k)
    case 'geometric':
      return geomMass(s.p, k)
    case 'poisson':
      return poisMass(s.lambda, k)
    case 'uniform':
      return uniMass(s.a, s.b, k)
  }
}

/** Geometric display length: smallest K covering at least 99.9 % of the mass, capped at 60. */
export const geomK = (p: number): number => Math.min(I41_GEOM_CAP, Math.max(1, Math.ceil(Math.log(0.001) / Math.log1p(-p) - 1e-9)))

/** Displayed range: binomial 0…K (tail beyond 1e-6 trimmed for large n), geometric 1…K, Poisson 0…K (99.99 %), uniform a…b. */
export function pmfSeries(s: PmfSpec): PmfSeries {
  const { mean, variance } = pmfMoments(s)
  let lo = 0
  let hi = 0
  let trimmed = false
  if (s.family === 'uniform') {
    lo = s.a
    hi = s.b
  } else if (s.family === 'geometric') {
    lo = 1
    hi = geomK(s.p)
    trimmed = hi === I41_GEOM_CAP && 1 - (1 - s.p) ** hi < 0.999
  } else {
    lo = 0
    const limit = s.family === 'binomial' ? s.n : 200
    const target = s.family === 'binomial' ? 1 - 1e-6 : 1 - 1e-4
    let cum = 0
    hi = limit
    for (let k = 0; k <= limit; k++) {
      cum += pmfAt(s, k)
      if (cum >= target && k >= 5) {
        hi = k
        break
      }
    }
    if (s.family === 'binomial') hi = Math.min(hi, s.n)
    trimmed = s.family === 'binomial' && hi < s.n
  }
  const ks: number[] = []
  const mass: number[] = []
  for (let k = lo; k <= hi; k++) {
    ks.push(k)
    mass.push(pmfAt(s, k))
  }
  const coverage = Math.min(1, mass.reduce((a, b) => a + b, 0))
  return { ks, mass, mean, variance, sd: Math.sqrt(variance), coverage, trimmed }
}

/** Vertical axis top: the largest mass rounded up to the next 0.05. */
export const axisTop = (mass: number[]): number => {
  const m = Math.max(...mass, 0)
  return Math.max(0.05, Math.round((Math.floor(m / 0.05 + 1e-9) + 1) * 0.05 * 1e6) / 1e6)
}

/** The three largest masses, ties broken by smaller k. */
export function topMasses(ks: number[], mass: number[], count = 3): { k: number; mass: number }[] {
  return ks
    .map((k, i) => ({ k, mass: mass[i] }))
    .sort((a, b) => b.mass - a.mass || a.k - b.k)
    .slice(0, count)
}

/** Poisson overlay for a binomial: null when np exceeds 30 (overlay switches off). */
export interface Overlay {
  lambda: number
  /** Poisson masses over the displayed ks. */
  mass: number[]
  /** max over k of |binomial − Poisson| (k from 0 to n + 60, so the Poisson tail beyond n counts). */
  maxGap: number
}
export function poissonOverlay(n: number, p: number, ks: number[]): Overlay | null {
  const lambda = n * p
  if (!(lambda <= I41_OVERLAY_MAX + 1e-9)) return null
  let maxGap = 0
  for (let k = 0; k <= n + 60; k++) maxGap = Math.max(maxGap, Math.abs(binomMass(n, p, k) - poisMass(lambda, k)))
  return { lambda, mass: ks.map((k) => poisMass(lambda, k)), maxGap }
}

/* ───────────── f4-3: balance point and E[X²] ───────────── */

export const F43_X = [1, 2, 3, 4] as const
export const F43_P = [7 / 16, 5 / 16, 3 / 16, 1 / 16] as const
export const F43_MEAN = 15 / 8
export const F43_SQ_MEAN = 35 / 8
export const F43_MEAN_SQ = 225 / 64
export const F43_VAR = 55 / 64
/** Signed lever arms (x − 15/8)·p of the four blocks (sum 0). */
export const leverArms = (): number[] => F43_X.map((x, i) => (x - F43_MEAN) * F43_P[i])

/* ───────────── f4-4: a joint PMF ───────────── */

/** 20·p(x, y) indexed [y − 1][x − 1]. */
export const F44_CELLS = [
  [3, 2, 5],
  [1, 3, 2],
  [2, 1, 1],
] as const
export const joint = (x: number, y: number): number => F44_CELLS[y - 1][x - 1] / 20
export const marginalX = (x: number): number => [1, 2, 3].reduce((s, y) => s + F44_CELLS[y - 1][x - 1], 0) / 20
export const marginalY = (y: number): number => [1, 2, 3].reduce((s, x) => s + F44_CELLS[y - 1][x - 1], 0) / 20
/** p(Y = y | X = x) = joint / marginalX. */
export const conditionalY = (x: number, y: number): number => F44_CELLS[y - 1][x - 1] / ([1, 2, 3].reduce((s, yy) => s + F44_CELLS[yy - 1][x - 1], 0))
export const meanYGivenX = (x: number): number => [1, 2, 3].reduce((s, y) => s + y * conditionalY(x, y), 0)

/* ───────────── i4-2: coupon collector ───────────── */

export const I42_DEFAULT = { K: 6, N: 2000, seed: 7 }
export const I42_MAX_DRAWS = 2_000_000
export const EULER_GAMMA = 0.5772157

export const harmonic = (K: number): number => {
  let h = 0
  for (let i = 1; i <= K; i++) h += 1 / i
  return h
}
/** Exact E[T] = K H_K. */
export const couponMean = (K: number): number => K * harmonic(K)
/** Stage i (i distinct coupons owned): mean wait K/(K − i), i = 0…K − 1. */
export const stageMeans = (K: number): number[] => Array.from({ length: K }, (_, i) => K / (K - i))
export const couponApprox = (K: number): { klnk: number; withGamma: number } => ({ klnk: K * Math.log(K), withGamma: K * Math.log(K) + EULER_GAMMA * K })
/** Histogram bin width: 1 for K ≤ 12, otherwise ⌈K/6⌉. */
export const couponBinWidth = (K: number): number => (K <= 12 ? 1 : Math.ceil(K / 6))

/** Number of draws to see all K coupons in one run. */
export function couponRun(K: number, rand: () => number): number {
  const seen = new Uint8Array(K)
  let have = 0
  let t = 0
  while (have < K) {
    t++
    const c = Math.floor(rand() * K)
    if (!seen[c]) {
      seen[c] = 1
      have++
    }
  }
  return t
}

export interface CouponSim {
  /** counts[t] = number of runs that needed exactly t draws. */
  counts: number[]
  mean: number
  /** Standard error of the mean, s/√N. */
  se: number
  runs: number
}
/** N independent runs from the seeded generator, or null when N·K exceeds the 2,000,000-draw guard. */
export function simulateCoupons(K: number, N: number, seed: number): CouponSim | null {
  if (N * K > I42_MAX_DRAWS) return null
  const rand = mulberry32(seed)
  const counts: number[] = []
  let sum = 0
  let sumSq = 0
  for (let r = 0; r < N; r++) {
    const t = couponRun(K, rand)
    counts[t] = (counts[t] ?? 0) + 1
    sum += t
    sumSq += t * t
  }
  const mean = sum / N
  const variance = N > 1 ? Math.max(0, (sumSq - N * mean * mean) / (N - 1)) : 0
  return { counts: Array.from(counts, (c) => c ?? 0), mean, se: Math.sqrt(variance / N), runs: N }
}

/** Histogram of the run lengths in bins [lo, lo + w − 1]: bin starts at K (the minimum possible T). */
export function binCoupons(counts: number[], K: number, w: number): { start: number; count: number }[] {
  const out: { start: number; count: number }[] = []
  for (let s = K; s < counts.length; s += w) {
    let c = 0
    for (let t = s; t < s + w && t < counts.length; t++) c += counts[t] ?? 0
    out.push({ start: s, count: c })
  }
  return out
}

/* ───────────── f4-5: random student versus random bus ───────────── */

export const F45_SIZES = [25, 33, 40, 50] as const
export const F45_TOTAL = 148
export const F45_X = F45_SIZES.map((s) => s / F45_TOTAL) // random student
export const F45_Y = [0.25, 0.25, 0.25, 0.25] // random bus
export const F45_MEAN_X = 2907 / 74 // 39.28
export const F45_MEAN_Y = 37
