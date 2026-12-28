/**
 * UC03 chapter 6 — pure mathematics for f6-1, i6-1, f6-2, f6-3 and i6-2 (Fisher information and the asymptotic MLE).
 * No React: every number is unit-tested against the chapter's Python check values.
 */
import { normCdf, normPdf } from '../uc02/math-ch10'
import { logFact } from '../uc02/math-ch08'
import { mulberry32 } from '../uc02/math-ch01'

export { normCdf, normPdf }

/* ───────────── f6-1: KL curvature ───────────── */

export const F61_TRUE = [0.5, 0.1] as const
/** Fisher information of Bernoulli(p): 1/(p(1 − p)). */
export const fisherBernoulli = (p: number) => 1 / (p * (1 - p))
/** KL(Ber(ps), Ber(p)) in nats. */
export function klBer(ps: number, p: number): number {
  const t = (x: number, y: number) => (x === 0 ? 0 : x * Math.log(x / y))
  return t(ps, p) + t(1 - ps, 1 - p)
}
/** Quadratic approximation (I(p*)/2)(p − p*)². */
export const quadBer = (ps: number, p: number) => (fisherBernoulli(ps) / 2) * (p - ps) ** 2
export const F61_CHECKS = [
  { ps: 0.5, p: 0.6 },
  { ps: 0.5, p: 0.4 },
  { ps: 0.1, p: 0.15 },
  { ps: 0.1, p: 0.05 },
] as const

/* ───────────── i6-1: sampling distribution of the MLE ───────────── */

export type Model = 'bernoulli' | 'poisson' | 'exponential' | 'uniform'
export const MODEL_NAMES: Record<Model, string> = { bernoulli: 'Bernoulli', poisson: 'Poisson', exponential: 'Exponential', uniform: 'Uniform' }
export const R_SAMPLES = 4000
export const I61_DEFAULT = { model: 'bernoulli' as Model, param: 0.3, n: 50, seed: 1 }
export const PARAM_SPEC: Record<Model, { label: string; min: number; max: number; step: number; def: number }> = {
  bernoulli: { label: 'Success probability p', min: 0.02, max: 0.98, step: 0.01, def: 0.3 },
  poisson: { label: 'Rate λ', min: 0.2, max: 20, step: 0.1, def: 4 },
  exponential: { label: 'Rate λ', min: 0.1, max: 5, step: 0.05, def: 0.4 },
  uniform: { label: 'Upper end θ', min: 0.5, max: 10, step: 0.5, def: 1 },
}

/** Fisher information I(θ*) of the regular models (null for the uniform model). */
export function fisher(model: Model, theta: number): number | null {
  switch (model) {
    case 'bernoulli':
      return 1 / (theta * (1 - theta))
    case 'poisson':
      return 1 / theta
    case 'exponential':
      return 1 / (theta * theta)
    case 'uniform':
      return null
  }
}

const normal = (rng: () => number) => Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng())

/** Gamma(shape, 1) by Marsaglia–Tsang (shape ≥ 1). */
export function gammaSample(shape: number, rng: () => number): number {
  const d = shape - 1 / 3
  const c = 1 / Math.sqrt(9 * d)
  for (;;) {
    let x: number
    let v: number
    do {
      x = normal(rng)
      v = 1 + c * x
    } while (v <= 0)
    v = v * v * v
    const u = rng()
    if (u < 1 - 0.0331 * x ** 4 || Math.log(u) < 0.5 * x * x + d * (1 - v + Math.log(v))) return d * v
  }
}

/** Cumulative distribution of Binomial(n, p) as an array over k = 0..n (log-space pmf). */
function binomialCdf(n: number, p: number): Float64Array {
  const out = new Float64Array(n + 1)
  const lp = Math.log(p)
  const lq = Math.log(1 - p)
  const lf = logFact(n)
  let s = 0
  for (let k = 0; k <= n; k++) {
    s += Math.exp(lf - logFact(k) - logFact(n - k) + k * lp + (n - k) * lq)
    out[k] = s
  }
  out[n] = 1
  return out
}

/** Cumulative distribution of Poisson(mu) over [lo, hi] covering all but < 1e-15 of the mass. */
function poissonCdfWindow(mu: number): { lo: number; cdf: Float64Array } {
  const half = 9 * Math.sqrt(mu) + 20
  const lo = Math.max(0, Math.floor(mu - half))
  const hi = Math.ceil(mu + half)
  const cdf = new Float64Array(hi - lo + 1)
  let s = 0
  for (let k = lo; k <= hi; k++) {
    s += Math.exp(-mu + k * Math.log(mu) - logFact(k))
    cdf[k - lo] = s
  }
  return { lo, cdf }
}

function invert(cdf: Float64Array, u: number): number {
  let a = 0
  let b = cdf.length - 1
  while (a < b) {
    const m = (a + b) >> 1
    if (cdf[m] >= u) b = m
    else a = m + 1
  }
  return a
}

export interface Simulation {
  model: Model
  theta: number
  n: number
  /** MLE of every replication. */
  hat: Float64Array
  /** Rescaled errors sqrt(n)(hat − θ*). */
  err: Float64Array
}

/** R seeded replications of the MLE (spec: Binomial/n, Poisson(nλ)/n, n/Gamma(n, λ), θ U^(1/n)). */
export function simulate(model: Model, theta: number, n: number, seed: number, R = R_SAMPLES): Simulation {
  const rng = mulberry32(seed * 2654435761 + 977)
  const hat = new Float64Array(R)
  if (model === 'bernoulli') {
    const cdf = binomialCdf(n, theta)
    for (let r = 0; r < R; r++) hat[r] = invert(cdf, rng()) / n
  } else if (model === 'poisson') {
    const { lo, cdf } = poissonCdfWindow(n * theta)
    for (let r = 0; r < R; r++) hat[r] = (lo + invert(cdf, rng())) / n
  } else if (model === 'exponential') {
    for (let r = 0; r < R; r++) hat[r] = (n * theta) / gammaSample(n, rng)
  } else {
    for (let r = 0; r < R; r++) hat[r] = theta * rng() ** (1 / n)
  }
  const err = new Float64Array(R)
  const s = Math.sqrt(n)
  for (let r = 0; r < R; r++) err[r] = s * (hat[r] - theta)
  return { model, theta, n, hat, err }
}

/** Half-width 1.96/sqrt(n I(θ̂)) of the plug-in interval; 0 when I(θ̂) is infinite. */
export function plugInHalf(model: Model, hat: number, n: number): number {
  switch (model) {
    case 'bernoulli':
      return 1.96 * Math.sqrt((hat * (1 - hat)) / n)
    case 'poisson':
      return 1.96 * Math.sqrt(hat / n)
    case 'exponential':
      return (1.96 * hat) / Math.sqrt(n)
    case 'uniform':
      return NaN
  }
}

export interface Summary {
  predictedVar: number | null
  predictedSd: number | null
  empiricalVar: number
  ratio: number | null
  coverage: number | null
  degenerate: number
  /** n times the empirical variance of θ̂ (the uniform model's extra readout) and its exact value. */
  nVarEmpirical: number
  nVarExact: number | null
}

export function summarise(sim: Simulation): Summary {
  const { model, theta, n, hat, err } = sim
  const R = err.length
  let m = 0
  for (let r = 0; r < R; r++) m += err[r]
  m /= R
  let v = 0
  for (let r = 0; r < R; r++) v += (err[r] - m) ** 2
  v /= R
  const I = fisher(model, theta)
  let cover = 0
  let degenerate = 0
  if (I !== null) {
    for (let r = 0; r < R; r++) {
      const half = plugInHalf(model, hat[r], n)
      const isDeg = !(half > 0)
      if (isDeg) degenerate++
      if (Math.abs(hat[r] - theta) <= half && !isDeg) cover++
    }
  }
  const predictedVar = I === null ? null : 1 / I
  return {
    predictedVar,
    predictedSd: predictedVar === null ? null : Math.sqrt(predictedVar / n),
    empiricalVar: v,
    ratio: predictedVar === null ? null : v / predictedVar,
    coverage: I === null ? null : cover / R,
    degenerate,
    nVarEmpirical: v,
    nVarExact: model === 'uniform' ? uniformNVar(n, theta) : null,
  }
}

/** n · Var(max) = θ² n² / ((n + 1)² (n + 2)) for the uniform model. */
export const uniformNVar = (n: number, theta: number) => (theta * theta * n * n) / ((n + 1) ** 2 * (n + 2))

export interface Hist {
  /** Bin centres. */
  x: number[]
  /** Density heights (count / (R · width)). */
  h: number[]
  width: number
}

/** Plot window of the histogram and overlay. */
export function errRange(model: Model, theta: number, n: number): [number, number] {
  const I = fisher(model, theta)
  if (I === null) return [(-5 * theta) / Math.sqrt(n), (0.5 * theta) / Math.sqrt(n)]
  const s = Math.sqrt(1 / I)
  return [-4 * s, 4 * s]
}

/**
 * Density histogram of the rescaled errors. Regular models: bin width 0.1 sqrt(1/I); for the lattice models
 * (Bernoulli, Poisson) every bin holds a whole number of lattice points (spacing 1/sqrt(n)), so no bin catches a
 * different number of lattice points than its neighbours. Uniform: width θ/(4 sqrt(n)).
 */
export function histogram(sim: Simulation): Hist {
  const { model, theta, n, err } = sim
  const R = err.length
  const [lo, hi] = errRange(model, theta, n)
  const I = fisher(model, theta)
  const counts = new Map<number, number>()
  let width: number
  let centreOf: (j: number) => number
  let binOf: (e: number) => number
  if (model === 'bernoulli' || model === 'poisson') {
    const spacing = 1 / Math.sqrt(n)
    const w0 = 0.1 * Math.sqrt(1 / (I as number))
    const m = Math.max(1, Math.round(w0 / spacing))
    const off = -Math.sqrt(n) * theta
    width = m * spacing
    binOf = (e) => Math.floor(Math.round((e - off) / spacing) / m)
    centreOf = (j) => off + (j * m + (m - 1) / 2) * spacing
  } else {
    width = I === null ? theta / (4 * Math.sqrt(n)) : 0.1 * Math.sqrt(1 / I)
    binOf = (e) => Math.floor(e / width + 0.5)
    centreOf = (j) => j * width
  }
  for (let r = 0; r < R; r++) {
    const j = binOf(err[r])
    const c = centreOf(j)
    if (c + width / 2 < lo || c - width / 2 > hi) continue
    counts.set(j, (counts.get(j) ?? 0) + 1)
  }
  const keys = [...counts.keys()].sort((a, b) => a - b)
  return { x: keys.map(centreOf), h: keys.map((j) => (counts.get(j) as number) / (R * width)), width }
}

/* ───────────── f6-2: four limit laws ───────────── */

export const F62_P = 0.3
export const f62Regular = (x: number) => normPdf(x / Math.sqrt(0.21)) / Math.sqrt(0.21)
export const f62Support = (t: number) => (t < 0 ? 0 : Math.exp(-t))
export const f62Boundary = (x: number) => (x > 0 ? normPdf(x) : 0)
export const f62Cubic = (w: number) => 3 * w * w * normPdf(w ** 3)
export const F62_CUBIC_PEAK_AT = (2 / 3) ** (1 / 6)
export const F62_BOUNDARY_MEAN = normPdf(0)
export const F62_BOUNDARY_VAR = 0.5 - normPdf(0) ** 2

/* ───────────── f6-3: log-odds interval ───────────── */

export const F63 = { n: 400, phat: 0.3 } as const
export const logit = (p: number) => Math.log(p / (1 - p))
export const invLogit = (a: number) => 1 / (1 + Math.exp(-a))

export function f63Intervals(n = F63.n, phat = F63.phat) {
  const a = logit(phat)
  const se = 1 / Math.sqrt(n * phat * (1 - phat))
  const aLo = a - 1.96 * se
  const aHi = a + 1.96 * se
  const half = 1.96 * Math.sqrt((phat * (1 - phat)) / n)
  return { a, se, aLo, aHi, pLo: invLogit(aLo), pHi: invLogit(aHi), directLo: phat - half, directHi: phat + half }
}

/* ───────────── i6-2: information kept by a yes/no answer ───────────── */

export const I62_DEFAULT = { lambda: 1, u: 1 } as const
/** u* solves u = 2(1 − e^(−u)). */
export const U_STAR = (() => {
  let u = 1.6
  for (let i = 0; i < 60; i++) u = 2 * (1 - Math.exp(-u))
  return u
})()
export const U_RANGE: [number, number] = [0.01, 8]
/** Efficiency E(u) = u² / (e^u − 1); expm1 avoids cancellation for small u. */
export const efficiency = (u: number) => (u * u) / Math.expm1(u)
export const E_STAR = efficiency(U_STAR)
/** Asymptotic variance of the censored MLE in units of λ²: (e^u − 1)/u². */
export const varianceRatio = (u: number) => Math.expm1(u) / (u * u)

export interface Info {
  u: number
  p: number
  iY: number
  iX: number
  eff: number
  v: number
  zStar: number
  effStar: number
  per100: number
}

export function info(lambda: number, u: number): Info {
  const z = u / lambda
  const eff = efficiency(u)
  return {
    u,
    p: Math.exp(-u),
    iY: 1 / (lambda * lambda),
    iX: (z * z) / Math.expm1(u),
    eff,
    v: Math.expm1(u) / (z * z),
    zStar: U_STAR / lambda,
    effStar: E_STAR,
    per100: 100 * eff,
  }
}

/** Efficiency as text: 4 decimals, "< 1e-9" when below 1e-9. */
export const fmtEff = (e: number) => (!Number.isFinite(e) ? '—' : e < 1e-9 ? '< 1e-9' : e.toFixed(4))
