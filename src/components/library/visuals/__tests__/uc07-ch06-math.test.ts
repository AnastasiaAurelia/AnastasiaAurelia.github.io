import { describe, expect, it } from 'vitest'
import {
  FC, LOGIC_RULES, PIECES, allowedCorners, bigM, condA, condB, f61IntegerPoints, f61Value, fixedChargeRelaxation, forbiddenCorners, isKept, isTrue, lostText, pieceCost, piecePoints,
  sameM, wTests, F61_FORM1_FEASIBLE, F61_FORM2_FEASIBLE,
} from '../uc07/math-ch06'

const near = (a: number, b: number, d = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(d)
const ok = (M: [number, number, number]) => {
  const r = fixedChargeRelaxation(M)
  if (r.kind !== 'ok') throw new Error(r.reason)
  return r
}

describe('UC07 ch6 — f6-1 lecture example', () => {
  it('twelve integer points, best value 13 at (3, 1) only', () => {
    const pts = f61IntegerPoints()
    expect(pts).toHaveLength(12)
    const best = Math.max(...pts.map(([x, y]) => f61Value(x, y)))
    expect(best).toBe(13)
    expect(pts.filter(([x, y]) => f61Value(x, y) === best)).toEqual([[3, 1]])
  })
  it('formulation 2 has exactly the same integer points', () => {
    const f2: [number, number][] = []
    for (let x = 0; x <= 5; x++) for (let y = 0; y <= 4; y++) if (F61_FORM2_FEASIBLE(x, y)) f2.push([x, y])
    expect(f2).toEqual(f61IntegerPoints())
  })
  it('LP corner 14.4, rounded (5, 0) infeasible (25 > 24), truncated (4, 0) = 12, (0, 3) = 12', () => {
    near(f61Value(4.8, 0), 14.4)
    expect(F61_FORM1_FEASIBLE(5, 0)).toBe(false)
    expect(f61Value(4, 0)).toBe(12)
    expect(f61Value(0, 3)).toBe(12)
    expect(F61_FORM2_FEASIBLE(3, 1)).toBe(true)
  })
})

describe('UC07 ch6 — f6-2 logical rules', () => {
  const byId = (id: string) => LOGIC_RULES.find((r) => r.id === id)!
  const key = (c: [number, number][]) => c.map((p) => p.join('')).sort()
  it('allowed and forbidden corners', () => {
    expect(key(allowedCorners(byId('not-both')))).toEqual(['00', '01', '10'])
    expect(key(forbiddenCorners(byId('not-both')))).toEqual(['11'])
    expect(key(allowedCorners(byId('implies')))).toEqual(['00', '01', '11'])
    expect(key(forbiddenCorners(byId('implies')))).toEqual(['10'])
    expect(key(allowedCorners(byId('at-least-one')))).toEqual(['01', '10', '11'])
    expect(key(forbiddenCorners(byId('at-least-one')))).toEqual(['00'])
    expect(key(allowedCorners(byId('exactly-one')))).toEqual(['01', '10'])
    expect(key(forbiddenCorners(byId('exactly-one')))).toEqual(['00', '11'])
  })
})

describe('UC07 ch6 — f6-3 piecewise cost', () => {
  it('points of the three pieces', () => {
    expect(piecePoints(1)).toEqual([[0, 0], [1, 2], [2, 4], [3, 6]])
    expect(piecePoints(2)).toEqual([[4, 5], [5, 4], [6, 3], [7, 2]])
    expect(piecePoints(3)).toEqual([[8, 3], [9, 4]])
    expect(pieceCost(6)).toBe(3)
    expect(Number.isNaN(pieceCost(3.5))).toBe(true)
    expect(PIECES).toHaveLength(3)
  })
})

describe('UC07 ch6 — i6-1 big-M either-or', () => {
  it('box of 81 points; A holds at 16, B at 43, both only at (0, 6); A or B at 58', () => {
    let a = 0
    let b = 0
    const both: [number, number][] = []
    for (let x = 0; x <= 8; x++)
      for (let y = 0; y <= 8; y++) {
        if (condA(x, y)) a++
        if (condB(x, y)) b++
        if (condA(x, y) && condB(x, y)) both.push([x, y])
      }
    expect([a, b]).toEqual([16, 43])
    expect(both).toEqual([[0, 6]])
    expect(bigM(18, 12).total).toBe(58)
  })
  it('defaults 18 / 12: kept 58, lost 0, exact', () => {
    const r = bigM(18, 12)
    expect(r.kept).toBe(58)
    expect(r.lost).toEqual([])
    expect(r.exact).toBe(true)
  })
  it('M_A = 17 loses (8, 8); M_B = 11 loses (0, 0)', () => {
    expect(bigM(17, 12).kept).toBe(57)
    expect(bigM(17, 12).lost).toEqual([[8, 8]])
    expect(bigM(18, 11).kept).toBe(57)
    expect(bigM(18, 11).lost).toEqual([[0, 0]])
  })
  it('M_A = 10, M_B = 12 keeps 39; M_A = M_B = 5 keeps 14; M = 0, 0 keeps only (0, 6)', () => {
    expect(bigM(10, 12).kept).toBe(39)
    expect(bigM(5, 5).kept).toBe(14)
    const z = bigM(0, 0)
    expect(z.kept).toBe(1)
    expect(z.lost).toHaveLength(57)
    expect(isKept(0, 6, 0, 0)).toBe(true)
  })
  it('anything at or above the thresholds keeps all 58; points that are not true are never kept', () => {
    for (const [ma, mb] of [[18, 12], [40, 40], [25, 12], [18, 30]]) expect(bigM(ma, mb).kept).toBe(58)
    for (let x = 0; x <= 8; x++)
      for (let y = 0; y <= 8; y++) if (!isTrue(x, y)) for (const [ma, mb] of [[0, 0], [18, 12], [40, 40]]) expect(isKept(x, y, ma, mb)).toBe(false)
  })
  it('the point panel: (8, 8) with M_A = 17 fails both w values', () => {
    const [t0, t1] = wTests(8, 8, 17, 12)
    expect(t0.first).toBe(false) // 24 ≤ 6 + 17 = 23 fails
    expect(t1.second).toBe(true)
    expect(t1.first).toBe(false)
    expect(t0.ok || t1.ok).toBe(false)
  })
  it('lost-point text lists at most 10 points', () => {
    expect(lostText([[8, 8]])).toBe('(8, 8)')
    expect(lostText(bigM(0, 0).lost)).toMatch(/and 47 more$/)
  })
})

describe('UC07 ch6 — i6-2 fixed-charge relaxation', () => {
  it('tight M (20, 15, 15): bound 232.5 at x = (15, 7.5, 0), w = (0.75, 0.5, 0), gap 30.5', () => {
    const r = ok([20, 15, 15])
    near(r.bound, 232.5)
    near(r.x[0], 15)
    near(r.x[1], 7.5)
    near(r.x[2], 0)
    near(r.w[0], 0.75)
    near(r.w[1], 0.5)
    near(r.w[2], 0)
    near(r.gap, 30.5)
    near(r.effective[0], 10)
    near(r.effective[1], 11)
    near(r.effective[2], 35 / 3)
  })
  it('same M: 20 → 240, 30 → 253.333, 60 → 266.667, 100 → 272, 1000 → 279.2', () => {
    near(ok(sameM(20)).bound, 240)
    near(ok(sameM(30)).bound, 760 / 3)
    near(ok(sameM(60)).bound, 800 / 3)
    near(ok(sameM(100)).bound, 272)
    near(ok(sameM(1000)).bound, 279.2)
  })
  it('M = 1000: x = (0, 10, 10), w = (0, 0.01, 0.01), effective 11.960, 12.970, 14.950, gap 77.2', () => {
    const r = ok(sameM(1000))
    near(r.x[0], 0)
    near(r.x[1], 10)
    near(r.x[2], 10)
    near(r.w[1], 0.01)
    near(r.w[2], 0.01)
    expect(r.effective.map((v) => v.toFixed(3))).toEqual(['11.960', '12.970', '14.950'])
    near(r.gap, 77.2)
  })
  it('bound never falls below the integer optimum 202 and grows with M', () => {
    let prev = 0
    for (let M = 20; M <= 1000; M += 7) {
      const b = ok(sameM(M)).bound
      expect(b).toBeGreaterThanOrEqual(FC.integerOptimum)
      expect(b).toBeGreaterThanOrEqual(prev - 1e-9)
      prev = b
    }
  })
  it('integer optimum 202 at (14, 8, 0) is feasible and priced correctly', () => {
    const [x1, x2, x3] = FC.integerPlan
    expect(3 * x1 + 2 * x2 + 4 * x3).toBeLessThanOrEqual(60)
    expect(x1 + 2 * x2 + x3).toBeLessThanOrEqual(30)
    expect(12 * x1 + 13 * x2 + 15 * x3 - 40 - 30).toBe(202)
  })
  it('M below 20 is refused with a worded reason, never a number', () => {
    const r = fixedChargeRelaxation(sameM(19))
    expect(r.kind).toBe('invalid')
  })
})
