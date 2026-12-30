/** UC17 chapter 14 — pure maths for f14-1 … f14-5 and i14-1 (labor demand, monopsony and the minimum wage). */

export type Pt = [number, number]

/* ───────────── f14-1: bakery, q = 20 √L, price 4, VMP = 40/√L ───────────── */

export const vmp = (L: number): number => 40 / Math.sqrt(L)
export const bakeryQ = (L: number): number => 20 * Math.sqrt(L)
export const F141 = {
  points: [[4, 20], [16, 10], [25, 8], [36, 40 / 6], [64, 5]] as Pt[],
  rows: [
    { w: 8, L: 25, q: 100, revenue: 400, wageBill: 200 },
    { w: 10, L: 16, q: 80, revenue: 320, wageBill: 160 },
  ],
}
/** Value of the marginal hour: price × (q(L) − q(L − 1)); 8.08 for the 25th, 7.92 for the 26th. */
export const marginalHour = (L: number): number => 4 * (bakeryQ(L) - bakeryQ(L - 1))

/* ───────────── f14-2: q = K^(1/4) L^(1/2), P = 16, r = 2 ───────────── */

export const shortRunL = (w: number): number => 256 / w ** 2
export const longRunL = (w: number): number => 1024 / w ** 3
export const F142 = {
  start: [16, 4] as Pt,
  shortAt6: 256 / 36,
  longAt6: 1024 / 216,
  shortFall: ((256 / 36 - 16) / 16) * 100,
  longFall: ((1024 / 216 - 16) / 16) * 100,
}

/* ───────────── f14-3: monopsony, MRP = 60 − L, supply 2L, ME = 4L ───────────── */

export const F143 = {
  mrp: (L: number) => 60 - L,
  supply: (L: number) => 2 * L,
  me: (L: number) => 4 * L,
  L: 12,
  value: 48,
  wage: 24,
  Lc: 20,
  wc: 40,
  dwl: 96,
  competition: { employers: 200, workers: 400 },
  monopsony: { employers: 360, workers: 144 },
}

/* ───────────── f14-4 / f14-5: competitive market and monopsony with a $14 floor ───────────── */

export const F144 = {
  eq: [48, 12] as Pt,
  floor: 14,
  demandAtFloor: 44,
  supplyAtFloor: 56,
  unemployment: 12,
  dwl: 6,
  employers: 484,
  workers: 374,
  before: { employers: 576, workers: 288, dwl: 0 },
}
export const F145 = {
  monopsony: [36, 18] as Pt,
  monopsonyWage: [36, 9] as Pt,
  withFloor: [44, 14] as Pt,
  competitive: [48, 12] as Pt,
  supplyAtFloor: [56, 14] as Pt,
  /** New marginal expenditure with the floor of 14: flat, jump at 56, then ME = L/2. */
  newMe: [[0, 14], [56, 14], [56, 28], [72, 36]] as Pt[],
}

/* ───────────── i14-1: linear labor market with a minimum wage ───────────── */

export interface LaborParams {
  a: number
  b: number
  c: number
  s: number
  wbar: number
}
export const I141_DEFAULT: LaborParams = { a: 36, b: 0.5, c: 0, s: 0.25, wbar: 14 }

export const demandAt = (p: LaborParams, w: number): number => Math.max(0, (p.a - w) / p.b)
export const supplyAt = (p: LaborParams, w: number): number => Math.max(0, (w - p.c) / p.s)
export const mrpAt = (p: LaborParams, L: number): number => p.a - p.b * L
export const supplyWage = (p: LaborParams, L: number): number => p.c + p.s * L

export type Regime = 'not binding' | 'supply-limited' | 'demand-limited' | 'no one hired'

export interface Outcome {
  L: number
  w: number
  regime: Regime
  /** Unemployment (competitive market): workers willing at the floor minus jobs. */
  U: number
  ES: number
  WS: number
  total: number
  DWL: number
}

export interface LaborResult {
  noTrade: boolean
  Lc: number
  wc: number
  Lm: number
  wm: number
  mrpM: number
  /** Supply elasticity at the monopsony point; NaN ("not defined") when L_m = 0. */
  eps: number
  /** Markdown (MRP − w)/w = 1/ε, percent. */
  markdownPct: number
  wMax: number
  maxSurplus: number
  comp: Outcome
  mono: Outcome
  /** Change in monopsony employment against the unregulated level. */
  dL: number
  floorAboveA: boolean
  aboveHarmless: boolean
  monoBinds: boolean
  compBinds: boolean
}

const surplus = (p: LaborParams, L: number, w: number, Lc: number) => {
  const ES = p.a * L - (p.b * L * L) / 2 - w * L
  const WS = w * L - p.c * L - (p.s * L * L) / 2
  const DWL = ((p.b + p.s) * (Lc - L) ** 2) / 2
  return { ES, WS, total: ES + WS, DWL }
}

const EMPTY: Outcome = { L: 0, w: 0, regime: 'not binding', U: 0, ES: 0, WS: 0, total: 0, DWL: 0 }

export function laborMarket(p: LaborParams): LaborResult {
  const { a, b, c, s, wbar } = p
  if (!(a > c)) {
    return { noTrade: true, Lc: 0, wc: 0, Lm: 0, wm: 0, mrpM: 0, eps: NaN, markdownPct: NaN, wMax: 0, maxSurplus: 0, comp: EMPTY, mono: EMPTY, dL: 0, floorAboveA: false, aboveHarmless: false, monoBinds: false, compBinds: false }
  }
  const Lc = (a - c) / (b + s)
  const wc = c + s * Lc
  const Lm = (a - c) / (b + 2 * s)
  const wm = c + s * Lm
  const mrpM = a - b * Lm
  const eps = Lm > 0 ? wm / (s * Lm) : NaN
  const wMax = a - b * Lm
  const maxSurplus = ((b + s) * Lc * Lc) / 2
  const floorOn = wbar > 0
  const floorAboveA = floorOn && wbar >= a

  let comp: Outcome
  let mono: Outcome
  if (floorAboveA) {
    // Nobody is hired in either market.
    const U = supplyAt(p, wbar)
    comp = { L: 0, w: wbar, regime: 'no one hired', U, ES: 0, WS: 0, total: 0, DWL: maxSurplus }
    mono = { L: 0, w: wbar, regime: 'no one hired', U: 0, ES: 0, WS: 0, total: 0, DWL: maxSurplus }
  } else {
    if (!floorOn || wbar <= wc) {
      comp = { L: Lc, w: wc, regime: 'not binding', U: 0, ...surplus(p, Lc, wc, Lc) }
    } else {
      const L = demandAt(p, wbar)
      comp = { L, w: wbar, regime: 'demand-limited', U: Math.max(0, supplyAt(p, wbar) - L), ...surplus(p, L, wbar, Lc) }
    }
    if (!floorOn || wbar <= wm) {
      mono = { L: Lm, w: wm, regime: 'not binding', U: 0, ...surplus(p, Lm, wm, Lc) }
    } else {
      const S = supplyAt(p, wbar)
      const D = demandAt(p, wbar)
      const L = Math.min(S, D)
      mono = { L, w: wbar, regime: S < D ? 'supply-limited' : 'demand-limited', U: Math.max(0, S - D), ...surplus(p, L, wbar, Lc) }
    }
  }
  return {
    noTrade: false,
    Lc,
    wc,
    Lm,
    wm,
    mrpM,
    eps,
    markdownPct: Number.isFinite(eps) ? (100 / eps) : NaN,
    wMax,
    maxSurplus,
    comp,
    mono,
    dL: mono.L - Lm,
    floorAboveA,
    aboveHarmless: floorOn && wbar > wMax,
    monoBinds: floorOn && wbar > wm,
    compBinds: floorOn && wbar > wc,
  }
}

/** Employment as a function of the floor (right panel), both market structures. */
export function employmentCurves(p: LaborParams, w: number): { comp: number; mono: number } {
  const m = laborMarket({ ...p, wbar: w })
  return { comp: m.comp.L, mono: m.mono.L }
}

/** Marginal-expenditure path with a binding floor (drawn when wbar > w_m): flat, vertical jump, then c + 2sL up to `Lend`. */
export function meWithFloor(p: LaborParams, Lend: number): Pt[] {
  const S = supplyAt(p, p.wbar)
  return [[0, p.wbar], [S, p.wbar], [S, p.c + 2 * p.s * S], [Math.max(S, Lend), p.c + 2 * p.s * Math.max(S, Lend)]]
}

/** Horizontal axis maximum of the left panel: 1.2 × max(L_c, S at the floor), rounded up to a multiple of 10. */
export function leftAxisMax(p: LaborParams): number {
  const base = Math.max((p.a - p.c) / (p.b + p.s), supplyAt(p, Math.min(p.wbar, p.a)))
  return Math.max(10, Math.ceil((1.2 * base) / 10 - 1e-9) * 10)
}
