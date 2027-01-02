import { describe, expect, it } from 'vitest'
import * as m7 from '../uc31/math-ch07'
import * as m8 from '../uc31/math-ch08'
import * as m9 from '../uc31/math-ch09'

/** TS parity with the chapters' Python verification (ch07_verify.py, ch08_verify.py, ch09_verify.py) and the visual-spec numbers. */

describe('UC31 ch7 maths', () => {
  it('f7-1 marked points: tanh law', () => {
    expect(m7.bareDifference(10, 0.94)).toBeCloseTo(0.179, 3)
    expect(m7.bareDifference(26, 0.94)).toBeCloseTo(0.434, 3)
    expect(m7.bareDifference(100, 0.94)).toBeCloseTo(0.9, 2)
    const [a, b] = m7.bareCurrents(40, 0.94)
    expect(a + b).toBeCloseTo(0.94, 12)
    expect(a - b).toBeCloseTo(m7.bareDifference(40, 0.94), 12)
  })
  it('i7-1 defaults (v_d 10 mV, 470 Ω, resistor tail)', () => {
    const r = m7.pairReadout(m7.PAIR_DEFAULT)
    expect(r.ix * 1e3).toBeCloseTo(0.9386, 4)
    expect(r.i1 * 1e3).toBeCloseTo(0.4788, 4)
    expect(r.i2 * 1e3).toBeCloseTo(0.4598, 4)
    expect(r.diff * 1e3).toBeCloseTo(0.019, 4)
    expect(r.re).toBeCloseTo(55.4, 1)
    expect(r.ad).toBeCloseTo(-11.42, 2)
    expect(r.acm).toBeCloseTo(-0.3931, 4)
    expect(r.cmrr).toBeCloseTo(29.05, 1)
    expect(r.cmrrDb).toBeCloseTo(29.3, 1)
  })
  it('i7-1 with R_E = 0 the difference is 0.1786 mA (tail current 0.94 mA, as in the chapter)', () => {
    expect(m7.bareDifference(10, 0.94)).toBeCloseTo(0.1786, 3)
    const [i1, i2] = m7.pairCurrents(10, 0.94e-3, 0)
    expect((i1 - i2) * 1e3).toBeCloseTo(0.1786, 3)
  })
  it('pair solver: sum is the tail current, odd symmetry, saturation and no NaN', () => {
    for (const re of [0, 100, 470, 1000])
      for (const vd of [-150, -26, 0, 10, 150]) {
        const [a, b] = m7.pairCurrents(vd, 0.94e-3, re)
        expect(a + b).toBeCloseTo(0.94e-3, 12)
        const [c, d] = m7.pairCurrents(-vd, 0.94e-3, re)
        expect(c).toBeCloseTo(b, 12)
        expect(d).toBeCloseTo(a, 12)
      }
    const [i1, i2] = m7.pairCurrents(150, 0.94e-3, 0)
    expect(i2 * 1e3).toBeLessThan(0.01)
    expect(i1 * 1e3).toBeGreaterThan(0.93)
  })
  it('f7-4 six CMRR cases', () => {
    const want = [
      [29.3, -11.42, -0.3931],
      [48.8, -110.0, -0.3993],
      [45.1, -11.57, -0.064],
      [65.7, -123.4, -0.0641],
      [75.0, -11.39, -0.00203],
      [94.4, -105.9, -0.00203],
    ]
    m7.CMRR_CASES.forEach((c, k) => {
      const g = m7.pairGains(c.tail, c.rE)
      expect(g.cmrrDb).toBeCloseTo(want[k][0], 1)
      expect(g.ad).toBeCloseTo(want[k][1], 1)
      expect(g.acm).toBeCloseTo(want[k][2], k >= 4 ? 5 : 3)
    })
  })
  it('CMRR formula 1/2 + R_x/(r_e + R_E)', () => {
    const g = m7.pairGains('resistor', 470)
    expect(0.5 + 15e3 / (g.re + 470)).toBeCloseTo(g.cmrr, 8)
  })
  it('f7-3 mirror numbers', () => {
    expect(m7.MIRROR.iref).toBeCloseTo(0.953, 3)
    expect(m7.MIRROR.ioutIdeal).toBeCloseTo(0.944, 3)
    expect(m7.MIRROR.earlyFactor).toBeCloseTo(1.133, 3)
    expect(m7.MIRROR.ioutIdeal * m7.MIRROR.earlyFactor).toBeCloseTo(1.069, 3)
  })
  it('f7-6 output stage', () => {
    expect(m7.originSlope(1e-3, 100)).toBeCloseTo(0.885, 3)
    expect(m7.stageDrive(0.5, 1e-3, 100)).toBeCloseTo(0.5 + 0.026 * Math.asinh(2.5), 12)
    expect(m7.classB(0.5)).toBe(0)
    expect(m7.classB(1.65)).toBeCloseTo(1, 12)
    expect(m7.classB(-1.65)).toBeCloseTo(-1, 12)
  })
  it('f7-7 efficiency and heat', () => {
    expect(m7.effB(1)).toBeCloseTo(0.7854, 4)
    expect(m7.effA(1)).toBe(0.25)
    expect(m7.heatB(2 / Math.PI)).toBeCloseTo(1, 12)
    expect(m7.heatB(0.5)).toBeCloseTo(Math.PI * 0.5 - (Math.PI ** 2 / 4) * 0.25, 12)
    expect(m7.effAB(0.75) * 100).toBeCloseTo(57.5, 0)
    expect(m7.effAB(0.75)).toBeCloseTo(0.575, 2)
  })
  it('i7-2 defaults and the verification cases', () => {
    const d = m7.crossover(m7.CROSS_DEFAULT)!
    expect(d.thd).toBeCloseTo(4.79, 1)
    expect(d.peak).toBeCloseTo(0.866, 3)
    expect(d.efficiency).toBeCloseTo(5.6, 1)
    expect(d.psupply * 1e3).toBeCloseTo(62.9, 1)
    const fb = m7.crossover({ ...m7.CROSS_DEFAULT, feedback: true })!
    expect(fb.thd).toBeCloseTo(0.097, 3)
    expect(fb.peak).toBeCloseTo(0.977, 3)
    const big = m7.crossover({ ...m7.CROSS_DEFAULT, iqMa: 5 })!
    expect(big.thd).toBeCloseTo(0.067, 3)
    const full = m7.crossover({ ...m7.CROSS_DEFAULT, vp: 9, iqMa: 5 })!
    expect(full.efficiency).toBeCloseTo(56.9, 1)
  })
  it('f7-9 compound gain', () => {
    expect(m7.compoundBeta(100, 40)).toBe(4140)
    expect(0.5 / 4140 * 1e3).toBeCloseTo(0.121, 3)
  })
})

describe('UC31 ch8 maths', () => {
  it('f8-1 transfer characteristic', () => {
    expect(m8.openLoopOut(65e-6)).toBeCloseTo(13, 9)
    expect(m8.openLoopOut(1e-3)).toBe(13)
    expect(m8.openLoopOut(-1)).toBe(-13)
  })
  it('i8-1 defaults, non-inverting and inverting', () => {
    const r = m8.loopResult(m8.LOOP_DEFAULT)
    expect(r.beta).toBeCloseTo(0.01, 6)
    expect(r.loop).toBeCloseTo(1000, 6)
    expect(r.loopDb).toBeCloseTo(60, 6)
    expect(r.feedbackFactor).toBeCloseTo(1001, 6)
    expect(r.gIdeal).toBeCloseTo(100, 9)
    expect(r.gain).toBeCloseTo(99.9001, 4)
    expect(r.errorPct).toBeCloseTo(-0.0999, 4)
    expect(r.vdMicro).toBeCloseTo(10, 9)
    expect(r.sens).toBeCloseTo(0.000999, 6)
    expect(m8.prefixed(r.rinCl, 'Ω')).toBe('2.00 GΩ')
    expect(m8.prefixed(r.routCl, 'Ω')).toBe('74.9 mΩ')
    const inv = m8.loopResult({ ...m8.LOOP_DEFAULT, config: 'inv' })
    expect(inv.gIdeal).toBeCloseTo(-99, 9)
    expect(inv.gain).toBeCloseTo(-98.9011, 4)
    expect(m8.prefixed(inv.rinCl, 'Ω')).toBe('1.00 kΩ')
  })
  it('i8-1 edge cases stay finite', () => {
    const f = m8.loopResult({ ...m8.LOOP_DEFAULT, r2: 0 })
    expect(f.follower).toBe(true)
    expect(f.beta).toBe(1)
    expect(f.gIdeal).toBe(1)
    const z = m8.loopResult({ ...m8.LOOP_DEFAULT, r2: 0, config: 'inv' })
    expect(z.zeroGain).toBe(true)
    expect(z.errorPct).toBeNull()
    expect(Number.isFinite(z.gain)).toBe(true)
    expect(m8.prefixed(0.5, 'Ω')).toBe('500 mΩ')
  })
  it('f8-2 worked example 8.2', () => {
    expect(m8.closedLoopGain(200_000, 0.02)).toBeCloseTo(49.9875, 4)
    expect(200_000 * 0.02).toBe(4000)
  })
  it('f8-3 chain', () => {
    expect(m8.invertingOut(1.5, 10, 68)).toBeCloseTo(-10.2, 9)
    expect(m8.invertingOut(0.75, 10, 68)).toBeCloseTo(-5.1, 9)
    // saturated line: 3 V at the input, −13 V at the output → 10 kΩ from the input
    expect(3 + (-13 - 3) * (10 / 78)).toBeCloseTo(0.949, 3)
    expect(1.5 / 10e3).toBeCloseTo(150e-6, 12)
  })
  it('f8-4 adder, difference amplifier, instrumentation amplifier', () => {
    const a = m8.adder()
    expect(a.i1 * 1e6).toBeCloseTo(120, 6)
    expect(a.i2 * 1e6).toBeCloseTo(-76.9, 1)
    expect(a.ifb * 1e6).toBeCloseTo(43.1, 1)
    expect(a.vout).toBeCloseTo(-0.862, 3)
    expect(m8.diffAmp(2, 2.01)).toBeCloseTo(0.1, 9)
    const ia = m8.inAmp()
    expect(ia.i * 1e6).toBeCloseTo(12.2, 1)
    expect(ia.vo1).toBeCloseTo(1.756, 3)
    expect(ia.vo2).toBeCloseTo(2.254, 3)
    expect(ia.vout).toBeCloseTo(0.996, 3)
  })
  it('f8-5 check points', () => {
    expect(m8.F_IN).toBeCloseTo(15.915, 3)
    expect(m8.F_OUT).toBeCloseTo(3.386, 3)
    const pts: [number, number][] = [[1, -15.01], [3.39, 3.37], [10, 14.05], [15.9, 16.79], [16.6, 16.99], [100, 19.89], [1000, 20.0]]
    for (const [f, v] of pts) expect(m8.singleSupplyDb(f)).toBeCloseTo(v, 1)
    expect(m8.cascadedCorner(m8.F_IN, m8.F_OUT)).toBeCloseTo(16.6, 1)
  })
  it('f8-6 open and closed loop', () => {
    expect(m8.openLoopDb(1)).toBeCloseTo(105.85, 2)
    expect(m8.openLoopDb(5)).toBeCloseTo(m8.openLoopDb(0) - 3.0103, 3)
    expect(m8.openLoopDb(1e6)).toBeCloseTo(0, 1)
    expect(m8.closedLoopMag(0, 0.01)).toBeCloseTo(99.95, 2)
    expect(m8.closedLoopDb(0, 0.01)).toBeCloseTo(39.996, 3)
    expect(m8.closedLoopCorner(0.01)).toBeCloseTo(10005, 0)
    expect(m8.closedLoopMag(0, 0.1)).toBeCloseTo(9.9995, 4)
    expect(m8.closedLoopCorner(0.1)).toBeCloseTo(100005, 0)
    expect(m8.closedLoopMag(50e3, 0.01)).toBeCloseTo(19.6, 1)
    expect(m8.closedLoopDb(50e3, 0.01)).toBeCloseTo(25.85, 2)
    expect(m8.closedLoopMag(50e3, 0.1)).toBeCloseTo(8.94, 2)
    expect(m8.closedLoopDb(50e3, 0.1)).toBeCloseTo(19.03, 2)
    expect(m8.loopMagAt(100, 0.01)).toBeCloseTo(99.9, 1)
  })
  it('i8-2 defaults and edges', () => {
    const r = m8.tanhResult(m8.TANH_DEFAULT)
    expect(r.ainc).toBeCloseTo(408.3, 1)
    expect(r.openDev).toBeCloseTo(-59.17, 2)
    expect(r.g0).toBeCloseTo(9.90099, 5)
    expect(r.ginc).toBeCloseTo(9.7609, 4)
    expect(r.closedDev).toBeCloseTo(-1.41, 2)
    expect(r.ff).toBeCloseTo(101, 6)
    expect(r.vin).toBeCloseTo(1.013, 3)
    const n = m8.tanhResult({ ...m8.TANH_DEFAULT, vo: 12.9 })
    expect(n.ainc).toBeCloseTo(15.33, 2)
    expect(n.nearSat).toBe(true)
    expect(Number.isFinite(n.vin)).toBe(true)
    expect(m8.tanhResult({ a0: 10, gt: 100, vo: 5 }).exceeds).toBe(true)
    const [vin, vout] = m8.closedLoopPoint(0.001, 1000, 0.1)
    expect(vout).toBeCloseTo(m8.tanhAmp(0.001, 1000), 12)
    expect(vin).toBeCloseTo(0.001 + 0.1 * vout, 12)
  })
})

describe('UC31 ch9 maths', () => {
  it('f9-2 lossy integrator', () => {
    const { rin, rf, c } = m9.LOSSY
    expect(m9.fHI(rf, c)).toBeCloseTo(482.3, 1)
    const fh = m9.fHI(rf, c)
    expect(20 * Math.log10(m9.lossyMag(fh, rin, rf, c))).toBeCloseTo(16.99, 2)
    expect(m9.lossyLag(fh, rf, c)).toBeCloseTo(45, 6)
    expect(m9.integratorErrorPct(10)).toBeCloseTo(-0.4963, 3)
    expect(20 * Math.log10(10 / Math.sqrt(101))).toBeCloseTo(-0.0432, 3)
    expect(m9.lossyLag(4823, rf, c)).toBeCloseTo(84.29, 2)
    expect(m9.lossyMag(1e4, rin, rf, c)).toBeCloseTo(0.4817, 4)
    expect(20 * Math.log10(m9.lossyMag(1e4, rin, rf, c))).toBeCloseTo(-6.34, 2)
    expect(m9.lossyLag(1e4, rf, c)).toBeCloseTo(87.24, 2)
    expect(m9.lossyAsyDb(10, rin, rf, c)).toBeCloseTo(20, 9)
  })
  it('f9-2 differentiator', () => {
    const { rin, rf, c } = m9.DIFF
    expect(m9.fLO(rin, c)).toBeCloseTo(15915, 0)
    expect(m9.diffMag(1591.5, rin, rf, c)).toBeCloseTo(1.194, 3)
    expect(20 * Math.log10(m9.diffMag(1591.5, rin, rf, c))).toBeCloseTo(1.54, 2)
    expect(m9.diffLead(1591.5, rin, c)).toBeCloseTo(84.29, 2)
    expect(m9.diffMag(15915, rin, rf, c)).toBeCloseTo(8.485, 3)
    expect(20 * Math.log10(m9.diffMag(15915, rin, rf, c))).toBeCloseTo(18.57, 2)
    expect(m9.diffLead(15915, rin, c)).toBeCloseTo(45, 2)
    expect(20 * Math.log10(12)).toBeCloseTo(21.58, 2)
    expect(m9.diffAsyDb(1e6, rin, rf, c)).toBeCloseTo(21.58, 2)
  })
  it('f9-1 harmonic spectra', () => {
    const sq = [0, -9.54, -13.98, -16.9, -19.08, -20.83, -22.28, -23.52, -24.61, -25.58]
    const tr = [0, -19.08, -27.96, -33.8, -38.17, -41.66, -44.55, -47.04, -49.23, -51.14]
    m9.ODD_HARMONICS.forEach((n, k) => {
      expect(m9.squareRelDb(n)).toBeCloseTo(sq[k], 2)
      // the spec lists −44.55 (n = 13) and −49.23 (n = 17); the exact values are −44.558 and −49.218
      expect(Math.abs(m9.triangleRelDb(n) - tr[k])).toBeLessThan(0.02)
      expect(m9.triangleRelDb(n)).toBeCloseTo(2 * m9.squareRelDb(n), 12)
    })
    expect(m9.triangleAmp(1, m9.OMEGA1_RIN_C)).toBeCloseTo(2.026, 3)
    expect(m9.triangleAmp(3, m9.OMEGA1_RIN_C)).toBeCloseTo(0.2251, 3)
  })
  it('f9-3 three regimes and the ideal triangle', () => {
    expect(m9.lossySquarePeak(0.25, 10)).toBeCloseTo(10.0, 2)
    expect(m9.lossySquarePeak(1, 10)).toBeCloseTo(9.17, 2)
    expect(m9.lossySquarePeak(10, 10)).toBeCloseTo(1.558, 3)
    expect(m9.idealTrianglePeak(10, 10)).toBeCloseTo(1.571, 3)
    // waveform: starts at +peak, falls, is the negative half a period later, and is continuous across the half period
    const k = 1
    expect(m9.lossySquare(0, k, 10)).toBeCloseTo(m9.lossySquarePeak(k, 10), 9)
    expect(m9.lossySquare(0.5 - 1e-9, k, 10)).toBeCloseTo(-m9.lossySquarePeak(k, 10), 6)
    expect(m9.lossySquare(0.5, k, 10)).toBeCloseTo(-m9.lossySquarePeak(k, 10), 9)
    expect(m9.lossySquare(0.25, k, 10)).toBeCloseTo(-m9.lossySquare(0.75, k, 10), 9)
    expect(m9.idealTriangle(0, 10, 10)).toBeCloseTo(m9.idealTrianglePeak(10, 10), 12)
    expect(m9.idealTriangle(0.25, 10, 10)).toBeCloseTo(0, 12)
  })
  it('i9-1 defaults', () => {
    const { rin, rf, c } = m9.LOSSY
    const k = 1e4 / m9.fHI(rf, c)
    expect(k).toBeCloseTo(20.73, 2)
    expect(m9.idealIntegratorMag(1e4, rin, c)).toBeCloseTo(0.4823, 4)
    expect(m9.integratorErrorPct(k)).toBeCloseTo(-0.12, 2)
    expect(m9.integratorStatus(k)).toBe('integrating')
    expect(m9.integratorStatus(5)).toBe('not-integrating')
    expect(m9.integratorStatus(0.5)).toBe('amplifier')
  })
  it('f9-4 cascaded first-order filters', () => {
    expect(m9.LP.k).toBeCloseTo(5.125, 3)
    expect(m9.HPF.k).toBeCloseTo(5.294, 3)
    expect(m9.lpMag(m9.LP.fc)).toBeCloseTo(3.624, 3)
    expect(m9.hpMag(m9.HPF.fc)).toBeCloseTo(3.744, 3)
    expect(m9.IDEAL_PRODUCT).toBeCloseTo(27.13, 2)
    expect(20 * Math.log10(m9.IDEAL_PRODUCT)).toBeCloseTo(28.67, 2)
    const p = m9.cascadePeak()
    expect(p.mag).toBeLessThan(m9.IDEAL_PRODUCT)
    expect(p.f).toBeGreaterThan(m9.HPF.fc)
    expect(p.f).toBeLessThan(m9.LP.fc)
  })
  it('f9-5 / i9-2 current source', () => {
    // I_C in amperes: (100/101)(15 - V_IN)/0.1 Ω
    expect(m9.icFromVin(0, 100, 100) * 1e3).toBeCloseTo(148.51, 2)
    expect(m9.icFromVin(5, 100, 100) * 1e3).toBeCloseTo(99.01, 2)
    expect(m9.icFromVin(10, 100, 100) * 1e3).toBeCloseTo(49.5, 2)
    expect(m9.icFromVin(14, 100, 100) * 1e3).toBeCloseTo(9.9, 2)
    expect(m9.ieIdeal(5, 100) * 1e3).toBeCloseTo(100, 9)
    const d = m9.sourceResult(m9.SOURCE_DEFAULT)
    expect(d.vre).toBeCloseTo(10, 9)
    expect(d.ie).toBeCloseTo(100, 6)
    expect(d.ic).toBeCloseTo(99.01, 2)
    expect(d.vc).toBeCloseTo(-5.1, 2)
    expect(d.vec).toBeCloseTo(10.1, 2)
    expect(d.power).toBeCloseTo(1.0, 2)
    expect(d.rlMax).toBeCloseTo(200, 0)
    expect(d.inCompliance).toBe(true)
    const out = m9.sourceResult({ ...m9.SOURCE_DEFAULT, rl: 300 })
    expect(out.inCompliance).toBe(false)
    expect(m9.icAgainstRl(m9.SOURCE_DEFAULT, 300)).toBeNaN()
    expect(m9.sourceResult({ ...m9.SOURCE_DEFAULT, rl: 0 }).vc).toBe(-15)
  })
})
