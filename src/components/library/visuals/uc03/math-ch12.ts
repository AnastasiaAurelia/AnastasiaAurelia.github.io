/**
 * UC03 chapter 12 — pure mathematics for f12-1 … f12-4, i12-1 and i12-2 (rank deficiency, penalties, local averages).
 * No React: every number is unit-tested against the chapter's Python check values (ch12_verify.py).
 */
import { mulberry32 } from '../uc02/math-ch01'
import { gauss } from './math-ch11'

export type V2 = [number, number]

/* ───────────────────────── f12-1: rank-deficient least squares ───────────────────────── */

export const F121 = {
  y: [1, 3, 2],
  x1: [1, 2, 3],
  /** Minimum RSS 27/14 and the solution line b₁ + 2 b₂ = 13/14. */
  rssMin: 27 / 14,
  level: 13 / 14,
  minNorm: [13 / 70, 26 / 70] as V2,
  other1: [13 / 14, 0] as V2,
  other2: [0, 13 / 28] as V2,
  nullDir: [2, -1] as V2,
  deltas: [0.2, 0.4, 0.6],
}
export const rss121 = (b1: number, b2: number) => 27 / 14 + 14 * (b1 + 2 * b2 - 13 / 14) ** 2
/** RSS level of the contour b₁ + 2 b₂ = 13/14 ± δ. */
export const contourLevel121 = (delta: number) => 27 / 14 + 14 * delta * delta
/** b₂ on the line b₁ + 2 b₂ = c. */
export const lineB2 = (c: number, b1: number) => (c - b1) / 2

/* ───────────────────────── f12-2: hard and soft thresholding ───────────────────────── */

export const F122_LAMBDA = 2
export const F122_POINTS = [3.1, -0.4, 1.6, 0.9]
/** ℓ₀ penalty with orthonormal design: keep z iff |z| > √λ. */
export const hardThreshold = (z: number, lambda: number) => (Math.abs(z) > Math.sqrt(lambda) ? z : 0)
/** Lasso with orthonormal design: sign(z)(|z| − λ/2)₊. */
export const softThreshold = (z: number, lambda: number) => Math.sign(z) * Math.max(0, Math.abs(z) - lambda / 2)

/* ───────────────────────── i12-1: Lasso on two standardised covariates ───────────────────────── */

export const I121_DEFAULT = { lambda: 1, rho: 0.5, c1: 2, c2: 1.5 }
export const I121_WINDOW = 3

export interface Prob2 {
  rho: number
  c: V2
}

export const gMul = (rho: number, b: V2): V2 => [b[0] + rho * b[1], rho * b[0] + b[1]]
/** q(b) = bᵀ G b − 2 bᵀ c. */
export const qObj = ({ rho, c }: Prob2, b: V2) => {
  const g = gMul(rho, b)
  return b[0] * g[0] + b[1] * g[1] - 2 * (b[0] * c[0] + b[1] * c[1])
}
export const lsSolution = ({ rho, c }: Prob2): V2 => {
  const det = 1 - rho * rho
  return [(c[0] - rho * c[1]) / det, (c[1] - rho * c[0]) / det]
}
export const lambdaMax = ({ c }: Prob2) => 2 * Math.max(Math.abs(c[0]), Math.abs(c[1]))

/**
 * Exact Lasso: minimise q(b) + λ‖b‖₁. Enumerates the 9 sign patterns s ∈ {−1, 0, 1}², solves the active normal equations
 * G_AA b_A = c_A − (λ/2) s_A, and keeps the pattern whose signs and off-active subgradient conditions hold; ties by objective.
 */
export function lassoSolve(p: Prob2, lambda: number): V2 {
  const a = lambda / 2
  const { rho, c } = p
  let best: V2 | null = null
  let bestObj = Infinity
  for (const s1 of [-1, 0, 1]) {
    for (const s2 of [-1, 0, 1]) {
      let b: V2
      if (s1 !== 0 && s2 !== 0) {
        const r1 = c[0] - a * s1
        const r2 = c[1] - a * s2
        const det = 1 - rho * rho
        b = [(r1 - rho * r2) / det, (r2 - rho * r1) / det]
        if (Math.sign(b[0]) !== s1 || Math.sign(b[1]) !== s2) continue
      } else if (s1 !== 0) {
        b = [c[0] - a * s1, 0]
        if (Math.sign(b[0]) !== s1) continue
      } else if (s2 !== 0) {
        b = [0, c[1] - a * s2]
        if (Math.sign(b[1]) !== s2) continue
      } else b = [0, 0]
      const g = gMul(rho, b)
      const r = [c[0] - g[0], c[1] - g[1]]
      if (s1 === 0 && Math.abs(r[0]) > a + 1e-12) continue
      if (s2 === 0 && Math.abs(r[1]) > a + 1e-12) continue
      const obj = qObj(p, b) + lambda * (Math.abs(b[0]) + Math.abs(b[1]))
      if (obj < bestObj) {
        bestObj = obj
        best = b
      }
    }
  }
  if (best === null) {
    // Cannot happen for |ρ| < 1; coordinate descent as a safe fallback.
    let b: V2 = [0, 0]
    for (let it = 0; it < 2000; it++) {
      b = [softThreshold(c[0] - rho * b[1], lambda), b[1]]
      b = [b[0], softThreshold(c[1] - rho * b[0], lambda)]
    }
    return b
  }
  return [best[0] + 0, best[1] + 0]
}

/** Ridge solution (G + λ I)⁻¹ c. */
export function ridgeSolve({ rho, c }: Prob2, lambda: number): V2 {
  const m = 1 + lambda
  const det = m * m - rho * rho
  return [(m * c[0] - rho * c[1]) / det, (m * c[1] - rho * c[0]) / det]
}

export type Active = '{1, 2}' | '{1}' | '{2}' | 'none'
export const activeSet = (b: V2): Active => (b[0] !== 0 && b[1] !== 0 ? '{1, 2}' : b[0] !== 0 ? '{1}' : b[1] !== 0 ? '{2}' : 'none')

/** Residual correlations c_j − (G b)_j. */
export const residCorr = ({ rho, c }: Prob2, b: V2): V2 => {
  const g = gMul(rho, b)
  return [c[0] - g[0], c[1] - g[1]]
}

export interface PathPoint {
  lambda: number
  b: V2
}
export function lassoPath(p: Prob2, upTo: number, m = 400): PathPoint[] {
  const out: PathPoint[] = []
  for (let i = 0; i < m; i++) {
    const lambda = (upTo * i) / (m - 1)
    out.push({ lambda, b: lassoSolve(p, lambda) })
  }
  return out
}

export interface Breakpoint {
  j: 0 | 1
  lambda: number
}
/** λ at which a coefficient becomes exactly zero (nonzero → zero as λ grows), refined by bisection between grid points. */
export function breakpoints(p: Prob2, path: PathPoint[]): Breakpoint[] {
  const out: Breakpoint[] = []
  for (let i = 1; i < path.length; i++) {
    for (const j of [0, 1] as const) {
      if (path[i - 1].b[j] !== 0 && path[i].b[j] === 0) {
        let lo = path[i - 1].lambda
        let hi = path[i].lambda
        for (let it = 0; it < 60; it++) {
          const mid = (lo + hi) / 2
          if (lassoSolve(p, mid)[j] !== 0) lo = mid
          else hi = mid
        }
        out.push({ j, lambda: hi })
      }
    }
  }
  return out
}

/** Points of the contour q(b) = q(β̂) + level around the least squares point (closed polyline). */
export function contour({ rho }: Prob2, centre: V2, level: number, m = 181): V2[] {
  const pts: V2[] = []
  const s = Math.SQRT1_2
  const l1 = Math.sqrt(level / (1 + rho))
  const l2 = Math.sqrt(level / (1 - rho))
  for (let i = 0; i <= m; i++) {
    const th = (2 * Math.PI * i) / m
    const u = l1 * Math.cos(th)
    const v = l2 * Math.sin(th)
    pts.push([centre[0] + s * (u + v), centre[1] + s * (u - v)])
  }
  return pts
}
/** q(b) − q(β̂) = (b − β̂)ᵀ G (b − β̂). */
export const excess = (p: Prob2, ls: V2, b: V2) => {
  const d: V2 = [b[0] - ls[0], b[1] - ls[1]]
  const g = gMul(p.rho, d)
  return d[0] * g[0] + d[1] * g[1]
}

/** Diamond |b₁| + |b₂| ≤ t as 4 vertices (a single point when t = 0). */
export const diamond = (t: number): V2[] => [[t, 0], [0, t], [-t, 0], [0, -t]]

/** Circle of radius r as a polyline. */
export function circle(r: number, m = 121): V2[] {
  return Array.from({ length: m + 1 }, (_, i) => [r * Math.cos((2 * Math.PI * i) / m), r * Math.sin((2 * Math.PI * i) / m)] as V2)
}

/* ───────────────────────── f12-3: window estimator in random design ───────────────────────── */

export const F123 = { n: 100, noise: 0.1, seed: 12, hs: [0.005, 1, 0.2] as const, grid: 1001 }
export const f123Truth = (x: number) => x * (1 - x)

/** One fixed illustrative sample (Uniform design, N(0, 0.1²) noise). */
export function f123Sample(n = F123.n, seed = F123.seed): { x: number[]; y: number[] } {
  const rng = mulberry32(seed)
  const x: number[] = []
  const y: number[] = []
  for (let i = 0; i < n; i++) {
    const xi = rng()
    x.push(xi)
    y.push(f123Truth(xi) + F123.noise * gauss(rng))
  }
  return { x, y }
}

/** Window estimator f̂(x) = mean of Y_i with |X_i − x| < h, and 0 for an empty window (Definition 12.2). */
export function windowEstimate(x: number[], y: number[], h: number, at: number): { value: number; empty: boolean; count: number } {
  let s = 0
  let c = 0
  for (let i = 0; i < x.length; i++) {
    if (Math.abs(x[i] - at) < h) {
      s += y[i]
      c++
    }
  }
  return c === 0 ? { value: 0, empty: true, count: 0 } : { value: s / c, empty: false, count: c }
}

export const f123Grid = (): number[] => Array.from({ length: F123.grid }, (_, i) => i / (F123.grid - 1))

export interface WindowFit {
  curve: [number, number][]
  /** Contiguous grid stretches [x0, x1] where the window is empty. */
  empty: [number, number][]
  emptyFraction: number
}
export function windowFit(x: number[], y: number[], h: number): WindowFit {
  const grid = f123Grid()
  const curve: [number, number][] = []
  const empty: [number, number][] = []
  let run: [number, number] | null = null
  let nEmpty = 0
  for (const g of grid) {
    const e = windowEstimate(x, y, h, g)
    curve.push([g, e.value])
    if (e.empty) {
      nEmpty++
      if (run) run[1] = g
      else run = [g, g]
    } else if (run) {
      empty.push(run)
      run = null
    }
  }
  if (run) empty.push(run)
  return { curve, empty, emptyFraction: nEmpty / grid.length }
}
export const mean = (v: number[]) => v.reduce((s, a) => s + a, 0) / v.length
/** P(window empty) for an interior x: (1 − 2h)^n. */
export const pEmpty = (h: number, n = F123.n) => (1 - 2 * h) ** n

/* ───────────────────────── i12-2: local average on a regular fixed design ───────────────────────── */

export type FnId = 'f1' | 'f2'
export const FUNCS: Record<FnId, { f: (x: number) => number; L: number; name: string }> = {
  f1: { f: (x) => x * (1 - x), L: 1, name: 'x(1 − x)' },
  f2: { f: (x) => 0.25 + 0.1 * Math.cos(6 * Math.PI * x), L: 0.6 * Math.PI, name: '0.25 + 0.1 cos(6πx)' },
}
export const I122_DEFAULT = { fn: 'f1' as FnId, n: 100, sigma: 0.1, k: 4, x0: 0.5, seed: 1 }

export const windowSize = (n: number, i: number, k: number) => Math.min(i, k) + 1 + Math.min(n - i, k)
/** Grid point index i₀ = round(x₀ n). */
export const gridIndex = (n: number, x0: number) => Math.min(n, Math.max(0, Math.round(x0 * n)))

export interface LocalRisk {
  size: number
  bias: number
  variance: number
  risk: number
  bound: number
}
export function localRisk(fn: FnId, n: number, sigma: number, k: number, i0: number): LocalRisk {
  const { f, L } = FUNCS[fn]
  const lo = Math.max(0, i0 - k)
  const hi = Math.min(n, i0 + k)
  let s = 0
  for (let j = lo; j <= hi; j++) s += f(j / n)
  const size = hi - lo + 1
  const bias = s / size - f(i0 / n)
  const variance = (sigma * sigma) / size
  return { size, bias, variance, risk: bias * bias + variance, bound: (L * L * k * k) / (n * n) + (sigma * sigma) / k }
}
/** k* = (σ² n² / (2 L²))^{1/3}. */
export const kStar = (fn: FnId, n: number, sigma: number) => ((sigma * sigma * n * n) / (2 * FUNCS[fn].L ** 2)) ** (1 / 3)

/** Exact risk over k = 1 … n (windows clipped at the boundary); ties go to the smaller k. */
export function riskCurve(fn: FnId, n: number, sigma: number, i0: number, kMax = n): LocalRisk[] {
  const out: LocalRisk[] = []
  for (let k = 1; k <= kMax; k++) out.push(localRisk(fn, n, sigma, k, i0))
  return out
}
export function bestK(fn: FnId, n: number, sigma: number, i0: number): { k: number; risk: number } {
  let best = { k: 1, risk: Infinity }
  for (let k = 1; k <= n; k++) {
    const r = localRisk(fn, n, sigma, k, i0).risk
    if (r < best.risk - 1e-18) best = { k, risk: r }
  }
  return best
}

/** Noisy data Y_i = f(i/n) + ε_i, i = 0 … n, for a given seed. */
export function drawData(fn: FnId, n: number, sigma: number, seed: number): number[] {
  const rng = mulberry32(seed * 104729 + n)
  const { f } = FUNCS[fn]
  return Array.from({ length: n + 1 }, (_, i) => f(i / n) + sigma * gauss(rng))
}
/** Local average f̂_i for every grid point. */
export function localAverage(y: number[], k: number): number[] {
  const n = y.length - 1
  const out: number[] = []
  for (let i = 0; i <= n; i++) {
    const lo = Math.max(0, i - k)
    const hi = Math.min(n, i + k)
    let s = 0
    for (let j = lo; j <= hi; j++) s += y[j]
    out.push(s / (hi - lo + 1))
  }
  return out
}

/* ───────────────────────── f12-4: window density estimator for Beta(2, 2) ───────────────────────── */

export const F124 = { n: 500, L: 6, x: 0.5, hMin: 0.01, hMax: 0.45, points: 400 }
export const f124P = (h: number) => 3 * h - 4 * h ** 3
export const f124Bias2 = (h: number) => 4 * h ** 4
export const f124Var = (h: number, n = F124.n) => {
  const p = f124P(h)
  return (p * (1 - p)) / (4 * n * h * h)
}
export const f124Risk = (h: number) => f124Bias2(h) + f124Var(h)
export const f124Bound = (h: number, n = F124.n, L = F124.L) => (L * L * h * h) / 4 + L / (2 * n * h)
export const f124Hstar = (n = F124.n, L = F124.L) => (n * L) ** (-1 / 3)
export const f124Grid = (): number[] => Array.from({ length: F124.points }, (_, i) => F124.hMin + ((F124.hMax - F124.hMin) * i) / (F124.points - 1))
/** Minimiser of the exact risk on [hMin, hMax] by golden-section search. */
export function f124Best(): { h: number; risk: number } {
  const g = (Math.sqrt(5) - 1) / 2
  let a = F124.hMin
  let b = F124.hMax
  let c = b - g * (b - a)
  let d = a + g * (b - a)
  for (let i = 0; i < 100; i++) {
    if (f124Risk(c) < f124Risk(d)) b = d
    else a = c
    c = b - g * (b - a)
    d = a + g * (b - a)
  }
  const h = (a + b) / 2
  return { h, risk: f124Risk(h) }
}
