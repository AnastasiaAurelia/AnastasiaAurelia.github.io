/**
 * UC08 chapter 15 (semidefinite relaxations and randomized methods for nonconvex QCQP): pure maths behind
 * f15-1…f15-5, i15-1 and i15-2. Checked against production/courses/UC08/verification/ch15_verify.py in
 * __tests__/uc08-ch15-math.test.ts.
 */
import { mulberry32, type Pt } from './math-shared'

export type P3 = [number, number, number]

/* ───────────────────────── f15-1: lifting x ↦ (x, x²) ───────────────────────── */

/** Objective 0.8x with the Boolean constraint x² = 1: p⋆ = −0.8 at x = −1. */
export const F151_C = 0.8
export const F151_LEVELS = [-1, -0.5, 0, 0.5, 1]
export const f151Value = (x: number): number => F151_C * x
export const F151_OPTIMUM: Pt = [-1, 1]

/* ───────────────────────── f15-2: the elliptope of 3 × 3 correlation matrices ───────────────────────── */

/** Determinant of [[1, a, b], [a, 1, c], [b, c, 1]]: ≥ 0 together with |a|, |b|, |c| ≤ 1 describes X ⪰ 0. */
export const detCorr = (a: number, b: number, c: number): number => 1 + 2 * a * b * c - a * a - b * b - c * c

/** Boundary of the elliptope (rank ≤ 2): Gram matrix of three unit vectors in the plane at angles 0, s, t. */
export const elliptopePoint = (s: number, t: number): P3 => [Math.cos(s), Math.cos(t), Math.cos(t - s)]

export const F152_CORNERS: { at: P3; label: string }[] = [
  { at: [1, 1, 1], label: 'all together' },
  { at: [1, -1, -1], label: '{1,2}|{3}' },
  { at: [-1, 1, -1], label: '{1,3}|{2}' },
  { at: [-1, -1, 1], label: '{2,3}|{1}' },
]
/** Triangle objective Tr(WX) = 2(a + b + c). */
export const traceWX = (p: P3): number => 2 * (p[0] + p[1] + p[2])
export const F152_SDP_OPTIMUM: P3 = [-0.5, -0.5, -0.5]
/** Distance between the planes a + b + c = −1 and a + b + c = −3/2 along (1, 1, 1)/√3. */
export const F152_PLANE_GAP = 1 / (2 * Math.sqrt(3))
/** Tetrahedron edges between the four corners. */
export const F152_EDGES: [number, number][] = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]]

/* ───────────────────────── f15-3: dual function of a one-constraint QCQP ───────────────────────── */

/** g(λ) for minimize x₁² − x₂² + x₂ s.t. x₁² + x₂² ≤ 1: −λ − 1/(4(λ − 1)) for λ > 1, −∞ for 0 ≤ λ ≤ 1. */
export const dualG = (lam: number): number => (lam > 1 ? -lam - 1 / (4 * (lam - 1)) : -Infinity)
export const F153_PSTAR = -2
export const F153_LAMBDA_STAR = 1.5
export const F153_TABLE: [number, number][] = [[1.1, -3.6], [1.25, -2.25], [1.5, -2], [2, -2.25], [3, -3.125], [4, -4.083333]]

/* ───────────────────────── i15-1: random hyperplanes ───────────────────────── */

/** Goemans–Williamson constant α = min over θ of (2/π) θ/(1 − cos θ) = 0.878567 at θ⋆ = 133.56°. */
export const GW_ALPHA = 0.878567
export const GW_THETA_STAR_DEG = 133.56
export const GW_T_STAR = -0.689158
export const I151_DEFAULT_DEG = 120
export const I151_LINE_KEEP = 30
export const I151_SEED = 15

export const degToRad = (d: number): number => (d * Math.PI) / 180

/** Separation probability θ/π (θ in degrees). */
export const sepProb = (deg: number): number => deg / 180
/** E[x̂₁x̂₂] = 1 − 2θ/π = (2/π) arcsin(cos θ). */
export const expectedProduct = (deg: number): number => 1 - (2 * deg) / 180
/** Goemans–Williamson ratio (2/π) θ/(1 − cos θ); null at θ = 0 (0/0, limit +∞). */
export function gwRatio(deg: number): number | null {
  if (deg <= 0) return null
  const th = degToRad(deg)
  return ((2 / Math.PI) * th) / (1 - Math.cos(th))
}
/** The same ratio as a function of t = cos θ: (2/π) arccos(t)/(1 − t), t ∈ [−1, 1). */
export const gwRatioT = (t: number): number => ((2 / Math.PI) * Math.acos(Math.max(-1, Math.min(1, t)))) / (1 - t)

/** Numerical minimiser of the ratio (golden-section on θ ∈ [π/2, π]); returns θ in degrees and the value. */
export function gwMinimum(): { deg: number; ratio: number; t: number } {
  let lo = Math.PI / 2
  let hi = Math.PI
  const g = (th: number) => ((2 / Math.PI) * th) / (1 - Math.cos(th))
  const phi = (Math.sqrt(5) - 1) / 2
  let a = hi - phi * (hi - lo)
  let b = lo + phi * (hi - lo)
  for (let i = 0; i < 200; i++) {
    if (g(a) < g(b)) hi = b
    else lo = a
    a = hi - phi * (hi - lo)
    b = lo + phi * (hi - lo)
  }
  const th = (lo + hi) / 2
  return { deg: (th * 180) / Math.PI, ratio: g(th), t: Math.cos(th) }
}

/** A random line through the origin has unit normal u = (cos ψ, sin ψ); it separates v₁ = (1, 0) and v₂ = (cos θ, sin θ) iff the signs of uᵀv differ. A zero inner product counts as non-separating. */
export function separates(psi: number, thetaDeg: number): boolean {
  const th = degToRad(thetaDeg)
  const a = Math.cos(psi)
  const b = Math.cos(psi) * Math.cos(th) + Math.sin(psi) * Math.sin(th)
  if (a === 0 || b === 0) return false
  return a > 0 !== b > 0
}

/** The two arcs of normal angles ψ (radians) whose lines separate the pair: (−π/2, θ − π/2) and (π/2, θ + π/2). */
export function separatingArcs(thetaDeg: number): [number, number][] {
  const th = degToRad(thetaDeg)
  if (th <= 0) return []
  return [[-Math.PI / 2, th - Math.PI / 2], [Math.PI / 2, th + Math.PI / 2]]
}

export interface LineDraw {
  psi: number
  sep: boolean
}

/** Deterministic stream of random lines (seeded, so every reader sees the same draws and tests are reproducible). */
export function makeLineSource(seed = I151_SEED): (thetaDeg: number) => LineDraw {
  const rnd = mulberry32(seed)
  return (thetaDeg) => {
    const psi = 2 * Math.PI * rnd()
    return { psi, sep: separates(psi, thetaDeg) }
  }
}

/** Standard error √(P(1 − P)/N); null when N = 0. */
export const stdErr = (p: number, n: number): number | null => (n > 0 ? Math.sqrt((p * (1 - p)) / n) : null)

/* ───────────────────────── f15-4: Boolean least squares (recorded) ───────────────────────── */

export const F154_P_SDP = 73.346692
export const F154_P_STAR = 77.908849
export const F154_ROUNDED_BALL = 80.684283
export const F154_BALL_BOUND = 36.926725
export const F154_BARS: { ratio: number; count: number }[] = [
  { ratio: 1.0622, count: 432 },
  { ratio: 1.10004, count: 397 },
  { ratio: 1.341758, count: 146 },
  { ratio: 1.366951, count: 25 },
]
export const F154_SAMPLES = 1000

/* ───────────────────────── f15-5: partitioning 16 elements (recorded) ───────────────────────── */

export const F155_P_SDP = -333.0945
export const F155_P_STAR = -296
export const F155_EIG_HEUR = -280
export const F155_EIG_GREEDY = -292
export const F155_EIG_BOUND = -392.98818
export const F155_BIN_LEFT = -340
export const F155_BIN_W = 20
export const F155_RAW = [0, 0, 299, 342, 148, 14, 133, 6, 20, 25, 1, 1, 4, 7, 0, 0, 0]
export const F155_POLISHED = [0, 0, 904, 96, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
/** Best-so-far breakpoints [k, cost] (the cost holds from k up to the next breakpoint). */
export const F155_RAW_STAIRS: [number, number][] = [[1, -212], [2, -276], [3, -288], [10, -292], [18, -296]]
export const F155_GREEDY_STAIRS: [number, number][] = [[1, -288], [4, -292], [5, -296]]
export function bestSoFar(stairs: [number, number][], k: number): number {
  let v = stairs[0][1]
  for (const [kk, c] of stairs) if (k >= kk) v = c
  return v
}

/* ───────────────────────── i15-2: convex-concave procedure for min ‖x − a‖² s.t. ‖x‖² ≥ 1 ───────────────────────── */

export const I152_DEFAULT = { a: [0.2, 0] as Pt, x0: [0, 1] as Pt }
export const I152_TOL = 1e-12

const dot = (p: Pt, q: Pt) => p[0] * q[0] + p[1] * q[1]
export const sqNorm = (p: Pt): number => dot(p, p)
export const objective = (x: Pt, a: Pt): number => sqNorm([x[0] - a[0], x[1] - a[1]])

/** c_k = (1 + ‖x_k‖²)/2: the half-plane H_k = {x : x_kᵀx ≥ c_k} lies inside {‖x‖² ≥ 1}. */
export const halfPlaneLevel = (x: Pt): number => (1 + sqNorm(x)) / 2

/** x_{k+1} = a if x_kᵀa ≥ c_k, else a + (c_k − x_kᵀa)/‖x_k‖² · x_k (projection of a onto H_k). Null when x_k = 0 (the step is undefined). */
export function ccpStep(x: Pt, a: Pt): Pt | null {
  const n2 = sqNorm(x)
  if (n2 === 0) return null
  const c = halfPlaneLevel(x)
  const xa = dot(x, a)
  if (xa >= c) return [a[0], a[1]]
  const s = (c - xa) / n2
  return [a[0] + s * x[0], a[1] + s * x[1]]
}

export function ccpPath(a: Pt, x0: Pt, steps: number): Pt[] {
  const out: Pt[] = [x0]
  for (let i = 0; i < steps; i++) {
    const nx = ccpStep(out[out.length - 1], a)
    if (!nx) break
    out.push(nx)
  }
  return out
}

/** Optimal value f⋆: 0 if ‖a‖ ≥ 1 (a itself is feasible), (1 − ‖a‖)² otherwise; for a = 0 every circle point is optimal (f⋆ = 1). */
export function optimalValue(a: Pt): number {
  const n = Math.hypot(a[0], a[1])
  return n >= 1 ? 0 : (1 - n) ** 2
}

/** Global minimiser: a if ‖a‖ ≥ 1, a/‖a‖ for 0 < ‖a‖ < 1, null when a = 0 (not unique). */
export function globalMinimiser(a: Pt): Pt | null {
  const n = Math.hypot(a[0], a[1])
  if (n >= 1) return [a[0], a[1]]
  if (n === 0) return null
  return [a[0] / n, a[1] / n]
}

export type I152Status = 'start-infeasible' | 'stationary' | 'converged' | 'running'

/** Status of the iterate x_k (judged by the step the procedure would take next). */
export function ccpStatus(a: Pt, x: Pt): I152Status {
  if (sqNorm(x) < 1 - 1e-12) return 'start-infeasible'
  const nx = ccpStep(x, a)
  if (!nx) return 'running'
  const move = Math.hypot(nx[0] - x[0], nx[1] - x[1])
  if (move < I152_TOL) return objective(x, a) - optimalValue(a) > 1e-9 ? 'stationary' : 'converged'
  return 'running'
}
