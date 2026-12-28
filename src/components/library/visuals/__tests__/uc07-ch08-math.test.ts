import { describe, expect, it } from 'vitest'
import {
  F81_ARCS,
  F81_CYCLE,
  F81_NODES,
  F81_PATH,
  F81_TREE_ARCS,
  F81_TREE_ROOT,
  F81_WALK,
  KONIG_BRIDGES,
  KONIG_REPAIR,
  KONIG_WALK,
  MEM_DEFAULT,
  NET_A_ARCS,
  NET_A_LENGTHS,
  adjacencyLists,
  degrees,
  dijkstraStates,
  hasRepeatedNode,
  isEulerianWalk,
  isOutTree,
  lengthMatrix,
  memoryFacts,
  oddNodes,
  pathTo,
  predArcs,
  repeatedNodes,
  sequenceArcs,
  treeLength,
  withCommas,
} from '../uc07/math-ch08'

const INF = null

describe('UC07 ch8 network vocabulary (f8-1)', () => {
  it('path, cycle, walk and out-tree', () => {
    expect(sequenceArcs(F81_PATH)).toHaveLength(4)
    expect(hasRepeatedNode(F81_PATH)).toBe(false)
    expect(sequenceArcs(F81_CYCLE)).toHaveLength(3)
    expect(F81_CYCLE[0]).toBe(F81_CYCLE[F81_CYCLE.length - 1])
    expect(sequenceArcs(F81_WALK)).toHaveLength(5)
    expect(repeatedNodes(F81_WALK)).toEqual([3])
    expect(isOutTree(F81_TREE_ROOT, F81_NODES.map((n) => n.id), F81_TREE_ARCS)).toBe(true)
    for (const [a, b] of F81_TREE_ARCS) expect(F81_ARCS.some((x) => x[0] === a && x[1] === b)).toBe(true)
  })
  it('rejects a step that is not an arc', () => {
    expect(() => sequenceArcs([1, 3])).toThrow()
  })
})

describe('UC07 ch8 representations (f8-2)', () => {
  it('matrix rows and counts', () => {
    const M = lengthMatrix(NET_A_ARCS)
    expect(M[0]).toEqual([null, 6, 2, 5, null, null, null])
    expect(M[1]).toEqual([null, null, null, null, 2, null, null])
    expect(M[2]).toEqual([null, 3, null, 2, null, null, null])
    expect(M[3]).toEqual([null, null, null, null, 6, 3, null])
    expect(M[4]).toEqual([null, null, null, null, null, null, 4])
    expect(M[5]).toEqual([null, null, null, null, null, null, 1])
    expect(M[6].every((v) => v === null)).toBe(true)
    expect(M.flat()).toHaveLength(49)
    expect(M.flat().filter((v) => v !== null)).toHaveLength(10)
    expect(M[2][3]).toBe(2)
  })
  it('adjacency lists', () => {
    expect(adjacencyLists(NET_A_ARCS)).toEqual(['1: (1,2)6, (1,3)2, (1,4)5', '2: (2,5)2', '3: (3,2)3, (3,4)2', '4: (4,5)6, (4,6)3', '5: (5,7)4', '6: (6,7)1', '7: none'])
  })
})

describe('UC07 ch8 Königsberg (f8-3)', () => {
  it('degrees and odd nodes', () => {
    expect(degrees(KONIG_BRIDGES)).toEqual({ A: 3, B: 5, C: 3, D: 3 })
    expect(oddNodes(KONIG_BRIDGES)).toHaveLength(4)
    const all = [...KONIG_BRIDGES, ...KONIG_REPAIR]
    expect(degrees(all)).toEqual({ A: 4, B: 6, C: 4, D: 4 })
    expect(oddNodes(all)).toHaveLength(0)
    expect(Object.values(degrees(KONIG_BRIDGES)).reduce((a, b) => a + b, 0)).toBe(14)
    expect(Object.values(degrees(all)).reduce((a, b) => a + b, 0)).toBe(18)
  })
  it('the written walk is a closed Eulerian walk of the repaired network only', () => {
    const all = [...KONIG_BRIDGES, ...KONIG_REPAIR]
    expect(isEulerianWalk(KONIG_WALK, all)).toBe(true)
    expect(isEulerianWalk(KONIG_WALK, KONIG_BRIDGES)).toBe(false)
    expect(KONIG_WALK.filter((v) => typeof v === 'number')).toEqual([1, 5, 6, 4, 8, 3, 7, 9, 2])
  })
})

describe('UC07 ch8 Dijkstra (f8-4, i8-1)', () => {
  const states = dijkstraStates(NET_A_LENGTHS)
  const dTxt = (d: (number | null)[]) => d.map((v) => (v === INF ? 'inf' : v)).join(',')
  const permSet = (s: (typeof states)[number]) => s.perm.map((p, i) => (p ? i + 1 : 0)).filter(Boolean)

  it('seven iterations, snapshots 1, 2, 4 and the end', () => {
    expect(states).toHaveLength(8)
    expect(dTxt(states[0].d)).toBe('0,inf,inf,inf,inf,inf,inf')
    expect(states[0].list).toEqual([1])
    expect(permSet(states[1])).toEqual([1])
    expect(dTxt(states[1].d)).toBe('0,6,2,5,inf,inf,inf')
    expect(predArcs(states[1].pred).map((i) => NET_A_ARCS[i].slice(0, 2).join('-'))).toEqual(['1-2', '1-3', '1-4'])
    expect(permSet(states[2])).toEqual([1, 3])
    expect(dTxt(states[2].d)).toBe('0,5,2,4,inf,inf,inf')
    expect(predArcs(states[2].pred).map((i) => NET_A_ARCS[i].slice(0, 2).join('-')).sort()).toEqual(['1-3', '3-2', '3-4'])
    expect(permSet(states[4])).toEqual([1, 2, 3, 4])
    expect(dTxt(states[4].d)).toBe('0,5,2,4,7,7,inf')
    expect(dTxt(states[7].d)).toBe('0,5,2,4,7,7,8')
    expect(states[7].pred).toEqual([null, 3, 1, 3, 2, 4, 6])
    expect(states[7].list).toEqual([])
  })
  it('order of selection and tree length', () => {
    expect(states.slice(1).map((s) => s.selected)).toEqual([1, 3, 4, 2, 5, 6, 7])
    expect(treeLength(states[7].pred, NET_A_LENGTHS)).toBe(13)
    expect(pathTo(states[7].pred, states[7].d, 7)).toEqual([1, 3, 4, 6, 7])
  })
  it('the tie of nodes 5 and 6 at label 7', () => {
    expect(states[5].tie).toEqual({ a: 5, b: 6, label: 7 })
    expect(states[2].tie).toBeNull()
  })
  it('a shorter first arc changes the labels (arc (1,2) = 1)', () => {
    const l = NET_A_LENGTHS.slice()
    l[0] = 1
    const s = dijkstraStates(l)
    const last = s[s.length - 1]
    expect(dTxt(last.d)).toBe('0,1,2,4,3,7,7')
    expect(pathTo(last.pred, last.d, 7)).toEqual([1, 2, 5, 7])
    expect(last.d[6]).toBe(7)
  })
  it('an unreachable node keeps an infinite label and fewer iterations run', () => {
    // remove the only way into node 7: make no change to lengths but test a custom arc list
    const arcs = NET_A_ARCS.filter((a) => a[1] !== 7)
    const s = dijkstraStates(arcs.map((a) => a[2]), arcs)
    const last = s[s.length - 1]
    expect(last.d[6]).toBeNull()
    expect(pathTo(last.pred, last.d, 7)).toBeNull()
    expect(s).toHaveLength(7)
  })
  it('negative lengths: a permanent label that would drop is flagged and not changed', () => {
    const l = NET_A_LENGTHS.slice()
    l[3] = -5 // (3,2) = -5: 2 is permanent... order: 1, 3 first, so 3 reaches 2 while still temporary
    const s = dijkstraStates(l)
    expect(s.some((x) => x.violation)).toBe(false)
    // (4,1) style violation: arc (6,7) = -20 would not matter; build a violation with (3,2) = 3 and (1,2) = 1 reversed order
    const m = NET_A_LENGTHS.slice()
    m[2] = 1 // (1,4) = 1: node 4 permanent early (label 1) ...
    m[4] = -9 // (3,4) = -9: node 3 settles later with d(3)=2, candidate for the permanent node 4 is -7 < 1
    const t = dijkstraStates(m)
    const bad = t.find((x) => x.violation)!
    expect(bad).toBeDefined()
    expect(bad.scans.some((sc) => sc.violation && sc.to === 4)).toBe(true)
    expect(bad.d[3]).toBe(1)
  })
})

describe('UC07 ch8 memory (i8-2)', () => {
  it('lecture example', () => {
    const f = memoryFacts(MEM_DEFAULT.n, MEM_DEFAULT.m)
    expect(withCommas(f.matrix)).toBe('100,000,000')
    expect(f.list).toBe(80000)
    expect(f.ratio.toFixed(1)).toBe('1250.0')
    expect(f.density.toFixed(2)).toBe('0.08')
    expect(f.tooFew || f.tooMany).toBe(false)
  })
  it('validity range', () => {
    expect(memoryFacts(10, 8).tooFew).toBe(true)
    expect(memoryFacts(10, 9).tooFew).toBe(false)
    expect(memoryFacts(10, 45).tooMany).toBe(false)
    expect(memoryFacts(10, 46).tooMany).toBe(true)
    expect(memoryFacts(10, 46).mMax).toBe(45)
    for (const [n, m] of [[10, 9], [100000, 5000000], [10, 46]]) {
      const f = memoryFacts(n, m)
      expect(Number.isFinite(f.ratio) && Number.isFinite(f.density)).toBe(true)
    }
  })
})
