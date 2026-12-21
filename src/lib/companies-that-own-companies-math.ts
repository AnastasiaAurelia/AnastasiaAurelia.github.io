/**
 * "Control Multiplied, Ownership Divided" — mathematical models (Article 06).
 *
 * Line-by-line port of the private Python reference model (article workspace
 * verification/model.py). Parity is checked case by case against a fixture generated FROM the
 * Python model (src/lib/__tests__/fixtures/companies-that-own-companies-parity.json).
 *
 * Conventions (identical to Python):
 * - Fractions are decimals (0.25 = 25%). Result keys keep the Python snake_case names.
 * - Invalid input throws RangeError (Python: ValueError). Undefined / inapplicable results are null (Python: None).
 * - Named states are returned as strings; functions never return NaN or Infinity.
 * - Nothing here is legal or tax advice; tax rates are user inputs, never statements of any jurisdiction's law.
 */

export const EPS = 1e-12

function check(cond: boolean, msg: string): void {
  if (!cond) throw new RangeError(msg)
}

function finite(...xs: unknown[]): boolean {
  return xs.every((x) => typeof x === 'number' && Number.isFinite(x))
}

function fracs(xs: unknown, name: string, loOpen = false): void {
  check(Array.isArray(xs) && xs.length >= 1, `${name} must be a non-empty list`)
  for (const x of xs as unknown[]) {
    check(finite(x) && (loOpen ? (x as number) > 0 && (x as number) <= 1 : (x as number) >= 0 && (x as number) <= 1), `${name} entries out of range`)
  }
}

const prod = (xs: number[]): number => xs.reduce((a, b) => a * b, 1)
const sum = (xs: number[]): number => xs.reduce((a, b) => a + b, 0)

/* ------------------------------------------------------------------ Model 1: ownership chain */

export type ChainState = 'MAJORITY_CHAIN' | 'MINORITY_LINK'

export interface ChainRights {
  cash_flow: number
  control: number
  wedge: number
  leverage: number
  per_layer: number[]
  minority_links: number[]
  state: ChainState
}

/** Cash-flow right = product of stakes; control = weakest link; a link is a majority only if strictly > threshold. */
export function chainRights(stakes: number[], threshold = 0.5): ChainRights {
  fracs(stakes, 'stakes', true)
  check(finite(threshold) && threshold > 0 && threshold < 1, 'threshold must be in (0, 1)')
  const per: number[] = []
  let acc = 1.0
  for (const a of stakes) {
    acc *= a
    per.push(acc)
  }
  const cf = acc
  const ctl = Math.min(...stakes)
  const weak: number[] = []
  stakes.forEach((a, i) => {
    if (!(a > threshold)) weak.push(i)
  })
  return {
    cash_flow: cf,
    control: ctl,
    wedge: ctl / cf,
    leverage: 1 / cf,
    per_layer: per,
    minority_links: weak,
    state: weak.length === 0 ? 'MAJORITY_CHAIN' : 'MINORITY_LINK',
  }
}

/** Hadley's rule of thumb: with `stake` of each company, each level controls 1/stake times the capital above. */
export function hadleyDoubling(levels: number, stake = 0.51): { cash_flow: number; multiple: number } {
  check(Number.isInteger(levels) && levels >= 1 && levels <= 20, 'levels must be an integer in [1, 20]')
  check(finite(stake) && stake > 0.5 && stake <= 1, 'stake must be in (0.5, 1]')
  return { cash_flow: stake ** levels, multiple: stake ** -levels }
}

/** Capital needed to hold `control_fraction` of the votes when only `voting_share_of_capital` of the capital votes. */
export function dualClassCapital(
  voting_share_of_capital: number,
  control_fraction = 0.5,
): { capital_share: number; leverage: number | null } {
  check(finite(voting_share_of_capital, control_fraction), 'inputs must be finite')
  check(voting_share_of_capital > 0 && voting_share_of_capital <= 1 && control_fraction > 0 && control_fraction <= 1, 'invalid domain')
  const cap = control_fraction * voting_share_of_capital
  return { capital_share: cap, leverage: cap > 0 ? control_fraction / cap : null }
}

/* ------------------------------------------------------------------ Model 2: dividends up the chain */

export interface DividendFlow {
  owner_cash: number
  owner_share_of_profit: number | null
  retained_by_layer: number[]
  minority_leak: number[]
  tax_by_layer: number[]
  direct_equivalent: number
  cash_gap_vs_direct: number
  group_retained: number
  cash_flow_right: number
  state: 'NO_PROFIT' | 'OK'
}

/**
 * Cash a top owner receives from `profit` earned by the bottom company. `stakes` = [a1..an] (a1 = owner's stake in the
 * top company); `payouts` = bottom-up payout ratios; `layer_taxes` = bottom-up tax on intercorporate dividends
 * (length n - 1); `personal_tax` = owner's tax on the dividend received.
 */
export function dividendFlow(
  profit: number,
  stakes: number[],
  payouts: number[],
  layer_taxes: number[],
  personal_tax = 0.0,
): DividendFlow {
  check(finite(profit) && profit >= 0, 'profit must be >= 0')
  fracs(stakes, 'stakes', true)
  fracs(payouts, 'payouts')
  check(payouts.length === stakes.length, 'payouts must have one entry per company (len(stakes))')
  check(Array.isArray(layer_taxes) && layer_taxes.length === stakes.length - 1, 'layer_taxes length must be len(stakes)-1')
  if (layer_taxes.length > 0) fracs(layer_taxes, 'layer_taxes')
  check(finite(personal_tax) && personal_tax >= 0 && personal_tax <= 1, 'personal_tax must be in [0, 1]')
  const stBottomUp = [...stakes].reverse()
  let D = payouts[0] * profit
  const retained = [profit - D]
  const leak: number[] = []
  const tax: number[] = []
  for (let k = 1; k < stakes.length; k++) {
    const aBelow = stBottomUp[k - 1]
    const received = aBelow * D
    leak.push((1 - aBelow) * D)
    const t = layer_taxes[k - 1] * received
    tax.push(t)
    const after = received - t
    D = payouts[k] * after
    retained.push(after - D)
  }
  const aTop = stBottomUp[stBottomUp.length - 1]
  leak.push((1 - aTop) * D)
  const gross = aTop * D
  const ptax = personal_tax * gross
  const owner = gross - ptax
  tax.push(ptax)
  const cf = prod(stakes)
  const direct = cf * payouts[0] * profit * (1 - personal_tax)
  return {
    owner_cash: owner,
    owner_share_of_profit: profit > 0 ? owner / profit : null,
    retained_by_layer: retained,
    minority_leak: leak,
    tax_by_layer: tax,
    direct_equivalent: direct,
    cash_gap_vs_direct: direct - owner,
    group_retained: sum(retained),
    cash_flow_right: cf,
    state: profit === 0 ? 'NO_PROFIT' : 'OK',
  }
}

/* ------------------------------------------------------------------ Model 3: cross-shareholdings */

/** Gaussian elimination with partial pivoting (private helper, as in Python `_solve`). */
function solve(M: number[][], b: number[]): number[] {
  const n = b.length
  const A = M.map((row, i) => [...row, b[i]])
  for (let c = 0; c < n; c++) {
    let p = c
    for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r
    check(Math.abs(A[p][c]) > EPS, 'singular system')
    ;[A[c], A[p]] = [A[p], A[c]]
    for (let r = 0; r < n; r++) {
      if (r !== c) {
        const f = A[r][c] / A[c][c]
        A[r] = A[r].map((x, j) => x - f * A[c][j])
      }
    }
  }
  return A.map((row, i) => row[n] / row[i])
}

export interface CrossHoldings {
  values: number[] | null
  sum_market_values: number | null
  real_assets: number
  outside_shares: number[]
  overstatement: number | null
  state: 'OK' | 'NO_OUTSIDE_OWNERS'
}

/** Equity values with cross-holdings: v = (I - C)^-1 a. n in 1..6. */
export function crossHoldings(own_assets: number[], C: number[][]): CrossHoldings {
  const n = own_assets.length
  check(n >= 1 && n <= 6 && C.length === n && C.every((r) => r.length === n), 'C must be n x n, n in 1..6')
  check(own_assets.every((a) => finite(a) && a >= 0), 'own_assets must be >= 0')
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) check(finite(C[i][j]) && C[i][j] >= 0 && C[i][j] <= 1, 'C entries must be in [0, 1]')
    check(C[i][i] === 0, 'a firm cannot hold its own shares in this model (C[i][i] must be 0)')
  }
  const col = Array.from({ length: n }, (_, j) => sum(C.map((row) => row[j])))
  const real = sum(own_assets)
  if (col.some((c) => c >= 1 - EPS)) {
    return {
      values: null,
      sum_market_values: null,
      real_assets: real,
      outside_shares: col.map((c) => 1 - c),
      overstatement: null,
      state: 'NO_OUTSIDE_OWNERS',
    }
  }
  const IC = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1.0 : 0.0) - C[i][j]))
  const v = solve(IC, own_assets.map((a) => Number(a)))
  const s = sum(v)
  return {
    values: v,
    sum_market_values: s,
    real_assets: real,
    outside_shares: col.map((c) => 1 - c),
    overstatement: real > 0 ? s / real - 1 : null,
    state: 'OK',
  }
}

/** Closed form for two firms each holding fraction x of the other. */
export function mutualPair(
  a_A: number,
  a_B: number,
  x: number,
): { v_A: number; v_B: number; sum_market_values: number; real_assets: number; overstatement: number; outside_value: number } {
  check(finite(a_A, a_B, x) && a_A >= 0 && a_B >= 0 && x >= 0 && x < 1, 'invalid domain')
  const d = 1 - x * x
  const vA = (a_A + x * a_B) / d
  const vB = (a_B + x * a_A) / d
  const real = a_A + a_B
  return {
    v_A: vA,
    v_B: vB,
    sum_market_values: vA + vB,
    real_assets: real,
    overstatement: x / (1 - x),
    outside_value: (1 - x) * (vA + vB),
  }
}

/** Phase A: in a symmetric ring where fraction s of each firm is held inside, the sum overstates by s / (1 - s). */
export function symmetricRingOverstatement(inside_fraction: number): number {
  check(finite(inside_fraction) && inside_fraction >= 0 && inside_fraction < 1, 'invalid input')
  return inside_fraction / (1 - inside_fraction)
}

/* ------------------------------------------------------------------ Model 4: tunnelling incentive */

export type TunnelingState = 'PROFITABLE' | 'INDIFFERENT' | 'UNPROFITABLE' | 'NO_TRANSFER'

export interface Tunneling {
  controller_gain: number
  minority_loss_low: number
  minority_gain_high: number
  value_destroyed: number
  breakeven_destroyed: number
  state: TunnelingState
}

/** Controller moves `transfer` from a company where it owns c_low into one where it owns c_high, losing `destroyed`. */
export function tunneling(transfer: number, c_low: number, c_high: number, destroyed = 0.0): Tunneling {
  check(finite(transfer, c_low, c_high, destroyed), 'inputs must be finite')
  check(transfer >= 0 && c_low > 0 && c_low <= 1 && c_high > 0 && c_high <= 1 && destroyed >= 0 && destroyed <= 1, 'invalid domain')
  const g = transfer * ((1 - destroyed) * c_high - c_low)
  const tol = EPS * Math.max(1.0, transfer)
  const st: TunnelingState =
    transfer === 0 ? 'NO_TRANSFER' : g > tol ? 'PROFITABLE' : g < -tol ? 'UNPROFITABLE' : 'INDIFFERENT'
  return {
    controller_gain: g,
    minority_loss_low: transfer * (1 - c_low),
    minority_gain_high: transfer * (1 - destroyed) * (1 - c_high),
    value_destroyed: transfer * destroyed,
    breakeven_destroyed: 1 - c_low / c_high,
    state: st,
  }
}

/* ------------------------------------------------------------------ Model 5: reinvest or pay out */

export type DeferralState = 'RETAIN_BETTER' | 'EQUAL' | 'PAYOUT_BETTER'

export interface ReinvestVsPayout {
  payout_wealth: number
  retain_wealth: number
  deferral_advantage: number
  deferred_tax_liability: number
  breakeven_overhead: number | null
  state: DeferralState
}

/** Regime A: one flat tax rate, no company-level tax. Bisection for the break-even overhead (200 iterations). */
export function reinvestVsPayout(
  r: number,
  tax: number,
  years: number,
  overhead = 0.0,
  r_alt: number | null = null,
): ReinvestVsPayout {
  check(
    finite(r, tax, years, overhead) && r > -1 && r <= 1 && tax >= 0 && tax <= 1 && years >= 0 && years <= 100 && overhead >= 0 && overhead < 1 && r - overhead > -1,
    'invalid domain',
  )
  check(r_alt === null || (finite(r_alt) && r_alt > -1 && r_alt <= 1), 'r_alt must be in (-1, 1]')
  const ro = r_alt === null ? r : r_alt
  const Wp = (1 + ro * (1 - tax)) ** years
  const g = (1 + r - overhead) ** years
  const Wr = 1 + (g - 1) * (1 - tax)
  const adv = Wr - Wp
  const tol = 1e-12 * Math.max(1.0, Math.abs(Wp))
  const advAt = (k: number) => 1 + ((1 + r - k) ** years - 1) * (1 - tax) - Wp
  let be: number | null = null
  if (years > 0 && advAt(0.0) > tol) {
    let lo = 0.0
    let hi = r + 1 - 1e-9
    if (advAt(hi) < 0) {
      for (let i = 0; i < 200; i++) {
        const mid = (lo + hi) / 2
        if (advAt(mid) > 0) lo = mid
        else hi = mid
      }
      be = (lo + hi) / 2
    }
  }
  const st: DeferralState = adv > tol ? 'RETAIN_BETTER' : adv < -tol ? 'PAYOUT_BETTER' : 'EQUAL'
  return {
    payout_wealth: Wp,
    retain_wealth: Wr,
    deferral_advantage: adv,
    deferred_tax_liability: tax * (g - 1),
    breakeven_overhead: be,
    state: st,
  }
}

export interface DeferralOptions {
  principalTaxedOnPayout?: boolean
  corpTaxAnnual?: number
  corpTaxLiquidation?: number
  stepUp?: boolean
}

/**
 * Phase A, generalised Equation 6 under explicit tax regimes (positional arguments follow the Python signature:
 * r, tau, years, overhead, principal_taxed_on_payout, corp_tax_annual, corp_tax_liquidation, step_up).
 */
export function deferralAdvantage(
  r: number,
  tau: number,
  years: number,
  overhead = 0.0,
  principal_taxed_on_payout = false,
  corp_tax_annual = 0.0,
  corp_tax_liquidation = 0.0,
  step_up = false,
): { w_pay: number; w_retain: number; advantage: number; state: DeferralState } {
  check(finite(r, tau, years, overhead, corp_tax_annual, corp_tax_liquidation), 'non-finite input')
  check(
    r > -1 && tau >= 0 && tau < 1 && years >= 0 && overhead >= 0 && corp_tax_annual >= 0 && corp_tax_annual < 1 && corp_tax_liquidation >= 0 && corp_tax_liquidation < 1,
    'invalid input',
  )
  const start = principal_taxed_on_payout ? 1 - tau : 1.0
  const wPay = start * (1 + r * (1 - tau)) ** years
  const g = 1 + r * (1 - corp_tax_annual) - overhead
  check(g > 0, 'growth factor must stay positive')
  let v = g ** years
  v = v - corp_tax_liquidation * Math.max(v - 1, 0.0)
  const basis = principal_taxed_on_payout ? 0.0 : 1.0
  const wRet = step_up ? v : v - tau * Math.max(v - basis, 0.0)
  const d = wRet - wPay
  const state: DeferralState = d > 1e-12 ? 'RETAIN_BETTER' : d < -1e-12 ? 'PAYOUT_BETTER' : 'EQUAL'
  return { w_pay: wPay, w_retain: wRet, advantage: d, state }
}

/** Smallest whole number of years at which retaining is strictly better (null if never within max_years). */
export function deferralBreakEvenYears(
  r: number,
  tau: number,
  max_years = 200,
  overhead = 0.0,
  principal_taxed_on_payout = false,
  corp_tax_annual = 0.0,
  corp_tax_liquidation = 0.0,
  step_up = false,
): number | null {
  check(Number.isInteger(max_years) && max_years >= 1 && max_years <= 1000, 'invalid max_years')
  for (let t = 1; t <= max_years; t++) {
    if (deferralAdvantage(r, tau, t, overhead, principal_taxed_on_payout, corp_tax_annual, corp_tax_liquidation, step_up).advantage > 1e-12) return t
  }
  return null
}

/* ------------------------------------------------------------------ Model 6: liability separation */

export type LiabilityState = 'NEUTRALISED' | 'NO_RISK' | 'PROTECTS'

export interface LiabilitySeparation {
  expected_parent_loss_separate: number
  expected_parent_loss_merged: number
  protection_value: number
  creditor_expected_loss: number
  creditor_required_spread: number | null
  state: LiabilityState
}

export function liabilitySeparation(
  p_fail: number,
  loss: number,
  sub_equity: number,
  guarantee = 0.0,
  debt: number | null = null,
): LiabilitySeparation {
  check(
    finite(p_fail, loss, sub_equity, guarantee) && p_fail >= 0 && p_fail <= 1 && loss >= 0 && sub_equity >= 0 && guarantee >= 0,
    'invalid domain',
  )
  check(debt === null || (finite(debt) && debt > 0), 'debt must be > 0 or None')
  const cap = sub_equity + guarantee
  const ps = p_fail * Math.min(loss, cap)
  const pm = p_fail * loss
  const cel = p_fail * Math.max(0.0, loss - cap)
  const st: LiabilityState = p_fail === 0 || loss === 0 ? 'NO_RISK' : cap >= loss ? 'NEUTRALISED' : 'PROTECTS'
  return {
    expected_parent_loss_separate: ps,
    expected_parent_loss_merged: pm,
    protection_value: pm - ps,
    creditor_expected_loss: cel,
    creditor_required_spread: debt ? cel / debt : null,
    state: st,
  }
}

/* ------------------------------------------------------------------ Phase A text-only helpers (not in the parity fixture) */

/** Votes held by class A when it holds a fraction alpha of the economic interest (Berkshire: 1/10,000 and 1/1,500). */
export function dualClassVoteShare(alpha: number, b_vote = 1 / 10000, b_econ = 1 / 1500): number {
  check(finite(alpha, b_vote, b_econ) && alpha >= 0 && alpha <= 1 && b_vote > 0 && b_econ > 0, 'invalid input')
  const rho = b_vote / b_econ
  return alpha > 0 ? alpha / (alpha + rho * (1 - alpha)) : 0.0
}

/** Stake after n generations if each inheritance tax is paid by selling shares: s_n = s_0 (1 - t)^n. */
export function inheritanceDilution(
  stake0: number,
  inheritance_tax: number,
  generations: number,
): { path: number[]; majority_lost_at: number | null } {
  check(
    finite(stake0, inheritance_tax) && stake0 > 0 && stake0 <= 1 && inheritance_tax >= 0 && inheritance_tax < 1 && Number.isInteger(generations) && generations >= 0,
    'invalid input',
  )
  const path = Array.from({ length: generations + 1 }, (_, n) => stake0 * (1 - inheritance_tax) ** n)
  const lost = path.findIndex((s) => !(s > 0.5))
  return { path, majority_lost_at: lost === -1 ? null : lost }
}
