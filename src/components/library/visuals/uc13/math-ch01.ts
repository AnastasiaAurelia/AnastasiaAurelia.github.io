/**
 * UC13 chapter 1 — pure mathematics for f1-1 … f1-4, i1-1 and i1-2 (common-size balance sheets, ROA map, the bank-loan
 * plug and its iteration, sustainable growth). No React; every number is checked against the chapter in the tests.
 */

/* ───────────── f1-1: common-size balance sheets ───────────── */

export interface CommonSize {
  title: string
  assets: [number, number, number]
  funding: [number, number, number]
}

/** Percent of total assets from a balance sheet's raw line items (so the printed values are derivable). */
export const pct = (items: number[], total: number): number[] => items.map((v) => (v / total) * 100)

/** Line items printed in LN01 slide 1 (P&G in millions of dollars, sector in billions), bottom to top of each bar. */
export const F11_RAW = {
  pg: { total: 32113, assets: [11358, 12626, 8129], funding: [10761, 9294, 12058] },
  sector: { total: 4404, assets: [1700, 1572, 1132], funding: [1246, 1515, 1643] },
}

type T3 = [number, number, number]

/**
 * Common-size values (percent of total assets), bottom to top. Computed from the raw items, not from the rounded
 * printed percentages, so that each bar sums to exactly 100 (P&G's printed funding side sums to 99.9).
 */
export const F11_BARS: CommonSize[] = [
  { title: 'P&G, 30 June 1999', assets: pct(F11_RAW.pg.assets, F11_RAW.pg.total) as T3, funding: pct(F11_RAW.pg.funding, F11_RAW.pg.total) as T3 },
  { title: 'Manufacturing sector, 1998 Q4', assets: pct(F11_RAW.sector.assets, F11_RAW.sector.total) as T3, funding: pct(F11_RAW.sector.funding, F11_RAW.sector.total) as T3 },
]

/** Asset growth of Apex 1989 as printed in the chapter and spec (6.7); the totals give 6.645, which rounds to 6.6. */
export const APEX_PRINTED_GROWTH = [6.7, 15.6, 12.3, 13.4]

/* ───────────── f1-2: margin versus turnover ───────────── */

export interface Industry {
  letter: string
  name: string
  /** Net profit / net sales, percent. */
  margin: number
  /** Net sales / total assets, times per year. */
  turnover: number
}

export const INDUSTRIES: Industry[] = [
  { letter: 'A', name: 'Commercial bank', margin: 14.1, turnover: 0.095 },
  { letter: 'B', name: 'Advertising agency', margin: 4.7, turnover: 0.523 },
  { letter: 'C', name: 'Electric and gas utility', margin: 11.5, turnover: 0.464 },
  { letter: 'D', name: 'Department store', margin: 2.0, turnover: 1.822 },
  { letter: 'E', name: 'Retail drug chain', margin: 3.1, turnover: 3.175 },
  { letter: 'F', name: 'Airline', margin: 1.4, turnover: 0.828 },
  { letter: 'G', name: 'Retail grocery', margin: 1.9, turnover: 2.61 },
  { letter: 'H', name: 'HMO', margin: 13.1, turnover: 2.032 },
  { letter: 'I', name: 'Meat packer', margin: 1.5, turnover: 6.473 },
  { letter: 'J', name: 'Software developer', margin: 24.7, turnover: 0.867 },
  { letter: 'K', name: 'Pharmaceutical', margin: 10.6, turnover: 0.643 },
]

/** ROA (percent) = margin (percent) x turnover. */
export const roaPct = (margin: number, turnover: number): number => margin * turnover

/** Turnover on the constant-ROA curve through margin x (percent): y = ROA / (x / 100), ROA as a fraction. */
export const isoRoaTurnover = (roaPercent: number, marginPct: number): number => roaPercent / marginPct

export const ISO_ROA = [2.5, 5, 10, 20] as const
export const ISO_X_MIN = 0.8
export const ISO_X_MAX = 28
export const ISO_Y_MAX = 7

/** Curve of constant ROA (percent) over margins ISO_X_MIN … ISO_X_MAX, cut where it rises above ISO_Y_MAX. */
export function isoRoaCurve(roaPercent: number, n = 120): [number, number][] {
  const xStart = Math.max(ISO_X_MIN, roaPercent / ISO_Y_MAX)
  return Array.from({ length: n + 1 }, (_, i) => {
    const x = xStart + ((ISO_X_MAX - xStart) * i) / n
    return [x, isoRoaTurnover(roaPercent, x)] as [number, number]
  })
}

/* ───────────── f1-3 and i1-1: the bank-loan plug ───────────── */

/** Fixed year-0 data of Marlow Supply (Worked example 1.4). */
export const MARLOW = {
  sales0: 4000,
  cash: 100,
  receivables: 0.12,
  inventories: 0.18,
  fixed: 0.3,
  accruals: 0.025,
  loan0: 700,
  equity0: 1300,
  tax: 0.3,
  /** Year-0 net income used by the lecture's sustainable-growth line. */
  ni0: 380.8,
}

export interface ForecastInput {
  /** Sales growth, payout, EBIT margin, interest rate, payables: all as fractions. */
  g: number
  d: number
  m: number
  r: number
  p: number
}

export const I11_DEFAULT: ForecastInput = { g: 0.2, d: 0.4, m: 0.15, r: 0.08, p: 0.1 }

export interface Forecast {
  s1: number
  a1: number
  sl1: number
  ebit: number
  k: number
  kr: number
  x: number
  /** Loan from the closed form (can be negative); null when 1 - kr is not positive. */
  bStar: number | null
  /** Loan actually carried (never below 0) and the surplus when the plug is negative. */
  loan: number
  surplus: number
  need: number
  ni: number
  nw1: number
  leverage: number
  gStar: number
  /** A1 + surplus - (SL1 + loan + NW1): zero by the identity. */
  check: number
  iterates: number[]
  changes: number[]
  note: 'growth-above' | null
}

/** B(n+1) = c + kr B(n), with c = X - k EBIT, from B0, n times (returns B1 … Bn). */
export function iterate(x: number, k: number, ebit: number, r: number, b0: number, n: number): number[] {
  const out: number[] = []
  let b = b0
  for (let i = 0; i < n; i++) {
    b = x - k * (ebit - r * b)
    out.push(b)
  }
  return out
}

export function forecast(inp: ForecastInput): Forecast {
  const M = MARLOW
  const s1 = M.sales0 * (1 + inp.g)
  const a1 = M.cash + (M.receivables + M.inventories + M.fixed) * s1
  const sl1 = (inp.p + M.accruals) * s1
  const ebit = inp.m * s1
  const k = (1 - inp.d) * (1 - M.tax)
  const kr = k * inp.r
  const x = a1 - sl1 - M.equity0
  const denom = 1 - kr
  const bStar = denom > 0 ? (x - k * ebit) / denom : null
  const b = bStar ?? 0
  const loan = Math.max(0, b)
  const surplus = b < 0 ? -b : 0
  const ni = (ebit - inp.r * b) * (1 - M.tax)
  const nw1 = M.equity0 + (1 - inp.d) * ni
  const iterates = iterate(x, k, ebit, inp.r, M.loan0, 4)
  const changes = iterates.map((v, i) => v - (i === 0 ? M.loan0 : iterates[i - 1]))
  const gStar = ((1 - inp.d) * M.ni0) / M.equity0
  return {
    s1,
    a1,
    sl1,
    ebit,
    k,
    kr,
    x,
    bStar,
    loan,
    surplus,
    need: b - M.loan0,
    ni,
    nw1,
    leverage: a1 / nw1,
    gStar,
    check: a1 + surplus - (sl1 + loan + nw1),
    iterates,
    changes,
    note: inp.g - gStar > 0.1 ? 'growth-above' : null,
  }
}

/** The staircase of f1-3: vertical to the line, horizontal to the diagonal, `rounds` times, ending on the line. */
export function cobweb(c: number, slope: number, b0: number, floor: number, rounds: number): [number, number][] {
  const pts: [number, number][] = [[b0, floor]]
  let b = b0
  for (let i = 0; i < rounds; i++) {
    const next = c + slope * b
    pts.push([b, next])
    if (i < rounds - 1) pts.push([next, next])
    b = next
  }
  return pts
}

/** Fixed point of B -> c + slope B. */
export const fixedPoint = (c: number, slope: number): number => c / (1 - slope)

/** f1-3 constants (Worked example 1.4): c = X - k EBIT = 1080 - 0.42 x 720, kr = 0.42 x 0.08. */
export const F13 = { c: 1080 - 0.42 * 720, slope: 0.42 * 0.08, b0: 700 }

/* ───────────── i1-2: sustainable growth ───────────── */

export interface GrowthInput {
  /** Margin (fraction), turnover, leverage, payout (fraction), planned asset growth (fraction). */
  m: number
  t: number
  lam: number
  d: number
  g: number
}

export const I12_APEX: GrowthInput = { m: 0.1174, t: 1.8171, lam: 1.5815, d: 0.6, g: 0.07 }
export const I12_MARLOW: GrowthInput = { m: 380.8 / 4000, t: 4000 / 2500, lam: 1.923, d: 0.4, g: 0.2 }

export type GrowthStatus = 'cash-cow-like' | 'close to sustainable' | 'finance-junkie-like'

export interface Growth {
  roe: number
  gStar: number
  /** g / g*, or null when g* = 0. */
  q: number | null
  status: GrowthStatus
  /** Equity shortfall (+) or surplus (-) per 100 of opening assets. */
  gap: number
  /** ln of the four factors (1 - d), m, t, lam; null entries when a factor is zero. */
  logs: (number | null)[]
}

export function growth(inp: GrowthInput): Growth {
  const roe = inp.m * inp.t * inp.lam
  const gStar = (1 - inp.d) * roe
  const q = gStar > 0 ? inp.g / gStar : null
  let status: GrowthStatus
  if (q === null) status = inp.g > 0 ? 'finance-junkie-like' : 'close to sustainable'
  else if (q < 0.75) status = 'cash-cow-like'
  else if (q <= 1.25) status = 'close to sustainable'
  else status = 'finance-junkie-like'
  const gap = ((inp.g - gStar) * 100) / inp.lam
  const ln = (v: number) => (v > 0 ? Math.log(v) : null)
  return { roe, gStar, q, status, gap, logs: [ln(1 - inp.d), ln(inp.m), ln(inp.t), ln(inp.lam)] }
}

/* ───────────── f1-4: Apex growth versus g* ───────────── */

export const APEX = {
  years: [1989, 1990, 1991, 1992],
  assets: [1510.9, 1611.3, 1862.2, 2090.7, 2370.3],
  netWorth: [991.5, 1035.3, 1178.0, 1322.0, 1472.8],
  netIncome: [306.2, 348.4, 396.0, 445.9],
  eps: [1.94, 2.21, 2.51, 2.84],
  dps: [1.15, 1.33, 1.5, 1.7],
}

/** Asset growth (percent) of 1989 … 1992 from the five year-end totals. */
export const apexAssetGrowth = (): number[] => APEX.years.map((_, i) => (APEX.assets[i + 1] / APEX.assets[i] - 1) * 100)

/** g* (percent) = (1 - DPS/EPS) x NI / opening net worth. */
export const apexGStar = (): number[] => APEX.years.map((_, i) => (1 - APEX.dps[i] / APEX.eps[i]) * (APEX.netIncome[i] / APEX.netWorth[i]) * 100)
