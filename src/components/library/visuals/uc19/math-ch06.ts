/** UC19 chapter 6 — pure maths for f6-1 … f6-3, i6-1 and i6-2 (difference in differences, pre-trends). */
import { ols } from './math-ch03'

/* ───────── f6-1 / i6-1: the 2 × 2 table ───────── */

export interface DdInputs {
  baseline: number
  gap: number
  common: number
  differential: number
  effect: number
}
export const I61_DEFAULT: DdInputs = { baseline: 20, gap: -4, common: 1.5, differential: 0.5, effect: 2.5 }

export interface DdTable {
  C0: number
  C1: number
  T0: number
  T1: number
  controlChange: number
  treatedChange: number
  dd: number
  bias: number
  beforeAfter: number
  afterOnly: number
  /** Treated path if it had followed the control change (parallel counterfactual). */
  counterfactual: number
  /** Treated path without the policy, including the differential trend. */
  noPolicy: number
  /** Vertical axis range: min/max of every plotted level ∓ 2, widened to integers. */
  range: [number, number]
}
export function ddTable(v: DdInputs): DdTable {
  const C0 = v.baseline
  const C1 = C0 + v.common
  const T0 = C0 + v.gap
  const T1 = T0 + v.common + v.differential + v.effect
  const controlChange = C1 - C0
  const treatedChange = T1 - T0
  const dd = treatedChange - controlChange
  const counterfactual = T0 + controlChange
  const noPolicy = T0 + v.common + v.differential
  const all = [C0, C1, T0, T1, counterfactual, noPolicy]
  return {
    C0,
    C1,
    T0,
    T1,
    controlChange,
    treatedChange,
    dd,
    bias: dd - v.effect,
    beforeAfter: treatedChange,
    afterOnly: T1 - C1,
    counterfactual,
    noPolicy,
    range: [Math.floor(Math.min(...all) - 2), Math.ceil(Math.max(...all) + 2)],
  }
}
/** Two numbers equal to the tolerance used for "differential trend is exactly zero" (slider steps are 0.1). */
export const isZero = (v: number): boolean => Math.abs(v) < 1e-9

export const F61 = { control: [23.0, 21.5], treated: [20.0, 21.0], counterfactual: 18.5 } as const

/* ───────── f6-2: children's pretest and posttest ───────── */

export const F62_CONTROL: [number, number][] = [
  [40, 46],
  [50, 57],
  [45, 50],
]
export const F62_TREATED: [number, number][] = [
  [42, 58],
  [48, 66],
  [45, 56],
]
export const meanPair = (g: [number, number][]): [number, number] => [g.reduce((s, p) => s + p[0], 0) / g.length, g.reduce((s, p) => s + p[1], 0) / g.length]

/* ───────── f6-3 / i6-2: pre-trend, naive and adjusted DD ───────── */

export interface Series6 {
  gaps: number[]
  /** Pre-period OLS line (null with fewer than 2 pre-periods). */
  slope: number | null
  intercept: number | null
  naive: number
  adjusted: number | null
}
const avg = (v: number[]) => v.reduce((s, q) => s + q, 0) / v.length

/** Naive DD, trend-adjusted DD and pre-trend slope for a gap series g_t, t = 1..T, policy from period `P`. */
export function preTrend(gaps: number[], P: number): Series6 {
  const pre = gaps.slice(0, P - 1)
  const post = gaps.slice(P - 1)
  const naive = avg(post) - avg(pre)
  if (pre.length < 2) return { gaps, slope: null, intercept: null, naive, adjusted: null }
  const f = ols(pre.map((y, i) => ({ x: i + 1, y })))
  const a = f.alpha as number
  const b = f.beta as number
  const adjusted = avg(post.map((y, i) => y - (a + b * (P + i))))
  return { gaps, slope: b, intercept: a, naive, adjusted }
}

export const I62_T = 6
export const I62_DEFAULT = { s: 1, e: 2, P: 4 } as const
/** g_t = −10 + s (t − 1) + e 1[t ≥ P] for t = 1..6. */
export const gapSeries = (s: number, e: number, P: number): number[] => Array.from({ length: I62_T }, (_, i) => -10 + s * i + (i + 1 >= P ? e : 0))
export const i62 = (s: number, e: number, P: number): Series6 => preTrend(gapSeries(s, e, P), P)

export const F63_A = [-10, -10, -10, -7, -7]
export const F63_B = [-10, -9, -8, -7, -6]
