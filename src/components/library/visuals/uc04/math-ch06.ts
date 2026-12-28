/**
 * UC04 chapter 6 — pure mathematics for f6-1 … f6-5, i6-1 and i6-2 (critical points, second-derivative test,
 * constrained extremes on a rectangle, least squares).
 */
import { fmt } from '../../viz-kit'
import type { Fn2, V2 } from './math-ch05'

export type { Fn2, V2 }

/* ───────────── f6-1: bowl, dome, saddle ───────────── */

export const bowl6: Fn2 = (x, y) => x * x + y * y
export const dome6: Fn2 = (x, y) => 4 - x * x - y * y
export const saddle6: Fn2 = (x, y) => x * x - y * y
export const F61_BOWL_LEVELS = [0.5, 1, 2, 3, 4]
export const F61_DOME_LEVELS = [3.5, 3, 2, 1, 0]
export const F61_SADDLE_LEVELS = [-3, -2, -1, 0, 1, 2, 3]
/** z-height of the horizontal tangent plane at the critical point, and the plane square [−1, 1]². */
export const F61_PLANE_Z = { bowl: 0, dome: 4, saddle: 0 } as const

/* ───────────── f6-2: x³ + y³ − 6xy ───────────── */

export const folium: Fn2 = (x, y) => x * x * x + y * y * y - 6 * x * y
export const foliumFx: Fn2 = (x, y) => 3 * x * x - 6 * y
export const foliumFy: Fn2 = (x, y) => 3 * y * y - 6 * x
export const F62_LEVELS = [-7.9, -7.5, -7, -6, -4, -2, 0, 2, 4, 8, 16]
export const F62_CRITICAL: { at: V2; kind: 'saddle' | 'minimum'; f: number }[] = [
  { at: [0, 0], kind: 'saddle', f: 0 },
  { at: [2, 2], kind: 'minimum', f: -8 },
]
/** Second-derivative test data at (x, y): A = f_xx = 6x, B = f_xy = −6, C = f_yy = 6y. */
export const foliumAbc = (x: number, y: number) => ({ A: 6 * x, B: -6, C: 6 * y })

/* ───────────── i6-1: w = a x² + b x y + c y² ───────────── */

export const I61_DEFAULT = { a: 1, b: 4, c: 3, theta: 0 }
export const I61_PRESETS = {
  minimum: { a: 2, b: 6, c: 5 },
  saddle: { a: 1, b: 4, c: 3 },
  degenerate: { a: 1, b: 2, c: 1 },
} as const
export const I61_TOL = 1e-9
export const I61_POS_LEVELS = [0.5, 1, 2, 4]
export const I61_NEG_LEVELS = [-0.5, -1, -2, -4]

export const quadForm = (a: number, b: number, c: number): Fn2 => (x, y) => a * x * x + b * x * y + c * y * y
/** w(cos θ, sin θ) with θ in degrees. */
export const directionValue = (a: number, b: number, c: number, thetaDeg: number): number => {
  const t = (thetaDeg * Math.PI) / 180
  const cs = Math.cos(t)
  const sn = Math.sin(t)
  return a * cs * cs + b * cs * sn + c * sn * sn
}

export interface ZeroLine {
  /** Direction of the line (not normalised). */
  dir: V2
  /** "x = −1.00y", "y = 0" or "x = 0". */
  eq: string
  /** The two directions of the line in degrees, [θ, θ + 180] with θ in [0, 180). */
  angles: [number, number]
}

export type FormKind = 'zero' | 'minimum' | 'maximum' | 'saddle' | 'degenerate'

export interface QuadAnalysis {
  A: number
  B: number
  C: number
  /** AC − B² = 4ac − b². */
  disc: number
  kind: FormKind
  /** Classification text of the readout. */
  label: string
  /** Extra worded line for edge cases (identically zero, degenerate, a = c = 0); null when none applies. */
  note: string | null
  zeroLines: ZeroLine[]
  /** Completed-square form, or null for the zero form. */
  completed: string | null
  /** Vertical half-range of the direction graph. */
  graphRange: number
}

const lineEq = (dx: number, dy: number): string => {
  if (Math.abs(dy) < I61_TOL) return 'y = 0'
  if (Math.abs(dx) < I61_TOL) return 'x = 0'
  return `x = ${fmt(dx / dy, 2)}y`
}
const makeLine = (dx: number, dy: number): ZeroLine => {
  let th = (Math.atan2(dy, dx) * 180) / Math.PI
  th = ((th % 180) + 180) % 180
  return { dir: [dx, dy], eq: lineEq(dx, dy), angles: [th, th + 180] }
}
const sameLine = (p: ZeroLine, q: ZeroLine) => Math.abs(p.dir[0] * q.dir[1] - p.dir[1] * q.dir[0]) < I61_TOL * Math.max(1, Math.hypot(...p.dir) * Math.hypot(...q.dir))

/** Zero set of w: the lines through the origin on which w vanishes (none when w keeps one sign). */
export function zeroLines(a: number, b: number, c: number): ZeroLine[] {
  const z = (v: number) => Math.abs(v) < I61_TOL
  if (z(a) && z(b) && z(c)) return []
  let lines: ZeroLine[] = []
  if (!z(a)) {
    const D = b * b - 4 * a * c
    if (D > I61_TOL) {
      const s = Math.sqrt(D)
      lines = [makeLine((-b + s) / (2 * a), 1), makeLine((-b - s) / (2 * a), 1)]
    } else if (D >= -I61_TOL) lines = [makeLine(-b / (2 * a), 1)]
  } else if (!z(c)) {
    // a = 0: w = y (b x + c y): the lines y = 0 and b x + c y = 0.
    lines = [makeLine(1, 0), makeLine(c, -b)]
  } else lines = [makeLine(1, 0), makeLine(0, 1)] // a = c = 0: w = b x y
  return lines.filter((l, i) => lines.findIndex((m) => sameLine(l, m)) === i)
}

/** "w = (x + 2.000y)² − 1.000y²" for a ≠ 0; the c-based form when a = 0, c ≠ 0; "w = bxy" when a = c = 0. */
export function completedSquare(a: number, b: number, c: number): string | null {
  const z = (v: number) => Math.abs(v) < I61_TOL
  const sgn = (v: number) => (v < 0 ? '−' : '+')
  if (!z(a)) {
    const k = b / (2 * a)
    const m = c - (b * b) / (4 * a)
    const lead = Math.abs(a - 1) < I61_TOL ? '' : fmt(a, 3)
    const first = `${lead}(x ${sgn(k)} ${fmt(Math.abs(k), 3)}y)²`
    return `w = ${first}${z(m) ? '' : ` ${sgn(m)} ${fmt(Math.abs(m), 3)}y²`}`
  }
  if (!z(c)) {
    const k = b / (2 * c)
    const m = -(b * b) / (4 * c)
    const lead = Math.abs(c - 1) < I61_TOL ? '' : fmt(c, 3)
    return `w = ${lead}(y ${sgn(k)} ${fmt(Math.abs(k), 3)}x)²${z(m) ? '' : ` ${sgn(m)} ${fmt(Math.abs(m), 3)}x²`}`
  }
  if (!z(b)) return `w = ${fmt(b, 3)}xy`
  return null
}

export function analyzeForm(a: number, b: number, c: number): QuadAnalysis {
  const A = 2 * a
  const B = b
  const C = 2 * c
  const disc = 4 * a * c - b * b
  const allZero = Math.abs(a) < I61_TOL && Math.abs(b) < I61_TOL && Math.abs(c) < I61_TOL
  const lines = zeroLines(a, b, c)
  const graphRange = Math.max(Math.abs(a), Math.abs(b), Math.abs(c)) + 0.5
  let kind: FormKind
  let label: string
  let note: string | null = null
  if (allZero) {
    kind = 'zero'
    label = 'w is identically 0'
    note = 'w is identically 0: every point is critical; nothing to classify'
  } else if (Math.abs(disc) < I61_TOL) {
    kind = 'degenerate'
    label = 'degenerate: test fails'
    note = `degenerate: w vanishes on the line ${lines[0]?.eq ?? ''}`
  } else if (disc > 0) {
    kind = a > 0 ? 'minimum' : 'maximum'
    label = kind
  } else {
    kind = 'saddle'
    label = 'saddle'
    if (Math.abs(a) < I61_TOL && Math.abs(c) < I61_TOL) note = 'w = bxy: saddle, zero lines are the axes'
  }
  return { A, B, C, disc, kind, label, note, zeroLines: lines, completed: completedSquare(a, b, c), graphRange }
}

/* ───────────── f6-3: degenerate critical points ───────────── */

export const F63_LEVELS = [-0.5, -0.2, -0.05, 0, 0.05, 0.2, 0.5, 1]
export const F63: { title: string; f: Fn2; inset: (y: number) => number; insetLabel: string; yRange: [number, number] }[] = [
  { title: 'x² + y⁴: minimum', f: (x, y) => x * x + y ** 4, inset: (y) => y ** 4, insetLabel: 'y⁴', yRange: [-0.5, 5.5] },
  { title: 'x² − y⁴: saddle', f: (x, y) => x * x - y ** 4, inset: (y) => -(y ** 4), insetLabel: '−y⁴', yRange: [-5.5, 0.5] },
  { title: 'x² + y³: neither', f: (x, y) => x * x + y ** 3, inset: (y) => y ** 3, insetLabel: 'y³', yRange: [-3.9, 3.9] },
]

/* ───────────── f6-4: extremes on a rectangle ───────────── */

export const rect6: Fn2 = (x, y) => x * x - 2 * x * y + 2 * y * y - 2 * y
export const rect6Fx: Fn2 = (x, y) => 2 * x - 2 * y
export const rect6Fy: Fn2 = (x, y) => -2 * x + 4 * y - 2
export const F64_RECT = { x: [0, 3] as [number, number], y: [0, 2] as [number, number] }
export const F64_LEVELS = [-0.9, -0.5, 0, 1, 2, 4, 6, 8]
export const F64_CANDIDATES: { at: V2; f: number; why: string }[] = [
  { at: [1, 1], f: -1, why: 'interior critical point' },
  { at: [0, 0.5], f: -0.5, why: 'minimum on the left edge' },
  { at: [2, 2], f: 0, why: 'minimum on the top edge' },
  { at: [0, 0], f: 0, why: 'corner' },
  { at: [3, 0], f: 9, why: 'corner' },
  { at: [0, 2], f: 4, why: 'corner' },
  { at: [3, 2], f: 1, why: 'corner' },
]
/** Restrictions of f to the four edges. */
export const F64_EDGES = {
  bottom: (x: number) => x * x,
  top: (x: number) => (x - 2) ** 2,
  left: (y: number) => 2 * y * y - 2 * y,
  right: (y: number) => 2 * y * y - 8 * y + 9,
}

/* ───────────── i6-2: least squares ───────────── */

export const LS_X = [1, 2, 3, 4] as const
export const LS_DEFAULT = { a: 1, b: 1, y: [2, 3, 5, 6] }
export const LS_OUTLIER_Y4 = 10
export const LS_A_RANGE: [number, number] = [-2, 4]
export const LS_B_RANGE: [number, number] = [-4, 6]
export const LS_TOL = 1e-9

export interface LsSums {
  sx: number
  sxx: number
  sy: number
  sxy: number
}
export function lsSums(y: readonly number[]): LsSums {
  return { sx: 10, sxx: 30, sy: y.reduce((s, v) => s + v, 0), sxy: LS_X.reduce((s, x, i) => s + x * y[i], 0) }
}
export const lsResiduals = (a: number, b: number, y: readonly number[]): number[] => LS_X.map((x, i) => y[i] - (a * x + b))
export const lsD = (a: number, b: number, y: readonly number[]): number => lsResiduals(a, b, y).reduce((s, r) => s + r * r, 0)

export interface LsFit {
  a: number
  b: number
  dMin: number
  residuals: number[]
  collinear: boolean
}
/** Normal equations: 30a + 10b = Σxy, 10a + 4b = Σy; the determinant is always 4·30 − 100 = 20. */
export function lsBest(y: readonly number[]): LsFit {
  const s = lsSums(y)
  const a = (4 * s.sxy - 10 * s.sy) / 20
  const b = (30 * s.sy - 10 * s.sxy) / 20
  const dMin = lsD(a, b, y)
  return { a, b, dMin, residuals: lsResiduals(a, b, y), collinear: dMin < LS_TOL }
}
export const lsOutOfRange = (a: number, b: number): boolean => a < LS_A_RANGE[0] - 1e-12 || a > LS_A_RANGE[1] + 1e-12 || b < LS_B_RANGE[0] - 1e-12 || b > LS_B_RANGE[1] + 1e-12

/** Corners of the residual square for point i (side |r|, attached to the right of the vertical residual segment). */
export function residualSquare(i: number, a: number, b: number, y: readonly number[]): V2[] {
  const x = LS_X[i]
  const yhat = a * x + b
  const r = Math.abs(y[i] - yhat)
  const lo = Math.min(y[i], yhat)
  return [[x, lo], [x + r, lo], [x + r, lo + r], [x, lo + r]]
}

/* ───────────── f6-5: line against parabola ───────────── */

export const F65_DATA: V2[] = [[-1, 5], [0, 2], [1, 1], [2, 4]]

/** Solve the square system M v = r by Gaussian elimination with partial pivoting (null when singular). */
export function solveLinear(M: number[][], r: number[]): number[] | null {
  const n = r.length
  const A = M.map((row, i) => [...row, r[i]])
  for (let c = 0; c < n; c++) {
    let p = c
    for (let i = c + 1; i < n; i++) if (Math.abs(A[i][c]) > Math.abs(A[p][c])) p = i
    if (Math.abs(A[p][c]) < 1e-12) return null
    ;[A[c], A[p]] = [A[p], A[c]]
    for (let i = c + 1; i < n; i++) {
      const f = A[i][c] / A[c][c]
      for (let j = c; j <= n; j++) A[i][j] -= f * A[c][j]
    }
  }
  const v = new Array<number>(n).fill(0)
  for (let i = n - 1; i >= 0; i--) {
    let s = A[i][n]
    for (let j = i + 1; j < n; j++) s -= A[i][j] * v[j]
    v[i] = s / A[i][i]
  }
  return v
}

/** Least-squares polynomial of the given degree through the points: coefficients [c0, c1, …] for c0 + c1 x + …. */
export function fitPoly(pts: V2[], degree: number): number[] | null {
  const n = degree + 1
  const M = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => pts.reduce((s, [x]) => s + x ** (i + j), 0)))
  const r = Array.from({ length: n }, (_, i) => pts.reduce((s, [x, y]) => s + y * x ** i, 0))
  return solveLinear(M, r)
}
export const evalPoly = (coef: number[], x: number): number => coef.reduce((s, c, i) => s + c * x ** i, 0)
export const polyD = (coef: number[], pts: V2[]): number => pts.reduce((s, [x, y]) => s + (y - evalPoly(coef, x)) ** 2, 0)
