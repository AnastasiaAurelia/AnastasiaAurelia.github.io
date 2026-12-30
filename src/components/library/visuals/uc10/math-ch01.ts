/**
 * UC10 chapter 1 — pure mathematics for f1-1 … f1-4, i1-1 and i1-2 (feedback with and without a delay,
 * the tug-of-war between two goal-seeking actors).
 */

/** Gap recurrence e_{t+1} = e_t − k e_{t−d} with e_{−d} = … = e_0 = E0. Stops once |e| exceeds `limit`. */
export interface GapRun {
  /** e_0 … e_last (the run stops at the first step whose |e| exceeds the limit, that step included). */
  e: number[]
  /** First step N with |e_N| > limit, or null. */
  divergedAt: number | null
}

export const DIVERGE_LIMIT = 1000

export function gapSeries(k: number, d: number, E0: number, steps: number, limit = DIVERGE_LIMIT): GapRun {
  const e: number[] = [E0]
  for (let t = 0; t < steps; t++) {
    const lag = t - d >= 0 ? e[t - d] : E0
    const next = e[t] - k * lag
    e.push(next)
    if (!(Math.abs(next) <= limit)) return { e, divergedAt: t + 1 }
  }
  return { e, divergedAt: null }
}

/** Four series of f1-2 as (k, d). */
export const F12_SERIES: { k: number; d: number }[] = [
  { k: 0.5, d: 0 },
  { k: 0.2, d: 1 },
  { k: 0.5, d: 1 },
  { k: 1.2, d: 1 },
]

export interface DelayReadouts {
  /** max(0, −min e) */
  overshoot: number
  overshootPct: number
  /** First step after which |e| stays below 5 % of E0 until the last step computed, or null. */
  settle: number | null
  /** Sign changes among the non-zero values (zeros are skipped). */
  signChanges: number
  /** d = 1 and k > 1/4: period in steps (360/θ), else null. */
  period: number | null
  /** d = 1 and k > 1/4: sqrt k, else null. */
  factor: number | null
  /** 'real' when d = 1 and k ≤ 1/4; 'complex' when d = 1 and k > 1/4; 'none' for d = 0; 'other' for d ≥ 2. */
  kind: 'none' | 'real' | 'complex' | 'other'
}

export function delayReadouts(k: number, d: number, E0: number, run: GapRun): DelayReadouts {
  const e = run.e
  const overshoot = Math.max(0, -Math.min(...e))
  let settle: number | null = null
  for (let t = e.length - 1; t >= 0; t--) {
    if (Math.abs(e[t]) < 0.05 * E0) settle = t
    else break
  }
  if (run.divergedAt !== null) settle = null
  let signChanges = 0
  let prev = 0
  for (const v of e) {
    const s = Math.sign(v)
    if (s === 0) continue
    if (prev !== 0 && s !== prev) signChanges++
    prev = s
  }
  let period: number | null = null
  let factor: number | null = null
  let kind: DelayReadouts['kind'] = d === 0 ? 'none' : d === 1 ? (k > 0.25 ? 'complex' : 'real') : 'other'
  if (d === 1 && k > 0.25) {
    const theta = (Math.acos(1 / (2 * Math.sqrt(k))) * 180) / Math.PI
    period = 360 / theta
    factor = Math.sqrt(k)
  }
  if (d === 0) kind = 'none'
  return { overshoot, overshootPct: E0 > 0 ? (100 * overshoot) / E0 : 0, settle, signChanges, period, factor, kind }
}

export const I11_DEFAULT = { k: 0.5, d: 1, E0: 10, envelope: false }

/** Symmetric vertical half-range for i1-1: at least 12, otherwise the data maximum rounded up to a multiple of 4. */
export function halfRange(e: number[]): number {
  const m = Math.max(...e.map((v) => Math.abs(v)))
  return Math.max(12, Math.ceil(m / 4) * 4)
}

/** Equilibrium of the tug of war x* = (k_A g_A + k_B g_B)/(k_A + k_B); null when nobody pushes. */
export function tugEquilibrium(kA: number, kB: number, gA: number, gB: number): number | null {
  const K = kA + kB
  return K > 0 ? (kA * gA + kB * gB) / K : null
}

/** f1-3 curve with fixed goals 80 and 20. */
export const F13 = { gA: 80, gB: 20, kBs: [3, 9] as const, marks: [[1, 35], [2, 44], [3, 50]] as const, mark9: [1, 26] as const }
export const f13Curve = (kA: number, kB: number): number => (F13.gA * kA + F13.gB * kB) / (kA + kB)

export interface TugParams {
  kA: number
  kB: number
  gA: number
  gB: number
  x0: number
}
export const I12_DEFAULT: TugParams = { kA: 1, kB: 3, gA: 80, gB: 20, x0: 20 }

export interface TugResult {
  idle: boolean
  K: number
  xStar: number
  halfTime: number | null
  gapA: number
  pushA: number
  pushB: number
  /** (x* − x0)/(g_A − x0); null when g_A = x0 or nobody pushes. */
  coverage: number | null
  x: (t: number) => number
}

export function tug(p: TugParams): TugResult {
  const K = p.kA + p.kB
  if (!(K > 0)) {
    return { idle: true, K: 0, xStar: p.x0, halfTime: null, gapA: p.gA - p.x0, pushA: 0, pushB: 0, coverage: null, x: () => p.x0 }
  }
  const xStar = (p.kA * p.gA + p.kB * p.gB) / K
  return {
    idle: false,
    K,
    xStar,
    halfTime: Math.LN2 / K,
    gapA: p.gA - xStar,
    pushA: p.kA * (p.gA - xStar),
    pushB: p.kB * (p.gB - xStar),
    coverage: p.gA === p.x0 ? null : (xStar - p.x0) / (p.gA - p.x0),
    x: (t) => xStar + (p.x0 - xStar) * Math.exp(-K * t),
  }
}

/** Worked example 1.1 numbers used in the captions of f1-1. */
export const F11_NUMBERS = { openLoopFinal: 0, closedLoopSettle: 8 }
