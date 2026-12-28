import { describe, expect, it } from 'vitest'
import { BAYES_RADAR, BAYES_SCREENING, DICE36, bayes, bayesNotes, coinNotes, coinState, inB, isDouble, naturalFrequencies, networkReliability, parallel, predictiveAfterHeads, series } from '../uc02/math-ch02'

describe('UC02 ch2 — f2-1 conditioning on sum ≤ 4', () => {
  it('6 of 36 outcomes in B, 6 doubles, 2 in both → P(doubles | B) = 2/6', () => {
    const B = DICE36.filter(([a, b]) => inB(a, b))
    expect(DICE36).toHaveLength(36)
    expect(B).toHaveLength(6)
    expect(B).toEqual([[1, 1], [1, 2], [1, 3], [2, 1], [2, 2], [3, 1]])
    expect(DICE36.filter(([a, b]) => isDouble(a, b))).toHaveLength(6)
    expect(B.filter(([a, b]) => isDouble(a, b))).toEqual([[1, 1], [2, 2]])
  })
})

describe('UC02 ch2 — Bayes (f2-2, i2-1)', () => {
  it('radar defaults: P(B) = 0.1445, P(A|B) = 99/289, posterior given no blip 0.0006, LR 9.90', () => {
    const st = bayes(BAYES_RADAR.a, BAYES_RADAR.s, BAYES_RADAR.f)
    expect(st.pB).toBeCloseTo(0.1445, 12)
    expect(st.leaves[0]).toBeCloseTo(0.0495, 12)
    expect(st.leaves[1]).toBeCloseTo(0.0005, 12)
    expect(st.leaves[2]).toBeCloseTo(0.095, 12)
    expect(st.leaves[3]).toBeCloseTo(0.855, 12)
    expect(st.leaves.reduce((x, y) => x + y, 0)).toBeCloseTo(1, 12)
    expect(st.post).toBeCloseTo(99 / 289, 12)
    expect(st.post?.toFixed(4)).toBe('0.3426')
    expect(st.postNeg?.toFixed(4)).toBe('0.0006')
    expect(st.postNeg).toBeCloseTo(0.0005844535359438924, 12)
    expect(st.lr?.toFixed(2)).toBe('9.90')
    expect(bayesNotes(st)).toEqual([])
  })
  it('natural frequencies for N = 20000: 1000 planted, 990 detected, 1900 false alarms (990 of 2890)', () => {
    const fr = naturalFrequencies(0.05, 0.99, 0.1)
    expect(fr).toMatchObject({ planted: 1000, detected: 990, missed: 10, falseAlarms: 1900, trueNegatives: 17100 })
    expect(fr.detected + fr.falseAlarms).toBe(2890)
    expect(fr.detected + fr.missed + fr.falseAlarms + fr.trueNegatives).toBe(20000)
  })
  it('screening preset: P(B) = 0.0882, posterior 0.1020', () => {
    const st = bayes(BAYES_SCREENING.a, BAYES_SCREENING.s, BAYES_SCREENING.f)
    expect(st.pB).toBeCloseTo(0.0882, 12)
    expect(st.post).toBeCloseTo(0.10204081632653061, 12)
  })
  it('edge cases are worded, never NaN', () => {
    const none = bayes(0.3, 0, 0)
    expect(none.post).toBeNull()
    expect(none.lr).toBeNull()
    expect(bayesNotes(none)).toContain('P(A | B) is not defined: the blip cannot happen')
    const always = bayes(0.3, 1, 1)
    expect(always.postNeg).toBeNull()
    expect(bayesNotes(always)).toContain('P(A | Bᶜ) is not defined: no blip is impossible')
    for (const a of [0, 1]) {
      const st = bayes(a, 0.9, 0.2)
      expect(st.post).toBeCloseTo(a, 12)
      expect(bayesNotes(st)).toContain('the evidence cannot change a certain belief')
    }
    expect(bayes(0.5, 0.5, 0).lr).toBeNull()
  })
})

describe('UC02 ch2 — f2-5 reliability network', () => {
  it('stages 0.9, 0.9639, 0.99 and total 0.8588349', () => {
    const r = networkReliability(0.9)
    expect(r.branch).toBeCloseTo(0.81, 12)
    expect(r.stage2).toBeCloseTo(0.9639, 12)
    expect(r.stage3).toBeCloseTo(0.99, 12)
    expect(r.total).toBeCloseTo(0.8588349, 12)
    expect(r.total.toFixed(4)).toBe('0.8588')
    expect(series(0.5, 0.5)).toBe(0.25)
    expect(parallel(0.5, 0.5)).toBe(0.75)
  })
})

describe('UC02 ch2 — i2-2 unknown coin', () => {
  it('defaults: P(A|data) ≈ 1, predictive 0.9000, prior predictive 0.5000, 0.41 vs 0.25', () => {
    const st = coinState(0.9, 0.1, 0.5, 10, 10)
    expect(st.posterior).toBeCloseTo(0.9999999997132027, 12)
    expect(st.posterior?.toFixed(4)).toBe('1.0000')
    expect(st.predictive).toBeCloseTo(0.8999999997705622, 12)
    expect(st.predictive?.toFixed(4)).toBe('0.9000')
    expect(st.priorPredictive).toBeCloseTo(0.5, 12)
    expect(st.twoHeads).toBeCloseTo(0.41, 12)
    expect(st.product).toBeCloseTo(0.25, 12)
    expect(st.independent).toBe(false)
  })
  it('predictive curve after j consecutive heads matches Python', () => {
    const want: Record<number, number> = { 0: 0.5, 1: 0.82, 2: 0.8902439024390244, 5: 0.8999864521591872, 10: 0.8999999997705622, 20: 0.9 }
    for (const [j, v] of Object.entries(want)) expect(predictiveAfterHeads(0.9, 0.1, 0.5, Number(j))).toBeCloseTo(v, 12)
  })
  it('identical coins are independent unconditionally and carry no information', () => {
    const st = coinState(0.3, 0.3, 0.4, 10, 3)
    expect(st.independent).toBe(true)
    expect(st.posterior).toBeCloseTo(0.4, 12)
    expect(coinNotes(0.3, 0.3, 0.4, st)).toContain('the two coins are identical; tosses are independent unconditionally')
  })
  it('impossible data under both coins → undefined posterior, never NaN', () => {
    const st = coinState(0, 0, 0.5, 5, 3)
    expect(st.posterior).toBeNull()
    expect(st.predictive).toBeNull()
    expect(coinNotes(0, 0, 0.5, st)).toContain('these data are impossible under both coins; the posterior is not defined')
  })
  it('certain prior keeps the posterior at the prior', () => {
    expect(coinState(0.9, 0.1, 1, 10, 0).posterior).toBe(1)
    expect(coinState(0.9, 0.1, 0, 10, 10).posterior).toBe(0)
    expect(coinNotes(0.9, 0.1, 1, coinState(0.9, 0.1, 1, 10, 0))).toContain('the prior is certain; the data cannot change it')
  })
})
