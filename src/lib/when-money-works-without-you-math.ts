/**
 * "When Money Works Without You" — mathematical models (Article 09).
 *
 * Line-by-line port of the private Python reference model (article workspace verification/model.py).
 * Parity is checked case by case against a fixture generated FROM the Python model
 * (src/lib/__tests__/fixtures/when-money-works-without-you-parity.json, 66 cases).
 *
 * Conventions (identical to Python):
 * - Rates are decimals (0.08 = 8%); money is currency-neutral; time units are stated per function.
 * - Invalid input throws RangeError (Python: ValueError). Undefined-but-valid results return null
 *   (Python: None) with an explicit `state` word where the model names one.
 * - Result objects keep the Python snake_case key names.
 * - All inputs are illustrative unless a source is cited in the article; nothing here is investment,
 *   legal or tax advice.
 */

export const EPS = 1e-12

function check(cond: boolean, msg: string): void {
  if (!cond) throw new RangeError(msg)
}

function finite(...xs: unknown[]): boolean {
  return xs.every((x) => typeof x === 'number' && Number.isFinite(x))
}

const isInt = (x: unknown): x is number => typeof x === 'number' && Number.isInteger(x)

/* --------------------------------------------------------------- Model 1: recurring revenue */

export type SubscriptionState = 'STEADY_STATE' | 'NO_STEADY_STATE' | 'STATIC'

export interface SubscriptionResult {
  subscribers: number[]
  mrr: number[]
  gross_profit: number[]
  contribution: number[]
  steady_state_subscribers: number | null
  lifetime_months: number | null
  ltv: number | null
  cac_payback_months: number | null
  ltv_to_cac: number | null
  state: SubscriptionState
}

/**
 * Subscribers N_{t+1} = N_t (1 - churn) + adds. MRR = N * arpu (revenue); gross profit = MRR * margin;
 * contribution = gross profit - adds * cac. Index 0 is month 0; arrays have months + 1 entries.
 */
export function subscription(
  n0: number,
  adds: number,
  churn: number,
  arpu: number,
  gross_margin: number,
  months: number,
  cac = 0,
  monthly_discount = 0,
): SubscriptionResult {
  check(finite(n0, adds, churn, arpu, gross_margin, cac, monthly_discount), 'inputs must be finite')
  check(
    n0 >= 0 && adds >= 0 && churn >= 0 && churn <= 1 && arpu >= 0 && gross_margin >= -1 && gross_margin <= 1 && cac >= 0 &&
      monthly_discount >= 0 && monthly_discount < 1,
    'invalid domain',
  )
  check(isInt(months) && months >= 1 && months <= 240, 'months must be an integer in [1, 240]')
  const N = [n0]
  for (let i = 0; i < months; i++) N.push(N[N.length - 1] * (1 - churn) + adds)
  const mrr = N.map((n) => n * arpu)
  const gp = mrr.map((m) => m * gross_margin)
  const contribution = gp.map((g) => g - adds * cac)
  const unit = arpu * gross_margin
  const ltv = churn + monthly_discount > 0 ? unit / (churn + monthly_discount) : null
  return {
    subscribers: N,
    mrr,
    gross_profit: gp,
    contribution,
    steady_state_subscribers: churn > 0 ? adds / churn : null,
    lifetime_months: churn > 0 ? 1 / churn : null,
    ltv,
    cac_payback_months: unit > 0 ? cac / unit : null,
    ltv_to_cac: ltv !== null && cac > 0 ? ltv / cac : null,
    state: churn > 0 ? 'STEADY_STATE' : adds > 0 ? 'NO_STEADY_STATE' : 'STATIC',
  }
}

/** Churn = lost / base (Warrillow: 9,000 / 500,000 = 1.8%). base > 0, 0 <= lost <= base. */
export function churnRate(lost: number, base: number): number {
  check(finite(lost, base) && base > 0 && lost >= 0 && lost <= base, 'require base > 0 and 0 <= lost <= base')
  return lost / base
}

/** Warrillow's CUF:CAC: cash paid at sign-up per unit of acquisition cost. null if acquisition cost is 0. */
export function cufCac(cash_up_front: number, acquisition_cost: number): number | null {
  check(finite(cash_up_front, acquisition_cost) && cash_up_front >= 0 && acquisition_cost >= 0, 'invalid input')
  return acquisition_cost > 0 ? cash_up_front / acquisition_cost : null
}

/* --------------------------------------------------------------- Model 2: information goods */

export type InformationGoodState = 'NO_BREAKEVEN' | 'PROFIT' | 'LOSS' | 'BREAKEVEN'

export interface InformationGoodResult {
  average_cost: number | null
  profit: number
  breakeven_copies: number | null
  state: InformationGoodState
}

/** AC(q) = F/q + c; profit = q (p - c) - F; break-even q* = F/(p - c) when p > c (else NO_BREAKEVEN). */
export function informationGood(first_copy_cost: number, marginal_cost: number, price: number, copies: number): InformationGoodResult {
  check(finite(first_copy_cost, marginal_cost, price, copies), 'inputs must be finite')
  check(first_copy_cost >= 0 && marginal_cost >= 0 && price >= 0 && copies >= 0, 'invalid domain')
  const F = first_copy_cost
  const c = marginal_cost
  const p = price
  const q = copies
  const profit = q * (p - c) - F
  const ac = q > 0 ? F / q + c : null
  let st: InformationGoodState
  let be: number | null
  if (p <= c) {
    st = 'NO_BREAKEVEN'
    be = null
  } else {
    be = F / (p - c)
    const tol = EPS * Math.max(1, F, q * p)
    st = profit > tol ? 'PROFIT' : profit < -tol ? 'LOSS' : 'BREAKEVEN'
  }
  return { average_cost: ac, profit, breakeven_copies: be, state: st }
}

export type LockInState = 'PROFITABLE' | 'ZERO_MARGIN' | 'LOSS'

export interface LockInResult {
  max_price: number
  margin: number
  pv_rent: number
  per_period_premium: number | null
  state: LockInState
}

/**
 * Shapiro & Varian lock-in. max_price = rival + S + A applies to a single, last purchase; the relationship rent is the
 * present value S + A, i.e. a per-period premium of about discount * (S + A) in perpetuity (null without a discount).
 */
export function lockIn(
  rival_price: number,
  marginal_cost: number,
  switching_cost: number,
  advantage = 0,
  discount: number | null = null,
): LockInResult {
  check(
    finite(rival_price, marginal_cost, switching_cost, advantage) && Math.min(rival_price, marginal_cost, switching_cost, advantage) >= 0,
    'inputs must be >= 0',
  )
  const pmax = rival_price + switching_cost + advantage
  const m = pmax - marginal_cost
  const tol = EPS * Math.max(1, pmax)
  if (discount !== null && discount !== undefined) check(finite(discount) && discount > 0 && discount < 1, 'discount must be in (0, 1)')
  const rent = switching_cost + advantage
  return {
    max_price: pmax,
    margin: m,
    pv_rent: rent,
    per_period_premium: discount !== null && discount !== undefined ? discount * rent : null,
    state: m > tol ? 'PROFITABLE' : Math.abs(m) <= tol ? 'ZERO_MARGIN' : 'LOSS',
  }
}

export type VersioningState = 'VERSIONING_BETTER' | 'EQUAL' | 'SINGLE_BETTER'

export interface VersioningResult {
  single_profit: number
  single_price: number
  premium_price: number
  basic_price: number
  versioned_profit: number
  gain: number
  low_prefers_basic: boolean
  state: VersioningState
}

/** Two-version pricing with a binding incentive constraint. Throws RangeError if the valuation ordering is violated. */
export function versioning(
  n_high: number,
  n_low: number,
  high_premium: number,
  high_basic: number,
  low_premium: number,
  low_basic: number,
  marginal_cost = 0,
): VersioningResult {
  const xs = [n_high, n_low, high_premium, high_basic, low_premium, low_basic, marginal_cost]
  check(xs.every((x) => finite(x) && x >= 0), 'inputs must be >= 0')
  check(
    high_premium >= high_basic && low_premium >= low_basic && high_premium >= low_premium && high_basic >= low_basic &&
      high_premium - high_basic >= low_premium - low_basic,
    'valuations violate the stated ordering',
  )
  const c = marginal_cost
  const sHigh = n_high * (high_premium - c)
  const sAll = (n_high + n_low) * (low_premium - c)
  const single = Math.max(sHigh, sAll)
  const singlePrice = sHigh >= sAll ? high_premium : low_premium
  const pPrem = high_premium - (high_basic - low_basic)
  const lowPrefersBasic = low_basic - low_basic >= low_premium - pPrem - 1e-12
  const vers = n_low * (low_basic - c) + n_high * (pPrem - c)
  const tol = EPS * Math.max(1, Math.abs(single), Math.abs(vers))
  const st: VersioningState = vers > single + tol ? 'VERSIONING_BETTER' : Math.abs(vers - single) <= tol ? 'EQUAL' : 'SINGLE_BETTER'
  return {
    single_profit: single,
    single_price: singlePrice,
    premium_price: pPrem,
    basic_price: low_basic,
    versioned_profit: vers,
    gain: vers - single,
    low_prefers_basic: lowPrefersBasic,
    state: st,
  }
}

/* --------------------------------------------------------------- Model 3: royalty stream */

export type RoyaltyState = 'WORTH_IT' | 'BREAKEVEN' | 'NOT_WORTH_IT'

export interface RoyaltyResult {
  royalties: number[]
  total: number
  pv: number
  npv: number
  state: RoyaltyState
}

/** royalty_t = max(guarantee, rate * price * units0 * (1 - decay)^(t-1)); pv discounted at `discount`; npv = pv - upfront. */
export function royaltyStream(
  units0: number,
  price: number,
  rate: number,
  decay: number,
  years: number,
  discount: number,
  guarantee = 0,
  upfront_cost = 0,
): RoyaltyResult {
  check(finite(units0, price, rate, decay, discount, guarantee, upfront_cost), 'inputs must be finite')
  check(
    units0 >= 0 && price >= 0 && rate >= 0 && rate <= 1 && decay >= 0 && decay <= 1 && discount > -1 && discount < 1 &&
      guarantee >= 0 && upfront_cost >= 0,
    'invalid domain',
  )
  check(isInt(years) && years >= 0 && years <= 50, 'years must be an integer in [0, 50]')
  const roy: number[] = []
  let pv = 0
  for (let t = 1; t <= years; t++) {
    const r = Math.max(guarantee, rate * price * units0 * (1 - decay) ** (t - 1))
    roy.push(r)
    pv += r / (1 + discount) ** t
  }
  const npv = pv - upfront_cost
  const tol = EPS * Math.max(1, pv, upfront_cost)
  return {
    royalties: roy,
    total: roy.reduce((a, b) => a + b, 0),
    pv,
    npv,
    state: npv > tol ? 'WORTH_IT' : Math.abs(npv) <= tol ? 'BREAKEVEN' : 'NOT_WORTH_IT',
  }
}

export interface GuaranteeVariants {
  pv_yearly_floor: number
  pv_walk_away: number
  walk_away_exit_year: number | null
  pv_cumulative: number
  cumulative_shortfall: number
}

/** Three readings of a minimum guarantee: yearly floor (upper bound), walk-away (Key), cumulative (Raugust). */
export function royaltyGuaranteeVariants(
  units0: number,
  price: number,
  rate: number,
  decay: number,
  years: number,
  discount: number,
  guarantee: number,
): GuaranteeVariants {
  check(
    finite(units0, price, rate, decay, discount, guarantee) && units0 >= 0 && price >= 0 && rate >= 0 && rate <= 1 &&
      decay >= 0 && decay <= 1 && discount > -1 && discount < 1 && guarantee >= 0 && isInt(years) && years >= 0 && years <= 50,
    'invalid input',
  )
  const roy: number[] = []
  const df: number[] = []
  for (let t = 1; t <= years; t++) {
    roy.push(rate * price * units0 * (1 - decay) ** (t - 1))
    df.push((1 + discount) ** -t)
  }
  let floor = 0
  for (let i = 0; i < roy.length; i++) floor += Math.max(guarantee, roy[i]) * df[i]
  let walk = 0
  let exitYear: number | null = null
  for (let i = 0; i < roy.length; i++) {
    if (roy[i] < guarantee) {
      exitYear = i + 1
      break
    }
    walk += roy[i] * df[i]
  }
  const totalRoy = roy.reduce((a, b) => a + b, 0)
  const shortfall = Math.max(guarantee * years - totalRoy, 0)
  let discounted = 0
  for (let i = 0; i < roy.length; i++) discounted += roy[i] * df[i]
  const cum = discounted + (years > 0 ? shortfall * df[df.length - 1] : 0)
  return { pv_yearly_floor: floor, pv_walk_away: walk, walk_away_exit_year: exitYear, pv_cumulative: cum, cumulative_shortfall: shortfall }
}

/* --------------------------------------------------------------- Model 4: content library */

export interface ContentLibraryResult {
  visits: number[]
  income: number[]
  steady_state_visits: number | null
  steady_state_income: number | null
  half_life_months: number | null
  state: 'STEADY_STATE' | 'NO_STEADY_STATE'
}

/** V_{t+1} = (1 - decay) V_t + items * v0 (publication stops after `stop_after` months). Arrays have `months` entries. */
export function contentLibrary(
  items_per_month: number,
  visits_per_item0: number,
  monthly_decay: number,
  revenue_per_visit: number,
  months: number,
  stop_after: number | null = null,
): ContentLibraryResult {
  check(finite(items_per_month, visits_per_item0, monthly_decay, revenue_per_visit), 'inputs must be finite')
  check(items_per_month >= 0 && visits_per_item0 >= 0 && monthly_decay >= 0 && monthly_decay <= 1 && revenue_per_visit >= 0, 'invalid domain')
  check(isInt(months) && months >= 1 && months <= 240, 'months must be an integer in [1, 240]')
  const stop = stop_after === undefined ? null : stop_after
  check(stop === null || (isInt(stop) && stop >= 0 && stop <= months), 'stop_after invalid')
  const V: number[] = []
  const inc: number[] = []
  let v = 0
  for (let t = 1; t <= months; t++) {
    const pub = stop === null || t <= stop ? items_per_month : 0
    v = (1 - monthly_decay) * v + pub * visits_per_item0
    V.push(v)
    inc.push(v * revenue_per_visit)
  }
  const ss = monthly_decay > 0 ? (items_per_month * visits_per_item0) / monthly_decay : null
  let hl: number | null
  if (monthly_decay === 0) hl = null
  else if (monthly_decay === 1) hl = 0
  else hl = Math.log(2) / -Math.log(1 - monthly_decay)
  return {
    visits: V,
    income: inc,
    steady_state_visits: ss,
    steady_state_income: ss !== null ? ss * revenue_per_visit : null,
    half_life_months: hl,
    state: monthly_decay > 0 ? 'STEADY_STATE' : 'NO_STEADY_STATE',
  }
}

/* --------------------------------------------------------------- Model 5: price of a passive income */

export type PassiveIncomeState = 'UNDEFINED' | 'NO_NET_INCOME' | 'OK'

export interface PassiveIncomePriceResult {
  value: number | null
  g_net: number
  net_cash: number
  yield_on_price: number | null
  state: PassiveIncomeState
}

/** V = (annual_cash - maintenance) / (r - g_net), g_net = (1 - decay)(1 + growth) - 1; UNDEFINED when r <= g_net. */
export function passiveIncomePrice(
  annual_cash: number,
  required_return: number,
  decay = 0,
  growth = 0,
  maintenance = 0,
): PassiveIncomePriceResult {
  check(finite(annual_cash, required_return, decay, growth, maintenance), 'inputs must be finite')
  check(
    annual_cash >= 0 && maintenance >= 0 && required_return > -1 && required_return < 1 && decay >= 0 && decay <= 1 && growth > -1 && growth < 1,
    'invalid domain',
  )
  const g = (1 - decay) * (1 + growth) - 1
  const net = annual_cash - maintenance
  if (required_return <= g + EPS) return { value: null, g_net: g, net_cash: net, yield_on_price: null, state: 'UNDEFINED' }
  const v = net / (required_return - g)
  return { value: v, g_net: g, net_cash: net, yield_on_price: required_return - g, state: net <= 0 ? 'NO_NET_INCOME' : 'OK' }
}

/* --------------------------------------------------------------- Model 6: build or work */

export type BuildOrWorkState = 'BUILD' | 'INDIFFERENT' | 'WORK'
export type BreakevenPState = 'REACHABLE' | 'NOT_REACHABLE'

export interface BuildOrWorkResult {
  npv: number
  breakeven_cash0: number | null
  breakeven_p: number | null
  breakeven_p_state: BreakevenPState | null
  total_cash: number
  passive_share: number | null
  hourly_return: number | null
  expected_hourly_return: number | null
  state: BuildOrWorkState
}

/**
 * Expected NPV of building an asset (build hours valued at `wage`, plus capital) that yields cash0 (1 - decay)^(t-1) if it
 * works (probability p_success; if it fails the build cost is lost and there is no cash and no upkeep).
 */
export function buildOrWork(
  build_hours: number,
  wage: number,
  capital: number,
  cash0: number,
  decay: number,
  upkeep_hours_per_year: number,
  discount: number,
  years: number,
  p_success = 1,
): BuildOrWorkResult {
  check(finite(build_hours, wage, capital, cash0, decay, upkeep_hours_per_year, discount), 'inputs must be finite')
  check(
    build_hours >= 0 && wage >= 0 && capital >= 0 && cash0 >= 0 && decay >= 0 && decay <= 1 && upkeep_hours_per_year >= 0 &&
      discount > -1 && discount < 1,
    'invalid domain',
  )
  check(isInt(years) && years >= 0 && years <= 50, 'years must be an integer in [0, 50]')
  check(finite(p_success) && p_success >= 0 && p_success <= 1, 'p_success must be in [0, 1]')
  let A = 0
  let U = 0
  let totalCash = 0
  for (let t = 1; t <= years; t++) {
    A += (1 - decay) ** (t - 1) / (1 + discount) ** t
    U += 1 / (1 + discount) ** t
    totalCash += cash0 * (1 - decay) ** (t - 1)
  }
  const cost0 = build_hours * wage + capital
  const bracket = cash0 * A - upkeep_hours_per_year * wage * U
  const npv = p_success * bracket - cost0
  const be = A > 0 && p_success > 0 ? (cost0 / p_success + upkeep_hours_per_year * wage * U) / A : null
  const beP = bracket > 0 ? cost0 / bracket : null
  const upTotal = upkeep_hours_per_year * years
  const hours = build_hours + upTotal
  const tol = EPS * Math.max(1, cost0, cash0 * A)
  const expHours = build_hours + p_success * upTotal
  return {
    npv,
    breakeven_cash0: be,
    breakeven_p: beP,
    breakeven_p_state: beP === null ? null : beP <= 1 ? 'REACHABLE' : 'NOT_REACHABLE',
    total_cash: totalCash,
    passive_share: hours > 0 ? 1 - upTotal / hours : null,
    hourly_return: hours > 0 ? (totalCash - capital) / hours : null,
    expected_hourly_return: expHours > 0 ? (p_success * totalCash - capital) / expHours : null,
    state: npv > tol ? 'BUILD' : Math.abs(npv) <= tol ? 'INDIFFERENT' : 'WORK',
  }
}
