/**
 * UC04 chapter 3 — pure mathematics for f3-1 … f3-5, i3-1 and i3-2 (matrices as maps, composition, 3 × 3 systems,
 * sensitivity, distances).
 */
import { fmtTrim } from '@/components/library/format'
import { crossFr, det3Fr, div, eq, fr, frText, fromDecimal, isZero, mul, neg, nullSpace, rref, toNumber, type Fr, ZERO } from './fraction'
import { distPointLine, distPointPlane, footOnPlane, type P3 } from './vec3'
import { cross3, dot3, norm3, sub3 } from './vec3'
import type { V2 } from './math-ch01'

/* ───────────── f3-1 / i3-1: 2 × 2 matrices acting on the unit square ───────────── */

export type M2 = [[number, number], [number, number]]
export const F31_A: M2 = [[3, 1], [1, 2]]

export const mulM = (A: M2, B: M2): M2 => [
  [A[0][0] * B[0][0] + A[0][1] * B[1][0], A[0][0] * B[0][1] + A[0][1] * B[1][1]],
  [A[1][0] * B[0][0] + A[1][1] * B[1][0], A[1][0] * B[0][1] + A[1][1] * B[1][1]],
]
export const detM = (A: M2): number => A[0][0] * A[1][1] - A[0][1] * A[1][0]
export const applyM = (A: M2, p: V2): V2 => [A[0][0] * p[0] + A[0][1] * p[1], A[1][0] * p[0] + A[1][1] * p[1]]

export const UNIT_SQUARE: V2[] = [[0, 0], [1, 0], [1, 1], [0, 1]]
/** The right-angled flag inside the square that makes flips and rotations visible. */
export const FLAG: V2[] = [[0, 0], [0.45, 0], [0, 0.3]]

/** Segments of the (n + 1) lines parallel to each side of the unit square (spacing 1/n), mapped through M. */
export function gridSegments(M: M2, n = 3): [V2, V2][] {
  const out: [V2, V2][] = []
  for (let k = 0; k <= n; k++) {
    const s = k / n
    out.push([applyM(M, [s, 0]), applyM(M, [s, 1])])
    out.push([applyM(M, [0, s]), applyM(M, [1, s])])
  }
  return out
}

export const I31_DEFAULT: { A: M2; B: M2 } = { A: [[2, 1], [0, 3]], B: [[0, -1], [1, 0]] }
export const I31_LIMIT = 4
export const I31_ROT90: M2 = [[0, -1], [1, 0]]
export const I31_IDENTITY: M2 = [[1, 0], [0, 1]]
export const I31_REJECT = 'enter a number between −4 and 4'
export const FLAT_NOTE = 'determinant 0: the square is flattened onto a line (or a point); area 0'
export const FLIP_NOTE = 'negative determinant: orientation reversed (flag flips)'

/** The note for an image whose determinant is `det` (0.005 tolerance), or null. */
export function detNote(det: number): string | null {
  if (Math.abs(det) < 0.005) return FLAT_NOTE
  return det < 0 ? FLIP_NOTE : null
}

export interface Composition {
  AB: M2
  BA: M2
  detA: number
  detB: number
  detAB: number
  detBA: number
  /** A(B i) = first column of AB, B(A i) = first column of BA. */
  ABi: V2
  BAi: V2
  commute: boolean
  /** Every point drawn in the four panels (used to size the window). */
  points: V2[]
}

export function compose(A: M2, B: M2): Composition {
  const AB = mulM(A, B)
  const BA = mulM(B, A)
  const commute = [0, 1].every((i) => [0, 1].every((j) => Math.abs(AB[i][j] - BA[i][j]) < 0.005))
  const imgs = (M: M2) => [...UNIT_SQUARE, ...FLAG].map((p) => applyM(M, p))
  return {
    AB,
    BA,
    detA: detM(A),
    detB: detM(B),
    detAB: detM(AB),
    detBA: detM(BA),
    ABi: [AB[0][0], AB[1][0]],
    BAi: [BA[0][0], BA[1][0]],
    commute,
    points: [...imgs(B), ...imgs(AB), ...imgs(BA), ...imgs(A)],
  }
}

/** Half-width of the shared window: 6, enlarged symmetrically to the next multiple of 2 when a point leaves it. */
export function windowHalf(points: V2[], base = 6): number {
  const m = Math.max(0, ...points.flatMap((p) => [Math.abs(p[0]), Math.abs(p[1])]))
  if (!Number.isFinite(m) || m <= base) return base
  return 2 * Math.ceil(m / 2)
}

/* ───────────── f3-2 / i3-2: three planes ───────────── */

export const F32 = {
  A: [[1, 1, 1], [1, -1, 2], [2, 1, -1]],
  b: [6, 5, 1],
  S: [1, 2, 3] as P3,
  dir: [3, -1, -2] as P3,
  lineAt: (t: number): P3 => [5.5 + 3 * t, 0.5 - t, 0 - 2 * t],
}

export type SysKind = 'unique' | 'line' | 'plane' | 'none' | 'all-space' | 'empty'

export interface SysResult {
  kind: SysKind
  /** Catalogue id from the chapter table: '1', '2a', '2b', '3a', '4a'…'4d', or '' when no row of the table applies. */
  caseId: string
  headline: string
  det: Fr
  rankA: number
  rankAb: number
  x?: Fr[]
  point?: Fr[]
  dir?: Fr[]
  N?: Fr[]
  d?: Fr
  /** "b3 = b1 + b2 would be needed", or null. */
  relation: string | null
  notes: string[]
  /** Rows of A that are entirely zero. */
  zeroRows: boolean[]
}

export const SYS_DEFAULT = { A: [[1, 1, 1], [1, -1, 2], [2, 1, -1]], b: [6, 5, 1] }
export const SYS_LIMIT = 5
export const SYS_REJECT = 'enter a number between −5 and 5'

/** True when both rows are non-zero and one is a scalar multiple of the other. */
function proportional(r1: Fr[], r2: Fr[]): boolean {
  if (r1.every(isZero) || r2.every(isZero)) return false
  for (let i = 0; i < r1.length; i++) for (let j = i + 1; j < r1.length; j++) if (!eq(mul(r1[i], r2[j]), mul(r1[j], r2[i]))) return false
  return true
}

function combo(coefs: [number, Fr][]): string {
  let s = ''
  coefs.forEach(([i, c], k) => {
    const one = eq(c, fr(1))
    const minusOne = eq(c, fr(-1))
    const mag = one || minusOne ? '' : `${frText(c.n < 0n ? neg(c) : c)}·`
    const sign = c.n < 0n ? '−' : '+'
    s += k === 0 ? `${c.n < 0n ? '−' : ''}${mag}b${i + 1}` : ` ${sign} ${mag}b${i + 1}`
  })
  return s || '0'
}

/** Classify A x = b exactly (rows of A are plane normals, b the right-hand side). */
export function classify(Anum: number[][], bnum: number[]): SysResult {
  const A = Anum.map((r) => r.map(fromDecimal))
  const b = bnum.map(fromDecimal)
  const Ab = A.map((r, i) => [...r, b[i]])
  const det = det3Fr(A)
  const rankA = rref(A).rank
  const aug = rref(Ab)
  const rankAb = aug.rank
  const zeroRows = A.map((r) => r.every(isZero))
  const notes: string[] = []
  zeroRows.forEach((z, i) => {
    if (!z) return
    notes.push(`equation ${i + 1} has no unknowns: 0 = b${i + 1}`)
    notes.push(isZero(b[i]) ? 'equation ' + (i + 1) + ' imposes no condition and is ignored; classification uses the other two equations' : 'no solution: equation ' + (i + 1) + ' reads 0 = ' + frText(b[i]))
  })
  const base = { det, rankA, rankAb, notes, zeroRows, relation: null as string | null }
  if (rankA === 0) {
    const allZero = b.every(isZero)
    return { ...base, kind: allZero ? 'all-space' : 'empty', caseId: '', headline: 'plane undefined; solution set is all of space if b = 0, otherwise empty' + (allZero ? ' (here b = 0: all of space)' : ' (here b ≠ 0: empty)') }
  }
  if (rankA === 3) {
    const x = aug.rows.map((r) => r[3])
    return { ...base, kind: 'unique', caseId: '1', headline: 'unique solution (case 1)', x }
  }
  if (rankAb === rankA) {
    if (rankA === 2) {
      // direction: cross product of two independent rows; point: free variable set to 0
      let dir: Fr[] = [ZERO, ZERO, ZERO]
      outer: for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
        const c = crossFr(A[i], A[j])
        if (!c.every(isZero)) {
          dir = c
          break outer
        }
      }
      const point: Fr[] = [ZERO, ZERO, ZERO]
      aug.pivots.forEach((pc, i) => {
        point[pc] = aug.rows[i][3]
      })
      let coincide = false
      for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (proportional(Ab[i], Ab[j])) coincide = true
      return { ...base, kind: 'line', caseId: coincide ? '2b' : '2a', headline: coincide ? 'line of solutions (case 2b: two planes coincide)' : 'line of solutions (case 2a)', point, dir }
    }
    const i0 = zeroRows.findIndex((z) => !z)
    return { ...base, kind: 'plane', caseId: '3a', headline: 'plane of solutions (case 3a)', N: A[i0], d: b[i0] }
  }
  // inconsistent
  const zeroBad = zeroRows.some((z, i) => z && !isZero(b[i]))
  let caseId = ''
  let relation: string | null = null
  if (!zeroBad) {
    if (rankA === 2) {
      let parallelPair = false
      for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (proportional(A[i], A[j])) parallelPair = true
      caseId = parallelPair ? '4b' : '4c'
    } else {
      let coincide = false
      for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (proportional(Ab[i], Ab[j])) coincide = true
      caseId = coincide ? '4d' : '4a'
    }
  }
  if (rankA === 2) {
    const y = nullSpace(A[0].map((_, c) => A.map((r) => r[c])))[0]
    if (y) {
      let k = 2
      while (k > 0 && isZero(y[k])) k--
      const terms: [number, Fr][] = []
      y.forEach((yi, i) => {
        if (i !== k && !isZero(yi)) terms.push([i, neg(div(yi, y[k]))])
      })
      relation = `b${k + 1} = ${combo(terms)} would be needed`
    }
  } else if (rankA === 1) {
    const i0 = zeroRows.findIndex((z) => !z)
    const parts: string[] = []
    for (let j = 0; j < 3; j++) {
      if (j === i0 || zeroRows[j]) continue
      const k = A[i0].findIndex((v) => !isZero(v))
      const c = div(A[j][k], A[i0][k])
      if (!eq(b[j], mul(c, b[i0]))) parts.push(`b${j + 1} = ${eq(c, fr(1)) ? '' : eq(c, fr(-1)) ? '−' : frText(c) + '·'}b${i0 + 1}`)
    }
    relation = parts.length ? parts.join('; ') + ' would be needed' : null
  }
  const label = caseId ? ` (case ${caseId})` : ''
  return { ...base, kind: 'none', caseId, headline: `no solution${label}`, relation }
}

/** Decimal text of an exact fraction with `digits` decimals (true minus, never −0). */
export const frDecimal = (a: Fr, digits = 4): string => fmtTrim(toNumber(a), digits)

/** det A text: 4 decimals plus the exact fraction in brackets when the denominator is at most 100. */
export function detText(det: Fr): string {
  if (isZero(det)) return 'det = 0: A is not invertible'
  const approx = fmtTrim(toNumber(det), 4)
  return det.d <= 100n ? `det A = ${approx} [${frText(det)}]` : `det A = ${approx}`
}

/** Point of the plane a·x = d closest to the origin (null for a zero normal). */
export function closestToOrigin(a: number[], d: number): P3 | null {
  const n2 = a[0] * a[0] + a[1] * a[1] + a[2] * a[2]
  if (n2 < 1e-18) return null
  return [(a[0] * d) / n2, (a[1] * d) / n2, (a[2] * d) / n2]
}

export const frVec = (v: Fr[], sep = ', '): string => `(${v.map(frText).join(sep)})`
export const frVecDecimal = (v: Fr[], digits = 4): string => `(${v.map((x) => frDecimal(x, digits)).join(', ')})`

/* ───────────── f3-3: the catalogue of singular cases, seen end-on ───────────── */

export interface EndOnLine {
  /** A point on the line and its direction, in the panel's own coordinates. */
  p: V2
  d: V2
  /** Number of coinciding planes drawn as this line (1, 2 or 3). */
  mult: 1 | 2 | 3
}
export interface EndOnPanel {
  id: string
  system: string
  axes: [string, string]
  lines: EndOnLine[]
  point?: V2
  solutions: string
  tag?: string
}

export const F33_WINDOW: [number, number] = [-1, 6]

export const F33: EndOnPanel[] = [
  { id: '2a', system: 'x+y+z=3, x−y+z=1, 2x+2z=4', axes: ['y', 's = x + z'], lines: [{ p: [0, 3], d: [1, -1], mult: 1 }, { p: [0, 1], d: [1, 1], mult: 1 }, { p: [0, 2], d: [1, 0], mult: 1 }], point: [1, 2], solutions: 'line of solutions' },
  { id: '2b', system: 'x+y+z=3, 2x+2y+2z=6, x−y=0', axes: ['u = x − y', 'w = x + y + z'], lines: [{ p: [0, 3], d: [1, 0], mult: 2 }, { p: [0, 0], d: [0, 1], mult: 1 }], solutions: 'line' },
  { id: '3a', system: 'x+y+z=3, 2x+2y+2z=6, −x−y−z=−3', axes: ['u', 'w = x + y + z'], lines: [{ p: [0, 3], d: [1, 0], mult: 3 }], solutions: 'plane' },
  { id: '4a', system: 'x+y+z=1, 2, 3', axes: ['u', 'w = x + y + z'], lines: [{ p: [0, 1], d: [1, 0], mult: 1 }, { p: [0, 2], d: [1, 0], mult: 1 }, { p: [0, 3], d: [1, 0], mult: 1 }], solutions: 'none' },
  { id: '4b', system: 'x+y+z=1, x+y+z=2, x−y=0', axes: ['u = x − y', 'w = x + y + z'], lines: [{ p: [0, 1], d: [1, 0], mult: 1 }, { p: [0, 2], d: [1, 0], mult: 1 }, { p: [0, 0], d: [0, 1], mult: 1 }], solutions: 'none' },
  { id: '4c', system: 'x=0, y=0, x+y=1', axes: ['x', 'y'], lines: [{ p: [0, 0], d: [0, 1], mult: 1 }, { p: [0, 0], d: [1, 0], mult: 1 }, { p: [1, 0], d: [-1, 1], mult: 1 }], solutions: 'none', tag: 'no point on all three' },
  { id: '4d', system: 'x+y+z=1, 2x+2y+2z=2, x+y+z=5', axes: ['u', 'w = x + y + z'], lines: [{ p: [0, 1], d: [1, 0], mult: 2 }, { p: [0, 5], d: [1, 0], mult: 1 }], solutions: 'none' },
]

/* ───────────── f3-4: nearly parallel lines ───────────── */

export const F34 = {
  /** L1: x + y = 2; L2a: x + 1.0001 y = 2.0001; L2b: x + 1.0001 y = 2.0002. */
  eps: 0.0001,
  detA: 1.0001 - 1,
}

/** Crossing point of x + y = 2 and x + (1 + ε) y = 2 + c: subtracting gives ε y = c, so y = c/ε and x = 2 − y. */
export function f34Solve(c: number, eps = F34.eps): V2 {
  const y = c / eps
  return [2 - y, y]
}

/** Right panel: (y of the line x + (1 + ε) y = rhs) − (y of L1) in units of 1e−4, as a function of x. */
export const f34Gap = (x: number, rhs: number, eps = F34.eps): number => ((rhs - x) / (1 + eps) - (2 - x)) * 1e4

/* ───────────── f3-5: shortest distances ───────────── */

export const F35_PLANE = { N: [2, -2, 1] as P3, d: 3, P: [2, -1, 3] as P3, Q: [0, 0, 3] as P3 }
export const F35_LINE = { Q: [1, 0, 2] as P3, v: [2, 1, 2] as P3, P: [5, 2, 1] as P3 }

export function f35Plane() {
  const { N, d, P, Q } = F35_PLANE
  const PQ = sub3(Q, P)
  const R = footOnPlane(P, N, d)!
  return { PQ, dotPQN: dot3(PQ, N), normN: norm3(N), R, dist: distPointPlane(P, N, d)!, cosAngle: Math.abs(dot3(PQ, N)) / (norm3(PQ) * norm3(N)) }
}

export function f35Line() {
  const { Q, v, P } = F35_LINE
  const QP = sub3(P, Q)
  const c = cross3(QP, v)
  const r = distPointLine(P, Q, v)!
  return { QP, cross: c, crossNorm: norm3(c), normV: norm3(v), foot: r.foot, dist: r.dist }
}
