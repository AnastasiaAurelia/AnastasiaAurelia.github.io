/**
 * UC13 chapter 4 — pure mathematics for f4-1 … f4-3, i4-1 and i4-2 (Sable/Cyclo hills, the leveraged buyback,
 * the pro forma recapitalization, Cyclo's recession interest cover, normal-distribution debt capacity). No React.
 */
import { normInv } from '../uc02/math-ch10'

/* ───────────── f4-1: two quadratic hills ───────────── */

export interface Hill {
  name: string
  vu: number
  t: number
  theta: number
  dStar: number
}

export const SABLE: Hill = { name: 'Sable', vu: 3000, t: 0.38, theta: 0.000095, dStar: 2000 }
export const CYCLO: Hill = { name: 'Cyclo', vu: 1800, t: 0.35, theta: 0.00035, dStar: 500 }
/** Cyclo's actual debt today; Sable has none. */
export const SABLE_TODAY = 0
export const CYCLO_TODAY = 1200

/** Firm value V_L(D) = V_U + t D − θ D². */
export const hillValue = (h: Hill, d: number): number => h.vu + h.t * d - h.theta * d * d
/** Tax-shield-only value V_U + t D (no distress cost). */
export const shieldOnly = (h: Hill, d: number): number => h.vu + h.t * d
/** Value lost at debt d relative to the peak: θ (d − D*)². */
export const hillLoss = (h: Hill, d: number): number => h.theta * (d - h.dStar) ** 2

/* ───────────── f4-2 / i4-1: leveraged buyback ───────────── */

export const BUYBACK = { n0: 100, p0: 30, t: 0.38, d: 1000, e0: 3000, ebit: 400 }

/** Buyback at the post-announcement price: price rises by t D / N0, then D / P1 shares are retired. */
export function buyback(n0: number, p0: number, t: number, d: number) {
  const gain = (t * d) / n0
  const p1 = p0 + gain
  const retired = d / p1
  const left = n0 - retired
  /* Unfair case: buying at the old price p0. Equity after = N0 P0 + t D − D, spread over the shares that remain. */
  const retiredOld = d / p0
  const leftOld = n0 - retiredOld
  const priceOld = (n0 * p0 + t * d - d) / leftOld
  return { gain, p1, retired, left, retiredOld, leftOld, priceOld, stayersExtra: priceOld - p1 }
}

export interface RatingBand {
  grade: string
  /** Lower bound of D/EBIT (inclusive). */
  from: number
  rate: number
}

export const RATING_TABLE: RatingBand[] = [
  { grade: 'AA', from: 0, rate: 0.06 },
  { grade: 'A', from: 1.5, rate: 0.068 },
  { grade: 'BBB', from: 3, rate: 0.076 },
  { grade: 'BB', from: 4.5, rate: 0.09 },
  { grade: 'B', from: 6, rate: 0.11 },
]

/** Rating band for debt d against EBIT ebit (compared by multiplication so boundaries are exact). */
export function ratingFor(d: number, ebit: number): RatingBand {
  let band = RATING_TABLE[0]
  for (const b of RATING_TABLE) if (d >= b.from * ebit) band = b
  return band
}

export interface RecapInput {
  d: number
  ebit: number
}

export const I41_DEFAULT: RecapInput = { d: 1000, ebit: 400 }

export function recap({ d, ebit }: RecapInput, t = BUYBACK.t, n0 = BUYBACK.n0, p0 = BUYBACK.p0) {
  const bb = buyback(n0, p0, t, d)
  const band = ratingFor(d, ebit)
  const interest = band.rate * d
  const pretax = ebit - interest
  const uncovered = pretax < 0
  const tax = uncovered ? 0 : t * pretax
  const ni = pretax - tax
  const eps = ni / bb.left
  const eps0 = (ebit * (1 - t)) / n0
  const noDebt = d === 0
  return {
    ...bb,
    band,
    noDebt,
    interest,
    pretax,
    tax,
    ni,
    eps,
    eps0,
    uncovered,
    valueCreated: t * d,
    coverage: noDebt ? null : ebit / interest,
    /** Fraction by which EBIT can fall before pre-tax income hits zero; null when interest already exceeds EBIT or no debt. */
    breakeven: noDebt || uncovered ? null : (ebit - interest) / ebit,
    pe: eps > 0 ? bb.p1 / eps : null,
    peBefore: eps0 > 0 ? p0 / eps0 : null,
  }
}

/** Interest bill as a function of D for a given EBIT: one linear piece per rating band (jumps between pieces). */
export function interestPieces(ebit: number, dMax: number): [number, number][][] {
  const pieces: [number, number][][] = []
  RATING_TABLE.forEach((b, i) => {
    const lo = b.from * ebit
    const hi = i + 1 < RATING_TABLE.length ? RATING_TABLE[i + 1].from * ebit : Infinity
    const a = Math.min(lo, dMax)
    const z = Math.min(hi, dMax)
    if (lo < dMax && z > a) pieces.push([[a, b.rate * a], [z, b.rate * z]])
  })
  return pieces
}

/* ───────────── f4-3: Cyclo in a recession ───────────── */

export const CYCLO_TAX = 0.35
export const CYCLO_STATES = [
  { name: 'Boom', ebit: 300, p: 0.3 },
  { name: 'Normal', ebit: 180, p: 0.4 },
  { name: 'Recession', ebit: 40, p: 0.3 },
] as const

export const CYCLO_DEBTS = [
  { debt: 1200, rate: 0.12 },
  { debt: 800, rate: 0.09 },
  { debt: 400, rate: 0.07 },
] as const

/** Yearly interest r D, rounded to kill floating-point dust (144, 72, 28). */
export const interestOf = (debt: number, rate: number): number => Math.round(debt * rate * 1e9) / 1e9

/** Expected yearly shield: t × E[min(EBIT, interest)] (the shield is worth t on the part of interest EBIT can cover). */
export const expectedShield = (interest: number): number => CYCLO_TAX * CYCLO_STATES.reduce((a, s) => a + s.p * Math.min(s.ebit, interest), 0)
/** Share of the nominal shield t × interest that is retained in expectation. */
export const shieldRetained = (interest: number): number => expectedShield(interest) / (CYCLO_TAX * interest)

/* ───────────── i4-2: debt capacity under a normal EBIT ───────────── */

export interface CapacityInput {
  mu: number
  sigma: number
  /** Tolerated probability, as a fraction (0.01 = 1 %). */
  alpha: number
  /** Interest rate as a fraction. */
  r: number
}

export const I42_DEFAULT = { mu: 400, sigma: 100, alphaPct: 1, rPct: 7 }
export const I42_TAX = 0.38

export function capacity({ mu, sigma, alpha, r }: CapacityInput) {
  const z = normInv(alpha)
  const bad = mu + z * sigma
  const positive = bad > 0
  const dMax = positive ? bad / r : 0
  return {
    z,
    bad,
    positive,
    dMax,
    flat: sigma === 0,
    interest: positive ? bad : null,
    coverage: positive ? mu / bad : null,
    shield: positive ? I42_TAX * dMax : null,
    breakEvenSigma: mu / Math.abs(z),
  }
}

/** Capacity as a function of sigma for fixed mu, alpha, r (the left plot). */
export const capacityAt = (sigma: number, mu: number, alpha: number, r: number): number => capacity({ mu, sigma, alpha, r }).dMax
