/**
 * UC01 chapter 2 — pure mathematics for f2-1, i2-1 (elimination stepper),
 * f2-2 (matrix product views) and f2-3.
 */
import { trimNum } from './math-ch01'

export type M3 = number[][]
export const TOL = 1e-12

export const identity3 = (): M3 => [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
]
export const matMul = (A: number[][], B: number[][]): number[][] => A.map((row) => B[0].map((_, j) => row.reduce((s, a, k) => s + a * B[k][j], 0)))
export const maxAbsDiff = (A: number[][], B: number[][]): number => {
  let m = 0
  A.forEach((row, i) => row.forEach((v, j) => (m = Math.max(m, Math.abs(v - B[i][j])))))
  return m
}
const copy = (A: number[][]) => A.map((r) => r.slice())

/* ───────────────────────── f2-1 ───────────────────────── */

/** Second equation after subtracting ℓ times the first: (6−2ℓ)x + (8−ℓ)y = 22−4ℓ. */
export const elimFamily = (ell: number): { a: number; b: number; c: number } => ({ a: 6 - 2 * ell, b: 8 - ell, c: 22 - 4 * ell })

/* ───────────────────────── i2-1: elimination stepper ───────────────────────── */

export interface ElimStep {
  kind: 'exchange' | 'eliminate' | 'back'
  /** Pivot column (1-based) for forward steps; the unknown index (1-based) for back substitution. */
  k: number
  /** Row changed (eliminate: i; exchange: r). */
  i: number
  /** Exchange partner row (kind 'exchange'): rows k and r swap. */
  r?: number
  ell?: number
  /** Step matrix (E_ik or P_kr); null for back substitution. */
  matrix: M3 | null
  /** Augmented matrix after the step, running product after the step. */
  W: number[][]
  M: M3
  text: string
  note?: string
  /** 0-based rows tinted as 'changed' and as 'pivot row'. */
  changedRows: number[]
  pivotRow: number | null
  /** 0-based pivot columns whose pivot is fixed after this step. */
  fixedPivots: number
  pivots: number[]
  multipliers: { i: number; k: number; ell: number }[]
  /** Back substitution: text of the equation and the unknown computed so far (x1..x3, NaN = unknown). */
  equation?: string
  xs?: number[]
}

export interface ElimRun {
  A: M3
  b: number[]
  steps: ElimStep[]
  /** Set when elimination stops early. */
  failure: { column: 1 | 2 | 3; message: string; consequence?: string } | null
  solution: number[] | null
  pivots: number[]
  initialW: number[][]
}

const par = (v: number): string => (v < 0 ? `(${trimNum(v)})` : trimNum(v))
const augment = (A: M3, b: number[]): number[][] => A.map((row, i) => [...row, b[i]])

export function exchangeMatrix(k: number, r: number): M3 {
  const P = identity3()
  P[k - 1] = identity3()[r - 1]
  P[r - 1] = identity3()[k - 1]
  return P
}
export function elimMatrix(i: number, k: number, ell: number): M3 {
  const E = identity3()
  E[i - 1][k - 1] = -ell
  return E
}

export function eliminationRun(A: M3, b: number[]): ElimRun {
  let W = augment(A, b)
  let M = identity3()
  const steps: ElimStep[] = []
  const pivots: number[] = []
  const multipliers: { i: number; k: number; ell: number }[] = []
  let fixed = 0
  const initialW = copy(W)
  const push = (s: Omit<ElimStep, 'W' | 'M' | 'pivots' | 'multipliers' | 'fixedPivots'>) => {
    steps.push({ ...s, W: copy(W), M: copy(M), pivots: pivots.slice(), multipliers: multipliers.slice(), fixedPivots: fixed })
  }
  const stop = (column: 1 | 2 | 3, message: string, consequence?: string): ElimRun => ({ A, b, steps, failure: { column, message, consequence }, solution: null, pivots, initialW })

  for (const k of [1, 2]) {
    let pivotNoted = false
    if (Math.abs(W[k - 1][k - 1]) < TOL) {
      let r = -1
      for (let row = k + 1; row <= 3; row++) {
        if (Math.abs(W[row - 1][k - 1]) >= TOL) {
          r = row
          break
        }
      }
      if (r < 0) {
        return stop(
          k as 1 | 2,
          `Permanent failure: no pivot available in column ${k}, so A is singular (Section 2.11). Whether A x = b has no solution or infinitely many is decided by continuing elimination on the later columns (Chapter 5).`,
        )
      }
      const P = exchangeMatrix(k, r)
      W = matMul(P, W)
      M = matMul(P, M)
      fixed = k
      pivots.push(W[k - 1][k - 1])
      pivotNoted = true
      push({
        kind: 'exchange',
        k,
        i: r,
        r,
        matrix: P,
        text: `Temporary failure: exchange rows ${k} and ${r} (the pivot position (${k}, ${k}) held 0)`,
        changedRows: [k - 1, r - 1],
        pivotRow: null,
      })
    }
    for (let i = k + 1; i <= 3; i++) {
      const ell = W[i - 1][k - 1] / W[k - 1][k - 1]
      const E = elimMatrix(i, k, ell)
      W = matMul(E, W)
      M = matMul(E, M)
      multipliers.push({ i, k, ell })
      if (!pivotNoted) {
        pivots.push(W[k - 1][k - 1])
        pivotNoted = true
      }
      fixed = k
      const isLast = k === 2 && i === 3
      if (isLast && Math.abs(W[2][2]) >= TOL) {
        pivots.push(W[2][2])
        fixed = 3
      }
      push({
        kind: 'eliminate',
        k,
        i,
        ell,
        matrix: E,
        text: `Subtract ℓ${i}${k} = ${trimNum(ell)} × row ${k} from row ${i}`,
        note: Math.abs(ell) < TOL ? `Row ${i} already has 0 in column ${k}` : undefined,
        changedRows: [i - 1],
        pivotRow: k - 1,
      })
    }
  }
  if (Math.abs(W[2][2]) < TOL) {
    const c3 = W[2][3]
    const consequence = Math.abs(c3) >= 1e-9 ? `The last equation reads 0 = ${trimNum(c3)}: no solution.` : 'The last equation reads 0 = 0: infinitely many solutions (z is free).'
    return stop(3, 'Permanent failure: the third pivot position holds 0 and no row is below it, so A is singular.', consequence)
  }
  // Back substitution.
  const xs = [NaN, NaN, NaN]
  const u = W
  const z = u[2][3] / u[2][2]
  xs[2] = z
  push({ kind: 'back', k: 3, i: 3, matrix: null, text: `Back substitution, unknown 3: z = c3 / u33`, equation: `${trimNum(u[2][2])}z = ${trimNum(u[2][3])} ⇒ z = ${trimNum(z)}`, xs: xs.slice(), changedRows: [], pivotRow: null })
  const y = (u[1][3] - u[1][2] * z) / u[1][1]
  xs[1] = y
  push({ kind: 'back', k: 2, i: 2, matrix: null, text: `Back substitution, unknown 2: y = (c2 − u23·z) / u22`, equation: `${trimNum(u[1][1])}y = ${trimNum(u[1][3])} − ${trimNum(u[1][2])}·${par(z)} ⇒ y = ${trimNum(y)}`, xs: xs.slice(), changedRows: [], pivotRow: null })
  const x = (u[0][3] - u[0][1] * y - u[0][2] * z) / u[0][0]
  xs[0] = x
  push({ kind: 'back', k: 1, i: 1, matrix: null, text: `Back substitution, unknown 1: x = (c1 − u12·y − u13·z) / u11`, equation: `${trimNum(u[0][0])}x = ${trimNum(u[0][3])} − ${trimNum(u[0][1])}·${par(y)} − ${trimNum(u[0][2])}·${par(z)} ⇒ x = ${trimNum(x)}`, xs: xs.slice(), changedRows: [], pivotRow: null })
  return { A, b, steps, failure: null, solution: [x, y, z], pivots, initialW }
}

export const ELIM_DEFAULT = { A: [[2, 1, 1], [4, 5, 3], [-2, 5, 6]] as M3, b: [3, 5, 5] }
export const ELIM_PRESETS: { label: string; A: M3; b: number[] }[] = [
  { label: 'Section 2.2 example', A: ELIM_DEFAULT.A, b: [3, 5, 5] },
  { label: 'Temporary failure (A′)', A: [[2, 1, 1], [4, 2, 3], [-2, 5, 6]], b: [3, 5, 5] },
  { label: 'Permanent failure (A″)', A: [[2, 1, 1], [4, 5, 3], [-2, 5, 1]], b: [3, 5, 5] },
  { label: 'Permanent failure, b = (3, 5, −5)', A: [[2, 1, 1], [4, 5, 3], [-2, 5, 1]], b: [3, 5, -5] },
]

/** State shown at step s (0 = start). */
export function elimStateAt(run: ElimRun, s: number) {
  if (s <= 0) {
    return { W: run.initialW, M: identity3(), pivots: [] as number[], multipliers: [] as { i: number; k: number; ell: number }[], fixedPivots: 0, step: null as ElimStep | null }
  }
  const st = run.steps[s - 1]
  return { W: st.W, M: st.M, pivots: st.pivots, multipliers: st.multipliers, fixedPivots: st.fixedPivots, step: st }
}

/* ───────────────────────── f2-2 ───────────────────────── */

export const F22_A = [[1, 2], [0, 1], [3, -1]]
export const F22_B = [[2, 0, 1], [1, 3, -2]]
export const F22_AB = matMul(F22_A, F22_B)
/** Rank-one layer: (column k of A)(row k of B). */
export function rankOneLayer(A: number[][], B: number[][], k: number): number[][] {
  return A.map((row) => B[k].map((b) => row[k] * b))
}
