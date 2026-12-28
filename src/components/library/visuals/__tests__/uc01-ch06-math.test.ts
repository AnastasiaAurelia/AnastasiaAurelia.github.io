import { describe, expect, it } from 'vitest'
import { analyzeBasis, analyzeFour, BASIS_PRESETS, clipRay, F61, f61Panel3Relation, f61Panel4Det, F63_A, F63_LAYERS, FOUR_DEFAULT, FOUR_PRESETS, fmtCoord, snapClamp, snapHalf } from '../uc01/math-ch06'

const P = (label: string) => BASIS_PRESETS.find((p) => p.label === label)!
const basis = (label: string) => {
  const p = P(label)
  return analyzeBasis(p.v1, p.v2, p.b)
}

describe('UC01 ch6 — f6-1 / f6-3 fixed data', () => {
  it('f6-1 relations', () => {
    expect(f61Panel3Relation()).toEqual([0, 0])
    expect(f61Panel4Det()).toBe(3)
    expect(2 * F61.v[0] - F61.v2[0]).toBe(0)
    expect(2 * F61.v[1] - F61.v2[1]).toBe(0)
  })
  it('f6-3 layers sum to A', () => {
    expect(F63_LAYERS[0]).toEqual([[1, 2, 0, 2], [3, 6, 0, 6], [4, 8, 0, 8]])
    expect(F63_LAYERS[1]).toEqual([[0, 0, 2, 2], [0, 0, 8, 8], [0, 0, 10, 10]])
    expect(F63_A).toEqual([[1, 2, 2, 4], [3, 6, 8, 14], [4, 8, 10, 18]])
  })
})

describe('UC01 ch6 — i6-1 presets (ch06_verify.py)', () => {
  it('default: D = 3, c = (1, 2)', () => {
    const a = basis('Independent')
    expect(a.D).toBe(3)
    expect(a.mode).toBe('basis')
    expect(a.c).toEqual([1, 2])
    expect(a.nearlyDependent).toBe(false)
  })
  it('standard basis: coordinates (4, 5)', () => {
    const a = basis('Standard basis')
    expect([a.D, ...a.c!]).toEqual([1, 4, 5])
  })
  it('parallel, b on the line: k = 2, t = 3, c_p = (3, 0), s = (−2, 1)', () => {
    const a = basis('Parallel, b on the line')
    expect([a.D, a.mode, a.pivotCol, a.k, a.t]).toEqual([0, 'line', 1, 2, 3])
    expect(a.cp).toEqual([3, 0])
    expect(a.s).toEqual([-2, 1])
    expect(a.hasCoords).toBe(true)
    expect(a.unique).toBe(false)
  })
  it('parallel, b off the line: no coordinates', () => {
    const a = basis('Parallel, b off the line')
    expect(a.hasCoords).toBe(false)
    expect(a.cp).toBeNull()
    expect(1 * 5 - 2 * 3).toBe(-1)
  })
  it('nearly parallel: D = 1, coordinates (−4, 6), flagged nearly dependent? only when |D| < 0.5', () => {
    const a = basis('Nearly parallel')
    expect(a.D).toBe(1)
    expect(a.c).toEqual([-4, 6])
    expect(a.nearlyDependent).toBe(false)
    expect(analyzeBasis([2, 1], [2, 1.5], [4, 5]).D).toBeCloseTo(1, 12)
    expect(analyzeBasis([2, 1], [2, 1.125], [4, 5]).nearlyDependent).toBe(true)
  })
  it('zero vector: pivot column 1, k = 0, t = 2, c_p = (2, 0), s = (0, 1)', () => {
    const a = basis('Zero vector')
    expect([a.D, a.pivotCol, a.k, a.t]).toEqual([0, 1, 0, 2])
    expect(a.cp).toEqual([2, 0])
    expect(a.s).toEqual([0, 1])
  })
  it('v1 = 0, v2 ≠ 0: pivot column 2, s = (1, 0)', () => {
    const a = analyzeBasis([0, 0], [1, 2], [2, 4])
    expect([a.pivotCol, a.k, a.t]).toEqual([2, 0, 2])
    expect(a.cp).toEqual([0, 2])
    expect(a.s).toEqual([1, 0])
    expect(analyzeBasis([0, 0], [1, 2], [2, 3]).hasCoords).toBe(false)
  })
  it('both zero: span {0}; coordinates only for b = 0', () => {
    expect(analyzeBasis([0, 0], [0, 0], [0, 0]).hasCoords).toBe(true)
    expect(analyzeBasis([0, 0], [0, 0], [1, 0]).hasCoords).toBe(false)
    expect(analyzeBasis([0, 0], [0, 0], [1, 0]).mode).toBe('point')
  })
  it('coordinates reconstruct b', () => {
    for (const [v1, v2, b] of [[[2, 1], [1, 2], [4, 5]], [[3, -1], [0.5, 2], [-3, 7]]] as const) {
      const a = analyzeBasis([...v1] as [number, number], [...v2] as [number, number], [...b] as [number, number])
      expect(a.c![0] * v1[0] + a.c![1] * v2[0]).toBeCloseTo(b[0], 12)
      expect(a.c![0] * v1[1] + a.c![1] * v2[1]).toBeCloseTo(b[1], 12)
    }
  })
  it('formatting: 2 decimals, true minus, scientific above 99, never −0', () => {
    expect(fmtCoord(1)).toBe('1.00')
    expect(fmtCoord(-4)).toBe('−4.00')
    expect(fmtCoord(-0.001)).toBe('0.00')
    expect(fmtCoord(Number.NaN)).toBe('—')
    expect(fmtCoord(123.456)).toBe('1.23 × 10^2')
    expect(fmtCoord(-1500)).toBe('−1.50 × 10^3')
  })
  it('snap to half-integers', () => {
    expect(snapHalf([1.26, -0.2])).toEqual([1.5, 0])
    expect(Object.is(snapHalf([-0.1, 0])[0], -0)).toBe(false)
  })
})

describe('UC01 ch6 — i6-2 four subspaces of A = u vᵀ', () => {
  const run = (p: { u: [number, number]; v: [number, number]; x: [number, number]; y: [number, number] }) => analyzeFour(p.u, p.v, p.x, p.y)
  it('default', () => {
    const f = run(FOUR_DEFAULT)
    expect(f.A).toEqual([[3, 1], [6, 2]])
    expect(f.rank).toBe(1)
    expect(f.vx).toBe(5)
    expect(f.Ax).toEqual([5, 10])
    expect(f.xr).toEqual([1.5, 0.5])
    expect(f.xn).toEqual([-0.5, 1.5])
    expect(f.AxN).toEqual([0, 0])
    expect(f.vPerp).toEqual([-1, 3])
    expect(f.uPerp).toEqual([-2, 1])
    expect(f.uy).toBe(0)
    expect(f.yInLeftNull).toBe(true)
    expect(f.ATy).toEqual([0, 0])
  })
  it('u along the axes', () => {
    const p = FOUR_PRESETS[1] as (typeof FOUR_PRESETS)[1]
    const f = run(p as never)
    expect(f.A).toEqual([[0, 1], [0, 0]])
    expect(f.Ax).toEqual([3, 0])
    expect(f.xr).toEqual([0, 3])
    expect(f.xn).toEqual([2, 0])
    expect(f.yInLeftNull).toBe(true)
  })
  it('symmetric', () => {
    const f = run(FOUR_PRESETS[2] as never)
    expect(f.A).toEqual([[1, 1], [1, 1]])
    expect(f.Ax).toEqual([4, 4])
    expect(f.xr).toEqual([2, 2])
    expect(f.xn).toEqual([1, -1])
    expect(f.yInLeftNull).toBe(true)
  })
  it('y off the left nullspace: Aᵀy = (u·y) v', () => {
    const f = analyzeFour([1, 2], [3, 1], [1, 2], [1.5, 0])
    expect(f.uy).toBe(1.5)
    expect(f.ATy).toEqual([4.5, 1.5])
    expect(f.yInLeftNull).toBe(false)
  })
  it('rank 0 when u or v is zero; no decomposition, no division', () => {
    const f = analyzeFour([0, 0], [3, 1], [1, 2], [2, -1])
    expect(f.rank).toBe(0)
    expect(f.xr).toBeNull()
    expect(f.A).toEqual([[0, 0], [0, 0]])
    expect(analyzeFour([1, 2], [0, 0], [1, 2], [2, -1]).rank).toBe(0)
  })
  it('v ⊥ and u ⊥ are perpendicular; never −0', () => {
    const f = analyzeFour([-1, 0], [0, -2], [0, 0], [0, 0])
    expect(Object.is(f.vPerp[1], -0)).toBe(false)
    expect(f.A.flat().some((v) => Object.is(v, -0))).toBe(false)
  })
  it('snapClamp and clipRay', () => {
    expect(snapClamp([5.3, -7], 4)).toEqual([4, -4])
    expect(clipRay([12, 6], 12)).toEqual({ p: [12, 6], outside: false })
    expect(clipRay([24, 12], 12)).toEqual({ p: [12, 6], outside: true })
  })
})
