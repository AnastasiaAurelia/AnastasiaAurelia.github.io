import { describe, expect, it } from 'vitest'
import * as m from '../uc31/math-ch13'

/** TS parity with the visual-spec numbers of UC31 chapter 13 (independent Python check of the same formulas). */

describe('UC31 ch13 maths', () => {
  it('f13-1: coupling fractions, corners, ceiling', () => {
    expect(m.couplingFraction(1e6, 1e3)).toBeCloseTo(0.00627, 5)
    expect(m.couplingFraction(1e6, 1e4)).toBeCloseTo(0.0532, 4)
    expect(m.couplingFraction(1e6, 1e5)).toBeCloseTo(0.0988, 4)
    expect(m.couplingFraction(1e4, 1e3)).toBeCloseTo(6.28e-5, 7)
    expect(m.couplingFraction(1e4, 1e4)).toBeCloseTo(6.28e-4, 6)
    expect(m.couplingFraction(1e4, 1e5)).toBeCloseTo(6.28e-3, 4)
    expect(m.couplingCeiling()).toBeCloseTo(0.1, 12)
    expect(m.couplingCorner(1e3) / 1e6).toBeCloseTo(15.9, 1)
    expect(m.couplingCorner(1e4) / 1e6).toBeCloseTo(1.59, 2)
    expect(m.couplingCorner(1e5) / 1e3).toBeCloseTo(159, 0)
    expect(m.couplingFraction(1e12, 1e5)).toBeCloseTo(0.1, 4)
  })

  it('f13-2: single capacitors', () => {
    expect(m.selfResonance(m.CAP_A) / 1e3).toBeCloseTo(112.5, 1)
    expect(m.selfResonance(m.CAP_B) / 1e6).toBeCloseTo(4.109, 3)
    expect(m.zMag(1e3, m.CAP_A)).toBeCloseTo(1.595, 3)
    expect(m.zMag(1e4, m.CAP_A)).toBeCloseTo(0.187, 3)
    expect(m.zMag(1e6, m.CAP_A)).toBeCloseTo(0.1594, 4)
    expect(m.zMag(1e8, m.CAP_A)).toBeCloseTo(12.57, 2)
    expect(m.zMag(1e6, m.CAP_B)).toBeCloseTo(1.498, 3)
    expect(m.zMag(1e8, m.CAP_B)).toBeCloseTo(9.41, 2)
    expect(m.zMag(m.selfResonance(m.CAP_A), m.CAP_A)).toBeCloseTo(0.1, 6)
    expect(m.zMag(m.selfResonance(m.CAP_B), m.CAP_B)).toBeCloseTo(0.05, 6)
  })

  it('i13-1: parallel combination at the spec frequencies', () => {
    const p = (f: number) => m.zParallelMag(f, m.CAP_A, m.CAP_B)
    expect(p(1e5)).toBeCloseTo(0.1, 4)
    expect(p(1e6)).toBeCloseTo(0.1728, 4)
    expect(p(1e7)).toBeCloseTo(0.4837, 4)
    expect(p(1e8)).toBeCloseTo(5.38, 2)
  })

  it('i13-1: peak search', () => {
    // The spec's 0.4247 at 2.00 MHz is the endpoint value of a search restricted to 100 kHz - 2 MHz.
    const limited = m.parallelMaxOn(m.CAP_A, m.CAP_B, 1e5, 2e6)
    expect(limited).toBeNull() // rising to the end of the window: no interior maximum
    expect(m.zParallelMag(2e6, m.CAP_A, m.CAP_B)).toBeCloseTo(0.4247, 4)
    // Between the two self-resonances the true local maximum (Python brute force) is 0.8156 ohm at 2.63 MHz.
    const r = m.bypassResult(m.BYPASS_DEFAULT)
    expect(r.peak.kind).toBe('peak')
    if (r.peak.kind === 'peak') {
      expect(r.peak.z).toBeCloseTo(0.8156, 3)
      expect(r.peak.f / 1e6).toBeCloseTo(2.63, 2)
    }
    expect(r.za).toBeCloseTo(0.1594, 4)
    expect(r.zb).toBeCloseTo(1.498, 3)
    expect(r.zTotal).toBeCloseTo(0.1728, 4)
  })

  it('i13-1 edge cases', () => {
    expect(m.parallelPeak({ ...m.BYPASS_DEFAULT, bOn: false }).kind).toBe('off')
    expect(m.parallelPeak({ ...m.BYPASS_DEFAULT, b: { ...m.CAP_A } }).kind).toBe('coincide')
    // swapping the roles gives the same peak
    const swapped = m.parallelPeak({ ...m.BYPASS_DEFAULT, a: m.CAP_B, b: m.CAP_A })
    expect(swapped.kind).toBe('peak')
    expect(m.zText(5e-4)).toBe('< 1 mΩ')
    expect(m.zText(0.1728)).toBe('0.173 Ω')
    expect(m.hzText(112540)).toBe('113 kHz')
    expect(m.hzText(4109000)).toBe('4.11 MHz')
    for (const f of [1e3, 1e9]) expect(Number.isFinite(m.zParallelMag(f, m.CAP_A, m.CAP_B))).toBe(true)
  })

  it('f13-3: daisy chain and star node voltages', () => {
    const d = m.daisyVolts()
    expect(d.mic).toBeCloseTo(0.3, 12)
    expect(d.line).toBeCloseTo(0.2, 12)
    expect(d.power).toBeCloseTo(0.1, 12)
    expect(m.starVolts()).toEqual({ mic: 0, line: 0, power: 0.1 * 1 })
  })

  it('i13-2: defaults, star preset and edge cases', () => {
    const r = m.groundResult(m.GROUND_DEFAULT)
    expect(r.e).toBeCloseTo(0.1, 12)
    expect(r.ratio).toBeCloseTo(10, 9)
    expect(r.db).toBeCloseTo(20, 9)
    expect(m.ratioText(r.ratio)).toBe('x10.0')
    const star = m.groundResult({ ...m.GROUND_DEFAULT, s: m.STAR_FRACTION })
    expect(star.e * 1e3).toBeCloseTo(0.2, 9)
    expect(star.ratio).toBeCloseTo(0.02, 9)
    expect(m.ratioText(star.ratio)).toBe('x0.020')
    expect(star.db).toBeCloseTo(-33.98, 2)
    const zero = m.groundResult({ ...m.GROUND_DEFAULT, s: 0 })
    expect(zero.e).toBe(0)
    expect(zero.db).toBeNull()
    expect(m.ratioText(5000)).toBe('> 1000x')
    expect(m.ratioText(Infinity)).toBe('> 1000x')
    const w = m.groundWave(m.GROUND_DEFAULT, 0.25e-3)
    expect(w.sig).toBeCloseTo(0.01, 12)
    expect(w.err).toBeCloseTo(0.1, 12)
    expect(w.sum).toBeCloseTo(0.11, 12)
  })

  it('f13-4: gain and bandwidth budget', () => {
    expect(m.pathGain(m.BUDGET.lineRin, m.BUDGET.lineRf)).toBeCloseTo(10, 12)
    expect(m.pathGain(m.BUDGET.micRin, m.BUDGET.micRf)).toBeCloseTo(390, 9)
    expect(m.toDb(10)).toBeCloseTo(20.0, 6)
    expect(m.toDb(390)).toBeCloseTo(51.82, 2)
    expect(m.noiseGain(1e3, 39e3)).toBe(40)
    expect(m.mixerNoiseGain()).toBeCloseTo(31, 9)
    expect(m.bandwidthLimit(1e6, 40) / 1e3).toBeCloseTo(25.0, 2)
    expect(m.bandwidthLimit(1e6, 31) / 1e3).toBeCloseTo(32.26, 2)
    expect(m.bandwidthLimit(5e6, 40) / 1e3).toBeCloseTo(125, 6)
    expect(m.bandwidthLimit(5e6, 31) / 1e3).toBeCloseTo(161.3, 1)
    expect(m.couplingCorner6(3.3e-6, 10e3, 1e3)).toBeCloseTo(4.38, 2)
    expect(m.couplingCorner6(22e-6, 1e3, 1e3)).toBeCloseTo(3.62, 2)
  })
})
