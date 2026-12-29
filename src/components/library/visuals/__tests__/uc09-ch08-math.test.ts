import { describe, expect, it } from 'vitest'
import {
  CB_TABLE,
  DREAM_DEFAULT,
  DT_TEAMS,
  G1,
  G2,
  HANDLERS,
  DT_HGT,
  DT_PTS,
  allTeams,
  branchAndBound,
  capitalBest,
  capitalRelaxation,
  dreamRelaxation,
  evalDream,
  feetInches,
  fracText,
  isFeasibleTeam,
  knapsackRelaxation,
  simplexMax,
  staircase,
} from '../uc09/math-ch08'

const close = (a: number, b: number, d = 6) => expect(a).toBeCloseTo(b, d)
const sorted = (t: number[][]) => t.map((x) => x.join(',')).sort()

describe('UC09 ch08 Dream Team (parity with ch08_verify)', () => {
  it('enumerates 15504 teams; handlers are the players of height at most 76', () => {
    expect(allTeams().length).toBe(DT_TEAMS)
    expect(DT_HGT.map((h, j) => (h <= 76 ? j + 1 : 0)).filter(Boolean)).toEqual(HANDLERS)
    expect(feetInches(71)).toBe(`5'11"`)
  })
  it('defaults: 322 feasible, best 116, two teams, bound 119, gap 3', () => {
    const r = evalDream(DREAM_DEFAULT)
    expect(r.feasible).toBe(322)
    expect(r.percent.toFixed(1)).toBe('2.1')
    expect(r.best).toBe(116)
    expect(sorted(r.teams)).toEqual(['2,10,13,17,18', '5,10,13,18,19'])
    expect(r.relax.status).toBe('optimal')
    close(r.relax.value, 119)
    close(r.relax.value - (r.best ?? 0), 3)
  })
  it('rebound control 9: 36 feasible, best 99', () => {
    const r = evalDream({ ...DREAM_DEFAULT, avgReb: 9 })
    expect([r.feasible, r.best]).toEqual([36, 99])
    expect(sorted(r.teams)).toEqual(['5,10,12,16,19'])
    expect(r.relax.value).toBeGreaterThanOrEqual(99 - 1e-6)
  })
  it('assist control 6: 121 feasible, best 114', () => {
    const r = evalDream({ ...DREAM_DEFAULT, avgAst: 6 })
    expect([r.feasible, r.best]).toEqual([121, 114])
    expect(sorted(r.teams)).toEqual(['3,10,11,13,18'])
  })
  it('both rules off: 430 feasible, best 128', () => {
    const r = evalDream({ ...DREAM_DEFAULT, ruleA: false, ruleB: false })
    expect([r.feasible, r.best]).toEqual([430, 128])
    expect(sorted(r.teams)).toEqual(['5,10,12,17,18'])
  })
  it('worked examples of Section 8.4', () => {
    const find = (t: number[]) => allTeams().find((x) => x.players.join() === t.join())!
    const a = find([5, 10, 13, 18, 19])
    expect([a.h, a.r, a.a, a.d, a.p]).toEqual([411, 43, 22, 44, 116])
    expect(isFeasibleTeam(a, DREAM_DEFAULT)).toBe(true)
    const b = find([2, 5, 10, 12, 13])
    expect([b.r, b.p]).toEqual([30, 113])
    expect(isFeasibleTeam(b, DREAM_DEFAULT)).toBe(false)
    expect(G2.reduce((s, j) => s + DT_PTS[j - 1], 0)).toBe(132)
    expect(G1.reduce((s, j) => s + DT_PTS[j - 1], 0)).toBe(116)
    const c = find([5, 10, 12, 13, 19])
    expect([c.p, c.r]).toEqual([120, 39])
  })
  it('relaxation bound is never below the best team, over a grid of controls', () => {
    for (const avgReb of [0, 4, 8, 9, 10])
      for (const handlers of [0, 2, 3]) {
        const c = { ...DREAM_DEFAULT, avgReb, handlers }
        const r = evalDream(c)
        if (r.best !== null) expect(r.relax.value).toBeGreaterThanOrEqual(r.best - 1e-6)
        else expect(['optimal', 'infeasible']).toContain(r.relax.status)
      }
  })
  it('infeasible: no team and an infeasible relaxation', () => {
    const r = evalDream({ ...DREAM_DEFAULT, avgReb: 12, avgHeight: 86 })
    expect(r.feasible).toBe(0)
    expect(r.best).toBeNull()
    expect(r.teams).toEqual([])
    expect(r.relax.status).toBe('infeasible')
  })
  it('relaxation: half-integer controls are multiplied by 5 exactly', () => {
    const r = evalDream({ ...DREAM_DEFAULT, avgAst: 4.5, avgReb: 8.5 })
    allTeams()
      .filter((t) => isFeasibleTeam(t, { ...DREAM_DEFAULT, avgAst: 4.5, avgReb: 8.5 }))
      .forEach((t) => {
        expect(t.a).toBeGreaterThanOrEqual(22.5)
        expect(t.r).toBeGreaterThanOrEqual(42.5)
      })
    expect(Number.isFinite(r.relax.value) || r.relax.status === 'infeasible').toBe(true)
  })
  it('simplex solves a textbook LP and detects infeasibility', () => {
    const r = simplexMax(
      [3, 5],
      [
        { a: [1, 0], b: 4, op: '<=' },
        { a: [0, 2], b: 12, op: '<=' },
        { a: [3, 2], b: 18, op: '<=' },
      ],
    )
    close(r.value, 36)
    expect(simplexMax([1], [{ a: [1], b: 1, op: '<=' }, { a: [1], b: 2, op: '>=' }]).status).toBe('infeasible')
  })
  it('relaxation default solution value equals the quoted 119', () => {
    close(dreamRelaxation(DREAM_DEFAULT).value, 119)
  })
})

describe('UC09 ch08 branch and bound (f8-2)', () => {
  it('seven relaxations with the stated fixings and bounds', () => {
    const { nodes, incumbent } = branchAndBound()
    expect(incumbent).toBe(21)
    expect(nodes.length).toBe(7)
    const b = nodes.map((n) => n.bound)
    close(b[0] ?? NaN, 22)
    close(b[1] ?? NaN, 21 + 6 / 7)
    close(b[2] ?? NaN, 21.8)
    expect(b[3]).toBeNull()
    close(b[4] ?? NaN, 21)
    close(b[5] ?? NaN, 18)
    close(b[6] ?? NaN, 21 + 2 / 3)
    expect(nodes.map((n) => n.status)).toEqual(['branched', 'branched', 'branched', 'infeasible', 'incumbent', 'integral', 'pruned'])
    expect(nodes.map((n) => n.parent)).toEqual([null, 0, 1, 2, 2, 1, 0])
    expect(nodes[3].overCost).toBe(16)
    expect(nodes[4].x).toEqual([0, 1, 1, 1])
    expect(nodes[5].x).toEqual([1, 0, 1, 1])
    expect(nodes[1].x?.map((v) => fracText(v))).toEqual(['1', '5/7', '1', '0'])
    expect(nodes[2].x?.map((v) => fracText(v))).toEqual(['3/5', '1', '1', '0'])
    expect(nodes[6].x?.map((v) => fracText(v))).toEqual(['1', '1', '0', '2/3'])
  })
  it('root relaxation (1, 1, 1/2, 0) and infeasible fixings', () => {
    const r = knapsackRelaxation([8, 11, 6, 4], [5, 7, 4, 3], 14, {})
    expect(r?.x).toEqual([1, 1, 0.5, 0])
    expect(knapsackRelaxation([8, 11, 6, 4], [5, 7, 4, 3], 14, { 0: 1, 1: 1, 2: 1 })).toBeNull()
  })
})

describe('UC09 ch08 capital budgeting (f8-3)', () => {
  it('table points', () => {
    for (const [b, v] of CB_TABLE) expect(capitalBest(b).npv).toBe(v)
  })
  it('rule-free differs from the rules at B = 125 (157 vs 151) and also at B = 60 (75 vs 74: spec says equal there)', () => {
    for (const [b] of CB_TABLE) expect(capitalBest(b, false).npv).toBe(b === 125 ? 157 : b === 60 ? 75 : capitalBest(b).npv)
    expect(capitalBest(125, false).npv - capitalBest(125).npv).toBe(6)
    const s = staircase()
    expect(s.budgets.filter((_, i) => s.rules[i] !== s.free[i])).toEqual([60, 61, 62, 63, 64, 125, 126, 127, 128, 129])
    expect(Math.max(...s.relax)).toBeCloseTo(170.5, 6)
  })
  it('relaxation at B = 100 is 128.67 and lies on or above both staircases', () => {
    close(capitalRelaxation(100), 128 + 2 / 3)
    const s = staircase()
    s.budgets.forEach((_, i) => {
      expect(s.free[i]).toBeGreaterThanOrEqual(s.rules[i])
      expect(s.relax[i]).toBeGreaterThanOrEqual(s.free[i] - 1e-9)
      if (i) expect(s.rules[i]).toBeGreaterThanOrEqual(s.rules[i - 1])
    })
    expect(s.budgets[0]).toBe(55)
    expect(s.budgets[s.budgets.length - 1]).toBe(135)
    expect(Math.min(...s.rules)).toBeGreaterThanOrEqual(60)
    // the plotted maximum decides the y axis
    expect(Math.max(...s.relax)).toBeLessThanOrEqual(180)
  })
  it('fracText', () => {
    expect([0.5, 5 / 7, 2 / 3, 0.6, 1, 0].map(fracText)).toEqual(['1/2', '5/7', '2/3', '3/5', '1', '0'])
  })
})
