/**
 * UC01 chapter 10 — pure mathematics for determinants: the six permutation terms of a 3 by 3 determinant (f10-1),
 * tridiagonal determinant recurrences (f10-2), Cramer's rule as a ratio of areas (f10-3), elimination as shears
 * (f10-4) and the determinant as signed area of the column parallelogram (i10-1).
 */
import type { V2 } from '../../geometry'

/** Shoelace signed area of a polygon (counterclockwise = positive). */
export function shoelace(pts: V2[]): number {
  return pts.reduce((s, p, i) => {
    const q = pts[(i + 1) % pts.length]
    return s + (p[0] * q[1] - q[0] * p[1]) / 2
  }, 0)
}

/** det of the 2 by 2 matrix with columns a1 = (p, q), a2 = (r, s): p·s − r·q. */
export const det2 = (a1: V2, a2: V2): number => a1[0] * a2[1] - a2[0] * a1[1]

/* ───────────────────────── f10-1 ───────────────────────── */

export const A103 = [
  [2, 1, 3],
  [1, 4, 1],
  [0, 2, 5],
]

/** Number of inversions of a permutation given as the column order (σ(1), σ(2), σ(3)). */
export function inversions(sigma: number[]): number {
  let n = 0
  for (let i = 0; i < sigma.length; i++) for (let j = i + 1; j < sigma.length; j++) if (sigma[i] > sigma[j]) n++
  return n
}

export interface PermTerm {
  sigma: number[]
  inversions: number
  sign: 1 | -1
  /** Entries a(i, σ(i)) of the matrix, row by row. */
  entries: number[]
  /** Product of the entries, without the sign. */
  product: number
  /** sign × product. */
  value: number
}

/** The six terms of the big formula in the order of the chapter's figure: 123, 132, 213, 231, 312, 321. */
export const PERMUTATIONS: number[][] = [
  [1, 2, 3],
  [1, 3, 2],
  [2, 1, 3],
  [2, 3, 1],
  [3, 1, 2],
  [3, 2, 1],
]

export function permutationTerms(a: number[][] = A103): { terms: PermTerm[]; det: number } {
  const terms = PERMUTATIONS.map((sigma): PermTerm => {
    const inv = inversions(sigma)
    const sign = inv % 2 === 0 ? 1 : -1
    const entries = sigma.map((c, i) => a[i][c - 1])
    const product = entries.reduce((p, v) => p * v, 1)
    return { sigma, inversions: inv, sign, entries, product, value: sign * product }
  })
  return { terms, det: terms.reduce((s, t) => s + t.value, 0) }
}

/* ───────────────────────── f10-2 ───────────────────────── */

/** D_n = a·D_(n−1) − bc·D_(n−2) with D_0 = 1, D_1 = a; returns D_1 … D_count. */
export function tridiagonalDeterminants(a: number, bc: number, count: number): number[] {
  const out: number[] = []
  let prev = 1
  let cur = a
  for (let n = 1; n <= count; n++) {
    out.push(cur)
    const next = a * cur - bc * prev
    prev = cur
    cur = next
  }
  return out
}

export const TRIDIAGONAL_FAMILIES = [
  { id: 'ones', title: 'all ones: a = b = c = 1, D_n = D_(n−1) − D_(n−2)', a: 1, bc: 1 },
  { id: 'K', title: 'K: a = 2, b = c = −1, D_n = 2D_(n−1) − D_(n−2)', a: 2, bc: 1 },
  { id: 'fib', title: 'Fibonacci: a = 1, b = −1, c = 1, D_n = D_(n−1) + D_(n−2)', a: 1, bc: -1 },
] as const

/* ───────────────────────── f10-3 ───────────────────────── */

export const CRAMER = {
  a1: [2, 1] as V2,
  a2: [1, 3] as V2,
  b: [5, 5] as V2,
}

export function cramer() {
  const { a1, a2, b } = CRAMER
  const detA = det2(a1, a2)
  const detB1 = det2(b, a2)
  const detB2 = det2(a1, b)
  const x1 = detB1 / detA
  const x2 = detB2 / detA
  const twoA1: V2 = [2 * a1[0], 2 * a1[1]]
  const add = (u: V2, v: V2): V2 => [u[0] + v[0], u[1] + v[1]]
  const PA: V2[] = [[0, 0], a1, add(a1, a2), a2]
  const P2: V2[] = [[0, 0], twoA1, add(twoA1, a2), a2]
  const PB: V2[] = [[0, 0], b, add(b, a2), a2]
  return { detA, detB1, detB2, x1, x2, PA, P2, PB, areaPA: Math.abs(shoelace(PA)), areaP2: Math.abs(shoelace(P2)), areaPB: Math.abs(shoelace(PB)), slideFrom: twoA1, slideTo: b }
}

/* ───────────────────────── f10-4 ───────────────────────── */

export function eliminationShears() {
  const r1: V2 = [3, 1]
  const r2: V2 = [1, 2]
  const m21 = 1 / 3
  const r2b: V2 = [r2[0] - m21 * r1[0], r2[1] - m21 * r1[1]] // (0, 5/3)
  // second step: row 1 − (3/5) · new row 2, the multiplier 3/5 = (r1 second entry) / (new r2 second entry)
  const mult2 = r1[1] / r2b[1]
  const r1b: V2 = [r1[0] - mult2 * r2b[0], r1[1] - mult2 * r2b[1]] // (3, 0)
  const par = (u: V2, v: V2): V2[] => [[0, 0], u, [u[0] + v[0], u[1] + v[1]], v]
  const P1 = par(r1, r2)
  const P2 = par(r1, r2b)
  const P3 = par(r1b, r2b)
  const baseLen = Math.hypot(r1[0], r1[1])
  const det = det2(r1, r2)
  const t = (r1[0] * r2[0] + r1[1] * r2[1]) / (baseLen * baseLen)
  const foot: V2 = [t * r1[0], t * r1[1]]
  return {
    r1, r2, r2b, r1b, mult1: m21, mult2, det, P1, P2, P3,
    areas: [P1, P2, P3].map((p) => Math.abs(shoelace(p))),
    baseLen,
    height: Math.abs(det) / baseLen,
    foot,
    heightCheck: Math.hypot(r2[0] - foot[0], r2[1] - foot[1]),
  }
}

/* ───────────────────────── i10-1 ───────────────────────── */

export const I101 = {
  domain: [-5, 5] as [number, number],
  defaults: { a1: [3, 1] as V2, a2: [1, 2] as V2, snap: true },
  snapStep: 0.5,
}

export const I101_PRESETS: { id: string; label: string; a1: V2; a2: V2; rows?: boolean }[] = [
  { id: 'default', label: 'Default', a1: [3, 1], a2: [1, 2] },
  { id: 'swap', label: 'Swap columns', a1: [1, 2], a2: [3, 1] },
  { id: 'parallel', label: 'Parallel', a1: [2, 1], a2: [4, 2] },
  { id: 'sec1010', label: 'Section 10.10 example', a1: [2, 0], a2: [1, 3], rows: true },
]

export type Orientation = 'ccw' | 'cw' | 'parallel' | 'a1-zero' | 'a2-zero'

export interface SignedArea {
  det: number
  area: number
  base: number
  /** null when a1 is the zero vector (never divides by |a1| < 1e-12). */
  height: number | null
  /** Signed angle from a1 to a2 in degrees in (−180, 180]; null when either column is the zero vector. */
  angleDeg: number | null
  orientation: Orientation
  /** Area of the row parallelogram, sides (p, r) and (q, s): equal to |det|. */
  rowArea: number
  rowParallelogram: V2[]
  columnParallelogram: V2[]
}

const ZERO_TOL = 1e-9

export function signedArea(a1: V2, a2: V2): SignedArea {
  const [p, q] = a1
  const [r, s] = a2
  const raw = p * s - r * q
  const det = Math.abs(raw) < ZERO_TOL ? 0 : raw
  const base = Math.hypot(p, q)
  const a1Zero = base < 1e-12
  const a2Zero = Math.hypot(r, s) < 1e-12
  const angleDeg = a1Zero || a2Zero ? null : (Math.atan2(p * s - q * r, p * r + q * s) * 180) / Math.PI
  const orientation: Orientation = a1Zero ? 'a1-zero' : a2Zero ? 'a2-zero' : det === 0 ? 'parallel' : det > 0 ? 'ccw' : 'cw'
  const rowArea = Math.abs(shoelace([[0, 0], [p, r], [p + q, r + s], [q, s]]))
  return {
    det,
    area: Math.abs(det),
    base,
    height: a1Zero ? null : Math.abs(det) / base,
    angleDeg,
    orientation,
    rowArea: Math.abs(det) < ZERO_TOL ? 0 : rowArea,
    rowParallelogram: [[0, 0], [p, r], [p + q, r + s], [q, s]],
    columnParallelogram: [[0, 0], a1, [p + r, q + s], a2],
  }
}

export function orientationMessage(o: Orientation): string {
  switch (o) {
    case 'ccw':
      return 'Orientation: counterclockwise (det > 0)'
    case 'cw':
      return 'Orientation: clockwise (det < 0)'
    case 'parallel':
      return 'Orientation: parallel columns (det = 0): A is singular, its columns lie on one line'
    case 'a1-zero':
      return 'Orientation: a1 is the zero vector: the parallelogram collapses and det = 0'
    default:
      return 'Orientation: a2 is the zero vector: the parallelogram collapses and det = 0'
  }
}

/** Foot of the perpendicular from `tip` onto the line through the origin along `dir`; null for a zero direction. */
export function footOnLine(dir: V2, tip: V2): V2 | null {
  const n2 = dir[0] * dir[0] + dir[1] * dir[1]
  if (n2 < 1e-24) return null
  const t = (dir[0] * tip[0] + dir[1] * tip[1]) / n2
  return [t * dir[0], t * dir[1]]
}

/** Snap a coordinate to the 0.5 grid, or round it to 2 decimals when snapping is off. */
export function placeColumn(p: V2, snap: boolean): V2 {
  const f = (v: number) => (snap ? Math.round(v / I101.snapStep) * I101.snapStep : Math.round(v * 100) / 100)
  return [Number(f(p[0]).toFixed(6)), Number(f(p[1]).toFixed(6))]
}
