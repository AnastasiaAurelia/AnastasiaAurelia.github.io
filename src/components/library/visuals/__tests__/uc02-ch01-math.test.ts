import { describe, expect, it } from 'vitest'
import { FREQ_EVENTS, OUTCOMES16, REGION_CODES, SURVEY, VENN3, VENN_EVENTS, drawTrials, gridMeeting, isMeeting, meetingSeries, minutesText, mulberry32, reduceFraction, summarize, vennCode, vennLabelPoints, wobble } from '../uc02/math-ch01'

// Parity values come from an independent Python implementation (exact Fractions, mulberry32 re-implemented with 32-bit masks).

describe('UC02 ch1 — f1-1 / f1-2 / f1-3 structure', () => {
  it('16 distinct ordered outcomes; (2,3) ≠ (3,2)', () => {
    expect(OUTCOMES16).toHaveLength(16)
    expect(new Set(OUTCOMES16.map((o) => o.join(','))).size).toBe(16)
    expect(OUTCOMES16).toContainEqual([2, 3])
    expect(OUTCOMES16).toContainEqual([3, 2])
  })
  it('Venn label points lie in their own region and all 8 regions exist', () => {
    const pts = vennLabelPoints()
    for (const code of REGION_CODES) expect(vennCode(...pts[code])).toBe(code)
    expect(VENN3.w).toBe(100)
  })
  it('event region counts are 7, 1, 3, 1', () => {
    expect(VENN_EVENTS.map((e) => e.regions.length)).toEqual([7, 1, 3, 1])
  })
  it('survey pieces: 0.62, 0.48, total 1.00 (hundredths)', () => {
    const s = SURVEY
    expect(s.fictionOnly + s.both).toBe(62)
    expect(s.both + s.nonfictionOnly).toBe(48)
    expect(s.neither + s.fictionOnly + s.both + s.nonfictionOnly).toBe(100)
  })
})

describe('UC02 ch1 — f1-4 / i1-1 meeting problem', () => {
  it('defaults N = 3, k = 1: 16 outcomes, 10 meeting, 0.6250, continuous 5/9, gap +0.0694', () => {
    const g = gridMeeting(3, 1)
    expect(g.outcomes).toBe(16)
    expect(g.meeting).toBe(10)
    expect(g.nonMeeting).toBe(6)
    expect(g.p).toBeCloseTo(0.625, 12)
    expect(g.w).toBeCloseTo(1 / 3, 12)
    expect(g.continuous).toBeCloseTo(5 / 9, 12)
    expect(g.continuousFraction).toEqual([5, 9])
    expect(g.gap).toBeCloseTo(0.625 - 5 / 9, 12)
    expect(g.gap.toFixed(4)).toBe('0.0694')
    expect(minutesText(g.w)).toBe('20 min')
  })
  it('N = 60, k = 20 gives 2081/3721 ≈ 0.5593; N = 3, k = 2 gives 14/16 and 8/9', () => {
    const g = gridMeeting(60, 20)
    expect(g.nonMeeting).toBe(40 * 41)
    expect(g.outcomes).toBe(3721)
    expect(g.meeting).toBe(2081)
    expect(g.p).toBeCloseTo(0.5592582639075517, 12)
    const h = gridMeeting(3, 2)
    expect(h.meeting).toBe(14)
    expect(h.continuous).toBeCloseTo(8 / 9, 12)
    expect(h.p).toBeGreaterThan(0.875 - 1e-12)
  })
  it('closed form equals brute-force enumeration for every N ≤ 12, k ≤ N', () => {
    for (let N = 1; N <= 12; N++) {
      for (let k = 0; k <= N; k++) {
        let c = 0
        for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) if (isMeeting(i, j, k)) c++
        expect(gridMeeting(N, k).meeting).toBe(c)
      }
    }
  })
  it('edge cases: k = 0 → 1/(N+1) and continuous 0; k = N → 1 and 1; no NaN', () => {
    for (let N = 1; N <= 60; N++) {
      const z = gridMeeting(N, 0)
      expect(z.p).toBeCloseTo(1 / (N + 1), 12)
      expect(z.continuous).toBe(0)
      const f = gridMeeting(N, N)
      expect(f.p).toBe(1)
      expect(f.continuous).toBe(1)
      expect(f.gap).toBe(0)
      for (const v of Object.values(z)) if (typeof v === 'number') expect(Number.isFinite(v)).toBe(true)
    }
  })
  it('chart series only holds integer-step points and always the current N', () => {
    const s = meetingSeries(3, 1)
    expect(s.map((x) => x.N)).toEqual([3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60])
    expect(s[0]).toMatchObject({ N: 3, k: 1, p: 0.625 })
    expect(s.at(-1)?.k).toBe(20)
    expect(meetingSeries(7, 3).map((x) => x.N)).toEqual([7, 14, 21, 28, 35, 42, 49, 56])
  })
  it('reduceFraction', () => {
    expect(reduceFraction(10, 16)).toEqual([5, 8])
    expect(reduceFraction(0, 9)).toEqual([0, 1])
  })
})

describe('UC02 ch1 — i1-2 relative frequencies', () => {
  it('model probabilities are 6/16, 4/16, 5/16 (enumeration)', () => {
    for (const e of FREQ_EVENTS) expect(OUTCOMES16.filter(([x, y]) => e.test(x, y))).toHaveLength(e.favourable)
  })
  it('mulberry32 is deterministic and in [0, 1)', () => {
    const a = mulberry32(1)
    const b = mulberry32(1)
    for (let i = 0; i < 1000; i++) {
      const v = a()
      expect(v).toBe(b())
      expect(v).toBeGreaterThanOrEqual(0)
      expect(v).toBeLessThan(1)
    }
  })
  it('seed 1 and 42 match the Python re-implementation (first rolls and 100-trial counts)', () => {
    const t1 = drawTrials(1, 100)
    expect(t1.slice(0, 6)).toEqual([[3, 1], [3, 4], [4, 2], [3, 3], [2, 4], [2, 2]])
    const s1 = FREQ_EVENTS.map((e) => summarize(t1, e.test).count)
    expect(s1).toEqual([34, 25, 27])
    expect(summarize(t1, FREQ_EVENTS[0].test).counts16).toEqual([7, 6, 4, 9, 12, 2, 6, 8, 6, 7, 8, 4, 7, 4, 2, 8])
    const t42 = drawTrials(42, 100)
    expect(t42.slice(0, 6)).toEqual([[3, 2], [4, 3], [1, 3], [2, 3], [4, 2], [1, 4]])
    expect(FREQ_EVENTS.map((e) => summarize(t42, e.test).count)).toEqual([32, 25, 32])
  })
  it('extending a run keeps its prefix; running fraction ends at count / n', () => {
    const a = drawTrials(7, 100)
    const b = drawTrials(7, 110)
    expect(b.slice(0, 100)).toEqual(a)
    const s = summarize(b, FREQ_EVENTS[1].test)
    expect(s.running).toHaveLength(110)
    expect(s.running.at(-1)).toBeCloseTo(s.count / 110, 12)
    expect(s.counts16.reduce((x, y) => x + y, 0)).toBe(110)
  })
  it('zero events gives fraction 0, wobble at n = 100 is 0.0484', () => {
    expect(summarize([[1, 1]], (x, y) => x + y >= 6).running).toEqual([0])
    expect(wobble(0.375, 100).toFixed(4)).toBe('0.0484')
  })
})
