/**
 * UC11 chapter 15 — pure mathematics for i15-1, f15-1 … f15-4 and i15-2 (moving-average versus EMA volatility,
 * sampling distributions of the GBM estimates, the OHLC day, efficiency of combined estimators, the rolling-window
 * ACF). No React; unit-tested in uc11-ch15-math.test.ts.
 */
import { normPdf } from '../uc02/math-ch10'
import { normalStream } from '../uc02/math-ch07'
import { lgamma } from './math-ch14'

export const TRADING_DAYS = 252
/** Annualised volatility √(252 v) of a daily variance v. */
export const annualVol = (v: number): number => Math.sqrt(TRADING_DAYS * Math.max(0, v))

/* ───────────── i15-1: moving average versus EMA ───────────── */

export const NORMAL_DAY_VAR = 1e-4
export const DAYS = 200
export const I151_DEFAULT = { m: 21, beta: 0.94, s: -0.05, ts: 100, tStar: 110 }
export type I151Inputs = typeof I151_DEFAULT

export interface VolSeries {
  /** Daily squared returns x_1..x_200 (index t − 1). */
  x: number[]
  /** √(252 A_t) for t ≥ m, null before. Index t − 1. */
  sma: (number | null)[]
  /** √(252 E_t), index t − 1. */
  ema: number[]
}
/** r_t = ±0.01 except r_{ts} = s; A_t = mean of the last m squares (t ≥ m); E_0 = 1e-4, E_t = (1 − β) x_t + β E_{t−1}. */
export function volSeries(m: number, beta: number, s: number, ts: number): VolSeries {
  const x = Array.from({ length: DAYS }, (_, i) => (i + 1 === ts ? s * s : NORMAL_DAY_VAR))
  const sma: (number | null)[] = []
  const ema: number[] = []
  let e = NORMAL_DAY_VAR
  let run = 0
  for (let i = 0; i < DAYS; i++) {
    run += x[i]
    if (i >= m) run -= x[i - m]
    sma.push(i + 1 >= m ? annualVol(run / m) : null)
    e = (1 - beta) * x[i] + beta * e
    ema.push(annualVol(e))
  }
  return { x, sma, ema }
}
export const halfLife = (beta: number): number => Math.log(0.5) / Math.log(beta)
/** Jump of the moving average and of the EMA, in daily variance, on the shock day. */
export const shockJumps = (m: number, beta: number, s: number): { sma: number; ema: number } => ({ sma: (s * s - NORMAL_DAY_VAR) / m, ema: (1 - beta) * (s * s - NORMAL_DAY_VAR) })
export const BASELINE_VOL = annualVol(NORMAL_DAY_VAR)
/** Scientific notation with 3 significant figures and a true minus ("1.14e-4"). */
export function sci(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return '0'
  const [mant, exp] = v.toExponential(2).split('e')
  return `${mant.replace('-', '−')}e${exp.replace('+', '').replace('-', '−')}`
}

/* ───────────── f15-1: sampling distributions ───────────── */

export const F151 = { sigma2: 0.04, mu: 0.075, T: 1, ns: [4, 16, 64, 256] as const }

/** χ² density with k degrees of freedom at y (0 at y ≤ 0 for k > 2; computed in logs for large k). */
export function chi2Density(k: number, y: number): number {
  if (y <= 0) return k === 2 ? 0.5 : 0
  return Math.exp((k / 2 - 1) * Math.log(y) - y / 2 - (k / 2) * Math.LN2 - lgamma(k / 2))
}
/** Density of σ̂² for n observations over one year: (n/σ²) g_{n−1}(n x/σ²). */
export const varianceDensity = (n: number, x: number, sigma2 = F151.sigma2): number => (n / sigma2) * chi2Density(n - 1, (n * x) / sigma2)
export const varianceMean = (n: number, sigma2 = F151.sigma2): number => ((n - 1) * sigma2) / n
export const varianceSd = (n: number, sigma2 = F151.sigma2): number => (Math.sqrt(2 * (n - 1)) * sigma2) / n
export const varianceMode = (n: number, sigma2 = F151.sigma2): number => ((n - 3) * sigma2) / n
/** Density of μ̂* ~ N(μ*, σ²/T). */
export const driftDensity = (x: number, mu = F151.mu, sigma2 = F151.sigma2, T = F151.T): number => {
  const sd = Math.sqrt(sigma2 / T)
  return normPdf((x - mu) / sd) / sd
}

/* ───────────── f15-2: the OHLC day ───────────── */

export const F152 = {
  f: 0.3,
  g: 0.003992,
  H: 0.015873,
  L: -0.005013,
  C: 0.00995,
  path: [
    [0.3, 0.003992],
    [0.42, -0.005013],
    [0.55, 0.004],
    [0.71, 0.015873],
    [0.86, 0.008],
    [1, 0.00995],
  ] as [number, number][],
}
/** Normalised high u = H − O, low d = L − O and close c = C − O, measured from the open O = g. */
export const ohlcOffsets = (): { u: number; d: number; c: number } => ({ u: F152.H - F152.g, d: F152.L - F152.g, c: F152.C - F152.g })

/* ───────────── i15-2: combining two estimators ───────────── */

export const I152_DEFAULT = { eA: 1, eB: 5.2, a: 0.5 }
export const I152_PRESETS = [
  { label: 'Split the day (1, 1)', eA: 1, eB: 1 },
  { label: 'Close-to-open + Parkinson (1, 5.2)', eA: 1, eB: 5.2 },
  { label: 'Parkinson exact (1, 4.91)', eA: 1, eB: 4.91 },
  { label: 'Garman–Klass composite (1, 7.4)', eA: 1, eB: 7.4 },
]
/** Efficiency 1/(a²/e_A + (1 − a)²/e_B) of aA + (1 − a)B. */
export const efficiency = (a: number, eA: number, eB: number): number => 1 / ((a * a) / eA + ((1 - a) * (1 - a)) / eB)
/** Variance of the combination in units of σ⁴: 2(a²/e_A + (1 − a)²/e_B). */
export const combinedVariance = (a: number, eA: number, eB: number): number => 2 * ((a * a) / eA + ((1 - a) * (1 - a)) / eB)
export const bestWeight = (eA: number, eB: number): number => eA / (eA + eB)
export const bestEfficiency = (eA: number, eB: number): number => eA + eB
export const I152_WINDOW = 21

/* ───────────── f15-3: the efficiency ladder ───────────── */

export type LadderKind = 'closeOpen' | 'noJump' | 'jump'
export interface LadderRow {
  label: string
  eff: number
  kind: LadderKind
  exact?: number
}
export const LADDER: LadderRow[] = [
  { label: 'Close-to-close', eff: 1, kind: 'closeOpen' },
  { label: 'Split at the open', eff: 2, kind: 'closeOpen' },
  { label: 'Parkinson (high–low)', eff: 5.2, kind: 'noJump', exact: 4.91 },
  { label: 'Garman–Klass: close-to-open + Parkinson', eff: 6.2, kind: 'noJump' },
  { label: 'Garman–Klass best analytic / practical form', eff: 7.4, kind: 'noJump' },
  { label: 'GK.YZ (case study)', eff: 8, kind: 'jump' },
  { label: 'Garman–Klass composite with opening jump', eff: 8.4, kind: 'jump' },
]
export const daysMatched = (eff: number, window = I152_WINDOW): number => window / eff

/* ───────────── f15-4: rolling-window autocorrelations ───────────── */

export const F154 = { window: 21, maxLag: 45, length: 200000, seed: 15, bound: 1.96 / Math.sqrt(460) }
/** ρ_v(k) = max(1 − k/21, 0). */
export const rollingAcf = (k: number, n = F154.window): number => Math.max(1 - k / n, 0)
/** ACF of the daily change Δv: 1 at 0, −1/2 at the window length, 0 elsewhere. */
export const diffAcf = (k: number, n = F154.window): number => (k === 0 ? 1 : k === n ? -0.5 : 0)

/** Sample autocorrelations at lags 0..maxLag (mean-removed, divided by the lag-0 sum). */
export function sampleAcf(v: ArrayLike<number>, maxLag: number): number[] {
  const n = v.length
  let mean = 0
  for (let i = 0; i < n; i++) mean += v[i]
  mean /= n
  let c0 = 0
  for (let i = 0; i < n; i++) c0 += (v[i] - mean) ** 2
  const out: number[] = []
  for (let k = 0; k <= maxLag; k++) {
    let s = 0
    for (let i = k; i < n; i++) s += (v[i] - mean) * (v[i - k] - mean)
    out.push(s / c0)
  }
  return out
}
/** Rolling mean (window w) of x: v_t for t = w − 1 … n − 1. */
export function rollingMean(x: ArrayLike<number>, w: number): Float64Array {
  const out = new Float64Array(x.length - w + 1)
  let run = 0
  for (let i = 0; i < x.length; i++) {
    run += x[i]
    if (i >= w) run -= x[i - w]
    if (i >= w - 1) out[i - w + 1] = run / w
  }
  return out
}
export interface RollingSim {
  v: number[]
  dv: number[]
}
/** One simulated series x_t = Z_t² (seeded stream), its 21-day rolling mean and the sample ACFs of v and Δv. */
export function rollingSim(seed = F154.seed, length = F154.length): RollingSim {
  const z = normalStream(length, seed)
  const x = new Float64Array(length)
  for (let i = 0; i < length; i++) x[i] = z[i] * z[i]
  const v = rollingMean(x, F154.window)
  const dv = new Float64Array(v.length - 1)
  for (let i = 1; i < v.length; i++) dv[i - 1] = v[i] - v[i - 1]
  return { v: sampleAcf(v, F154.maxLag), dv: sampleAcf(dv, F154.maxLag) }
}
