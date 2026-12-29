import { describe, expect, it } from 'vitest'
import { COEF, EXEC_FULL, EXEC_YEARS, FIVE_OPT, HALF, I51_DEFAULT, MEAN_PAY, S_EXEC, ZERO_YEAR_COMPANIES, groupMeans, lineFit, predictPay, withinSe } from '../uc09/math-ch05'

describe('UC09 ch05 — five-point least squares (f5-1, i5-1)', () => {
  it('optimum line', () => {
    const f = lineFit(FIVE_OPT.a, FIVE_OPT.b)
    expect(f.fitted.map((v) => +v.toFixed(10))).toEqual([2.2, 3.1, 4, 4.9, 5.8])
    expect(f.resid.map((v) => +v.toFixed(10))).toEqual([-0.2, -0.1, 1, -0.9, 0.2])
    expect(f.squares.map((v) => +v.toFixed(10))).toEqual([0.04, 0.01, 1, 0.81, 0.04])
    expect(f.sse).toBeCloseTo(1.9, 12)
    expect(f.r2).toBeCloseTo(0.81, 12)
    expect(f.sumResid).toBe(0)
    expect(f.sseMinusMin).toBe(0)
    expect(f.isOptimum).toBe(true)
  })
  it('default line has negative R²', () => {
    const f = lineFit(I51_DEFAULT.a, I51_DEFAULT.b)
    expect(f.resid).toEqual([1.5, 2, 3.5, 2, 3.5])
    expect(f.sse).toBeCloseTo(34.75, 12)
    expect(f.r2).toBeCloseTo(-2.475, 12)
    expect(f.worseThanMean).toBe(true)
    expect(f.isOptimum).toBe(false)
  })
  it('no line beats the optimum', () => {
    for (let a = -2; a <= 6; a += 0.25) for (let b = -1; b <= 3; b += 0.25) expect(lineFit(a, b).sse).toBeGreaterThanOrEqual(1.9 - 1e-12)
  })
})

describe('UC09 ch05 — EXEC-PAY regression', () => {
  it('multiple regression reproduces the chapter coefficients', () => {
    const [b0, b1, b2, b3] = EXEC_FULL.b
    expect(b0).toBeCloseTo(COEF.b0, 3)
    expect(b1).toBeCloseTo(COEF.years, 3)
    expect(b2).toBeCloseTo(COEF.stock, 4)
    expect(b3).toBeCloseTo(COEF.sales, 5)
    expect(EXEC_FULL.s).toBeCloseTo(S_EXEC, 3)
    expect(EXEC_FULL.r2).toBeCloseTo(0.832405, 5)
  })
  it('f5-2 years-only line', () => {
    expect(EXEC_YEARS.b[0]).toBeCloseTo(47.85, 2)
    expect(EXEC_YEARS.b[1]).toBeCloseTo(246.07, 2)
    expect(EXEC_YEARS.r2).toBeCloseTo(0.7892, 4)
    expect(MEAN_PAY).toBeCloseTo(1392.7, 1)
    expect(ZERO_YEAR_COMPANIES).toEqual([2, 24, 28, 35, 38])
  })
  it('f5-3 fitted values and residuals', () => {
    expect(Math.min(...EXEC_FULL.fitted)).toBeCloseTo(19.5, 1)
    expect(Math.max(...EXEC_FULL.fitted)).toBeCloseTo(3052.5, 1)
    expect(EXEC_FULL.fitted[3]).toBeCloseTo(1838.5, 1)
    expect(EXEC_FULL.resid[3]).toBeCloseTo(1132.5, 1)
    expect(EXEC_FULL.fitted[22]).toBeCloseTo(1736.7, 1)
    expect(EXEC_FULL.resid[22]).toBeCloseTo(1176.3, 1)
    expect(withinSe(2)).toBe(41)
    expect(HALF).toBeCloseTo(728.7668, 4)
  })
  it('f5-4 group means', () => {
    const g = groupMeans()
    expect(g.map((x) => x.n)).toEqual([5, 5, 11, 17, 5])
    expect(g.map((x) => Math.round(x.mean))).toEqual([198, -82, -208, 150, -168])
  })
  it('i5-2 prediction, ranges and edge cases', () => {
    const p = predictPay(6, 34, -3)
    expect(p.total).toBeCloseTo(1563.7, 1)
    expect(p.lo).toBeCloseTo(834.9, 1)
    expect(p.hi).toBeCloseTo(2292.5, 1)
    expect([p.intercept, p.years, p.stock, p.sales].map((v) => +v.toFixed(1))).toEqual([162.9, 1138.8, 262.8, -0.8])
    expect(p.outside).toEqual([])
    expect(predictPay(15, 34, -3).outside).toEqual(['years'])
    expect(predictPay(6, 150, -100).outside).toEqual(['stock', 'sales'])
    const neg = predictPay(0, -60, -120)
    expect(neg.negative).toBe(true)
    expect(neg.total).toBeLessThan(0)
    expect(neg.lo).toBeLessThan(0)
  })
})
