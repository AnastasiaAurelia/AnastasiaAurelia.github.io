/**
 * "Why People Buy: The Economics of the Second Sale" — mathematical models.
 *
 * Line-by-line port of the private Python reference model (article workspace
 * verification/model.py). Parity is checked case by case against a fixture generated FROM the
 * Python model (src/lib/__tests__/fixtures/why-people-buy-parity.json).
 *
 * Conventions (identical to Python):
 * - Probabilities and rates are fractions in [0, 1]; money in dollars per purchase/period;
 *   d is a per-period discount rate.
 * - Invalid input throws RangeError (Python: ValueError). Undefined-but-valid results return null
 *   (Python: None). Functions never return NaN or Infinity.
 * - Regime comparisons use an explicit tolerance and report an explicit 'TIE'.
 * - Result objects keep the Python key names (W_H, W_P, regime, value, status, relative_gain, dR_dr).
 *
 * Model kinds used in the article: IDENTITY (funnel product, CAC, repeat share),
 * MODEL (expected surplus, geometric-retention LTV, honest-vs-pressure value, cohort),
 * ILLUSTRATION (author-chosen inputs; never measured sales statistics).
 */

export const TOL = 1e-9

function isNum(x: unknown): x is number {
  return typeof x === 'number' && !Number.isNaN(x)
}

function prob(name: string, x: number): void {
  if (!isNum(x) || x < 0 || x > 1) throw new RangeError(`${name} must be a probability in [0, 1], got ${x}`)
}

function nonneg(name: string, x: number): void {
  if (!isNum(x) || !Number.isFinite(x) || x < 0) throw new RangeError(`${name} must be a finite number >= 0, got ${x}`)
}

/* ------------------------------------------------------------------ M1. Purchase decision (MODEL) */

export type PurchaseDecision = 'BUY' | 'DECLINE' | 'INDIFFERENT'

/**
 * Effective hassle h_eff = h when a refund is offered (g > 0), 0 when it is not (g = 0).
 * R2 (review finding M1): the single definition used by every function, the article and the calculator.
 */
export function effectiveHassle(g: number, h: number): number {
  prob('g', g)
  nonneg('h', h)
  return g > 0 ? h : 0
}

/** S = q·v_s + (1−q)·(v_f + g·p − h_eff) − p, with h_eff = effectiveHassle(g, h). */
export function expectedSurplus(q: number, v_s: number, v_f: number, p: number, g = 0, h = 0): number {
  prob('q', q)
  prob('g', g)
  nonneg('v_s', v_s)
  nonneg('v_f', v_f)
  nonneg('p', p)
  nonneg('h', h)
  return q * v_s + (1 - q) * (v_f + g * p - effectiveHassle(g, h)) - p
}

export function purchaseDecision(q: number, v_s: number, v_f: number, p: number, g = 0, h = 0): PurchaseDecision {
  const s = expectedSurplus(q, v_s, v_f, p, g, h)
  if (Math.abs(s) <= TOL) return 'INDIFFERENT'
  return s > 0 ? 'BUY' : 'DECLINE'
}

export type ReservationStatus =
  | 'FINITE'
  | 'ZERO'
  | 'NO_ACCEPTABLE_PRICE'
  | 'PRICE_INDEPENDENT_BUY'
  | 'PRICE_INDEPENDENT_DECLINE'
  | 'PRICE_INDEPENDENT_INDIFFERENT'
export type ReservationInfo = { status: ReservationStatus; value: number | null; N: number; D: number }

/**
 * S(p) = N − D·p with N = q·v_s + (1−q)(v_f − h_eff) and D = 1 − (1−q)g, computed as (1−g) + q·g
 * (identical algebraically, exact at g = 1). R2 (review finding M2):
 *   D > 0:  N > TOL → FINITE (p* = N/D);  |N| ≤ TOL → ZERO (indifferent only at p = 0);
 *           N < −TOL → NO_ACCEPTABLE_PRICE (declines even free goods; value null, never a misleading 0).
 *   D = 0 exactly (q = 0, g = 1): price cancels → PRICE_INDEPENDENT_BUY / _DECLINE / _INDIFFERENT by the sign of N.
 * No tolerance is applied to D, so a tiny positive D gives its finite (possibly very large) p*.
 */
export function reservationPriceInfo(q: number, v_s: number, v_f: number, g = 0, h = 0): ReservationInfo {
  prob('q', q)
  prob('g', g)
  nonneg('v_s', v_s)
  nonneg('v_f', v_f)
  nonneg('h', h)
  const N = q * v_s + (1 - q) * (v_f - effectiveHassle(g, h))
  const D = 1 - g + q * g
  if (D <= 0) {
    const status: ReservationStatus =
      Math.abs(N) <= TOL ? 'PRICE_INDEPENDENT_INDIFFERENT' : N > 0 ? 'PRICE_INDEPENDENT_BUY' : 'PRICE_INDEPENDENT_DECLINE'
    return { status, value: null, N, D }
  }
  if (Math.abs(N) <= TOL) return { status: 'ZERO', value: 0, N, D }
  if (N < 0) return { status: 'NO_ACCEPTABLE_PRICE', value: null, N, D }
  return { status: 'FINITE', value: N / D, N, D }
}

/** Highest acceptable price where one exists (FINITE or ZERO), else null. See reservationPriceInfo. */
export function reservationPrice(q: number, v_s: number, v_f: number, g = 0, h = 0): number | null {
  return reservationPriceInfo(q, v_s, v_f, g, h).value
}

export function trustPremium(
  q_reliable: number,
  q_unreliable: number,
  v_s: number,
  v_f: number,
  g_reliable = 0,
  g_unreliable = 0,
  h = 0,
): number | null {
  const a = reservationPrice(q_reliable, v_s, v_f, g_reliable, h)
  const b = reservationPrice(q_unreliable, v_s, v_f, g_unreliable, h)
  if (a === null || b === null) return null
  return a - b
}

/* ------------------------------------------------------------------------ M2. Funnel (IDENTITY) */

export function funnelCounts(n0: number, rates: number[]): number[] {
  nonneg('n0', n0)
  const out = [n0]
  rates.forEach((r, i) => {
    prob(`rates[${i}]`, r)
    out.push(out[out.length - 1] * r)
  })
  return out
}

/** Overall conversion R = ∏ rᵢ. Empty funnel → 1. */
export function funnelRate(rates: number[]): number {
  let R = 1
  rates.forEach((r, i) => {
    prob(`rates[${i}]`, r)
    R *= r
  })
  return R
}

export function stageRatesFromCounts(counts: number[]): number[] {
  if (counts.length < 2) throw new RangeError('need at least two counts')
  const out: number[] = []
  for (let i = 1; i < counts.length; i++) {
    const a = counts[i - 1]
    const b = counts[i]
    if (a <= 0 || b < 0 || b > a) throw new RangeError(`counts must be positive and non-increasing: ${a} -> ${b}`)
    out.push(b / a)
  }
  return out
}

export type StageLeverage = { stage: number; relative_gain: number | null; dR_dr: number | null }

/** Relative gain in R from raising one stage by deltaPp (capped at 1); dR/drᵢ = R/rᵢ. rᵢ = 0 → nulls. */
export function stageLeverage(rates: number[], deltaPp = 0.01): StageLeverage[] {
  const R = funnelRate(rates)
  return rates.map((r, i) => {
    if (r <= 0) return { stage: i, relative_gain: null, dR_dr: null }
    const next = Math.min(1, r + deltaPp)
    return { stage: i, relative_gain: next / r - 1, dR_dr: R / r }
  })
}

/** Strong (1925), ch. I — recruiting campaign (SOURCE DATA). Not a customer funnel. */
export const STRONG_RECRUITING = [11983, 5537, 3951, 521, 255, 87] as const
export const STRONG_RECRUITING_ADS = 888
export const STRONG_STAGE_LABELS = [
  'Asked to call',
  'Actually called',
  'Hired',
  'Finished training',
  'Succeeded & stayed',
] as const

/* ------------------------------------------------- M3. Acquisition cost, law of average */

/** CAC = c / R (IDENTITY). R = 0 → RangeError (no customers). */
export function cac(costPerContact: number, conversion: number): number {
  nonneg('cost_per_contact', costPerContact)
  prob('conversion', conversion)
  if (conversion <= 0) throw new RangeError('conversion must be > 0 for CAC to exist')
  return costPerContact / conversion
}

/** Expected profit N·R·m − F − N·c (MODEL: expected value). */
export function campaignProfit(reach: number, conversion: number, margin: number, fixedCost: number, costPerContact = 0): number {
  nonneg('reach', reach)
  nonneg('margin', margin)
  nonneg('fixed_cost', fixedCost)
  nonneg('cost_per_contact', costPerContact)
  prob('conversion', conversion)
  return reach * conversion * margin - fixedCost - reach * costPerContact
}

/** N* = F / (R·m − c); null when R·m ≤ c (no reach repays F), 0 when F = 0 and R·m = c exactly. */
export function breakevenReach(conversion: number, margin: number, fixedCost: number, costPerContact = 0): number | null {
  prob('conversion', conversion)
  nonneg('margin', margin)
  nonneg('fixed_cost', fixedCost)
  nonneg('cost_per_contact', costPerContact)
  const unit = conversion * margin - costPerContact
  if (unit <= TOL) return fixedCost <= TOL && Math.abs(unit) <= TOL ? 0 : null
  return fixedCost / unit
}

export function firstPurchasePayback(cacValue: number, marginPerPurchase: number): number {
  nonneg('cac_value', cacValue)
  if (!(marginPerPurchase > 0)) throw new RangeError('margin_per_purchase must be > 0')
  return cacValue / marginPerPurchase
}

/* -------------------------------------------------------- M4. Customer value (MODEL) */

function ltvDomain(m: number, r: number, d: number): void {
  nonneg('m', m)
  prob('r', r)
  nonneg('d', d)
  if (r >= 1 && d <= 0) throw new RangeError('r = 1 with d = 0 gives an infinite sum; LTV undefined')
}

/** LTV = m(1+d)/(1+d−r). Domain excludes (r = 1, d = 0). */
export function ltv(m: number, r: number, d: number): number {
  ltvDomain(m, r, d)
  return (m * (1 + d)) / (1 + d - r)
}

/** Sum over t = 0..T−1 of m(r/(1+d))^t. (r = 1, d = 0) allowed: = m·T. */
export function ltvTruncated(m: number, r: number, d: number, T: number): number {
  nonneg('m', m)
  prob('r', r)
  nonneg('d', d)
  if (!Number.isInteger(T) || T < 0) throw new RangeError('T must be an integer >= 0')
  const rho = r / (1 + d)
  if (Math.abs(1 - rho) <= TOL) return m * T
  return (m * (1 - rho ** T)) / (1 - rho)
}

export function expectedPurchases(r: number): number {
  prob('r', r)
  if (r >= 1) throw new RangeError('r must be < 1 for a finite expected number of purchases')
  return 1 / (1 - r)
}

/** Share of LTV arriving after the first purchase: r/(1+d). */
export function repeatShare(r: number, d: number): number {
  prob('r', r)
  nonneg('d', d)
  if (r >= 1 && d <= 0) throw new RangeError('undefined at r = 1, d = 0')
  return r / (1 + d)
}

/* -------------------------------------------- M5. Honest vs pressure selling (MODEL) */

/** W = c(1−k)·LTV(m, r, d). */
export function valuePerProspect(c: number, k: number, m: number, r: number, d: number): number {
  prob('c', c)
  prob('k', k)
  return c * (1 - k) * ltv(m, r, d)
}

/** A = c_p(1−k_p) / (c_h(1−k_h)); null if honest keeps no sales. */
export function pressureAdvantage(c_h: number, k_h: number, c_p: number, k_p: number): number | null {
  prob('c_h', c_h)
  prob('k_h', k_h)
  prob('c_p', c_p)
  prob('k_p', k_p)
  const den = c_h * (1 - k_h)
  if (den <= TOL) return null
  return (c_p * (1 - k_p)) / den
}

export type Regime = 'HONEST' | 'PRESSURE' | 'TIE'
export type StyleComparison = { W_H: number; W_P: number; regime: Regime }

export function compareStyles(
  c_h: number,
  k_h: number,
  r_h: number,
  c_p: number,
  k_p: number,
  r_p: number,
  m: number,
  d: number,
  relTol = 1e-9,
): StyleComparison {
  const wh = valuePerProspect(c_h, k_h, m, r_h, d)
  const wp = valuePerProspect(c_p, k_p, m, r_p, d)
  const scale = Math.max(Math.abs(wh), Math.abs(wp), 1e-12)
  let regime: Regime
  if (Math.abs(wh - wp) <= relTol * scale) regime = 'TIE'
  else regime = wh > wp ? 'HONEST' : 'PRESSURE'
  return { W_H: wh, W_P: wp, regime }
}

export type ThresholdStatus = 'INTERIOR' | 'ALWAYS_HONEST' | 'NEVER_HONEST'
export type HonestThreshold = { value: number; status: ThresholdStatus }

/**
 * r_H* = 1 + d − (1+d−r_P)/A. Honest strictly better iff r_H > r_H*; equal (TIE) at r_H = r_H*.
 * ALWAYS_HONEST: r* < 0. NEVER_HONEST: r* ≥ 1 when d = 0 (cannot occur for r_P < 1), r* > 1 when d > 0.
 * A ≤ 0 or null → RangeError; (r_P = 1, d = 0) → RangeError.
 */
export function breakevenHonestRetention(A: number | null, r_p: number, d: number): HonestThreshold {
  if (A === null || !isNum(A) || A <= 0) throw new RangeError('A must be > 0')
  prob('r_p', r_p)
  nonneg('d', d)
  if (r_p >= 1 && d <= 0) throw new RangeError('r_p = 1 with d = 0: pressure LTV infinite')
  const rStar = 1 + d - (1 + d - r_p) / A
  const upperOk = d <= 0 ? rStar < 1 : rStar <= 1
  let status: ThresholdStatus
  if (rStar < 0) status = 'ALWAYS_HONEST'
  else if (!upperOk) status = 'NEVER_HONEST'
  else status = 'INTERIOR'
  return { value: rStar, status }
}

export type HonestThresholdStatus =
  | ThresholdStatus
  | 'DEGENERATE_ZERO_MARGIN'
  | 'DEGENERATE_NO_KEPT_SALES'
  | 'PRESSURE_KEEPS_NO_SALES'
  | 'HONEST_KEEPS_NO_SALES'
export type HonestThresholdFull = { value: number | null; status: HonestThresholdStatus }

/**
 * Full classification (R2, review finding M3). The threshold r_H* exists only under the nondegenerate
 * assumptions m > 0, c_h(1−k_h) > 0, c_p(1−k_p) > 0 and (r_P < 1 or d > 0). Otherwise retention does
 * not decide the winner: m = 0 or no kept sales for either style → TIE at every r_H; only one style
 * keeps sales → that style strictly wins at every r_H. value is null in those states.
 */
export function honestThreshold(
  c_h: number,
  k_h: number,
  c_p: number,
  k_p: number,
  r_p: number,
  m: number,
  d: number,
): HonestThresholdFull {
  prob('c_h', c_h)
  prob('k_h', k_h)
  prob('c_p', c_p)
  prob('k_p', k_p)
  prob('r_p', r_p)
  nonneg('m', m)
  nonneg('d', d)
  if (r_p >= 1 && d <= 0) throw new RangeError('r_p = 1 with d = 0: pressure LTV infinite')
  const kh = c_h * (1 - k_h)
  const kp = c_p * (1 - k_p)
  if (m <= 0) return { value: null, status: 'DEGENERATE_ZERO_MARGIN' }
  if (kh <= 0 && kp <= 0) return { value: null, status: 'DEGENERATE_NO_KEPT_SALES' }
  if (kp <= 0) return { value: null, status: 'PRESSURE_KEEPS_NO_SALES' }
  if (kh <= 0) return { value: null, status: 'HONEST_KEEPS_NO_SALES' }
  return breakevenHonestRetention(kp / kh, r_p, d)
}

/* ------------------------------------------------- M6. Cohort dynamics (MODEL) */

export function cohortCumulative(n: number, c: number, k: number, m: number, r: number, d: number, T: number): number {
  nonneg('n', n)
  prob('c', c)
  prob('k', k)
  return n * c * (1 - k) * ltvTruncated(m, r, d, T)
}

/** First T ≥ 1 with honest cumulative ≥ pressure cumulative (tolerance); null if not within tMax. */
export function crossoverPeriod(
  c_h: number,
  k_h: number,
  r_h: number,
  c_p: number,
  k_p: number,
  r_p: number,
  m: number,
  d: number,
  tMax = 200,
): number | null {
  for (let T = 1; T <= tMax; T++) {
    const h = cohortCumulative(1, c_h, k_h, m, r_h, d, T)
    const p = cohortCumulative(1, c_p, k_p, m, r_p, d, T)
    if (h >= p - 1e-9 * Math.max(Math.abs(h), Math.abs(p), 1e-12)) return T
  }
  return null
}
