import { describe, expect, it } from 'vitest'
import { ALL_SUBSETS, DIAG_DEFAULT, analyzeDiagonal, bToSet, copyBIntoRow, diagonal, flippedDiagonal, infFromSup, rowCode, stepInfo } from '../uc06/math-ch02'

const close = (a: number | null, b: number, tol = 1e-8) => expect(Math.abs((a ?? NaN) - b)).toBeLessThan(tol)

describe('UC06 ch2 — f2-1 / i2-1 diagonal set', () => {
  it('defaults: diagonal 1 0 1 0, B = {2, 4}, k = 4, missed 12', () => {
    const a = analyzeDiagonal(DIAG_DEFAULT)
    expect(a.diag).toEqual([1, 0, 1, 0])
    expect(a.b).toEqual([0, 1, 0, 1])
    expect(a.bSet).toEqual([2, 4])
    expect(a.k).toBe(4)
    expect(a.missed).toBe(12)
    expect(a.bIsValue).toBe(false)
  })
  it('B is never a value of g (all 2^16 matrices)', () => {
    for (let code = 0; code < 1 << 16; code++) {
      const m = Array.from({ length: 4 }, (_, x) => Array.from({ length: 4 }, (_, y) => (code >> (x * 4 + y)) & 1))
      const a = analyzeDiagonal(m)
      expect(a.bIsValue).toBe(false)
      m.forEach((row, x) => expect(row[x]).not.toBe(a.b[x]))
    }
  }, 30_000)
  it('equal rows give k = 1 and 15 missed; empty / full B', () => {
    const same = Array.from({ length: 4 }, () => [1, 0, 1, 0])
    expect(analyzeDiagonal(same).k).toBe(1)
    expect(analyzeDiagonal(same).missed).toBe(15)
    const ones = Array.from({ length: 4 }, () => [1, 1, 1, 1])
    expect(bToSet(analyzeDiagonal(ones).b)).toEqual([])
    const zeros = Array.from({ length: 4 }, () => [0, 0, 0, 0])
    expect(bToSet(analyzeDiagonal(zeros).b)).toEqual([1, 2, 3, 4])
  })
  it('copying B into row x flips that diagonal entry and moves B', () => {
    for (let x = 0; x < 4; x++) {
      const before = analyzeDiagonal(DIAG_DEFAULT)
      const next = copyBIntoRow(DIAG_DEFAULT, x)
      expect(next[x]).toEqual(before.b)
      expect(diagonal(next)[x]).toBe(before.b[x])
      expect(flippedDiagonal(next)[x]).toBe(1 - before.b[x])
      expect(analyzeDiagonal(next).bCode).not.toBe(before.bCode)
    }
  })
  it('subset list is 0000…1111 and default values are four of them', () => {
    expect(ALL_SUBSETS).toHaveLength(16)
    expect(ALL_SUBSETS[0]).toBe('0000')
    expect(ALL_SUBSETS[15]).toBe('1111')
    expect(DIAG_DEFAULT.map(rowCode)).toEqual(['1100', '0010', '1011', '0000'])
  })
})

describe('UC06 ch2 — i2-2 the step h', () => {
  it('square, x = 1.4', () => {
    const s = stepInfo(1.4, 2)
    expect(s.kind).toBe('below')
    close(s.xn, 1.96)
    close(s.h, 0.00526316)
    close(s.point, 1.40526316)
    close(s.pointN, 1.97476454)
    close(s.bound, 1.98)
  })
  it('square, x = 1.5', () => {
    const s = stepInfo(1.5, 2)
    expect(s.kind).toBe('above')
    close(s.h, 0.08333333)
    close(s.point, 1.41666667)
    close(s.pointN, 2.00694444)
  })
  it('cube, x = 1.25 and x = 1.3', () => {
    const a = stepInfo(1.25, 3)
    close(a.h, 0.00248344)
    close(a.point, 1.25248344)
    close(a.pointN, 1.96478929)
    close(a.bound, 1.9765625)
    const b = stepInfo(1.3, 3)
    expect(b.kind).toBe('above')
    close(b.h, 0.03885602)
    close(b.point, 1.26114398)
    close(b.pointN, 2.00582952)
  })
  it('the proof inequalities hold on the whole domain (step 0.001), never NaN', () => {
    for (const n of [2, 3] as const) {
      for (let i = 500; i <= 2500; i++) {
        const x = i / 1000
        const s = stepInfo(x, n)
        expect(Number.isFinite(s.h ?? 0)).toBe(true)
        if (s.kind === 'below') {
          expect(s.pointN as number).toBeLessThan((s.bound as number) + 1e-12)
          expect(s.bound as number).toBeLessThan(2)
        } else if (s.kind === 'above') {
          expect(s.pointN as number).toBeGreaterThan(2)
          expect(s.point as number).toBeGreaterThan(0)
          expect(s.point as number).toBeLessThan(x)
        }
      }
    }
  })
  it('x^n = 2 to machine precision reports "exact" and no h', () => {
    const s = stepInfo(Math.SQRT2, 2)
    expect(s.kind).toBe('exact')
    expect(s.h).toBeNull()
  })
})

describe('UC06 ch2 — f2-4', () => {
  it('inf A = −sup(−A) = 1', () => expect(infFromSup(-1)).toBe(1))
})
