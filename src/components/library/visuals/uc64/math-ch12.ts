/** Pure maths for UC64 chapter 12 (data selection and quality). m(p, G) lives in math-ch11 (`mixedGroup`). */

// ---- f12-1: LEGO-RL funnel ----
export const LEGO_COUNTS = [36884, 22806, 21681, 2699]
export const lego = () => {
  const widths = LEGO_COUNTS.map((c) => (c / LEGO_COUNTS[0]) * 400)
  const steps = LEGO_COUNTS.slice(1).map((c, i) => c / LEGO_COUNTS[i])
  return { widths, steps, survive: LEGO_COUNTS[3] / LEGO_COUNTS[0] }
}

// ---- f12-4: Orchard Table 10 ----
export const ORCHARD_COLUMNS = ['Random', 'Diverse repo', 'Concentrated repo', 'Multi-file', 'Large diff', 'Composite']
export const ORCHARD_ROWS = [512, 1024, 2048]
export const ORCHARD: number[][] = [
  [45.8, 44.0, 47.9, 47.5, 49.5, 48.1],
  [50.3, 49.0, 51.3, 51.6, 52.2, 52.1],
  [52.8, 52.2, 53.4, 54.2, 52.9, 53.7],
]
export const BASE_MODEL = 22.0
export const rowMean = (r: number[]): number => r.reduce((t, v) => t + v, 0) / r.length
export const rowSpread = (r: number[]): number => Math.max(...r) - Math.min(...r)
export const ORCHARD_MIN = 44.0
export const ORCHARD_MAX = 54.2
/** Position 0..1 of a value on the colour ramp. */
export const ramp = (v: number): number => (v - ORCHARD_MIN) / (ORCHARD_MAX - ORCHARD_MIN)

// ---- i12-1 ----
/** Peak of m(p, G): 1 − 2^(1 − G). */
export const peakMixed = (G: number): number => 1 - 2 ** (1 - G)

// ---- i12-2: agreement and judge audit ----
export interface Agreement {
  N: number
  po: number | null
  pe: number | null
  kappa: number | null
  status: 'ok' | 'empty' | 'degenerate'
}
export function agreement(a: number, b: number, c: number, d: number): Agreement {
  const N = a + b + c + d
  if (N === 0) return { N, po: null, pe: null, kappa: null, status: 'empty' }
  const po = (a + d) / N
  const pA = (a + b) / N
  const pB = (a + c) / N
  const pe = pA * pB + (1 - pA) * (1 - pB)
  if (1 - pe < 1e-12) return { N, po, pe, kappa: null, status: 'degenerate' }
  return { N, po, pe, kappa: (po - pe) / (1 - pe), status: 'ok' }
}
export interface Audit {
  N: number
  agreement: number | null
  s: number | null
  t: number | null
  observed: number | null
  truth: number | null
  corrected: number | null
  status: 'ok' | 'empty' | 'needsBoth' | 'noBetterThanChance'
}
export function judgeAudit(tp: number, fn: number, fp: number, tn: number): Audit {
  const N = tp + fn + fp + tn
  if (N === 0) return { N, agreement: null, s: null, t: null, observed: null, truth: null, corrected: null, status: 'empty' }
  const base = { N, agreement: (tp + tn) / N, observed: (tp + fp) / N, truth: (tp + fn) / N }
  if (tp + fn === 0 || tn + fp === 0) return { ...base, s: tp + fn === 0 ? null : tp / (tp + fn), t: tn + fp === 0 ? null : tn / (tn + fp), corrected: null, status: 'needsBoth' }
  const s = tp / (tp + fn)
  const t = tn / (tn + fp)
  if (s + t - 1 <= 1e-9) return { ...base, s, t, corrected: null, status: 'noBetterThanChance' }
  return { ...base, s, t, corrected: (base.observed + t - 1) / (s + t - 1), status: 'ok' }
}
