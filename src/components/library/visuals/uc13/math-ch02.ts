/**
 * UC13 chapter 2 — pure mathematics for f2-1 … f2-4, i2-1 and i2-2 (Modigliani–Miller: value additivity, debt and
 * equity payoffs, beta and return under leverage, EPS and the arbitrage desk). No React.
 */

/* ───────────── pies (f2-1, shared with chapter 3) ───────────── */

/** Central angles in degrees of slices with the given values (they sum to 360; empty or zero total gives zeros). */
export function pieAngles(values: number[]): number[] {
  const total = values.reduce((a, b) => a + b, 0)
  return values.map((v) => (total > 0 ? (v / total) * 360 : 0))
}

/** Shares in percent. */
export function pieShares(values: number[]): number[] {
  const total = values.reduce((a, b) => a + b, 0)
  return values.map((v) => (total > 0 ? (v / total) * 100 : 0))
}

/* ───────────── f2-1, f2-2, i2-2: claims on the assets ───────────── */

export const STATE_PRICES = { boom: 0.45, bust: 0.5 }
export const F21 = { boom: 180, bust: 60, face: 80 }

/** Debt receives min(X, F), equity max(X - F, 0). */
export const debtPayoff = (x: number, f: number): number => Math.min(x, f)
export const equityPayoff = (x: number, f: number): number => Math.max(x - f, 0)

/** Value today of a payoff (boom, bust) at the state prices. */
export const stateValue = (boom: number, bust: number, p = STATE_PRICES): number => p.boom * boom + p.bust * bust

export interface ArbitrageInput {
  x1: number
  x2: number
  f: number
  dL: number
  eL: number
  eU: number
  /** Fraction traded, percent. */
  alpha: number
}

export const I22_DEFAULT: ArbitrageInput = { x1: 180, x2: 60, f: 80, dL: 66, eL: 45, eU: 115, alpha: 1 }

export interface Row {
  name: string
  today: number
  boom: number
  bust: number
}

export interface Arbitrage {
  gap: number
  /** |gap| < 0.005: prices consistent with MM. */
  consistent: boolean
  /** +1: buy L, sell U. -1: the reverse. 0: no trade. */
  sign: 1 | -1 | 0
  /** L's equity, L's debt, U's equity: each a trade in the fraction alpha. */
  rows: [Row, Row, Row]
  /** L's equity + L's debt: the leverage-undone position. */
  subtotal: Row
  total: Row
  profit: number
  profitDollars: number
  debtState: 'riskless' | 'bust' | 'boom' | 'both'
  equityWorthless: boolean
  unlevered: boolean
  riskless: boolean
}

/** Never returns -0 (so a cell prints 0.00, not -0.00); also removes rounding dust. */
function z(v: number): number {
  return Math.abs(v) < 1e-9 ? 0 : v
}

const sum = (name: string, rows: Row[]): Row => ({
  name,
  today: z(rows.reduce((a, r) => a + r.today, 0)),
  boom: z(rows.reduce((a, r) => a + r.boom, 0)),
  bust: z(rows.reduce((a, r) => a + r.bust, 0)),
})

const trimPct = (v: number): string => String(Number(v.toFixed(1)))

export function arbitrage(inp: ArbitrageInput): Arbitrage {
  const gap = inp.eU - (inp.dL + inp.eL)
  const consistent = Math.abs(gap) < 0.005
  const sign: 1 | -1 | 0 = consistent ? 0 : gap > 0 ? 1 : -1
  const a = inp.alpha / 100
  const s = sign * a
  const eq: Row = { name: "L's equity", today: z(-s * inp.eL), boom: z(s * equityPayoff(inp.x1, inp.f)), bust: z(s * equityPayoff(inp.x2, inp.f)) }
  const debt: Row = { name: "L's debt", today: z(-s * inp.dL), boom: z(s * debtPayoff(inp.x1, inp.f)), bust: z(s * debtPayoff(inp.x2, inp.f)) }
  const u: Row = { name: "U's equity", today: z(s * inp.eU), boom: z(-s * inp.x1), bust: z(-s * inp.x2) }
  const subtotal = sum(`${trimPct(inp.alpha)}% of L's assets: leverage undone`, [eq, debt])
  const total = sum('Total', [subtotal, u])
  const profit = consistent ? 0 : a * Math.abs(gap)
  const lowBoom = inp.x1 < inp.f
  const lowBust = inp.x2 < inp.f
  return {
    gap,
    consistent,
    sign,
    rows: [eq, debt, u],
    subtotal,
    total,
    profit,
    profitDollars: Math.round(profit * 1e6),
    debtState: lowBoom && lowBust ? 'both' : lowBust ? 'bust' : lowBoom ? 'boom' : 'riskless',
    equityWorthless: inp.f >= Math.max(inp.x1, inp.x2),
    unlevered: inp.f === 0,
    riskless: inp.x1 === inp.x2,
  }
}

/** State-price (fair) values of the current payoffs: [D_L, E_L, E_U]. */
export function fairPrices(inp: Pick<ArbitrageInput, 'x1' | 'x2' | 'f'>): [number, number, number] {
  const r = (v: number) => Math.round(v * 1e6) / 1e6
  return [
    r(stateValue(debtPayoff(inp.x1, inp.f), debtPayoff(inp.x2, inp.f))),
    r(stateValue(equityPayoff(inp.x1, inp.f), equityPayoff(inp.x2, inp.f))),
    r(stateValue(inp.x1, inp.x2)),
  ]
}

/* ───────────── f2-3 and i2-1: leverage, beta and required return ───────────── */

export interface LeverageInput {
  /** Debt ratio D/V in [0, 0.9]. */
  w: number
  betaA: number
  /** Riskless rate and market risk premium, fractions. */
  rf: number
  m: number
  /** Debt beta (used as is; the caller passes 0 in safe mode). */
  betaD: number
  /** Asset volatility, fraction. */
  sigmaA: number
  safe: boolean
}

export const I21_DEFAULT = { w: 0.5, betaA: 0.9, rf: 0.04, m: 0.06, betaD: 0.2, sigmaA: 0.2, safe: true }

export interface Leverage {
  de: number
  rA: number
  rD: number
  betaD: number
  betaE: number
  rE: number
  /** r_A + (D/E)(r_A - r_D): the same number as rE, computed the other way. */
  rECheck: number
  wacc: number
  /** Safe mode only: sigma_E = sigma_A / (1 - w). */
  sigmaE: number | null
  /** beta_D above beta_A: not possible; the equity figures are then null. */
  impossible: boolean
  equalRisk: boolean
}

export function leverage(inp: LeverageInput): Leverage {
  const betaD = inp.safe ? 0 : inp.betaD
  const de = inp.w / (1 - inp.w)
  const rA = inp.rf + inp.betaA * inp.m
  const rD = inp.rf + betaD * inp.m
  const impossible = betaD > inp.betaA + 1e-12
  const betaE = inp.betaA + de * (inp.betaA - betaD)
  const rE = inp.rf + betaE * inp.m
  return {
    de,
    rA,
    rD,
    betaD,
    betaE: impossible ? NaN : betaE,
    rE: impossible ? NaN : rE,
    rECheck: impossible ? NaN : rA + de * (rA - rD),
    wacc: impossible ? NaN : inp.w * rD + (1 - inp.w) * rE,
    sigmaE: inp.safe ? inp.sigmaA / (1 - inp.w) : null,
    impossible,
    equalRisk: !impossible && Math.abs(betaD - inp.betaA) < 1e-12,
  }
}

/** Debt-beta schedule of f2-3's risky case: beta_D = 0.8 w^2 with w = D/V = x/(1 + x). */
export const riskyDebtBeta = (x: number): number => 0.8 * (x / (1 + x)) ** 2

/** f2-3 point at D/E = x (safe or risky), betas and returns. */
export function f23Point(x: number, risky: boolean) {
  const w = x / (1 + x)
  return leverage({ w, betaA: 0.9, rf: 0.04, m: 0.06, betaD: risky ? riskyDebtBeta(x) : 0, sigmaA: 0.2, safe: !risky })
}

/* ───────────── f2-4: EPS before and after the recap ───────────── */

export const F24 = { sharesU: 40000, sharesL: 24000, interest: 64000 }
export const epsU = (ebit: number): number => ebit / F24.sharesU
export const epsL = (ebit: number): number => (ebit - F24.interest) / F24.sharesL
/** EBIT at which the two EPS lines cross: EBIT = interest x sharesU / (sharesU - sharesL). */
export const F24_BREAKEVEN = (F24.interest * F24.sharesU) / (F24.sharesU - F24.sharesL)
export const F24_STATES: { name: string; ebit: number }[] = [
  { name: 'bad', ebit: 120000 },
  { name: 'expected', ebit: 240000 },
  { name: 'good', ebit: 360000 },
]
