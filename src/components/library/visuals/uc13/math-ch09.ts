/**
 * UC13 chapter 9 — pure mathematics for f9-1 … f9-4, i9-1 and i9-2 (security market line vs firm-wide rate, leverage
 * and betas, unlevering/relevering, industry betas, APV versus WACC with a repaid loan). No React.
 */

/* ───────────── f9-1: firm-wide hurdle vs the SML ───────────── */

export const F91 = { rf: 0.05, mrp: 0.06, firm: 0.107, firmBeta: 0.95, s: { beta: 1.4, irr: 0.12 }, u: { beta: 0.5, irr: 0.095 } } as const
export const sml = (beta: number, rf = F91.rf, mrp = F91.mrp): number => rf + mrp * beta
/** NPV of a level perpetuity with the given IRR on `outlay`, discounted at the required return `k`. */
export const perpetuityNpv = (irr: number, k: number, outlay = 100): number => (irr * outlay) / k - outlay

/* ───────────── f9-2: leverage, betas and returns ───────────── */

export const F92 = { bA: 1, bD: 0.25, rf: 0.05, mrp: 0.06, t: 0.3 } as const

export function leverage(de: number) {
  const { bA, bD, rf, mrp, t } = F92
  const dv = de / (1 + de)
  const bE = bA + (bA - bD) * de
  const kD = rf + mrp * bD
  const kA = rf + mrp * bA
  const kE = rf + mrp * bE
  const wacc = kA - t * kD * dv
  return { dv, bE, kD, kA, kE, wacc, shield: t * kD * dv }
}

/* ───────────── i9-1: unlever / relever ───────────── */

export interface CompIn {
  be: number
  l: number
  bd: number
}
export interface Project9 {
  l: number
  bd: number
  rf: number
  mrp: number
  t: number
}
export type LevMode = 'dv' | 'd'

export const I91_COMPS: CompIn[] = [
  { be: 1.3, l: 0.4, bd: 0.25 },
  { be: 0.95, l: 0.1, bd: 0.2 },
  { be: 1.6, l: 0.55, bd: 0.3 },
]
export const I91_PROJECT: Project9 = { l: 0.3, bd: 0.2, rf: 0.045, mrp: 0.06, t: 0.25 }

export function unlever(c: CompIn, t: number, mode: LevMode): number {
  if (mode === 'dv') return (1 - c.l) * c.be + c.l * c.bd
  return (c.bd * (1 - t) * c.l + c.be * (1 - c.l)) / (1 - c.l + (1 - t) * c.l)
}

export function relever(bA: number, bD: number, l: number, t: number, mode: LevMode): number {
  const k = l / (1 - l)
  return mode === 'dv' ? bA + k * (bA - bD) : bA + (1 - t) * k * (bA - bD)
}

export function waccFor(p: Project9, bA: number, mode: LevMode) {
  const bE = relever(bA, p.bd, p.l, p.t, mode)
  const kE = p.rf + bE * p.mrp
  const kD = p.rf + p.bd * p.mrp
  const kA = p.rf + bA * p.mrp
  const wacc = p.l * (1 - p.t) * kD + (1 - p.l) * kE
  return { bE, kE, kD, kA, wacc }
}

export function levered(comps: CompIn[], p: Project9, mode: LevMode) {
  const betas = comps.map((c) => unlever(c, p.t, mode))
  const bA = betas.reduce((a, b) => a + b, 0) / betas.length
  const o = waccFor(p, bA, mode)
  const shortcut = mode === 'dv' ? o.kA - p.t * o.kD * p.l : o.kA * (1 - p.t * p.l)
  return { betas, bA, ...o, shortcut }
}

/* ───────────── f9-3: industry table ───────────── */

export interface Industry {
  name: string
  dv: number
  be: number
  ba: number
  wacc: number
  average?: boolean
}
export const INDUSTRIES: Industry[] = [
  { name: 'Electric and gas', dv: 43.2, be: 0.58, ba: 0.33, wacc: 8.1 },
  { name: 'Food production', dv: 22.9, be: 0.85, ba: 0.66, wacc: 11.0 },
  { name: 'Paper and plastic', dv: 30.4, be: 1.03, ba: 0.72, wacc: 11.4 },
  { name: 'Equipment', dv: 19.1, be: 1.02, ba: 0.83, wacc: 12.4 },
  { name: 'Retailers', dv: 21.7, be: 1.19, ba: 0.93, wacc: 13.2 },
  { name: 'Chemicals', dv: 17.3, be: 1.34, ba: 1.11, wacc: 14.7 },
  { name: 'Computer software', dv: 3.5, be: 1.33, ba: 1.28, wacc: 16.2 },
  { name: 'Average', dv: 21.5, be: 1.04, ba: 0.82, wacc: 12.3, average: true },
]

/* ───────────── f9-4 / i9-2: APV versus WACC ───────────── */

export const FCF9 = [50, 60, 70] as const
export const OUTLAY9 = 130
export interface ApvInput {
  d0: number
  kA: number
  kD: number
  t: number
}
export const APV_DEFAULT: ApvInput = { d0: 90, kA: 0.12, kD: 0.08, t: 0.3 }

export interface ApvRow {
  s: number
  vu: number
  vts: number
  v: number
  d: number
  e: number
  kE: number
  wacc: number
  /** False when equity is worthless (E ≤ 0): kE and WACC are undefined. */
  defined: boolean
}

export function apv(p: ApvInput) {
  const debt = [p.d0, (2 / 3) * p.d0, (1 / 3) * p.d0, 0]
  const vu = [0, 0, 0, 0]
  const vts = [0, 0, 0, 0]
  for (let s = 2; s >= 0; s--) {
    vu[s] = (FCF9[s] + vu[s + 1]) / (1 + p.kA)
    vts[s] = (p.t * p.kD * debt[s] + vts[s + 1]) / (1 + p.kD)
  }
  const rows: ApvRow[] = [0, 1, 2].map((s) => {
    const v = vu[s] + vts[s]
    const e = v - debt[s]
    const defined = e > 0
    const kE = defined ? p.kA + (p.kA - p.kD) * ((debt[s] - vts[s]) / e) : NaN
    const wacc = defined ? (p.kD * (1 - p.t) * debt[s]) / v + (kE * e) / v : NaN
    return { s, vu: vu[s], vts: vts[s], v, d: debt[s], e, kE, wacc, defined }
  })
  const allDefined = rows.every((r) => r.defined)
  let waccValue = NaN
  let constantValue = NaN
  if (allDefined) {
    let v = 0
    for (let s = 2; s >= 0; s--) v = (FCF9[s] + v) / (1 + rows[s].wacc)
    waccValue = v
    constantValue = FCF9.reduce((a, f, j) => a + f / (1 + rows[0].wacc) ** (j + 1), 0)
  }
  const apvValue = vu[0] + vts[0]
  return { rows, apvValue, npv: apvValue - OUTLAY9, waccValue, constantValue, error: constantValue - apvValue, allDefined }
}
