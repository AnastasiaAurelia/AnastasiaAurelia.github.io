/**
 * UC07 chapter 3 — pure maths for f3-1 … f3-5, i3-1 and i3-2: an exact rational simplex tableau
 * (maximisation form, z-row holds the reduced costs and −z in the RHS column).
 */
import { div, fr, frText, isZero, mul, sub, toNumber, ZERO, type Fr } from '../uc04/fraction'

export type V2 = [number, number]

export type Rule = 'largest' | 'smallest' | 'bland'

/** A tableau: row 0 is the z-row; rows 1…m are the constraint rows; the last column is the RHS. */
export interface Tableau {
  T: Fr[][]
  /** Column index of the basic variable of each constraint row (length m). */
  basis: number[]
  names: string[]
}

export const fracs = (row: (number | [number, number])[]): Fr[] => row.map((v) => (Array.isArray(v) ? fr(v[0], v[1]) : fr(v)))

export const cloneTableau = (t: Tableau): Tableau => ({ T: t.T.map((r) => r.slice()), basis: t.basis.slice(), names: t.names })

export const rhsCol = (t: Tableau): number => t.T[0].length - 1
export const zValue = (t: Tableau): Fr => ({ n: -t.T[0][rhsCol(t)].n, d: t.T[0][rhsCol(t)].d })

/** Candidate entering columns: reduced cost > 0 (columns 0 … n−1). */
export function positiveColumns(t: Tableau): number[] {
  const out: number[] = []
  for (let j = 0; j < rhsCol(t); j++) if (t.T[0][j].n > 0n) out.push(j)
  return out
}

const cmp = (a: Fr, b: Fr): number => {
  const l = a.n * b.d
  const r = b.n * a.d
  return l < r ? -1 : l > r ? 1 : 0
}

export function chooseEntering(t: Tableau, rule: Rule): number | null {
  const pos = positiveColumns(t)
  if (pos.length === 0) return null
  if (rule === 'smallest' || rule === 'bland') return pos[0]
  let best = pos[0]
  for (const j of pos) if (cmp(t.T[0][j], t.T[0][best]) > 0) best = j
  return best
}

export interface RatioRow {
  /** Row index in T (1-based constraint row). */
  row: number
  basicName: string
  ratio: Fr
}

export interface RatioTest {
  rows: RatioRow[]
  /** Minimum ratio Δ, or null when the column has no positive entry (unbounded ray). */
  delta: Fr | null
  /** Tied rows attaining Δ (length > 1 means a tie). */
  tied: RatioRow[]
  /** Chosen leaving row (ties: the basic variable with the smallest subscript = column index). */
  leaving: RatioRow | null
}

export function ratioTest(t: Tableau, enter: number): RatioTest {
  const rows: RatioRow[] = []
  const R = rhsCol(t)
  for (let i = 1; i < t.T.length; i++) {
    if (t.T[i][enter].n > 0n) rows.push({ row: i, basicName: t.names[t.basis[i - 1]], ratio: div(t.T[i][R], t.T[i][enter]) })
  }
  if (rows.length === 0) return { rows, delta: null, tied: [], leaving: null }
  let delta = rows[0].ratio
  for (const r of rows) if (cmp(r.ratio, delta) < 0) delta = r.ratio
  const tied = rows.filter((r) => cmp(r.ratio, delta) === 0)
  const leaving = tied.reduce((a, b) => (t.basis[b.row - 1] < t.basis[a.row - 1] ? b : a))
  return { rows, delta, tied, leaving }
}

/** Pivot on (row, col): returns a new tableau. */
export function pivot(t: Tableau, row: number, col: number): Tableau {
  const n = cloneTableau(t)
  const p = n.T[row][col]
  n.T[row] = n.T[row].map((v) => div(v, p))
  for (let i = 0; i < n.T.length; i++) {
    if (i === row) continue
    const f = n.T[i][col]
    if (isZero(f)) continue
    n.T[i] = n.T[i].map((v, j) => sub(v, mul(f, n.T[row][j])))
  }
  n.basis[row - 1] = col
  return n
}

/** Value of every variable in the basic solution (non-basic = 0). */
export function bfsValues(t: Tableau): Fr[] {
  const vals: Fr[] = Array.from({ length: rhsCol(t) }, () => ZERO)
  const R = rhsCol(t)
  t.basis.forEach((b, i) => {
    vals[b] = t.T[i + 1][R]
  })
  return vals
}

export interface PivotRecord {
  k: number
  enter: number
  leave: number
  enterName: string
  leaveName: string
  delta: Fr
  z: Fr
  /** Basis after the pivot (variable names in row order). */
  basisNames: string[]
}

/** One full pivot (entering column given): null when the column has no positive entry. */
export function applyPivot(t: Tableau, enter: number, k: number): { next: Tableau; rec: PivotRecord } | null {
  const rt = ratioTest(t, enter)
  if (!rt.leaving || !rt.delta) return null
  const leave = t.basis[rt.leaving.row - 1]
  const next = pivot(t, rt.leaving.row, enter)
  const rec: PivotRecord = {
    k,
    enter,
    leave,
    enterName: t.names[enter],
    leaveName: t.names[leave],
    delta: rt.delta,
    z: zValue(next),
    basisNames: next.basis.map((b) => t.names[b]),
  }
  return { next, rec }
}

/* ───────── (P): the running program with slack variables ───────── */

export const P_NAMES = ['x', 'y', 's1', 's2', 's3', 's4']

/** Slack-basis tableau of (P) for objective c1 x + c2 y (c given in halves so that 0.5 steps stay exact). */
export function pTableau(c1: Fr, c2: Fr): Tableau {
  return {
    names: P_NAMES,
    basis: [2, 3, 4, 5],
    T: [
      [c1, c2, ZERO, ZERO, ZERO, ZERO, ZERO],
      fracs([1, 2, 1, 0, 0, 0, 10]),
      fracs([3, 1, 0, 1, 0, 0, 15]),
      fracs([1, 1, 0, 0, 1, 0, 8]),
      fracs([0, 1, 0, 0, 0, 1, 4]),
    ],
  }
}
/** Objective coefficient from the slider (step 0.5) as an exact fraction. */
export const coefFr = (v: number): Fr => fr(Math.round(v * 2), 2)

/** Point (x, y) of the basic solution as exact fractions. */
export function pPoint(t: Tableau): [Fr, Fr] {
  const v = bfsValues(t)
  return [v[0], v[1]]
}
export const pointNum = (t: Tableau): V2 => {
  const [x, y] = pPoint(t)
  return [toNumber(x), toNumber(y)]
}

export interface RunStep {
  tableau: Tableau
  /** Pivot that produced this tableau (undefined for the start). */
  rec?: PivotRecord
}

/** Complete run of (P) under a rule (for tests and the walk in f3-2). */
export function runToEnd(start: Tableau, rule: Rule, maxPivots = 50): { steps: RunStep[]; final: Tableau } {
  const steps: RunStep[] = [{ tableau: start }]
  let cur = start
  for (let k = 1; k <= maxPivots; k++) {
    const e = chooseEntering(cur, rule)
    if (e === null) break
    const r = applyPivot(cur, e, k)
    if (!r) break
    cur = r.next
    steps.push({ tableau: cur, rec: r.rec })
  }
  return { steps, final: cur }
}

export type PStatus =
  | { kind: 'zero' }
  | { kind: 'startOptimal' }
  | { kind: 'notOptimal'; columns: string[] }
  | { kind: 'optimal' }
  | { kind: 'alternative'; column: string; point: [Fr, Fr] | null; ray: boolean }

/** Status line of the interactive i3-1. */
export function pStatus(t: Tableau, pivots: number, c1: Fr, c2: Fr): PStatus {
  if (isZero(c1) && isZero(c2)) return { kind: 'zero' }
  const pos = positiveColumns(t)
  if (pos.length > 0) return { kind: 'notOptimal', columns: pos.map((j) => t.names[j]) }
  if (pivots === 0) return { kind: 'startOptimal' }
  // optimal: look for a non-basic variable with reduced cost 0 (one extra Δ-step).
  for (let j = 0; j < rhsCol(t); j++) {
    if (t.basis.includes(j) || !isZero(t.T[0][j])) continue
    const rt = ratioTest(t, j)
    if (!rt.leaving) return { kind: 'alternative', column: t.names[j], point: null, ray: true }
    const next = pivot(t, rt.leaving.row, j)
    return { kind: 'alternative', column: t.names[j], point: pPoint(next), ray: false }
  }
  return { kind: 'optimal' }
}

export function pStatusText(s: PStatus): string {
  switch (s.kind) {
    case 'zero':
      return 'Every feasible point is optimal (z is constant 0)'
    case 'startOptimal':
      return 'Optimal at the start: every reduced cost is ≤ 0'
    case 'notOptimal':
      return `Not optimal: positive reduced cost for ${s.columns.join(', ')}`
    case 'optimal':
      return 'Optimal: all reduced costs ≤ 0'
    case 'alternative':
      return s.point
        ? `Optimal; nonbasic ${s.column} has reduced cost 0: alternative optimal corner at (${frText(s.point[0])}, ${frText(s.point[1])})`
        : `Optimal; nonbasic ${s.column} has reduced cost 0: an optimal ray (no limit on the step)`
  }
}

/** Corner reached by the pending step (entering column given), for the edge highlight; null when unbounded. */
export function nextPoint(t: Tableau, enter: number): V2 | null {
  const rt = ratioTest(t, enter)
  if (!rt.leaving) return null
  return pointNum(pivot(t, rt.leaving.row, enter))
}

/* ───────── i3-2: the degenerate (cycling) example ───────── */

export const CYCLE_NAMES = ['x1', 'x2', 'x3', 'x4', 'x5', 'x6', 'x7']

export function cycleTableau(): Tableau {
  return {
    names: CYCLE_NAMES,
    basis: [4, 5, 6],
    T: [
      fracs([[3, 4], -20, [1, 2], -6, 0, 0, 0, -3]),
      fracs([[1, 4], -8, -1, 9, 1, 0, 0, 0]),
      fracs([[1, 2], -12, [-1, 2], 3, 0, 1, 0, 0]),
      fracs([0, 0, 1, 0, 0, 0, 1, 1]),
    ],
  }
}

export const sameBasis = (a: number[], b: number[]): boolean => a.length === b.length && [...a].sort().join() === [...b].sort().join()

/** Index of an earlier basis equal to `bases[last]`, or −1. */
export function repeatedBasisIndex(bases: number[][]): number {
  const last = bases[bases.length - 1]
  for (let i = 0; i < bases.length - 1; i++) if (sameBasis(bases[i], last)) return i
  return -1
}

/* ───────── static figures ───────── */

/** f3-1: values of the basic variables as the entering variable y grows by Δ. */
export const F31_LINES = [
  { name: 's1', rhs: 10, slope: 2 },
  { name: 's2', rhs: 15, slope: 1 },
  { name: 's3', rhs: 8, slope: 1 },
  { name: 's4', rhs: 4, slope: 1 },
] as const
export const f31Value = (i: number, delta: number): number => F31_LINES[i].rhs - F31_LINES[i].slope * delta
export const F31_DELTA = 4

/** f3-3: Worked example 3.6 region and path. */
export const F33_CORNERS: V2[] = [
  [0, 0],
  [5, 0],
  [22 / 5, 9 / 5],
  [0, 4],
]

/** f3-4 right panel: region −x + y ≤ 2, x − 2y ≤ 2, x, y ≥ 0 cropped to [0, 8]². */
export const F34_RIGHT: V2[] = [
  [0, 0],
  [2, 0],
  [8, 3],
  [8, 8],
  [6, 8],
  [0, 2],
]
export const F34_LEFT_EDGE: [V2, V2] = [
  [2, 4],
  [4, 3],
]
export const f34EdgePoint = (delta: number): V2 => [2 + 2 * delta, 4 - delta]

/** f3-5: Worked example 3.9. */
export const F35_REGION: V2[] = [
  [8 / 5, 6 / 5],
  [4, 0],
  [6, 0],
  [0, 6],
]
export const F35_PHASE1: { p: V2; w: number; label: string }[] = [
  { p: [0, 0], w: -10, label: 'a1 = 4, a2 = 6' },
  { p: [2, 0], w: -2, label: 'infeasible: a1 = 2' },
  { p: [8 / 5, 6 / 5], w: 0, label: 'a1 = a2 = 0' },
]
export const F35_PHASE2: { p: V2; z: number }[] = [
  { p: [8 / 5, 6 / 5], z: 22 / 5 },
  { p: [4, 0], z: 8 },
  { p: [6, 0], z: 12 },
]
