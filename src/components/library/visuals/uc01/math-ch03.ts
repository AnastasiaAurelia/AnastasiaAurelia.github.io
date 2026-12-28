/**
 * UC01 chapter 3 — pure mathematics for f3-1 (layers), f3-2 (cost of
 * elimination) and i3-1 (LU explorer with optional row exchanges).
 */
import { identity3, matMul, maxAbsDiff, type M3 } from './math-ch02'
import { trimNum } from './math-ch01'

export const TOL = 1e-12

/* ───────────────────────── f3-1: A = ℓ1u1ᵀ + ℓ2u2ᵀ + ℓ3u3ᵀ ───────────────────────── */

export const F31_A: M3 = [[2, 1, 1], [4, 5, 3], [-2, 5, 6]]
export const F31_L_COLS = [[1, 2, -1], [0, 1, 2], [0, 0, 1]]
export const F31_U_ROWS = [[2, 1, 1], [0, 3, 1], [0, 0, 5]]
export const outer = (c: number[], r: number[]): number[][] => c.map((a) => r.map((b) => a * b))
export const F31_LAYERS: number[][][] = F31_L_COLS.map((c, k) => outer(c, F31_U_ROWS[k]))
export const sumMatrices = (ms: number[][][]): number[][] => ms.reduce((acc, m) => acc.map((row, i) => row.map((v, j) => v + m[i][j])))

/* ───────────────────────── f3-2: cost of elimination ───────────────────────── */

/** Exact multiply-subtract count of stage costs j² for j = 1 … n − 1. */
export const stageCostTotal = (n: number): number => ((n - 1) * n * (2 * n - 1)) / 6
export const cubicApprox = (n: number): number => (n * n * n) / 3
export const costRatio = (n: number): number => stageCostTotal(n) / cubicApprox(n)

/* ───────────────────────── i3-1: LU explorer ───────────────────────── */

export type PivotRule = 'course' | 'largest'

export interface LuStep {
  kind: 'exchange' | 'eliminate' | 'last'
  k: number
  /** Exchange partner (1-based) for kind 'exchange'. */
  r?: number
  /** Array after the step (multipliers stored below the diagonal). */
  W: number[][]
  perm: number[]
  s: number
  text: string
  /** 0-based rows tinted c4 (exchange). */
  exchangedRows: number[]
  /** Pivot positions (0-based diagonal indices) already fixed after this step. */
  pivotCount: number
  pivots: number[]
  /** Rows (0-based) whose entries are finished (U rows). */
  finishedRows: number
}

export interface LuResult {
  A: M3
  rule: PivotRule
  steps: LuStep[]
  outcome: 'done' | 'zero-last-pivot' | 'stopped'
  stoppedColumn: 1 | 2 | null
  P: M3 | null
  L: M3 | null
  U: M3 | null
  s: number
  pivots: number[]
  product: number | null
  det: number | null
  residual: number | null
  initialW: number[][]
}

const copy = (A: number[][]) => A.map((r) => r.slice())

/** Pick the pivot row at stage k (1-based) or −1 if none. */
export function choosePivotRow(W: number[][], k: number, rule: PivotRule): number {
  if (rule === 'course') {
    for (let r = k; r <= 3; r++) if (Math.abs(W[r - 1][k - 1]) >= TOL) return r
    return -1
  }
  let best = -1
  let bestVal = 0
  for (let r = k; r <= 3; r++) {
    const a = Math.abs(W[r - 1][k - 1])
    if (a < TOL) continue
    if (best < 0 || a > bestVal + TOL) {
      best = r
      bestVal = a
    }
  }
  return best
}

export function luFactor(A: M3, rule: PivotRule): LuResult {
  let W = copy(A)
  const perm = [1, 2, 3]
  let s = 0
  const pivots: number[] = []
  const steps: LuStep[] = []
  const initialW = copy(A)
  const record = (kind: LuStep['kind'], k: number, text: string, extra: Partial<LuStep> = {}) => {
    steps.push({ kind, k, W: copy(W), perm: perm.slice(), s, text, exchangedRows: [], pivotCount: pivots.length, pivots: pivots.slice(), finishedRows: k, ...extra })
  }
  for (const k of [1, 2, 3]) {
    const r = choosePivotRow(W, k, rule)
    if (r < 0) {
      if (k === 3) {
        pivots.push(W[2][2])
        record('last', 3, 'Column 3: the last pivot is 0 (nothing below it, nothing to eliminate)')
        const final = finish(A, W, perm, s, pivots)
        return { A, rule, steps, initialW, outcome: 'zero-last-pivot', stoppedColumn: null, ...final }
      }
      return { A, rule, steps, initialW, outcome: 'stopped', stoppedColumn: k as 1 | 2, P: null, L: null, U: null, s, pivots, product: null, det: null, residual: null }
    }
    if (r !== k) {
      const tmp = W[k - 1]
      W[k - 1] = W[r - 1]
      W[r - 1] = tmp
      const t = perm[k - 1]
      perm[k - 1] = perm[r - 1]
      perm[r - 1] = t
      s += 1
      record('exchange', k, `Exchange rows ${k} and ${r} (their multipliers move with them)`, { r, exchangedRows: [k - 1, r - 1], finishedRows: k - 1 })
    }
    pivots.push(W[k - 1][k - 1])
    if (k === 3) {
      record('last', 3, 'Column 3: nothing below the pivot')
      break
    }
    const parts: string[] = []
    for (let i = k + 1; i <= 3; i++) {
      const ell = W[i - 1][k - 1] / W[k - 1][k - 1]
      for (let j = k + 1; j <= 3; j++) W[i - 1][j - 1] -= ell * W[k - 1][j - 1]
      W[i - 1][k - 1] = ell
      parts.push(`ℓ${i}${k} = ${trimNum(ell)}`)
    }
    record('eliminate', k, `Eliminate column ${k}: ${parts.join(', ')}`)
  }
  const final = finish(A, W, perm, s, pivots)
  return { A, rule, steps, initialW, outcome: 'done', stoppedColumn: null, ...final }
}

function finish(A: M3, W: number[][], perm: number[], s: number, pivots: number[]) {
  const U = W.map((row, i) => row.map((v, j) => (j >= i ? v : 0)))
  const L = W.map((row, i) => row.map((v, j) => (j < i ? v : j === i ? 1 : 0)))
  const I = identity3()
  const P = perm.map((p) => I[p - 1])
  const product = pivots.reduce((a, b) => a * b, 1)
  const residual = maxAbsDiff(matMul(P, A), matMul(L, U))
  const det = (s % 2 === 0 ? 1 : -1) * product
  return { P, L, U, s, pivots, product, det, residual }
}

/** True when |a_ij − a_ji| < tol for all i, j. */
export const isSymmetric = (A: number[][], tol = 1e-12): boolean => A.every((row, i) => row.every((v, j) => Math.abs(v - A[j][i]) < tol))

/** Symmetric-case check: D⁻¹U versus Lᵀ (only meaningful with three nonzero pivots). */
export function dInvUEqualsLT(L: M3, U: M3): boolean {
  const dinvU = U.map((row, i) => row.map((v) => v / U[i][i]))
  const LT = L[0].map((_, j) => L.map((row) => row[j]))
  return maxAbsDiff(dinvU, LT) < 1e-9
}

/** Residual formatted with 2 significant digits in scientific notation ("0", "4.4e−16"). */
export function fmtResidual(x: number): string {
  if (!Number.isFinite(x)) return '—'
  if (x === 0) return '0'
  return x.toExponential(1).replace('e-', 'e−').replace('e+', 'e')
}

export const LU_DEFAULT: M3 = [[2, 1, 1], [4, 5, 3], [-2, 5, 6]]
export const LU_PRESETS: { label: string; A: M3 }[] = [
  { label: 'Section 3.2 example', A: LU_DEFAULT },
  { label: 'Exchange at stage 2', A: [[1, 2, 1], [2, 4, 5], [3, 7, 4]] },
  { label: 'Zero first pivot', A: [[0, 2, 1], [1, 1, 1], [2, 0, 3]] },
  { label: 'Symmetric', A: [[1, 2, 3], [2, 8, 10], [3, 10, 22]] },
  { label: 'Singular: zero last pivot', A: [[2, 1, 1], [4, 5, 3], [-2, 5, 1]] },
  { label: 'Singular: no pivot in column 2', A: [[1, 2, 3], [2, 4, 7], [3, 6, 5]] },
]

export function luStateAt(run: LuResult, s: number) {
  if (s <= 0) return { W: run.initialW, perm: [1, 2, 3], exchanges: 0, pivots: [] as number[], step: null as LuStep | null }
  const st = run.steps[s - 1]
  return { W: st.W, perm: st.perm, exchanges: st.s, pivots: st.pivots, step: st }
}
