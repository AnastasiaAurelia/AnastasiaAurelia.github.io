import { describe, expect, it } from 'vitest'
import { F41_CASES, I41_DEFAULTS, LOAN_DEFAULTS, annuityParts, demand, doublingExact, fisherI41, loan, midPayment, realFactor, rule693, rule72, ruleError } from '../uc12/math-ch04'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC12 ch4 f4-1 demand curves', () => {
  it('crossings and demand at R = 3', () => {
    const R = F41_CASES.map((c) => realFactor(c.econ)!)
    close(R[0], 3)
    close(R[1], 11 / 3)
    close(R[2], 19 / 5)
    close(R[3], 30 / 11)
    const D = F41_CASES.map((c) => demand(c.econ, 3))
    close(D[0], 2)
    close(D[1], 2.1667)
    close(D[2], 2.2222)
    close(D[3], 1.9167)
  })
})

describe('UC12 ch4 i4-1 Fisher economy', () => {
  it('default readouts', () => {
    const r = fisherI41(I41_DEFAULTS)
    close(r.R!, 3, 1e-9)
    close(r.real!, 2)
    close(r.nominal!, 2)
    close(r.piAlpha!, 0.3333)
    close(r.piBeta!, 0.6667)
    const c = r.cons!
    ;[1.3333, 2, 0.6667, 2].forEach((v, i) => close(c[i], v))
    close(r.check!, 0, 1e-12)
    expect(r.negativeRate).toBe(false)
  })
  it('inflation moves only the nominal rate', () => {
    const a = fisherI41(I41_DEFAULTS)
    const b = fisherI41({ ...I41_DEFAULTS, g: 100 })
    close(b.R!, a.R!, 1e-12)
    close(b.nominal!, 5)
  })
  it('transfer from the impatient to the patient lowers R; equal patience ignores transfers', () => {
    const base = fisherI41(I41_DEFAULTS).R!
    // A has gamma 0.5 (a = 2/3, more impatient than B's 1/2 weight): moving date-1 apples from A to B lowers R
    expect(fisherI41({ ...I41_DEFAULTS, tau: 0.5 }).R!).toBeLessThan(base)
    const eq = { ...I41_DEFAULTS, gammaA: 1, gammaB: 1 }
    close(fisherI41({ ...eq, tau: 0.7 }).R!, fisherI41(eq).R!, 1e-12)
    expect(fisherI41(eq).equalPatience).toBe(true)
  })
  it('negative real rate and market clearing', () => {
    const r = fisherI41({ ...I41_DEFAULTS, gammaA: 1, gammaB: 1, e2A: 0.5, e2B: 0.5 })
    expect(r.negativeRate).toBe(true)
    close(r.R!, 0.5)
    for (const tau of [-1, -0.3, 1]) close(fisherI41({ ...I41_DEFAULTS, tau }).check!, 0, 1e-12)
  })
})

describe('UC12 ch4 f4-2 doubling time', () => {
  it('marked points', () => {
    const rows: [number, number, number, number][] = [
      [1, 69.66, 72, 69.3],
      [2, 35.0, 36, 34.65],
      [3, 23.45, 24, 23.1],
      [6, 11.9, 12, 11.55],
      [8, 9.01, 9, 8.66],
      [10, 7.27, 7.2, 6.93],
      [12, 6.12, 6, 5.78],
      [20, 3.8, 3.6, 3.47],
    ]
    for (const [i, ex, a, b] of rows) {
      close(doublingExact(i / 100), ex, 0.006)
      close(rule72(i), a, 1e-9)
      close(rule693(i), b, 0.006)
    }
    expect(ruleError(rule72(8), doublingExact(0.08))).toBeLessThan(0.2)
  })
})

describe('UC12 ch4 f4-3 annuity decomposition', () => {
  it('12 a year, 6 %, 24 years', () => {
    const p = annuityParts(12, 0.06, 24)
    close(p.perpetuity, 200, 1e-9)
    close(p.discount, 4.0489, 1e-4)
    close(p.delayedToday, 49.4, 0.01)
    close(p.annuity, 150.6, 0.01)
  })
})

describe('UC12 ch4 i4-2 loan', () => {
  it('default monthly loan', () => {
    const l = loan(LOAN_DEFAULTS)
    close(l.C, 733.76, 0.005)
    close(l.total, 264155.25, 0.5)
    close(l.totalInterest, 164155.25, 0.5)
    close(l.effective * 100, 8.3, 0.005)
    close(l.schedule[0].interest, 666.67, 0.005)
    close(l.schedule[0].principal, 67.1, 0.005)
    close(l.schedule[0].balance, 99932.9, 0.01)
    expect(l.schedule).toHaveLength(360)
    expect(l.schedule[359].balance).toBe(0)
    expect(midPayment(360)).toBe(180)
  })
  it('annual payments', () => {
    close(loan({ ...LOAN_DEFAULTS, k: 1 }).C, 8882.74, 0.005)
  })
  it('zero rate is a straight line', () => {
    const l = loan({ ...LOAN_DEFAULTS, ratePct: 0 })
    expect(l.zeroRate).toBe(true)
    close(l.C, 100000 / 360, 1e-9)
    close(l.schedule[0].balance, 100000 - 100000 / 360, 1e-6)
    expect(l.totalInterest).toBeCloseTo(0, 6)
    expect(l.effective).toBe(0)
  })
  it('one payment', () => {
    const l = loan({ V: 1000, ratePct: 10, years: 1, k: 1 })
    close(l.C, 1100, 1e-9)
    expect(midPayment(1)).toBe(1)
  })
})
