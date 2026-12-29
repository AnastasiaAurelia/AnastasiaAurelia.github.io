/**
 * UC08 chapter 13 (ℓ1 methods for cardinality problems): pure maths behind f13-1…f13-4, i13-1 and i13-2.
 * Numbers are checked against production/courses/UC08/verification/ch13_verify.py in
 * __tests__/uc08-ch13-math.test.ts.
 */
import { F133_XCOR } from './data-ch13'

export type V2 = [number, number]

/* ───────────────────────── f13-1 ───────────────────────── */

/** Cardinality of a scalar: 0 at 0, 1 elsewhere. */
export const card1 = (t: number): number => (t === 0 ? 0 : 1)

/** Convex envelope of card on [−R, R]: |t|/R inside the box, undefined (NaN) outside. */
export function envelope(t: number, R: number): number {
  return Math.abs(t) <= R + 1e-12 ? Math.abs(t) / R : NaN
}

/* ───────────────────────── f13-2 ───────────────────────── */

export const F132_EPS = 0.1
export const LN11 = Math.log(1 + 1 / F132_EPS)

/** Normalised log surrogate h(z) = log(1 + z/ε)/log(1 + 1/ε). */
export const surrogate = (z: number, eps = F132_EPS): number => Math.log(1 + z / eps) / Math.log(1 + 1 / eps)
/** h′(z) = 1 / ((ε + z) log(1 + 1/ε)): the tangent slope, i.e. the new weight 1/(ε + z) over ln(1 + 1/ε). */
export const surrogateSlope = (z: number, eps = F132_EPS): number => 1 / ((eps + z) * Math.log(1 + 1 / eps))
/** Tangent line of h at zk, evaluated at z. */
export const tangent = (zk: number, z: number, eps = F132_EPS): number => surrogate(zk, eps) + surrogateSlope(zk, eps) * (z - zk)

/* ───────────────────────── f13-3: total variation vs ℓ2 smoothing ───────────────────────── */

export const F133_N = 300
export const F133_NOISE_SD = 0.3
export const F133_TRUE_JUMPS = 3

/** The piecewise-constant true signal x (1-based plateaus: 1.0 / −0.5 / 1.5 / 0.2). */
export function trueSignal(n = F133_N): number[] {
  return Array.from({ length: n }, (_, k) => {
    const i = k + 1
    return i <= 80 ? 1.0 : i <= 150 ? -0.5 : i <= 230 ? 1.5 : 0.2
  })
}

/**
 * Exact 1-D total-variation denoising argmin ½‖x − y‖² + γ‖Dx‖₁ (D = first difference), by the linear-time taut-string
 * algorithm of L. Condat (2013). γ = 0 returns y.
 */
export function tvDenoise(y: ArrayLike<number>, lambda: number): number[] {
  const N = y.length
  const x = new Array<number>(N).fill(0)
  if (N === 0) return x
  if (lambda <= 0) return Array.from(y)
  let k = 0
  let k0 = 0
  let kMinus = 0
  let kPlus = 0
  let vmin = y[0] - lambda
  let vmax = y[0] + lambda
  let umin = lambda
  let umax = -lambda
  for (;;) {
    if (k === N - 1) {
      if (umin < 0) {
        do x[k0++] = vmin
        while (k0 <= kMinus)
        k = kMinus = k0
        kPlus = Math.max(kPlus, k0)
        vmin = y[k]
        umax = vmin + lambda - vmax
        umin = lambda
        continue
      } else if (umax > 0) {
        do x[k0++] = vmax
        while (k0 <= kPlus)
        k = kPlus = k0
        kMinus = Math.max(kMinus, k0)
        vmax = y[k]
        umin = vmax - lambda - vmin
        umax = -lambda
        continue
      }
      vmin += umin / (k - k0 + 1)
      do x[k0++] = vmin
      while (k0 <= k)
      return x
    }
    umin += y[k + 1] - vmin
    if (umin < -lambda) {
      do x[k0++] = vmin
      while (k0 <= kMinus)
      k = kMinus = kPlus = k0
      vmin = y[k]
      vmax = vmin + 2 * lambda
      umin = lambda
      umax = -lambda
      continue
    }
    umax += y[k + 1] - vmax
    if (umax > lambda) {
      do x[k0++] = vmax
      while (k0 <= kPlus)
      k = kMinus = kPlus = k0
      vmax = y[k]
      vmin = vmax - 2 * lambda
      umin = lambda
      umax = -lambda
      continue
    }
    k++
    if (umin >= lambda) {
      kMinus = k
      vmin += (umin - lambda) / (kMinus - k0 + 1)
      umin = lambda
    }
    if (umax <= -lambda) {
      kPlus = k
      vmax += (umax + lambda) / (kPlus - k0 + 1)
      umax = -lambda
    }
  }
}

/** ℓ2 difference smoothing argmin ½‖x − y‖² + (γ₂/2)‖Dx‖²: solves the tridiagonal system (I + γ₂ DᵀD) x = y. */
export function l2Smooth(y: ArrayLike<number>, gamma2: number): number[] {
  const n = y.length
  if (n === 0) return []
  const diag = new Array<number>(n)
  const off = -gamma2
  for (let i = 0; i < n; i++) diag[i] = 1 + gamma2 * (i === 0 || i === n - 1 ? 1 : 2)
  if (n === 1) return [y[0]]
  // Thomas algorithm (the matrix is symmetric, diagonally dominant).
  const c = new Array<number>(n - 1)
  const d = new Array<number>(n)
  c[0] = off / diag[0]
  d[0] = y[0] / diag[0]
  for (let i = 1; i < n; i++) {
    const m = diag[i] - off * c[i - 1]
    if (i < n - 1) c[i] = off / m
    d[i] = (y[i] - off * d[i - 1]) / m
  }
  const x = new Array<number>(n)
  x[n - 1] = d[n - 1]
  for (let i = n - 2; i >= 0; i--) x[i] = d[i] - c[i] * x[i + 1]
  return x
}

/** Number of i with |x_i − x_{i+1}| > threshold. */
export function jumpCount(x: ArrayLike<number>, threshold = 1e-3): number {
  let c = 0
  for (let i = 0; i + 1 < x.length; i++) if (Math.abs(x[i] - x[i + 1]) > threshold) c++
  return c
}

/** Root-mean-square error ‖x − ref‖₂ / √n. */
export function rmsError(x: ArrayLike<number>, ref: ArrayLike<number>): number {
  let s = 0
  for (let i = 0; i < x.length; i++) s += (x[i] - ref[i]) ** 2
  return Math.sqrt(s / Math.max(1, x.length))
}

export interface Recon {
  x: number[]
  jumps: number
  rms: number
  /** TV only: the reconstruction merged the plateaus so much that it no longer follows the signal (RMS above the noise level). */
  overSmoothed: boolean
}

export function f133Reconstructions(): { truth: number[]; cor: number[]; tv: Record<string, Recon>; l2: Record<string, Recon> } {
  const truth = trueSignal()
  const cor = F133_XCOR.slice()
  const mk = (x: number[]): Recon => {
    const rms = rmsError(x, truth)
    return { x, jumps: jumpCount(x), rms, overSmoothed: rms > F133_NOISE_SD }
  }
  const tv: Record<string, Recon> = {}
  for (const g of [0.3, 3, 30]) tv[String(g)] = mk(tvDenoise(cor, g))
  const l2: Record<string, Recon> = {}
  for (const g of [1, 30, 1000]) l2[String(g)] = mk(l2Smooth(cor, g))
  return { truth, cor, tv, l2 }
}

/* ───────────────────────── f13-4: recovery experiment (recorded) ───────────────────────── */

export const F134_N = 40
export const F134_K = 3
export const F134_TRIALS = 40
/** [m, successes of 40] recorded in verification/ch13_verify.py (default_rng(2026)). */
export const F134_DATA: [number, number][] = [
  [6, 0],
  [8, 10],
  [10, 18],
  [12, 35],
  [14, 36],
  [18, 40],
  [24, 40],
]
export const F134_KLNN = F134_K * Math.log(F134_N)

/* ───────────────────────── i13-1: where does the ℓ1 ball touch the line? ───────────────────────── */

export const I131_DEFAULT = { a1: 1, a2: 2, b: 2 }
export const I131_TIE_TOL = 1e-9
export const I131_WINDOW = 3

export type I131Kind = 'empty' | 'everything' | 'origin' | 'unique' | 'tie'

export interface I131State {
  kind: I131Kind
  /** ℓ1 minimiser (a segment's first endpoint on a tie). */
  x1: V2 | null
  /** The second endpoint on a tie. */
  x1b: V2 | null
  x2: V2 | null
  card1: number
  card2: number
  /** ‖x⁽¹⁾‖₁ = |b| / max|aⱼ|. */
  l1norm1: number
  /** ‖x⁽²⁾‖₁. */
  l1norm2: number
  /** ‖x⁽²⁾‖₂ = |b| / ‖a‖₂. */
  l2norm2: number
  /** Radii of the smallest balls touching the line. */
  r: number
  rho: number
  /** True when a minimiser lies outside the [−3, 3]² window. */
  outside: boolean
}

const cardOf = (p: V2 | null): number => (p ? Number(Math.abs(p[0]) > 1e-12) + Number(Math.abs(p[1]) > 1e-12) : 0)

export function i131State(a1: number, a2: number, b: number): I131State {
  const empty: I131State = { kind: 'empty', x1: null, x1b: null, x2: null, card1: 0, card2: 0, l1norm1: NaN, l1norm2: NaN, l2norm2: NaN, r: NaN, rho: NaN, outside: false }
  const aZero = Math.abs(a1) < 1e-12 && Math.abs(a2) < 1e-12
  const bZero = Math.abs(b) < 1e-12
  if (aZero && !bZero) return empty
  if (aZero && bZero) return { ...empty, kind: 'everything', x1: [0, 0], x2: [0, 0], l1norm1: 0, l1norm2: 0, l2norm2: 0, r: 0, rho: 0 }
  if (bZero) return { ...empty, kind: 'origin', x1: [0, 0], x2: [0, 0], l1norm1: 0, l1norm2: 0, l2norm2: 0, r: 0, rho: 0 }
  const aa = a1 * a1 + a2 * a2
  const x2: V2 = [(b * a1) / aa, (b * a2) / aa]
  const amax = Math.max(Math.abs(a1), Math.abs(a2))
  const tie = Math.abs(Math.abs(a1) - Math.abs(a2)) <= I131_TIE_TOL
  let x1: V2
  let x1b: V2 | null = null
  if (tie) {
    // Segment of the line in the closed quadrant where a_j b x_j ≥ 0: endpoints (b/a1, 0) and (0, b/a2).
    x1 = [b / a1, 0]
    x1b = [0, b / a2]
  } else if (Math.abs(a1) > Math.abs(a2)) x1 = [b / a1, 0]
  else x1 = [0, b / a2]
  const r = Math.abs(b) / amax
  const rho = Math.abs(b) / Math.sqrt(aa)
  const win = I131_WINDOW + 1e-9
  const pts = [x1, x1b, x2].filter((p): p is V2 => !!p)
  return {
    kind: tie ? 'tie' : 'unique',
    x1,
    x1b,
    x2,
    card1: tie ? Math.max(cardOf(x1), cardOf(x1b)) : cardOf(x1),
    card2: cardOf(x2),
    l1norm1: r,
    l1norm2: Math.abs(x2[0]) + Math.abs(x2[1]),
    l2norm2: rho,
    r,
    rho,
    outside: pts.some((p) => Math.abs(p[0]) > win || Math.abs(p[1]) > win),
  }
}

/* ───────────────────────── i13-2: soft thresholding path ───────────────────────── */

export const I132_C = [3, -1.5, 0.4, 2.2]
export const I132_DEFAULT = { gamma: 1.0, k: 2 }
export const I132_GAMMA_MAX = 3.5
/** Tolerance for "γ equals |c_i|". */
export const I132_EDGE_TOL = 1e-9

export const softThreshold = (c: number, g: number): number => Math.sign(c) * Math.max(Math.abs(c) - g, 0)

export interface I132State {
  xhat: number[]
  polished: number[]
  card: number
  /** ½‖x̂ − c‖², γ‖x̂‖₁ and their sum J(γ). */
  fit: number
  penalty: number
  J: number
  /** ‖x̂ − c‖² and ‖x̃ − c‖². */
  err: number
  errPolished: number
  /** Indices with |c_i| = γ exactly (entry on the threshold, hence zero). */
  onThreshold: number[]
}

export function i132State(gamma: number, c: number[] = I132_C): I132State {
  const xhat = c.map((v) => {
    const s = softThreshold(v, gamma)
    return s === 0 ? 0 : s
  })
  const polished = c.map((v, i) => (xhat[i] !== 0 ? v : 0))
  const sq = (u: number[]) => u.reduce((s, v, i) => s + (v - c[i]) ** 2, 0)
  const err = sq(xhat)
  const penalty = gamma * xhat.reduce((s, v) => s + Math.abs(v), 0)
  return {
    xhat,
    polished,
    card: xhat.filter((v) => v !== 0).length,
    fit: 0.5 * err,
    penalty,
    J: 0.5 * err + penalty,
    err,
    errPolished: sq(polished),
    onThreshold: c.map((v, i) => (Math.abs(Math.abs(v) - gamma) <= I132_EDGE_TOL ? i : -1)).filter((i) => i >= 0),
  }
}

/** Smallest γ with card(x̂) ≤ k: the (k+1)-th largest |c_i| (and 0 when k ≥ n). */
export function smallestGamma(k: number, c: number[] = I132_C): number {
  const sorted = c.map(Math.abs).sort((p, q) => q - p)
  return k >= sorted.length ? 0 : sorted[Math.max(0, k)]
}

/** Breakpoints of card(x̂)(γ) = #{i : |c_i| > γ}: a decreasing step function. */
export function cardinalitySteps(c: number[] = I132_C): { gamma: number; card: number }[] {
  const mags = c.map(Math.abs).sort((p, q) => p - q)
  return mags.map((g, i) => ({ gamma: g, card: mags.length - i - 1 }))
}
