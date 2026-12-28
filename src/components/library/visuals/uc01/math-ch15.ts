/**
 * Chapter 15 maths — similar matrices and Jordan form (figures f15-1 … f15-4; interactives i15-1, i15-2).
 * Pure functions; parity with the chapter's Python checks is asserted in uc01-ch15-math.test.ts.
 */
import { eigen2, eigenvector2, inv2, isScalarMatrix, lineAngleDeg, mul2, TOL, type Eigen2, type M2, type V2 } from './linalg'

/* ───────────────────────── f15-1: one map, two coordinate systems ───────────────────────── */

export const A151: M2 = [[3, 2], [1, 4]]
export const M151: M2 = [[1, 2], [0, 1]]
export const X151: V2 = [3, 1]

export const applyM2 = (m: M2, v: V2): V2 => [m[0][0] * v[0] + m[0][1] * v[1], m[1][0] * v[0] + m[1][1] * v[1]]

export function figure151() {
  const Minv = inv2(M151)!
  const B = mul2(mul2(Minv, A151), M151)
  const Ax = applyM2(A151, X151)
  return { Minv, B, Ax, xCoords: applyM2(Minv, X151), AxCoords: applyM2(Minv, Ax), By: applyM2(B, applyM2(Minv, X151)) }
}

/* ───────────────────────── f15-2: the trace–determinant map ───────────────────────── */

export const F152_WINDOW = { T: [-2, 12] as [number, number], D: [-6, 36] as [number, number] }
export const parabolaD = (T: number): number => (T * T) / 4

export interface Point152 {
  id: 'P1' | 'P2' | 'P3' | 'P4'
  T: number
  D: number
  /** Representative matrices with this trace and determinant. */
  reps: M2[]
}
export const POINTS_152: Point152[] = [
  { id: 'P1', T: 7, D: 10, reps: [[[3, 2], [1, 4]]] },
  { id: 'P2', T: 10, D: 25, reps: [[[5, 0], [0, 5]], [[5, 1], [0, 5]], [[6, 1], [-1, 4]], [[5, 100], [0, 5]]] },
  { id: 'P3', T: 4, D: 5, reps: [[[1, -2], [1, 3]]] },
  { id: 'P4', T: 2, D: -3, reps: [[[1, 2], [2, 1]], [[3, 6], [0, -1]]] },
]

/* ───────────────────────── i15-1: similarity explorer ───────────────────────── */

export const I151_PRESETS: { id: string; label: string; A: M2 }[] = [
  { id: 'default', label: 'A = [[3, 2], [1, 4]]', A: [[3, 2], [1, 4]] },
  { id: '5i', label: '5I = [[5, 0], [0, 5]]', A: [[5, 0], [0, 5]] },
  { id: 'j', label: 'J = [[5, 1], [0, 5]]', A: [[5, 1], [0, 5]] },
  { id: 'rep', label: '[[6, 1], [−1, 4]]', A: [[6, 1], [-1, 4]] },
  { id: 'cx', label: 'complex: [[1, −2], [1, 3]]', A: [[1, -2], [1, 3]] },
]
export const I151_DEFAULT_M: M2 = [[1, 2], [0, 1]]

export interface MatrixInfo {
  T: number
  D: number
  eig: Eigen2
  scalar: boolean
  /** Independent (complex) eigenvectors: 2 if Δ ≠ 0 or the matrix is λI, else 1. */
  independent: 1 | 2
  /** Real eigenvalue/direction pairs, larger eigenvalue first; one entry when repeated; empty when complex or scalar. */
  lines: { lambda: number; vec: V2; deg: number; role: 'larger' | 'smaller' | 'repeated' }[]
}

export function matrixInfo(X: M2): MatrixInfo {
  const eig = eigen2(X)
  const scalar = isScalarMatrix(X)
  const lines: MatrixInfo['lines'] = []
  if (!scalar && eig.kind !== 'complex') {
    if (eig.kind === 'repeated') {
      const v = eigenvector2(X, eig.values[0])
      if (v) lines.push({ lambda: eig.values[0], vec: v, deg: lineAngleDeg(v), role: 'repeated' })
    } else {
      eig.values.forEach((lambda, i) => {
        const v = eigenvector2(X, lambda)
        if (v) lines.push({ lambda, vec: v, deg: lineAngleDeg(v), role: i === 0 ? 'larger' : 'smaller' })
      })
    }
  }
  return { T: eig.T, D: eig.D, eig, scalar, independent: eig.kind === 'repeated' && !scalar ? 1 : 2, lines }
}

export interface Similarity {
  detM: number
  singular: boolean
  Minv: M2 | null
  B: M2 | null
  infoA: MatrixInfo
  infoB: MatrixInfo | null
  /** M⁻¹ v_A is parallel to v_B for every eigenvector line (consistency check). */
  consistent: boolean | null
}

export function similarity(A: M2, M: M2): Similarity {
  const detM = M[0][0] * M[1][1] - M[0][1] * M[1][0]
  const infoA = matrixInfo(A)
  const Minv = inv2(M)
  if (!Minv) return { detM, singular: true, Minv: null, B: null, infoA, infoB: null, consistent: null }
  const B = mul2(mul2(Minv, A), M)
  const infoB = matrixInfo(B)
  let consistent = true
  if (infoA.lines.length !== infoB.lines.length) consistent = false
  infoA.lines.forEach((la) => {
    const mapped = applyM2(Minv, la.vec)
    const match = infoB.lines.some((lb) => Math.abs(Math.abs(la.lambda - lb.lambda)) < 1e-6 && Math.abs(mapped[0] * lb.vec[1] - mapped[1] * lb.vec[0]) < 1e-6 * Math.max(1, Math.hypot(...mapped) * Math.hypot(...lb.vec)))
    if (!match) consistent = false
  })
  return { detM, singular: Math.abs(detM) < TOL, Minv, B, infoA, infoB, consistent }
}

/* ───────────────────────── Jordan blocks (f15-3, i15-2) ───────────────────────── */

/** rank (J − λI)^m = Σ over blocks of max(k − m, 0). */
export const rankPower = (blocks: number[], m: number): number => blocks.reduce((s, k) => s + Math.max(k - m, 0), 0)

/** r_0 … r_n for the block list. */
export const rankSequence = (blocks: number[], n: number): number[] => Array.from({ length: n + 1 }, (_, m) => rankPower(blocks, m))

/** Blocks of size at least m, for m = 1 … n: r_{m−1} − r_m. */
export const blockCounts = (blocks: number[], n: number): number[] => {
  const r = rankSequence(blocks, n)
  return Array.from({ length: n }, (_, i) => r[i] - r[i + 1])
}

/** diag(J_k1(λ), J_k2(λ), …): λ on the diagonal, 1 just above it inside each block. */
export function jordanMatrix(blocks: number[], lambda: number): number[][] {
  const n = blocks.reduce((s, k) => s + k, 0)
  const J = Array.from({ length: n }, () => Array.from({ length: n }, () => 0))
  let s = 0
  for (const k of blocks) {
    for (let i = 0; i < k; i++) {
      J[s + i][s + i] = lambda
      if (i + 1 < k) J[s + i][s + i + 1] = 1
    }
    s += k
  }
  return J
}

/** Start/end (exclusive) of each block along the diagonal. */
export const blockRanges = (blocks: number[]): [number, number][] => {
  let s = 0
  return blocks.map((k) => {
    const r: [number, number] = [s, s + k]
    s += k
    return r
  })
}

export const K153 = jordanMatrix([3, 1], 0)
export const J153 = jordanMatrix([2, 2], 0)

export type BlockParse = { ok: true; sizes: number[] } | { ok: false }

/** Comma-separated positive whole numbers; anything else (empty, 0, negative, fractional, text) is invalid. */
export function parseBlocks(text: string): BlockParse {
  const parts = text.split(',').map((t) => t.trim())
  if (parts.length === 0 || parts.some((t) => !/^\d+$/.test(t))) return { ok: false }
  const sizes = parts.map(Number)
  if (sizes.some((k) => k < 1 || !Number.isSafeInteger(k))) return { ok: false }
  return { ok: true, sizes }
}

export const I152_PRESETS: { id: string; label: string; n: number; lambda: number; b1: string; b2: string }[] = [
  { id: 'a', label: '3+1 vs 2+2 (n = 4, λ = 0)', n: 4, lambda: 0, b1: '3,1', b2: '2,2' },
  { id: 'b', label: '3+3 vs 4+1+1 (n = 6, λ = 2)', n: 6, lambda: 2, b1: '3,3', b2: '4,1,1' },
  { id: 'c', label: '4+1+1 vs 3+2+1 (n = 6, λ = 0)', n: 6, lambda: 0, b1: '4,1,1', b2: '3,2,1' },
  { id: 'd', label: '2+1 vs 2+1 (n = 3, λ = 1)', n: 3, lambda: 1, b1: '2,1', b2: '2,1' },
]

export interface Verdict152 {
  similar: boolean
  r1: number[]
  r2: number[]
  eig1: number
  eig2: number
  /** First m where the ranks differ, with both values (null when similar). */
  firstDiff: { m: number; a: number; b: number } | null
  /** Columns m where the rank rows differ. */
  diffColumns: number[]
}

export function verdict152(b1: number[], b2: number[], n: number): Verdict152 {
  const r1 = rankSequence(b1, n)
  const r2 = rankSequence(b2, n)
  const diffColumns = r1.flatMap((v, m) => (v !== r2[m] ? [m] : []))
  const sorted = (b: number[]) => [...b].sort((x, y) => y - x).join(',')
  return {
    similar: sorted(b1) === sorted(b2),
    r1,
    r2,
    eig1: b1.length,
    eig2: b2.length,
    firstDiff: diffColumns.length ? { m: diffColumns[0], a: r1[diffColumns[0]], b: r2[diffColumns[0]] } : null,
    diffColumns,
  }
}

/* ───────────────────────── f15-4: fragility of J4(0) ───────────────────────── */

/** Eigenvalues of J4(0) with ε in the corner: the four fourth roots of ε, ε^{1/4}·{1, i, −1, −i}. */
export const fourthRootsOfEps = (eps: number): V2[] => {
  const r = eps ** 0.25
  return [[r, 0], [0, r], [-r, 0], [0, -r]]
}
export const F154 = [
  { eps: 1e-8, radius: 0.01, label: 'ε = 10⁻⁸: |λ| = 0.01', series: 'lib-c1' as const },
  { eps: 1e-4, radius: 0.1, label: 'ε = 10⁻⁴: |λ| = 0.1', series: 'lib-c2' as const },
]
/** X_ε = J4(0) with ε in entry (4, 1). */
export const jordanPerturbed = (eps: number): number[][] => [[0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1], [eps, 0, 0, 0]]
