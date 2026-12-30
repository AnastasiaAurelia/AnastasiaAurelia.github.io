import { describe, expect, it } from 'vitest'
import { pieAngles, pieShares } from '../uc13/math-ch02'
import { F31, F33, I31_DEFAULT, I32_DEFAULT, REGIMES, afterTax, chordValue, fourSlicePie, marginalCost, overhang, raceWinner, round2, roundHalfUp, shareholderNpv, taxPie, tradeoff, valueL } from '../uc13/math-ch03'

describe('UC13 ch3 f3-1 tax pie', () => {
  it('all equity and debt of 500', () => {
    const a = taxPie(F31.x, F31.rate, F31.t, 0)
    expect(a.equity).toBeCloseTo(700, 9)
    expect(a.government).toBeCloseTo(300, 9)
    const b = taxPie(F31.x, F31.rate, F31.t, 500)
    expect(b.equity).toBeCloseTo(350, 9)
    expect(b.government).toBeCloseTo(150, 9)
    expect(b.equity + b.debt).toBeCloseTo(850, 9)
    expect(b.debt + b.equity + b.government).toBeCloseTo(1000, 9)
    expect(pieAngles([700, 300]).map((v) => Number(v.toFixed(6)))).toEqual([252, 108])
    expect(pieAngles([500, 350, 150]).map((v) => Number(v.toFixed(6)))).toEqual([180, 126, 54])
  })
})

describe('UC13 ch3 f3-2 four regimes', () => {
  it('bar heights as printed', () => {
    const want = [[69, 66, 45.54], [60, 65, 39], [61, 52, 39.65], [61, 58.5, 39.65]]
    REGIMES.forEach((r, i) => afterTax(r).forEach((v, k) => expect(v).toBeCloseTo(want[i][k], 9)))
  })
  it('debt wins three of the four races', () => {
    expect(REGIMES.map(raceWinner)).toEqual([0, 1, 0, 0])
  })
})

describe('UC13 ch3 i3-1 debt overhang', () => {
  it('defaults', () => {
    const o = overhang(I31_DEFAULT)
    expect(round2(o.npv)).toBe(5)
    expect(round2(o.shareholders)).toBe(-10)
    expect(round2(o.creditors)).toBe(15)
    expect(o.tax!).toBeCloseTo(0.5, 9)
    expect(o.maxF).toBe(31)
    expect(o.decision).toBe('overhang')
    expect(o.npv).toBeCloseTo(o.shareholders + o.creditors, 9)
    expect(o.table).toHaveLength(4)
    expect(o.table[3]).toMatchObject({ project: 'Yes', state: 'Bad', assets: 53, creditors: 53 > 60 ? 60 : 53, shareholders: 0 })
  })
  it('q = 2/3 gives 28.25', () => {
    expect(overhang({ ...I31_DEFAULT, q: 2 / 3 }).maxF).toBe(28.25)
  })
  it('identity holds across the range and at the boundaries q = 0, 1', () => {
    for (const f of [0, 20, 60, 140, 200]) for (const q of [0, 0.3, 1]) for (const c of [0, 33, 80]) {
      const o = overhang({ f, q, i: 25, c })
      expect(o.npv).toBeCloseTo(o.shareholders + o.creditors, 9)
      expect(Number.isFinite(o.shareholders)).toBe(true)
    }
  })
  it('edge cases: C = 0, F = 0, none, non-positive NPV, indifference', () => {
    expect(overhang({ ...I31_DEFAULT, c: 0 }).tax).toBeNull()
    const nodebt = overhang({ ...I31_DEFAULT, f: 0 })
    expect(nodebt.creditors).toBe(0)
    expect(nodebt.decision).toBe('accept')
    expect(overhang({ ...I31_DEFAULT, i: 40 }).maxF).toBeNull()
    expect(overhang({ ...I31_DEFAULT, i: 40 }).decision).toBe('efficient-reject')
    expect(overhang({ ...I31_DEFAULT, f: 31 }).decision).toBe('indifferent')
  })
  it('shareholders NPV never rises with face value', () => {
    let prev = Infinity
    for (let f = 0; f <= 200; f += 1) {
      const v = shareholderNpv(f, 0.5, 25, 33)
      expect(v).toBeLessThanOrEqual(prev + 1e-9)
      prev = v
    }
  })
})

describe('UC13 ch3 f3-3 asset substitution', () => {
  it('chord values 30 and 65, equity up and debt down', () => {
    const debt = (v: number) => Math.min(v, F33.face)
    const eq = (v: number) => Math.max(v - F33.face, 0)
    expect(chordValue(eq, 60, 165, 95)).toBeCloseTo(30, 9)
    expect(chordValue(debt, 60, 165, 95)).toBeCloseTo(65, 9)
    expect(eq(100)).toBe(25)
    expect(debt(100)).toBe(75)
    expect(F33.pHigh * 165 + (1 - F33.pHigh) * 60).toBeCloseTo(95, 9)
  })
})

describe('UC13 ch3 trade-off model (f3-4, f3-5, i3-2)', () => {
  it('check values of f3-4', () => {
    const p = I32_DEFAULT
    expect(valueL(150, p)).toBeCloseTo(1038.4375, 9)
    expect(valueL(200, p)).toBeCloseTo(1045, 9)
    expect(valueL(360, p)).toBeCloseTo(1045, 9)
    expect(valueL(400, p)).toBeCloseTo(1040, 9)
    expect(valueL(600, p)).toBeCloseTo(985, 9)
    expect(valueL(640, p)).toBeCloseTo(968, 9)
    expect(valueL(280, p)).toBeCloseTo(1049, 9)
    expect(marginalCost(280, p)).toBeCloseTo(0.35, 12)
  })
  it('defaults of i3-2', () => {
    const o = tradeoff(I32_DEFAULT)
    expect(o.dStar).toBeCloseTo(280, 9)
    expect(o.shield).toBeCloseTo(98, 9)
    expect(o.distress).toBeCloseTo(49, 9)
    expect(o.vStar).toBeCloseTo(1049, 9)
    expect(o.prob).toBeCloseTo(0.1225, 12)
    expect(o.ratio).toBeCloseTo(0.2669, 4)
    expect(roundHalfUp(o.ratio * 100, 2)).toBe(26.69)
  })
  it('Lbar = 0.40', () => {
    const o = tradeoff({ ...I32_DEFAULT, lbar: 0.4 })
    expect(o.dStar).toBeCloseTo(70, 9)
    expect(o.shield).toBeCloseTo(24.5, 9)
    expect(o.distress).toBeCloseTo(12.25, 9)
    expect(o.vStar).toBeCloseTo(1012.25, 9)
    expect(roundHalfUp(o.vStar, 1)).toBe(1012.3)
  })
  it('optimum maximises V_L; edge cases', () => {
    for (const t of [0.1, 0.35, 0.5]) for (const c of [0.2, 0.4, 0.8]) for (const lbar of [0.2, 0.6, 1]) {
      const p = { t, c, lbar }
      const o = tradeoff(p)
      if (!o.hasOptimum) continue
      expect(valueL(o.dStar, p)).toBeCloseTo(o.vStar, 9)
      expect(valueL(o.dStar, p)).toBeGreaterThanOrEqual(valueL(o.dStar * 0.9, p))
      expect(valueL(o.dStar, p)).toBeGreaterThanOrEqual(valueL(o.dStar * 1.1, p))
    }
    const none = tradeoff({ t: 0, c: 0.4, lbar: 0.8 })
    expect(none).toMatchObject({ noTax: true, dStar: 0, vStar: 1000, hasOptimum: false })
    const runaway = tradeoff({ t: 0.5, c: 0.05, lbar: 1 })
    expect(runaway.hasOptimum).toBe(false)
    expect(runaway.noTax).toBe(false)
  })
  it('four-slice pie at the optimum', () => {
    const s = fourSlicePie()
    expect(s.pretax).toBeCloseTo(1538.46, 2)
    expect(s.debt).toBeCloseTo(280, 9)
    expect(s.equity).toBeCloseTo(769, 9)
    expect(s.government).toBeCloseTo(440.46, 2)
    expect(s.destroyed).toBeCloseTo(49, 9)
    const v = [s.equity, s.debt, s.government, s.destroyed]
    expect(v.reduce((a, b) => a + b, 0)).toBeCloseTo(s.pretax, 6)
    const sh = pieShares(v)
    expect(sh[0]).toBeCloseTo(49.985, 2)
    expect(sh.slice(1).map((x) => Number(x.toFixed(2)))).toEqual([18.2, 28.63, 3.19])
    expect(pieAngles(v).map((x) => Number(x.toFixed(2)))).toEqual([179.95, 65.52, 103.07, 11.47])
  })
})
