import { describe, expect, it } from 'vitest'
import { BRIDGE_DEFAULT, balanceR5, batteryI, cleanZero, diodeI, ohmPoint, seriesParallel, solveBridge } from '../uc29/math-ch01'

describe('UC29 ch1 math', () => {
  it('i1-1 defaults', () => {
    const o = ohmPoint(1, 10)
    expect(o.i).toBeCloseTo(10, 9)
    expect(o.g).toBeCloseTo(1, 9)
    expect(o.p).toBeCloseTo(100, 9)
    expect(o.pct).toBeCloseTo(40, 9)
    expect(o.vMax).toBeCloseTo(15.81, 2)
    expect(o.over).toBe(false)
  })
  it('i1-1 over rating', () => {
    expect(ohmPoint(1, 20).over).toBe(true)
    expect(ohmPoint(10, 20).pct).toBeCloseTo(16, 9)
    expect(ohmPoint(0.1, -20).p).toBeCloseTo(4000, 6)
  })
  it('f1-3 curves', () => {
    expect(diodeI(0.5)).toBe(0)
    expect(diodeI(0.7)).toBeCloseTo(2, 9)
    expect(batteryI(0)).toBeCloseTo(0.3125, 9)
    expect(batteryI(1.5)).toBeCloseTo(0, 12)
  })
  it('i1-2 defaults match Worked example 1.7', () => {
    const s = solveBridge(BRIDGE_DEFAULT)!
    expect(s.eb).toBeCloseTo(6.75, 9)
    expect(s.ed).toBeCloseTo(4.5, 9)
    expect([s.i1, s.i2, s.i3, s.i4, s.i5, s.is].map((x) => +x.toFixed(6))).toEqual([2.625, 2.25, 0.375, 1.875, 2.25, 4.5])
    expect(s.pSource).toBeCloseTo(54, 9)
    expect(s.pResistors).toBeCloseTo(54, 9)
    expect(s.Req).toBeCloseTo(12 / 4.5, 9)
    for (const x of [s.L1, s.L2, s.L3, s.Na, s.Nb, s.Nd]) expect(Math.abs(x)).toBeLessThan(1e-9)
  })
  it('balance: R5 = R2 R4 / R1 gives i3 = 0', () => {
    const b = balanceR5(2, 3, 4)
    expect(b.r5).toBe(6)
    expect(b.ok).toBe(true)
    const s = solveBridge({ ...BRIDGE_DEFAULT, R5: b.r5 })!
    expect(Math.abs(s.i3)).toBeLessThan(1e-12)
    expect(balanceR5(0.5, 10, 10).ok).toBe(false)
  })
  it('sums vanish for random resistors', () => {
    const s = solveBridge({ V: 7.5, R1: 0.5, R2: 9.25, R3: 1.75, R4: 10, R5: 0.75 })!
    for (const x of [s.L1, s.L2, s.L3, s.Na, s.Nb, s.Nd]) expect(Math.abs(x)).toBeLessThan(1e-9)
    expect(s.pSource).toBeCloseTo(s.pResistors, 9)
    expect(cleanZero(1e-11)).toBe(0)
  })
  it('f1-5 / Worked example 1.9', () => {
    const r = seriesParallel(10, 2, 6, 3)
    expect([r.rPar, r.rEq, r.i, r.vPair].map((x) => +x.toFixed(6))).toEqual([2, 4, 2.5, 5])
    expect(r.i2).toBeCloseTo(0.83333, 4)
    expect(r.i3).toBeCloseTo(1.66667, 4)
  })
})
