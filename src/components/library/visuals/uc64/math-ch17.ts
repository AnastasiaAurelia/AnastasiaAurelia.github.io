/** Pure maths for UC64 chapter 17 (proactive agents). */

// ---- f17-2: odds-form Bayes update of a proposition's confidence ----
export const oddsUpdate = (conf: number, likelihoodRatio: number): number => {
  const odds = (conf / (1 - conf)) * likelihoodRatio
  return odds / (1 + odds)
}

// ---- f17-3: sliding windows over a recording ----
/** Number of (context, target) pairs: allowed t run from k+1 to T−h, i.e. T − h − k of them (never negative). */
export const windowCount = (T: number, k: number, h: number): number => Math.max(0, T - h - k)

// ---- f17-4 / i17-1: expected utility of interrupting ----
export interface Costs {
  B: number
  cFP: number
  cFN: number
}
export const euInterrupt = (P: number, { B, cFP }: Costs): number => P * B - (1 - P) * cFP
export const euQuiet = (P: number, { cFN }: Costs): number => -P * cFN
/** Threshold P* = C_FP / (B + C_FP + C_FN); null only if the denominator is 0 (B ≥ 0.1 in the interactive). */
export const pStar = ({ B, cFP, cFN }: Costs): number | null => {
  const d = B + cFP + cFN
  return d > 0 ? cFP / d : null
}
export type Decision = 'INTERRUPT' | 'STAY QUIET' | 'INDIFFERENT'
export const DECISION_TOL = 0.0005
export function decide(P: number, costs: Costs): Decision {
  const a = euInterrupt(P, costs) - euQuiet(P, costs)
  return a > DECISION_TOL ? 'INTERRUPT' : a < -DECISION_TOL ? 'STAY QUIET' : 'INDIFFERENT'
}
/** y range over P in [0,1]: both lines at both ends, always including 0, plus 10 % padding. */
export function yRange(costs: Costs): [number, number] {
  const vals = [0, euInterrupt(0, costs), euInterrupt(1, costs), euQuiet(0, costs), euQuiet(1, costs)]
  const lo = Math.min(...vals)
  const hi = Math.max(...vals)
  const pad = (hi - lo) * 0.1 || 0.1
  return [lo - (lo < 0 ? pad : 0), hi + (hi > 0 ? pad : 0)]
}

// ---- i17-2: ten scored moments ----
export const MOMENTS: { conf: number; need: boolean }[] = [
  { conf: 0.95, need: true },
  { conf: 0.9, need: true },
  { conf: 0.8, need: false },
  { conf: 0.7, need: true },
  { conf: 0.6, need: true },
  { conf: 0.5, need: false },
  { conf: 0.4, need: true },
  { conf: 0.3, need: false },
  { conf: 0.2, need: true },
  { conf: 0.1, need: false },
]
export const TAU_THEORY = 2 / 7
export const COSTS_DEFAULT: Costs = { B: 1, cFP: 0.5, cFN: 0.25 }

export interface Confusion {
  flagged: number
  tp: number
  fp: number
  fn: number
  tn: number
}
/** Flag moments with confidence ≥ tau (a 1e-9 slack keeps typed values such as 0.3 equal to a 0.3 confidence). */
export function confusion(tau: number): Confusion {
  let tp = 0
  let fp = 0
  let fn = 0
  let tn = 0
  for (const m of MOMENTS) {
    const flag = m.conf >= tau - 1e-9
    if (flag && m.need) tp++
    else if (flag) fp++
    else if (m.need) fn++
    else tn++
  }
  return { flagged: tp + fp, tp, fp, fn, tn }
}
export const utility = (c: Confusion, { B, cFP, cFN }: Costs): number => B * c.tp - cFP * c.fp - cFN * c.fn
export interface Metrics {
  precision: number | null
  recall: number
  f1: number | null
}
export function metrics(c: Confusion): Metrics {
  const needs = c.tp + c.fn
  const den = 2 * c.tp + c.fp + c.fn
  return { precision: c.tp + c.fp > 0 ? c.tp / (c.tp + c.fp) : null, recall: needs > 0 ? c.tp / needs : 0, f1: den > 0 ? (2 * c.tp) / den : null }
}
/** Confusion matrix when the top m moments are flagged (m = 0..10). */
export function confusionTop(m: number): Confusion {
  let tp = 0
  let fp = 0
  let fn = 0
  let tn = 0
  MOMENTS.forEach((x, i) => {
    if (i < m) {
      if (x.need) tp++
      else fp++
    } else if (x.need) fn++
    else tn++
  })
  return { flagged: m, tp, fp, fn, tn }
}
export const utilityByTop = (costs: Costs): number[] => Array.from({ length: MOMENTS.length + 1 }, (_, m) => utility(confusionTop(m), costs))
/** Best m (first on ties) and its utility. */
export function bestTop(costs: Costs): { m: number; u: number } {
  const u = utilityByTop(costs)
  let m = 0
  for (let i = 1; i < u.length; i++) if (u[i] > u[m] + 1e-12) m = i
  return { m, u: u[m] }
}
