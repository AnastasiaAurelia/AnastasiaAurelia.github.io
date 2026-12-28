import { describe, expect, it } from 'vitest'
import { f132ContourY, f132Potential } from '../uc04/math-ch13'

describe('f13-2 contour labels: f132ContourY solves x²y + y³ = level', () => {
  it('lies on the level curve for every labelled level', () => {
    for (const level of [2, 4, 6, 8, 10]) {
      const y = f132ContourY(level, 1.3)
      expect(y).not.toBeNull()
      expect(f132Potential(1.3, y as number)).toBeCloseTo(level, 9)
    }
  })
  it('passes through the known points (0, 2) for f = 8 and (1, 2) for f = 10', () => {
    expect(f132ContourY(8, 0)).toBeCloseTo(2, 9)
    expect(f132ContourY(10, 1)).toBeCloseTo(2, 9)
  })
  it('returns null when the level is below f(x, 0)', () => {
    expect(f132ContourY(-1, 1)).toBeNull()
  })
})
