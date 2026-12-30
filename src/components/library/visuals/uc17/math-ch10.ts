/** UC17 chapter 10 — pure maths for f10-1 … f10-4, i10-1 and i10-2 (principals, agents, perks, options, slack). */

export type Pt = [number, number]

/* ───────────── perk model: v(x) = a x − x²/2, firm profit π0 − x, manager owns fraction s ───────────── */

export const PI0 = 20
export const I101_DEFAULT = { a: 3, s: 0.1 } as const

/** Manager's choice x*(s) = max(a − s, 0). */
export const perkChoice = (a: number, s: number): number => Math.max(a - s, 0)
/** Efficient perk level x_e = max(a − 1, 0). */
export const perkEfficient = (a: number): number => Math.max(a - 1, 0)
/** Joint welfare W(x) = v(x) − x = (a − 1) x − x²/2. */
export const welfare = (a: number, x: number): number => (a - 1) * x - (x * x) / 2
/** Manager's utility U(x) = s (π0 − x) + a x − x²/2. */
export const managerU = (a: number, s: number, x: number): number => s * (PI0 - x) + a * x - (x * x) / 2
/** Agency loss L = W(x_e) − W(x*). */
export const agencyLoss = (a: number, s: number): number => welfare(a, perkEfficient(a)) - welfare(a, perkChoice(a, s))

export interface PerkResult {
  x: number
  xe: number
  profit: number
  loss: number
  utility: number
  others: number
  tooWeak: boolean
  weakEfficient: boolean
  fullOwner: boolean
}

export function perkResult(a: number, s: number): PerkResult {
  const x = perkChoice(a, s)
  const xe = perkEfficient(a)
  const profit = PI0 - x
  return {
    x,
    xe,
    profit,
    loss: agencyLoss(a, s),
    utility: managerU(a, s, x),
    others: (1 - s) * profit,
    tooWeak: a < s,
    weakEfficient: a < 1,
    fullOwner: s >= 1 - 1e-12 && a >= 1,
  }
}

/** Chart window for i10-1: x from 0 to 6, vertical range at least [−10, 10], widened (multiples of the tick step) to hold both curves. */
export function i101Range(a: number, s: number): { lo: number; hi: number; step: number } {
  let lo = -10
  let hi = 10
  for (let i = 0; i <= 60; i++) {
    const x = i / 10
    for (const v of [managerU(a, s, x), welfare(a, x)]) {
      lo = Math.min(lo, v)
      hi = Math.max(hi, v)
    }
  }
  const span = hi - lo
  const step = span <= 24 ? 2 : span <= 50 ? 5 : 10
  return { lo: Math.floor(lo / step) * step, hi: Math.ceil(hi / step) * step, step }
}

/** f10-1 fixed numbers (a = 3). */
export const F101 = {
  a: 3,
  xe: 2,
  stakes: [0, 0.01, 0.5, 1] as const,
  lossPoints: [0.01, 1 - 1 / Math.SQRT2, 0.5] as const,
}
export const loss101 = (s: number): number => ((1 - s) * (1 - s)) / 2

/* ───────────── f10-2: share vs option payoff, strike 100 ───────────── */

export const STRIKE = 100
export const stockGain = (S: number): number => S - STRIKE
export const optionPayoff = (S: number): number => Math.max(S - STRIKE, 0)

/* ───────────── f10-3: CEO pay bars ───────────── */

export const F103 = {
  bars: [
    { year: 1984, value: 0.5 },
    { year: 1992, value: 1.0 },
    { year: 2002, value: 3.5 },
  ],
  split2002: 1.75,
}
/** Compound annual growth rate for `ratio` over `years`. */
export const growthRate = (ratio: number, years: number): number => ratio ** (1 / years) - 1

/* ───────────── i10-2: gamble, shareholder vs option holder ───────────── */

export const I102_DEFAULT = { p: 0.1, W: 1, L: 0.2 } as const
const HOLDING = 100

export const stockExpected = (p: number, W: number, L: number): number => HOLDING * (p * W - (1 - p) * L)
export const optionExpected = (p: number, W: number): number => HOLDING * p * W
export const threshold = (W: number, L: number): number => L / (W + L)

export type Verdict = 'accepts' | 'rejects' | 'indifferent'
export const stockVerdict = (e: number): Verdict => (e > 0.05 ? 'accepts' : e < -0.05 ? 'rejects' : 'indifferent')
export const optionVerdict = (e: number, p: number): Verdict => (e > 0 && p > 0 ? 'accepts' : 'indifferent')

/** Vertical window for the i10-2 chart: at least [−50, 100], widened to hold both lines. */
export function i102Range(W: number, L: number): { lo: number; hi: number; step: number } {
  const lo = Math.min(-50, Math.floor((-HOLDING * L) / 10) * 10)
  const hi = Math.max(100, Math.ceil((HOLDING * W) / 10) * 10)
  const span = hi - lo
  return { lo, hi, step: span <= 150 ? 10 : span <= 300 ? 25 : 50 }
}

/* ───────────── f10-4: slack and survival ───────────── */

/** Efficient firm C(q) = 9 + q²; profit with extra cost k. */
export const shortRunProfit = (k: number): number => 11.25 - k
export const longRunProfit = (k: number): number => -k
export const BREAK_EVEN_SLACK = 11.25
