/**
 * UC01 chapter 5 — pure mathematics for i5-1 (exact elimination stepper), i5-2 (2 by 2 complete-solution
 * explorer) and the fixed data of f5-1 (echelon staircases), f5-2 (block shapes) and f5-3 (network).
 * No React here so every number can be unit-tested against ch05_verify.py.
 */
import type { V2 } from '../../geometry'

/* ───────────────────────── exact rationals (always reduced, positive denominator) ───────────────────────── */

export interface Q {
  n: number
  d: number
}

const gcd = (a: number, b: number): number => {
  a = Math.abs(a)
  b = Math.abs(b)
  while (b) [a, b] = [b, a % b]
  return a || 1
}

export function q(n: number, d = 1): Q {
  if (d === 0) throw new Error('zero denominator')
  const g = gcd(n, d)
  const s = d < 0 ? -1 : 1
  return { n: (s * n) / g + 0, d: (s * d) / g }
}
export const qAdd = (a: Q, b: Q): Q => q(a.n * b.d + b.n * a.d, a.d * b.d)
export const qSub = (a: Q, b: Q): Q => q(a.n * b.d - b.n * a.d, a.d * b.d)
export const qMul = (a: Q, b: Q): Q => q(a.n * b.n, a.d * b.d)
/** Division only by a nonzero value (a recorded pivot); throws otherwise so a bug can never yield NaN. */
export const qDiv = (a: Q, b: Q): Q => {
  if (b.n === 0) throw new Error('division by zero')
  return q(a.n * b.d, a.d * b.n)
}
export const qIsZero = (a: Q): boolean => a.n === 0
export const qEq = (a: Q, b: Q): boolean => a.n === b.n && a.d === b.d
export const qNum = (a: Q): number => a.n / a.d
/** "−3/4", "5", "0" (true minus sign, never −0). */
export const qStr = (a: Q): string => {
  if (a.n === 0) return '0'
  const body = a.d === 1 ? `${Math.abs(a.n)}` : `${Math.abs(a.n)}/${a.d}`
  return (a.n < 0 ? '−' : '') + body
}
export const qVec = (v: Q[]): string => `(${v.map(qStr).join(', ')})`

/* ───────────────────────── i5-1: elimination stepper ───────────────────────── */

export const M_ROWS = 3
export const N_COLS = 4

export type StepKind = 'free' | 'exchange' | 'eliminate' | 'divide' | 'clear'

export interface StepRecord {
  kind: StepKind
  text: string
  /** Working array after this step (3 × 4, or 3 × 5 with b). */
  W: Q[][]
  /** Pivots (row, column; 0-based) recorded up to and including this step. */
  pivots: [number, number][]
  /** Columns (0-based) declared free up to and including this step. */
  freeCols: number[]
  /** Rows (0-based) changed by this step (tinted c3). */
  changedRows: number[]
  /** Rows exchanged by this step (tinted c4). */
  exchangedRows: number[]
}

export interface StepperResult {
  A: number[][]
  b: number[] | null
  steps: StepRecord[]
  W0: Q[][]
  R: Q[][]
  d: Q[] | null
  r: number
  pivotCols: number[]
  freeCols: number[]
  specials: Q[][]
  solvable: boolean | null
  /** First row (1-based) i > r with d_i ≠ 0, when not solvable. */
  badRow: number | null
  xp: Q[] | null
  C: Q[][]
  R0: Q[][]
  checkSpecials: boolean
  checkFactor: boolean
  checkXp: boolean | null
}

const copyW = (W: Q[][]): Q[][] => W.map((r) => r.map((x) => ({ ...x })))
const matVecQ = (A: Q[][], x: Q[]): Q[] => A.map((row) => row.reduce((s, a, j) => qAdd(s, qMul(a, x[j])), q(0)))

/** Run the chapter's stepper (visual-spec i5-1) on a 3 × 4 integer matrix, optionally carrying b as column 5. */
export function runStepper(A: number[][], b: number[] | null): StepperResult {
  const m = M_ROWS
  const n = N_COLS
  const W: Q[][] = A.map((row, i) => [...row.map((x) => q(x)), ...(b ? [q(b[i])] : [])])
  const W0 = copyW(W)
  const steps: StepRecord[] = []
  const pivots: [number, number][] = []
  const freeCols: number[] = []
  const push = (kind: StepKind, text: string, changedRows: number[] = [], exchangedRows: number[] = []) =>
    steps.push({ kind, text, W: copyW(W), pivots: pivots.map((p) => [...p] as [number, number]), freeCols: [...freeCols], changedRows, exchangedRows })

  let i = 0
  for (let k = 0; k < n; k++) {
    if (i >= m) {
      freeCols.push(k)
      push('free', `Column ${k + 1}: no rows left below the last pivot. No pivot: column ${k + 1} is free.`)
      continue
    }
    let row = -1
    for (let h = i; h < m; h++) {
      if (!qIsZero(W[h][k])) {
        row = h
        break
      }
    }
    if (row < 0) {
      freeCols.push(k)
      const where = i === m - 1 ? 'in row 3' : `in rows ${i + 1} to 3`
      push('free', `Column ${k + 1}: no nonzero entry ${where}. No pivot: column ${k + 1} is free.`)
      continue
    }
    if (row !== i) {
      ;[W[i], W[row]] = [W[row], W[i]]
      push('exchange', `Column ${k + 1}: the pivot position (${i + 1}, ${k + 1}) holds 0; exchange rows ${i + 1} and ${row + 1}.`, [], [i, row])
    }
    const p = W[i][k]
    pivots.push([i, k])
    if (i === m - 1) {
      push('eliminate', `Column ${k + 1}: pivot ${qStr(p)} in row ${i + 1}. No rows below.`)
    } else {
      const ells: string[] = []
      const rows: number[] = []
      for (let h = i + 1; h < m; h++) {
        const ell = qDiv(W[h][k], p)
        ells.push(`ℓ${h + 1}${i + 1} = ${qStr(ell)}`)
        rows.push(h)
        W[h] = W[h].map((x, j) => qSub(x, qMul(ell, W[i][j])))
      }
      push('eliminate', `Column ${k + 1}: pivot ${qStr(p)} in row ${i + 1}. Eliminate below: ${ells.join(', ')}.`, rows)
    }
    i += 1
  }
  const lastPhase1 = steps.length - 1
  steps[lastPhase1].text += ` Echelon form U reached (rank ${pivots.length}).`

  for (const [pi, pk] of [...pivots].reverse()) {
    const p = W[pi][pk]
    if (!qEq(p, q(1))) {
      W[pi] = W[pi].map((x) => qDiv(x, p))
      push('divide', `Divide row ${pi + 1} by its pivot ${qStr(p)}.`, [pi])
    }
    const parts: string[] = []
    const rows: number[] = []
    for (let h = pi - 1; h >= 0; h--) {
      const a = W[h][pk]
      if (qIsZero(a)) continue
      parts.push(`row ${h + 1} − ${a.n > 0 ? qStr(a) : `(${qStr(a)})`} × row ${pi + 1}`)
      rows.push(h)
      W[h] = W[h].map((x, j) => qSub(x, qMul(a, W[pi][j])))
    }
    if (parts.length) push('clear', `Clear above the pivot in column ${pk + 1}: ${parts.join(', ')}.`, rows)
  }
  steps[steps.length - 1].text += ' Reduced row echelon form R reached.'

  const R = W.map((row) => row.slice(0, n))
  const d = b ? W.map((row) => row[n]) : null
  const r = pivots.length
  const pivotCols = pivots.map(([, k]) => k)
  const specials = freeCols.map((f) => {
    const x: Q[] = Array.from({ length: n }, () => q(0))
    x[f] = q(1)
    pivotCols.forEach((pc, idx) => {
      x[pc] = q(-R[idx][f].n, R[idx][f].d)
    })
    return x
  })
  const Aq = A.map((row) => row.map((x) => q(x)))
  const checkSpecials = specials.every((s) => matVecQ(Aq, s).every(qIsZero))
  const C = Aq.map((row) => pivotCols.map((c) => row[c]))
  const R0 = R.slice(0, r)
  const checkFactor = Aq.every((row, a) => row.every((x, c2) => qEq(x, R0.reduce((s, rr, t) => qAdd(s, qMul(C[a][t], rr[c2])), q(0)))))
  let solvable: boolean | null = null
  let badRow: number | null = null
  let xp: Q[] | null = null
  let checkXp: boolean | null = null
  if (d && b) {
    for (let h = r; h < m; h++) {
      if (!qIsZero(d[h])) {
        badRow = h + 1
        break
      }
    }
    solvable = badRow === null
    if (solvable) {
      xp = Array.from({ length: n }, () => q(0))
      pivotCols.forEach((pc, idx) => {
        xp![pc] = d[idx]
      })
      checkXp = matVecQ(Aq, xp).every((v, h) => qEq(v, q(b[h])))
    }
  }
  return { A, b, steps, W0, R, d, r, pivotCols, freeCols, specials, solvable, badRow, xp, C, R0, checkSpecials, checkFactor, checkXp }
}

export interface StepPreset {
  label: string
  A: number[][]
  b: number[]
}

export const STEP_PRESETS: StepPreset[] = [
  { label: 'Running example', A: [[1, 2, 2, 4], [3, 6, 8, 14], [4, 8, 10, 18]], b: [1, 7, 8] },
  { label: 'Propane (Worked example 5.1)', A: [[3, 0, -1, 0], [8, 0, 0, -2], [0, 2, -2, -1]], b: [0, 0, 0] },
  { label: 'Zero first column (Worked example 5.2)', A: [[0, 1, 3, 1], [0, 2, 6, 4], [0, 1, 3, 3]], b: [2, 6, 4] },
  { label: 'Full row rank', A: [[1, 1, 1, 1], [1, 2, 3, 4], [1, 3, 6, 10]], b: [4, 10, 20] },
  { label: 'No solution', A: [[1, 2, 2, 4], [3, 6, 8, 14], [4, 8, 10, 18]], b: [1, 7, 9] },
  { label: 'Zero matrix', A: [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]], b: [0, 0, 0] },
]

/** Parse a typed entry: integer in [lo, hi] or null (rejected). */
export function parseIntEntry(v: number, lo: number, hi: number): number | null {
  return Number.isInteger(v) && v >= lo && v <= hi ? v + 0 : null
}

/* ───────────────────────── i5-2: 2 by 2 complete-solution explorer ───────────────────────── */

export const E_TOL = 1e-9
export type Mat22 = [[number, number], [number, number]]

export interface Explorer {
  r: 0 | 1 | 2
  det: number
  /** 1 or 2 for rank 1, else null. */
  pivotCol: 1 | 2 | null
  p: V2 | null
  k: number
  s: V2 | null
  t: number
  xp: V2 | null
  /** p1·b2 − p2·b1 (rank 1). */
  cross: number
  solvable: boolean
  /** Unique solution (rank 2). */
  xUnique: V2 | null
  xRow: V2 | null
  normXp: number | null
  normXRow: number | null
}

const dot2 = (a: V2, b: V2): number => a[0] * b[0] + a[1] * b[1]

export function analyzeExplorer(A: Mat22, b: V2): Explorer {
  const [[a11, a12], [a21, a22]] = A
  const det = a11 * a22 - a12 * a21
  const zero = [a11, a12, a21, a22].every((x) => Math.abs(x) < E_TOL)
  const base: Explorer = { r: 0, det, pivotCol: null, p: null, k: 0, s: null, t: 0, xp: null, cross: 0, solvable: false, xUnique: null, xRow: null, normXp: null, normXRow: null }
  if (zero) return { ...base, r: 0, solvable: Math.abs(b[0]) < E_TOL && Math.abs(b[1]) < E_TOL }
  if (Math.abs(det) >= E_TOL) {
    return { ...base, r: 2, solvable: true, xUnique: [(a22 * b[0] - a12 * b[1]) / det, (-a21 * b[0] + a11 * b[1]) / det] }
  }
  const col1: V2 = [a11, a21]
  const col2: V2 = [a12, a22]
  const pivotCol: 1 | 2 = Math.abs(a11) + Math.abs(a21) >= E_TOL ? 1 : 2
  const p = pivotCol === 1 ? col1 : col2
  const other = pivotCol === 1 ? col2 : col1
  const pp = dot2(p, p)
  const kk = dot2(p, other) / pp
  const t = dot2(p, b) / pp
  const s: V2 = pivotCol === 1 ? [-kk, 1] : [1, 0]
  const xp: V2 = pivotCol === 1 ? [t, 0] : [0, t]
  const cross = p[0] * b[1] - p[1] * b[0]
  const solvable = Math.abs(cross) < 1e-9
  const ss = dot2(s, s)
  const f = dot2(xp, s) / ss
  const xRow: V2 = [xp[0] - f * s[0], xp[1] - f * s[1]]
  return { ...base, r: 1, pivotCol, p, k: kk, s, t, xp, cross, solvable, xRow, normXp: Math.hypot(xp[0], xp[1]), normXRow: Math.hypot(xRow[0], xRow[1]) }
}

/** x(c) = x_p + c·s. */
export const solutionAt = (e: Explorer, c: number): V2 | null => (e.xp && e.s ? [e.xp[0] + c * e.s[0], e.xp[1] + c * e.s[1]] : null)
export const applyA = (A: Mat22, x: V2): V2 => [A[0][0] * x[0] + A[0][1] * x[1], A[1][0] * x[0] + A[1][1] * x[1]]

/** Scale a point toward the origin so it fits the square [−lim, lim]² (keeps it on a line through 0). */
export const fitToWindow = (p: V2, lim = 10): V2 => {
  const m = Math.max(Math.abs(p[0]), Math.abs(p[1]))
  return m <= lim ? p : [(p[0] * lim) / m, (p[1] * lim) / m]
}

/** Snap b onto C(A): rank 1 → projection onto the pivot column, rank 0 → (0, 0), rank 2 unchanged. */
export function snapToColumnSpace(A: Mat22, b: V2): V2 {
  const e = analyzeExplorer(A, b)
  if (e.r === 1 && e.p) {
    const pp = dot2(e.p, e.p)
    const f = dot2(e.p, b) / pp
    return [f * e.p[0], f * e.p[1]]
  }
  if (e.r === 0) return [0, 0]
  return b
}

export interface ExplorerPreset {
  label: string
  A: Mat22
  b: V2
  snap: boolean
}
export const EXPLORER_PRESETS: ExplorerPreset[] = [
  { label: 'Rank 1', A: [[1, 2], [2, 4]], b: [4, 8], snap: true },
  { label: 'Rank 1, b off the line', A: [[1, 2], [2, 4]], b: [4, 7], snap: false },
  { label: 'Rank 2', A: [[2, 1], [1, 3]], b: [3, 4], snap: true },
  { label: 'Zero first column', A: [[0, 1], [0, 2]], b: [3, 6], snap: true },
  { label: 'Exercise 7', A: [[2, 1], [4, 2]], b: [4, 8], snap: true },
  { label: 'Zero matrix', A: [[0, 0], [0, 0]], b: [0, 0], snap: true },
]

/* ───────────────────────── f5-1: echelon staircases ───────────────────────── */

export const F51_U = [[1, 2, 2, 4], [0, 0, 2, 2], [0, 0, 0, 0]]
export interface Staircase {
  m: number
  n: number
  pivots: [number, number][] // 1-based (row, column)
  free: number[] // 1-based columns
  stair: V2[]
}
export const F51_PANEL1: Staircase = { m: 3, n: 4, pivots: [[1, 1], [2, 3]], free: [2, 4], stair: [[0, 2], [2, 2], [2, 1], [4, 1]] }
export const F51_PANEL2: Staircase = { m: 5, n: 8, pivots: [[1, 1], [2, 3], [3, 4], [4, 7]], free: [2, 5, 6, 8], stair: [[0, 4], [2, 4], [2, 3], [3, 3], [3, 2], [6, 2], [6, 1], [8, 1]] }

/** Cell contents of the typical echelon form of panel 2: "p" pivots, "•" right of a pivot in its row, "0" elsewhere. */
export function typicalEchelonCells(s: Staircase): string[][] {
  return Array.from({ length: s.m }, (_, i) => {
    const piv = s.pivots.find(([r]) => r === i + 1)
    return Array.from({ length: s.n }, (_, j) => {
      if (!piv) return '0'
      if (piv[1] === j + 1) return 'p'
      return j + 1 > piv[1] ? '•' : '0'
    })
  })
}

/* ───────────────────────── f5-2: block shapes ───────────────────────── */

export interface Block {
  kind: 'I' | 'F' | '0'
  x: [number, number]
  y: [number, number]
}
export interface ShapePanel {
  title: string
  center: number
  shape: string
  count: string
  detail: string
  blocks: Block[]
}
export const F52_PANELS: ShapePanel[] = [
  { title: 'r = m = n', center: 1.5, shape: 'R = I', count: 'exactly 1 solution', detail: 'N(A) = {0}, every b', blocks: [{ kind: 'I', x: [0, 3], y: [1, 4] }] },
  { title: 'r = n < m', center: 6, shape: 'R = [I; 0]', count: '0 or 1 solution', detail: 'N(A) = {0}, conditions on b', blocks: [{ kind: 'I', x: [5, 7], y: [2, 4] }, { kind: '0', x: [5, 7], y: [0, 2] }] },
  { title: 'r = m < n', center: 11, shape: 'R = [I F]', count: 'infinitely many solutions', detail: 'free variables, every b', blocks: [{ kind: 'I', x: [9, 11], y: [2, 4] }, { kind: 'F', x: [11, 13], y: [2, 4] }] },
  {
    title: 'r < m, r < n',
    center: 17,
    shape: 'R = [I F; 0 0]',
    count: '0 or infinitely many',
    detail: 'free variables, conditions on b',
    blocks: [{ kind: 'I', x: [15, 17], y: [2, 4] }, { kind: 'F', x: [17, 19], y: [2, 4] }, { kind: '0', x: [15, 17], y: [1, 2] }, { kind: '0', x: [17, 19], y: [1, 2] }],
  },
]

/** Number of solutions allowed by the rank: "one", "zero-or-one", "infinite", "zero-or-infinite" (Theorem 5.7). */
export function solutionCase(r: number, m: number, n: number): 'one' | 'zero-or-one' | 'infinite' | 'zero-or-infinite' {
  if (r === m && r === n) return 'one'
  if (r === n) return 'zero-or-one'
  if (r === m) return 'infinite'
  return 'zero-or-infinite'
}

/* ───────────────────────── f5-3: network and loop currents ───────────────────────── */

export const F53_NODES: V2[] = [[0, 0], [6, 0], [3, 5.196], [3, 1.732]]
/** Edges as [tail, head] node numbers (1-based). */
export const F53_EDGES: [number, number][] = [[1, 2], [1, 3], [2, 3], [2, 4], [3, 4], [1, 4]]
export const F53_EDGE_LABELS: V2[] = [[3, -0.45], [1.0, 2.8], [5.0, 2.8], [4.9, 0.7], [3.35, 3.5], [1.1, 0.7]]
export const F53_B: number[][] = [
  [-1, -1, 0, 0, 0, -1],
  [1, 0, -1, -1, 0, 0],
  [0, 1, 1, 0, -1, 0],
  [0, 0, 0, 1, 1, 1],
]
export const F53_SPECIALS: number[][] = [
  [1, -1, 1, 0, 0, 0],
  [-1, 1, 0, -1, 1, 0],
  [-1, 0, 0, -1, 0, 1],
]
export const F53_LOOPS = ['1 → 2 → 3 → 1', '1 → 3 → 4 → 2 → 1', '1 → 4 → 2 → 1']

/** Build the B matrix from the edge list (−1 at the tail row, +1 at the head row). */
export function balanceMatrix(edges: [number, number][], nodes: number): number[][] {
  const B = Array.from({ length: nodes }, () => edges.map(() => 0))
  edges.forEach(([t, h], e) => {
    B[t - 1][e] = -1
    B[h - 1][e] = 1
  })
  return B
}

/** Shorten the segment a → b by `gap` at the end (and `gapStart` at the start). */
export function shorten(a: V2, b: V2, gap = 0.25, gapStart = 0.25): [V2, V2] {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const L = Math.hypot(dx, dy)
  if (L < 1e-12) return [a, b]
  const ux = dx / L
  const uy = dy / L
  return [[a[0] + gapStart * ux, a[1] + gapStart * uy], [b[0] - gap * ux, b[1] - gap * uy]]
}

/** Edges of loop k with their flow direction as [from, to] node numbers. */
export function loopFlow(s: number[]): { edge: number; from: number; to: number }[] {
  return s.flatMap((c, e) => (c === 0 ? [] : [{ edge: e, from: c > 0 ? F53_EDGES[e][0] : F53_EDGES[e][1], to: c > 0 ? F53_EDGES[e][1] : F53_EDGES[e][0] }]))
}
