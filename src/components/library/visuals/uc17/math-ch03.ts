/** UC17 chapter 3 — pure maths for f3-1 … f3-5, i3-1 and i3-2 (elasticity, revenue, tax incidence). */

export type Pt = [number, number]

/* ───────────── straight-line markets ───────────── */

/** Intersection of demand Q = dA − dB·P and supply Q = sA + sB·P; null when the lines are parallel. */
export function equilibrium(dA: number, dB: number, sA: number, sB: number): { p: number; q: number } | null {
  const den = dB + sB
  if (den === 0) return null
  const p = (dA - sA) / den
  return { p, q: dA - dB * p }
}

/* ───────────── f3-1: five demand curves through (40, 10) ───────────── */

export const F31_POINT: Pt = [40, 10]

export interface F31Curve {
  title: string
  /** Elasticity at the common point as printed under the title ("−∞" for the horizontal curve). */
  elasticity: string
  /** Quantity demanded at P = 11 (a 10 percent price rise). */
  qAt11: number
  /** Curve points for plotting. */
  pts: Pt[]
}

export const demandInelastic = (p: number): number => 60 - 2 * p
export const demandUnit = (p: number): number => 400 / p
export const demandElastic = (p: number): number => 120 - 8 * p

const sampleP = (f: (p: number) => number, p0: number, p1: number, n = 60): Pt[] => Array.from({ length: n + 1 }, (_, i) => [f(p0 + ((p1 - p0) * i) / n), p0 + ((p1 - p0) * i) / n] as Pt)

export const F31_CURVES: F31Curve[] = [
  { title: 'Perfectly inelastic', elasticity: '0', qAt11: 40, pts: [[40, 0], [40, 20]] },
  // P from 0 to 20 clipped at Q >= 20: Q = 60 − 2P ≥ 20 means P ≤ 20, so the whole range is kept.
  { title: 'Inelastic', elasticity: '−0.5', qAt11: demandInelastic(11), pts: sampleP(demandInelastic, 0, 20, 2) },
  { title: 'Unit elastic', elasticity: '−1', qAt11: demandUnit(11), pts: sampleP(demandUnit, 5, 20) },
  { title: 'Elastic', elasticity: '−2', qAt11: demandElastic(11), pts: sampleP(demandElastic, 5, 15, 2) },
  { title: 'Perfectly elastic', elasticity: '−∞', qAt11: 0, pts: [[0, 10], [80, 10]] },
]

/** Point elasticity −(dQ/dP)·P/Q of a linear demand with slope magnitude b. */
export const pointElasticity = (b: number, p: number, q: number): number => (q === 0 ? NaN : -(b * p) / q)

/* ───────────── f3-2: the same cost shock against steep and flat demand ───────────── */

export const F32 = {
  steep: { dA: 60, dB: 2 },
  flat: { dA: 120, dB: 8 },
  /** S0: Q = 4P, S1: Q = 4P − 12 (S0 shifted up by 3 at every quantity). */
  s0: { sA: 0, sB: 4 },
  s1: { sA: -12, sB: 4 },
  shock: 3,
}

export function f32Panel(kind: 'steep' | 'flat') {
  const d = F32[kind]
  const e1 = equilibrium(d.dA, d.dB, F32.s0.sA, F32.s0.sB)!
  const e2 = equilibrium(d.dA, d.dB, F32.s1.sA, F32.s1.sB)!
  return { e1, e2, dP: e2.p - e1.p, dQ: e2.q - e1.q, pctQ: ((e2.q - e1.q) / e1.q) * 100 }
}

/** Share of a supply shock that appears in the price: E_S / (E_S + |E_D|). */
export const priceShare = (es: number, ed: number): number => es / (es + Math.abs(ed))

/* ───────────── f3-3 / i3-1: elasticity and revenue along a straight demand line ───────────── */

export const F33_PRICES = [1, 3, 6, 9, 11] as const
/** f3-3 market: Q = 24 − 2P. */
export const f33Q = (p: number): number => 24 - 2 * p
export const f33R = (q: number): number => (q * (24 - q)) / 2

export interface DemandLine {
  q: number
  /** −bP/Q; `null` when Q = 0 (undefined at the choke price). */
  elasticity: number | null
  revenue: number
  dRdP: number
  chokePrice: number
  maxPrice: number
  maxRevenue: number
}

export type ElasticClass = 'elastic' | 'unit elastic' | 'inelastic' | 'undefined'

/** Demand line Q = a − bP at price p (p is clamped to [0, a/b]; at the choke price Q is exactly 0). */
export function demandLine(a: number, b: number, p: number): DemandLine {
  const choke = a / b
  const price = Math.min(Math.max(p, 0), choke)
  const q = price >= choke - 1e-9 ? 0 : a - b * price
  return {
    q,
    elasticity: q === 0 ? null : -(b * price) / q,
    revenue: price * q,
    dRdP: a - 2 * b * price,
    chokePrice: choke,
    maxPrice: a / (2 * b),
    maxRevenue: (a * a) / (4 * b),
  }
}

export function elasticClass(e: number | null): ElasticClass {
  if (e === null) return 'undefined'
  if (Math.abs(e + 1) < 0.0005) return 'unit elastic'
  return Math.abs(e) > 1 ? 'elastic' : 'inelastic'
}

export function revenueAdvice(dRdP: number): string {
  if (dRdP > 0.0005) return 'raising the price raises revenue'
  if (dRdP < -0.0005) return 'lowering the price raises revenue'
  return 'revenue is at its maximum'
}

/* ───────────── f3-4 / f3-5: the pork market of Lecture 3 ───────────── */

export const PORK3 = {
  /** D: Q = 286 − 20P. S1: Q = 88 + 40P. Tax shifts supply up by 1.05: S2: Q = 46 + 40P. */
  demand: { a: 286, b: 20 },
  supply: { a: 88, b: 40 },
  tax: 1.05,
}

export const porkDemandP = (q: number): number => 14.3 - q / 20
export const porkSupply1P = (q: number): number => (q - 88) / 40
export const porkSupply2P = (q: number): number => (q - 88) / 40 + 1.05

export function porkTax() {
  const e1 = equilibrium(286, 20, 88, 40)!
  const e2 = equilibrium(286, 20, 88 - 40 * 1.05, 40)!
  const sellers = porkSupply1P(e2.q)
  return {
    e1,
    e2,
    sellersPrice: sellers,
    buyersShare: e2.p - e1.p,
    sellersShare: e1.p - sellers,
    revenue: 1.05 * e2.q,
  }
}

/** f3-5 left: demand shifts to Q = 326 − 20P and the market slides along S0. */
export function porkDemandShift() {
  const e1 = equilibrium(286, 20, 88, 40)!
  const e2 = equilibrium(326, 20, 88, 40)!
  const pctP = ((e2.p - e1.p) / e1.p) * 100
  const pctQ = ((e2.q - e1.q) / e1.q) * 100
  return { e1, e2, pctP, pctQ, ratio: pctQ / pctP }
}

/** f3-5 right: supply shifts up by the tax and the market slides along D0. */
export function porkSupplyShift() {
  const e1 = equilibrium(286, 20, 88, 40)!
  const e2 = equilibrium(286, 20, 46, 40)!
  const pctP = ((e2.p - e1.p) / e1.p) * 100
  const pctQ = ((e2.q - e1.q) / e1.q) * 100
  return { e1, e2, pctP, pctQ, ratio: pctQ / pctP }
}

/* ───────────── i3-2: who bears a tax ───────────── */

export const I32_DEFAULT = { ed: 1.6, es: 1.1, tau: 15, demandInf: false, supplyInf: false } as const

export type BurdenStatus = 'ok' | 'both-inelastic' | 'both-elastic' | 'collapse'

export interface Burden {
  status: BurdenStatus
  /** Buyers' and sellers' shares (fractions), when determined. */
  sB: number
  sS: number
  /** Percentage changes (percent): buyers' price, sellers' price, quantity. */
  dPb: number
  dPs: number
  dQ: number
  /** Tax revenue as a percentage of initial spending. */
  revenuePct: number
}

const NaNBurden = (status: BurdenStatus): Burden => ({ status, sB: NaN, sS: NaN, dPb: NaN, dPs: NaN, dQ: NaN, revenuePct: NaN })

/**
 * Small-tax incidence: tau a fraction of the initial price (tauPct in percent). Shares E_S/(E_S + |E_D|); a perfectly
 * elastic side (checkbox) gives the whole burden to the other side. 'collapse' flags a linear approximation whose
 * quantity change would reach −100 percent or beyond, where the formula no longer describes a market.
 */
export function burden(ed: number, es: number, tauPct: number, demandInf = false, supplyInf = false): Burden {
  const tau = tauPct / 100
  if (demandInf && supplyInf) return NaNBurden('both-elastic')
  let sB: number
  let dq: number // fraction of initial quantity
  if (demandInf) {
    sB = 0
    dq = -es * tau
  } else if (supplyInf) {
    sB = 1
    dq = -Math.abs(ed) * tau
  } else {
    const d = Math.abs(ed)
    if (d + es === 0) return NaNBurden('both-inelastic')
    sB = es / (es + d)
    dq = -((es * d) / (es + d)) * tau
  }
  const sS = 1 - sB
  if (dq <= -1) return { ...NaNBurden('collapse'), sB, sS, dPb: sB * tauPct, dPs: -sS * tauPct }
  return { status: 'ok', sB, sS, dPb: sB * tauPct, dPs: -sS * tauPct, dQ: dq * 100, revenuePct: tau * (1 + dq) * 100 }
}

/** Schematic market through (Q, P) = (100, 10): demand slope −10|E_D| quantity per dollar, supply +10·E_S. */
export const SCHEMATIC = { q0: 100, p0: 10 }
