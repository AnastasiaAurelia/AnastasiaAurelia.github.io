/** UC17 chapter 15 — pure maths for f15-1 … f15-5, i15-1 and i15-2 (capital markets, interest rates, intertemporal choice). */

export type Pt = [number, number]

/* ───────────── f15-1 / f15-5: loanable funds ───────────── */

export const demandFunds = (i: number): number => 120 - 10 * i
export const supplyFunds = (i: number): number => 20 * i
export const F151 = {
  eq: [80, 4] as Pt,
  excessSaving: { i: 8, demand: 40, supply: 160, gap: 120 },
  excessDemand: { i: 2, demand: 100, supply: 40, gap: 60 },
}
export const F155 = { G: 15, E0: [80, 4] as Pt, E1: [90, 4.5] as Pt, F: [75, 4.5] as Pt, crowdedOut: 5, extraSaving: 10 }
export const totalDemandFunds = (i: number): number => 135 - 10 * i

/* ───────────── i15-1: early and late saver ───────────── */

export interface SaverParams {
  A: number
  /** Interest rate in percent. */
  rate: number
  E: number
  H: number
}
export const I151_DEFAULT: SaverParams = { A: 2000, rate: 7, E: 10, H: 40 }

/** Balance of the early saver at the end of year t (deposits at the ends of years 1 … E). */
export function earlyBalance(A: number, i: number, E: number, t: number): number {
  if (Math.abs(i) < 1e-12) return A * Math.min(t, E)
  const grow = (n: number) => (A * ((1 + i) ** n - 1)) / i
  return t <= E ? grow(t) : grow(E) * (1 + i) ** (t - E)
}
/** Balance of the late saver at the end of year t (deposits at the ends of years E + 1 … H). */
export function lateBalance(A: number, i: number, E: number, t: number): number {
  if (t <= E) return 0
  if (Math.abs(i) < 1e-12) return A * Math.max(0, t - E)
  return (A * ((1 + i) ** (t - E) - 1)) / i
}

export interface Breakeven {
  /** Rate in percent, or null when there is none in (0, 50%). */
  rate: number | null
  reason: 'found' | 'early-wins' | 'none-below-50'
}
/** Rate i in (0, 0.5) with B_E(H) = B_L(H), by bisection (to well under 0.01 percentage points). */
export function breakeven(A: number, E: number, H: number): Breakeven {
  if (E >= H - E) return { rate: null, reason: 'early-wins' }
  const f = (i: number) => earlyBalance(A, i, E, H) - lateBalance(A, i, E, H)
  let lo = 1e-9
  let hi = 0.5
  if (!(f(lo) < 0) || !(f(hi) > 0)) return { rate: null, reason: 'none-below-50' }
  for (let k = 0; k < 80; k++) {
    const mid = (lo + hi) / 2
    if (f(mid) < 0) lo = mid
    else hi = mid
  }
  return { rate: ((lo + hi) / 2) * 100, reason: 'found' }
}

export interface SaverResult {
  contribEarly: number
  contribLate: number
  finalEarly: number
  finalLate: number
  diff: number
  breakeven: Breakeven
}
export function savers(p: SaverParams): SaverResult {
  const i = p.rate / 100
  const finalEarly = earlyBalance(p.A, i, p.E, p.H)
  const finalLate = lateBalance(p.A, i, p.E, p.H)
  return { contribEarly: p.A * p.E, contribLate: p.A * (p.H - p.E), finalEarly, finalLate, diff: finalEarly - finalLate, breakeven: breakeven(p.A, p.E, p.H) }
}

/** Nice vertical axis maximum (1.1 × the larger final balance, rounded up to a round number) and ticks. */
export function balanceAxis(maxBalance: number): { max: number; ticks: number[] } {
  const raw = Math.max(1, maxBalance * 1.1)
  const mag = 10 ** Math.floor(Math.log10(raw / 5))
  const step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => raw / s <= 6) ?? 10 * mag
  const max = Math.ceil(raw / step - 1e-9) * step
  const ticks: number[] = []
  for (let v = 0; v <= max + step * 1e-9; v += step) ticks.push(Number(v.toFixed(8)))
  return { max, ticks }
}

/** Early-years constraint: E ≤ H − 1; when H falls to E or below, E is reset to H − 1 (the note is shown). */
export function constrainEarly(E: number, H: number): { E: number; reduced: boolean } {
  return E > H - 1 ? { E: H - 1, reduced: true } : { E, reduced: false }
}

/* ───────────── f15-2: present value of 100 ───────────── */

export const pv100 = (i: number, t: number): number => 100 / (1 + i) ** t
export const halfValueYears = (i: number): number => Math.log(2) / Math.log(1 + i)
export const F152 = {
  rates: [0.02, 0.05, 0.1],
  marks: { 10: [82.03, 61.39, 38.55], 30: [55.21, 23.14, 5.73], 40: [45.29, 14.2, 2.21] } as Record<number, number[]>,
}

/* ───────────── f15-3: bakery oven NPV ───────────── */

export function npv(i: number): number {
  if (Math.abs(i) < 1e-12) return 5000
  return -12000 + (3000 * (1 - (1 + i) ** -5)) / i + 2000 / (1 + i) ** 5
}
export function irr(): number {
  let lo = 0
  let hi = 0.2
  for (let k = 0; k < 80; k++) {
    const mid = (lo + hi) / 2
    if (npv(mid) > 0) lo = mid
    else hi = mid
  }
  return (lo + hi) / 2
}
export const F153 = { marks: [0, 4, 6, 8, 10, 12, 14, 20], irrPct: 11.84 }

/* ───────────── f15-4: college as an investment ───────────── */

/** Undiscounted yearly difference at t = age − 18: −30,000 for t = 0…3, +10,000 for t = 4…51. */
export const collegeDiff = (t: number): number => (t <= 3 ? -30000 : 10000)
export interface CollegePV {
  costs: number
  benefits: number
  npv: number
}
export function collegePV(i: number): CollegePV {
  let costs = 0
  let benefits = 0
  for (let t = 0; t <= 51; t++) {
    const v = collegeDiff(t) / (1 + i) ** t
    if (v < 0) costs += v
    else benefits += v
  }
  return { costs, benefits, npv: costs + benefits }
}
export function collegeBreakeven(): number {
  let lo = 0.01
  let hi = 0.3
  for (let k = 0; k < 80; k++) {
    const mid = (lo + hi) / 2
    if (collegePV(mid).npv > 0) lo = mid
    else hi = mid
  }
  return ((lo + hi) / 2) * 100
}
export const discountedDiff = (i: number, t: number): number => collegeDiff(t) / (1 + i) ** t

/* ───────────── i15-2: two-period saving, CES preferences ───────────── */

export interface TwoPeriodParams {
  y1: number
  y2: number
  /** Percent. */
  i0: number
  i1: number
  sigma: number
}
export const I152_DEFAULT: TwoPeriodParams = { y1: 60000, y2: 0, i0: 10, i1: 21, sigma: 1 }

export const isCD = (sigma: number): boolean => Math.abs(sigma - 1) < 1e-9
export const presentValueIncome = (y1: number, y2: number, i: number): number => y1 + y2 / (1 + i)

/** CES utility U = (c1^ρ + c2^ρ)^(1/ρ), ρ = (σ − 1)/σ; Cobb-Douglas √(c1 c2) when σ ≈ 1. */
export function utilityCES(c1: number, c2: number, sigma: number): number {
  if (isCD(sigma)) return Math.sqrt(c1 * c2)
  const rho = (sigma - 1) / sigma
  return (c1 ** rho + c2 ** rho) ** (1 / rho)
}

export interface Bundle {
  c1: number
  c2: number
  saving: number
}
export function optimum(p: TwoPeriodParams, ratePct: number): Bundle & { W: number } {
  const i = ratePct / 100
  const W = presentValueIncome(p.y1, p.y2, i)
  const c1 = W / (1 + (1 + i) ** (p.sigma - 1))
  const c2 = (1 + i) ** p.sigma * c1
  return { W, c1, c2, saving: p.y1 - c1 }
}

export interface TwoPeriod {
  noIncome: boolean
  equalRates: boolean
  W0: number
  W1: number
  A: Bundle
  B: Bundle
  C: { c1: number; c2: number }
  U0: number
  UB: number
  substitution: number
  income: number
  dSaving: number
  status: 'saver' | 'borrower' | 'neither'
  verdict: 'substitution' | 'income' | 'cancel'
}

export function twoPeriod(p: TwoPeriodParams): TwoPeriod {
  const A0 = optimum(p, p.i0)
  const B0 = optimum(p, p.i1)
  const noIncome = p.y1 + p.y2 <= 0
  const k1 = (1 + p.i1 / 100) ** p.sigma
  const U0 = utilityCES(A0.c1, A0.c2, p.sigma)
  const scale = noIncome ? 0 : U0 / utilityCES(1, k1, p.sigma)
  const C = { c1: scale, c2: scale * k1 }
  const dSaving = B0.saving - A0.saving
  const status = A0.saving > 0.005 ? 'saver' : A0.saving < -0.005 ? 'borrower' : 'neither'
  return {
    noIncome,
    equalRates: p.i0 === p.i1,
    W0: A0.W,
    W1: B0.W,
    A: A0,
    B: B0,
    C,
    U0,
    UB: utilityCES(B0.c1, B0.c2, p.sigma),
    substitution: C.c1 - A0.c1,
    income: B0.c1 - C.c1,
    dSaving,
    status,
    verdict: Math.abs(dSaving) <= 0.005 ? 'cancel' : dSaving > 0 ? 'substitution' : 'income',
  }
}

/**
 * Points of the indifference curve through (c1A, c2A): c1^ρ + c2^ρ = K with K = c1A^ρ + c2A^ρ, sampled for c1 in [lo, hi].
 * Only real, finite, positive points are returned (for ρ < 0 the curve exists only for c1 greater than U/2^(1/ρ)… i.e. beyond its asymptote).
 */
export function indifferenceCurve(c1A: number, c2A: number, sigma: number, lo: number, hi: number, n = 160): Pt[] {
  const out: Pt[] = []
  if (!(c1A > 0) || !(c2A > 0)) return out
  const rho = (sigma - 1) / sigma
  const K = isCD(sigma) ? 0 : c1A ** rho + c2A ** rho
  for (let k = 0; k <= n; k++) {
    const c1 = lo + ((hi - lo) * k) / n
    if (!(c1 > 0)) continue
    const c2 = isCD(sigma) ? (c1A * c2A) / c1 : (K - c1 ** rho) ** (1 / rho)
    if (Number.isFinite(c2) && c2 > 0) out.push([c1, c2])
  }
  return out
}
