/**
 * UC08 chapter 12 (conjugate gradients, truncated Newton, sketching, sparse linear algebra): pure maths and the
 * tabulated experiment data behind f12-1 … f12-5 and i12-1. The two NumPy-seeded experiments (f12-2, f12-3, f12-4)
 * are reproduced by verification/ch12_verify.py; their printed series are stored here verbatim (the browser does
 * not re-run NumPy's generators). Parity tests: uc08-ch12-math.test.ts.
 */
import type { Pt } from './math-shared'

/* ───────────── f12-1: CG against exact-line-search gradient descent on ½xᵀdiag(1, 10)x ───────────── */

export const F121_START: Pt = [10, 1]
export const F121_LEVELS = [2, 10, 30, 55]

const qf = (x: Pt): number => 0.5 * (x[0] * x[0] + 10 * x[1] * x[1])

export const F121_ALPHAS = [2 / 11, 11 / 20] as const
export const F121_BETA0 = 81 / 121

/** CG on q(x) = ½xᵀHx, H = diag(1, 10), from (10, 1): the path x₀, x₁, x₂ (b = 0, residual r = −Hx). */
export function cgPath2(): { path: Pt[]; alphas: number[]; betas: number[] } {
  const H = [1, 10]
  let x: Pt = [10, 1]
  let r: Pt = [-H[0] * x[0], -H[1] * x[1]]
  let p: Pt = [r[0], r[1]]
  const path: Pt[] = [x]
  const alphas: number[] = []
  const betas: number[] = []
  for (let k = 0; k < 2; k++) {
    const rr = r[0] * r[0] + r[1] * r[1]
    const Hp: Pt = [H[0] * p[0], H[1] * p[1]]
    const pHp = p[0] * Hp[0] + p[1] * Hp[1]
    const a = rr / pHp
    x = [x[0] + a * p[0], x[1] + a * p[1]]
    const rn: Pt = [r[0] - a * Hp[0], r[1] - a * Hp[1]]
    const beta = (rn[0] * rn[0] + rn[1] * rn[1]) / rr
    alphas.push(a)
    betas.push(beta)
    p = [rn[0] + beta * p[0], rn[1] + beta * p[1]]
    r = rn
    path.push(x)
  }
  return { path, alphas, betas }
}

/** Gradient descent with exact line search: iterates 0..n. */
export function gdExactPath(n = 6): Pt[] {
  const out: Pt[] = [[10, 1]]
  let x: Pt = [10, 1]
  for (let k = 0; k < n; k++) {
    const g: Pt = [x[0], 10 * x[1]]
    const gg = g[0] * g[0] + g[1] * g[1]
    const gHg = g[0] * g[0] + 10 * g[1] * g[1]
    const a = gg / gHg
    x = [x[0] - a * g[0], x[1] - a * g[1]]
    out.push(x)
  }
  return out
}

/** A-norm error of gradient descent after k steps: √110 (9/11)ᵏ. */
export const gdAnormError = (k: number): number => Math.sqrt(110) * (9 / 11) ** k

/** Points of the ellipse x₁² + 10x₂² = 2c (level c of q), for drawing contours. */
export function ellipsePoints(c: number, n = 120): Pt[] {
  const a = Math.sqrt(2 * c)
  const b = Math.sqrt(2 * c / 10)
  return Array.from({ length: n + 1 }, (_, i): Pt => [a * Math.cos((2 * Math.PI * i) / n), b * Math.sin((2 * Math.PI * i) / n)])
}

export { qf as quadraticQ }

/* ───────────── i12-1: plain CG against Jacobi-preconditioned CG on a scaled tridiagonal system ───────────── */

export const I121_N = 100
export const I121_DEFAULT_S = 1.5
export const I121_TOL = 1e-6
export const I121_CAP = 1000
export const I121_DIAG = 2.2

/** d_i = 10^{s (i−1)/(n−1)}, i = 1..n. */
export const scalingVector = (s: number, n = I121_N): number[] => Array.from({ length: n }, (_, i) => 10 ** ((s * i) / (n - 1)))

export interface CgRun {
  /** Relative residual ‖r_k‖/‖b‖ for k = 0, 1, …, N (stops at the first value ≤ tol or at the cap). */
  history: number[]
  /** Steps to reach tol, or null if more than the cap. */
  steps: number | null
}

/** Standard (or diagonally preconditioned) CG from x = 0 on H = D L D, L = tridiag(−1, 2.2, −1), b = 1. */
export function scaledCg(s: number, preconditioned: boolean, n = I121_N, tol = I121_TOL, cap = I121_CAP): CgRun {
  const d = scalingVector(s, n)
  // The step count at the 1e-6 tolerance is sensitive to round-off for ill-conditioned scalings (the residual is
  // non-monotone near the tolerance), so plain-CG counts differ by a few steps between floating-point
  // implementations; PCG counts are robust. Dot products and matrix-vector rows are accumulated in four interleaved
  // partial sums, the way a vectorised BLAS does, which reproduces the chapter's NumPy run at the default s = 1.5.
  const H = (i: number, j: number): number => (i === j ? d[i] * I121_DIAG * d[j] : Math.abs(i - j) === 1 ? d[i] * -1 * d[j] : 0)
  const diagH = d.map((_, i) => H(i, i))
  const matvec = (v: number[]): number[] =>
    v.map((_, i) => {
      const l = [0, 0, 0, 0]
      for (const j of [i - 1, i, i + 1]) if (j >= 0 && j < n) l[j % 4] += H(i, j) * v[j]
      return (l[0] + l[1]) + (l[2] + l[3])
    })
  const dot = (a: number[], c: number[]): number => {
    const l = [0, 0, 0, 0]
    for (let i = 0; i < a.length; i++) l[i % 4] += a[i] * c[i]
    return l[0] + l[1] + l[2] + l[3]
  }
  const b = new Array<number>(n).fill(1)
  const nb = Math.sqrt(dot(b, b))
  const norm = (v: number[]) => Math.sqrt(dot(v, v))
  let x = new Array<number>(n).fill(0)
  let r = b.slice()
  const prec = (v: number[]) => (preconditioned ? v.map((c, i) => c / diagH[i]) : v)
  let z = prec(r)
  let p = z.slice()
  let rz = dot(r, z)
  const history = [norm(r) / nb]
  let it = 0
  while (history[history.length - 1] > tol && it < cap) {
    const Hp = matvec(p)
    const a = rz / dot(p, Hp)
    x = x.map((c, i) => c + a * p[i])
    r = r.map((c, i) => c - a * Hp[i])
    z = prec(r)
    const rz2 = dot(r, z)
    p = z.map((c, i) => c + (rz2 / rz) * p[i])
    rz = rz2
    it++
    history.push(norm(r) / nb)
  }
  return { history, steps: history[history.length - 1] <= tol ? it : null }
}

/** Closed-form condition number of L: (2.2 + 2cos(π/(n+1)))/(2.2 − 2cos(π/(n+1))) (= 20.894 for n = 100). */
export function conditionL(n = I121_N): number {
  const c = 2 * Math.cos(Math.PI / (n + 1))
  return (I121_DIAG + c) / (I121_DIAG - c)
}

/** Upper bound (10^s)² κ(L) on κ(H). */
export const conditionBound = (s: number, n = I121_N): number => 10 ** (2 * s) * conditionL(n)

/* ───────────── f12-2: truncated Newton on logistic regression (author-built experiment, stored series) ───────────── */

export const F122_TOL = 1e-9

export interface TnSeries {
  name: string
  /** Gradient norm at Newton iteration k = 0, 1, …. */
  grad: number[]
  /** Cumulative CG steps at iteration k (exact Newton: one solve per iteration). */
  cum: number[]
  /** Final cumulative CG steps. */
  total: number | null
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

export const F122_NEWTON: TnSeries = {
  name: 'exact Newton',
  grad: [0.326, 0.0838, 0.031, 0.0117, 0.00435, 0.00161, 5.91e-4, 2.13e-4, 7.32e-5, 2.2e-5, 5.0e-6, 5.6e-7, 1.31e-8, 1.09e-11],
  cum: range(14),
  total: null,
}
export const F122_N50: TnSeries = {
  name: 'Nmax = 50',
  grad: [0.326, 0.0838, 0.031, 0.0117, 0.00435, 0.00161, 5.91e-4, 2.13e-4, 7.32e-5, 2.2e-5, 5.0e-6, 5.6e-7, 1.31e-8, 1.1e-11],
  cum: [0, 24, 49, 78, 111, 146, 180, 214, 242, 265, 285, 305, 325, 344],
  total: 344,
}
export const F122_N10: TnSeries = {
  name: 'Nmax = 10',
  grad: [0.326, 0.0838, 0.031, 0.0117, 0.00436, 0.00162, 5.92e-4, 2.12e-4, 7.28e-5, 2.19e-5, 4.9e-6, 5.35e-7, 1.45e-8, 2.12e-10],
  cum: range(14).map((k) => 10 * k),
  total: 130,
}
export const F122_N3: TnSeries = {
  name: 'Nmax = 3',
  grad: [0.326, 0.0849, 0.0317, 0.012, 0.00452, 0.00169, 6.24e-4, 2.24e-4, 7.44e-5, 2.11e-5, 5.45e-6, 1.81e-6, 8.32e-7, 2.35e-7, 1.78e-7, 5.38e-8, 4.17e-8, 1.27e-8, 9.88e-9, 3.0e-9, 2.36e-9, 7.18e-10],
  cum: range(22).map((k) => 3 * k),
  total: 63,
}

/* ───────────── f12-3: Gaussian sketch cost ratio (stored experiment) ───────────── */

export const F123_D = 50
export const F123_POINTS = [
  { ratio: 2, mean: 2.01, max: 3.0 },
  { ratio: 4, mean: 1.33, max: 1.6 },
  { ratio: 8, mean: 1.14, max: 1.23 },
  { ratio: 16, mean: 1.07, max: 1.12 },
]
export const F123_GUARANTEE = (1 + 0.5) ** 2

/** Expected cost ratio of a Gaussian sketch: 1 + d/(m − d − 1), m = d·(m/d); defined for m > d + 1. */
export function sketchExpectedRatio(mOverD: number, d = F123_D): number | null {
  const m = mOverD * d
  return m - d - 1 > 0 ? 1 + d / (m - d - 1) : null
}

/* ───────────── f12-4: Newton sketch against exact Newton (stored experiment) ───────────── */

export const F124_EXACT = [2.1e-3, 2.5e-9]
export const F124_SKETCH = [2.43, 0.803, 0.128, 0.0413, 0.0132, 0.00427, 3.66e-4, 1.24e-4, 4.08e-5, 6.08e-6, 7.94e-7, 2.4e-7, 7.38e-8, 1.67e-8]
export const F124_COSTS = { exact: { steps: 2, perStep: 202000 }, sketch: { steps: 11, perStep: 4000 } }
/** Hessian operations: exact n d² = 2020·10² = 202 000 per step, sketch m d² = 40·10² = 4000 per step. */
export const hessianOps = (steps: number, perStep: number): number => steps * perStep
/** First iteration (1-based) at which a series is below tol, or null. */
export const firstBelow = (series: number[], tol: number): number | null => {
  const i = series.findIndex((v) => v < tol)
  return i < 0 ? null : i + 1
}

/* ───────────── f12-5: arrow matrix, Cholesky factor fill-in ───────────── */

export const ARROW_N = 50

/** A with A₁₁ = n + 1, Aᵢᵢ = 4, A₁ⱼ = Aⱼ₁ = 1. */
export function arrowMatrix(n = ARROW_N): number[][] {
  return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? (i === 0 ? n + 1 : 4) : i === 0 || j === 0 ? 1 : 0)))
}

/** Dense lower Cholesky factor L, A = L Lᵀ (throws if A is not positive definite). */
export function cholesky(A: number[][]): number[][] {
  const n = A.length
  const L = Array.from({ length: n }, () => new Array<number>(n).fill(0))
  for (let j = 0; j < n; j++) {
    let s = A[j][j]
    for (let k = 0; k < j; k++) s -= L[j][k] * L[j][k]
    if (!(s > 0)) throw new Error('matrix is not positive definite')
    L[j][j] = Math.sqrt(s)
    for (let i = j + 1; i < n; i++) {
      let t = A[i][j]
      for (let k = 0; k < j; k++) t -= L[i][k] * L[j][k]
      L[i][j] = t / L[j][j]
    }
  }
  return L
}

/** Symmetric permutation P A Pᵀ for the index permutation perm (row i of the result is row perm[i] of A). */
export const permute = (A: number[][], perm: number[]): number[][] => perm.map((pi) => perm.map((pj) => A[pi][pj]))

export const reversal = (n = ARROW_N): number[] => Array.from({ length: n }, (_, i) => n - 1 - i)

export interface Spy {
  /** [row, column] of every nonzero (|a| > 1e-12), 0-based. */
  cells: [number, number][]
  nnz: number
}

export function spy(M: number[][], tol = 1e-12): Spy {
  const cells: [number, number][] = []
  M.forEach((row, i) => row.forEach((v, j) => {
    if (Math.abs(v) > tol) cells.push([i, j])
  }))
  return { cells, nnz: cells.length }
}

/** The three panels of f12-5: A, L in the natural order, L for the reversed order. */
export function arrowSpies(n = ARROW_N): { A: Spy; natural: Spy; reversed: Spy } {
  const A = arrowMatrix(n)
  return { A: spy(A), natural: spy(cholesky(A)), reversed: spy(cholesky(permute(A, reversal(n)))) }
}
