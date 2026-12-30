/** UC17 chapter 2 — pure maths for f2-1 … f2-4, i2-1 and i2-2 (apple juice market, shocks, price controls, tax). */

export type Pt = [number, number]

/* ───────────── the apple juice market (Problem Set 1) ───────────── */

/** Demand Q_D = 150 − 15P and supply Q_S = 10P − 5 (apples at 1, tea at 5). */
export const demandQ = (p: number): number => 150 - 15 * p
export const supplyQ = (p: number): number => 10 * p - 5
/** Inverse forms. */
export const demandP = (q: number): number => 10 - q / 15
export const supplyP = (q: number): number => 0.5 + q / 10

export const EQ_P = 6.2
export const EQ_Q = 57
export const P_AXIS_MAX = 10.5
export const Q_AXIS_MAX = 160

/** Quantity at which supply reaches the top of the f2-1 axis (P = 10.5): 100. */
export const supplyQAtTop = (): number => 10 * (P_AXIS_MAX - 0.5)

/* ───────────── f2-2: the pork illustration (straight lines through the lecture's points) ───────────── */

export const PORK = {
  e1: [220, 3.0] as Pt,
  /** Panel (a): demand shift. Supply through e1 and e2, slope 0.5/8 = 1/16. */
  a: { e2: [228, 3.5] as Pt, supplySlope: 1 / 16, demandSlope: -0.125, excessDemand: 12 },
  /** Panel (b): supply shift. Demand through e1 and e2, slope −0.11; supply slope 0.055. */
  b: { e2: [215, 3.55] as Pt, demandSlope: -0.11, supplySlope: 0.055, excessDemand: 15 },
}

export const porkSupplyA = (q: number): number => 3 + (q - 220) / 16
export const porkDemand1A = (q: number): number => 3 - 0.125 * (q - 220)
export const porkDemand2A = (q: number): number => 3 - 0.125 * (q - 232)
export const porkDemandB = (q: number): number => 3 + 0.11 * (220 - q)
export const porkSupply1B = (q: number): number => 3 + 0.055 * (q - 220)
export const porkSupply2B = (q: number): number => 3 + 0.055 * (q - 205)

/* ───────────── i2-1: input and substitute prices ───────────── */

export const I21_DEFAULT = { pa: 1, pt: 5 } as const

export interface Shift21 {
  pStar: number
  qStar: number
  /** Demand curve Q_D = a − 15P and supply Q_S = c + 10P. */
  a: number
  c: number
}

/** Q_D = 100 − 15P + 10 P_T, Q_S = 10P − 5 P_A; P* = (a − c)/25 and Q* = 10P* − 5 P_A. */
export function market21(pa: number, pt: number): Shift21 {
  const a = 100 + 10 * pt
  const c = -5 * pa
  const pStar = (a - c) / 25
  return { pStar, qStar: 10 * pStar + c, a, c }
}

export type ShiftName = 'none' | 'demand-right' | 'demand-left' | 'supply-right' | 'supply-left' | 'both'

export function shiftText(pa: number, pt: number): string {
  const d = pt === I21_DEFAULT.pt ? 0 : pt > I21_DEFAULT.pt ? 1 : -1
  const s = pa === I21_DEFAULT.pa ? 0 : pa > I21_DEFAULT.pa ? -1 : 1 // dearer apples: supply left
  const dName = d > 0 ? 'right' : 'left'
  const sName = s > 0 ? 'right' : 'left'
  if (d && s) return `Both shift: demand ${dName}, supply ${sName}`
  if (d) return `Demand shifts ${dName}`
  if (s) return `Supply shifts ${sName}`
  return 'No shift'
}

/** Rounds to `digits` decimals; −0 (and anything that rounds to zero) becomes 0, so no "−0.00" is ever shown. */
export const roundClean = (v: number, digits: number): number => {
  const r = Number(v.toFixed(digits))
  return r === 0 ? 0 : r
}

/** Fixed decimals with a true minus; `signed` adds + for positives; zero is never signed. */
export function fixed(v: number, digits: number, signed = false): string {
  if (!Number.isFinite(v)) return '—'
  const r = roundClean(v, digits)
  const s = Math.abs(r).toFixed(digits)
  if (r < 0) return `−${s}`
  return signed && r > 0 ? `+${s}` : s
}

/* ───────────── f2-3 / i2-2: price controls and a tax ───────────── */

export type Mode22 = 'none' | 'ceiling' | 'floor' | 'tax'

export interface Control {
  /** True if the control price binds (ceiling below 6.2, floor above 6.2). */
  binds: boolean
  qd: number
  qs: number
  /** Positive for a shortage (ceiling) or surplus (floor); 0 if the control does not bind. */
  gap: number
  traded: number
  marginalBuyerPrice: number
  loss: number
}

/** Triangle between the demand and supply prices at quantity q, out to the equilibrium: ½ (57 − q) |P_D(q) − P_S(q)|. */
export const efficiencyLoss = (q: number): number => 0.5 * (EQ_Q - q) * Math.abs((150 - q) / 15 - (q + 5) / 10)

export function control(mode: 'ceiling' | 'floor', k: number): Control {
  const qd = demandQ(k)
  const qs = supplyQ(k)
  const binds = mode === 'ceiling' ? k < EQ_P - 1e-9 : k > EQ_P + 1e-9
  if (!binds) return { binds, qd, qs, gap: 0, traded: EQ_Q, marginalBuyerPrice: EQ_P, loss: 0 }
  const traded = Math.max(0, Math.min(qd, qs))
  return { binds, qd, qs, gap: Math.abs(qd - qs), traded, marginalBuyerPrice: (150 - traded) / 15, loss: efficiencyLoss(traded) }
}

export interface TaxResult {
  q: number
  pBuyer: number
  pSeller: number
  revenue: number
  loss: number
  /** Buyers' share of the tax in percent; null when t = 0. */
  buyerShare: number | null
}

export function tax(t: number): TaxResult {
  return { q: 57 - 6 * t, pBuyer: 6.2 + 0.4 * t, pSeller: 6.2 - 0.6 * t, revenue: t * (57 - 6 * t), loss: 3 * t * t, buyerShare: t > 0 ? 40 : null }
}
