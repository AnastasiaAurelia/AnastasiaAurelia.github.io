import { describe, expect, it } from 'vitest'
import {
  F83_P,
  alphaOfC,
  betaOfAlpha,
  betaOfC,
  coinStat,
  pTwoSided,
  powerOne,
  powerTwo,
  rejectionProb,
  runners,
  simulateP,
} from '../uc03/math-ch08'

const near = (a: number, b: number, d = 4) => expect(Math.abs(a - b)).toBeLessThan(0.5 * 10 ** -d)

describe('UC03 ch08 math — parity with the chapter checks', () => {
  it('f8-1 the two coins', () => {
    near(coinStat(80, 54), 3.1304951684997064, 9)
    near(coinStat(30, 13), -0.7302967433402213, 9)
    near(pTwoSided(3.13), 0.0017480630312631355, 9)
    near(pTwoSided(-0.73), 0.4653901846017948, 9)
    near(pTwoSided(1.959963984540054), 0.05, 9)
  })
  it('f8-2 power function at mu = 100 and the level at 103.5', () => {
    near(powerOne(100, 25, 0.05), 0.23, 4)
    near(powerOne(100, 100, 0.05), 0.5665, 4)
    near(powerOne(100, 400, 0.05), 0.9761, 4)
    for (const n of [25, 100, 400]) near(powerOne(103.5, n, 0.05), 0.05, 10)
    near(1 - powerOne(100, 100, 0.05), 0.4335, 4)
  })
  it('i8-1 defaults, two-sided and the edge states', () => {
    const r = runners(100, 100, 0.05, 'one')
    near(r.cutoffs[0], 100.32, 2)
    near(r.typeI, 0.05, 10)
    near(r.reject, 0.5665, 4)
    near(r.typeII, 0.4335, 4)
    expect(r.inNull).toBe(false)
    const t = runners(100, 100, 0.05, 'two')
    near(t.cutoffs[0], 99.71, 2)
    near(t.cutoffs[1], 107.29, 2)
    near(t.reject, 0.4414, 4)
    near(t.typeI, 0.05, 10)
    const inside = runners(105, 100, 0.05, 'one')
    expect(inside.inNull).toBe(true)
    expect(inside.reject).toBeLessThanOrEqual(0.05)
    expect(runners(103.5, 100, 0.05, 'one').reject).toBeCloseTo(0.05, 10)
    expect(runners(103.5, 100, 0.05, 'two').atNull).toBe(true)
    near(powerTwo(103.5, 7, 0.1), 0.1, 10)
    // power is monotone in the distance, n and alpha
    expect(powerOne(95, 100, 0.05)).toBeGreaterThan(powerOne(100, 100, 0.05))
    expect(powerOne(100, 200, 0.05)).toBeGreaterThan(powerOne(100, 100, 0.05))
    expect(powerOne(100, 100, 0.01)).toBeLessThan(powerOne(100, 100, 0.05))
    const extreme = runners(90, 600, 0.2, 'two')
    for (const v of [...extreme.cutoffs, extreme.reject, extreme.typeII]) expect(Number.isFinite(v)).toBe(true)
  })
  it('f8-3 p-value of t = 1.5', () => {
    near(F83_P, 0.13361440253771614, 10)
  })
  it('i8-2 theoretical rejection probability and the simulation', () => {
    near(rejectionProb(0, 25, 0.05), 0.05, 10)
    near(rejectionProb(0.5, 25, 0.05), 0.7054, 4)
    const s = simulateP(0, 25, 1000, 0.05, 8)
    expect(s.p.length).toBe(1000)
    expect(Math.abs(s.fraction - 0.05)).toBeLessThan(0.03)
    expect(Math.abs(s.mean - 0.5)).toBeLessThan(0.05)
    expect(s.density.length).toBe(20)
    near(s.density.reduce((a, v) => a + v, 0) / 20, 1, 9)
    expect(Array.from(simulateP(0, 25, 1000, 0.05, 8).p)).toEqual(Array.from(s.p))
    const alt = simulateP(0.5, 25, 5000, 0.05, 8)
    expect(Math.abs(alt.fraction - 0.7054)).toBeLessThan(0.03)
    expect(alt.density[0]).toBeGreaterThan(alt.density[19])
  })
  it('f8-4 error trade-off at d = 2', () => {
    near(alphaOfC(1), 0.1587, 4)
    near(betaOfC(1, 2), 0.1587, 4)
    near(alphaOfC(1.645), 0.05, 4)
    near(betaOfC(1.645, 2), 0.3613, 4)
    near(alphaOfC(2.326), 0.01, 4)
    near(betaOfC(2.326, 2), 0.6278, 4)
    near(betaOfAlpha(alphaOfC(1.645), 2), betaOfC(1.645, 2), 8)
    for (const d of [1, 2, 3]) expect(betaOfAlpha(0.5, d)).toBeLessThan(0.5)
    expect(betaOfAlpha(0.05, 3)).toBeLessThan(betaOfAlpha(0.05, 2))
  })
})
