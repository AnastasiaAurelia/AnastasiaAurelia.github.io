/**
 * UC03 chapter 14 — pure mathematics for f14-1 … f14-4, i14-1 and i14-2 (principal component analysis).
 * No React: every number is unit-tested against the chapter's Python check values (ch14_verify.py).
 */
import { mulberry32 } from '../uc02/math-ch01'
import { gauss } from './math-ch11'

export type V2 = [number, number]
export type V3 = [number, number, number]

const DEG = Math.PI / 180

/* ───────────────────────── the quiz data (Worked example 14.2) ───────────────────────── */

export const QUIZ: V2[] = [
  [15, 10],
  [3, 4],
  [12, 1],
  [14, 7],
  [6, 3],
]
export const QUIZ_MEAN: V2 = [10, 5]
/** Centred points c_i = X_i − mean. */
export const QUIZ_C: V2[] = QUIZ.map(([x, y]) => [x - QUIZ_MEAN[0], y - QUIZ_MEAN[1]] as V2)
/** Sample covariance (divisor n = 5). */
export const QUIZ_S = [
  [22, 8],
  [8, 10],
] as const
export const QUIZ_LAMBDA: V2 = [26, 6]
export const QUIZ_TOTAL = 32
const R5 = Math.sqrt(5)
export const QUIZ_V1: V2 = [2 / R5, 1 / R5]
export const QUIZ_V2: V2 = [-1 / R5, 2 / R5]
/** Angle of v1 from the horizontal axis, degrees (arctan 1/2). */
export const QUIZ_V1_DEG = Math.atan(0.5) / DEG
export const QUIZ_V2_DEG = QUIZ_V1_DEG + 90

/** Sample covariance of the centred points (check). */
export function sampleCov(c: V2[]): number[][] {
  const n = c.length
  const s = [
    [0, 0],
    [0, 0],
  ]
  for (const [x, y] of c) {
    s[0][0] += (x * x) / n
    s[0][1] += (x * y) / n
    s[1][1] += (y * y) / n
  }
  s[1][0] = s[0][1]
  return s
}

const dot = (a: V2, b: V2) => a[0] * b[0] + a[1] * b[1]

/** Points of the ellipse {x : (x − X̄)ᵀ S⁻¹ (x − X̄) = c²}: X̄ + c(√26 cos t v1 + √6 sin t v2). */
export function quizEllipse(c: number, m = 241): V2[] {
  const a = c * Math.sqrt(QUIZ_LAMBDA[0])
  const b = c * Math.sqrt(QUIZ_LAMBDA[1])
  return Array.from({ length: m }, (_, i) => {
    const t = (2 * Math.PI * i) / (m - 1)
    return [QUIZ_MEAN[0] + a * Math.cos(t) * QUIZ_V1[0] + b * Math.sin(t) * QUIZ_V2[0], QUIZ_MEAN[1] + a * Math.cos(t) * QUIZ_V1[1] + b * Math.sin(t) * QUIZ_V2[1]] as V2
  })
}

/** Squared Mahalanobis distance of a point from the mean with S⁻¹ = (1/156)[[10, −8], [−8, 22]]. */
export function mahalanobis2(p: V2): number {
  const dx = p[0] - QUIZ_MEAN[0]
  const dy = p[1] - QUIZ_MEAN[1]
  return (10 * dx * dx - 16 * dx * dy + 22 * dy * dy) / 156
}

export const F141_BOX = { x: [10 - 2 * Math.sqrt(22), 10 + 2 * Math.sqrt(22)] as V2, y: [5 - 2 * Math.sqrt(10), 5 + 2 * Math.sqrt(10)] as V2 }

/* ───────────────────────── f14-2 and i14-1: projections ───────────────────────── */

/** Projected coordinates uᵀc_i. */
export const project = (u: V2, c: V2[] = QUIZ_C): number[] => c.map((p) => dot(u, p))
/** Sample variance (divisor n) of the projections. */
export const projVariance = (u: V2, c: V2[] = QUIZ_C) => project(u, c).reduce((s, p) => s + p * p, 0) / c.length
export const unit = (thetaDeg: number): V2 => [Math.cos(thetaDeg * DEG), Math.sin(thetaDeg * DEG)]
/** V(θ) = 16 + 10 cos(2θ − φ), φ = atan2(8, 6). */
export const PHI_DEG = Math.atan2(8, 6) / DEG
export const varianceCurve = (thetaDeg: number) => 16 + 10 * Math.cos(2 * thetaDeg * DEG - PHI_DEG * DEG)

export const I141_DEFAULT = { theta: 0, overlay: false } as const
export const I141_COLLISION = 0.05
export const I141_TOL = 0.3

/** Pairs (1-based point numbers) whose projected values differ by less than 0.05. */
export function collisions(p: number[], tol = I141_COLLISION): [number, number][] {
  const out: [number, number][] = []
  for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) if (Math.abs(p[i] - p[j]) < tol) out.push([i + 1, j + 1])
  return out
}

export type I141Flag = 'max' | 'min' | 'same' | null
/** Edge-case status for the direction angle θ (degrees, 0 … 180). */
export function i141Flag(theta: number): I141Flag {
  if (theta === 180) return 'same'
  if (Math.abs(theta - QUIZ_V1_DEG) < I141_TOL) return 'max'
  if (Math.abs(theta - (QUIZ_V1_DEG + 90)) < I141_TOL) return 'min'
  return null
}

/** Stacking level of each projected value: the k-th point at (numerically) the same value sits at level k. */
export function stackLevels(vals: number[], tol = 1e-6): number[] {
  const seen: { v: number; n: number }[] = []
  return vals.map((v) => {
    const hit = seen.find((s) => Math.abs(s.v - v) < tol)
    if (hit) return hit.n++
    seen.push({ v, n: 1 })
    return 0
  })
}

/* ───────────────────────── f14-3: four points in R³ (Worked example 14.6) ───────────────────────── */

export const F143_X: V3[] = [
  [13, 11, 9],
  [1, 11, 15],
  [3, 3, -5],
  [-1, -5, 5],
]
export const F143_MEAN: V3 = [4, 5, 6]
export const F143_V: V3[] = [
  [1 / 3, 2 / 3, 2 / 3],
  [2 / 3, 1 / 3, -2 / 3],
  [2 / 3, -2 / 3, 1 / 3],
]
export const F143_LAMBDA: V3 = [81, 36, 9]
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const sub3 = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const scale3 = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s]

/** Scores (v1ᵀc_i, v2ᵀc_i, v3ᵀc_i) of every point. */
export const f143Scores = (): V3[] => F143_X.map((x) => F143_V.map((v) => dot3(v, sub3(x, F143_MEAN))) as V3)
/** Projection onto the plane through the mean spanned by v1, v2. */
export function f143Projection(x: V3): V3 {
  const c = sub3(x, F143_MEAN)
  return add3(F143_MEAN, add3(scale3(F143_V[0], dot3(F143_V[0], c)), scale3(F143_V[1], dot3(F143_V[1], c))))
}
export const f143Residual = (x: V3): V3 => sub3(x, f143Projection(x))
/** Point of the plane patch X̄ + s v1 + t v2. */
export const f143Plane = (s: number, t: number): V3 => add3(F143_MEAN, add3(scale3(F143_V[0], s), scale3(F143_V[1], t)))
export const F143_KEPT = { kept: 117, total: 126, share: 117 / 126 }

/* ───────────────────────── f14-4: scree plot ───────────────────────── */

export const F144_LAMBDA = [6.0, 2.5, 0.9, 0.3, 0.13, 0.08, 0.05, 0.04]
export const F144_ALPHA = 0.1
export const f144Cumulative = (l: number[] = F144_LAMBDA): number[] => {
  const tot = l.reduce((s, v) => s + v, 0)
  let run = 0
  return l.map((v) => (run += v) / tot)
}
/** Smallest k whose cumulative proportion is at least 1 − α (tolerance for float round-off). */
export const f144K = (alpha = F144_ALPHA, l: number[] = F144_LAMBDA) => f144Cumulative(l).findIndex((c) => c >= 1 - alpha - 1e-12) + 1

/* ───────────────────────── i14-2: spiked covariance model ───────────────────────── */

export const I142_DEFAULT = { gamma: 0.5, ell: 4, n: 200, seed: 14 } as const
export const I142_NS = [100, 200, 400] as const
export const I142_TOP = 30

export interface SpikePrediction {
  tau: number
  bPlus: number
  lambda1: number
  bias: number
  cos2: number
  angle: number
  /** True when the spike is above the detection threshold. */
  detected: boolean
  noSpike: boolean
}

/** Large-n, large-d limits for Σ = I + (ℓ − 1) e₁e₁ᵀ, d/n → γ (Paul 2007; Baik–Ben Arous–Péché 2005). */
export function spikePrediction(gamma: number, ell: number): SpikePrediction {
  const tau = 1 + Math.sqrt(gamma)
  const bPlus = tau * tau
  const detected = ell > tau
  const lambda1 = detected ? ell * (1 + gamma / (ell - 1)) : bPlus
  const cos2 = detected ? Math.max(0, (1 - gamma / (ell - 1) ** 2) / (1 + gamma / (ell - 1))) : 0
  return {
    tau,
    bPlus,
    lambda1,
    bias: (lambda1 - ell) / ell,
    cos2,
    angle: (Math.acos(Math.sqrt(cos2)) * 180) / Math.PI,
    detected,
    noSpike: ell === 1,
  }
}

/** Predicted angle (degrees) over a grid of spike strengths ℓ for a given γ. */
export function angleCurve(gamma: number, lo = 1, hi = 10, m = 181): V2[] {
  return Array.from({ length: m }, (_, i) => {
    const ell = lo + ((hi - lo) * i) / (m - 1)
    return [ell, spikePrediction(gamma, ell).angle] as V2
  })
}

/* ---- symmetric eigenvalues: Householder tridiagonalisation + implicit QL (Numerical Recipes tred2/tqli, values only) ---- */

/** Eigenvalues of a symmetric n×n matrix given as a flat row-major Float64Array (destroyed). Returned in descending order. */
export function symEigenvalues(a: Float64Array, n: number): number[] {
  const A = (i: number, j: number) => i * n + j
  const d = new Float64Array(n)
  const e = new Float64Array(n)
  for (let i = n - 1; i > 0; i--) {
    const l = i - 1
    let h = 0
    let scale = 0
    if (l > 0) {
      for (let k = 0; k <= l; k++) scale += Math.abs(a[A(i, k)])
      if (scale === 0) e[i] = a[A(i, l)]
      else {
        for (let k = 0; k <= l; k++) {
          a[A(i, k)] /= scale
          h += a[A(i, k)] * a[A(i, k)]
        }
        let f = a[A(i, l)]
        let g = f >= 0 ? -Math.sqrt(h) : Math.sqrt(h)
        e[i] = scale * g
        h -= f * g
        a[A(i, l)] = f - g
        f = 0
        for (let j = 0; j <= l; j++) {
          g = 0
          for (let k = 0; k <= j; k++) g += a[A(j, k)] * a[A(i, k)]
          for (let k = j + 1; k <= l; k++) g += a[A(k, j)] * a[A(i, k)]
          e[j] = g / h
          f += e[j] * a[A(i, j)]
        }
        const hh = f / (h + h)
        for (let j = 0; j <= l; j++) {
          f = a[A(i, j)]
          g = e[j] - hh * f
          e[j] = g
          for (let k = 0; k <= j; k++) a[A(j, k)] -= f * e[k] + g * a[A(i, k)]
        }
      }
    } else e[i] = a[A(i, l)]
    d[i] = h
  }
  for (let i = 0; i < n; i++) d[i] = a[A(i, i)]
  for (let i = 1; i < n; i++) e[i - 1] = e[i]
  e[n - 1] = 0
  for (let l = 0; l < n; l++) {
    let iter = 0
    let m: number
    do {
      for (m = l; m < n - 1; m++) {
        const dd = Math.abs(d[m]) + Math.abs(d[m + 1])
        if (Math.abs(e[m]) + dd === dd) break
      }
      if (m !== l) {
        if (iter++ === 200) break
        let g = (d[l + 1] - d[l]) / (2 * e[l])
        let r = Math.hypot(g, 1)
        g = d[m] - d[l] + e[l] / (g + (g >= 0 ? Math.abs(r) : -Math.abs(r)))
        let s = 1
        let c = 1
        let p = 0
        let i: number
        for (i = m - 1; i >= l; i--) {
          const f = s * e[i]
          const b = c * e[i]
          r = Math.hypot(f, g)
          e[i + 1] = r
          if (r === 0) {
            d[i + 1] -= p
            e[m] = 0
            break
          }
          s = f / r
          c = g / r
          g = d[i + 1] - p
          r = (d[i] - g) * s + 2 * c * b
          p = s * r
          d[i + 1] = g + p
          g = c * r - b
        }
        if (r === 0 && i >= l) continue
        d[l] -= p
        e[l] = g
        e[m] = 0
      }
    } while (m !== l)
  }
  return Array.from(d).sort((x, y) => y - x)
}

/** Unit eigenvector of a symmetric matrix for a known simple eigenvalue `lambda`, by inverse iteration with one LU factorisation. */
export function eigenvectorFor(a: Float64Array, n: number, lambda: number): Float64Array {
  const shift = lambda + Math.max(1e-9, 1e-9 * Math.abs(lambda))
  const lu = Float64Array.from(a)
  for (let i = 0; i < n; i++) lu[i * n + i] -= shift
  const piv = new Int32Array(n)
  for (let k = 0; k < n; k++) {
    let p = k
    for (let i = k + 1; i < n; i++) if (Math.abs(lu[i * n + k]) > Math.abs(lu[p * n + k])) p = i
    piv[k] = p
    if (p !== k) for (let j = 0; j < n; j++) [lu[k * n + j], lu[p * n + j]] = [lu[p * n + j], lu[k * n + j]]
    let pivot = lu[k * n + k]
    if (pivot === 0) {
      pivot = 1e-300
      lu[k * n + k] = pivot
    }
    for (let i = k + 1; i < n; i++) {
      const f = lu[i * n + k] / pivot
      lu[i * n + k] = f
      if (f !== 0) for (let j = k + 1; j < n; j++) lu[i * n + j] -= f * lu[k * n + j]
    }
  }
  let x = new Float64Array(n).fill(1 / Math.sqrt(n))
  for (let it = 0; it < 3; it++) {
    const y = Float64Array.from(x)
    for (let k = 0; k < n; k++) {
      const p = piv[k]
      if (p !== k) [y[k], y[p]] = [y[p], y[k]]
    }
    for (let i = 1; i < n; i++) {
      let s = y[i]
      for (let j = 0; j < i; j++) s -= lu[i * n + j] * y[j]
      y[i] = s
    }
    for (let i = n - 1; i >= 0; i--) {
      let s = y[i]
      for (let j = i + 1; j < n; j++) s -= lu[i * n + j] * y[j]
      y[i] = s / lu[i * n + i]
    }
    const norm = Math.hypot(...y)
    x = y.map((v) => v / norm)
  }
  return x
}

export interface SpikeSim {
  d: number
  n: number
  /** Largest `I142_TOP` sample eigenvalues (descending). */
  eigs: number[]
  lambda1: number
  /** |v̂₁ᵀ e₁|². */
  cos2: number
}

/**
 * One simulated sample: n observations of X = Σ^{1/2} Z (Z ~ N_d(0, I_d), first coordinate times √ℓ), d = max(1, round(γ n)).
 * Eigenvalues of the sample covariance (divisor n, centred); for d > n the n×n matrix (1/n)(HX)(HX)ᵀ has the same non-zero ones.
 */
export function simulateSpike(gamma: number, ell: number, n: number, seed: number): SpikeSim {
  const d = Math.max(1, Math.round(gamma * n))
  const rng = mulberry32(seed)
  const X = new Float64Array(n * d)
  const root = Math.sqrt(ell)
  for (let i = 0; i < n; i++) for (let j = 0; j < d; j++) X[i * d + j] = gauss(rng) * (j === 0 ? root : 1)
  for (let j = 0; j < d; j++) {
    let m = 0
    for (let i = 0; i < n; i++) m += X[i * d + j]
    m /= n
    for (let i = 0; i < n; i++) X[i * d + j] -= m
  }
  const small = d > n
  const k = small ? n : d
  const G = new Float64Array(k * k)
  if (small) {
    for (let i = 0; i < n; i++)
      for (let j = i; j < n; j++) {
        let s = 0
        for (let t = 0; t < d; t++) s += X[i * d + t] * X[j * d + t]
        G[i * n + j] = s / n
        G[j * n + i] = s / n
      }
  } else {
    for (let i = 0; i < d; i++)
      for (let j = i; j < d; j++) {
        let s = 0
        for (let t = 0; t < n; t++) s += X[t * d + i] * X[t * d + j]
        G[i * d + j] = s / n
        G[j * d + i] = s / n
      }
  }
  const eigs = symEigenvalues(Float64Array.from(G), k)
  const lambda1 = eigs[0]
  const v = eigenvectorFor(G, k, lambda1)
  let cos2: number
  if (small) {
    // v̂₁ = (HX)ᵀ a / ‖(HX)ᵀ a‖, so its first coordinate is Σ_i X_i1 a_i over that norm
    const w = new Float64Array(d)
    for (let i = 0; i < n; i++) for (let j = 0; j < d; j++) w[j] += X[i * d + j] * v[i]
    const norm2 = w.reduce((s, x) => s + x * x, 0)
    cos2 = (w[0] * w[0]) / norm2
  } else cos2 = v[0] * v[0]
  return { d, n, eigs: eigs.slice(0, I142_TOP).map((x) => Math.max(0, x)), lambda1, cos2 }
}
