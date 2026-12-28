/**
 * Chapter 13 maths — symmetric matrices and positive definiteness (figures f13-1 … f13-4, interactives i13-1, i13-2).
 * Pure functions; the numbers are checked against the chapter's Python verification in uc01-ch13-math.test.ts.
 */
import { detN, eigen2, eigenvector2, lineAngleDeg, svd2, symEigen, TOL, type M2, type V2 } from './linalg'

const DEG = 180 / Math.PI
const norm2 = (v: V2): V2 => {
  const n = Math.hypot(v[0], v[1])
  return [v[0] / n, v[1] / n]
}

/* ───────────────────────── f13-1: symmetric vs non-symmetric ───────────────────────── */

export const A131: M2 = [[5, 2], [2, 2]]
export const B131: M2 = [[4, 1], [2, 3]]

/** Image of the unit circle under m, t ∈ [0, 2π] with `samples` steps (samples + 1 points, last = first). */
export function imageEllipse(m: M2, samples = 240): V2[] {
  return Array.from({ length: samples + 1 }, (_, i) => {
    const t = (2 * Math.PI * i) / samples
    return [m[0][0] * Math.cos(t) + m[0][1] * Math.sin(t), m[1][0] * Math.cos(t) + m[1][1] * Math.sin(t)] as V2
  })
}

export interface Panel131 {
  /** Eigenvalues, larger first. */
  values: [number, number]
  /** Unit eigenvectors (sign as produced by the (q, λ − p) rule). */
  vectors: [V2, V2]
  /** Eigenvector directions in degrees, [0°, 180°). */
  deg: [number, number]
  /** Angle between the two eigenvectors as vectors, 0°…180°. */
  between: number
  /** Image-ellipse semi-axes (singular values) and their directions. */
  sigma: [number, number]
  axisDeg: [number, number]
  axisUnit: [V2, V2]
}

export function panel131(m: M2): Panel131 {
  const e = eigen2(m)
  const [l1, l2] = e.values
  const v1 = norm2(eigenvector2(m, l1)!)
  const v2 = norm2(eigenvector2(m, l2)!)
  const s = svd2(m)
  return {
    values: [l1, l2],
    vectors: [v1, v2],
    deg: [lineAngleDeg(v1), lineAngleDeg(v2)],
    between: Math.acos(Math.max(-1, Math.min(1, v1[0] * v2[0] + v1[1] * v2[1]))) * DEG,
    sigma: s.sigma,
    axisDeg: s.axisDeg,
    axisUnit: s.u,
  }
}

/* ───────────────────────── symmetric 2 × 2 (f13-2, f13-3, i13-1) ───────────────────────── */

export interface Sym2 {
  a: number
  b: number
  c: number
  T: number
  D: number
  /** (a − c)² + 4b², never negative. */
  disc: number
  l1: number
  l2: number
  /** A = λI: every direction is an eigenvector. */
  scalar: boolean
  v1: V2 | null
  v2: V2 | null
  deg1: number | null
  deg2: number | null
}

function direction(a: number, b: number, c: number, lambda: number): V2 | null {
  const v: V2 = [b, lambda - a]
  if (Math.hypot(v[0], v[1]) > TOL) return v
  const w: V2 = [lambda - c, b]
  if (Math.hypot(w[0], w[1]) > TOL) return w
  return null
}

/** Eigen-data of A = [[a, b], [b, c]] with the chapter's direction rule. */
export function sym2(a: number, b: number, c: number): Sym2 {
  const T = a + c
  const D = a * c - b * b
  const disc = (a - c) ** 2 + 4 * b * b
  const root = Math.sqrt(disc)
  const l1 = (T + root) / 2
  const l2 = (T - root) / 2
  const scalar = Math.abs(b) <= TOL && Math.abs(a - c) <= TOL
  const v1 = scalar ? null : direction(a, b, c, l1)
  const v2 = scalar ? null : direction(a, b, c, l2)
  return { a, b, c, T, D, disc, l1, l2, scalar, v1, v2, deg1: v1 ? lineAngleDeg(v1) : null, deg2: v2 ? lineAngleDeg(v2) : null }
}

export type Definiteness = 'positive definite' | 'negative definite' | 'indefinite' | 'positive semidefinite' | 'negative semidefinite' | 'zero matrix (positive and negative semidefinite)'

export function classify(l1: number, l2: number): Definiteness {
  const sign = (v: number) => (v > TOL ? 1 : v < -TOL ? -1 : 0)
  const s1 = sign(l1)
  const s2 = sign(l2)
  if (s1 > 0 && s2 > 0) return 'positive definite'
  if (s1 < 0 && s2 < 0) return 'negative definite'
  if (s1 > 0 && s2 < 0) return 'indefinite'
  if (s1 === 0 && s2 === 0) return 'zero matrix (positive and negative semidefinite)'
  if (s1 === 0 || s2 === 0) return (s1 > 0 || s2 > 0) ? 'positive semidefinite' : 'negative semidefinite'
  return 'indefinite'
}

/** Energy f(x, y) = a x² + 2b xy + c y². */
export const energy = (a: number, b: number, c: number) => (x: number, y: number): number => a * x * x + 2 * b * x * y + c * y * y

/* ───────────────────────── f13-2: bowl, trough, saddle ───────────────────────── */

export const F132_VIEW: [number, number] = [-60, 30]
export const F132_DOMAIN: [number, number] = [-1.5, 1.5]
export const F132_CLIP: [number, number] = [-10, 30]
export const F132_GRID = 60 // 61 × 61 vertices
export const F132_PANELS = [
  { c: 20, title: 'c = 20: positive definite', marker: 'minimum' },
  { c: 18, title: 'c = 18: positive semidefinite', marker: 'minimum along a whole line' },
  { c: 7, title: 'c = 7: indefinite', marker: 'saddle point' },
] as const

/* ───────────────────────── f13-3: level curves of a cubic ───────────────────────── */

export const f133 = (x: number, y: number): number => x ** 3 + y * y - 2 * x * y - x
export const F133_SADDLE_LEVEL = 5 / 27
export const F133_LEVELS = [-0.95, -0.8, -0.5, 0, F133_SADDLE_LEVEL, 0.5, 1, 2, 3]
export const F133_WINDOW = { x: [-1.5, 2] as [number, number], y: [-1.5, 2.5] as [number, number] }
export const hessian133 = (x: number): [[number, number], [number, number]] => [[6 * x, -2], [-2, 2]]

export interface Critical133 {
  at: V2
  f: number
  H: M2
  s: Sym2
  kind: 'minimum' | 'saddle'
}
export function critical133(): [Critical133, Critical133] {
  const make = (at: V2, kind: 'minimum' | 'saddle'): Critical133 => {
    const H = hessian133(at[0])
    return { at, f: f133(at[0], at[1]), H, s: sym2(H[0][0], H[0][1], H[1][1]), kind }
  }
  return [make([1, 1], 'minimum'), make([-1 / 3, -1 / 3], 'saddle')]
}

/** Ray angles (degrees) from (1, 1) used to place one label on each level curve without collisions. */
export const F133_LABEL_RAYS: Record<string, number> = {
  '-0.95': -10, '-0.8': 20, '-0.5': -30, '0': -55, '0.5': -80, '1': 100, '2': 70, '3': 40,
}

/* ───────────────────────── f13-4: the ellipsoid of Lecture 27's K ───────────────────────── */

export const K27: number[][] = [[2, -1, 0], [-1, 2, -1], [0, -1, 2]]

export interface Axis134 {
  lambda: number
  /** Unit eigenvector, first nonzero component positive. */
  q: [number, number, number]
  halfLength: number
  /** Axis endpoint q / √λ. */
  end: [number, number, number]
}

/** Principal axes of x^T K x = 1, ordered λ1 < λ2 < λ3 (major axis first). */
export function ellipsoidAxes(k: number[][] = K27): Axis134[] {
  const e = symEigen(k)
  return [2, 1, 0].map((idx) => {
    let q = e.vectors[idx]
    const first = q.find((v) => Math.abs(v) > 1e-9) ?? 1
    if (first < 0) q = q.map((v) => -v)
    const lambda = e.values[idx]
    const h = 1 / Math.sqrt(lambda)
    return { lambda, q: q as [number, number, number], halfLength: h, end: q.map((v) => v * h) as [number, number, number] }
  })
}

/** Point of the ellipsoid at spherical angles (θ, φ): Σ_k (1/√λ_k) w_k q_k. */
export function ellipsoidPoint(axes: Axis134[], theta: number, phi: number): [number, number, number] {
  const w = [Math.sin(phi) * Math.cos(theta), Math.sin(phi) * Math.sin(theta), Math.cos(phi)]
  const out: [number, number, number] = [0, 0, 0]
  axes.forEach((ax, k) => {
    for (let i = 0; i < 3; i++) out[i] += ax.halfLength * w[k] * ax.q[i]
  })
  return out
}

export const quadForm = (k: number[][], x: number[]): number => x.reduce((s, xi, i) => s + xi * k[i].reduce((t, kij, j) => t + kij * x[j], 0), 0)

/* ───────────────────────── i13-1: quadratic-form explorer ───────────────────────── */

export const I131_DEFAULT = { a: 2, b: 6, c: 20, P: [1, -1] as V2 }
export const I131_RANGE: [number, number] = [-10, 25]
export const I131_PRESETS: { id: string; label: string; a: number; b: number; c: number }[] = [
  { id: 'lec27', label: 'Lecture 27, c = 20', a: 2, b: 6, c: 20 },
  { id: 'c18', label: 'borderline c = 18', a: 2, b: 6, c: 18 },
  { id: 'c7', label: 'indefinite c = 7', a: 2, b: 6, c: 7 },
  { id: 'ex138', label: 'Worked example 13.8', a: 5, b: 2, c: 2 },
  { id: 'neg', label: 'negative definite', a: -2, b: 1, c: -2 },
  { id: 'lec25', label: 'Lecture 25 diag(−1, −3)', a: -1, b: 0, c: -3 },
]

export type LevelSet =
  | { kind: 'ellipse'; semi1: number; semi2: number; area: number }
  | { kind: 'circle'; radius: number }
  | { kind: 'hyperbola'; vertex: number; vertexDeg: number | null; asymptoteDeg: [number, number] | null }
  | { kind: 'lines'; distance: number; lineDeg: number | null }
  | { kind: 'empty' }

export interface Test131 {
  name: string
  /** Does the test certify positive definiteness? null = cannot be applied (a = 0). */
  pass: boolean | null
  detail: string
}

export interface Explorer131 {
  s: Sym2
  verdict: Definiteness
  D1: number
  D2: number
  /** Pivots (no row exchange); null when a = 0. */
  pivots: { d1: number; d2: number; multiplier: number; secondIsZero: boolean } | null
  levelSet: LevelSet
  fP: number
  /** D2 > 0 while the matrix is not positive definite (a < 0). */
  detNotEnough: boolean
  tests: Test131[]
}

export function explorer131(a: number, b: number, c: number, P: V2): Explorer131 {
  const s = sym2(a, b, c)
  const verdict = classify(s.l1, s.l2)
  const D1 = a
  const D2 = s.D
  const pivots = Math.abs(a) > TOL ? { d1: a, d2: Math.abs(D2) < TOL ? 0 : D2 / a, multiplier: b / a, secondIsZero: Math.abs(D2) < TOL } : null
  const fP = energy(a, b, c)(P[0], P[1])
  let levelSet: LevelSet
  if (s.l1 > TOL && s.l2 > TOL) {
    levelSet = s.scalar ? { kind: 'circle', radius: 1 / Math.sqrt(a) } : { kind: 'ellipse', semi1: 1 / Math.sqrt(s.l1), semi2: 1 / Math.sqrt(s.l2), area: Math.PI / Math.sqrt(s.D) }
  } else if (s.l1 > TOL && s.l2 < -TOL) {
    const t = Math.sqrt(s.l1 / -s.l2)
    levelSet = { kind: 'hyperbola', vertex: 1 / Math.sqrt(s.l1), vertexDeg: s.deg1, asymptoteDeg: s.deg1 === null ? null : [(s.deg1 + Math.atan(t) * DEG + 180) % 180, (s.deg1 - Math.atan(t) * DEG + 180) % 180] }
  } else if (s.l1 > TOL && Math.abs(s.l2) <= TOL) {
    levelSet = { kind: 'lines', distance: 1 / Math.sqrt(s.l1), lineDeg: s.deg2 }
  } else levelSet = { kind: 'empty' }
  const posDef = verdict === 'positive definite'
  const tests: Test131[] = [
    { name: 'eigenvalues', pass: s.l1 > TOL && s.l2 > TOL, detail: 'both eigenvalues positive' },
    { name: 'leading determinants', pass: D1 > TOL && D2 > TOL, detail: 'D1 = a > 0 and D2 = ac − b² > 0' },
    { name: 'pivots', pass: pivots ? pivots.d1 > TOL && pivots.d2 > TOL : null, detail: 'both pivots positive' },
    { name: 'energy at P', pass: fP > TOL, detail: 'f(P) > 0 at the test point only' },
  ]
  return { s, verdict, D1, D2, pivots, levelSet, fP, detNotEnough: D2 > TOL && a < -TOL && !posDef, tests }
}

/** Sign-aware "± |v|" helper for the completed square: returns ['+' | '−', |v|] with −0 treated as +. */
export function signParts(v: number, digits = 3): ['+' | '−', number] {
  const r = Number(v.toFixed(digits))
  return r < 0 ? ['−', -r] : ['+', r + 0] // r + 0 turns −0 into 0
}

/** Contour levels of the i13-1 contour panel: f = 0.25, 1, 4, 9 (and the negatives when indefinite). */
export function contourLevels131(indefinite: boolean): number[] {
  const pos = [0.25, 1, 4, 9]
  return indefinite ? [...pos.map((v) => -v).reverse(), ...pos] : pos
}

/* ───────────────────────── i13-2: counting eigenvalues with pivots ───────────────────────── */

export const I132_PRESETS: { id: string; label: string; A: number[][] }[] = [
  { id: 'ex134', label: 'Worked example 13.4', A: [[1, 2, 0], [2, 1, 2], [0, 2, 1]] },
  { id: 'k27', label: "Lecture 27's K", A: [[2, -1, 0], [-1, 2, -1], [0, -1, 2]] },
  { id: 'ex7', label: 'Exercise 7', A: [[2, 1, 0], [1, -1, 1], [0, 1, 3]] },
]
export const I132_S_RANGE: [number, number] = [-4, 6]

/** Leading determinants D1, D2, D3 of A − sI. */
export function shiftedMinors(A: number[][], s: number): [number, number, number] {
  const M = A.map((r, i) => r.map((v, j) => (i === j ? v - s : v)))
  return [M[0][0], M[0][0] * M[1][1] - M[0][1] * M[1][0], detN(M)]
}

export interface Shift132 {
  M: number[][]
  minors: [number, number, number]
  /** null when a zero sits in a pivot position (D1 or D2 ≈ 0). */
  pivots: [number, number, number] | null
  zeroInPivot: boolean
  sIsEigenvalue: boolean
  /** Strictly positive / negative pivots (null with `pivots`). */
  positive: number | null
  negative: number | null
  /** Eigenvalues of A, largest first, and how many exceed s. */
  eigenvalues: number[]
  above: number
  detM: number
}

export function shift132(A: number[][], s: number): Shift132 {
  const M = A.map((r, i) => r.map((v, j) => (i === j ? v - s : v)))
  const minors = shiftedMinors(A, s)
  const [D1, D2, D3] = minors
  const zeroInPivot = Math.abs(D1) <= TOL || Math.abs(D2) <= TOL
  const sIsEigenvalue = Math.abs(D3) <= TOL
  const pivots: [number, number, number] | null = zeroInPivot ? null : [D1, D2 / D1, sIsEigenvalue ? 0 : D3 / D2]
  const eig = symEigen(A).values
  return {
    M,
    minors,
    pivots,
    zeroInPivot,
    sIsEigenvalue,
    positive: pivots ? pivots.filter((p) => p > TOL).length : null,
    negative: pivots ? pivots.filter((p) => p < -TOL).length : null,
    eigenvalues: eig,
    above: eig.filter((l) => l > s + TOL).length,
    detM: D3,
  }
}

/** Editing one entry of a symmetric matrix: the changed entry is mirrored across the diagonal. */
export function mirrorEdit(prev: number[][], next: number[][]): number[][] {
  const out = next.map((r) => r.slice())
  for (let i = 0; i < out.length; i++) {
    for (let j = 0; j < out.length; j++) {
      if (i !== j && next[i][j] !== prev[i][j]) out[j][i] = next[i][j]
    }
  }
  return out
}
