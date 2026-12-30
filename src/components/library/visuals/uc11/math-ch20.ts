/**
 * UC11 chapter 20 — pure mathematics for f20-1 … f20-4, i20-1 and i20-2 (Itô and right-endpoint sums for ∫B dB, the
 * probability that a geometric Brownian motion ends below its start, Ornstein–Uhlenbeck bands, discrete delta
 * hedging, the heat equation). No React; unit-tested in uc11-ch20-math.test.ts against verification/ch20_verify.py.
 * Simulations use the library's seeded mulberry32 / Box–Muller stream: the published figures are reproducible, the
 * chapter's Python used numpy's default_rng so individual paths differ, but every stated identity and theory value holds.
 */
import { normCdf, normPdf } from '../uc02/math-ch10'
import { mulberry32, normalStream } from '../uc02/math-ch07'

export { normCdf, normPdf }

/* ───────────── Brownian paths and the Riemann sums of ∫ B dB ───────────── */

/** Brownian path on [0, T] with `steps` equal steps: B_0 = 0, B_j = B_{j−1} + √(T/steps)·Z_j (length steps + 1). */
export function brownianGrid(steps: number, T: number, seed: number): Float64Array {
  const z = normalStream(steps, seed)
  const sd = Math.sqrt(T / steps)
  const b = new Float64Array(steps + 1)
  for (let j = 1; j <= steps; j++) b[j] = b[j - 1] + sd * z[j - 1]
  return b
}

/** Subsample a fine path to n equal steps (n must divide the fine step count): b_i = B_{iT/n}. */
export function subsample(fine: Float64Array, n: number): Float64Array {
  const total = fine.length - 1
  const stride = Math.max(1, Math.round(total / n))
  const out = new Float64Array(n + 1)
  for (let i = 0; i <= n; i++) out[i] = fine[Math.min(total, i * stride)]
  return out
}

export interface Sums {
  /** Σ b_i (b_{i+1} − b_i). */
  left: number
  /** Σ b_{i+1} (b_{i+1} − b_i). */
  right: number
  /** Σ (b_{i+1} − b_i)². */
  qv: number
  /** B_T. */
  bT: number
}

export function riemannSums(b: ArrayLike<number>): Sums {
  const n = b.length - 1
  let left = 0
  let right = 0
  let qv = 0
  for (let i = 0; i < n; i++) {
    const d = b[i + 1] - b[i]
    left += b[i] * d
    right += b[i + 1] * d
    qv += d * d
  }
  return { left, right, qv, bT: b[n] }
}

/** Σ [(1 − θ) b_i + θ b_{i+1}] (b_{i+1} − b_i). */
export function thetaSum(b: ArrayLike<number>, theta: number): number {
  const n = b.length - 1
  let s = 0
  for (let i = 0; i < n; i++) s += ((1 - theta) * b[i] + theta * b[i + 1]) * (b[i + 1] - b[i])
  return s
}

/** Partial sums Σ_{i<k} (…) for k = 0 … n. */
export function runningThetaSum(b: ArrayLike<number>, theta: number): Float64Array {
  const n = b.length - 1
  const out = new Float64Array(n + 1)
  for (let i = 0; i < n; i++) out[i + 1] = out[i] + ((1 - theta) * b[i] + theta * b[i + 1]) * (b[i + 1] - b[i])
  return out
}

/* ───────────── f20-1 ───────────── */

export const F201 = { seed: 3, nMax: 4096, kMax: 12 }

export interface F201Row {
  k: number
  n: number
  left: number
  right: number
  qv: number
}
export interface F201Data {
  rows: F201Row[]
  bT: number
  half: number
  limitLeft: number
  limitRight: number
}

export function f201Data(seed = F201.seed): F201Data {
  const fine = brownianGrid(F201.nMax, 1, seed)
  const rows: F201Row[] = []
  for (let k = 1; k <= F201.kMax; k++) {
    const n = 2 ** k
    const s = riemannSums(subsample(fine, n))
    rows.push({ k, n, left: s.left, right: s.right, qv: s.qv })
  }
  const bT = fine[F201.nMax]
  const half = 0.5 * bT * bT
  return { rows, bT, half, limitLeft: half - 0.5, limitRight: half + 0.5 }
}

/* ───────────── i20-1 ───────────── */

export const I201_NMAX = 16384
export const I201_DEFAULT = { logN: 4, theta: 0, T: 1, seed: 3 }

export interface I201Result {
  n: number
  b: Float64Array
  /** Evaluation value (1 − θ) b_i + θ b_{i+1} on each subinterval. */
  evalValues: number[]
  running: Float64Array
  bT: number
  halfB2: number
  qv: number
  S: number
  residual: number
  limit: number
  theoryMean: number
  theorySdQ: number
  theoryVarIto: number
}

export function analyzeSums(fine: Float64Array, logN: number, theta: number, T: number): I201Result {
  const n = 2 ** logN
  const b = subsample(fine, n)
  const s = riemannSums(b)
  const S = thetaSum(b, theta)
  const evalValues = Array.from({ length: n }, (_, i) => (1 - theta) * b[i] + theta * b[i + 1])
  const halfB2 = 0.5 * s.bT * s.bT
  return {
    n,
    b,
    evalValues,
    running: runningThetaSum(b, theta),
    bT: s.bT,
    halfB2,
    qv: s.qv,
    S,
    residual: S - (halfB2 + (theta - 0.5) * s.qv),
    limit: halfB2 + (theta - 0.5) * T,
    theoryMean: theta * T,
    theorySdQ: T * Math.sqrt(2 / n),
    theoryVarIto: (T * T * (n - 1)) / (2 * n),
  }
}

/** Residual display: "0 (exact identity)" below 1e−10 in magnitude, else scientific. */
export const residualText = (r: number): string => (!Number.isFinite(r) ? '—' : Math.abs(r) < 1e-10 ? '0 (exact identity)' : r.toExponential(2).replace('-', '−'))

/* ───────────── f20-2: probability of ending below the start ───────────── */

export const F202 = { mu: 0.1, sigmas: [0.2, 0.4, 0.6] as const, tMin: 0.1, tMax: 50, points: 501 }

/** P(P_T < P_0) = Φ(−(μ − σ²/2)√T/σ). */
export const pLoss = (T: number, mu: number, sigma: number): number => normCdf((-(mu - (sigma * sigma) / 2) * Math.sqrt(T)) / sigma)
export const logDrift = (mu: number, sigma: number): number => mu - (sigma * sigma) / 2

/* ───────────── f20-3: Ornstein–Uhlenbeck ───────────── */

export const F203 = { alpha: 0.5, mu: 0.04, sigma: 0.02, x0: 0.06, T: 10, dt: 1 / 252, seed: 11, paths: 3 }

export const ouMean = (t: number, p = F203): number => p.mu + (p.x0 - p.mu) * Math.exp(-p.alpha * t)
export const ouSd = (t: number, p = F203): number => Math.sqrt(((p.sigma * p.sigma) / (2 * p.alpha)) * (1 - Math.exp(-2 * p.alpha * t)))
export const ouStationarySd = (p = F203): number => p.sigma / Math.sqrt(2 * p.alpha)
export const ouHalfLife = (p = F203): number => Math.log(2) / p.alpha

/** Exact OU recursion X_{i+1} = μ + (X_i − μ) e^{−αΔt} + σ √((1 − e^{−2αΔt})/(2α)) Z. Returns m + 1 values. */
export function ouPath(seed: number, p = F203): Float64Array {
  const m = Math.round(p.T / p.dt)
  const z = normalStream(m, seed)
  const a = Math.exp(-p.alpha * p.dt)
  const s = p.sigma * Math.sqrt((1 - Math.exp(-2 * p.alpha * p.dt)) / (2 * p.alpha))
  const x = new Float64Array(m + 1)
  x[0] = p.x0
  for (let i = 0; i < m; i++) x[i + 1] = p.mu + (x[i] - p.mu) * a + s * z[i]
  return x
}

/* ───────────── f20-4: the heat equation ───────────── */

export const F204 = { times: [0.01, 0.25, 1, 4] as const, xLo: -4, xHi: 6, points: 1001 }

/** u(x, t) = Φ((2 − x)/√t) − Φ(−x/√t), the solution of u_t = ½ u_xx with u(x, 0) = 1(0 < x < 2). */
export const heatU = (x: number, t: number): number => normCdf((2 - x) / Math.sqrt(t)) - normCdf(-x / Math.sqrt(t))

/** Initial block: 1 on (0, 2), ½ at the endpoints, 0 elsewhere. */
export const heatInitial = (x: number): number => (x > 0 && x < 2 ? 1 : x === 0 || x === 2 ? 0.5 : 0)

/** Trapezoid area ∫ u(x, t) dx over [lo, hi] with n points. */
export function heatArea(t: number, lo = -30, hi = 32, n = 6001): number {
  const h = (hi - lo) / (n - 1)
  let s = 0
  for (let i = 0; i < n; i++) s += (i === 0 || i === n - 1 ? 0.5 : 1) * heatU(lo + i * h, t)
  return s * h
}

/* ───────────── i20-2: discrete delta hedging of a call ───────────── */

export interface HedgeInputs {
  P0: number
  K: number
  r: number
  sigma: number
  sigmaReal: number
  mu: number
  tau: number
  N: number
  M: number
  seed: number
}
export const I202_DEFAULT: HedgeInputs = { P0: 100, K: 100, r: 0.05, sigma: 0.2, sigmaReal: 0.2, mu: 0.1, tau: 0.5, N: 126, M: 2000, seed: 1 }
export const I202_BUDGET = 4e6

export const hedgeWithinBudget = (N: number, M: number): boolean => M * N <= I202_BUDGET

function d1Of(P: number, K: number, r: number, sigma: number, rem: number): number {
  return (Math.log(P / K) + (r + (sigma * sigma) / 2) * rem) / (sigma * Math.sqrt(rem))
}

/** Black–Scholes call price, delta and gamma at (P, time to maturity). */
export function callGreeks(P: number, K: number, r: number, sigma: number, rem: number): { price: number; delta: number; gamma: number } {
  if (rem <= 0) return { price: Math.max(P - K, 0), delta: P > K ? 1 : 0, gamma: 0 }
  const sd = sigma * Math.sqrt(rem)
  const d1 = d1Of(P, K, r, sigma, rem)
  const d2 = d1 - sd
  return { price: P * normCdf(d1) - K * Math.exp(-r * rem) * normCdf(d2), delta: normCdf(d1), gamma: normPdf(d1) / (P * sd) }
}

export interface HedgePath {
  t: number[]
  /** Portfolio value minus option value at each date (0 at t = 0). */
  pnl: number[]
  /** Share holding Δ_i held after the rebalance at t_i (i = 0 … N − 1) and carried to N. */
  delta: number[]
}

export interface HedgeResult {
  inputs: HedgeInputs
  c0: number
  delta0: number
  gamma0: number
  frozenSd: number
  pnl: Float64Array
  mean: number
  sd: number
  se: number
  sdSqrtN: number
  sdPctOfC0: number
  sample: HedgePath
}

/** One hedging run: sell the call at C₀, hold Δ shares, rebalance at the N dates t_i = iτ/N, i = 0 … N − 1. */
export function simulateHedge(inp: HedgeInputs): HedgeResult {
  const { P0, K, r, sigma, sigmaReal, mu, tau, N, M, seed } = inp
  const delta = tau / N
  const growth = Math.exp(r * delta)
  const drift = (mu - (sigmaReal * sigmaReal) / 2) * delta
  const vol = sigmaReal * Math.sqrt(delta)
  const g0 = callGreeks(P0, K, r, sigma, tau)
  const rng = mulberry32(seed)
  let spare = NaN
  const normal = (): number => {
    if (!Number.isNaN(spare)) {
      const v = spare
      spare = NaN
      return v
    }
    const a = Math.max(rng(), 1e-12)
    const b = rng()
    const rad = Math.sqrt(-2 * Math.log(a))
    spare = rad * Math.sin(2 * Math.PI * b)
    return rad * Math.cos(2 * Math.PI * b)
  }
  const pnl = new Float64Array(M)
  const sample: HedgePath = { t: [0], pnl: [0], delta: [g0.delta] }
  for (let j = 0; j < M; j++) {
    let P = P0
    let held = g0.delta
    let bank = g0.price - held * P0
    for (let i = 1; i <= N; i++) {
      P *= Math.exp(drift + vol * normal())
      bank *= growth
      if (j === 0) {
        const opt = i < N ? callGreeks(P, K, r, sigma, tau - i * delta).price : Math.max(P - K, 0)
        sample.t.push(i * delta)
        sample.pnl.push(held * P + bank - opt)
      }
      if (i < N) {
        const next = normCdf(d1Of(P, K, r, sigma, tau - i * delta))
        bank -= (next - held) * P
        held = next
        if (j === 0) sample.delta.push(held)
      }
    }
    pnl[j] = held * P + bank - Math.max(P - K, 0)
  }
  let sum = 0
  for (let j = 0; j < M; j++) sum += pnl[j]
  const mean = sum / M
  let ss = 0
  for (let j = 0; j < M; j++) ss += (pnl[j] - mean) ** 2
  const sd = M > 1 ? Math.sqrt(ss / (M - 1)) : 0
  return {
    inputs: inp,
    c0: g0.price,
    delta0: g0.delta,
    gamma0: g0.gamma,
    frozenSd: (g0.gamma * P0 * P0 * sigma * sigma * tau) / Math.sqrt(2 * N),
    pnl,
    mean,
    sd,
    se: sd / Math.sqrt(M),
    sdSqrtN: sd * Math.sqrt(N),
    sdPctOfC0: g0.price > 0 ? (100 * sd) / g0.price : NaN,
    sample,
  }
}

export interface HedgeHistogram {
  lo: number
  hi: number
  counts: number[]
  degenerate: boolean
}

/** 40 bins symmetric about 0 over ±4 SD; values outside are collected in the end bins (±1 when there is no spread). */
export function hedgeHistogram(pnl: ArrayLike<number>, sd: number, bins = 40): HedgeHistogram {
  const degenerate = !(sd > 1e-9)
  const half = degenerate ? 1 : 4 * sd
  const counts = new Array<number>(bins).fill(0)
  const w = (2 * half) / bins
  for (let j = 0; j < pnl.length; j++) {
    const k = Math.floor((pnl[j] + half) / w)
    counts[Math.min(bins - 1, Math.max(0, k))]++
  }
  return { lo: -half, hi: half, counts, degenerate }
}
