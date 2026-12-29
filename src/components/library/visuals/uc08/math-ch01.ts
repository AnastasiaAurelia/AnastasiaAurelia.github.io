/** UC08 chapter 1 — pure mathematics for f1-1 … f1-4, i1-1 and i1-2 (subgradients and the subgradient method). */
import { clipLine, type V2 } from '@/components/library/geometry'

export type { V2 }

/* ───────────────────────── f1-1 ───────────────────────── */

/** f(x) = max{−x, x/2, 2x − 3}. */
export const f11 = (x: number) => Math.max(-x, x / 2, 2 * x - 3)
export const F11_VERTICES: V2[] = [[-2, 2], [0, 0], [2, 1], [4, 5]]
/** Abscissa 15/7 where the failing line y = 0.6x meets the graph again. */
export const F11_CROSS = 15 / 7

/* ───────────────────────── f1-2 ───────────────────────── */

export const f12 = (x1: number, x2: number) => Math.abs(x1 - x2) + 0.1 * (x1 + x2)

/**
 * Part of the ray p + t·d, t ≥ 0, inside the box (two end points) or null. Used for the two branches of a V-shaped
 * level curve of f1-2, each of which is a half-line from the vertex on the crease.
 */
export function rayInBox(p: V2, d: V2, x: [number, number], y: [number, number]): [V2, V2] | null {
  const seg = clipLine(p, d, x, y)
  if (!seg) return null
  const dd = d[0] * d[0] + d[1] * d[1]
  const t = (q: V2) => ((q[0] - p[0]) * d[0] + (q[1] - p[1]) * d[1]) / dd
  const ta = Math.max(0, t(seg[0]))
  const tb = t(seg[1])
  if (!(tb > ta)) return null
  return [
    [p[0] + ta * d[0], p[1] + ta * d[1]],
    [p[0] + tb * d[0], p[1] + tb * d[1]],
  ]
}

/** Both branches of the level curve f12 = c inside [x] × [y]: vertex (5c, 5c), directions down-left. */
export function f12Level(c: number, x: [number, number], y: [number, number]): [V2, V2][] {
  const v: V2 = [5 * c, 5 * c]
  return [rayInBox(v, [-0.9, -1.1], x, y), rayInBox(v, [-1.1, -0.9], x, y)].filter((s): s is [V2, V2] => s !== null)
}

/** One-sided slopes of f12 at (5, 5) along e1, −e1, e2, −e2 and the diagonal slope along −(1, 1)/√2 per unit of (−1, −1). */
export const F12_SLOPES = { e1: 1.1, me1: 0.9, e2: 1.1, me2: 0.9, diagonalPerUnit: -0.2 }

/* ───────────────────────── f1-3 ───────────────────────── */

export const f13 = (x1: number, x2: number) => Math.abs(x1) + 2 * Math.abs(x2)
export const F13 = { x: [1, 0] as V2, g: [1, 2] as V2, alpha: 0.1 }
export const f13Step = (): V2 => [F13.x[0] - F13.alpha * F13.g[0], F13.x[1] - F13.alpha * F13.g[1]]

/* ───────────────────────── f1-4: 20-variable, 100-term piecewise-linear instance ───────────────────────── */

export const PWL_M = 100
export const PWL_N = 20
/** f⋆ from the LP minimise t s.t. Ax + b ≤ t·1 (HiGHS, verification/ch01_verify.py). */
export const PWL_FSTAR = 1.4277377247643521
export const PWL_G = 5.581005888529769
export const PWL_R = 1.934631350755288

/** Park–Miller instance of the chapter: A (100 × 20, row by row) and b (100). */
export function pwlInstance(): { A: Float64Array; b: Float64Array } {
  let s = 364
  const M = 2147483647
  const z = new Float64Array(PWL_M * PWL_N + PWL_M)
  for (let i = 0; i < z.length; i++) {
    let sum = 0
    for (let j = 0; j < 12; j++) {
      s = (16807 * s) % M
      sum += s / M
    }
    z[i] = sum - 6
  }
  return { A: z.slice(0, PWL_M * PWL_N), b: z.slice(PWL_M * PWL_N) }
}

export type PwlRule =
  | { kind: 'length'; gamma: number }
  | { kind: 'size'; fn: (k: number) => number }
  | { kind: 'polyak' }
  | { kind: 'polyak_est' }
  | { kind: 'filtered'; beta: number }
  | { kind: 'cfm' }

/** f_best^(k) − f⋆ for k = 1..K (Float64Array of length K), starting at x = 0. */
export function pwlRun(inst: { A: Float64Array; b: Float64Array }, rule: PwlRule, K = 3000): Float64Array {
  const { A, b } = inst
  const n = PWL_N
  const x = new Float64Array(n)
  const hist = new Float64Array(K)
  let fb = Infinity
  let sPrev: Float64Array | null = null
  for (let k = 1; k <= K; k++) {
    let fx = -Infinity
    let j = 0
    for (let i = 0; i < PWL_M; i++) {
      let v = b[i]
      for (let c = 0; c < n; c++) v += A[i * n + c] * x[c]
      if (v > fx) {
        fx = v
        j = i
      }
    }
    const g = A.subarray(j * n, (j + 1) * n)
    fb = Math.min(fb, fx)
    hist[k - 1] = fb - PWL_FSTAR
    let d: ArrayLike<number> = g
    const gg = dot(g, g)
    let a: number
    if (rule.kind === 'size') a = rule.fn(k)
    else if (rule.kind === 'length') a = rule.gamma / Math.sqrt(gg)
    else if (rule.kind === 'polyak') a = (fx - PWL_FSTAR) / gg
    else if (rule.kind === 'polyak_est') a = (fx - fb + 10 / (10 + k)) / gg
    else if (rule.kind === 'filtered') {
      const dd = new Float64Array(n)
      for (let c = 0; c < n; c++) dd[c] = sPrev ? (1 - rule.beta) * g[c] + rule.beta * sPrev[c] : g[c]
      d = dd
      a = (fx - PWL_FSTAR) / dot(dd, dd)
      sPrev = dd
    } else {
      const dd = new Float64Array(n)
      const beta = sPrev ? Math.max(0, (-1.5 * dot(sPrev, g)) / dot(sPrev, sPrev)) : 0
      for (let c = 0; c < n; c++) dd[c] = g[c] + (sPrev ? beta * sPrev[c] : 0)
      d = dd
      a = (fx - PWL_FSTAR) / dot(dd, dd)
      sPrev = dd
    }
    for (let c = 0; c < n; c++) x[c] -= a * d[c]
  }
  return hist
}

function dot(a: ArrayLike<number>, b: ArrayLike<number>): number {
  let s = 0
  for (let i = 0; i < a.length; i++) s += a[i] * b[i]
  return s
}

export interface PwlPanels {
  a: { label: string; gap: Float64Array }[]
  b: { label: string; gap: Float64Array }[]
  c: { label: string; gap: Float64Array }[]
}

/** All eleven runs of figure f1-4 (about 66 million multiply-adds: compute once and memoise). */
export function pwlAllRuns(K = 3000): PwlPanels {
  const inst = pwlInstance()
  const run = (rule: PwlRule) => pwlRun(inst, rule, K)
  return {
    a: [
      { label: 'γ = 0.05', gap: run({ kind: 'length', gamma: 0.05 }) },
      { label: 'γ = 0.01', gap: run({ kind: 'length', gamma: 0.01 }) },
      { label: 'γ = 0.005', gap: run({ kind: 'length', gamma: 0.005 }) },
    ],
    b: [
      { label: '0.1/√k', gap: run({ kind: 'size', fn: (k) => 0.1 / Math.sqrt(k) }) },
      { label: '1/√k', gap: run({ kind: 'size', fn: (k) => 1 / Math.sqrt(k) }) },
      { label: '1/k', gap: run({ kind: 'size', fn: (k) => 1 / k }) },
      { label: '10/k', gap: run({ kind: 'size', fn: (k) => 10 / k }) },
    ],
    c: [
      { label: 'Polyak (f⋆ known)', gap: run({ kind: 'polyak' }) },
      { label: 'Polyak (estimated, γ_k = 10/(10+k))', gap: run({ kind: 'polyak_est' }) },
      { label: 'filtered, β = 0.25', gap: run({ kind: 'filtered', beta: 0.25 }) },
      { label: 'CFM, γ = 1.5', gap: run({ kind: 'cfm' }) },
    ],
  }
}

/** Asymptotic guarantees G·γ/2 drawn in panel (a). */
export const pwlAsymptote = (gamma: number) => (PWL_G * gamma) / 2

/* ───────────────────────── i1-1: three-piece function ───────────────────────── */

export const I11_A: V2[] = [[1, 2], [-2, 1], [1, -3]]
export const I11_B = [-1, 2.5, 1.5]
export const I11_XSTAR: V2 = [1, 0.5]
export const I11_FSTAR = 1
export const I11_G = Math.sqrt(10)
export const I11_LEVELS = [1.25, 1.5, 2, 3, 4, 6, 8, 10]
export const I11_DEFAULTS = { rule: 'length' as I11Rule, alpha: 0.07, gamma: 0.1, aSqrt: 0.5, aInv: 1.0, K: 100, start: [-1.5, 3] as V2 }
export const I11_WINDOW = { x: [-3, 4] as [number, number], y: [-2, 4] as [number, number] }

export type I11Rule = 'size' | 'length' | 'sqrt' | 'inv' | 'polyak'

export const i11Pieces = (x: V2): number[] => I11_A.map((a, i) => a[0] * x[0] + a[1] * x[1] + I11_B[i])
export const i11F = (x: V2) => Math.max(...i11Pieces(x))

/** Index (0-based) of the first piece attaining the maximum and whether another piece ties within 1e-9. */
export function i11Active(x: V2): { j: number; tie: boolean; tied: number[] } {
  const v = i11Pieces(x)
  let j = 0
  for (let i = 1; i < v.length; i++) if (v[i] > v[j]) j = i
  const tied = v.map((_, i) => i).filter((i) => Math.abs(v[i] - v[j]) <= 1e-9)
  return { j, tie: tied.length > 1, tied }
}

export interface I11Run {
  xs: V2[]
  f: number[]
  fBest: number[]
  /** index (0-based) of the best iterate */
  bestIndex: number
  /** per-iteration step α_k (0 once Polyak has stopped) */
  alphas: number[]
  /** per-iteration bound of Theorem 1.4 with R = ‖x^(1) − x⋆‖ and G = √10, NaN where undefined */
  bound: number[]
  R: number
  /** Polyak stopped because f(x^(k)) = f⋆ */
  stoppedAt: number | null
}

export function i11Run(rule: I11Rule, param: number, K: number, start: V2): I11Run {
  const xs: V2[] = [[start[0], start[1]]]
  const f: number[] = []
  const fBest: number[] = []
  const alphas: number[] = []
  let x: V2 = [start[0], start[1]]
  let best = Infinity
  let bestIndex = 0
  let stoppedAt: number | null = null
  const R = Math.hypot(start[0] - I11_XSTAR[0], start[1] - I11_XSTAR[1])
  let sumA = 0
  let sumA2 = 0
  const bound: number[] = []
  for (let k = 1; k <= K; k++) {
    const { j } = i11Active(x)
    const a = I11_A[j]
    const fx = i11F(x)
    f.push(fx)
    if (fx < best) {
      best = fx
      bestIndex = k - 1
    }
    fBest.push(best)
    const na2 = a[0] * a[0] + a[1] * a[1]
    let alpha: number
    if (rule === 'size') alpha = param
    else if (rule === 'length') alpha = param / Math.sqrt(na2)
    else if (rule === 'sqrt') alpha = param / Math.sqrt(k)
    else if (rule === 'inv') alpha = param / k
    else alpha = (fx - I11_FSTAR) / na2
    if (rule === 'polyak' && fx - I11_FSTAR <= 1e-12) {
      alpha = 0
      if (stoppedAt === null) stoppedAt = k
    }
    alphas.push(alpha)
    sumA += alpha
    sumA2 += alpha * alpha
    bound.push(i11Bound(rule, param, k, R, sumA, sumA2))
    x = [x[0] - alpha * a[0], x[1] - alpha * a[1]]
    if (k < K) xs.push(x)
  }
  return { xs, f, fBest, bestIndex, alphas, bound, R, stoppedAt }
}

/** Theorem 1.4 bound after k iterations (NaN when it is undefined, e.g. Polyak with k = 0). */
export function i11Bound(rule: I11Rule, param: number, k: number, R: number, sumA: number, sumA2: number): number {
  const G = I11_G
  if (rule === 'polyak') return (R * G) / Math.sqrt(k)
  if (rule === 'size') return (R * R + G * G * k * param * param) / (2 * k * param)
  if (rule === 'length') return (R * R + param * param * k) / ((2 * param * k) / G)
  return sumA > 0 ? (R * R + G * G * sumA2) / (2 * sumA) : NaN
}

/** Creases: the three rays from x⋆ where two pieces tie and exceed the third (start, direction). */
export function i11Creases(): { from: V2; dir: V2; pieces: [number, number] }[] {
  const out: { from: V2; dir: V2; pieces: [number, number] }[] = []
  const pairs: [number, number, number][] = [[0, 1, 2], [0, 2, 1], [1, 2, 0]]
  for (const [i, j, k] of pairs) {
    const e: V2 = [I11_A[i][0] - I11_A[j][0], I11_A[i][1] - I11_A[j][1]]
    let d: V2 = [-e[1], e[0]]
    const side = (I11_A[i][0] - I11_A[k][0]) * d[0] + (I11_A[i][1] - I11_A[k][1]) * d[1]
    if (side < 0) d = [-d[0], -d[1]]
    out.push({ from: I11_XSTAR, dir: d, pieces: [i, j] })
  }
  return out
}

/* ───────────────────────── i1-2: alternating projections between a disc and a line ───────────────────────── */

export const I12_LINE_DIST = 4 / Math.sqrt(5)
export const I12_DEFAULTS = { r: 2, start: [4, 2] as V2 }
export const I12_WINDOW = { x: [-4, 6] as [number, number], y: [-3, 5] as [number, number] }
export const I12_MAX_PROJECTIONS = 200

export function projDisc(x: V2, r: number): V2 {
  const n = Math.hypot(x[0], x[1])
  return n > r ? [(r * x[0]) / n, (r * x[1]) / n] : [x[0], x[1]]
}
export function projLine(x: V2): V2 {
  const t = (x[0] + 2 * x[1] - 4) / 5
  return [x[0] - t, x[1] - 2 * t]
}
export const distDisc = (x: V2, r: number) => Math.max(0, Math.hypot(x[0], x[1]) - r)
export const distLine = (x: V2) => Math.abs(x[0] + 2 * x[1] - 4) / Math.sqrt(5)

export type I12Relation = 'intersect' | 'touch' | 'disjoint'
export function i12Relation(r: number): I12Relation {
  if (r > I12_LINE_DIST + 1e-9) return 'intersect'
  if (r < I12_LINE_DIST - 1e-9) return 'disjoint'
  return 'touch'
}

/** Chord of intersection (end points of the line inside the disc) or null when r ≤ 4/√5. */
export function i12Chord(r: number): [V2, V2] | null {
  const disc = 256 - 20 * (16 - r * r)
  if (disc <= 0) return null
  const s = Math.sqrt(disc)
  const t1 = (16 - s) / 10
  const t2 = (16 + s) / 10
  return [[4 - 2 * t1, t1], [4 - 2 * t2, t2]]
}

export interface I12State {
  /** iterate x^(k), k = index + 1 */
  x: V2
  d1: number
  d2: number
  max: number
  /** set projected onto to reach the NEXT state: 'disc' | 'line' | null when stopped */
  next: 'disc' | 'line' | null
}

/** States x^(1), x^(2), … up to 200 projections or the stopping test max distance < 1e-6 (the last state is the stop). */
export function i12Path(r: number, start: V2): I12State[] {
  const out: I12State[] = []
  let x: V2 = [start[0], start[1]]
  for (let k = 1; k <= I12_MAX_PROJECTIONS + 1; k++) {
    const d1 = distDisc(x, r)
    const d2 = distLine(x)
    const max = Math.max(d1, d2)
    const stop = max < 1e-6
    const next = stop || k === I12_MAX_PROJECTIONS + 1 ? null : d1 >= d2 ? 'disc' : 'line'
    out.push({ x, d1, d2, max, next })
    if (!next) break
    x = next === 'disc' ? projDisc(x, r) : projLine(x)
  }
  return out
}

/** Ratio of successive max distances at state index i (max_i / max_{i−1}); null if undefined. */
export function i12Ratio(path: I12State[], i: number): number | null {
  if (i < 1 || path[i - 1].max <= 0) return null
  return path[i].max / path[i - 1].max
}
