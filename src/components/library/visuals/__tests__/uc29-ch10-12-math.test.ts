import { describe, expect, it } from 'vitest'
import * as m10 from '../uc29/math-ch10'
import * as m11 from '../uc29/math-ch11'
import * as m12 from '../uc29/math-ch12'

const rcDefault = { R: 2000, C: 50e-9, Vi: 3, w: 2e4 }

describe('UC29 ch10 math (parity with the chapter numbers)', () => {
  it('i10-1 / f10-1 defaults (Worked example 10.2)', () => {
    const r = m10.rcDrive(rcDefault)
    expect(r.rc * 1e6).toBeCloseTo(100, 9)
    expect(r.x).toBeCloseTo(2, 12)
    expect(r.mag).toBeCloseTo(0.4472, 4)
    expect(r.amp).toBeCloseTo(1.342, 3)
    expect(r.phaseDeg).toBeCloseTo(-63.43, 2)
    expect(r.delay * 1e6).toBeCloseTo(55.36, 2)
    expect(r.Vp.re).toBeCloseTo(0.6, 12)
    expect(r.Vp.im).toBeCloseTo(-1.2, 12)
    expect(r.A).toBeCloseTo(-0.6, 12)
    expect(r.fBreak).toBeCloseTo(1591.5, 1)
    expect(Math.atan(2)).toBeCloseTo(1.107, 3)
  })
  it('capacitor starts at 0 and settles to the steady state', () => {
    expect(m10.rcTotal(rcDefault, 0)).toBeCloseTo(0, 12)
    const t = 20 * 100e-6
    expect(m10.rcTotal(rcDefault, t)).toBeCloseTo(m10.rcSteady(rcDefault, t), 6)
    expect(m10.rcSteady(rcDefault, 0)).toBeCloseTo(0.6, 12)
  })
  it('i10-1 edge regimes and window', () => {
    expect(m10.rcRegime(5e-4)).toBe('low')
    expect(m10.rcRegime(2)).toBe('mid')
    expect(m10.rcRegime(2e3)).toBe('high')
    expect(m10.rcTmax(rcDefault)).toBeCloseTo((6 * 2 * Math.PI) / 2e4, 12) // 6 periods beat 8RC = 0.8 ms
    const [lo, hi] = m10.rcFreqRange({ ...rcDefault, w: 1e7 })
    expect(hi).toBeGreaterThan(7)
    expect(lo).toBeCloseTo(2, 9)
  })
  it('f10-2 impedances and crossings', () => {
    expect(m10.zL(1e3, 0.01)).toBeCloseTo(10, 12)
    expect(m10.zC(1e3, 1e-7)).toBeCloseTo(1e4, 6)
    expect(m10.zC(1e4, 1e-7)).toBeCloseTo(1000, 6)
    expect(m10.zL(1e5, 0.01)).toBeCloseTo(1000, 6)
    const w0 = m10.resonance(0.01, 1e-7)
    expect(w0).toBeCloseTo(31622.78, 1)
    expect(m10.zL(w0, 0.01)).toBeCloseTo(316.2, 1)
  })
  it('f10-3 marked points', () => {
    expect(m10.lpMag(1)).toBeCloseTo(0.7071, 4)
    expect(m10.hpMag(1)).toBeCloseTo(0.7071, 4)
    expect(m10.lpPhase(1)).toBeCloseTo(-45, 9)
    expect(m10.hpPhase(1)).toBeCloseTo(45, 9)
    expect(m10.lpMag(0.1)).toBeCloseTo(0.995, 3)
    expect(m10.lpPhase(0.1)).toBeCloseTo(-5.71, 2)
    expect(m10.lpMag(10)).toBeCloseTo(0.0995, 4)
    expect(m10.lpPhase(10)).toBeCloseTo(-84.29, 2)
    expect(m10.toDb(m10.lpMag(1))).toBeCloseTo(-3.01, 2)
  })
  it('f10-4 four outputs at resonance and the complement identity', () => {
    const { L, C, R } = m10.RLC4
    const w0 = m10.resonance(L, C)
    const o = m10.rlcOutputs(w0, L, C, R)
    expect(o.R).toBeCloseTo(1, 9)
    expect(o.C).toBeCloseTo(6.325, 3)
    expect(o.L).toBeCloseTo(6.325, 3)
    expect(o.LC).toBeCloseTo(0, 9)
    const [w2, w1] = m10.bandEdges(w0, R / L)
    expect(w2).toBeCloseTo(29221, 0)
    expect(w1).toBeCloseTo(34221, 0)
    for (const w of [4e3, 2e4, w1, 1e5]) {
      const q = m10.rlcOutputs(w, L, C, R)
      expect(q.R ** 2 + q.LC ** 2).toBeCloseTo(1, 12)
    }
    const h = m10.rlcOutputs(w1, L, C, R)
    expect(h.R).toBeCloseTo(Math.SQRT1_2, 4)
    expect(h.LC).toBeCloseTo(Math.SQRT1_2, 4)
  })
  it('i10-2 series and parallel defaults agree (Q = 6.325)', () => {
    for (const p of [
      { top: 'series' as const, R: 50, L: 0.01, C: 1e-7 },
      { top: 'parallel' as const, R: 2000, L: 0.01, C: 1e-7 },
    ]) {
      const i = m10.resInfo(p)
      expect(i.w0).toBeCloseTo(31623, 0)
      expect(i.f0).toBeCloseTo(5033, 0)
      expect(i.dw).toBeCloseTo(5000, 9)
      expect(i.Q).toBeCloseTo(6.325, 3)
      expect(i.Qmeas).toBeCloseTo(i.Q, 9)
      expect(i.w1).toBeCloseTo(34221, 0)
      expect(i.w2).toBeCloseTo(29221, 0)
      expect(i.prod).toBeCloseTo(1, 12)
      expect(i.alpha).toBeCloseTo(2500, 9)
      expect(i.wd).toBeCloseTo(31524, 0)
      expect(i.regime).toBe('underdamped')
      expect(m10.resMag(p, i.w0)).toBeCloseTo(1, 12)
      expect(m10.resMag(p, i.w1)).toBeCloseTo(Math.SQRT1_2, 9)
      expect(m10.resMag(p, i.w2)).toBeCloseTo(Math.SQRT1_2, 9)
      expect(m10.resPhase(p, i.w0)).toBeCloseTo(0, 9)
      expect(m10.resPhase(p, i.w1)).toBeCloseTo(-45, 6)
    }
  })
  it('i10-2 step response matches the exact forms, including the overdamped and critical cases', () => {
    const p = { top: 'series' as const, R: 50, L: 0.01, C: 1e-7 }
    const i = m10.resInfo(p)
    expect(m10.resStep(p, 0)).toBe(0)
    // peak of the envelope is 2α/ω_d
    expect(m10.resEnvelopePeak(p)).toBeCloseTo(5000 / 31524.0, 4)
    // value at a quarter ringing period equals the envelope times e^{-αt}
    const t = Math.PI / 2 / (i.wd as number)
    expect(m10.resStep(p, t)).toBeCloseTo(((2 * i.alpha) / (i.wd as number)) * Math.exp(-i.alpha * t), 12)
    // overdamped: R = 1000 Ω, L = 1 mH, C = 1 μF → Q = sqrt(L/C)/R = 0.0316
    const od = { top: 'series' as const, R: 1000, L: 0.001, C: 1e-6 }
    expect(m10.resInfo(od).regime).toBe('overdamped')
    expect(m10.resInfo(od).wd).toBeNull()
    const tt = 1e-3
    const a = 1000 / (2 * 0.001)
    const r = Math.sqrt(a * a - 1 / (0.001 * 1e-6))
    expect(m10.resStep(od, tt)).toBeCloseTo((2 * a) / (2 * r) * (Math.exp((-a + r) * tt) - Math.exp((-a - r) * tt)), 12)
    expect(m10.resStepWindow(od)).toBeGreaterThan(0)
    // critical: R = 2·sqrt(L/C) = 63.2456 Ω for L = 1 mH, C = 1 μF
    const cr = { top: 'series' as const, R: 2 * Math.sqrt(0.001 / 1e-6), L: 0.001, C: 1e-6 }
    expect(m10.resInfo(cr).regime).toBe('critical')
    expect(m10.resStep(cr, 1e-4)).toBeGreaterThan(0)
    // high Q zooms the axis
    const hq = { top: 'series' as const, R: 1, L: 0.1, C: 1e-8 }
    expect(m10.resInfo(hq).Q).toBeGreaterThan(200)
    expect(m10.resFreqRange(hq).zoomed).toBe(true)
    expect(m10.resFreqRange(p).zoomed).toBe(false)
  })
  it('f10-5 tuner', () => {
    expect(m10.tunerMag(1030)).toBeCloseTo(1, 12)
    expect(m10.tunerMag(1040)).toBeCloseTo(0.449, 3)
    expect(m10.tunerMag(1020)).toBeCloseTo(0.445, 3)
    expect(m10.tunerMag(1050)).toBeCloseTo(0.245, 3)
    const half = Math.sqrt(25 + 1030 ** 2)
    expect(half + 5).toBeCloseTo(1035.01, 2)
    expect(half - 5).toBeCloseTo(1025.01, 2)
    expect(m10.tunerMag(half + 5)).toBeCloseTo(Math.SQRT1_2, 3)
  })
})

describe('UC29 ch11 math', () => {
  it('f11-2 gains and rail crossings', () => {
    const g = m11.F112.As.map((A) => m11.ncGain(A, 0.1))
    expect(g[0]).toBeCloseTo(9.9998, 4)
    expect(g[1]).toBeCloseTo(9.9999, 4)
    expect(g[2]).toBeCloseTo(9.99995, 5)
    expect(12 / g[0]).toBeCloseTo(1.200024, 6)
    expect(12 / g[1]).toBeCloseTo(1.200012, 6)
    expect(12 / g[2]).toBeCloseTo(1.200006, 6)
    expect(12 / 0.5e6).toBeCloseTo(24e-6, 12)
    expect(m11.openLoop(1e6, 20e-6, 12)).toBe(12)
    expect(m11.openLoop(1e6, -20e-6, 12)).toBe(-12)
    expect(m11.openLoop(1e6, 5e-6, 12)).toBeCloseTo(5, 12)
  })
  it('f11-3 numerical annotation', () => {
    const r = m11.amp(m11.AMP_DEFAULT)
    expect(r.beta).toBeCloseTo(0.1, 12)
    expect(r.vo).toBeCloseTo(4.99995, 5)
    expect(r.beta * r.vo).toBeCloseTo(0.499995, 6)
    expect((r.vd) * 1e6).toBeCloseTo(5, 3)
  })
  it('i11-1 defaults, non-inverting', () => {
    const r = m11.amp(m11.AMP_DEFAULT)
    expect(r.ideal).toBeCloseTo(10, 12)
    expect(r.exact).toBeCloseTo(9.9999, 5)
    expect(r.errPpm).toBeCloseTo(-10.0, 1)
    expect(r.loop).toBeCloseTo(1e5, 6)
    expect(m11.expText(r.loop)).toBe('1.00e5')
    expect(r.saturated).toBe(false)
    expect(r.small).toBe(false)
  })
  it('i11-1 inverting defaults (f11-4 example)', () => {
    const r = m11.amp({ ...m11.AMP_DEFAULT, config: 'inverting' })
    expect(r.ideal).toBeCloseTo(-9, 12)
    expect(r.exact).toBeCloseTo(-8.99991, 5)
    expect(r.vo).toBeCloseTo(-4.499955, 6)
    expect(r.vd * 1e6).toBeCloseTo(-4.5, 3)
    const ideal = m11.amp({ ...m11.AMP_DEFAULT, config: 'inverting', A: 1e12 })
    expect(ideal.vo).toBeCloseTo(-4.5, 6)
  })
  it('i11-1 saturation uses the clipped-output formulas', () => {
    const n = m11.amp({ ...m11.AMP_DEFAULT, vin: 2 })
    expect(n.saturated).toBe(true)
    expect(n.vo).toBe(12)
    expect(n.vd).toBeCloseTo(2 - 0.1 * 12, 12)
    const i = m11.amp({ ...m11.AMP_DEFAULT, config: 'inverting', vin: 2 })
    expect(i.saturated).toBe(true)
    expect(i.vo).toBe(-12)
    expect(i.vd).toBeCloseTo(-((9000 * 2 + 1000 * -12) / 10000), 12)
    expect(m11.amp({ ...m11.AMP_DEFAULT, A: 5 }).small).toBe(true)
    for (const A of [1e2, 1e4, 1e8]) expect(Number.isFinite(m11.gainErrPpm('noninverting', A, 1000, 9000))).toBe(true)
    expect(m11.gainErrPpm('noninverting', 1e2, 1000, 9000)).toBeCloseTo((-1 / 11) * 1e6, 3)
  })
  it('f11-5 integrator and differentiator waveforms', () => {
    expect(m11.f115Input(0.25)).toBe(1)
    expect(m11.f115Input(0.75)).toBe(-1)
    expect(m11.f115Integrator(0.5)).toBeCloseTo(-5, 12)
    expect(m11.f115Integrator(0.25)).toBeCloseTo(-2.5, 12)
    expect(m11.f115Integrator(1)).toBeCloseTo(0, 12)
    expect(m11.f115Integrator(0.75)).toBeCloseTo(-2.5, 12)
    expect(m11.f115Differentiator(0.01)).toBe(-10)
    expect(m11.f115Differentiator(0.51)).toBe(10)
    expect(m11.f115Differentiator(0.3)).toBe(0)
    // pulse area RC·ΔV = 0.1 ms × 2 V = 0.2 V·ms
    expect(10 * 0.02).toBeCloseTo(0.2, 12)
  })
  const base = { circuit: 'integrator' as const, wave: 'square' as const, Vin: 1, f: 1000, R: 1e4, C: 1e-8, Vos: 0, shunt: false, Rp: 1e6, VS: 12 }
  it('i11-2 defaults: 5.00 V p-p, −10 V/ms', () => {
    const s = m11.simulate(base)
    expect(s.pp).toBeCloseTo(5, 6)
    expect(s.tRail).toBeNull()
    expect(m11.integratorSlope(1, 1e4, 1e-8, 0) / 1e3).toBeCloseTo(-10, 9)
  })
  it('i11-2 offset runs to the rail; the shunt stops it', () => {
    const slow = { ...base, f: 100, R: 1e3, C: 1e-9 } // RC = 1 µs: 2 mV drifts at 2000 V/s
    expect(m11.simulate({ ...base, Vos: 2e-3 }).tRail).toBeNull() // default RC is too slow to reach a rail in 5 periods
    const off = m11.simulate({ ...slow, Vos: 2e-3 })
    expect(off.tRail).not.toBeNull()
    expect(Math.max(...off.vo.map(Math.abs))).toBeCloseTo(12, 9)
    const sh = m11.simulate({ ...slow, Vos: 2e-3, shunt: true, Rp: 1e4 })
    expect(sh.tRail).toBeNull()
    expect(Math.max(...sh.vo.map(Math.abs))).toBeLessThan(12)
  })
  it('i11-2 sine gain and differentiator', () => {
    expect(m11.sineGain('integrator', 1000, 1e4, 1e-8)).toBeCloseTo(1 / (2 * Math.PI * 1000 * 1e-4), 12)
    expect(m11.sineGain('differentiator', 1000, 1e4, 1e-8)).toBeCloseTo(2 * Math.PI * 1000 * 1e-4, 12)
    const sq = m11.simulate({ ...base, circuit: 'differentiator' })
    expect(sq.idealisedSpikes).toBe(true)
    expect(sq.peakIdeal).toBeCloseTo(40, 6) // 100 µs × 2 V / 5 µs
    expect(Math.max(...sq.vo)).toBe(12)
    const tri = m11.simulate({ ...base, circuit: 'differentiator', wave: 'triangle' })
    expect(tri.peakIdeal).toBeCloseTo(1e-4 * 4 * 1000, 9)
    for (const a of [sq, tri]) expect(a.vo.every(Number.isFinite)).toBe(true)
  })
})

describe('UC29 ch12 math', () => {
  it('f12-1 time constants and rail time', () => {
    const { A, RC, gm } = m12.F121
    expect(1e6 / m12.invT(A, RC, gm, 0.4)).toBeCloseTo(0.9999, 4)
    expect(1e6 / m12.invT(A, RC, gm, 0.6)).toBeCloseTo(-1.0001, 4)
    expect(m12.invT(A, RC, gm, m12.NEUTRAL_GAMMA)).toBeCloseTo(0, 6)
    expect(m12.f121Curve(m12.NEUTRAL_GAMMA, 7)).toBeCloseTo(1, 9)
    expect(m12.f121RailTime(0.6)).toBeCloseTo(9.39, 2)
    expect(m12.f121Curve(0.4, 0)).toBeCloseTo(1, 12)
  })
  it('f12-2 comparator', () => {
    expect(m12.comparatorOut(1, 12, 1e5)).toBe(-12)
    expect(m12.comparatorOut(-1, 12, 1e5)).toBe(12)
    expect(m12.comparatorOut(0.12e-3, 12, 1e5)).toBeCloseTo(-12, 9)
    expect(m12.comparatorOut(0.06e-3, 12, 1e5)).toBeCloseTo(-6, 9)
  })
  it('i12-1 transition counts', () => {
    const d = m12.countTransitions(0.05, 0.1, 4000)
    expect(d.count).toBe(1)
    expect(m12.countTransitions(0, 0, 4000).count).toBe(1)
    expect(m12.countTransitions(0, 0.1, 4000).count).toBe(1)
    // the ramp only spans ±0.2 V, so a threshold above that never switches
    expect(m12.countTransitions(0, 0.3, 4000).count).toBe(0)
    const chatter = m12.countTransitions(0.05, 0, 4000)
    expect(chatter.count).toBeGreaterThan(1)
    expect(m12.countTransitions(0.05, 0.1, 4000).count).toBe(1)
    expect(m12.countTransitions(0.4, 0.1, 4000).count).toBeGreaterThan(1)
    expect(m12.levelAt(d, 1e-3)).toBe(1)
    expect(m12.levelAt(d, 3.9e-3)).toBe(-1)
    expect(m12.schmittInput(2000, 4000, 0.3)).toBe(0)
  })
  it('i12-1 fine sampling count at h = 0, a = 0.05 (Worked example 12.2)', () => {
    expect(m12.countTransitions(0.05, 0, 4_000_000).count).toBe(9)
  })
  it('f12-4 / i12-2 relaxation oscillator', () => {
    const r = m12.relax(1e-3, 0.5, 12)
    expect(r.t1 * 1e3).toBeCloseTo(0.693, 3)
    expect(r.th * 1e3).toBeCloseTo(1.099, 3)
    expect(r.T * 1e3).toBeCloseTo(2.197, 3)
    expect(1 / r.T).toBeCloseTo(455.1, 1)
    const flips = [0, 1, 2, 3, 4].map((k) => m12.flipTime(r, k) * 1e3)
    expect(flips[0]).toBeCloseTo(0.693, 3)
    expect(flips[1]).toBeCloseTo(1.792, 3)
    expect(flips[2]).toBeCloseTo(2.89, 3)
    expect(flips[3]).toBeCloseTo(3.989, 3)
    expect(flips[4]).toBeCloseTo(5.088, 3)
    expect(m12.relaxVc(r, r.t1 - 1e-12)).toBeCloseTo(6, 6)
    expect(m12.relaxVc(r, flips[1] * 1e-3)).toBeCloseTo(-6, 6)
    expect(m12.relaxVc(r, flips[2] * 1e-3)).toBeCloseTo(6, 6)
    expect(m12.relaxVo(r, 0)).toBe(12)
    expect(m12.relaxVo(r, 1e-3)).toBe(-12)
    expect(m12.relaxVo(r, 2e-3)).toBe(12)
    // independent of V_S
    expect(m12.relax(1e-3, 0.5, 5).T).toBe(r.T)
    expect(Number.isFinite(m12.relax(1e-3, 0.95, 3).T)).toBe(true)
  })
  it('f12-6 D/A converter', () => {
    expect(m12.dacVoltage(0)).toBeCloseTo(1.25, 12)
    expect(m12.dacVoltage(128)).toBeCloseTo(-0.00490, 4)
    expect(m12.dacVoltage(200)).toBeCloseTo(-0.7108, 3)
    expect(m12.dacVoltage(255)).toBeCloseTo(-1.25, 12)
    expect(m12.DAC_STEP * 1e3).toBeCloseTo(9.80, 2)
    const bits = [0, 1, 2, 3, 4, 5, 6, 7].map(m12.bitVolts)
    expect(bits[0]).toBeCloseTo(0.0098, 4)
    expect(bits[3]).toBeCloseTo(0.0784, 4)
    expect(bits[7]).toBeCloseTo(1.2549, 4)
    expect(bits.reduce((a, b) => a + b, 0)).toBeCloseTo(2.5, 12)
    expect(m12.bitVolts(7) + m12.bitVolts(6) + m12.bitVolts(3)).toBeCloseTo((2.5 * 200) / 255, 12)
  })
  it('f12-7 marked points', () => {
    expect(m12.lpfMag(4000)).toBeCloseTo(0.51, 2)
    expect(m12.dB(m12.lpfMag(4000))).toBeCloseTo(-5.85, 1)
    expect(m12.lpfPhase(4000)).toBeCloseTo(-88.9, 1)
    expect(m12.lpfMag(8000)).toBeCloseTo(0.2065, 3)
    expect(m12.dB(m12.lpfMag(8000))).toBeCloseTo(-13.7, 1)
    expect(m12.lpfPhase(8000)).toBeCloseTo(-125.9, 1)
    expect(m12.lpfMag(16000)).toBeCloseTo(0.0611, 3)
    expect(m12.lpfPhase(16000)).toBeCloseTo(-151.4, 1)
    expect(m12.ampMag(10)).toBeCloseTo(0.1369, 3)
    expect(m12.ampPhase(10)).toBeCloseTo(-97.9, 1)
    expect(m12.ampMag(100)).toBeCloseTo(0.8102, 3)
    expect(m12.ampPhase(100)).toBeCloseTo(-144.1, 1)
    expect(m12.ampMag(1000)).toBeCloseTo(0.9974, 3)
    expect(m12.ampPhase(1000)).toBeCloseTo(-175.9, 1)
    // the −3 dB point of the double-pole filter is at 0.644 of the corner
    expect(m12.lpfMag(0.6436 * m12.F_LPF)).toBeCloseTo(Math.SQRT1_2, 3)
  })
})
