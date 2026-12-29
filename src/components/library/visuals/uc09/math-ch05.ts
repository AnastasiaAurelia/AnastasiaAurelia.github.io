import { EXEC_PAY } from './data-ch05'
import { ols, type OlsResult } from './ols'

export { EXEC_PAY }

/**
 * UC09 chapter 5 — pure mathematics for f5-1, i5-1 (five-point least squares), f5-2, f5-3, f5-4 and i5-2
 * (EXEC-PAY multiple regression). Checked against verification/ch05_verify.py in __tests__/uc09-ch05-math.test.ts.
 */

/* ───────────── five-point example (f5-1, i5-1) ───────────── */

export const FIVE_X = [1, 2, 3, 4, 5] as const
export const FIVE_Y = [2, 3, 5, 4, 6] as const
export const FIVE_SST = 10
export const FIVE_OPT = { a: 1.3, b: 0.9, sse: 1.9 } as const
export const I51_DEFAULT = { a: 0, b: 0.5 }

/** Clean values like 0.1 + 0.2 − 0.3 so a displayed 0.000 is never −0.000. */
const tidy = (v: number) => (Math.abs(v) < 1e-9 ? 0 : v)

export interface LineFit {
  fitted: number[]
  resid: number[]
  squares: number[]
  sse: number
  r2: number
  sumResid: number
  sseMinusMin: number
  isOptimum: boolean
  worseThanMean: boolean
}

export function lineFit(a: number, b: number): LineFit {
  const fitted = FIVE_X.map((x) => a + b * x)
  const resid = FIVE_Y.map((y, i) => tidy(y - fitted[i]))
  const squares = resid.map((e) => e * e)
  const sse = squares.reduce((s, v) => s + v, 0)
  const r2 = 1 - sse / FIVE_SST
  const sseMinusMin = tidy(sse - FIVE_OPT.sse)
  return {
    fitted,
    resid,
    squares,
    sse,
    r2,
    sumResid: tidy(resid.reduce((s, v) => s + v, 0)),
    sseMinusMin,
    isOptimum: Math.abs(a - FIVE_OPT.a) < 1e-9 && Math.abs(b - FIVE_OPT.b) < 1e-9,
    worseThanMean: r2 < 0,
  }
}

/* ───────────── EXEC-PAY (f5-2, i5-2, f5-3, f5-4) ───────────── */

export const PAY = EXEC_PAY.map((r) => r[0])
export const YEARS = EXEC_PAY.map((r) => r[1])
export const STOCK = EXEC_PAY.map((r) => r[2])
export const SALES = EXEC_PAY.map((r) => r[3])
export const N_EXEC = EXEC_PAY.length

/** Coefficients and s quoted in the chapter (used by i5-2; the fit below reproduces them). */
export const COEF = { b0: 162.8948, years: 189.8032, stock: 7.72887, sales: 0.264144 } as const
export const S_EXEC = 364.3834
export const HALF = 2 * S_EXEC // 728.7668

function fitFull(): OlsResult {
  return ols(EXEC_PAY.map((r) => [1, r[1], r[2], r[3]]), PAY) as OlsResult
}
function fitYears(): OlsResult {
  return ols(EXEC_PAY.map((r) => [1, r[1]]), PAY) as OlsResult
}
export const EXEC_FULL = fitFull()
export const EXEC_YEARS = fitYears()
export const MEAN_PAY = PAY.reduce((s, v) => s + v, 0) / N_EXEC

export const RANGES = { years: [0, 11], stock: [-24, 109], sales: [-73, 122] } as const

/** Companies with zero years in the position (1-based ids). */
export const ZERO_YEAR_COMPANIES = EXEC_PAY.map((r, i) => (r[1] === 0 ? i + 1 : 0)).filter(Boolean)

export interface PayPrediction {
  intercept: number
  years: number
  stock: number
  sales: number
  total: number
  lo: number
  hi: number
  outside: ('years' | 'stock' | 'sales')[]
  negative: boolean
}

export const I52_DEFAULT = { years: 6, stock: 34, sales: -3 }
export const VAR_NAME = { years: 'years in position', stock: 'stock-price change', sales: 'sales change' } as const

export function predictPay(years: number, stock: number, sales: number): PayPrediction {
  const t = { intercept: COEF.b0, years: COEF.years * years, stock: COEF.stock * stock, sales: COEF.sales * sales }
  const total = t.intercept + t.years + t.stock + t.sales
  const outside = (['years', 'stock', 'sales'] as const).filter((k) => {
    const v = { years, stock, sales }[k]
    return v < RANGES[k][0] || v > RANGES[k][1]
  })
  return { ...t, total, lo: total - HALF, hi: total + HALF, outside: [...outside], negative: total < 0 }
}

/** Residual groups of f5-4: [first year, last year, label]. */
export const RESID_GROUPS: readonly [number, number][] = [
  [0, 0],
  [1, 3],
  [4, 5],
  [6, 8],
  [9, 11],
]

export function groupMeans(): { lo: number; hi: number; n: number; mean: number }[] {
  return RESID_GROUPS.map(([lo, hi]) => {
    const idx = YEARS.map((y, i) => (y >= lo && y <= hi ? i : -1)).filter((i) => i >= 0)
    return { lo, hi, n: idx.length, mean: idx.reduce((s, i) => s + EXEC_FULL.resid[i], 0) / idx.length }
  })
}

/** Number of companies whose |residual| is within k·s of the fit. */
export const withinSe = (k: number) => EXEC_FULL.resid.filter((e) => Math.abs(e) <= k * S_EXEC).length
