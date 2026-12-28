import { describe, expect, it } from 'vitest'
import { frText } from '../uc04/fraction'
import {
  F31_DELTA, applyPivot, chooseEntering, coefFr, cycleTableau, f31Value, pPoint, pStatus, pStatusText, pTableau, pointNum, ratioTest, repeatedBasisIndex, runToEnd, zValue,
  type PivotRecord, type Rule, type Tableau,
} from '../uc07/math-ch03'

const P = (c1: number, c2: number) => pTableau(coefFr(c1), coefFr(c2))
const path = (t: Tableau, rule: Rule) => runToEnd(t, rule).steps.map((s) => ({ pt: pointNum(s.tableau), z: frText(zValue(s.tableau)), rec: s.rec }))
const pairs = (recs: (PivotRecord | undefined)[]) => recs.filter(Boolean).map((r) => `${r!.enterName}/${r!.leaveName}`)

describe('UC07 ch3 — i3-1 simplex on (P)', () => {
  it('largest coefficient: y/s4, x/s1, s4/s2; z = 0, 12, 16, 17', () => {
    const p = path(P(2, 3), 'largest')
    expect(pairs(p.map((s) => s.rec))).toEqual(['y/s4', 'x/s1', 's4/s2'])
    expect(p.map((s) => s.pt)).toEqual([[0, 0], [0, 4], [2, 4], [4, 3]])
    expect(p.map((s) => s.z)).toEqual(['0', '12', '16', '17'])
  })
  it('final z-row (0, 0, −7/5, −1/5, 0, 0 | −17)', () => {
    const { final } = runToEnd(P(2, 3), 'largest')
    expect(final.T[0].map(frText)).toEqual(['0', '0', '−7/5', '−1/5', '0', '0', '−17'])
  })
  it('smallest index: x/s2, y/s1; z = 0, 10, 17', () => {
    const p = path(P(2, 3), 'smallest')
    expect(pairs(p.map((s) => s.rec))).toEqual(['x/s2', 'y/s1'])
    expect(p.map((s) => s.pt)).toEqual([[0, 0], [5, 0], [4, 3]])
    expect(p.map((s) => s.z)).toEqual(['0', '10', '17'])
  })
  it('c = (1, 2) stops at (2, 4), z = 10, with s4 reduced cost 0 and alternative corner (4, 3)', () => {
    const { final } = runToEnd(P(1, 2), 'largest')
    expect(pointNum(final)).toEqual([2, 4])
    expect(frText(zValue(final))).toBe('10')
    expect(frText(final.T[0][5])).toBe('0')
    const s = pStatus(final, 2, coefFr(1), coefFr(2))
    expect(pStatusText(s)).toContain('alternative optimal corner at (4, 3)')
  })
  it('first ratio test: y enters, ratios 5, 15, 8, 4, s4 leaves, Δ = 4', () => {
    const rt = ratioTest(P(2, 3), 1)
    expect(rt.rows.map((r) => frText(r.ratio))).toEqual(['5', '15', '8', '4'])
    expect(rt.leaving?.basicName).toBe('s4')
    expect(frText(rt.delta!)).toBe('4')
    expect(F31_DELTA).toBe(4)
    expect([0, 1, 2, 3].map((i) => f31Value(i, 4))).toEqual([2, 11, 4, 0])
  })
  it('edge cases: nonpositive objective, zero objective, half-integers exact', () => {
    expect(pStatusText(pStatus(P(-1, -2), 0, coefFr(-1), coefFr(-2)))).toBe('Optimal at the start: every reduced cost is ≤ 0')
    expect(pStatusText(pStatus(P(0, 0), 0, coefFr(0), coefFr(0)))).toBe('Every feasible point is optimal (z is constant 0)')
    const { final } = runToEnd(P(0.5, 0.5), 'largest')
    expect(frText(zValue(final))).toBe('7/2')
    expect(chooseEntering(P(-1, -2), 'largest')).toBeNull()
  })
  it('ratio ties are listed and the smallest subscript leaves', () => {
    const rt = ratioTest(cycleTableau(), 0)
    expect(rt.tied.map((r) => r.basicName)).toEqual(['x5', 'x6'])
    expect(rt.leaving?.basicName).toBe('x5')
    expect(pPoint(P(2, 3)).map(frText)).toEqual(['0', '0'])
  })
})

describe('UC07 ch3 — i3-2 cycling and Bland', () => {
  function run(rule: Rule, n: number) {
    let t = cycleTableau()
    const recs: PivotRecord[] = []
    const zs = [frText(zValue(t))]
    const bases = [t.basis.slice()]
    for (let k = 1; k <= n; k++) {
      const e = chooseEntering(t, rule)
      if (e === null) break
      const r = applyPivot(t, e, k)!
      t = r.next
      recs.push(r.rec)
      zs.push(frText(r.rec.z))
      bases.push(t.basis.slice())
    }
    return { t, recs, zs, bases }
  }
  it('rule A: six degenerate pivots and back to the start', () => {
    const r = run('largest', 6)
    expect(r.recs.map((x) => `${x.enterName}/${x.leaveName}`)).toEqual(['x1/x5', 'x2/x6', 'x3/x1', 'x4/x2', 'x5/x3', 'x6/x4'])
    expect(r.recs.every((x) => x.delta.n === 0n)).toBe(true)
    expect(r.zs).toEqual(['3', '3', '3', '3', '3', '3', '3'])
    expect(repeatedBasisIndex(r.bases)).toBe(0)
    const s = cycleTableau()
    expect(r.t.T.map((row) => row.map(frText))).toEqual(s.T.map((row) => row.map(frText)))
  })
  it('rule B (Bland): same first four, then x1/x7 (Δ = 2/5, z = 16/5) and x5/x4 (Δ = 3/4, z = 17/4)', () => {
    const r = run('bland', 20)
    expect(r.recs.map((x) => `${x.enterName}/${x.leaveName}`)).toEqual(['x1/x5', 'x2/x6', 'x3/x1', 'x4/x2', 'x1/x7', 'x5/x4'])
    expect(r.recs.slice(4).map((x) => frText(x.delta))).toEqual(['2/5', '3/4'])
    expect(r.zs.slice(5)).toEqual(['16/5', '17/4'])
  })
})
