import { describe, expect, it } from 'vitest'
import * as c4 from '../uc64/math-ch04'
import * as c5 from '../uc64/math-ch05'
import * as c6 from '../uc64/math-ch06'

const close = (a: number, b: number, d = 4) => expect(a).toBeCloseTo(b, d)

describe('UC64 ch4 — Toolformer filter', () => {
  it('Pittsburgh defaults', () => {
    const r = c4.toolformerFilter(c4.TF_A, c4.TF_B, c4.TF_C, 1)
    close(r.la, 3.4021)
    close(r.lb, 3.5567)
    close(r.lc, 1.1261)
    expect(r.baselineRow).toBe('no call')
    close(r.gain, 2.2761)
    expect(r.kept).toBe(true)
    expect(c4.lossParts(c4.TF_A).map((v) => +v.toFixed(4))).toEqual([0.9163, 2.3472, 0.1386])
    expect(c4.lossParts(c4.TF_B).map((v) => +v.toFixed(4))).toEqual([1.0498, 2.3472, 0.1597])
    expect(c4.lossParts(c4.TF_C).map((v) => +v.toFixed(4))).toEqual([0.7985, 0.3065, 0.0211])
  })
  it('unhelpful call is discarded', () => {
    const r = c4.toolformerFilter(c4.TF_A, c4.TF_B, c4.TF_C_UNHELPFUL, 1)
    close(r.lc, 3.1589)
    close(r.gain, 0.2433)
    expect(r.kept).toBe(false)
  })
  it('second check set picks the call-without-result baseline; threshold flips the verdict', () => {
    const a: c4.Probs = [0.1, 0.2, 0.3]
    const b: c4.Probs = [0.12, 0.18, 0.3]
    const c: c4.Probs = [0.5, 0.4, 0.45]
    const r = c4.toolformerFilter(a, b, c, 1.5)
    close(r.la, 3.509)
    close(r.lb, 3.3899)
    close(r.lc, 1.4026)
    expect(r.baselineRow).toBe('call without result')
    close(r.gain, 1.9873)
    expect(r.kept).toBe(true)
    expect(c4.toolformerFilter(a, b, c, 2).kept).toBe(false)
  })
  it('tie names "no call"; probability validation', () => {
    const t = c4.toolformerFilter(c4.TF_A, c4.TF_A, c4.TF_C, 1)
    expect(t.tie).toBe(true)
    expect(t.baselineRow).toBe('no call')
    expect(c4.validProbability(0.0005)).toBe(false)
    expect(c4.validProbability(1.01)).toBe(false)
    expect(c4.validProbability(Number.NaN)).toBe(false)
    expect(c4.validProbability(0.001)).toBe(true)
    expect(Number.isFinite(c4.loss([0.001, 0.001, 0.001]))).toBe(true)
  })
})

describe('UC64 ch4 — retrieval ceiling and token budget', () => {
  it('window arithmetic', () => {
    expect(c4.allToolsTokens()).toBe(150000)
    expect(c4.topKTokens(5)).toBe(750)
    close(c4.shareOfWindow(150000), 117.1875)
    close(c4.shareOfWindow(750), 0.5859, 3)
  })
  it('ceilings', () => {
    close(c4.ceiling(0.8, 0.9), 0.72)
    close(c4.ceiling(0.95, 0.85), 0.8075)
  })
  it('two-call loop checks the budget before a call', () => {
    expect(c4.twoCallRun(41)).toEqual({ calls: 1, used: 41, status: 'token_budget' })
    expect(c4.twoCallRun(42)).toEqual({ calls: 2, used: 91, status: 'done' })
    expect(c4.twoCallRun(91)).toEqual({ calls: 2, used: 91, status: 'done' })
    expect(c4.CALL2_CHIPS.reduce((s, c) => s + c.tokens, 0)).toBe(46)
  })
})

describe('UC64 ch4 — pass@k and pass^k', () => {
  const show = (n: number, c: number, k: number) => [c4.fracText(c4.passCaret(n, c, k)), c4.fracText(c4.passAt(n, c, k))]
  it('defaults n=8 c=6 k=3', () => {
    expect(show(8, 6, 3)).toEqual(['5/14', '1'])
    close(c4.fracValue(c4.passCaret(8, 6, 3)), 0.3571)
    close(c4.indepAll(0.75, 3), 0.4219)
  })
  it('n=12 c=9', () => {
    expect(show(12, 9, 4)).toEqual(['14/55', '1'])
    close(c4.indepAll(0.75, 4), 0.3164)
    expect(show(12, 9, 2)).toEqual(['6/11', '21/22'])
  })
  it('k > c gives pass^k = 0; c = 2 n = 8 k = 3', () => {
    expect(show(8, 2, 3)).toEqual(['0', '9/14'])
    close(c4.fracValue(c4.passAt(8, 2, 3)), 0.6429)
  })
  it('k = 1 coincide; c = 0 and c = n edges', () => {
    expect(show(8, 6, 1)).toEqual(['3/4', '3/4'])
    expect(show(8, 0, 3)).toEqual(['0', '0'])
    expect(show(8, 8, 3)).toEqual(['1', '1'])
  })
  it('exact for the largest n and curves have n points', () => {
    const f = c4.passCaret(50, 25, 25)
    expect(f.den).toBe(1n * c4.choose(50, 25) / (c4.choose(50, 25) / f.den))
    const cur = c4.passCurves(50, 40)
    expect(cur.atK).toHaveLength(50)
    for (const [, v] of [...cur.atK, ...cur.caret, ...cur.indep]) expect(Number.isFinite(v)).toBe(true)
    expect(cur.atK[0][1]).toBeCloseTo(cur.caret[0][1], 12)
  })
})

describe('UC64 ch5', () => {
  it('f5-3 closed form', () => {
    expect(c5.inputTokens(15)).toBe(88500)
    expect(c5.inputTokens(20)).toBe(153000)
    expect(c5.inputTokens(50)).toBe(907500)
    expect(c5.inputTokens(50) - c5.inputTokens(15)).toBe(819000)
    expect(c5.inputTokens(0)).toBe(0)
  })
  it('i5-1 defaults', () => {
    const r = c5.floodPolicies({ C: 600000, k: 4, B: 32000, H: 2000, Tl: 2000, L: 36 })
    expect(r.verbatimTokens).toBe(150000)
    expect(r.overBy).toBe(118000)
    expect(r.headTailTokens).toBe(1000)
    expect(r.saveTokens).toBe(1030)
    close(r.fractionSeen, 0.6667, 3)
    expect(Math.round(r.lines)).toBe(16667)
    expect(r.headTailOver).toBe(false)
  })
  it('i5-1 edge cases', () => {
    const fits = c5.floodPolicies({ C: 3000, k: 4, B: 32000, H: 2000, Tl: 2000, L: 36 })
    expect(fits.fits).toBe(true)
    expect(fits.fractionSeen).toBe(100)
    expect(fits.headTailTokens).toBe(750)
    const empty = c5.floodPolicies({ C: 0, k: 4, B: 32000, H: 2000, Tl: 2000, L: 36 })
    expect(empty.empty).toBe(true)
    expect(empty.verbatimTokens).toBe(0)
    const tight = c5.floodPolicies({ C: 600000, k: 4, B: 4000, H: 20000, Tl: 20000, L: 36 })
    expect(tight.headTailExceedsBudget).toBe(true)
  })
  it('i5-2 defaults', () => {
    close(c5.restartExecutions(10, 0.1), 18.68, 2)
    close(c5.retryExecutions(10, 0.1), 11.11, 2)
    close(c5.cappedAtMost(10, 0.1, 3), 11.1, 2)
    close(c5.cappedExact(10, 0.1, 3), 11.05, 2)
    close(c5.cappedCompletion(10, 0.1, 3), 0.99, 4)
    close(c5.restartSuccess(10, 0.1), 0.3487)
    close(c5.restartExecutions(10, 0.1) * 0.02, 0.37, 2)
  })
  it('i5-2 edge cases', () => {
    expect(c5.restartExecutions(10, 0)).toBe(10)
    expect(c5.retryExecutions(10, 0)).toBe(10)
    expect(c5.cappedAtMost(10, 0, 3)).toBe(10)
    expect(c5.cappedCompletion(10, 0, 3)).toBe(1)
    expect(c5.cappedExact(10, 0, 3)).toBe(10)
    close(c5.cappedCompletion(10, 0.1, 1), 0.9 ** 10)
    expect(c5.restartExecutions(30, 0.5)).toBeGreaterThan(10000)
  })
  it('f5-5 trace', () => {
    const s = c5.traceSummary()
    close(s.model, 7.1, 6)
    close(s.tool, 0.8, 6)
    close(s.total, 7.9, 6)
    close(s.modelShare, 89.87, 2)
    close(s.cost, 0.01755, 8)
  })
})

describe('UC64 ch6', () => {
  it('majority voting at p = 0.7', () => {
    close(c6.majority(1, 0.7), 0.7)
    close(c6.majority(3, 0.7), 0.784)
    close(c6.majority(5, 0.7), 0.8369)
    close(c6.majority(7, 0.7), 0.874, 3)
    close(c6.majority(5, 0.7) - 0.7, 0.1369)
    close(c6.majority(9, 0.5), 0.5)
    expect(c6.majority(5, 0.3)).toBeLessThan(0.3)
  })
  it('correlation', () => {
    expect(c6.effectiveCalls(9, 1)).toBe(1)
    expect(c6.effectiveCalls(9, 0)).toBe(9)
    expect(c6.effectiveCalls(9, 0.5)).toBe(5)
    expect(c6.effectiveCalls(7, 0.5)).toBe(3)
    close(c6.majorityCorrelated(9, 0.7, 1), 0.7)
    expect(c6.oddCalls(9)).toEqual([1, 3, 5, 7, 9])
    expect(c6.bestCalls([[1, 0.5], [3, 0.5], [5, 0.5]])).toBe(1)
  })
  it('ReAct and ReWOO', () => {
    expect([0, 1, 2, 3, 4, 5, 6, 7, 8].map(c6.reactTokens)).toEqual([1000, 2300, 3900, 5800, 8000, 10500, 13300, 16400, 19800])
    expect([0, 1, 2, 3, 4, 5, 6, 7, 8].map(c6.rewooTokens)).toEqual([2000, 2150, 2300, 2450, 2600, 2750, 2900, 3050, 3200])
    close(c6.reactTokens(4) / c6.rewooTokens(4), 3.08, 2)
  })
  it('toy session of f6-3', () => {
    const none = c6.simulateCompaction({ ...c6.TOY, policy: 'none' })
    expect(none.context).toEqual([1120, 1580, 2040, 2500, 2960, 3420, 3880, 4340, 4800, 5260])
    const sum = c6.simulateCompaction({ ...c6.TOY, policy: 'summarise' })
    expect(sum.context).toEqual([1120, 1580, 2040, 2500, 2960, 3420, 3880, 2290, 2750, 3210])
    const mask = c6.simulateCompaction({ ...c6.TOY, policy: 'mask' })
    expect(mask.context).toEqual([1120, 1580, 2040, 2500, 2960, 3420, 3880, 2440, 2900, 3360])
  })
  it('i6-1 defaults and the two other policies', () => {
    const base = { B: 4000, r: 400, k: 2, stub: 20, M: 250, N: 60 }
    const mask = c6.simulateCompaction({ ...base, policy: 'mask' })
    expect(mask.peak).toBe(3990)
    expect(mask.maskCalls).toHaveLength(25)
    expect(mask.summaryCalls).toHaveLength(2)
    expect(mask.totalUncached).toBe(44500)
    expect(mask.aboveBudget).toBe(0)
    const sum = c6.simulateCompaction({ ...base, policy: 'summarise' })
    expect([sum.peak, sum.summaryCalls.length, sum.totalUncached]).toEqual([3880, 14, 38200])
    const none = c6.simulateCompaction({ ...base, policy: 'none' })
    expect([none.peak, none.aboveBudget]).toEqual([28260, 53])
    expect(c6.postCompactionSize(base)).toBe(2290)
    expect(c6.callsBeforeNext(base)).toBe(3)
  })
  it('i6-1 edge cases', () => {
    const base = { policy: 'mask' as const, B: 4000, r: 400, k: 2, M: 250 }
    expect(c6.compactionBlock(base)).toBe('ok')
    expect(c6.compactionBlock({ ...base, B: 2000, k: 8 })).toBe('cannot-hold')
    expect(c6.compactionBlock({ ...base, B: 1000 })).toBe('tiny-budget')
    expect(c6.compactionBlock({ ...base, policy: 'none', B: 1000 })).toBe('ok')
    expect(c6.callsBeforeNext({ B: 2000, r: 400, k: 8, M: 250 })).toBe(0)
  })
})
