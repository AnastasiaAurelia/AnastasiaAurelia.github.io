/**
 * "What If You Were Your Own Bank?" — mathematical models.
 *
 * Line-by-line port of the private Python reference model (article workspace
 * articles/08-how-to-become-your-own-bank/verification/model.py). Parity is checked case by case against a
 * fixture generated FROM the Python model (src/lib/__tests__/fixtures/your-own-bank-parity.json).
 *
 * Conventions (identical to Python): rates are decimals; money in currency-neutral units; invalid input throws
 * RangeError (Python: ValueError); undefined results are null (Python: None); result keys keep the snake_case names.
 * Illustrative inputs only: no insurer's product, rate or contract is modelled, and nothing here is financial,
 * insurance or tax advice.
 */

export const EPS = 1e-12

function check(cond: boolean, msg: string): void {
  if (!cond) throw new RangeError(msg)
}

function finite(...xs: unknown[]): boolean {
  return xs.every((x) => typeof x === 'number' && Number.isFinite(x))
}

const isInt = (x: unknown): x is number => typeof x === 'number' && Number.isInteger(x)

/* ------------------------------------------------------------------ Model 1: financing costs */

export type Verdict1 = 'BORROW_CHEAPER' | 'PAY_CASH_CHEAPER' | 'EQUAL'
export type Verdict2 = 'LOAN_CHEAPER' | 'WITHDRAW_CHEAPER' | 'EQUAL'
export type FinancingKeys = 'pay_cash' | 'bank_loan' | 'withdraw_from_policy' | 'policy_loan'

export interface FinancingResult {
  shortfall: Record<FinancingKeys, number>
  excess_cost: Record<FinancingKeys, number>
  effective_rate: Record<FinancingKeys, number | null>
  state: 'OK' | 'NO_HORIZON'
  investment_pool_verdict: Verdict1
  policy_pool_verdict: Verdict2
}

export function financingCosts(
  price: number,
  years: number,
  r_alt: number,
  i_bank: number,
  i_policy: number,
  c_policy: number,
  c_loaned: number | null = null,
): FinancingResult {
  const cl = c_loaned === null || c_loaned === undefined ? c_policy : c_loaned
  check(finite(price, years, r_alt, i_bank, i_policy, c_policy, cl), 'inputs must be finite')
  check(price > 0 && years >= 0 && years <= 60, 'price > 0 and years in [0, 60]')
  for (const x of [r_alt, i_bank, i_policy, c_policy, cl]) check(x > -1 && x < 1, 'rates must be in (-1, 1)')
  const f = (r: number) => (1 + r) ** years
  const s: Record<FinancingKeys, number> = {
    pay_cash: price * f(r_alt),
    bank_loan: price * f(i_bank),
    withdraw_from_policy: price * f(c_policy),
    policy_loan: price * f(i_policy) - price * (f(cl) - f(c_policy)),
  }
  const keys = Object.keys(s) as FinancingKeys[]
  const excess = {} as Record<FinancingKeys, number>
  for (const k of keys) excess[k] = s[k] - price
  const eff = {} as Record<FinancingKeys, number | null>
  for (const k of keys) eff[k] = years === 0 ? null : s[k] > 0 ? (s[k] / price) ** (1 / years) - 1 : null
  const tol = EPS * price * Math.max(1.0, f(Math.max(r_alt, i_bank)))
  const d1 = s.bank_loan - s.pay_cash
  const d2 = s.policy_loan - s.withdraw_from_policy
  return {
    shortfall: s,
    excess_cost: excess,
    effective_rate: eff,
    state: years === 0 ? 'NO_HORIZON' : 'OK',
    investment_pool_verdict: d1 < -tol ? 'BORROW_CHEAPER' : d1 > tol ? 'PAY_CASH_CHEAPER' : 'EQUAL',
    policy_pool_verdict: d2 < -tol ? 'LOAN_CHEAPER' : d2 > tol ? 'WITHDRAW_CHEAPER' : 'EQUAL',
  }
}

/* ------------------------------------------------------------------ Model 2: cash value path */

export interface CashValueResult {
  cash_value: number[]
  premiums_paid: number[]
  gap: number[]
  irr: (number | null)[]
  breakeven_year: number | null
  state: 'OK' | 'NOT_WITHIN_HORIZON'
}

/** Rate g with sum_{k=1..n} premium (1+g)^(n-k+1) = value (premiums at the start of each year). null if value <= 0. */
function irrLevel(premium: number, n: number, value: number): number | null {
  if (value <= 0) return null
  const fv = (g: number) => {
    let s = 0
    for (let k = 1; k <= n; k++) s += premium * (1 + g) ** (n - k + 1)
    return s
  }
  let lo = -0.9999
  let hi = 1.0
  if (fv(lo) > value) return -0.9999
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2
    if (fv(mid) < value) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}

export function cashValuePath(
  premium: number,
  years: number,
  credit_rate: number,
  first_year_load: number,
  later_load: number,
  annual_fee = 0.0,
): CashValueResult {
  check(finite(premium, credit_rate, first_year_load, later_load, annual_fee), 'inputs must be finite')
  check(
    premium > 0 && credit_rate > -1 && credit_rate < 1 && first_year_load >= 0 && first_year_load <= 1 &&
      later_load >= 0 && later_load <= 1 && annual_fee >= 0,
    'invalid domain',
  )
  check(isInt(years) && years >= 1 && years <= 60, 'years must be an integer in [1, 60]')
  let cv = 0.0
  const cvs: number[] = []
  const paid: number[] = []
  const irr: (number | null)[] = []
  for (let k = 0; k < years; k++) {
    const load = k === 0 ? first_year_load : later_load
    cv = Math.max(0.0, (cv + premium * (1 - load)) * (1 + credit_rate) - annual_fee)
    cvs.push(cv)
    paid.push(premium * (k + 1))
    irr.push(irrLevel(premium, k + 1, cv))
  }
  let be: number | null = null
  for (let t = 0; t < years; t++) {
    if (cvs[t] >= paid[t] - EPS * paid[t]) {
      be = t + 1
      break
    }
  }
  return {
    cash_value: cvs,
    premiums_paid: paid,
    gap: cvs.map((a, i) => a - paid[i]),
    irr,
    breakeven_year: be,
    state: be !== null ? 'OK' : 'NOT_WITHIN_HORIZON',
  }
}

/* ------------------------------------------------------------------ Model 3: loan clock */

export type LoanClockState = 'AT_LIMIT_NOW' | 'REPAID' | 'NEVER' | 'LIMIT_REACHED' | 'NOT_WITHIN_HORIZON'

export interface LoanClockResult {
  value_path: number[]
  loan_path: number[]
  t_star: number | null
  year: number | null
  state: LoanClockState
}

export function loanClock(
  cash_value: number,
  loan: number,
  i_loan: number,
  c_credit: number,
  max_ratio = 1.0,
  repayment = 0.0,
  horizon = 60,
): LoanClockResult {
  check(finite(cash_value, loan, i_loan, c_credit, max_ratio, repayment), 'inputs must be finite')
  check(
    cash_value > 0 && loan >= 0 && i_loan > -1 && i_loan < 1 && c_credit > -1 && c_credit < 1 && max_ratio > 0 &&
      max_ratio <= 1 && repayment >= 0,
    'invalid domain',
  )
  check(isInt(horizon) && horizon >= 1 && horizon <= 100, 'horizon must be an integer in [1, 100]')
  const V = [cash_value]
  const L = [loan]
  for (let t = 0; t < horizon; t++) {
    V.push(V[V.length - 1] * (1 + c_credit))
    L.push(Math.max(0.0, L[L.length - 1] * (1 + i_loan) - repayment))
  }
  const res: LoanClockResult = { value_path: V, loan_path: L, t_star: null, year: null, state: 'NEVER' }
  if (loan >= max_ratio * cash_value) {
    res.t_star = 0.0
    res.year = 0
    res.state = 'AT_LIMIT_NOW'
    return res
  }
  if (repayment === 0 && loan === 0) {
    res.state = 'NEVER'
    return res
  }
  if (repayment === 0) {
    if (i_loan <= c_credit) {
      res.state = 'NEVER'
      return res
    }
    const t = Math.log((max_ratio * cash_value) / loan) / Math.log((1 + i_loan) / (1 + c_credit))
    res.t_star = t
    const yr = Math.ceil(t - 1e-12)
    res.year = yr
    res.state = yr <= horizon ? 'LIMIT_REACHED' : 'NOT_WITHIN_HORIZON'
    return res
  }
  for (let t = 1; t <= horizon; t++) {
    if (L[t] <= 0) {
      res.year = t
      res.state = 'REPAID'
      return res
    }
    if (L[t] >= max_ratio * V[t]) {
      res.year = t
      res.state = 'LIMIT_REACHED'
      return res
    }
  }
  res.state = 'NOT_WITHIN_HORIZON'
  return res
}

/* ------------------------------------------------------------------ Model 4: credit creation */

export interface IsolatedExpansion {
  loans: number
  created: number
  multiplier_on_deposit: number | null
}

export function isolatedBankExpansion(d: number, c: number, k: number): IsolatedExpansion {
  check(finite(d, c, k) && d >= 0 && c > 0 && c <= 1 && k >= 0 && k <= 1, 'invalid domain')
  const x = (d * (1 - c)) / (1 - k * (1 - c))
  return { loans: x, created: x - d * (1 - c), multiplier_on_deposit: d > 0 ? x / d : null }
}

export function systemExpansion(d: number, c: number): { loans: number; deposits: number } {
  check(finite(d, c) && d >= 0 && c > 0 && c <= 1, 'invalid domain')
  return { loans: (d * (1 - c)) / c, deposits: d / c }
}

export function personalLendingCapacity(own_funds: number, reserve_share = 0.0): { max_loan: number; created: number } {
  check(finite(own_funds, reserve_share) && own_funds >= 0 && reserve_share >= 0 && reserve_share <= 1, 'invalid domain')
  return { max_loan: own_funds * (1 - reserve_share), created: 0.0 }
}

/* ------------------------------------------------------------------ Model 5: liquidity runway */

export interface RunwayResult {
  months_covered: number
  months_by_tier: number[]
  drawn_by_tier: number[]
  uncovered: number
  interest_cost: number
  state: 'COVERED' | 'SHORT'
}

export function liquidityRunway(
  monthly_shortfall: number,
  cash: number,
  policy_cash_value: number,
  loan_ratio: number,
  policy_loan_rate: number,
  credit_line = 0.0,
  credit_rate = 0.0,
  months_needed = 6,
): RunwayResult {
  check(
    finite(monthly_shortfall, cash, policy_cash_value, loan_ratio, policy_loan_rate, credit_line, credit_rate),
    'inputs must be finite',
  )
  check(
    monthly_shortfall > 0 && cash >= 0 && policy_cash_value >= 0 && loan_ratio >= 0 && loan_ratio <= 1 &&
      policy_loan_rate >= 0 && policy_loan_rate < 1 && credit_line >= 0 && credit_rate >= 0 && credit_rate < 1,
    'invalid domain',
  )
  check(isInt(months_needed) && months_needed >= 1 && months_needed <= 60, 'months_needed must be an integer in [1, 60]')
  const caps = [cash, policy_cash_value * loan_ratio, credit_line]
  const rates = [0.0, policy_loan_rate, credit_rate]
  const need = monthly_shortfall * months_needed
  const drawn: number[] = []
  let left = need
  for (const cap of caps) {
    const x = Math.min(cap, left)
    drawn.push(x)
    left -= x
  }
  let interest = 0.0
  const bal = [0.0, 0.0, 0.0]
  const rem = [...caps]
  for (let m = 0; m < months_needed; m++) {
    let needM = monthly_shortfall
    for (let j = 0; j < 3; j++) {
      const x = Math.min(rem[j], needM)
      rem[j] -= x
      bal[j] += x
      needM -= x
    }
    let add = 0
    for (let j = 0; j < 3; j++) add += (bal[j] * rates[j]) / 12
    interest += add
  }
  const total = caps[0] + caps[1] + caps[2]
  return {
    months_covered: total / monthly_shortfall,
    months_by_tier: caps.map((c) => c / monthly_shortfall),
    drawn_by_tier: drawn,
    uncovered: Math.max(0.0, left),
    interest_cost: interest,
    state: left <= EPS * need ? 'COVERED' : 'SHORT',
  }
}

/* ------------------------------------------------------------------ Model 6: repay yourself */

export function levelPayment(principal: number, rate: number, n: number): number {
  check(finite(principal, rate) && principal >= 0 && rate > -1 && rate < 1, 'invalid domain')
  check(isInt(n) && n >= 1 && n <= 60, 'n must be an integer in [1, 60]')
  if (Math.abs(rate) < EPS) return principal / n
  return (principal * rate) / (1 - (1 + rate) ** -n)
}

export type RepayState = 'LOAN_ROUTE_RICHER' | 'WITHDRAW_ROUTE_RICHER' | 'EQUAL'

export interface RepayResult {
  payment: number
  end_value_loan_route: number
  end_value_withdraw_route: number
  difference: number
  total_interest: number
  state: RepayState
}

export function repayYourself(
  price: number,
  years: number,
  i_policy: number,
  c_policy: number,
  c_loaned: number | null = null,
): RepayResult {
  const cl = c_loaned === null || c_loaned === undefined ? c_policy : c_loaned
  check(
    finite(price, i_policy, c_policy, cl) && price > 0 && c_policy > -1 && c_policy < 1 && cl > -1 && cl < 1,
    'invalid domain',
  )
  const P = levelPayment(price, i_policy, years)
  const A = price * (1 + cl) ** years
  const B = Math.abs(c_policy) < EPS ? P * years : (P * ((1 + c_policy) ** years - 1)) / c_policy
  const tol = EPS * Math.max(1.0, Math.abs(A))
  const st: RepayState = A - B > tol ? 'LOAN_ROUTE_RICHER' : A - B < -tol ? 'WITHDRAW_ROUTE_RICHER' : 'EQUAL'
  return {
    payment: P,
    end_value_loan_route: A,
    end_value_withdraw_route: B,
    difference: A - B,
    total_interest: P * years - price,
    state: st,
  }
}

export function annuityDueFv(payment: number, rate: number, n: number): number {
  check(finite(payment, rate) && payment >= 0 && rate > -1 && rate < 1, 'invalid domain')
  check(isInt(n) && n >= 0 && n <= 100, 'n must be an integer in [0, 100]')
  if (Math.abs(rate) < EPS) return payment * n
  return ((payment * ((1 + rate) ** n - 1)) / rate) * (1 + rate)
}

export type SpreadState = 'SPREAD_COST' | 'NO_OVERLAP' | 'NO_SPREAD'

export interface SpreadResult {
  overlap: number
  annual_spread_cost: number
  interest_bill: number
  spread_share_of_interest: number | null
  state: SpreadState
}

export function spreadCost(savings: number, debt: number, i_debt: number, r_savings: number): SpreadResult {
  check(
    finite(savings, debt, i_debt, r_savings) && savings >= 0 && debt >= 0 && i_debt > -1 && i_debt < 1 &&
      r_savings > -1 && r_savings < 1,
    'invalid domain',
  )
  const overlap = Math.min(savings, debt)
  const cost = (i_debt - r_savings) * overlap
  const interest = i_debt * debt
  const st: SpreadState = overlap === 0 ? 'NO_OVERLAP' : i_debt > r_savings ? 'SPREAD_COST' : 'NO_SPREAD'
  return {
    overlap,
    annual_spread_cost: cost,
    interest_bill: interest,
    spread_share_of_interest: interest > 0 ? cost / interest : null,
    state: st,
  }
}
