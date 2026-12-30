/** UC19 chapter 3 — pure maths for f3-1 … f3-4, i3-1 and i3-2 (CEF, population regression, OLS, slope sampling distributions). */
import { countsToBars, mulberry32, stdNormal } from './math-ch02'
import { F33_HIST } from './data-ch02-03'

/* ───────── f3-1: population regression of Worked example 3.1 ───────── */

export const F31_X = [12, 14, 16]
export const F31_P = [0.5, 0.2, 0.3]
export const F31_CEF = [2.4, 2.5, 2.9]

export interface PopRegression {
  EX: number
  EY: number
  beta: number
  alpha: number
  /** Line value at each support point and the gap CEF − line. */
  line: number[]
  gap: number[]
}
export function popRegression(x = F31_X, p = F31_P, cef = F31_CEF): PopRegression {
  const EX = x.reduce((s, v, i) => s + p[i] * v, 0)
  const EY = cef.reduce((s, v, i) => s + p[i] * v, 0)
  const varX = x.reduce((s, v, i) => s + p[i] * (v - EX) ** 2, 0)
  const cov = x.reduce((s, v, i) => s + p[i] * (v - EX) * (cef[i] - EY), 0)
  const beta = cov / varX
  const alpha = EY - beta * EX
  const line = x.map((v) => alpha + beta * v)
  return { EX, EY, beta, alpha, line, gap: cef.map((c, i) => c - line[i]) }
}

/* ───────── OLS on points (f3-2, i3-1, f3-4) ───────── */

export interface Pt {
  x: number
  y: number
}
export interface OlsFit {
  n: number
  xbar: number
  ybar: number
  sxx: number
  sxy: number
  /** null when all x are equal (Sxx = 0). */
  beta: number | null
  alpha: number | null
  ssr: number | null
  sst: number
  /** null when SST = 0 or the slope is undefined. */
  r2: number | null
  fitted: number[]
  resid: number[]
}
const EPS = 1e-12

export function ols(pts: Pt[]): OlsFit {
  const n = pts.length
  const xbar = pts.reduce((s, p) => s + p.x, 0) / n
  const ybar = pts.reduce((s, p) => s + p.y, 0) / n
  let sxx = 0
  let sxy = 0
  let sst = 0
  for (const p of pts) {
    sxx += (p.x - xbar) ** 2
    sxy += (p.x - xbar) * (p.y - ybar)
    sst += (p.y - ybar) ** 2
  }
  if (sxx < EPS) return { n, xbar, ybar, sxx, sxy, beta: null, alpha: null, ssr: null, sst, r2: null, fitted: [], resid: [] }
  const beta = sxy / sxx
  const alpha = ybar - beta * xbar
  const fitted = pts.map((p) => alpha + beta * p.x)
  const resid = pts.map((p, i) => p.y - fitted[i])
  const ssr = resid.reduce((s, e) => s + e * e, 0)
  return { n, xbar, ybar, sxx, sxy, beta, alpha, ssr, sst, r2: sst < EPS ? null : 1 - ssr / sst, fitted, resid }
}

/** Sum of squared residuals of the line y = a + b x. */
export const ssrLine = (pts: Pt[], a: number, b: number): number => pts.reduce((s, p) => s + (p.y - a - b * p.x) ** 2, 0)

export const SIX_WORKERS: Pt[] = [
  { x: 8, y: 9 },
  { x: 10, y: 12 },
  { x: 12, y: 13 },
  { x: 12, y: 15 },
  { x: 14, y: 17 },
  { x: 16, y: 18 },
]

export const I31_DEFAULT = { a: 2, b: 1 }
export const I31_MAX_POINTS = 20
export const I31_MIN_POINTS = 2

/** Standard error of the OLS slope and R² of a fit with the conventional formula (f3-4). */
export function slopeSe(pts: Pt[]): number | null {
  const f = ols(pts)
  if (f.ssr === null || f.n < 3) return null
  return Math.sqrt(f.ssr / (f.n - 2) / f.sxx)
}

/* ───────── f3-3: two designs ───────── */

export const F33_SIGMA = 2
export const F33_SST = { A: 165, B: 660 }
export const f33Sd = (design: 'A' | 'B'): number => F33_SIGMA / Math.sqrt(F33_SST[design])
export const f33Peak = (design: 'A' | 'B'): number => 1 / (Math.sqrt(2 * Math.PI) * f33Sd(design))
export const f33Bars = (design: 'A' | 'B') => countsToBars(F33_HIST[design].counts, 0, 1, 5000)

/* ───────── f3-4: wine vintages (invented data) ───────── */

export const F34_DATA: Pt[] = [
  [3, 3.51],
  [6, 3.11],
  [10, 3.65],
  [14, 4.09],
  [19, 3.66],
  [24, 4.04],
  [30, 4.55],
  [37, 4.1],
  [45, 4.98],
  [54, 4.99],
  [64, 5.94],
  [76, 5.56],
  [89, 6.12],
  [104, 6.34],
].map(([x, y]) => ({ x, y }))
export const F34_SALE_YEAR = 1986
export const F34_REF_SLOPE = 0.03

/* ───────── i3-2: slope laboratory ───────── */

export type ErrorKind = 'normal' | 'skewed' | 'heteroskedastic'
export const ERROR_LABEL: Record<ErrorKind, string> = { normal: 'Normal', skewed: 'Skewed (exponential)', heteroskedastic: 'Heteroskedastic' }
export const TRUE_INTERCEPT = 1
export const TRUE_SLOPE = 0.5

/** X design: 5.5 + k (j − 5.5), j = 1..10, each repeated n / 10 times. */
export function slopeDesign(n: number, k: number): number[] {
  const reps = Math.max(1, Math.round(n / 10))
  const out: number[] = []
  for (let j = 1; j <= 10; j++) for (let r = 0; r < reps; r++) out.push(5.5 + k * (j - 5.5))
  return out
}
export const sstX = (xs: number[]): number => {
  const m = xs.reduce((s, x) => s + x, 0) / xs.length
  return xs.reduce((s, x) => s + (x - m) ** 2, 0)
}

/** Individual error sd: sigma for homoskedastic cases; sigma |X_i| / sqrt(mean X²) when heteroskedastic. */
export function errorSds(xs: number[], sigma: number, kind: ErrorKind): number[] {
  if (kind !== 'heteroskedastic') return xs.map(() => sigma)
  const mx2 = xs.reduce((s, x) => s + x * x, 0) / xs.length
  return xs.map((x) => (mx2 > 0 ? (sigma * Math.abs(x)) / Math.sqrt(mx2) : 0))
}

export interface SlopeTheory {
  sst: number
  /** True sd of the slope estimator (null when X has no variation). */
  trueSd: number | null
  /** sigma / sqrt(SST_X): what the conventional formula targets. */
  conventional: number | null
}
export function slopeTheory(n: number, k: number, sigma: number, kind: ErrorKind): SlopeTheory {
  const xs = slopeDesign(n, k)
  const sst = sstX(xs)
  if (sst < EPS) return { sst, trueSd: null, conventional: null }
  const m = xs.reduce((s, x) => s + x, 0) / xs.length
  const sds = errorSds(xs, sigma, kind)
  const trueSd = kind === 'heteroskedastic' ? Math.sqrt(xs.reduce((s, x, i) => s + (x - m) ** 2 * sds[i] ** 2, 0)) / sst : sigma / Math.sqrt(sst)
  return { sst, trueSd, conventional: sigma / Math.sqrt(sst) }
}

export interface SlopeSim {
  betas: number[]
  meanBeta: number
  sdBeta: number
  avgSeConv: number
  avgSeRobust: number
  covConv: number
  covRobust: number
  /** One simulated sample (the first replication) for the scatter panel. */
  sample: { x: number[]; y: number[]; alpha: number; beta: number }
}

const Z = 1.96
/** r replications of the model Y = 1 + 0.5 X + e (a seeded stream). */
export function simulateSlope(n: number, k: number, sigma: number, kind: ErrorKind, r: number, seed: number): SlopeSim | null {
  const xs = slopeDesign(n, k)
  const N = xs.length
  const xm = xs.reduce((s, x) => s + x, 0) / N
  const sst = sstX(xs)
  if (sst < EPS || N < 3) return null
  const u = mulberry32(seed * 2246822519 + 314)
  const sds = errorSds(xs, sigma, kind)
  const betas: number[] = []
  let sumSeC = 0
  let sumSeR = 0
  let covC = 0
  let covR = 0
  let first: SlopeSim['sample'] | null = null
  const y = new Array<number>(N)
  for (let j = 0; j < r; j++) {
    for (let i = 0; i < N; i++) {
      const e = kind === 'skewed' ? sigma * (-Math.log(1 - u()) - 1) : sds[i] * stdNormal(u)
      y[i] = TRUE_INTERCEPT + TRUE_SLOPE * xs[i] + e
    }
    const ym = y.reduce((s, v) => s + v, 0) / N
    let sxy = 0
    for (let i = 0; i < N; i++) sxy += (xs[i] - xm) * (y[i] - ym)
    const b = sxy / sst
    const a = ym - b * xm
    let ssr = 0
    let meat = 0
    for (let i = 0; i < N; i++) {
      const eh = y[i] - a - b * xs[i]
      ssr += eh * eh
      meat += (xs[i] - xm) ** 2 * eh * eh
    }
    const seC = Math.sqrt(ssr / (N - 2) / sst)
    const seR = Math.sqrt(meat) / sst
    betas.push(b)
    sumSeC += seC
    sumSeR += seR
    if (Math.abs(b - TRUE_SLOPE) <= Z * seC) covC++
    if (Math.abs(b - TRUE_SLOPE) <= Z * seR) covR++
    if (j === 0) first = { x: xs.slice(), y: y.slice(), alpha: a, beta: b }
  }
  const meanBeta = betas.reduce((s, v) => s + v, 0) / r
  const sdBeta = r > 1 ? Math.sqrt(betas.reduce((s, v) => s + (v - meanBeta) ** 2, 0) / (r - 1)) : 0
  return { betas, meanBeta, sdBeta, avgSeConv: sumSeC / r, avgSeRobust: sumSeR / r, covConv: covC / r, covRobust: covR / r, sample: first! }
}

export const I32_DEFAULT = { kind: 'normal' as ErrorKind, n: 20, k: 1, sigma: 2, r: 2000, seed: 1 }
