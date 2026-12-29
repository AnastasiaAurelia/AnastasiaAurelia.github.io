/** UC08 chapter 2 — pure mathematics for f2-1 … f2-4, i2-1 and i2-2 (constrained and primal-dual subgradient methods). */
import type { V2 } from '@/components/library/geometry'
import { decimateLog, type Pt } from './math-shared'

export type { V2, Pt }

const sgn = (v: number) => (v > 0 ? 1 : v < 0 ? -1 : 0)

/* ───────────────────────── f2-1 ───────────────────────── */

export function projBall(y: V2, r: number): V2 {
  const n = Math.hypot(y[0], y[1])
  return n <= r ? [y[0], y[1]] : [(r * y[0]) / n, (r * y[1]) / n]
}

export const F21 = {
  z: [2, 1.5] as V2,
  x: [-0.6, -0.8] as V2,
  get proj(): V2 {
    return projBall(this.z, 1)
  },
}
export function f21Numbers() {
  const p = F21.proj
  const zp: V2 = [F21.z[0] - p[0], F21.z[1] - p[1]]
  const xp: V2 = [F21.x[0] - p[0], F21.x[1] - p[1]]
  return {
    proj: p,
    inner: zp[0] * xp[0] + zp[1] * xp[1],
    distZX: Math.hypot(F21.z[0] - F21.x[0], F21.z[1] - F21.x[1]),
    distPX: Math.hypot(xp[0], xp[1]),
    distZP: Math.hypot(zp[0], zp[1]),
  }
}

/* ───────────────────────── i2-1: projected subgradient on a disk ───────────────────────── */

export type I21Rule = 'const' | 'inv' | 'sqrt'
export const I21_DEFAULTS = { r: 1, alpha0: 0.25, rule: 'const' as I21Rule, K: 30, start: [-0.6, -0.8] as V2 }
export const I21_G = Math.sqrt(5)
export const I21_LEVELS = [1, 2, 3, 4, 5, 6, 8]
export const i21F = (x: V2) => Math.abs(x[0] - 2) + 2 * Math.abs(x[1] - 2)
export const i21Grad = (x: V2): V2 => [sgn(x[0] - 2), 2 * sgn(x[1] - 2)]

export type I21Regime = 'smooth' | 'kink' | 'interior'
export function i21Regime(r: number): I21Regime {
  if (r <= Math.sqrt(5)) return 'smooth'
  if (r < 2 * Math.SQRT2) return 'kink'
  return 'interior'
}
export const I21_REGIME_TEXT: Record<I21Regime, string> = {
  smooth: 'constraint active, smooth optimum',
  kink: 'constraint active, optimum on kink x2 = 2',
  interior: 'constraint inactive, optimum at kink (2, 2)',
}
export function i21Opt(r: number): { x: V2; f: number } {
  const reg = i21Regime(r)
  if (reg === 'smooth') return { x: [(r * 1) / Math.sqrt(5), (r * 2) / Math.sqrt(5)], f: 6 - Math.sqrt(5) * r }
  if (reg === 'kink') return { x: [Math.sqrt(r * r - 4), 2], f: 2 - Math.sqrt(r * r - 4) }
  return { x: [2, 2], f: 0 }
}
export const i21Alpha = (rule: I21Rule, a0: number, k: number) => (rule === 'const' ? a0 : rule === 'inv' ? a0 / k : a0 / Math.sqrt(k))

export interface I21Run {
  xs: V2[]
  /** unprojected trial points x^(k) − α_k g^(k), k = 1..K−1 (same index as the iterate they were taken from) */
  trials: V2[]
  /** whether the projection moved the trial point */
  moved: boolean[]
  f: number[]
  fBest: number[]
  gap: number[]
  bound: number[]
  fstar: number
  xstar: V2
  R: number
  /** the start was outside the disk and was projected */
  startProjected: boolean
  /** first k (1-based) at which g^(k) = 0, i.e. an exact hit of the kink (2, 2) */
  zeroGradAt: number | null
}

export function i21Run(r: number, alpha0: number, rule: I21Rule, K: number, start: V2): I21Run {
  const startProjected = Math.hypot(start[0], start[1]) > r
  let x: V2 = startProjected ? projBall(start, r) : [start[0], start[1]]
  const opt = i21Opt(r)
  const R = Math.hypot(x[0] - opt.x[0], x[1] - opt.x[1])
  const xs: V2[] = [x]
  const trials: V2[] = []
  const moved: boolean[] = []
  const f: number[] = []
  const fBest: number[] = []
  const gap: number[] = []
  const bound: number[] = []
  let best = Infinity
  let sumA = 0
  let sumA2 = 0
  let zeroGradAt: number | null = null
  for (let k = 1; k <= K; k++) {
    const fx = i21F(x)
    f.push(fx)
    best = Math.min(best, fx)
    fBest.push(best)
    gap.push(best - opt.f)
    const a = i21Alpha(rule, alpha0, k)
    sumA += a
    sumA2 += a * a
    bound.push((R * R + I21_G * I21_G * sumA2) / (2 * sumA))
    const g = i21Grad(x)
    if (g[0] === 0 && g[1] === 0 && zeroGradAt === null) zeroGradAt = k
    if (k < K) {
      const t: V2 = [x[0] - a * g[0], x[1] - a * g[1]]
      const p = projBall(t, r)
      trials.push(t)
      moved.push(Math.hypot(p[0] - t[0], p[1] - t[1]) > 1e-12)
      x = p
      xs.push(x)
    }
  }
  return { xs, trials, moved, f, fBest, gap, bound, fstar: opt.f, xstar: opt.x, R, startProjected, zeroGradAt }
}

/* ───────────────────────── f2-2: dual method on a box QP ───────────────────────── */

const P: [[number, number], [number, number]] = [[2, 1], [1, 2]]
const Q: V2 = [4, 1]
export const F22_PSTAR = -3

function solve2(m: [[number, number], [number, number]], b: V2): V2 {
  const det = m[0][0] * m[1][1] - m[0][1] * m[1][0]
  return [(m[1][1] * b[0] - m[0][1] * b[1]) / det, (m[0][0] * b[1] - m[1][0] * b[0]) / det]
}
/** f0(x) = ½ xᵀPx − qᵀx. */
export const f22Obj = (x: V2) => 0.5 * (P[0][0] * x[0] * x[0] + 2 * P[0][1] * x[0] * x[1] + P[1][1] * x[1] * x[1]) - (Q[0] * x[0] + Q[1] * x[1])

export interface F22Run {
  lower: number[]
  upper: number[]
  lambda1: number[]
  lambda2: number[]
}
export function f22Run(K = 30, alpha = 0.5): F22Run {
  let lam: V2 = [0, 0]
  const out: F22Run = { lower: [], upper: [], lambda1: [], lambda2: [] }
  for (let k = 1; k <= K; k++) {
    const x = solve2([[P[0][0] + 2 * lam[0], P[0][1]], [P[1][0], P[1][1] + 2 * lam[1]]], Q)
    // dual function g(λ) = −½ qᵀx − λ1 − λ2 with x = (P + 2Λ)⁻¹ q
    out.lower.push(-0.5 * (Q[0] * x[0] + Q[1] * x[1]) - lam[0] - lam[1])
    const xt: V2 = [Math.min(1, Math.max(-1, x[0])), Math.min(1, Math.max(-1, x[1]))]
    out.upper.push(f22Obj(xt))
    out.lambda1.push(lam[0])
    out.lambda2.push(lam[1])
    lam = [Math.max(0, lam[0] + alpha * (x[0] * x[0] - 1)), Math.max(0, lam[1] + alpha * (x[1] * x[1] - 1))]
  }
  return out
}

/* ───────────────────────── f2-3: optimality + Polyak feasibility steps ───────────────────────── */

export const f23F0 = (x: V2) => Math.abs(x[0] - 2) + Math.abs(x[1] - 2)
export const f23F1 = (x: V2) => x[0] + 2 * x[1] - 2

export interface F23Step {
  x: V2
  feasible: boolean
  /** the step taken FROM this iterate: 'o' optimality, 'f' feasibility */
  kind: 'o' | 'f'
  fBest: number
}
/** Iterates x^(1..N) (index k−1) and the record value over feasible iterates (Infinity before the first one). */
export function f23Run(N: number): F23Step[] {
  let x: V2 = [0, 0]
  let fb = Infinity
  const out: F23Step[] = []
  for (let k = 1; k <= N; k++) {
    const f1 = f23F1(x)
    const feasible = f1 <= 1e-12
    let g: V2
    let a: number
    let kind: 'o' | 'f'
    if (feasible) {
      fb = Math.min(fb, f23F0(x))
      g = [sgn(x[0] - 2), sgn(x[1] - 2)]
      a = 1 / k
      kind = 'o'
    } else {
      g = [1, 2]
      a = f1 / 5
      kind = 'f'
    }
    out.push({ x, feasible, kind, fBest: fb })
    x = [x[0] - a * g[0], x[1] - a * g[1]]
  }
  return out
}
/** f_best^(k) − f⋆ for k = 1..N, NaN where no feasible iterate exists yet. */
export function f23Gap(N: number): Float64Array {
  const run = f23Run(N)
  return Float64Array.from(run, (s) => (Number.isFinite(s.fBest) ? s.fBest - 2 : NaN))
}

/* ───────────────────────── i2-2: primal-dual iteration on a linear problem ───────────────────────── */

export const I22_DEFAULTS = { alpha: 0.5, rho: 1, start: [-1, 1] as V2, K: 40 }

export interface I22Eigen {
  re: [number, number]
  im: [number, number]
  complex: boolean
  radius: number
  det: number
  trace: number
}
export function i22Eigen(alpha: number, rho: number): I22Eigen {
  const trace = 2 - alpha * rho
  const det = 1 - alpha * rho + alpha * alpha
  const disc = trace * trace - 4 * det
  if (disc < 0) {
    const im = Math.sqrt(-disc) / 2
    return { re: [trace / 2, trace / 2], im: [im, -im], complex: true, radius: Math.sqrt(det), det, trace }
  }
  const s = Math.sqrt(disc)
  const m1 = (trace + s) / 2
  const m2 = (trace - s) / 2
  return { re: [m1, m2], im: [0, 0], complex: false, radius: Math.max(Math.abs(m1), Math.abs(m2)), det, trace }
}
export type I22Verdict = 'contracts' | 'expands' | 'neutral'
export function i22Verdict(radius: number): I22Verdict {
  if (Math.abs(radius - 1) <= 1e-12) return 'neutral'
  return radius < 1 ? 'contracts' : 'expands'
}

export interface I22Run {
  /** (u, w) after 0..steps iterations, truncated when divergence is detected */
  pts: V2[]
  /** u² + w² per point */
  norm2: number[]
  diverged: boolean
  /** number of iterations actually computed */
  steps: number
}
export const I22_DIVERGED = 1e12
export function i22Run(alpha: number, rho: number, start: V2, K: number): I22Run {
  let u = start[0]
  let w = start[1]
  const pts: V2[] = [[u, w]]
  const norm2: number[] = [u * u + w * w]
  let diverged = false
  for (let k = 1; k <= K; k++) {
    const nu = (1 - alpha * rho) * u - alpha * w
    const nw = alpha * u + w
    u = nu
    w = nw
    const n2 = u * u + w * w
    if (!(n2 <= I22_DIVERGED)) {
      diverged = true
      break
    }
    pts.push([u, w])
    norm2.push(n2)
  }
  return { pts, norm2, diverged, steps: pts.length - 1 }
}

/* ───────────────────────── f2-4: primal-dual subgradient method on a small LP ───────────────────────── */

export interface F24Result {
  sub: Float64Array
  viol: Float64Array
  lambda: { l1: Float64Array; l2: Float64Array }
  lambdaFinal: number[]
  /** [log10 k, log10 value] with NaN breaks, decimated */
  subCurve: Pt[]
  violCurve: Pt[]
  l1Curve: Pt[]
  l2Curve: Pt[]
}
export function f24Run(N = 100000): F24Result {
  const c = [-2, -1]
  const A = [[1, 1], [1, 0], [0, -1]]
  const b = [2, 1.5, 0]
  const x = [0, 0]
  const lam = [0, 0, 0]
  const sub = new Float64Array(N)
  const viol = new Float64Array(N)
  const l1 = new Float64Array(N)
  const l2 = new Float64Array(N)
  for (let k = 1; k <= N; k++) {
    const v = A.map((a, i) => a[0] * x[0] + a[1] * x[1] - b[i])
    const Fp = v.map((t) => Math.max(t, 0))
    const M = v.map((t) => (t > 0 ? 1 : 0))
    const Tx = [c[0], c[1]]
    for (let i = 0; i < 3; i++) {
      Tx[0] += A[i][0] * M[i] * (lam[i] + Fp[i])
      Tx[1] += A[i][1] * M[i] * (lam[i] + Fp[i])
    }
    const nT = Math.sqrt(Tx[0] * Tx[0] + Tx[1] * Tx[1] + Fp[0] * Fp[0] + Fp[1] * Fp[1] + Fp[2] * Fp[2])
    const a = nT > 0 ? 1 / (k * nT) : 0
    sub[k - 1] = Math.abs(c[0] * x[0] + c[1] * x[1] + 3.5)
    viol[k - 1] = Math.max(Math.max(...v), 0)
    l1[k - 1] = lam[0]
    l2[k - 1] = lam[1]
    x[0] -= a * Tx[0]
    x[1] -= a * Tx[1]
    for (let i = 0; i < 3; i++) lam[i] += a * Fp[i]
  }
  return {
    sub,
    viol,
    lambda: { l1, l2 },
    lambdaFinal: [...lam],
    subCurve: decimateLog(sub),
    violCurve: decimateLog(viol),
    l1Curve: decimateLog(l1),
    l2Curve: decimateLog(l2),
  }
}

/* ───────────────────────── geometry helper ───────────────────────── */

/** Polygon {p in the box : a·p ≥ c} (Sutherland–Hodgman on the box), used for the shaded half-plane of f2-1. */
export function halfPlaneInBox(a: V2, c: number, x: [number, number], y: [number, number]): V2[] {
  const box: V2[] = [[x[0], y[0]], [x[1], y[0]], [x[1], y[1]], [x[0], y[1]]]
  const out: V2[] = []
  const val = (p: V2) => a[0] * p[0] + a[1] * p[1] - c
  for (let i = 0; i < box.length; i++) {
    const p = box[i]
    const q = box[(i + 1) % box.length]
    const vp = val(p)
    const vq = val(q)
    if (vp >= 0) out.push(p)
    if ((vp >= 0) !== (vq >= 0)) {
      const t = vp / (vp - vq)
      out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])])
    }
  }
  return out
}
