/**
 * UC13 chapter 5 — pure mathematics for f5-1 … f5-5, i5-1 and i5-2 (XYZ underpricing, the equity cutoff,
 * safe/risky debt/equity underpricing, the pecking-order debt ratio, the free-cash-flow hypothesis). No React.
 */

/* ───────────── XYZ example (f5-1, f5-2, i5-1) ───────────── */

export const XYZ = { ag: 150, ab: 50, p: 0.5, pv: 20, outlay: 12 }

/** Pooled value p Ag + (1 − p) Ab. */
export const pooled = (ag: number, ab: number, p: number): number => p * ag + (1 - p) * ab

/** Gain to the good type from issuing equity at the pooled price: PV − s (Ag + PV), s = I / (Abar + PV). */
export const gainGood = (i: number, ag: number, abar: number, pv: number): number => pv - (i / (abar + pv)) * (ag + pv)
/** Gain to the bad type at the pooled price. */
export const gainBad = (i: number, ab: number, abar: number, pv: number): number => pv - (i / (abar + pv)) * (ab + pv)
/** Cutoff outlay at which the good type's gain is zero: PV (Abar + PV) / (Ag + PV). */
export const cutoff = (ag: number, abar: number, pv: number): number => (pv * (abar + pv)) / (ag + pv)

/** f5-1: what existing good-type shareholders hold at the end, three ways of financing. */
export function f51(ag = XYZ.ag, abar = 100, pv = XYZ.pv, i = XYZ.outlay) {
  const vm = abar + pv
  const s = i / vm
  const internal = ag + (pv - i)
  const equity = (1 - s) * (ag + pv)
  return { s, internal, safeDebt: internal, equity, keptNpv: equity - ag, transferred: internal - equity, trueShareValue: s * (ag + pv) }
}

export type PeckingStatus =
  | { kind: 'invalid'; text: string }
  | { kind: 'noNpv'; text: string; npv: number }
  | { kind: 'tooBig'; text: string; npv: number; s: number }
  | { kind: 'pooling'; text: string }
  | { kind: 'separating'; text: string; announce: number; change: number; badGain: number; badCannot: boolean }

export interface PeckingInput {
  ag: number
  ab: number
  p: number
  pv: number
  i: number
}

export const I51_DEFAULT: PeckingInput = { ag: 150, ab: 50, p: 0.5, pv: 20, i: 12 }

export function pecking({ ag, ab, p, pv, i }: PeckingInput) {
  const abar = pooled(ag, ab, p)
  const vm = abar + pv
  const s = i / vm
  const npv = pv - i
  const gg = gainGood(i, ag, abar, pv)
  const gb = gainBad(i, ab, abar, pv)
  const star = cutoff(ag, abar, pv)
  let status: PeckingStatus
  if (!(ag > ab)) status = { kind: 'invalid', text: 'Good state must exceed bad state' }
  else if (!(npv > 0)) status = { kind: 'noNpv', text: 'NPV is not positive: no good project is at stake', npv }
  else if (!(s < 1)) status = { kind: 'tooBig', text: 'Outlay exceeds the market value of the firm: equity cannot fund it', npv, s }
  else if (gg >= 0) status = { kind: 'pooling', text: 'Pooling: both types issue; no information revealed' }
  else {
    const announce = ab + pv
    status = {
      kind: 'separating',
      text: 'Underinvestment: only the bad type issues; the market infers assets = Ab; announcement value = Ab + PV',
      announce,
      change: abar > 0 ? announce / abar - 1 : NaN,
      badGain: npv,
      badCannot: i >= announce,
    }
  }
  return { abar, vm, s, npv, gg, gb, star, status }
}

/* ───────────── f5-3: underpricing by claim type ───────────── */

export const F53 = { goodPayoff: 187, badPayoff: 77, rate: 0.1, pooledValue: 120, goodValue: 170 }

/** Market price of a debt claim with face F (safe if F <= bad payoff): expected payoff discounted. */
export function debtRaised(face: number): number {
  const { goodPayoff, badPayoff, rate } = F53
  const goodPays = Math.min(face, goodPayoff)
  const badPays = Math.min(face, badPayoff)
  return (0.5 * goodPays + 0.5 * badPays) / (1 + rate)
}
/** Cost to the good firm of raising with debt of face F: its true PV of the claim minus the cash raised. */
export const debtCost = (face: number): number => Math.min(face, F53.goodPayoff) / (1 + F53.rate) - debtRaised(face)
/** Cost to the good firm of raising `amount` by equity: 50 × amount / 120. */
export const equityCost = (amount: number): number => ((F53.goodValue - F53.pooledValue) * amount) / F53.pooledValue

export const F53_FACES = [77, 100, 140] as const

/* ───────────── f5-4: pecking-order debt ratio ───────────── */

export interface Balance {
  d: number
  e: number
  a: number
}

export const F54_START: Balance = { d: 40, e: 60, a: 100 }

/** One year of a firm that never issues equity and pays no dividend: profit retained, investment funded, net flow repays/raises debt. */
export function peckingYear(b: Balance, profit: number, invest: number): Balance {
  const net = profit - invest
  const d = b.d - net
  const e = b.e + profit
  return { d, e, a: d + e }
}
export const debtRatio = (b: Balance): number => (b.d / b.a) * 100

/* ───────────── f5-5 / i5-2: free cash flow hypothesis ───────────── */

export interface FcfInput {
  c: number
  r: number
  w: number
  d: number
}

export const I52_DEFAULT: FcfInput = { c: 20, r: 0.1, w: 0.4, d: 100 }

export function fcf({ c, r, w, d }: FcfInput) {
  const v0 = c / r
  const interest = r * d
  const controlled = c - interest
  const wasted = w * controlled
  const equity = ((1 - w) * controlled) / r
  const total = d + equity
  return {
    v0,
    interest,
    controlled,
    wasted,
    equity,
    total,
    gain: w * d,
    agency: v0 - total,
    coverage: d > 0 && interest > 0 ? c / interest : null,
    /** Value wasted without any debt: w V0. */
    agencyNoDebt: w * v0,
  }
}
