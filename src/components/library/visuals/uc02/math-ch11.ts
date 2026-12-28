/**
 * UC02 chapter 11 — pure mathematics for f11-1 … f11-4, i11-1 and i11-2 (Bayesian inference).
 * No React: every number is unit-tested against the chapter's Python check values.
 */

/* ───────────── f11-1: coin with unknown bias after H, H, T, H ───────────── */

export const F111_PRIOR = (q: number) => (q >= 0 && q <= 1 ? 1 : 0)
/** Posterior (= rescaled likelihood for the flat prior): 20 q³ (1 − q), Beta(4, 2). */
export const f111Posterior = (q: number) => (q >= 0 && q <= 1 ? 20 * q ** 3 * (1 - q) : 0)
export const F111 = {
  map: 0.75,
  mean: 2 / 3,
  /** sd of Beta(4, 2): sqrt(8 / 252). */
  sd: Math.sqrt(8 / 252),
  /** P(Q > 1/2 | data) = 13/16. */
  pAbove: 13 / 16,
}

/* ───────────── i11-1: a bit in two-sided exponential (Laplace) noise ───────────── */

export const I111_DEFAULT = { p: 0.3, lambda: 2, z: 0.25 }

/** Likelihoods scaled by the prior: p (λ/2) e^{−λ|z−1|} and (1−p)(λ/2) e^{−λ|z+1|}. */
export const scaledLikePlus = (p: number, lambda: number, z: number) => p * (lambda / 2) * Math.exp(-lambda * Math.abs(z - 1))
export const scaledLikeMinus = (p: number, lambda: number, z: number) => (1 - p) * (lambda / 2) * Math.exp(-lambda * Math.abs(z + 1))

/** P(X = +1 | Z = z) = p / (p + (1 − p) e^{−λ(|z+1| − |z−1|)}). */
export function posteriorPlus(p: number, lambda: number, z: number): number {
  return p / (p + (1 - p) * Math.exp(-lambda * (Math.abs(z + 1) - Math.abs(z - 1))))
}

export type MapRegime = 'normal' | 'alwaysMinus' | 'alwaysPlus'

export interface BitResult {
  regime: MapRegime
  /** ln((1 − p)/p). */
  logOdds: number
  /** Threshold z* = ln((1 − p)/p)/(2λ); only meaningful in the 'normal' regime. */
  threshold: number | null
  errMap: number
  errMid: number
  errNone: number
  posterior: number
  decision: '+1' | '−1' | 'tie'
}

export function bitCompute(p: number, lambda: number, z: number): BitResult {
  const logOdds = Math.log((1 - p) / p)
  const regime: MapRegime = logOdds >= 2 * lambda ? 'alwaysMinus' : logOdds <= -2 * lambda ? 'alwaysPlus' : 'normal'
  const errMap = regime === 'alwaysMinus' ? p : regime === 'alwaysPlus' ? 1 - p : Math.exp(-lambda) * Math.sqrt(p * (1 - p))
  const posterior = posteriorPlus(p, lambda, z)
  const decision = Math.abs(posterior - 0.5) < 5e-5 ? 'tie' : posterior > 0.5 ? '+1' : '−1'
  return { regime, logOdds, threshold: regime === 'normal' ? logOdds / (2 * lambda) : null, errMap, errMid: 0.5 * Math.exp(-lambda), errNone: Math.min(p, 1 - p), posterior, decision }
}

/* ───────────── f11-2 / i11-2: uniform unknown seen through uniform noise ───────────── */

export const F112 = { L: 8, a: 1 }
export const I112_DEFAULT = { L: 8, a: 1, x: 0.5 }

/** The model is valid only when 2a ≤ L. */
export const modelValid = (L: number, a: number) => 2 * a <= L + 1e-12

export interface Slice {
  lo: number
  hi: number
  mid: number
  /** Conditional MSE of the LMS estimate: (length)²/12. */
  mse: number
}
export function sliceAt(x: number, L: number, a: number): Slice {
  const lo = Math.max(0, x - a)
  const hi = Math.min(L, x + a)
  const len = Math.max(0, hi - lo)
  return { lo, hi, mid: (lo + hi) / 2, mse: (len * len) / 12 }
}

/** Slope of the linear LMS estimator: (L²/12)/(L²/12 + a²/3). */
export const linearSlope = (L: number, a: number) => (L * L) / 12 / ((L * L) / 12 + (a * a) / 3)
export const linearEstimate = (x: number, L: number, a: number) => L / 2 + linearSlope(L, a) * (x - L / 2)
export function linearMse(x: number, L: number, a: number): number {
  const s = sliceAt(x, L, a)
  return s.mse + (linearEstimate(x, L, a) - s.mid) ** 2
}
export const overallLms = (L: number, a: number) => (a * a * (L - a)) / (3 * L)
export const overallLinear = (L: number, a: number) => (L * L * a * a) / (3 * (L * L + 4 * a * a))
export const priorVariance = (L: number) => (L * L) / 12

/** Closes the reading x into the possible range [−a, L + a]; `moved` is true when it had to be moved. */
export function clampReading(x: number, L: number, a: number): { x: number; moved: boolean } {
  const lo = -a
  const hi = L + a
  if (x < lo) return { x: lo, moved: true }
  if (x > hi) return { x: hi, moved: true }
  return { x, moved: false }
}

/** Corner points of the parallelogram support of (X, Θ). */
export const parallelogram = (L: number, a: number): [number, number][] => [
  [-a, 0],
  [a, 0],
  [L + a, L],
  [L - a, L],
]

/* ───────────── f11-3: prior and two thermometers ───────────── */

export interface NormalSpec {
  mean: number
  sd: number
}
/** Precision-weighted combination of independent normal pieces of information about one unknown. */
export function combineNormals(parts: NormalSpec[]): { mean: number; variance: number; sd: number; weights: number[]; totalWeight: number } {
  const weights = parts.map((p) => 1 / (p.sd * p.sd))
  const total = weights.reduce((s, w) => s + w, 0)
  const mean = parts.reduce((s, p, i) => s + weights[i] * p.mean, 0) / total
  return { mean, variance: 1 / total, sd: Math.sqrt(1 / total), weights, totalWeight: total }
}
export const normalDensity = (x: number, mean: number, sd: number) => Math.exp(-0.5 * ((x - mean) / sd) ** 2) / (sd * Math.sqrt(2 * Math.PI))

export const F113 = {
  prior: { mean: 20, sd: 2 },
  t1: { mean: 23, sd: 1 },
  t2: { mean: 18, sd: 2 },
}

/* ───────────── f11-4: Romeo and Juliet ───────────── */

export const mapEstimate = (x: number) => x
/** LMS estimate (1 − x)/|ln x|; limits 1 at x → 1 and 0 at x → 0. */
export function lmsEstimate(x: number): number {
  if (x <= 0) return 0
  if (x >= 1) return 1
  return (1 - x) / Math.abs(Math.log(x))
}
export const linearRomeo = (x: number) => (6 / 7) * x + 2 / 7
/** Conditional MSE of the estimate h at observation x: h² − 2h (1 − x)/|ln x| + (1 − x²)/(2|ln x|); defined for 0 < x < 1. */
export function romeoMse(h: number, x: number): number {
  const l = Math.abs(Math.log(x))
  return h * h - (2 * h * (1 - x)) / l + (1 - x * x) / (2 * l)
}
export const F114_OVERALL = { map: 1 / 9, lms: 1 / 3 - Math.log(4 / 3), linear: 1 / 21 }
/** Conditional MSE of the linear estimator at x = 1 (limit): (8/7 − 1)² = 1/49. */
export const F114_LINEAR_AT_ONE = (1 / 7) ** 2

/** Smallest x in (0.02, 0.995) beyond which the linear MSE stays above the MAP MSE (found by bisection on the last sign change). */
export function linearOvershootStart(): number {
  const g = (x: number) => romeoMse(linearRomeo(x), x) - romeoMse(mapEstimate(x), x)
  let lo = 0.02
  let hi = 0.995
  if (g(hi) <= 0) return 1
  // walk back from 0.995 until the sign flips, then bisect
  let x = hi
  while (x > lo && g(x) > 0) x -= 0.005
  lo = x
  hi = x + 0.005
  for (let i = 0; i < 60; i++) {
    const m = (lo + hi) / 2
    if (g(m) > 0) hi = m
    else lo = m
  }
  return hi
}
