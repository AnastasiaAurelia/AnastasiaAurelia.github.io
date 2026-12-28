/**
 * UC03 chapter 9 — pure mathematics for f9-1 … f9-4, i9-1 and i9-2 (classical parametric tests).
 * No React: every number is unit-tested against the chapter's Python check values.
 */
import { normCdf, normPdf, normSf } from '../uc02/math-ch10'
import { chi2Pdf, chi2Upper, tPdf, tTwoSided, tUpper } from './special'

export { normCdf, normPdf, normSf }

/* ───────────── f9-1: chi-square densities ───────────── */

export const F91_DS = [1, 2, 3, 5, 10] as const
export const F91_X_MAX = 25
export const F91_Y_MAX = 0.5
/** 95 % critical values q_0.05(χ²_d). */
export const chi2Crit = (d: number) => chi2Upper(0.05, d)

/* ───────────── f9-2: Cochran's theorem in R³ ───────────── */

export type V3 = [number, number, number]
export const F92_Z: V3 = [1, 4, 7]
export const sumVec = (v: V3) => (v[0] + v[1] + v[2]) / 3
export const F92_MEAN = sumVec(F92_Z)
export const F92_PROJ: V3 = [F92_MEAN, F92_MEAN, F92_MEAN]
export const F92_RESID: V3 = [F92_Z[0] - F92_MEAN, F92_Z[1] - F92_MEAN, F92_Z[2] - F92_MEAN]
export const F92_U2: V3 = [1 / Math.SQRT2, -1 / Math.SQRT2, 0]
export const F92_U3: V3 = [1 / Math.sqrt(6), 1 / Math.sqrt(6), -2 / Math.sqrt(6)]
export const F92_HALF = 5
export const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
export const normSq3 = (a: V3) => dot3(a, a)
/** Helmert coordinates w_i = ⟨z, u_i⟩ with u1 = (1, 1, 1)/√3. */
export const helmert = (z: V3): V3 => [dot3(z, [1 / Math.sqrt(3), 1 / Math.sqrt(3), 1 / Math.sqrt(3)]), dot3(z, F92_U2), dot3(z, F92_U3)]
/** Point u u2 + v u3 of the plane x1 + x2 + x3 = 0. */
export const planePoint = (u: number, v: number): V3 => [u * F92_U2[0] + v * F92_U3[0], u * F92_U2[1] + v * F92_U3[1], u * F92_U2[2] + v * F92_U3[2]]

/* ───────────── i9-1: Student t against the Gaussian ───────────── */

export const ALPHAS9 = [0.1, 0.05, 0.01] as const
export const I91_DEFAULT = { d: 7, alpha: 0.05 }
export const I91_X: [number, number] = [-6, 6]
export const I91_Y: [number, number] = [0, 0.42]

export interface TCompare {
  qt: number
  qz: number
  /** True level of the test that uses the Gaussian cut-off: P(|t_d| > q_z). */
  naive: number
  /** naive / alpha. */
  ratio: number
  /** Variance d/(d − 2); null for d ≤ 2 (infinite). */
  variance: number | null
}
export function compareT(d: number, alpha: number): TCompare {
  const qz = gaussUpper(alpha)
  return { qt: tUpper(alpha, d), qz, naive: tTwoSided(qz, d), ratio: tTwoSided(qz, d) / alpha, variance: d > 2 ? d / (d - 2) : null }
}
/** (1 − α/2)-quantile of N(0, 1), by bisection on Φ (kept independent of any table). */
export function gaussUpper(alpha: number): number {
  let lo = 0
  let hi = 10
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2
    if (2 * normSf(mid) > alpha) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}
export { tPdf }

/* ───────────── f9-3: Wald acceptance region ───────────── */

export const F93_N = 50
export const F93_HAT: [number, number] = [1.2, 0.9]
export const F93_I: [[number, number], [number, number]] = [
  [2, 0.9],
  [0.9, 1],
]
export const F93_Q = chi2Upper(0.05, 2)
export const F93_CIRCLE = 0.4
export const F93_P1: [number, number] = [1.46, 1.05]
export const F93_P2: [number, number] = [1.4, 0.55]

/** Eigen decomposition of a symmetric 2 × 2 matrix: eigenvalues (largest first) and unit eigenvectors (first component ≥ 0). */
export function eigenSym2(m: [[number, number], [number, number]]): { values: [number, number]; vectors: [[number, number], [number, number]] } {
  const a = m[0][0]
  const b = m[0][1]
  const c = m[1][1]
  const mean = (a + c) / 2
  const r = Math.hypot((a - c) / 2, b)
  const l1 = mean + r
  const l2 = mean - r
  const theta = 0.5 * Math.atan2(2 * b, a - c)
  const v1: [number, number] = [Math.cos(theta), Math.sin(theta)]
  const v2: [number, number] = [-Math.sin(theta), Math.cos(theta)]
  if (v2[0] < 0) {
    v2[0] = -v2[0]
    v2[1] = -v2[1]
  }
  return { values: [l1, l2], vectors: [v1, v2] }
}
/** Wald statistic n (θ̂ − θ₀)ᵀ I (θ̂ − θ₀). */
export function waldStat(p: [number, number], n = F93_N, hat = F93_HAT, info = F93_I): number {
  const d0 = hat[0] - p[0]
  const d1 = hat[1] - p[1]
  return n * (d0 * (info[0][0] * d0 + info[0][1] * d1) + d1 * (info[1][0] * d0 + info[1][1] * d1))
}
export const euclid = (p: [number, number], hat = F93_HAT) => Math.hypot(p[0] - hat[0], p[1] - hat[1])

export interface WaldEllipse {
  values: [number, number]
  vectors: [[number, number], [number, number]]
  /** Semi-axes √(q/(n λ_i)). */
  semi: [number, number]
}
export function waldEllipse(): WaldEllipse {
  const e = eigenSym2(F93_I)
  return { ...e, semi: [Math.sqrt(F93_Q / (F93_N * e.values[0])), Math.sqrt(F93_Q / (F93_N * e.values[1]))] }
}
/** Boundary of the acceptance region (n + 1 points, closed). */
export function waldBoundary(n = 240): [number, number][] {
  const e = waldEllipse()
  const out: [number, number][] = []
  for (let i = 0; i <= n; i++) {
    const t = (2 * Math.PI * i) / n
    const u = e.semi[0] * Math.cos(t)
    const v = e.semi[1] * Math.sin(t)
    out.push([F93_HAT[0] + u * e.vectors[0][0] + v * e.vectors[1][0], F93_HAT[1] + u * e.vectors[0][1] + v * e.vectors[1][1]])
  }
  return out
}
export function circlePoints(r: number, centre = F93_HAT, n = 120): [number, number][] {
  return Array.from({ length: n + 1 }, (_, i) => [centre[0] + r * Math.cos((2 * Math.PI * i) / n), centre[1] + r * Math.sin((2 * Math.PI * i) / n)] as [number, number])
}

/* ───────────── f9-4: true level of the chi-square-calibrated tests ───────────── */

export const F94_NS: number[] = Array.from({ length: 98 }, (_, i) => i + 3)
export const F94_CHECK_NS = [3, 4, 5, 10, 20, 30, 50, 100] as const
const Q1 = chi2Upper(0.05, 1)
/** |T| threshold of the chi-square-calibrated likelihood ratio test: √((n − 1)(e^{q/n} − 1)). */
export const lrtThreshold = (n: number) => Math.sqrt((n - 1) * Math.expm1(Q1 / n))
/** |T| threshold of the chi-square-calibrated Wald test: √(q (n − 1)/n). */
export const waldThreshold = (n: number) => Math.sqrt((Q1 * (n - 1)) / n)
/** True level 2 P(t_{n−1} > threshold). */
export const lrtLevel = (n: number) => tTwoSided(lrtThreshold(n), n - 1)
export const waldLevel = (n: number) => tTwoSided(waldThreshold(n), n - 1)

/* ───────────── i9-2: likelihood ratio against Wald for a coin ───────────── */

export const I92_DEFAULT = { n: 50, k: 32, p0: 0.5 }
export const P_RANGE: [number, number] = [0.01, 0.99]
const xlogy = (x: number, y: number) => (x === 0 ? 0 : x * Math.log(y))
/** Per-observation log-likelihood l(p) = p̂ log p + (1 − p̂) log(1 − p) (0 log 0 = 0). */
export const logLik = (hat: number, p: number) => xlogy(hat, p) + xlogy(1 - hat, 1 - p)
/** Parabola Q(p) = l(p̂) − (p − p̂)²/(2 p̂ (1 − p̂)); null when p̂ is 0 or 1. */
export function parabola(hat: number, p: number): number | null {
  if (!(hat > 0 && hat < 1)) return null
  return logLik(hat, hat) - (p - hat) ** 2 / (2 * hat * (1 - hat))
}
export const pChi2One = (t: number) => 2 * normSf(Math.sqrt(Math.max(0, t)))

export interface CoinTests {
  hat: number
  lMax: number
  lNull: number
  qNull: number | null
  tLR: number
  tW: number | null
  tS: number
  pLR: number
  pW: number | null
  pS: number
}
export function coinTests(n: number, k: number, p0: number): CoinTests {
  const hat = k / n
  const lMax = logLik(hat, hat)
  const lNull = logLik(hat, p0)
  const tLR = 2 * n * (lMax - lNull)
  const interior = hat > 0 && hat < 1
  const tW = interior ? (n * (hat - p0) ** 2) / (hat * (1 - hat)) : null
  const tS = (n * (hat - p0) ** 2) / (p0 * (1 - p0))
  return { hat, lMax, lNull, qNull: parabola(hat, p0), tLR, tW, tS, pLR: pChi2One(tLR), pW: tW === null ? null : pChi2One(tW), pS: pChi2One(tS) }
}
/** "< 0.001" for p-values below 0.0005, otherwise three decimals. */
export const fmtP3 = (p: number | null) => (p === null || !Number.isFinite(p) ? '—' : p < 0.0005 ? '< 0.001' : p.toFixed(3))
/** "p = 0.046" or "p < 0.001". */
export const pText = (p: number | null) => (p === null || !Number.isFinite(p) ? 'p —' : p < 0.0005 ? 'p < 0.001' : `p = ${p.toFixed(3)}`)
export const decision = (p: number | null) => (p === null ? '-' : p < 0.05 ? 'reject' : 'do not reject')

export { chi2Pdf }
