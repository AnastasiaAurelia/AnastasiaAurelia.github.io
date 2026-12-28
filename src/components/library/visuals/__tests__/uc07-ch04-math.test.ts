import { describe, expect, it } from 'vitest'
import {
  BAKERY_DEFAULT, F41_BREAKS, F41_TANGENT, bakeryOptimum, bakeryValue, fmtRange, objRange, rhsRange, shadowPrice, ternBasic, ternDiamond, ternGap, ternPredicted,
  ternSolve, ternSum, ternTriangle, ternVerdict, type Bakery,
} from '../uc07/math-ch04'
import { solveLp3, vertices3 } from '../uc07/lp-enum'

const B = (o: Partial<Bakery> = {}): Bakery => ({ ...BAKERY_DEFAULT, ...o })
const plan = (p: Bakery) => {
  const o = bakeryOptimum(p)
  if (o.kind !== 'optimal') throw new Error('infeasible')
  return o
}
const near = (a: number, b: number, d = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(d)

describe('UC07 ch4 — bakery explorer (i4-1)', () => {
  it('defaults: plan (4, 6), z = 44', () => {
    const o = plan(B())
    near(o.x[0], 4)
    near(o.x[1], 6)
    near(o.z, 44)
    expect(o.ties).toHaveLength(1)
  })
  it('shadow prices 3.5, 0.5, 0', () => {
    const p = B()
    for (const [k, v] of [['b1', 3.5], ['b2', 0.5], ['b3', 0]] as const) {
      const s = shadowPrice(p, k)
      expect(s.kind).toBe('price')
      near((s as { value: number }).value, v)
    }
  })
  it('allowable ranges: oven [6, 34/3], flour [14, 30], rolls [6, ∞); c1 [4, 12], c2 [5/3, 5]', () => {
    const p = B()
    const oven = rhsRange(p, 'b1')!.range
    near(oven.lo, 6)
    near(oven.hi, 34 / 3)
    const flour = rhsRange(p, 'b2')!.range
    near(flour.lo, 14)
    near(flour.hi, 30)
    const rolls = rhsRange(p, 'b3')!.range
    near(rolls.lo, 6)
    expect(rolls.hi).toBe(Infinity)
    expect(fmtRange(rolls, (v) => v.toFixed(2))).toBe('[6.00, unbounded)')
    const c1 = objRange(p, 'c1')!
    near(c1.lo, 4)
    near(c1.hi, 12)
    const c2 = objRange(p, 'c2')!
    near(c2.lo, 5 / 3)
    near(c2.hi, 5)
  })
  it('b1 = 11 → (3.5, 7.5), z = 47.5', () => {
    const o = plan(B({ b1: 11 }))
    near(o.x[0], 3.5)
    near(o.x[1], 7.5)
    near(o.z, 47.5)
  })
  it('b1 = 12 → (10/3, 8), z = 146/3 and oven price 0', () => {
    const p = B({ b1: 12 })
    const o = plan(p)
    near(o.x[0], 10 / 3)
    near(o.x[1], 8)
    near(o.z, 146 / 3)
    expect((shadowPrice(p, 'b1') as { value: number }).value).toBeCloseTo(0, 6)
  })
  it('b1 = 6 → (6, 0), z = 30, kink left 5 right 3.5', () => {
    const p = B({ b1: 6 })
    const o = plan(p)
    near(o.x[0], 6)
    near(o.x[1], 0)
    near(o.z, 30)
    const s = shadowPrice(p, 'b1')
    expect(s.kind).toBe('kink')
    if (s.kind === 'kink') {
      near(s.left, 5)
      near(s.right, 3.5)
    }
  })
  it('b1 = 34/3 is the other breakpoint (kink 3.5 / 0)', () => {
    const s = shadowPrice(B({ b1: 34 / 3 }), 'b1')
    expect(s.kind).toBe('kink')
    if (s.kind === 'kink') {
      near(s.left, 3.5)
      near(s.right, 0)
    }
  })
  it('c1 = 4, c2 = 4 → tie between (4, 6) and (2, 8), z = 40', () => {
    const o = plan(B({ c1: 4, c2: 4 }))
    near(o.z, 40)
    expect(o.ties).toHaveLength(2)
    near(o.x[0], 4)
    near(o.x[1], 6)
    near(o.ties[1][0], 2)
    near(o.ties[1][1], 8)
  })
  it('c2 = 6 → (2, 8), z = 58', () => {
    const o = plan(B({ c2: 6 }))
    near(o.x[0], 2)
    near(o.x[1], 8)
    near(o.z, 58)
  })
  it('both profits 0 → every feasible point ties', () => {
    const o = plan(B({ c1: 0, c2: 0 }))
    expect(o.allTie).toBe(true)
    near(o.z, 0)
  })
  it('b1 = 0 → single feasible point (0, 0); b3 = 0 → one-sided shadow price, no NaN', () => {
    const o = plan(B({ b1: 0 }))
    near(o.z, 0)
    const s = shadowPrice(B({ b1: 0 }), 'b1')
    expect(s.kind).toBe('one-sided')
    const r = objRange(B({ b1: 0 }), 'c1')!
    expect(r.lo).toBe(-Infinity)
    expect(r.hi).toBe(Infinity)
    const s3 = shadowPrice(B({ b3: 0 }), 'b3')
    expect(s3.kind).toBe('one-sided')
    near((s3 as { value: number }).value, 7 / 3, 1e-5)
  })
  it('profit curve of f4-1: values at the breakpoints and the tangent estimate', () => {
    for (const [b1, z] of F41_BREAKS) near(bakeryValue(B({ b1 })), z)
    near(F41_TANGENT(12), 51)
    near(F41_TANGENT(12) - bakeryValue(B({ b1: 12 })), 7 / 3)
    near(F41_TANGENT(14), 58)
    near(F41_TANGENT(2), 16)
  })
  it('f4-2: limiting profit lines pass through (4, 6) and the outside regimes', () => {
    near(plan(B({ c1: 3 })).x[0], 2)
    near(plan(B({ c1: 3 })).z, 38)
    near(plan(B({ c1: 13 })).x[0], 6)
    near(plan(B({ c1: 13 })).z, 78)
    expect(plan(B({ c1: 4 })).ties).toHaveLength(2)
    expect(plan(B({ c1: 12 })).ties).toHaveLength(2)
  })
})

describe('UC07 ch4 — Tern Ceramics (i4-2, f4-3)', () => {
  const solved = (h: number, g: number, k: number) => {
    const r = ternSolve({ h, g, k })
    if (r.kind !== 'optimal') throw new Error('infeasible')
    return r
  }
  it('defaults: prediction 80, re-solved 80, plan (8, 0, 8), sum 0, certified', () => {
    const r = solved(0, 0, 0)
    near(r.z, 80)
    expect(r.x.map((v) => Number(v.toFixed(6)))).toEqual([8, 0, 8])
    expect(r.alternatives).toBe(false)
    near(ternPredicted({ h: 0, g: 0, k: 0 }), 80)
    expect(ternSum({ h: 0, g: 0, k: 0 })).toBe(0)
    expect(ternVerdict({ h: 0, g: 0, k: 0 })).toBe('certified')
  })
  it('case (a): sum 23/32, certified, 71.5 = 71.5, plan (2.25, 0, 14.5)', () => {
    const c = { h: 0, g: -5, k: 8 }
    near(ternSum(c), 23 / 32)
    expect(ternVerdict(c)).toBe('certified')
    near(ternPredicted(c), 71.5)
    const r = solved(0, -5, 8)
    near(r.z, 71.5)
    near(r.x[0], 2.25)
    near(r.x[2], 14.5)
    expect(ternGap(ternPredicted(c), r.z)).toBe(0)
  })
  it('case (b): sum 1.25, rule silent, 56 = 56, plan (4, 0, 8)', () => {
    const c = { h: 0, g: -8, k: -8 }
    near(ternSum(c), 1.25)
    expect(ternVerdict(c)).toBe('silent')
    near(ternPredicted(c), 56)
    const r = solved(0, -8, -8)
    near(r.z, 56)
    near(r.x[0], 4)
    near(r.x[1], 0)
    near(r.x[2], 8)
    expect(ternBasic(c).s1).toBeCloseTo(18, 9)
  })
  it('case (c): sum 1.375, basis changed, prediction 99, re-solved 90, gap 9, plan (14, 1.5, 0)', () => {
    const c = { h: 0, g: 10, k: -12 }
    near(ternSum(c), 1.375)
    expect(ternVerdict(c)).toBe('changed')
    near(ternPredicted(c), 99)
    const r = solved(0, 10, -12)
    near(r.z, 90)
    near(r.x[0], 14)
    near(r.x[1], 1.5)
    near(r.x[2], 0)
    near(ternGap(99, r.z), 9)
  })
  it('prediction is never below the re-solved optimum over the whole slider box', () => {
    for (let h = -30; h <= 30; h += 7.5)
      for (let g = -24; g <= 40; g += 8)
        for (let k = -40; k <= 60; k += 10) {
          const r = solved(h, g, k)
          expect(ternPredicted({ h, g, k }) - r.z).toBeGreaterThan(-1e-7)
          if (ternSum({ h, g, k }) <= 1) near(ternPredicted({ h, g, k }), r.z, 1e-7)
        }
  })
  it('triangle and diamond vertices at h = 0 (figure 4.5)', () => {
    expect(ternTriangle(0)).toEqual([[-24, -40], [6, 50], [36, 20]])
    const d = ternDiamond(0)!
    near(d[0][0], -32 / 3)
    near(d[1][1], 32)
    near(d[2][0], 16)
    near(d[3][1], -16)
    expect(ternDiamond(-30)).toBeNull()
  })
  it('exact solver: vertex count of a simple box, and infeasible rhs is reported', () => {
    const A = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [-1, 0, 0], [0, -1, 0], [0, 0, -1]]
    expect(vertices3(A, [1, 1, 1, 0, 0, 0])).toHaveLength(8)
    expect(solveLp3([0, 0, 0], A, [1, 1, 1, 0, 0, 0]).kind).toBe('optimal')
    expect(ternSolve({ h: -31, g: 0, k: 0 }).kind).toBe('infeasible')
  })
})
