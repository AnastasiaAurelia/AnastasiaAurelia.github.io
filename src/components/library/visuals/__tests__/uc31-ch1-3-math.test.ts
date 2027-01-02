import { describe, expect, it } from 'vitest'
import * as m1 from '../uc31/math-ch01'
import * as m2 from '../uc31/math-ch02'
import * as m3 from '../uc31/math-ch03'

/** TS parity with the chapters' Python verification numbers (values quoted in the visual specs). */

describe('UC31 ch1 maths', () => {
  it('E24 band gap 1.3 to 1.5 is the largest: 1.365 to 1.425', () => {
    const g = m1.largestBandGap()
    expect(g.lowerValue).toBe(1.3)
    expect(g.upperValue).toBe(1.5)
    expect(g.from).toBeCloseTo(1.365, 6)
    expect(g.to).toBeCloseTo(1.425, 6)
    expect(m1.E24).toHaveLength(24)
    expect(m1.idealE24(0)).toBe(1)
    expect(m1.idealE24(12)).toBeCloseTo(Math.sqrt(10), 12)
  })
  it('decibel ladder', () => {
    expect(m1.dbVoltage(2)).toBeCloseTo(6.0206, 4)
    expect(m1.dbPower(2)).toBeCloseTo(3.0103, 4)
    expect(m1.dbVoltage(0.7071)).toBeCloseTo(-3.0103, 3)
    expect(m1.dbVoltage(0)).toBeNull()
    expect(m1.dbPower(0)).toBeNull()
    expect(m1.ladderVoltageRatio(-3.0103)).toBeCloseTo(0.7071, 4)
    expect(m1.ladderPowerRatio(20)).toBeCloseTo(100, 9)
  })
  it('dB calculator defaults (Example values)', () => {
    const c = m1.dbCalc(0.2, 2, 1000, 1000)
    expect(c.av).toBeCloseTo(10, 9)
    expect(c.gv).toBeCloseTo(20, 9)
    expect(c.pin).toBeCloseTo(40e-6, 12)
    expect(c.pout).toBeCloseTo(4e-3, 12)
    expect(c.gp).toBeCloseTo(20, 9)
    expect(c.diff).toBeCloseTo(0, 9)
    const d = m1.dbCalc(0.2, 2, 1000, 100)
    expect(d.diff).toBeCloseTo(10 * Math.log10(1000 / 100), 9)
    expect(m1.dbCalc(0, 2, 1, 1).undefinedZero).toBe(true)
    expect(m1.dbCalc(-0.2, 2, 1, 1).usedMagnitude).toBe(true)
    const ch = m1.chainGain([12, -3.5, 26])
    expect(ch.totalDb).toBeCloseTo(34.5, 9)
    expect(ch.ratio).toBeCloseTo(53.09, 2)
  })
  it('impedance of Example 1.8', () => {
    const x = 2 * Math.PI * 1000 * 10e-3 - 1 / (2 * Math.PI * 1000 * 1e-6)
    expect(x).toBeCloseTo(-96.32, 2)
    const z = m1.impedance(100, x)
    expect(z.mag).toBeCloseTo(138.85, 2)
    expect(z.angleDeg).toBeCloseTo(-43.93, 1)
    const d = m1.impedance(1, 1)
    expect(d.mag).toBeCloseTo(Math.SQRT2, 12)
    expect(d.angleDeg).toBeCloseTo(45, 12)
  })
  it('10X probe steps', () => {
    expect(m1.compensatedCx()).toBeCloseTo(2.2222e-12, 15)
    const u = m1.probeStep(1e-12)
    expect(u.edgeRatio).toBeCloseTo(0.0476, 4)
    expect(u.tau).toBeCloseTo(18.9e-6, 9)
    expect(5 * u.edgeRatio).toBeCloseTo(0.238, 3)
    expect(m1.probeStep(4e-12).edgeRatio).toBeCloseTo(0.1667, 4)
    expect(m1.probeStep(4e-12).tau).toBeCloseTo(21.6e-6, 9)
    expect(m1.probeStep(m1.compensatedCx()).edgeRatio).toBeCloseTo(0.1, 12)
    // waveform: edge height at 0, settles to 0.5 V, falling edge goes below zero when over-compensated
    expect(m1.probeOutput(0, 1e-12)).toBeCloseTo(0.238, 3)
    expect(m1.probeOutput(0.4e-3, 1e-12)).toBeCloseTo(0.5, 6)
    expect(m1.probeOutput(0.5e-3, m1.compensatedCx())).toBeCloseTo(0.5 - 0.5, 6)
    expect(m1.probeOutput(0.5e-3, 4e-12)).toBeCloseTo(0.5 - 5 * (4 / 24), 6)
    expect(m1.probeOutput(0.25e-3, m1.compensatedCx())).toBeCloseTo(0.5, 9)
  })
  it('real source at the default operating point', () => {
    const s = m1.sourceLoad(9.28, 8.7, 1000)
    expect(s.vl).toBeCloseTo(9.2, 3)
    expect(s.i * 1e3).toBeCloseTo(9.2, 2)
    expect(s.pl * 1e3).toBeCloseTo(84.6, 1)
    expect(s.ps * 1e3).toBeCloseTo(0.7, 1)
    expect(s.eff * 100).toBeCloseTo(99.1, 1)
    expect(s.isc).toBeCloseTo(1.0667, 3)
    expect(s.pmax).toBeCloseTo(2.4745, 3)
    expect(s.ratio).toBeCloseTo(0.034, 3)
    const half = m1.sourceLoad(9.28, 8.7, 8.7)
    expect(half.eff).toBeCloseTo(0.5, 12)
    expect(half.ratio).toBeCloseTo(1, 12)
    expect(m1.loadPower(9.28, 8.7, 8.7)).toBeCloseTo(half.pmax, 12)
    expect(m1.currentUnit(1.07).unit).toBe('A')
    expect(m1.currentUnit(0.0092).unit).toBe('mA')
    expect(m1.powerUnit(0.0846).unit).toBe('mW')
  })
})

describe('UC31 ch2 maths', () => {
  it('first-order marked points', () => {
    const lowDb = [-0.043, -0.969, -3.01, -6.99, -20.043]
    const lowPh = [-5.71, -26.57, -45, -63.43, -84.29]
    m2.F21_POINTS.forEach((x, k) => {
      expect(m2.firstOrderDb(x, 'low')).toBeCloseTo(lowDb[k], 2)
      expect(m2.firstOrderPhase(x, 'low')).toBeCloseTo(lowPh[k], 2)
    })
    const highDb = [-20.043, -6.99, -3.01, -0.969, -0.043]
    const highPh = [84.29, 63.43, 45, 26.57, 5.71]
    m2.F21_POINTS.forEach((x, k) => {
      expect(m2.firstOrderDb(x, 'high')).toBeCloseTo(highDb[k], 2)
      expect(m2.firstOrderPhase(x, 'high')).toBeCloseTo(highPh[k], 2)
    })
    expect(m2.asymptoteDb(2, 'low')).toBeCloseTo(-6.0206, 4)
    expect(m2.asymptoteDb(0.5, 'high')).toBeCloseTo(-6.0206, 4)
    expect(m2.asymptoteDb(2, 'high')).toBe(0)
    expect(m2.phaseApprox(0.05, 'low')).toBe(0)
    expect(m2.phaseApprox(1, 'low')).toBeCloseTo(-45, 12)
    expect(m2.phaseApprox(100, 'low')).toBe(-90)
    expect(m2.phaseApprox(1, 'high')).toBeCloseTo(45, 12)
    expect(m2.cornerFrequency(15e3, 10e-9)).toBeCloseTo(1061.03, 2)
  })
  it('default interactive readouts', () => {
    const fc = m2.cornerFrequency(15e3, 10e-9)
    const x = 2122 / fc
    expect(x).toBeCloseTo(2.0, 3)
    expect(m2.firstOrderGain(x, 'low')).toBeCloseTo(0.4472, 3)
    expect(m2.firstOrderDb(x, 'low')).toBeCloseTo(-6.99, 2)
    expect(m2.firstOrderPhase(x, 'low')).toBeCloseTo(-63.43, 1)
    expect(m2.firstOrderDb(x, 'low') - m2.asymptoteDb(x, 'low')).toBeCloseTo(-0.97, 2)
  })
  it('square wave through an RC low-pass (exact steady state)', () => {
    const T = 0.5e-3
    expect(m2.rcSquarePeakToPeak(25e-6, T)).toBeCloseTo(1.9998, 4)
    expect(m2.rcSquarePeakToPeak(0.25e-3, T)).toBeCloseTo(0.9242, 4)
    expect(m2.rcSquarePeakToPeak(0.7958e-3, T)).toBeCloseTo(0.3116, 4)
    expect(m2.rampPeakToPeak(0.7958e-3, T)).toBeCloseTo(0.3142, 3)
    // the waveform really spans that peak-to-peak value and is continuous across the edge
    let lo = Infinity
    let hi = -Infinity
    for (let k = 0; k < 2000; k++) {
      const v = m2.rcSquareSteady((k / 2000) * T, 0.25e-3, T)
      lo = Math.min(lo, v)
      hi = Math.max(hi, v)
    }
    expect(hi - lo).toBeCloseTo(0.9242, 3)
    expect(m2.rcSquareSteady(T / 2 - 1e-12, 0.25e-3, T)).toBeCloseTo(m2.rcSquareSteady(T / 2 + 1e-12, 0.25e-3, T), 6)
  })
  it('probe divider step response', () => {
    const under = m2.probeStepParams(1e-12)
    expect(under.v0).toBeCloseTo(0.0476, 4)
    expect(under.tau).toBeCloseTo(18.9e-6, 9)
    const ok = m2.probeStepParams(m2.probeCompensation())
    expect(m2.probeCompensation()).toBeCloseTo(2.2222e-12, 15)
    expect(ok.v0).toBeCloseTo(0.1, 12)
    expect(ok.tau).toBeCloseTo(20e-6, 9)
    expect(m2.probeStepParams(4e-12).v0).toBeCloseTo(0.1667, 4)
    expect(m2.probeStepParams(4e-12).tau).toBeCloseTo(21.6e-6, 9)
    expect(m2.probeStepV(-1e-6, 1e-12)).toBe(0)
    expect(m2.probeStepV(0, 4e-12)).toBeCloseTo(0.1667, 4)
    expect(m2.probeStepV(1e-3, 4e-12)).toBeCloseTo(0.1, 9)
    expect(m2.probeStepV(50e-6, m2.probeCompensation())).toBeCloseTo(0.1, 12)
  })
  it('tank circuit numbers of Figure 2.4 and the default of Interactive 2.2', () => {
    const C = 190e-12
    const L = m2.inductanceFor(455e3, C)
    expect(L * 1e6).toBeCloseTo(644.0, 1)
    const cases = [
      [6154, 3.34, 136.1, 392.0, 528.1],
      [10000, 5.43, 83.77, 415.0, 498.8],
      [42920, 23.31, 19.52, 445.3, 464.9],
    ]
    for (const [r, q, bw, fl, fh] of cases) {
      expect(m2.bandwidthOf(r, C) / 1e3).toBeCloseTo(bw, 1)
      expect(m2.qOf(r, C, L)).toBeCloseTo(q, 1)
      const h = m2.halfPower(1 / r, C, 455e3)
      expect(h.fL / 1e3).toBeCloseTo(fl, 0)
      expect(h.fH / 1e3).toBeCloseTo(fh, 0)
      expect(Math.sqrt(h.fL * h.fH) / 1e3).toBeCloseTo(455, 6)
      expect(h.fH - h.fL).toBeCloseTo(m2.bandwidthOf(r, C), 3)
      // half-power points sit at 0.7071
      expect(m2.tankResponse(h.fL, 455e3, m2.qOf(r, C, L))).toBeCloseTo(Math.SQRT1_2, 9)
      expect(m2.tankResponse(h.fH, 455e3, m2.qOf(r, C, L))).toBeCloseTo(Math.SQRT1_2, 9)
    }
    expect(m2.effectiveR(10e3, null, 4, null)).toBe(10e3)
    expect(m2.effectiveR(10e3, 1e3, 4, null)).toBeCloseTo(1 / (1 / 10e3 + 1 / 16e3), 6)
    expect(m2.effectiveR(10e3, null, 4, 1e6)).toBeLessThan(10e3)
    expect(2 * 10e3 * C * 1e6).toBeCloseTo(3.8, 2)
    const a = m2.admittance(415e3, 455e3, 5.43)
    expect(a.yOverG).toBeGreaterThan(1)
    expect(m2.admittance(455e3, 455e3, 5.43).bOverG).toBeCloseTo(0, 12)
  })
  it('cascaded tuned circuits', () => {
    expect(m2.cascadeCrossing(1)).toBeCloseTo(1, 12)
    expect(m2.cascadeCrossing(2)).toBeCloseTo(0.6436, 4)
    expect(m2.cascadeCrossing(3)).toBeCloseTo(0.5098, 4)
    expect(m2.cascadeDb(4, 1)).toBeCloseTo(-12.3, 1)
    expect(m2.cascadeDb(4, 2)).toBeCloseTo(-24.61, 2)
    expect(m2.cascadeDb(4, 3)).toBeCloseTo(-36.91, 2)
    expect(m2.cascadeDb(1, 1)).toBeCloseTo(-3.01, 2)
    expect(m2.cascadeDb(1, 2)).toBeCloseTo(-6.02, 2)
  })
  it('AM and detector', () => {
    expect(m2.detectorLimit(0.8, 5000) * 1e6).toBeCloseTo(23.87, 2)
    expect(m2.detectorLimit(1, 5000)).toBe(0)
    expect(1 / (2 * Math.PI * 10e-6) / 1e3).toBeCloseTo(15.92, 2)
    expect(m2.audioAttenuationDb(5000, 10e-6)).toBeCloseTo(-0.41, 2)
    expect(m2.audioAttenuationDb(455e3, 10e-6)).toBeCloseTo(-29.13, 2)
    expect((m2.detectorLimit(0.8, 5000) / 27e3) * 1e9).toBeCloseTo(0.884, 3)
    expect(1 / (2 * Math.PI * 20e-6) / 1e3).toBeCloseTo(7.96, 2)
    expect(m2.amEnvelope(0, 0.5, 1000)).toBeCloseTo(1.5, 12)
    const dt = 1e-6
    const v = Array.from({ length: 2000 }, (_, k) => m2.amWave(k * dt, 0.5, 1000, 20e3))
    const out = m2.peakFollower(v, dt, 20e-6)
    expect(Math.max(...out)).toBeLessThanOrEqual(1.5 + 1e-9)
    expect(out.every((y, k) => y >= v[k] - 1e-12)).toBe(true)
  })
})

describe('UC31 ch3 maths', () => {
  it('diode curve and worked-example points', () => {
    expect(m3.diodeI(0.6) * 1e3).toBeCloseTo(0.2105, 3)
    expect(m3.diodeI(0.7) * 1e3).toBeCloseTo(9.853, 2)
    expect(m3.vAtCurrent(1e-3)).toBeCloseTo(0.6405, 3)
    expect(m3.vAtCurrent(1e-2)).toBeCloseTo(0.7004, 3)
    expect(m3.VOLTS_PER_DECADE * 1e3).toBeCloseTo(59.9, 1)
    expect(m3.vEnterLog(1e-12)).toBeCloseTo(0.1022, 3)
    expect(m3.diodeI(0.02)).toBeCloseTo(2.32e-14, 15)
  })
  it('Q-point and models at the defaults', () => {
    const d = m3.diodeModels(5, 1000)
    expect(d.exact.vd).toBeCloseTo(0.6786, 4)
    expect(d.exact.id * 1e3).toBeCloseTo(4.321, 3)
    expect(d.ideal * 1e3).toBeCloseTo(5, 9)
    expect(d.errIdeal).toBeCloseTo(15.7, 1)
    expect(d.constDrop * 1e3).toBeCloseTo(4.3, 9)
    expect(d.errConst).toBeCloseTo(-0.5, 1)
    expect(d.pwlParams.vgamma).toBeCloseTo(0.6339, 4)
    expect(d.pwlParams.rf).toBeCloseTo(6.65, 2)
    expect(d.pwl * 1e3).toBeCloseTo(4.337, 3)
    expect(d.errPwl).toBeCloseTo(0.4, 1)
    expect(d.rd).toBeCloseTo(6.017, 3)
  })
  it('Q-point edge cases', () => {
    const low = m3.diodeModels(0.2, 100000, 1e-16)
    expect(low.exact.id).toBeLessThan(1e-9)
    expect(low.errorsMeaningful).toBe(false)
    expect(low.errIdeal).toBeNull()
    expect(low.constDrop).toBe(0)
    expect(Number.isFinite(low.rd)).toBe(true)
    // Q-point always solved, for extreme parameters too
    for (const [vs, r, is] of [[20, 100, 1e-9], [0.2, 100, 1e-16], [20, 1e5, 1e-16]] as const) {
      const q = m3.solveQ(vs, r, is)
      expect(Number.isFinite(q.vd) && Number.isFinite(q.id)).toBe(true)
      expect(Math.abs(m3.diodeI(q.vd, is) - q.id)).toBeLessThan(Math.max(q.id * 1e-3, 1e-13))
    }
  })
  it('small-signal swings (Figure 3.3)', () => {
    const iq = 4.321
    expect(m3.smallSignalExact(iq, 5)).toBeCloseTo(0.9163, 3)
    expect(m3.smallSignalExact(iq, -5)).toBeCloseTo(-0.7559, 3)
    expect(m3.smallSignalLinear(iq, 5)).toBeCloseTo(0.831, 3)
    expect(m3.smallSignalExact(iq, 26)).toBeCloseTo(7.425, 3)
    expect(m3.smallSignalExact(iq, -26)).toBeCloseTo(-2.731, 3)
    expect(m3.smallSignalLinear(iq, 26)).toBeCloseTo(4.321, 9)
  })
  it('rectifier peaks and averages (Figure 3.4)', () => {
    expect(m3.windingPeak(24)).toBeCloseTo(33.94, 2)
    expect(m3.rectPeak('half')).toBeCloseTo(33.24, 2)
    expect(m3.rectPeak('centre')).toBeCloseTo(16.27, 2)
    expect(m3.rectPeak('bridge')).toBeCloseTo(32.54, 2)
    expect(m3.rectAverage('half')).toBeCloseTo(10.46, 1)
    expect(m3.rectAverage('centre')).toBeCloseTo(10.11, 1)
    expect(m3.rectAverage('bridge')).toBeCloseTo(20.23, 1)
    expect(m3.rectOut('half', 0.75 * (1 / 60))).toBe(0)
  })
  it('capacitor-input supply defaults', () => {
    const p = { topology: 'bridge', vrms: 12, c: 2200e-6, rl: 100, vf: 0.7 } as const
    const r = m3.supply(p)
    expect(r.vpk).toBeCloseTo(15.57, 2)
    expect(r.il).toBeCloseTo(0.1557, 4)
    expect(r.vrFormula).toBeCloseTo(0.59, 2)
    expect(r.vdc).toBeCloseTo(15.28, 2)
    expect(r.vrExact).toBeCloseTo(0.533, 3)
    expect(r.rlcPeriods).toBeCloseTo(26.4, 1)
    expect(r.conductionAngle).toBeCloseTo(0.2644, 3)
    expect((r.conductionTime ?? 0) * 1e3).toBeCloseTo(0.7, 2)
    expect(r.formulaErrorPct).toBeGreaterThan(0)
    // the waveform is continuous, peaks at vpk and bottoms out at vpk - vrExact
    let lo = Infinity
    let hi = -Infinity
    for (let k = 0; k < 6000; k++) {
      const v = m3.supplyWave(p, r, 0.02 + (k / 6000) * 0.05)
      lo = Math.min(lo, v)
      hi = Math.max(hi, v)
    }
    expect(hi).toBeCloseTo(r.vpk, 1)
    expect(hi - lo).toBeCloseTo(r.vrExact as number, 2)
    const ints = m3.conductionIntervals(p, r, 3 / 60)
    expect(ints.length).toBeGreaterThan(4)
    expect(ints[1][1] - ints[1][0]).toBeCloseTo(r.tr - (r.decay as number), 9)
  })
  it('supply topologies and edge cases', () => {
    const half = m3.supply({ topology: 'half', vrms: 12, c: 2200e-6, rl: 100, vf: 0.7 })
    const bridge = m3.supply({ topology: 'bridge', vrms: 12, c: 2200e-6, rl: 100, vf: 0.7 })
    expect(half.fr).toBe(60)
    expect(bridge.fr).toBe(120)
    expect(half.vpk).toBeCloseTo(12 * Math.SQRT2 - 0.7, 9)
    const ct = m3.supply({ topology: 'centre', vrms: 12, c: 2200e-6, rl: 100, vf: 0.7 })
    expect(ct.vpk).toBeCloseTo((12 * Math.SQRT2) / 2 - 0.7, 9)
    expect(half.vrExact).toBeGreaterThan(bridge.vrExact as number)
    const dead = m3.supply({ topology: 'bridge', vrms: 1, c: 2200e-6, rl: 100, vf: 1 })
    expect(dead.noOutput).toBe(true)
    expect(m3.supplyWave({ topology: 'bridge', vrms: 1, c: 1e-3, rl: 100, vf: 1 }, dead, 0.01)).toBe(0)
    const small = m3.supply({ topology: 'half', vrms: 12, c: 10e-6, rl: 10, vf: 0.7 })
    expect(small.rlcShort).toBe(true)
    expect(small.vrExact).not.toBeNull()
    expect(small.vrExact as number).toBeLessThanOrEqual(small.vpk)
    expect(small.vrFormula).toBeGreaterThan(small.vpk)
    expect(small.vdc).toBeNull()
    expect(small.solverFailed).toBe(false)
  })
  it('Zener regulator (Worked example 3.8)', () => {
    expect(m3.zenerCurrent(11, 0) * 1e3).toBeCloseTo(49.17, 2)
    expect(m3.zenerCurrent(12, 0) * 1e3).toBeCloseTo(57.5, 2)
    expect(m3.zenerCurrent(13, 0) * 1e3).toBeCloseTo(65.83, 2)
    expect(m3.zenerCurrent(11, 0.04) * 1e3).toBeCloseTo(9.17, 2)
    expect(m3.zenerRLmin(12)).toBeCloseTo(88.7, 1)
    expect(m3.zenerOut(12, 50)).toBeCloseTo(3.529, 3)
    expect(m3.zenerOut(12, 20)).toBeCloseTo(1.714, 3)
    expect(m3.zenerOut(12, 1000)).toBe(5.1)
    expect(m3.zenerOut(12, m3.zenerRLmin(12))).toBeCloseTo(5.1, 9)
  })
  it('clamper and clipper (Worked example 3.9)', () => {
    expect(m3.clamperOut(5)).toBeCloseTo(0.7, 12)
    expect(m3.clamperOut(-5)).toBeCloseTo(-9.3, 12)
    expect(m3.clipperOut(5)).toBeCloseTo(2.7, 12)
    expect(m3.clipperOut(-5)).toBeCloseTo(-4.545, 3)
    expect(m3.clipStartDeg()).toBeCloseTo(36.44, 2)
    expect(180 - m3.clipStartDeg()).toBeCloseTo(143.56, 2)
  })
})
