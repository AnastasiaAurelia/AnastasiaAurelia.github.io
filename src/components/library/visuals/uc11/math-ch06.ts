/**
 * UC11 chapter 6 — pure mathematics for f6-1 … f6-5, i6-1 and i6-2 (least squares as projection, t and F tests,
 * the model-change F test, polynomial versus Fourier regression, ridge shrinkage). No React; unit-tested in
 * uc11-ch06-math.test.ts against the numbers of verification/ch06_verify.py.
 */
import { betaInc, tCdf, tPdf } from '../uc03/special'

export { tCdf, tPdf }

/* ───────────── small dense least squares (Householder QR) ───────────── */

export interface LstsqResult {
  beta: number[]
  rss: number
  /** 2-norm condition number of X (from the eigenvalues of XᵀX); Infinity when X is rank deficient. */
  cond: number
}

/** Least squares min ‖y − Xβ‖² by Householder QR (no explicit inverse). X is n × p with n ≥ p. */
export function lstsq(X: number[][], y: number[]): LstsqResult {
  const n = X.length
  const p = X[0].length
  const a = X.map((r) => r.slice())
  const b = y.slice()
  for (let j = 0; j < p; j++) {
    let norm = 0
    for (let i = j; i < n; i++) norm += a[i][j] * a[i][j]
    norm = Math.sqrt(norm)
    if (norm < 1e-300) continue
    const alpha = a[j][j] > 0 ? -norm : norm
    const v = new Array<number>(n).fill(0)
    for (let i = j; i < n; i++) v[i] = a[i][j]
    v[j] -= alpha
    let vv = 0
    for (let i = j; i < n; i++) vv += v[i] * v[i]
    if (vv < 1e-300) continue
    for (let c = j; c < p; c++) {
      let d = 0
      for (let i = j; i < n; i++) d += v[i] * a[i][c]
      const f = (2 * d) / vv
      for (let i = j; i < n; i++) a[i][c] -= f * v[i]
    }
    let d = 0
    for (let i = j; i < n; i++) d += v[i] * b[i]
    const f = (2 * d) / vv
    for (let i = j; i < n; i++) b[i] -= f * v[i]
  }
  const beta = new Array<number>(p).fill(0)
  for (let j = p - 1; j >= 0; j--) {
    let s = b[j]
    for (let c = j + 1; c < p; c++) s -= a[j][c] * beta[c]
    beta[j] = Math.abs(a[j][j]) < 1e-300 ? 0 : s / a[j][j]
  }
  let rss = 0
  for (let i = p; i < n; i++) rss += b[i] * b[i]
  return { beta, rss, cond: conditionNumber(X) }
}

/** √(λmax/λmin) of XᵀX by cyclic Jacobi rotations; Infinity when λmin ≤ 0. */
export function conditionNumber(X: number[][]): number {
  const p = X[0].length
  const m = Array.from({ length: p }, (_, i) => Array.from({ length: p }, (_, j) => X.reduce((s, r) => s + r[i] * r[j], 0)))
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0
    for (let i = 0; i < p; i++) for (let j = i + 1; j < p; j++) off += m[i][j] * m[i][j]
    if (off < 1e-26) break
    for (let i = 0; i < p; i++) {
      for (let j = i + 1; j < p; j++) {
        if (Math.abs(m[i][j]) < 1e-300) continue
        const theta = (m[j][j] - m[i][i]) / (2 * m[i][j])
        const t = Math.sign(theta || 1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1))
        const c = 1 / Math.sqrt(t * t + 1)
        const s = t * c
        for (let k = 0; k < p; k++) {
          const ki = m[k][i]
          const kj = m[k][j]
          m[k][i] = c * ki - s * kj
          m[k][j] = s * ki + c * kj
        }
        for (let k = 0; k < p; k++) {
          const ik = m[i][k]
          const jk = m[j][k]
          m[i][k] = c * ik - s * jk
          m[j][k] = s * ik + c * jk
        }
      }
    }
  }
  const ev = m.map((r, i) => r[i])
  const lo = Math.min(...ev)
  const hi = Math.max(...ev)
  return lo > 0 ? Math.sqrt(hi / lo) : Number.POSITIVE_INFINITY
}

/* ───────────── F and t tails ───────────── */

/** Upper tail P(F_{d1,d2} > x) via the incomplete beta. */
export const fUpper = (x: number, d1: number, d2: number): number => (x <= 0 ? 1 : betaInc(d2 / 2, d1 / 2, d2 / (d2 + d1 * x)))

/** Two-sided P-value 2 P(T_d ≥ |t|). */
export const tTwoSidedP = (t: number, d: number): number => 2 * (1 - tCdf(Math.abs(t), d))

/* ───────────── f6-1: projection of y onto the column space ───────────── */

export const F61 = {
  x1: [1, 1, 1] as [number, number, number],
  x2: [0, 1, 2] as [number, number, number],
  y: [1, 1, 4] as [number, number, number],
}
export function f61Projection() {
  const X = [0, 1, 2].map((i) => [F61.x1[i], F61.x2[i]])
  const { beta } = lstsq(X, F61.y)
  const yhat = [0, 1, 2].map((i) => beta[0] * F61.x1[i] + beta[1] * F61.x2[i]) as [number, number, number]
  const eps = [0, 1, 2].map((i) => F61.y[i] - yhat[i]) as [number, number, number]
  const dot = (u: number[], v: number[]) => u.reduce((s, x, i) => s + x * v[i], 0)
  return {
    beta,
    yhat,
    eps,
    dotX1: dot(eps, F61.x1),
    dotX2: dot(eps, F61.x2),
    yy: dot(F61.y, F61.y),
    yhatNorm2: dot(yhat, yhat),
    epsNorm2: dot(eps, eps),
  }
}

/* ───────────── f6-2: t test of Worked example 6.3 ───────────── */

export const F62 = { df: 4, crit: 2.7764, tObs: (59 / 42 - 1) / Math.sqrt(55 / 84 / 42) }
export const normalPdf = (t: number): number => Math.exp(-0.5 * t * t) / Math.sqrt(2 * Math.PI)
/** Closed form of the t₄ density (3/8)(1 + t²/4)^(−5/2). */
export const t4Pdf = (t: number): number => 0.375 * (1 + (t * t) / 4) ** -2.5

/* ───────────── f6-3: F(2, 4) ───────────── */

export const F63 = { crit: 6.9443, factor: 4.2678, change: 14.449, mean: 2 }
export const f24Pdf = (x: number): number => (x < 0 ? 0 : (1 + x / 2) ** -3)
export const f24Upper = (x: number): number => (1 + x / 2) ** -2

/* ───────────── i6-2: model change F test ───────────── */

export const I62_X = [-2, 0, 1, 3, -1, 1, 2, 4]
export const I62_Y = [-3, 0, 1, 2, -1, 2, 4, 7]
export const I62_CRIT = 6.944

export interface LineFit {
  a: number
  b: number
  rss: number
  /** false when all x are equal (Sxx = 0): the slope is not identifiable. */
  ok: boolean
  n: number
}

export function fitLine(x: number[], y: number[]): LineFit {
  const n = x.length
  const mx = x.reduce((s, v) => s + v, 0) / n
  const my = y.reduce((s, v) => s + v, 0) / n
  let sxx = 0
  let sxy = 0
  for (let i = 0; i < n; i++) {
    sxx += (x[i] - mx) ** 2
    sxy += (x[i] - mx) * (y[i] - my)
  }
  if (sxx < 1e-12) return { a: my, b: Number.NaN, rss: y.reduce((s, v) => s + (v - my) ** 2, 0), ok: false, n }
  const b = sxy / sxx
  const a = my - b * mx
  const rss = x.reduce((s, xi, i) => s + (y[i] - a - b * xi) ** 2, 0)
  return { a, b, rss: Math.max(0, rss), ok: true, n }
}

export interface ChangeTest {
  A: LineFit
  B: LineFit
  pooled: LineFit
  rss: number
  rss0: number
  dIntercept: number
  dSlope: number
  state: 'ok' | 'notIdentifiable' | 'exactFit' | 'allOnOneLine'
  /** Which period is not identifiable ('A', 'B' or 'A and B'). */
  badPeriod: string
  F: number
  p: number
  reject: boolean
  /** A period with exactly 2 points (fitted exactly). */
  twoPointPeriod: boolean
}

export function changeTest(x: number[], y: number[], nA: number): ChangeTest {
  const A = fitLine(x.slice(0, nA), y.slice(0, nA))
  const B = fitLine(x.slice(nA), y.slice(nA))
  const pooled = fitLine(x, y)
  const rss = A.rss + B.rss
  const rss0 = pooled.rss
  const tiny = 1e-10
  const base = {
    A,
    B,
    pooled,
    rss,
    rss0,
    dIntercept: B.a - A.a,
    dSlope: B.b - A.b,
    twoPointPeriod: nA === 2 || x.length - nA === 2,
  }
  if (!A.ok || !B.ok) {
    return { ...base, state: 'notIdentifiable', badPeriod: !A.ok && !B.ok ? 'A and B' : !A.ok ? 'A' : 'B', F: Number.NaN, p: Number.NaN, reject: false }
  }
  if (rss < tiny) {
    if (rss0 > tiny) return { ...base, state: 'exactFit', badPeriod: '', F: Number.POSITIVE_INFINITY, p: 0, reject: true }
    return { ...base, state: 'allOnOneLine', badPeriod: '', F: Number.NaN, p: Number.NaN, reject: false }
  }
  const df = x.length - 4
  const F = Math.max(0, (rss0 - rss) / 2 / (rss / df))
  return { ...base, state: 'ok', badPeriod: '', F, p: df === 4 ? f24Upper(F) : fUpper(F, 2, df), reject: F > I62_CRIT }
}

/* ───────────── f6-4: GE CAPM lines ───────────── */

export const F64 = {
  pooled: { alpha: -0.0005416, beta: 1.0830107 },
  A: { alpha: -0.0028814, beta: 0.7739096 },
  B: { alpha: -0.0028814 + 0.0033432, beta: 0.7739096 + 0.3537436 },
  /** x where lines A and B cross: 0.0033432 + 0.3537436 x = 0. */
  cross: -0.0033432 / 0.3537436,
}

/* ───────────── i6-1: polynomial or Fourier ───────────── */

export const I61_N = 84
export const I61_PERIOD = 7

/** s_i = 2.75 − 0.30 t/7 + 0.40 sin(2π t/7) + 0.15 cos(4π t/7) + 0.06 sin(2.7 i) + 0.04 cos(5.3 i), t = i/12. */
export function spreadSeries(): number[] {
  return Array.from({ length: I61_N }, (_, i) => {
    const t = i / 12
    return 2.75 - (0.3 * t) / 7 + 0.4 * Math.sin((2 * Math.PI * t) / 7) + 0.15 * Math.cos((4 * Math.PI * t) / 7) + 0.06 * Math.sin(2.7 * i) + 0.04 * Math.cos(5.3 * i)
  })
}

export const SERIES = spreadSeries()
export const seriesMean = (s: number[] = SERIES): number => s.reduce((a, v) => a + v, 0) / s.length
export const seriesTss = (s: number[] = SERIES): number => {
  const m = seriesMean(s)
  return s.reduce((a, v) => a + (v - m) ** 2, 0)
}

export type Basis = 'polynomial' | 'fourier'

/** Row of the design matrix at (continuous) month index i. */
export function designRow(basis: Basis, order: number, i: number): number[] {
  if (basis === 'polynomial') {
    const u = (2 * i) / (I61_N - 1) - 1
    return Array.from({ length: order + 1 }, (_, j) => u ** j)
  }
  const t = i / 12
  const row = [1]
  for (let j = 1; j <= order; j++) row.push(Math.cos((2 * Math.PI * j * t) / I61_PERIOD), Math.sin((2 * Math.PI * j * t) / I61_PERIOD))
  return row
}

export const termCount = (basis: Basis, order: number): number => (basis === 'polynomial' ? order + 1 : 2 * order + 1)

export interface BasisFit {
  basis: Basis
  order: number
  p: number
  beta: number[]
  rss: number
  r2: number
  adjR2: number
  sigma: number
  cond: number
  unstable: boolean
  residuals: number[]
  fitted: number[]
  /** F for the term(s) added last, null for the constant-only model. */
  F: number | null
  df: [number, number] | null
  pValue: number | null
}

const fitCache = new Map<string, LstsqResult>()
function rawFit(basis: Basis, order: number): LstsqResult {
  const key = `${basis}${order}`
  let f = fitCache.get(key)
  if (!f) {
    f = lstsq(
      SERIES.map((_, i) => designRow(basis, order, i)),
      SERIES,
    )
    fitCache.set(key, f)
  }
  return f
}

export function fitBasis(basis: Basis, order: number): BasisFit {
  const f = rawFit(basis, order)
  const p = termCount(basis, order)
  const tss = seriesTss()
  const dfRes = I61_N - p
  const fitted = SERIES.map((_, i) => designRow(basis, order, i).reduce((s, v, j) => s + v * f.beta[j], 0))
  const residuals = SERIES.map((v, i) => v - fitted[i])
  let F: number | null = null
  let df: [number, number] | null = null
  let pValue: number | null = null
  if (order > 0) {
    const prev = rawFit(basis, order - 1)
    const q = basis === 'polynomial' ? 1 : 2
    const num = Math.max(0, prev.rss - f.rss)
    F = f.rss > 1e-15 ? num / q / (f.rss / dfRes) : Number.POSITIVE_INFINITY
    df = [q, dfRes]
    pValue = Number.isFinite(F) ? fUpper(F, q, dfRes) : 0
  }
  return {
    basis,
    order,
    p,
    beta: f.beta,
    rss: f.rss,
    r2: 1 - f.rss / tss,
    adjR2: 1 - f.rss / dfRes / (tss / (I61_N - 1)),
    sigma: Math.sqrt(f.rss / dfRes),
    cond: f.cond,
    unstable: f.cond > 1e12,
    residuals,
    fitted,
    F,
    df,
    pValue,
  }
}

/** Fitted curve at a continuous month index. */
export const fitAt = (fit: BasisFit, i: number): number => designRow(fit.basis, fit.order, i).reduce((s, v, j) => s + v * fit.beta[j], 0)

/** AR(1) reference: regression of s_i on s_{i−1}. */
export function ar1Reference(): { slope: number; r2: number } {
  const x = SERIES.slice(0, -1)
  const y = SERIES.slice(1)
  const f = fitLine(x, y)
  const my = seriesMean(y)
  const tss = y.reduce((s, v) => s + (v - my) ** 2, 0)
  return { slope: f.b, r2: 1 - f.rss / tss }
}

/* ───────────── f6-5: ridge shrinkage ───────────── */

export const F65_SD = [1.9053417, 0.51045028, 0.3020871, 0.106400323] as const
export const F65_WEEKS = 612
export const F65_D2 = F65_SD.map((s) => F65_WEEKS * s * s)
export const ridgeFactor = (d2: number, lambda: number): number => d2 / (d2 + lambda)
