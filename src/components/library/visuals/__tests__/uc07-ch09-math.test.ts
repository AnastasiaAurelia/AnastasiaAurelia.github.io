import { describe, expect, it } from 'vitest'
import {
  BASE_COST,
  CUT_REFERENCE,
  CYCLES,
  DEV_A,
  DEV_B,
  DEV_C,
  MATCH_CIRCLED,
  MATCH_COVER_COLS,
  MATCH_COVER_ROWS,
  NET_F_ARCS,
  NET_F_NODES,
  TRANS_SHIP,
  X_STAR,
  allCuts,
  arcState,
  balances,
  checkText,
  coversAll,
  cutFacts,
  cutKey,
  cycleKappa,
  devBalance,
  devCost,
  feasibleInterval,
  flowCost,
  isCorner,
  isFeasibleFlow,
  isIndependent,
  isIntegral,
  isSpanningTree,
  matchOnes,
  maxMatching,
  pushFlow,
  pushResult,
  transCost,
  transRoutes,
  zcCost,
} from '../uc07/math-ch09'

describe('UC07 ch9 transportation (f9-1)', () => {
  it('cost 380, five routes forming a tree, shipments meet supply and demand', () => {
    expect(transCost()).toBe(380)
    const routes = transRoutes()
    expect(routes).toHaveLength(5)
    expect(isSpanningTree(6, routes.map(([i, j]) => [i, 3 + j] as [number, number]))).toBe(true)
    expect(TRANS_SHIP.map((r) => r.reduce((a, b) => a + b, 0))).toEqual([30, 50, 20])
    expect([0, 1, 2].map((j) => TRANS_SHIP.reduce((s, r) => s + r[j], 0))).toEqual([35, 40, 25])
  })
})

describe('UC07 ch9 Net F (f9-2)', () => {
  it('the optimal flow: cost 51, balanced, feasible', () => {
    expect(flowCost(X_STAR)).toBe(51)
    expect(BASE_COST).toBe(51)
    expect(balances(X_STAR)).toEqual(NET_F_NODES.map((n) => n.b))
    expect(isFeasibleFlow(X_STAR)).toBe(true)
  })
  it('check texts', () => {
    expect([1, 2, 3, 4, 5].map((i) => checkText(i))).toEqual(['4 + 2 = 6', '2 + 4 − 4 = 2', '4 + 0 − 2 − 2 = 0', '5 − 4 − 4 = −3', '0 − 0 − 5 = −5'])
  })
  it('arc states: four full, one empty, two free', () => {
    const st = X_STAR.map((x, i) => arcState(x, NET_F_ARCS[i].cap))
    expect(st).toEqual(['full', 'free', 'free', 'full', 'full', 'empty', 'full'])
  })
})

describe('UC07 ch9 cycles (i9-1)', () => {
  it('κ and feasible intervals of the five cycles', () => {
    for (const c of CYCLES) {
      expect(cycleKappa(c)).toBe(c.kappa)
      expect(feasibleInterval(c)).toEqual([c.lo, c.hi].map((v) => (v === 0 ? 0 : v)))
    }
    expect(CYCLES.map((c) => cycleKappa(c))).toEqual([-1, -2, -3, -1, -2])
  })
  it('cost along a push is 51 + θκ and matches the direct cost', () => {
    for (const c of CYCLES) {
      const [lo, hi] = feasibleInterval(c)
      for (const th of [lo, (lo + hi) / 2, hi]) {
        const x = pushFlow(c, th)
        expect(isFeasibleFlow(x)).toBe(true)
        expect(flowCost(x)).toBeCloseTo(51 + th * cycleKappa(c), 9)
      }
    }
  })
  it('reference values of the spec', () => {
    const c1 = CYCLES[0]
    const a = pushResult(c1, -0.5)
    expect(a.x).toEqual([3.5, 2.5, 1.5, 4, 4, 0, 5])
    expect(a.cost).toBe(51.5)
    expect(a.corner).toBe(false)
    expect(a.integral).toBe(false)
    const b = pushResult(c1, -2)
    expect(b.x).toEqual([2, 4, 0, 4, 4, 0, 5])
    expect(b.cost).toBe(53)
    expect(b.corner).toBe(true)
    const c = pushResult(CYCLES[2], -4)
    expect(c.x).toEqual([4, 2, 2, 4, 0, 4, 1])
    expect(c.cost).toBe(63)
    expect(c.corner).toBe(true)
    const d = pushResult(CYCLES[4], -3)
    expect(d.x).toEqual([1, 5, 2, 1, 4, 3, 2])
    expect(d.cost).toBe(57)
    expect(d.corner).toBe(false)
    const base = pushResult(c1, 0)
    expect(base.cost).toBe(51)
    expect(base.corner).toBe(true)
    expect(isIntegral(base.x)).toBe(true)
  })
  it('outside the interval: first violated arc in list order, no cost', () => {
    const r = pushResult(CYCLES[0], 1)
    expect(r.violation).toEqual({ index: 0, value: 5 })
    expect(r.cost).toBeNull()
    const s = pushResult(CYCLES[1], 1) // C2: (2,3) 3, (3,4) 5 > 4, (2,4) 3
    expect(s.violation!.index).toBe(4)
    expect(pushResult(CYCLES[1], -0.5).violation!.index).toBe(3)
    expect(isCorner(X_STAR)).toBe(true)
  })
  it('blocked in both directions for C2 and C4', () => {
    expect(feasibleInterval(CYCLES[1])).toEqual([0, 0])
    expect(feasibleInterval(CYCLES[3])).toEqual([0, 0])
  })
})

describe('UC07 ch9 zero-cost cycle (f9-3)', () => {
  it('cost 0 for every θ', () => {
    for (const t of [0, 0.5, 1]) expect(zcCost(t)).toBe(0)
  })
})

describe('UC07 ch9 modelling devices (f9-4)', () => {
  it('costs of the three panels', () => {
    expect(devCost(DEV_A.arcs)).toBe(456500)
    expect(devCost(DEV_B.arcs)).toBe(468500)
    expect(devCost(DEV_C.arcs)).toBe(456500)
  })
  it('flow balance at every node of every panel', () => {
    for (const p of [DEV_A, DEV_B, DEV_C]) {
      const bal = devBalance(p.nodes, p.arcs)
      for (const n of p.nodes) expect(bal[n.id]).toBe(n.b ?? 0)
    }
  })
  it('capacities respected', () => {
    for (const p of [DEV_A, DEV_B, DEV_C]) for (const a of p.arcs) if (a.cap !== undefined) expect(a.flow).toBeLessThanOrEqual(a.cap)
  })
})

describe('UC07 ch9 matching and covers (f9-5)', () => {
  it('four independent 1s, four lines cover every 1, maximum matching 4', () => {
    expect(matchOnes()).toHaveLength(10)
    for (const [i, j] of MATCH_CIRCLED) expect(matchOnes().some((c) => c[0] === i && c[1] === j)).toBe(true)
    expect(isIndependent(MATCH_CIRCLED)).toBe(true)
    expect(coversAll(MATCH_COVER_ROWS, MATCH_COVER_COLS)).toBe(true)
    expect(MATCH_COVER_ROWS.length + MATCH_COVER_COLS.length).toBe(4)
    expect(maxMatching()).toBe(4)
    expect(coversAll([3], [0, 1])).toBe(false)
  })
})

describe('UC07 ch9 cuts (i9-2)', () => {
  it('capacities of all 16 cuts match the reference table; net flow is 10 for every cut', () => {
    const cuts = allCuts()
    expect(cuts).toHaveLength(16)
    for (const inS of cuts) {
      const f = cutFacts(inS)
      expect(f.capacity).toBe(CUT_REFERENCE[cutKey(inS)])
      expect(f.net).toBe(10)
      expect(f.capacity).toBeGreaterThanOrEqual(10)
    }
  })
  it('only S = {s, a, b, d} reaches 10', () => {
    const tight = allCuts().filter((s) => cutFacts(s).gap === 0).map(cutKey)
    expect(tight).toEqual(['abd'])
    const f = cutFacts(['a', 'b', 'd'])
    expect(f.forward.map((a) => `${a.from}${a.to}`)).toEqual(['ac', 'dt'])
    expect(f.backward.map((a) => `${a.from}${a.to}`)).toEqual(['cd'])
    expect(f.forwardFlow).toBe(10)
    expect(f.backwardFlow).toBe(0)
  })
  it('default S = {s}', () => {
    const f = cutFacts([])
    expect(f.S).toEqual(['s'])
    expect(f.capacity).toBe(12)
    expect(f.forwardFlow).toBe(10)
  })
})
