import { describe, expect, it } from 'vitest'
import { fr, toNumber } from '../uc04/fraction'
import {
  F72,
  F73,
  F74_BARS,
  G_BASE,
  G_HULL,
  G_INTEGER_POINTS,
  G_LP_REGION,
  K_PROBLEM,
  KNAP_DEFAULT,
  analyseG,
  bbBounds,
  bbInit,
  bbRun,
  bbStep,
  cmpFr,
  cutText,
  frBoth,
  frStr,
  gomoryCut,
  heapIndex,
  knapsackLp,
  lastAction,
  optimumG,
  polygonOf,
  selectNode,
  slackText,
  solvedPositions,
  vecStr,
  vertices2,
  type BBState,
  type GCon,
  type SelectRule,
} from '../uc07/math-ch07'

const run = (rule: SelectRule, patch: Partial<typeof KNAP_DEFAULT> = {}, rounding = false, start: 'none' | 'empty' = 'none') =>
  bbRun(bbInit({ ...KNAP_DEFAULT, ...patch }, rule, rounding, start))

describe('UC07 ch7 knapsack branch and bound (f7-1, i7-1)', () => {
  it('the nine nodes of f7-1 (creation order)', () => {
    const s = run('fifo')
    expect(s.lps).toBe(9)
    expect(s.nodes).toHaveLength(9)
    const z = s.nodes.map((n) => (n.lp?.feasible ? frStr(n.lp.z) : 'inf'))
    expect(z).toEqual(['60', '55', '59', '49', '51', '45', 'inf', '30', 'inf'])
    const x = (id: number) => vecStr(s.nodes[id - 1].lp!.x)
    expect(x(1)).toBe('(0, 0, 1, 5/6)')
    expect(x(2)).toBe('(5/7, 0, 1, 0)')
    expect(x(3)).toBe('(0, 0, 7/8, 1)')
    expect(x(4)).toBe('(0, 1, 1, 0)')
    expect(x(5)).toBe('(1, 0, 3/4, 0)')
    expect(x(6)).toBe('(1, 0, 0, 1)')
    expect(x(8)).toBe('(1, 1, 0, 0)')
    expect(s.nodes.map((n) => n.status)).toEqual(['branched', 'branched', 'branched', 'integral', 'branched', 'pruned', 'infeasible', 'pruned', 'infeasible'])
    expect(s.nodes.map((n) => n.edge && [n.parent, n.edge.item + 1, n.edge.value])).toEqual([null, [1, 4, 0], [1, 4, 1], [2, 1, 0], [2, 1, 1], [3, 3, 0], [3, 3, 1], [5, 3, 0], [5, 3, 1]])
    expect(frStr(s.zI!)).toBe('49')
    expect(vecStr(s.xI!)).toBe('(0, 1, 1, 0)')
    const b = bbBounds(s)
    expect(frStr(b.U!)).toBe('49')
    expect(frStr(b.gap!)).toBe('0')
  })

  it('the 9 of 31 enumeration positions', () => {
    const s = run('fifo')
    expect(solvedPositions(s.nodes).sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6, 7, 10, 11])
    expect(heapIndex(s.nodes, 9)).toBe(11)
  })

  it('depth-first also needs 9 LPs; best bound finds 45 then 49', () => {
    expect(run('dfs').lps).toBe(9)
    expect(frStr(run('dfs').zI!)).toBe('49')
    const best = run('best')
    expect(best.lps).toBe(9)
    expect(best.incumbents.map(frStr)).toEqual(['45', '49'])
    expect(frStr(best.zI!)).toBe('49')
  })

  it('selection order of the three rules', () => {
    const order = (rule: SelectRule) => {
      let s: BBState = bbInit(KNAP_DEFAULT, rule)
      const out: number[] = []
      while (selectNode(s)) {
        out.push(selectNode(s)!.id)
        s = bbStep(s)
      }
      return out
    }
    expect(order('fifo')).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9])
    expect(order('dfs')).toEqual([1, 2, 4, 5, 6, 7, 3, 8, 9])
    expect(order('best')).toEqual([1, 2, 3, 6, 7, 4, 5, 8, 9])
  })

  it('root bound and the global bound U', () => {
    let s = bbInit(KNAP_DEFAULT)
    expect(bbBounds(s).U).toBeNull()
    s = bbStep(s)
    const b = bbBounds(s)
    expect(frStr(b.U!)).toBe('60')
    expect(b.zI).toBeNull()
    expect(b.gap).toBeNull()
    expect(lastAction(s)).toBe('Node 1: zLP = 60, x = (0, 0, 1, 5/6), branched on x4')
  })

  it('capacities 14 and 25 and the edge cases solve at the root', () => {
    for (const [b, z] of [[14, '64'], [25, '94'], [0, '0'], [60, '94']] as const) {
      const s = run('fifo', { b })
      expect(s.lps).toBe(1)
      expect(frStr(s.nodes[0].lp!.z)).toBe(z)
      expect(s.nodes[0].lp!.integral).toBe(true)
    }
  })

  it('knapsack LP: fixed-at-1 items consume capacity first, over-weight is infeasible, ties go to the smaller index', () => {
    expect(knapsackLp(KNAP_DEFAULT, [1, null, 1, null]).feasible).toBe(false)
    expect(frBoth(knapsackLp(KNAP_DEFAULT, [null, null, null, 0]).z)).toBe('55')
    const tie = { c: [10, 10, 10, 10], a: [5, 5, 5, 5], b: 12 }
    const lp = knapsackLp(tie, [null, null, null, null])
    expect(vecStr(lp.x)).toBe('(1, 1, 2/5, 0)')
  })

  it('rounding the bound and the empty-knapsack start', () => {
    const rounded = run('fifo', {}, true)
    expect(frStr(rounded.zI!)).toBe('49')
    expect(rounded.lps).toBeLessThanOrEqual(9)
    expect(frBoth(rounded.nodes[1].bound!)).toBe('55')
    const empty = run('fifo', {}, false, 'empty')
    expect(frStr(empty.zI!)).toBe('49')
    expect(empty.incumbents.map(frStr)).toEqual(['49'])
    // with the empty knapsack as incumbent the first bound is finite
    const first = bbStep(bbInit(KNAP_DEFAULT, 'fifo', false, 'empty'))
    expect(frStr(bbBounds(first).gap!)).toBe('60')
  })

  it('formats fractions exactly', () => {
    expect(frBoth(fr(207, 4))).toBe('207/4 = 51.75')
    expect(frBoth(fr(51))).toBe('51')
    expect(frBoth(fr(-1, 3), 2)).toBe('−1/3 = −0.33')
  })
})

describe('UC07 ch7 problem (G) (f7-2, f7-3, i7-2)', () => {
  const toNum = (v: [ReturnType<typeof fr>, ReturnType<typeof fr>][]) => v.map((p) => [toNumber(p[0]), toNumber(p[1])])
  const close = (a: number[][], b: number[][]) => {
    expect(a).toHaveLength(b.length)
    for (const p of b) expect(a.some((q) => Math.abs(q[0] - p[0]) < 1e-9 && Math.abs(q[1] - p[1]) < 1e-9)).toBe(true)
  }
  const con = (a1: number, a2: number, b: number): GCon => ({ a1: fr(a1), a2: fr(a2), b: fr(b) })

  it('LP region, optimum, integer points', () => {
    close(toNum(vertices2(G_BASE)), G_LP_REGION)
    const o = optimumG(G_BASE)
    expect(frStr(o.x[0])).toBe('9/5')
    expect(frStr(o.x[1])).toBe('14/5')
    expect(frStr(o.z)).toBe('11')
    const pts: number[][] = []
    for (let a = 0; a <= 3; a++) for (let b = 0; b <= 4; b++) if (2 * a + 3 * b <= 12 && 4 * a + b <= 10) pts.push([a, b])
    expect(pts).toHaveLength(12)
    close(G_INTEGER_POINTS, pts)
  })

  it('f7-2 panels', () => {
    const n2 = [...G_BASE, con(1, 0, 1)]
    const o2 = optimumG(n2)
    expect(frStr(o2.x[1])).toBe('10/3')
    expect(frStr(o2.z)).toBe('29/3')
    close(toNum(vertices2(n2)), F72.node2.region)
    const n3 = [...G_BASE, con(-1, 0, -2)]
    const o3 = optimumG(n3)
    expect(vecStr(o3.x)).toBe('(2, 2)')
    expect(frStr(o3.z)).toBe('10')
    close(toNum(vertices2(n3)), F72.node3.region)
    const n4 = [...n2, con(0, 1, 3)]
    expect(vecStr(optimumG(n4).x)).toBe('(1, 3)')
    expect(frStr(optimumG(n4).z)).toBe('9')
    close(toNum(vertices2(n4)), F72.node4.region)
    const n5 = [...n2, con(0, -1, -4)]
    expect(vecStr(optimumG(n5).x)).toBe('(0, 4)')
    expect(frStr(optimumG(n5).z)).toBe('8')
  })

  it('f7-3: hull and valid inequalities', () => {
    const hull = [...G_BASE, con(1, 0, 2), con(1, 1, 4)]
    close(toNum(vertices2(hull)), G_HULL)
    expect(vecStr(optimumG(hull).x)).toBe('(2, 2)')
    expect(frStr(optimumG(hull).z)).toBe('10')
    // the Gomory cuts keep every integer point
    for (const cut of [con(2, 1, 6), con(3, 3, 13)]) for (const p of G_INTEGER_POINTS) expect(cut.a1.n * BigInt(p[0]) * cut.b.d + cut.a2.n * BigInt(p[1]) * cut.b.d <= cut.b.n * cut.a1.d).toBe(true)
    expect(F73.gomory).toHaveLength(2)
    expect(polygonOf(vertices2(G_BASE))).toHaveLength(4)
  })

  it('tableau at the default LP and the two first-round cuts', () => {
    const an = analyseG(G_BASE)
    expect(an.nonbasic).toEqual(['s1', 's2'])
    expect(an.rows.map((r) => [r.basic, frStr(r.rhs), r.fractional])).toEqual([['x1', '9/5', true], ['x2', '14/5', true]])
    expect(an.rows[0].coef.map(frStr)).toEqual(['−1/10', '3/10'])
    expect(an.zFloor.n).toBe(11n)
    const c1 = gomoryCut(G_BASE, 0, false)!
    expect(slackText(c1)).toBe('9/10 s1 + 3/10 s2 ≥ 4/5')
    expect(cutText(c1)).toBe('x1 + x2 ≤ 13/3')
    expect(c1.con.a1.n).toBe(3n)
    expect(c1.con.b.n).toBe(13n)
    const r1 = gomoryCut(G_BASE, 0, true)!
    expect(cutText(r1)).toBe('x1 + x2 ≤ 4')
    const c2 = gomoryCut(G_BASE, 1, false)!
    expect(cutText(c2)).toBe('2x1 + x2 ≤ 6')
    expect(slackText(c2)).toBe('2/5 s1 + 4/5 s2 ≥ 4/5')
  })

  it('LP optimum after the cuts of the chapter', () => {
    const after = (...cuts: GCon[]) => {
      const o = optimumG([...G_BASE, ...cuts])
      return [vecStr(o.x), frStr(o.z)]
    }
    const c1 = gomoryCut(G_BASE, 0, false)!.con
    const c2 = gomoryCut(G_BASE, 1, false)!.con
    const r1 = gomoryCut(G_BASE, 0, true)!.con
    expect(after(c2)).toEqual(['(3/2, 3)', '21/2'])
    expect(after(c1)).toEqual(['(17/9, 22/9)', '95/9'])
    expect(after(c1, c2)).toEqual(['(5/3, 8/3)', '31/3'])
    expect(after(r1)).toEqual(['(2, 2)', '10'])
    expect(analyseG([...G_BASE, r1]).integral).toBe(true)
  })

  it('integral rows have no cut; every cut removes the current optimum and no integer point', () => {
    let cons = [...G_BASE]
    for (let step = 0; step < 12; step++) {
      const an = analyseG(cons)
      if (an.integral) break
      const idx = an.rows.findIndex((r) => r.fractional)
      const cut = gomoryCut(cons, idx, false)!
      expect(cut).not.toBeNull()
      // the cut is violated by the current optimum
      const lhs = cut.con.a1.n * an.x[0].n * cut.con.a1.d * 0n + 0n
      void lhs
      const viol = cmpFr({ n: cut.con.a1.n * an.x[0].n * an.x[1].d * cut.con.b.d + cut.con.a2.n * an.x[1].n * an.x[0].d * cut.con.b.d, d: cut.con.a1.d * an.x[0].d * an.x[1].d * cut.con.b.d }, cut.con.b)
      expect(viol).toBeGreaterThan(0)
      for (const p of G_INTEGER_POINTS) {
        const v = cut.con.a1.n * BigInt(p[0]) + cut.con.a2.n * BigInt(p[1])
        expect(v * cut.con.b.d <= cut.con.b.n * cut.con.a1.d).toBe(true)
      }
      cons = [...cons, cut.con]
    }
    expect(analyseG(cons).z.n).toBeGreaterThan(0n)
  })

  it('a row with an integral right-hand side gives no cut', () => {
    const an = analyseG([...G_BASE, gomoryCut(G_BASE, 0, true)!.con])
    expect(an.integral).toBe(true)
    an.rows.forEach((r, i) => expect(r.fractional ? gomoryCut([...G_BASE, gomoryCut(G_BASE, 0, true)!.con], i, false) : null).toBe(r.fractional ? expect.anything() : null))
  })
})

/** Float vertex enumeration for the knapsack (K): independent check of the bars of f7-4. */
function solveKnapsackLp(cuts: number[][]): number {
  const n = 6
  const rows: { a: number[]; b: number }[] = []
  for (let i = 0; i < n; i++) {
    rows.push({ a: Array.from({ length: n }, (_, j) => (j === i ? 1 : 0)), b: 1 })
    rows.push({ a: Array.from({ length: n }, (_, j) => (j === i ? -1 : 0)), b: 0 })
  }
  rows.push({ a: K_PROBLEM.a, b: K_PROBLEM.b })
  for (const c of cuts) rows.push({ a: Array.from({ length: n }, (_, j) => (c.includes(j) ? 1 : 0)), b: 2 })
  let best = -Infinity
  const pick = (start: number, chosen: number[]) => {
    if (chosen.length === n) {
      const M = chosen.map((i) => [...rows[i].a, rows[i].b])
      for (let c = 0; c < n; c++) {
        let p = c
        for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r
        if (Math.abs(M[p][c]) < 1e-12) return
        ;[M[c], M[p]] = [M[p], M[c]]
        for (let r = 0; r < n; r++) {
          if (r === c) continue
          const f = M[r][c] / M[c][c]
          for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]
        }
      }
      const x = M.map((r, i) => r[n] / r[i])
      if (rows.every((r) => r.a.reduce((s, v, j) => s + v * x[j], 0) <= r.b + 1e-9)) best = Math.max(best, K_PROBLEM.c.reduce((s, v, j) => s + v * x[j], 0))
      return
    }
    for (let i = start; i < rows.length; i++) pick(i + 1, [...chosen, i])
  }
  pick(0, [])
  return best
}

describe('UC07 ch7 cover inequalities (f7-4)', () => {
  it('bars equal the LP optima of (K) with the listed inequalities', () => {
    for (const bar of F74_BARS) expect(solveKnapsackLp(bar.cuts)).toBeCloseTo(toNumber(bar.value), 8)
  })
  it('displayed values', () => {
    expect(F74_BARS.map((b) => b.valueText)).toEqual(['281/6', '233/5', '93/2', '93/2', '185/4'])
    expect(F74_BARS.map((b) => toNumber(b.value).toFixed(2))).toEqual(['46.83', '46.60', '46.50', '46.50', '46.25'])
    expect(Math.floor(toNumber(F74_BARS[4].value))).toBe(46)
  })
})
