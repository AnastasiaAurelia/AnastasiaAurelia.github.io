/**
 * Chapter 17 maths: the house maps of Figure 17.1, change of basis B = M⁻¹AM (Interactive 17.3) and the Haar basis
 * (Figures 17.5–17.7, Interactive 17.6). Pure functions, no React.
 */
import { det2m, inv2, mul2, trace2, type M2, type V2 } from './linalg'

/* ───────────────────────── f17-1: the house ───────────────────────── */

/** Closed house polygon: the last vertex repeats the first. */
export const HOUSE: V2[] = [[0, 0], [2, 0], [2, 1.5], [1, 2.5], [0, 1.5]]
const R = Math.SQRT1_2

export interface HouseMap {
  id: string
  title: string
  /** Linear matrix, or null for the shift. */
  A: M2 | null
  shift?: V2
  /** Text of the roof-tip label "(1, 2.5) → …". */
  linear: boolean
}

export const HOUSE_MAPS: HouseMap[] = [
  { id: 'flip', title: 'flip, A = [[1, 0], [0, −1]]', A: [[1, 0], [0, -1]], linear: true },
  { id: 'rotation', title: 'rotation by 45°, A = [[0.707, −0.707], [0.707, 0.707]]', A: [[R, -R], [R, R]], linear: true },
  { id: 'projection', title: 'projection onto y = x, A = [[0.5, 0.5], [0.5, 0.5]]', A: [[0.5, 0.5], [0.5, 0.5]], linear: true },
  { id: 'shift', title: 'shift by (2, 1), not linear', A: null, shift: [2, 1], linear: false },
]

export function applyHouseMap(m: HouseMap, p: V2): V2 {
  if (m.A) return [m.A[0][0] * p[0] + m.A[0][1] * p[1], m.A[1][0] * p[0] + m.A[1][1] * p[1]]
  return [p[0] + (m.shift?.[0] ?? 0), p[1] + (m.shift?.[1] ?? 0)]
}

/* ───────────────────────── f17-2 / i17-1: change of basis ───────────────────────── */

export const STD_PROJECTION: M2 = [[0.5, 0.5], [0.5, 0.5]]
export const X_TEST: V2 = [3, 1]

export interface BasisPreset {
  id: string
  label: string
  A: M2
  /** Eigenvector matrix (columns), or null when no basis of eigenvectors exists. */
  eigM: M2 | null
}

export const BASIS_PRESETS: BasisPreset[] = [
  { id: 'P1', label: 'A = [[1, 2], [3, 0]]', A: [[1, 2], [3, 0]], eigM: [[1, 2], [1, -3]] },
  { id: 'P2', label: 'projection onto y = x, A = [[0.5, 0.5], [0.5, 0.5]]', A: [[0.5, 0.5], [0.5, 0.5]], eigM: [[1, 1], [1, -1]] },
  { id: 'P3', label: 'reflection in y = x, A = [[0, 1], [1, 0]]', A: [[0, 1], [1, 0]], eigM: [[1, 1], [1, -1]] },
  { id: 'P4', label: 'shear, A = [[1, 1], [0, 1]]', A: [[1, 1], [0, 1]], eigM: null },
]

export const BASIS_DEFAULT = { preset: 'P1', M: [[1, 0], [0, 1]] as number[][] }

export interface BasisResult {
  M: M2
  detM: number
  /** True when |det M| < 0.01: m1 and m2 do not form a basis. */
  degenerate: boolean
  B: M2 | null
  traceB: number | null
  detB: number | null
  /** Coordinates of x in the basis: c = M⁻¹x. */
  c: V2 | null
  /** Output coordinates B c. */
  Bc: V2 | null
  Ax: V2
  /** M(Bc), which must equal Ax. */
  MBc: V2 | null
}

const mv = (m: M2, v: V2): V2 => [m[0][0] * v[0] + m[0][1] * v[1], m[1][0] * v[0] + m[1][1] * v[1]]

export function changeOfBasis(A: M2, M: M2, x: V2 = X_TEST): BasisResult {
  const detM = det2m(M)
  const Ax = mv(A, x)
  if (Math.abs(detM) < 0.01) return { M, detM, degenerate: true, B: null, traceB: null, detB: null, c: null, Bc: null, Ax, MBc: null }
  const Mi = inv2(M)
  if (!Mi) return { M, detM, degenerate: true, B: null, traceB: null, detB: null, c: null, Bc: null, Ax, MBc: null }
  const B = mul2(Mi, mul2(A, M))
  const c = mv(Mi, x)
  const Bc = mv(B, c)
  return { M, detM, degenerate: false, B, traceB: trace2(B), detB: det2m(B), c, Bc, Ax, MBc: mv(M, Bc) }
}

/** Skew-grid lines of the basis: lines parallel to m1 (at integer m2-coordinate) and to m2 (at integer m1-coordinate), |n| ≤ range. */
export function skewGrid(M: M2, range: number): { p: V2; d: V2; family: 1 | 2 }[] {
  const m1: V2 = [M[0][0], M[1][0]]
  const m2: V2 = [M[0][1], M[1][1]]
  const out: { p: V2; d: V2; family: 1 | 2 }[] = []
  for (let n = -range; n <= range; n++) {
    out.push({ p: [n * m2[0], n * m2[1]], d: m1, family: 1 })
    out.push({ p: [n * m1[0], n * m1[1]], d: m2, family: 2 })
  }
  return out
}

/** Coordinates of x in the basis with columns (m1, m2) (null if singular). */
export function coordsIn(M: M2, x: V2): V2 | null {
  const Mi = inv2(M)
  return Mi ? mv(Mi, x) : null
}

/* ───────────────────────── Haar basis ───────────────────────── */

/**
 * Unnormalised Haar vectors of Rⁿ (n a power of two), in the order of the chapter: the all-ones vector, then for
 * block sizes n, n/2, …, 2 the vectors with +1 on the first half of a block, −1 on the second half, 0 elsewhere,
 * blocks left to right. Columns h1, …, hn.
 */
export function haarVectors(n: number): number[][] {
  const out: number[][] = [new Array<number>(n).fill(1)]
  for (let size = n; size >= 2; size /= 2) {
    for (let start = 0; start < n; start += size) {
      const v = new Array<number>(n).fill(0)
      for (let i = 0; i < size / 2; i++) {
        v[start + i] = 1
        v[start + size / 2 + i] = -1
      }
      out.push(v)
    }
  }
  return out
}

export const dot = (a: number[], b: number[]): number => a.reduce((s, x, i) => s + x * b[i], 0)
export const sqLen = (a: number[]): number => dot(a, a)

/** Orthonormal Haar vectors (rows hold the vectors: hn[k] = h_{k+1}/‖h_{k+1}‖). */
export function haarOrthonormal(n: number): number[][] {
  return haarVectors(n).map((h) => {
    const l = Math.sqrt(sqLen(h))
    return h.map((x) => x / l)
  })
}

/** Orthonormal coefficients c_k = hn_kᵀ s. */
export function haarCoefficients(s: number[]): number[] {
  return haarOrthonormal(s.length).map((h) => dot(h, s))
}

/** Rebuild from coefficients (inverse transform): Σ c_k hn_k. */
export function haarRebuild(c: number[]): number[] {
  const H = haarOrthonormal(c.length)
  const out = new Array<number>(c.length).fill(0)
  c.forEach((ck, k) => {
    if (ck !== 0) H[k].forEach((x, i) => (out[i] += ck * x))
  })
  return out
}

/** Indices (0-based) of the k largest |value|, ties broken by the lower index. */
export function topIndices(values: number[], k: number): number[] {
  return values
    .map((v, i) => ({ a: Math.abs(v), i }))
    .sort((p, q) => (q.a - p.a > 1e-9 ? 1 : p.a - q.a > 1e-9 ? -1 : p.i - q.i))
    .slice(0, k)
    .map((e) => e.i)
    .sort((a, b) => a - b)
}

/** True when the k-th and (k+1)-th ranked magnitudes are equal (within 1e-9), so the cut is decided by position. */
export function tieAtCut(values: number[], k: number): boolean {
  if (k >= values.length) return false
  const mags = values.map((v) => Math.abs(v)).sort((a, b) => b - a)
  return Math.abs(mags[k - 1] - mags[k]) <= 1e-9
}

/** Keep only the listed indices of `values` (others zero). */
export const keepOnly = (values: number[], keep: number[]): number[] => values.map((v, i) => (keep.includes(i) ? v : 0))

/* f17-4: eight pixels across an edge ------------------------------------------------ */

export const PIXELS8 = [87, 91, 93, 95, 188, 190, 195, 197]

export interface Approx {
  recon: number[]
  keptIdx: number[]
  sqError: number
  relError: number
}

export function haarApprox(p: number[], k: number): Approx {
  const c = haarCoefficients(p)
  const keptIdx = topIndices(c, k)
  const recon = haarRebuild(keepOnly(c, keptIdx))
  const sq = Math.max(0, sqLen(p.map((x, i) => x - recon[i])))
  return { recon, keptIdx, sqError: sq, relError: Math.sqrt(sq / sqLen(p)) }
}

/** Pixel-basis approximation: the k largest samples by |value| (ranking on s²), the rest set to 0. */
export function pixelApprox(p: number[], k: number): Approx {
  const keptIdx = topIndices(p.map((x) => x * x), k)
  const recon = keepOnly(p, keptIdx)
  const sq = Math.max(0, sqLen(p.map((x, i) => x - recon[i])))
  return { recon, keptIdx, sqError: sq, relError: Math.sqrt(sq / sqLen(p)) }
}

/** Haar coefficients in the unnormalised form c_k = (s·h_k)/‖h_k‖² (the numbers a reader would write down). */
export function haarProjectionCoefficients(p: number[]): number[] {
  return haarVectors(p.length).map((h) => dot(p, h) / sqLen(h))
}

/* i17-2 --------------------------------------------------------------------------- */

export const SIGNAL16 = [90, 92, 95, 97, 100, 102, 105, 107, 109, 111, 190, 192, 194, 197, 199, 201]
export const SIGNAL_ENERGY = sqLen(SIGNAL16)
export const SIGNAL_DEFAULT = { k: 4, basis: 'haar' as 'haar' | 'pixels', both: false }

export interface SignalResult extends Approx {
  energyKept: number
  /** Compression ratio n : k as a number n/k. */
  ratio: number
  tie: boolean
  exact: boolean
  coefficients: number[]
}

export function signalApprox(k: number, basis: 'haar' | 'pixels', s: number[] = SIGNAL16): SignalResult {
  const c = haarCoefficients(s)
  const ranking = basis === 'haar' ? c : s.map((x) => x * x)
  const a = basis === 'haar' ? haarApprox(s, k) : pixelApprox(s, k)
  const energy = sqLen(s)
  return {
    ...a,
    energyKept: 100 * (1 - a.sqError / energy),
    ratio: s.length / k,
    tie: tieAtCut(ranking, k),
    exact: k >= s.length,
    coefficients: c,
  }
}

/* ───────────────────────── f17-5: 8×8 block, 2-D Haar ───────────────────────── */

/** X[i][j] = 50 + 6 i + 120·[j ≥ 4]. */
export function block8(): number[][] {
  return Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => 50 + 6 * i + (j >= 4 ? 120 : 0)))
}

/** C = Hnᵀ X Hn with Hn the orthonormal Haar matrix (columns are the Haar vectors). */
export function haar2D(X: number[][]): number[][] {
  const n = X.length
  const H = haarOrthonormal(n) // H[k] = k-th vector (a column of Hn)
  // (HnᵀX)[k][j] = Σ_i H[k][i] X[i][j]; then (·Hn)[k][l] = Σ_j (·)[k][j] H[l][j]
  const T = Array.from({ length: n }, (_, k) => Array.from({ length: n }, (_, j) => X.reduce((s, row, i) => s + H[k][i] * row[j], 0)))
  return T.map((row) => Array.from({ length: n }, (_, l) => row.reduce((s, v, j) => s + v * H[l][j], 0)))
}

/** X = Hn C Hnᵀ. */
export function haar2DInverse(C: number[][]): number[][] {
  const n = C.length
  const H = haarOrthonormal(n)
  const T = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, l) => C.reduce((s, row, k) => s + H[k][i] * row[l], 0)))
  return T.map((row) => Array.from({ length: n }, (_, j) => row.reduce((s, v, l) => s + v * H[l][j], 0)))
}

export interface Block2DResult {
  /** (row, col) of the kept coefficients. */
  kept: [number, number][]
  recon: number[][]
  sqError: number
  relError: number
  maxPixelError: number
}

/** Keep the k largest |C| (strict gaps at the chapter's k; ties broken by row-major position). */
export function block2DApprox(X: number[][], k: number): Block2DResult {
  const C = haar2D(X)
  const flat = C.flat()
  const idx = topIndices(flat, k)
  const kept: [number, number][] = idx.map((f) => [Math.floor(f / X.length), f % X.length])
  const recon = haar2DInverse(C.map((row, i) => row.map((v, j) => (idx.includes(i * X.length + j) ? v : 0))))
  let sq = 0
  let mx = 0
  X.forEach((row, i) =>
    row.forEach((v, j) => {
      const d = v - recon[i][j]
      sq += d * d
      mx = Math.max(mx, Math.abs(d))
    }),
  )
  sq = Math.max(0, sq)
  const energy = X.flat().reduce((s, v) => s + v * v, 0)
  return { kept, recon, sqError: sq, relError: Math.sqrt(sq / energy), maxPixelError: mx }
}

export const BLOCK_KS = [1, 2, 3, 5, 9]
