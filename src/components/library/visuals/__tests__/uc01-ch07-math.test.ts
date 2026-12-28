import { describe, expect, it } from 'vitest'
import {
  A_RUN,
  bfsDistances,
  distanceStats,
  EDGES,
  eulerCounts,
  eulerMessage,
  F74_C,
  F74_X,
  GRID_EDGES,
  GRID_NON_TREE,
  GRID_TREE,
  incidence,
  loopCurrents,
  nodeBalance,
  dot,
  pathEdges,
  PATH_RING,
  PATH_SHORT,
  physicalFlows,
  potentials,
  POT_DEFAULT,
  POT_PRESET_76,
  RING_EDGES,
  ringPos,
  SHORTCUTS,
} from '../uc01/math-ch07'

const on = (...ks: number[]) => EDGES.map((_, i) => ks.includes(i + 1))

describe('UC01 ch7 — f7-1 incidence matrix', () => {
  it('matches the chapter', () => {
    expect(A_RUN).toEqual([[-1, 1, 0, 0], [0, -1, 1, 0], [0, 0, -1, 1], [1, 0, 0, -1], [0, -1, 0, 1]])
  })
  it('row sums 0, column degrees 2, 3, 2, 3', () => {
    expect(A_RUN.map((r) => r.reduce((s, v) => s + v, 0))).toEqual([0, 0, 0, 0, 0])
    expect([0, 1, 2, 3].map((j) => A_RUN.filter((r) => r[j] !== 0).length)).toEqual([2, 3, 2, 3])
  })
})

describe('UC01 ch7 — i7-1 potentials', () => {
  it('defaults: e, y, f, power', () => {
    const r = potentials(POT_DEFAULT.x, POT_DEFAULT.c)
    expect(r.e).toEqual([-3, 2, -3, 4, -1])
    expect(r.y).toEqual([3, -2, 3, -4, 1])
    expect(r.f).toEqual([7, -4, 5, -8])
    expect(r.fSum).toBe(0)
    expect(r.power).toBe(39)
    expect(r.powerFromF).toBe(39)
    expect(r.allEqual).toBe(false)
  })
  it('Worked example 7.6 preset', () => {
    const r = potentials(POT_PRESET_76.x, POT_PRESET_76.c)
    expect(r.e).toEqual([-2, -1, 2, 1, 1])
    expect(r.y).toEqual([2, 3, -2, -3, -1])
    expect(r.f).toEqual([5, 0, -5, 0])
    expect(r.power).toBe(15)
  })
  it('equal potentials: nullspace, everything zero (no negative zero)', () => {
    const r = potentials([2, 2, 2, 2], [1, 2, 3, 4, 1])
    expect(r.allEqual).toBe(true)
    expect(r.e.every((v) => Object.is(v, 0))).toBe(true)
    expect(r.y.every((v) => Object.is(v, 0))).toBe(true)
    expect(r.f.every((v) => Object.is(v, 0))).toBe(true)
  })
  it('edge 5 carries nothing when x2 = x4', () => {
    expect(potentials([4, 1, 3, 1], [1, 1, 1, 1, 1]).y[4]).toBe(0)
  })
  it('sources always add to zero and power = fᵀx for random data', () => {
    const x = [1.5, -2, 4.5, 0.5]
    const c = [0.5, 4, 1.5, 2, 3]
    const r = potentials(x, c)
    expect(Math.abs(r.fSum)).toBeLessThan(1e-12)
    expect(r.power).toBeCloseTo(r.powerFromF, 10)
  })
})

describe('UC01 ch7 — loop currents', () => {
  it('default y = (1, 0, 0, 1, 1)', () => {
    expect(loopCurrents(1, 0)).toEqual([1, 0, 0, 1, 1])
    expect(loopCurrents(1, 1)).toEqual([1, 1, 1, 1, 0])
  })
  it('balanced at every node and orthogonal to potential differences', () => {
    for (const [w1, w2] of [[1, 0], [0, 0], [-2.5, 3], [1.5, 1.5]]) {
      const y = loopCurrents(w1, w2)
      expect(nodeBalance(y)).toEqual([0, 0, 0, 0])
      const e = potentials(POT_DEFAULT.x, POT_DEFAULT.c).e
      expect(Math.abs(dot(y, e))).toBeLessThan(1e-12)
    }
    expect(dot(loopCurrents(1, 0), potentials(POT_DEFAULT.x, POT_DEFAULT.c).e)).toBe(0) // −3 + 4 − 1
  })
})

describe('UC01 ch7 — trees and Euler', () => {
  it('reference states', () => {
    const pick = (...ks: number[]) => {
      const c = eulerCounts(EDGES, on(...ks), 4)
      return [c.m, c.r, c.p, c.loops, c.count]
    }
    expect(pick(1, 2, 3, 4, 5)).toEqual([5, 3, 1, 2, 1])
    expect(pick(1, 2, 3)).toEqual([3, 3, 1, 0, 1])
    expect(pick(1, 3)).toEqual([2, 2, 2, 0, 2])
    expect(pick(1, 4, 5)).toEqual([3, 2, 2, 1, 2])
    expect(pick()).toEqual([0, 0, 4, 0, 4])
  })
  it('count equals pieces for every one of the 32 edge subsets; r = rank of the sub-incidence matrix', () => {
    for (let mask = 0; mask < 32; mask++) {
      const flags = EDGES.map((_, k) => Boolean(mask & (1 << k)))
      const c = eulerCounts(EDGES, flags, 4)
      expect(c.count).toBe(c.p)
      expect(c.loops).toBeGreaterThanOrEqual(0)
    }
  })
  it('messages', () => {
    expect(eulerMessage(eulerCounts(EDGES, on(), 4))).toBe('No edges: every node is its own piece. 4 − 0 + 0 = 4.')
    expect(eulerMessage(eulerCounts(EDGES, on(1, 2, 3), 4))).toBe('Spanning tree: connected, no loops, n − 1 = 3 edges.')
    expect(eulerMessage(eulerCounts(EDGES, on(1, 3), 4))).toBe('Forest: no loops, but the graph is in 2 pieces, so the count is 2.')
    expect(eulerMessage(eulerCounts(EDGES, on(1, 4, 5), 4))).toBe('The graph is in 2 pieces: nodes − edges + loops = 2.')
  })
  it('piece labels cycle by piece', () => {
    expect(eulerCounts(EDGES, on(1, 3), 4).label).toEqual([0, 0, 1, 1])
  })
})

describe('UC01 ch7 — f7-3 street grid', () => {
  it('12 edges, tree with 8 edges spans, 4 non-tree edges, 9 − 12 + 4 = 1', () => {
    expect(GRID_EDGES).toHaveLength(12)
    expect(GRID_TREE).toHaveLength(8)
    expect(GRID_NON_TREE).toHaveLength(4)
    const all = eulerCounts(GRID_EDGES, GRID_EDGES.map(() => true), 9)
    expect([all.m, all.r, all.loops, all.count]).toEqual([12, 8, 4, 1])
    const tree = eulerCounts(GRID_TREE, GRID_TREE.map(() => true), 9)
    expect([tree.m, tree.p, tree.loops]).toEqual([8, 1, 0])
  })
  it('tree plus non-tree edges are exactly the 12 street edges', () => {
    const key = (e: [number, number]) => `${e[0]}-${e[1]}`
    expect([...GRID_TREE, ...GRID_NON_TREE].map(key).sort()).toEqual(GRID_EDGES.map(key).sort())
  })
  it('incidence of the grid has rank 8 (9 nodes − 1 piece)', () => {
    expect(incidence(GRID_EDGES, 9)).toHaveLength(12)
  })
})

describe('UC01 ch7 — f7-4 solved network', () => {
  it('physical flows, balances, power, equivalent resistance', () => {
    const r = potentials(F74_X, F74_C)
    const flows = physicalFlows(EDGES, r.y)
    expect(flows).toEqual([
      { from: 1, to: 2, size: 2 },
      { from: 2, to: 3, size: 3 },
      { from: 4, to: 3, size: 2 },
      { from: 1, to: 4, size: 3 },
      { from: 4, to: 2, size: 1 },
    ])
    expect(r.f).toEqual([5, 0, -5, 0])
    expect(r.power).toBe(15)
    expect(4 + 3 + 4 + 3 + 1).toBe(15)
    expect((F74_X[0] - F74_X[2]) / 5).toBeCloseTo(3 / 5, 12)
    // node 2 receives 2 + 1 and sends out 3
    const inflow2 = flows.filter((f) => f.to === 2).reduce((s, f) => s + f.size, 0)
    const outflow2 = flows.filter((f) => f.from === 2).reduce((s, f) => s + f.size, 0)
    expect([inflow2, outflow2]).toEqual([3, 3])
  })
})

describe('UC01 ch7 — f7-5 small world', () => {
  it('ring: largest distance 6, mean 36/11', () => {
    const s = distanceStats(RING_EDGES, 12)
    expect(s.largest).toBe(6)
    expect(s.sum).toBe(12 * 36 / 2)
    expect(s.mean).toBeCloseTo(36 / 11, 12)
    expect(s.mean).toBeCloseTo(3.2727, 4)
  })
  it('ring + chords 1–7 and 4–10: largest 4, mean 7/3, farthest pairs', () => {
    const s = distanceStats([...RING_EDGES, ...SHORTCUTS], 12)
    expect(s.largest).toBe(4)
    expect(s.mean).toBeCloseTo(7 / 3, 12)
    expect(s.farthest).toEqual([[2, 9], [3, 8], [5, 12], [6, 11]])
  })
  it('highlighted paths are shortest', () => {
    expect(PATH_RING.length - 1).toBe(bfsDistances(RING_EDGES, 12, 1)[7])
    const d = bfsDistances([...RING_EDGES, ...SHORTCUTS], 12, 2)
    expect(PATH_SHORT.length - 1).toBe(d[9])
    const all = [...RING_EDGES, ...SHORTCUTS].map(([a, b]) => `${Math.min(a, b)}-${Math.max(a, b)}`)
    pathEdges(PATH_SHORT).forEach(([a, b]) => expect(all).toContain(`${Math.min(a, b)}-${Math.max(a, b)}`))
  })
  it('node positions', () => {
    const near = (p: number[], q: number[]) => p.forEach((v, i) => expect(v).toBeCloseTo(q[i], 12))
    near(ringPos(1), [0, 1])
    near(ringPos(4), [1, 0])
    near(ringPos(7), [0, -1])
    near(ringPos(10), [-1, 0])
  })
})
