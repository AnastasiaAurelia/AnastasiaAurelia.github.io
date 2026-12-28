/** UC07 chapter 6 — integer programming formulations: lattice points, logic corners, piecewise cost, big-M. */
import { solveLp3, type Vec3 } from './lp-enum'

/* ───────────────────────── f6-1: LP corner versus integer optimum ───────────────────────── */

export const F61_FORM1_FEASIBLE = (x: number, y: number): boolean => 5 * x + 8 * y <= 24 + 1e-9
export const F61_FORM2_FEASIBLE = (x: number, y: number): boolean => x + y <= 4 + 1e-9 && 2 * x + 3 * y <= 9 + 1e-9

/** Integer points (x, y ≥ 0) satisfying formulation 1 — the same set as for formulation 2. */
export function f61IntegerPoints(): [number, number][] {
  const out: [number, number][] = []
  for (let x = 0; x <= 5; x++) for (let y = 0; y <= 4; y++) if (F61_FORM1_FEASIBLE(x, y)) out.push([x, y])
  return out
}

export const f61Value = (x: number, y: number): number => 3 * x + 4 * y
export const F61_LP_CORNER: [number, number] = [4.8, 0]
export const F61_REGION1: [number, number][] = [[0, 0], [4.8, 0], [0, 3]]
export const F61_REGION2: [number, number][] = [[0, 0], [4, 0], [3, 1], [0, 3]]

/* ───────────────────────── f6-2: logical rules on two binaries ───────────────────────── */

export type CornerKey = '00' | '10' | '01' | '11'
export const CORNERS: [number, number][] = [[0, 0], [1, 0], [0, 1], [1, 1]]

export interface LogicRule {
  id: 'not-both' | 'implies' | 'at-least-one' | 'exactly-one'
  title: string
  /** text of the inequality or equation under the panel */
  text: string
  holds: (xi: number, xj: number) => boolean
  /** boundary line a·xi + b·xj = c as a point and a direction in the (xi, xj) plane */
  line: { p: [number, number]; d: [number, number] }
  /** vertices of the (clipped) allowed half-plane, or null for an equation */
  half: [number, number][] | null
}

const BOX = { lo: -0.25, hi: 1.25 }
export const F62_BOX = BOX

export const LOGIC_RULES: LogicRule[] = [
  {
    id: 'not-both',
    title: 'not both',
    text: 'x_i + x_j ≤ 1',
    holds: (a, b) => a + b <= 1 + 1e-9,
    line: { p: [1, 0], d: [-1, 1] },
    // below the line x_i + x_j = 1 inside the box
    half: [[BOX.lo, BOX.lo], [BOX.hi, BOX.lo], [BOX.hi, 1 - BOX.hi], [BOX.lo, 1 - BOX.lo]],
  },
  {
    id: 'implies',
    title: 'if i then j',
    text: 'x_i ≤ x_j',
    holds: (a, b) => a <= b + 1e-9,
    line: { p: [0, 0], d: [1, 1] },
    // x_j ≥ x_i: the part above the diagonal
    half: [[BOX.lo, BOX.lo], [BOX.hi, BOX.hi], [BOX.lo, BOX.hi]],
  },
  {
    id: 'at-least-one',
    title: 'at least one',
    text: 'x_i + x_j ≥ 1',
    holds: (a, b) => a + b >= 1 - 1e-9,
    line: { p: [1, 0], d: [-1, 1] },
    half: [[BOX.hi, 1 - BOX.hi], [BOX.hi, BOX.hi], [1 - BOX.hi, BOX.hi]],
  },
  {
    id: 'exactly-one',
    title: 'exactly one',
    text: 'x_i + x_j = 1',
    holds: (a, b) => Math.abs(a + b - 1) < 1e-9,
    line: { p: [1, 0], d: [-1, 1] },
    half: null,
  },
]

export const allowedCorners = (r: LogicRule): [number, number][] => CORNERS.filter(([a, b]) => r.holds(a, b))
export const forbiddenCorners = (r: LogicRule): [number, number][] => CORNERS.filter(([a, b]) => !r.holds(a, b))

/* ───────────────────────── f6-3: piecewise cost with binary selectors ───────────────────────── */

export const PIECES = [
  { id: 1, lo: 0, hi: 3, f: (x: number) => 2 * x, text: 'w1 = 1: 0 ≤ x1 ≤ 3' },
  { id: 2, lo: 4, hi: 7, f: (x: number) => 9 - x, text: 'w2 = 1: 4 ≤ x2 ≤ 7' },
  { id: 3, lo: 8, hi: 9, f: (x: number) => -5 + x, text: 'w3 = 1: 8 ≤ x3 ≤ 9' },
] as const

/** The cost function; NaN in the gaps (the function is undefined there, only integers 0..9 are allowed). */
export function pieceCost(x: number): number {
  for (const p of PIECES) if (x >= p.lo && x <= p.hi) return p.f(x)
  return NaN
}

export const pieceOf = (x: number): number => PIECES.find((p) => x >= p.lo && x <= p.hi)?.id ?? 0

export const piecePoints = (id: 1 | 2 | 3): [number, number][] => {
  const p = PIECES[id - 1]
  const out: [number, number][] = []
  for (let x = p.lo; x <= p.hi; x++) out.push([x, p.f(x)])
  return out
}

/* ───────────────────────── i6-1: either-or with big-M ───────────────────────── */

export const BOX_N = 8
export const M_A_STAR = 18
export const M_B_STAR = 12
export const M_DEFAULTS = { a: 18, b: 12 }

export const condA = (x: number, y: number): boolean => 2 * x + y <= 6
export const condB = (x: number, y: number): boolean => x + 2 * y >= 12
export const isTrue = (x: number, y: number): boolean => condA(x, y) || condB(x, y)

/** What happens to one point for w = 0 and w = 1: which of the two big-M constraints hold. */
export interface WTest {
  w: 0 | 1
  first: boolean // 2x + y ≤ 6 + M_A (1 − w)
  second: boolean // x + 2y ≥ 12 − M_B w
  ok: boolean
  firstRhs: number
  secondRhs: number
}

export function wTests(x: number, y: number, MA: number, MB: number): [WTest, WTest] {
  const mk = (w: 0 | 1): WTest => {
    const firstRhs = 6 + MA * (1 - w)
    const secondRhs = 12 - MB * w
    const first = 2 * x + y <= firstRhs
    const second = x + 2 * y >= secondRhs
    return { w, first, second, ok: first && second, firstRhs, secondRhs }
  }
  return [mk(0), mk(1)]
}

export const isKept = (x: number, y: number, MA: number, MB: number): boolean => wTests(x, y, MA, MB).some((t) => t.ok)

export interface BigMResult {
  total: number
  kept: number
  lost: [number, number][]
  /** all lattice points of the box that satisfy A or B */
  truePoints: [number, number][]
  exact: boolean
}

export function bigM(MA: number, MB: number): BigMResult {
  const truePoints: [number, number][] = []
  const lost: [number, number][] = []
  let kept = 0
  for (let x = 0; x <= BOX_N; x++) {
    for (let y = 0; y <= BOX_N; y++) {
      if (!isTrue(x, y)) continue
      truePoints.push([x, y])
      if (isKept(x, y, MA, MB)) kept++
      else lost.push([x, y])
    }
  }
  return { total: truePoints.length, kept, lost, truePoints, exact: lost.length === 0 }
}

/** "(8, 8)", "(0, 0), (8, 8)" … at most `limit` points, then "and k more". */
export function lostText(lost: [number, number][], limit = 10): string {
  const shown = lost.slice(0, limit).map(([x, y]) => `(${x}, ${y})`).join(', ')
  return lost.length > limit ? `${shown} and ${lost.length - limit} more` : shown
}

/* ───────────────────────── i6-2: fixed-charge relaxation ───────────────────────── */

export const FC = {
  profit: [12, 13, 15] as Vec3,
  setup: [40, 30, 50] as Vec3,
  hours: [3, 2, 4] as Vec3,
  paper: [1, 2, 1] as Vec3,
  hoursCap: 60,
  paperCap: 30,
  integerOptimum: 202,
  integerPlan: [14, 8, 0] as Vec3,
  tightM: [20, 15, 15] as Vec3,
  minCommonM: 20,
}

export interface FcRelaxation {
  kind: 'ok'
  M: Vec3
  effective: Vec3
  x: Vec3
  w: Vec3
  bound: number
  gap: number
  alternatives: boolean
}

/** LP relaxation bound of the linking constraints x_j ≤ M_j w_j, 0 ≤ w_j ≤ 1: maximise Σ (p_j − s_j/M_j) x_j. */
export function fixedChargeRelaxation(M: Vec3): FcRelaxation | { kind: 'invalid'; reason: string } {
  if (M.some((m) => !Number.isFinite(m) || m <= 0)) return { kind: 'invalid', reason: 'M must be positive' }
  // each M_j must reach the most batches of product j that the resources allow (20, 15, 15), else feasible plans are cut off
  if (M.some((m, j) => m < FC.tightM[j] - 1e-9)) return { kind: 'invalid', reason: 'M below the largest feasible batch count cuts off feasible plans: the model is no longer correct' }
  const eff = FC.profit.map((p, j) => p - FC.setup[j] / M[j]) as Vec3
  const A = [
    [FC.hours[0], FC.hours[1], FC.hours[2]],
    [FC.paper[0], FC.paper[1], FC.paper[2]],
    [-1, 0, 0], [0, -1, 0], [0, 0, -1],
    [1, 0, 0], [0, 1, 0], [0, 0, 1],
  ]
  const b = [FC.hoursCap, FC.paperCap, 0, 0, 0, M[0], M[1], M[2]]
  const r = solveLp3(eff, A, b)
  if (r.kind !== 'optimal') return { kind: 'invalid', reason: 'infeasible' }
  const x = r.x
  return {
    kind: 'ok',
    M,
    effective: eff,
    x,
    w: [x[0] / M[0], x[1] / M[1], x[2] / M[2]],
    bound: r.z,
    gap: r.z - FC.integerOptimum,
    alternatives: r.alternatives,
  }
}

/** Bound for a common M in all three linking constraints. */
export const sameM = (M: number): Vec3 => [M, M, M]
