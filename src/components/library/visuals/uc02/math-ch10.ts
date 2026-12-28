/**
 * UC02 chapter 10 — pure mathematics for f10-1 … f10-5, i10-1 and i10-2 (limit theorems).
 * Also exports the standard-normal helpers (Φ, φ, Φ⁻¹) that chapters 11 and 12 reuse.
 * No React: every number is unit-tested against the chapter's Python check values.
 */
import { logFact } from './math-ch08'
import { mulberry32 } from './math-ch07'

/* ───────────── standard normal ───────────── */

export const normPdf = (z: number) => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI)

/** Φ(z): Hart's double-precision rational approximation (West 2005), absolute error below 1e-15. */
export function normCdf(z: number): number {
  if (Number.isNaN(z)) return NaN
  const x = Math.abs(z)
  let c: number
  if (x > 37) c = 0
  else {
    const e = Math.exp(-0.5 * x * x)
    if (x < 7.07106781186547) {
      let b = 3.52624965998911e-2 * x + 0.700383064443688
      b = b * x + 6.37396220353165
      b = b * x + 33.912866078383
      b = b * x + 112.079291497871
      b = b * x + 221.213596169931
      b = b * x + 220.206867912376
      c = e * b
      b = 8.83883476483184e-2 * x + 1.75566716318264
      b = b * x + 16.064177579207
      b = b * x + 86.7807322029461
      b = b * x + 296.564248779674
      b = b * x + 637.333633378831
      b = b * x + 793.826512519948
      b = b * x + 440.413735824752
      c = c / b
    } else {
      let b = x + 0.65
      b = x + 4 / b
      b = x + 3 / b
      b = x + 2 / b
      b = x + 1 / b
      c = e / b / 2.506628274631
    }
  }
  return z > 0 ? 1 - c : c
}

/** Φ(−z)-style upper tail 1 − Φ(z) without cancellation for large z. */
export const normSf = (z: number) => normCdf(-z)

/** Φ⁻¹(p) for 0 < p < 1: Acklam's rational start refined by two Halley steps on the accurate Φ. */
export function normInv(p: number): number {
  if (!(p > 0 && p < 1)) return p <= 0 ? -Infinity : p >= 1 ? Infinity : NaN
  const a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.38357751867269e2, -3.066479806614716e1, 2.506628277459239]
  const b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1]
  const c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783]
  const d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416]
  let x: number
  if (p < 0.02425) {
    const q = Math.sqrt(-2 * Math.log(p))
    x = (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
  } else if (p > 1 - 0.02425) {
    const q = Math.sqrt(-2 * Math.log(1 - p))
    x = -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
  } else {
    const q = p - 0.5
    const r = q * q
    x = ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
  }
  for (let i = 0; i < 2; i++) {
    const e = normCdf(x) - p
    const u = e * Math.sqrt(2 * Math.PI) * Math.exp(0.5 * x * x)
    x -= u / (1 + 0.5 * x * u)
  }
  return x
}

/* ───────────── f10-1: Markov and Chebyshev against an exponential(1) ───────────── */

export const expTail = (a: number) => Math.exp(-a)
export const markovBound = (a: number) => Math.min(1, 1 / a)
/** T(c) = P(|X − 1| ≥ c) for X exponential with mean 1 (c > 0): the left tail disappears for c ≥ 1 (kink). */
export const twoSidedTail = (c: number) => (c < 1 ? Math.exp(-(1 + c)) + 1 - Math.exp(-(1 - c)) : Math.exp(-(1 + c)))
export const chebyshevBound = (c: number) => Math.min(1, 1 / (c * c))

export const F101_MARKOV_POINTS = [2, 3, 5] as const
export const F101_CHEB_POINTS = [1.5, 2, 3] as const

/* ───────────── f10-2: maximum of n uniforms ───────────── */

export const maxDensity = (n: number, w: number) => (w < 0 || w > 1 ? 0 : n * w ** (n - 1))
/** P(W_n < 1 − ε) = (1 − ε)^n = P(|W_n − 1| ≥ ε). */
export const maxOutsideBand = (n: number, eps: number) => (1 - eps) ** n
export const F102_NS = [2, 5, 20] as const

/* ───────────── binomial helpers ───────────── */

/** Whole binomial PMF P(S = k), k = 0..n, from log-factorials (stable for n up to a few thousand). */
export function binomPmfArray(n: number, p: number): number[] {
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
  const lq = Math.log(1 - p)
  const lf = logFact(n)
  for (let k = 0; k <= n; k++) out[k] = Math.exp(lf - logFact(k) - logFact(n - k) + k * lp + (n - k) * lq)
  return out
}

/** Binomial CDF P(S ≤ k) summed from a PMF array (0 below 0, 1 at n and above). */
export function cdfFromPmf(pmf: number[], k: number): number {
  if (k < 0) return 0
  let s = 0
  for (let i = 0; i <= Math.min(k, pmf.length - 1); i++) s += pmf[i]
  return Math.min(1, s)
}

/* ───────────── i10-1: the pollster's problem ───────────── */

export interface PollResult {
  /** Lower edge a = floor(nf − nε + 1e-9): the largest count that still misses the band. */
  a: number
  /** Upper edge b = ceil(nf + nε − 1e-9): the smallest count that misses the band. */
  b: number
  exact: number
  chebTrue: number
  chebWorst: number
  /** CLT without correction. */
  n0: number
  /** CLT with the 1/2 correction. */
  n1: number
  /** Conservative CLT (σ = 1/2). */
  nw: number
  /** The band [f − ε, f + ε] contains every possible value k/n (a < 0 and b > n). */
  coversAll: boolean
  /** Raw Chebyshev expressions exceed 1 (so they are reported as "no information"). */
  chebTrueRaw: number
  chebWorstRaw: number
}

export function pollEdges(n: number, f: number, eps: number): { a: number; b: number } {
  return { a: Math.floor(n * f - n * eps + 1e-9), b: Math.ceil(n * f + n * eps - 1e-9) }
}

export function pollCompute(f: number, n: number, eps: number, pmf?: number[]): PollResult {
  const { a, b } = pollEdges(n, f, eps)
  const P = pmf ?? binomPmfArray(n, f)
  let exact = 0
  if (a >= 0) exact += cdfFromPmf(P, a)
  if (b <= n) for (let k = Math.max(b, 0); k <= n; k++) exact += P[k]
  const sigma = Math.sqrt(f * (1 - f))
  const chebTrueRaw = (f * (1 - f)) / (n * eps * eps)
  const chebWorstRaw = 1 / (4 * n * eps * eps)
  const sd = sigma * Math.sqrt(n)
  const n0 = 2 * normSf((eps * Math.sqrt(n)) / sigma)
  let n1 = 0
  if (a >= 0) n1 += normCdf((a + 0.5 - n * f) / sd)
  if (b <= n) n1 += normSf((b - 0.5 - n * f) / sd)
  const nw = 2 * normSf(2 * eps * Math.sqrt(n))
  return { a, b, exact: Math.min(1, exact), chebTrue: Math.min(1, chebTrueRaw), chebWorst: Math.min(1, chebWorstRaw), n0, n1, nw, coversAll: a < 0 && b > n, chebTrueRaw, chebWorstRaw }
}

/** Sample size for 95 % confidence by worst-case Chebyshev: ceil(1/(4·0.05·ε²)); 1e-9 slack against float noise. */
export const requiredNChebyshev = (eps: number) => Math.ceil(5 / (eps * eps) - 1e-9)
/** … by the conservative CLT: ceil((1.96/(2ε))²). */
export const requiredNClt = (eps: number) => Math.ceil((1.96 / (2 * eps)) ** 2 - 1e-9)

export const I101_DEFAULT = { f: 0.5, n: 100, eps: 0.1 }
export const I101_STRIP_NS: number[] = Array.from({ length: 200 }, (_, i) => (i + 1) * 10).filter((n) => n >= 10)

export interface StripPoint {
  n: number
  exact: number
  chebWorst: number
  n1: number
}
/** E, C_worst and N1 against n (10 … 2000 in steps of 10) for the current f and ε. */
export function pollStrip(f: number, eps: number): StripPoint[] {
  return I101_STRIP_NS.map((n) => {
    const r = pollCompute(f, n, eps)
    return { n, exact: r.exact, chebWorst: r.chebWorst, n1: r.n1 }
  })
}

/** One simulated poll: the number of "yes" answers among n people, seeded. */
export function drawPoll(n: number, f: number, seed: number): number {
  const u = mulberry32(seed)
  let s = 0
  for (let i = 0; i < n; i++) if (u() < f) s++
  return s
}

/* ───────────── f10-3: three scalings of a sum of exponentials ───────────── */

/** Erlang density of S_n: s^(n−1) e^(−s)/(n−1)! for s > 0. */
export function erlangDensity(n: number, s: number): number {
  if (s < 0) return 0
  if (s === 0) return n === 1 ? 1 : 0
  return Math.exp((n - 1) * Math.log(s) - s - logFact(n - 1))
}
export const densityS = (n: number, s: number) => erlangDensity(n, s)
export const densityM = (n: number, m: number) => n * erlangDensity(n, n * m)
export const densityZ = (n: number, z: number) => Math.sqrt(n) * erlangDensity(n, n + Math.sqrt(n) * z)
export const F103_NS = [1, 4, 16] as const

/* ───────────── discrete summands, convolution and the Kolmogorov gap (f10-4, i10-2) ───────────── */

/** A PMF on equally spaced values: atoms at `offset + d·i` with probabilities `p[i]`. */
export interface Lattice {
  /** Smallest support value. */
  offset: number
  /** Lattice spacing of the support. */
  d: number
  p: number[]
}

export const latticeFromAtoms = (atoms: [number, number][]): Lattice => {
  const lo = Math.min(...atoms.map((a) => a[0]))
  const hi = Math.max(...atoms.map((a) => a[0]))
  const d = 1
  const p = new Array<number>(hi - lo + 1).fill(0)
  for (const [v, pr] of atoms) p[v - lo] += pr
  return { offset: lo, d, p }
}

/** Distribution A of f10-4: 1, 4, 7 with probability 1/3 each (lattice spacing 3). */
export const DIST_A: Lattice = { offset: 1, d: 3, p: [1 / 3, 1 / 3, 1 / 3] }
/** Distribution B of f10-4. */
export const DIST_B: Lattice = latticeFromAtoms([[1, 1 / 4], [2, 3 / 16], [4, 1 / 8], [6, 3 / 16], [7, 1 / 4]])

/** n-fold convolution of a lattice PMF: P(S_n = n·offset + d·j) for j = 0 … n(len−1). */
export function convolveN(base: Lattice, n: number): Lattice {
  let cur = [1]
  for (let i = 0; i < n; i++) {
    const next = new Array<number>(cur.length + base.p.length - 1).fill(0)
    for (let a = 0; a < cur.length; a++) {
      if (cur[a] === 0) continue
      for (let b = 0; b < base.p.length; b++) next[a + b] += cur[a] * base.p[b]
    }
    cur = next
  }
  return { offset: n * base.offset, d: base.d, p: cur }
}

export const latticeValues = (l: Lattice): number[] => l.p.map((_, i) => l.offset + l.d * i)
export const latticeMean = (l: Lattice) => l.p.reduce((s, pr, i) => s + pr * (l.offset + l.d * i), 0)
export const latticeVar = (l: Lattice) => {
  const m = latticeMean(l)
  return l.p.reduce((s, pr, i) => s + pr * (l.offset + l.d * i - m) ** 2, 0)
}

export interface GapResult {
  /** max over atoms of max(|F(z_k) − Φ(z_k)|, |F(z_k−) − Φ(z_k)|), with the CDF of the sum in raw units. */
  gap: number
  /** Atom (value in the sum's units) where the gap is attained. */
  at: number
}

/** Kolmogorov gap between the CDF of a lattice sum and the normal CDF with the same mean and variance. */
export function kolmogorovGap(sum: Lattice, mean: number, sd: number): GapResult {
  let cum = 0
  let gap = 0
  let at = sum.offset
  for (let i = 0; i < sum.p.length; i++) {
    const x = sum.offset + sum.d * i
    const phi = normCdf((x - mean) / sd)
    const before = Math.abs(cum - phi)
    cum += sum.p[i]
    const after = Math.abs(cum - phi)
    const g = Math.max(before, after)
    if (sum.p[i] > 0 && g > gap) {
      gap = g
      at = x
    }
  }
  return { gap, at }
}

export const F104_COPIES = 8

export interface F104Result {
  a: Lattice
  b: Lattice
  mean: number
  sd: number
  gapA: GapResult
  gapB: GapResult
}
export function f104Compute(copies = F104_COPIES): F104Result {
  const a = convolveN(DIST_A, copies)
  const b = convolveN(DIST_B, copies)
  const mean = latticeMean(a)
  const sd = Math.sqrt(latticeVar(a))
  return { a, b, mean, sd, gapA: kolmogorovGap(a, mean, sd), gapB: kolmogorovGap(b, latticeMean(b), Math.sqrt(latticeVar(b))) }
}

/* ───────────── i10-2: choose a summand, watch Z_n ───────────── */

export type SummandId = 'uniform' | 'geometric' | 'bernoulli' | 'three'

export const SUMMANDS: { id: SummandId; label: string; lattice: Lattice }[] = [
  { id: 'uniform', label: 'uniform 1-8', lattice: { offset: 1, d: 1, p: Array.from({ length: 8 }, () => 1 / 8) } },
  { id: 'geometric', label: 'skewed (truncated geometric)', lattice: { offset: 1, d: 1, p: Array.from({ length: 8 }, (_, i) => 2 ** -(i + 1) / (1 - 2 ** -8)) } },
  { id: 'bernoulli', label: 'Bernoulli(0.1)', lattice: { offset: 0, d: 1, p: [0.9, 0.1] } },
  { id: 'three', label: 'three-point {1, 4, 7}', lattice: DIST_A },
]
export const I102_NS = [1, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64] as const
export const I102_DEFAULT = { summand: 'uniform' as SummandId, n: 4 }

/** Nearest allowed n; when moving, step to the next allowed value in the direction of travel. */
export function snapN(raw: number, previous: number): number {
  const allowed = I102_NS as readonly number[]
  if (allowed.includes(raw)) return raw
  if (raw > previous) return allowed.find((v) => v >= raw) ?? allowed[allowed.length - 1]
  return [...allowed].reverse().find((v) => v <= raw) ?? allowed[0]
}

export interface Atom {
  /** Standardized position z_k. */
  z: number
  /** P(S_n = k). */
  prob: number
  /** Bar height so that area = probability: P · sqrt(n s2)/d. */
  height: number
  /** F(z_k−) and F(z_k). */
  before: number
  after: number
}

export interface I102Result {
  mean: number
  variance: number
  sumMean: number
  sumSd: number
  gap: number
  /** z where the gap is attained. */
  gapAt: number
  /** E|X − μ|³ / σ³. */
  ratio: number
  atoms: Atom[]
  /** Bar width in z units: d / sqrt(n s2). */
  barWidth: number
  /** Total probability of atoms with |z| > 4 (outside the plotted range, still counted in the gap). */
  outside: number
}

export function i102Compute(summand: SummandId, n: number): I102Result {
  const base = SUMMANDS.find((s) => s.id === summand)!.lattice
  const mean = latticeMean(base)
  const variance = latticeVar(base)
  const third = base.p.reduce((s, pr, i) => s + pr * Math.abs(base.offset + base.d * i - mean) ** 3, 0)
  const sum = convolveN(base, n)
  const sumMean = n * mean
  const sumSd = Math.sqrt(n * variance)
  const { gap, at } = kolmogorovGap(sum, sumMean, sumSd)
  let cum = 0
  const atoms: Atom[] = []
  let outside = 0
  sum.p.forEach((prob, i) => {
    const x = sum.offset + sum.d * i
    const z = (x - sumMean) / sumSd
    const before = cum
    cum += prob
    if (prob > 0) {
      atoms.push({ z, prob, height: (prob * sumSd) / base.d, before, after: Math.min(1, cum) })
      if (Math.abs(z) > 4) outside += prob
    }
  })
  return { mean, variance, sumMean, sumSd, gap, gapAt: (at - sumMean) / sumSd, ratio: third / variance ** 1.5, atoms, barWidth: base.d / sumSd, outside }
}

/* ───────────── f10-5: the 1/2 correction ───────────── */

export const F105 = { n: 36, p: 0.5, mean: 18, sd: 3 }
export const f105Pmf = (k: number) => binomPmfArray(F105.n, F105.p)[k]
export const f105Normal = (x: number) => normPdf((x - F105.mean) / F105.sd) / F105.sd
/** Normal probability of (lo, hi) for N(18, 3²). */
export const f105Area = (lo: number, hi: number) => normCdf((hi - F105.mean) / F105.sd) - normCdf((lo - F105.mean) / F105.sd)
/** Exact P(S ≤ 21). */
export const f105ExactLe21 = () => cdfFromPmf(binomPmfArray(F105.n, F105.p), 21)
