/**
 * UC01 chapter 11 — pure mathematics for eigenvalues and eigenvectors: unit vectors and their images (f11-1, f11-2),
 * the eigenvector explorer for any 2 by 2 matrix (i11-1), A = SΛS⁻¹ in three steps (f11-3), the population ratio
 * (f11-4) and Fibonacci vectors turning towards the golden-ratio eigenvector (f11-5).
 */
import type { V2 } from '../../geometry'

export type Mat2 = [[number, number], [number, number]]

export const mulMat2 = (A: Mat2, x: V2): V2 => [A[0][0] * x[0] + A[0][1] * x[1], A[1][0] * x[0] + A[1][1] * x[1]]
const DEG = Math.PI / 180

/** Sixteen unit vectors x_m = (cos t_m, sin t_m), t_m = m·22.5°, and their images under A. */
export function unitVectors(A: Mat2, count = 16) {
  return Array.from({ length: count }, (_, m) => {
    const tDeg = (m * 360) / count
    const x: V2 = [Math.cos(tDeg * DEG), Math.sin(tDeg * DEG)]
    return { m, tDeg, x, Ax: mulMat2(A, x) }
  })
}

/** Image of the unit circle under A at parameter t (radians). */
export const circleImage = (A: Mat2, t: number): V2 => mulMat2(A, [Math.cos(t), Math.sin(t)])

/** Largest stretch factor max_|x|=1 |Ax| = sqrt(largest eigenvalue of AᵀA). */
export function maxStretch(A: Mat2): number {
  const a = A[0][0] ** 2 + A[1][0] ** 2
  const b = A[0][0] * A[0][1] + A[1][0] * A[1][1]
  const c = A[0][1] ** 2 + A[1][1] ** 2
  const mean = (a + c) / 2
  return Math.sqrt(mean + Math.sqrt(((a - c) / 2) ** 2 + b * b))
}

/* ───────────────────────── f11-1 / f11-2 fixed matrices ───────────────────────── */

export const A_OPENING: Mat2 = [[2, 1], [1, 2]]
export const Q_ROT90: Mat2 = [[0, -1], [1, 0]]
export const T_DEFECTIVE: Mat2 = [[3, 2], [0, 3]]
export const THREE_I: Mat2 = [[3, 0], [0, 3]]
export const B_WE112: Mat2 = [[4, 1], [2, 3]]

/* ───────────────────────── i11-1: eigen analysis of any 2 by 2 matrix ───────────────────────── */

export const EPS = 1e-9
export const PARALLEL_TOL = 0.02

export type EigenKind = 'real' | 'repeated-line' | 'repeated-all' | 'complex' | 'zero'

export interface Eigen2 {
  T: number
  D: number
  delta: number
  kind: EigenKind
  /** Real eigenvalues, λ1 ≥ λ2 (one entry for a repeated eigenvalue, empty for complex / zero). */
  lambdas: number[]
  /** Eigen-direction angles in degrees in [0, 180), same order as `lambdas` (empty when every direction or none). */
  directions: number[]
  /** Real part, imaginary part (≥ 0) and modulus of the complex pair. */
  re: number
  im: number
  modulus: number
  /** Repeated eigenvalue (or the common value) when kind is repeated-*, else null. */
  repeated: number | null
}

/** Eigenvector for a real λ: (a12, λ − a11) or (λ − a22, a21); null when A − λI = 0 (every direction). */
export function eigenVector(A: Mat2, lambda: number): V2 | null {
  const v1: V2 = [A[0][1], lambda - A[0][0]]
  if (Math.hypot(v1[0], v1[1]) > EPS) return v1
  const v2: V2 = [lambda - A[1][1], A[1][0]]
  if (Math.hypot(v2[0], v2[1]) > EPS) return v2
  return null
}

/** Angle of a direction in degrees reduced to [0, 180). */
export function lineAngleDeg(v: V2): number {
  let d = Math.atan2(v[1], v[0]) / DEG
  d = ((d % 180) + 180) % 180
  return d >= 180 - 1e-9 ? 0 : d
}

export function eigen2(A: Mat2): Eigen2 {
  const T = A[0][0] + A[1][1]
  const D = A[0][0] * A[1][1] - A[0][1] * A[1][0]
  const delta = T * T - 4 * D
  const base = { T, D, delta, re: T / 2, im: 0, modulus: Math.sqrt(Math.max(D, 0)) }
  if (delta > EPS) {
    const s = Math.sqrt(delta)
    const lambdas = [(T + s) / 2, (T - s) / 2]
    const directions = lambdas.map((l) => {
      const v = eigenVector(A, l)
      return v ? lineAngleDeg(v) : 0
    })
    return { ...base, kind: 'real', lambdas, directions, repeated: null }
  }
  if (delta >= -EPS) {
    const lam = T / 2
    const allZero = [A[0][0] - lam, A[0][1], A[1][0], A[1][1] - lam].every((e) => Math.abs(e) <= EPS)
    const isZero = A.flat().every((e) => Math.abs(e) <= EPS)
    if (allZero) return { ...base, kind: isZero ? 'zero' : 'repeated-all', lambdas: [], directions: [], repeated: isZero ? 0 : lam }
    const v = eigenVector(A, lam)
    return { ...base, kind: 'repeated-line', lambdas: [lam], directions: [v ? lineAngleDeg(v) : 0], repeated: lam }
  }
  return { ...base, kind: 'complex', lambdas: [], directions: [], im: Math.sqrt(-delta) / 2, repeated: null }
}

export interface Probe {
  x: V2
  Ax: V2
  normAx: number
  cross: number
  /** Signed angle from x to Ax in degrees in (−180, 180]; null when Ax = 0. */
  angleDeg: number | null
  zeroImage: boolean
  parallel: boolean
  /** x·Ax when parallel (x is a unit vector), else null. */
  lambda: number | null
}

export function probe(A: Mat2, thetaDeg: number): Probe {
  const x: V2 = [Math.cos(thetaDeg * DEG), Math.sin(thetaDeg * DEG)]
  const Ax = mulMat2(A, x)
  const normAx = Math.hypot(Ax[0], Ax[1])
  const cross = x[0] * Ax[1] - x[1] * Ax[0]
  const zeroImage = normAx < EPS
  const angleDeg = zeroImage ? null : Math.atan2(cross, x[0] * Ax[0] + x[1] * Ax[1]) / DEG
  const parallel = !zeroImage && Math.abs(cross) <= PARALLEL_TOL
  return { x, Ax, normAx, cross, angleDeg, zeroImage, parallel, lambda: parallel ? x[0] * Ax[0] + x[1] * Ax[1] : null }
}

/** Every real eigen-direction angle (and its opposite) in [0, 360), increasing. */
export function eigenAngles360(A: Mat2): number[] {
  const e = eigen2(A)
  const out = e.directions.flatMap((d) => [d, d + 180]).map((d) => Number((d % 360).toFixed(9)))
  return out.sort((a, b) => a - b)
}

/** The next eigen-direction angle strictly after θ (wrapping past 360°), or null when there is none. */
export function nextEigenAngle(A: Mat2, thetaDeg: number): number | null {
  const all = eigenAngles360(A)
  if (all.length === 0) return null
  return all.find((a) => a > thetaDeg + 1e-6) ?? all[0]
}

export const I111_DEFAULT: { A: Mat2; theta: number } = { A: [[4, 1], [2, 3]], theta: 0 }
export const I111_LIMIT = { min: -5, max: 5 }

export const I111_PRESETS: { id: string; label: string; A: Mat2 }[] = [
  { id: 'B', label: 'B (Worked example 11.2)', A: [[4, 1], [2, 3]] },
  { id: 'opening', label: 'Opening example', A: [[2, 1], [1, 2]] },
  { id: 'exchange', label: 'Exchange permutation', A: [[0, 1], [1, 0]] },
  { id: 'projection', label: 'Projection onto y = x', A: [[0.5, 0.5], [0.5, 0.5]] },
  { id: 'rotation', label: 'Rotation 90°', A: [[0, -1], [1, 0]] },
  { id: 'repeated', label: 'Repeated eigenvalue 3', A: [[3, 2], [0, 3]] },
  { id: 'threeI', label: '3I', A: [[3, 0], [0, 3]] },
]

/** Status line for the eigenvalues (2 decimals, directions 1 decimal). */
export function eigenStatus(e: Eigen2, f: (v: number, d?: number) => string): { text: string; directions: string | null } {
  switch (e.kind) {
    case 'zero':
      return { text: 'A is the zero matrix: every direction is an eigenvector with λ = 0', directions: null }
    case 'real':
      return { text: `two real eigenvalues: λ1 = ${f(e.lambdas[0])}, λ2 = ${f(e.lambdas[1])}`, directions: `eigen-directions: ${f(e.directions[0], 1)}° and ${f(e.directions[1], 1)}°` }
    case 'repeated-line':
      return { text: `repeated eigenvalue λ = ${f(e.lambdas[0])}: only one line of eigenvectors (direction ${f(e.directions[0], 1)}°), A is not diagonalizable`, directions: null }
    case 'repeated-all':
      return { text: `repeated eigenvalue λ = ${f(e.repeated ?? 0)}: every direction is an eigenvector (A = λI)`, directions: null }
    default:
      return { text: `complex pair λ = ${f(e.re)} ± ${f(e.im)}i, |λ| = ${f(e.modulus)}: no real direction is kept`, directions: null }
  }
}

/** Parallel-status text for a probe. */
export function parallelStatus(p: Probe, f: (v: number, d?: number) => string): string {
  if (p.zeroImage) return 'Ax = 0: x is in the null space, eigenvalue 0'
  if (p.parallel && p.lambda !== null) return `Ax is parallel to x: λ ≈ ${f(p.lambda)}`
  return `not an eigenvector: Ax turns x by ${p.angleDeg === null ? '—' : f(p.angleDeg, 1)}°`
}

/** Check line: λ1 + λ2 = T and λ1·λ2 = D (complex arithmetic for the pair). Returns the sum and product. */
export function eigenSumProduct(e: Eigen2): { sum: number; product: number } | null {
  switch (e.kind) {
    case 'real':
      return { sum: e.lambdas[0] + e.lambdas[1], product: e.lambdas[0] * e.lambdas[1] }
    case 'repeated-line':
    case 'repeated-all':
    case 'zero': {
      const l = e.repeated ?? 0
      return { sum: 2 * l, product: l * l }
    }
    default:
      return { sum: 2 * e.re, product: e.re * e.re + e.im * e.im }
  }
}

/** Scale of the largest part of Ax beyond the window: factor f ≤ 1 so that f·Ax reaches the border, or 1 when inside. */
export function clipFactor(v: V2, half: number): number {
  const m = Math.max(Math.abs(v[0]), Math.abs(v[1]))
  return m > half ? half / m : 1
}

/* ───────────────────────── f11-3: A = SΛS⁻¹ in three steps ───────────────────────── */

export const F113 = {
  B: B_WE112,
  x: [1, 0] as V2,
  eigenvectors: [[1, 1], [1, -2]] as [V2, V2],
  eigenvalues: [5, 2] as [number, number],
}

export function diagonalizeSteps() {
  const { B, x, eigenvectors: [v1, v2], eigenvalues: [l1, l2] } = F113
  const det = v1[0] * v2[1] - v2[0] * v1[1]
  // c = S⁻¹ x with S = [v1 v2]
  const c: V2 = [(v2[1] * x[0] - v2[0] * x[1]) / det, (-v1[1] * x[0] + v1[0] * x[1]) / det]
  const piece = (k: number, v: V2): V2 => [k * v[0], k * v[1]]
  const split: [V2, V2] = [piece(c[0], v1), piece(c[1], v2)]
  const stretched: [V2, V2] = [piece(l1, split[0]), piece(l2, split[1])]
  const sum: V2 = [stretched[0][0] + stretched[1][0], stretched[0][1] + stretched[1][1]]
  return { c, split, stretched, sum, direct: mulMat2(B, x), v1, v2, l1, l2 }
}

/* ───────────────────────── f11-4: juvenile-to-adult ratio ───────────────────────── */

export const POP_A: Mat2 = [[0, 3], [0.5, 0.5]]
export const POP_U0: V2 = [0, 10]

/** u_k = 6(3/2)^k (2, 1) − 4(−1)^k (3, −1), as (juveniles, adults). */
export function populationClosed(k: number): V2 {
  const g = 6 * Math.pow(1.5, k)
  const s = 4 * (k % 2 === 0 ? 1 : -1)
  return [g * 2 - s * 3, g * 1 + s * 1]
}

/** u_k by repeated multiplication. */
export function populationDirect(k: number): V2 {
  let u = POP_U0
  for (let i = 0; i < k; i++) u = mulMat2(POP_A, u)
  return u
}

/** r_k = j_k / a_k = (12·1.5^k − 12(−1)^k) / (6·1.5^k + 4(−1)^k). */
export function populationRatio(k: number): number {
  const sgn = k % 2 === 0 ? 1 : -1
  const g = Math.pow(1.5, k)
  return (12 * g - 12 * sgn) / (6 * g + 4 * sgn)
}

/* ───────────────────────── f11-5: Fibonacci vectors ───────────────────────── */

export const PHI = (1 + Math.sqrt(5)) / 2
export const PSI = (1 - Math.sqrt(5)) / 2 // λ2 ≈ −0.618

export function fib(n: number): number {
  let a = 0
  let b = 1
  for (let i = 0; i < n; i++) [a, b] = [b, a + b]
  return a
}

export function fibonacciVectors(count = 7) {
  return Array.from({ length: count }, (_, k) => {
    const u: V2 = [fib(k + 1), fib(k)]
    const s = Math.pow(PHI, k) / Math.sqrt(5)
    const p: V2 = [s * PHI, s]
    const t = -Math.pow(PSI, k) / Math.sqrt(5)
    const offset: V2 = [t * PSI, t]
    return { k, u, p, offset, ratio: fib(k) === 0 ? null : fib(k + 1) / fib(k) }
  })
}
