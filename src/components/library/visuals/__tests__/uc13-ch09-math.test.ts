import { describe, expect, it } from 'vitest'
import { APV_DEFAULT, F91, I91_COMPS, I91_PROJECT, INDUSTRIES, apv, leverage, levered, perpetuityNpv, relever, sml, unlever } from '../uc13/math-ch09'

describe('UC13 ch9 f9-1 SML', () => {
  it('crossing and project NPVs', () => {
    expect(sml(0.95)).toBeCloseTo(0.107, 9)
    expect(sml(1.4)).toBeCloseTo(0.134, 9)
    expect(sml(0.5)).toBeCloseTo(0.08, 9)
    expect(perpetuityNpv(F91.s.irr, sml(1.4))).toBeCloseTo(-10.45, 2)
    expect(perpetuityNpv(F91.u.irr, sml(0.5))).toBeCloseTo(18.75, 2)
  })
})

describe('UC13 ch9 f9-2 leverage', () => {
  it('values along D/E', () => {
    expect(leverage(0).bE).toBeCloseTo(1, 9)
    expect(leverage(0.5).bE).toBeCloseTo(1.375, 9)
    expect(leverage(1).bE).toBeCloseTo(1.75, 9)
    expect(leverage(1.4).bE).toBeCloseTo(2.05, 9)
    expect(leverage(0).kE).toBeCloseTo(0.11, 9)
    expect(leverage(0.5).kE).toBeCloseTo(0.1325, 9)
    expect(leverage(1).kE).toBeCloseTo(0.155, 9)
    expect(leverage(1.4).kE).toBeCloseTo(0.173, 9)
    expect(leverage(1).kD).toBeCloseTo(0.065, 9)
    expect(leverage(0).wacc).toBeCloseTo(0.11, 9)
    expect(leverage(0.5).wacc).toBeCloseTo(0.1035, 9)
    expect(leverage(1).wacc).toBeCloseTo(0.10025, 9)
    expect(leverage(1.4).wacc).toBeCloseTo(0.098625, 9)
    expect(leverage(1).shield).toBeCloseTo(0.00975, 9)
  })
  it('WACC equals the weighted cost of capital identity', () => {
    for (const de of [0.2, 0.7, 1.3]) {
      const o = leverage(de)
      const w = (1 - o.dv) * o.kE + o.dv * (1 - 0.3) * o.kD
      expect(w).toBeCloseTo(o.wacc, 9)
    }
  })
})

describe('UC13 ch9 i9-1 unlever / relever', () => {
  it('defaults', () => {
    const o = levered(I91_COMPS, I91_PROJECT, 'dv')
    expect(o.betas[0]).toBeCloseTo(0.88, 9)
    expect(o.betas[1]).toBeCloseTo(0.875, 9)
    expect(o.betas[2]).toBeCloseTo(0.885, 9)
    expect(o.bA).toBeCloseTo(0.88, 9)
    expect(o.bE).toBeCloseTo(1.17143, 4)
    expect(o.kE).toBeCloseTo(0.115286, 5)
    expect(o.kD).toBeCloseTo(0.057, 9)
    expect(o.kA).toBeCloseTo(0.0978, 9)
    expect(o.wacc).toBeCloseTo(0.093525, 9)
    expect(o.shortcut).toBeCloseTo(o.wacc, 12)
  })
  it('experiments', () => {
    const c = I91_COMPS.map((x, i) => (i === 2 ? { ...x, l: 0.7 } : x))
    expect(unlever(c[2], 0.25, 'dv')).toBeCloseTo(0.69, 9)
    const o6 = levered(I91_COMPS, { ...I91_PROJECT, l: 0.6 }, 'dv')
    expect(o6.bE).toBeCloseTo(1.9, 9)
    expect(o6.kE).toBeCloseTo(0.159, 9)
    expect(o6.wacc).toBeCloseTo(0.08925, 9)
    expect(levered(I91_COMPS, { ...I91_PROJECT, l: 0 }, 'dv').wacc).toBeCloseTo(0.0978, 9)
  })
  it('constant-D mode and t = 0 agreement', () => {
    const p0 = { ...I91_PROJECT, t: 0 }
    const a = levered(I91_COMPS, p0, 'dv')
    const b = levered(I91_COMPS, p0, 'd')
    expect(b.bA).toBeCloseTo(a.bA, 12)
    expect(b.wacc).toBeCloseTo(a.wacc, 12)
    expect(relever(0.88, 0.2, 0.3, 0.25, 'd')).toBeCloseTo(0.88 + 0.75 * (0.3 / 0.7) * 0.68, 12)
    expect(Number.isFinite(levered(I91_COMPS, { ...I91_PROJECT, l: 0.9 }, 'd').wacc)).toBe(true)
  })
  it('relevered equity beta can go negative without clamping', () => {
    expect(relever(0.1, 0.5, 0.5, 0.25, 'dv')).toBeLessThan(0)
  })
})

describe('UC13 ch9 f9-3 industry data', () => {
  it('asset beta ≈ (1 − D/V) × equity beta', () => {
    for (const i of INDUSTRIES) expect(Math.abs((1 - i.dv / 100) * i.be - i.ba)).toBeLessThan(0.02)
    expect(INDUSTRIES).toHaveLength(8)
  })
})

describe('UC13 ch9 f9-4 / i9-2 APV vs WACC', () => {
  it('Worked example 9.9', () => {
    const o = apv(APV_DEFAULT)
    expect(o.rows[0].vu).toBeCloseTo(142.299, 3)
    expect(o.rows[0].vts).toBeCloseTo(3.806, 3)
    expect(o.rows[1].vu).toBeCloseTo(109.375, 3)
    expect(o.rows[1].vts).toBeCloseTo(1.951, 3)
    expect(o.rows[2].vu).toBeCloseTo(62.5, 3)
    expect(o.rows[2].vts).toBeCloseTo(0.667, 3)
    expect(o.apvValue).toBeCloseTo(146.105, 3)
    expect(o.npv).toBeCloseTo(16.105, 3)
    expect(o.rows.map((r) => r.kE * 100)).toEqual([expect.closeTo(18.145, 3), expect.closeTo(16.524, 3), expect.closeTo(15.538, 3)])
    expect(o.rows.map((r) => r.wacc * 100)).toEqual([expect.closeTo(10.417, 3), expect.closeTo(10.636, 3), expect.closeTo(10.818, 3)])
    expect(o.waccValue).toBeCloseTo(146.105, 3)
    expect(o.constantValue).toBeCloseTo(146.493, 3)
    expect(o.error).toBeCloseTo(0.388, 3)
  })
  it('no debt', () => {
    const o = apv({ ...APV_DEFAULT, d0: 0 })
    for (const r of o.rows) expect(r.wacc).toBeCloseTo(0.12, 9)
    expect(o.waccValue).toBeCloseTo(o.rows[0].vu, 9)
    expect(o.constantValue).toBeCloseTo(142.299, 3)
  })
  it('D0 = 120', () => {
    const o = apv({ ...APV_DEFAULT, d0: 120 })
    expect(o.apvValue).toBeCloseTo(147.374, 3)
    expect(o.rows[0].e).toBeCloseTo(27.374, 3)
    expect(o.rows[0].wacc).toBeCloseTo(0.09908, 4)
    expect(o.error).toBeCloseTo(0.513, 3)
  })
  it('worthless equity is undefined, never NaN in APV', () => {
    const o = apv({ ...APV_DEFAULT, d0: 120, kA: 0.2, kD: 0.03, t: 0 })
    expect(Number.isFinite(o.apvValue)).toBe(true)
    const bad = apv({ d0: 400, kA: 0.2, kD: 0.03, t: 0 })
    expect(bad.allDefined).toBe(false)
    expect(Number.isNaN(bad.waccValue)).toBe(true)
    expect(Number.isFinite(bad.apvValue)).toBe(true)
  })
})
