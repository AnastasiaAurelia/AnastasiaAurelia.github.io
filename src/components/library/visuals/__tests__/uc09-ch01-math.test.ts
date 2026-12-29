import { describe, expect, it } from 'vitest'
import { F13, F14, HELP_DESK, I12_DEFAULT, axisTop, binomPmf, binomSd, hyperPmf, hyperSd, i12, pmfMoments, rangeProb, strings4, tableStats } from '../uc09/math-ch01'

// Reference values: exact Python (math.comb, statistics) — see uc09_ref.py in the engineering notes.
describe('UC09 ch01 — probability tables', () => {
  it('help-desk moments match the chapter', () => {
    const s = tableStats(HELP_DESK)!
    expect(s.mean).toBeCloseTo(2.63, 12)
    expect(s.ex2).toBeCloseTo(8.83, 12)
    expect(s.variance).toBeCloseTo(1.9131, 10)
    expect(s.sd).toBeCloseTo(1.383148582040267, 12)
    expect(rangeProb(s.p, 2, 4)).toBeCloseTo(0.7, 12)
  })
  it('presets: two extremes, single value, uniform', () => {
    const ex = tableStats([0.5, 0, 0, 0, 0, 0, 0.5])!
    expect([ex.mean, ex.variance, ex.sd]).toEqual([3, 9, 3])
    const one = tableStats([0, 0, 0, 1, 0, 0, 0])!
    expect([one.mean, one.variance, one.sd]).toEqual([3, 0, 0])
    const uni = tableStats([1, 1, 1, 1, 1, 1, 1])!
    expect(uni.mean).toBeCloseTo(3, 12)
    expect(uni.variance).toBeCloseTo(4, 12)
    expect(uni.sd).toBeCloseTo(2, 12)
  })
  it('normalises raw weights and handles zero / invalid weights', () => {
    const s = tableStats([2, 2, 0, 0, 0, 0, 0])!
    expect(s.p[0]).toBe(0.5)
    expect(tableStats([0, 0, 0, 0, 0, 0, 0])).toBeNull()
    expect(tableStats([1, -1, 0, 0, 0, 0, 0])).toBeNull()
    expect(rangeProb(s.p, 4, 2)).toBeNull()
  })
})

describe('UC09 ch01 — binomial', () => {
  it('n = 4, p = 0.3 table', () => {
    const t = binomPmf(4, 0.3)
    ;[0.2401, 0.4116, 0.2646, 0.0756, 0.0081].forEach((v, k) => expect(t[k]).toBeCloseTo(v, 12))
    expect(t.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12)
    const strs = strings4()
    expect(strs).toHaveLength(16)
    expect([0, 1, 2, 3, 4].map((k) => strs.filter((s) => s.k === k).length)).toEqual([1, 4, 6, 4, 1])
  })
  it('i1-2 defaults', () => {
    const r = i12(I12_DEFAULT)
    expect(r.mean).toBeCloseTo(7.6, 12)
    expect(r.sd).toBeCloseTo(2.1707141681944226, 12)
    expect(r.range!).toBeCloseTo(0.17741523214346083, 12)
    expect(r.atMost).toBeCloseTo(0.4892180075554882, 12)
    expect(r.atLeast).toBeCloseTo(0.6881972245879726, 12)
    expect(axisTop(r.pmf)).toBe(0.2)
  })
  it('edge cases: p = 0, p = 1, a > b, failures mirror, n = 60 sums to 1', () => {
    expect(binomPmf(10, 0)[0]).toBe(1)
    expect(binomPmf(10, 1)[10]).toBe(1)
    expect(i12({ ...I12_DEFAULT, p: 0 }).sd).toBe(0)
    const bad = i12({ ...I12_DEFAULT, a: 9, b: 3 })
    expect(bad.range).toBeNull()
    expect(bad.badOrder).toBe(true)
    const f = i12({ ...I12_DEFAULT, failures: true })
    const s = i12(I12_DEFAULT)
    for (let k = 0; k <= 20; k++) expect(f.pmf[k]).toBeCloseTo(s.pmf[20 - k], 12)
    const big = binomPmf(60, 0.5)
    expect(big.every(Number.isFinite)).toBe(true)
    expect(big.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12)
    expect(pmfMoments(big).mean).toBeCloseTo(30, 10)
  })
  it('f1-3 mirror', () => {
    const S = binomPmf(F13.n, F13.pS)
    const D = binomPmf(F13.n, F13.pD)
    expect(S[6]).toBeCloseTo(0.1914006330767189, 12)
    expect(D[9]).toBeCloseTo(S[6], 12)
    expect(pmfMoments(S).mean).toBeCloseTo(6.75, 10)
    expect(pmfMoments(D).sd).toBeCloseTo(1.926784886799758, 10)
  })
})

describe('UC09 ch01 — hypergeometric (f1-4)', () => {
  it('values at k = 7 and standard deviations', () => {
    const small = hyperPmf(F14.small.N, F14.small.K, 20)
    const large = hyperPmf(F14.large.N, F14.large.K, 20)
    expect(small[7]).toBeCloseTo(0.22051461181449958, 10)
    expect(large[7]).toBeCloseTo(0.1777329231037678, 10)
    expect(binomPmf(20, 0.38)[7]).toBeCloseTo(0.1774, 4)
    expect(hyperSd(50, 19, 20)).toBeCloseTo(1.6984987368802118, 12)
    expect(hyperSd(5000, 1900, 20)).toBeCloseTo(2.166585059064986, 12)
    expect(binomSd(20, 0.38)).toBeCloseTo(2.1707141681944226, 12)
    expect(pmfMoments(small).sd).toBeCloseTo(1.6984987368802118, 9)
    expect(small.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 10)
  })
})
