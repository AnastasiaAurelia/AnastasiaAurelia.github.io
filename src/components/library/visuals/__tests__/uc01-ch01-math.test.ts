import { describe, expect, it } from 'vitest'
import { analyzeCombination, analyzeSystem, clipLine, combine, lawOfCosines, parallelDistance, projectOnLine, rowLine, SYSTEM_PRESETS, trimNum } from '../uc01/math-ch01'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC01 ch1 — i1-1 combination explorer', () => {
  const base = { v: [3, 1] as [number, number], w: [1, 2] as [number, number], c: 2, d: 1, b: [7, 4] as [number, number], showTarget: true }
  it('defaults match the spec: r = (7, 4), D = 5, c* = 2, d* = 1', () => {
    const a = analyzeCombination(base)
    expect(a.r).toEqual([7, 4])
    expect(a.D).toBe(5)
    expect(a.mode).toBe('plane')
    close(a.star!.c, 2)
    close(a.star!.d, 1)
    expect(a.reached).toBe(true)
    expect(a.outsideSlider).toBe(false)
  })
  it('flags coefficients outside the slider range', () => {
    const a = analyzeCombination({ ...base, b: [8, 8] })
    expect(a.outsideSlider).toBe(true)
  })
  it('D = 0 collapses to one line; no division by D', () => {
    const a = analyzeCombination({ ...base, w: [1.5, 0.5] })
    expect(a.mode).toBe('line')
    expect(a.star).toBeNull()
    expect(a.lineDir).toEqual([3, 1])
    expect(a.targetLine).toMatch(/off the line/)
    expect(analyzeCombination({ ...base, w: [1.5, 0.5], b: [6, 2] }).targetLine).toMatch(/lies on the line/)
  })
  it('v = 0 and w nonzero uses w as the line direction', () => {
    const a = analyzeCombination({ ...base, v: [0, 0] })
    expect(a.mode).toBe('line')
    expect(a.lineDir).toEqual([1, 2])
  })
  it('both zero', () => {
    const a = analyzeCombination({ ...base, v: [0, 0], w: [0, 0] })
    expect(a.mode).toBe('zero')
    expect(a.targetLine).toBe('reachable only if b = 0')
    expect(analyzeCombination({ ...base, v: [0, 0], w: [0, 0], b: [0, 0] }).targetLine).toMatch(/every c and d/)
  })
  it('combine', () => expect(combine(2, [3, 1], 1, [1, 2])).toEqual([7, 4]))
})

describe('UC01 ch1 — i1-2 row/column pictures', () => {
  it('default: D = −5, x = 2, y = 1, check (4, 7)', () => {
    const s = analyzeSystem([[1, 2], [3, 1]], [4, 7])
    expect(s.kind).toBe('unique')
    expect(s.D).toBe(-5)
    close(s.solution![0], 2)
    close(s.solution![1], 1)
    close(s.check![0], 4)
    close(s.check![1], 7)
  })
  it('parallel preset: no solution', () => {
    const s = analyzeSystem(SYSTEM_PRESETS.parallel.A, SYSTEM_PRESETS.parallel.b)
    expect(s.kind).toBe('none')
    expect(s.solution).toBeNull()
    expect(s.columnLineDir).toEqual([1, 2])
  })
  it('same-line preset: infinitely many', () => {
    expect(analyzeSystem(SYSTEM_PRESETS.same.A, SYSTEM_PRESETS.same.b).kind).toBe('infinite')
  })
  it('zero row gives the 0 = b note and is not drawn', () => {
    const s = analyzeSystem([[0, 0], [1, 2]], [1, 3])
    expect(s.kind).toBe('none')
    expect(s.rowDrawn).toEqual([false, true])
    expect(s.rowNotes[0]).toBe('Equation 1 reads 0 = 1, which no point satisfies.')
    const t = analyzeSystem([[0, 0], [1, 2]], [0, 3])
    expect(t.kind).toBe('infinite')
    expect(t.rowNotes[0]).toBe('Equation 1 reads 0 = 0, which every point satisfies.')
  })
  it('A = 0', () => {
    expect(analyzeSystem([[0, 0], [0, 0]], [0, 0]).status).toBe('Every (x, y) is a solution: both equations read 0 = 0.')
    expect(analyzeSystem([[0, 0], [0, 0]], [1, 0]).status).toBe('No solution: an equation reads 0 = a nonzero number.')
  })
  it('row line passes through the closest point', () => {
    const l = rowLine(1, 2, 4)!
    close(l.p[0], 0.8)
    close(l.p[1], 1.6)
    expect(rowLine(0, 0, 4)).toBeNull()
  })
  it('clipLine clips to the box', () => {
    const [a, b] = clipLine([0, 0], [1, 1], [-8, 8], [-8, 8])!
    expect(a).toEqual([-8, -8])
    expect(b).toEqual([8, 8])
    expect(clipLine([20, 20], [1, 0], [-8, 8], [-8, 8])).toBeNull()
  })
})

describe('UC01 ch1 — static figures', () => {
  it('f1-2 law of cosines (ch01_verify.py numbers)', () => {
    const L = lawOfCosines([4, 1], [1, 3])
    expect(L.diff).toEqual([3, -2])
    expect([L.vw, L.vv, L.ww, L.dd, L.rhs]).toEqual([7, 17, 10, 13, 13])
    close(L.alpha, 0.244979, 1e-6)
    close(L.beta, 1.249046, 1e-6)
    close(L.theta, 1.004067, 1e-6)
    close(L.thetaDeg, 57.529, 1e-3)
    close(L.cosTheta, 0.536875, 1e-6)
  })
  it('f1-3 parallel distance ≈ 1.118', () => close(parallelDistance([1, 2], 4, 1.5), 5 / (2 * Math.sqrt(5)) * 1, 1e-9))
  it('f1-4 projection of (1, 3) onto (2, 1): foot (2, 1), gap √5', () => {
    const p = projectOnLine([1, 3], [2, 1])
    close(p.foot[0], 2)
    close(p.foot[1], 1)
    close(p.gap, Math.sqrt(5))
  })
  it('trimNum uses a true minus and never −0', () => {
    expect(trimNum(-2)).toBe('−2')
    expect(trimNum(-0.0001)).toBe('0')
    expect(trimNum(0.6666)).toBe('0.667')
  })
})
