/**
 * UC11 chapter 8 — pure mathematics for f8-1 … f8-4, i8-1 and i8-2 (principal axes of a 2 × 2 covariance matrix,
 * level / slope / curvature loadings of US Treasury yield changes 2001–2005, scree data, factor exposures).
 * No React; unit-tested in uc11-ch08-math.test.ts against the numbers of verification/ch08_verify.py.
 */
import { normalStream } from '../uc02/math-ch07'

/* ───────────── 2 × 2 principal axes ───────────── */

export type CovState = 'ok' | 'invalid' | 'singular' | 'isotropic'

export interface Pca2 {
  state: CovState
  /** Eigenvalues, λ1 ≥ λ2 (NaN when the matrix is not a covariance matrix). */
  l1: number
  l2: number
  /** PC1 angle in degrees, in (−90, 90]. */
  theta: number
  g1: [number, number]
  g2: [number, number]
  rho: number
  share1: number
  /** λ1/λ2: Infinity when λ2 = 0 (callers must word that state). */
  ratio: number
  /** 1 < ratio < 1.5: PC1 poorly determined. */
  nearlyEqual: boolean
}

const EPS = 1e-9

/**
 * Principal axes of Σ = [[s11, s12], [s12, s22]]. With `standardise` the matrix R = [[1, ρ], [ρ, 1]] is used instead
 * (eigenvalues 1 ± |ρ|, angle ±45°).
 */
export function pca2(s11: number, s22: number, s12: number, standardise = false): Pca2 {
  const bad = (state: CovState): Pca2 => ({ state, l1: NaN, l2: NaN, theta: NaN, g1: [NaN, NaN], g2: [NaN, NaN], rho: NaN, share1: NaN, ratio: NaN, nearlyEqual: false })
  if (!(s11 > 0) || !(s22 > 0)) return bad('invalid')
  const excess = s12 * s12 - s11 * s22
  if (excess > EPS) return bad('invalid')
  const rho = Math.max(-1, Math.min(1, s12 / Math.sqrt(s11 * s22)))
  const [a, d, b] = standardise ? [1, 1, rho] : [s11, s22, s12]
  const mean = (a + d) / 2
  const rad = Math.sqrt(Math.max(0, ((a - d) / 2) ** 2 + b * b))
  const l1 = mean + rad
  const l2 = Math.max(0, mean - rad)
  const theta = (0.5 * Math.atan2(2 * b, a - d) * 180) / Math.PI
  const th = (theta * Math.PI) / 180
  const g1: [number, number] = [Math.cos(th), Math.sin(th)]
  const g2: [number, number] = [-Math.sin(th), Math.cos(th)]
  const isotropic = Math.abs(l1 - l2) < EPS
  const singular = !isotropic && l2 < EPS
  const ratio = singular ? Infinity : l1 / l2
  return {
    state: isotropic ? 'isotropic' : singular ? 'singular' : 'ok',
    l1,
    l2,
    theta,
    g1,
    g2,
    rho,
    share1: l1 / (l1 + l2),
    ratio,
    nearlyEqual: !isotropic && ratio > 1 && ratio < 1.5,
  }
}

/** One-sd ellipse (n + 1 points, closed): √λ1 cos t γ1 + √λ2 sin t γ2, scaled by k standard deviations. */
export function ellipsePoints(p: Pick<Pca2, 'l1' | 'l2' | 'g1' | 'g2'>, k = 1, n = 120): [number, number][] {
  const a = k * Math.sqrt(p.l1)
  const b = k * Math.sqrt(p.l2)
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = (2 * Math.PI * i) / n
    return [a * Math.cos(t) * p.g1[0] + b * Math.sin(t) * p.g2[0], a * Math.cos(t) * p.g1[1] + b * Math.sin(t) * p.g2[1]] as [number, number]
  })
}

/** Lower-triangular Cholesky factor of [[a, b], [b, d]] (PSD allowed: negative round-off clamped to 0). */
export function cholesky2(a: number, d: number, b: number): [[number, number], [number, number]] {
  const l11 = Math.sqrt(Math.max(0, a))
  const l21 = l11 > 0 ? b / l11 : 0
  const l22 = Math.sqrt(Math.max(0, d - l21 * l21))
  return [[l11, 0], [l21, l22]]
}

/** Fixed standard-normal draws u (n pairs), reused for every matrix so the cloud deforms continuously. */
export function normalPairs(n: number, seed: number): [number, number][] {
  const z = normalStream(2 * n, seed)
  return Array.from({ length: n }, (_, i) => [z[2 * i], z[2 * i + 1]] as [number, number])
}

/** Points L u with L the Cholesky factor of [[a, b], [b, d]]. */
export function cloud(u: readonly [number, number][], a: number, d: number, b: number): [number, number][] {
  const [[l11], [l21, l22]] = cholesky2(a, d, b)
  return u.map(([u1, u2]) => [l11 * u1, l21 * u1 + l22 * u2] as [number, number])
}

export const I81_SEED = 8101
export const I81_N = 300
export const I81_DEFAULT = { s11: 25, s22: 18, s12: 12 } as const

/* ───────────── f8-1 ───────────── */

export const F81 = {
  s11: 25,
  s22: 18,
  s12: 12,
  g1: [0.8, 0.6] as [number, number],
  g2: [-0.6, 0.8] as [number, number],
  l1: 34,
  l2: 9,
  seed: 8001,
  n: 200,
} as const

/** Slopes through the origin: y on x = σ12/σ11, x on y drawn in the (x, y) plane = σ22/σ12, PC1 = tan θ. */
export function f81Slopes() {
  const p = pca2(F81.s11, F81.s22, F81.s12)
  return { yOnX: F81.s12 / F81.s11, xOnY: F81.s22 / F81.s12, pc1: Math.tan((p.theta * Math.PI) / 180) }
}

/* ───────────── tenors, loadings, scree (R note, 2001–2005) ───────────── */

export const TENORS = [0.25, 0.5, 1, 2, 3, 5, 7, 10, 20] as const
export const TENOR_LABELS = ['3M', '6M', '1Y', '2Y', '3Y', '5Y', '7Y', '10Y', '20Y'] as const

export const PC1 = [0.1094755, 0.1575183, 0.2518511, 0.3900745, 0.4195167, 0.4206809, 0.4015145, 0.3698262, 0.3109083] as const
export const PC2 = [-0.5239698, -0.4818074, -0.4101837, -0.2071761, -0.0874378, 0.107738, 0.2281416, 0.2833616, 0.3613163] as const
export const PC3 = [-0.539302, -0.2517525, 0.0484077, 0.4764368, 0.4047787, 0.0315375, -0.1467931, -0.272404, -0.3947736] as const
export const LOADINGS = [PC1, PC2, PC3] as const

export const SHARES_5Y = [84.85, 9.26, 2.91, 1.19, 0.59, 0.41, 0.3, 0.27, 0.22] as const
export const CUM_5Y = [84.85, 94.11, 97.02, 98.22, 98.81, 99.22, 99.52, 99.78, 100] as const
export const EIGEN_5Y = [259.74, 28.36, 8.92, 3.65, 1.81, 1.25, 0.92, 0.81, 0.66] as const
export const SHARES_6D = [75.36, 22.61, 1.95, 0.08, 0] as const
export const CUM_6D = [75.36, 97.97, 99.92, 100, 100] as const

/** Score standard deviations √λ_k (bp): 16.1163, 5.3256, 2.9870. */
export const SCORE_SD = [Math.sqrt(259.74), Math.sqrt(28.36), Math.sqrt(8.92)] as const

/** 2 January 2001 yields of the reading (percent), tenors as above. */
export const BASE_YIELDS = [5.87, 5.58, 5.11, 4.87, 4.82, 4.76, 4.97, 4.92, 5.46] as const

export const I82_DEFAULT = { z1: 10, z2: 0, z3: 0 } as const

/** Curve change Δy_j = z1 γ_j1 + z2 γ_j2 + z3 γ_j3 (bp), and the three scaled shapes z_k γ_k. */
export function curveChange(z1: number, z2: number, z3: number) {
  const z = [z1, z2, z3]
  const shapes = LOADINGS.map((g, k) => g.map((v) => z[k] * v))
  const dy = TENORS.map((_, j) => shapes[0][j] + shapes[1][j] + shapes[2][j])
  const std = z.map((v, k) => v / SCORE_SD[k])
  return {
    shapes,
    dy,
    std,
    size: Math.hypot(std[0], std[1], std[2]),
    slope: dy[7] - dy[3],
    newCurve: BASE_YIELDS.map((b, j) => b + dy[j] / 100),
    noMove: z.every((v) => v === 0),
    extreme: std.some((v) => Math.abs(v) > 4),
  }
}

/* ───────────── f8-4: factor exposures (two-decimal loadings of Section 8.8) ───────────── */

export const LOAD_2DP = [
  [0.11, 0.16, 0.25, 0.39, 0.42, 0.42, 0.4, 0.37, 0.31],
  [-0.52, -0.48, -0.41, -0.21, -0.09, 0.11, 0.23, 0.28, 0.36],
  [-0.54, -0.25, 0.05, 0.48, 0.4, 0.03, -0.15, -0.27, -0.39],
] as const

/** e_k = hᵀγ_k for a position h given as a nine-vector over the tenors. */
export function exposures(h: readonly number[]): number[] {
  return LOAD_2DP.map((g) => g.reduce((s, v, j) => s + v * h[j], 0))
}

const unit = (j: number) => TENORS.map((_, i) => (i === j ? 1 : 0))
export const H_OUTRIGHT = unit(7)
export const H_STEEPENER = unit(7).map((v, j) => v - 0.9487 * unit(3)[j])
export const H_FLY = unit(0).map((v, j) => 1.0234 * v + 0.8949 * unit(8)[j] - unit(3)[j])

/** The exposures and full-covariance daily standard deviations printed in the spec / chapter (dollars per $1 dv01). */
export const F84 = [
  { name: 'Outright 10Y', e: [0.37, 0.28, -0.27], sd: 6.25 },
  { name: '2s10s steepener (β = 0.9487)', e: [0, 0.4792, -0.7254], sd: 3.52 },
  { name: '3m/2y/20y fly (1.0234, 0.8949)', e: [0, 0, -1.3817], sd: 4.26 },
] as const
