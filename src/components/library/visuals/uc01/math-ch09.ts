/**
 * UC01 chapter 9 — pure mathematics for orthonormal bases and Gram–Schmidt: coordinates in an orthonormal
 * basis (f9-1), rotation and reflection of a tile (f9-2), Gram–Schmidt in the plane (i9-1) and in R³ with
 * A = QR (i9-2), and Fourier partial sums of a square wave (f9-3).
 */
import type { V2 } from '../../geometry'

export const clean = (v: number): number => (Math.abs(v) < 1e-12 ? 0 : v)
const dot = (a: number[], b: number[]): number => a.reduce((s, v, i) => s + v * b[i], 0)
const norm = (a: number[]): number => Math.sqrt(dot(a, a))

/* ───────────────────────── f9-1 ───────────────────────── */

export const F91 = {
  q1: [0.6, 0.8] as V2,
  q2: [-0.8, 0.6] as V2,
  v: [2, 4] as V2,
}
export function coordinates91() {
  const { q1, q2, v } = F91
  const c1 = q1[0] * v[0] + q1[1] * v[1]
  const c2 = q2[0] * v[0] + q2[1] * v[1]
  const p1: V2 = [c1 * q1[0], c1 * q1[1]]
  const p2: V2 = [c2 * q2[0], c2 * q2[1]]
  return { c1, c2, p1, p2, corners: [[0, 0], p1, v, p2] as V2[], normSq: c1 * c1 + c2 * c2 }
}

/* ───────────────────────── f9-2 ───────────────────────── */

export const TILE: V2[] = [[0, 0], [1, 0], [1, 0.4], [0.4, 0.4], [0.4, 1.2], [0, 1.2]]
export const Q_ROT = [[0.6, -0.8], [0.8, 0.6]]
export const Q_REF = [[0.6, 0.8], [0.8, -0.6]]
export const applyMat = (m: number[][], p: V2): V2 => [m[0][0] * p[0] + m[0][1] * p[1], m[1][0] * p[0] + m[1][1] * p[1]]
export const transformTile = (m: number[][]): V2[] => TILE.map((p) => applyMat(m, p))
export function signedArea(pts: V2[]): number {
  return pts.reduce((s, p, i) => {
    const q = pts[(i + 1) % pts.length]
    return s + (p[0] * q[1] - q[0] * p[1]) / 2
  }, 0)
}
export const ROT_ANGLE_DEG = (Math.atan2(0.8, 0.6) * 180) / Math.PI

/* ───────────────────────── i9-1: Gram–Schmidt in the plane ───────────────────────── */

export const GS2_LIMIT = { min: -4, max: 5 }
export const GS2_DEFAULT = { a: [4, 3] as V2, b: [1, 3] as V2 }

export type Gs2Status = 'ok' | 'a-zero' | 'dependent'
export interface Gs2 {
  status: Gs2Status
  r11: number
  q1: V2
  r12: number
  proj: V2
  B: V2
  aTB: number
  r22: number
  q2: V2
  q1Tq2: number
  R: number[][]
  /** QR = [a b] as rows [[a1, b1], [a2, b2]] (NaN where q2 is undefined). */
  QR: number[][]
}

const NAN2: V2 = [NaN, NaN]
export function gramSchmidt2(a: V2, b: V2): Gs2 {
  const r11 = Math.hypot(a[0], a[1])
  if (r11 < 0.05) {
    return { status: 'a-zero', r11: NaN, q1: NAN2, r12: NaN, proj: NAN2, B: NAN2, aTB: NaN, r22: NaN, q2: NAN2, q1Tq2: NaN, R: [[NaN, NaN], [NaN, NaN]], QR: [[NaN, NaN], [NaN, NaN]] }
  }
  const q1: V2 = [a[0] / r11, a[1] / r11]
  const r12 = q1[0] * b[0] + q1[1] * b[1]
  const proj: V2 = [r12 * q1[0], r12 * q1[1]]
  const B: V2 = [clean(b[0] - proj[0]), clean(b[1] - proj[1])]
  const r22 = Math.hypot(B[0], B[1])
  const aTB = clean(a[0] * B[0] + a[1] * B[1])
  if (r22 < 0.01) {
    return { status: 'dependent', r11, q1, r12, proj, B, aTB, r22: NaN, q2: NAN2, q1Tq2: NaN, R: [[r11, r12], [0, NaN]], QR: [[NaN, NaN], [NaN, NaN]] }
  }
  const q2: V2 = [B[0] / r22, B[1] / r22]
  // QR with Q = [q1 q2] and R = [[r11, r12], [0, r22]].
  const QR = [
    [q1[0] * r11, q1[0] * r12 + q2[0] * r22],
    [q1[1] * r11, q1[1] * r12 + q2[1] * r22],
  ]
  return { status: 'ok', r11, q1, r12, proj, B, aTB, r22, q2, q1Tq2: clean(q1[0] * q2[0] + q1[1] * q2[1]), R: [[r11, r12], [0, r22]], QR }
}

export function gs2Message(s: Gs2Status): string | null {
  if (s === 'a-zero') return 'a must be nonzero: Gram–Schmidt starts by dividing by ‖a‖.'
  if (s === 'dependent') return 'b is a multiple of a: the vectors are dependent, B = 0, and there is no second direction to normalise.'
  return null
}

export const GS2_CAPTIONS = [
  'Drag a and b, then press “Next step”.',
  'Step 1: q₁ = a / ‖a‖',
  'Step 2: project b onto q₁',
  'Step 3: B = b − (q₁ᵀb) q₁ is perpendicular to a',
  'Step 4: q₂ = B / ‖B‖',
]

/* ───────────────────────── i9-2: Gram–Schmidt in R³ ───────────────────────── */

export const GS3_LIMIT = { min: -20, max: 20 }
export type Vec3 = number[]
export type Cols3 = [Vec3, Vec3, Vec3]
export const GS3_PRESETS: { id: string; label: string; cols: Cols3 }[] = [
  { id: 'ex94', label: 'Worked example 9.4', cols: [[2, 3, 6], [10, 8, 9], [17, 1, 2]] },
  { id: 'roots', label: 'square roots', cols: [[1, 0, 1], [2, 1, 0], [1, 1, 1]] },
  { id: 'dep', label: 'dependent', cols: [[1, 1, 0], [1, 2, 1], [0, 1, 1]] },
]
export const GS3_DEFAULT: Cols3 = GS3_PRESETS[0].cols

export type Gs3Status = 'ok' | 'a-zero' | 'b-dependent' | 'c-dependent'

export interface Gs3 {
  status: Gs3Status
  /** Number of q vectors produced before the process stopped (0 to 3). */
  rank: number
  q: (Vec3 | null)[]
  B: Vec3 | null
  C: Vec3 | null
  r11: number
  r12: number
  r22: number
  r13: number
  r23: number
  r33: number
  /** R as a 3 × 3 array; entries that were not produced are NaN. */
  R: number[][]
  /** Orthonormality deviation max |QᵀQ − I| over the q vectors produced; null without any. */
  orthDev: number | null
  /** max |QR − A| over the columns that were produced; null without any. */
  qrDev: number | null
  /** When b stopped the process: whether c is still not a multiple of a (so the true rank would be 2). */
  cIndependentOfA: boolean
}

const TOL = 1e-9
const axpy = (v: Vec3, s: number, q: Vec3): Vec3 => v.map((x, i) => x - s * q[i])
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]

export function gramSchmidt3(cols: Cols3): Gs3 {
  const [a, b, c] = cols
  const R: number[][] = [[NaN, NaN, NaN], [NaN, NaN, NaN], [NaN, NaN, NaN]]
  const out: Gs3 = { status: 'ok', rank: 0, q: [null, null, null], B: null, C: null, r11: NaN, r12: NaN, r22: NaN, r13: NaN, r23: NaN, r33: NaN, R, orthDev: null, qrDev: null, cIndependentOfA: false }
  const sync = () => {
    R[0][0] = out.r11
    R[0][1] = out.r12
    R[0][2] = out.r13
    R[1][1] = out.r22
    R[1][2] = out.r23
    R[2][2] = out.r33
    for (const [i, j] of [[1, 0], [2, 0], [2, 1]]) R[i][j] = out.rank > j ? 0 : NaN
  }
  const finish = (): Gs3 => {
    sync()
    const qs = out.q.filter((x): x is Vec3 => x !== null)
    if (qs.length) {
      let dev = 0
      qs.forEach((u, i) => qs.forEach((v, j) => (dev = Math.max(dev, Math.abs(dot(u, v) - (i === j ? 1 : 0))))))
      out.orthDev = dev
      let qd = 0
      qs.forEach((_, j) => {
        const rebuilt = [0, 1, 2].map((k) => qs.reduce((s, q, i) => s + q[k] * (Number.isFinite(R[i][j]) ? R[i][j] : 0), 0))
        const col = cols[j]
        rebuilt.forEach((v, k) => (qd = Math.max(qd, Math.abs(v - col[k]))))
      })
      out.qrDev = qd
    }
    return out
  }
  out.r11 = norm(a)
  if (out.r11 < TOL) {
    out.status = 'a-zero'
    return finish()
  }
  const q1 = a.map((x) => x / out.r11)
  out.q[0] = q1
  out.rank = 1
  out.r12 = dot(q1, b)
  const B = axpy(b, out.r12, q1).map(clean)
  out.B = B
  out.r22 = norm(B)
  if (out.r22 < TOL) {
    out.status = 'b-dependent'
    out.r22 = NaN
    out.r13 = dot(q1, c)
    out.cIndependentOfA = norm(cross(a, c)) > TOL
    return finish()
  }
  const q2 = B.map((x) => x / out.r22)
  out.q[1] = q2
  out.rank = 2
  out.r13 = dot(q1, c)
  out.r23 = dot(q2, c)
  const C = axpy(axpy(c, out.r13, q1), out.r23, q2).map(clean)
  out.C = C
  out.r33 = norm(C)
  if (out.r33 < TOL) {
    out.status = 'c-dependent'
    out.r33 = NaN
    return finish()
  }
  out.q[2] = C.map((x) => x / out.r33)
  out.rank = 3
  return finish()
}

export function gs3Message(r: Gs3): string | null {
  switch (r.status) {
    case 'a-zero':
      return 'a = 0: there is nothing to normalise; the columns are dependent.'
    case 'b-dependent':
      return 'b is a multiple of a: B = 0 and the process stops after one vector (rank 1).'
    case 'c-dependent':
      return 'c is a combination of a and b: C = 0 and the process stops (rank 2). Q has only two columns; R is 2 by 3.'
    default:
      return null
  }
}

/** Entries that are integers within 1e-9 are marked "exact". */
export const isExactInteger = (v: number): boolean => Number.isFinite(v) && Math.abs(v - Math.round(v)) < 1e-9

/** The step number at which each quantity is produced (1 = after step 1, …). */
export const GS3_STEPS = ['a, b, c as typed', 'Step 1: q₁ = a / ‖a‖', 'Step 2: remove the q₁ part of b, then normalise', 'Step 3: remove the q₁ and q₂ parts of c, then normalise', 'Final: Q, R and the checks']

/* ───────────────────────── f9-3: Fourier partial sums ───────────────────────── */

export const squareWave = (x: number): number => {
  const t = ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)
  return t < Math.PI ? 1 : -1
}
/** Partial sum with the odd harmonics 1, 3, …, up to `maxK` (maxK = 1, 3 or 5). */
export const partialSum = (maxK: number, x: number): number => {
  let s = 0
  for (let k = 1; k <= maxK; k += 2) s += Math.sin(k * x) / k
  return (4 / Math.PI) * s
}
/** ∫₀^{2π} (f − S)² dx = 2π − (16/π) Σ 1/k² over the odd k ≤ maxK. */
export const squaredError = (maxK: number): number => {
  let s = 0
  for (let k = 1; k <= maxK; k += 2) s += 1 / (k * k)
  return 2 * Math.PI - (16 / Math.PI) * s
}
export const FOURIER_TERMS: { maxK: number; label: string; name: string }[] = [
  { maxK: 1, label: '1 term: S₁', name: 'S1' },
  { maxK: 3, label: '2 terms: S₃', name: 'S3' },
  { maxK: 5, label: '3 terms: S₅', name: 'S5' },
]
