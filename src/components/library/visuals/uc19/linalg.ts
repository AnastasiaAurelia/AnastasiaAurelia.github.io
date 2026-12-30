/** UC19 chapters 10–12 — small numeric helpers: seeded normal stream, least squares with a constant, 95 % ellipses. */
import { mulberry32 } from '../uc02/math-ch01'

/** Seeded standard-normal stream (Box–Muller on a mulberry32 uniform stream; the same seed gives the same numbers). */
export function gaussStream(seed: number): { normal: () => number; uniform: () => number } {
  const u = mulberry32(seed)
  let spare: number | null = null
  const normal = (): number => {
    if (spare !== null) {
      const s = spare
      spare = null
      return s
    }
    const r = Math.sqrt(-2 * Math.log(1 - u()))
    const a = 2 * Math.PI * u()
    spare = r * Math.sin(a)
    return r * Math.cos(a)
  }
  return { normal, uniform: u }
}

/** Solves the k × k system A b = r by Gaussian elimination with partial pivoting; null when (numerically) singular. */
export function solveLinear(A: number[][], r: number[]): number[] | null {
  const k = r.length
  const M = A.map((row, i) => [...row, r[i]])
  let scale = 0
  for (const row of A) for (const v of row) scale = Math.max(scale, Math.abs(v))
  if (!(scale > 0)) return null
  for (let c = 0; c < k; c++) {
    let p = c
    for (let i = c + 1; i < k; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i
    if (Math.abs(M[p][c]) < 1e-11 * scale) return null
    ;[M[c], M[p]] = [M[p], M[c]]
    for (let i = c + 1; i < k; i++) {
      const f = M[i][c] / M[c][c]
      for (let j = c; j <= k; j++) M[i][j] -= f * M[c][j]
    }
  }
  const b = new Array<number>(k).fill(0)
  for (let i = k - 1; i >= 0; i--) {
    let s = M[i][k]
    for (let j = i + 1; j < k; j++) s -= M[i][j] * b[j]
    b[i] = s / M[i][i]
  }
  return b
}

/**
 * OLS of y on a constant and the columns in `cols` (each of length n). Returns [intercept, ...slopes], or null when the
 * columns are collinear (or there are not enough observations).
 */
export function olsWithConstant(cols: ArrayLike<number>[], y: ArrayLike<number>): number[] | null {
  const n = y.length
  const k = cols.length
  if (n < k + 1) return null
  const means = cols.map((c) => {
    let s = 0
    for (let i = 0; i < n; i++) s += c[i]
    return s / n
  })
  let ym = 0
  for (let i = 0; i < n; i++) ym += y[i]
  ym /= n
  const A: number[][] = Array.from({ length: k }, () => new Array<number>(k).fill(0))
  const r = new Array<number>(k).fill(0)
  for (let a = 0; a < k; a++) {
    for (let b = a; b < k; b++) {
      let s = 0
      for (let i = 0; i < n; i++) s += (cols[a][i] - means[a]) * (cols[b][i] - means[b])
      A[a][b] = s
      A[b][a] = s
    }
    let s = 0
    for (let i = 0; i < n; i++) s += (cols[a][i] - means[a]) * (y[i] - ym)
    r[a] = s
  }
  const slopes = solveLinear(A, r)
  if (!slopes) return null
  return [ym - slopes.reduce((s, b, j) => s + b * means[j], 0), ...slopes]
}

/**
 * Points of the ellipse {p : (p − mu)' Σ⁻¹ (p − mu) = chi2} for Σ = [[a, b], [b, d]] (positive definite), parametrised
 * through the lower Cholesky factor L: p = mu + sqrt(chi2) L (cos s, sin s).
 */
export function ellipsePoints(mu: [number, number], sigma: [[number, number], [number, number]], chi2: number, n = 120): [number, number][] {
  const [[a, b], [, d]] = sigma
  const l11 = Math.sqrt(a)
  const l21 = b / l11
  const l22 = Math.sqrt(Math.max(0, d - l21 * l21))
  const k = Math.sqrt(chi2)
  return Array.from({ length: n + 1 }, (_, i) => {
    const s = (2 * Math.PI * i) / n
    return [mu[0] + k * l11 * Math.cos(s), mu[1] + k * (l21 * Math.cos(s) + l22 * Math.sin(s))] as [number, number]
  })
}

/** Empirical quantile (linear interpolation) of an unsorted array; NaN for an empty array. */
export function quantile(values: number[], p: number): number {
  if (values.length === 0) return NaN
  const s = [...values].sort((x, y) => x - y)
  const pos = (s.length - 1) * p
  const lo = Math.floor(pos)
  const hi = Math.ceil(pos)
  return s[lo] + (s[hi] - s[lo]) * (pos - lo)
}
