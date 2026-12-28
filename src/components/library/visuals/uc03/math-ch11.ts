/**
 * UC03 chapter 11 — pure mathematics for f11-1 … f11-5, i11-1 and i11-2 (linear regression).
 * No React: every number is unit-tested against the chapter's Python check values (ch11_verify.py).
 */
import { mulberry32 } from '../uc02/math-ch01'

export type V2 = [number, number]
export type V3 = [number, number, number]

/** Standard normal draw (Box–Muller) from a uniform generator. */
export function gauss(rng: () => number): number {
  const u1 = 1 - rng()
  const u2 = rng()
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
}

/* ───────────────────────── f11-1: best line for Y = X² + η ───────────────────────── */

export const F111_LINE = (x: number) => x - 1 / 6
export const F111_CURVE = (x: number) => x * x
/** Gap x² − x + 1/6 between the curve and the line. */
export const f111Gap = (x: number) => x * x - x + 1 / 6
export const F111_CROSS: [number, number] = [0.5 - Math.sqrt(3) / 6, 0.5 + Math.sqrt(3) / 6]
export const F111_MIN_RISK = 0.01 + 1 / 180
export const F111_SIGMA = 0.1

/** The illustrative cloud: n points X ~ U[0,1], Y = X² + η, η ~ N(0, 0.01) (fixed seed, same cloud every time). */
export function f111Cloud(n = 200, seed = 11): [number, number][] {
  const rng = mulberry32(seed)
  const pts: [number, number][] = []
  for (let i = 0; i < n; i++) {
    const x = rng()
    pts.push([x, x * x + F111_SIGMA * gauss(rng)])
  }
  return pts
}

/* ───────────────────────── least squares for a line (f11-2, i11-1) ───────────────────────── */

export interface LsFit {
  /** False when S_xx = 0 (all doses equal): the slope is not identifiable. */
  ok: boolean
  a: number
  b: number
  xbar: number
  ybar: number
  sxx: number
  sxy: number
}

export function lsFit(x: number[], y: number[]): LsFit {
  const n = x.length
  const xbar = x.reduce((s, v) => s + v, 0) / n
  const ybar = y.reduce((s, v) => s + v, 0) / n
  let sxx = 0
  let sxy = 0
  for (let i = 0; i < n; i++) {
    sxx += (x[i] - xbar) ** 2
    sxy += (x[i] - xbar) * (y[i] - ybar)
  }
  if (sxx < 1e-12) return { ok: false, a: NaN, b: NaN, xbar, ybar, sxx, sxy }
  const b = sxy / sxx
  return { ok: true, a: ybar - b * xbar, b, xbar, ybar, sxx, sxy }
}

export const rss = (x: number[], y: number[], a: number, b: number) => x.reduce((s, xi, i) => s + (y[i] - a - b * xi) ** 2, 0)
export const residuals = (x: number[], y: number[], a: number, b: number) => x.map((xi, i) => y[i] - a - b * xi)

export const F112_X = [1, 2, 3, 4, 5]
export const F112_Y = [2, 3, 5, 4, 6]

/** Penalty ‖𝕏(β̂ − t)‖² = Σ ((â − a_c) + (b̂ − b_c) x_i)²; RSS(t) = RSS_LS + penalty. */
export function penalty(x: number[], fit: LsFit, ac: number, bc: number): number {
  return x.reduce((s, xi) => s + (fit.a - ac + (fit.b - bc) * xi) ** 2, 0)
}

/** Number of points within |y_i − a_c − b_c x_i| < tol of the candidate line. */
export const pointsHit = (x: number[], y: number[], ac: number, bc: number, tol = 0.05) => x.reduce((s, xi, i) => s + (Math.abs(y[i] - ac - bc * xi) < tol ? 1 : 0), 0)

export const I111_DEFAULT = { x: F112_X, y: F112_Y, ac: 1, bc: 1 }

/** The candidate equals the least squares line to 3 decimals. */
export const candidateIsLs = (fit: LsFit, ac: number, bc: number) => fit.ok && Math.abs(fit.a - ac) < 0.0005 && Math.abs(fit.b - bc) < 0.0005

/* ───────────────────────── f11-3: projection onto col(𝕏) in R³ ───────────────────────── */

export const F113_ONE: V3 = [1, 1, 1]
export const F113_X: V3 = [-1, 0, 1]
export const F113_Y: V3 = [1, 3, 2]
export const F113_NORMAL: V3 = [1, -2, 1]
export const F113_P: number[][] = [
  [5 / 6, 2 / 6, -1 / 6],
  [2 / 6, 2 / 6, 2 / 6],
  [-1 / 6, 2 / 6, 5 / 6],
]
export const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const matVec3 = (m: number[][], v: V3): V3 => [dot3(m[0] as V3, v), dot3(m[1] as V3, v), dot3(m[2] as V3, v)]
/** Fitted vector P Y (feeds the figure: (1.5, 2, 2.5)). */
export const F113_FIT: V3 = matVec3(F113_P, F113_Y)
export const F113_RESID: V3 = [F113_Y[0] - F113_FIT[0], F113_Y[1] - F113_FIT[1], F113_Y[2] - F113_FIT[2]]
export const norm3 = (a: V3) => Math.sqrt(dot3(a, a))
/** Point s·1 + t·x of the plane. */
export const planePoint = (s: number, t: number): V3 => [s * F113_ONE[0] + t * F113_X[0], s * F113_ONE[1] + t * F113_X[1], s * F113_ONE[2] + t * F113_X[2]]

/* ───────────────────────── i11-2: variance inflation by correlated covariates ───────────────────────── */

export const Z95 = 1.959964
export const CHI2_2_95 = 5.991465
export const I112_DEFAULT = { r: 0, n: 20, sigma: 1 }
export const I112_WINDOW = 3

export interface Inflation {
  inflation: number
  gamma2: number
  sd: number
  half: number
  corr: number
  /** sd of an orthogonal design, σ/√n. */
  sdOrth: number
  /** Ellipse semi-axes along (1, 1)/√2 and (1, −1)/√2. */
  semiPlus: number
  semiMinus: number
}

export function inflation(r: number, n: number, sigma: number): Inflation {
  const gamma2 = 1 / (n * (1 - r * r))
  const sd = sigma * Math.sqrt(gamma2)
  return {
    inflation: 1 / (1 - r * r),
    gamma2,
    sd,
    half: Z95 * sd,
    corr: r === 0 ? 0 : -r,
    sdOrth: sigma / Math.sqrt(n),
    semiPlus: sigma * Math.sqrt(CHI2_2_95 / (n * (1 + r))),
    semiMinus: sigma * Math.sqrt(CHI2_2_95 / (n * (1 - r))),
  }
}

/** Closed polygon of the 95 % joint region for d = β̂₂:₃ − β₂:₃ (m points). */
export function ellipse95(r: number, n: number, sigma: number, m = 181): V2[] {
  const { semiPlus, semiMinus } = inflation(r, n, sigma)
  const s = Math.SQRT1_2
  const pts: V2[] = []
  for (let i = 0; i <= m; i++) {
    const th = (2 * Math.PI * i) / m
    const u = semiPlus * Math.cos(th)
    const v = semiMinus * Math.sin(th)
    pts.push([s * (u + v), s * (u - v)])
  }
  return pts
}

/** Quadratic form dᵀ (n/σ²)[[1, r], [r, 1]] d. */
export const quadForm = (d: V2, r: number, n: number, sigma: number) => (n / (sigma * sigma)) * (d[0] * d[0] + 2 * r * d[0] * d[1] + d[1] * d[1])

/** m draws of (β̂₂ − β₂, β̂₃ − β₃) ~ N₂(0, σ²/(n(1 − r²)) [[1, −r], [−r, 1]]). */
export function simulatePairs(r: number, n: number, sigma: number, seed: number, m = 300): V2[] {
  const rng = mulberry32(seed * 7919 + 13)
  const s = sigma / Math.sqrt(n * (1 - r * r))
  const out: V2[] = []
  for (let i = 0; i < m; i++) {
    const z1 = gauss(rng)
    const z2 = gauss(rng)
    out.push([s * z1, s * (-r * z1 + Math.sqrt(1 - r * r) * z2)])
  }
  return out
}

/* ───────────────────────── f11-4: family-wise error rate ───────────────────────── */

export const F114_ALPHA = 0.05
export const F114_KS = Array.from({ length: 20 }, (_, i) => i + 1)
export const fwerUncorrected = (k: number, a = F114_ALPHA) => 1 - (1 - a) ** k
export const fwerUnion = (k: number, a = F114_ALPHA) => Math.min(k * a, 1)
export const fwerBonferroni = (k: number, a = F114_ALPHA) => 1 - (1 - a / k) ** k

/* ───────────────────────── f11-5: F ellipse and Bonferroni rectangle ───────────────────────── */

export const F115 = {
  centre: [1.5, 0.75] as V2,
  sigma2: 7 / 12,
  fQuantile: 9.552094,
  rhs: 11.14411,
  /** Quadratic form 6(c₂ − 1.5)² + 4(c₃ − 0.75)²: coefficients along each axis. */
  a2: 6,
  a3: 4,
  semi: [1.362847, 1.66914] as V2,
  tQuantile: 4.176535,
  se: [0.311805, 0.381881] as V2,
  rect: [
    [0.197736, 2.802264],
    [-0.844941, 2.344941],
  ] as [V2, V2],
  tInterval: [0.992302, 1.215317] as V2,
  originForm: 15.75,
}

/** Boundary of the F confidence ellipse (m + 1 points). */
export function f115Ellipse(m = 181): V2[] {
  const out: V2[] = []
  for (let i = 0; i <= m; i++) {
    const th = (2 * Math.PI * i) / m
    out.push([F115.centre[0] + F115.semi[0] * Math.cos(th), F115.centre[1] + F115.semi[1] * Math.sin(th)])
  }
  return out
}

/** 6(c₂ − 1.5)² + 4(c₃ − 0.75)²: the F test rejects c iff this exceeds 2 σ̂² q₀.₀₅(F₂,₃). */
export const f115Form = (c: V2) => F115.a2 * (c[0] - F115.centre[0]) ** 2 + F115.a3 * (c[1] - F115.centre[1]) ** 2
