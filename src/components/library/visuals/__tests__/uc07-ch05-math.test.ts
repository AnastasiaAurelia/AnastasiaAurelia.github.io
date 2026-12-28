import { describe, expect, it } from 'vitest'
import {
  BASEBALL, BLUFF, GAME22_DEFAULT, MIX_DEFAULT, RUNNING_GAME, TUTORIAL_GAME, V_STAR, X_STAR, analyse22, baseballEnvelope, bluffEnvelope, columnPayoffs, fraction, gOf, guarantee,
  hOf, isPureMix, L1, L2, linkMix, projectToTriangle, pureAnalysis, yRange22,
} from '../uc07/math-ch05'

const near = (a: number, b: number, d = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(d)

describe('UC07 ch5 — saddle points (f5-1)', () => {
  it('tutorial game: floors −2, 1, −1; ceilings 2, 2, 1; saddle (row 2, column 3) value 1', () => {
    const a = pureAnalysis(TUTORIAL_GAME)
    expect(a.floors).toEqual([-2, 1, -1])
    expect(a.ceilings).toEqual([2, 2, 1])
    expect(a.maximin).toBe(1)
    expect(a.minimax).toBe(1)
    expect(a.saddles).toEqual([{ row: 1, col: 2, value: 1 }])
    expect(a.bestRows).toEqual([1])
    expect(a.bestCols).toEqual([2])
  })
  it('running game: floors −2, −1, −2; ceilings 2, 1, 2; maximin −1 < minimax 1; no saddle', () => {
    const a = pureAnalysis(RUNNING_GAME)
    expect(a.floors).toEqual([-2, -1, -2])
    expect(a.ceilings).toEqual([2, 1, 2])
    expect(a.maximin).toBe(-1)
    expect(a.minimax).toBe(1)
    expect(a.hasSaddle).toBe(false)
    expect(a.saddles).toEqual([])
    expect(a.bestRows).toEqual([1])
    expect(a.bestCols).toEqual([1])
  })
})

describe('UC07 ch5 — mixing three rows (i5-1)', () => {
  it('uniform mixture: E = (1/3, 0, 0), guarantee 0, shortfall 1/9', () => {
    const e = columnPayoffs(1 / 3, 1 / 3)
    near(e[0], 1 / 3)
    near(e[1], 0)
    near(e[2], 0)
    near(guarantee(1 / 3, 1 / 3), 0)
    near(V_STAR - guarantee(1 / 3, 1 / 3), 1 / 9)
  })
  it('default 0.3333 readouts: 0.333, 0.000, 0.000, g = 0.000', () => {
    const e = columnPayoffs(MIX_DEFAULT, MIX_DEFAULT)
    expect(e[0].toFixed(3)).toBe('0.333')
    expect(Math.abs(e[1]).toFixed(3)).toBe('0.000')
    expect(Math.abs(e[2]).toFixed(3)).toBe('0.000')
  })
  it('optimum x* = (7/18, 5/18, 1/3): all three payoffs equal 1/9', () => {
    const e = columnPayoffs(X_STAR[0], X_STAR[1])
    e.forEach((v) => near(v, 1 / 9))
    near(guarantee(X_STAR[0], X_STAR[1]), V_STAR)
    near(X_STAR[0], 0.388888888888, 1e-9)
    near(X_STAR[1], 0.277777777777, 1e-9)
  })
  it('no mixture beats 1/9 (grid search over the triangle)', () => {
    let best = -Infinity
    for (let i = 0; i <= 200; i++) for (let j = 0; i + j <= 200; j++) best = Math.max(best, guarantee(i / 200, j / 200))
    expect(best).toBeLessThanOrEqual(V_STAR + 1e-12)
    expect(best).toBeGreaterThan(V_STAR - 0.01)
  })
  it('x = (0, 0) is pure row 3: E = (1, 0, −2), guarantee −2', () => {
    expect(columnPayoffs(0, 0)).toEqual([1, 0, -2])
    expect(guarantee(0, 0)).toBe(-2)
    expect(isPureMix(0, 0)).toBe(true)
    expect(isPureMix(1 / 3, 1 / 3)).toBe(false)
  })
  it('linking: the other coordinate is reduced so that x1 + x2 = 1', () => {
    expect(linkMix(0.8, 0.5, 'x1')).toEqual({ x1: 0.8, x2: 0.2, cut: true })
    expect(linkMix(0.5, 0.8, 'x2')).toEqual({ x1: 0.2, x2: 0.8, cut: true })
    expect(linkMix(0.3, 0.3, 'x1').cut).toBe(false)
  })
  it('drag projection stays inside the triangle', () => {
    for (const [p, q] of [[1, 1], [0.9, 0.9], [-1, 0.5], [0.2, 2], [0.4, 0.4]] as const) {
      const [a, b] = projectToTriangle(p, q)
      expect(a).toBeGreaterThanOrEqual(0)
      expect(b).toBeGreaterThanOrEqual(0)
      expect(a + b).toBeLessThanOrEqual(1 + 1e-9)
    }
    expect(projectToTriangle(1, 1)).toEqual([0.5, 0.5])
    expect(projectToTriangle(0.4, 0.4)).toEqual([0.4, 0.4])
  })
})

describe('UC07 ch5 — 2×2 games (f5-2, i5-2)', () => {
  const g = GAME22_DEFAULT
  it('library game defaults: L1(0.5) = 0.5, L2(0.5) = −0.5, g = −0.5', () => {
    near(L1(g, 0.5), 0.5)
    near(L2(g, 0.5), -0.5)
    near(gOf(g, 0.5), -0.5)
  })
  it('floors −2, −2; ceilings 3, 1; maximin −2; minimax 1; no saddle; p* = q* = 3/8, v = −1/8', () => {
    const a = analyse22(g)
    expect(a.pure.floors).toEqual([-2, -2])
    expect(a.pure.ceilings).toEqual([3, 1])
    expect(a.pure.maximin).toBe(-2)
    expect(a.pure.minimax).toBe(1)
    expect(a.mixed).not.toBeNull()
    near(a.mixed!.p, 0.375)
    near(a.mixed!.q, 0.375)
    near(a.mixed!.v, -0.125)
    expect([a.mixed!.pFr, a.mixed!.qFr, a.mixed!.vFr]).toEqual(['3/8', '3/8', '-1/8'])
    near(a.value, -0.125)
    near(a.optP.lo, 0.375)
    near(a.optP.hi, 0.375)
  })
  it('f5-2 key points: crossing (3/8, −1/8), p = 1/2 guarantees −1/2, y = 1/3 gives R 0', () => {
    near(L1(g, 0.375), -0.125)
    near(L2(g, 0.375), -0.125)
    near(gOf(g, 0), -2)
    near(gOf(g, 1), -2)
    near(hOf(g, 1 / 3), 0)
    near(hOf(g, 0.375), -0.125)
    near(hOf(g, 0), 1)
    near(hOf(g, 1), 3)
  })
  it('Odd/Even style game [[−1, 1], [1, −1]]… and the textbook value 1/12 game: p*, v by the formulas', () => {
    const a = analyse22({ a: -3, b: 4, c: 2, d: -1 })
    // D = −3 − 1 − 4 − 2 = −10 → p* = (d − c)/D = (−3)/−10; lowest-terms fractions
    expect(a.D).toBe(-10)
    near(a.mixed!.p, 0.3)
    expect(a.mixed!.pFr).toBe('3/10')
    expect(fraction(1, -2)).toBe('-1/2')
    expect(fraction(4, 2)).toBe('2')
  })
  it('saddle point: peak at an endpoint, no crossing formulas', () => {
    const a = analyse22({ a: 2, b: 3, c: 1, d: 0 })
    // floors 2, 0; ceilings 2, 3 → saddle (row 1, column 1) value 2
    expect(a.pure.hasSaddle).toBe(true)
    expect(a.mixed).toBeNull()
    expect(a.pure.saddles).toEqual([{ row: 0, col: 0, value: 2 }])
    expect(a.bestP).toBe(1)
    near(a.value, 2)
    const b = analyse22({ a: 0, b: 1, c: 3, d: 2 })
    expect(b.bestP).toBe(0)
  })
  it('several saddle points are all listed; flat envelope gives an optimal interval', () => {
    const a = analyse22({ a: 1, b: 1, c: 1, d: 1 })
    expect(a.pure.saddles).toHaveLength(4)
    expect(a.parallel).toBe(true)
    expect(a.optP).toEqual({ lo: 0, hi: 1 })
    near(a.value, 1)
  })
  it('D = 0 never divides', () => {
    const a = analyse22({ a: 2, b: 1, c: 1, d: 0 })
    expect(a.D).toBe(0)
    expect(a.mixed).toBeNull()
    expect(Number.isFinite(a.value)).toBe(true)
    near(a.bestP, 1)
  })
  it('plot range follows the entries', () => {
    expect(yRange22(g)).toEqual([-3, 4])
  })
})

describe('UC07 ch5 — applications (f5-3)', () => {
  it('baseball: envelope is the high outside fastball on [0, 1], maximum 0.3 at p = 1', () => {
    for (let i = 0; i <= 100; i++) {
      const p = i / 100
      near(baseballEnvelope(p), BASEBALL.outsideFast(p))
    }
    near(baseballEnvelope(1), 0.3)
    near(BASEBALL.insideFast(0), 0.5)
    near(BASEBALL.insideFast(1), 0.3)
    near(BASEBALL.insideCurve(1), 0.4)
  })
  it('bluffing: lines cross at y = 1/3 with value 100/3', () => {
    near(BLUFF.accept(1 / 3), 100 / 3)
    near(BLUFF.decline(1 / 3), 100 / 3)
    near(bluffEnvelope(0), 0)
    near(bluffEnvelope(1), 0)
    let best = 0
    for (let i = 0; i <= 3000; i++) best = Math.max(best, bluffEnvelope(i / 3000))
    near(best, 100 / 3, 1e-9)
  })
})
