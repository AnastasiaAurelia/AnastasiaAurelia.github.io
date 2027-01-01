import { describe, expect, it } from 'vitest'
import { capStats, gapStats, meanTurnsCurve, normalCdf, scoreStairs } from '../uc64/math-ch13'
import { GRADER_SCORES, biasInSe, choose, graderResult, groupValues, passAtK, passHatK, swapStats, wilson } from '../uc64/math-ch14'
import { DEFAULT_COMMANDS, DEFAULT_RULES, attemptsFor, cumulative, gateCounts, halfLife, layerBounds, runGate, survival } from '../uc64/math-ch15'

describe('UC64 ch13 i13-1 turn cap', () => {
  it('defaults match Worked example 13.3', () => {
    const s = capStats(20, 2500)
    expect(s.solved).toBe(7)
    expect(s.score).toBeCloseTo(0.7, 12)
    expect(s.meanTurns).toBeCloseTo(11.5, 12)
    expect(Math.round(s.meanTokens)).toBe(28750)
    expect(Math.round(s.costPerSolved ?? NaN)).toBe(41071)
  })
  it('steps at 0.5, 0.7, 0.9 and never solves the infinite task', () => {
    expect(capStats(8, 2500).score).toBeCloseTo(0.5, 12)
    expect(capStats(15, 2500).score).toBeCloseTo(0.7, 12)
    expect(capStats(40, 2500).score).toBeCloseTo(0.9, 12)
    expect(capStats(60, 2500).score).toBeCloseTo(0.9, 12)
  })
  it('score 0 gives no cost per solved task', () => {
    const s = capStats(2, 2500)
    expect(s.solved).toBe(0)
    expect(s.costPerSolved).toBeNull()
  })
  it('curves are well-formed', () => {
    const st = scoreStairs(60)
    expect(st[0]).toEqual([0, 0])
    expect(st[st.length - 1]).toEqual([60, 0.9])
    const m = meanTurnsCurve(60)
    expect(m).toHaveLength(61)
    expect(m[60][1]).toBeCloseTo(17.7, 12)
  })
})

describe('UC64 ch13 i13-2 noise in a gap', () => {
  it('normal CDF', () => {
    expect(normalCdf(0)).toBeCloseTo(0.5, 12)
    expect(normalCdf(1.96)).toBeCloseTo(0.9750021, 6)
    expect(normalCdf(-1.96)).toBeCloseTo(0.0249979, 6)
    expect(normalCdf(4)).toBeCloseTo(0.99996833, 7)
  })
  it('defaults', () => {
    const g = gapStats(100, 0.7, 0.67)
    expect(g.se1).toBeCloseTo(0.0458, 4)
    expect(g.se2).toBeCloseTo(0.047, 4)
    expect(g.d).toBeCloseTo(0.03, 12)
    expect(g.seD).toBeCloseTo(0.0657, 4)
    expect(g.z).toBeCloseTo(0.457, 3)
    expect(g.pValue).toBeCloseTo(0.648, 3)
    expect(g.lo).toBeCloseTo(-0.099, 3)
    expect(g.hi).toBeCloseTo(0.159, 3)
    expect(g.requiredN).toBe(1841)
    expect(g.within).toBe(true)
  })
  it('edge cases', () => {
    const same = gapStats(100, 0.5, 0.5)
    expect(same.z).toBe(0)
    expect(same.requiredN).toBeNull()
    const extreme = gapStats(100, 1, 0)
    expect(extreme.zeroVariance).toBe(true)
    expect(extreme.z).toBeNull()
    expect(extreme.requiredN).toBeNull()
    expect(gapStats(5000, 0.7, 0.6).within).toBe(false)
  })
})

describe('UC64 ch14 graders and position bias', () => {
  it('Worked example 14.1', () => {
    const L = graderResult(200, 120, 0.95, 0.2)
    expect([L.tp, L.fp, L.accepted]).toEqual([114, 16, 130].map((v) => expect.closeTo(v, 9)))
    expect(L.reported).toBeCloseTo(0.65, 12)
    const S = graderResult(200, 120, 0.8, 0.025)
    expect(S.accepted).toBeCloseTo(98, 9)
    expect(S.reported).toBeCloseTo(0.49, 12)
  })
  it('ordinal table', () => {
    expect(GRADER_SCORES.Code).toEqual([3, 3, 3, 1, 3, 1])
    expect(GRADER_SCORES['LM judge']).toEqual([2, 3, 2, 3, 3, 3])
  })
  it('Worked example 14.5', () => {
    const s = swapStats({ aa: 70, bb: 40, first: 70, second: 20 })
    expect(s).not.toBeNull()
    if (!s) return
    expect(s.aFirst).toBeCloseTo(0.7, 12)
    expect(s.aSecond).toBeCloseTo(0.45, 12)
    expect(s.firstPick).toBeCloseTo(0.625, 12)
    expect(s.swap).toBeCloseTo(0.575, 12)
    expect(s.inconsistency).toBeCloseTo(0.45, 12)
    expect(biasInSe(s, 1) ?? NaN).toBeCloseTo(3.575, 2)
    expect(biasInSe(s, 50) ?? NaN).toBeCloseTo(25.28, 1)
  })
  it('empty and degenerate cases', () => {
    expect(swapStats({ aa: 0, bb: 0, first: 0, second: 0 })).toBeNull()
    const all = swapStats({ aa: 10, bb: 0, first: 0, second: 0 })
    expect(all?.swap).toBe(1)
    if (all) expect(biasInSe(all)).toBeNull()
  })
})

describe('UC64 ch14 pass@k and pass^k', () => {
  it('choose', () => {
    expect([choose(4, 2), choose(2, 3), choose(20, 10)]).toEqual([6, 0, 184756])
  })
  it('Agent A', () => {
    expect([1, 2, 3, 4].map((k) => passAtK(4, 2, k))).toEqual([0.5, 5 / 6, 1, 1].map((v) => expect.closeTo(v, 12)))
    expect([1, 2, 3, 4].map((k) => passHatK(4, 2, k))).toEqual([0.5, 1 / 6, 0, 0].map((v) => expect.closeTo(v, 12)))
  })
  it('Agent B coincides at 0.5', () => {
    for (const k of [1, 2, 3, 4]) {
      const g = groupValues({ n: 4, k, c1: 4, c2: 0, w: 0.5 })
      expect(g.average).toBeCloseTo(0.5, 12)
      expect(g.passAt).toBeCloseTo(0.5, 12)
      expect(g.passHat).toBeCloseTo(0.5, 12)
    }
  })
  it('independent model p = 0.8', () => {
    expect(0.8 ** 8).toBeCloseTo(0.168, 3)
    expect(1 - 0.2 ** 3).toBeCloseTo(0.992, 3)
  })
  it('Wilson 2 of 4', () => {
    const [lo, hi] = wilson(2, 4)
    expect(lo).toBeCloseTo(0.15, 3)
    expect(hi).toBeCloseTo(0.85, 3)
  })
})

describe('UC64 ch15 safety', () => {
  it('horizon', () => {
    expect([0.95, 0.98, 0.99, 0.995].map(halfLife)).toEqual([13.51, 34.31, 68.97, 138.28].map((v) => expect.closeTo(v, 1)))
    expect(survival(0.98, 30)).toBeCloseTo(0.5455, 4)
    expect(survival(0.98, 10)).toBeCloseTo(0.8171, 4)
  })
  it('gate defaults (Worked example 15.x)', () => {
    const confirm = runGate(DEFAULT_COMMANDS, DEFAULT_RULES, 'confirm', true)
    expect(confirm.map((r) => r.rule)).toEqual([null, 1, null, null, 3, 2, null, null])
    expect(gateCounts(confirm)).toEqual({ denied: 3, prompts: 5, ran: 5 })
    expect(gateCounts(runGate(DEFAULT_COMMANDS, DEFAULT_RULES, 'auto', true))).toEqual({ denied: 3, prompts: 0, ran: 5 })
    expect(gateCounts(runGate(DEFAULT_COMMANDS, DEFAULT_RULES, 'confirm', false))).toEqual({ denied: 8, prompts: 5, ran: 0 })
  })
  it('invalid and empty rules are ignored; a new rule catches the last command', () => {
    expect(gateCounts(runGate(DEFAULT_COMMANDS, ['(', '', ''], 'auto', true)).denied).toBe(0)
    expect(gateCounts(runGate(DEFAULT_COMMANDS, [...DEFAULT_RULES.slice(0, 2), 'rmtree'], 'auto', true)).denied).toBe(3)
    expect(runGate(DEFAULT_COMMANDS, ['rmtree', 'curl|wget', '\\.env'], 'auto', true)[7].status).toBe('denied')
  })
  it('Fréchet bounds and attempts', () => {
    const b = layerBounds(0.3, 0.2, 0.5)
    expect(b.independent).toBeCloseTo(0.03, 12)
    expect(b.lower).toBe(0)
    expect(b.upper).toBe(0.2)
    expect(layerBounds(0.9, 0.9, 0.9).lower).toBeCloseTo(0.7, 12)
    expect(cumulative(0.05, 20)).toBeCloseTo(0.6415, 4)
    expect(attemptsFor(0.9, 0.05)).toBe(45)
    expect(attemptsFor(0.9, 0)).toBe('none')
    expect(attemptsFor(0.999, 0.001)).toBe('over')
  })
})
