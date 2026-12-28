/**
 * Chapter 18 maths: left inverse and projection (Figure 18.2), the minimum-norm least-squares point (Figure 18.4) and
 * the 2×2 pseudoinverse (Interactive 18.1). Pure functions, no React.
 */
import { svd2Closed } from './math-ch16'
import type { M2, V2 } from './linalg'

export type V3 = [number, number, number]

/* ───────────────────────── f18-2: left inverse of a 3×2 matrix ───────────────────────── */

export const F182_A: number[][] = [[1, 0], [1, 1], [1, 3]]
export const F182_B: V3 = [1, 2, 6]
export const F182_B_IN: V3 = [1, 2, 4]

/** L = (AᵀA)⁻¹Aᵀ for a 3×2 matrix of full column rank (null otherwise). */
export function leftInverse3x2(A: number[][]): number[][] | null {
  const g = [[0, 0], [0, 0]]
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let r = 0; r < 3; r++) g[i][j] += A[r][i] * A[r][j]
  const det = g[0][0] * g[1][1] - g[0][1] * g[1][0]
  if (Math.abs(det) < 1e-12) return null
  const gi = [[g[1][1] / det, -g[0][1] / det], [-g[1][0] / det, g[0][0] / det]]
  return [0, 1].map((i) => [0, 1, 2].map((r) => gi[i][0] * A[r][0] + gi[i][1] * A[r][1]))
}

export interface F182Numbers {
  L: number[][]
  xhat: V2
  p: V3
  e: V3
  Atw: V2
  b2: number
  p2: number
  e2: number
  Lbin: V2
}

export function f182Numbers(): F182Numbers {
  const L = leftInverse3x2(F182_A)!
  const mulL = (b: V3): V2 => [L[0][0] * b[0] + L[0][1] * b[1] + L[0][2] * b[2], L[1][0] * b[0] + L[1][1] * b[1] + L[1][2] * b[2]]
  const Ax = (x: V2): V3 => [F182_A[0][0] * x[0] + F182_A[0][1] * x[1], F182_A[1][0] * x[0] + F182_A[1][1] * x[1], F182_A[2][0] * x[0] + F182_A[2][1] * x[1]]
  const xhat = mulL(F182_B)
  const p = Ax(xhat)
  const e: V3 = [F182_B[0] - p[0], F182_B[1] - p[1], F182_B[2] - p[2]]
  const Atw: V2 = [F182_A[0][0] * e[0] + F182_A[1][0] * e[1] + F182_A[2][0] * e[2], F182_A[0][1] * e[0] + F182_A[1][1] * e[1] + F182_A[2][1] * e[2]]
  const sq = (v: number[]) => v.reduce((s, x) => s + x * x, 0)
  return { L, xhat, p, e, Atw, b2: sq(F182_B), p2: sq(p), e2: sq(e), Lbin: mulL(F182_B_IN) }
}

/* ───────────────────────── f18-4: minimum-norm least-squares solution ───────────────────────── */

/** Least-squares solutions of A x = b with A = [[1,2],[2,4],[3,6]], b = (1, 0, 2): the line x1 + 2 x2 = 1/2. */
export const F184 = {
  xPlus: [0.1, 0.2] as V2,
  line: (x1: number): number => (0.5 - x1) / 2,
  points: [
    { at: [0.5, 0] as V2, sq: 0.25 },
    { at: [0, 0.25] as V2, sq: 0.0625 },
    { at: [0.1, 0.2] as V2, sq: 0.05 },
  ],
  radius: Math.sqrt(0.05),
}

/* ───────────────────────── i18-1: 2×2 pseudoinverse ───────────────────────── */

export const PINV_DEFAULT = { A: [[1, 2], [1, 2]] as number[][], x: [3, 1] as V2, showRound: false }
export const PINV_PRESETS: { id: string; label: string; A: number[][] }[] = [
  { id: 'rank1', label: 'Rank one (default)', A: [[1, 2], [1, 2]] },
  { id: 'inv', label: 'Invertible', A: [[1, 2], [1, 3]] },
  { id: 'proj', label: 'Projection', A: [[1, 0], [0, 0]] },
  { id: 'zero', label: 'Zero matrix', A: [[0, 0], [0, 0]] },
]

export interface Pinv2 {
  rank: 0 | 1 | 2
  sigma: [number, number]
  /** True when at least one singular value is at or below the tolerance (shown as 0.0000, "treated as zero"). */
  belowTol: boolean
  Aplus: M2
  /** Row-space projector V1V1ᵀ. */
  rowProj: M2
  /** Unit direction of the row space (rank 1) and nullspace (rank 1); null otherwise. */
  rowDir: V2 | null
  nullDir: V2 | null
  colDir: V2 | null
  leftNullDir: V2 | null
}

/** A⁺ = V S⁺ Uᵀ with the tolerance 1e-9·max(1, σ1) (singular values below it are treated as zero). */
export function pinv2(A: number[][]): Pinv2 {
  const r = svd2Closed(A[0][0], A[0][1], A[1][0], A[1][1])
  const tol = 1e-9 * Math.max(1, r.sigma[0])
  const keep = r.sigma.map((s) => s > tol)
  const rank = (keep[0] ? (keep[1] ? 2 : 1) : 0) as 0 | 1 | 2
  const Aplus: M2 = [[0, 0], [0, 0]]
  const rowProj: M2 = [[0, 0], [0, 0]]
  for (let k = 0; k < rank; k++) {
    const v = r.v[k]
    const u = r.u[k]
    for (let i = 0; i < 2; i++)
      for (let j = 0; j < 2; j++) {
        Aplus[i][j] += (v[i] * u[j]) / r.sigma[k]
        rowProj[i][j] += v[i] * v[j]
      }
  }
  return {
    rank,
    sigma: [r.sigma[0], rank === 2 ? r.sigma[1] : 0],
    belowTol: rank < 2,
    Aplus,
    rowProj,
    rowDir: rank === 1 ? r.v[0] : null,
    nullDir: rank === 1 ? r.v[1] : null,
    colDir: rank === 1 ? r.u[0] : null,
    leftNullDir: rank === 1 ? r.u[1] : null,
  }
}

const mv = (m: M2, v: V2): V2 => [m[0][0] * v[0] + m[0][1] * v[1], m[1][0] * v[0] + m[1][1] * v[1]]

export interface PinvDecomp {
  xr: V2
  xn: V2
  Ax: V2
  AplusAx: V2
  normCheck: [number, number]
}

/** x = x_r + x_n with x_r = V1V1ᵀx; Ax; A⁺Ax (which equals x_r). */
export function decompose(A: number[][], x: V2): PinvDecomp & { p: Pinv2 } {
  const p = pinv2(A)
  const xr = mv(p.rowProj, x)
  const xn: V2 = [x[0] - xr[0], x[1] - xr[1]]
  const Ax: V2 = [A[0][0] * x[0] + A[0][1] * x[1], A[1][0] * x[0] + A[1][1] * x[1]]
  const AplusAx = mv(p.Aplus, Ax)
  return { p, xr, xn, Ax, AplusAx, normCheck: [xr[0] ** 2 + xr[1] ** 2 + xn[0] ** 2 + xn[1] ** 2, x[0] ** 2 + x[1] ** 2] }
}

export function pinvStatus(p: Pinv2): string[] {
  const out: string[] = []
  if (p.rank === 0) out.push('rank 0: A destroys every vector; A+ = 0')
  if (p.rank === 2) out.push('rank 2: A is invertible, A+ = A^{-1}, no nullspace')
  if (p.rank === 1) out.push('rank 1: A+ inverts A only on the row space; the nullspace is destroyed')
  if (p.belowTol) out.push('treated as zero (below tolerance)')
  return out
}
