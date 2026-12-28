import { describe, expect, it } from 'vitest'
import { ELIM_DEFAULT, ELIM_PRESETS, elimFamily, eliminationRun, elimStateAt, F22_AB, F22_A, F22_B, identity3, matMul, maxAbsDiff, rankOneLayer } from '../uc01/math-ch02'

describe('UC01 ch2 — f2-1 family of second equations', () => {
  it('ℓ = 0…3 pass through (1, 2) and ℓ = 3 is 5y = 10', () => {
    for (const l of [0, 1, 2, 3]) {
      const e = elimFamily(l)
      expect(e.a * 1 + e.b * 2).toBe(e.c)
    }
    expect(elimFamily(3)).toEqual({ a: 0, b: 5, c: 10 })
    expect(elimFamily(1)).toEqual({ a: 4, b: 7, c: 18 })
  })
})

describe('UC01 ch2 — i2-1 elimination stepper', () => {
  const run = eliminationRun(ELIM_DEFAULT.A, ELIM_DEFAULT.b)
  it('default sequence of the chapter', () => {
    expect(run.steps).toHaveLength(6)
    expect(run.steps.slice(0, 3).map((s) => [s.kind, s.i, s.k, s.ell])).toEqual([['eliminate', 2, 1, 2], ['eliminate', 3, 1, -1], ['eliminate', 3, 2, 2]])
    expect(run.steps[0].W).toEqual([[2, 1, 1, 3], [0, 3, 1, -1], [-2, 5, 6, 5]])
    expect(run.steps[0].M).toEqual([[1, 0, 0], [-2, 1, 0], [0, 0, 1]])
    expect(run.steps[1].W).toEqual([[2, 1, 1, 3], [0, 3, 1, -1], [0, 6, 7, 8]])
    expect(run.steps[1].M).toEqual([[1, 0, 0], [-2, 1, 0], [1, 0, 1]])
    expect(run.steps[2].W).toEqual([[2, 1, 1, 3], [0, 3, 1, -1], [0, 0, 5, 10]])
    expect(run.steps[2].M).toEqual([[1, 0, 0], [-2, 1, 0], [5, -2, 1]])
    expect(run.solution).toEqual([1, -1, 2])
    expect(run.pivots).toEqual([2, 3, 5])
    expect(run.failure).toBeNull()
    expect(run.steps[3].equation).toBe('5z = 10 ⇒ z = 2')
  })
  it('invariant M·[A b] = W at every step of every preset', () => {
    for (const p of ELIM_PRESETS) {
      const r = eliminationRun(p.A, p.b)
      const aug = p.A.map((row, i) => [...row, p.b[i]])
      for (let s = 0; s <= r.steps.length; s++) {
        const st = elimStateAt(r, s)
        expect(maxAbsDiff(matMul(st.M, aug), st.W)).toBeLessThan(1e-9)
      }
    }
  })
  it('temporary failure preset: exchange, ℓ32 = 0, x = (0.75, 2.5, −1)', () => {
    const p = ELIM_PRESETS[1]
    const r = eliminationRun(p.A, p.b)
    expect(r.steps.map((s) => s.kind)).toEqual(['eliminate', 'eliminate', 'exchange', 'eliminate', 'back', 'back', 'back'])
    expect(r.steps[2].r).toBe(3)
    expect(r.steps[3].ell).toBe(0)
    expect(r.steps[3].note).toBe('Row 3 already has 0 in column 2')
    expect(r.pivots).toEqual([2, 6, 1])
    expect(r.solution).toEqual([0.75, 2.5, -1])
    expect(r.steps[3].M).toEqual([[1, 0, 0], [1, 0, 1], [-2, 1, 0]])
  })
  it('permanent failures: last row 0 = 10 and 0 = 0', () => {
    const a = eliminationRun(ELIM_PRESETS[2].A, ELIM_PRESETS[2].b)
    expect(a.failure?.column).toBe(3)
    expect(a.steps).toHaveLength(3)
    expect(a.steps[2].W[2]).toEqual([0, 0, 0, 10])
    expect(a.failure?.consequence).toBe('The last equation reads 0 = 10: no solution.')
    const b = eliminationRun(ELIM_PRESETS[3].A, ELIM_PRESETS[3].b)
    expect(b.steps[2].W[2]).toEqual([0, 0, 0, 0])
    expect(b.failure?.consequence).toMatch(/0 = 0: infinitely many/)
    expect(a.solution).toBeNull()
  })
  it('all-zero A fails in column 1 with no steps; no NaN anywhere', () => {
    const r = eliminationRun([[0, 0, 0], [0, 0, 0], [0, 0, 0]], [1, 2, 3])
    expect(r.failure?.column).toBe(1)
    expect(r.steps).toHaveLength(0)
    const q = eliminationRun([[1, 1, 1], [1, 1, 1], [1, 1, 1]], [1, 2, 3])
    expect(q.failure?.column).toBe(2)
    for (const s of q.steps) expect(JSON.stringify(s.W)).not.toMatch(/null|NaN/)
  })
})

describe('UC01 ch2 — f2-2 matrix products', () => {
  it('AB and rank-one layers', () => {
    expect(F22_AB).toEqual([[4, 6, -3], [1, 3, -2], [5, -3, 5]])
    const l1 = rankOneLayer(F22_A, F22_B, 0)
    const l2 = rankOneLayer(F22_A, F22_B, 1)
    expect(l1).toEqual([[2, 0, 1], [0, 0, 0], [6, 0, 3]])
    expect(l2).toEqual([[2, 6, -4], [1, 3, -2], [-1, -3, 2]])
    expect(l1.map((r, i) => r.map((v, j) => v + l2[i][j]))).toEqual(F22_AB)
  })
  it('(AB)23 = −2, column 2 and row 3 of AB', () => {
    expect(F22_AB[1][2]).toBe(-2)
    expect(F22_AB.map((r) => r[1])).toEqual([6, 3, -3])
    expect(F22_AB[2]).toEqual([5, -3, 5])
  })
  it('identity', () => expect(matMul(identity3(), [[1, 2, 3], [4, 5, 6], [7, 8, 9]])[1]).toEqual([4, 5, 6]))
})

describe('UC01 ch2 — f2-3', () => {
  it('A(2, −1) = 0 and the distances of e1, e2 to y = x/3', () => {
    const A = [[3, 6], [1, 2]]
    expect(A.map((r) => r[0] * 2 - r[1])).toEqual([0, 0])
    expect(Math.abs(1) / Math.sqrt(10)).toBeCloseTo(0.316228, 6)
    expect(Math.abs(-3) / Math.sqrt(10)).toBeCloseTo(0.948683, 6)
  })
})
