/**
 * UC05 chapter 7 — pure mathematics for f7-1 … f7-5, i7-1 (damped-vibrations workbench) and i7-2 (damping sweep).
 * The free damped oscillator m x″ + b x′ + k x = 0 is solved EXACTLY from the roots of m s² + b s + k (never
 * numerically). The same root machinery is reused by chapters 8 and 9 (any m ≠ 0, including negative m and b).
 */

export type Pt = [number, number]

export type Roots =
  /** re ± i·im with im > 0 */
  | { kind: 'complex'; re: number; im: number }
  /** one repeated real root */
  | { kind: 'double'; r: number }
  /** two distinct real roots, r1 > r2 */
  | { kind: 'real'; r1: number; r2: number }

export type Case = 'undamped' | 'underdamped' | 'critical' | 'overdamped'

/** Number with `d` decimals, true minus sign, never "−0.0000" and never NaN. */
export function num(v: number, d = 4): string {
  if (!Number.isFinite(v)) return 'not applicable'
  const r = Number(v.toFixed(d))
  return (Object.is(r, -0) ? 0 : r).toFixed(d).replace('-', '−')
}

/** "a + b i" / "a − b i" with `d` decimals. */
export function cnum(re: number, im: number, d = 4): string {
  const sign = im < 0 || Object.is(im, -0) ? '−' : '+'
  return `${num(re, d)} ${sign} ${num(Math.abs(im), d)} i`
}

export const discriminant = (m: number, b: number, k: number): number => b * b - 4 * m * k

/** Repeated-root test of the chapter: |b² − 4mk| < 1e-9 · max(1, b²). */
export const isCritical = (m: number, b: number, k: number): boolean => Math.abs(discriminant(m, b, k)) < 1e-9 * Math.max(1, b * b)

export function caseOf(m: number, b: number, k: number): Case {
  if (b === 0) return 'undamped'
  if (isCritical(m, b, k)) return 'critical'
  return discriminant(m, b, k) < 0 ? 'underdamped' : 'overdamped'
}

/** Roots of m s² + b s + k (m ≠ 0), computed without cancellation for real roots. */
export function rootsOf(m: number, b: number, k: number): Roots {
  const D = discriminant(m, b, k)
  if (isCritical(m, b, k)) return { kind: 'double', r: -b / (2 * m) }
  if (D < 0) return { kind: 'complex', re: -b / (2 * m), im: Math.sqrt(-D) / (2 * Math.abs(m)) }
  const s = Math.sqrt(D)
  const q = -(b + (b < 0 ? -s : s)) / 2
  const a = q / m
  const c = k / q
  return { kind: 'real', r1: Math.max(a, c), r2: Math.min(a, c) }
}

/** Exponential decay rate λ = −max Re(roots) (negative when a root lies in the right half-plane). */
export function decayRate(m: number, b: number, k: number): number {
  const r = rootsOf(m, b, k)
  if (r.kind === 'complex') return -r.re
  if (r.kind === 'double') return -r.r
  return -r.r1
}

export type Form =
  | { kind: 'complex'; p: number; w: number; B: number; A: number; phi: number }
  | { kind: 'double'; r: number; c1: number; c2: number }
  | { kind: 'real'; r1: number; r2: number; c1: number; c2: number }

export interface Sol {
  x: (t: number) => number
  v: (t: number) => number
  form: Form
}

/** The exact solution of m x″ + b x′ + k x = 0 with x(0) = x0, x′(0) = v0. */
export function solution(m: number, b: number, k: number, x0: number, v0: number): Sol {
  const roots = rootsOf(m, b, k)
  if (roots.kind === 'complex') {
    const p = -roots.re
    const w = roots.im
    const B = (v0 + p * x0) / w
    return {
      form: { kind: 'complex', p, w, B, A: Math.hypot(x0, B), phi: Math.atan2(B, x0) },
      x: (t) => Math.exp(-p * t) * (x0 * Math.cos(w * t) + B * Math.sin(w * t)),
      v: (t) => Math.exp(-p * t) * ((-p * x0 + B * w) * Math.cos(w * t) + (-p * B - x0 * w) * Math.sin(w * t)),
    }
  }
  if (roots.kind === 'double') {
    const r = roots.r
    const c1 = x0
    const c2 = v0 - r * x0
    return {
      form: { kind: 'double', r, c1, c2 },
      x: (t) => (c1 + c2 * t) * Math.exp(r * t),
      v: (t) => Math.exp(r * t) * (c2 + r * (c1 + c2 * t)),
    }
  }
  const { r1, r2 } = roots
  const c1 = (v0 - r2 * x0) / (r1 - r2)
  const c2 = (r1 * x0 - v0) / (r1 - r2)
  return {
    form: { kind: 'real', r1, r2, c1, c2 },
    x: (t) => c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t),
    v: (t) => c1 * r1 * Math.exp(r1 * t) + c2 * r2 * Math.exp(r2 * t),
  }
}

/** Zeros of the solution at 0 < t ≤ T, in increasing order (none for the zero solution). */
export function zerosOf(form: Form, T: number): number[] {
  const out: number[] = []
  const eps = 1e-9
  if (form.kind === 'complex') {
    if (form.A < 1e-12) return out
    const n0 = Math.floor((-form.phi - Math.PI / 2) / Math.PI) - 1
    for (let n = n0; ; n++) {
      const t = (form.phi + Math.PI / 2 + n * Math.PI) / form.w
      if (t > T + 1e-12) break
      if (t > eps) out.push(t)
    }
    return out
  }
  if (form.kind === 'double') {
    if (Math.abs(form.c2) < 1e-12) return out
    const t = -form.c1 / form.c2
    if (t > eps && t <= T) out.push(t)
    return out
  }
  if (Math.abs(form.c1) < 1e-12 || Math.abs(form.c2) < 1e-12) return out
  const ratio = -form.c2 / form.c1
  if (ratio <= 0) return out
  const t = Math.log(ratio) / (form.r1 - form.r2)
  if (t > eps && t <= T) out.push(t)
  return out
}

/** The single critical point (x′ = 0, t > 0) of a real-root solution, or null. */
export function realExtremum(form: Form): number | null {
  if (form.kind === 'real') {
    const { r1, r2, c1, c2 } = form
    if (c1 === 0 || c2 === 0 || r1 === 0 || r2 === 0) return null
    const ratio = -(c2 * r2) / (c1 * r1)
    if (ratio <= 0) return null
    const t = Math.log(ratio) / (r1 - r2)
    return t > 1e-9 ? t : null
  }
  if (form.kind === 'double') {
    const { r, c1, c2 } = form
    if (c2 === 0 || r === 0) return null
    const t = -(c2 + r * c1) / (r * c2)
    return t > 1e-9 ? t : null
  }
  return null
}

export function sample(f: (t: number) => number, a: number, b: number, n: number): Pt[] {
  const out: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const t = a + ((b - a) * i) / n
    out.push([t, f(t)])
  }
  return out
}

/* ───────────────────────── f7-2 / f7-5 / i7-2 (m = 1, k = 4) ───────────────────────── */

export const F72_M = 1
export const F72_K = 4
export const F72_B = [2, 4, 6] as const

/** Roots of s² + b s + 4 as plane points (conjugates for complex roots, the double root once). */
export function locusRoots(b: number): Pt[] {
  const r = rootsOf(F72_M, b, F72_K)
  if (r.kind === 'complex') return [[r.re, r.im], [r.re, -r.im]]
  if (r.kind === 'double') return [[r.r, 0]]
  return [[r.r1, 0], [r.r2, 0]]
}

/** The root locus as drawable polylines: the upper and lower arcs (0 ≤ b ≤ 4) and the two real branches (b ≥ 4). */
export function locusCurves(bMax = 10, n = 400): { upper: Pt[]; lower: Pt[]; near: Pt[]; far: Pt[] } {
  const upper: Pt[] = []
  const lower: Pt[] = []
  const near: Pt[] = []
  const far: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const b = Math.min(4, bMax) * (i / n)
    const im = Math.sqrt(Math.max(0, 4 - (b * b) / 4))
    upper.push([-b / 2, im])
    lower.push([-b / 2, -im])
  }
  if (bMax > 4) {
    for (let i = 0; i <= n; i++) {
      const b = 4 + ((bMax - 4) * i) / n
      const s = Math.sqrt(Math.max(0, b * b - 16))
      near.push([(-b + s) / 2, 0])
      far.push([(-b - s) / 2, 0])
    }
  }
  return { upper, lower, near, far }
}

/** λ(b) for m = 1, k = 4: b/2 up to b = 4, then (b − √(b² − 16))/2 = 8/(b + √(b² − 16)). */
export function lambdaCurve(b: number): number {
  if (b <= 4) return b / 2
  return 8 / (b + Math.sqrt(b * b - 16))
}

/** λ(b) sampled at step 0.02 as two one-sided pieces that both contain the corner (4, 2). */
export function lambdaPieces(bMax = 10): { left: Pt[]; right: Pt[] } {
  const left: Pt[] = []
  const right: Pt[] = []
  for (let i = 0; i <= 200; i++) left.push([i / 50, lambdaCurve(i / 50)])
  for (let i = 200; i <= bMax * 50; i++) right.push([i / 50, lambdaCurve(i / 50)])
  return { left, right }
}

export const F75_CHECK_T = [1, 2, 3, 4]
export const F75_KEY_POINTS: Pt[] = [[2, 1], [3, 1.5], [4, 2], [5, 1], [6, 0.7639], [8, 0.5359]]

export interface Sweep {
  roots: Roots
  kase: Case
  lambda: number
  /** ln(100)/λ, or null when λ ≤ 0 (no decay). */
  t1pct: number | null
}

export function sweepInfo(b: number): Sweep {
  const lambda = decayRate(F72_M, b, F72_K)
  return { roots: rootsOf(F72_M, b, F72_K), kase: caseOf(F72_M, b, F72_K), lambda, t1pct: lambda > 1e-12 ? Math.log(100) / lambda : null }
}

/* ───────────────────────── f7-3 (x″ + 2x′ + 10x = 0) ───────────────────────── */

export const F73 = { m: 1, b: 2, k: 10, p: 1, w: 3, T: 5.2 }
export const F73_PHI = Math.atan(1 / 3)
export const F73_AMP = Math.sqrt(10) / 3
export const f73X = (t: number): number => Math.exp(-t) * (Math.cos(3 * t) + Math.sin(3 * t) / 3)
export const f73Env = (t: number): number => F73_AMP * Math.exp(-t)
export const F73_ZEROS = zerosOf(solution(1, 2, 10, 1, 0).form, F73.T)
/** Local maxima at t = 2nπ/3 (n = 0, 1, 2) and the local minimum at π/3. */
export const F73_PEAKS = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3]
export const F73_MIN_T = Math.PI / 3
/** Where the curve touches the lower envelope: 3t − φ = π. */
export const F73_TOUCH_T = (Math.PI + F73_PHI) / 3

/* ───────────────────────── f7-4 (overdamped saloon door) ───────────────────────── */

export const F74 = { m: 0.5, b: 1.5, k: 0.625, x0: 0.25 }
export const F74_RUNS = [
  { name: 'A', v0: -2 },
  { name: 'B', v0: -0.5 },
  { name: 'C', v0: 1 },
] as const
export const F74_THRESHOLD_SLOPE = -2.5 * 0.25
export const f74Sol = (v0: number): Sol => solution(F74.m, F74.b, F74.k, F74.x0, v0)

/* ───────────────────────── i7-1 (workbench) ───────────────────────── */

export const I71_T = 12
export const I71_DEFAULT = { m: 0.5, b: 0.25, k: 0.625, x0: 1, v0: 0 }
export type I71State = typeof I71_DEFAULT

export interface I71Info {
  D: number
  kase: Case
  roots: Roots
  p: number
  omega0: number
  /** ω_d (= ω₀ when undamped); null when not underdamped. */
  omegaD: number | null
  period: number | null
  spacing: number | null
  ratio: number | null
  sol: Sol
  zeros: number[]
  zeroSolution: boolean
  /** Largest |x| and |x′| on [0, T] (for the automatic axes). */
  maxX: number
  maxV: number
}

export function i71Info(s: I71State): I71Info {
  const { m, b, k, x0, v0 } = s
  const roots = rootsOf(m, b, k)
  const kase = caseOf(m, b, k)
  const sol = solution(m, b, k, x0, v0)
  const p = b / (2 * m)
  const omegaD = roots.kind === 'complex' ? roots.im : null
  const zeroSolution = x0 === 0 && v0 === 0
  let maxX = 0
  let maxV = 0
  for (let i = 0; i <= 600; i++) {
    const t = (I71_T * i) / 600
    maxX = Math.max(maxX, Math.abs(sol.x(t)))
    maxV = Math.max(maxV, Math.abs(sol.v(t)))
  }
  return {
    D: discriminant(m, b, k),
    kase,
    roots,
    p,
    omega0: Math.sqrt(k / m),
    omegaD,
    period: omegaD === null ? null : (2 * Math.PI) / omegaD,
    spacing: omegaD === null ? null : Math.PI / omegaD,
    ratio: omegaD === null ? null : Math.exp((-2 * Math.PI * p) / omegaD),
    sol,
    zeros: zeroSolution ? [] : zerosOf(sol.form, I71_T),
    zeroSolution,
    maxX,
    maxV,
  }
}

/** Symmetric vertical half-range of the solution panel: the larger of 1.2·max|x| and 0.1. */
export const autoHalf = (maxAbs: number): number => Math.max(1.2 * maxAbs, 0.1)
