import { describe, expect, it } from 'vitest'
import { clipToWindow, combineUV, F42_B_IN, F42_B_OUT, f42Apply, f42Solution, F43_A, F43_B, F43_B_OFF, F43_P, F43_PERP_GAP, F43_Q, F43_SUM, F44_B, F44_SUM, F44_U, F44_W, inSet, isSubspace, matVec, nearest, onLine, secondDiffs, SETS, setDef, solveCoords, testClosure, type SetId } from '../uc01/math-ch04'

const run = (id: SetId) => {
  const D = setDef(id).defaults
  return testClosure(id, { m: D.m, k: D.k }, D.u, D.v, D.c, D.d)
}

describe('UC01 ch4 — i4-1 defaults (spec §Defaults per set)', () => {
  it('set 1: r = (1, 0.5) in S', () => {
    const r = run(1)
    expect(r.r).toEqual([1, 0.5])
    expect([r.uIn, r.vIn, r.rIn]).toEqual([true, true, true])
    expect(r.verdict).toBe('stays')
    expect(r.fact).toMatch(/^Line through the origin: a subspace/)
  })
  it('set 2: r = (2, 3) is a counterexample, 0 not in S', () => {
    const r = run(2)
    expect(r.r).toEqual([2, 3])
    expect([r.uIn, r.vIn, r.rIn, r.zeroIn]).toEqual([true, true, false, false])
    expect(r.verdict).toBe('counterexample')
    expect(r.verdictText).toBe('Counterexample: u and v are in S, but cu + dv is not. S is not a subspace.')
    expect(r.fact).toMatch(/^Line that misses the origin/)
  })
  it('set 3: (−1)u = (−2, −1) leaves the quadrant', () => {
    const r = run(3)
    expect(r.r).toEqual([-2, -1])
    expect(r.verdict).toBe('counterexample')
  })
  it('set 4: u + w = (2, 1.5) on neither axis', () => {
    const r = run(4)
    expect(r.r).toEqual([2, 1.5])
    expect(r.rIn).toBe(false)
    expect(r.uIn && r.vIn).toBe(true)
  })
  it('set 5: r = (1.5, 1.5), |r| = 2.121 > 2', () => {
    const r = run(5)
    expect(r.r).toEqual([1.5, 1.5])
    expect(Math.hypot(...r.r)).toBeCloseTo(2.1213, 4)
    expect(r.rIn).toBe(false)
  })
  it('set 6: every r = (0, 0), stays', () => {
    const r = run(6)
    expect(r.r).toEqual([0, 0])
    expect(r.verdict).toBe('stays')
    expect(r.fact).toBe('The zero subspace.')
  })
  it('set 7: r = (1, 4) in S', () => {
    const r = run(7)
    expect(r.r).toEqual([1, 4])
    expect(r.verdict).toBe('stays')
  })
  it('all seven defaults present', () => expect(SETS.map((s) => s.id)).toEqual([1, 2, 3, 4, 5, 6, 7]))
})

describe('UC01 ch4 — i4-1 edge cases', () => {
  it('set 2 with k = 0 is a subspace and has no counterexample', () => {
    expect(isSubspace(2, 0)).toBe(true)
    expect(isSubspace(2, 1)).toBe(false)
    const p = { m: 0.5, k: 0 }
    const r = testClosure(2, p, [2, 1], [-1, -0.5], 1.3, -2.1)
    expect(r.verdict).toBe('stays')
    expect(r.fact).toMatch(/^Line through the origin/)
  })
  it('set 2, k ≠ 0, c = d = 0: r = 0 is not in S (the intended lesson)', () => {
    const r = testClosure(2, { m: 0.5, k: 1 }, [0, 1], [2, 2], 0, 0)
    expect(r.r).toEqual([0, 0])
    expect(r.verdict).toBe('counterexample')
  })
  it('never produces −0', () => {
    const r = combineUV(0, [-1, -2], 0, [-3, -4])
    expect(Object.is(r[0], -0) || Object.is(r[1], -0)).toBe(false)
  })
  it('snap off and u off S gives the choose-members message', () => {
    const r = testClosure(1, { m: 0.5, k: 0 }, [2, 3], [2, 1], 1, 1)
    expect(r.verdict).toBe('choose-members')
    expect(r.verdictText).toBe('Choose u and v inside S to test closure.')
  })
  it('outside the view flag and clipping', () => {
    const r = testClosure(7, { m: 0, k: 0 }, [5, 5], [5, 5], 1, 1)
    expect(r.outsideView).toBe(true)
    expect(clipToWindow([12, 6])).toEqual([6, 3])
    expect(clipToWindow([1, 2])).toEqual([1, 2])
  })
})

describe('UC01 ch4 — nearest points land in S', () => {
  const pts: [number, number][] = [[3, -2], [-4, 5], [0.3, 0.1], [5, 5], [-1, 4]]
  for (const id of [1, 2, 3, 4, 5, 6, 7] as SetId[]) {
    it(`set ${id}`, () => {
      for (const m of [-2, 0.5, 3]) for (const k of [-1.5, 0, 2]) for (const p of pts) expect(inSet(id, nearest(id, p, { m, k }), { m, k })).toBe(true)
    })
  }
  it('formulas', () => {
    expect(nearest(1, [2, 0], { m: 1, k: 0 })).toEqual([1, 1])
    expect(nearest(2, [0, 0], { m: 0, k: 1 })).toEqual([0, 1])
    expect(nearest(3, [-1, 2], { m: 0, k: 0 })).toEqual([0, 2])
    expect(nearest(4, [1, 3], { m: 0, k: 0 })).toEqual([0, 3])
    expect(nearest(4, [-3, 1], { m: 0, k: 0 })).toEqual([-3, 0])
    expect(nearest(5, [6, 8], { m: 0, k: 0 })).toEqual([1.2, 1.6])
    expect(nearest(5, [1, 1], { m: 0, k: 0 })).toEqual([1, 1])
  })
})

describe('UC01 ch4 — f4-2 laboratory matrix', () => {
  it('second differences', () => {
    expect(secondDiffs(F42_B_IN)).toEqual([0, 0])
    expect(secondDiffs(F42_B_OUT)).toEqual([1, 2])
  })
  it('x = (1 − c, 2 − c, c) solves A x = (1, 3, 5, 7)', () => {
    for (const c of [0, 1, -2.5]) expect(f42Apply(f42Solution(c))).toEqual(F42_B_IN.map((v) => expect.closeTo(v, 12)))
    expect(f42Solution(0)).toEqual([1, 2, 0])
  })
})

describe('UC01 ch4 — f4-3 and f4-4', () => {
  it('f4-3: A x for the marked points', () => {
    expect(matVec(F43_A, F43_P)).toEqual(F43_B)
    expect(matVec(F43_A, F43_Q)).toEqual(F43_B)
    expect(F43_SUM).toEqual([4, 2])
    expect(matVec(F43_A, F43_SUM)).toEqual([8, 16])
    expect(matVec(F43_A, [-4, 2])).toEqual([0, 0])
    expect(F43_B_OFF[1] - 2 * F43_B_OFF[0]).toBe(-1)
    expect(F43_PERP_GAP).toBeCloseTo(0.447, 3)
  })
  it('f4-4: u + w off both lines, b = 2u + w', () => {
    expect(F44_SUM).toEqual([1, 2])
    expect(onLine(F44_SUM, F44_U)).toBe(false)
    expect(onLine(F44_SUM, F44_W)).toBe(false)
    expect(solveCoords(F44_U, F44_W, F44_B)).toEqual([2, 1])
  })
})
