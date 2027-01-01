import { describe, expect, it } from 'vitest'
import { CAPS, allCapRows, bestCap, capRow, chainStats, cleanCurve, lambdaOf } from '../uc64/math-ch16'
import { COSTS_DEFAULT, TAU_THEORY, bestTop, confusion, confusionTop, decide, euInterrupt, euQuiet, metrics, oddsUpdate, pStar, utility, utilityByTop, windowCount, yRange } from '../uc64/math-ch17'
import { MAPPED_POINTS, MILESTONES, RUBRIC, WEIGHTS, afterMidpointShare, allSuccessLower, compareStats, dayDate, groupTotal, tasksForLower } from '../uc64/math-ch18'

describe('UC64 ch16 i16-1 two-state chain', () => {
  it('defaults match Worked example 16.5', () => {
    const k = chainStats(0.1, 0.3, 10)
    expect(k.lambda).toBeCloseTo(0.6, 12)
    expect(k.s).toBeCloseTo(0.75, 12)
    expect(k.cn).toBeCloseTo(0.75 + 0.25 * 0.6 ** 10, 12)
    expect(k.cn).toBeCloseTo(0.75151, 5)
    const p = chainStats(0.1, 0.9, 10)
    expect(p.lambda).toBe(0)
    expect(p.cn).toBeCloseTo(0.9, 12)
    expect(chainStats(0.1, 0.3, 5).cn).toBeCloseTo(0.76944, 5)
  })
  it('recursion agrees with the closed form', () => {
    for (const [p, r] of [[0.1, 0.3], [0.3, 0.9], [0.5, 1], [0.02, 0.05]] as const) {
      const curve = cleanCurve(p, r, 40)
      for (const n of [0, 1, 5, 17, 40]) expect(curve[n][1]).toBeCloseTo(chainStats(p, r, n).cn, 10)
    }
    const c = cleanCurve(0.1, 0.3, 3)
    expect(c.map((x) => x[1])).toEqual([1, expect.closeTo(0.9, 12), expect.closeTo(0.84, 12), expect.closeTo(0.804, 12)])
  })
  it('edge cases: p + r = 0, lambda 0 and lambda below 0', () => {
    const z = chainStats(0, 0, 25)
    expect(z.frozen).toBe(true)
    expect(z.s).toBe(1)
    expect(z.cn).toBe(1)
    expect(Number.isFinite(z.lambda)).toBe(true)
    expect(lambdaOf(0.1, 0.9)).toBe(0)
    expect(chainStats(0.5, 1, 3).lambda).toBeCloseTo(-0.5, 12)
    const osc = cleanCurve(0.5, 1, 4).map((x) => x[1])
    expect(osc[1]).toBeCloseTo(0.5, 12)
    expect(osc[2]).toBeCloseTo(0.75, 12)
    expect(osc[3]).toBeCloseTo(0.625, 12)
  })
})

describe('UC64 ch16 i16-2 step budget', () => {
  it('default cap 30', () => {
    const r = capRow(30, 0.04)
    expect(r.resolved).toBe(50)
    expect(r.steps).toBe(2580)
    expect(r.cost).toBeCloseTo(103.2, 10)
    expect(r.perResolved).toBeCloseTo(2.064, 10)
  })
  it('matches the chapter table', () => {
    const table: [number, number, number, number][] = [
      [50, 65, 3580, 143.2],
      [75, 73, 4455, 178.2],
      [100, 77, 5130, 205.2],
    ]
    for (const [cap, res, steps, cost] of table) {
      const r = capRow(cap, 0.04)
      expect(r.resolved).toBe(res)
      expect(r.steps).toBe(steps)
      expect(r.cost).toBeCloseTo(cost, 8)
    }
    expect(capRow(50, 0.04).perResolved).toBeCloseTo(2.203, 3)
    expect(capRow(75, 0.04).perResolved).toBeCloseTo(2.441, 3)
    expect(capRow(100, 0.04).perResolved).toBeCloseTo(2.665, 3)
  })
  it('best cap is 30 whatever the price; zero price gives no per-resolved value', () => {
    expect(bestCap()).toBe(30)
    for (const price of [0.01, 0.04, 0.2]) {
      const rows = allCapRows(price)
      const min = rows.reduce((a, b) => ((a.perResolved as number) < (b.perResolved as number) ? a : b))
      expect(min.cap).toBe(30)
    }
    const free = capRow(30, 0)
    expect(free.cost).toBe(0)
    expect(free.perResolved).toBeNull()
    expect(CAPS).toHaveLength(6)
  })
})

describe('UC64 ch17 expected utility', () => {
  it('f17-4 parameters', () => {
    const c = { B: 1, cFP: 0.5, cFN: 0.25 }
    expect(pStar(c)).toBeCloseTo(2 / 7, 12)
    expect(euInterrupt(2 / 7, c)).toBeCloseTo(-1 / 14, 12)
    expect(euQuiet(2 / 7, c)).toBeCloseTo(-1 / 14, 12)
    expect(euInterrupt(0.2, c)).toBeCloseTo(-0.2, 12)
    expect(euQuiet(0.2, c)).toBeCloseTo(-0.05, 12)
    expect(euInterrupt(0.4, c)).toBeCloseTo(0.1, 12)
    expect(euQuiet(0.4, c)).toBeCloseTo(-0.1, 12)
    expect(pStar({ B: 1, cFP: 3, cFN: 0.25 })).toBeCloseTo(0.7059, 4)
  })
  it('i17-1 decisions and edge cases', () => {
    const c = { B: 1, cFP: 0.5, cFN: 0.25 }
    expect(decide(0.4, c)).toBe('INTERRUPT')
    expect(decide(0.2, c)).toBe('STAY QUIET')
    expect(decide(2 / 7, c)).toBe('INDIFFERENT')
    const free = { B: 1, cFP: 0, cFN: 0.25 }
    expect(pStar(free)).toBe(0)
    expect(decide(0, free)).toBe('INDIFFERENT')
    expect(decide(0.01, free)).toBe('INTERRUPT')
    const [lo, hi] = yRange(c)
    expect(lo).toBeLessThan(-0.5)
    expect(hi).toBeGreaterThan(1)
    const [l2, h2] = yRange({ B: 0.1, cFP: 0, cFN: 0 })
    expect(l2).toBeLessThanOrEqual(0)
    expect(h2).toBeGreaterThan(0.1)
  })
  it('f17-2 odds update and f17-3 windows', () => {
    expect(oddsUpdate(0.6, 3)).toBeCloseTo(4.5 / 5.5, 12)
    expect(oddsUpdate(0.6, 3)).toBeCloseTo(0.8182, 4)
    expect(windowCount(10, 2, 1)).toBe(7)
    expect(windowCount(2, 2, 1)).toBe(0)
  })
})

describe('UC64 ch17 i17-2 threshold sweep', () => {
  const cost = COSTS_DEFAULT
  it('defaults at tau = 2/7', () => {
    const cm = confusion(TAU_THEORY)
    expect(cm).toEqual({ flagged: 8, tp: 5, fp: 3, fn: 1, tn: 1 })
    const m = metrics(cm)
    expect(m.precision).toBeCloseTo(0.625, 12)
    expect(m.recall).toBeCloseTo(5 / 6, 12)
    expect(m.f1).toBeCloseTo(10 / 14, 12)
    expect(utility(cm, cost)).toBeCloseTo(3.25, 12)
  })
  it('best, never and always', () => {
    const u = utilityByTop(cost)
    expect(u[0]).toBeCloseTo(-1.5, 12)
    expect(u[10]).toBeCloseTo(4, 12)
    expect(bestTop(cost)).toEqual({ m: 9, u: 4.5 })
    expect(confusionTop(8)).toEqual(confusion(TAU_THEORY))
  })
  it('edge thresholds', () => {
    const none = confusion(0.96)
    expect(none.flagged).toBe(0)
    expect(metrics(none).precision).toBeNull()
    expect(metrics(none).f1).toBe(0)
    expect(utility(none, cost)).toBeCloseTo(-1.5, 12)
    expect(confusion(0.1).flagged).toBe(10)
    expect(confusion(0).flagged).toBe(10)
    expect(confusion(0.3).flagged).toBe(8)
    expect(utility(confusion(0.5), { B: 0, cFP: 0, cFN: 0 })).toBe(0)
  })
})

describe('UC64 ch18 calendar, grades and memo', () => {
  it('day offsets and dates', () => {
    const expected: Record<number, string> = { [-4]: 'Mon Oct 5', 0: 'Fri Oct 9', 21: 'Fri Oct 30', 28: 'Fri Nov 6', 35: 'Fri Nov 13', 52: 'Mon Nov 30', 57: 'Sat Dec 5', 61: 'Wed Dec 9', 63: 'Fri Dec 11' }
    for (const m of MILESTONES) {
      const d = dayDate(m.day)
      expect(`${d.weekday} ${d.label}`).toBe(expected[m.day])
    }
    expect(afterMidpointShare()).toBeCloseTo(35 / 63, 12)
    expect(afterMidpointShare() * 100).toBeCloseTo(55.6, 1)
  })
  it('grade weights add to 100 and the rubric to 25', () => {
    expect(WEIGHTS.reduce((s, w) => s + w.pts, 0)).toBe(100)
    expect(groupTotal('Project')).toBe(40)
    expect(groupTotal('Homework')).toBe(15)
    expect(groupTotal('HW-based quizzes')).toBe(15)
    expect(groupTotal('Paper video')).toBe(10)
    expect(groupTotal('Peer review')).toBe(20)
    expect(RUBRIC.reduce((s, r) => s + r.pts, 0)).toBe(25)
    expect((RUBRIC.find((r) => r.name === 'Results')?.pts as number) * (15 / 25)).toBeCloseTo(6, 12)
  })
  it('memo mapping points', () => {
    expect(MAPPED_POINTS).toBe(54)
    expect((20 / 118) * 100).toBeCloseTo(16.9, 1)
  })
})

describe('UC64 ch18 i18-1 comparison', () => {
  it('defaults 24 and 18 of 30', () => {
    const s = compareStats(30, 24, 18)
    expect(s.p1).toBeCloseTo(0.8, 12)
    expect(s.ci1[0]).toBeCloseTo(0.627, 3)
    expect(s.ci1[1]).toBeCloseTo(0.905, 3)
    expect(s.ci2[0]).toBeCloseTo(0.423, 3)
    expect(s.ci2[1]).toBeCloseTo(0.754, 3)
    expect(s.d).toBeCloseTo(0.2, 12)
    expect(s.se).toBeCloseTo(0.1155, 4)
    expect(s.z).toBeCloseTo(1.73, 2)
    expect(s.pValue).toBeCloseTo(0.083, 3)
    expect(s.nReq).toBe(79)
  })
  it('60 tasks at the same rates', () => {
    const s = compareStats(60, 48, 36)
    expect(s.z).toBeCloseTo(2.45, 2)
    expect(s.pValue).toBeCloseTo(0.014, 3)
    expect(s.ci1[0]).toBeCloseTo(0.682, 3)
    expect(s.ci1[1]).toBeCloseTo(0.882, 3)
    expect(s.ci2[0]).toBeCloseTo(0.474, 3)
    expect(s.ci2[1]).toBeCloseTo(0.714, 3)
    expect((s.z as number) / (compareStats(30, 24, 18).z as number)).toBeCloseTo(Math.SQRT2, 6)
  })
  it('edge cases', () => {
    const same = compareStats(30, 18, 18)
    expect(same.noGap).toBe(true)
    expect(same.nReq).toBeNull()
    expect(same.z).toBeCloseTo(0, 12)
    const allAgree = compareStats(30, 30, 30)
    expect(allAgree.seZero).toBe(true)
    expect(allAgree.z).toBeNull()
    expect(allAgree.pValue).toBeNull()
    expect(allAgree.nReq).toBeNull()
    expect(compareStats(30, 0, 0).seZero).toBe(true)
    const behind = compareStats(30, 18, 24)
    expect(behind.baselineAhead).toBe(true)
    expect(behind.d).toBeLessThan(0)
    expect(behind.nReq).toBe(79)
    expect(compareStats(200, 101, 100).nReq).toBeGreaterThan(100000)
    expect(compareStats(1, 1, 0).se).toBeGreaterThanOrEqual(0)
  })
  it('all-success lower bound crosses 0.9 at n = 36', () => {
    expect(allSuccessLower(35)).toBeLessThan(0.9)
    expect(allSuccessLower(36)).toBeGreaterThanOrEqual(0.9)
    expect(allSuccessLower(36)).toBeCloseTo(0.9026, 4)
    expect(tasksForLower(0.9)).toBe(36)
    expect(allSuccessLower(1)).toBeCloseTo(0.025, 12)
  })
})
