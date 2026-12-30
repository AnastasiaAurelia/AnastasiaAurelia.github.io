import { describe, expect, it } from 'vitest'
import {
  F131,
  F135,
  I131_DEFAULT,
  absorbedDensity,
  absorbedMass,
  crossingNumbers,
  f131Data,
  firstHit,
  gaussianWalk,
  hitDensity,
  hitMedian,
  hitMode,
  pDisc,
  pEnd,
  pMax,
  qvBand,
  qvMean,
  qvSd,
  reflectAfter,
  ruin,
  simulateCrossings,
  simulateQV,
  smoothQV,
  smoothQVAt,
  trapezoid,
  tvMean,
  withinBudget,
} from '../uc11/math-ch13'

describe('UC11 ch13 math (parity with ch13_verify.py)', () => {
  it('f13-1: reflection map', () => {
    const d = f131Data()
    expect(d.tau).toBeGreaterThanOrEqual(1500)
    expect(d.tau).toBeLessThanOrEqual(6000)
    expect(d.s[d.tau]).toBeGreaterThanOrEqual(50)
    expect(d.s[d.tau - 1]).toBeLessThan(50)
    for (let k = d.tau + 1; k <= F131.steps; k++) expect(d.s[k] + d.r[k]).toBeCloseTo(100, 9)
    for (let k = 0; k <= d.tau; k++) expect(d.r[k]).toBe(d.s[k])
    expect(firstHit([0, 1, 2], 5)).toBe(-1)
    expect(reflectAfter([0, 3, 1], 2, 1)[2]).toBe(3)
    expect(gaussianWalk(10, 5)).toEqual(gaussianWalk(10, 5))
  })
  it('theory values for i13-1 and f13-2', () => {
    expect(pMax(1, 1)).toBeCloseTo(0.3173, 4)
    expect(pEnd(1, 1)).toBeCloseTo(0.1587, 4)
    expect(pDisc(1, 1, 1000)).toBeCloseTo(0.3085, 4)
    ;[0.3173, 0.0455, 0.0027].forEach((v, i) => expect(pMax(i + 1, 1)).toBeCloseTo(v, 4))
    ;[0.1587, 0.0228, 0.0013].forEach((v, i) => expect(pEnd(i + 1, 1)).toBeCloseTo(v, 4))
    ;[0.6547, 0.3711, 0.1797].forEach((v, i) => expect(pMax(i + 1, 5)).toBeCloseTo(v, 4))
    for (const x of [1, 2, 3]) for (const t of [0.2, 1, 3, 5]) expect(pMax(x, t)).toBeCloseTo(2 * pEnd(x, t), 12)
    expect(pMax(1, 0)).toBe(0)
  })
  it('i13-1: simulation counts and budget', () => {
    expect(withinBudget(1000, 2000)).toBe(true)
    expect(withinBudget(10000, 10000)).toBe(false)
    const sim = simulateCrossings(I131_DEFAULT.x, I131_DEFAULT.t, I131_DEFAULT.n, I131_DEFAULT.P, I131_DEFAULT.seed)
    const num = crossingNumbers(sim)
    expect(sim.shown).toHaveLength(30)
    expect(sim.crossed).toBeGreaterThanOrEqual(sim.ended)
    expect(Math.abs(num.phatMax - num.pDisc)).toBeLessThan(5 * Math.sqrt(0.31 * 0.69 / 2000))
    expect(Math.abs(num.phatEnd - num.pEnd)).toBeLessThan(5 * Math.sqrt(0.16 * 0.84 / 2000))
    expect(num.ratio).toBeGreaterThan(1.5)
    expect(num.ratio).toBeLessThan(2.6)
    expect(num.phatMax).toBeLessThan(num.pMax + 0.02)
    // determinism and the first-crossing marker
    const again = simulateCrossings(1, 1, 1000, 2000, 13)
    expect(again.crossed).toBe(sim.crossed)
    for (const s of sim.shown) {
      if (s.hit >= 0) {
        expect(s.path[s.hit]).toBeGreaterThan(1)
        expect(Math.max(...s.path.slice(0, s.hit))).toBeLessThanOrEqual(1)
      } else expect(Math.max(...s.path)).toBeLessThanOrEqual(1)
    }
    // nothing ends above a barrier far away → ratio null, never NaN
    const far = crossingNumbers(simulateCrossings(3, 0.1, 10, 100, 1))
    expect(far.ratio).toBeNull()
  })
  it('f13-3: hitting-time density', () => {
    expect(hitDensity(1, 1)).toBeCloseTo(0.24197, 5)
    expect(hitDensity(0.5, 1)).toBeCloseTo(0.41511, 5)
    expect(hitDensity(4, 2)).toBeCloseTo(0.06049, 5)
    expect(hitMode(1)).toBeCloseTo(1 / 3, 12)
    expect(hitDensity(hitMode(1), 1)).toBeCloseTo(0.4625, 4)
    expect(hitDensity(hitMode(2), 2)).toBeCloseTo(0.1156, 4)
    expect(hitDensity(hitMode(3), 3)).toBeCloseTo(0.0514, 4)
    expect(hitMedian(1)).toBeCloseTo(2.198, 3)
    expect(hitMedian(2)).toBeCloseTo(8.792, 3)
    expect(hitMedian(3)).toBeCloseTo(19.78, 2)
    // the median really halves the mass
    expect(trapezoid((t) => hitDensity(Math.max(t, 1e-9), 1), hitMedian(1), 200000)).toBeCloseTo(0.5, 3)
  })
  it('f13-4: absorbed density', () => {
    expect(absorbedDensity(1, 1, 0.25)).toBeCloseTo(0.7976, 4)
    expect(absorbedDensity(1, 1, 1)).toBeCloseTo(0.34495, 5)
    expect(absorbedDensity(1, 1, 4)).toBeCloseTo(0.07849, 5)
    expect(absorbedDensity(0, 1, 2)).toBeCloseTo(0, 12)
    ;[0.0455, 0.3173, 0.6171].forEach((v, i) => expect(absorbedMass(1, [0.25, 1, 4][i])).toBeCloseTo(v, 4))
    for (const t of [0.25, 1, 4]) {
      expect(trapezoid((y) => absorbedDensity(y, 1, t), 40, 40000)).toBeCloseTo(1 - absorbedMass(1, t), 6)
      expect(trapezoid((y) => y * absorbedDensity(y, 1, t), 40, 40000)).toBeCloseTo(1, 6)
    }
  })
  it('f13-5: gambler ruin with drift', () => {
    expect(ruin(1.5, 3, 0.5)).toBeCloseTo(0.81757, 5)
    expect(ruin(1.5, 3, -0.5)).toBeCloseTo(0.18243, 5)
    expect(ruin(1.5, 3, 1)).toBeCloseTo(0.95257, 5)
    expect(ruin(1, 3, 0.5)).toBeCloseTo(0.66524, 5)
    expect(ruin(1, 3, 0.0001)).toBeCloseTo(1 / 3, 3)
    expect(ruin(1, 3, -0.0001)).toBeCloseTo(1 / 3, 3)
    expect(ruin(1, 3, 0)).toBeCloseTo(1 / 3, 12)
    for (const mu of [...F135.positive, ...F135.negative]) {
      expect(ruin(0, 3, mu)).toBe(0)
      expect(ruin(3, 3, mu)).toBeCloseTo(1, 12)
      expect(Number.isFinite(ruin(2.2, 3, mu))).toBe(true)
    }
  })
  it('i13-2: quadratic variation', () => {
    expect(qvMean(1)).toBe(1)
    expect(qvSd(1, 100)).toBeCloseTo(0.1414, 4)
    expect(smoothQV(100)).toBeCloseTo(0.013333, 6)
    expect(tvMean(1, 100)).toBeCloseTo(7.979, 3)
    expect(smoothQVAt(100, 100)).toBeCloseTo(smoothQV(100), 12)
    expect(qvBand(1, 1, 100)).toBeCloseTo(2 * 0.1414, 3)
    const s = simulateQV(100, 1, 642)
    let sum = 0
    for (let k = 1; k <= 100; k++) sum += (s.path[k] - s.path[k - 1]) ** 2
    expect(s.qv[100]).toBeCloseTo(sum, 12)
    expect(Math.abs(s.qv[100] - 1)).toBeLessThan(5 * 0.1414)
    // ensemble: E[QV] = σ²T, SD = σ²T√(2/n); TV grows like √n
    let m = 0
    let m2 = 0
    for (let seed = 1; seed <= 300; seed++) {
      const q = simulateQV(100, 1.5, seed).qv[100]
      m += q
      m2 += q * q
    }
    m /= 300
    expect(m).toBeCloseTo(2.25, 0)
    expect(Math.sqrt(m2 / 300 - m * m)).toBeGreaterThan(0.5 * qvSd(1.5, 100))
    expect(Math.sqrt(m2 / 300 - m * m)).toBeLessThan(1.6 * qvSd(1.5, 100))
    expect(simulateQV(2000, 1, 3).tv).toBeGreaterThan(simulateQV(100, 1, 3).tv)
  })
})
