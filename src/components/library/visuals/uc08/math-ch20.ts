/**
 * UC08 chapter 20 — pure mathematics for f20-1 … f20-4, i20-1 and i20-2: ridge and lasso shrinkage of a scalar,
 * the group (block) soft threshold, the hyperplane arrangement of a ReLU neuron for two small data sets, and the
 * tabulated results of the convex-network program (the numbers of the chapter's verification script).
 */
import { clipHalfPlane, rectPoly, type Pt } from './math-shared'

/* ───────────────────────── i20-1: shrinkage ───────────────────────── */

export const soft = (y: number, lambda: number) => Math.sign(y) * Math.max(Math.abs(y) - lambda, 0)

export const ridgeMin = (y: number, lambda: number) => y / (1 + lambda)
export const ridgeObjective = (x: number, y: number, lambda: number) => 0.5 * (x - y) ** 2 + 0.5 * lambda * x * x
export const lassoObjective = (x: number, y: number, lambda: number) => 0.5 * (x - y) ** 2 + lambda * Math.abs(x)

/** Top of the scalar plot: the larger curve value at x = ±6, rounded up to a multiple of 5 (at least 5). */
export function scalarTop(y: number, lambda: number): number {
  const m = Math.max(ridgeObjective(-6, y, lambda), ridgeObjective(6, y, lambda), lassoObjective(-6, y, lambda), lassoObjective(6, y, lambda))
  return Math.max(5, Math.ceil(m / 5 - 1e-9) * 5)
}

export interface ScalarShrink {
  xRidge: number
  xLasso: number
  fRidge: number
  fLasso: number
  noPenalty: boolean
  thresholded: boolean
}

export function scalarShrink(y: number, lambda: number): ScalarShrink {
  const xRidge = ridgeMin(y, lambda)
  const thresholded = Math.abs(y) <= lambda
  const xLasso = thresholded ? 0 : soft(y, lambda)
  return {
    xRidge,
    xLasso,
    fRidge: ridgeObjective(xRidge, y, lambda),
    fLasso: lassoObjective(xLasso, y, lambda),
    noPenalty: lambda === 0,
    thresholded: thresholded && lambda > 0,
  }
}

export interface GroupShrink {
  norm: number
  x: [number, number]
  xNorm: number
  objective: number
  off: boolean
}

/** x* = max(1 − λ/‖q‖, 0) q for the objective ½‖x − q‖² + λ‖x‖; q = 0 gives x* = 0. */
export function groupShrink(q: [number, number], lambda: number): GroupShrink {
  const norm = Math.hypot(q[0], q[1])
  const off = norm <= lambda
  const f = off || norm === 0 ? 0 : 1 - lambda / norm
  const x: [number, number] = [f * q[0], f * q[1]]
  const xNorm = Math.hypot(x[0], x[1])
  const objective = 0.5 * ((x[0] - q[0]) ** 2 + (x[1] - q[1]) ** 2) + lambda * xNorm
  return { norm, x, xNorm, objective, off }
}

/* ───────────────────────── f20-1, i20-2: activation patterns ───────────────────────── */

export type DatasetKey = 'A' | 'B'

export interface Dataset {
  key: DatasetKey
  name: string
  X: [number, number][]
  /** Unit-length-free normals of the arrangement lines, one per DISTINCT line, with the data points they serve. */
  lines: { normal: Pt; points: number[]; label: string }[]
  /** Region patterns in the order R1, R2, … */
  regions: [number, number, number][]
  /** Maximum number of patterns 2 (C(2,0) + C(2,1)) for n = 3 points in the plane. */
  bound: number
}

export const DATASETS: Record<DatasetKey, Dataset> = {
  A: {
    key: 'A',
    name: 'slides (two parallel points)',
    X: [[2, 2], [3, 3], [1, 0]],
    lines: [
      { normal: [1, 1], points: [0, 1], label: 'w₁ + w₂ = 0' },
      { normal: [1, 0], points: [2], label: 'w₁ = 0' },
    ],
    regions: [[1, 1, 1], [1, 1, 0], [0, 0, 0], [0, 0, 1]],
    bound: 6,
  },
  B: {
    key: 'B',
    name: 'general position',
    X: [[1, 0], [0, 1], [1, 1]],
    lines: [
      { normal: [1, 0], points: [0], label: 'w₁ = 0' },
      { normal: [0, 1], points: [1], label: 'w₂ = 0' },
      { normal: [1, 1], points: [2], label: 'w₁ + w₂ = 0' },
    ],
    regions: [[1, 1, 1], [1, 0, 1], [1, 0, 0], [0, 0, 0], [0, 1, 0], [0, 1, 1]],
    bound: 6,
  },
}

/** Pre-activations X w. */
export const preActivations = (ds: Dataset, w: Pt): number[] => ds.X.map((x) => x[0] * w[0] + x[1] * w[1])

export const TIE_TOL = 1e-9

export interface NeuronState {
  pre: number[]
  /** Pattern of strictly positive pre-activations (a tie counts as off). */
  pattern: number[]
  zero: boolean
  /** True when some |pre| < 1e-9 (and w ≠ 0). */
  tie: boolean
  /** Regions (1-based numbers) whose closed set contains w; one region in the interior, several on a line. */
  regions: number[]
  /** Output (X w)₊ = D X w. */
  output: number[]
}

export function neuronState(ds: Dataset, w: Pt): NeuronState {
  const pre = preActivations(ds, w)
  const zero = Math.abs(w[0]) < TIE_TOL && Math.abs(w[1]) < TIE_TOL
  const pattern = pre.map((v) => (v > TIE_TOL ? 1 : 0))
  const tie = !zero && pre.some((v) => Math.abs(v) < TIE_TOL)
  const regions: number[] = []
  if (!zero) {
    ds.regions.forEach((p, i) => {
      if (p.every((pj, j) => (pj === 1 ? pre[j] >= -TIE_TOL : pre[j] <= TIE_TOL))) regions.push(i + 1)
    })
  }
  return { pre, pattern, zero, tie, regions, output: pre.map((v) => (v > TIE_TOL ? v : 0)) }
}

/** The window of the weight plane. */
export const W_LIM = 1.5

/** Polygon of region i (1-based) inside the plotting square: all sign constraints of its pattern. */
export function regionPolygon(ds: Dataset, region: number, lim = W_LIM): Pt[] {
  const pat = ds.regions[region - 1]
  let poly = rectPoly([-lim, lim], [-lim, lim])
  ds.X.forEach((x, j) => {
    const s = pat[j] === 1 ? 1 : -1
    poly = clipHalfPlane(poly, [s * x[0], s * x[1]], 0)
  })
  return poly
}

/** Display angle in [0, 360) of a weight vector, in whole degrees. */
export const angleDeg = (w: Pt) => ((Math.round((Math.atan2(w[1], w[0]) * 180) / Math.PI) % 360) + 360) % 360

/* ───────────────────────── f20-2, f20-3, f20-4: tabulated results ───────────────────────── */

export const LAMBDA_MAX_SLIDES = Math.sqrt(74)
export const ZERO_NETWORK_VALUE = 3

/** (λ, p(λ)) for the slides' X and y = (1, 1, 2), from the verification script (zero gap: primal = dual). */
export const P_CURVE: Pt[] = [
  [0.1, 0.285523],
  [0.5, 1.075288],
  [1, 1.645239],
  [2, 2.098372],
  [4, 2.582133],
  [8, 2.993],
  [LAMBDA_MAX_SLIDES, 3],
]
export const P_TANGENT_AT = 1
export const P_TANGENT_SLOPE = 0.752402

/**
 * Monotone cubic (Fritsch–Carlson) interpolation through the tabulated points, with the derivative at λ = 1 set to the
 * known value ‖u*‖ = 0.752402 so that the dashed tangent really touches the curve; constant 3 beyond λ_max.
 */
export function pCurveSamples(n = 220): Pt[] {
  const xs = P_CURVE.map((p) => p[0])
  const ys = P_CURVE.map((p) => p[1])
  const k = xs.length
  const h = xs.slice(1).map((x, i) => x - xs[i])
  const s = ys.slice(1).map((y, i) => (y - ys[i]) / h[i])
  const d = new Array<number>(k).fill(0)
  for (let i = 1; i < k - 1; i++) {
    if (s[i - 1] * s[i] <= 0) d[i] = 0
    else {
      const w1 = 2 * h[i] + h[i - 1]
      const w2 = h[i] + 2 * h[i - 1]
      d[i] = (w1 + w2) / (w1 / s[i - 1] + w2 / s[i])
    }
  }
  d[k - 1] = 0
  d[xs.indexOf(P_TANGENT_AT)] = P_TANGENT_SLOPE
  d[0] = Math.max(s[0], (3 * s[0] - d[1]) / 2) // steeper than the first secant: keeps the curve concave at its start
  const out: Pt[] = []
  for (let i = 0; i < k - 1; i++) {
    const steps = Math.max(8, Math.round(n / (k - 1)))
    for (let j = 0; j < steps; j++) {
      const t = j / steps
      const t2 = t * t
      const t3 = t2 * t
      const y = (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h[i] * d[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h[i] * d[i + 1]
      out.push([xs[i] + t * h[i], y])
    }
  }
  out.push([xs[k - 1], ys[k - 1]], [10, ZERO_NETWORK_VALUE])
  return out
}

/** Tangent line value at λ: p(1) + 0.752402 (λ − 1). */
export const tangentAt = (lambda: number) => P_CURVE[2][1] + P_TANGENT_SLOPE * (lambda - P_TANGENT_AT)

/** f20-3: final regularised objective of ten gradient-descent runs per width (seeds 0–9). */
export const CONVEX_OPTIMUM = 0.11855
export const TRAIN_RUNS: { m: number; finals: number[] }[] = [
  { m: 3, finals: [0.11855, 0.11855, 0.11855, 0.11855, 0.11855, 0.11855, 0.57707, 0.57707, 1.50837, 1.50839] },
  { m: 8, finals: [0.11855, 0.11855, 0.11855, 0.11855, 0.11855, 0.11855, 0.11855, 0.11855, 0.11855, 0.54911] },
  { m: 50, finals: [0.11855, 0.11855, 0.11855, 0.11855, 0.11855, 0.11855, 0.11855, 0.11855, 0.11855, 0.11855] },
]
/** Number of runs that reached the convex optimum (within 1e-4). */
export const reached = (finals: number[]) => finals.filter((v) => Math.abs(v - CONVEX_OPTIMUM) <= 1e-4).length

/** f20-4: neuron count and optimal value on the λ grid of the 12-point problem. */
export const PATH_LAMBDA_MAX = 2.8929
export const PATH_VALUE_MAX = 1.930842
export const NEURON_PATH: { lambda: number; count: number; p: number }[] = [
  { lambda: 0.001, count: 11, p: 0.002496 },
  { lambda: 0.01, count: 8, p: 0.024684 },
  { lambda: 0.05, count: 5, p: 0.118559 },
  { lambda: 0.1, count: 5, p: 0.227381 },
  { lambda: 0.2, count: 5, p: 0.426404 },
  { lambda: 0.4, count: 5, p: 0.759448 },
  { lambda: 0.8, count: 5, p: 1.226375 },
  { lambda: 1.6, count: 2, p: 1.673678 },
  { lambda: 3.2, count: 0, p: 1.930842 },
]
