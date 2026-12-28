/**
 * UC05 chapter 16 — pure mathematics for f16-1 … f16-4 (egg cooling, eigenlines, spiral, defective eigenvalue),
 * i16-1 (the companion matrix of x'' + b x' + k x = 0) and i16-2 (the eigen workbench for any 2 by 2 matrix).
 */
import { fmtTrim } from '@/components/library/format'
import { defective, eig2, eigvec, fmtAny, isScalar, isZeroMatrix, TOL, type Eig, type Mat2, type Pt } from './lin2'

/* ───────────────────────── f16-1: the egg ───────────────────────── */

/** Yolk T1(t) = 78 e^{-2t} − 18 e^{-12t}, white T2(t) = 26 e^{-2t} + 54 e^{-12t} for T1' = −3T1 + 3T2, T2' = 3T1 − 11T2. */
export const F161_A: Mat2 = [[-3, 3], [3, -11]]
export const F161_U0: Pt = [60, 80]
export const yolk = (t: number): number => 78 * Math.exp(-2 * t) - 18 * Math.exp(-12 * t)
export const white = (t: number): number => 26 * Math.exp(-2 * t) + 54 * Math.exp(-12 * t)
export const slowYolk = (t: number): number => 78 * Math.exp(-2 * t)
export const slowWhite = (t: number): number => 26 * Math.exp(-2 * t)
/** T1 = T2 when e^{10 t} = 18/13. */
export const F161_CROSS_T = Math.log(18 / 13) / 10
export const F161_CROSS_VALUE = yolk(F161_CROSS_T)

/* ───────────────────────── f16-2 … f16-4 ───────────────────────── */

export const F162_A: Mat2 = [[1, 2], [3, 2]]
export const F162_STARTS: Pt[] = [[7, 3], [-7, -3], [3, 2], [-3, 2]]
export const F162_T: [number, number] = [-2, 0.55]
/** Solution of f16-2 from u0 = c1 (2,3) + c2 (1,−1): coefficients from V⁻¹ u0 with V = [[2, 1], [3, −1]]. */
export function f162Coeffs(u0: Pt): Pt {
  // V⁻¹ = (1/−5) [[−1, −1], [−3, 2]]
  return [(u0[0] + u0[1]) / 5, (3 * u0[0] - 2 * u0[1]) / 5]
}
export function f162(u0: Pt, t: number): Pt {
  const [c1, c2] = f162Coeffs(u0)
  const e4 = Math.exp(4 * t)
  const em = Math.exp(-t)
  return [c1 * e4 * 2 + c2 * em, c1 * e4 * 3 - c2 * em]
}
/** Straight-line solutions e^{4t}(2, 3) and e^{-t}(1, −1). */
export const f162Fast = (t: number): Pt => [2 * Math.exp(4 * t), 3 * Math.exp(4 * t)]
export const f162Slow = (t: number): Pt => [Math.exp(-t), -Math.exp(-t)]

export const F163_A: Mat2 = [[-1, -4], [1, -1]]
export const F163_ENV_X = Math.sqrt(40)
export const F163_ENV_Y = Math.sqrt(10)
export const f163X = (t: number): number => Math.exp(-t) * (2 * Math.cos(2 * t) - 6 * Math.sin(2 * t))
export const f163Y = (t: number): number => Math.exp(-t) * (3 * Math.cos(2 * t) + Math.sin(2 * t))

export const F164_A: Mat2 = [[3, 1], [-1, 1]]
/** e^{2t}(c1 (1, −1) + c2 (t, 1 − t)). */
export function f164(c1: number, c2: number, t: number): Pt {
  const e = Math.exp(2 * t)
  return [e * (c1 + c2 * t), e * (-c1 + c2 * (1 - t))]
}

/* ───────────────────────── i16-1: companion matrix ───────────────────────── */

export interface I161State {
  b: number
  k: number
  x0: number
  v0: number
  t: number
}
export const I161_DEFAULT: I161State = { b: 5, k: 4, x0: 1, v0: 0, t: 0 }
export const I161_T_END = 8

export interface Oscillator {
  b: number
  k: number
  tr: number
  det: number
  D: number
  kind: 'real' | 'complex' | 'repeated'
  /** Roots of r² + b r + k (real parts / imaginary part for complex). */
  r1: number
  r2: number
  alpha: number
  beta: number
  c1: number
  c2: number
  x: (t: number) => number
  v: (t: number) => number
}

export function oscillator(b: number, k: number, x0: number, v0: number): Oscillator {
  const D = b * b - 4 * k
  const base = { b, k, tr: -b, det: k, D }
  if (D > TOL) {
    const s = Math.sqrt(D)
    const r1 = (-b + s) / 2
    const r2 = (-b - s) / 2
    const c1 = (v0 - r2 * x0) / (r1 - r2)
    const c2 = (r1 * x0 - v0) / (r1 - r2)
    return { ...base, kind: 'real', r1, r2, alpha: -b / 2, beta: 0, c1, c2, x: (t) => c1 * Math.exp(r1 * t) + c2 * Math.exp(r2 * t), v: (t) => c1 * r1 * Math.exp(r1 * t) + c2 * r2 * Math.exp(r2 * t) }
  }
  if (D < -TOL) {
    const alpha = -b / 2
    const beta = Math.sqrt(-D) / 2
    const B = (v0 - alpha * x0) / beta
    return {
      ...base,
      kind: 'complex',
      r1: alpha,
      r2: alpha,
      alpha,
      beta,
      c1: x0,
      c2: B,
      x: (t) => Math.exp(alpha * t) * (x0 * Math.cos(beta * t) + B * Math.sin(beta * t)),
      v: (t) => Math.exp(alpha * t) * (alpha * (x0 * Math.cos(beta * t) + B * Math.sin(beta * t)) + beta * (-x0 * Math.sin(beta * t) + B * Math.cos(beta * t))),
    }
  }
  const r = -b / 2
  const q = v0 - r * x0
  return { ...base, kind: 'repeated', r1: r, r2: r, alpha: r, beta: 0, c1: x0, c2: q, x: (t) => (x0 + q * t) * Math.exp(r * t), v: (t) => (q + r * (x0 + q * t)) * Math.exp(r * t) }
}

/** Companion matrix C = [[0, 1], [−k, −b]]. */
export const companion = (b: number, k: number): Mat2 => [[0, 1], [-k, -b]]

/** Smallest of 1, 2, 5 × 10^n that is ≥ v (v > 0). */
export function niceCeil(v: number): number {
  if (!(v > 0) || !Number.isFinite(v)) return 1
  const mag = 10 ** Math.floor(Math.log10(v))
  return ([1, 2, 5, 10].map((m) => m * mag).find((s) => s >= v * (1 - 1e-12)) ?? 10 * mag)
}

export const I161_CAP = 1e6

/** Window of the (x, x') plane: includes the curve for t in [0, 8], at least ±2; capped at ±1e6 (`capped` then true). */
export function i161Range(o: Oscillator): { m: number; mx: number; capped: boolean } {
  let mxx = 0
  let mv = 0
  const n = 400
  for (let i = 0; i <= n; i++) {
    const t = (I161_T_END * i) / n
    const x = o.x(t)
    const v = o.v(t)
    if (Number.isFinite(x)) mxx = Math.max(mxx, Math.abs(x))
    if (Number.isFinite(v)) mv = Math.max(mv, Math.abs(v))
  }
  const big = Math.max(mxx, mv)
  const m = niceCeil(Math.max(2, big * 1.1))
  const capped = m > I161_CAP
  return { m: capped ? I161_CAP : m, mx: Math.max(mxx, 0), capped }
}

/** Right-hand plot range ±max(2, 1.1 max|x|), capped at 1e6. */
export function i161XRange(o: Oscillator): { m: number; capped: boolean } {
  let mx = 0
  for (let i = 0; i <= 400; i++) {
    const x = o.x((I161_T_END * i) / 400)
    if (Number.isFinite(x)) mx = Math.max(mx, Math.abs(x))
  }
  const m = niceCeil(Math.max(2, mx * 1.1))
  return { m: Math.min(m, I161_CAP), capped: m > I161_CAP }
}

export interface I161Info {
  ode: string
  caseText: string
  eigenText: string
  vecText: string
  notes: string[]
  lines: Pt[]
}

const sgn = (v: number, f: (x: number) => string) => (v < 0 ? `− ${f(-v)}` : `+ ${f(v)}`)
const trimNum = (v: number) => {
  const r = Number(v.toFixed(2))
  return String(Object.is(r, -0) ? 0 : r)
}

export function i161Info(o: Oscillator): I161Info {
  const ode = `x'' ${sgn(o.b, trimNum)} x' ${sgn(o.k, trimNum)} x = 0`
  const notes: string[] = []
  if (o.kind === 'repeated') notes.push('repeated eigenvalue (defective): only one eigenline')
  if (o.kind === 'complex') notes.push('no real eigenlines')
  if (Math.abs(o.k) <= TOL) notes.push('eigenvalue 0: det = 0')
  if (Math.abs(o.b) <= TOL && o.k > TOL) notes.push('undamped, pure oscillation')
  let eigenText: string
  let vecText: string
  let lines: Pt[]
  if (o.kind === 'real') {
    eigenText = `${fmtAny(o.r1)} and ${fmtAny(o.r2)}`
    vecText = `(1, ${fmtTrim(o.r1)}) and (1, ${fmtTrim(o.r2)})`
    lines = [[1, o.r1], [1, o.r2]]
  } else if (o.kind === 'repeated') {
    eigenText = `${fmtAny(o.r1)} (repeated)`
    vecText = `(1, ${fmtTrim(o.r1)})`
    lines = [[1, o.r1]]
  } else {
    eigenText = `${fmtAny(o.alpha)} ± ${fmtAny(o.beta)} i`
    vecText = 'complex: no real eigenvectors'
    lines = []
  }
  const caseText = o.kind === 'real' ? 'two distinct real eigenvalues' : o.kind === 'complex' ? 'complex eigenvalues' : 'repeated eigenvalue'
  return { ode, caseText, eigenText, vecText, notes, lines }
}

/* ───────────────────────── i16-2: the eigen workbench ───────────────────────── */

export interface I162State {
  a: number
  b: number
  c: number
  d: number
  p: number
  q: number
  t: number
  zoom: number
}
export const I162_DEFAULT: I162State = { a: 1, b: 2, c: 3, d: 2, p: 7, q: 3, t: 1.5, zoom: 10 }
export const I162_ZOOMS = [5, 10, 20, 40]
export const I162_T_START = -3
export const I162_BIG = 1e6

export interface Analysis {
  A: Mat2
  e: Eig
  u0: Pt
  caseLabel: string
  /** Display (unscaled) eigenvectors as used in the formula and their scaled copies (larger |component| = 1). */
  v1: Pt
  v2: Pt
  s1: Pt
  s2: Pt
  c1: number
  c2: number
  /** The solution u(t). */
  u: (t: number) => Pt
  formula: string
  notes: string[]
  zeroMatrix: boolean
  zeroStart: boolean
  complete: boolean
}

/** Divide by the component of largest absolute value (first on ties), so that component becomes 1. */
export function scaleVec(v: Pt): Pt {
  const i = Math.abs(v[1]) > Math.abs(v[0]) + 1e-12 ? 1 : 0
  const m = v[i]
  return Math.abs(m) <= 1e-300 ? [0, 0] : [v[0] / m, v[1] / m]
}

/** The scaled vector times the smallest k ≤ 12 that makes both entries integers (so (0.667, 1) shows as (2, 3)); else the scaled vector. */
export function niceVec(v: Pt): Pt {
  const s = scaleVec(v)
  for (let k = 1; k <= 12; k++) {
    const a = s[0] * k
    const b = s[1] * k
    if (Math.abs(a - Math.round(a)) < 1e-6 && Math.abs(b - Math.round(b)) < 1e-6) return [Math.round(a) + 0, Math.round(b) + 0]
  }
  return s
}

const f3 = (v: number) => fmtAny(v, 3)
const vt = (v: Pt) => `(${fmtTrim(v[0])}, ${fmtTrim(v[1])})`
/** Solve [x y] c = u0 for 2 by 2 matrices with columns x, y; null when singular. */
function solveCols(x: Pt, y: Pt, u0: Pt): Pt | null {
  const det = x[0] * y[1] - y[0] * x[1]
  if (Math.abs(det) < 1e-12) return null
  return [(u0[0] * y[1] - y[0] * u0[1]) / det, (x[0] * u0[1] - u0[0] * x[1]) / det]
}

export function analyze(A: Mat2, u0: Pt): Analysis {
  const e = eig2(A)
  const notes: string[] = []
  const zeroMatrix = isZeroMatrix(A)
  const zeroStart = Math.abs(u0[0]) <= TOL && Math.abs(u0[1]) <= TOL
  if (Math.abs(e.D) <= TOL) notes.push('det A = 0: an eigenvalue is 0, so constant solutions exist')
  if (zeroStart) notes.push('u = 0 for all t')
  if (zeroMatrix) notes.push('A is the zero matrix: every point is constant')
  const base = { A, e, u0, zeroMatrix, zeroStart, notes }
  if (e.kind === 'real') {
    const w1 = niceVec(eigvec(A, e.l1))
    const w2 = niceVec(eigvec(A, e.l2))
    const c = solveCols(w1, w2, u0) ?? [0, 0]
    const u = (t: number): Pt => {
      const a = c[0] * Math.exp(e.l1 * t)
      const b = c[1] * Math.exp(e.l2 * t)
      return [a * w1[0] + b * w2[0], a * w1[1] + b * w2[1]]
    }
    return {
      ...base,
      caseLabel: 'two distinct real eigenvalues',
      v1: w1,
      v2: w2,
      s1: scaleVec(w1),
      s2: scaleVec(w2),
      c1: c[0],
      c2: c[1],
      u,
      complete: false,
      formula: `u(t) = c1 e^{λ1 t} v1 + c2 e^{λ2 t} v2 = ${f3(c[0])} e^{${f3(e.l1)} t} ${vt(w1)} + ${f3(c[1])} e^{${f3(e.l2)} t} ${vt(w2)}`,
    }
  }
  if (e.kind === 'complex') {
    const al = e.re
    const be = e.im
    const [[a, b], [c, d]] = A
    // eigenvector for α + iβ: (b, λ − a) if b ≠ 0, else (λ − d, c)
    const v1: Pt = Math.abs(b) > TOL ? [b, al - a] : [al - d, c]
    const v2: Pt = Math.abs(b) > TOL ? [0, be] : [be, 0]
    const cc = solveCols(v1, v2, u0) ?? [0, 0]
    const u = (t: number): Pt => {
      const g = Math.exp(al * t)
      const co = Math.cos(be * t)
      const si = Math.sin(be * t)
      const x1: Pt = [g * (v1[0] * co - v2[0] * si), g * (v1[1] * co - v2[1] * si)]
      const x2: Pt = [g * (v1[0] * si + v2[0] * co), g * (v1[1] * si + v2[1] * co)]
      return [cc[0] * x1[0] + cc[1] * x2[0], cc[0] * x1[1] + cc[1] * x2[1]]
    }
    return {
      ...base,
      caseLabel: 'complex eigenvalues',
      v1,
      v2,
      s1: v1,
      s2: v2,
      c1: cc[0],
      c2: cc[1],
      u,
      complete: false,
      formula: `u(t) = e^{${f3(al)} t} [c1 (v1 cos ${f3(be)}t − v2 sin ${f3(be)}t) + c2 (v1 sin ${f3(be)}t + v2 cos ${f3(be)}t)], v1 = ${vt(v1)}, v2 = ${vt(v2)}, c1 = ${f3(cc[0])}, c2 = ${f3(cc[1])}`,
    }
  }
  const lam = e.l1
  if (isScalar(A)) {
    return {
      ...base,
      caseLabel: 'repeated eigenvalue: A is a multiple of the identity (complete)',
      v1: [1, 0],
      v2: [0, 1],
      s1: [1, 0],
      s2: [0, 1],
      c1: u0[0],
      c2: u0[1],
      u: (t) => [u0[0] * Math.exp(lam * t), u0[1] * Math.exp(lam * t)],
      complete: true,
      formula: `u(t) = e^{${f3(lam)} t} u0 = e^{${f3(lam)} t} ${vt(u0)}`,
    }
  }
  const { v1, w } = defective(A)
  const cc = solveCols(v1, w, u0) ?? [0, 0]
  return {
    ...base,
    caseLabel: 'repeated eigenvalue: defective (one eigenvector)',
    v1,
    v2: w,
    s1: scaleVec(v1),
    s2: w,
    c1: cc[0],
    c2: cc[1],
    u: (t) => {
      const g = Math.exp(lam * t)
      return [g * (cc[0] * v1[0] + cc[1] * (t * v1[0] + w[0])), g * (cc[0] * v1[1] + cc[1] * (t * v1[1] + w[1]))]
    },
    complete: false,
    formula: `u(t) = e^{${f3(lam)} t} (c1 v1 + c2 (t v1 + w)) = e^{${f3(lam)} t} (${f3(cc[0])} ${vt(v1)} + ${f3(cc[1])} (t ${vt(v1)} + ${vt(w)}))`,
  }
}

/** Sample the solution for t in [tFrom, tTo]; stops (flagging `big`) at the first point whose size exceeds 1e6. */
export function sampleSolution(an: Analysis, tFrom: number, tTo: number, n = 400): { pts: Pt[]; big: boolean } {
  const pts: Pt[] = []
  for (let i = 0; i <= n; i++) {
    const q = an.u(tFrom + ((tTo - tFrom) * i) / n)
    if (!Number.isFinite(q[0]) || !Number.isFinite(q[1]) || Math.max(Math.abs(q[0]), Math.abs(q[1])) > I162_BIG) return { pts, big: true }
    pts.push(q)
  }
  return { pts, big: false }
}

/** Solution value at the slider time as text: 3 decimals, 1 decimal from 1000 up, scientific from 1e6. */
export function fmtU(v: number): string {
  if (!Number.isFinite(v)) return 'not defined'
  if (Math.abs(v) >= 1e6) return fmtAny(v, 3)
  return fmtAny(v, Math.abs(v) >= 1000 ? 1 : 3)
}
