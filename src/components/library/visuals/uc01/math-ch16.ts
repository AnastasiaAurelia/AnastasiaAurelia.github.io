/**
 * Chapter 16 maths: closed-form 2×2 SVD (Interactive 16.3), the three-step factorization of Figure 16.2, the rank-one
 * circle of Figure 16.3 and the truncated SVD of a 32×32 image (Interactive 16.5). Pure functions, no React.
 */
import type { M2, V2 } from './linalg'

const DEG = Math.PI / 180

/* ───────────────────────── i16-1: 2×2 SVD ───────────────────────── */

export const SVD_DEFAULT = { m: [6, 2, -7, 6] as [number, number, number, number], theta: 0 }
export const SVD_PRESETS: { id: string; label: string; m: [number, number, number, number] }[] = [
  { id: 'example', label: 'Example', m: [6, 2, -7, 6] },
  { id: 'lecture29', label: 'Lecture 29', m: [4, 4, -3, 3] },
  { id: 'rank1', label: 'Rank one', m: [2, 2, 1, 1] },
  { id: 'rot90', label: 'Rotation 90°', m: [0, -1, 1, 0] },
  { id: 'shear', label: 'Shear', m: [1, 1, 0, 1] },
]

export type SvdKind = 'zero' | 'rank1' | 'equal' | 'general'

export interface Svd2Result {
  kind: SvdKind
  T: number
  det: number
  sigma: [number, number]
  /** Right singular vectors (first nonzero component positive). */
  v: [V2, V2]
  /** Left singular vectors; both [0, 0] when A = 0. */
  u: [V2, V2]
  /** Number of singular values above the numerical-zero tolerance. */
  rank: 0 | 1 | 2
}

const norm = (v: V2): number => Math.hypot(v[0], v[1])

/** Sign convention: the first component with |value| > 1e-9 is positive. */
export function signFix(v: V2): V2 {
  const lead = Math.abs(v[0]) > 1e-9 ? v[0] : Math.abs(v[1]) > 1e-9 ? v[1] : 1
  return lead < 0 ? [-v[0] || 0, -v[1] || 0] : [v[0] || 0, v[1] || 0]
}

/**
 * Closed-form SVD of A = [[a, b], [c, d]] as in the chapter: σ² from T = ‖A‖F² and D = det A, v from the
 * eigenvectors of AᵀA, u = Av/σ. σ2 is computed as |det A| / σ1 (the same number as √((T − Δ)/2), without the
 * cancellation of the subtraction).
 */
export function svd2Closed(a: number, b: number, c: number, d: number): Svd2Result {
  const T = a * a + b * b + c * c + d * d
  const det = a * d - b * c
  const disc = Math.max(0, T * T - 4 * det * det)
  const s1 = Math.sqrt((T + Math.sqrt(disc)) / 2)
  if (!(s1 > 1e-12)) return { kind: 'zero', T, det, sigma: [0, 0], v: [[1, 0], [0, 1]], u: [[0, 0], [0, 0]], rank: 0 }
  const s2 = Math.abs(det) / s1
  const p = a * a + c * c
  const q = a * b + c * d
  const r = b * b + d * d
  const equal = Math.abs(s1 - s2) <= 1e-9 * s1
  let v1: V2
  let v2: V2
  if (equal || Math.abs(q) <= 1e-12 * Math.max(1, T)) {
    ;[v1, v2] = p >= r || equal ? [[1, 0], [0, 1]] : [[0, 1], [1, 0]]
  } else {
    const lam = s1 * s1
    const e1: V2 = [q, lam - p]
    const e2: V2 = [lam - r, q]
    const e = norm(e1) >= norm(e2) ? e1 : e2
    const n = norm(e)
    v1 = signFix([e[0] / n, e[1] / n])
    v2 = signFix([-v1[1], v1[0]])
  }
  const A = (v: V2): V2 => [a * v[0] + b * v[1], c * v[0] + d * v[1]]
  const tol = 1e-9 * Math.max(1, s1)
  const rank1 = !(s2 > tol)
  const u1 = A(v1)
  const U1: V2 = [u1[0] / s1, u1[1] / s1]
  let U2: V2
  if (rank1) U2 = [U1[1], -U1[0]]
  else {
    const w = A(v2)
    U2 = [w[0] / s2, w[1] / s2]
  }
  const kind: SvdKind = rank1 ? 'rank1' : equal ? 'equal' : 'general'
  return { kind, T, det, sigma: [s1, rank1 ? 0 : s2], v: [v1, v2], u: [U1, U2], rank: rank1 ? 1 : 2 }
}

export interface Eigen2Display {
  real: boolean
  /** Real eigenvalues (larger first) or [re, re] for complex ones. */
  values: [number, number]
  /** Imaginary part (≥ 0) of a complex pair. */
  im: number
  /** |λ| for each eigenvalue. */
  abs: [number, number]
}

/** Eigenvalues λ = (a + d)/2 ± √(((a − d)/2)² + bc), as real numbers or p ± qi. */
export function eigenvaluesOf(a: number, b: number, c: number, d: number): Eigen2Display {
  const mean = (a + d) / 2
  const disc = ((a - d) / 2) ** 2 + b * c
  if (disc >= 0) {
    const s = Math.sqrt(disc)
    const l1 = mean + s
    const l2 = mean - s
    return { real: true, values: [l1, l2], im: 0, abs: [Math.abs(l1), Math.abs(l2)] }
  }
  const im = Math.sqrt(-disc)
  const m = Math.hypot(mean, im)
  return { real: false, values: [mean, mean], im, abs: [m, m] }
}

export interface Probe {
  x: V2
  Ax: V2
  norm: number
  /** ‖Ax‖ / σ1, or null when σ1 = 0. */
  ratio: number | null
}

export function probeAt(a: number, b: number, c: number, d: number, thetaDeg: number, sigma1: number): Probe {
  const x: V2 = [Math.cos(thetaDeg * DEG), Math.sin(thetaDeg * DEG)]
  const Ax: V2 = [a * x[0] + b * x[1], c * x[0] + d * x[1]]
  const n = Math.hypot(Ax[0], Ax[1])
  return { x, Ax, norm: n, ratio: sigma1 > 1e-12 ? n / sigma1 : null }
}

/** The bounds check σ2 ≤ ‖Ax‖ ≤ σ1 (1e-9 slack for rounding). */
export const probeInBounds = (norm1: number, sigma: [number, number]): boolean => norm1 >= sigma[1] - 1e-9 && norm1 <= sigma[0] + 1e-9

/** Worded state of the 2×2 SVD (edge cases of the spec); `detNote` is the extra line for det A < 0. */
export function svdStatus(r: Svd2Result): { text: string; detNote: string | null } {
  const detNote = r.rank > 0 && r.det < 0 ? 'det A < 0: one of U, V must include a reflection.' : null
  switch (r.kind) {
    case 'zero':
      return { text: 'A = 0: every vector goes to 0; singular vectors are not determined.', detNote: null }
    case 'rank1':
      return { text: 'Rank one: the circle collapses to a segment of half-length σ1. v2 spans the nullspace; u2 spans the left nullspace (its sign is arbitrary).', detNote }
    case 'equal':
      return { text: 'σ1 = σ2: A stretches every direction equally, so any orthonormal pair can serve as v1, v2.', detNote }
    default:
      return { text: 'Two distinct singular values: the image of the circle is an ellipse with semi-axes σ1u1 and σ2u2.', detNote }
  }
}

/** Points of the image ellipse A(cos t, sin t). */
export function imagePoint(a: number, b: number, c: number, d: number, t: number): V2 {
  return [a * Math.cos(t) + b * Math.sin(t), c * Math.cos(t) + d * Math.sin(t)]
}

/* ───────────────────────── f16-2: A = UΣVᵀ in three steps ───────────────────────── */

const S5 = Math.sqrt(5)
export const F162_A: M2 = [[6, 2], [-7, 6]]
export const F162_V: M2 = [[2 / S5, 1 / S5], [-1 / S5, 2 / S5]]
export const F162_SIGMA: [number, number] = [10, 5]
export const F162_U: M2 = [[1 / S5, 2 / S5], [-2 / S5, 1 / S5]]
const mv = (m: M2, v: V2): V2 => [m[0][0] * v[0] + m[0][1] * v[1], m[1][0] * v[0] + m[1][1] * v[1]]
const tr = (m: M2): M2 => [[m[0][0], m[1][0]], [m[0][1], m[1][1]]]

export interface F162Panel {
  title: string
  /** Image of v1, v2 and of the marker e1 after this stage. */
  v1: V2
  v2: V2
  marker: V2
  /** Parametric curve of the unit circle's image after this stage. */
  curve: (t: number) => V2
}

export function f162Panels(): F162Panel[] {
  const v1: V2 = [F162_V[0][0], F162_V[1][0]]
  const v2: V2 = [F162_V[0][1], F162_V[1][1]]
  const e1: V2 = [1, 0]
  const Vt = tr(F162_V)
  const S = (v: V2): V2 => [F162_SIGMA[0] * v[0], F162_SIGMA[1] * v[1]]
  const circle = (t: number): V2 => [Math.cos(t), Math.sin(t)]
  const ellipse = (t: number): V2 => S(circle(t))
  return [
    { title: 'x', v1, v2, marker: e1, curve: circle },
    { title: 'Vᵀx', v1: mv(Vt, v1), v2: mv(Vt, v2), marker: mv(Vt, e1), curve: circle },
    { title: 'ΣVᵀx', v1: S(mv(Vt, v1)), v2: S(mv(Vt, v2)), marker: S(mv(Vt, e1)), curve: ellipse },
    { title: 'Ax', v1: mv(F162_A, v1), v2: mv(F162_A, v2), marker: mv(F162_A, e1), curve: (t) => imagePoint(6, 2, -7, 6, t) },
  ]
}

/** U Σ Vᵀ multiplied out (should equal F162_A). */
export function f162Product(): M2 {
  const S: M2 = [[F162_SIGMA[0], 0], [0, F162_SIGMA[1]]]
  const US: M2 = [
    [F162_U[0][0] * S[0][0], F162_U[0][1] * S[1][1]],
    [F162_U[1][0] * S[0][0], F162_U[1][1] * S[1][1]],
  ]
  const Vt = tr(F162_V)
  return [
    [US[0][0] * Vt[0][0] + US[0][1] * Vt[1][0], US[0][0] * Vt[0][1] + US[0][1] * Vt[1][1]],
    [US[1][0] * Vt[0][0] + US[1][1] * Vt[1][0], US[1][0] * Vt[0][1] + US[1][1] * Vt[1][1]],
  ]
}

/* ───────────────────────── f16-3: rank-one circle ───────────────────────── */

export const F163_A: M2 = [[2, 2], [1, 1]]

/** Twelve sample points t = m·30° on the unit circle and their images A x = (cos t + sin t)(2, 1). */
export function f163Samples(): { t: number; x: V2; Ax: V2 }[] {
  return Array.from({ length: 12 }, (_, m) => {
    const t = m * 30
    const x: V2 = [Math.cos(t * DEG), Math.sin(t * DEG)]
    return { t, x, Ax: mv(F163_A, x) }
  })
}

/* ───────────────────────── i16-2: truncated SVD of a 32×32 image ───────────────────────── */

export const IMG_N = 32
export const IMG_K_DEFAULT = 3

/** The synthetic image of the spec: disc of radius 0.6 (value 1) and a bar (value 0.5), rows top to bottom. */
export function imageMatrix(): number[][] {
  return Array.from({ length: IMG_N }, (_, i) =>
    Array.from({ length: IMG_N }, (_, j) => {
      const x = (j - 15.5) / 16
      const y = (15.5 - i) / 16
      if (x * x + y * y <= 0.36) return 1
      if (Math.abs(y + 0.75) <= 0.1 && Math.abs(x) <= 0.8) return 0.5
      return 0
    }),
  )
}

export interface ThinSvd {
  /** Singular values, largest first; values below 1e-10·σ1 are set to exactly 0. */
  s: number[]
  /** u[i] = i-th left singular vector (length m); zero vector when s[i] = 0. */
  u: number[][]
  /** v[i] = i-th right singular vector (length n). */
  v: number[][]
}

/** One-sided (Hestenes) Jacobi SVD of an m × n matrix with m ≥ n: accurate small singular values, no eigen-squaring. */
export function svdJacobi(a: number[][]): ThinSvd {
  const m = a.length
  const n = a[0].length
  // Work on columns: cols[j] = column j of A, vcols[j] = column j of V (starts as identity).
  const cols = Array.from({ length: n }, (_, j) => Array.from({ length: m }, (_, i) => a[i][j]))
  const vcols = Array.from({ length: n }, (_, j) => Array.from({ length: n }, (_, i) => (i === j ? 1 : 0)))
  for (let sweep = 0; sweep < 60; sweep++) {
    let rotated = false
    for (let p = 0; p < n - 1; p++) {
      for (let q = p + 1; q < n; q++) {
        let alpha = 0
        let beta = 0
        let gamma = 0
        for (let i = 0; i < m; i++) {
          alpha += cols[p][i] * cols[p][i]
          beta += cols[q][i] * cols[q][i]
          gamma += cols[p][i] * cols[q][i]
        }
        if (Math.abs(gamma) <= 1e-15 * Math.sqrt(alpha * beta) || gamma === 0) continue
        rotated = true
        const zeta = (beta - alpha) / (2 * gamma)
        const t = Math.sign(zeta || 1) / (Math.abs(zeta) + Math.sqrt(1 + zeta * zeta))
        const c = 1 / Math.sqrt(1 + t * t)
        const s = c * t
        for (const set of [cols, vcols]) {
          const len = set[p].length
          for (let i = 0; i < len; i++) {
            const xp = set[p][i]
            const xq = set[q][i]
            set[p][i] = c * xp - s * xq
            set[q][i] = s * xp + c * xq
          }
        }
      }
    }
    if (!rotated) break
  }
  const sig = cols.map((col) => Math.sqrt(col.reduce((acc, x) => acc + x * x, 0)))
  const order = sig.map((_, i) => i).sort((i, j) => sig[j] - sig[i])
  const top = sig[order[0]] || 0
  const s = order.map((i) => (sig[i] > 1e-10 * top ? sig[i] : 0))
  const u = order.map((i, k) => (s[k] > 0 ? cols[i].map((x) => x / sig[i]) : cols[i].map(() => 0)))
  const v = order.map((i) => vcols[i].slice())
  return { s, u, v }
}

/** A_k = σ1u1v1ᵀ + … + σkukvkᵀ. */
export function truncate(svd: ThinSvd, k: number, m: number, n: number): number[][] {
  const out = Array.from({ length: m }, () => new Array<number>(n).fill(0))
  for (let l = 0; l < Math.min(k, svd.s.length); l++) {
    if (svd.s[l] === 0) continue
    for (let i = 0; i < m; i++) {
      const f = svd.s[l] * svd.u[l][i]
      for (let j = 0; j < n; j++) out[i][j] += f * svd.v[l][j]
    }
  }
  return out
}

export const frobenius = (a: number[][]): number => Math.sqrt(a.reduce((s, r) => s + r.reduce((t, x) => t + x * x, 0), 0))

/** Relative Frobenius error e(k) = √(σ(k+1)² + …)/‖A‖F, with the sum of squares clamped at 0. */
export function relError(s: number[], k: number, normF: number): number {
  const tail = s.slice(k).reduce((acc, x) => acc + x * x, 0)
  return Math.sqrt(Math.max(0, tail)) / normF
}

/** Storage k(m + n + 1) of the rank-k factors. */
export const storage = (k: number, m = IMG_N, n = IMG_N): number => k * (m + n + 1)

export function imageStatus(k: number, rank: number): string[] {
  const out: string[] = []
  if (k >= rank) out.push(`k ≥ rank ${rank}: the reconstruction is exact; further layers have σ = 0.`)
  if (storage(k) >= IMG_N * IMG_N) out.push('This many layers takes more storage than the image itself.')
  return out
}
