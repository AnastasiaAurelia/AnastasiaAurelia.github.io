/** UC08 chapter 3 — pure mathematics for f3-1 … f3-5, i3-1 and i3-2 (mirror descent and variable-metric methods). */
import { contourSegments, type Seg2 } from '@/components/library/contour'
import type { V2 } from '@/components/library/geometry'

export type { V2 }
export type Bary = [number, number, number]

/* ───────────────────────── f3-1: Bregman divergence of h(t) = t log t ───────────────────────── */

export const h31 = (t: number) => (t > 0 ? t * Math.log(t) : 0)
export const dh31 = (t: number) => Math.log(t) + 1
export const tangent31 = (y: number) => (t: number) => h31(y) + dh31(y) * (t - y)
/** D_h(x, y) = h(x) − h(y) − h'(y)(x − y). */
export const bregman31 = (x: number, y: number) => h31(x) - h31(y) - dh31(y) * (x - y)

/* ───────────────────────── i3-1: simplex, KL and Euclidean divergences ───────────────────────── */

export type Divergence = 'kl' | 'euclid'
export const SIMPLEX_V: [V2, V2, V2] = [[0, 0], [1, 0], [0.5, Math.sqrt(3) / 2]]
export const I31_DEFAULTS = { div: 'kl' as Divergence, y: [0.7, 0.2, 0.1] as Bary, c: 0.5, x: [0.2, 0.3, 0.5] as Bary }
export const I31_LEVELS: Record<Divergence, number[]> = { kl: [0.01, 0.05, 0.1, 0.2, 0.4], euclid: [0.005, 0.02, 0.05, 0.1, 0.2] }
export const I31_Y_FLOOR = 1e-3

export const baryToCart = (b: Bary): V2 => [b[1] + 0.5 * b[2], (Math.sqrt(3) / 2) * b[2]]
export function cartToBary(p: V2): Bary {
  const x3 = p[1] / (Math.sqrt(3) / 2)
  const x2 = p[0] - 0.5 * x3
  return [1 - x2 - x3, x2, x3]
}

/** Sort-based Euclidean projection onto the probability simplex (Section 3.5). */
export function projSimplex(y: ArrayLike<number>): Float64Array {
  const n = y.length
  const u = Float64Array.from(y).sort().reverse()
  let css = 0
  let tau = 0
  for (let r = 0; r < n; r++) {
    css += u[r]
    const t = (css - 1) / (r + 1)
    if (u[r] - t > 0) tau = t
  }
  const out = new Float64Array(n)
  for (let i = 0; i < n; i++) out[i] = Math.max(y[i] - tau, 0)
  return out
}

/** D(x, y): ½‖x − y‖² or KL Σ x_i log(x_i / y_i) with 0 log 0 = 0 (inputs on the simplex). */
export function divergence(div: Divergence, x: ArrayLike<number>, y: ArrayLike<number>): number {
  let s = 0
  if (div === 'euclid') {
    for (let i = 0; i < x.length; i++) s += (x[i] - y[i]) * (x[i] - y[i])
    return 0.5 * s
  }
  for (let i = 0; i < x.length; i++) if (x[i] > 0) s += x[i] * Math.log(x[i] / y[i])
  return s
}

/** Bregman projection of y onto C = {x ∈ Δ3 : x1 ≤ c}. */
export function projectC(div: Divergence, y: Bary, c: number): Bary {
  if (y[0] <= c) return [y[0], y[1], y[2]]
  if (div === 'kl') return [c, ((1 - c) * y[1]) / (1 - y[0]), ((1 - c) * y[2]) / (1 - y[0])]
  const t = (y[0] - c) / 2
  return [c, y[1] + t, y[2] + t]
}

/** Keeps y inside the triangle; for KL also at least 10⁻³ from every edge. `clamped` is true when it had to move. */
export function clampY(div: Divergence, y: Bary): { y: Bary; clamped: boolean } {
  if (div === 'euclid') {
    const p = projSimplex(y)
    const out: Bary = [p[0], p[1], p[2]]
    return { y: out, clamped: out.some((v, i) => Math.abs(v - y[i]) > 1e-12) }
  }
  const p = projSimplex(y)
  // lift every coordinate to the floor, then take the excess off the largest one so the sum stays 1
  const out: Bary = [Math.max(p[0], I31_Y_FLOOR), Math.max(p[1], I31_Y_FLOOR), Math.max(p[2], I31_Y_FLOOR)]
  const excess = out[0] + out[1] + out[2] - 1
  if (excess > 0) out[out.indexOf(Math.max(...out))] -= excess
  return { y: out, clamped: out.some((v, i) => Math.abs(v - y[i]) > 1e-12) }
}

/** Keeps x in C = Δ3 ∩ {x1 ≤ c} by the Euclidean projection onto the simplex, then onto the cap x1 ≤ c. */
export function clampX(x: Bary, c: number): Bary {
  const s = projSimplex(x)
  const b: Bary = [s[0], s[1], s[2]]
  if (b[0] <= c) return b
  // project onto {x1 = c, x2 + x3 = 1 − c, x ≥ 0}: Euclidean projection of b onto that segment
  const rest = 1 - c
  const t = (b[1] - b[2] + rest) / 2
  const x2 = Math.min(rest, Math.max(0, t))
  return [c, x2, rest - x2]
}

export interface I31Numbers {
  p: Bary
  dXY: number
  dXP: number
  dPY: number
  slack: number
  dYX: number
  pinsker: number
  yInC: boolean
  equality: boolean
}
export function i31Numbers(div: Divergence, y: Bary, x: Bary, c: number): I31Numbers {
  const p = projectC(div, y, c)
  const dXY = divergence(div, x, y)
  const dXP = divergence(div, x, p)
  const dPY = divergence(div, p, y)
  let slack = dXY - dXP - dPY
  if (slack < 0 && slack >= -1e-12) slack = 0
  const l1 = Math.abs(x[0] - y[0]) + Math.abs(x[1] - y[1]) + Math.abs(x[2] - y[2])
  return {
    p,
    dXY,
    dXP,
    dPY,
    slack,
    dYX: divergence(div, y, x),
    pinsker: 0.5 * l1 * l1,
    yInC: y[0] <= c,
    equality: Math.abs(slack) < 5e-5,
  }
}

/**
 * Level curve D(·, y) = level on the simplex as segments in Cartesian coordinates. Marching squares on the
 * barycentric grid (x2, x3) ∈ [0, 1]² with spacing 1/200; outside the triangle the field is continued (KL clamps
 * negative coordinates at 0), the caller clips to the triangle.
 */
export function simplexContour(div: Divergence, y: Bary, level: number, cells = 200): Seg2[] {
  const f = (a: number, b: number) => {
    const x: Bary = [1 - a - b, a, b]
    if (div === 'euclid') return divergence('euclid', x, y)
    let s = 0
    for (let i = 0; i < 3; i++) {
      const v = Math.max(x[i], 0)
      if (v > 0) s += v * Math.log(v / y[i])
    }
    return s
  }
  const segs = contourSegments(f, [0, 1], [0, 1], cells, cells, level)
  return segs.map(([p, q]) => [baryToCart([1 - p[0] - p[1], p[0], p[1]]), baryToCart([1 - q[0] - q[1], q[0], q[1]])] as Seg2)
}

/* ───────────────────────── f3-2: the entropic step in two coordinates ───────────────────────── */

export function f32Numbers() {
  const x: V2 = [0.5, 0.5]
  const theta: V2 = [Math.log(x[0]) + 1, Math.log(x[1]) + 1]
  const g: V2 = [1, -1]
  const alpha = 1
  const thetaP: V2 = [theta[0] - alpha * g[0], theta[1] - alpha * g[1]]
  const y: V2 = [Math.exp(thetaP[0] - 1), Math.exp(thetaP[1] - 1)]
  const s = y[0] + y[1]
  return { x, theta, thetaP, y, p: [y[0] / s, y[1] / s] as V2 }
}

/* ───────────────────────── f3-3 / i3-2: robust regression over the simplex ───────────────────────── */

export const I32_M = 20
export const I32_NS = [10, 30, 100, 300, 1000, 3000] as const
export const I32_DEFAULTS = { n: 1000, K: 200, eE: 0, eP: 0 }
export const I32_G = 20
export const I32_FLOOR = 1e-8
export const I32_E_RANGE: [number, number] = [-6, 8]
export const I32_P_RANGE: [number, number] = [-6, 12]

export function i32Sign(i: number, j: number): number {
  let u = (Math.imul(i + 1, 0x9e3779b1) ^ Math.imul(j + 1, 0x85ebca77)) >>> 0
  u = (u ^ (u >>> 15)) >>> 0
  u = Math.imul(u, 0x2c1b3c6d) >>> 0
  u = (u ^ (u >>> 12)) >>> 0
  return u >>> 31 ? 1 : -1
}

export interface I32Data {
  n: number
  a: Int8Array
  b: Float64Array
}
const dataCache = new Map<number, I32Data>()
export function i32Data(n: number): I32Data {
  const hit = dataCache.get(n)
  if (hit) return hit
  const a = new Int8Array(I32_M * n)
  for (let i = 0; i < I32_M; i++) for (let j = 0; j < n; j++) a[i * n + j] = i32Sign(i, j)
  const b = new Float64Array(I32_M)
  for (let i = 0; i < I32_M; i++) b[i] = (a[i * n] + a[i * n + 1]) / 2
  const d = { n, a, b }
  dataCache.set(n, d)
  return d
}

export const i32AlphaE = (n: number, K: number, cE = 1) => (cE * Math.sqrt(2 * Math.log(n))) / (I32_G * Math.sqrt(K))
export const i32AlphaP = (n: number, K: number, cP = 1) => (cP * Math.sqrt(1 - 1 / n)) / (I32_G * Math.sqrt(n) * Math.sqrt(K))

function objective(d: I32Data, x: Float64Array, r: Float64Array): number {
  let f = 0
  for (let i = 0; i < I32_M; i++) {
    let s = 0
    for (let j = 0; j < d.n; j++) s += d.a[i * d.n + j] * x[j]
    s -= d.b[i]
    r[i] = s
    f += Math.abs(s)
  }
  return f
}

export interface I32Run {
  /** f_best^(k), k = 1..K */
  fBest: Float64Array
  alpha: number
  /** the two largest weights of x^(k) (entropic method only) */
  top2: [number, number][]
  /** log-domain update lost every finite entry (cannot happen; reported rather than hidden) */
  failed: boolean
}

export function i32Run(n: number, K: number, method: 'E' | 'P', alpha: number): I32Run {
  const d = i32Data(n)
  let x: Float64Array = new Float64Array(n).fill(1 / n)
  const fBest = new Float64Array(K)
  const top2: [number, number][] = []
  const r = new Float64Array(I32_M)
  const g = new Float64Array(n)
  let best = Infinity
  let failed = false
  for (let k = 0; k < K; k++) {
    const f = objective(d, x, r)
    best = Math.min(best, f)
    fBest[k] = best
    if (method === 'E') {
      let m1 = 0
      let m2 = 0
      for (let j = 0; j < n; j++) {
        const v = x[j]
        if (v > m1) {
          m2 = m1
          m1 = v
        } else if (v > m2) m2 = v
      }
      top2.push([m1, m2])
    }
    g.fill(0)
    for (let i = 0; i < I32_M; i++) {
      const s = Math.sign(r[i])
      if (s !== 0) for (let j = 0; j < n; j++) g[j] += s * d.a[i * n + j]
    }
    if (method === 'E') {
      let mx = -Infinity
      const w = new Float64Array(n)
      for (let j = 0; j < n; j++) {
        w[j] = x[j] > 0 ? Math.log(x[j]) - alpha * g[j] : -Infinity
        if (w[j] > mx) mx = w[j]
      }
      if (!Number.isFinite(mx)) {
        failed = true
        break
      }
      let sum = 0
      for (let j = 0; j < n; j++) {
        w[j] = Math.exp(w[j] - mx)
        sum += w[j]
      }
      for (let j = 0; j < n; j++) w[j] /= sum
      x = w
    } else {
      const y = new Float64Array(n)
      for (let j = 0; j < n; j++) y[j] = x[j] - alpha * g[j]
      x = projSimplex(y)
    }
  }
  return { fBest, alpha, top2, failed }
}

/** f(x^(1)) at the uniform start. */
export function i32F1(n: number): number {
  const d = i32Data(n)
  return objective(d, new Float64Array(n).fill(1 / n), new Float64Array(I32_M))
}

/** Best exponent e in [lo, hi] (multiplier 2^e) for the final f_best^(K) of one method. */
export function i32Tune(n: number, K: number, method: 'E' | 'P', range: [number, number]): number {
  let bestE = range[0]
  let bestF = Infinity
  for (let e = range[0]; e <= range[1]; e++) {
    const c = 2 ** e
    const run = i32Run(n, K, method, method === 'E' ? i32AlphaE(n, K, c) : i32AlphaP(n, K, c))
    const v = run.fBest[K - 1]
    if (v < bestF) {
      bestF = v
      bestE = e
    }
  }
  return bestE
}

/** Guarantee curves of i3-2 at the current steps (k ≥ 1). */
export const i32BoundE = (n: number, alpha: number, k: number) => Math.log(n) / (alpha * k) + (alpha * I32_G * I32_G) / 2
export const i32BoundP = (n: number, alpha: number, k: number) => (1 - 1 / n) / 2 / (alpha * k) + (alpha * n * I32_G * I32_G) / 2

/** Theory constants on the simplex. */
export const constEuclid = (n: number) => Math.sqrt(n - 1)
export const constEntropic = (n: number) => Math.sqrt(2 * Math.log(n))

/* ───────────────────────── f3-4: AdaGrad versus the subgradient method ───────────────────────── */

export const f34F = (x: V2) => Math.abs(x[0] - 1) + 5 * Math.abs(x[1] + 1)
const sgn = (v: number) => (v > 0 ? 1 : v < 0 ? -1 : 0)
export const f34G = (x: V2): V2 => [sgn(x[0] - 1), 5 * sgn(x[1] + 1)]

/** x^(1..K) of AdaGrad (δ = 0) and the record value. */
export function adagradRun(alpha: number, K: number): { xs: V2[]; fBest: number } {
  let x: V2 = [0, 0]
  const S: V2 = [0, 0]
  const xs: V2[] = [x]
  let fb = Infinity
  for (let k = 1; k <= K; k++) {
    fb = Math.min(fb, f34F(x))
    const g = f34G(x)
    S[0] += g[0] * g[0]
    S[1] += g[1] * g[1]
    if (k < K) {
      x = [x[0] - (alpha * g[0]) / Math.sqrt(S[0]), x[1] - (alpha * g[1]) / Math.sqrt(S[1])]
      xs.push(x)
    }
  }
  return { xs, fBest: fb }
}
export function subgradRun(a0: number, K: number): { xs: V2[]; fBest: number } {
  let x: V2 = [0, 0]
  const xs: V2[] = [x]
  let fb = Infinity
  for (let k = 1; k <= K; k++) {
    fb = Math.min(fb, f34F(x))
    const g = f34G(x)
    if (k < K) {
      const a = a0 / Math.sqrt(k)
      x = [x[0] - a * g[0], x[1] - a * g[1]]
      xs.push(x)
    }
  }
  return { xs, fBest: fb }
}

/* ───────────────────────── f3-5: effective steps of AdaGrad and RMSProp ───────────────────────── */

export function f35Steps(T = 100): { ada: number[]; rms: number[] } {
  const ada: number[] = []
  const rms: number[] = []
  let s = 0
  let r = 0
  for (let t = 1; t <= T; t++) {
    const g = t <= 50 ? 1 : 0.1
    s += g * g
    r = 0.9 * r + 0.1 * g * g
    ada.push(g / Math.sqrt(s))
    rms.push(g / Math.sqrt(r))
  }
  return { ada, rms }
}
