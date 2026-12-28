import { describe, expect, it } from 'vitest'
import {
  F101_BACK_T,
  F101_BEAT_MAX,
  F101_BEAT_MAX_T,
  I101_DEFAULT,
  currentAmp,
  driveGain,
  drivePhase,
  f101Beat,
  f101Env,
  f101Res,
  f102Gain,
  f102Locus,
  f102Peak,
  f103Dash,
  f103Spring,
  i101Info,
  i102Info,
  I102_DEFAULT,
  peakForceGain,
  practicalOmega,
  rlcInstant,
  rlcPhasors,
  sig4,
} from '../uc05/math-ch10'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC05 ch10 — f10-1 beats against resonance', () => {
  it('beat identity, envelope maximum, zero at 10π, resonant envelope', () => {
    for (const t of [0.3, 4, 15.708, 29.9]) close(f101Beat(t), (2 / 0.76) * Math.sin(0.1 * t) * Math.sin(1.9 * t), 1e-9)
    close(F101_BEAT_MAX, 2.6316)
    close(f101Env(F101_BEAT_MAX_T), 2.6316)
    close(f101Beat(F101_BACK_T), 0, 1e-9)
    close(F101_BEAT_MAX_T / 4, 3.927, 5e-4)
    let mx = 0
    for (let i = 0; i <= 3200; i++) mx = Math.max(mx, Math.abs(f101Res(i / 100)))
    expect(mx).toBeLessThan(8)
    expect(mx).toBeGreaterThan(7.5)
  })
})

describe('UC05 ch10 — f10-2 gain peaks for m = 1, k = 4', () => {
  it('peak dots and the locus ending at (0, 0.25)', () => {
    const p = (b: number) => f102Peak(b)!
    close(p(0.5)[0], 1.9685)
    close(p(0.5)[1], 1.0079)
    close(p(1)[0], 1.8708)
    close(p(1)[1], 0.5164)
    close(p(2)[0], 1.4142)
    close(p(2)[1], 0.2887)
    close(p(Math.sqrt(8))[0], 0, 1e-6)
    close(p(Math.sqrt(8))[1], 0.25)
    expect(f102Peak(4)).toBeNull()
    for (const b of [0.5, 1, 2, 2.8284, 4]) close(f102Gain(b, 0), 0.25, 1e-12)
    const loc = f102Locus()
    expect(loc[loc.length - 1]).toEqual([0, 0.25])
    // gain really peaks at ω_r (grid check)
    let best = 0
    let at = 0
    for (let i = 0; i <= 4000; i++) {
      const g = f102Gain(0.5, i / 1000)
      if (g > best) {
        best = g
        at = i / 1000
      }
    }
    close(at, 1.9685, 2e-3)
    close(best, 1.0079, 1e-3)
  })
})

describe('UC05 ch10 — i10-1 defaults and modes', () => {
  it('defaults (through the spring) reproduce the spec readouts', () => {
    const i = i101Info(I101_DEFAULT)
    close(i.re, 0.76, 1e-9)
    close(i.im, 0.9, 1e-9)
    close(i.mag, 1.178, 5e-4)
    close(i.gain, 3.396, 5e-4)
    close(i.phi, 0.8695)
    close(i.deg, 49.8, 0.05)
    close(i.timeLag, 0.4831)
    close(i.omega0, 2)
    close(i.threshold, 2.828, 5e-4)
    expect(i.hasPeak).toBe(true)
    close(i.omegaR!, 1.9685)
    close(i.peakGain!, 4.032, 5e-4)
  })
  it('force mode is 1/k of the spring mode; dashpot mode peaks at ω0 with gain 1 for any b', () => {
    close(driveGain('force', 1, 0.5, 4, 1.8) * 4, driveGain('spring', 1, 0.5, 4, 1.8), 1e-12)
    for (const b of [0.05, 0.5, 3, 8]) {
      close(driveGain('dashpot', 1, b, 4, 2), 1, 1e-12)
      for (let w = 0.1; w <= 6; w += 0.05) expect(driveGain('dashpot', 1, b, 4, w)).toBeLessThanOrEqual(1 + 1e-12)
      const info = i101Info({ mode: 'dashpot', m: 1, b, k: 4, w: 1 })
      expect(info.hasPeak).toBe(true)
      close(info.omegaR!, 2)
      close(info.peakGain!, 1)
    }
    // phase lag range of the dashpot mode
    for (let w = 0.1; w <= 6; w += 0.1) {
      const p = drivePhase('dashpot', 1, 0.5, 4, w)
      expect(p).toBeGreaterThan(-Math.PI / 2)
      expect(p).toBeLessThan(Math.PI / 2)
    }
  })
  it('no practical resonance when b² ≥ 2mk', () => {
    expect(practicalOmega(1, Math.sqrt(8), 4)).toBeNull()
    expect(practicalOmega(1, 3, 4)).toBeNull()
    expect(peakForceGain(1, 3, 4)).toBeNull()
    const i = i101Info({ mode: 'force', m: 1, b: 3, k: 4, w: 2 })
    expect(i.hasPeak).toBe(false)
    expect(i.peakGain).toBeNull()
    // finite at the smallest damping at resonance
    expect(Number.isFinite(driveGain('spring', 1, 0.05, 4, 2))).toBe(true)
  })
})

describe('UC05 ch10 — f10-3 spring against dashpot', () => {
  it('landmarks of both panels', () => {
    close(f103Spring(0.5, 0), 1, 1e-12)
    close(f103Spring(0.5, 2), 4, 1e-12)
    close(f103Spring(0.5, 1.9685), 4.0316, 5e-4)
    close(f103Dash(0.5, 2), 1, 1e-12)
    close(f103Dash(3, 2), 1, 1e-12)
    close(f103Spring(3, 2), 0.6667)
    for (let w = 0; w < 4; w += 0.01) expect(f103Spring(3, w + 0.01)).toBeLessThan(f103Spring(3, w))
  })
})

describe('UC05 ch10 — i10-2 series RLC', () => {
  it('defaults reproduce the readouts', () => {
    const i = i102Info(I102_DEFAULT)
    close(i.S, -150, 1e-9)
    close(i.Z, 180.3, 0.05)
    close(i.phi, -0.9828)
    close(i.deg, -56.3, 0.05)
    expect(i.phase).toBe('leads')
    close(i.I0, 2.774, 5e-4)
    close(i.VR, 277.4, 0.05)
    close(i.VL, 138.7, 0.05)
    close(i.VC, 554.7, 0.05)
    close(i.omega0, 100, 1e-9)
    close(i.Q, 1, 1e-9)
    expect(i.vcBig).toBe(true)
    expect(i.vlBig).toBe(false)
    expect(sig4(i.S)).toBe('−150.0')
    expect(sig4(i.Z)).toBe('180.3')
    expect(sig4(i.I0)).toBe('2.774')
    expect(sig4(i.VC)).toBe('554.7')
    expect(sig4(i.omega0)).toBe('100.0')
    expect(sig4(i.Q)).toBe('1.000')
  })
  it('at ω = ω0: I0 = 5, φ = 0, in phase, V_L = V_C = 500', () => {
    const i = i102Info({ ...I102_DEFAULT, w: 100 })
    expect(i.atResonance).toBe(true)
    expect(i.phase).toBe('in phase')
    expect(i.phi).toBe(0)
    close(i.I0, 5, 1e-9)
    expect(sig4(i.VL)).toBe('500.0')
    expect(sig4(i.VC)).toBe('500.0')
  })
  it('phase labels, Kirchhoff (phasor sum) and finiteness across the control ranges', () => {
    expect(i102Info({ ...I102_DEFAULT, w: 200 }).phase).toBe('lags')
    const i = i102Info(I102_DEFAULT)
    for (const th of [0, 0.7, 2.1, 4]) {
      const v = rlcInstant(i, 500, th)
      close(v.vr + v.vl + v.vc, v.vin, 1e-9)
      const ph = rlcPhasors(i, 500, th)
      close(ph.vr[1] + ph.vl[1] + ph.vc[1], ph.vin[1], 1e-9)
      close(ph.vr[0] + ph.vl[0] + ph.vc[0], ph.vin[0], 1e-9)
      close(ph.vin[1], v.vin, 1e-9)
    }
    for (const R of [5, 100, 500]) for (const L of [0.1, 1, 2]) for (const C of [20, 100, 500]) for (const w of [10, 100, 300]) {
      const r = i102Info({ R, L, Cuf: C, V0: 500, w })
      for (const v of [r.S, r.Z, r.phi, r.I0, r.VR, r.VL, r.VC, r.Q]) expect(Number.isFinite(v)).toBe(true)
    }
  })
  it('f10-4: peaks V0/R at ω0 = 100 and equal values at ω = 50 and 200', () => {
    for (const [R, p] of [[25, 20], [100, 5], [400, 1.25]] as const) {
      close(currentAmp(R, 1, 1e-4, 500, 100), p, 1e-9)
    }
    for (const [R, v] of [[25, 3.288], [100, 2.774], [400, 1.17]] as const) {
      close(currentAmp(R, 1, 1e-4, 500, 50), v, 5e-4)
      close(currentAmp(R, 1, 1e-4, 500, 200), v, 5e-4)
    }
    for (let w = 0; w <= 300; w += 0.5) expect(currentAmp(25, 1, 1e-4, 500, w)).toBeLessThanOrEqual(20 + 1e-9)
  })
})
