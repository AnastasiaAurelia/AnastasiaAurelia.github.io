/**
 * Small pure linear-algebra helpers shared by UC01 chapters 13–15 (2×2 eigen/SVD, symmetric Jacobi for n×n).
 * Everything is plain numbers; callers decide how to word degenerate cases.
 */

export type V2 = [number, number]
export type M2 = [[number, number], [number, number]]

export const TOL = 1e-9
const DEG = 180 / Math.PI

/** Angle of a direction in degrees reduced to [0°, 180°) (a line has no sign); 179.999999999… wraps to 0. */
export function lineAngleDeg(v: V2): number {
  let r = (((Math.atan2(v[1], v[0]) * DEG) % 180) + 180) % 180
  if (r > 180 - 1e-9) r = 0
  return r
}

export const mul2 = (a: M2, b: M2): M2 => [
  [a[0][0] * b[0][0] + a[0][1] * b[1][0], a[0][0] * b[0][1] + a[0][1] * b[1][1]],
  [a[1][0] * b[0][0] + a[1][1] * b[1][0], a[1][0] * b[0][1] + a[1][1] * b[1][1]],
]
export const det2m = (m: M2): number => m[0][0] * m[1][1] - m[0][1] * m[1][0]
export const trace2 = (m: M2): number => m[0][0] + m[1][1]
export function inv2(m: M2): M2 | null {
  const d = det2m(m)
  if (!(Math.abs(d) >= TOL)) return null
  // "+ 0" turns a −0 entry into 0 so that nothing downstream ever displays "−0".
  return [
    [m[1][1] / d + 0, -m[0][1] / d + 0],
    [-m[1][0] / d + 0, m[0][0] / d + 0],
  ]
}

export interface Eigen2 {
  T: number
  D: number
  /** Discriminant T² − 4D, set to exactly 0 when |Δ| < 1e-9·max(1, T²). */
  disc: number
  kind: 'real' | 'repeated' | 'complex'
  /** Real eigenvalues, larger first (one entry repeated twice when repeated). Empty when complex. */
  values: number[]
  /** For complex eigenvalues: re ± im·i. */
  re: number
  im: number
}

export function eigen2(m: M2): Eigen2 {
  const T = trace2(m)
  const D = det2m(m)
  let disc = T * T - 4 * D
  if (Math.abs(disc) < TOL * Math.max(1, T * T)) disc = 0
  if (disc > 0) {
    const s = Math.sqrt(disc)
    return { T, D, disc, kind: 'real', values: [(T + s) / 2, (T - s) / 2], re: T / 2, im: 0 }
  }
  if (disc === 0) return { T, D, disc, kind: 'repeated', values: [T / 2, T / 2], re: T / 2, im: 0 }
  return { T, D, disc, kind: 'complex', values: [], re: T / 2, im: Math.sqrt(-disc) / 2 }
}

/** Eigenvector of X = [[p, q], [r, s]] for a real eigenvalue λ: (q, λ − p), else (λ − s, r); null when X = λI (every direction). */
export function eigenvector2(m: M2, lambda: number): V2 | null {
  const v1: V2 = [m[0][1], lambda - m[0][0]]
  if (Math.hypot(v1[0], v1[1]) > TOL) return v1
  const v2: V2 = [lambda - m[1][1], m[1][0]]
  if (Math.hypot(v2[0], v2[1]) > TOL) return v2
  return null
}

/** Whether X equals λI within TOL per entry. */
export const isScalarMatrix = (m: M2): boolean => Math.abs(m[0][1]) < TOL && Math.abs(m[1][0]) < TOL && Math.abs(m[0][0] - m[1][1]) < TOL

export interface Svd2 {
  /** Singular values, larger first. */
  sigma: [number, number]
  /** Directions (degrees, [0°, 180°)) of the axes of the image of the unit circle: left singular vectors. */
  axisDeg: [number, number]
  /** Left singular unit vectors. */
  u: [V2, V2]
}

/** Axes of the image ellipse of the unit circle under m. Principal axis from M Mᵀ = [[p, q], [q, r]]. */
export function svd2(m: M2): Svd2 {
  const p = m[0][0] ** 2 + m[0][1] ** 2
  const q = m[0][0] * m[1][0] + m[0][1] * m[1][1]
  const r = m[1][0] ** 2 + m[1][1] ** 2
  const th = 0.5 * Math.atan2(2 * q, p - r)
  const u1: V2 = [Math.cos(th), Math.sin(th)]
  const u2: V2 = [-Math.sin(th), Math.cos(th)]
  const s = Math.sqrt(Math.max(0, (p + r) / 2 + Math.hypot((p - r) / 2, q)))
  const t = Math.sqrt(Math.max(0, (p + r) / 2 - Math.hypot((p - r) / 2, q)))
  return { sigma: [s, t], axisDeg: [lineAngleDeg(u1), lineAngleDeg(u2)], u: [u1, u2] }
}

export interface SymEigen {
  /** Eigenvalues, largest first. */
  values: number[]
  /** vectors[k] = unit eigenvector for values[k]. */
  vectors: number[][]
}

/** Cyclic Jacobi eigenvalue iteration for a real symmetric n×n matrix. */
export function symEigen(a: number[][]): SymEigen {
  const n = a.length
  const A = a.map((r) => r.slice())
  const V: number[][] = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)))
  for (let sweep = 0; sweep < 100; sweep++) {
    let off = 0
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += A[i][j] * A[i][j]
    if (off < 1e-30) break
    for (let p = 0; p < n; p++) {
      for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p][q]) < 1e-300) continue
        const theta = (A[q][q] - A[p][p]) / (2 * A[p][q])
        const t = Math.sign(theta || 1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1))
        const c = 1 / Math.sqrt(t * t + 1)
        const s = t * c
        for (let k = 0; k < n; k++) {
          const akp = A[k][p]
          const akq = A[k][q]
          A[k][p] = c * akp - s * akq
          A[k][q] = s * akp + c * akq
        }
        for (let k = 0; k < n; k++) {
          const apk = A[p][k]
          const aqk = A[q][k]
          A[p][k] = c * apk - s * aqk
          A[q][k] = s * apk + c * aqk
        }
        for (let k = 0; k < n; k++) {
          const vkp = V[k][p]
          const vkq = V[k][q]
          V[k][p] = c * vkp - s * vkq
          V[k][q] = s * vkp + c * vkq
        }
      }
    }
  }
  const order = Array.from({ length: n }, (_, i) => i).sort((i, j) => A[j][j] - A[i][i])
  return { values: order.map((i) => A[i][i]), vectors: order.map((i) => V.map((row) => row[i])) }
}

/** Numerical rank by Gaussian elimination with partial pivoting (entries here are small integers, so a 1e-9 pivot tolerance is safe). */
export function rankOf(a: number[][]): number {
  const A = a.map((r) => r.slice())
  const rows = A.length
  const cols = A[0]?.length ?? 0
  let rank = 0
  for (let c = 0; c < cols && rank < rows; c++) {
    let p = rank
    for (let r = rank + 1; r < rows; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r
    if (Math.abs(A[p][c]) < TOL) continue
    ;[A[p], A[rank]] = [A[rank], A[p]]
    for (let r = rank + 1; r < rows; r++) {
      const f = A[r][c] / A[rank][c]
      for (let k = c; k < cols; k++) A[r][k] -= f * A[rank][k]
    }
    rank++
  }
  return rank
}

/** Determinant of an n×n matrix by Gaussian elimination with partial pivoting (small n only). */
export function detN(a: number[][]): number {
  const n = a.length
  const A = a.map((r) => r.slice())
  let d = 1
  for (let c = 0; c < n; c++) {
    let p = c
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r
    if (Math.abs(A[p][c]) < 1e-300) return 0
    if (p !== c) {
      ;[A[p], A[c]] = [A[c], A[p]]
      d = -d
    }
    d *= A[c][c]
    for (let r = c + 1; r < n; r++) {
      const f = A[r][c] / A[c][c]
      for (let k = c; k < n; k++) A[r][k] -= f * A[c][k]
    }
  }
  return d
}
