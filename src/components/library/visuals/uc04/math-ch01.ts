/**
 * UC04 chapter 1 — pure mathematics for f1-1 … f1-4, i1-1 and i1-2 (vectors, the dot product, projections, tacking).
 * Everything here is plain functions/constants so the numbers can be unit-tested against the chapter's Python check.
 */
import { fmtTrim } from '@/components/library/format'
import type { P3 } from './vec3'

export type V2 = [number, number]

export const add2 = (a: V2, b: V2): V2 => [a[0] + b[0], a[1] + b[1]]
export const sub2 = (a: V2, b: V2): V2 => [a[0] - b[0], a[1] - b[1]]
export const scale2 = (a: V2, s: number): V2 => [a[0] * s, a[1] * s]
export const dot2 = (a: V2, b: V2): number => a[0] * b[0] + a[1] * b[1]
export const cross2 = (a: V2, b: V2): number => a[0] * b[1] - a[1] * b[0]
export const norm2 = (a: V2): number => Math.hypot(a[0], a[1])
/** A rotated a quarter turn counterclockwise: ⟨−a2, a1⟩ (no negative zero). */
export const rot90 = (a: V2): V2 => [0 - a[1], a[0]]
export const mid2 = (a: V2, b: V2): V2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]

/** Four significant digits ("0.5369"), true minus, never "−0" or exponent notation for ordinary values. */
export function fmtSig(v: number, digits = 4): string {
  if (!Number.isFinite(v)) return '—'
  if (Math.abs(v) < 1e-9) return '0'
  return Number(v.toPrecision(digits)).toString().replace('-', '−')
}

/* ───────────── f1-1: head-to-tail addition ───────────── */

export const F11 = { A: [3, 1] as V2, B: [1, 2] as V2 }
export const F11_SUM: V2 = add2(F11.A, F11.B) // (4, 3)
export const F11_DIFF: V2 = sub2(F11.A, F11.B) // (2, −1)

/* ───────────── f1-2: medians and the centroid ───────────── */

export const F12 = { A: [1, 1] as V2, B: [7, 2] as V2, C: [3, 6] as V2 }

export function medianFacts(a: V2 = F12.A, b: V2 = F12.B, c: V2 = F12.C) {
  const G: V2 = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3]
  const mBC = mid2(b, c)
  const mAC = mid2(a, c)
  const mAB = mid2(a, b)
  return {
    G,
    mBC,
    mAC,
    mAB,
    /** Length A→G and G→M_BC along the median from A (ratio 2 : 1). */
    longPiece: norm2(sub2(G, a)),
    shortPiece: norm2(sub2(mBC, G)),
  }
}

/* ───────────── f1-3 / i1-1: dot product, angle, projection ───────────── */

export const F13 = { A: [4, 1] as V2, B: [1, 3] as V2 }

export type ParallelKind = 'none' | 'parallel' | 'antiparallel'

export interface DotAnalysis {
  dot: number
  normA: number
  normB: number
  /** A or B is the zero vector: angle and projections do not exist. */
  zero: boolean
  cos: number | null
  thetaDeg: number | null
  /** comp_A B = A·B/|A| and proj_A B = (A·B/|A|²) A (null when A = 0). */
  comp: number | null
  proj: V2 | null
  /** Foot of the perpendicular from the head of B on the line of A (same point as proj_A B). */
  parallel: ParallelKind
  /** Same for the projection of A on B. */
  compAonB: number | null
  projAonB: V2 | null
  status: string
}

const ZERO_MSG = 'Angle and projection undefined: a zero vector has no direction'

/** Everything i1-1 reads out. cos θ is clamped to [−1, 1] only to remove rounding error (never otherwise). */
export function analyzeDot(A: V2, B: V2): DotAnalysis {
  const d = dot2(A, B)
  const na = norm2(A)
  const nb = norm2(B)
  const zero = na < 1e-12 || nb < 1e-12
  const projOn = (u: V2, v: V2): { comp: number; proj: V2 } | null => {
    const nu = norm2(u)
    if (nu < 1e-12) return null
    const k = dot2(u, v) / (nu * nu)
    return { comp: dot2(u, v) / nu, proj: [k * u[0], k * u[1]] }
  }
  const pAB = projOn(A, B)
  const pBA = projOn(B, A)
  if (zero) {
    return { dot: d, normA: na, normB: nb, zero, cos: null, thetaDeg: null, comp: pAB?.comp ?? null, proj: pAB?.proj ?? null, parallel: 'none', compAonB: pBA?.comp ?? null, projAonB: pBA?.proj ?? null, status: ZERO_MSG }
  }
  const raw = d / (na * nb)
  const cos = Math.max(-1, Math.min(1, raw))
  const parallel: ParallelKind = Math.abs(cross2(A, B)) <= 1e-9 * na * nb ? (d > 0 ? 'parallel' : 'antiparallel') : 'none'
  // acos is ill-conditioned at ±1: parallel vectors have exactly 0° / 180°
  const theta = parallel === 'parallel' ? 0 : parallel === 'antiparallel' ? 180 : (Math.acos(cos) * 180) / Math.PI
  const status = parallel === 'parallel' ? 'parallel (θ = 0°)' : parallel === 'antiparallel' ? 'antiparallel (θ = 180°)' : Math.abs(d) < 1e-9 ? 'perpendicular' : d > 0 ? 'acute' : 'obtuse'
  return { dot: d, normA: na, normB: nb, zero, cos, thetaDeg: theta, comp: pAB!.comp, proj: pAB!.proj, parallel, compAonB: pBA!.comp, projAonB: pBA!.proj, status }
}

/** Law of cosines for A, B and the third side A − B (f1-3). */
export function lawOfCosines(A: V2 = F13.A, B: V2 = F13.B) {
  const d = dot2(A, B)
  const a2 = dot2(A, A)
  const b2 = dot2(B, B)
  const diff = sub2(A, B)
  const c2 = dot2(diff, diff)
  const cos = d / Math.sqrt(a2 * b2)
  return { dot: d, a2, b2, c2, expanded: a2 + b2 - 2 * d, cos, thetaDeg: (Math.acos(cos) * 180) / Math.PI, comp: d / Math.sqrt(a2), proj: [(d / a2) * A[0], (d / a2) * A[1]] as V2 }
}

/** Snap a dragged coordinate to the 0.1 grid without floating dust or negative zero. */
export const snap01 = (v: number): number => {
  const r = Math.round(v * 10) / 10
  return r === 0 ? 0 : r
}

/* ───────────── i1-2: tacking ───────────── */

export interface Tack {
  sumDeg: number
  /** w1 = (w·s)s with s = (cos α, sin α); w2 = (w1·b)b with b = (cos(α+β), sin(α+β)). */
  w1: V2
  w2: V2
  /** x-component of w2, its share of the wind strength in percent, and the lengths |w1| = cos α, |w2| = cos α cos β. */
  x: number
  y: number
  pct: number
  len1: number
  len2: number
  status: string
}

const clean0 = (v: number): number => (Math.abs(v) < 1e-15 ? 0 : v)

/** Doubly projected unit wind (strength 1) for sail angle α and boat angle β in degrees, 0 ≤ α, β ≤ 89.5. */
export function tack(alphaDeg: number, betaDeg: number): Tack {
  const a = (alphaDeg * Math.PI) / 180
  const b = (betaDeg * Math.PI) / 180
  const ca = Math.cos(a)
  const w1: V2 = [ca * Math.cos(a), ca * Math.sin(a)]
  const k = ca * Math.cos(b)
  const w2: V2 = [k * Math.cos(a + b), k * Math.sin(a + b)]
  const x = clean0(w2[0])
  const status = x < -1e-9 ? 'pushes INTO the wind' : Math.abs(x) < 1e-9 ? 'no push along the wind (α + β = 90°)' : 'pushes WITH the wind'
  return { sumDeg: alphaDeg + betaDeg, w1, w2, x, y: clean0(w2[1]), pct: x * 100, len1: ca, len2: k, status }
}

export const TACK_DEFAULT = { alpha: 60, beta: 60 }
export const TACK_MAX = 89.5

/* ───────────── f1-4: regular tetrahedron in the unit cube ───────────── */

export const V0: P3 = [0, 0, 0]
export const V1: P3 = [1, 1, 0]
export const V2_: P3 = [0, 1, 1]
export const V3: P3 = [1, 0, 1]
export const TETRA_N1: P3 = [1, -1, -1] // face V0 V1 V3
export const TETRA_N2: P3 = [-1, 1, -1] // face V0 V1 V2
export const TETRA_C1: P3 = [2 / 3, 1 / 3, 1 / 3]
export const TETRA_C2: P3 = [1 / 3, 2 / 3, 1 / 3]

export function dihedral() {
  const dot = TETRA_N1[0] * TETRA_N2[0] + TETRA_N1[1] * TETRA_N2[1] + TETRA_N1[2] * TETRA_N2[2]
  const between = (Math.acos(dot / 3) * 180) / Math.PI
  return { dot, cosBetweenNormals: dot / 3, betweenNormalsDeg: between, dihedralDeg: 180 - between, cosDihedral: -dot / 3 }
}

export const fmtPair = (v: number[], digits = 3): string => `(${v.map((x) => fmtTrim(x, digits)).join(', ')})`
