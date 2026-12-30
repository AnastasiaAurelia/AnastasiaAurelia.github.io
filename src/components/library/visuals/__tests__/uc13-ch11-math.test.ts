import { describe, expect, it } from 'vitest'
import { F112_PVX, OZ, TREE_DEFAULT, callOption, callValue, f112Call, ozBreakEven, ozProgram, pvX, putValue, ridgeline, tree } from '../uc13/math-ch11'

describe('UC13 ch11 f11-1 and i11-1 replication', () => {
  it('default readouts', () => {
    const t = tree(TREE_DEFAULT)
    if (!t.ok) throw new Error('expected a valid tree')
    expect(t.shares).toBeCloseTo(0.25, 12)
    expect(t.repay).toBeCloseTo(20, 12)
    expect(t.value).toBeCloseTo(5.77, 2)
    expect(t.naive).toBeCloseTo(7.14, 2)
    expect(t.naiveError).toBeCloseTo(1.37, 2)
    expect(t.optionBeta).toBeCloseTo(4.33, 2)
    expect(t.optionReturn * 100).toBeCloseTo(38.7, 1)
    expect(t.dcfOption).toBeCloseTo(5.77, 2)
    expect(t.consistent).toBe(true)
  })
  it('the replication value does not depend on p or b; DCF at the option rate always recovers it only when consistent', () => {
    const a = tree({ ...TREE_DEFAULT, p: 0.3, b: 1.5 })
    const b = tree({ ...TREE_DEFAULT, p: 0.9, b: 0.4 })
    if (!a.ok || !b.ok) throw new Error('expected valid trees')
    expect(a.value).toBeCloseTo(b.value, 12)
    expect(a.consistent).toBe(false)
    expect(a.naive).not.toBeCloseTo(a.value, 1)
  })
  it('guards', () => {
    expect(tree({ ...TREE_DEFAULT, r: 0.25 })).toEqual({ ok: false, message: 'Arbitrage: no valid replication' })
    expect(tree({ ...TREE_DEFAULT, r: -0.3 })).toEqual({ ok: false, message: 'Arbitrage: no valid replication' })
    const edge = tree({ ...TREE_DEFAULT, r: 0.1 })
    expect(edge.ok).toBe(true)
  })
})

describe('UC13 ch11 f11-2 and i11-2 call value', () => {
  it('f11-2 point S = 100, sigma 0.2', () => {
    expect(F112_PVX).toBeCloseTo(95.238, 3)
    expect(f112Call(100, 0.2)).toBeCloseTo(10.39, 2)
    expect(100 - F112_PVX).toBeCloseTo(4.76, 2)
    // The chapter prints the gap of the rounded values, 10.39 − 4.76 = 5.63 (exact 5.624).
    expect(f112Call(100, 0.2) - (100 - F112_PVX)).toBeCloseTo(5.624, 3)
  })
  it('curves lie above the floor and rise with volatility', () => {
    for (const S of [40, 80, 95.238, 100, 120, 160]) {
      const floor = Math.max(S - F112_PVX, 0)
      const lo = f112Call(S, 0.1)
      const mid = f112Call(S, 0.2)
      const hi = f112Call(S, 0.4)
      expect(lo).toBeGreaterThanOrEqual(floor - 1e-9)
      expect(mid).toBeGreaterThan(lo)
      expect(hi).toBeGreaterThan(mid)
    }
  })
  it('i11-2 defaults', () => {
    const c = callOption({ S: 255.8, X: 382, r: 0.055, T: 3, sigma: 0.4 })
    if (!c.ok) throw new Error('expected ok')
    expect(c.pvx).toBeCloseTo(325.3, 1)
    expect(c.A).toBeCloseTo(0.786, 3)
    expect(c.B).toBeCloseTo(0.693, 3)
    expect(c.d1).toBeCloseTo(-0.001, 3)
    expect(c.d2).toBeCloseTo(-0.693, 3)
    expect(c.nd1).toBeCloseTo(0.5, 3)
    expect(c.nd2).toBeCloseTo(0.244, 3)
    expect(c.call).toBeCloseTo(48.5, 1)
    expect(c.callPct).toBeCloseTo(18.9, 1)
    expect(c.npv).toBeCloseTo(-69.5, 1)
    expect(c.premium).toBeCloseTo(48.5, 1)
    expect(c.limit).toBe(false)
  })
  it('edge cases', () => {
    expect(callOption({ S: 0, X: 100, r: 0.05, T: 1, sigma: 0.2 })).toEqual({ ok: false, message: 'S and X must be positive' })
    expect(callOption({ S: 100, X: -1, r: 0.05, T: 1, sigma: 0.2 }).ok).toBe(false)
    const lim = callOption({ S: 120, X: 100, r: 0.05, T: 1, sigma: 0.0001 })
    if (!lim.ok) throw new Error('expected ok')
    expect(lim.limit).toBe(true)
    expect(lim.call).toBeCloseTo(120 - pvX(100, 0.05, 1), 9)
    expect(Number.isFinite(lim.callPct)).toBe(true)
    const out = callOption({ S: 50, X: 100, r: 0.05, T: 1, sigma: 0 })
    if (!out.ok) throw new Error('expected ok')
    expect(out.call).toBe(0)
  })
  it('put–call parity', () => {
    const pv = pvX(130, 0.04, 1)
    expect(callValue(150, pv, 0.3) - putValue(150, pv, 0.3)).toBeCloseTo(150 - pv, 9)
  })
})

describe('UC13 ch11 f11-3 Oz Toys', () => {
  it('curve points', () => {
    const want: [number, number][] = [[0.1, -1.8], [0.2, 10.6], [0.3, 27.2], [0.4, 44.8], [0.5, 62.4], [0.6, 79.6]]
    want.forEach(([s, v]) => expect(ozProgram(s)).toBeCloseTo(v, 1))
    expect(ozProgram(0)).toBeCloseTo(OZ.v1, 9)
  })
  it('break-even volatility', () => {
    expect(ozBreakEven()).toBeCloseTo(0.1204, 4)
  })
})

describe('UC13 ch11 f11-4 Ridgeline Oil', () => {
  it('assets plus options', () => {
    const r = ridgeline()
    expect(r.call).toBeCloseTo(9.1, 1)
    expect(r.put).toBeCloseTo(6.8, 1)
    expect(r.committed).toBeCloseTo(137.5, 1)
    expect(r.total).toBeCloseTo(165.9, 1)
  })
})
