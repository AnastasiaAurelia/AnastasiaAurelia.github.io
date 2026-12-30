/** UC19 chapter 7 — pure maths for f7-1 … f7-3 and i7-1 (heteroskedasticity, weighted least squares). */
import { ols, type Pt } from './math-ch03'

/* ───────── f7-1 / f7-2: food spending against income, 12 households ───────── */

export const F71_DATA: Pt[] = [
  { x: 1, y: 2.2 },
  { x: 2, y: 2.9 },
  { x: 3, y: 3.4 },
  { x: 4, y: 4.4 },
  { x: 5, y: 4.2 },
  { x: 6, y: 6.1 },
  { x: 7, y: 5.3 },
  { x: 8, y: 8.0 },
  { x: 9, y: 6.2 },
  { x: 10, y: 9.9 },
  { x: 11, y: 7.1 },
  { x: 12, y: 11.4 },
]

/** Weighted least squares of y on (1, x) with weights w; returns intercept and slope. */
export function wls(pts: Pt[], w: number[]): { alpha: number; beta: number } {
  const s0 = w.reduce((s, v) => s + v, 0)
  const xw = pts.reduce((s, p, i) => s + w[i] * p.x, 0) / s0
  const yw = pts.reduce((s, p, i) => s + w[i] * p.y, 0) / s0
  const sxx = pts.reduce((s, p, i) => s + w[i] * (p.x - xw) ** 2, 0)
  const sxy = pts.reduce((s, p, i) => s + w[i] * (p.x - xw) * (p.y - yw), 0)
  const beta = sxy / sxx
  return { alpha: yw - beta * xw, beta }
}

export interface FoodFits {
  /** OLS line y = alpha + beta x. */
  olsFit: { alpha: number; beta: number }
  resid: number[]
  /** Straight-line fit of e² on x. */
  linVar: { alpha: number; beta: number }
  /** Exponential variance fit exp(a + b x): OLS of ln(e²) on x. */
  expVar: { alpha: number; beta: number }
  /** FGLS line using weights 1 / exp(a + b x). */
  fgls: { alpha: number; beta: number }
  /** x where the straight-line variance fit crosses zero. */
  zeroCrossing: number
}

export function foodFits(data: Pt[] = F71_DATA): FoodFits {
  const o = ols(data)
  const resid = o.resid
  const lin = ols(data.map((p, i) => ({ x: p.x, y: resid[i] ** 2 })))
  const lg = ols(data.map((p, i) => ({ x: p.x, y: Math.log(resid[i] ** 2) })))
  const expVar = { alpha: lg.alpha as number, beta: lg.beta as number }
  const w = data.map((p) => 1 / Math.exp(expVar.alpha + expVar.beta * p.x))
  const linVar = { alpha: lin.alpha as number, beta: lin.beta as number }
  return { olsFit: { alpha: o.alpha as number, beta: o.beta as number }, resid, linVar, expVar, fgls: wls(data, w), zeroCrossing: -linVar.alpha / linVar.beta }
}

/* ───────── f7-3: linear probability model ───────── */

export const f73P = (x: number): number => 0.1 + 0.2 * x
export const f73Var = (x: number): number => f73P(x) * (1 - f73P(x))

/* ───────── i7-1: exact SDs of the OLS slope, the usual formula and WLS ───────── */

export type SdPattern = 'rises' | 'ends'
export const I71_DEFAULT = { n: 20, gamma: 1, pattern: 'rises' as SdPattern }
export const I71_N_RANGE: [number, number] = [6, 40]

export function noiseSds(n: number, gamma: number, pattern: SdPattern): number[] {
  const xs = Array.from({ length: n }, (_, i) => i + 1)
  const mean = (n + 1) / 2
  return xs.map((x) => (pattern === 'rises' ? x ** gamma : (Math.abs(x - mean) + 1) ** gamma))
}

export interface SlopeSds {
  n: number
  sd: number[]
  /** True SD of the OLS slope. */
  trueSd: number
  /** SD the usual formula reports on average. */
  usualSd: number
  /** SD of the WLS slope with the true weights. */
  wlsSd: number
  ratio: number
  varRatio: number
}

export function slopeSds(n: number, gamma: number, pattern: SdPattern): SlopeSds {
  const sd = noiseSds(n, gamma, pattern)
  const xs = Array.from({ length: n }, (_, i) => i + 1)
  const xbar = (n + 1) / 2
  const sst = xs.reduce((s, x) => s + (x - xbar) ** 2, 0)
  // OLS: Var(b1) = sum (x - xbar)^2 sd^2 / SST^2.
  const varTrue = xs.reduce((s, x, i) => s + (x - xbar) ** 2 * sd[i] ** 2, 0) / sst ** 2
  // Usual: (sum (1 - h_ii) sd^2 / (n - 2)) / SST.
  const sigma2 = xs.reduce((s, x, i) => s + (1 - 1 / n - (x - xbar) ** 2 / sst) * sd[i] ** 2, 0) / (n - 2)
  const varUsual = sigma2 / sst
  // WLS: slope entry of (X' V^-1 X)^-1 = S0 / (S0 S2 - S1^2).
  let s0 = 0
  let s1 = 0
  let s2 = 0
  xs.forEach((x, i) => {
    const w = 1 / sd[i] ** 2
    s0 += w
    s1 += w * x
    s2 += w * x * x
  })
  const varWls = s0 / (s0 * s2 - s1 * s1)
  return { n, sd, trueSd: Math.sqrt(varTrue), usualSd: Math.sqrt(varUsual), wlsSd: Math.sqrt(varWls), ratio: Math.sqrt(varTrue / varUsual), varRatio: varTrue / varWls }
}

export type UsualVerdict = 'right' | 'small' | 'large'
export function usualVerdict(ratio: number): UsualVerdict {
  if (Math.abs(ratio - 1) < 0.005) return 'right'
  return ratio > 1 ? 'small' : 'large'
}
