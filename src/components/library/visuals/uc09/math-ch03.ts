import { normCdf, normInv, normPdf } from '../uc02/math-ch10'
import { mulberry32 } from '../uc02/math-ch01'

export { normCdf, normInv, normPdf, mulberry32 }

/**
 * UC09 chapter 3 — pure mathematics for f3-1 … f3-5, i3-1 and i3-2 (uniform and Normal models, probabilities as
 * areas, quantiles, inverse-transform sampling). Checked against exact Python (statistics.NormalDist) in
 * __tests__/uc09-ch03-math.test.ts.
 */

export const gaussPdf = (x: number, mu: number, sigma: number) => normPdf((x - mu) / sigma) / sigma
export const gaussCdf = (x: number, mu: number, sigma: number) => normCdf((x - mu) / sigma)

/* ───────────── uniform ───────────── */

export const uniformPdf = (x: number, a: number, b: number) => (x >= a && x <= b ? 1 / (b - a) : 0)
/** P(c ≤ X ≤ d) for X ~ U(a, b), c ≤ d: the overlap of [c, d] with the support over its length (0 if no overlap). */
export function uniformProb(c: number, d: number, a: number, b: number): number {
  return Math.max(0, Math.min(d, b) - Math.max(c, a)) / (b - a)
}
export const uniformCdf = (x: number, a: number, b: number) => Math.min(1, Math.max(0, (x - a) / (b - a)))
export const uniformQuantile = (u: number, a: number, b: number) => a + u * (b - a)

/* ───────────── f3-1 … f3-5 constants ───────────── */

export const F31 = { a: 400, b: 600, density: 0.005, slice: [450, 500] as [number, number], outside: [300, 350] as [number, number] }
export const F32_BANDS = [1, 2, 3] as const
/** Central area within ±z standard deviations. */
export const centralArea = (z: number) => 2 * normCdf(z) - 1
export const QUARTILE_Z = normInv(0.75)
export const F33 = { mu: 10000, sigma: 6500, loss: 0, threshold: 9500, quantileP: 0.4 }
/** x such that P(X > x) = 0.60, i.e. the 0.40-quantile. */
export const f33B = () => F33.mu + F33.sigma * normInv(0.4)
export const F34 = { mu: 50, sigma: 10 }
export const F35 = {
  a: 400,
  b: 600,
  mu: 500,
  /** Standard deviation of U(400, 600): 200/√12. */
  sigma: 200 / Math.sqrt(12),
}

/* ───────────── i3-1: probability and quantile explorer ───────────── */

export type Model = 'normal' | 'uniform'
export type EventType = 'gt' | 'lt' | 'between' | 'tails' | 'inverse'
export const EVENT_LABEL: Record<EventType, string> = {
  gt: 'P(X > c)',
  lt: 'P(X < c)',
  between: 'P(c ≤ X ≤ d)',
  tails: 'P(|X − μ| ≥ kσ)',
  inverse: 'find x with P(X ≤ x) = p',
}

export interface I31State {
  model: Model
  event: EventType
  mu: number
  sigma: number
  c: number
  d: number
  k: number
  p: number
  ua: number
  ub: number
}
export const I31_DEFAULT: I31State = { model: 'normal', event: 'gt', mu: 10000, sigma: 6500, c: 9500, d: 15000, k: 2, p: 0.4, ua: 400, ub: 600 }

export interface I31Result {
  /** Parameters were invalid: the last valid plot must be kept and `message` shown. */
  invalid: boolean
  message?: string
  /** Interval ends after the d < c swap. */
  c: number
  d: number
  swapped: boolean
  z: number | null
  /** z-score of d for interval events. */
  zd: number | null
  probability: number | null
  /** Shaded regions on the x axis (data units). */
  regions: [number, number][]
  /** Inverse mode result. */
  inverse: { x: number; z: number | null } | null
  /** P(X < 0) for the Normal model. */
  pLoss: number | null
  outside: boolean
  note?: string
}

/** Large finite stand-in for ±∞ when shading unbounded regions. */
const BIG = 1e12

export function i31(s: I31State): I31Result {
  const base = { c: s.c, d: s.d, swapped: false, z: null, zd: null, probability: null, regions: [] as [number, number][], inverse: null, pLoss: null, outside: false }
  if (s.model === 'normal') {
    if (!(s.sigma > 0) || !Number.isFinite(s.sigma) || !Number.isFinite(s.mu)) return { ...base, invalid: true, message: 'Standard deviation must be positive' }
    const { mu, sigma } = s
    const pLoss = gaussCdf(0, mu, sigma)
    let c = s.c
    let d = s.d
    let swapped = false
    if (s.event === 'between' && d < c) {
      ;[c, d] = [d, c]
      swapped = true
    }
    const z = (c - mu) / sigma
    const zd = (d - mu) / sigma
    const r = { ...base, invalid: false, c, d, swapped, z, zd, pLoss }
    switch (s.event) {
      case 'gt':
        return { ...r, probability: 1 - normCdf(z), regions: [[c, BIG]] }
      case 'lt':
        return { ...r, probability: normCdf(z), regions: [[-BIG, c]] }
      case 'between':
        return { ...r, probability: normCdf(zd) - normCdf(z), regions: [[c, d]], note: swapped ? 'c was larger than d, so the two ends were swapped' : undefined }
      case 'tails': {
        const k = s.k
        return { ...r, z: k, zd: -k, probability: 2 * normCdf(-k), regions: [[-BIG, mu - k * sigma], [mu + k * sigma, BIG]] }
      }
      case 'inverse': {
        const pp = Math.min(0.999999, Math.max(1e-6, s.p))
        const zp = normInv(pp)
        return { ...r, z: zp, probability: pp, regions: [[-BIG, mu + sigma * zp]], inverse: { x: mu + sigma * zp, z: zp } }
      }
    }
  }
  // uniform
  if (!(s.ub > s.ua) || !Number.isFinite(s.ua) || !Number.isFinite(s.ub)) return { ...base, invalid: true, message: 'Need a < b' }
  const { ua, ub } = s
  let c = s.c
  let d = s.d
  let swapped = false
  if (s.event === 'between' && d < c) {
    ;[c, d] = [d, c]
    swapped = true
  }
  const r = { ...base, invalid: false, c, d, swapped }
  const out = (prob: number, regions: [number, number][], overlapLo: number, overlapHi: number) => ({
    ...r,
    probability: prob,
    regions,
    outside: overlapHi <= overlapLo,
    note: swapped ? 'c was larger than d, so the two ends were swapped' : undefined,
  })
  switch (s.event) {
    case 'gt':
      return out(uniformProb(c, BIG, ua, ub), [[c, BIG]], Math.max(c, ua), ub)
    case 'lt':
      return out(uniformProb(-BIG, c, ua, ub), [[-BIG, c]], ua, Math.min(c, ub))
    case 'between':
      return out(uniformProb(c, d, ua, ub), [[c, d]], Math.max(c, ua), Math.min(d, ub))
    case 'tails': {
      // |X − mid| ≥ k σ_U, with the uniform's own mean and standard deviation
      const mid = (ua + ub) / 2
      const sd = (ub - ua) / Math.sqrt(12)
      const lo = mid - s.k * sd
      const hi = mid + s.k * sd
      const prob = uniformProb(-BIG, lo, ua, ub) + uniformProb(hi, BIG, ua, ub)
      return { ...r, probability: prob, regions: [[-BIG, lo], [hi, BIG]], z: s.k, zd: -s.k, outside: prob === 0 }
    }
    case 'inverse': {
      const pp = Math.min(0.999999, Math.max(1e-6, s.p))
      const x = uniformQuantile(pp, ua, ub)
      return { ...r, probability: pp, regions: [[-BIG, x]], inverse: { x, z: null } }
    }
  }
}

/** Probability text: "< 0.0001" below 0.00005 for a positive value, otherwise 4 decimals (never "0" for the Normal). */
export function fmtNormalProb(v: number, allowZero = false): string {
  if (!Number.isFinite(v)) return '—'
  if (v <= 0) return allowZero ? '0.0000' : '< 0.0001'
  if (v < 0.00005) return '< 0.0001'
  return v.toFixed(4)
}

/* ───────────── i3-2: inverse-transform sampling ───────────── */

export const I32_DEFAULT = { u: 0.25, n: 1000, t: 0 }
export const I32_SEED = 15060
export const I32_NS = [100, 1000, 10000, 100000] as const
export const I32_UNIFORM = { a: 400, b: 600 }
export const I32_NORMAL = { mu: 10000, sigma: 6500 }

export const i32Uniform = (u: number) => I32_UNIFORM.a + (I32_UNIFORM.b - I32_UNIFORM.a) * u
export const i32Normal = (u: number) => I32_NORMAL.mu + I32_NORMAL.sigma * normInv(u)

/** The first `n` Normal(10000, 6500²) draws of the seeded stream (u_j from mulberry32(15060), pushed through the quantile function). */
export function drawNormal(n: number, seed = I32_SEED): number[] {
  const rnd = mulberry32(seed)
  const out = new Array<number>(n)
  for (let i = 0; i < n; i++) {
    let u = rnd()
    if (u <= 0) u = 1 / 4294967296
    out[i] = i32Normal(u)
  }
  return out
}

/** Density histogram of `xs` in `bins` equal bins over [lo, hi]; values outside are not counted in a bin. */
export function densityHistogram(xs: readonly number[], lo: number, hi: number, bins: number): { centres: number[]; density: number[]; width: number } {
  const width = (hi - lo) / bins
  const counts = new Array<number>(bins).fill(0)
  for (const x of xs) {
    const i = Math.floor((x - lo) / width)
    if (i >= 0 && i < bins) counts[i] += 1
  }
  return { centres: counts.map((_, i) => lo + (i + 0.5) * width), density: counts.map((c) => (xs.length ? c / (xs.length * width) : 0)), width }
}

export const fractionBelow = (xs: readonly number[], t: number) => (xs.length ? xs.filter((x) => x < t).length / xs.length : null)
