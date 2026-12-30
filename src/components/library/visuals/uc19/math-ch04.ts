/** UC19 chapter 4 — pure maths for f4-1 … f4-4, i4-1 and i4-2 (regression anatomy, omitted variables, group controls). */
import { ols } from './math-ch03'

/* ───────── f4-1 / f4-2: the six workers of Worked example 4.1 ───────── */

export interface Worker {
  S: number
  A: number
  Y: number
}
export const F41_WORKERS: Worker[] = [
  { S: 10, A: 0, Y: 13 },
  { S: 12, A: 0, Y: 15 },
  { S: 12, A: 2, Y: 16 },
  { S: 14, A: 4, Y: 21 },
  { S: 16, A: 0, Y: 17 },
  { S: 20, A: 6, Y: 32 },
]

/** Short (Y on S), auxiliary (A on S) and partialled-out (S on A) regressions of the six workers. */
export function regressionAnatomy(w: Worker[] = F41_WORKERS) {
  const short = ols(w.map((p) => ({ x: p.S, y: p.Y })))
  const aux = ols(w.map((p) => ({ x: p.S, y: p.A })))
  const schoolOnScore = ols(w.map((p) => ({ x: p.A, y: p.S })))
  const resid = schoolOnScore.resid
  const partial = ols(w.map((p, i) => ({ x: resid[i], y: p.Y })))
  return { short, aux, schoolOnScore, resid, partial }
}

/** Long-regression line for a fixed score A: y = 2 + x + 1.5 A (Worked example 4.1). */
export const F42_LONG = { intercept: 2, rho: 1, gamma: 1.5 } as const
export const longLine = (a: number, x: number): number => F42_LONG.intercept + F42_LONG.rho * x + F42_LONG.gamma * a

/* ───────── i4-1: omitted-variable bias plane ───────── */

export const I41_DEFAULT = { delta: 0.5, gamma: 1.5, rho: 1 } as const
export const I41_DELTA_RANGE: [number, number] = [-1, 1]
export const I41_GAMMA_RANGE: [number, number] = [-3, 3]

export interface OvbResult {
  bias: number
  short: number
  sign: 'upward' | 'downward' | 'none'
  /** (short − rho)/rho, or null when rho = 0. */
  relative: number | null
}
export function ovb(rho: number, delta: number, gamma: number): OvbResult {
  const bias = gamma * delta
  const short = rho + bias
  const sign = Math.abs(bias) < 0.00005 ? 'none' : bias > 0 ? 'upward' : 'downward'
  return { bias, short, sign, relative: rho === 0 ? null : (short - rho) / rho }
}

/** Sentence generated from the signs of gamma, delta and rho (the short regression over- or understates rho). */
export function ovbSentence(rho: number, delta: number, gamma: number): string {
  const b = ovb(rho, delta, gamma)
  if (b.sign === 'none') {
    return delta === 0 || Math.abs(delta) < 0.00005 ? 'The omitted variable is unrelated to S: leaving it out does not move the coefficient.' : 'The omitted variable barely affects Y: leaving it out does not move the coefficient.'
  }
  const raises = gamma > 0 ? 'raises' : 'lowers'
  const moves = delta > 0 ? 'rises with' : 'falls with'
  const dir = b.bias > 0 ? 'overstates' : 'understates'
  if (rho === 0) return `A ${raises} Y and ${moves} S: the short coefficient is ${b.bias > 0 ? 'above' : 'below'} the true effect, 0.`
  // "overstates"/"understates" refer to the size of rho when rho > 0; for rho < 0 an upward bias shrinks its magnitude.
  if (rho > 0) return `A ${raises} Y and ${moves} S: the short regression ${dir} ρ.`
  return `A ${raises} Y and ${moves} S: the short coefficient is ${b.bias > 0 ? 'above' : 'below'} ρ (${b.bias > 0 ? 'toward zero' : 'further from zero'} here, since ρ is negative).`
}

export interface WinePreset {
  delta: number
  gamma: number
  rho: number
}
export const I41_PRESETS = {
  ability: { delta: 0.5, gamma: 1.5, rho: 1 },
  wine: { delta: -0.0027, gamma: 5.86, rho: 0.0317 },
  uncorrelated: { delta: 0, gamma: 2.5, rho: 1 },
} as const

/** True when gamma lies outside the plane's vertical range. */
export const gammaOffChart = (gamma: number): boolean => gamma < I41_GAMMA_RANGE[0] || gamma > I41_GAMMA_RANGE[1]

/** Heat-map cell fill intensity in [-1, 1] for bias b (limits ±3). */
export const biasTone = (b: number): number => Math.max(-1, Math.min(1, b / 3))

/* ───────── i4-2: control by comparing within groups ───────── */

export interface GroupIn {
  n: number
  p: number
  m1: number
  m0: number
}
export const I42_DEFAULT: [GroupIn, GroupIn] = [
  { n: 240, p: 0.75, m1: 81, m0: 80 },
  { n: 375, p: 0.2, m1: 63, m0: 60 },
]

export interface GroupOut {
  treated: number
  untreated: number
  /** m1 − m0, or null when everyone or no one in the group is treated. */
  delta: number | null
  weight: number
}
export interface GroupControl {
  groups: [GroupOut, GroupOut]
  treatedMean: number | null
  untreatedMean: number | null
  raw: number | null
  weightShares: [number, number] | null
  controlled: number | null
  /** raw − controlled, or null when either is undefined. */
  selection: number | null
}
export function groupControl(g: [GroupIn, GroupIn]): GroupControl {
  const groups = g.map((q) => {
    const treated = q.n * q.p
    const untreated = q.n * (1 - q.p)
    const comparable = q.p > 0 && q.p < 1
    return { treated, untreated, delta: comparable ? q.m1 - q.m0 : null, weight: comparable ? q.n * q.p * (1 - q.p) : 0 }
  }) as [GroupOut, GroupOut]
  const T = groups[0].treated + groups[1].treated
  const U = groups[0].untreated + groups[1].untreated
  const treatedMean = T > 0 ? (groups[0].treated * g[0].m1 + groups[1].treated * g[1].m1) / T : null
  const untreatedMean = U > 0 ? (groups[0].untreated * g[0].m0 + groups[1].untreated * g[1].m0) / U : null
  const raw = treatedMean !== null && untreatedMean !== null ? treatedMean - untreatedMean : null
  const W = groups[0].weight + groups[1].weight
  const weightShares: [number, number] | null = W > 0 ? [groups[0].weight / W, groups[1].weight / W] : null
  const controlled = W > 0 ? (groups[0].weight * (groups[0].delta ?? 0) + groups[1].weight * (groups[1].delta ?? 0)) / W : null
  return { groups, treatedMean, untreatedMean, raw, weightShares, controlled, selection: raw !== null && controlled !== null ? raw - controlled : null }
}

/* ───────── f4-3: wine discount rate under three specifications ───────── */

export interface WineRow {
  label: string
  est: number
  se: number
  df: number
  tcrit: number
  lo: number
  hi: number
}
export const F43_ROWS: WineRow[] = [
  { label: '(1) age only', est: 0.016535, se: 0.00979, df: 14, tcrit: 2.1448, lo: -0.00446, hi: 0.03753 },
  { label: '(2) + rainfall', est: 0.015882, se: 0.007598, df: 13, tcrit: 2.1604, lo: -0.00053, hi: 0.0323 },
  { label: '(3) + rainfall + temperature', est: 0.031681, se: 0.002787, df: 12, tcrit: 2.1788, lo: 0.02561, hi: 0.03775 },
]

/* ───────── f4-4: quadratic experience profile ───────── */

export const F44 = { b1: 0.048, b2: -0.0008, xMax: 44, tangentAt: 10, startAge: 18 } as const
export const profile = (x: number): number => F44.b1 * x + F44.b2 * x * x
export const profileSlope = (x: number): number => F44.b1 + 2 * F44.b2 * x
export const profilePeak = (): number => -F44.b1 / (2 * F44.b2)
export const tangentAt10 = (x: number): number => profile(F44.tangentAt) + profileSlope(F44.tangentAt) * (x - F44.tangentAt)
