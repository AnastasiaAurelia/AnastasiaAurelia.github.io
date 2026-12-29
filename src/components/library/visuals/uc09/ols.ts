/**
 * Ordinary least squares by the normal equations X'X b = X'y, shared by UC09 chapters 5 and 6.
 * Columns are equilibrated (divided by their largest absolute value) before inverting, so a design with an
 * intercept next to a column of size 1e5 (advertising dollars) is still solved to full double precision.
 */

/** Inverse of a square matrix by Gauss–Jordan with partial pivoting; null when singular. */
export function invert(m: number[][]): number[][] | null {
  const n = m.length
  const a = m.map((row, i) => [...row, ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))])
  for (let c = 0; c < n; c++) {
    let p = c
    for (let r = c + 1; r < n; r++) if (Math.abs(a[r][c]) > Math.abs(a[p][c])) p = r
    if (Math.abs(a[p][c]) < 1e-13) return null
    ;[a[c], a[p]] = [a[p], a[c]]
    const d = a[c][c]
    for (let j = 0; j < 2 * n; j++) a[c][j] /= d
    for (let r = 0; r < n; r++) {
      if (r === c) continue
      const f = a[r][c]
      if (f !== 0) for (let j = 0; j < 2 * n; j++) a[r][j] -= f * a[c][j]
    }
  }
  return a.map((row) => row.slice(n))
}

export interface OlsResult {
  /** Coefficients, in the column order of X. */
  b: number[]
  /** (X'X)^-1. */
  inv: number[][]
  /** Residuals y − X b. */
  resid: number[]
  fitted: number[]
  sse: number
  sst: number
  n: number
  /** Number of columns of X (including the intercept). */
  p: number
  df: number
  /** Residual standard error sqrt(SSE / df); NaN when df ≤ 0. */
  s: number
  r2: number
  adjR2: number
  /** Standard errors s sqrt(inv_jj). */
  se: number[]
}

/** Fit y on the columns of X (rows = observations). Returns null if X'X is singular. */
export function ols(X: number[][], y: number[]): OlsResult | null {
  const n = X.length
  const p = X[0].length
  const scale = Array.from({ length: p }, (_, j) => Math.max(1e-300, ...X.map((r) => Math.abs(r[j]))))
  const Z = X.map((r) => r.map((v, j) => v / scale[j]))
  const G = Array.from({ length: p }, (_, i) => Array.from({ length: p }, (_, j) => Z.reduce((s, r) => s + r[i] * r[j], 0)))
  const Ginv = invert(G)
  if (!Ginv) return null
  const zy = Array.from({ length: p }, (_, j) => Z.reduce((s, r, i) => s + r[j] * y[i], 0))
  const g = Ginv.map((row) => row.reduce((s, v, j) => s + v * zy[j], 0))
  const b = g.map((v, j) => v / scale[j])
  const inv = Ginv.map((row, i) => row.map((v, j) => v / (scale[i] * scale[j])))
  const fitted = X.map((r) => r.reduce((s, v, j) => s + v * b[j], 0))
  const resid = y.map((v, i) => v - fitted[i])
  const sse = resid.reduce((s, e) => s + e * e, 0)
  const ybar = y.reduce((s, v) => s + v, 0) / n
  const sst = y.reduce((s, v) => s + (v - ybar) ** 2, 0)
  const df = n - p
  const s = df > 0 ? Math.sqrt(sse / df) : NaN
  const r2 = sst > 0 ? 1 - sse / sst : NaN
  const adjR2 = df > 0 && sst > 0 ? 1 - sse / df / (sst / (n - 1)) : NaN
  const se = inv.map((row, j) => s * Math.sqrt(Math.max(0, row[j])))
  return { b, inv, resid, fitted, sse, sst, n, p, df, s, r2, adjR2, se }
}

/** Quadratic form x' M x. */
export function quad(x: number[], M: number[][]): number {
  let t = 0
  for (let i = 0; i < x.length; i++) for (let j = 0; j < x.length; j++) t += x[i] * M[i][j] * x[j]
  return t
}
