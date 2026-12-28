import { describe, expect, it } from 'vitest'
import { costRatio, cubicApprox, dInvUEqualsLT, F31_A, F31_LAYERS, fmtResidual, isSymmetric, LU_DEFAULT, LU_PRESETS, luFactor, luStateAt, stageCostTotal, sumMatrices } from '../uc01/math-ch03'
import { matMul, maxAbsDiff } from '../uc01/math-ch02'

const near = (a: number[][], b: number[][], tol = 5e-4) => expect(maxAbsDiff(a, b)).toBeLessThan(tol)
const preset = (label: string) => LU_PRESETS.find((p) => p.label === label)!.A

describe('UC01 ch3 — f3-1 layers', () => {
  it('layers match the chapter and sum to A', () => {
    expect(F31_LAYERS[0]).toEqual([[2, 1, 1], [4, 2, 2], [-2, -1, -1]])
    expect(F31_LAYERS[1]).toEqual([[0, 0, 0], [0, 3, 1], [0, 6, 2]])
    expect(F31_LAYERS[2]).toEqual([[0, 0, 0], [0, 0, 0], [0, 0, 5]])
    expect(sumMatrices(F31_LAYERS)).toEqual(F31_A)
  })
})

describe('UC01 ch3 — f3-2 operation count', () => {
  it('n = 10: bars sum to 285, area 1000/3, ratio 0.855', () => {
    expect(stageCostTotal(10)).toBe(285)
    expect(cubicApprox(10)).toBeCloseTo(333.3333, 3)
    expect(costRatio(10)).toBeCloseTo(0.855, 3)
    expect(costRatio(100)).toBeCloseTo(0.985, 3)
    expect(costRatio(1000)).toBeCloseTo(0.9985, 4)
  })
})

describe('UC01 ch3 — i3-1 LU explorer, course rule', () => {
  it('default: no exchange, three steps, pivots 2, 3, 5', () => {
    const r = luFactor(LU_DEFAULT, 'course')
    expect(r.outcome).toBe('done')
    expect(r.steps.map((s) => s.kind)).toEqual(['eliminate', 'eliminate', 'last'])
    expect(r.steps[0].text).toBe('Eliminate column 1: ℓ21 = 2, ℓ31 = −1')
    expect(r.P).toEqual([[1, 0, 0], [0, 1, 0], [0, 0, 1]])
    expect(r.L).toEqual([[1, 0, 0], [2, 1, 0], [-1, 2, 1]])
    expect(r.U).toEqual([[2, 1, 1], [0, 3, 1], [0, 0, 5]])
    expect([r.s, r.product, r.det]).toEqual([0, 30, 30])
    expect(r.residual).toBe(0)
  })
  it('exchange at stage 2', () => {
    const r = luFactor(preset('Exchange at stage 2'), 'course')
    expect(r.steps[0].W).toEqual([[1, 2, 1], [2, 0, 3], [3, 1, 1]])
    expect(r.steps[1].kind).toBe('exchange')
    expect(r.steps[1].W).toEqual([[1, 2, 1], [3, 1, 1], [2, 0, 3]])
    expect(r.P).toEqual([[1, 0, 0], [0, 0, 1], [0, 1, 0]])
    expect(r.L).toEqual([[1, 0, 0], [3, 1, 0], [2, 0, 1]])
    expect(r.U).toEqual([[1, 2, 1], [0, 1, 1], [0, 0, 3]])
    expect([r.s, r.product, r.det]).toEqual([1, 3, -3])
  })
  it('zero first pivot', () => {
    const r = luFactor(preset('Zero first pivot'), 'course')
    expect(r.P).toEqual([[0, 1, 0], [1, 0, 0], [0, 0, 1]])
    expect(r.L).toEqual([[1, 0, 0], [0, 1, 0], [2, -1, 1]])
    expect(r.U).toEqual([[1, 1, 1], [0, 2, 1], [0, 0, 2]])
    expect([r.s, r.product, r.det]).toEqual([1, 4, -4])
  })
  it('symmetric: D⁻¹U = Lᵀ', () => {
    const A = preset('Symmetric')
    const r = luFactor(A, 'course')
    expect(r.L).toEqual([[1, 0, 0], [2, 1, 0], [3, 1, 1]])
    expect(r.U).toEqual([[1, 2, 3], [0, 4, 4], [0, 0, 9]])
    expect(r.product).toBe(36)
    expect(isSymmetric(A)).toBe(true)
    expect(dInvUEqualsLT(r.L!, r.U!)).toBe(true)
  })
  it('singular: zero last pivot', () => {
    const r = luFactor(preset('Singular: zero last pivot'), 'course')
    expect(r.outcome).toBe('zero-last-pivot')
    expect(r.U).toEqual([[2, 1, 1], [0, 3, 1], [0, 0, 0]])
    expect(r.L).toEqual([[1, 0, 0], [2, 1, 0], [-1, 2, 1]])
    expect(r.product).toBe(0)
  })
  it('singular: no pivot in column 2 stops without P, L, U', () => {
    const r = luFactor(preset('Singular: no pivot in column 2'), 'course')
    expect(r.outcome).toBe('stopped')
    expect(r.stoppedColumn).toBe(2)
    expect(r.steps).toHaveLength(1)
    expect(r.steps[0].W.slice(1).map((row) => row.slice(1))).toEqual([[0, 1], [0, -4]])
    expect([r.P, r.L, r.U]).toEqual([null, null, null])
  })
})

describe('UC01 ch3 — i3-1 largest-pivot rule', () => {
  it('default: P, L, U and two exchanges', () => {
    const r = luFactor(LU_DEFAULT, 'largest')
    expect(r.P).toEqual([[0, 1, 0], [0, 0, 1], [1, 0, 0]])
    near(r.L!, [[1, 0, 0], [-0.5, 1, 0], [0.5, -0.2, 1]])
    near(r.U!, [[4, 5, 3], [0, 7.5, 7.5], [0, 0, 1]])
    expect([r.s, Math.round(r.product!)]).toEqual([2, 30])
    expect(r.steps.map((s) => s.kind)).toEqual(['exchange', 'eliminate', 'exchange', 'eliminate', 'last'])
  })
  it('exchange at stage 2', () => {
    const r = luFactor(preset('Exchange at stage 2'), 'largest')
    expect(r.P).toEqual([[0, 0, 1], [0, 1, 0], [1, 0, 0]])
    near(r.L!, [[1, 0, 0], [0.667, 1, 0], [0.333, 0.5, 1]])
    near(r.U!, [[3, 7, 4], [0, -0.667, 2.333], [0, 0, -1.5]])
    expect([r.s, Math.round(r.product!)]).toEqual([1, 3])
  })
  it('zero first pivot', () => {
    const r = luFactor(preset('Zero first pivot'), 'largest')
    expect(r.P).toEqual([[0, 0, 1], [1, 0, 0], [0, 1, 0]])
    near(r.L!, [[1, 0, 0], [0, 1, 0], [0.5, 0.5, 1]])
    near(r.U!, [[2, 0, 3], [0, 2, 1], [0, 0, -1]])
    expect([r.s, Math.round(r.product!)]).toEqual([2, -4])
  })
  it('symmetric: exchange breaks D⁻¹U = Lᵀ', () => {
    const r = luFactor(preset('Symmetric'), 'largest')
    expect(r.P).toEqual([[0, 0, 1], [0, 1, 0], [1, 0, 0]])
    near(r.L!, [[1, 0, 0], [0.667, 1, 0], [0.333, -1, 1]])
    near(r.U!, [[3, 10, 22], [0, 1.333, -4.667], [0, 0, -9]])
    expect([r.s, Math.round(r.product!)]).toEqual([1, -36])
    expect(dInvUEqualsLT(r.L!, r.U!)).toBe(false)
  })
  it('singular: zero last pivot and no pivot in column 2', () => {
    const r = luFactor(preset('Singular: zero last pivot'), 'largest')
    expect(r.P).toEqual([[0, 1, 0], [0, 0, 1], [1, 0, 0]])
    near(r.U!, [[4, 5, 3], [0, 7.5, 2.5], [0, 0, 0]])
    const q = luFactor(preset('Singular: no pivot in column 2'), 'largest')
    expect(q.outcome).toBe('stopped')
    expect(q.steps[0].kind).toBe('exchange')
    expect(q.steps[1].W[1][2]).toBeCloseTo(3.667, 3)
    expect(q.steps[1].W[2][2]).toBeCloseTo(1.333, 3)
  })
  it('PA = LU for every finished preset and rule; all-zero matrix stops in column 1', () => {
    for (const rule of ['course', 'largest'] as const) {
      for (const p of LU_PRESETS) {
        const r = luFactor(p.A, rule)
        if (r.outcome === 'stopped') continue
        expect(maxAbsDiff(matMul(r.P!, p.A), matMul(r.L!, r.U!))).toBeLessThan(1e-9)
        expect(r.residual!).toBeLessThan(1e-9)
      }
    }
    const z = luFactor([[0, 0, 0], [0, 0, 0], [0, 0, 0]], 'course')
    expect(z.outcome).toBe('stopped')
    expect(z.stoppedColumn).toBe(1)
    expect(luStateAt(z, 0).W).toEqual([[0, 0, 0], [0, 0, 0], [0, 0, 0]])
  })
  it('formats the residual', () => {
    expect(fmtResidual(0)).toBe('0')
    expect(fmtResidual(4.44e-16)).toBe('4.4e−16')
  })
})
