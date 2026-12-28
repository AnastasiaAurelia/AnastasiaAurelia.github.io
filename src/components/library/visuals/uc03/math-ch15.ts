/**
 * UC03 chapter 15 — pure mathematics for f15-1 … f15-3, i15-1 and i15-2 (exponential families and GLMs).
 * No React: every number is unit-tested against the chapter's check values.
 */
import { mulberry32 } from '../uc02/math-ch01'
import { normCdf, normInv, normPdf } from '../uc02/math-ch10'
import { olsFit, type LineFit } from '../uc02/math-ch12'

export { normCdf, normInv, normPdf, olsFit, mulberry32 }
export type { LineFit }
export type V2 = [number, number]

/* ───────────────────────── f15-1: three responses ───────────────────────── */

export const F151_COUNTS = [4, 7, 5, 9, 12, 14, 18, 22, 25, 33, 40]
export const F151_T = F151_COUNTS.map((_, i) => i)
export const epidemicMean = (t: number) => 5 * Math.exp(0.2 * t)

export const F151_PREY_X = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0]
export const F151_PREY_MULT = [0.9, 1.1, 0.95, 1.05, 1.0, 0.9, 1.1, 1.0, 0.95, 1.05]
export const preyMean = (x: number) => (0.8 * x) / (0.5 + x)
export const F151_PREY_Y = F151_PREY_X.map((x, i) => preyMean(x) * F151_PREY_MULT[i])

export const F151_BIN_X = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
export const F151_BIN_Y = [0, 0, 0, 0, 1, 0, 1, 1, 1, 1]
export const binaryMean = (x: number) => 1 / (1 + Math.exp(-(0.8 * x - 4)))

/** Least-squares line computed from the plotted points (never hard-coded). */
export const f151Fits = () => ({
  counts: olsFit(F151_T, F151_COUNTS),
  prey: olsFit(F151_PREY_X, F151_PREY_Y),
  binary: olsFit(F151_BIN_X, F151_BIN_Y),
})

/** Interval of x (inside [lo, hi]) where the line a + b x is below `level`; null when it never is. */
export function lineBelow(fit: LineFit, level: number, lo: number, hi: number): V2 | null {
  const f = (x: number) => fit.intercept + fit.slope * x
  const [a, b] = [f(lo) < level, f(hi) < level]
  if (a && b) return [lo, hi]
  if (!a && !b) return null
  const x0 = (level - fit.intercept) / fit.slope
  return a ? [lo, x0] : [x0, hi]
}
/** Interval of x (inside [lo, hi]) where the line is above `level`. */
export function lineAbove(fit: LineFit, level: number, lo: number, hi: number): V2 | null {
  const f = (x: number) => fit.intercept + fit.slope * x
  const [a, b] = [f(lo) > level, f(hi) > level]
  if (a && b) return [lo, hi]
  if (!a && !b) return null
  const x0 = (level - fit.intercept) / fit.slope
  return a ? [lo, x0] : [x0, hi]
}

/* ───────────────────────── f15-2: b, b', b'' ───────────────────────── */

export interface FamilyB {
  name: string
  theta: V2
  mark: number
  b: (t: number) => number
  b1: (t: number) => number
  b2: (t: number) => number
  /** y ranges of the three rows. */
  yb: V2
  yb1: V2
  yb2: V2
}

// log(1 + e^t) without overflow
const softplus = (t: number) => (t > 30 ? t : Math.log1p(Math.exp(t)))
const sigmoid = (t: number) => (t >= 0 ? 1 / (1 + Math.exp(-t)) : Math.exp(t) / (1 + Math.exp(t)))

export const F152_FAMILIES: FamilyB[] = [
  {
    name: 'Bernoulli',
    theta: [-5, 5],
    mark: Math.log(0.3 / 0.7),
    b: softplus,
    b1: sigmoid,
    b2: (t) => sigmoid(t) * (1 - sigmoid(t)),
    yb: [0, 5.2],
    yb1: [0, 1],
    yb2: [0, 0.3],
  },
  {
    name: 'Poisson',
    theta: [-3, 2],
    mark: Math.log(3),
    b: Math.exp,
    b1: Math.exp,
    b2: Math.exp,
    yb: [0, 7.5],
    yb1: [0, 7.5],
    yb2: [0, 7.5],
  },
  {
    name: 'Gamma',
    theta: [-2, -0.2],
    mark: -0.5,
    b: (t) => -Math.log(-t),
    b1: (t) => -1 / t,
    b2: (t) => 1 / (t * t),
    yb: [-1, 2],
    yb1: [0, 5.5],
    yb2: [0, 25],
  },
]

/* ───────────────────────── f15-3: links ───────────────────────── */

export const logistic = (x: number) => sigmoid(x)
export const logitLink = (mu: number) => Math.log(mu / (1 - mu))
export const probitLink = (mu: number) => normInv(mu)
export const cloglogInv = (x: number) => 1 - Math.exp(-Math.exp(x))
export const cloglogLink = (mu: number) => Math.log(-Math.log1p(-mu))
export const F153_SLOPES = { logitLink: 4, probitLink: 1 / normPdf(0), logistic0: 0.25, normal0: normPdf(0) }

/* ───────────────────────── i15-1: families and links ───────────────────────── */

export type FamilyId = 'bernoulli' | 'poisson' | 'gamma'
export type LinkId = 'logit' | 'probit' | 'cloglog' | 'log' | 'identity' | 'reciprocal'

export const LINKS: Record<FamilyId, LinkId[]> = {
  bernoulli: ['logit', 'probit', 'cloglog'],
  poisson: ['log', 'identity'],
  gamma: ['reciprocal', 'log'],
}
export const CANONICAL: Record<FamilyId, LinkId> = { bernoulli: 'logit', poisson: 'log', gamma: 'reciprocal' }
export const LINK_NAME: Record<LinkId, string> = { logit: 'logit', probit: 'probit', cloglog: 'complementary log-log', log: 'log', identity: 'identity', reciprocal: 'reciprocal' }

export const I151_DEFAULT = { family: 'bernoulli' as FamilyId, link: 'logit' as LinkId, beta0: -3, beta1: 0.4, shape: 4, x0: 5 }
export const I151_X: V2 = [0, 20]
export const I151_SEED = 15
export const I151_NSAMPLE = 60
export const MU_MAX = 1e6

/** Inverse link: mean from the linear predictor; null when the link is not defined there. */
export function inverseLink(link: LinkId, eta: number): number | null {
  switch (link) {
    case 'logit':
      return sigmoid(eta)
    case 'probit':
      return normCdf(eta)
    case 'cloglog':
      return -Math.expm1(-Math.exp(eta))
    case 'log': {
      const m = Math.exp(eta)
      return Number.isFinite(m) ? m : null
    }
    case 'identity':
      return eta > 0 ? eta : null
    case 'reciprocal':
      return eta > 0 ? 1 / eta : null
  }
}

/** Variance function V(mu) times the dispersion: mu(1-mu), mu, or phi mu^2 with phi = 1/shape. */
export function varianceOf(family: FamilyId, mu: number, shape: number): number {
  if (family === 'bernoulli') return mu * (1 - mu)
  if (family === 'poisson') return mu
  return (mu * mu) / shape
}

export interface MeanPoint {
  x: number
  mu: number
  sd: number
}
/** Mean curve on [0, 20] as runs of defined points (a run ends where the link is undefined or mu is too large). */
export function meanRuns(family: FamilyId, link: LinkId, beta0: number, beta1: number, shape: number, m = 200): MeanPoint[][] {
  const runs: MeanPoint[][] = []
  let cur: MeanPoint[] = []
  for (let i = 0; i <= m; i++) {
    const x = I151_X[0] + ((I151_X[1] - I151_X[0]) * i) / m
    const mu = inverseLink(link, beta0 + beta1 * x)
    if (mu === null || !Number.isFinite(mu) || mu > MU_MAX) {
      if (cur.length) runs.push(cur)
      cur = []
      continue
    }
    cur.push({ x, mu, sd: Math.sqrt(varianceOf(family, mu, shape)) })
  }
  if (cur.length) runs.push(cur)
  return runs
}

export interface Point1 {
  eta: number
  mu: number | null
  variance: number | null
  sd: number | null
  /** 'ok' | 'undefined' (link needs eta > 0) | 'large' (mu > 1e6). */
  state: 'ok' | 'undefined' | 'large'
  odds: number | null
  oddsMultiplier: number | null
}
export function pointAt(family: FamilyId, link: LinkId, beta0: number, beta1: number, shape: number, x0: number): Point1 {
  const eta = beta0 + beta1 * x0
  const mu = inverseLink(link, eta)
  const mult = family === 'bernoulli' && link === 'logit' ? Math.exp(beta1) : null
  if (mu === null || !Number.isFinite(mu)) return { eta, mu: null, variance: null, sd: null, state: link === 'log' ? 'large' : 'undefined', odds: null, oddsMultiplier: mult }
  if (mu > MU_MAX) return { eta, mu, variance: null, sd: null, state: 'large', odds: null, oddsMultiplier: mult }
  const variance = varianceOf(family, mu, shape)
  const odds = family === 'bernoulli' && link === 'logit' ? mu / (1 - mu) : null
  return { eta, mu, variance, sd: Math.sqrt(variance), state: 'ok', odds, oddsMultiplier: mult }
}

/* ───── seeded response simulation (60 covariate values, seed 15; every point has its own stream) ───── */

function stdNormal(rng: () => number): number {
  const u = Math.max(rng(), 1e-12)
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rng())
}
export function samplePoisson(mu: number, rng: () => number): number {
  if (mu < 30) {
    const L = Math.exp(-mu)
    let k = 0
    let p = 1
    do {
      k++
      p *= rng()
    } while (p > L)
    return k - 1
  }
  return Math.max(0, Math.round(mu + Math.sqrt(mu) * stdNormal(rng)))
}
/** Gamma(shape, scale = mean/shape) draw: Marsaglia–Tsang, with the usual boost for shape < 1. */
export function sampleGamma(mean: number, shape: number, rng: () => number): number {
  const a = shape < 1 ? shape + 1 : shape
  const d = a - 1 / 3
  const c = 1 / Math.sqrt(9 * d)
  let g = 0
  for (let it = 0; it < 200; it++) {
    const x = stdNormal(rng)
    const v = (1 + c * x) ** 3
    if (v <= 0) continue
    const u = Math.max(rng(), 1e-12)
    if (Math.log(u) < 0.5 * x * x + d - d * v + d * Math.log(v)) {
      g = d * v
      break
    }
  }
  if (g === 0) g = d
  if (shape < 1) g *= Math.max(rng(), 1e-12) ** (1 / shape)
  return (g * mean) / shape
}
export function simulateResponses(family: FamilyId, link: LinkId, beta0: number, beta1: number, shape: number): MeanPoint[] {
  const out: MeanPoint[] = []
  for (let i = 0; i < I151_NSAMPLE; i++) {
    const x = (I151_X[1] * (i + 0.5)) / I151_NSAMPLE
    const mu = inverseLink(link, beta0 + beta1 * x)
    if (mu === null || !(mu <= MU_MAX)) continue
    const rng = mulberry32(I151_SEED * 1000 + i)
    const y = family === 'bernoulli' ? (rng() < mu ? 1 : 0) : family === 'poisson' ? samplePoisson(mu, rng) : sampleGamma(mu, shape, rng)
    out.push({ x, mu: y, sd: 0 })
  }
  return out
}

/* ───────────────────────── i15-2: latent threshold ───────────────────────── */

export type Noise = 'gaussian' | 'logistic'
export const I152_DEFAULT = { eta: 0.8, noise: 'gaussian' as Noise, scale: 1, both: false }

export const logisticPdf = (t: number) => {
  const e = Math.exp(-Math.abs(t))
  return e / ((1 + e) * (1 + e))
}
/** Noise density f(t) (scale s only for the logistic). */
export const noisePdf = (noise: Noise, t: number, s = 1) => (noise === 'gaussian' ? normPdf(t) : logisticPdf(t / s) / s)
export const noiseCdf = (noise: Noise, t: number, s = 1) => (noise === 'gaussian' ? normCdf(t) : sigmoid(t / s))
export const noiseSd = (noise: Noise, s = 1) => (noise === 'gaussian' ? 1 : (s * Math.PI) / Math.sqrt(3))

export interface Latent {
  p: number
  /** P(Y < 0), computed without cancellation. */
  q: number
  logit: number
  sd: number
  /** True when the probability rounds to 0.0000 or 1.0000 at four decimals. */
  rounded: boolean
}
export function latentProb(noise: Noise, eta: number, s = 1): Latent {
  const p = noiseCdf(noise, eta, s)
  const q = noiseCdf(noise, -eta, s)
  const lg = p > 0 && q > 0 ? Math.log(p) - Math.log(q) : p > 0 ? Infinity : -Infinity
  const t = p.toFixed(4)
  return { p, q, logit: lg, sd: noiseSd(noise, s), rounded: t === '1.0000' || t === '0.0000' }
}
