import { describe, expect, it } from 'vitest'
import { CYCLO, CYCLO_DEBTS, CYCLO_STATES, I41_DEFAULT, SABLE, buyback, capacity, capacityAt, expectedShield, hillLoss, hillValue, interestOf, interestPieces, ratingFor, recap, shieldOnly, shieldRetained } from '../uc13/math-ch04'

describe('UC13 ch4 f4-1 hills', () => {
  it('values on the curves', () => {
    ;[[0, 3000], [1000, 3285], [1500, 3356.25], [2000, 3380], [3000, 3285]].forEach(([d, v]) => expect(hillValue(SABLE, d)).toBeCloseTo(v, 6))
    ;[[0, 1800], [400, 1884], [800, 1856], [1200, 1716], [1500, 1537.5]].forEach(([d, v]) => expect(hillValue(CYCLO, d)).toBeCloseTo(v, 6))
    expect(hillValue(CYCLO, 500)).toBeCloseTo(1887.5, 9)
  })
  it('losses and shield-only lines', () => {
    expect(hillLoss(SABLE, 0)).toBeCloseTo(380, 6)
    expect(hillLoss(CYCLO, 1200)).toBeCloseTo(171.5, 6)
    expect(hillLoss(CYCLO, 1200)).toBeCloseTo(hillValue(CYCLO, 500) - hillValue(CYCLO, 1200), 6)
    expect(shieldOnly(SABLE, 1000)).toBeCloseTo(3380, 9)
    expect(shieldOnly(CYCLO, 1000)).toBeCloseTo(2150, 9)
  })
})

describe('UC13 ch4 f4-2 buyback', () => {
  it('Worked example 4.1', () => {
    const b = buyback(100, 30, 0.38, 1000)
    expect(b.gain).toBeCloseTo(3.8, 9)
    expect(b.p1).toBeCloseTo(33.8, 9)
    expect(b.retired).toBeCloseTo(29.586, 3)
    expect(b.left).toBeCloseTo(70.414, 3)
    expect(b.retiredOld).toBeCloseTo(33.333, 3)
    expect(b.leftOld).toBeCloseTo(66.667, 3)
    expect(b.priceOld).toBeCloseTo(35.7, 9)
    expect(b.stayersExtra).toBeCloseTo(1.9, 9)
  })
})

describe('UC13 ch4 i4-1 recapitalization', () => {
  it('defaults', () => {
    const r = recap(I41_DEFAULT)
    expect(r.valueCreated).toBeCloseTo(380, 9)
    expect(r.p1).toBeCloseTo(33.8, 9)
    expect(r.retired).toBeCloseTo(29.59, 2)
    expect(r.left).toBeCloseTo(70.41, 2)
    expect(r.band.grade).toBe('A')
    expect(r.band.rate).toBe(0.068)
    expect(r.interest).toBeCloseTo(68, 9)
    expect(r.eps).toBeCloseTo(2.92, 2)
    expect(r.eps0).toBeCloseTo(2.48, 9)
    expect(r.coverage!).toBeCloseTo(5.88, 2)
    expect(r.breakeven!).toBeCloseTo(0.83, 2)
  })
  it('rating steps at 600, 1200, 1800 and 2400 for EBIT 400', () => {
    expect([599, 600, 1199, 1200, 1799, 1800, 2399, 2400].map((d) => ratingFor(d, 400).grade)).toEqual(['AA', 'A', 'A', 'BBB', 'BBB', 'BB', 'BB', 'B'])
    expect(interestPieces(400, 3000)).toHaveLength(5)
  })
  it('D = 0 compares nothing; uncovered interest gives negative EPS and no tax', () => {
    const z = recap({ d: 0, ebit: 400 })
    expect(z.noDebt).toBe(true)
    expect(z.coverage).toBeNull()
    expect(z.eps).toBeCloseTo(z.eps0, 9)
    expect(z.left).toBeCloseTo(100, 9)
    const u = recap({ d: 3000, ebit: 100 })
    expect(u.uncovered).toBe(true)
    expect(u.tax).toBe(0)
    expect(u.eps).toBeLessThan(0)
    expect(u.coverage!).toBeLessThan(1)
    expect(u.pe).toBeNull()
    expect(Number.isFinite(u.coverage!)).toBe(true)
  })
})

describe('UC13 ch4 f4-3 Cyclo recession', () => {
  it('interest, coverage, shortfall', () => {
    expect(CYCLO_DEBTS.map((d) => interestOf(d.debt, d.rate))).toEqual([144, 72, 28])
    expect(CYCLO_STATES.map((s) => Number((s.ebit / 144).toFixed(2)))).toEqual([2.08, 1.25, 0.28])
    expect(144 - 40).toBe(104)
  })
  it('expected shield and retained share', () => {
    expect(expectedShield(144)).toBeCloseTo(39.48, 9)
    expect(expectedShield(72)).toBeCloseTo(21.84, 9)
    expect(expectedShield(28)).toBeCloseTo(9.8, 9)
    expect(Number((shieldRetained(144) * 100).toFixed(1))).toBe(78.3)
    expect(Number((shieldRetained(72) * 100).toFixed(1))).toBe(86.7)
    expect(shieldRetained(28)).toBeCloseTo(1, 12)
  })
})

describe('UC13 ch4 i4-2 debt capacity', () => {
  it('defaults', () => {
    const c = capacity({ mu: 400, sigma: 100, alpha: 0.01, r: 0.07 })
    expect(c.z).toBeCloseTo(-2.3263, 4)
    expect(c.bad).toBeCloseTo(167.37, 2)
    expect(c.dMax).toBeCloseTo(2391, 0)
    expect(c.coverage!).toBeCloseTo(2.39, 2)
    expect(c.shield!).toBeCloseTo(908.6, 1)
    expect(c.breakEvenSigma).toBeCloseTo(171.9, 1)
  })
  it('reference marks sigma 150 and 200', () => {
    expect(capacityAt(150, 400, 0.01, 0.07)).toBeCloseTo(729, 0)
    expect(capacityAt(200, 400, 0.01, 0.07)).toBe(0)
  })
  it('zero capacity and zero volatility', () => {
    const z = capacity({ mu: 400, sigma: 200, alpha: 0.01, r: 0.07 })
    expect(z.positive).toBe(false)
    expect(z.interest).toBeNull()
    expect(z.coverage).toBeNull()
    expect(z.shield).toBeNull()
    const f = capacity({ mu: 400, sigma: 0, alpha: 0.01, r: 0.07 })
    expect(f.flat).toBe(true)
    expect(f.dMax).toBeCloseTo(400 / 0.07, 9)
  })
  it('Cyclo capacity at 10% and 5% (chapter text)', () => {
    expect(capacity({ mu: 174, sigma: 100.8, alpha: 0.1, r: 0.12 }).dMax).toBeCloseTo(373, 0)
    expect(capacity({ mu: 174, sigma: 100.8, alpha: 0.05, r: 0.12 }).dMax).toBeCloseTo(68, 0)
    expect(capacity({ mu: 174, sigma: 100.8, alpha: 0.01, r: 0.12 }).dMax).toBe(0)
  })
})
