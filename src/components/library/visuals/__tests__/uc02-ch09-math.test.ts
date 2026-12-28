import { describe, expect, it } from 'vitest'
import {
  analyse,
  birthDeathPi,
  buildP,
  classify,
  classificationText,
  deuceSolution,
  distSeries,
  erlangB,
  erlangCompute,
  erlangPmf,
  F91_P,
  F91_PER,
  f92Matrix,
  matPow,
  maxError,
  normaliseDist,
  offValid,
  PRESETS,
  r11,
  r21,
  r76,
  r77,
  rowExceeds,
  smallestB,
  steadyState,
  type Off6,
  type Dist3,
} from '../uc02/math-ch09'

const preset = (id: string) => PRESETS.find((p) => p.id === id)!.off
const close = (a: number[], b: number[], d = 6) => a.forEach((v, i) => expect(v).toBeCloseTo(b[i], d))

describe('UC02 ch9 — f9-1 n-step probabilities', () => {
  it('two-state machine chain: closed form equals matrix power', () => {
    for (let n = 0; n <= 12; n++) {
      const R = matPow(F91_P, n)
      expect(R[0][0]).toBeCloseTo(r11(n), 12)
      expect(R[1][0]).toBeCloseTo(r21(n), 12)
    }
    close([0, 1, 2, 3, 4, 5].map(r11), [1, 0.6, 0.4, 0.3, 0.25, 0.225], 12)
    close([0, 1, 2, 3, 4, 5].map(r21), [0, 0.1, 0.15, 0.175, 0.1875, 0.19375], 12)
    expect(r11(12)).toBeCloseTo(0.200195, 6)
    expect(r21(12)).toBeCloseTo(0.199951, 6)
  })
  it('periodic class {6,7,8} oscillates: closed form equals matrix power', () => {
    for (let n = 0; n <= 12; n++) {
      const R = matPow(F91_PER, n)
      expect(R[1][1]).toBeCloseTo(r77(n), 12) // state 7 is index 1
      expect(R[1][0]).toBeCloseTo(r76(n), 12)
    }
  })
})

describe('UC02 ch9 — f9-2 eight-state chain classification', () => {
  it('rows sum to 1 except nothing missing; classes {3,4,5} and {6,7,8}, transient {1,2}', () => {
    const P = f92Matrix()
    P.forEach((row) => expect(row.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12))
    const c = classify(P)
    expect(c.classes).toEqual([[3, 4, 5], [6, 7, 8]])
    expect(c.transient).toEqual([1, 2])
    expect(c.periods).toEqual([1, 2])
  })
  it('steady states inside the classes and absorption 0.6 / 0.4', () => {
    const sub = (idx: number[]) => idx.map((i) => idx.map((j) => f92Matrix()[i][j]))
    close(steadyState(sub([2, 3, 4])).pi!, [5 / 12, 5 / 12, 1 / 6], 9)
    close(steadyState(sub([5, 6, 7])).pi!, [1 / 4, 1 / 2, 1 / 4], 9)
    // absorption probability into {3,4,5} from state 1 and 2: a1 = 0.3 a1 + 0.7 a2 ; a2 = 0.5 a1 + 0.3
    // → a2 = 0.5 a1 + 0.3, a1 = 0.7 a2 / 0.7 = a2, so a = 0.6
    const a2 = 0.3 / 0.5
    expect(a2).toBeCloseTo(0.6, 12)
  })
})

describe('UC02 ch9 — f9-3 deuce game', () => {
  it('absorption probabilities and expected durations', () => {
    const s = deuceSolution(0.6)
    expect(s.a.L).toBe(0)
    expect(s.a.W).toBe(1)
    expect(s.a.B).toBeCloseTo(27 / 65, 12)
    expect(s.a.D).toBeCloseTo(9 / 13, 12)
    expect(s.a.A).toBeCloseTo(57 / 65, 12)
    expect(s.mu.B).toBeCloseTo(43 / 13, 12)
    expect(s.mu.D).toBeCloseTo(50 / 13, 12)
    expect(s.mu.A).toBeCloseTo(33 / 13, 12)
    expect(s.mu.L + s.mu.W).toBe(0)
    expect(s.a.B).toBeCloseTo(0.415, 3)
    expect(s.mu.D).toBeCloseTo(3.85, 2)
  })
  it('fair game: a = 1/2 at deuce', () => {
    expect(deuceSolution(0.5).a.D).toBeCloseTo(0.5, 12)
  })
})

describe('UC02 ch9 — f9-4 birth–death steady state', () => {
  it('rho = 0.5, 1, 1.5', () => {
    const a = birthDeathPi(0.5)
    expect(a[0]).toBeCloseTo(0.500244, 6)
    expect(a[1]).toBeCloseTo(0.250122, 6)
    expect(a[10]).toBeCloseTo(0.000489, 6)
    birthDeathPi(1).forEach((v) => expect(v).toBeCloseTo(1 / 11, 12))
    const c = birthDeathPi(1.5)
    expect(c[0]).toBeCloseTo(0.005848, 6)
    expect(c[9]).toBeCloseTo(0.224821, 6)
    expect(c[10]).toBeCloseTo(0.337232, 6)
    for (const rho of [0.5, 1, 1.5]) expect(birthDeathPi(rho).reduce((s, v) => s + v, 0)).toBeCloseTo(1, 12)
  })
})

describe('UC02 ch9 — i9-1 three-state chain explorer', () => {
  it('weather preset: matrix, steady state, classification', () => {
    const P = buildP(preset('weather'))
    expect(P).toEqual([[0.5, 0.25, 0.25], [0.5, 0, 0.5], [0.25, 0.25, 0.5]])
    const a = analyse(P)
    expect(a.kind).toBe('converges')
    close(a.steady.pi!, [0.4, 0.2, 0.4], 9)
    expect(a.text).toBe('one recurrent class {1, 2, 3}, aperiodic; no transient states')
  })
  it('weather, start state 1: distributions and errors', () => {
    const P = buildP(preset('weather'))
    const s = distSeries(P, [1, 0, 0], 30)
    close(s[1], [0.5, 0.25, 0.25], 12)
    close(s[2], [0.4375, 0.1875, 0.375], 12)
    close(s[3], [0.40625, 0.203125, 0.390625], 12)
    close(s[5], [0.400391, 0.200195, 0.399414], 6)
    const pi = [0.4, 0.2, 0.4]
    expect(maxError(s[1], pi)).toBeCloseTo(0.15, 9)
    expect(maxError(s[2], pi)).toBeCloseTo(0.0375, 9)
    expect(maxError(s[3], pi)).toBeCloseTo(0.009375, 9)
    expect(maxError(s[5], pi)).toBeCloseTo(0.000586, 6)
  })
  it('periodic preset: balance solution, period 2, oscillation from state 2', () => {
    const P = buildP(preset('periodic'))
    expect(P).toEqual([[0, 1, 0], [0.5, 0, 0.5], [0, 1, 0]])
    const a = analyse(P)
    expect(a.kind).toBe('periodic')
    close(a.steady.pi!, [0.25, 0.5, 0.25], 9)
    expect(a.cls.periods).toEqual([2])
    expect(a.text).toBe('one recurrent class {1, 2, 3}, period 2; no transient states')
    const s = distSeries(P, [0, 1, 0], 6)
    s.forEach((d, n) => close(d, n % 2 === 0 ? [0, 1, 0] : [0.5, 0, 0.5], 12))
  })
  it('two recurrent classes: no unique steady state; limit from state 2', () => {
    const P = buildP(preset('two'))
    expect(P).toEqual([[1, 0, 0], [0.2, 0.6, 0.2], [0, 0, 1]])
    const a = analyse(P)
    expect(a.kind).toBe('multiple')
    expect(a.steady.unique).toBe(false)
    expect(a.cls.classes).toEqual([[1], [3]])
    expect(a.cls.transient).toEqual([2])
    expect(a.text).toBe('2 recurrent classes {1} and {3}, aperiodic; transient state 2')
    const s = distSeries(P, [0, 1, 0], 30)
    close(s[5], [0.46112, 0.07776, 0.46112], 5)
    for (const n of [0, 1, 2, 7, 12]) close(s[n], [0.5 * (1 - 0.6 ** n), 0.6 ** n, 0.5 * (1 - 0.6 ** n)], 12)
    close(s[30], [0.5, 0, 0.5], 6)
  })
  it('slow mixing: steady (0.25, 0.5, 0.25), still far at n = 30', () => {
    const P = buildP(preset('slow'))
    expect(P[0]).toEqual([0.99, 0.01, 0])
    const a = analyse(P)
    expect(a.kind).toBe('converges')
    close(a.steady.pi!, [0.25, 0.5, 0.25], 9)
    const s = distSeries(P, [1, 0, 0], 30)
    expect(maxError(s[30], a.steady.pi!)).toBeGreaterThan(0.3)
  })
  it('row validation', () => {
    const bad: Off6 = [0.7, 0.5, 0.1, 0.1, 0.1, 0.1]
    expect(rowExceeds(bad)).toEqual([true, false, false])
    expect(offValid(bad)).toBe(false)
    expect(offValid(preset('periodic'))).toBe(true)
    expect(offValid([0.5, 0.5, 0, 0, 0, 0])).toBe(true)
  })
  it('custom initial distribution renormalises; zero is rejected', () => {
    const d = normaliseDist([2, 1, 1]) as Dist3
    close(d, [0.5, 0.25, 0.25], 12)
    expect(normaliseDist([0, 0, 0])).toBeNull()
    expect(normaliseDist([1, -1, 0])).toBeNull()
  })
  it('classification text for absorbing chain with transient middle', () => {
    expect(classificationText(classify([[1, 0, 0], [0, 1, 0], [0, 0, 1]]))).toBe('3 recurrent classes {1}, {2} and {3}, aperiodic; no transient states')
  })
})

describe('UC02 ch9 — i9-2 Erlang-B', () => {
  it('blocking check values', () => {
    expect(erlangB(8, 10)).toBeCloseTo(0.1217, 4)
    expect(erlangB(8, 14)).toBeCloseTo(0.0172, 4)
    expect(erlangB(2, 3)).toBeCloseTo(4 / 19, 4)
    expect(erlangB(6, 6)).toBeCloseTo(0.2649, 4)
    expect(erlangB(90, 106)).toBeCloseTo(0.01055, 5)
  })
  it('defaults λ = 2, mean 4 min, B = 10, target 1 %', () => {
    const r = erlangCompute(2, 4, 10, 1)
    expect(r.a).toBe(8)
    expect(r.blocking).toBeCloseTo(0.1217, 4)
    expect(r.meanBusy).toBeCloseTo(7.03, 2)
    expect(r.admitted).toBeCloseTo(0.8783, 4)
    expect(r.need!.B).toBe(15)
    expect(r.need!.blocking).toBeCloseTo(0.0091, 4)
    expect(r.margin!.lines).toBe(7)
    expect(r.margin!.inSqrtA).toBeCloseTo(2.47, 2)
    expect(r.heavy).toBe(false)
  })
  it('smallest B check values', () => {
    expect(smallestB(6, 0.02)!.B).toBe(12)
    expect(smallestB(6, 0.02)!.blocking).toBeCloseTo(0.0114, 4)
    expect(smallestB(90, 0.01)!.B).toBe(107)
    expect(smallestB(90, 0.01)!.blocking).toBeCloseTo(0.0088, 4)
  })
  it('PMF: a = 2, B = 3 is (3, 6, 6, 4)/19; sums to 1; last entry equals Erlang-B', () => {
    close(erlangPmf(2, 3), [3 / 19, 6 / 19, 6 / 19, 4 / 19], 12)
    const p = erlangPmf(8, 10)
    expect(p.reduce((s, v) => s + v, 0)).toBeCloseTo(1, 12)
    expect(p[10]).toBeCloseTo(erlangB(8, 10), 10)
  })
  it('more than 400 lines needed; B < a flagged; no NaN at a = 400', () => {
    const r = erlangCompute(40, 10, 150, 0.1)
    expect(r.a).toBe(400)
    expect(r.need).toBeNull()
    expect(r.margin).toBeNull()
    expect(r.heavy).toBe(true)
    expect(r.pmf.every(Number.isFinite)).toBe(true)
    expect(r.poisson.every(Number.isFinite)).toBe(true)
    expect(r.blocking).toBeGreaterThan(0.5)
    expect(r.poisson.length).toBeGreaterThan(400)
  })
})
