import { describe, expect, it } from 'vitest'
import {
  F134,
  I132_XX,
  I132_XY,
  beta22Eta,
  beta22P,
  betaHpd,
  betaMean,
  betaPdf,
  betaPeak,
  betaQuantile,
  betaSd,
  betaUpdate,
  i131YMax,
  i132YMax,
  jeffreysEta,
  jeffreysP,
  ridgeBestLambda,
  ridgeBias2,
  ridgeCrossLambda,
  ridgePosterior,
  ridgeRisk,
  ridgeVar,
  uniformEta,
} from '../uc03/math-ch13'

const near = (a: number, b: number, d = 4) => expect(Math.abs(a - b)).toBeLessThan(0.5 * 10 ** -d)

describe('UC03 ch13 math — parity with the chapter checks', () => {
  it('f13-1 prior, likelihood and posterior peaks, mean and sd', () => {
    near(betaPdf(0.5, 2, 2), 1.5)
    near(betaPdf(0.7, 8, 4), 2.9351)
    near(betaPdf(8 / 12, 9, 5), 3.0998)
    near(betaPeak(9, 5), 3.0998)
    near(betaMean(9, 5), 0.6429)
    near(betaSd(9, 5), 0.1237)
  })
  it('f13-2 relabelling the parameter', () => {
    near(jeffreysP(0.5), 0.6366)
    near(jeffreysP(0.01), 3.1991)
    near(jeffreysP(0.99), 3.1991)
    near(beta22P(0.5), 1.5)
    near(uniformEta(0), 0.25)
    near(uniformEta(2), 0.105)
    near(uniformEta(4), 0.0177)
    near(beta22Eta(0), 0.375)
    near(beta22Eta(2), 0.0661)
    near(jeffreysEta(0), 0.1592)
    near(jeffreysEta(2), 0.1031)
    near(jeffreysEta(4), 0.0423)
  })
  it('f13-3 coverage identity', () => {
    near(0.5 * 1 + 0.5 * 0.5, 0.75, 12)
  })
  it('f13-4 ridge risk', () => {
    near(ridgeRisk(0), 1 / 30, 6)
    near(ridgeBestLambda(), 0.4444, 4)
    near(ridgeRisk(0.4444444444), 0.032847, 6)
    near(ridgeCrossLambda(), 0.9023, 4)
    near(ridgeRisk(ridgeCrossLambda()), 1 / 30, 9)
    near(ridgeRisk(3), 50.25 / 1089, 6)
    near(ridgeBias2(1), 2.25 / 961, 7)
    near(ridgeVar(1), 30 / 961, 7)
    near(ridgeRisk(1), 32.25 / 961, 7)
    expect(F134.a).toBe(30)
  })
  it('i13-1 default update Beta(2,2) + 7/10', () => {
    const u = betaUpdate(2, 2, 10, 7)
    expect([u.alpha, u.beta]).toEqual([9, 5])
    near(u.mean, 0.6429)
    expect(u.mode.kind === 'interior' && u.mode.value).toBeCloseTo(0.6667, 4)
    near(u.mle ?? NaN, 0.7)
    near(u.priorWeight, 0.2857)
    near(u.sd, 0.1237)
    near(u.equalTailed[0], 0.3857)
    near(u.equalTailed[1], 0.8614)
    expect(u.hpd.kind).toBe('interval')
    if (u.hpd.kind === 'interval') {
      near(u.hpd.lo, 0.4013)
      near(u.hpd.hi, 0.8737)
      near(betaPdf(u.hpd.lo, 9, 5), betaPdf(u.hpd.hi, 9, 5), 6)
    }
  })
  it('i13-1 edge cases', () => {
    const none = betaUpdate(2, 2, 0, 0)
    expect(none.mle).toBeNull()
    expect([none.alpha, none.beta]).toEqual([2, 2])
    expect(betaUpdate(0.5, 0.5, 0, 0).hpd.kind).toBe('two-pieces')
    expect(betaUpdate(0.5, 0.5, 0, 0).unbounded).toBe(true)
    const dec = betaUpdate(0.5, 2, 5, 0) // Beta(0.5, 7): decreasing
    expect(dec.mode).toEqual({ kind: 'boundary', text: 'mode at boundary: 0' })
    expect(dec.hpd.kind).toBe('interval')
    if (dec.hpd.kind === 'interval') {
      expect(dec.hpd.lo).toBe(0)
      near(dec.hpd.hi, betaQuantile(0.95, 0.5, 7), 10)
    }
    const inc = betaUpdate(2, 0.5, 5, 5) // Beta(7, 0.5)
    expect(inc.mode).toEqual({ kind: 'boundary', text: 'mode at boundary: 1' })
    expect(betaUpdate(1, 1, 0, 0).hpd.kind).toBe('flat')
    expect(i131YMax([[0.5, 0.5], [2, 2]])).toBe(8)
    expect(i131YMax([[2, 2]])).toBe(3.5)
    near(i131YMax([[9, 5]]), 3.5, 4)
    expect(i131YMax([[500, 500]])).toBeGreaterThan(10)
  })
  it('i13-1 quantiles and posterior sd at n = 1000', () => {
    const u = betaUpdate(2, 2, 1000, 700)
    near(u.mean, 702 / 1004, 8)
    expect(u.equalTailed[1] - u.equalTailed[0]).toBeLessThan(0.06)
  })
  it('i13-2 ridge defaults and limits', () => {
    expect(I132_XX).toBe(30)
    near(I132_XY, 46.7, 10)
    const r = ridgePosterior(1, 1)
    near(r.lambda, 1, 3)
    near(r.mean, 1.5065)
    near(r.sd, 0.1796)
    near(r.ci[0], 1.1544)
    near(r.ci[1], 1.8585)
    near(r.ls, 1.5567)
    near(r.shrinkage, 0.9677)
    near(r.lsSd, 0.1826)
    const tight = ridgePosterior(0.1, 1)
    near(tight.lambda, 100, 6)
    near(tight.mean, 46.7 / 130, 8)
    near(1 / (0.1 * Math.sqrt(2 * Math.PI)), 3.989, 3)
    expect(i132YMax(tight)).toBeGreaterThanOrEqual(4.5)
    near(ridgePosterior(10, 0.25).lambda, 0.0025, 6)
    const loose = ridgePosterior(10, 4)
    expect(loose.mean).toBeGreaterThan(0)
    expect(loose.mean).toBeLessThan(loose.ls)
  })
  it('hpd of a symmetric density is symmetric', () => {
    const h = betaHpd(5, 5)
    expect(h.kind).toBe('interval')
    if (h.kind === 'interval') near(h.lo + h.hi, 1, 8)
  })
})
