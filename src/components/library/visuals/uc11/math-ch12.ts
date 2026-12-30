/**
 * UC11 chapter 12 — pure mathematics for f12-1 … f12-4, i12-1 and i12-2 (Brownian transition density, rescaled
 * random walks, the invariance principle, drift versus noise, self-similarity, 2-D Brownian motion). No React;
 * unit-tested in uc11-ch12-math.test.ts. Simulations use the library's seeded mulberry32 / Box–Muller stream.
 */
import { binomPmfArray, normCdf, normPdf } from '../uc02/math-ch10'
import { mulberry32, normalStream } from '../uc02/math-ch07'

/* ───────────── f12-1: transition density ───────────── */

export const F121_TIMES = Array.from({ length: 19 }, (_, i) => 1 + 0.5 * i)

export const density = (y: number, t: number): number => Math.exp(-(y * y) / (2 * t)) / Math.sqrt(2 * Math.PI * t)
/** ∂p/∂t = p (y² − t)/(2t²). */
export const densityDt = (y: number, t: number): number => (density(y, t) * (y * y - t)) / (2 * t * t)
/** Consecutive curves t1 < t2 cross at y = ±√(t1 t2 ln(t2/t1)/(t2 − t1)). */
export const crossing = (t1: number, t2: number): number => Math.sqrt((t1 * t2 * Math.log(t2 / t1)) / (t2 - t1))

/** Trapezoid area of p(·, t) on [−L, L] with `n` points. */
export function densityArea(t: number, L = 30, n = 6001): number {
  const h = (2 * L) / (n - 1)
  let s = 0
  for (let i = 0; i < n; i++) s += (i === 0 || i === n - 1 ? 0.5 : 1) * density(-L + i * h, t)
  return s * h
}

/* ───────────── f12-2: normalised walks ───────────── */

export const F122 = { seeds: { bernoulli: 1410, gaussian: 1420 }, ns: [10, 100, 2000] as const }

/** Step values: ±1 or N(0,1), the first n draws of the seed's stream; checked to stay within ±2.5 (else next seed). */
export function walkSteps(kind: 'bernoulli' | 'gaussian', n: number, seed: number): number[] {
  if (kind === 'gaussian') return normalStream(n, seed)
  const u = mulberry32(seed)
  return Array.from({ length: n }, () => (u() < 0.5 ? 1 : -1))
}

/** S_0 … S_n / √n. */
export function normalisedWalk(steps: number[]): number[] {
  const r = Math.sqrt(steps.length)
  const out = [0]
  for (const s of steps) out.push(out[out.length - 1] + s / r)
  return out
}

/** The panel's path: seed advanced until the path stays inside ±limit. */
export function f122Path(kind: 'bernoulli' | 'gaussian', n: number, limit = 2.5): { path: number[]; seed: number } {
  let seed = F122.seeds[kind]
  for (let i = 0; i < 500; i++, seed++) {
    const path = normalisedWalk(walkSteps(kind, n, seed))
    if (path.every((v) => Math.abs(v) <= limit)) return { path, seed }
  }
  throw new Error('no seed keeps the path in range')
}

/** Lattice spacing 2/√n of the values of B_n(1) for Bernoulli steps (i12-1). */
export const latticeSpacing = (n: number): number => 2 / Math.sqrt(n)
/** Size 1/√n of every jump of the normalised ±1 walk — the "grid spacing" printed in f12-2. */
export const jumpSize = (n: number): number => 1 / Math.sqrt(n)

/* ───────────── i12-1: invariance principle ───────────── */

export type StepKind = 'bernoulli' | 'gaussian' | 'uniform' | 'skewed'
export const STEP_KINDS: { value: StepKind; label: string }[] = [
  { value: 'bernoulli', label: 'Bernoulli' },
  { value: 'gaussian', label: 'Gaussian' },
  { value: 'uniform', label: 'Uniform' },
  { value: 'skewed', label: 'Skewed' },
]

export const STEP_MOMENTS: Record<StepKind, { m3: number; m4: number }> = {
  bernoulli: { m3: 0, m4: 1 },
  gaussian: { m3: 0, m4: 3 },
  uniform: { m3: 0, m4: 9 / 5 },
  skewed: { m3: 3 / 2, m4: 13 / 4 },
}

export const I121_DEFAULT = { kind: 'bernoulli' as StepKind, n: 50, M: 5000, c: 0.3, seed: 12 }
export const I121_BUDGET = 5e7

/** One step of the chosen law (mean 0, variance 1), given a uniform stream. */
function stepper(kind: StepKind, u: () => number): () => number {
  switch (kind) {
    case 'bernoulli':
      return () => (u() < 0.5 ? 1 : -1)
    case 'uniform':
      return () => Math.sqrt(3) * (2 * u() - 1)
    case 'skewed':
      return () => (u() < 0.2 ? 2 : -0.5)
    default: {
      let spare: number | null = null
      return () => {
        if (spare !== null) {
          const v = spare
          spare = null
          return v
        }
        const r = Math.sqrt(-2 * Math.log(Math.max(u(), 1e-12)))
        const th = 2 * Math.PI * u()
        spare = r * Math.sin(th)
        return r * Math.cos(th)
      }
    }
  }
}

export interface WalkSample {
  /** B_n(1) for each of the M' simulated walks. */
  finals: number[]
  /** The first ≤ 20 paths, B_n(k/n) for k = 0 … n. */
  paths: number[][]
  /** M actually simulated (capped by the budget). */
  M: number
  capped: boolean
}

export function simulateWalks(kind: StepKind, n: number, M: number, seed: number): WalkSample {
  const cap = Math.max(1, Math.floor(I121_BUDGET / n))
  const used = Math.min(M, cap)
  const next = stepper(kind, mulberry32(seed))
  const r = Math.sqrt(n)
  const finals = new Array<number>(used)
  const paths: number[][] = []
  for (let m = 0; m < used; m++) {
    let s = 0
    const keep = m < 20 ? [0] : null
    for (let i = 0; i < n; i++) {
      s += next()
      if (keep) keep.push(s / r)
    }
    if (keep) paths.push(keep)
    finals[m] = s / r
  }
  return { finals, paths, M: used, capped: used < M }
}

export interface Moments {
  mean: number
  variance: number
  m3: number
  m4: number
}

export function sampleMoments(v: number[]): Moments {
  const M = v.length
  const mean = v.reduce((a, b) => a + b, 0) / M
  const variance = v.reduce((a, b) => a + (b - mean) ** 2, 0) / M
  return { mean, variance, m3: v.reduce((a, b) => a + b ** 3, 0) / M, m4: v.reduce((a, b) => a + b ** 4, 0) / M }
}

/** Theory: E B_n(1)³ = m3/√n and E B_n(1)⁴ = 3 + (m4 − 3)/n. */
export function theoryMoments(kind: StepKind, n: number): { m3: number; m4: number } {
  const m = STEP_MOMENTS[kind]
  return { m3: m.m3 / Math.sqrt(n), m4: 3 + (m.m4 - 3) / n }
}

export interface Histogram {
  /** Bin centres and densities (count / (M w)). */
  centres: number[]
  dens: number[]
  width: number
}

/** Bernoulli: width max(0.1, 2/√n) and bins centred on the lattice values; otherwise width 0.1 from −4 to 4. */
export function histogram(values: number[], kind: StepKind, n: number): Histogram {
  const lat = latticeSpacing(n)
  const bernoulliLattice = kind === 'bernoulli' && lat >= 0.1
  const width = bernoulliLattice ? lat : 0.1
  // lattice values are (2K − n)/√n; anchor the bin grid so that one of them is a centre
  const anchor = bernoulliLattice ? (n % 2 === 0 ? 0 : 1 / Math.sqrt(n)) : 0.05
  const lo = Math.ceil((-4 - anchor) / width - 0.5)
  const hi = Math.floor((4 - anchor) / width + 0.5)
  const counts = new Array<number>(hi - lo + 1).fill(0)
  for (const v of values) {
    const i = Math.round((v - anchor) / width)
    if (i >= lo && i <= hi) counts[i - lo]++
  }
  return {
    centres: counts.map((_, j) => anchor + (lo + j) * width),
    dens: counts.map((c) => (values.length ? c / (values.length * width) : 0)),
    width,
  }
}

/** Exact P(B_n(1) ≤ c) for Bernoulli steps via K ~ Binomial(n, 1/2): P(K ≤ ⌊(c√n + n)/2⌋). */
export function bernoulliExact(n: number, c: number): number {
  const k = Math.floor((c * Math.sqrt(n) + n) / 2 + 1e-9)
  if (k < 0) return 0
  if (k >= n) return 1
  const pmf = binomPmfArray(n, 0.5)
  let s = 0
  for (let i = 0; i <= k; i++) s += pmf[i]
  return Math.min(1, s)
}

/** Continuity-corrected Φ(c'): c'√n is the midpoint of the largest attainable S_n ≤ c√n and the next attainable value. Null if c√n < −n. */
export function bernoulliCorrected(n: number, c: number): number | null {
  const k = Math.floor((c * Math.sqrt(n) + n) / 2 + 1e-9)
  if (k < 0) return null
  const s = 2 * Math.min(k, n) - n
  return normCdf((s + 1) / Math.sqrt(n))
}

/** Monte-Carlo P(B ≤ c) with ±2 standard errors. */
export function mcProbability(values: number[], c: number): { p: number; se2: number } {
  const p = values.filter((v) => v <= c + 1e-12).length / values.length
  return { p, se2: 2 * Math.sqrt((p * (1 - p)) / values.length) }
}

export { normCdf, normPdf }

/* ───────────── i12-2: Brownian motion with drift ───────────── */

export const I122_DEFAULT = { mu: 0.08, sigma: 0.2, T: 30, paths: 20, seed: 2024 }
export const I122_STEPS = 1000

export function driftPaths(mu: number, sigma: number, T: number, paths: number, seed: number): number[][] {
  const dt = T / I122_STEPS
  return Array.from({ length: paths }, (_, j) => {
    const z = normalStream(I122_STEPS, seed * 7919 + j * 104729 + 3)
    const x = [0]
    for (let i = 0; i < I122_STEPS; i++) x.push(x[i] + mu * dt + sigma * Math.sqrt(dt) * z[i])
    return x
  })
}

export interface DriftNumbers {
  mean: number
  sd: number
  ratio: number
  pNeg: number
  pPos: number
  /** σ²/μ² and 4σ²/μ² (Infinity when μ = 0). */
  t1: number
  t2: number
}

export function driftNumbers(mu: number, sigma: number, T: number): DriftNumbers {
  const sd = sigma * Math.sqrt(T)
  const ratio = (mu * Math.sqrt(T)) / sigma
  const t1 = Math.abs(mu) < 1e-12 ? Number.POSITIVE_INFINITY : (sigma * sigma) / (mu * mu)
  return { mean: mu * T, sd, ratio, pNeg: normCdf(-ratio), pPos: 1 - normCdf(-ratio), t1, t2: 4 * t1 }
}

/** Vertical range [min_t(μt − 3σ√t), max_t(μt + 3σ√t)] over [0, T], always including 0. */
export function driftRange(mu: number, sigma: number, T: number): [number, number] {
  let lo = 0
  let hi = 0
  for (let i = 0; i <= 200; i++) {
    const t = (T * i) / 200
    lo = Math.min(lo, mu * t - 3 * sigma * Math.sqrt(t))
    hi = Math.max(hi, mu * t + 3 * sigma * Math.sqrt(t))
  }
  return [lo, hi]
}

/* ───────────── f12-3: self-similarity ───────────── */

export const F123 = { seed: 1923, steps: 65536 }

/** Cumulative sums B(k/2^16), k = 0 … 2^16 (increments N(0, 2^-16)). */
export function brownianPath(steps = F123.steps, seed = F123.seed): Float64Array {
  const z = normalStream(steps, seed)
  const sd = 1 / Math.sqrt(steps)
  const b = new Float64Array(steps + 1)
  for (let i = 0; i < steps; i++) b[i + 1] = b[i] + sd * z[i]
  return b
}

/** W_c(s) = c · B(s/c²) on s ∈ [0, 1] sampled at the `steps/c²` grid points k/(steps/c²) (c = 1, 2, 4). */
export function zoomed(b: Float64Array, c: number): Float64Array {
  const n = (b.length - 1) / (c * c)
  const out = new Float64Array(n + 1)
  for (let k = 0; k <= n; k++) out[k] = c * b[k]
  return out
}

/** Σ (ΔW)². */
export function quadraticVariation(w: ArrayLike<number>): number {
  let s = 0
  for (let i = 1; i < w.length; i++) s += (w[i] - w[i - 1]) ** 2
  return s
}

/** Min–max decimation to about `buckets` × 2 points (keeps the visible extremes); points are [index/(len−1), value]. */
export function decimate(w: ArrayLike<number>, buckets = 600): [number, number][] {
  const n = w.length
  if (n <= buckets * 2) return Array.from({ length: n }, (_, i) => [i / (n - 1), w[i]] as [number, number])
  const out: [number, number][] = [[0, w[0]]]
  const size = n / buckets
  for (let b = 0; b < buckets; b++) {
    const a = Math.floor(b * size)
    const e = Math.min(n - 1, Math.floor((b + 1) * size))
    let imin = a
    let imax = a
    for (let i = a; i <= e; i++) {
      if (w[i] < w[imin]) imin = i
      if (w[i] > w[imax]) imax = i
    }
    const [p, q] = imin < imax ? [imin, imax] : [imax, imin]
    out.push([p / (n - 1), w[p]])
    if (q !== p) out.push([q / (n - 1), w[q]])
  }
  out.push([1, w[n - 1]])
  return out
}

/* ───────────── f12-4: 2-D Brownian path ───────────── */

export const F124 = { seed: 1827, steps: 2000 }

export function planarPath(seed = F124.seed, steps = F124.steps): [number, number][] {
  const z = normalStream(2 * steps, seed)
  const out: [number, number][] = [[0, 0]]
  for (let k = 0; k < steps; k++) out.push([out[k][0] + z[2 * k], out[k][1] + z[2 * k + 1]])
  return out
}

/** Radius containing the endpoint with probability p: √(−2t ln(1 − p)). */
export const rayleighRadius = (t: number, p: number): number => Math.sqrt(-2 * t * Math.log(1 - p))
/** P(R(t) > r) = exp(−r²/(2t)). */
export const rayleighSurvival = (r: number, t: number): number => Math.exp(-(r * r) / (2 * t))
