/**
 * UC13 chapter 3 — pure mathematics for f3-1 … f3-5, i3-1 and i3-2 (the tax pie, personal-tax regimes, debt overhang,
 * asset substitution, the quadratic trade-off model). No React.
 */

/* ───────────── f3-1: the tax pie ───────────── */

export const F31 = { x: 80, rate: 0.08, t: 0.3 }

/** Safe perpetual EBIT X, discount rate, tax rate t and perpetual debt D (interest i = rate D). */
export function taxPie(x: number, rate: number, t: number, debt: number) {
  const interest = rate * debt
  return {
    debt,
    equity: ((1 - t) * (x - interest)) / rate,
    government: (t * (x - interest)) / rate,
    pie: x / rate,
  }
}

/* ───────────── f3-2: after-tax income from $100 ───────────── */

export interface Regime {
  name: string
  detail: string
  /** Corporate tax, personal tax on interest and dividends, capital-gains tax (fractions). */
  t: number
  td: number
  te: number
}

export const REGIMES: Regime[] = [
  { name: 'Pre-Clinton', detail: 't 34%, t_d 31%, no CG tax', t: 0.34, td: 0.31, te: 0 },
  { name: 'Post-Clinton, slides', detail: 't 35%, t_d 40%, no CG tax', t: 0.35, td: 0.4, te: 0 },
  { name: 'Post-Clinton I', detail: 't 35%, t_d 39%, CG 20%', t: 0.35, td: 0.39, te: 0.2 },
  { name: 'Post-Clinton II', detail: 't 35%, t_d 39%, CG 10%', t: 0.35, td: 0.39, te: 0.1 },
]

/** After-tax dollars from $100 of operating profit: [debt, capital-gains equity, dividend equity]. */
export function afterTax(r: Regime): [number, number, number] {
  return [100 * (1 - r.td), 100 * (1 - r.t) * (1 - r.te), 100 * (1 - r.t) * (1 - r.td)]
}

/** Index of the winner of the debt (0) versus capital-gains equity (1) race. */
export const raceWinner = (r: Regime): 0 | 1 => {
  const [d, e] = afterTax(r)
  return d >= e ? 0 : 1
}

/* ───────────── i3-1: debt overhang ───────────── */

export const I31_FIXED = { good: 140, bad: 20, r: 0.1 }
export const I31_RATE = 1.1

export interface OverhangInput {
  f: number
  q: number
  i: number
  c: number
}

export const I31_DEFAULT: OverhangInput = { f: 60, q: 0.5, i: 25, c: 33 }

const claimsAt = (a: { good: number; bad: number }, f: number, q: number) => ({
  debt: ((1 - q) * Math.min(a.good, f) + q * Math.min(a.bad, f)) / I31_RATE,
  equity: ((1 - q) * Math.max(a.good - f, 0) + q * Math.max(a.bad - f, 0)) / I31_RATE,
})

/** Shareholders' NPV E1 - I - E0 for face value f (used for the curve and the largest-acceptable-F search). */
export function shareholderNpv(f: number, q: number, i: number, c: number): number {
  const before = claimsAt({ good: I31_FIXED.good, bad: I31_FIXED.bad }, f, q)
  const after = claimsAt({ good: I31_FIXED.good + c, bad: I31_FIXED.bad + c }, f, q)
  return after.equity - i - before.equity
}

export type OverhangDecision = 'accept' | 'overhang' | 'efficient-reject' | 'indifferent'

export interface Overhang {
  npv: number
  shareholders: number
  creditors: number
  /** Creditors' gain over the project's PV payoff; null when C = 0. */
  tax: number | null
  /** Largest face value in 0…200 (step 0.25) at which shareholders still accept; null = none. */
  maxF: number | null
  decision: OverhangDecision
  d0: number
  e0: number
  d1: number
  e1: number
  table: { project: 'No' | 'Yes'; state: 'Good' | 'Bad'; assets: number; creditors: number; shareholders: number }[]
}

export const round2 = (v: number): number => Math.round((v + Math.sign(v) * 1e-9) * 100) / 100

export function overhang(inp: OverhangInput): Overhang {
  const { f, q, i, c } = inp
  const before = claimsAt(I31_FIXED, f, q)
  const after = claimsAt({ good: I31_FIXED.good + c, bad: I31_FIXED.bad + c }, f, q)
  const npv = -i + c / I31_RATE
  const shareholders = after.equity - i - before.equity
  const creditors = after.debt - before.debt
  let maxF: number | null = null
  for (let k = 800; k >= 0; k--) {
    if (shareholderNpv(k * 0.25, q, i, c) >= -1e-9) {
      maxF = k * 0.25
      break
    }
  }
  let decision: OverhangDecision
  if (round2(npv) <= 0) decision = 'efficient-reject'
  else if (Math.abs(round2(shareholders)) === 0) decision = 'indifferent'
  else if (shareholders > 0) decision = 'accept'
  else decision = 'overhang'
  const row = (project: 'No' | 'Yes', state: 'Good' | 'Bad') => {
    const add = project === 'Yes' ? c : 0
    const assets = (state === 'Good' ? I31_FIXED.good : I31_FIXED.bad) + add
    return { project, state, assets, creditors: Math.min(assets, f), shareholders: Math.max(assets - f, 0) }
  }
  return {
    npv,
    shareholders,
    creditors,
    tax: c > 0 ? creditors / (c / I31_RATE) : null,
    maxF,
    decision,
    d0: before.debt,
    e0: before.equity,
    d1: after.debt,
    e1: after.equity,
    table: [row('No', 'Good'), row('No', 'Bad'), row('Yes', 'Good'), row('Yes', 'Bad')],
  }
}

/* ───────────── f3-3: asset substitution ───────────── */

export const F33 = { face: 75, certain: 100, low: 60, high: 165, pHigh: 1 / 3 }

/** Value of the chord of a payoff function between two outcomes, at the expected firm value. */
export function chordValue(f: (v: number) => number, lo: number, hi: number, at: number): number {
  return f(lo) + ((f(hi) - f(lo)) * (at - lo)) / (hi - lo)
}

/* ───────────── f3-4, f3-5, i3-2: the quadratic trade-off model ───────────── */

export const VU = 1000
export interface TradeoffInput {
  t: number
  c: number
  lbar: number
}
export const I32_DEFAULT: TradeoffInput = { t: 0.35, c: 0.4, lbar: 0.8 }

/** V_L(D) = V_U + tD - c V_U (D / (Lbar V_U))^2. */
export const valueL = (d: number, p: TradeoffInput): number => VU + p.t * d - VU * p.c * (d / (VU * p.lbar)) ** 2

/** Marginal expected distress cost 2cD / (Lbar^2 V_U). */
export const marginalCost = (d: number, p: TradeoffInput): number => (2 * p.c * d) / (p.lbar ** 2 * VU)

export interface Tradeoff {
  /** True when an interior optimum exists (t Lbar <= 2c and t > 0). */
  hasOptimum: boolean
  noTax: boolean
  dStar: number
  lStar: number
  shield: number
  distress: number
  vStar: number
  /** Probability of distress at the optimum, fraction. */
  prob: number
  ratio: number
}

export function tradeoff(p: TradeoffInput): Tradeoff {
  if (p.t === 0) return { hasOptimum: false, noTax: true, dStar: 0, lStar: 0, shield: 0, distress: 0, vStar: VU, prob: 0, ratio: 0 }
  if (p.t * p.lbar > 2 * p.c + 1e-12) return { hasOptimum: false, noTax: false, dStar: NaN, lStar: NaN, shield: NaN, distress: NaN, vStar: NaN, prob: NaN, ratio: NaN }
  const lStar = (p.t * p.lbar ** 2) / (2 * p.c)
  const dStar = VU * lStar
  const shield = p.t * dStar
  const prob = (lStar / p.lbar) ** 2
  const distress = VU * p.c * prob
  const vStar = VU + shield - distress
  return { hasOptimum: true, noTax: false, dStar, lStar, shield, distress, vStar, prob, ratio: dStar / vStar }
}

/** Round half up (away from the 1-ulp dust of binary arithmetic), for displayed values. */
export const roundHalfUp = (v: number, digits: number): number => {
  const k = 10 ** digits
  return Math.sign(v) * Math.round(Math.abs(v) * k + 1e-7) / k
}

/** f3-5: the four-slice pie at the optimum of the default model. */
export function fourSlicePie(p: TradeoffInput = I32_DEFAULT) {
  const o = tradeoff(p)
  const pretax = VU / (1 - p.t)
  /** The government keeps t of the pre-tax pie, less the tax shield. */
  const government = pretax * p.t - o.shield
  return { pretax, debt: o.dStar, equity: o.vStar - o.dStar, destroyed: o.distress, government }
}
