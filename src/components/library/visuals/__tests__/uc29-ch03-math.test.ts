import { describe, expect, it } from 'vitest'
import { GATE_DEFAULT, THRESH_DEFAULT, analyseGate, divider, inverterS, margins, runBits, validOrder } from '../uc29/math-ch03'

describe('UC29 ch3 math', () => {
  it('margins and order', () => {
    const m = margins(THRESH_DEFAULT)
    expect(m.nml).toBeCloseTo(0.4, 9)
    expect(m.nmh).toBeCloseTo(0.4, 9)
    expect(validOrder(THRESH_DEFAULT)).toBe(true)
    expect(validOrder({ ...THRESH_DEFAULT, vil: 0.5 })).toBe(false)
  })
  it('f3-2 inverter S model obeys the discipline', () => {
    expect(inverterS(0.9)).toBe(5)
    expect(inverterS(1)).toBe(0)
    expect(inverterS(4.1)).toBeLessThanOrEqual(0.5)
  })
  it('i3-1 defaults read 8 of 8, margin left 0.10', () => {
    const r = runBits(THRESH_DEFAULT, 0.3, 'worst')
    expect(r.filter((b) => b.correct).length).toBe(8)
    expect(r[1].received).toBeCloseTo(4.2, 9)
    expect(r[0].received).toBeCloseTo(0.8, 9)
  })
  it('errors begin exactly at the smaller margin', () => {
    expect(runBits(THRESH_DEFAULT, 0.4, 'worst').every((b) => b.boundary && !b.correct && b.decision === '?')).toBe(true)
    expect(runBits(THRESH_DEFAULT, 0.45, 'worst').every((b) => b.decision === '?' || b.decision !== String(b.bit))).toBe(true)
    expect(runBits(THRESH_DEFAULT, 0.39, 'worst').every((b) => b.correct)).toBe(true)
    expect(runBits(THRESH_DEFAULT, 0.39, 'ideal').every((b) => b.correct)).toBe(true)
    // noise large enough to cross the whole forbidden band flips the bit
    expect(runBits(THRESH_DEFAULT, 3, 'ideal')[1].received).toBeCloseTo(2, 9)
  })
  it('f3-4 SR outputs', () => {
    expect(divider(5, 20, 1)).toBeCloseTo(0.2381, 4)
    expect(divider(5, 20, 2)).toBeCloseTo(0.4545, 4)
    expect(divider(5, 20, 0.5)).toBeCloseTo(0.12195, 4)
  })
  it('i3-2 defaults', () => {
    const a = analyseGate(GATE_DEFAULT)
    expect(a.vLow).toBeCloseTo(0.4545, 4)
    expect(a.vHigh).toBe(5)
    expect(a.rLMin).toBeCloseTo(9, 9)
    expect(a.pLow).toBeCloseTo(2.2727, 4)
    expect(Object.values(a.checks).every(Boolean)).toBe(true)
  })
  it('i3-2 NAND N=2 fails V_OL, R_L,min = 18', () => {
    const a = analyseGate({ ...GATE_DEFAULT, kind: 'nand', n: 2 })
    expect(a.vLow).toBeCloseTo(0.8333, 4)
    expect(a.checks.low).toBe(false)
    expect(a.rLMin).toBeCloseTo(18, 9)
    expect(a.rows.map((r) => +r.vOut.toFixed(4))).toEqual([5, 5, 5, 0.8333])
  })
  it('i3-2 NOR rows: worst one input on, best all on', () => {
    const a = analyseGate({ ...GATE_DEFAULT, kind: 'nor', n: 2, rL: 20 })
    expect(a.rows.map((r) => +r.vOut.toFixed(4))).toEqual([5, 0.2381, 0.2381, 0.122])
    expect(a.vLow).toBeCloseTo(0.2381, 4)
    expect(analyseGate({ ...GATE_DEFAULT, vS: 4 }).checks.supply).toBe(false)
  })
})
