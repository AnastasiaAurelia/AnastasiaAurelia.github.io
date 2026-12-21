/**
 * "The Mathematics of Getting Ahead" — mathematical models.
 *
 * Line-by-line port of the private Python reference model (article workspace verification/model.py).
 * Parity is checked case by case against a fixture generated FROM the Python model
 * (src/lib/__tests__/fixtures/mathematics-of-getting-ahead-parity.json).
 *
 * Conventions (identical to Python):
 * - Rates are decimals. Invalid input throws RangeError (Python: ValueError). Undefined-but-valid results
 *   return null (Python: None). Named states are strings; result keys keep the Python snake_case names.
 * - All parameters are illustrative; none is a measured law of human performance or business success.
 */

export const EPS = 1e-12

function check(cond: boolean, msg: string): void {
  if (!cond) throw new RangeError(msg)
}

function finite(...xs: unknown[]): boolean {
  return xs.every((x) => typeof x === 'number' && Number.isFinite(x))
}

function isInt(x: unknown): x is number {
  return typeof x === 'number' && Number.isInteger(x)
}

/* -------------------------------------------------------------- Model 1: two wealth equations */

export interface SlowlaneResult {
  nominal: number
  real: number
  deflator: number
}

/** Eq. 2. nominal = S0 (1+y)^T + s ((1+y)^T − 1)/y (s·T if y = 0); real = nominal / (1+π)^T. */
export function slowlaneWealth(
  annual_saving: number,
  years: number,
  nominal_yield: number,
  inflation = 0.0,
  initial = 0.0,
): SlowlaneResult {
  check(finite(annual_saving, nominal_yield, inflation, initial), 'inputs must be finite')
  check(
    annual_saving >= 0 && initial >= 0 && -1 < nominal_yield && nominal_yield < 1 && -1 < inflation && inflation < 1,
    'invalid domain',
  )
  check(isInt(years) && years >= 0 && years <= 80, 'years must be an integer in [0, 80]')
  const g = (1 + nominal_yield) ** years
  const ann = Math.abs(nominal_yield) < EPS ? annual_saving * years : (annual_saving * (g - 1)) / nominal_yield
  const nominal = initial * g + ann
  return { nominal, real: nominal / (1 + inflation) ** years, deflator: (1 + inflation) ** years }
}

export type FastlaneState = 'PROFIT' | 'BREAKEVEN' | 'LOSS'

export interface FastlaneResult {
  net_profit: number
  asset_value: number
  wealth: number
  breakeven_units: number | null
  state: FastlaneState
}

/** Eq. 3. net_profit = q m − F; asset value = multiple × net profit only when profit > 0. */
export function fastlaneValue(units: number, unit_profit: number, fixed_costs: number, multiple: number): FastlaneResult {
  check(finite(units, unit_profit, fixed_costs, multiple), 'inputs must be finite')
  check(units >= 0 && fixed_costs >= 0 && multiple >= 0, 'invalid domain')
  const np = units * unit_profit - fixed_costs
  const tol = EPS * Math.max(1.0, Math.abs(units * unit_profit), fixed_costs)
  const st: FastlaneState = np > tol ? 'PROFIT' : np < -tol ? 'LOSS' : 'BREAKEVEN'
  const av = st === 'PROFIT' ? multiple * np : 0.0
  return {
    net_profit: np,
    asset_value: av,
    wealth: np + av,
    breakeven_units: unit_profit > 0 ? fixed_costs / unit_profit : null,
    state: st,
  }
}

export type OperatingLeverageState = 'PROFIT' | 'BREAKEVEN' | 'LOSS'

export interface OperatingLeverageResult {
  dol: number | null
  net_profit: number
  state: OperatingLeverageState
}

/** Eq. 3a. DOL = q m / (q m − F); undefined (null) at break-even. */
export function operatingLeverage(units: number, unit_profit: number, fixed_costs: number): OperatingLeverageResult {
  check(finite(units, unit_profit, fixed_costs) && units >= 0 && fixed_costs >= 0, 'invalid domain')
  const contrib = units * unit_profit
  const np = contrib - fixed_costs
  const tol = EPS * Math.max(1.0, Math.abs(contrib), fixed_costs)
  if (Math.abs(np) <= tol) return { dol: null, net_profit: np, state: 'BREAKEVEN' }
  return { dol: contrib / np, net_profit: np, state: np > 0 ? 'PROFIT' : 'LOSS' }
}

export type FreeEntryState = 'OK' | 'NO_FIRM'

export interface FreeEntryResult {
  firms: number
  profit_per_firm: number | null
  profit_after_entry: number | null
  units_per_firm: number | null
  state: FreeEntryState
}

/**
 * Eq. 3b, DeMarco's Commandment of Entry as a free-entry model. n* = floor(M m / (F + e)) with an inclusive entry
 * rule (1e-12 tolerance). Profit after the cost of entry = profit(n*) − e.
 */
export function freeEntry(market_units: number, margin: number, fixed_cost: number, barrier: number): FreeEntryResult {
  check(
    finite(market_units, margin, fixed_cost, barrier) &&
      Math.min(market_units, margin, fixed_cost, barrier) >= 0 &&
      fixed_cost + barrier > 0,
    'inputs must be >= 0 and fixed_cost + barrier > 0',
  )
  const total = market_units * margin
  const n = Math.floor(total / (fixed_cost + barrier) + 1e-12)
  if (n === 0) {
    return { firms: 0, profit_per_firm: null, profit_after_entry: null, units_per_firm: null, state: 'NO_FIRM' }
  }
  const ppf = total / n - fixed_cost
  return { firms: n, profit_per_firm: ppf, profit_after_entry: ppf - barrier, units_per_firm: market_units / n, state: 'OK' }
}

export interface CournotResult {
  firms: number
  margin: number | null
  output_per_firm: number | null
  profit_per_firm: number | null
  profit_after_entry: number | null
  state: FreeEntryState
}

/** Margin erosion under entry (Cournot, linear demand): n* + 1 = floor(A / sqrt(b (F + e))). */
export function cournotFreeEntry(
  demand_intercept_margin: number,
  slope: number,
  fixed_cost: number,
  barrier: number,
): CournotResult {
  const A = demand_intercept_margin
  const b = slope
  const F = fixed_cost
  const e = barrier
  check(finite(A, b, F, e) && A > 0 && b > 0 && F >= 0 && e >= 0 && F + e > 0, 'invalid input')
  const n = Math.floor(A / Math.sqrt(b * (F + e)) + 1e-12) - 1
  if (n < 1) {
    return {
      firms: 0,
      margin: null,
      output_per_firm: null,
      profit_per_firm: null,
      profit_after_entry: null,
      state: 'NO_FIRM',
    }
  }
  const m = A / (n + 1)
  const pi = (A * A) / (b * (n + 1) ** 2) - F
  return {
    firms: n,
    margin: m,
    output_per_firm: A / (b * (n + 1)),
    profit_per_firm: pi,
    profit_after_entry: pi - e,
    state: 'OK',
  }
}

/** Whole units needed: ceil((F + target)/m) (inclusive); strict (target 0) needs floor(F/m) + 1. */
export function unitsNeeded(fixed_cost: number, unit_margin: number, target_profit = 0.0, strict = false): number {
  check(finite(fixed_cost, unit_margin, target_profit) && fixed_cost >= 0 && unit_margin > 0, 'invalid input')
  const x = (fixed_cost + target_profit) / unit_margin
  if (strict) return Math.floor(x + 1e-12) + 1
  return Math.max(0, Math.ceil(x - 1e-12))
}

/* -------------------------------------------------------------- Model 2: Freedom Number */

export type FreedomState = 'FREE_AT_MONTH' | 'NOT_WITHIN_HORIZON'

export interface FreedomResult {
  freedom_month: number | null
  payback_month: number | null
  opportunity_cost_build: number
  cumulative_profit: number[]
  hourly_rate: (number | null)[]
  expected_cumulative_profit: number[]
  state: FreedomState
}

/** Side project: opportunity cost, payback month, quit month (first month profit >= Freedom Number, inclusive). */
export function freedomNumber(
  build_hours: number,
  wage: number,
  monthly_profit0: number,
  monthly_growth: number,
  freedom: number,
  side_hours_per_month = 0.0,
  p_success = 1.0,
  horizon = 120,
): FreedomResult {
  check(
    finite(build_hours, wage, monthly_profit0, monthly_growth, freedom, side_hours_per_month, p_success),
    'inputs must be finite',
  )
  check(
    build_hours >= 0 &&
      wage >= 0 &&
      monthly_profit0 >= 0 &&
      -1 < monthly_growth &&
      monthly_growth < 1 &&
      freedom > 0 &&
      side_hours_per_month >= 0 &&
      0 <= p_success &&
      p_success <= 1,
    'invalid domain',
  )
  check(isInt(horizon) && horizon >= 1 && horizon <= 360, 'horizon must be an integer in [1, 360]')
  let cum = 0.0
  const cums: number[] = []
  const rates: (number | null)[] = []
  let fm: number | null = null
  let pm: number | null = null
  for (let m = 1; m <= horizon; m++) {
    const P = monthly_profit0 * (1 + monthly_growth) ** (m - 1)
    cum += P
    cums.push(cum)
    const hours = build_hours + m * side_hours_per_month
    rates.push(hours > 0 ? cum / hours : null)
    if (fm === null && P >= freedom * (1 - 1e-12)) fm = m
    if (pm === null && cum >= hours * wage * (1 - 1e-12)) pm = m
  }
  return {
    freedom_month: fm,
    payback_month: pm,
    opportunity_cost_build: build_hours * wage,
    cumulative_profit: cums,
    hourly_rate: rates,
    expected_cumulative_profit: cums.map((c) => c * p_success),
    state: fm !== null ? 'FREE_AT_MONTH' : 'NOT_WITHIN_HORIZON',
  }
}

/* -------------------------------------------------------------- Model 3: presell */

export type PresellState = 'TEST' | 'INDIFFERENT' | 'DO_NOT_TEST'
export type BlindDecision = 'BUILD' | 'INDIFFERENT' | 'SKIP'

export interface PresellResult {
  ev_build_blind: number
  ev_test: number
  best_without_test: number
  value_of_test: number
  max_test_cost: number
  state: PresellState
  blind_decision: BlindDecision
}

/** Eq. 5 / 5b. With sensitivity 1 and false positive 0 this is the perfect-test formula. */
export function presellValue(
  p_works: number,
  payoff: number,
  build_cost: number,
  test_cost: number,
  sensitivity = 1.0,
  false_positive = 0.0,
): PresellResult {
  check(finite(p_works, payoff, build_cost, test_cost), 'inputs must be finite')
  check(p_works >= 0 && p_works <= 1 && payoff >= 0 && build_cost >= 0 && test_cost >= 0, 'invalid domain')
  check(
    finite(sensitivity, false_positive) && sensitivity >= 0 && sensitivity <= 1 && false_positive >= 0 && false_positive <= 1,
    'invalid test accuracy',
  )
  const blind = p_works * payoff - build_cost
  const best = Math.max(blind, 0.0)
  const onYes = p_works * sensitivity * (payoff - build_cost) - (1 - p_works) * false_positive * build_cost
  const evTest = -test_cost + Math.max(0.0, blind, onYes)
  const vot = evTest + test_cost - best
  const tol = EPS * Math.max(1.0, payoff, build_cost)
  const st: PresellState = vot - test_cost > tol ? 'TEST' : Math.abs(vot - test_cost) <= tol ? 'INDIFFERENT' : 'DO_NOT_TEST'
  return {
    ev_build_blind: blind,
    ev_test: evTest,
    best_without_test: best,
    value_of_test: vot,
    max_test_cost: vot,
    state: st,
    blind_decision: blind > tol ? 'BUILD' : Math.abs(blind) <= tol ? 'INDIFFERENT' : 'SKIP',
  }
}

export interface ExperimentsResult {
  p_at_least_one: number
  expected_tries: number | null
}

/** 1 − (1 − p)^n and the expected tries to the first hit, 1/p (null when p = 0). */
export function experimentsToHit(p_each: number, n_tries: number): ExperimentsResult {
  check(finite(p_each) && p_each >= 0 && p_each <= 1, 'p must be in [0, 1]')
  check(isInt(n_tries) && n_tries >= 0 && n_tries <= 1000, 'n_tries must be an integer in [0, 1000]')
  return { p_at_least_one: 1 - (1 - p_each) ** n_tries, expected_tries: p_each > 0 ? 1 / p_each : null }
}

/* -------------------------------------------------------------- Model 4: skill stock */

export type SkillState = 'STEADY_STATE' | 'NO_STEADY_STATE'

export interface SkillResult {
  path: number[]
  annual_inflow: number
  steady_state: number | null
  half_life_years: number | null
  years_to_90pct: number | null
  doubling_hours_gain: number
  state: SkillState
}

/** Eq. 7: K_{t+1} = (1 − δ) K_t + a h^β. No compounding term. */
export function skillStock(
  practice_hours: number,
  efficiency: number,
  curvature: number,
  depreciation: number,
  years: number,
  k0 = 0.0,
): SkillResult {
  check(finite(practice_hours, efficiency, curvature, depreciation, k0), 'inputs must be finite')
  check(
    practice_hours >= 0 && efficiency > 0 && curvature > 0 && curvature <= 1 && depreciation >= 0 && depreciation < 1 && k0 >= 0,
    'invalid domain',
  )
  check(isInt(years) && years >= 0 && years <= 100, 'years must be an integer in [0, 100]')
  const inflow = efficiency * practice_hours ** curvature
  const K: number[] = [k0]
  for (let i = 0; i < years; i++) K.push((1 - depreciation) * K[K.length - 1] + inflow)
  let ss: number | null = null
  let hl: number | null = null
  let t90: number | null = null
  let st: SkillState = 'NO_STEADY_STATE'
  if (depreciation > 0) {
    ss = inflow / depreciation
    hl = Math.log(2) / -Math.log(1 - depreciation)
    t90 = Math.log(0.1) / Math.log(1 - depreciation)
    st = 'STEADY_STATE'
  }
  return {
    path: K,
    annual_inflow: inflow,
    steady_state: ss,
    half_life_years: hl,
    years_to_90pct: t90,
    doubling_hours_gain: 2 ** curvature,
    state: st,
  }
}

/* -------------------------------------------------------------- Model 5: long-term games */

export type GameState = 'TRUST_PAYS' | 'AT_THRESHOLD' | 'CHEATING_PAYS'

export interface GameResult {
  value_cooperate: number
  value_cheat: number
  threshold: number
  expected_length: number
  state: GameState
}

/** Eq. 8: cooperation is self-enforcing iff d >= d* = (T − R)/(T − P); requires T > R > P and d in [0, 1). */
export function longTermGame(reward: number, temptation: number, punishment: number, continuation: number): GameResult {
  check(finite(reward, temptation, punishment, continuation), 'inputs must be finite')
  check(temptation > reward && reward > punishment, 'requires temptation > reward > punishment')
  check(continuation >= 0 && continuation < 1, 'continuation must be in [0, 1)')
  const d = continuation
  const vc = reward / (1 - d)
  const vd = temptation + (d * punishment) / (1 - d)
  const thr = (temptation - reward) / (temptation - punishment)
  const tol = 1e-12
  const st: GameState = d > thr + tol ? 'TRUST_PAYS' : Math.abs(d - thr) <= tol ? 'AT_THRESHOLD' : 'CHEATING_PAYS'
  return { value_cooperate: vc, value_cheat: vd, threshold: thr, expected_length: 1 / (1 - d), state: st }
}

/* -------------------------------------------------------------- Model 6: leverage and cash */

export type EarningsState = 'NO_HOURS' | 'UNBOUNDED' | 'CAPPED'

export interface EarningsResult {
  earnings: number
  hours: number
  per_hour: number | null
  ceiling: number | null
  state: EarningsState
}

/** Eq. 4: earnings per hour = n m / (B + n τ); ceiling m/τ when τ > 0. */
export function earningsPerHour(copies: number, margin: number, build_hours: number, hours_per_copy: number): EarningsResult {
  check(finite(copies, margin, build_hours, hours_per_copy), 'inputs must be finite')
  check(copies >= 0 && margin >= 0 && build_hours >= 0 && hours_per_copy >= 0, 'invalid domain')
  const hours = build_hours + copies * hours_per_copy
  return {
    earnings: copies * margin,
    hours,
    per_hour: hours > 0 ? (copies * margin) / hours : null,
    ceiling: hours_per_copy > 0 ? margin / hours_per_copy : null,
    state: hours === 0 ? 'NO_HOURS' : hours_per_copy === 0 ? 'UNBOUNDED' : 'CAPPED',
  }
}

export type CashState = 'NEEDS_FINANCING' | 'SELF_FINANCING' | 'NEUTRAL'

export interface CashResult {
  ccc_days: number
  working_capital_need: number
  customer_funded: number
  state: CashState
}

/** Eq. 5a: CCC = inventory days + receivable days − payable days; receivable days may be negative (presale). */
export function cashConversion(
  days_inventory: number,
  days_receivable: number,
  days_payable: number,
  daily_costs: number,
): CashResult {
  check(finite(days_inventory, days_receivable, days_payable, daily_costs), 'inputs must be finite')
  check(
    days_inventory >= 0 && days_payable >= 0 && days_receivable >= -365 && days_receivable <= 365 && daily_costs >= 0,
    'invalid domain',
  )
  const ccc = days_inventory + days_receivable - days_payable
  return {
    ccc_days: ccc,
    working_capital_need: Math.max(0.0, ccc) * daily_costs,
    customer_funded: Math.max(0.0, -ccc) * daily_costs,
    state: ccc > 0 ? 'NEEDS_FINANCING' : ccc < 0 ? 'SELF_FINANCING' : 'NEUTRAL',
  }
}
