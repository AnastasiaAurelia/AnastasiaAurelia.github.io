/**
 * UC06 chapter 9 — differentiation, MVT, Taylor: pure maths for f9-1 … f9-4, i9-1 (MVT explorer) and i9-2 (Taylor
 * polynomial vs Lagrange bound). Unit-tested against the chapter's reference numbers.
 */

/* ───────────── f9-1 ───────────── */

/** Slope of the secant of x² through (1, 1) and (x, x²): x + 1. */
export const secantSlope91 = (x: number): number => x + 1
export const F91 = { xs: [2, 1.5, 1.2], slopes: [3, 2.5, 2.2], tangent: 2 }

/* ───────────── f9-2 ───────────── */

export type Kind92 = 'A' | 'B' | 'C'

/** A(x) = |x|, B(x) = x sin(1/x), C(x) = x² sin(1/x), all 0 at x = 0. */
export function g92(kind: Kind92, x: number): number {
  if (x === 0) return 0
  if (kind === 'A') return Math.abs(x)
  return kind === 'B' ? x * Math.sin(1 / x) : x * x * Math.sin(1 / x)
}

/**
 * Samples of A, B or C on [−half, half]: 40 001 uniform points plus every extremum x = ±2/((2k + 1)π) (k ≤ 10⁵) inside the
 * window and outside |x| < cut (the part inside |x| < cut is drawn as the envelope band instead). Sorted by x.
 */
export function samples92(kind: Kind92, half: number, cut: number): { xs: Float64Array; ys: Float64Array } {
  const N = 40000
  const extra: number[] = []
  if (kind !== 'A') {
    for (let k = 0; k <= 100000; k++) {
      const x = 2 / ((2 * k + 1) * Math.PI)
      if (x > half) continue
      if (x < cut) break
      extra.push(x, -x)
    }
  }
  const xs = new Float64Array(N + 1 + extra.length)
  for (let i = 0; i <= N; i++) xs[i] = -half + (2 * half * i) / N
  xs.set(extra, N + 1)
  xs.sort()
  const ys = new Float64Array(xs.length)
  for (let i = 0; i < xs.length; i++) ys[i] = g92(kind, xs[i])
  return { xs, ys }
}

export const READOUT92: Record<Kind92, string> = {
  A: 'secant slopes at 0: ±1 (no limit)',
  B: 'secant slopes at 0: sin(1/x), between −1 and 1 (no limit)',
  C: 'secant slopes at 0: x sin(1/x) → 0',
}

/* ───────────── f9-3 ───────────── */

/** S_N(x) = Σ_{k=0}^{N} cos(160ᵏ x)/4ᵏ. */
export function weier93(N: number, x: number): number {
  let s = 0
  for (let k = 0; k <= N; k++) s += Math.cos(160 ** k * x) / 4 ** k
  return s
}

export function weierSamples(N: number, a: number, b: number, count: number): { xs: Float64Array; ys: Float64Array } {
  const xs = new Float64Array(count + 1)
  const ys = new Float64Array(count + 1)
  for (let i = 0; i <= count; i++) {
    xs[i] = a + ((b - a) * i) / count
    ys[i] = weier93(N, xs[i])
  }
  return { xs, ys }
}

/** Table rows k = 0, 1, 2: [k, amplitude 4^−k, period 2π/160^k, steepest slope 40^k]. */
export const WEIER_ROWS: [number, number, number, number][] = [0, 1, 2].map((k) => [k, 4 ** -k, (2 * Math.PI) / 160 ** k, 40 ** k])

/* ───────────── f9-4 ───────────── */

export const F94 = {
  c: 2 / Math.sqrt(3),
  gc: -16 / (3 * Math.sqrt(3)),
  /** Chord slope of x³ on [0, 2]. */
  m: 4,
}
export const g94 = (x: number): number => x ** 3 - 4 * x

/* ───────────── i9-1 ───────────── */

export type Fn91 = 'A' | 'B' | 'C' | 'D' | 'E'

export interface Def91 {
  id: Fn91
  label: string
  f: (x: number) => number
  df: (x: number) => number
  aDefault: number
  bDefault: number
  aMin: number
  /** x ≥ 0 only. */
  nonneg?: boolean
}

export const DEFS91: Def91[] = [
  { id: 'A', label: 'f(x) = x³', f: (x) => x ** 3, df: (x) => 3 * x * x, aDefault: 0, bDefault: 2, aMin: -3 },
  { id: 'B', label: 'f(x) = x³ − x', f: (x) => x ** 3 - x, df: (x) => 3 * x * x - 1, aDefault: -2, bDefault: 2, aMin: -3 },
  { id: 'C', label: 'f(x) = √x on [0, ∞)', f: (x) => Math.sqrt(Math.max(0, x)), df: (x) => (x > 0 ? 1 / (2 * Math.sqrt(x)) : Number.NaN), aDefault: 1, bDefault: 4, aMin: 0, nonneg: true },
  { id: 'D', label: 'f(x) = sin x', f: Math.sin, df: Math.cos, aDefault: 0, bDefault: 3.1416, aMin: -3 },
  { id: 'E', label: 'f(x) = |x|', f: Math.abs, df: (x) => (x > 0 ? 1 : x < 0 ? -1 : Number.NaN), aDefault: -1, bDefault: 2, aMin: -3 },
]
export const def91 = (id: Fn91): Def91 => DEFS91.find((d) => d.id === id)!

export const GAP91 = 0.05
export const B_RANGE91: [number, number] = [-3, 6]

export interface Cand91 {
  c: number
  d: number
}

export interface Result91 {
  m: number
  /** Valid points c ∈ (a, b) with f′(c) = m (empty for kind "none"/"all"). */
  cs: Cand91[]
  total: number
  kind: 'list' | 'none' | 'all'
  /** Representative tangent points for (E) when every c works. */
  reps: number[]
}

/** Chord slope (f(b) − f(a))/(b − a). */
export const chordSlope91 = (id: Fn91, a: number, b: number): number => {
  const f = def91(id).f
  return (f(b) - f(a)) / (b - a)
}

/** Candidates from the closed forms, restricted to a < c < b (strict). */
export function solve91(id: Fn91, a: number, b: number): Result91 {
  const d = def91(id)
  const m = chordSlope91(id, a, b)
  const tol = 1e-9
  const inside = (c: number) => c > a + tol && c < b - tol
  let raw: number[] = []
  switch (id) {
    case 'A':
      raw = [Math.sqrt(Math.max(0, m) / 3), -Math.sqrt(Math.max(0, m) / 3)]
      break
    case 'B':
      raw = [Math.sqrt(Math.max(0, m + 1) / 3), -Math.sqrt(Math.max(0, m + 1) / 3)]
      break
    case 'C':
      raw = [((Math.sqrt(a) + Math.sqrt(b)) / 2) ** 2]
      break
    case 'D': {
      const mm = Math.min(1, Math.max(-1, m))
      const base = Math.acos(mm)
      for (const s of [1, -1]) {
        const b0 = s * base
        for (let k = Math.floor((a - b0) / (2 * Math.PI)) - 1; k <= Math.ceil((b - b0) / (2 * Math.PI)) + 1; k++) raw.push(b0 + 2 * Math.PI * k)
      }
      break
    }
    default: {
      if (a < 0 && b > 0) return { m, cs: [], total: 0, kind: 'none', reps: [] }
      return { m, cs: [], total: 0, kind: 'all', reps: [a + (b - a) / 4, (a + b) / 2, a + (3 * (b - a)) / 4] }
    }
  }
  const sorted = raw.filter(inside).sort((p, q) => p - q)
  const uniq: number[] = []
  for (const c of sorted) if (uniq.length === 0 || Math.abs(c - uniq[uniq.length - 1]) > 1e-9) uniq.push(c)
  const cs = uniq.map((c) => ({ c, d: d.df(c) }))
  return { m, cs, total: cs.length, kind: 'list', reps: [] }
}

/** Distance to the chord g(x) = f(x) − f(b) + m(b − x). */
export const g91 = (id: Fn91, a: number, b: number, x: number): number => {
  const f = def91(id).f
  return f(x) - f(b) + chordSlope91(id, a, b) * (b - x)
}

/** Keep b ≥ a + 0.05 by pushing the other handle (within the slider ranges). */
export function constrain91(id: Fn91, a: number, b: number, moved: 'a' | 'b'): [number, number] {
  const aMin = def91(id).aMin
  let na = a
  let nb = b
  if (moved === 'a') {
    na = Math.min(3, Math.max(aMin, na))
    if (nb < na + GAP91) nb = na + GAP91
  } else {
    nb = Math.min(B_RANGE91[1], Math.max(B_RANGE91[0], nb))
    if (na > nb - GAP91) na = nb - GAP91
    if (na < aMin) {
      na = aMin
      nb = na + GAP91
    }
  }
  const r = (v: number) => Number(v.toFixed(6))
  return [r(na), r(nb)]
}

/* ───────────── i9-2 ───────────── */

export type Fn92 = 'A' | 'B' | 'C' | 'D'

export interface Def92 {
  id: Fn92
  label: string
  f: (x: number) => number
  x0: number
  xRange: [number, number]
  xDefault: number
  win: { x: [number, number]; y: [number, number] }
}

export const DEFS92: Def92[] = [
  { id: 'A', label: 'sin x at x₀ = 0', f: Math.sin, x0: 0, xRange: [-6.28, 6.28], xDefault: 0.5, win: { x: [-2 * Math.PI, 2 * Math.PI], y: [-3, 3] } },
  { id: 'B', label: 'cos x at x₀ = 0', f: Math.cos, x0: 0, xRange: [-6.28, 6.28], xDefault: 0.5, win: { x: [-2 * Math.PI, 2 * Math.PI], y: [-3, 3] } },
  { id: 'C', label: '√x at x₀ = 4', f: Math.sqrt, x0: 4, xRange: [0.1, 9], xDefault: 4.2, win: { x: [0.05, 10], y: [-1, 5] } },
  { id: 'D', label: '1/(1 − x) at x₀ = 0', f: (x) => 1 / (1 - x), x0: 0, xRange: [-1.9, 0.95], xDefault: 0.5, win: { x: [-1.9, 0.95], y: [-2, 10] } },
]
export const def92 = (id: Fn92): Def92 => DEFS92.find((d) => d.id === id)!
export const DEFAULT92 = { id: 'A' as Fn92, n: 4, showStrip: true }

export const factorial = (k: number): number => {
  let r = 1
  for (let i = 2; i <= k; i++) r *= i
  return r
}

/** c_k with f^(k)(t) = c_k t^(1/2 − k) for √t: c_0 = 1, c_k = c_(k−1)(1/2 − k + 1). */
export const sqrtCoef = (k: number): number => {
  let c = 1
  for (let i = 1; i <= k; i++) c *= 0.5 - i + 1
  return c
}

/** k-th derivative at x0 (exact table for sin/cos; closed forms for √x and 1/(1 − x)). */
export function deriv92(id: Fn92, k: number): number {
  switch (id) {
    case 'A':
      return [0, 1, 0, -1][k % 4]
    case 'B':
      return [1, 0, -1, 0][k % 4]
    case 'C':
      return sqrtCoef(k) * 4 ** (0.5 - k)
    default:
      return factorial(k)
  }
}

/** Taylor polynomial P_n(x) = Σ_{k ≤ n} f^(k)(x0)(x − x0)^k / k!. */
export function taylor92(id: Fn92, n: number, x: number): number {
  const x0 = def92(id).x0
  let s = 0
  for (let k = 0; k <= n; k++) s += (deriv92(id, k) * (x - x0) ** k) / factorial(k)
  return s
}

/** K = sup |f^(n+1)| between x0 and x (1 for sin/cos). */
export function K92(id: Fn92, n: number, x: number): number {
  const x0 = def92(id).x0
  switch (id) {
    case 'A':
    case 'B':
      return 1
    case 'C':
      return Math.abs(sqrtCoef(n + 1)) * Math.min(x, x0) ** (0.5 - (n + 1))
    default:
      return factorial(n + 1) / (1 - Math.max(x, x0)) ** (n + 2)
  }
}

/** Lagrange bound K|x − x0|^(n+1)/(n+1)!. */
export function bound92(id: Fn92, n: number, x: number): number {
  const x0 = def92(id).x0
  return (K92(id, n, x) * Math.abs(x - x0) ** (n + 1)) / factorial(n + 1)
}

export const actualError92 = (id: Fn92, n: number, x: number): number => Math.abs(def92(id).f(x) - taylor92(id, n, x))

/** For 1/(1 − x): the exact error |x|^(n+1)/|1 − x|. */
export const exactError92D = (n: number, x: number): number => Math.abs(x) ** (n + 1) / Math.abs(1 - x)

/** For sin and cos: whether the coefficient of degree n + 1 vanishes, so P_n = P_(n+1). */
export const samePoly92 = (id: Fn92, n: number): boolean => (id === 'A' || id === 'B') && deriv92(id, n + 1) === 0
