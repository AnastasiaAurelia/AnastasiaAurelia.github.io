/**
 * UC13 chapter 7 — pure mathematics for f7-1 … f7-4, i7-1 and i7-2 (dividend irrelevance, payout taxes, dividend
 * signalling, Dutch auction, Apex 1993 funding need). No React.
 */

/* ───────────── f7-1: price = PV(dividend) + PV(ex-dividend price) ───────────── */

export function priceSplit(d1: number, p1: number, r: number) {
  const pvD = d1 / (1 + r)
  const pvP = p1 / (1 + r)
  return { pvD, pvP, total: pvD + pvP }
}
export const F71 = { r: 0.12, a: { d1: 6, p1: 50 }, b: { d1: 9, p1: 47 } } as const

/* ───────────── f7-2: $100 of pre-tax income through three routes ───────────── */

export const F72_RATES = { corporate: 0.3, personal: 0.4, gains: 0.2 } as const

export interface RouteSplit {
  name: string
  kept: number
  personalTax: number
  corporateTax: number
}

/** Interest (no corporate tax), repurchase (capital-gains tax) and dividend (ordinary personal tax) on `income` of pre-tax income. */
export function payoutRoutes(income = 100, tc = 0.3, tp = 0.4, tg = 0.2): RouteSplit[] {
  const afterCorp = income * (1 - tc)
  return [
    { name: 'Interest', kept: income * (1 - tp), personalTax: income * tp, corporateTax: 0 },
    { name: 'Repurchase', kept: afterCorp * (1 - tg), personalTax: afterCorp * tg, corporateTax: income * tc },
    { name: 'Dividend', kept: afterCorp * (1 - tp), personalTax: afterCorp * tp, corporateTax: income * tc },
  ]
}

/* ───────────── f7-3: dividend signalling ───────────── */

export const goodIfBelievedGood = (d: number): number => 120 - 0.2 * d
export const badIfCopies = (d: number): number => 120 - 0.8 * d
export const BAD_IF_HONEST = 80
export const POOLED = 100
/** Cheapest separating dividend: the bad firm is indifferent, 120 − 0.8 d = 80. */
export const D_STAR = (120 - BAD_IF_HONEST) / 0.8
/** Beyond this the good firm prefers pooling: 120 − 0.2 d = 100. */
export const D_POOL = (120 - POOLED) / 0.2

/* ───────────── f7-4: Dutch auction ───────────── */

/** Cumulative shares tendered (thousands) at or below `price`: step curves of Worked example 7.12. */
export const BASE_STEPS: [number, number][] = [[25, 50], [26, 200], [27, 280]]
export const VARIATION_STEPS: [number, number][] = [[25, 50], [26, 150], [27, 230]]
export function cumulative(steps: [number, number][], price: number): number {
  let q = 0
  for (const [p, v] of steps) if (price >= p) q = v
  return q
}
/** Lowest tendered price at which cumulative supply reaches `sought` (thousands); null if never. */
export function clearingPrice(steps: [number, number][], sought: number): number | null {
  for (const [p, v] of steps) if (v >= sought) return p
  return null
}

/* ───────────── i7-1: three ways to return $100 ───────────── */

export interface PayoutInput {
  td: number
  tg: number
  w: number
}
export const PAYOUT_DEFAULT: PayoutInput = { td: 0.4, tg: 0.2, w: 0.3 }
export const PAYOUT_PERFECT: PayoutInput = { td: 0, tg: 0, w: 0 }

export type Route = 'Dividend' | 'Repurchase' | 'Retain'

export function payoutValues(p: PayoutInput) {
  const dividend = 100 * (1 - p.td)
  const repurchase = 100 * (1 - p.tg)
  const retain = 100 * (1 - p.w) * (1 - p.tg)
  const vals: Record<Route, number> = { Dividend: dividend, Repurchase: repurchase, Retain: retain }
  const order = (Object.keys(vals) as Route[]).sort((a, b) => vals[b] - vals[a])
  const max = vals[order[0]]
  const tie = max - vals[order[1]] < 0.005
  const leaders = (Object.keys(vals) as Route[]).filter((k) => max - vals[k] < 0.005)
  const wStar = 1 - (1 - p.td) / (1 - p.tg)
  const allEqual = p.td === 0 && p.tg === 0 && p.w === 0
  return { dividend, repurchase, retain, winner: tie ? ('Tie' as const) : order[0], leaders, wStar, allEqual }
}

/* ───────────── i7-2: Apex 1993 funding need ───────────── */

export const APEX = {
  sales: 3798.5,
  netIncome: 445.9,
  eps: 2.84,
  dps: 1.7,
  cash: 593.3,
  assets: 2370.3,
  payables: 883.6,
  debt: 13.9,
  netWorth: 1472.8,
} as const
export const APEX_SHARES = APEX.netIncome / APEX.eps
export const APEX_PAYOUT = APEX.dps / APEX.eps
export const APEX_FIXED_DIVIDEND = APEX.dps * APEX_SHARES

export type DividendRule = 'ratio' | 'fixed'
export interface ApexInput {
  g: number
  m: number
  c: number
  rule: DividendRule
}
export const APEX_DEFAULT: ApexInput = { g: 0.11, m: 0.07, c: 0, rule: 'ratio' }

export function apex(p: ApexInput) {
  const netIncome = p.m * APEX.sales * (1 + p.g)
  const dividends = p.rule === 'ratio' ? APEX_PAYOUT * netIncome : APEX_FIXED_DIVIDEND
  const retained = netIncome - dividends
  const netWorth = APEX.netWorth + retained
  const cash = APEX.cash * (1 + p.c)
  const otherAssets = (APEX.assets - APEX.cash) * (1 + p.g)
  const assets = cash + otherAssets
  const payables = APEX.payables * (1 + p.g)
  const debt = assets - payables - netWorth
  const need = debt - APEX.debt
  const payout = netIncome > 0 ? dividends / netIncome : NaN
  const balanced = Math.abs(assets - (payables + debt + netWorth)) < 1e-9
  return { netIncome, dividends, payout, retained, netWorth, cash, otherAssets, assets, payables, debt, need, balanced }
}
