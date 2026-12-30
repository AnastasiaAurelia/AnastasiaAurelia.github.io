import { describe, expect, it } from 'vitest'
import { F93, I91_DEFAULT, WALD_PRESETS, birthRows, histogram, impliedReducedForm, interval95, ivExact, ivVerdict, moments, paddedRange, simulateIv, waldEight, waldEstimate } from '../uc19/math-ch09'

const close = (a: number, b: number, tol: number) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC19 ch9 f9-2 eight people', () => {
  it('group means, IV and OLS lines', () => {
    const w = waldEight()
    close(w.m0.x, 12, 1e-12)
    close(w.m0.y, 2.4, 1e-12)
    close(w.m1.x, 13.5, 1e-12)
    close(w.m1.y, 2.52, 1e-12)
    close(w.firstStage, 1.5, 1e-12)
    close(w.reducedForm, 0.12, 1e-12)
    close(w.ivSlope, 0.08, 1e-12)
    close(w.ivIntercept, 1.44, 1e-12)
    close(w.olsSlope, 0.136, 5e-4)
    close(w.olsIntercept, 0.726, 6e-3)
    close(w.overall.x, 12.75, 1e-12)
    close(w.overall.y, 2.46, 1e-12)
    close(w.ivIntercept + w.ivSlope * 9.5, 2.2, 1e-9)
    close(w.olsIntercept + w.olsSlope * 12.75, 2.46, 1e-9)
  })
})

describe('UC19 ch9 f9-3 Card numbers', () => {
  it('intervals and implied reduced form', () => {
    const [a, b] = interval95(F93.ols.est, F93.ols.se)
    close(a, 0.0465, 5e-5)
    close(b, 0.0577, 5e-5)
    const [c, d] = interval95(F93.iv.est, F93.iv.se)
    close(c, 0.1365, 5e-5)
    close(d, 0.2396, 5e-5)
    const [e, f] = interval95(F93.firstStage.est, F93.firstStage.se)
    close(e, 0.626, 5e-4)
    close(f, 1.032, 5e-4)
    close(impliedReducedForm(), 0.1559, 5e-5)
  })
})

describe('UC19 ch9 f9-4 dates', () => {
  it('ages at entry, schooling lengths and the 0.75-year gap', () => {
    const r = birthRows()
    ;[6.542, 6.292, 6.042, 5.792].forEach((v, i) => close(r[i].ageAtEntry, v, 5e-4))
    ;[9.458, 9.708, 9.958, 10.208].forEach((v, i) => close(r[i].schooling, v, 5e-4))
    close(r[3].schooling - r[0].schooling, 0.75, 1e-9)
  })
})

describe('UC19 ch9 i9-1 exact formulas', () => {
  it('defaults', () => {
    const e = ivExact(I91_DEFAULT)
    close(e.varS, 9, 1e-12)
    close(e.covZS, 0.2, 1e-12)
    close(e.covSu, 0.09, 1e-12)
    close(e.sigmaU2, 0.17, 1e-12)
    close(e.plimOls, 0.09, 5e-5)
    close(e.plimIv as number, 0.08, 1e-12)
    close(e.corrZS, 0.1333, 5e-5)
    close(e.seIv as number, 0.023, 5e-5)
    close(e.seOls, 0.0031, 5e-5)
    expect(ivVerdict(e)).toBe('less')
  })
  it('Worked example 9.6 violation', () => {
    const e = ivExact({ ...I91_DEFAULT, theta: 0.01 })
    close(e.covSu, 0.092, 1e-12)
    close(e.plimOls, 0.0902, 5e-5)
    close(e.plimIv as number, 0.0925, 5e-5)
    expect(ivVerdict(e)).toBe('more')
  })
  it('no first stage, and no ability bias', () => {
    const e = ivExact({ ...I91_DEFAULT, pi: 0 })
    expect(e.plimIv).toBeNull()
    expect(e.seIv).toBeNull()
    expect(ivVerdict(e)).toBe('undefined')
    expect(ivVerdict(ivExact({ ...I91_DEFAULT, gamma: 0 }))).toBe('both')
  })
})

describe('UC19 ch9 i9-1 simulation', () => {
  const p = { ...I91_DEFAULT, n: 1000 }
  const sim = simulateIv(p, 914, 120)
  it('is seeded and reproducible', () => {
    const again = simulateIv(p, 914, 120)
    expect(again.iv).toEqual(sim.iv)
    expect(simulateIv(p, 915, 120).iv).not.toEqual(sim.iv)
  })
  it('OLS is centred near plim OLS and tight; IV is centred near rho and wider', () => {
    const o = moments(sim.ols)!
    const v = moments(sim.iv)!
    close(o.mean, 0.09, 0.004)
    expect(o.sd).toBeLessThan(0.01)
    close(v.mean, 0.08, 0.03)
    expect(v.sd).toBeGreaterThan(o.sd * 3)
    expect(sim.undefinedCount).toBe(0)
  })
  it('histogram counts add up', () => {
    const h = histogram(sim.iv)
    expect(h.counts.reduce((s, c) => s + c, 0) + h.outside).toBe(sim.iv.length)
    expect(histogram([-1, 0.1, 0.25, 9])).toMatchObject({ outside: 2 })
  })
})

describe('UC19 ch9 i9-2 Wald presets', () => {
  const run = (key: string, direct = 0) => {
    const pr = WALD_PRESETS.find((q) => q.key === key)!
    return waldEstimate({ ...pr.inputs, direct })
  }
  it('draft lottery', () => {
    const r = run('draft')
    close(r.rf, -390, 1e-9)
    close(r.fs, 0.16, 1e-12)
    close(r.wald as number, -2437.5, 1e-9)
    close(r.amplification as number, 6.25, 1e-9)
    close(r.relative as number, -0.151, 5e-4)
    close(run('draft', 80).shift as number, -500, 1e-9)
  })
  it('quarter of birth, same-sex siblings, twins', () => {
    const q = run('quarter')
    close(q.rf, -0.0088, 1e-9)
    close(q.fs, -0.11, 1e-9)
    close(q.wald as number, 0.08, 1e-9)
    close(q.amplification as number, 9.09, 5e-3)
    close(run('samesex').wald as number, -0.1167, 5e-5)
    close(run('samesex').amplification as number, 16.67, 5e-3)
    close(run('twins').wald as number, -0.079, 5e-5)
    close(run('twins').amplification as number, 1.61, 5e-3)
  })
  it('no first stage and padded ranges are safe', () => {
    const r = waldEstimate({ y1: 1, y0: 2, d1: 0.3, d0: 0.3, direct: 0.1 })
    expect(r.wald).toBeNull()
    expect(r.amplification).toBeNull()
    expect(waldEstimate({ y1: 1, y0: 0, d1: 1, d0: 0, direct: 0 }).relative).toBeNull()
    const [lo, hi] = paddedRange(0.3, 0.3)
    expect(hi).toBeGreaterThan(lo)
    expect(paddedRange(0, 0)[1]).toBeGreaterThan(0)
  })
})
