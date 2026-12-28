/**
 * UC01 chapter 1 — pure mathematics behind f1-1 … f1-4, i1-1 and i1-2.
 * No React here so every number can be unit-tested against the chapter's
 * Python verification (ch01_verify.py).
 */

import { fmtTrim as trimNum } from '../../format'
import { clipLine, type V2 } from '../../geometry'

export { clipLine, type V2 }

export const cross = (a: V2, b: V2): number => a[0] * b[1] - a[1] * b[0]
export const dot = (a: V2, b: V2): number => a[0] * b[0] + a[1] * b[1]
export const norm = (a: V2): number => Math.hypot(a[0], a[1])
export const isZeroVec = (a: V2, tol = 1e-12): boolean => Math.abs(a[0]) < tol && Math.abs(a[1]) < tol
export const combine = (c: number, v: V2, d: number, w: V2): V2 => [c * v[0] + d * w[0], c * v[1] + d * w[1]]

/* ───────────────────────── i1-1: linear-combination explorer ───────────────────────── */

export const D_TOL_COMBO = 1e-9

export interface ComboInput {
  v: V2
  w: V2
  c: number
  d: number
  b: V2
  showTarget: boolean
}

export interface ComboResult {
  r: V2
  D: number
  mode: 'plane' | 'line' | 'zero'
  /** Direction of the line of all combinations (mode 'line'). */
  lineDir: V2 | null
  status: string
  /** Coefficients reaching b exactly (mode 'plane'). */
  star: { c: number; d: number } | null
  outsideSlider: boolean
  reached: boolean
  targetLine: string | null
}

export function analyzeCombination({ v, w, c, d, b, showTarget }: ComboInput): ComboResult {
  const r = combine(c, v, d, w)
  const D = cross(v, w)
  const base = { r, D, star: null, outsideSlider: false, reached: false, targetLine: null as string | null }
  if (Math.abs(D) >= D_TOL_COMBO) {
    const star = { c: (b[0] * w[1] - b[1] * w[0]) / D, d: (v[0] * b[1] - v[1] * b[0]) / D }
    const outsideSlider = Math.abs(star.c) > 3 + 1e-9 || Math.abs(star.d) > 3 + 1e-9
    const reached = Math.hypot(r[0] - b[0], r[1] - b[1]) < 0.05
    return {
      ...base,
      mode: 'plane',
      lineDir: null,
      status: 'v and w point in different directions: their combinations fill the whole plane.',
      star,
      outsideSlider,
      reached,
      targetLine: showTarget ? 'target' : null,
    }
  }
  if (isZeroVec(v, 1e-12) && isZeroVec(w, 1e-12)) {
    return {
      ...base,
      mode: 'zero',
      lineDir: null,
      status: 'Both vectors are zero: the only combination is the zero vector.',
      targetLine: showTarget ? (isZeroVec(b, 1e-12) ? 'b = 0 is reached by every c and d' : 'reachable only if b = 0') : null,
    }
  }
  const u: V2 = !isZeroVec(v, 1e-12) ? v : w
  const onLine = Math.abs(cross(u, b)) < 1e-9
  return {
    ...base,
    mode: 'line',
    lineDir: u,
    status: 'v and w lie on one line through the origin (D = 0): every combination stays on that line.',
    targetLine: showTarget ? (onLine ? 'b lies on the line: infinitely many choices of c and d reach it.' : 'b is off the line: no combination of v and w reaches it.') : null,
  }
}

/* ───────────────────────── i1-2: one system, two pictures ───────────────────────── */

export const D_TOL_SYSTEM = 1e-12

export type Mat2 = [V2, V2]

export interface SystemAnalysis {
  D: number
  kind: 'unique' | 'infinite' | 'none' | 'all-zero-consistent' | 'all-zero-inconsistent'
  solution: V2 | null
  /** Product x·col1 + y·col2 (unique case). */
  check: V2 | null
  status: string
  /** Extra sentences about rows reading 0 = b_i. */
  rowNotes: string[]
  /** Per row: does the equation have a nonzero coefficient pair? */
  rowDrawn: [boolean, boolean]
  /** Direction of the line of all column combinations (D = 0, A ≠ 0). */
  columnLineDir: V2 | null
}

export function analyzeSystem(A: Mat2, b: V2): SystemAnalysis {
  const D = A[0][0] * A[1][1] - A[0][1] * A[1][0]
  const rowZero = (i: 0 | 1) => Math.abs(A[i][0]) < D_TOL_SYSTEM && Math.abs(A[i][1]) < D_TOL_SYSTEM
  const rowDrawn: [boolean, boolean] = [!rowZero(0), !rowZero(1)]
  const rowNotes: string[] = []
  ;([0, 1] as const).forEach((i) => {
    if (rowZero(i)) {
      rowNotes.push(Math.abs(b[i]) > D_TOL_SYSTEM ? `Equation ${i + 1} reads 0 = ${trimNum(b[i])}, which no point satisfies.` : `Equation ${i + 1} reads 0 = 0, which every point satisfies.`)
    }
  })
  if (Math.abs(D) >= D_TOL_SYSTEM) {
    const x = (b[0] * A[1][1] - A[0][1] * b[1]) / D
    const y = (A[0][0] * b[1] - A[1][0] * b[0]) / D
    return {
      D,
      kind: 'unique',
      solution: [x, y],
      check: [x * A[0][0] + y * A[0][1], x * A[1][0] + y * A[1][1]],
      status: 'Row picture: the lines cross once. Column picture: the columns point in different directions and reach every b.',
      rowNotes,
      rowDrawn,
      columnLineDir: null,
    }
  }
  const aZero = rowZero(0) && rowZero(1)
  if (aZero) {
    const bZero = Math.abs(b[0]) < D_TOL_SYSTEM && Math.abs(b[1]) < D_TOL_SYSTEM
    return {
      D,
      kind: bZero ? 'all-zero-consistent' : 'all-zero-inconsistent',
      solution: null,
      check: null,
      status: bZero ? 'Every (x, y) is a solution: both equations read 0 = 0.' : 'No solution: an equation reads 0 = a nonzero number.',
      rowNotes: [],
      rowDrawn,
      columnLineDir: null,
    }
  }
  const consistent = Math.abs(A[0][0] * b[1] - A[1][0] * b[0]) < D_TOL_SYSTEM && Math.abs(A[0][1] * b[1] - A[1][1] * b[0]) < D_TOL_SYSTEM
  // Columns are col1 = (a11, a21), col2 = (a12, a22).
  const col1: V2 = [A[0][0], A[1][0]]
  const col2: V2 = [A[0][1], A[1][1]]
  const columnLineDir = !isZeroVec(col1) ? col1 : col2
  return {
    D,
    kind: consistent ? 'infinite' : 'none',
    solution: null,
    check: null,
    status: consistent
      ? 'Infinitely many solutions. Row picture: the equations describe the same line (an equation 0 = 0 describes the whole plane). Column picture: b lies on the line of the columns.'
      : 'No solution. Row picture: the lines are parallel (or an equation reads 0 = a nonzero number). Column picture: b is off the line of the columns.',
    rowNotes,
    rowDrawn,
    columnLineDir,
  }
}

/** Row picture: line a1 x + a2 y = bi as (point, direction); null when both coefficients vanish. */
export function rowLine(a1: number, a2: number, bi: number): { p: V2; d: V2 } | null {
  const n2 = a1 * a1 + a2 * a2
  if (n2 < D_TOL_SYSTEM * D_TOL_SYSTEM) return null
  return { p: [(bi * a1) / n2, (bi * a2) / n2], d: [-a2, a1] }
}

export const SYSTEM_DEFAULT: { A: Mat2; b: V2 } = { A: [[1, 2], [3, 1]], b: [4, 7] }
export const SYSTEM_PRESETS: Record<'unique' | 'parallel' | 'same', { A: Mat2; b: V2 }> = {
  unique: SYSTEM_DEFAULT,
  parallel: { A: [[1, 2], [2, 4]], b: [4, 3] },
  same: { A: [[1, 2], [2, 4]], b: [4, 8] },
}

/* ───────────────────────── static figures ───────────────────────── */

/** f1-2: law of cosines for v = (4, 1), w = (1, 3). */
export function lawOfCosines(v: V2, w: V2) {
  const diff: V2 = [v[0] - w[0], v[1] - w[1]]
  const vw = dot(v, w)
  const vv = dot(v, v)
  const ww = dot(w, w)
  const alpha = Math.atan2(v[1], v[0])
  const beta = Math.atan2(w[1], w[0])
  const theta = beta - alpha
  return { diff, vw, vv, ww, dd: dot(diff, diff), rhs: vv + ww - 2 * vw, alpha, beta, theta, thetaDeg: (theta * 180) / Math.PI, cosTheta: vw / Math.sqrt(vv * ww) }
}

/** f1-3: distance between parallel lines a·p = c1 and a·p = c2. */
export const parallelDistance = (a: V2, c1: number, c2: number): number => Math.abs(c1 - c2) / norm(a)

/** f1-4: nearest point of the line through the origin with direction u to point q, and the gap. */
export function projectOnLine(q: V2, u: V2): { foot: V2; gap: number } {
  const k = dot(q, u) / dot(u, u)
  const foot: V2 = [k * u[0], k * u[1]]
  return { foot, gap: Math.hypot(q[0] - foot[0], q[1] - foot[1]) }
}

export { trimNum }
