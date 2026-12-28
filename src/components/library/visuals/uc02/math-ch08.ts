/**
 * UC02 chapter 8 — pure mathematics for f8-1 … f8-5, i8-1 and i8-2 (Bernoulli and Poisson processes).
 * No React: every number is unit-tested against the chapter's check values.
 */
import { mulberry32 } from './math-ch07'

/* ───────────── log factorials ───────────── */

const LF: number[] = [0, 0]
/** ln(n!) for integer n ≥ 0 (cached cumulative sums, accurate for the n ≤ a few thousand used here). */
export function logFact(n: number): number {
  for (let i = LF.length; i <= n; i++) LF.push(LF[i - 1] + Math.log(i))
  return LF[n]
}
export const logChoose = (n: number, k: number) => (k < 0 || k > n ? -Infinity : logFact(n) - logFact(k) - logFact(n - k))

/* ───────────── f8-1: Pascal PMF of the k-th arrival ───────────── */

/** p_{Y_k}(t) = C(t−1, k−1) p^k (1−p)^(t−k) for t ≥ k, else 0. */
export function pascalPmf(k: number, p: number, t: number): number {
  if (t < k || k < 1) return 0
  return Math.exp(logChoose(t - 1, k - 1) + k * Math.log(p) + (t - k) * Math.log(1 - p))
}
export const F81_P = 0.3
export const F81_KS = [1, 2, 3, 5] as const
export const pascalMean = (k: number, p: number) => k / p
export const pascalSd = (k: number, p: number) => Math.sqrt(k * (1 - p)) / p
/** Mode of the Pascal PMF over t ≤ tMax (first maximiser). */
export function pascalMode(k: number, p: number, tMax = 200): number {
  let best = k
  let bv = -1
  for (let t = k; t <= tMax; t++) {
    const v = pascalPmf(k, p, t)
    if (v > bv + 1e-15) {
      bv = v
      best = t
    }
  }
  return best
}

/* ───────────── f8-2: splitting and merging ───────────── */

export const F82_SLOTS = 20
export const F82_ORIGINAL = [2, 5, 6, 9, 13, 14, 17, 20]
export const F82_COINS = ['A', 'B', 'A', 'A', 'B', 'A', 'B', 'A']
export const F82_A = F82_ORIGINAL.filter((_, i) => F82_COINS[i] === 'A')
export const F82_B = F82_ORIGINAL.filter((_, i) => F82_COINS[i] === 'B')
export const F82_P1 = [3, 7, 8, 12, 16, 19]
export const F82_P2 = [1, 7, 11, 15, 19]
export const F82_MERGED = [...new Set([...F82_P1, ...F82_P2])].sort((a, b) => a - b)
export const F82_COLLISIONS = F82_P1.filter((s) => F82_P2.includes(s))

/* ───────────── i8-1: binomial → Poisson ───────────── */

export const I81_N_CHOICES = [5, 10, 20, 50, 100, 200, 500, 1000] as const

export const poissonPmf = (mu: number, k: number) => (k < 0 ? 0 : Math.exp(-mu + k * Math.log(mu) - logFact(k)))

/** Binomial PMF with p = mu/n; null when p > 1 (slots too coarse). p = 1 puts all mass at k = n. */
export function binomPmf(n: number, p: number, k: number): number | null {
  if (p > 1 + 1e-12) return null
  if (k < 0 || k > n) return 0
  if (p >= 1) return k === n ? 1 : 0
  if (p <= 0) return k === 0 ? 1 : 0
  return Math.exp(logChoose(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p))
}

export const i81K = (mu: number) => Math.max(10, Math.ceil(mu + 4 * Math.sqrt(mu)))

export interface I81Result {
  /** True when p = mu/n exceeds 1: the binomial is not defined. */
  coarse: boolean
  p: number
  poisson: number[]
  /** Binomial bars for k = 0..K (null when coarse). */
  binomial: number[] | null
  binom0: number | null
  poisson0: number
  tv: number | null
  /** 1 − (1 − r)^n. */
  multiple: number
}

export function i81Compute(mu: number, n: number): I81Result {
  const p = mu / n
  const K = i81K(mu)
  const poisson = Array.from({ length: K + 1 }, (_, k) => poissonPmf(mu, k))
  const r = -Math.expm1(-p) - p * Math.exp(-p) // 1 − e^{−p}(1 + p), stable for small p
  const multiple = -Math.expm1(n * Math.log1p(-r))
  const coarse = p > 1 + 1e-12
  if (coarse) return { coarse, p, poisson, binomial: null, binom0: null, poisson0: Math.exp(-mu), tv: null, multiple: Number.isFinite(multiple) ? multiple : 1 }
  const binomial = Array.from({ length: K + 1 }, (_, k) => binomPmf(n, p, k) ?? 0)
  const top = Math.max(n, 3 * K)
  let tv = 0
  for (let k = 0; k <= top; k++) tv += Math.abs((binomPmf(n, p, k) ?? 0) - poissonPmf(mu, k))
  return {
    coarse,
    p,
    poisson,
    binomial,
    binom0: p >= 1 ? 0 : Math.exp(n * Math.log1p(-p)),
    poisson0: Math.exp(-mu),
    tv: tv / 2,
    multiple,
  }
}

/** One sample path: n slots, each filled independently with probability p. */
export function slotPath(n: number, p: number, seed: number): boolean[] {
  const u = mulberry32(seed)
  const q = Math.min(1, Math.max(0, p))
  return Array.from({ length: n }, () => u() < q)
}

/* ───────────── f8-3: Erlang densities ───────────── */

export function erlangPdf(k: number, lambda: number, y: number): number {
  if (y < 0) return 0
  if (y === 0) return k === 1 ? lambda : 0
  return Math.exp(k * Math.log(lambda) + (k - 1) * Math.log(y) - lambda * y - logFact(k - 1))
}
export const F83_KS = [1, 2, 3, 6] as const

/* ───────────── f8-4: three light bulbs ───────────── */

export const F84_LAMBDA = 1 / 900
export const F84_DEATHS = [280, 760, 1900] // bulbs 2, 3, 1
export const F84_STAGE_RATES = [3, 2, 1]
export const f84ExpectedStages = (lambda: number) => [1 / (3 * lambda), 1 / (2 * lambda), 1 / lambda]

/* ───────────── i8-2: random incidence ───────────── */

export type GapDist = 'fixed' | 'twopoint' | 'uniform' | 'exponential' | 'erlang2'
export const GAP_DISTS: { value: GapDist; label: string }[] = [
  { value: 'fixed', label: 'fixed' },
  { value: 'twopoint', label: 'two-point' },
  { value: 'uniform', label: 'uniform' },
  { value: 'exponential', label: 'exponential' },
  { value: 'erlang2', label: 'Erlang-2' },
]

/** E[T²]/E[T] as a multiple of the mean m. */
export const BIAS_FACTOR: Record<GapDist, number> = { fixed: 1, twopoint: 10 / 9, uniform: 4 / 3, exponential: 2, erlang2: 3 / 2 }

export interface IncidenceTheory {
  meanGap: number
  /** E[T²]/E[T]. */
  biasedGap: number
  /** E[T²]/(2E[T]). */
  wait: number
  /** two-point only: P(observer lands in a long gap). */
  longProb: number | null
}
export function incidenceTheory(d: GapDist, m: number): IncidenceTheory {
  const b = BIAS_FACTOR[d] * m
  return { meanGap: m, biasedGap: b, wait: b / 2, longProb: d === 'twopoint' ? ((4 * m) / 3) / ((2 * m) / 3 + (4 * m) / 3) : null }
}

/** Draw one gap of the given family with mean m from a uniform stream. */
export function drawGap(d: GapDist, m: number, u: () => number): number {
  switch (d) {
    case 'fixed':
      return m
    case 'twopoint':
      return u() < 0.5 ? (2 * m) / 3 : (4 * m) / 3
    case 'uniform':
      return 2 * m * u()
    case 'exponential':
      return -m * Math.log(1 - u())
    case 'erlang2':
      return (-m / 2) * (Math.log(1 - u()) + Math.log(1 - u()))
  }
}

export interface IncidenceSim {
  gaps: number[]
  /** Cumulative end time of each gap. */
  ends: number[]
  total: number
  /** Per observer: time, index of the gap containing it, gap length, time to the end of the gap. */
  observers: { t: number; gap: number; len: number; wait: number }[]
  meanGap: number | null
  meanObservedGap: number | null
  meanWait: number | null
  longFrac: number | null
  tooFew: boolean
}

export function simulateIncidence(d: GapDist, m: number, nObs: number, seed: number): IncidenceSim {
  const u = mulberry32(seed)
  const gaps: number[] = []
  const ends: number[] = []
  let total = 0
  while (total <= 200 * m && gaps.length < 100000) {
    const g = drawGap(d, m, u)
    gaps.push(g)
    total += g
    ends.push(total)
  }
  const observers: IncidenceSim['observers'] = []
  for (let i = 0; i < nObs; i++) {
    const t = u() * total
    let lo = 0
    let hi = ends.length - 1
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      if (ends[mid] > t) hi = mid
      else lo = mid + 1
    }
    observers.push({ t, gap: lo, len: gaps[lo], wait: ends[lo] - t })
  }
  const tooFew = gaps.length < 10
  const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null)
  return {
    gaps,
    ends,
    total,
    observers,
    meanGap: avg(gaps),
    meanObservedGap: avg(observers.map((o) => o.len)),
    meanWait: avg(observers.map((o) => o.wait)),
    longFrac: d === 'twopoint' && observers.length ? observers.filter((o) => o.len > m).length / observers.length : null,
    tooFew,
  }
}

/** Density-normalised histogram of `values` over [0, hi] with `bins` bins (values beyond hi still count in the normaliser). */
export function densityHistogram(values: number[], hi: number, bins: number): number[] {
  const w = hi / bins
  const c = new Array<number>(bins).fill(0)
  for (const v of values) {
    const b = Math.floor(v / w)
    if (b >= 0 && b < bins) c[b]++
  }
  const n = values.length || 1
  return c.map((x) => x / (n * w))
}

/* ───────────── f8-5: buses every 5 or 10 minutes ───────────── */

export const F85_GAPS = [5, 10, 5, 5, 10, 10, 5, 10, 5, 10, 10, 5]
export const F85_TIMES = F85_GAPS.reduce<number[]>((acc, g) => [...acc, acc[acc.length - 1] + g], [0])
export const F85_TOTAL = F85_TIMES[F85_TIMES.length - 1]
