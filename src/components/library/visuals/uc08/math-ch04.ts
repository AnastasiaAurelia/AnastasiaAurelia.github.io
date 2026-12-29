/**
 * UC08 chapter 4 — pure mathematics for i4-1 (stochastic subgradient method on a weighted l1 norm) and i4-2
 * (randomized Kaczmarz), plus helpers for the static figures f4-1 … f4-4 whose series are the verified numpy runs
 * in data-ch04.ts. Parity-tested in __tests__/uc08-ch04-math.test.ts against verification/ch04_verify.py.
 */
import { mulberry32 } from '../uc02/math-ch07'
import { sci, type Pt } from './math-shared'

/** Standard normal stream: mulberry32(seed) uniforms through Box–Muller (both values of each pair are used). */
export function normalGen(seed: number): () => number {
  const u = mulberry32(seed)
  let spare: number | null = null
  return () => {
    if (spare !== null) {
      const v = spare
      spare = null
      return v
    }
    let a = u()
    while (a <= 1e-300) a = u()
    const b = u()
    const r = Math.sqrt(-2 * Math.log(a))
    spare = r * Math.sin(2 * Math.PI * b)
    return r * Math.cos(2 * Math.PI * b)
  }
}

/* ───────────────────────── i4-1 ───────────────────────── */

export type StepRule = 'inv' | 'sqrt' | 'const'

export const I41_DEFAULTS = { sigma: 1, rule: 'inv' as StepRule, alpha0: 1, K: 500, start: [2, 1.5] as Pt, seed: 1, average: false }
export const I41_FLOOR = 1e-4
export const I41_RUNS = 50
export const I41_LEVELS = [0.5, 1, 2, 3, 4, 5, 6]

export const sign0 = (v: number): number => (v > 0 ? 1 : v < 0 ? -1 : 0)
/** f(x) = |x1| + 2|x2|. */
export const f41 = (x: Pt): number => Math.abs(x[0]) + 2 * Math.abs(x[1])

export const stepSize = (rule: StepRule, alpha0: number, k: number): number => (rule === 'inv' ? alpha0 / k : rule === 'sqrt' ? alpha0 / Math.sqrt(k) : alpha0)
/** G² = 5 + 2σ² (the second moment of the noisy subgradient is at most this). */
export const G2 = (sigma: number): number => 5 + 2 * sigma * sigma
export const G2_NOISELESS = 5

/** Theorem 4.1 bound (R² + G² Σα²) / (2 Σα) after k steps, for k = 1 … K. */
export function boundSeries(rule: StepRule, alpha0: number, K: number, R: number, g2: number): Float64Array {
  const out = new Float64Array(K)
  let s1 = 0
  let s2 = 0
  for (let k = 1; k <= K; k++) {
    const a = stepSize(rule, alpha0, k)
    s1 += a
    s2 += a * a
    out[k - 1] = (R * R + g2 * s2) / (2 * s1)
  }
  return out
}

export interface I41Params {
  sigma: number
  rule: StepRule
  alpha0: number
  K: number
  start: Pt
  seed: number
}

export interface I41Run {
  /** Iterates x⁽¹⁾ … x⁽ᴷ⁾ (x⁽¹⁾ = start) and the weighted averages x̄⁽ᵏ⁾. */
  xs: Pt[]
  avg: Pt[]
  /** f(x⁽ᵏ⁾), f_best⁽ᵏ⁾, f(x̄⁽ᵏ⁾) for k = 1 … K (f⋆ = 0). */
  gap: Float64Array
  best: Float64Array
  avgGap: Float64Array
}

export function i41Run(p: I41Params): I41Run {
  const { sigma, rule, alpha0, K } = p
  const norm = normalGen(p.seed)
  const xs: Pt[] = []
  const avg: Pt[] = []
  const gap = new Float64Array(K)
  const best = new Float64Array(K)
  const avgGap = new Float64Array(K)
  let x: Pt = [p.start[0], p.start[1]]
  let sa = 0
  let sx = 0
  let sy = 0
  let b = Infinity
  for (let k = 1; k <= K; k++) {
    const a = stepSize(rule, alpha0, k)
    xs.push(x)
    sa += a
    sx += a * x[0]
    sy += a * x[1]
    const xb: Pt = [sx / sa, sy / sa]
    avg.push(xb)
    const fx = f41(x)
    gap[k - 1] = fx
    b = Math.min(b, fx)
    best[k - 1] = b
    avgGap[k - 1] = f41(xb)
    // noisy oracle g̃ = g(x) + σ (ξ1, ξ2); the two normals are always drawn so that σ only scales the same stream
    const n1 = norm()
    const n2 = norm()
    x = [x[0] - a * (sign0(x[0]) + sigma * n1), x[1] - a * (2 * sign0(x[1]) + sigma * n2)]
  }
  return { xs, avg, gap, best, avgGap }
}

/** Mean over `runs` seeds (seed, seed + 1, …) of f(x⁽ᵏ⁾) − f⋆, k = 1 … K. */
export function i41MeanGap(p: I41Params, runs = I41_RUNS): Float64Array {
  const out = new Float64Array(p.K)
  for (let r = 0; r < runs; r++) {
    const run = i41Run({ ...p, seed: p.seed + r })
    for (let k = 0; k < p.K; k++) out[k] += run.gap[k] / runs
  }
  return out
}

export interface I41Facts {
  R: number
  g2: number
  bound: number
  /** α0 G²/2, only meaningful for the constant rule. */
  floor: number
  multiplier: number
  noNoise: boolean
  startAtOptimum: boolean
  largeConstant: boolean
}

export function i41Facts(p: I41Params): I41Facts {
  const R = Math.hypot(p.start[0], p.start[1])
  const g2 = G2(p.sigma)
  const bound = boundSeries(p.rule, p.alpha0, p.K, R, g2)[p.K - 1]
  return {
    R,
    g2,
    bound,
    floor: (p.alpha0 * g2) / 2,
    multiplier: g2 / G2_NOISELESS,
    noNoise: p.sigma === 0,
    startAtOptimum: R === 0,
    largeConstant: p.rule === 'const' && p.alpha0 >= 1,
  }
}

/** True when any plotted iterate leaves the window [−3, 3]². */
export const leavesWindow = (xs: Pt[], half = 3): boolean => xs.some((x) => Math.abs(x[0]) > half || Math.abs(x[1]) > half)

/** Gap text: "0 (exact)" for exactly 0, scientific below 1e-4, otherwise 4 decimals. */
export function gapText(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return '0 (exact)'
  if (v < 1e-4) return sci(v, 3)
  return v.toFixed(4)
}

/** Contour of f(x) = |x1| + 2|x2| = c: the diamond with vertices (±c, 0), (0, ±c/2). */
export const diamond = (c: number): Pt[] => [[c, 0], [0, c / 2], [-c, 0], [0, -c / 2]]

/* ───────────────────────── i4-2 ───────────────────────── */

export type Sampling = 'norm' | 'uniform' | 'cyclic'

export const I42_DEFAULTS = { x0: [0, 0] as Pt, xStar: [1, 2] as Pt, phi: -45, r3: Math.SQRT2, sampling: 'norm' as Sampling, T: 40, seed: 1 }
export const I42_FLOOR = 1e-12
export const I42_TOL = 1e-5
export const I42_BIG = 1e7

export function i42Rows(phiDeg: number, r3: number): Pt[] {
  const t = (phiDeg * Math.PI) / 180
  return [[1, 0], [1, 1], [r3 * Math.cos(t), r3 * Math.sin(t)]]
}

const dot = (a: Pt, b: Pt) => a[0] * b[0] + a[1] * b[1]

/** Smallest eigenvalue of the symmetric 2×2 matrix [[p, q], [q, s]]. */
export const lambdaMin2 = (p: number, q: number, s: number): number => (p + s) / 2 - Math.sqrt(((p - s) / 2) ** 2 + q * q)

export function gram(rows: Pt[]): [number, number, number] {
  let p = 0
  let q = 0
  let s = 0
  for (const a of rows) {
    p += a[0] * a[0]
    q += a[0] * a[1]
    s += a[1] * a[1]
  }
  return [p, q, s]
}

export interface I42Facts {
  rows: Pt[]
  b: number[]
  froSq: number
  sigmaMinSq: number
  probs: number[]
  /** κ = σ_min²/‖A‖F² for the proportional rule; κu = λmin(UᵀU)/3 for uniform sampling. */
  kappa: number
  kappaUniform: number
  /** Contraction factor of the chosen rule (null for cyclic: Theorem 4.8 does not apply). */
  factor: number | null
  e0Sq: number
  /** Guaranteed steps to E‖e‖² ≤ 1e-5 (null: not applicable; Infinity: more than 1e7). */
  steps: number | null
  stepsText: string
  oneStep: number | null
  nearlyParallel: boolean
}

export function i42Facts(x0: Pt, xStar: Pt, phi: number, r3: number, sampling: Sampling): I42Facts {
  const rows = i42Rows(phi, r3)
  const b = rows.map((a) => dot(a, xStar))
  const norms = rows.map((a) => dot(a, a))
  const froSq = norms.reduce((s, v) => s + v, 0)
  const [p, q, s] = gram(rows)
  const sigmaMinSq = Math.max(0, lambdaMin2(p, q, s))
  const probs = sampling === 'uniform' ? rows.map(() => 1 / rows.length) : norms.map((v) => v / froSq)
  const units = rows.map((a): Pt => [a[0] / Math.hypot(a[0], a[1]), a[1] / Math.hypot(a[0], a[1])])
  const [up, uq, us] = gram(units)
  const kappa = sigmaMinSq / froSq
  const kappaUniform = lambdaMin2(up, uq, us) / rows.length
  const kap = sampling === 'uniform' ? kappaUniform : kappa
  const e: Pt = [x0[0] - xStar[0], x0[1] - xStar[1]]
  const e0Sq = dot(e, e)
  const nearlyParallel = sigmaMinSq < 1e-6
  let steps: number | null = null
  let stepsText = '—'
  if (sampling !== 'cyclic') {
    if (e0Sq <= I42_TOL) {
      steps = 0
      stepsText = '0'
    } else if (nearlyParallel || kap <= 0) {
      steps = Infinity
      stepsText = '> 10^7'
    } else {
      const n = Math.ceil(Math.log(e0Sq / I42_TOL) / -Math.log(1 - kap) - 1e-12)
      steps = n
      stepsText = n > I42_BIG ? '> 10^7' : String(n)
      if (n > I42_BIG) steps = Infinity
    }
  }
  let oneStep: number | null = null
  if (sampling !== 'cyclic') {
    oneStep = e0Sq - rows.reduce((acc, a, i) => acc + (probs[i] * dot(a, e) ** 2) / norms[i], 0)
  }
  return { rows, b, froSq, sigmaMinSq, probs, kappa, kappaUniform, factor: sampling === 'cyclic' ? null : 1 - kap, e0Sq, steps, stepsText, oneStep, nearlyParallel }
}

/** Orthogonal projection of x onto the line a·z = b. */
export function project(x: Pt, a: Pt, b: number): Pt {
  const k = (dot(a, x) - b) / dot(a, a)
  return [x[0] - k * a[0], x[1] - k * a[1]]
}

export interface I42Run {
  /** x⁰ … xᵀ */
  xs: Pt[]
  /** Equation index (0-based) projected onto at step t = 1 … T. */
  picks: number[]
  /** ‖xᵗ − x⋆‖² */
  err: number[]
}

function pickIndex(sampling: Sampling, probs: number[], t: number, u: number): number {
  if (sampling === 'cyclic') return t % probs.length
  let c = 0
  for (let i = 0; i < probs.length; i++) {
    c += probs[i]
    if (u < c) return i
  }
  return probs.length - 1
}

export function kaczmarzRun(facts: I42Facts, x0: Pt, xStar: Pt, sampling: Sampling, T: number, seed: number): I42Run {
  const rnd = mulberry32(seed)
  const xs: Pt[] = [[x0[0], x0[1]]]
  const picks: number[] = []
  const err: number[] = [(x0[0] - xStar[0]) ** 2 + (x0[1] - xStar[1]) ** 2]
  let x: Pt = xs[0]
  for (let t = 0; t < T; t++) {
    const j = pickIndex(sampling, facts.probs, t, rnd())
    x = project(x, facts.rows[j], facts.b[j])
    xs.push(x)
    picks.push(j)
    err.push((x[0] - xStar[0]) ** 2 + (x[1] - xStar[1]) ** 2)
  }
  return { xs, picks, err }
}

/** Mean of ‖xᵗ − x⋆‖² over `runs` seeded runs from the same start, t = 0 … T. */
export function kaczmarzMean(facts: I42Facts, x0: Pt, xStar: Pt, sampling: Sampling, T: number, seed: number, runs = 200): number[] {
  const out = new Array<number>(T + 1).fill(0)
  const n = sampling === 'cyclic' ? 1 : runs
  for (let r = 0; r < n; r++) {
    const run = kaczmarzRun(facts, x0, xStar, sampling, T, seed + r)
    for (let t = 0; t <= T; t++) out[t] += run.err[t] / n
  }
  return out
}

/** Bound (1 − κ)ᵗ ‖e⁰‖² for t = 0 … T. */
export const kaczmarzBound = (factor: number, e0Sq: number, T: number): number[] => Array.from({ length: T + 1 }, (_, t) => Math.pow(factor, t) * e0Sq)

/* ───────────────────────── f4-1 … f4-4 helpers ───────────────────────── */

/** Value of a step function given as [k, value] change points at iteration k. */
export function stepAt(points: [number, number][], k: number): number {
  let lo = 0
  let hi = points.length - 1
  let ans = points[0][1]
  while (lo <= hi) {
    const mid = (lo + hi) >> 1
    if (points[mid][0] <= k) {
      ans = points[mid][1]
      lo = mid + 1
    } else hi = mid - 1
  }
  return ans
}

/** Piecewise-constant staircase of a step function as plot points [k, log10 value] over k = 1 … K (corner points only). */
export function stairPoints(points: [number, number][], K: number): Pt[] {
  const out: Pt[] = []
  for (let i = 0; i < points.length; i++) {
    const [k, v] = points[i]
    const lv = Math.log10(v)
    if (i > 0) out.push([k, Math.log10(points[i - 1][1])])
    out.push([k, lv])
  }
  out.push([K, Math.log10(points[points.length - 1][1])])
  return out
}

/** First index (1-based) at which a series is ≤ thr, or null. */
export function firstBelow(v: ArrayLike<number>, thr: number): number | null {
  for (let i = 0; i < v.length; i++) if (v[i] <= thr) return i + 1
  return null
}
