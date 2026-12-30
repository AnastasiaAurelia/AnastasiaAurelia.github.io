import { describe, expect, it } from 'vitest'
import { F92_AB, F92_A, F94_EDGES, discreteEs, discreteVar, f92Numbers, f94Gross, f94Nets, normalVarEs, partiesFor, ruF, ruState, saving, triangle, triangleTotal } from '../uc11/math-ch09'

const near = (a: number, b: number, d = 4) => expect(a).toBeCloseTo(b, d)

describe('UC11 ch9', () => {
  it('f9-1 normal VaR and ES', () => {
    const r = normalVarEs()
    near(r.var, 1.6449)
    near(r.es, 2.0627)
  })
  it('i9-1 Rockafellar–Uryasev values', () => {
    ;[[0, 36.5], [5, 21.5], [10, 17], [12, 17], [14, 17], [17, 18.5]].forEach(([a, f]) => near(ruF(a), f, 9))
    const s = ruState(5)
    near(s.f, 21.5, 9)
    expect(s.above).toBe(5)
    near(s.slope, -1.5, 9)
    near(s.gap, 4.5, 9)
    // 5 is itself one of the losses, so the default sits on a kink: left slope −2, right slope −1.5
    near(s.kink!.left, -2, 9)
    near(s.kink!.right, -1.5, 9)
    expect(ruState(5.5).kink).toBeNull()
    const k = ruState(10)
    near(k.slope, 0, 9)
    near(k.kink!.left, -0.5, 9)
    near(k.kink!.right, 0, 9)
    expect(ruState(12).flat).toBe(true)
    expect(ruState(12).slope).toBe(0)
    expect(ruState(10).flat).toBe(false)
    near(ruState(22).slope as number, 1, 9)
    // minimum over a fine grid is 17 and is attained on [10, 14]
    let min = Infinity
    for (let a = 0; a <= 22; a += 0.1) min = Math.min(min, ruF(a))
    near(min, 17, 9)
  })
  it('f9-2 subadditivity', () => {
    const r = f92Numbers()
    expect(r.varA).toBe(0)
    expect(r.varAB).toBe(60)
    near(r.esA, 36, 9)
    near(r.esAB, 61.08, 9)
    near(F92_AB.reduce((s, a) => s + a.prob, 0), 1, 12)
    near(F92_AB[1].prob, 0.0582, 12)
    near(discreteEs(F92_A, 0.95), 36, 9)
    expect(discreteVar(F92_A, 0.95)).toBe(0)
  })
  it('f9-4 netting', () => {
    expect(f94Nets()).toEqual({ A: -10, B: 20, C: -30, D: 20 })
    const g = f94Gross()
    expect(g.per).toEqual({ A: 70, B: 80, C: 70, D: 60 })
    expect(g.total).toBe(280)
    expect(F94_EDGES.length).toBe(4)
  })
  it('i9-2 triangle', () => {
    ;[[0, 22], [3, 13], [7, 9], [12, 14]].forEach(([t, g]) => expect(triangleTotal(t)).toBe(g))
    const s = triangle(0)
    expect(s.pos).toEqual([3, 12, 7])
    expect(s.nets).toEqual([-4, 9, -5])
    expect(s.lowerBound).toBe(9)
    expect(s.reductionPct).toBe(0)
    const o = triangle(7)
    expect(o.pos).toEqual([-4, 5, 0])
    expect(o.atOptimum).toBe(true)
    near(o.reductionPct, 59.1, 1)
    for (const t of [0, 1.5, 3, 9.5, 15]) expect(triangle(t).nets).toEqual([-4, 9, -5])
    expect(triangle(3).atKink).toBe(true)
    expect(triangle(4).atKink).toBe(false)
  })
  it('f9-5 saving', () => {
    ;[[2, 0], [3, 0.2929], [5, 0.5], [10, 0.6667], [20, 0.7706], [25, 0.7959]].forEach(([n, v]) => near(saving(n), v, 4))
    expect(partiesFor(0.9)).toBe(101)
  })
})
