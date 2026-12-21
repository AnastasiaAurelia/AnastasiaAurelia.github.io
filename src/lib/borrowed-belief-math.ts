/**
 * "Borrowed Belief: The Mathematics of Bubbles, and Why the Debt Outlives the Price" — mathematical models.
 *
 * Line-by-line port of the private Python reference model (article workspace verification/model.py).
 * Parity is checked case by case against a fixture generated FROM the Python model
 * (src/lib/__tests__/fixtures/borrowed-belief-parity.json).
 *
 * Conventions (identical to Python):
 * - Rates and fractions are decimals (0.10 = 10 %). Money is in abstract currency units.
 * - Invalid input throws RangeError (Python: ValueError). Undefined / inapplicable results are never NaN,
 *   Infinity or a silent 0: they return an explicit `state` string with `value: null` (Python: None).
 * - Result objects keep the Python snake_case key names.
 *
 * Model kinds: IDENTITY (implied growth, reversion, margin arithmetic, balance sheet, debt balance),
 * THEORETICAL MODEL with illustrative inputs (crash hazard, collateral loop, leakage path).
 */

export const EPS = 1e-12

function check(cond: boolean, msg: string): void {
  if (!cond) throw new RangeError(msg)
}

function finite(...xs: unknown[]): boolean {
  return xs.every((x) => typeof x === 'number' && Number.isFinite(x))
}

/* ---------------------------------------------------------------- Model 1: what a price must assume */

export type ImpliedGrowthState = 'OK' | 'NO_PAYOUT_ANCHOR'

/** Gordon identity: g = r − payout / pe. payout = 0 gives g = r flagged NO_PAYOUT_ANCHOR. */
export function impliedGrowth(
  pe: number,
  payout: number,
  r: number,
): { value: number; state: ImpliedGrowthState; earnings_yield: number } {
  check(finite(pe, payout, r), 'inputs must be finite numbers')
  check(pe > 0, 'pe must be > 0')
  check(payout >= 0 && payout <= 1, 'payout must be in [0, 1]')
  check(r > -1 && r < 1, 'r must be in (-1, 1)')
  const g = r - payout / pe
  return { value: g, state: payout === 0 ? 'NO_PAYOUT_ANCHOR' : 'OK', earnings_yield: 1 / pe }
}

export type YearsState = 'ALREADY_JUSTIFIED' | 'NEVER' | 'OK'

/** n = ln(m0/m_t) / ln((1+g_h)/(1+r)); ALREADY_JUSTIFIED when m0 <= m_t; NEVER when g_h <= r. */
export function yearsOfGrowthNeeded(
  m0: number,
  m_t: number,
  g_h: number,
  r: number,
): { value: number | null; state: YearsState } {
  check(finite(m0, m_t, g_h, r), 'inputs must be finite numbers')
  check(m0 > 0 && m_t > 0, 'multiples must be > 0')
  check(g_h > -1 && r > -1, 'rates must be > -1')
  if (m0 <= m_t) return { value: 0, state: 'ALREADY_JUSTIFIED' }
  if (g_h <= r) return { value: null, state: 'NEVER' }
  return { value: Math.log(m0 / m_t) / Math.log((1 + g_h) / (1 + r)), state: 'OK' }
}

/** P_n/P_0 − 1 = (1+g)^n m_t/m0 − 1; annualised null (NO_HORIZON) when n = 0. */
export function multipleReversionReturn(
  m0: number,
  m_t: number,
  g: number,
  n: number,
): { total: number; annualised: number | null; state: 'OK' | 'NO_HORIZON' } {
  check(finite(m0, m_t, g, n), 'inputs must be finite numbers')
  check(m0 > 0 && m_t > 0 && g > -1 && n >= 0, 'invalid domain')
  const ratio = ((1 + g) ** n * m_t) / m0
  const ann = n === 0 ? null : ratio ** (1 / n) - 1
  return { total: ratio - 1, annualised: ann, state: n === 0 ? 'NO_HORIZON' : 'OK' }
}

/* ---------------------------------------------------------------- Model 2: buying on margin */

export type MarginState = 'NO_LOAN' | 'CALL_AT_PURCHASE' | 'OK'
export type PositionState = 'EQUITY_EXHAUSTED' | 'MARGIN_CALL' | 'SAFE'

export interface MarginResult {
  leverage: number
  interest: number
  roe: number
  breakeven_rise: number
  wipeout_drop: number | null
  call_drop: number | null
  loss_beyond_cash: number
  state: MarginState
  position_state: PositionState
}

/** One share at price 1, cash fraction m, loan 1 − m, maintenance mu, simple interest i over t years, price change x. */
export function marginPosition(m: number, mu: number, i: number, t: number, x: number): MarginResult {
  check(finite(m, mu, i, t, x), 'inputs must be finite numbers')
  check(m > 0 && m <= 1, 'm must be in (0, 1]')
  check(mu >= 0 && mu < 1, 'mu must be in [0, 1)')
  check(i >= 0 && t >= 0, 'i and t must be >= 0')
  check(x > -1, 'x must be > -1')
  const L = 1 - m
  const interest = L * i * t
  const roe = (x - interest) / m
  const value = 1 + x
  const equity = value - L - interest
  let state: MarginState
  let call_drop: number | null
  if (m === 1) {
    state = 'NO_LOAN'
    call_drop = null
  } else if (mu >= m) {
    state = 'CALL_AT_PURCHASE'
    call_drop = 0
  } else {
    state = 'OK'
    call_drop = 1 - L / (1 - mu)
  }
  let pos: PositionState
  if (equity < 0) pos = 'EQUITY_EXHAUSTED'
  else if (m < 1 && equity / value <= mu + EPS) pos = 'MARGIN_CALL'
  else pos = 'SAFE'
  return {
    leverage: 1 / m,
    interest,
    roe,
    breakeven_rise: interest,
    wipeout_drop: m < 1 ? m : null,
    call_drop,
    loss_beyond_cash: Math.max(0, -equity),
    state,
    position_state: pos,
  }
}

/* ---------------------------------------------------------------- Model 3: the crash hazard */

/** g = (r + hκ) / (1 − h); approx = r + κh (Sornette's small-hazard form). */
export function requiredBubbleGain(h: number, kappa: number, r = 0): { value: number; approx: number } {
  check(finite(h, kappa, r), 'inputs must be finite numbers')
  check(h >= 0 && h < 1, 'h must be in [0, 1)')
  check(kappa >= 0 && kappa <= 1, 'kappa must be in [0, 1]')
  check(r > -1, 'r must be > -1')
  return { value: (r + h * kappa) / (1 - h), approx: r + kappa * h }
}

/** h_t = min(cap, h0 (1+growth)^t), t = 0..n−1. */
export function hazardSchedule(
  h0: number,
  growth: number,
  n: number,
  cap = 0.95,
): { hazards: number[]; capped: boolean } {
  check(finite(h0, growth, cap), 'inputs must be finite numbers')
  check(h0 >= 0 && h0 < 1 && growth >= 0 && cap > 0 && cap < 1, 'invalid domain')
  check(typeof n === 'number' && Number.isInteger(n) && n >= 1 && n <= 1000, 'n must be an integer in [1, 1000]')
  const hazards: number[] = []
  let capped = false
  for (let t = 0; t < n; t++) {
    const raw = h0 * (1 + growth) ** t
    hazards.push(Math.min(cap, raw))
    if (raw > cap) capped = true
  }
  return { hazards, capped }
}

/** No-crash price path, survival probability and expected price for a hazard schedule (length n + 1). */
export function bubblePath(
  p0: number,
  kappa: number,
  hazards: number[],
  r = 0,
): { no_crash_price: number[]; survival: number[]; expected_price: number[]; gains: number[] } {
  check(finite(p0, kappa, r) && p0 > 0, 'p0 must be > 0')
  const path = [p0]
  const surv = [1]
  const expv = [p0]
  let crashed = 0
  for (const h of hazards) {
    const g = requiredBubbleGain(h, kappa, r).value
    const P = path[path.length - 1]
    const S = surv[surv.length - 1]
    crashed = crashed * (1 + r) + S * h * P * (1 - kappa)
    path.push(P * (1 + g))
    surv.push(S * (1 - h))
    expv.push(surv[surv.length - 1] * path[path.length - 1] + crashed)
  }
  return {
    no_crash_price: path,
    survival: surv,
    expected_price: expv,
    gains: hazards.map((h) => requiredBubbleGain(h, kappa, r).value),
  }
}

/* ---------------------------------------------------------------- Model 4: the credit-collateral loop */

export interface CollateralLoopResult {
  rho: number
  multiplier: number | null
  total_value_change: number | null
  credit_created: number | null
  partial_sums: number[]
  state: 'CONVERGES' | 'EXPLOSIVE'
}

/** ρ = λβφ; total φS/(1−ρ) for ρ < 1; EXPLOSIVE (null totals) for ρ >= 1. */
export function collateralLoop(shock: number, lam: number, beta: number, phi: number, rounds = 30): CollateralLoopResult {
  check(finite(shock, lam, beta, phi), 'inputs must be finite numbers')
  check(lam >= 0 && lam <= 1 && beta >= 0 && beta <= 1 && phi >= 0, 'invalid domain')
  check(Number.isInteger(rounds) && rounds >= 1 && rounds <= 200, 'rounds must be an integer in [1, 200]')
  const rho = lam * beta * phi
  const partial: number[] = []
  let acc = 0
  for (let k = 0; k < rounds; k++) {
    acc += phi * shock * rho ** k
    partial.push(acc)
  }
  if (rho < 1) {
    const mult = 1 / (1 - rho)
    const total = phi * shock * mult
    return { rho, multiplier: mult, total_value_change: total, credit_created: lam * total, partial_sums: partial, state: 'CONVERGES' }
  }
  return { rho, multiplier: null, total_value_change: null, credit_created: null, partial_sums: partial, state: 'EXPLOSIVE' }
}

/* ---------------------------------------------------------------- Model 5: Koo's leakage arithmetic */

export type LeakageState = 'STABLE' | 'CONVERGES' | 'DRIFTS' | 'COLLAPSED'

/** Y_{t+1} = (1 − k) Y_t − repay + g with k = s(1 − b); truncated at the first non-positive value (reported as 0). */
export function leakagePath(
  y0: number,
  s: number,
  b: number,
  n: number,
  g = 0,
  repay = 0,
): { path: number[]; leak_rate: number; fixed_point: number | null; fiscal_need: number; state: LeakageState } {
  check(finite(y0, s, b, g, repay) && y0 > 0, 'y0 must be > 0')
  check(s >= 0 && s <= 1 && b >= 0 && b <= 1 && g >= 0 && repay >= 0, 'invalid domain')
  check(Number.isInteger(n) && n >= 1 && n <= 200, 'n must be an integer in [1, 200]')
  const k = s * (1 - b)
  const ys = [y0]
  let state: LeakageState | null = null
  for (let j = 0; j < n; j++) {
    const y = (1 - k) * ys[ys.length - 1] - repay + g
    if (y <= 0) {
      ys.push(0)
      state = 'COLLAPSED'
      break
    }
    ys.push(y)
  }
  if (state === null) {
    if (k === 0) state = g === repay ? 'STABLE' : 'DRIFTS'
    else state = 'CONVERGES'
  }
  const fixed = k > 0 ? (g - repay) / k : null
  return { path: ys, leak_rate: k, fixed_point: fixed, fiscal_need: k * y0 + repay, state }
}

/* ---------------------------------------------------------------- Model 6: the deleveraging clock */

export type SolvencyState = 'SOLVENT' | 'ZERO_EQUITY' | 'INSOLVENT'
export type ClockState = 'WITHIN_TARGET' | 'NEVER' | 'OK'

export interface DeleveragingResult {
  new_assets: number
  new_equity: number
  target_debt: number
  years: number | null
  solvency: SolvencyState
  state: ClockState
  equity_loss_share: number | null
}

/** A' = A(1−d); E' = A' − D; D* = θA'; years until debt <= D* with constant repayment CF at interest i. */
export function deleveraging(
  assets: number,
  debt: number,
  drop: number,
  cash_flow: number,
  target_ratio: number,
  i = 0,
): DeleveragingResult {
  check(finite(assets, debt, drop, cash_flow, target_ratio, i), 'inputs must be finite numbers')
  check(
    assets > 0 && debt >= 0 && drop >= 0 && drop <= 1 && cash_flow >= 0 && target_ratio >= 0 && target_ratio <= 1 && i >= 0 && i < 1,
    'invalid domain',
  )
  const a2 = assets * (1 - drop)
  const e2 = a2 - debt
  const solvency: SolvencyState = e2 > EPS ? 'SOLVENT' : e2 < -EPS ? 'INSOLVENT' : 'ZERO_EQUITY'
  const dStar = target_ratio * a2
  const loss = assets - debt <= 0 ? null : (assets - debt - e2) / (assets - debt)
  if (debt <= dStar) {
    return { new_assets: a2, new_equity: e2, target_debt: dStar, years: 0, solvency, state: 'WITHIN_TARGET', equity_loss_share: loss }
  }
  let years: number | null
  let st: ClockState
  if (cash_flow === 0 || cash_flow <= i * debt) {
    years = null
    st = 'NEVER'
  } else if (i === 0) {
    years = (debt - dStar) / cash_flow
    st = 'OK'
  } else {
    const q = cash_flow / i
    years = Math.log((q - dStar) / (q - debt)) / Math.log(1 + i)
    st = 'OK'
  }
  return { new_assets: a2, new_equity: e2, target_debt: dStar, years, solvency, state: st, equity_loss_share: loss }
}

/** Debt after t years of constant repayment cash_flow at interest i (closed form). */
export function debtBalance(debt: number, cash_flow: number, i: number, t: number): number {
  check(finite(debt, cash_flow, i, t) && debt >= 0 && cash_flow >= 0 && i >= 0 && i < 1 && t >= 0, 'invalid')
  if (i === 0) return debt - cash_flow * t
  const f = (1 + i) ** t
  return debt * f - (cash_flow * (f - 1)) / i
}
