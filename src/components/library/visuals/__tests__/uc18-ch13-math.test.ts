import { describe, expect, it } from 'vitest'
import { DEFEND_LIMIT, MF_BASE, defendOrDevalue, f131Lines, f132, f133, isCurve, lmCurve, mfFlags, solveMf, uipE } from '../uc18/math-ch13'

describe('UC18 ch13 — f13-1 demand for domestic goods', () => {
  it('lines, equilibrium and trade deficit', () => {
    const f = f131Lines()
    expect(f.zA).toBe(280)
    expect(f.zS).toBeCloseTo(0.7, 12)
    expect(f.zzA).toBe(390)
    expect(f.zzS).toBeCloseTo(0.4, 12)
    expect(f.yEq).toBeCloseTo(650, 9)
    expect(f.zAtEq).toBeCloseTo(735, 9)
    expect(f.gap).toBeCloseTo(85, 9)
    expect(f.imports).toBeCloseTo(185, 9)
    expect(f.exports).toBe(100)
    expect(f.imports - f.exports).toBeCloseTo(f.gap, 9)
    expect(f.yCross).toBeCloseTo(366.667, 3)
    expect(f.multiplier).toBeCloseTo(1.6667, 4)
  })
})

describe('UC18 ch13 — baseline, f13-2, i13-1', () => {
  it('baseline float and peg coincide: Y = 975, i = 5 %, E = 1, NX = 2.5', () => {
    for (const r of ['float', 'fixed'] as const) {
      const s = solveMf(r, MF_BASE)
      expect(s.Y).toBeCloseTo(975, 9)
      expect(s.i).toBeCloseTo(0.05, 12)
      expect(s.E).toBeCloseTo(1, 12)
      expect(s.M).toBeCloseTo(175, 9)
      expect(s.NX).toBeCloseTo(2.5, 9)
      expect(s.C + s.I + s.G + s.NX).toBeCloseTo(s.Y, 9)
    }
  })
  it('curves pass through the equilibrium', () => {
    const s = solveMf('float', MF_BASE)
    expect(isCurve('float', MF_BASE, s.Y)).toBeCloseTo(s.i, 12)
    expect(lmCurve(MF_BASE.M, s.Y)).toBeCloseTo(s.i, 12)
    expect(uipE(1, 0.05, s.i)).toBeCloseTo(s.E, 12)
    expect(isCurve('float', MF_BASE, 975)).toBeCloseTo((1123.81 - 975) / 2976.19, 5)
    expect(isCurve('fixed', MF_BASE, 975)).toBeCloseTo((1100 - 975) / 2500, 12)
  })
  it('f13-2: G 200 → 250 under a float', () => {
    const f = f132()
    expect(f.after.Y).toBeCloseTo(1025.24, 2)
    expect(f.after.i).toBeCloseTo(0.0751, 4)
    expect(f.after.E).toBeCloseTo(1.0239, 4)
    expect(f.C.Y).toBeCloseTo(1030.56, 2)
    expect(f.C.i).toBeCloseTo(0.0778, 4)
    expect(f.d.Y).toBeCloseTo(50.24, 2)
    expect(f.d.C).toBeCloseTo(30.14, 2)
    expect(f.d.G).toBe(50)
    expect(f.d.NX).toBeCloseTo(-9.81, 2)
    expect(f.d.C + f.d.I + f.d.G + f.d.NX).toBeCloseTo(f.d.Y, 9)
    // spec prints dI = −20.10; the exact value is −20.08 (5.02 − 25.10): see the figure's note
    expect(f.d.I).toBeCloseTo(-20.1, 1)
  })
  it('floating IS shifts by 125/2976.19 and the fixed-E IS by 125/2500', () => {
    expect(isCurve('float', { ...MF_BASE, G: 250 }, 1000) - isCurve('float', MF_BASE, 1000)).toBeCloseTo(125 / 2976.19, 5)
    expect(isCurve('fixed', { ...MF_BASE, G: 250 }, 1000) - isCurve('fixed', MF_BASE, 1000)).toBeCloseTo(0.05, 12)
  })
})

describe('UC18 ch13 — f13-3 three shocks', () => {
  it('output changes, interest and exchange rates, money under the peg', () => {
    const [g, m, y] = f133()
    expect(g.dFloat).toBeCloseTo(50.24, 2)
    expect(g.dPeg).toBeCloseTo(125, 9)
    expect(m.dFloat).toBeCloseTo(59.81, 2)
    expect(m.dPeg).toBeCloseTo(0, 9)
    expect(y.dFloat).toBeCloseTo(-20.1, 1)
    expect(y.dPeg).toBeCloseTo(-50, 9)
    expect(g.iFloat).toBeCloseTo(0.0751, 4)
    expect(g.eFloat).toBeCloseTo(1.0239, 4)
    expect(m.iFloat).toBeCloseTo(0.0299, 4)
    expect(m.eFloat).toBeCloseTo(0.9809, 4)
    expect(y.iFloat).toBeCloseTo(0.04, 4)
    expect(y.eFloat).toBeCloseTo(0.9904, 4)
    expect(g.mPegChange).toBeCloseTo(25, 9)
    expect(m.mPegChange).toBeCloseTo(0, 9)
    expect(y.mPegChange).toBeCloseTo(-10, 9)
  })
})

describe('UC18 ch13 — i13-2 defend or devalue', () => {
  it('E^e = 0.95', () => {
    const r = defendOrDevalue(0.95)
    expect(r.iD).toBeCloseTo(0.1053, 4)
    expect(r.YD).toBeCloseTo(836.8, 1)
    expect(r.YD - 975).toBeCloseTo(-138.2, 1)
    expect(r.MD).toBeCloseTo(125.3, 1)
    expect(r.MD - 175).toBeCloseTo(-49.7, 1)
    expect(r.YV).toBeCloseTo(1000, 9)
    expect(r.MV).toBeCloseTo(180, 9)
  })
  it('E^e = 1 equals the baseline; M_D = 0 at 27/32', () => {
    const r = defendOrDevalue(1)
    expect(r.YD).toBeCloseTo(975, 9)
    expect(r.YV).toBeCloseTo(975, 9)
    expect(r.MD).toBeCloseTo(175, 9)
    expect(defendOrDevalue(DEFEND_LIMIT).MD).toBeCloseTo(0, 9)
    expect(defendOrDevalue(0.8).MD).toBeLessThan(0)
  })
  it('flags', () => {
    expect(mfFlags(solveMf('fixed', { ...MF_BASE, Ee: 0.8 })).negativeM).toBe(true)
    expect(mfFlags(solveMf('float', MF_BASE)).finite).toBe(true)
  })
})
