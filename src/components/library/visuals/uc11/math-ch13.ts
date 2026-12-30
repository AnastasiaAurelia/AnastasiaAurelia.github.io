/**
 * UC11 chapter 13 — pure mathematics for f13-1 … f13-5, i13-1 and i13-2 (reflection principle, the maximum, hitting
 * times, absorbed Brownian motion, gambler's ruin with drift, quadratic variation). No React; unit-tested in
 * uc11-ch13-math.test.ts. Simulations use the library's seeded mulberry32 / Box–Muller stream.
 */
import { normCdf, normInv, normPdf } from '../uc02/math-ch10'
import { mulberry32, normalStream } from '../uc02/math-ch07'

export { normCdf, normPdf }

/* ───────────── f13-1: reflection of a Gaussian random walk ───────────── */

export const F131 = { level: 50, steps: 10000, seed: 1306 }

/** S_0 … S_N of a Gaussian random walk with unit-variance steps (the first N draws of the seed's stream). */
export function gaussianWalk(steps: number, seed: number): Float64Array {
  const z = normalStream(steps, seed)
  const s = new Float64Array(steps + 1)
  for (let k = 0; k < steps; k++) s[k + 1] = s[k] + z[k]
  return s
}

/** First index k with S_k ≥ level, or −1 when the walk never reaches it. */
export function firstHit(s: ArrayLike<number>, level: number): number {
  for (let k = 0; k < s.length; k++) if (s[k] >= level) return k
  return -1
}

/** S*_k = S_k for k ≤ τ and 2·level − S_k afterwards. */
export function reflectAfter(s: ArrayLike<number>, level: number, tau: number): Float64Array {
  const out = new Float64Array(s.length)
  for (let k = 0; k < s.length; k++) out[k] = k <= tau ? s[k] : 2 * level - s[k]
  return out
}

export interface F131Data {
  s: Float64Array
  r: Float64Array
  tau: number
}
/** The figure's path: the seed's walk, its hitting time and its reflection. */
export function f131Data(seed = F131.seed): F131Data {
  const s = gaussianWalk(F131.steps, seed)
  const tau = firstHit(s, F131.level)
  return { s, r: reflectAfter(s, F131.level, tau), tau }
}

/* ───────────── theory shared by f13-2 and i13-1 ───────────── */

/** P[M(t) > x] = 2[1 − Φ(x/√t)] (x ≥ 0, t > 0; 0 at t = 0). */
export const pMax = (x: number, t: number): number => (t > 0 ? 2 * normCdf(-x / Math.sqrt(t)) : 0)
/** P[B(t) > x] = 1 − Φ(x/√t). */
export const pEnd = (x: number, t: number): number => (t > 0 ? normCdf(-x / Math.sqrt(t)) : 0)
/** Broadie–Glasserman–Kou shift: the constant −ζ(1/2)/√(2π). */
export const BGK = 0.5826
/** Discrete-monitoring approximation 2[1 − Φ((x + 0.5826√(t/n))/√t)]. */
export const pDisc = (x: number, t: number, n: number): number => 2 * normCdf(-(x + BGK * Math.sqrt(t / n)) / Math.sqrt(t))

/* ───────────── i13-1: barrier crossing simulation ───────────── */

export const I131_DEFAULT = { x: 1, t: 1, n: 1000, P: 2000, seed: 13 }
export const I131_BUDGET = 2e7
export const I131_SHOWN = 30

export interface CrossingSim {
  x: number
  t: number
  n: number
  P: number
  seed: number
  /** Number of paths whose grid maximum exceeds x. */
  crossed: number
  /** Number of paths with B(t) > x. */
  ended: number
  /** The first I131_SHOWN paths, B(0..n), with the index of the first grid point above x (−1 if none). */
  shown: { path: Float64Array; hit: number }[]
}

/** True when n·P is within the budget. */
export const withinBudget = (n: number, P: number): boolean => n * P <= I131_BUDGET

/**
 * P independent Gaussian random walks on [0, t] with n steps (one seeded stream, path after path). Only the first
 * I131_SHOWN paths are stored; the others contribute their grid maximum and end point.
 */
export function simulateCrossings(x: number, t: number, n: number, P: number, seed: number): CrossingSim {
  const u = mulberry32(seed)
  const scale = Math.sqrt(t / n)
  let spare = NaN
  const gauss = (): number => {
    if (!Number.isNaN(spare)) {
      const v = spare
      spare = NaN
      return v
    }
    const a = Math.max(u(), 1e-12)
    const b = u()
    const r = Math.sqrt(-2 * Math.log(a))
    spare = r * Math.sin(2 * Math.PI * b)
    return r * Math.cos(2 * Math.PI * b)
  }
  let crossed = 0
  let ended = 0
  const shown: CrossingSim['shown'] = []
  for (let p = 0; p < P; p++) {
    const keep = p < I131_SHOWN
    const path = keep ? new Float64Array(n + 1) : null
    let b = 0
    let m = 0
    let hit = -1
    for (let k = 1; k <= n; k++) {
      b += scale * gauss()
      if (b > m) m = b
      if (hit < 0 && b > x) hit = k
      if (path) path[k] = b
    }
    if (m > x) crossed++
    if (b > x) ended++
    if (path) shown.push({ path, hit })
  }
  return { x, t, n, P, seed, crossed, ended, shown }
}

export interface CrossingNumbers {
  pMax: number
  pEnd: number
  pDisc: number
  phatMax: number
  phatEnd: number
  se2Max: number
  /** null when no path ended above x. */
  ratio: number | null
}
export function crossingNumbers(sim: CrossingSim): CrossingNumbers {
  const phatMax = sim.crossed / sim.P
  const phatEnd = sim.ended / sim.P
  return {
    pMax: pMax(sim.x, sim.t),
    pEnd: pEnd(sim.x, sim.t),
    pDisc: pDisc(sim.x, sim.t, sim.n),
    phatMax,
    phatEnd,
    se2Max: 2 * Math.sqrt((phatMax * (1 - phatMax)) / sim.P),
    ratio: sim.ended > 0 ? phatMax / phatEnd : null,
  }
}

/* ───────────── f13-3: hitting-time density ───────────── */

/** f(t | x) = x t^(−3/2) e^(−x²/(2t)) / √(2π), t > 0, x > 0. */
export const hitDensity = (t: number, x: number): number => (t > 0 ? (x * Math.exp(-(x * x) / (2 * t))) / (Math.sqrt(2 * Math.PI) * t ** 1.5) : 0)
/** Mode x²/3. */
export const hitMode = (x: number): number => (x * x) / 3
/** Median x²/Φ⁻¹(3/4)² ≈ 2.198 x². */
export const hitMedian = (x: number): number => (x * x) / normInv(0.75) ** 2

/* ───────────── f13-4: absorbed Brownian motion ───────────── */

/** Surviving density [φ((y − x)/√t) − φ((y + x)/√t)]/√t for a start at x absorbed at 0. */
export const absorbedDensity = (y: number, x: number, t: number): number => (normPdf((y - x) / Math.sqrt(t)) - normPdf((y + x) / Math.sqrt(t))) / Math.sqrt(t)
/** Absorbed mass 2Φ(−x/√t). */
export const absorbedMass = (x: number, t: number): number => 2 * normCdf(-x / Math.sqrt(t))

/** Trapezoid ∫_0^L g(y) dy on n panels. */
export function trapezoid(g: (y: number) => number, L: number, n = 4000): number {
  const h = L / n
  let s = 0.5 * (g(0) + g(L))
  for (let i = 1; i < n; i++) s += g(i * h)
  return s * h
}

/* ───────────── f13-5: gambler's ruin with drift ───────────── */

/** u(x) = (e^(−2μx/σ²) − 1)/(e^(−2μb/σ²) − 1) for a = 0 (expm1 keeps small drifts exact); x/b when μ = 0. */
export function ruin(x: number, b: number, mu: number, sigma = 1): number {
  if (mu === 0) return x / b
  const k = (-2 * mu) / (sigma * sigma)
  return Math.expm1(k * x) / Math.expm1(k * b)
}
export const F135 = { b: 3, positive: [0.0001, 0.5, 1, 1.5, 2, 2.5, 3], negative: [-0.0001, -0.5, -1, -1.5, -2, -2.5, -3] }

/* ───────────── i13-2: quadratic variation ───────────── */

export const I132_DEFAULT = { n: 100, sigma: 1, smooth: false, seed: 642 }
export const I132_ANIMATE = [10, 20, 50, 100, 200, 500, 1000, 2000]
export const I132_THIN_ABOVE = 5000

export interface QVSim {
  n: number
  sigma: number
  /** X(kΔt), k = 0..n. */
  path: Float64Array
  /** Cumulative QV, k = 0..n. */
  qv: Float64Array
  tv: number
}
export function simulateQV(n: number, sigma: number, seed: number, T = 1): QVSim {
  const z = normalStream(n, seed)
  const sd = sigma * Math.sqrt(T / n)
  const path = new Float64Array(n + 1)
  const qv = new Float64Array(n + 1)
  let tv = 0
  for (let k = 0; k < n; k++) {
    const d = sd * z[k]
    path[k + 1] = path[k] + d
    qv[k + 1] = qv[k] + d * d
    tv += Math.abs(d)
  }
  return { n, sigma, path, qv, tv }
}
export const qvMean = (sigma: number, T = 1): number => sigma * sigma * T
export const qvSd = (sigma: number, n: number, T = 1): number => sigma * sigma * T * Math.sqrt(2 / n)
export const tvMean = (sigma: number, n: number, T = 1): number => sigma * Math.sqrt((2 * n * T) / Math.PI)
/** QV of f(t) = t² over n pieces of [0, 1]: (4n² − 1)/(3n³). */
export const smoothQV = (n: number): number => (4 * n * n - 1) / (3 * n ** 3)
/** Cumulative QV of t² after k of n pieces: k(4k² − 1)/(3n⁴). */
export const smoothQVAt = (k: number, n: number): number => (k * (4 * k * k - 1)) / (3 * n ** 4)
/** Pointwise half-width 2σ²√(2tΔt) of the ±2 SD band for QV_n(t). */
export const qvBand = (sigma: number, t: number, n: number, T = 1): number => 2 * sigma * sigma * Math.sqrt((2 * t * T) / n)
