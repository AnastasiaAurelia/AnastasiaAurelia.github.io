/**
 * UC03 chapter 13 — pure mathematics for f13-1 … f13-4, i13-1 and i13-2 (Bayesian statistics).
 * No React: every number is unit-tested against the chapter's check values (ch13_verify.py).
 */
import { betaInc, lgamma } from './special'

export type V2 = [number, number]

/* ───────────────────────── Beta distribution ───────────────────────── */

/** Beta(a, b) density on (0, 1); boundary limits (0, a finite value or +Infinity) at x = 0 and x = 1. */
export function betaPdf(x: number, a: number, b: number): number {
  if (!(a > 0 && b > 0) || Number.isNaN(x) || x < 0 || x > 1) return 0
  if (x === 0) return a < 1 ? Infinity : a === 1 ? b : 0
  if (x === 1) return b < 1 ? Infinity : b === 1 ? a : 0
  return Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + (a - 1) * Math.log(x) + (b - 1) * Math.log1p(-x))
}

export const betaCdf = (x: number, a: number, b: number) => betaInc(a, b, x)

/** p-quantile of Beta(a, b) by bisection on the cdf (p in [0, 1]). */
export function betaQuantile(p: number, a: number, b: number): number {
  if (!(p > 0)) return 0
  if (!(p < 1)) return 1
  let lo = 0
  let hi = 1
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2
    if (betaInc(a, b, mid) < p) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

export const betaMean = (a: number, b: number) => a / (a + b)
export const betaSd = (a: number, b: number) => Math.sqrt((a * b) / ((a + b) * (a + b) * (a + b + 1)))

/** Largest value of the Beta(a, b) density: +Infinity when it is unbounded at an end (a < 1 or b < 1). */
export function betaPeak(a: number, b: number): number {
  if (a < 1 || b < 1) return Infinity
  if (a > 1 && b > 1) return betaPdf((a - 1) / (a + b - 2), a, b)
  if (a === 1 && b === 1) return 1
  return a === 1 ? b : a
}

/** `m` evenly spaced interior points (i + 1/2)/m of (0, 1) with the density of Beta(a, b); never at the singular ends. */
export function betaCurve(a: number, b: number, m = 400): V2[] {
  return Array.from({ length: m }, (_, i) => {
    const x = (i + 0.5) / m
    return [x, betaPdf(x, a, b)] as V2
  })
}

export type Hpd = { kind: 'interval'; lo: number; hi: number } | { kind: 'flat' } | { kind: 'two-pieces' }

/** 95 % highest-posterior-density interval of Beta(a, b) (a, b > 0). */
export function betaHpd(a: number, b: number, mass = 0.95): Hpd {
  const tail = 1 - mass
  if (a < 1 && b < 1) return { kind: 'two-pieces' }
  if (a === 1 && b === 1) return { kind: 'flat' }
  if (a <= 1 && b >= 1) return { kind: 'interval', lo: 0, hi: betaQuantile(mass, a, b) } // decreasing density
  if (b <= 1 && a >= 1) return { kind: 'interval', lo: betaQuantile(tail, a, b), hi: 1 } // increasing density
  // unimodal interior: equal density at both ends; l ↦ f(l) − f(u(l)) increases from negative to positive
  let lo = 0
  let hi = betaQuantile(tail, a, b)
  for (let i = 0; i < 60; i++) {
    const l = (lo + hi) / 2
    const u = betaQuantile(betaInc(a, b, l) + mass, a, b)
    if (betaPdf(l, a, b) < betaPdf(u, a, b)) lo = l
    else hi = l
  }
  const l = (lo + hi) / 2
  return { kind: 'interval', lo: l, hi: betaQuantile(betaInc(a, b, l) + mass, a, b) }
}

/* ───────────────────────── i13-1: Beta–Bernoulli update ───────────────────────── */

export const I131_DEFAULT = { a: 2, b: 2, n: 10, S: 7 } as const
export const I131_CLIP = 8

export interface BetaUpdate {
  alpha: number
  beta: number
  mean: number
  sd: number
  /** Interior mode, or the boundary description. */
  mode: { kind: 'interior'; value: number } | { kind: 'boundary'; text: string } | { kind: 'flat' }
  mle: number | null
  priorWeight: number
  equalTailed: V2
  hpd: Hpd
  /** True when the posterior density is unbounded at 0 and/or 1. */
  unbounded: boolean
}

export function betaUpdate(a: number, b: number, n: number, S: number): BetaUpdate {
  const alpha = a + S
  const beta = b + n - S
  let mode: BetaUpdate['mode']
  if (alpha > 1 && beta > 1) mode = { kind: 'interior', value: (alpha - 1) / (alpha + beta - 2) }
  else if (alpha < 1 && beta < 1) mode = { kind: 'boundary', text: 'mode at boundary: 0 and 1 (U-shaped)' }
  else if (alpha === 1 && beta === 1) mode = { kind: 'flat' }
  else if (alpha <= 1 && beta >= 1) mode = { kind: 'boundary', text: 'mode at boundary: 0' }
  else mode = { kind: 'boundary', text: 'mode at boundary: 1' }
  return {
    alpha,
    beta,
    mean: betaMean(alpha, beta),
    sd: betaSd(alpha, beta),
    mode,
    mle: n > 0 ? S / n : null,
    priorWeight: (a + b) / (a + b + n),
    equalTailed: [betaQuantile(0.025, alpha, beta), betaQuantile(0.975, alpha, beta)],
    hpd: betaHpd(alpha, beta),
    unbounded: alpha < 1 || beta < 1,
  }
}

/** Upper end of the y-axis for i13-1: 8 when a curve is unbounded (curves are clipped there), else 1.1 × the tallest peak (≥ 3.5). */
export function i131YMax(curves: [number, number][]): number {
  const peaks = curves.map(([a, b]) => betaPeak(a, b))
  if (peaks.some((p) => !Number.isFinite(p))) return I131_CLIP
  return Math.max(3.5, 1.1 * Math.max(...peaks))
}

/* ───────────────────────── f13-1 ───────────────────────── */

export const F131 = { n: 10, S: 7, a: 2, b: 2, post: [9, 5] as V2, like: [8, 4] as V2 }
export const F131_PRIOR_MEAN = 0.5
export const F131_MLE = 0.7

/* ───────────────────────── f13-2: Jeffreys prior and reparametrisation ───────────────────────── */

export const logistic = (eta: number) => 1 / (1 + Math.exp(-eta))
export const logit = (p: number) => Math.log(p / (1 - p))

/** Densities of p. */
export const uniformP = () => 1
export const beta22P = (p: number) => 6 * p * (1 - p)
export const jeffreysP = (p: number) => 1 / (Math.PI * Math.sqrt(p * (1 - p)))

/** Densities of the log-odds η = ln(p/(1−p)) obtained by the change of variables, dp/dη = p(1−p). */
export const uniformEta = (eta: number) => {
  const p = logistic(eta)
  return p * (1 - p)
}
export const beta22Eta = (eta: number) => {
  const p = logistic(eta)
  return 6 * (p * (1 - p)) ** 2
}
export const jeffreysEta = (eta: number) => {
  const p = logistic(eta)
  return Math.sqrt(p * (1 - p)) / Math.PI
}

/* ───────────────────────── f13-3: coverage of the ±1 region ───────────────────────── */

export const F133_PAIRS: { pair: string; prob: number; covers: boolean }[] = [
  { pair: '(+1, +1)', prob: 0.25, covers: true },
  { pair: '(−1, −1)', prob: 0.25, covers: false },
  { pair: '(+1, −1)', prob: 0.25, covers: true },
  { pair: '(−1, +1)', prob: 0.25, covers: true },
]
export const F133_BARS = { overall: 0.75, different: 1, equal: 0.5, pEqual: 0.5, pDifferent: 0.5 }

/* ───────────────────────── f13-4: ridge risk ───────────────────────── */

export const F134 = { a: 30, sigma2: 1, beta: 1.5 }
export const ridgeBias2 = (lambda: number, a = F134.a, beta = F134.beta) => (lambda * lambda * beta * beta) / ((a + lambda) * (a + lambda))
export const ridgeVar = (lambda: number, a = F134.a, sigma2 = F134.sigma2) => (sigma2 * a) / ((a + lambda) * (a + lambda))
export const ridgeRisk = (lambda: number, a = F134.a, sigma2 = F134.sigma2, beta = F134.beta) => ridgeBias2(lambda, a, beta) + ridgeVar(lambda, a, sigma2)
/** Penalty at which the risk is smallest: σ²/β². */
export const ridgeBestLambda = (sigma2 = F134.sigma2, beta = F134.beta) => sigma2 / (beta * beta)
/** Positive penalty at which the ridge risk returns to the least squares level σ²/a: 2σ²a/(aβ² − σ²) (needs aβ² > σ²). */
export const ridgeCrossLambda = (a = F134.a, sigma2 = F134.sigma2, beta = F134.beta) => (2 * sigma2 * a) / (a * beta * beta - sigma2)

/* ───────────────────────── i13-2: one-coefficient ridge as a Gaussian posterior ───────────────────────── */

export const I132_X = [1, 2, 3, 4] as const
export const I132_Y = [2.1, 3.4, 4.2, 6.3] as const
export const I132_XX = I132_X.reduce((s, x) => s + x * x, 0) // 30
export const I132_XY = I132_X.reduce((s, x, i) => s + x * I132_Y[i], 0) // 46.7
export const I132_DEFAULT = { tau: 1, sigma2: 1 } as const
export const I132_WINDOW: V2 = [-1, 3]
export const I132_TAU: V2 = [0.1, 10]
export const I132_SIGMA2: V2 = [0.25, 4]

export const normalPdf = (x: number, mean: number, sd: number) => Math.exp(-0.5 * ((x - mean) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI))

export interface RidgePosterior {
  lambda: number
  mean: number
  sd: number
  ci: V2
  ls: number
  lsSd: number
  shrinkage: number
  priorSd: number
}

export function ridgePosterior(tau: number, sigma2: number): RidgePosterior {
  const lambda = sigma2 / (tau * tau)
  const mean = I132_XY / (I132_XX + lambda)
  const sd = Math.sqrt(sigma2 / (I132_XX + lambda))
  return {
    lambda,
    mean,
    sd,
    ci: [mean - 1.96 * sd, mean + 1.96 * sd],
    ls: I132_XY / I132_XX,
    lsSd: Math.sqrt(sigma2 / I132_XX),
    shrinkage: I132_XX / (I132_XX + lambda),
    priorSd: tau,
  }
}

/** y-axis maximum for i13-2: max(4.5, 1.1 × the tallest curve); the x range is fixed. */
export function i132YMax(r: RidgePosterior): number {
  const peaks = [1 / (r.priorSd * Math.sqrt(2 * Math.PI)), 1 / (r.lsSd * Math.sqrt(2 * Math.PI)), 1 / (r.sd * Math.sqrt(2 * Math.PI))]
  return Math.max(4.5, 1.1 * Math.max(...peaks))
}
