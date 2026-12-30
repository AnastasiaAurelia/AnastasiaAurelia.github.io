import { describe, expect, it } from 'vitest'
import {
  F54_CASH,
  I51_DEFAULT_COUPONS,
  I51_DEFAULT_PRICES,
  MORTGAGE_DEFAULTS,
  annuityFactor,
  bisectDecreasing,
  bondValue,
  dynamicPv,
  loanMatchingPayment,
  mortgage,
  permanentCut,
  premiumBond,
  solveMarket,
  streamValue,
  zeroProfit,
} from '../uc12/math-ch05'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)
const pct = (v: number | null) => (v ?? NaN) * 100

describe('UC12 ch5 f5-1', () => {
  it('permanent cut', () => {
    close(permanentCut(0), 0)
    close(permanentCut(0.03), 25.59, 0.005)
    close(permanentCut(0.05), 38.61, 0.005)
    close(permanentCut(0.1), 61.45, 0.005)
    close(permanentCut(0.15), 75.28, 0.005)
  })
})

describe('UC12 ch5 f5-2', () => {
  it('bond value and yield', () => {
    close(bondValue(0), 170, 1e-9)
    close(bondValue(0.06), 107.36, 0.005)
    close(bondValue(0.07), 100, 1e-9)
    close(bondValue(0.12), 71.7, 0.05)
    close(bisectDecreasing(bondValue, 105, -0.5, 1)! * 100, 6.3106, 1e-3)
    expect(bisectDecreasing(bondValue, 1e9, -0.5, 1)).toBeNull()
  })
  it('stream 1, −4, 3', () => {
    close(streamValue(0), 0, 1e-12)
    close(streamValue(2), 0, 1e-12)
    close(streamValue(0.5), -1 / 3, 1e-9)
    close(streamValue(-0.5), 5, 1e-9)
  })
})

describe('UC12 ch5 i5-1 five-bond market', () => {
  const m = solveMarket(I51_DEFAULT_COUPONS, I51_DEFAULT_PRICES)
  it('zero prices, spot, coupon yield, forward', () => {
    ;[0.991089, 0.96292, 0.916874, 0.854966, 0.779721].forEach((v, i) => close(m.pi[i], v, 2e-6))
    ;[0.899, 1.907, 2.935, 3.995, 5.102].forEach((v, i) => close(pct(m.s[i]), v, 1e-3))
    ;[0.899, 1.897, 2.894, 3.89, 4.885].forEach((v, i) => close(pct(m.y[i]), v, 1e-3))
    ;[0.899, 2.925, 5.022, 7.241, 9.65].forEach((v, i) => close(pct(m.f[i]), v, 1e-3))
    expect(m.negativeZero).toBe(false)
    expect(m.increasing).toEqual([])
  })
  it('arbitrage profit', () => {
    close(zeroProfit(0.93, m.pi[2]), 13126.47, 0.5)
  })
  it('negative zero price and increasing zero prices are flagged', () => {
    const neg = solveMarket([1, 2, 3, 4, 5], [100.1, 100.2, 100.3, 100.4, 300])
    expect(neg.negativeZero || neg.increasing.length > 0).toBe(true)
    const inc = solveMarket([0, 0, 0, 0, 0], [90, 95, 95, 95, 95])
    expect(inc.increasing).toContain(2)
    expect(inc.f[1]!).toBeLessThan(0)
    const bad = solveMarket([1, 2, 3, 4, 5], [100.1, 100.2, 100.3, 100.4, 130])
    expect(JSON.stringify(bad)).not.toMatch(/NaN|Infinity/)
    const z = solveMarket([20, 20, 20, 20, 30], [100.1, 100.2, 100.3, 100.4, 70])
    expect(z.pi.some((v) => v <= 0)).toBe(true)
    expect(z.f.some((v) => v === null)).toBe(true)
  })
})

describe('UC12 ch5 f5-4 dynamic PV', () => {
  it('backward values', () => {
    const m = solveMarket(I51_DEFAULT_COUPONS, I51_DEFAULT_PRICES)
    const pv = dynamicPv(F54_CASH, m.f as number[])
    ;[100.5, 96.4036, 94.2238, 93.9558, 95.7591, 0].forEach((v, i) => close(pv[i], v, 1e-3))
  })
})

describe('UC12 ch5 f5-5 premium bond', () => {
  it('cash + value = 6 %', () => {
    const { pv, rows } = premiumBond()
    ;[108.4247, 106.9302, 105.346, 103.6668, 101.8868].forEach((v, i) => close(pv[i], v, 1e-3))
    const cash = [7.378, 7.482, 7.594, 7.717]
    const value = [-1.378, -1.482, -1.594, -1.717]
    rows.forEach((r, i) => {
      close(r.cash, cash[i], 2e-3)
      close(r.value, value[i], 2e-3)
      close(r.total, 6, 1e-9)
    })
  })
})

describe('UC12 ch5 i5-2 mortgage', () => {
  const pStar = loanMatchingPayment(MORTGAGE_DEFAULTS)
  it('p* and defaults', () => {
    close(pStar, 8.0586, 5e-5)
    const mg = mortgage(MORTGAGE_DEFAULTS, pStar)
    close(mg.B0, 100, 1e-9)
    expect(mg.mismatch).toBe(false)
    close(mg.balance[5], 93.912, 5e-4)
    close(mg.interest[4], 6.671, 5e-4)
    close(mg.principal[4], 1.3877, 5e-4)
    mg.balance.forEach((b, t) => close(b, mg.closed[t], 1e-9))
    expect(mg.balance[30]).toBe(0)
  })
  it('p = 8 exactly', () => {
    const mg = mortgage(MORTGAGE_DEFAULTS, 8)
    close(mg.B0, 99.2723, 5e-4)
    close(mg.gap, -0.7277, 5e-4)
    close(mg.balance[29], 7.4766, 5e-4)
    close(mg.balance[28], 14.4641, 5e-4)
    close(mg.balance[27], 20.9945, 5e-4)
    expect(mg.mismatch).toBe(true)
  })
  it('r = 0', () => {
    close(annuityFactor(0, 30), 30)
    close(loanMatchingPayment({ L: 100, ratePct: 0, N: 25 }), 4)
    const mg = mortgage({ L: 100, ratePct: 0, N: 25 }, 4)
    close(mg.B0, 100, 1e-12)
    close(mg.interest[0], 0)
  })
})
