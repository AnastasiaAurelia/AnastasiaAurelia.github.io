import { describe, expect, it } from 'vitest'
import { BASE7, ROMER_SPENDING, ROMER_TAX, autonomous, balancedT, habitResponse, multiplier, rounds, savingCurve, solveCross, solveThrift } from '../uc18/math-ch07'

describe('UC18 ch7 — Keynesian cross', () => {
  it('baseline', () => {
    const s = solveCross(BASE7)!
    expect([s.A, s.k, s.Y, s.C, s.Spr, s.Spu]).toEqual([720, 2.5, 1800, 1100, 400, -100])
    expect(s.balanced).toBe(true)
  })
  it('demand at the marked points of f7-1', () => {
    expect(autonomous(BASE7) + 0.6 * 2000).toBeCloseTo(1920, 9)
    expect(autonomous(BASE7) + 0.6 * 1500).toBeCloseTo(1620, 9)
    expect(autonomous(BASE7) + 0.6 * 2400).toBeCloseTo(2160, 9)
  })
  it('no finite equilibrium at c1 >= 1', () => {
    expect(multiplier(1)).toBeNull()
    expect(solveCross({ ...BASE7, c1: 1.2 })).toBeNull()
  })
  it('negative output is flagged', () => {
    expect(solveCross({ c0: 0, c1: 0.9, I: 0, G: 0, T: 800 })!.meaningful).toBe(false)
  })
  it('balanced budget moves output one for one', () => {
    const G = 450
    const s = solveCross({ ...BASE7, G, T: balancedT(G) })!
    expect(s.Y).toBeCloseTo(1850, 9)
    expect(s.balanced).toBe(true)
  })
})

describe('UC18 ch7 — rounds of spending (f7-2)', () => {
  it('bars and running totals', () => {
    const r = rounds(0.6, 100, 10)
    const bars = [100, 60, 36, 21.6, 12.96, 7.776, 4.6656, 2.79936, 1.679616, 1.0077696, 0.60466176]
    const total = [100, 160, 196, 217.6, 230.56, 238.336, 243.0016, 245.80096, 247.480576, 248.4883456, 249.09300736]
    bars.forEach((b, i) => expect(r.bars[i]).toBeCloseTo(b, 9))
    total.forEach((t, i) => expect(r.total[i]).toBeCloseTo(t, 8))
    expect(r.total[10]).toBeLessThan(250)
    expect(100 / 250).toBeCloseTo(0.4, 12)
  })
})

describe('UC18 ch7 — paradox of thrift (f7-3, i7-2)', () => {
  it('baseline and c0 = 150 with fixed investment', () => {
    const b = solveThrift({ c0: 200, b1: 0 })!
    expect([b.Y, b.C, b.I, b.Spr, b.S, b.intended]).toEqual([1800, 1100, 300, 400, 300, 0])
    const s = solveThrift({ c0: 150, b1: 0 })!
    expect(s.Y).toBeCloseTo(1675, 9)
    expect(s.C).toBeCloseTo(975, 9)
    expect(s.Spr).toBeCloseTo(400, 9)
    expect(s.S - b.S).toBeCloseTo(0, 9)
    expect(s.intended).toBeCloseTo(50, 9)
  })
  it('c0 = 150 with b1 = 0.1', () => {
    const s = solveThrift({ c0: 150, b1: 0.1 })!
    expect(s.Y).toBeCloseTo(1633.3333, 3)
    expect(s.I).toBeCloseTo(283.3333, 3)
    expect(s.Spr).toBeCloseTo(383.3333, 3)
    expect(s.S - 300).toBeCloseTo(-16.6667, 3)
  })
  it('saving curves of f7-3', () => {
    expect(savingCurve(200, 1800)).toBeCloseTo(300, 9)
    expect(savingCurve(200, 1675)).toBeCloseTo(250, 9)
    expect(savingCurve(150, 1800)).toBeCloseTo(350, 9)
    expect(savingCurve(150, 1675)).toBeCloseTo(300, 9)
  })
  it('c1 + b1 >= 1 has no equilibrium', () => {
    expect(solveThrift({ c0: 200, b1: 0.4 })).toBeNull()
  })
})

describe('UC18 ch7 — Romer data and habit formation (f7-4)', () => {
  it('series have twelve quarters', () => {
    expect(ROMER_SPENDING).toHaveLength(12)
    expect(ROMER_TAX).toHaveLength(12)
  })
  it('habit response', () => {
    const h = habitResponse(0.3, 0.5, 40)
    expect(h[0]).toBeCloseTo(1.1765, 4)
    expect(h[1]).toBeCloseTo(1.2803, 4)
    expect(h[2]).toBeCloseTo(1.3413, 4)
    expect(h[39]).toBeCloseTo(1 / 0.7, 6)
  })
  it('a = 1 reproduces Model 1 at once', () => {
    expect(habitResponse(0.3, 1, 3)[0]).toBeCloseTo(1 / 0.7, 12)
  })
})
