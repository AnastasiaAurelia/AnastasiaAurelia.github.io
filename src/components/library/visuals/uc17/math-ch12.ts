/** UC17 chapter 12 — pure maths for f12-1 … f12-6, i12-1 and i12-2 (monopoly and price discrimination). */

export type Pt = [number, number]

/* ───────────── the ferry: P = 36 − 2Q, C = 50 + Q² ───────────── */

export const demandF = (Q: number): number => 36 - 2 * Q
export const mrF = (Q: number): number => 36 - 4 * Q
export const mcF = (Q: number): number => 2 * Q
export const acF = (Q: number): number => 50 / Q + Q
export const avcF = (Q: number): number => Q
export const FERRY = { qm: 6, pm: 24, qc: 9, pc: 18, profit: 58, wc: 162, wm: 144, fixed: 50 }
export const F121 = { gain: 22, loss: 12, r6: 144, r7: 154, mrDiscrete: 10 }
export const revenueF = (Q: number): number => Q * demandF(Q)

/* ───────────── f12-3 lettered areas ───────────── */

export const F123 = {
  A: 36,
  B: 36,
  C: 9,
  D: 72,
  E: 9,
  csComp: 81,
  psComp: 81,
  csMon: 36,
  psMon: 108,
  dwl: 18,
}

/* ───────────── i12-1: general linear monopoly ───────────── */

export interface MonoParams {
  a: number
  b: number
  m0: number
  m1: number
  F: number
}
export const I121_DEFAULT: MonoParams & { discriminate: boolean } = { a: 36, b: 2, m0: 0, m1: 2, F: 50, discriminate: false }

export interface Mono {
  noTrade: boolean
  Qm: number
  Pm: number
  MCm: number
  Qc: number
  Pc: number
  CS: number
  PS: number
  profit: number
  Wc: number
  DWL: number
  dwlPct: number
  eps: number
  lerner: number
  invEps: number
  AC: number
  /** Perfect price discrimination outcome. */
  pd: { Q: number; CS: number; PS: number; profit: number; DWL: number; MC: number; AC: number }
  zeroMC: boolean
  constMC: boolean
}

export function monopoly(p: MonoParams): Mono {
  const { a, b, m0, m1, F } = p
  const zeroMC = m0 === 0 && m1 === 0
  const constMC = m1 === 0
  if (a <= m0) {
    const z = { Q: 0, CS: 0, PS: 0, profit: -F, DWL: 0, MC: m0, AC: NaN }
    return { noTrade: true, Qm: 0, Pm: a, MCm: m0, Qc: 0, Pc: a, CS: 0, PS: 0, profit: -F, Wc: 0, DWL: 0, dwlPct: 0, eps: NaN, lerner: NaN, invEps: NaN, AC: NaN, pd: z, zeroMC, constMC }
  }
  const Qm = (a - m0) / (2 * b + m1)
  const Pm = a - b * Qm
  const MCm = m0 + m1 * Qm
  const Qc = (a - m0) / (b + m1)
  const Pc = a - b * Qc
  const CS = (b * Qm * Qm) / 2
  const PS = (Pm - m0) * Qm - (m1 * Qm * Qm) / 2
  const Wc = ((a - m0) * Qc) / 2
  const DWL = ((Pm - MCm) * (Qc - Qm)) / 2
  const eps = -Pm / (b * Qm)
  const lerner = (Pm - MCm) / Pm
  const AC = F / Qm + m0 + (m1 * Qm) / 2
  const acPd = F / Qc + m0 + (m1 * Qc) / 2
  return {
    noTrade: false,
    Qm,
    Pm,
    MCm,
    Qc,
    Pc,
    CS,
    PS,
    profit: PS - F,
    Wc,
    DWL,
    dwlPct: (DWL / Wc) * 100,
    eps,
    lerner,
    invEps: -1 / eps,
    AC,
    pd: { Q: Qc, CS: 0, PS: Wc, profit: Wc - F, DWL: 0, MC: m0 + m1 * Qc, AC: acPd },
    zeroMC,
    constMC,
  }
}

/* ───────────── f12-4: third-degree discrimination ───────────── */

export const F124 = {
  mc: 4,
  business: { q: 18, p: 22, profit: 324, eps: -11 / 9, demand: (Q: number) => 40 - Q, mr: (Q: number) => 40 - 2 * Q, single: 74 / 3 },
  tourist: { q: 16, p: 12, profit: 128, eps: -1.5, demand: (Q: number) => 20 - Q / 2, mr: (Q: number) => 20 - Q, single: 28 / 3 },
  singlePrice: 46 / 3,
  singleProfit: 1156 / 3,
  totalProfit: 452,
}
/** Profit at one common price P (both groups served), MC 4. */
export const singlePriceProfit = (P: number): number => (P - 4) * (Math.max(40 - P, 0) + Math.max(40 - 2 * P, 0))

/* ───────────── f12-5: screening (heavy 12 − x, light 8 − x, MC 0) ───────────── */

export const F125 = { xL: 4, xH: 12, lightFee: 24, rent: 16, heavyFee: 56, profit: 80, given: 8, compare: { xL: 8, rent: 32, feeH: 40, profit: 72 } }
export const heavyD = (x: number): number => 12 - x
export const lightD = (x: number): number => 8 - x
/** Profit when the light package is xL (light fee = area under light demand, heavy fee = 72 − rent, rent = 4 xL). */
export const screeningProfit = (xL: number): number => 8 * xL - (xL * xL) / 2 + (72 - 4 * xL)

/* ───────────── i12-2: price cap on the ferry ───────────── */

export const I122_DEFAULT = { cap: 20 } as const
export const VIABLE_CAP = Math.sqrt(200)

export type CapStatus = 'no-bind' | 'competitive' | 'binds' | 'shortage' | 'none'
export interface CapResult {
  P: number
  Q: number
  Qd: number
  shortage: number
  CS: number
  PS: number
  profit: number
  W: number
  DWL: number
  status: CapStatus
  negative: boolean
}

export function capOutcome(p: number): CapResult {
  let P: number
  let Q: number
  let status: CapStatus
  if (p >= 24) {
    P = 24
    Q = 6
    status = 'no-bind'
  } else if (p === 18) {
    P = 18
    Q = 9
    status = 'competitive'
  } else if (p > 18) {
    P = p
    Q = (36 - p) / 2
    status = 'binds'
  } else if (p > 0) {
    P = p
    Q = p / 2
    status = 'shortage'
  } else {
    P = 0
    Q = 0
    status = 'none'
  }
  const Qd = p >= 24 ? 6 : Math.max((36 - p) / 2, 0)
  const shortage = p < 18 ? Math.max(Qd - Q, 0) : 0
  const CS = Q > 0 ? (36 - P) * Q - Q * Q : 0
  const PS = P * Q - Q * Q
  const profit = PS - 50
  const W = 36 * Q - 2 * Q * Q
  return { P, Q, Qd: status === 'no-bind' ? 6 : Qd, shortage, CS, PS, profit, W, DWL: FERRY.wc - W, status, negative: profit < -1e-9 }
}

/* ───────────── f12-6: natural monopoly (water utility) ───────────── */

export const demandW = (Q: number): number => 100 - Q
export const mrW = (Q: number): number => 100 - 2 * Q
export const acW = (Q: number): number => 1200 / Q + 20
export const F126 = {
  M: [40, 60] as Pt,
  A: [60, 40] as Pt,
  E: [80, 20] as Pt,
  other: [20, 80] as Pt,
  mc: 20,
  fixedCost: 1200,
  lossRect: 1200,
  profitRect: 400,
  dwlM: 800,
  dwlA: 200,
  acStart: 1200 / 90,
}
/** Roots of demand = AC: Q² − 80Q + 1200 = 0. */
export const acRoots = (): [number, number] => {
  const d = Math.sqrt(80 * 80 - 4 * 1200)
  return [(80 - d) / 2, (80 + d) / 2]
}
