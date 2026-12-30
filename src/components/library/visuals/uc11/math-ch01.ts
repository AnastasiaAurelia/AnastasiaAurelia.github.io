/**
 * UC11 chapter 1 — pure mathematics for the bond figures: compounding (f1-1), cash-flow table (f1-2),
 * price–yield curves (f1-3) and the duration/convexity explorer (i1-1). Yields are decimal fractions
 * (0.05 = 5 %) everywhere in this module; the figures convert for display.
 */

/** Balance of 1 after t years at nominal rate r: annual crediting at integer years, m times a year, continuous. */
export const balanceAnnual = (t: number, r = 0.06): number => (1 + r) ** Math.floor(t + 1e-12)
export const balanceMonthly = (t: number, r = 0.06, m = 12): number => (1 + r / m) ** (m * t)
export const balanceContinuous = (t: number, r = 0.06): number => Math.exp(r * t)

/** Staircase points of the annual curve on [0, tMax]: flat between year ends, jumping at each integer. */
export function annualStaircase(tMax = 30, r = 0.06): [number, number][] {
  const pts: [number, number][] = [[0, 1]]
  for (let k = 0; k < tMax; k++) {
    pts.push([k + 1, (1 + r) ** k])
    pts.push([k + 1, (1 + r) ** (k + 1)])
  }
  return pts
}

/** Monthly compounding evaluated at month ends 0, 1/12, …, tMax. */
export function monthlyPoints(tMax = 30, r = 0.06): [number, number][] {
  const out: [number, number][] = []
  for (let i = 0; i <= tMax * 12; i++) out.push([i / 12, (1 + r / 12) ** i])
  return out
}

export interface CashFlowRow {
  t: number
  cash: number
  pv: number
}

/** Dated cash flows of a coupon bond (notional N, annual coupon C, n years) with present values at yield y. */
export function cashFlows(N = 100, C = 5, n = 10, y = 0.05): { rows: CashFlowRow[]; price: number; couponPv: number; notionalPv: number } {
  const rows: CashFlowRow[] = []
  for (let t = 1; t <= n; t++) {
    const cash = t === n ? C + N : C
    rows.push({ t, cash, pv: cash / (1 + y) ** t })
  }
  let couponPv = 0
  for (let t = 1; t <= n; t++) couponPv += C / (1 + y) ** t
  const notionalPv = N / (1 + y) ** n
  return { rows, price: rows.reduce((s, r) => s + r.pv, 0), couponPv, notionalPv }
}

/**
 * Price per `N` notional of an n-year bond with annual coupon C at yield y (decimal): the sum of discounted
 * cash flows, which equals C(1 − (1+y)^−n)/y + N(1+y)^−n and has the exact limit nC + N at y = 0.
 * Returns NaN for y ≤ −1 (discount factor undefined).
 */
export function bondPrice(C: number, n: number, y: number, N = 100): number {
  if (!(y > -1)) return Number.NaN
  let s = N / (1 + y) ** n
  for (let k = 1; k <= n; k++) s += C / (1 + y) ** k
  return s
}

/** Closed form C(1 − (1+y)^−n)/y + N(1+y)^−n with the y = 0 limit (kept for parity tests of the sum form). */
export function bondPriceClosed(C: number, n: number, y: number, N = 100): number {
  if (!(y > -1)) return Number.NaN
  if (y === 0) return n * C + N
  const v = (1 + y) ** -n
  return (C * (1 - v)) / y + N * v
}

/** P'(y) = −Σ kC(1+y)^{−k−1} − N n (1+y)^{−n−1}. */
export function priceD1(C: number, n: number, y: number, N = 100): number {
  let s = -N * n * (1 + y) ** (-n - 1)
  for (let k = 1; k <= n; k++) s -= k * C * (1 + y) ** (-k - 1)
  return s
}

/** P''(y) = Σ k(k+1)C(1+y)^{−k−2} + N n(n+1)(1+y)^{−n−2}. */
export function priceD2(C: number, n: number, y: number, N = 100): number {
  let s = N * n * (n + 1) * (1 + y) ** (-n - 2)
  for (let k = 1; k <= n; k++) s += k * (k + 1) * C * (1 + y) ** (-k - 2)
  return s
}

export interface ShockAnalysis {
  /** False when y0 + s ≤ −100 % (the price is undefined). */
  inRange: boolean
  base: number
  duration: number
  convexity: number
  /** Percentage changes (in percent): exact, duration only, duration + convexity. */
  exactPct: number
  durPct: number
  convPct: number
  /** Estimate minus exact, in percentage points. */
  durErr: number
  convErr: number
  /** Exact price at the shocked yield, and the two approximations' prices. */
  exactPrice: number
  durPrice: number
  convPrice: number
  zeroCoupon: boolean
}

/** Duration/convexity analysis. `y0` in percent, `s` in percentage points (as in the controls). */
export function analyzeShock(C: number, n: number, y0Pct: number, sPct: number, N = 100): ShockAnalysis {
  const y0 = y0Pct / 100
  const s = sPct / 100
  const base = bondPrice(C, n, y0, N)
  const duration = -priceD1(C, n, y0, N) / base
  const convexity = priceD2(C, n, y0, N) / base
  const inRange = y0 + s > -1
  const exactPrice = inRange ? bondPrice(C, n, y0 + s, N) : Number.NaN
  const durPrice = base * (1 - duration * s)
  const convPrice = base * (1 - duration * s + 0.5 * convexity * s * s)
  return {
    inRange,
    base,
    duration,
    convexity,
    exactPct: (exactPrice / base - 1) * 100,
    durPct: -duration * s * 100,
    convPct: (-duration * s + 0.5 * convexity * s * s) * 100,
    durErr: (-duration * s - (exactPrice / base - 1)) * 100,
    convErr: (-duration * s + 0.5 * convexity * s * s - (exactPrice / base - 1)) * 100,
    exactPrice,
    durPrice,
    convPrice,
    zeroCoupon: C === 0,
  }
}

export interface ShockCurves {
  /** Sample yields in percent. */
  x: number[]
  exact: number[]
  dur: number[]
  conv: number[]
  /** Padded vertical range over all three curves. */
  yRange: [number, number]
}

/** The three curves over y0 ± 4 percentage points (clipped at y > −90 %), with a 5 % padded vertical range. */
export function shockCurves(C: number, n: number, y0Pct: number, samples = 160, N = 100): ShockCurves {
  const y0 = y0Pct / 100
  const base = bondPrice(C, n, y0, N)
  const D = -priceD1(C, n, y0, N) / base
  const K = priceD2(C, n, y0, N) / base
  const lo = Math.max(y0Pct - 4, -90)
  const hi = y0Pct + 4
  const x: number[] = []
  const exact: number[] = []
  const dur: number[] = []
  const conv: number[] = []
  for (let i = 0; i <= samples; i++) {
    const yp = lo + ((hi - lo) * i) / samples
    const dy = yp / 100 - y0
    x.push(yp)
    exact.push(bondPrice(C, n, yp / 100, N))
    dur.push(base * (1 - D * dy))
    conv.push(base * (1 - D * dy + 0.5 * K * dy * dy))
  }
  const all = [...exact, ...dur, ...conv].filter(Number.isFinite)
  const mn = Math.min(...all)
  const mx = Math.max(...all)
  const pad = Math.max((mx - mn) * 0.05, 1e-6)
  return { x, exact, dur, conv, yRange: [mn - pad, mx + pad] }
}

/** Yield-curve shapes of f1-4 (illustrative, not market data) at maturities 1, 2, 5, 10, 30. */
export const CURVE_MATURITIES = [1, 2, 5, 10, 30] as const
export const CURVE_SHAPES = {
  rising: [2.0, 2.4, 3.0, 3.6, 4.2],
  flat: [3.5, 3.5, 3.5, 3.5, 3.5],
  inverted: [5.2, 4.9, 4.4, 4.1, 4.0],
} as const

/** Coupons of f1-3 and the crossing points of the par line: a bond with coupon C > 0 prices at 100 at yield C %. */
export const COUPONS = [0, 3, 6, 9] as const
export const parCrossingPct = (C: number): number | null => (C > 0 ? C : null)
