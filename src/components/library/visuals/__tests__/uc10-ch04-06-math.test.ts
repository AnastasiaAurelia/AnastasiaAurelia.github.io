import { describe, expect, it } from 'vitest'
import * as m4 from '../uc10/math-ch04'
import * as m5 from '../uc10/math-ch05'
import * as m6 from '../uc10/math-ch06'

describe('UC10 ch04 math', () => {
  it('f4-1 stock, revenue and cost series', () => {
    const r = m4.runStock(m4.W41_I, m4.W41_O, m4.W41_S0)
    expect(r.S).toEqual(m4.W41_S)
    expect(r.S.map(m4.revenueOf)).toEqual(m4.W41_REVENUE)
    expect(r.S.map(m4.costOf)).toEqual(m4.W41_COST)
    expect(r.peakQuarter).toBe(6)
    expect(r.peakValue).toBe(260)
    expect(r.rising).toEqual([1, 2, 3, 4, 5, 6])
    expect(r.maxNet).toBe(31)
    expect(r.maxNetQuarter).toBe(3)
    expect(r.noPeak).toBeNull()
    expect(m4.signChange(r.net)).toBe(6)
    expect(m4.BREAK_EVEN).toBeCloseTo(257.14, 2)
  })
  it('i4-1 no peak, truncation at zero', () => {
    const up = m4.runStock([5, 5, 5], [1, 1, 1], 10)
    expect(up.peakQuarter).toBeNull()
    expect(up.noPeak).toBe('No peak: stock rises throughout')
    const down = m4.runStock([0, 0, 0], [1, 1, 1], 10)
    expect(down.noPeak).toBe('No peak: stock falls throughout')
    const gone = m4.runStock([0, 0, 0, 0], [6, 6, 6, 6], 10)
    expect(gone.S).toEqual([10, 4, 0, 0, 0])
    expect(gone.emptiedAt).toBe(2)
  })
  it('f4-2 logistic values and exponential fit', () => {
    const { K, S0, r } = m4.F42
    expect(m4.logistic(2, K, S0, r)).toBeCloseTo(57.59, 2)
    expect(m4.logistic(4, K, S0, r)).toBeCloseTo(269.9, 1)
    expect(m4.logistic(8, K, S0, r)).toBeCloseTo(931.2, 1)
    expect(m4.inflectionTime(K, S0, r)).toBeCloseTo(5.11, 2)
    expect(m4.logistic(m4.inflectionTime(K, S0, r), K, S0, r)).toBeCloseTo(500, 8)
    const g = m4.fitRate(K, S0, r, 2)
    expect(g).toBeCloseTo(0.8754, 4)
    expect(S0 * Math.exp(g * 8)).toBeCloseTo(10999, -1)
    expect((S0 * Math.exp(g * 4)) / m4.logistic(4, K, S0, r)).toBeCloseTo(1.23, 2)
    expect((S0 * Math.exp(g * 8)) / m4.logistic(8, K, S0, r)).toBeCloseTo(11.8, 1)
  })
  it('i4-2 defaults and edge cases', () => {
    const r = m4.i42(m4.I42_DEFAULT)
    expect(r.valid).toBe(true)
    expect(r.g).toBeCloseTo(0.8754, 4)
    expect(r.ST).toBeCloseTo(931.2, 1)
    expect(r.ET).toBeCloseTo(10999.0, 0)
    expect(r.ratio).toBeCloseTo(11.81, 2)
    expect(r.inflection).toBeCloseTo(5.11, 2)
    expect(r.note).toBeNull()
    expect(m4.i42({ ...m4.I42_DEFAULT, S0: 1000 }).note).toBe('S0 must be below K')
    expect(m4.i42({ ...m4.I42_DEFAULT, w: 8, T: 8 }).note).toBe('Window includes the bend: extrapolation error is small')
    const big = m4.i42({ ...m4.I42_DEFAULT, w: 0.5, T: 12, r: 1.5, S0: 1, K: 200 })
    expect(Number.isFinite(big.ET)).toBe(true)
    expect(m4.thousandsText(2e6)).toBe('more than 1,000,000')
    expect(m4.thousandsText(10999.04)).toBe('10,999.0')
  })
})

describe('UC10 ch05 math', () => {
  it('i5-1 defaults, all minus, one minus', () => {
    const d = m5.i51([1, 1, 1, 1])
    expect(d.mneg).toBe(0)
    expect(d.type).toBe('R')
    expect(d.gain).toBeCloseTo(1.296, 12)
    expect(d.push[2]).toBeCloseTo(1.680, 3)
    const all = m5.i51([-1, -1, -1, -1])
    expect([all.mneg, all.type]).toEqual([4, 'R'])
    expect(all.gain).toBeCloseTo(1.296, 12)
    const one = m5.i51([1, -1, 1, 1])
    expect([one.mneg, one.type]).toEqual([1, 'B'])
    expect(one.gain).toBeCloseTo(-1.296, 12)
    expect(one.push[2]).toBeCloseTo(1.680, 3)
  })
  it('i5-1 all 16 patterns have |g| = 1.296 and type by parity', () => {
    for (let k = 0; k < 16; k++) {
      const s = [0, 1, 2, 3].map((b) => ((k >> b) & 1 ? -1 : 1)) as m5.Sign[]
      const r = m5.i51(s)
      expect(Math.abs(r.gain)).toBeCloseTo(1.296, 12)
      expect(r.type).toBe(r.gain > 0 ? 'R' : 'B')
    }
  })
  it('i5-2 default closed form', () => {
    const r = m5.i52(2, 2)
    expect(r.zeta).toBeCloseTo(0.5, 12)
    expect(r.kind).toBe('under')
    expect(r.peak!.value).toBeCloseTo(129.84, 2)
    expect(r.peak!.t).toBeCloseTo(4.84, 2)
    expect(r.overshootPct).toBeCloseTo(29.84, 2)
    expect(r.x(0)).toBeCloseTo(0, 10)
    expect(r.P(0)).toBeCloseTo(0, 10)
  })
  it('i5-2 closed form matches Euler for all three regimes', () => {
    for (const [tau, T] of [[2, 2], [2, 0.25], [4, 1], [1, 5], [8, 0.2]]) {
      const c = m5.i52(tau, T)
      const e = m5.eulerDelay2(tau, T, 30)
      for (const t of [1, 5, 10, 20, 30]) {
        const i = Math.round(t / 0.0005)
        expect(c.x(t)).toBeCloseTo(e.x[i], 0)
        expect(c.P(t)).toBeCloseTo(e.P[i], 0)
      }
    }
  })
  it('i5-2 overdamped, critical, and no NaN anywhere', () => {
    const o = m5.i52(2, 0.25)
    expect(o.zeta).toBeCloseTo(1.414, 3)
    expect(o.kind).toBe('over')
    expect(o.peak).toBeNull()
    expect(o.overshootPct).toBeNull()
    for (let t = 0; t <= 60; t += 0.5) expect(o.x(t)).toBeLessThanOrEqual(100 + 1e-9)
    const c = m5.i52(4, 1)
    expect(c.kind).toBe('critical')
    expect(c.peak).toBeNull()
    for (let t = 0; t <= 60; t += 0.5) expect(Number.isFinite(c.x(t))).toBe(true)
    // oscillation exactly when tau < 4T
    expect(m5.i52(3.9, 1).kind).toBe('under')
    expect(m5.i52(4.1, 1).kind).toBe('over')
  })
  it('f5-3 Bass check points', () => {
    const A = [2, 4, 6, 8, 10, 12].map(m5.bassA)
    ;[65.73, 212.23, 454.31, 708.1, 873.95, 951.66].forEach((v, i) => expect(A[i]).toBeCloseTo(v, 1))
    ;[[2, 49.39], [4, 99.35], [6, 134.87], [8, 109.19], [10, 57.6]].forEach(([t, v]) => expect(m5.bassRate(t)).toBeCloseTo(v, 1))
    expect(m5.BASS_PEAK_TIME).toBeCloseTo(6.19, 2)
    expect(m5.bassRate(m5.BASS_PEAK_TIME)).toBeCloseTo(135.2, 2)
    expect(m5.bassA(m5.BASS_PEAK_TIME)).toBeCloseTo(480, 6)
    expect(m5.BASS_CROSS_TIME).toBeCloseTo(1.41, 2)
    expect(m5.bassA(m5.BASS_CROSS_TIME)).toBeCloseTo(40, 6)
    expect(m5.bassAdvertising(4)).toBeCloseTo(15.76, 2)
    expect(m5.bassWordOfMouth(4)).toBeCloseTo(83.59, 2)
  })
  it('f5-4 three futures', () => {
    const at = (k: m5.Future, y: number) => m5.runFuture(k).U[Math.round(y / 0.01)]
    for (const k of ['plateau', 'erosion', 'reinvention'] as const) {
      expect(at(k, 4)).toBeCloseTo(35.4, 1)
      expect(at(k, 8)).toBeCloseTo(789.1, 1)
      expect(at(k, 12)).toBeCloseTo(1920.2, 1)
    }
    expect(at('plateau', 16)).toBeCloseTo(1997.8, 1)
    expect(at('plateau', 20)).toBeCloseTo(1999.9, 1)
    expect(at('erosion', 16)).toBeCloseTo(1471.2, 1)
    expect(at('erosion', 20)).toBeCloseTo(1446.4, 1)
    expect(at('erosion', 24)).toBeCloseTo(1444.6, 1)
    expect(m5.equilibrium(2000, 0.25)).toBeCloseTo(1444.4, 1)
    expect(at('reinvention', 16)).toBeCloseTo(3423.9, 1)
    expect(at('reinvention', 20)).toBeCloseTo(3497.9, 1)
    expect(at('reinvention', 24)).toBeCloseTo(3499.9, 1)
  })
  it('loop tables: negative-link count gives the stated type', () => {
    const counts = (l: m5.LoopDef[]) => Object.fromEntries(l.map((x) => [x.code, m5.negativeCount(x.signs)]))
    for (const l of [...m5.FACEBOOK_LOOPS, ...m5.HOUSING_MARKET_LOOPS, ...m5.HOUSING_BUBBLE_LOOPS]) {
      expect(m5.loopType(l.signs), l.code).toBe(l.type)
      expect(l.signs.length, l.code).toBe(l.path.length)
    }
    expect(counts(m5.HOUSING_BUBBLE_LOOPS)).toEqual({ R1: 2, R2: 2, R3: 0, B1: 3, B2: 1, R4: 2, R5: 4 })
    expect(counts(m5.HOUSING_MARKET_LOOPS)).toEqual({ B1: 3, B2: 1 })
    expect(m5.FACEBOOK_LOOPS.filter((l) => l.type === 'R')).toHaveLength(4)
    expect(m5.FACEBOOK_LOOPS.filter((l) => l.type === 'B')).toHaveLength(4)
  })
})

describe('UC10 ch06 math', () => {
  it('f6-1 beer inventory', () => {
    expect(m6.beerInventory(0)).toBe(480)
    expect(m6.beerInventory(3)).toBe(420)
    expect(m6.beerInventory(4)).toBe(400)
    expect(m6.beerInventory(8)).toBe(200)
    expect(m6.orderRate(3.99)).toBe(120)
    expect(m6.orderRate(4)).toBe(150)
  })
  it('i6-1 defaults', () => {
    const r = m6.i61(m6.I61_DEFAULT)
    expect(r.fulfil).toBe(15)
    expect(r.net).toBe(3)
    expect(r.correct[8]).toBe(84)
    expect(r.inventory[8]).toBe(1160)
    expect(r.broken[8]).toBe(-2196)
    expect(r.bookValue0).toBe(12000)
    expect(r.emptiesInWeek).toBeNull()
    expect(r.coincide).toBe(false)
  })
  it('i6-1 empties and w = 1', () => {
    const r = m6.i61({ w: 10, q: 600, r: 0 })
    expect(r.net).toBe(-60)
    expect(r.emptiesInWeek).toBe(2)
    expect(r.correct[1]).toBe(0)
    expect(r.correct.every((v) => v >= 0)).toBe(true)
    const one = m6.i61({ w: 1, q: 100, r: 20 })
    expect(one.coincide).toBe(true)
    expect(one.correct).toEqual(one.broken.map((v) => Math.max(0, v)))
  })
  it('pump network defaults (f6-4 / i6-2)', () => {
    const r = m6.pumpNetwork(m6.PUMP_FLOW_DEFAULT)
    expect(r.net).toEqual([-16, 8, 6, 2, 0])
    expect(r.sumNet).toBe(0)
    expect(r.after).toEqual([284, 1508, 86, 42, 80])
    expect(r.total).toBe(2000)
    expect(r.availabilityNow).toBeCloseTo(0.9, 12)
    expect(r.negative).toEqual([])
    const c = m6.pumpNetwork(m6.PUMP_FLOW_DEFAULT, m6.PUMP_START, m6.PUMP_CLOUD_DEFAULT)
    expect(c.sumNet).toBe(2)
    expect(c.after).toEqual([287, 1508, 86, 41, 80])
  })
  it('closed network sums to zero for any flows; negative stock is reported', () => {
    for (let s = 1; s < 20; s++) {
      const flows = m6.PUMP_FLOWS.map((_, i) => (i * 7 + s * 13) % 101)
      expect(m6.pumpNetwork(flows).sumNet).toBe(0)
    }
    const big = m6.pumpNetwork([400, 0, 0, 0, 0, 0, 0, 0, 0])
    expect(big.negative).toEqual([0])
  })
  it('f6-3 and f6-5 worked-example consistency', () => {
    const p = m6.PIPELINE
    expect(p.starts.slice(1).map((_v, i) => +(p.starts[i] - p.cancellations[i]).toFixed(2))).toEqual(p.starts.slice(1))
    expect(p.retirement * p.life).toBeCloseTo(p.productsOnMarket, 8)
    expect(m6.CALLS_UNSATISFIED).toBe(207)
    expect(m6.CALLS_TO_CLOUDS).toBe(m6.CALL_FLOWS.incoming)
  })
})
