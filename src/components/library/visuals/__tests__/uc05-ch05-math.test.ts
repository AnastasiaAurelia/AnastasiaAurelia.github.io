import { describe, expect, it } from 'vitest'
import { bodeInfo, complexGain, F52, f51C, f51Input, f51MaxTransient, f51Steady, f51SteadyCos, f51X, f52Response, F51_AMPLITUDE, gain, gainAsymptote, gainDb, i51Info, i51Output, i51Residual, normalisedGain, phaseAsymptoteDeg, phaseDeg, phaseLag, phaseShiftPi } from '../uc05/math-ch05'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC05 ch5 — f5-1 x\' + 2x = 2 cos 2t', () => {
  it('steady state (cos 2t + sin 2t)/2 = cos(2t − π/4)/√2, amplitude 0.7071', () => {
    close(F51_AMPLITUDE, 0.7071, 5e-5)
    for (const t of [0, 0.3, 1, 2.5, 6]) close(f51Steady(t), f51SteadyCos(t))
  })
  it('constants C = 1.5, −0.5, −2 for x(0) = 2, 0, −1.5; all solutions within 0.005 of the steady state at t = 3', () => {
    close(f51C(2), 1.5)
    close(f51C(0), -0.5)
    close(f51C(-1.5), -2)
    close(f51MaxTransient(3), 2 * Math.exp(-6))
    expect(f51MaxTransient(3)).toBeLessThan(0.005)
    for (const x0 of [2, 0, -1.5]) close(f51X(x0, 0), x0)
    close(f51Input(0), 2)
  })
})

describe('UC05 ch5 — f5-2 box of heat', () => {
  it('y(4) = 12.64, y(5) = 15.54 (the maximum), y(8) = 3.467; y = 0 before t = 2', () => {
    close(f52Response(4), 12.642, 5e-4)
    close(f52Response(5), 15.537, 5e-4)
    close(f52Response(8), 3.467, 5e-4)
    expect(f52Response(1)).toBe(0)
    close(f52Response(2), 0)
    let best = 0
    for (let t = 0; t <= 14; t += 0.01) best = Math.max(best, f52Response(t))
    close(best, f52Response(5), 1e-3)
    close(f52Response(5 - 1e-9), f52Response(5 + 1e-9), 1e-6)
    expect(F52.level).toBe(20)
  })
})

describe('UC05 ch5 — f5-3 complex gain', () => {
  it('k = 3, ω = 4: |k + iω| = 5, φ = 0.9273, H = 0.12 − 0.16i with modulus 0.2 and argument −φ', () => {
    close(Math.hypot(3, 4), 5)
    close(phaseLag(3, 4), 0.9273, 5e-5)
    const [re, im] = complexGain(3, 4)
    close(re, 0.12)
    close(im, -0.16)
    close(Math.hypot(re, im), 0.2)
    close(Math.atan2(im, re), -phaseLag(3, 4))
    close(gain(3, 4), 3 / 5)
  })
})

describe('UC05 ch5 — f5-4 gain and phase families', () => {
  it('corner ω = k: gain 0.7071 and phase shift −1/4', () => {
    for (const k of [0.25, 0.5, 0.75, 1, 1.25, 1.5]) {
      close(gain(k, k), Math.SQRT1_2)
      close(phaseShiftPi(k, k), -0.25)
    }
  })
  it('check values: k = 1, ω = 3 gain 0.3162 and φ/π 0.3976; k = 0.25, ω = 3 gain 0.0830', () => {
    close(gain(1, 3), 0.3162, 5e-5)
    close(-phaseShiftPi(1, 3), 0.3976, 5e-5)
    close(gain(0.25, 3), 0.083, 5e-5)
  })
})

describe('UC05 ch5 — i5-1 sinusoidal input', () => {
  it('defaults k = 2, ω = 2: g 0.7071, φ 0.7854 (45°), time lag 0.3927, period 3.142, τ 0.5, kH = 0.5 − 0.5i', () => {
    const s = i51Info(2, 2)
    close(s.g, 0.7071, 5e-5)
    close(s.phi, 0.7854, 5e-5)
    close(s.phiDeg, 45, 1e-9)
    close(s.lag, 0.3927, 5e-5)
    close(s.period, 3.142, 5e-4)
    close(s.tau, 0.5)
    close(s.gainRe, 0.5)
    close(s.gainIm, -0.5)
    expect(s.lagVisible).toBe(true)
  })
  it('the formula satisfies x(0) = x0 and the equation (residual 0) over the parameter ranges', () => {
    for (const k of [0.1, 1, 2, 8]) for (const w of [0.1, 1, 5, 20]) for (const x0 of [-2, 0, 1.5]) {
      close(i51Output(k, w, x0, 0), x0, 1e-12)
      for (const t of [0, 0.7, 3, 12]) expect(Math.abs(i51Residual(k, w, x0, t))).toBeLessThan(1e-9)
    }
  })
  it('a very small k and ω put the time lag (≈ 27) beyond the 20-unit window; defaults stay inside', () => {
    expect(i51Info(0.01, 0.05).lagVisible).toBe(false)
    expect(i51Info(2, 0.05).lagVisible).toBe(true)
  })
  it('normalised gain = k times the complex gain', () => {
    const [a, b] = normalisedGain(3, 4)
    const [c, d] = complexGain(3, 4)
    close(a, 3 * c)
    close(b, 3 * d)
  })
})

describe('UC05 ch5 — i5-2 Bode plot', () => {
  it('corner: −3.0103 dB, 45°; one decade up: −20.04 dB, 84.29°', () => {
    close(gainDb(1, 1), -3.0103, 5e-5)
    close(phaseDeg(1, 1), 45, 1e-9)
    close(gainDb(1, 10), -20.043, 5e-4)
    close(phaseDeg(1, 10), 84.289, 5e-4)
    expect(bodeInfo(1, 1).atCorner).toBe(true)
  })
  it('asymptotes: gain 1 below / k/ω above; phase 0, 45 + 45 log10(ω/k), 90; the corner error is √2 − 1', () => {
    expect(gainAsymptote(1, 0.5)).toBe(1)
    close(gainAsymptote(1, 4), 0.25)
    expect(phaseAsymptoteDeg(1, 0.05)).toBe(0)
    expect(phaseAsymptoteDeg(1, 20)).toBe(90)
    close(phaseAsymptoteDeg(1, 1), 45)
    close(phaseAsymptoteDeg(1, 10), 90)
    close(bodeInfo(1, 1).relErrPct, (Math.SQRT2 - 1) * 100, 1e-9)
  })
  it('stays finite across the whole log range', () => {
    for (const lw of [-2, -1, 0, 1, 2]) {
      const b = bodeInfo(1, 10 ** lw)
      for (const v of [b.db, b.g, b.phiDeg, b.asym, b.relErrPct]) expect(Number.isFinite(v)).toBe(true)
    }
  })
})
