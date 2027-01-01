/** UC64 chapter 9 — minimum detectable gain (f9-1), Beta-Bernoulli surrogate (i9-1), GEPA Pareto selection (f9-3), GRPO advantage and clipped objective (i9-2). Pure maths, unit-tested. */
import { lgamma } from '../uc03/special'

// ---- f9-1 minimum detectable gain ----
/** Delta_min(n) = 1.96 sqrt(2 p (1 - p) / n): two independent evaluations on n examples, 5 % two-sided. */
export const minDetectableGain = (n: number, p: number): number => 1.96 * Math.sqrt((2 * p * (1 - p)) / n)
/** Smallest n whose minimum detectable gain is at most `gain` (ceiling of 1.96^2 * 2 p (1-p) / gain^2). */
export const examplesNeeded = (gain: number, p: number): number => Math.ceil((1.96 * 1.96 * 2 * p * (1 - p)) / (gain * gain) - 1e-9)
export const HEADROOM = 0.08

// ---- i9-1 Beta-Bernoulli surrogate ----
export type InstrKey = 0 | 1 | 2
export interface Minibatch {
  i: InstrKey
  d: InstrKey
  k: number
  B: number
}
export const DEFAULT_HISTORY: Minibatch[] = [
  { i: 0, d: 1, k: 4, B: 5 },
  { i: 1, d: 0, k: 2, B: 5 },
  { i: 2, d: 1, k: 3, B: 5 },
  { i: 0, d: 2, k: 3, B: 5 },
]
export interface Belief {
  a: number
  b: number
}
export interface Beliefs {
  I: Belief[]
  D: Belief[]
}
/** Beliefs are Beta(1, 1) plus the successes and failures of every recorded minibatch for that instruction / demo set. */
export function beliefsFrom(history: Minibatch[]): Beliefs {
  const I: Belief[] = [0, 1, 2].map(() => ({ a: 1, b: 1 }))
  const D: Belief[] = [0, 1, 2].map(() => ({ a: 1, b: 1 }))
  for (const h of history) {
    I[h.i] = { a: I[h.i].a + h.k, b: I[h.i].b + h.B - h.k }
    D[h.d] = { a: D[h.d].a + h.k, b: D[h.d].b + h.B - h.k }
  }
  return { I, D }
}
export const betaMean = (x: Belief): number => x.a / (x.a + x.b)
export const betaSd = (x: Belief): number => Math.sqrt((x.a * x.b) / ((x.a + x.b) ** 2 * (x.a + x.b + 1)))
/** Density q^(a-1) (1-q)^(b-1) / B(a, b); finite at the end points when a = 1 or b = 1. */
export function betaPdf(x: Belief, q: number): number {
  const { a, b } = x
  const la = a === 1 ? 0 : (a - 1) * Math.log(q)
  const lb = b === 1 ? 0 : (b - 1) * Math.log1p(-q)
  if (q <= 0 && a > 1) return 0
  if (q >= 1 && b > 1) return 0
  if (q <= 0 && a < 1) return Infinity
  if (q >= 1 && b < 1) return Infinity
  return Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + la + lb)
}
export const GRID = 201
export const qGrid = (): number[] => Array.from({ length: GRID }, (_, i) => i / (GRID - 1))
export const curve = (x: Belief): [number, number][] => qGrid().map((q) => [q, betaPdf(x, q)])
/** y-axis maximum: the largest density shown, rounded up to the next 0.5. */
export function densityCeiling(beliefs: Belief[]): number {
  let m = 0
  for (const b of beliefs) for (const q of qGrid()) m = Math.max(m, betaPdf(b, q))
  return Math.max(0.5, Math.ceil(m * 2 - 1e-9) / 2)
}
/** Total examples recorded (sum of B). */
export const totalExamples = (history: Minibatch[]): number => history.reduce((t, h) => t + h.B, 0)
/** Largest a + b over the beliefs an update of (i, d) would change. */
export const wouldExceedLimit = (beliefs: Beliefs, i: number, d: number, B: number, limit = 1000): boolean =>
  beliefs.I[i].a + beliefs.I[i].b + B > limit || beliefs.D[d].a + beliefs.D[d].b + B > limit
/** Index of the largest mean (ties to the lower index) and whether the top two means agree to 3 decimals. */
export function leader(group: Belief[]): { index: number; tie: boolean } {
  const means = group.map(betaMean)
  let index = 0
  for (let j = 1; j < means.length; j++) if (means[j] > means[index] + 1e-12) index = j
  const sorted = [...means].sort((x, y) => y - x)
  return { index, tie: sorted[0].toFixed(3) === sorted[1].toFixed(3) }
}

/** Gamma(shape >= 1, 1) by Marsaglia–Tsang from a uniform generator. */
export function gammaSample(shape: number, rand: () => number): number {
  const d = shape - 1 / 3
  const c = 1 / Math.sqrt(9 * d)
  for (;;) {
    let x: number
    let v: number
    do {
      const u1 = Math.max(rand(), 1e-12)
      const u2 = rand()
      x = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2)
      v = 1 + c * x
    } while (v <= 0)
    v = v * v * v
    const u = Math.max(rand(), 1e-12)
    if (Math.log(u) < 0.5 * x * x + d - d * v + d * Math.log(v)) return d * v
  }
}
export function betaSample(x: Belief, rand: () => number): number {
  const g1 = gammaSample(x.a, rand)
  const g2 = gammaSample(x.b, rand)
  return g1 / (g1 + g2)
}

// ---- f9-3 GEPA Pareto selection ----
export const GEPA_SCORES: number[][] = [
  [0.4, 0.4, 0.3, 0.6, 0.2],
  [0.7, 0.6, 0.3, 0.5, 0.4],
  [0.5, 0.4, 0.8, 0.6, 0.3],
  [0.6, 0.6, 0.2, 0.4, 0.4],
]
export const average = (row: number[]): number => row.reduce((t, v) => t + v, 0) / row.length
export const columnMax = (m: number[][]): number[] => m[0].map((_, j) => Math.max(...m.map((r) => r[j])))
/** Index of a candidate that is at least as good everywhere and strictly better somewhere, or null. */
export function dominatedBy(m: number[][], i: number): number | null {
  for (let k = 0; k < m.length; k++) {
    if (k === i) continue
    const ge = m[k].every((v, j) => v >= m[i][j] - 1e-12)
    const gt = m[k].some((v, j) => v > m[i][j] + 1e-12)
    if (ge && gt) return k
  }
  return null
}
/** Selection probabilities: among non-dominated candidates, proportional to the number of instances each is best on. */
export function paretoProbabilities(m: number[][]): number[] {
  const best = columnMax(m)
  const alive = m.map((_, i) => dominatedBy(m, i) === null)
  const wins = m.map((row, i) => (alive[i] ? row.filter((v, j) => Math.abs(v - best[j]) < 1e-12).length : 0))
  const total = wins.reduce((t, v) => t + v, 0)
  return wins.map((w) => (total === 0 ? 0 : w / total))
}

// ---- i9-2 GRPO ----
export type SdMode = 'population' | 'sample'
export const mean = (r: number[]): number => r.reduce((t, v) => t + v, 0) / r.length
export function stdev(r: number[], mode: SdMode): number {
  const m = mean(r)
  const ss = r.reduce((t, v) => t + (v - m) ** 2, 0)
  return Math.sqrt(ss / (mode === 'population' ? r.length : r.length - 1))
}
export const allEqual = (r: number[]): boolean => Math.max(...r) - Math.min(...r) < 1e-12
/** z-scores within the group; all zeros when the rewards are all equal (never NaN). */
export function advantages(r: number[], mode: SdMode): number[] {
  if (allEqual(r)) return r.map(() => 0)
  const m = mean(r)
  const s = stdev(r, mode)
  return r.map((v) => (v - m) / s)
}
export const clip = (x: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, x))
export interface Objective {
  unclipped: number
  clipped: number
  term: number
}
export function objective(A: number, rho: number, eps: number): Objective {
  const unclipped = rho * A
  const clipped = clip(rho, 1 - eps, 1 + eps) * A
  return { unclipped, clipped, term: Math.min(unclipped, clipped) }
}
export type GradStatus = 'all-equal' | 'zero-advantage' | 'boundary' | 'clipped' | 'flows'
export function gradientStatus(A: number, rho: number, eps: number, equalRewards: boolean): GradStatus {
  if (equalRewards) return 'all-equal'
  if (Math.abs(A) < 1e-12) return 'zero-advantage'
  if (Math.abs(rho - (1 - eps)) < 1e-9 || Math.abs(rho - (1 + eps)) < 1e-9) return 'boundary'
  const o = objective(A, rho, eps)
  const outside = rho < 1 - eps || rho > 1 + eps
  return outside && Math.abs(o.term - o.clipped) < 1e-12 && Math.abs(o.unclipped - o.clipped) > 1e-12 ? 'clipped' : 'flows'
}
/** Objective curve over rho in [0.5, 1.5] (201 points plus the two clip boundaries), each segment tagged flat or sloped. */
export function objectiveCurve(A: number, eps: number): { pts: [number, number][]; flat: boolean[] } {
  const rhos = Array.from({ length: 201 }, (_, i) => 0.5 + i / 200)
  for (const b of [1 - eps, 1 + eps]) if (!rhos.some((r) => Math.abs(r - b) < 1e-9)) rhos.push(b)
  rhos.sort((x, y) => x - y)
  const pts = rhos.map((r) => [r, objective(A, r, eps).term] as [number, number])
  const flat = pts.slice(1).map(([r0], i) => {
    const mid = (r0 + pts[i + 1][0]) / 2
    if (Math.abs(A) < 1e-12) return true
    return A > 0 ? mid > 1 + eps : mid < 1 - eps
  })
  return { pts, flat }
}

// ---- f9-5 on-policy distillation example ----
/** Per-token advantages -ln(pi_theta / pi_T) of Worked example 9.12 (token probabilities student / teacher). */
export const OPD_ADVANTAGES = [0.1823, -0.0572, -2.0794, 0.0]
export const RL_ILLUSTRATIVE = -0.5
