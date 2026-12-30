import { callValue, pvX } from './math-ch11'
import { irrRoots, npv } from './math-ch08'

/**
 * UC13 chapter 13 — pure mathematics for f13-2 … f13-4, i13-1 and i13-2 (the Zizanic free cash flows, NPV profile,
 * sequel option, the whole-decision explorer, and the terminal value against growth). No React.
 */

/* ───────────── Zizanic data ───────────── */

/** Net free cash flows (millions of dollars) today, 2003, 2004, 2005. */
export const ZIZ_CFS: readonly number[] = [-50.1, 34.74, 12.34, 11.04]
/** The same stream with the $1 million salvage taxed at 40 % in 2005. */
export const ZIZ_CFS_SALVAGE_TAXED: readonly number[] = [-50.1, 34.74, 12.34, 10.64]
export const ZIZ = { tax: 0.4, S: 1.95, X: 2, T: 3, base: 50.1 } as const

export type ZizSeries = 'ebit' | 'dep' | 'capx' | 'costume' | 'nwc' | 'salvage'

/** Components of each year's free cash flow (index 0 = today, 2002). */
export const ZIZ_COMPONENTS: { key: ZizSeries; label: string; values: readonly number[] }[] = [
  { key: 'ebit', label: 'After-tax EBIT', values: [0, 17.94, -4.26, -6.66] },
  { key: 'dep', label: 'Depreciation add-back', values: [0, 16.6, 16.6, 16.6] },
  { key: 'capx', label: 'Script and production purchase (capital expenditure)', values: [-49.8, 0, 0, 0] },
  { key: 'costume', label: 'Costume sale postponed', values: [-0.3, 0.3, 0, 0] },
  { key: 'nwc', label: 'Working capital', values: [0, -0.1, 0, 0.1] },
  { key: 'salvage', label: 'Salvage', values: [0, 0, 0, 1.0] },
]

/** Sum of the components in year i (equals ZIZ_CFS[i] up to rounding). */
export const componentSum = (i: number): number => ZIZ_COMPONENTS.reduce((a, c) => a + c.values[i], 0)

/* ───────────── f13-3: NPV profile ───────────── */

/** NPV of the Zizanic stream at rate r (fraction). */
export const zizNpv = (r: number, cfs: readonly number[] = ZIZ_CFS): number => npv(cfs, r)

/** Internal rate of return of a stream: the single root, or null when none (or several) exist. */
export function uniqueIrr(cfs: readonly number[]): number | null {
  const roots = irrRoots(cfs)
  return roots.length === 1 ? roots[0] : null
}

/** Curve points (rate in percent, NPV) from 0 to 20 % in steps of 0.25 %. */
export function npvCurve(): [number, number][] {
  const out: [number, number][] = []
  for (let i = 0; i <= 80; i++) out.push([i * 0.25, zizNpv((i * 0.25) / 100)])
  return out
}

export const ZIZ_WACC = 0.11011

/** Highlighted rates of f13-3 (percent). The IRR entry is computed, not typed. */
export function highlightRates(): { rate: number; kind: 'pos' | 'irr' | 'neg'; label: string }[] {
  const irr = (uniqueIrr(ZIZ_CFS) as number) * 100
  return [
    { rate: 7.21, kind: 'pos', label: "asset beta 0.69 from MGM and Harrah's (Exercise 16)" },
    { rate: 9.5, kind: 'pos', label: 'Pixar daily beta 1.00' },
    { rate: irr, kind: 'irr', label: 'IRR' },
    { rate: 11.01, kind: 'neg', label: 'firm WACC' },
    { rate: 11.75, kind: 'neg', label: 'Pixar monthly beta 1.30, all-equity' },
  ]
}

/* ───────────── f13-4: sequel option ───────────── */

export const SEQUEL_R = 0.02
export const SEQUEL_PVX = pvX(ZIZ.X, SEQUEL_R, ZIZ.T)
export const SEQUEL_LOWER = ZIZ.S - SEQUEL_PVX

/** Black–Scholes value of the sequel call at annual volatility sigma (fraction, > 0). */
export const sequelCall = (sigma: number): number => callValue(ZIZ.S, SEQUEL_PVX, sigma * Math.sqrt(ZIZ.T))

/** Curve points (sigma in percent, value) from 1 % to 100 % in steps of 1 %. */
export function sequelCurve(): [number, number][] {
  return Array.from({ length: 100 }, (_, i) => [i + 1, sequelCall((i + 1) / 100)] as [number, number])
}

/* ───────────── i13-1: the whole decision ───────────── */

export interface ZizInput {
  beta: number
  mrp: number
  rf: number
  kD: number
  /** Debt share w of the project's value (fraction). */
  w: number
  sigma: number
  taxSalvage: boolean
}

export const ZIZ_DEFAULT: ZizInput = { beta: 1.3, mrp: 0.075, rf: 0.02, kD: 0.058, w: 0.3186, sigma: 0.5, taxSalvage: false }

export type Decision = 'accept' | 'reject' | 'indifferent'

/** Decision on a value rounded to two decimals. */
export function decide(v: number): Decision {
  const r = Math.round((v + Math.sign(v) * 1e-9) * 100) / 100
  return r > 0 ? 'accept' : r < 0 ? 'reject' : 'indifferent'
}

export interface ZizResult {
  rA: number
  kE: number
  wacc: number
  npvA: number
  npvW: number
  newDebt: number
  shield: number
  pvTs: number
  apv: number
  option: number
  /** DCF value plus the option, for all-equity, WACC and APV. */
  totals: [number, number, number]
  decisions: [Decision, Decision, Decision]
  /** NPV at 0 % (the sum of the cash flows). */
  npvZero: number
  /** The unique IRR (fraction) or null when it is not defined. */
  irr: number | null
  noExtraDebt: boolean
}

export function zizanic(p: ZizInput): ZizResult {
  const cfs = p.taxSalvage ? ZIZ_CFS_SALVAGE_TAXED : ZIZ_CFS
  const rA = p.rf + p.beta * p.mrp
  const kE = (rA - p.w * p.kD) / (1 - p.w)
  const wacc = rA - ZIZ.tax * p.w * p.kD
  const npvA = npv(cfs, rA)
  const npvW = npv(cfs, wacc)
  const newDebt = p.w * ZIZ.base
  const shield = ZIZ.tax * p.kD * newDebt
  let pvTs = 0
  for (let s = 1; s <= ZIZ.T; s++) pvTs += shield / (1 + p.rf) ** s
  const apv = npvA + pvTs
  const option = callValue(ZIZ.S, pvX(ZIZ.X, p.rf, ZIZ.T), p.sigma * Math.sqrt(ZIZ.T))
  const totals: [number, number, number] = [npvA + option, npvW + option, apv + option]
  return {
    rA,
    kE,
    wacc,
    npvA,
    npvW,
    newDebt,
    shield,
    pvTs,
    apv,
    option,
    totals,
    decisions: [decide(totals[0]), decide(totals[1]), decide(totals[2])],
    npvZero: cfs.reduce((a, c) => a + c, 0),
    irr: uniqueIrr(cfs),
    noExtraDebt: p.w === 0,
  }
}

/* ───────────── i13-2: terminal value and growth ───────────── */

export interface TvInput {
  k: number
  g: number
  t: number
  ebit: number
  na: number
  horizon: number
}

export const TV_DEFAULT: TvInput = { k: 0.1, g: 0.03, t: 0.4, ebit: 100, na: 500, horizon: 5 }

/** TV(g) = ((1 + g) x − g NA) / (k − g) for g < k; null otherwise. */
export function tvAt(x: number, na: number, k: number, g: number): number | null {
  return g < k ? ((1 + g) * x - g * na) / (k - g) : null
}

/** g must stay at least 0.25 percentage points below k. */
export const tvTooClose = (k: number, g: number): boolean => g >= k - 0.0025 - 1e-12

export type TvStatus = 'adds' | 'destroys' | 'timing' | 'neutral'

export type TvResult =
  | { ok: false }
  | {
      ok: true
      x: number
      tv: number
      flat: number
      change: number
      roa: number
      eva: number
      tvOverEbit: number
      tvOverNa: number
      nStar: number
      pv: number
      status: TvStatus
    }

export function terminalGrowth(p: TvInput): TvResult {
  if (tvTooClose(p.k, p.g)) return { ok: false }
  const x = p.ebit * (1 - p.t)
  const tv = tvAt(x, p.na, p.k, p.g) as number
  const flat = x / p.k
  const nStar = (x * (1 + p.k)) / p.k
  const eva = x - p.k * p.na
  let status: TvStatus
  if (Math.abs(p.na - nStar) <= 1e-9 * Math.max(1, nStar)) status = 'neutral'
  else if (p.na > nStar) status = 'destroys'
  else status = eva < 0 ? 'timing' : 'adds'
  return {
    ok: true,
    x,
    tv,
    flat,
    change: tv - flat,
    roa: x / p.na,
    eva,
    tvOverEbit: tv / p.ebit,
    tvOverNa: tv / p.na,
    nStar,
    pv: tv / (1 + p.k) ** p.horizon,
    status,
  }
}

/** Chart range of g: 0 to the smaller of 8 % and k − 0.5 %, stretched to include a valid chosen g. */
export const tvGMax = (k: number, g: number): number => Math.max(Math.min(0.08, k - 0.005), tvTooClose(k, g) ? 0 : g)

/** Curve points (g in percent, TV) at 0.1 % steps up to `gMax` (fraction). */
export function tvCurve(x: number, na: number, k: number, gMax: number): [number, number][] {
  const out: [number, number][] = []
  const n = Math.round(gMax * 1000)
  for (let i = 0; i <= n; i++) {
    const v = tvAt(x, na, k, i / 1000)
    if (v !== null) out.push([i / 10, v])
  }
  return out
}
