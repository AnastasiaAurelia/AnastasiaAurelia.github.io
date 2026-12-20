/**
 * Pricing and bargaining models for "Your Pay Is a Price. Who Set It?".
 * TypeScript twin of the private Python reference (verification/model.py);
 * parity is tested against a fixture generated from Python.
 * Money in dollars of one date; rates per year as decimals; shares in [0, 1].
 */

/** Buyer's maximum: next-best alternative's price plus what you are worth more than it. */
export function ceiling(altPrice: number, valueAdvantage: number): number {
  return altPrice + valueAdvantage
}

export interface BargainOutcome {
  deal: boolean
  surplus: number
  price: number | null
  leftOnTable: number | null
}

/** Outcome inside a bargaining zone: floor + share × surplus (share 1/2 = symmetric Nash). */
export function bargain(floor: number, ceil: number, share: number): BargainOutcome {
  const surplus = ceil - floor
  if (surplus < 0) return { deal: false, surplus, price: null, leftOnTable: null }
  const price = floor + share * surplus
  return { deal: true, surplus, price, leftOnTable: ceil - price }
}

/** P(their ceiling ≥ ask) when the ceiling is uniform on [lo, hi]. */
export function pAcceptUniform(ask: number, lo: number, hi: number): number {
  if (ask <= lo) return 1
  if (ask >= hi) return 0
  return (hi - ask) / (hi - lo)
}

/** One-shot ask: gain over your floor × chance of acceptance. */
export function expectedGain(ask: number, floor: number, lo: number, hi: number): number {
  return Math.max(0, ask - floor) * pAcceptUniform(ask, lo, hi)
}

/** Closed-form optimum (H + F)/2, never below L or the floor. Corner solution whenever (H+F)/2 <= L; always
 * algebraically defined even when floor >= hi (no feasible deal) -- use askOutcome() to detect that case. */
export function optimalAskUniform(floor: number, lo: number, hi: number): number {
  return Math.max(lo, floor, (hi + floor) / 2)
}

export interface AskOutcome {
  ask: number
  feasible: boolean
  corner: boolean
  pAccept: number
  expectedGain: number
}

/** Full characterisation of the one-shot ask, including boundary cases the closed-form optimum alone hides:
 * feasible = floor < hi (a positive-expected-gain ask exists at all); corner = the unconstrained critical point
 * (H+F)/2 falls at or below L, so the optimum is pinned to L (also covers the degenerate lo === hi case).
 * pAccept/expectedGain are the MODEL's assumed uniform-prior probabilities, not measured acceptance rates. */
export function askOutcome(floor: number, lo: number, hi: number): AskOutcome {
  const ask = optimalAskUniform(floor, lo, hi)
  return {
    ask,
    feasible: floor < hi,
    corner: (hi + floor) / 2 <= lo,
    pAccept: pAcceptUniform(ask, lo, hi),
    expectedGain: expectedGain(ask, floor, lo, hi),
  }
}

/** Investing each year's pay gap at year end; gap_t = gap0 (1+g)^(t-1) (1-decay)^(t-1); account at r. */
export function lifetimeGap(gap0: number, g: number, r: number, years: number, decay = 0): number {
  let w = 0
  for (let t = 1; t <= years; t++) w = w * (1 + r) + gap0 * (1 + g) ** (t - 1) * (1 - decay) ** (t - 1)
  return w
}

export function cumulativePayGap(gap0: number, g: number, years: number, decay = 0): number {
  let s = 0
  for (let t = 1; t <= years; t++) s += gap0 * (1 + g) ** (t - 1) * (1 - decay) ** (t - 1)
  return s
}

/** Deflate a nominal amount realised `years` from now to today's purchasing power: nominal / (1+inflation)^years.
 * Timeline convention: `years` must be the SAME n passed to lifetimeGap (years elapsed from today to the
 * valuation point right after the n-th deposit) -- using n-1 silently collapses to n*gap0 whenever
 * r === g === inflation, an identity that looks like a real-dollar estimate but does not actually depend on
 * the inflation rate (the bug an earlier draft of this article had). */
export function realValueToday(nominal: number, inflation: number, years: number): number {
  return nominal / (1 + inflation) ** years
}

export function profit(price: number, unitCost: number, volume: number, fixed: number): number {
  return volume * (price - unitCost) - fixed
}

/** Volume change that keeps contribution unchanged after a price change dp (fraction), margin m = (p−v)/p.
 * Domain: if dp <= -margin, the price cut is at least as large as the original margin, so the new price is at
 * or below unit cost -- no finite volume increase can restore the original contribution. Returns null rather
 * than a number with the wrong sign or a spurious finite value from a near-zero/negative denominator. */
export function breakevenVolumeChange(dp: number, margin: number): number | null {
  const denom = margin + dp
  if (denom <= 0) return null
  return -dp / denom
}

/** p* = v ε/(ε−1) for constant elasticity ε > 1. */
export function optimalPriceConstElasticity(unitCost: number, eps: number): number {
  return eps <= 1 ? Infinity : (unitCost * eps) / (eps - 1)
}

export function profitConstElasticity(price: number, unitCost: number, eps: number, scale = 1): number {
  return scale * price ** -eps * (price - unitCost)
}

/** Hourly rate replacing wage × (1 + benefit load) plus overhead over billable hours only. */
export function freelanceRate(
  wage: number,
  benefitLoad: number,
  overhead: number,
  weeks: number,
  hours: number,
  utilization: number,
): number {
  const billable = weeks * hours * utilization
  return billable <= 0 ? Infinity : (wage * (1 + benefitLoad) + overhead) / billable
}

/** Employee-equivalent wage implied by a freelance rate (inverse of freelanceRate). */
export function equivalentWage(
  rate: number,
  benefitLoad: number,
  overhead: number,
  weeks: number,
  hours: number,
  utilization: number,
): number {
  return (rate * weeks * hours * utilization - overhead) / (1 + benefitLoad)
}

export function effectiveHourly(fee: number, hours: number): number {
  return hours <= 0 ? Infinity : fee / hours
}

/** Benefit load on wages from BLS ECEC, private industry, Sept 2026: $14.22 ÷ $33.17. */
export const BENEFIT_LOAD_ECEC_2026 = 14.22 / 33.17
