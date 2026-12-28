import { describe, expect, it } from 'vitest'
import {
  CHORD_FNS, DAVID_POLY, F14_MAX3, SHIFT_PLAN, chordTest, coverageThirds, davidState, davidStatusText, dietCost, dietTotals, maxScore, maxTime, shiftCovers, thirdsText,
} from '../uc07/math-ch01'

describe('UC07 ch1 — f1-1 Max', () => {
  it('scores and oven time of the marked plans', () => {
    expect(maxScore(10, 10)).toBe(90)
    expect(maxTime(10, 10)).toBe(50)
    expect(maxTime(10, 15)).toBe(65)
    expect(maxScore(30, 0)).toBe(120)
    expect(maxTime(30, 0)).toBe(60)
  })
})

describe('UC07 ch1 — i1-1 David', () => {
  it('defaults: profit 160, slacks 0, 0, 10, 20, 10, feasible, gap 0', () => {
    const s = davidState(20, 20)
    expect(s.profit).toBe(160)
    expect(s.rows.map((r) => r.slack)).toEqual([0, 0, 10, 20, 10])
    expect(s.rows.map((r) => r.status)).toEqual(['tight', 'tight', 'slack', 'slack', 'slack'])
    expect(davidStatusText(s)).toBe('Feasible')
    expect(s.gap).toBe(0)
  })
  it('infeasible plans name the violated constraints and have no gap', () => {
    const s = davidState(40, 20)
    expect(s.feasible).toBe(false)
    expect(davidStatusText(s)).toBe('Infeasible: violates gathering, smoothing, delivery')
    expect(s.gap).toBeNull()
    expect(davidStatusText(davidState(55, 40))).toContain('kit demand')
  })
  it('corner profits of the polygon', () => {
    expect(DAVID_POLY.map(([k, s]) => Number((3 * k + 5 * s).toFixed(2)))).toEqual([0, 120, 153.33, 160, 150])
    for (const [k, s] of DAVID_POLY) expect(davidState(k, s).feasible).toBe(true)
  })
  it('the delivery line never touches the polygon region (max K + S is 40 < 50)', () => {
    expect(Math.max(...DAVID_POLY.map(([k, s]) => k + s))).toBeLessThan(50)
  })
})

describe('UC07 ch1 — f1-3 shift grid', () => {
  it('rows follow the chapter and each row and column has five cells', () => {
    const row = (j: number) => Array.from({ length: 7 }, (_, t) => (shiftCovers(j, t + 1) ? 1 : 0))
    expect(row(1)).toEqual([1, 1, 1, 1, 1, 0, 0])
    expect(row(4)).toEqual([1, 0, 0, 1, 1, 1, 1])
    expect(row(7)).toEqual([1, 1, 1, 1, 0, 0, 1])
    for (let j = 1; j <= 7; j++) expect(row(j).reduce<number>((a, b) => a + b, 0)).toBe(5)
    for (let t = 1; t <= 7; t++) expect(Array.from({ length: 7 }, (_, j) => (shiftCovers(j + 1, t) ? 1 : 0)).reduce<number>((a, b) => a + b, 0)).toBe(5)
  })
  it('optimal plan coverage 17, 44/3, 15, 19, 19, 16, 11 with 67/3 workers', () => {
    const cov = Array.from({ length: 7 }, (_, t) => thirdsText(coverageThirds(t + 1)))
    expect(cov).toEqual(['17', '44/3', '15', '19', '19', '16', '11'])
    expect(SHIFT_PLAN.reduce((a, b) => a + b, 0)).toBeCloseTo(67 / 3, 12)
  })
})

describe('UC07 ch1 — f1-4 / i1-2 chords', () => {
  const [sq, abs, cube, sqrt, mx] = CHORD_FNS
  it('f1-4 numbers', () => {
    expect(chordTest(sq, 1, 5, 0.5)).toMatchObject({ w: 3, fw: 9, chord: 13, holds: true })
    expect(chordTest(cube, -2, 0, 0.5)).toMatchObject({ w: -1, fw: -1, chord: -4, holds: false })
    expect([F14_MAX3(1), F14_MAX3(5), F14_MAX3(3)]).toEqual([4, 7, 3])
    expect(chordTest(mx, 1, 5, 0.5)).toMatchObject({ w: 3, fw: 3, chord: 5.5, holds: true })
  })
  it('defaults of every function', () => {
    expect(CHORD_FNS.map((f) => [f.x0, f.y0])).toEqual([[1, 5], [-3, 2], [-2, 0], [1, 9], [1, 5]])
    expect(chordTest(abs, -3, 2, 0.5).holds).toBe(true)
    expect(chordTest(sqrt, 1, 9, 0.5)).toMatchObject({ w: 5, holds: false })
  })
  it('x = y flags coincidence and the inequality is an equality', () => {
    const r = chordTest(sq, 2, 2, 0.3)
    expect(r.coincide).toBe(true)
    expect(r.fw).toBeCloseTo(r.chord, 12)
    expect(r.holds).toBe(true)
  })
  it('lambda 0 and 1 reproduce the end points', () => {
    expect(chordTest(cube, -2, 0, 1)).toMatchObject({ w: -2, fw: -8, chord: -8, holds: true })
    expect(chordTest(cube, -2, 0, 0)).toMatchObject({ w: 0, fw: 0, chord: 0 })
  })
})

describe('UC07 ch1 — f1-5 diet spreadsheet', () => {
  it('SUMPRODUCT values', () => {
    expect(dietCost()).toBe(410)
    expect(dietTotals()).toEqual([1140, 42, 15, 8])
  })
})
