/**
 * UC05 chapter 17 — pure mathematics for f17-1 … f17-6 (phase portraits of x' = A x, the trace–determinant diagram) and
 * i17-1 / i17-2 (the (T, D) plane and the matrix-entry explorer).
 */
import { companion } from './math-ch16'
import { eig2, eigenLines, isScalar, isZeroMatrix, TOL, type Eig, type Mat2, type Pt } from './lin2'

export type Ser = 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4' | 'lib-ink'

/** A start point of an orbit (both directions unless `fwd` / `bwd` limit them) and its colour. */
export interface Start {
  p: Pt
  series: Ser
  fwd?: number
  bwd?: number
}

const tp = 2 * Math.PI

/* ───────────────────────── f17-1 ───────────────────────── */

export const F171_A: Mat2 = [[0, 1], [-1, 0]]
export const f171 = (t: number): Pt => [Math.cos(t), -Math.sin(t)]
export const F171_TIMES = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2]
export const F171_LATTICE = [-1.5, -1, -0.5, 0, 0.5, 1, 1.5]
/** Velocity field A(x, y) = (y, −x). */
export const f171Field = (p: Pt): Pt => [p[1], -p[0]]
/** Arrow length factor so that the longest arrow (at the corner of the lattice) is 0.35 plane units. */
export const F171_SCALE = (() => {
  let m = 0
  for (const x of F171_LATTICE) for (const y of F171_LATTICE) m = Math.max(m, Math.hypot(...f171Field([x, y])))
  return 0.35 / m
})()

/* ───────────────────────── f17-2 ───────────────────────── */

export interface Portrait {
  id: string
  title: string
  A: Mat2
  /** Matrix and eigenvalues as text. */
  matrix: string
  eigen: string
  starts: Start[]
  /** Velocity vector drawn at a point (centre, spiral). */
  velocity?: { at: Pt; label: string }
  /** Critical line (kernel of A) is drawn instead of the critical point. */
  line?: boolean
  stop?: number
}

const sqrt = Math.sqrt
const hyper: Start[] = [
  ...[1, 4].flatMap((k) => ([[sqrt(k), 0], [-sqrt(k), 0]] as Pt[]).map((p) => ({ p, series: 'lib-c1' as Ser }))),
  ...[1, 4].flatMap((k) => ([[0, sqrt(k)], [0, -sqrt(k)]] as Pt[]).map((p) => ({ p, series: 'lib-c1' as Ser }))),
  { p: [1, 1], series: 'lib-c2' },
  { p: [-1, -1], series: 'lib-c2' },
  { p: [1, -1], series: 'lib-c2' },
  { p: [-1, 1], series: 'lib-c2' },
]
const parabolas = (side: Ser): Start[] => [
  ...[0.5, -0.5, 2, -2].flatMap((C) => ([[1, C], [-1, C]] as Pt[]).map((p) => ({ p, series: 'lib-c1' as Ser }))),
  ...([[1, 0], [-1, 0], [0, 1], [0, -1]] as Pt[]).map((p) => ({ p, series: side })),
]

export const F172_PANELS: Portrait[] = [
  { id: 'a', title: '(a) saddle', A: [[0, 1], [1, 0]], matrix: 'A = [[0, 1], [1, 0]]', eigen: 'λ = 1, −1', starts: hyper },
  { id: 'b', title: '(b) sink node', A: [[-1, 0], [0, -2]], matrix: 'A = [[−1, 0], [0, −2]]', eigen: 'λ = −1, −2', starts: parabolas('lib-c2') },
  { id: 'c', title: '(c) source node', A: [[1, 0], [0, 2]], matrix: 'A = [[1, 0], [0, 2]]', eigen: 'λ = 1, 2', starts: parabolas('lib-c2') },
  {
    id: 'd',
    title: '(d) centre',
    A: [[0, 1], [-1, 0]],
    matrix: 'A = [[0, 1], [−1, 0]]',
    eigen: 'λ = ±i',
    starts: [1, 2, 3].map((r) => ({ p: [r, 0] as Pt, series: 'lib-c1' as Ser, fwd: tp, bwd: 0 })),
    velocity: { at: [1, 0], label: '(0, −1)' },
  },
  {
    id: 'e',
    title: '(e) sink spiral',
    A: [[-1, 1], [-1, -1]],
    matrix: 'A = [[−1, 1], [−1, −1]]',
    eigen: 'λ = −1 ± i',
    starts: [
      { p: [1, 1], series: 'lib-c1', bwd: 1.2, fwd: 6 },
      { p: [-1, -1], series: 'lib-c1', bwd: 1.2, fwd: 6 },
    ],
    velocity: { at: [1, 0], label: '(−1, −1)' },
  },
]
/** x(t) = e^{-t}(sin t + cos t, cos t − sin t) of panel (e) with c1 = c2 = 1. */
export const f172Spiral = (t: number): Pt => [Math.exp(-t) * (Math.sin(t) + Math.cos(t)), Math.exp(-t) * (Math.cos(t) - Math.sin(t))]

/* ───────────────────────── f17-3 ───────────────────────── */

export const F173_A: Mat2 = [[-5, 2], [2, -2]]
export const F173_SLOW: Pt = [1, 2]
export const F173_FAST: Pt = [2, -1]
export const f173 = (c1: number, c2: number, t: number): Pt => [
  c1 * Math.exp(-t) * 1 + c2 * Math.exp(-6 * t) * 2,
  c1 * Math.exp(-t) * 2 - c2 * Math.exp(-6 * t),
]
export const F173_COEFFS: Pt[] = [[1, 1], [1, -1], [-1, 1], [-1, -1], [1, 3], [-1, -3], [1, 0.3], [-1, -0.3]]

/* ───────────────────────── f17-4 ───────────────────────── */

const ring = (n: number, r: number, series: Ser = 'lib-c1'): Start[] =>
  Array.from({ length: n }, (_, k) => ({ p: [r * Math.cos((tp * k) / n), r * Math.sin((tp * k) / n)] as Pt, series }))
const axes = (r: number, series: Ser = 'lib-c2'): Start[] => ([[r, 0], [-r, 0], [0, r], [0, -r]] as Pt[]).map((p) => ({ p, series }))
const nodeStarts: Start[] = [...([0.4, 0.9, 1.4, 1.9] as number[]).flatMap((a) => ([[1.6, a], [1.6, -a], [-1.6, a], [-1.6, -a]] as Pt[]).map((p) => ({ p, series: 'lib-c1' as Ser }))), ...axes(1.6)]
/** Vertical lines x = const: stable (y' = −y) start far out and run in, unstable (y' = y) start near the axis and run out. */
const lineStarts = (sign: 1 | -1): Start[] => {
  const h = sign < 0 ? 2.5 : 0.4
  return [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].flatMap((x) => ([[x, h], [x, -h]] as Pt[]).map((p) => ({ p, series: 'lib-c1' as Ser })))
}

export const F174_PANELS: Portrait[] = [
  { id: '1', title: '(1) nodal source', A: [[2, 0], [0, 1]], matrix: 'A = diag(2, 1)', eigen: 'λ = 2, 1: unstable', starts: nodeStarts },
  { id: '2', title: '(2) nodal sink', A: [[-2, 0], [0, -1]], matrix: 'A = diag(−2, −1)', eigen: 'λ = −2, −1: asymptotically stable', starts: nodeStarts },
  {
    id: '3',
    title: '(3) saddle',
    A: [[1, 0], [0, -1]],
    matrix: 'A = diag(1, −1)',
    eigen: 'λ = 1, −1: unstable',
    starts: [...([[0.5, 1], [0.5, -1], [-0.5, 1], [-0.5, -1], [1, 2], [1, -2], [-1, 2], [-1, -2], [1.5, 0.6], [1.5, -0.6], [-1.5, 0.6], [-1.5, -0.6]] as Pt[]).map((p) => ({ p, series: 'lib-c1' as Ser })), ...axes(1.2)],
  },
  { id: '4', title: '(4) critical line, stable', A: [[0, 0], [0, -1]], matrix: 'A = [[0, 0], [0, −1]]', eigen: 'λ = 0, −1: neutrally stable', starts: lineStarts(-1), line: true },
  { id: '5', title: '(5) critical line, unstable', A: [[0, 0], [0, 1]], matrix: 'A = [[0, 0], [0, 1]]', eigen: 'λ = 0, 1: unstable', starts: lineStarts(1), line: true },
  { id: '6', title: '(6) star source', A: [[1, 0], [0, 1]], matrix: 'A = I', eigen: 'λ = 1, 1: unstable', starts: ring(12, 0.5) },
  { id: '7', title: '(7) star sink', A: [[-1, 0], [0, -1]], matrix: 'A = −I', eigen: 'λ = −1, −1: asymptotically stable', starts: ring(12, 2) },
  {
    id: '8',
    title: '(8) defective node (sink)',
    A: [[-1, 1], [0, -1]],
    matrix: 'A = [[−1, 1], [0, −1]]',
    eigen: 'λ = −1 (repeated): asymptotically stable',
    starts: [...([[1, 1], [1, -1], [-1, 1], [-1, -1], [2.4, 0.6], [2.4, -0.6], [-2.4, 0.6], [-2.4, -0.6], [0.3, 2], [-0.3, -2]] as Pt[]).map((p) => ({ p, series: 'lib-c1' as Ser })), { p: [2, 0], series: 'lib-c2' }, { p: [-2, 0], series: 'lib-c2' }],
  },
  {
    id: '9',
    title: '(9) spiral sink',
    A: [[-0.3, 1], [-1, -0.3]],
    matrix: 'A = [[−0.3, 1], [−1, −0.3]]',
    eigen: 'λ = −0.3 ± i: asymptotically stable',
    starts: [{ p: [2.6, 0], series: 'lib-c1' }, { p: [0, -1.6], series: 'lib-c1' }],
  },
  {
    id: '10',
    title: '(10) spiral source',
    A: [[0.3, 1], [-1, 0.3]],
    matrix: 'A = [[0.3, 1], [−1, 0.3]]',
    eigen: 'λ = 0.3 ± i: unstable',
    starts: [{ p: [0.2, 0], series: 'lib-c1' }, { p: [0, -0.6], series: 'lib-c1' }],
  },
  {
    id: '11',
    title: '(11) centre',
    A: [[0, 1], [-1, 0]],
    matrix: 'A = [[0, 1], [−1, 0]]',
    eigen: 'λ = ±i: neutrally stable',
    starts: [0.8, 1.6, 2.4].map((r) => ({ p: [r, 0] as Pt, series: 'lib-c1' as Ser, fwd: tp, bwd: 0 })),
  },
]

/* ───────────────────────── classification (Theorem 17.2) ───────────────────────── */

export type Rotation = 'clockwise' | 'counterclockwise' | null

export interface Classification {
  T: number
  D: number
  delta: number
  eig: Eig
  /** "saddle", "sink node", "source node", "spiral sink", "spiral source", "centre", "star sink", … */
  type: string
  stability: string
  rotation: Rotation
  /** "spiral sink, asymptotically stable, clockwise". */
  summary: string
  /** Extra worded state (zero matrix, shear, line of critical points …), or null. */
  note: string | null
}

const stab = (T: number) => (T < 0 ? 'asymptotically stable' : 'unstable')

/** Classification of a real 2 by 2 matrix (the table of Theorem 17.2, tolerances 1e-9). */
export function classifyMatrix(A: Mat2): Classification {
  const eig = eig2(A)
  const { T, D, delta } = eig
  const base = { T, D, delta, eig }
  const make = (type: string, stability: string, rotation: Rotation, note: string | null = null): Classification => ({
    ...base,
    type,
    stability,
    rotation,
    summary: [type, stability, rotation].filter(Boolean).join(', '),
    note,
  })
  if (isZeroMatrix(A)) return make('zero matrix', 'neutrally stable', null, 'zero matrix: every point is critical, neutrally stable')
  if (D < -TOL) return make('saddle', 'unstable', null)
  if (Math.abs(D) <= TOL) {
    if (Math.abs(T) <= TOL) return make('shear', 'unstable', null, 'shear: unstable')
    return make('line of critical points', T < 0 ? 'neutrally stable' : 'unstable', null, `line of critical points: ${T < 0 ? 'neutrally stable' : 'unstable'}`)
  }
  if (delta > TOL) return T < 0 ? make('sink node', 'asymptotically stable', null) : make('source node', 'unstable', null)
  const c = A[1][0]
  const b = A[0][1]
  if (delta < -TOL) {
    const rot: Rotation = c > 0 ? 'counterclockwise' : 'clockwise'
    if (Math.abs(T) <= TOL) return make('centre', 'neutrally stable', rot)
    return make(T < 0 ? 'spiral sink' : 'spiral source', stab(T), rot)
  }
  if (isScalar(A)) return make(T < 0 ? 'star sink' : 'star source', stab(T), null, 'star')
  const rot: Rotation = Math.abs(c) > TOL ? (c > 0 ? 'counterclockwise' : 'clockwise') : -b > 0 ? 'counterclockwise' : 'clockwise'
  return make(T < 0 ? 'defective node (sink)' : 'defective node (source)', stab(T), rot, 'defective node')
}

/** Rows of the table used in the readouts of the companion form [[0, 1], [−D, T]] (i17-1). */
export function classifyCompanion(T: number, D: number): Classification {
  const A: Mat2 = [[0, 1], [-D, T]]
  const c = classifyMatrix(A)
  if (c.eig.kind === 'repeated' && D > TOL) return { ...c, note: `repeated eigenvalue ${(T / 2).toFixed(3).replace('-', '−')}: the companion matrix is defective: defective node` }
  if (Math.abs(D) <= TOL) {
    if (Math.abs(T) <= TOL) return { ...c, note: 'T = D = 0: shear, solutions (c1 + c2 t, c2), unstable' }
    return { ...c, note: 'D = 0: line of critical points' }
  }
  return c
}

/** Snap (T, D) onto the parabola D = T²/4, the T axis (D = 0) or the D axis (T = 0) when within `tol` (the nearest wins, the origin when two are close). */
export function snapTD(T: number, D: number, tol = 0.15): Pt {
  const dT = Math.abs(T)
  const dD = Math.abs(D)
  const dP = Math.abs(D - (T * T) / 4)
  if (dT < tol && dD < tol) return [0, 0]
  const best = Math.min(dT, dD, dP)
  if (best >= tol) return [T, D]
  if (best === dT) return [0, D]
  if (best === dD) return [T, 0]
  return [T, (T * T) / 4]
}

/** Companion portrait window start points (12 trajectories). */
export const I171_STARTS = (() => {
  return Array.from({ length: 12 }, (_, k) => {
    const th = (tp * k) / 12 + 0.2
    const r = k % 2 === 0 ? 1.4 : 2.9
    return [r * Math.cos(th), r * Math.sin(th)] as Pt
  })
})()
export const I171_DEFAULT = { T: -2, D: 2, field: true, snap: false }
export const I171_LIMITS = { T: [-6, 6] as [number, number], D: [-4, 9] as [number, number] }

/** Real eigenline directions (companion form: (1, λ)) of the matrix with trace T, determinant D. */
export function companionLines(T: number, D: number): { lambda: number; v: Pt }[] {
  return eigenLines(companion(-T, D))
}

/** Eigenvalues of the companion matrix: the roots of λ² − Tλ + D. */
export function tdEigen(T: number, D: number): Eig {
  return eig2([[0, 1], [-D, T]])
}

/** Direction of rotation of the companion matrix [[0, 1], [−D, T]]: lower-left −D < 0, so clockwise whenever it rotates. */
export const companionRotation = (D: number): Rotation => (D > TOL ? 'clockwise' : null)

/* ───────────────────────── i17-2 ───────────────────────── */

export const I172_DEFAULT = { a: -2, b: -1, c: 1, d: -2 }
export const I172_TRAIL = 100
export const I172_STARTS: Pt[] = Array.from({ length: 12 }, (_, k) => {
  const th = (tp * k) / 12 + 0.15
  const r = k % 2 === 0 ? 1.3 : 2.8
  return [r * Math.cos(th), r * Math.sin(th)] as Pt
})

/* ───────────────────────── f17-5 / f17-6: the diagram and its thumbnails ───────────────────────── */

export interface TdItem {
  n: number
  short: string
  full: string
  at: Pt
  A: Mat2
  label: 'above' | 'below'
}

export const F175_ITEMS: TdItem[] = [
  { n: 1, short: 'saddle', full: 'D < 0: saddle (unstable)', at: [0, -2.8], A: [[1, 0], [0, -1]], label: 'below' },
  { n: 2, short: 'sink node', full: 'D > 0, below the parabola, T < 0: sink node (asymptotically stable)', at: [-5.1, 1.2], A: [[-1, 0], [0, -3]], label: 'above' },
  { n: 3, short: 'source node', full: 'D > 0, below the parabola, T > 0: source node (unstable)', at: [5.1, 1.2], A: [[1, 0], [0, 3]], label: 'above' },
  { n: 4, short: 'sink spiral', full: 'above the parabola, T < 0: sink spiral (asymptotically stable)', at: [-2.6, 6.6], A: [[-0.3, 1], [-1, -0.3]], label: 'above' },
  { n: 5, short: 'source spiral', full: 'above the parabola, T > 0: source spiral (unstable)', at: [2.6, 6.6], A: [[0.3, 1], [-1, 0.3]], label: 'above' },
  { n: 6, short: 'centre', full: 'positive D axis: centre (neutrally stable)', at: [0, 4.6], A: [[0, 1], [-1, 0]], label: 'above' },
  { n: 7, short: 'star / defective', full: 'parabola with T < 0: star or defective sink node', at: [-3, 2.25], A: [[-1.5, 1], [0, -1.5]], label: 'above' },
  { n: 8, short: 'star / defective', full: 'parabola with T > 0: star or defective source node', at: [3, 2.25], A: [[1.5, 1], [0, 1.5]], label: 'above' },
  { n: 9, short: 'critical line', full: 'negative T axis: line of critical points (neutrally stable)', at: [-3.4, 0], A: [[0, 0], [0, -1]], label: 'below' },
  { n: 10, short: 'critical line', full: 'positive T axis: line of critical points (unstable)', at: [3.4, 0], A: [[0, 0], [0, 1]], label: 'below' },
  { n: 11, short: 'A = 0 or shear', full: 'origin T = D = 0: A = 0 or shear', at: [0, 0], A: [[0, 1], [0, 0]], label: 'below' },
]

/** Path 1 of f17-6: x'' + b x' + 4 x = 0, (T, D) = (−b, 4). */
export const F176_PATH1 = { b: [5, 4, 2, 0, -1], A: (b: number): Mat2 => [[0, 1], [-4, -b]], point: (b: number): Pt => [-b, 4] }
/** Path 2 of f17-6: A(c) = [[−2, −1], [c, −2]], (T, D) = (−4, 4 + c). */
export const F176_PATH2 = { c: [1, 0, -1, -4, -5], A: (c: number): Mat2 => [[-2, -1], [c, -2]], point: (c: number): Pt => [-4, 4 + c] }
export const F176_NAMES1 = ['sink node (overdamped)', 'defective sink (critically damped)', 'spiral sink (underdamped)', 'centre (no damping)', 'spiral source (negative damping)']
export const F176_NAMES2 = ['spiral sink', 'defective sink', 'sink node', 'line of critical points', 'saddle']
