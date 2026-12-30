/**
 * UC13 chapter 12 — pure mathematics for f12-1 … f12-4, i12-1 and i12-2 (XYZ terminal values and the growth test,
 * ADI multiples, Tarn Tools maximum price, the Brightwater APV bridge). No React.
 */

/* ───────────── XYZ (f12-1, f12-2, i12-1) ───────────── */

export const XYZ = { fcf: [5.2, 5.52, 3.5, 15.16, 3.8], sales5: 293, na5: 128, tax: 0.34, debt: 30, k: 0.13, ppe5: 80, nwc5: 48 } as const

export const pv5 = (k: number): number => XYZ.fcf.reduce((a, f, i) => a + f / (1 + k) ** (i + 1), 0)

/** After-tax operating profit after year 5 at margin alpha: X = alpha × 293 × 0.66. */
export const xProfit = (alpha: number): number => alpha * XYZ.sales5 * (1 - XYZ.tax)

/** Growing-perpetuity terminal value TV = [(1+g) X − g NA] / (k − g); null when g ≥ k. */
export function terminalValue(alpha: number, g: number, k: number): number | null {
  if (!(g < k)) return null
  return ((1 + g) * xProfit(alpha) - g * XYZ.na5) / (k - g)
}

/** Liquidation with zero salvage: τ·PPE + NWC (75.2). */
export const LIQUIDATION_TV = XYZ.tax * XYZ.ppe5 + XYZ.nwc5

export interface Scenario {
  name: string
  alpha: number | null
  g: number | null
}
export const SCENARIOS: Scenario[] = [
  { name: '1 Liquidation', alpha: null, g: null },
  { name: '2 g=5%, margin 10%', alpha: 0.1, g: 0.05 },
  { name: '3 g=0, margin 10%', alpha: 0.1, g: 0 },
  { name: '4 g=5%, margin 5%', alpha: 0.05, g: 0.05 },
  { name: '5 g=0, margin 5%', alpha: 0.05, g: 0 },
]

export function scenarioValues(s: Scenario, k = XYZ.k) {
  const tv = s.alpha === null || s.g === null ? LIQUIDATION_TV : (terminalValue(s.alpha, s.g, k) as number)
  const pvtv = tv / (1 + k) ** 5
  const p5 = pv5(k)
  const firm = p5 + pvtv
  return { tv, pvtv, pv5: p5, firm, stock: firm - XYZ.debt }
}

/** Break-even margin at which the terminal value does not depend on g: NA × k/(1+k) / (293 × 0.66). */
export const breakEvenMargin = (k = XYZ.k): number => (XYZ.na5 * (k / (1 + k))) / (XYZ.sales5 * (1 - XYZ.tax))

/** Growth rate at which the TV numerator (1+g)X − g·NA is zero: g = X/(NA − X); null when it is not in (0, k). */
export function zeroCrossing(alpha: number, k = XYZ.k): number | null {
  const x = xProfit(alpha)
  const g = XYZ.na5 > x ? x / (XYZ.na5 - x) : NaN
  return g > 0 && g < k ? g : null
}

export interface XyzInput {
  alpha: number
  g: number
  k: number
}
export const XYZ_DEFAULT: XyzInput = { alpha: 0.1, g: 0.05, k: 0.13 }

export type Verdict = 'adds' | 'destroys' | 'neutral'

export type XyzResult =
  | { ok: false; message: string }
  | {
      ok: true
      pv5: number
      tv: number
      pvtv: number
      firm: number
      stock: number
      flatTv: number
      ratio: number
      threshold: number
      verdict: Verdict
      zeroG: number
      /** Same margin with g = 0 (the thin comparison bar). */
      flatPvtv: number
      flatFirm: number
    }

export function xyz({ alpha, g, k }: XyzInput): XyzResult {
  if (!(g < k)) return { ok: false, message: 'Growth must be below the cost of capital: the perpetuity has no finite value' }
  const tv = terminalValue(alpha, g, k) as number
  const p5 = pv5(k)
  const pvtv = tv / (1 + k) ** 5
  const x = xProfit(alpha)
  const ratio = x / XYZ.na5
  const threshold = k / (1 + k)
  const flatTv = x / k
  const flatPvtv = flatTv / (1 + k) ** 5
  return {
    ok: true,
    pv5: p5,
    tv,
    pvtv,
    firm: p5 + pvtv,
    stock: p5 + pvtv - XYZ.debt,
    flatTv,
    ratio,
    threshold,
    verdict: growthVerdict(g, ratio, threshold),
    zeroG: XYZ.na5 > x ? x / (XYZ.na5 - x) : NaN,
    flatPvtv,
    flatFirm: p5 + flatPvtv,
  }
}

/** Growth test: neutral when g = 0 or the two percentages agree within 0.005 percentage points. */
export function growthVerdict(g: number, ratio: number, threshold: number): Verdict {
  if (g === 0 || Math.abs(ratio - threshold) * 100 <= 0.005) return 'neutral'
  if (g > 0) return ratio > threshold ? 'adds' : 'destroys'
  // negative growth (shrinking): the mirror image
  return ratio > threshold ? 'destroys' : 'adds'
}

/* ───────────── f12-3: ADI multiples ───────────── */

/** Equity values are the chapter's (computed with the unrounded shaded multiples 20.9×0.85, 23.1×0.85, 4.6×0.85, 3.5×0.85). */
export const ADI = {
  shares: 114.5,
  debt: 345.7,
  bars: [
    { label: 'P/E 17.8 × net income 119.3', equity: 2119.4, kind: 'cash' as const },
    { label: '(D+E)/EBIT(1−t) 19.6 × 122.7, less debt 345.7', equity: 2063.5, kind: 'cash' as const },
    { label: 'M/B equity 3.9 × book equity 656.0', equity: 2565.0, kind: 'asset' as const },
    { label: 'M/B firm 3.0 × book firm 1001.7, less debt 345.7', equity: 2634.4, kind: 'asset' as const },
  ],
}
export const adiPrice = (equity: number): number => equity / ADI.shares

/* ───────────── i12-2: Tarn Tools ───────────── */

export type TarnScenario = 'a' | 'b' | 'c'
export const TARN = { s0: 100, growth: 0.06, na0: 40, tax: 0.4, debt: 20, shares: 2, market: 20, plant: 0.15 } as const

/** Pre-tax operating margin in year s (1..6; year 6 is the steady margin). */
export function tarnMargin(sc: TarnScenario, s: number): number {
  if (sc === 'a') return 1 - 0.72 - 0.22
  const cogs = s === 1 ? 0.7 : 0.68
  if (sc === 'b') return 1 - cogs - 0.22
  const sga = s === 1 ? 0.21 : s === 2 ? 0.2 : 0.19
  return 1 - cogs - sga
}

export interface TarnInput {
  sc: TarnScenario
  w: number
  k: number
}
export const TARN_DEFAULT: TarnInput = { sc: 'c', w: 0.25, k: 0.11 }

export type TarnResult =
  | { ok: false; message: string }
  | {
      ok: true
      pv: number
      pvtv: number
      firm: number
      equity: number
      price: number
      premium: number
      ratio: number
      threshold: number
      verdict: Verdict
      negative: boolean
    }

export function tarn({ sc, w, k }: TarnInput): TarnResult {
  if (!(k > TARN.growth)) return { ok: false, message: 'Cost of capital must exceed the growth rate of 6%' }
  const nar = w + TARN.plant
  let prevNa: number = TARN.na0
  let pv = 0
  for (let s = 1; s <= 6; s++) {
    const sales = TARN.s0 * (1 + TARN.growth) ** s
    const na = nar * sales
    const fcf = sales * tarnMargin(sc, s) * (1 - TARN.tax) - (na - prevNa)
    if (s <= 5) pv += fcf / (1 + k) ** s
    else {
      const tv = fcf / (k - TARN.growth)
      const pvtv = tv / (1 + k) ** 5
      const firm = pv + pvtv
      const equity = firm - TARN.debt
      const price = equity / TARN.shares
      const ratio = (tarnMargin(sc, 6) * (1 - TARN.tax)) / nar
      const threshold = k / (1 + k)
      return {
        ok: true,
        pv,
        pvtv,
        firm,
        equity,
        price,
        premium: (price / TARN.market - 1) * 100,
        ratio,
        threshold,
        verdict: growthVerdict(TARN.growth, ratio, threshold),
        negative: equity < 0,
      }
    }
    prevNa = na
  }
  return { ok: false, message: 'unreachable' }
}

/* ───────────── f12-4: Brightwater ───────────── */

export const BRIGHT = {
  kA: 0.05 + 0.9 * 0.06,
  fcf: [60, 66, 72, 78, 84],
  g: 0.03,
  debt: [600, 540, 470, 390, 330, 300],
  kD: 0.1,
  tax: 0.36,
  shares: 100,
  oldDebt: 150,
}

export function brightwater(stress = false) {
  const { kA, kD, tax } = BRIGHT
  const f = stress ? 0.9 : 1
  const g = stress ? 0.02 : BRIGHT.g
  const flows = BRIGHT.fcf.map((x) => x * f)
  const pvFcf = flows.reduce((a, x, i) => a + x / (1 + kA) ** (i + 1), 0)
  const tv = (flows[4] * (1 + g)) / (kA - g)
  const pvtv = tv / (1 + kA) ** 5
  const unlevered = pvFcf + pvtv
  let pvShield5 = 0
  for (let t = 1; t <= 5; t++) pvShield5 += (tax * kD * BRIGHT.debt[t - 1]) / (1 + kD) ** t
  const pvShieldAfter = (tax * BRIGHT.debt[5]) / (1 + kD) ** 5
  const apv = unlevered + pvShield5 + pvShieldAfter
  const equity = apv - BRIGHT.oldDebt
  return { pvFcf, tv, pvtv, unlevered, pvShield5, pvShieldAfter, apv, equity, perShare: equity / BRIGHT.shares }
}

export const BRIGHT_MARKS = { market: 8, bid: 9 }
