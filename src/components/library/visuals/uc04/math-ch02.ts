/**
 * UC04 chapter 2 — pure mathematics for f2-1 … f2-6, i2-1 and i2-2 (determinants, cross products, planes).
 */
import { fmtTrim } from '@/components/library/format'
import { dot2, norm2, rot90, type V2 } from './math-ch01'
import { cross3, dot3, footOnPlane, norm3, sub3, triple3, type P3 } from './vec3'

/* ───────────── f2-1 / f2-2: the 2 × 2 determinant ───────────── */

export const F21 = { A: [4, 1] as V2, B: [1, 3] as V2 }
export const det2 = (a: V2, b: V2): number => a[0] * b[1] - a[1] * b[0]

/** Foot of the perpendicular from the head of B on the line through the origin along A, and the height. */
export function heightOver(A: V2, B: V2) {
  const k = dot2(A, B) / dot2(A, A)
  const foot: V2 = [k * A[0], k * A[1]]
  const h: V2 = [B[0] - foot[0], B[1] - foot[1]]
  return { foot, height: norm2(h), heightVec: h, base: norm2(A) }
}

/** f2-2: B_t = B + t·A for t = 0, 1, 2 and their determinants (all equal). */
export const F22_T = [0, 1, 2] as const
export const shearTip = (A: V2, B: V2, t: number): V2 => [B[0] + t * A[0], B[1] + t * A[1]]

export interface DetAnalysis {
  /** The vector actually drawn: B + t·A. */
  B: V2
  det: number
  area: number
  triangle: number
  /** |A||B| sin θ with θ the signed angle (equals det). */
  sinForm: number
  thetaDeg: number | null
  zeroA: boolean
  zeroB: boolean
  parallel: boolean
  orientation: string
  /** Extra worded line (zero vector); null when none applies. */
  note: string | null
  /** The angle arrow is drawn only for a defined, non-parallel angle. */
  showAngle: boolean
}

/** i2-1 readouts for A, B and the shear B + t·A (the entry fields keep the original B). */
export function analyzeDet(A: V2, Bin: V2, t = 0): DetAnalysis {
  const B = shearTip(A, Bin, t)
  const det = det2(A, B) + 0
  const na = norm2(A)
  const nb = norm2(B)
  const zeroA = na < 1e-12
  const zeroB = nb < 1e-12
  const parallel = Math.abs(det) < 1e-9
  const zero = zeroA || zeroB
  const theta = zero ? null : (Math.atan2(det, dot2(A, B)) * 180) / Math.PI
  const note = zeroA ? 'A is the zero vector: the parallelogram is a segment, area 0' : zeroB ? 'B is the zero vector: the parallelogram is a segment, area 0' : null
  return {
    B,
    det,
    area: Math.abs(det),
    triangle: Math.abs(det) / 2,
    sinForm: zero ? 0 : na * nb * Math.sin(((theta ?? 0) * Math.PI) / 180),
    thetaDeg: theta,
    zeroA,
    zeroB,
    parallel,
    orientation: zero ? 'parallel: area 0' : parallel ? 'parallel: area 0' : det > 0 ? 'counterclockwise (positive)' : 'clockwise (negative)',
    note,
    showAngle: !zero && !parallel,
  }
}

export const DET_DEFAULT = { A: [4, 1] as V2, B: [1, 3] as V2, t: 0 }
export const DET_LIMIT = 6

/** A' = A turned counterclockwise by 90°. */
export const aPrime = (A: V2): V2 => rot90(A)

/* ───────────── f2-3: cofactor expansion ───────────── */

export type Mat3 = number[][]
export const F23_M: Mat3 = [
  [2, 0, 1],
  [1, 3, -2],
  [4, 1, 5],
]

export const minorMatrix = (M: Mat3, i: number, j: number): number[][] => M.filter((_, r) => r !== i).map((row) => row.filter((_, c) => c !== j))
export const minor3 = (M: Mat3, i: number, j: number): number => {
  const m = minorMatrix(M, i, j)
  return m[0][0] * m[1][1] - m[0][1] * m[1][0]
}
export const checker = (i: number, j: number): 1 | -1 => ((i + j) % 2 === 0 ? 1 : -1)

export interface CofactorTerm {
  row: number
  col: number
  entry: number
  minor: number
  sign: 1 | -1
  cofactor: number
  term: number
}

/** Expansion along column `col` (0-based): entry × minor × checkerboard sign for every row. */
export function expandColumn(M: Mat3, col: number): { terms: CofactorTerm[]; sum: number } {
  const terms = M.map((row, i) => {
    const m = minor3(M, i, col)
    const sign = checker(i, col)
    return { row: i, col, entry: row[col], minor: m, sign, cofactor: sign * m, term: row[col] * sign * m + 0 }
  })
  return { terms, sum: terms.reduce((s, t) => s + t.term, 0) }
}

export function expandRow(M: Mat3, row: number): { terms: CofactorTerm[]; sum: number } {
  const terms = M[row].map((entry, j) => {
    const m = minor3(M, row, j)
    const sign = checker(row, j)
    return { row, col: j, entry, minor: m, sign, cofactor: sign * m, term: entry * sign * m + 0 }
  })
  return { terms, sum: terms.reduce((s, t) => s + t.term, 0) }
}

export const det3 = (M: Mat3): number => expandRow(M, 0).sum

/* ───────────── f2-4: cross product ───────────── */

export const F24 = { A: [2, 1, 0] as P3, B: [0, 1, 3] as P3 }
export function crossFacts(A: P3 = F24.A, B: P3 = F24.B) {
  const n = cross3(A, B)
  const na = norm3(A)
  const nb = norm3(B)
  const cos = dot3(A, B) / (na * nb)
  return { n, length: norm3(n), cos, sin: Math.sqrt(1 - cos * cos), thetaDeg: (Math.acos(cos) * 180) / Math.PI, areaFromAngle: na * nb * Math.sqrt(1 - cos * cos), centre: [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2] as P3 }
}

/* ───────────── f2-5: triple product ───────────── */

export const F25 = { A: [2, 1, 0] as P3, B: [0, 3, 1] as P3, C: [1, 0, 4] as P3 }
export function tripleFacts(A: P3 = F25.A, B: P3 = F25.B, C: P3 = F25.C) {
  const bc = cross3(B, C)
  const baseArea = norm3(bc)
  const nHat: P3 = [bc[0] / baseArea, bc[1] / baseArea, bc[2] / baseArea]
  const h = dot3(A, nHat)
  const foot: P3 = [A[0] - h * nHat[0], A[1] - h * nHat[1], A[2] - h * nHat[2]]
  return { bc, baseArea, nHat, height: h, foot, volume: triple3(A, B, C), det: det3([[A[0], B[0], C[0]], [A[1], B[1], C[1]], [A[2], B[2], C[2]]]) }
}

/* ───────────── f2-6 / i2-2: planes from three points ───────────── */

export const F26 = { P1: [1, 2, 0] as P3, P2: [3, 1, 1] as P3, P3: [2, 4, -1] as P3, N: [-1, 3, 5] as P3, d: 5 }

/** "−x + 3y + 5z = 5": coefficients to at most 2 decimals, signs explicit, unit coefficients bare, zero terms omitted. */
export function planeEquation(N: P3, d: number): string {
  const names = ['x', 'y', 'z']
  let s = ''
  N.forEach((c, i) => {
    const r = Number(c.toFixed(2))
    if (r === 0) return
    const mag = Math.abs(r) === 1 ? '' : fmtTrim(Math.abs(r), 2)
    if (s === '') s = `${r < 0 ? '−' : ''}${mag}${names[i]}`
    else s += ` ${r < 0 ? '−' : '+'} ${mag}${names[i]}`
  })
  return `${s || '0'} = ${fmtTrim(d, 2)}`
}

export interface PlaneResult {
  /** True when the three points are collinear or two coincide (|N| < 1e-9). */
  degenerate: boolean
  N: P3
  d: number
  normN: number
  area: number
  equation: string
  r: number
  distance: number
  foot: P3 | null
  status: string
}

export const PLANE_DEFAULT = { P1: [1, 2, 0] as P3, P2: [3, 1, 1] as P3, P3: [2, 4, -1] as P3, Q: [2, 1, 1] as P3 }
export const PLANE_MSG = 'The three points lie on one line: they do not determine a plane'

/** N = (P2 − P1) × (P3 − P1), d = N·P1, residual r = N·Q − d and the signed distance r/|N|. */
export function planeFromPoints(P1: P3, P2: P3, P3_: P3, Q: P3): PlaneResult {
  const N = cross3(sub3(P2, P1), sub3(P3_, P1))
  const normN = norm3(N)
  if (normN < 1e-9) {
    return { degenerate: true, N: [0, 0, 0], d: 0, normN, area: 0, equation: PLANE_MSG, r: 0, distance: 0, foot: null, status: PLANE_MSG }
  }
  const d = dot3(N, P1)
  const r = dot3(N, Q) - d
  const status = Math.abs(r) < 1e-9 ? 'Q is on the plane' : r > 0 ? 'Q is on the side N points to' : 'Q is on the opposite side'
  return { degenerate: false, N: N.map((c) => c + 0) as P3, d: d + 0, normN, area: normN / 2, equation: planeEquation(N, d), r: Math.abs(r) < 1e-12 ? 0 : r, distance: r / normN, foot: footOnPlane(Q, N, d), status }
}

/** Plain readable triple "(a, b, c)" with at most 2 decimals. */
export const fmtVec = (v: number[], digits = 2): string => `(${v.map((x) => fmtTrim(x, digits)).join(', ')})`
