import { describe, expect, it } from 'vitest'
import { LOAN_DEFAULT, MOD_DEFAULT, MOD_DRAFT, NWC_RELEASE, breakEvenSaving, layers, loan, loanPath, matchingLoan, modFlows, modIrr, modNpv, modPayback, plantFlows, repairs } from '../uc13/math-ch10'

describe('UC13 ch10 f10-1 plant free cash flows', () => {
  it('ten flows and the release', () => {
    const f = plantFlows()
    const want = [320.0, 373.6, 426.7, 479.2, 531.2, 622.5, 613.1, 602.9, 591.9, 2739.0]
    f.forEach((y, i) => expect(y.fcf).toBeCloseTo(want[i], 1))
    expect(NWC_RELEASE).toBeCloseTo(2158.9, 1)
    expect(f[9].base).toBeCloseTo(580.1, 1)
  })
})

describe('UC13 ch10 i10-1 loan versus WACC', () => {
  it('default readouts', () => {
    const r = loan()
    expect(r.wacc).toBeCloseTo(0.0926, 9)
    expect(r.vWacc).toBeCloseTo(3999.43, 2)
    expect(r.pvts).toBeCloseTo(178.59, 2)
    expect(r.apv).toBeCloseTo(3988.28, 2)
    expect(r.diff).toBeCloseTo(11.15, 2)
    expect(r.npvWacc).toBeCloseTo(299.43, 2)
    expect(r.npvApv).toBeCloseTo(288.28, 2)
    expect(r.debtRatio0).toBeCloseTo(0.376, 3)
    expect(r.u).toBeCloseTo(3809.7, 1)
  })
  it('the matching loan is about 1,594', () => {
    expect(matchingLoan(LOAN_DEFAULT)).toBeCloseTo(1593.7, 1)
  })
  it('edge cases', () => {
    expect(loan({ ...LOAN_DEFAULT, d0: 0 }).pvts).toBe(0)
    expect(loan({ ...LOAN_DEFAULT, d0: 0 }).noShield).toBe(true)
    expect(loan({ ...LOAN_DEFAULT, tau: 0 }).noShield).toBe(true)
    expect(loan({ ...LOAN_DEFAULT, kD: 0.12, kA: 0.1 }).kdAboveKa).toBe(true)
    const bad = loan({ ...LOAN_DEFAULT, kA: 0.01, kD: 0.09, tau: 0.5, d: 0.6 })
    expect(bad.waccOk).toBe(false)
    expect(bad.vWacc).toBeNull()
  })
})

describe('UC13 ch10 f10-2 and f10-3', () => {
  it('debt ratios and implied WACC', () => {
    const a = loanPath(1500)
    const b = loanPath(2800)
    ;[37.6, 33.6, 29.9, 26.5, 23.4, 20.4, 17.7, 14.5, 10.7, 6.0].forEach((v, i) => expect(a.ratio[i] * 100).toBeCloseTo(v, 1))
    ;[67.6, 60.7, 54.4, 48.5, 43.0, 37.6, 32.7, 26.8, 19.9, 11.2].forEach((v, i) => expect(b.ratio[i] * 100).toBeCloseTo(v, 1))
    // The chapter table prints 9.39 for year 5 of the 1,500 loan; the exact value is 9.3846 (rounds to 9.38).
    ;[8.91, 9.05, 9.17, 9.28, 9.38, 9.48, 9.57, 9.67, 9.79, 9.93].forEach((v, i) => expect(a.wacc[i] * 100).toBeCloseTo(v, 1))
    ;[7.96, 8.19, 8.41, 8.6, 8.79, 8.96, 9.12, 9.31, 9.52, 9.78].forEach((v, i) => expect(b.wacc[i] * 100).toBeCloseTo(v, 1))
  })
  it('layers', () => {
    const l = layers()
    expect(l.base).toBeCloseTo(3809.7, 1)
    expect(l.s1500).toBeCloseTo(178.59, 2)
    expect(l.s2800).toBeCloseTo(333.36, 2)
    expect(l.base + l.s2800 - l.distress).toBeCloseTo(4043.06, 2)
  })
})

describe('UC13 ch10 f10-4 and i10-2 modernization', () => {
  it('repairs bridge', () => {
    const r = repairs()
    expect(r.draft).toBeCloseTo(-1006.56, 2)
    const want = [300.0, 1536.46, 800.24, 854.34, -266.75]
    r.steps.forEach((s, i) => expect(s.delta).toBeCloseTo(want[i], 2))
    expect(r.corrected).toBeCloseTo(2217.73, 2)
    expect(r.steps[4].level).toBeCloseTo(r.corrected, 9)
  })
  it('defaults and draft', () => {
    const f = modFlows(MOD_DEFAULT)
    expect(modNpv(MOD_DEFAULT)).toBeCloseTo(2217.73, 2)
    expect((modIrr(f.outlay, f.cf) as number) * 100).toBeCloseTo(15.3, 1)
    expect(modPayback(f.outlay, f.cf).payback).toBeCloseTo(4.62, 2)
    expect(breakEvenSaving(MOD_DEFAULT)).toBeCloseTo(2167.5, 1)
    const d = modFlows(MOD_DRAFT)
    expect(modNpv(MOD_DRAFT)).toBeCloseTo(-1006.56, 2)
    expect(modPayback(d.outlay, d.cf).payback).toBeCloseTo(5.91, 2)
  })
  it('flaws are additive in any order', () => {
    const base = modNpv(MOD_DEFAULT)
    const a = modNpv({ ...MOD_DEFAULT, sunk: true }) - base
    const b = modNpv({ ...MOD_DEFAULT, interest: true }) - base
    const both = modNpv({ ...MOD_DEFAULT, sunk: true, interest: true }) - base
    expect(a + b).toBeCloseTo(both, 9)
  })
  it('edge cases: no payback, no IRR, no break-even', () => {
    const poor = { ...MOD_DEFAULT, s1: 1500, inflation: false, interest: true, overhead: true, sunk: true }
    const f = modFlows(poor)
    expect(modPayback(f.outlay, f.cf).payback).toBeNull()
    expect(modIrr(f.outlay, f.cf)).toBeLessThan(0)
    expect(modIrr(1000, [0, 0, 0, 0, 0, 0, 0, 0])).toBeNull()
    expect(breakEvenSaving({ ...MOD_DEFAULT, r: 0.06 })).not.toBeNull()
    expect(breakEvenSaving({ ...MOD_DRAFT, interest: true, overhead: true, sunk: true, wc: true, r: 0.16 })).not.toBeNull()
  })
})
