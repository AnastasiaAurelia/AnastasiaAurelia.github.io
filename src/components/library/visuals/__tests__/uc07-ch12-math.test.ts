import { describe, expect, it } from 'vitest'
import {
  BIT_STRINGS,
  PROSPECT_INPUT_DEFAULT,
  allDifferentMonths,
  birthdayMatch,
  boyPmf,
  familyAnswer,
  headsGiven,
  longestRunAtLeast,
  longestRuns,
  montyExact,
  onesCount,
  pairCount,
  proportionSd,
  prospectChoice,
  runs,
  simulateMonty,
  switches,
  tailAbove60,
  valueFn,
  weightFn,
} from '../uc07/math-ch12'

describe('UC07 ch12: counting arguments', () => {
  it('three coins: 3,000,000 heads, 2/3 from the two-headed coin', () => {
    const h = headsGiven()
    expect(h.total).toBe(3_000_000)
    expect(h.fromA).toBe(2_000_000)
    expect(h.fromC).toBe(1_000_000)
    expect(h.pA).toBeCloseTo(2 / 3, 12)
  })
  it('two children: 1/3 under the family-fact rule, 1/2 under the random-child rule', () => {
    expect(familyAnswer('fact')).toEqual({ bb: 1_000_000, total: 3_000_000, p: 1_000_000 / 3_000_000 })
    expect(familyAnswer('random-child').total).toBe(2_000_000)
    expect(familyAnswer('random-child').p).toBe(0.5)
  })
})

describe('UC07 ch12: Monty Hall family', () => {
  it('knowing host', () => {
    expect(montyExact(3, 1, 'knowing')!.stay).toBeCloseTo(1 / 3, 12)
    expect(montyExact(3, 1, 'knowing')!.switchOne).toBeCloseTo(2 / 3, 12)
    const m = montyExact(10, 3, 'knowing')!
    expect(m.stay.toFixed(4)).toBe('0.1000')
    expect(m.switchOne.toFixed(4)).toBe('0.1500')
    expect(m.unopenedOthers).toBe(6)
    const big = montyExact(50, 48, 'knowing')!
    expect(big.stay.toFixed(4)).toBe('0.0200')
    expect(big.switchOne.toFixed(4)).toBe('0.9800')
  })
  it('random host and lazy host', () => {
    const r = montyExact(3, 1, 'random')!
    expect([r.stay, r.switchOne]).toEqual([0.5, 0.5])
    expect(montyExact(4, 1, 'lazy')).toBeNull()
    expect(montyExact(3, 1, 'lazy')!.switchAny).toBeCloseTo(2 / 3, 12)
    expect(montyExact(3, 2, 'knowing')).toBeNull() // k > n − 2
  })
  it('simulation is seeded and close to the exact values', () => {
    const a = simulateMonty(3, 1, 'knowing', 60000, 12)!
    const b = simulateMonty(3, 1, 'knowing', 60000, 12)!
    expect(a).toEqual(b)
    expect(a.stayRate).toBeCloseTo(1 / 3, 1)
    expect(a.switchRate).toBeCloseTo(2 / 3, 1)
    const r = simulateMonty(3, 1, 'random', 60000, 12)!
    expect(r.games).toBe(60000)
    expect(r.stayRate).toBeCloseTo(0.5, 1)
    expect(r.switchRate).toBeCloseTo(0.5, 1)
    const l = simulateMonty(3, 1, 'lazy', 60000, 12)!
    expect(l.lazy!.open3!).toBeCloseTo(0.5, 1)
    expect(l.lazy!.open2!).toBe(1)
    const t = simulateMonty(10, 3, 'knowing', 120000, 12)!
    expect(t.switchRate).toBeCloseTo(0.15, 1)
  })
})

describe('UC07 ch12: birthdays and hospitals', () => {
  it('birthday values', () => {
    expect(birthdayMatch(3)).toBeCloseTo(0.0082, 4)
    expect(allDifferentMonths(3)).toBeCloseTo(0.7639, 4)
    expect(birthdayMatch(12)).toBeCloseTo(0.167, 4)
    expect(allDifferentMonths(12)).toBeCloseTo(5.37e-5, 7)
    expect(1 / allDifferentMonths(12)).toBeCloseTo(18613.93, 1)
    expect(birthdayMatch(23)).toBeCloseTo(0.5073, 4)
    expect(allDifferentMonths(13)).toBe(0)
    expect([2, 3, 4, 12, 16].map(pairCount)).toEqual([1, 3, 6, 66, 120])
  })
  it('tails above 60 % boys: 4944/32768 = 0.1509 and 0.0676, ratio 2.2', () => {
    const a = tailAbove60(15)
    const b = tailAbove60(45)
    expect(a.from).toBe(10)
    expect(a.count).toBe(4944)
    expect(a.probability).toBeCloseTo(0.1509, 4)
    expect(b.from).toBe(28)
    expect(b.probability).toBeCloseTo(0.0676, 4)
    expect(a.probability / b.probability).toBeCloseTo(2.23, 2)
    expect(proportionSd(15)).toBeCloseTo(0.129, 3)
    expect(proportionSd(45)).toBeCloseTo(0.0745, 4)
    let s = 0
    for (let k = 0; k <= 45; k++) s += boyPmf(45, k)
    expect(s).toBeCloseTo(1, 9)
  })
})

describe('UC07 ch12: bit strings', () => {
  it('ones 51, 44, 49; longest run 5; switches 44, 50, 56', () => {
    const [A, B, C] = [BIT_STRINGS.A, BIT_STRINGS.B, BIT_STRINGS.C]
    for (const s of [A, B, C]) expect(s).toHaveLength(100)
    expect([A, B, C].map(onesCount)).toEqual([51, 44, 49])
    expect([A, B, C].map((s) => Math.max(...runs(s).map((r) => r.length)))).toEqual([5, 5, 5])
    expect([A, B, C].map(switches)).toEqual([44, 50, 56])
    expect(longestRuns(A)[0]).toEqual({ start: 10, length: 5 })
  })
  it('P(longest run ≥ r) for 100 fair digits', () => {
    expect([5, 6, 7, 8].map((r) => Number(longestRunAtLeast(r).toFixed(4)))).toEqual([0.9717, 0.8068, 0.5423, 0.3148])
  })
})

describe('UC07 ch12: prospect theory', () => {
  it('value and weighting function values', () => {
    expect(valueFn(900, 0.88, 2.25)).toBeCloseTo(397.86, 2)
    expect(valueFn(1000, 0.88, 2.25)).toBeCloseTo(436.52, 2)
    expect(valueFn(-900, 0.88, 2.25)).toBeCloseTo(-895.19, 2)
    expect(valueFn(-1000, 0.88, 2.25)).toBeCloseTo(-982.16, 2)
    expect(weightFn(0.1, 0.61)).toBeCloseTo(0.186, 3)
    expect(weightFn(0.5, 0.61)).toBeCloseTo(0.421, 3)
    expect(weightFn(0.9, 0.61)).toBeCloseTo(0.712, 3)
    expect(weightFn(0.99, 0.61)).toBeCloseTo(0.912, 3)
  })
  it('defaults: sure amount for gains, gamble for losses', () => {
    const g = prospectChoice(PROSPECT_INPUT_DEFAULT)
    expect(g.e1).toBe(900)
    expect(g.e2).toBeCloseTo(900, 9)
    expect(g.v1).toBeCloseTo(397.86, 2)
    expect(g.v2).toBeCloseTo(310.68, 2)
    expect(g.w).toBeCloseTo(0.7117, 4)
    expect(g.choice).toBe('sure amount')
    const l = prospectChoice({ ...PROSPECT_INPUT_DEFAULT, domain: 'losses' })
    expect(l.e1).toBe(-900)
    expect(l.v1).toBeCloseTo(-895.19, 2)
    expect(l.v2).toBeCloseTo(-761.08, 2)
    expect(l.w).toBeCloseTo(0.7749, 4)
    expect(l.choice).toBe('gamble')
  })
  it('all parameters 1 gives a tie; limits and degenerate inputs never give NaN', () => {
    const t = prospectChoice({ ...PROSPECT_INPUT_DEFAULT, alpha: 1, lambda: 1, gammaGain: 1, gammaLoss: 1 })
    expect(t.v1).toBeCloseTo(900, 9)
    expect(t.v2).toBeCloseTo(900, 9)
    expect(t.choice).toBe('indifferent')
    expect(weightFn(0, 0.61)).toBe(0)
    expect(weightFn(1, 0.61)).toBe(1)
    expect(prospectChoice({ ...PROSPECT_INPUT_DEFAULT, prize: 0 }).choice).toBeNull()
    expect(prospectChoice({ ...PROSPECT_INPUT_DEFAULT, sure: 0 }).choice).toBeNull()
    expect(Number.isFinite(prospectChoice({ ...PROSPECT_INPUT_DEFAULT, p: 0 }).v2)).toBe(true)
  })
})
