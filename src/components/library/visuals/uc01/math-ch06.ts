/**
 * UC01 chapter 6 — pure mathematics for i6-1 (basis explorer), i6-2 (four subspaces of A = u vᵀ) and the
 * fixed data of f6-1 … f6-3. No React here so every number can be unit-tested against ch06_verify.py.
 */
import { dot, norm, type V2 } from './math-ch01'

export type { V2 }

export const TOL = 1e-9

const clean = (v: number): number => (Object.is(v, -0) || Math.abs(v) < 1e-12 ? 0 : v)

/* ───────────────────────── i6-1: basis explorer ───────────────────────── */

export const detOf = (v1: V2, v2: V2): number => v1[0] * v2[1] - v1[1] * v2[0]

export interface BasisAnalysis {
  D: number
  mode: 'basis' | 'line' | 'point'
  nearlyDependent: boolean
  /** Independent case. */
  c: V2 | null
  /** Dependent case: spanning vector, pivot column (1 or 2), k, t, particular pair and direction of all pairs. */
  p: V2 | null
  pivotCol: 1 | 2 | null
  k: number
  t: number
  cp: V2 | null
  s: V2 | null
  hasCoords: boolean
  /** True when the coordinates are unique (independent case). */
  unique: boolean
}

export function analyzeBasis(v1: V2, v2: V2, b: V2): BasisAnalysis {
  const D = detOf(v1, v2)
  const base = { D, nearlyDependent: false, c: null, p: null, pivotCol: null, k: 0, t: 0, cp: null, s: null, unique: false }
  if (Math.abs(D) >= TOL) {
    const c: V2 = [(b[0] * v2[1] - b[1] * v2[0]) / D, (v1[0] * b[1] - v1[1] * b[0]) / D]
    return { ...base, mode: 'basis', nearlyDependent: Math.abs(D) < 0.5, c, hasCoords: true, unique: true }
  }
  const z1 = norm(v1) < TOL
  const z2 = norm(v2) < TOL
  if (z1 && z2) {
    const zeroB = norm(b) < TOL
    return { ...base, mode: 'point', hasCoords: zeroB, cp: zeroB ? [0, 0] : null }
  }
  const pivotCol: 1 | 2 = !z1 ? 1 : 2
  const p = pivotCol === 1 ? v1 : v2
  const q = pivotCol === 1 ? v2 : v1
  const pp = dot(p, p)
  const k = dot(p, q) / pp
  const t = dot(p, b) / pp
  const inSpan = Math.abs(p[0] * b[1] - p[1] * b[0]) < TOL
  const cp: V2 = pivotCol === 1 ? [t, 0] : [0, t]
  const s: V2 = pivotCol === 1 ? [clean(-k), 1] : [1, 0]
  return { ...base, mode: 'line', p, pivotCol, k, t, cp: inSpan ? cp : null, s, hasCoords: inSpan }
}

/** Coordinates beyond 99 in absolute value use scientific notation with 3 significant digits. */
export function fmtCoord(v: number): string {
  if (!Number.isFinite(v)) return '—'
  const r = clean(v)
  if (Math.abs(r) > 99) return r.toExponential(2).replace('e+', ' × 10^').replace('e-', ' × 10^−').replace('-', '−')
  const s = r.toFixed(2)
  return Number(s) === 0 ? '0.00' : s.replace('-', '−')
}

export interface BasisPreset {
  label: string
  v1: V2
  v2: V2
  b: V2
}
export const BASIS_DEFAULT: BasisPreset = { label: 'Independent', v1: [2, 1], v2: [1, 2], b: [4, 5] }
export const BASIS_PRESETS: BasisPreset[] = [
  BASIS_DEFAULT,
  { label: 'Standard basis', v1: [1, 0], v2: [0, 1], b: [4, 5] },
  { label: 'Parallel, b on the line', v1: [1, 2], v2: [2, 4], b: [3, 6] },
  { label: 'Parallel, b off the line', v1: [1, 2], v2: [2, 4], b: [3, 5] },
  { label: 'Nearly parallel', v1: [2, 1], v2: [2, 1.5], b: [4, 5] },
  { label: 'Zero vector', v1: [2, 1], v2: [0, 0], b: [4, 2] },
]

/** Round to the half-integer grid (no −0). */
export const snapHalf = (p: V2): V2 => [clean(Math.round(p[0] * 2) / 2), clean(Math.round(p[1] * 2) / 2)]

/* ───────────────────────── i6-2: A = u vᵀ ───────────────────────── */

export interface Four {
  A: number[][]
  rank: 0 | 1
  vPerp: V2
  uPerp: V2
  vx: number
  Ax: V2
  xr: V2 | null
  xn: V2 | null
  AxN: V2 | null
  uy: number
  ATy: V2
  yInLeftNull: boolean
}

export function analyzeFour(u: V2, v: V2, x: V2, y: V2): Four {
  const A = [[u[0] * v[0], u[0] * v[1]], [u[1] * v[0], u[1] * v[1]]].map((r) => r.map(clean))
  const zero = norm(u) < TOL || norm(v) < TOL
  const vx = dot(v, x)
  const Ax: V2 = [clean(vx * u[0]), clean(vx * u[1])]
  const uy = clean(dot(u, y))
  const ATy: V2 = [clean(uy * v[0]), clean(uy * v[1])]
  let xr: V2 | null = null
  let xn: V2 | null = null
  let AxN: V2 | null = null
  if (!zero) {
    const f = vx / dot(v, v)
    xr = [clean(f * v[0]), clean(f * v[1])]
    xn = [clean(x[0] - xr[0]), clean(x[1] - xr[1])]
    const w = dot(v, xn)
    AxN = [clean(w * u[0]), clean(w * u[1])]
  }
  return {
    A,
    rank: zero ? 0 : 1,
    vPerp: [clean(-v[1]), clean(v[0])],
    uPerp: [clean(-u[1]), clean(u[0])],
    vx: clean(vx),
    Ax,
    xr,
    xn,
    AxN,
    uy,
    ATy,
    yInLeftNull: Math.abs(uy) < TOL,
  }
}

export const FOUR_DEFAULT = { u: [1, 2] as V2, v: [3, 1] as V2, x: [1, 2] as V2, y: [2, -1] as V2 }
export const FOUR_PRESETS = [
  { label: 'Default', ...FOUR_DEFAULT },
  { label: 'u along the axes', u: [1, 0] as V2, v: [0, 1] as V2, x: [2, 3] as V2, y: [0, 2] as V2 },
  { label: 'Symmetric', u: [1, 1] as V2, v: [1, 1] as V2, x: [3, 1] as V2, y: [1, -1] as V2 },
]

/** Snap to multiples of 0.5 and clamp to [−lim, lim]². */
export const snapClamp = (p: V2, lim: number): V2 => [clean(Math.max(-lim, Math.min(lim, Math.round(p[0] * 2) / 2))), clean(Math.max(-lim, Math.min(lim, Math.round(p[1] * 2) / 2)))]

/** Clip a point to the square [−lim, lim]² along the ray from the origin; also reports whether it was outside. */
export function clipRay(p: V2, lim: number): { p: V2; outside: boolean } {
  const m = Math.max(Math.abs(p[0]), Math.abs(p[1]))
  return m <= lim + 1e-9 ? { p, outside: false } : { p: [(p[0] * lim) / m, (p[1] * lim) / m], outside: true }
}

/* ───────────────────────── f6-1 ───────────────────────── */

export const F61 = {
  v: [2, 1] as V2,
  v2: [4, 2] as V2,
  w1: [2, 1] as V2,
  w2: [1, 2] as V2,
  w3: [1, -1] as V2,
}
/** v1 − v2 − v3 = 0 for panel 3 (v3 = v1 − v2). */
export const f61Panel3Relation = (): V2 => [F61.w1[0] - F61.w2[0] - F61.w3[0], F61.w1[1] - F61.w2[1] - F61.w3[1]]
export const f61Panel4Det = (): number => detOf(F61.w1, F61.w2)

/* ───────────────────────── f6-3: A = c1 r1ᵀ + c2 r2ᵀ ───────────────────────── */

export const F63_C = [[1, 3, 4], [2, 8, 10]]
export const F63_R = [[1, 2, 0, 2], [0, 0, 1, 1]]
export const outer = (c: number[], r: number[]): number[][] => c.map((a) => r.map((b) => a * b))
export const F63_LAYERS = F63_C.map((c, k) => outer(c, F63_R[k]))
export const F63_A = F63_LAYERS[0].map((row, i) => row.map((v, j) => v + F63_LAYERS[1][i][j]))
