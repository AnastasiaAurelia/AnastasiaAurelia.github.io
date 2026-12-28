/**
 * UC01 chapter 8 — pure mathematics for projections and least squares: the projection explorer (i8-1), the
 * perspective drawing of Worked example 8.4 (f8-2), the line fitter (f8-3, i8-2) and the team-ratings
 * example on a graph (f8-4). f8-1 is a schematic whose coordinates are fixed constants.
 */
import type { V2 } from '../../geometry'

export const clean = (v: number): number => (Math.abs(v) < 1e-12 ? 0 : v)
const snap1 = (v: number): number => Number((Math.round(v * 10) / 10).toFixed(6))

/* ───────────────────────── f8-1 schematic coordinates ───────────────────────── */

export const G81 = {
  oL: [3.1, 2.5] as V2,
  oR: [9.9, 2.5] as V2,
  rowFloor: [[0.6, 1.6], [4.6, 1.6], [5.6, 3.4], [1.6, 3.4]] as V2[],
  colFloor: [[7.4, 1.6], [11.4, 1.6], [12.4, 3.4], [8.4, 3.4]] as V2[],
  xr: [4.5, 2.9] as V2,
  xn: [3.1, 4.6] as V2,
  x: [4.5, 5.0] as V2,
  ax: [11.3, 2.2] as V2,
}

/* ───────────────────────── i8-1: projection onto a line ───────────────────────── */

export const PROJ_LIMIT = 4
export const PROJ_DEFAULT = { a: [2, 1] as V2, b: [1, 3] as V2 }
export const PROJ_PRESETS = {
  stretch: { a: [4, 2] as V2, b: [1, 3] as V2 },
  reverse: { a: [-2, -1] as V2, b: [1, 3] as V2 },
  perpendicular: { a: [2, 1] as V2, b: [-1, 2] as V2 },
}

export type ProjCase = 'a-zero' | 'b-zero' | 'perpendicular' | 'on-line' | 'general'

export interface Projection {
  kase: ProjCase
  aTb: number
  aTa: number
  /** NaN when a is (nearly) zero. */
  xhat: number
  p: V2
  e: V2
  aTe: number
  bb: number
  pp: number
  ee: number
  P: number[][]
  /** I − P. */
  Q: number[][]
  cos: number
  thetaDeg: number
  showMarker: boolean
}

const NAN2: V2 = [NaN, NaN]
export function projection(a: V2, b: V2): Projection {
  const aTb = a[0] * b[0] + a[1] * b[1]
  const aTa = a[0] * a[0] + a[1] * a[1]
  const bb = b[0] * b[0] + b[1] * b[1]
  if (Math.sqrt(aTa) < 0.05) {
    const nanM = [[NaN, NaN], [NaN, NaN]]
    return { kase: 'a-zero', aTb, aTa, xhat: NaN, p: NAN2, e: NAN2, aTe: NaN, bb, pp: NaN, ee: NaN, P: nanM, Q: nanM, cos: NaN, thetaDeg: NaN, showMarker: false }
  }
  const xhat = aTb / aTa
  const p: V2 = [xhat * a[0], xhat * a[1]]
  const e: V2 = [b[0] - p[0], b[1] - p[1]]
  const ee = e[0] * e[0] + e[1] * e[1]
  const pp = xhat * xhat * aTa
  const P = [[a[0] * a[0] / aTa, a[0] * a[1] / aTa], [a[0] * a[1] / aTa, a[1] * a[1] / aTa]]
  const Q = [[a[1] * a[1] / aTa, -a[0] * a[1] / aTa], [-a[0] * a[1] / aTa, a[0] * a[0] / aTa]]
  const bLen = Math.sqrt(bb)
  const cos = bLen < 0.005 ? NaN : Math.max(-1, Math.min(1, aTb / (Math.sqrt(aTa) * bLen)))
  const kase: ProjCase = bLen < 0.005 ? 'b-zero' : Math.abs(aTb) < 0.005 ? 'perpendicular' : Math.sqrt(ee) < 0.005 ? 'on-line' : 'general'
  const thetaDeg = Number.isNaN(cos) ? NaN : (Math.acos(cos) * 180) / Math.PI
  const pLen = Math.sqrt(pp)
  return {
    kase,
    aTb,
    aTa,
    xhat,
    p: [clean(p[0]), clean(p[1])],
    e: [clean(e[0]), clean(e[1])],
    aTe: clean(a[0] * e[0] + a[1] * e[1]),
    bb,
    pp,
    ee,
    P,
    Q,
    cos,
    thetaDeg,
    showMarker: Math.sqrt(ee) >= 0.05 && pLen >= 0.05,
  }
}

export function projMessage(k: ProjCase): string | null {
  switch (k) {
    case 'a-zero':
      return 'a must be a nonzero vector: the zero vector does not determine a line.'
    case 'b-zero':
      return 'b = 0: its projection is 0.'
    case 'perpendicular':
      return 'b is perpendicular to a: p = 0 and e = b.'
    case 'on-line':
      return 'b lies on the line: p = b and e = 0.'
    default:
      return null
  }
}

/* ───────────────────────── f8-2: 3-D perspective ───────────────────────── */

export const G82 = {
  a1: [1, 1, 0],
  a2: [0, 1, 1],
  b: [3, 0, 3],
}
const dot3 = (u: number[], v: number[]): number => u[0] * v[0] + u[1] * v[1] + u[2] * v[2]
const U_VIEW = [1 / Math.SQRT2, 1 / Math.SQRT2, 0]
const N_VIEW = [1 / Math.sqrt(3), -1 / Math.sqrt(3), 1 / Math.sqrt(3)]
const W_VIEW = [-1 / Math.sqrt(6), 1 / Math.sqrt(6), 2 / Math.sqrt(6)]
/** Orthographic view: X = v·u, Y = 0.5 (v·w) + 0.866 (v·n̂). */
export function view3(v: number[]): V2 {
  return [dot3(v, U_VIEW), 0.5 * dot3(v, W_VIEW) + 0.866 * dot3(v, N_VIEW)]
}
export const comb3 = (s: number, u: number[], t: number, v: number[]): number[] => u.map((x, i) => s * x + t * v[i])

/** Projection of b onto the span of the columns a1, a2 by the 2 × 2 normal equations. */
export function projectOntoPlane(a1: number[], a2: number[], b: number[]) {
  const g11 = dot3(a1, a1)
  const g12 = dot3(a1, a2)
  const g22 = dot3(a2, a2)
  const r1 = dot3(a1, b)
  const r2 = dot3(a2, b)
  const det = g11 * g22 - g12 * g12
  const x1 = (g22 * r1 - g12 * r2) / det
  const x2 = (g11 * r2 - g12 * r1) / det
  const p = comb3(x1, a1, x2, a2)
  const e = b.map((v, i) => v - p[i])
  return { gram: [[g11, g12], [g12, g22]], rhs: [r1, r2], xhat: [x1, x2], p, e, bb: dot3(b, b), pp: dot3(p, p), ee: dot3(e, e) }
}
export const F82_PATCH: V2[] = [[-0.6, -0.6], [1.8, -0.6], [1.8, 1.8], [-0.6, 1.8]].map(([s, t]) => view3(comb3(s, G82.a1, t, G82.a2)))

/* ───────────────────────── least squares line (f8-3, i8-2) ───────────────────────── */

export const FIT_WINDOW = { t: [-1, 7] as [number, number], b: [-2, 8] as [number, number] }
export const FIT_DEFAULT: V2[] = [[0, 1], [1, 1], [2, 2], [3, 4]]
export const FIT_MIN = 3
export const FIT_MAX = 6

export interface LineFit {
  S0: number
  S1: number
  S2: number
  T0: number
  T1: number
  det: number
  singular: boolean
  C: number
  D: number
  p: number[]
  e: number[]
  sse: number
  sumE: number
  sumTE: number
  centre: V2
  exact: boolean
}

export function fitLine(pts: V2[]): LineFit {
  const S0 = pts.length
  const S1 = pts.reduce((s, q) => s + q[0], 0)
  const S2 = pts.reduce((s, q) => s + q[0] * q[0], 0)
  const T0 = pts.reduce((s, q) => s + q[1], 0)
  const T1 = pts.reduce((s, q) => s + q[0] * q[1], 0)
  const det = S0 * S2 - S1 * S1
  const centre: V2 = [S1 / S0, T0 / S0]
  if (det < 1e-9) {
    return { S0, S1, S2, T0, T1, det, singular: true, C: NaN, D: NaN, p: pts.map(() => NaN), e: pts.map(() => NaN), sse: NaN, sumE: NaN, sumTE: NaN, centre, exact: false }
  }
  const C = (S2 * T0 - S1 * T1) / det
  const D = (S0 * T1 - S1 * T0) / det
  const p = pts.map((q) => C + D * q[0])
  const e = pts.map((q, i) => clean(q[1] - p[i]))
  const sse = e.reduce((s, v) => s + v * v, 0)
  return {
    S0,
    S1,
    S2,
    T0,
    T1,
    det,
    singular: false,
    C,
    D,
    p,
    e,
    sse,
    sumE: clean(e.reduce((s, v) => s + v, 0)),
    sumTE: clean(e.reduce((s, v, i) => s + pts[i][0] * v, 0)),
    centre,
    exact: sse < 1e-9,
  }
}

export interface OriginFit {
  S2: number
  degenerate: boolean
  D: number
  e: number[]
  sse: number
  sumE: number
  sumTE: number
}

/** The model b = D t (no intercept). */
export function fitOrigin(pts: V2[]): OriginFit {
  const S2 = pts.reduce((s, q) => s + q[0] * q[0], 0)
  const T1 = pts.reduce((s, q) => s + q[0] * q[1], 0)
  if (S2 < 1e-9) return { S2, degenerate: true, D: NaN, e: pts.map(() => NaN), sse: NaN, sumE: NaN, sumTE: NaN }
  const D = T1 / S2
  const e = pts.map((q) => clean(q[1] - D * q[0]))
  return {
    S2,
    degenerate: false,
    D,
    e,
    sse: e.reduce((s, v) => s + v * v, 0),
    sumE: clean(e.reduce((s, v) => s + v, 0)),
    sumTE: clean(e.reduce((s, v, i) => s + pts[i][0] * v, 0)),
  }
}

export interface TrialResult {
  sse: number
  gap: number
  /** ‖A(x̂ − x_tr)‖² — always equal to the gap for the full model. */
  check: number
  errors: number[]
}

export function trialLine(pts: V2[], fit: LineFit, Ctr: number, Dtr: number): TrialResult {
  const errors = pts.map((q) => q[1] - Ctr - Dtr * q[0])
  const sse = errors.reduce((s, v) => s + v * v, 0)
  const check = pts.reduce((s, q) => s + (fit.C - Ctr + (fit.D - Dtr) * q[0]) ** 2, 0)
  return { sse, gap: sse - fit.sse, check, errors }
}

/** New point for "Add point": t = min(6.5, max tᵢ + 1), b = b̄ rounded to 0.1. */
export function newPoint(pts: V2[]): V2 {
  const t = Math.min(6.5, Math.max(...pts.map((q) => q[0])) + 1)
  const bbar = pts.reduce((s, q) => s + q[1], 0) / pts.length
  return [snap1(t), snap1(bbar)]
}

/** Snap to multiples of 0.1 and clamp to the plotting window. */
export const clampFitPoint = (q: V2): V2 => [
  snap1(Math.min(FIT_WINDOW.t[1], Math.max(FIT_WINDOW.t[0], q[0]))),
  snap1(Math.min(FIT_WINDOW.b[1], Math.max(FIT_WINDOW.b[0], q[1]))),
]

/* ───────────────────────── f8-4: ratings on a graph ───────────────────────── */

export const TEAM_POS: V2[] = [[0, 0], [4, 0], [2, 3.2]]
/** Loser → winner, margins 3, 1, 2. */
export const TEAM_EDGES: [number, number][] = [[1, 2], [2, 3], [1, 3]]
export const TEAM_MARGINS = [3, 1, 2]
export const TEAM_A: number[][] = [[-1, 1, 0], [0, -1, 1], [-1, 0, 1]]

/** Solve a small linear system by Gaussian elimination with partial pivoting. */
export function solveLinear(M: number[][], r: number[]): number[] {
  const n = M.length
  const a = M.map((row, i) => [...row, r[i]])
  for (let c = 0; c < n; c++) {
    let piv = c
    for (let i = c + 1; i < n; i++) if (Math.abs(a[i][c]) > Math.abs(a[piv][c])) piv = i
    ;[a[c], a[piv]] = [a[piv], a[c]]
    for (let i = c + 1; i < n; i++) {
      const f = a[i][c] / a[c][c]
      for (let j = c; j <= n; j++) a[i][j] -= f * a[c][j]
    }
  }
  const x = Array(n).fill(0)
  for (let i = n - 1; i >= 0; i--) {
    let s = a[i][n]
    for (let j = i + 1; j < n; j++) s -= a[i][j] * x[j]
    x[i] = s / a[i][i]
  }
  return x
}

/** Least squares ratings with team 1 grounded (x1 = 0): normal equations on the remaining columns. */
export function teamRatings() {
  const cols = [1, 2]
  const A2 = TEAM_A.map((row) => cols.map((j) => row[j]))
  const G = [0, 1].map((i) => [0, 1].map((j) => A2.reduce((s, row) => s + row[i] * row[j], 0)))
  const rhs = [0, 1].map((i) => A2.reduce((s, row, k) => s + row[i] * TEAM_MARGINS[k], 0))
  const [x2, x3] = solveLinear(G, rhs)
  const x = [0, x2, x3]
  const predicted = TEAM_A.map((row) => row.reduce((s, v, j) => s + v * x[j], 0))
  const e = TEAM_MARGINS.map((m, k) => m - predicted[k])
  const mean = x.reduce((s, v) => s + v, 0) / 3
  return { x, centred: x.map((v) => v - mean), predicted, e, sse: e.reduce((s, v) => s + v * v, 0), centroid: [(TEAM_POS[0][0] + TEAM_POS[1][0] + TEAM_POS[2][0]) / 3, (TEAM_POS[0][1] + TEAM_POS[1][1] + TEAM_POS[2][1]) / 3] as V2 }
}

/** Signed area of a polygon (positive = counter-clockwise). */
export function signedArea(pts: V2[]): number {
  return pts.reduce((s, p, i) => {
    const q = pts[(i + 1) % pts.length]
    return s + (p[0] * q[1] - q[0] * p[1]) / 2
  }, 0)
}
