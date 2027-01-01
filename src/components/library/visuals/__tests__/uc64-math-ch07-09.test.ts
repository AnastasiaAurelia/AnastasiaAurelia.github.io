import { describe, expect, it } from 'vitest'
import {
  DEFAULT_WEIGHTS,
  FIXED,
  applyPolicy,
  crossoverRelevance,
  initialMem,
  percentOfWindow,
  policyValid,
  rankMemories,
  totalTokens,
} from '../uc64/math-ch07'
import {
  LEDGER,
  TEAM_DEFAULTS,
  breakEvenOverhead,
  channelsHybrid,
  channelsOrchestrated,
  channelsSwarm,
  collisionProbability,
  criticalPath,
  drawEdits,
  earliestFinish,
  sharedFiles,
  team,
  totalWork,
} from '../uc64/math-ch08'
import {
  DEFAULT_HISTORY,
  GEPA_SCORES,
  advantages,
  beliefsFrom,
  betaMean,
  betaPdf,
  betaSample,
  betaSd,
  densityCeiling,
  dominatedBy,
  examplesNeeded,
  gradientStatus,
  leader,
  minDetectableGain,
  objective,
  objectiveCurve,
  paretoProbabilities,
  stdev,
  totalExamples,
  wouldExceedLimit,
} from '../uc64/math-ch09'

const close = (a: number, b: number, d = 4) => expect(a).toBeCloseTo(b, d)

describe('UC64 ch7 eviction policy (Worked Example 7.5)', () => {
  it('default state: T = 9200 before, five oldest evicted, T = 4150 (51.9 %)', () => {
    const s = initialMem()
    expect(totalTokens(s)).toBe(9200)
    const r = applyPolicy(s, { alpha: 0.9, beta: 0.6, sNew: 450 })
    expect(r.outcome).toBe('evicted')
    expect(r.moved).toEqual([900, 1200, 700, 1500, 800])
    expect(r.moved.reduce((a, b) => a + b, 0)).toBe(5100)
    expect(r.state.queue).toEqual([1100, 600])
    expect(r.after).toBe(4150)
    expect(percentOfWindow(r.after).toFixed(1)).toBe('51.9')
    expect(r.state.evictions).toBe(1)
  })
  it('edge cases: below trigger, empty queue, empty-queue-above-target, invalid thresholds', () => {
    const s = initialMem()
    expect(applyPolicy({ ...s, queue: [100] }, { alpha: 0.9, beta: 0.6, sNew: 450 }).outcome).toBe('below-trigger')
    expect(applyPolicy({ ...s, queue: [] }, { alpha: 0.9, beta: 0.6, sNew: 450 }).outcome).toBe('no-op-empty')
    const all = applyPolicy(s, { alpha: 0.5, beta: 0.2, sNew: 100 })
    expect(all.outcome).toBe('evicted-all')
    expect(all.state.queue).toEqual([])
    expect(all.after).toBe(FIXED + 100)
    expect(policyValid({ alpha: 0.6, beta: 0.6, sNew: 1 })).toBe(false)
    expect(policyValid({ alpha: 0.9, beta: 0.6, sNew: 1 })).toBe(true)
  })
  it('a target near the trigger evicts less each time', () => {
    const lo = applyPolicy(initialMem(), { alpha: 0.9, beta: 0.85, sNew: 450 })
    expect(lo.moved.length).toBeLessThan(5)
  })
})

describe('UC64 ch7 memory score (Section 7.7)', () => {
  const byKey = (w = DEFAULT_WEIGHTS) => Object.fromEntries(rankMemories(w).scored.map((s) => [s.memory.key, s.total]))
  it('default scores and ranking C, A, B, D', () => {
    const t = byKey()
    close(t.A, 1.7992)
    close(t.B, 1.28)
    close(t.C, 1.8658)
    close(t.D, 0.9326)
    expect(rankMemories(DEFAULT_WEIGHTS).scored.map((s) => s.memory.key).join('')).toBe('CABD')
  })
  it('relevance x3: A 3.0392, C 2.8258, ranking A, C, B, D', () => {
    const w = { ...DEFAULT_WEIGHTS, wv: 3 }
    const t = byKey(w)
    close(t.A, 3.0392)
    close(t.B, 1.48)
    close(t.C, 2.8258)
    close(t.D, 1.3326)
    expect(rankMemories(w).scored.map((s) => s.memory.key).join('')).toBe('ACBD')
  })
  it('A overtakes C at relevance weight 1.476 (spec: 1.4757)', () => {
    const x = crossoverRelevance({ wr: 1, wi: 1, rho: 0.98 }) as number
    expect(x.toFixed(3)).toBe('1.476')
    close(x, 1.4757, 3)
  })
  it('all-zero weights are tied and unranked; rho = 1 gives recency 1 for all', () => {
    const z = rankMemories({ wr: 0, wi: 0, wv: 0, rho: 0.98 })
    expect(z.allZero).toBe(true)
    expect(z.scored.map((s) => s.memory.key).join('')).toBe('ABCD')
    for (const s of rankMemories({ ...DEFAULT_WEIGHTS, rho: 1 }).scored) expect(s.recency).toBe(1)
  })
})

describe('UC64 ch8 team model (Sections 8.3, 8.5)', () => {
  it('defaults: 62.5 min, speedup 1.92, break-even 67.5, costs 22000 / 40000 / 46000, channels 4 and 6', () => {
    const r = team(TEAM_DEFAULTS)
    close(r.time, 62.5, 6)
    expect(r.speedup.toFixed(2)).toBe('1.92')
    close(r.breakEven, 67.5, 6)
    expect([r.single, r.orchestrated, r.swarm]).toEqual([22000, 40000, 46000])
    expect(r.channels).toBe(4)
    expect(team({ ...TEAM_DEFAULTS, pattern: 'swarm' }).channels).toBe(6)
    expect(r.status).toBe('faster')
  })
  it('edge cases: n = 1, p = 0, p = 1 with c = 0, swarm channels at n = 1', () => {
    const one = team({ ...TEAM_DEFAULTS, n: 1 })
    expect(one.time).toBe(130)
    expect(one.status).toBe('slower')
    expect(team({ ...TEAM_DEFAULTS, n: 1, c: 0 }).status).toBe('same')
    expect(team({ ...TEAM_DEFAULTS, p: 0 }).speedup).toBeLessThan(1)
    expect(team({ ...TEAM_DEFAULTS, p: 1, c: 0, n: 6 }).speedup).toBe(6)
    expect(channelsSwarm(1)).toBe(0)
    expect(breakEvenOverhead(120, 0.75, 1)).toBe(0)
    expect(team({ ...TEAM_DEFAULTS, c: 100 }).overheadExceeds).toBe(true)
  })
  it('channel counts of f8-2 for n = 5', () => {
    expect([channelsOrchestrated(5), channelsSwarm(5), channelsHybrid(5, 2)]).toEqual([5, 10, 7])
  })
})

describe('UC64 ch8 collisions (Section 8.11)', () => {
  it('defaults m=20, k=3: 0.4035 at n=2 and 0.8095 at n=3', () => {
    close(collisionProbability(20, 3, 2), 0.4035)
    close(collisionProbability(20, 3, 3), 0.8095)
  })
  it('certain when n k > m; never NaN', () => {
    expect(collisionProbability(5, 3, 2)).toBe(1)
    expect(Number.isFinite(collisionProbability(200, 10, 6))).toBe(true)
  })
  it('draws are deterministic, distinct per agent, and shared files are those picked twice', () => {
    const a = drawEdits(20, 3, 3, 1)
    expect(drawEdits(20, 3, 3, 1)).toEqual(a)
    for (const x of a) expect(new Set(x).size).toBe(3)
    for (const f of sharedFiles(a)) expect(a.filter((x) => x.includes(f)).length).toBeGreaterThanOrEqual(2)
    expect(drawEdits(2, 3, 2, 1)).toEqual([])
  })
})

describe('UC64 ch8 task ledger (Worked Example 8.9)', () => {
  it('earliest finishes, critical path A B D F, 12 hours, 19 hours of work', () => {
    expect(earliestFinish(LEDGER)).toEqual({ A: 3, B: 7, C: 8, E: 5, D: 9, F: 12 })
    expect(criticalPath(LEDGER)).toEqual(['A', 'B', 'D', 'F'])
    expect(totalWork(LEDGER)).toBe(19)
  })
})

describe('UC64 ch9 minimum detectable gain (Worked Example 9.1)', () => {
  it('check values', () => {
    close(minDetectableGain(100, 0.5), 0.1386)
    close(minDetectableGain(100, 0.62), 0.1345)
    close(minDetectableGain(100, 0.9), 0.0832)
    close(minDetectableGain(25, 0.5), 0.2772)
    close(minDetectableGain(200, 0.62), 0.0951)
    close(minDetectableGain(283, 0.62), 0.08, 3)
    expect(examplesNeeded(0.08, 0.62)).toBe(283)
  })
})

describe('UC64 ch9 Beta surrogate (Worked Example 9.5)', () => {
  const b = beliefsFrom(DEFAULT_HISTORY)
  it('default beliefs, means and standard deviations', () => {
    expect(b.I.map((x) => [x.a, x.b])).toEqual([[8, 4], [3, 4], [4, 3]])
    expect(b.D.map((x) => [x.a, x.b])).toEqual([[3, 4], [8, 4], [4, 3]])
    expect(b.I.map((x) => betaMean(x).toFixed(3))).toEqual(['0.667', '0.429', '0.571'])
    expect(b.I.map((x) => betaSd(x).toFixed(3))).toEqual(['0.131', '0.175', '0.175'])
    expect(totalExamples(DEFAULT_HISTORY)).toBe(20)
    expect(leader(b.I)).toEqual({ index: 0, tie: false })
    expect(leader(b.D).index).toBe(1)
  })
  it('recording a minibatch moves one curve per panel; undo restores', () => {
    const more = beliefsFrom([...DEFAULT_HISTORY, { i: 1, d: 2, k: 5, B: 5 }])
    expect(more.I[1]).toEqual({ a: 8, b: 4 })
    expect(more.D[2]).toEqual({ a: 9, b: 3 })
    expect(beliefsFrom(DEFAULT_HISTORY)).toEqual(b)
    expect(leader(more.I).tie).toBe(true)
  })
  it('density integrates to 1, is finite at the end points for a = 1 or b = 1, and the axis ceiling is a multiple of 0.5', () => {
    let area = 0
    const n = 4000
    for (let i = 0; i < n; i++) area += betaPdf({ a: 8, b: 4 }, (i + 0.5) / n) / n
    close(area, 1, 4)
    expect(betaPdf({ a: 1, b: 3 }, 0)).toBeCloseTo(3, 9)
    expect(betaPdf({ a: 3, b: 1 }, 1)).toBeCloseTo(3, 9)
    expect(Number.isFinite(betaPdf({ a: 1, b: 1 }, 0))).toBe(true)
    expect((densityCeiling(b.I) * 2) % 1).toBe(0)
    expect(wouldExceedLimit({ I: [{ a: 500, b: 499 }], D: [{ a: 1, b: 1 }] }, 0, 0, 5)).toBe(true)
  })
  it('Thompson draws are in [0, 1] with the right mean', () => {
    let s = 1
    const rand = () => {
      s = (s * 1664525 + 1013904223) % 4294967296
      return s / 4294967296
    }
    let t = 0
    for (let i = 0; i < 4000; i++) {
      const v = betaSample({ a: 8, b: 4 }, rand)
      expect(v).toBeGreaterThanOrEqual(0)
      expect(v).toBeLessThanOrEqual(1)
      t += v
    }
    close(t / 4000, 2 / 3, 1)
  })
})

describe('UC64 ch9 GEPA (Worked Example 9.8)', () => {
  it('dominated candidates and selection probabilities 0, 0.6, 0.4, 0', () => {
    expect(dominatedBy(GEPA_SCORES, 0)).toBe(2)
    expect(dominatedBy(GEPA_SCORES, 3)).toBe(1)
    expect(dominatedBy(GEPA_SCORES, 1)).toBeNull()
    expect(dominatedBy(GEPA_SCORES, 2)).toBeNull()
    expect(paretoProbabilities(GEPA_SCORES).map((v) => +v.toFixed(4))).toEqual([0, 0.6, 0.4, 0])
  })
})

describe('UC64 ch9 GRPO (Section 9.x)', () => {
  const r = [1, 0, 0, 1, 0, 0]
  it('population defaults: std 0.4714, advantages 1.4142 / -0.7071, sum 0, mean square 1', () => {
    close(stdev(r, 'population'), 0.4714)
    const a = advantages(r, 'population')
    expect(a.map((v) => v.toFixed(4))).toEqual(['1.4142', '-0.7071', '-0.7071', '1.4142', '-0.7071', '-0.7071'])
    close(a.reduce((t, v) => t + v, 0), 0, 9)
    close(a.reduce((t, v) => t + v * v, 0) / 6, 1)
  })
  it('sample std 0.5164, advantages 1.2910 / -0.6455, mean square 0.8333', () => {
    close(stdev(r, 'sample'), 0.5164)
    const a = advantages(r, 'sample')
    close(a[0], 1.291)
    close(a[1], -0.6455)
    close(a.reduce((t, v) => t + v * v, 0) / 6, 0.8333)
  })
  it('j = 1, rho = 1.30, eps = 0.20: 1.8385 / 1.6971 / 1.6971 and clipped', () => {
    const A = advantages(r, 'population')[0]
    const o = objective(A, 1.3, 0.2)
    close(o.unclipped, 1.8385)
    close(o.clipped, 1.6971)
    close(o.term, 1.6971)
    expect(gradientStatus(A, 1.3, 0.2, false)).toBe('clipped')
    expect(gradientStatus(A, 1.0, 0.2, false)).toBe('flows')
    expect(gradientStatus(A, 1.2, 0.2, false)).toBe('boundary')
    expect(gradientStatus(A, 0.7, 0.2, false)).toBe('flows')
    expect(gradientStatus(-0.7, 1.3, 0.2, false)).toBe('flows')
    expect(gradientStatus(-0.7, 0.7, 0.2, false)).toBe('clipped')
  })
  it('equal rewards give zero advantage and no NaN', () => {
    expect(advantages([0.3, 0.3, 0.3, 0.3, 0.3, 0.3], 'population')).toEqual([0, 0, 0, 0, 0, 0])
    expect(advantages([0.1, 0.2, 0.30000000000000004, 0.3, 0.3, 0.3].map(() => 0.1 + 0.2), 'sample').every((v) => v === 0)).toBe(true)
    expect(gradientStatus(0, 1.3, 0.2, true)).toBe('all-equal')
    expect(gradientStatus(0, 1.3, 0.2, false)).toBe('zero-advantage')
  })
  it('curve: 201 points plus boundaries, flat beyond the clip on the helpful side only', () => {
    const c = objectiveCurve(1.4142, 0.2)
    expect(c.pts.length).toBeGreaterThanOrEqual(201)
    expect(c.pts.length).toBe(c.flat.length + 1)
    c.pts.forEach(([rho], i) => {
      if (i < c.flat.length) expect(c.flat[i]).toBe(rho >= 1.2 - 1e-9)
    })
  })
})
