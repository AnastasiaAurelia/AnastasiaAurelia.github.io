/**
 * UC09 chapter 7 — pure maths for f7-1 … f7-4, i7-1 and i7-2.
 *  - Pottery (2 variables): exact vertex enumeration, shadow prices as one-sided differences (spec formula).
 *  - Jordan Alloy (4 variables, 3 constraints): optimal basic solution by enumerating all 35 bases, plus the exact
 *    piecewise-linear value function in the copper availability.
 */

export type V2 = [number, number]

const FEAS = 1e-9
const SAME = 1e-7

/** a·x <= b */
export interface Row {
  a: V2
  b: number
}

const NONNEG: Row[] = [
  { a: [-1, 0], b: 0 },
  { a: [0, -1], b: 0 },
]

const clean = (v: number): number => (Math.abs(v) < 1e-9 ? 0 : v)
/** Round to two decimals; never −0. */
export const round2 = (v: number): number => {
  const r = Math.round(v * 100) / 100
  return r === 0 ? 0 : r
}

/** Vertices (counter-clockwise, origin first when it is a vertex) of {x : rows, x >= 0}. */
export function polygonVertices(rows: Row[]): V2[] {
  const all = [...rows, ...NONNEG]
  const pts: V2[] = []
  for (let i = 0; i < all.length; i++) {
    for (let j = i + 1; j < all.length; j++) {
      const [a1, a2] = [all[i].a, all[j].a]
      const det = a1[0] * a2[1] - a1[1] * a2[0]
      if (Math.abs(det) < 1e-12) continue
      const x = (all[i].b * a2[1] - all[j].b * a1[1]) / det
      const y = (a1[0] * all[j].b - a2[0] * all[i].b) / det
      if (!all.every((r) => r.a[0] * x + r.a[1] * y <= r.b + FEAS * (1 + Math.abs(r.b)))) continue
      if (pts.some((p) => Math.hypot(p[0] - x, p[1] - y) < SAME)) continue
      pts.push([clean(x), clean(y)])
    }
  }
  if (pts.length < 3) return pts
  const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length
  const cy = pts.reduce((s, p) => s + p[1], 0) / pts.length
  pts.sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx))
  const o = pts.findIndex((p) => p[0] === 0 && p[1] === 0)
  return o > 0 ? [...pts.slice(o), ...pts.slice(0, o)] : pts
}

/* ───────────────────────── pottery ───────────────────────── */

export interface PotteryParams {
  C: number
  L: number
  M: number
  p1: number
  p2: number
}

export const POTTERY_DEFAULT: PotteryParams = { C: 120, L: 70, M: 45, p1: 30, p2: 36 }
export const POTTERY_LIMITS = { C: [60, 160], L: [30, 100], M: [20, 80], p1: [10, 80], p2: [10, 80] } as const
export const POTTERY_NAMES = ['clay', 'labour', 'rack'] as const
/** Fixed region of figure f7-1 (the five corners and their profits at 30, 36). */
export const POTTERY_CORNERS: V2[] = [
  [0, 0],
  [45, 0],
  [45, 10],
  [30, 20],
  [0, 35],
]

export const potteryRows = (p: PotteryParams): Row[] => [
  { a: [2, 3], b: p.C },
  { a: [1, 2], b: p.L },
  { a: [1, 0], b: p.M },
]

export const potteryVertices = (p: PotteryParams): V2[] => polygonVertices(potteryRows(p))
export const profitAt = (p: PotteryParams, v: V2): number => p.p1 * v[0] + p.p2 * v[1]

/** Optimal profit (maximum of the objective over all vertices). */
export function potteryZ(p: PotteryParams): number {
  const vs = potteryVertices(p)
  return vs.length ? Math.max(...vs.map((v) => profitAt(p, v))) : 0
}

export interface PotteryResult {
  vertices: V2[]
  /** Vertex shown (the first in counter-clockwise order from the origin among the tied optima). */
  plan: V2
  z: number
  /** Every vertex earning z. More than one: alternative optima. */
  ties: V2[]
  alternative: boolean
  slack: number[]
  binding: boolean[]
  /** Three or more of the five boundary lines meet at the plan. */
  degenerate: boolean
  /** (z(b + 0.01) − z(b)) / 0.01 rounded to two decimals; null when the optimum is not unique. */
  shadow: (number | null)[]
}

export function solvePottery(p: PotteryParams): PotteryResult {
  const vertices = potteryVertices(p)
  const vals = vertices.map((v) => profitAt(p, v))
  const z = Math.max(...vals)
  const ties = vertices.filter((_, i) => vals[i] >= z - SAME * (1 + Math.abs(z)))
  const plan = ties[0]
  const rows = potteryRows(p)
  const slack = rows.map((r) => clean(r.b - (r.a[0] * plan[0] + r.a[1] * plan[1])))
  const binding = slack.map((s) => s < 1e-7)
  const tight = binding.filter(Boolean).length + (plan[0] < 1e-7 ? 1 : 0) + (plan[1] < 1e-7 ? 1 : 0)
  const alternative = ties.length > 1
  const keys: ('C' | 'L' | 'M')[] = ['C', 'L', 'M']
  const shadow = keys.map((k) => (alternative ? null : round2((potteryZ({ ...p, [k]: p[k] + 0.01 }) - z) / 0.01)))
  return { vertices, plan, z, ties, alternative, slack, binding, degenerate: tight > 2, shadow }
}

/** Optimal profit against the clay availability C = 0, step, …, 160 at the other current settings. */
export function clayCurve(p: PotteryParams, step = 0.5): [number, number][] {
  const out: [number, number][] = []
  for (let C = 0; C <= 160 + 1e-9; C += step) out.push([C, potteryZ({ ...p, C })])
  return out
}

/** Smallest frame (multiples of 15 and 5, at least 75 × 45) holding the whole region. */
export function potteryFrame(vs: V2[]): { x: number; y: number } {
  const mx = Math.max(0, ...vs.map((v) => v[0]))
  const my = Math.max(0, ...vs.map((v) => v[1]))
  return { x: Math.max(75, Math.ceil(mx / 15 - 1e-9) * 15), y: Math.max(45, Math.ceil(my / 5 - 1e-9) * 5) }
}

/* ───────────────────────── Jordan Alloy ───────────────────────── */

export const JORDAN_PROFIT = [35, 47, 60, 140]
export const JORDAN_A = [
  [0.3, 0.4, 0.1, 0.15],
  [0.3, 0.1, 0.25, 0.4],
  [0.4, 0.5, 0.65, 0.45],
]
export const JORDAN_AVAIL = [600, 400, 800]
export const JORDAN_METALS = ['Aluminum', 'Copper', 'Magnesium'] as const

/** Solves M x = b by Gaussian elimination with partial pivoting; null when singular. */
function solveLinear(M: number[][], b: number[]): number[] | null {
  const n = b.length
  const A = M.map((r, i) => [...r, b[i]])
  for (let c = 0; c < n; c++) {
    let p = c
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r
    if (Math.abs(A[p][c]) < 1e-10) return null
    ;[A[c], A[p]] = [A[p], A[c]]
    for (let r = 0; r < n; r++) {
      if (r === c) continue
      const f = A[r][c] / A[c][c]
      for (let k = c; k <= n; k++) A[r][k] -= f * A[c][k]
    }
  }
  return A.map((r, i) => r[n] / r[i])
}

export interface JordanResult {
  z: number
  /** W, X, Y, Z in tons per month. */
  plan: number[]
  used: number[]
  slack: number[]
}

/** Optimal Jordan Alloy plan for the given availabilities (best feasible basis among all C(7,3) = 35). */
export function solveJordan(copper: number, aluminum = 600, magnesium = 800): JordanResult {
  const b = [aluminum, copper, magnesium]
  const col = (j: number): number[] => (j < 4 ? JORDAN_A.map((r) => r[j]) : [0, 1, 2].map((i) => (i === j - 4 ? 1 : 0)))
  const cost = (j: number) => (j < 4 ? JORDAN_PROFIT[j] : 0)
  let best: { z: number; x: number[] } | null = null
  for (let i = 0; i < 7; i++) {
    for (let j = i + 1; j < 7; j++) {
      for (let k = j + 1; k < 7; k++) {
        const idx = [i, j, k]
        const cols = idx.map(col)
        const xb = solveLinear([0, 1, 2].map((r) => cols.map((c) => c[r])), b)
        if (!xb || xb.some((v) => v < -FEAS)) continue
        const z = idx.reduce((s, v, n) => s + cost(v) * xb[n], 0)
        if (!best || z > best.z + 1e-9) {
          const x = new Array(7).fill(0)
          idx.forEach((v, n) => (x[v] = Math.max(0, xb[n])))
          best = { z, x }
        }
      }
    }
  }
  const plan = best ? best.x.slice(0, 4).map(clean) : [0, 0, 0, 0]
  const used = JORDAN_A.map((r) => r.reduce((s, a, j) => s + a * plan[j], 0))
  return { z: best ? Math.max(0, best.z) : 0, plan, used, slack: b.map((v, i) => clean(v - used[i])) }
}

/** Exact value function in the copper availability: breakpoints, slopes and values at the breakpoints. */
export const JORDAN_BP = [0, 150, 4600 / 21, 6400 / 9]
export const JORDAN_SLOPE = [470, 9790 / 29, 9770 / 31, 0]
export const JORDAN_Z0 = [0, 70500, 1970000 / 21, 2240000 / 9]
export const COPPER_MAX = 1200
/** Distance within which a copper availability counts as a breakpoint. */
export const BP_TOL = 0.005

export interface JordanPiece {
  /** Index of the piece to the right of t (the piece t stands on; at a breakpoint the one starting there). */
  k: number
  lo: number
  /** Infinity for the last piece. */
  hi: number
  slopeRight: number
  /** Slope of the piece to the left when t is a breakpoint (150, 219.05, 711.11), else null. */
  slopeLeft: number | null
  breakpoint: boolean
}

export function jordanPiece(t: number): JordanPiece {
  let k = 0
  for (let j = 1; j < JORDAN_BP.length; j++) if (t >= JORDAN_BP[j] - BP_TOL) k = j
  const breakpoint = k > 0 && Math.abs(t - JORDAN_BP[k]) <= BP_TOL
  return {
    k,
    lo: JORDAN_BP[k],
    hi: k + 1 < JORDAN_BP.length ? JORDAN_BP[k + 1] : Infinity,
    slopeRight: JORDAN_SLOPE[k],
    slopeLeft: breakpoint ? JORDAN_SLOPE[k - 1] : null,
    breakpoint,
  }
}

/** Exact optimal contribution on the piecewise-linear curve. */
export function jordanValue(t: number): number {
  const { k } = jordanPiece(t)
  return JORDAN_Z0[k] + JORDAN_SLOPE[k] * (t - JORDAN_BP[k])
}

/** Corner points of the curve over [0, COPPER_MAX]. */
export const jordanCurvePoints = (): V2[] => [...JORDAN_BP.map((t, i): V2 => [t, JORDAN_Z0[i]]), [COPPER_MAX, JORDAN_Z0[3]]]

/** Shadow prices (aluminum, copper, magnesium) at the given copper availability, forward difference with h = 0.001. */
export function jordanShadow(t = 400): number[] {
  const z = solveJordan(t).z
  const h = 0.001
  return [
    round2((solveJordan(t, 600 + h).z - z) / h),
    round2((solveJordan(t + h).z - z) / h),
    round2((solveJordan(t, 600, 800 + h).z - z) / h),
  ]
}

/* ───────────────────────── f7-4 panels ───────────────────────── */

/** Panel D region {x1 − x2 <= 1, x >= 0} inside the box [0, 6]²: counter-clockwise. */
export const UNBOUNDED_POLY: V2[] = [
  [0, 0],
  [1, 0],
  [6, 5],
  [6, 6],
  [0, 6],
]
