import { describe, expect, it } from 'vitest'
import { F11_SHEETS, F14_SHEETS, bankRisk, bankSheet, criticalKappa, criticalReturn, fireSale, forcedSale, isoExposure, loopGain, normCdf, probText, recapitalise, saleToTarget, uniformFailure } from '../uc18/math-ch01'

describe('UC18 ch1 — balance sheets (f1-1, f1-4)', () => {
  it('f1-1 columns', () => {
    expect(F11_SHEETS.map((s) => +s.leverage.toFixed(1))).toEqual([16, 76, 33.3])
    expect(F11_SHEETS[0].safe! + F11_SHEETS[0].subprime!).toBe(160)
    expect(recapitalise(152, 2, 100 / 3)).toBeCloseTo(2.64, 2)
    expect(F11_SHEETS[2].assets).toBeCloseTo(154.64, 10)
  })
  it('f1-4 repair arithmetic', () => {
    expect(F14_SHEETS.map((s) => +s.leverage.toFixed(1))).toEqual([10, 10.9, 10, 10, 19, 10])
    expect(forcedSale(10, 1)).toBe(9)
    expect(saleToTarget(109, 10, 10)).toBe(9)
    expect(recapitalise(109, 10, 10)).toBeCloseTo(1, 12)
    expect(saleToTarget(95, 5, 10)).toBe(45)
    expect(45 / 95).toBeCloseTo(0.4737, 4)
  })
})

describe('UC18 ch1 — f1-2 uniform failure', () => {
  it('critical return and area', () => {
    expect(criticalReturn(2)).toBeCloseTo(0.5, 12)
    expect(uniformFailure(2)).toBeCloseTo(0.25, 12)
    expect(uniformFailure(1.25)).toBeCloseTo(0.1, 12)
    expect(criticalReturn(1)).toBeNull()
    expect(uniformFailure(1)).toBe(0)
  })
})

describe('UC18 ch1 — i1-1 normal default probability', () => {
  it('normCdf', () => {
    expect(normCdf(0)).toBeCloseTo(0.5, 14)
    expect(normCdf(-2.5)).toBeCloseTo(0.006209665325776, 12)
    expect(normCdf(1.6449)).toBeCloseTo(0.95, 4)
    expect(normCdf(-12)).toBe(0)
  })
  it('defaults', () => {
    const r = bankRisk(10, 0.5, 0.08)
    expect(r.e).toBe(5)
    expect(r.pStar).toBeCloseTo(0.8, 12)
    expect(r.z).toBeCloseTo(-2.5, 12)
    expect(r.P * 100).toBeCloseTo(0.62, 2)
    expect(r.VaR * 100).toBeCloseTo(6.58, 2)
    expect(r.capitalShare * 100).toBeCloseTo(10, 12)
    expect(r.maxLambda!).toBeCloseTo(15.2, 1)
    expect(r.passes).toBe(true)
  })
  it('edge cases', () => {
    const a0 = bankRisk(10, 0, 0.08)
    expect(a0.cannotFail).toBe(true)
    expect(a0.P).toBe(0)
    expect(a0.pStar).toBeNull()
    expect(a0.maxLambda).toBeNull()
    expect(bankRisk(1, 1, 0.2).cannotFail).toBe(true)
    expect(bankRisk(50, 1, 0.2).passes).toBe(false)
    expect(bankSheet(1, 0.5).debt).toBe(0)
    expect(probText(1e-9)).toBe('less than 0.01 %')
    expect(probText(0)).toBe('0.00 %')
    for (const l of [1, 2, 50]) for (const a of [0, 0.5, 1]) for (const s of [0.01, 0.2]) {
      const r = bankRisk(l, a, s)
      expect(Number.isFinite(r.P) && Number.isFinite(r.VaR)).toBe(true)
    }
  })
})

describe('UC18 ch1 — f1-3 iso-exposure curves', () => {
  it('curve starts at α = 1 and stays at α ≤ 1', () => {
    const c = isoExposure(17.3)
    expect(c[0]).toEqual([17.3, 1])
    expect(c.every(([, a]) => a <= 1)).toBe(true)
    expect(criticalReturn(17.3)!).toBeCloseTo(0.942, 3)
    expect(criticalReturn(52)!).toBeCloseTo(0.981, 3)
    expect(19.2 * 0.9).toBeCloseTo(17.28, 2)
    expect(52 * 0.33).toBeCloseTo(17.16, 2)
  })
})

describe('UC18 ch1 — i1-2 fire sale (Python spiral parity)', () => {
  it('defaults', () => {
    const r = fireSale(1, 10, 0.05)
    expect(r.status).toBe('settled')
    expect(r.saleRounds).toBe(12)
    expect(r.rows[0].S).toBeCloseTo(9, 9)
    expect(r.rows[1].S).toBeCloseTo(3.7156, 3)
    expect(r.rows[2].S).toBeCloseTo(1.6096, 3)
    expect(r.rows[3].S).toBeCloseTo(0.7122, 3)
    expect(r.totalSold).toBeCloseTo(15.61, 2)
    expect(r.final.A).toBeCloseTo(92.65, 2)
    expect(r.final.D).toBeCloseTo(83.39, 2)
    expect(r.final.K).toBeCloseTo(9.27, 2)
    expect(11 - r.final.K).toBeCloseTo(1.73, 1)
    expect(loopGain(10, 0.05)).toBeCloseTo(0.45, 12)
    expect(criticalKappa(10)!).toBeCloseTo(0.1111, 4)
  })
  it('other cases', () => {
    const r10 = fireSale(1, 10, 0.1)
    expect(r10.saleRounds).toBe(79)
    expect(r10.totalSold).toBeCloseTo(61.64, 2)
    expect(r10.final.A).toBeCloseTo(41.51, 2)
    const r12 = fireSale(1, 10, 0.12)
    expect(r12.status).toBe('fails')
    expect(r12.saleRounds).toBe(23)
    expect(r12.failRound).toBe(23)
    const r0 = fireSale(1, 10, 0)
    expect(r0.saleRounds).toBe(1)
    expect(r0.totalSold).toBe(9)
    expect(11 - r0.final.K).toBeCloseTo(1, 9)
    for (const [lam, rounds, tot, A, K] of [[5, 6, 4.92, 48.85, 9.77], [20, 156, 179.3, 31.3, 1.56]] as const) {
      const s = fireSale(1, lam, 0.05)
      expect(s.saleRounds).toBe(rounds)
      expect(Math.abs(s.totalSold - tot)).toBeLessThan(0.06)
      expect(Math.abs(s.final.A - A)).toBeLessThan(0.06)
      expect(Math.abs(s.final.K - K)).toBeLessThan(0.01)
    }
    expect(fireSale(0, 10, 0.05).saleRounds).toBe(0)
    for (const sh of [1, 0.1, 0.01]) {
      const c = fireSale(sh, 10, 0.115)
      expect(c.totalSold).toBeGreaterThan(98.9)
    }
  })
})
