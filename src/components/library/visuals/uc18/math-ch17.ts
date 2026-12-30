/** UC18 chapter 17 — economic growth and the Solow model: pure maths for f17-1 … f17-4, i17-1, i17-2 (parity in __tests__/uc18-ch17-math.test.ts). */

export interface Solow {
  alpha: number
  s: number
  delta: number
  g: number
}
export const SOLOW_BASE: Solow = { alpha: 0.5, s: 0.2, delta: 0.08, g: 0.02 }

export const output = (p: Solow, k: number): number => k ** p.alpha
/** Investment per worker s k^α. */
export const investment = (p: Solow, k: number): number => p.s * k ** p.alpha
/** Required investment (δ + g) k. */
export const required = (p: Solow, k: number): number => (p.delta + p.g) * k
/** k* = (s/(δ + g))^(1/(1 − α)). */
export const kStar = (p: Solow): number => (p.s / (p.delta + p.g)) ** (1 / (1 - p.alpha))
export const yStar = (p: Solow): number => kStar(p) ** p.alpha
export const cStar = (p: Solow): number => (1 - p.s) * yStar(p)
/** Law of motion k(t+1) = [s k^α + (1 − δ) k]/(1 + g). */
export const nextK = (p: Solow, k: number): number => (p.s * k ** p.alpha + (1 - p.delta) * k) / (1 + p.g)
/** k(0) … k(T). */
export function kPath(p: Solow, k0: number, T: number): number[] {
  const out = [k0]
  for (let t = 0; t < T; t++) out.push(nextK(p, out[t]))
  return out
}
/** Growth rate of output per worker between t and t+1 when capital is k: y(t+1)/y(t) − 1. */
export const yGrowth = (p: Solow, k: number): number => (nextK(p, k) / k) ** p.alpha - 1

export const AT_STEADY_TOL = 0.0005
export const GAP_LIMIT = 2000
/** Periods until |k − k*| ≤ 10 % of the initial gap; 0 when already at k*; null when it takes more than `limit`. */
export function periodsToCloseGap(p: Solow, k0: number, share = 0.9, limit = GAP_LIMIT): number | null {
  const ks = kStar(p)
  const gap0 = Math.abs(k0 - ks)
  if (gap0 <= AT_STEADY_TOL) return 0
  let k = k0
  for (let t = 1; t <= limit; t++) {
    k = nextK(p, k)
    if (Math.abs(k - ks) <= (1 - share) * gap0) return t
  }
  return null
}

/* ───────── f17-4, i17-2: steady-state consumption and the saving-rate switch ───────── */

/** c*(s) = (1 − s)(s/(δ + g))^(α/(1 − α)). */
export const cStarOfS = (alpha: number, delta: number, g: number, s: number): number => (1 - s) * (s / (delta + g)) ** (alpha / (1 - alpha))
export const GOLDEN_CASES = [
  { alpha: 1 / 3, dg: 0.09, label: 'α = 1/3' },
  { alpha: 1 / 2, dg: 0.1, label: 'α = 1/2' },
  { alpha: 2 / 3, dg: 0.1, label: 'α = 2/3' },
] as const

export interface Switch {
  sOld: number
  sNew: number
  alpha: number
  delta: number
  g: number
}
export const SWITCH_BASE: Switch = { sOld: 0.2, sNew: 0.5, alpha: 0.5, delta: 0.08, g: 0.02 }
export const SWITCH_T = 60
export const SWITCH_PRE = 5

export interface SwitchResult {
  /** k(0) … k(T) after the switch. */
  k: number[]
  /** c(0) … c(T) = (1 − s_new) k(t)^α. */
  c: number[]
  cOld: number
  cNew: number
  c0: number
  minC: number
  /** First t in 0..T with c(t) above the old level (null: none within the horizon). */
  first: number | null
  /** 'never' when c*(new) ≤ c*(old); otherwise by `first`. */
  firstKind: 'never' | 'from0' | 'at' | 'later'
  same: boolean
}
export function solveSwitch(p: Switch): SwitchResult {
  const base: Solow = { alpha: p.alpha, s: p.sNew, delta: p.delta, g: p.g }
  const k0 = kStar({ ...base, s: p.sOld })
  const k = kPath(base, k0, SWITCH_T)
  const c = k.map((v) => (1 - p.sNew) * v ** p.alpha)
  const cOld = cStarOfS(p.alpha, p.delta, p.g, p.sOld)
  const cNew = cStarOfS(p.alpha, p.delta, p.g, p.sNew)
  const idx = c.findIndex((v) => v > cOld + 1e-12)
  const first = idx < 0 ? null : idx
  const firstKind: SwitchResult['firstKind'] = cNew <= cOld + 1e-12 ? 'never' : first === 0 ? 'from0' : first === null ? 'later' : 'at'
  return { k, c, cOld, cNew, c0: c[0], minC: Math.min(...c), first, firstKind, same: p.sOld === p.sNew }
}
