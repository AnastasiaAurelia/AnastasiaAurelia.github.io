import { describe, expect, it } from 'vitest'
import {
  FOURIER,
  GIBBS_LIMIT,
  I112_DEFAULT,
  f111Peak,
  f112A,
  f112AS,
  f112B,
  f112BS,
  f112C,
  f112CS,
  f112D,
  f112DS,
  f113Saw10,
  f114Coef,
  f114In,
  f114Out,
  f114Xsp,
  firstCoefficients,
  i111Info,
  i112Model,
  i112Response,
  maxOn,
  partialSum,
  piecewise,
  rmsError,
  sq,
} from '../uc05/math-ch11'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC05 ch11 — square wave partial sums (f11-1, f11-3)', () => {
  it('Gibbs limit and the first peaks', () => {
    close(GIBBS_LIMIT, 1.17898, 5e-5)
    const expected: [number, number, number][] = [
      [1, Math.PI / 2, 1.2732],
      [3, 0.7854, 1.2004],
      [9, 0.3142, 1.1823],
      [33, 0.0924, 1.1793],
    ]
    for (const [N, t, v] of expected) {
      const [x, y] = f111Peak(N)
      close(x, t, 1e-4)
      close(y, v, 1e-4)
      close(x, Math.PI / (N + 1), 1e-4)
    }
    const p99 = maxOn((t) => partialSum(FOURIER.square, 99, t), 1e-6, 0.2)
    close(p99[0], 0.0314, 1e-4)
    close(p99[1], 1.179, 1e-4)
  })
  it('every partial sum passes through the midpoints of the jumps', () => {
    for (const N of [1, 3, 9, 33]) for (const t of [0, Math.PI, -Math.PI]) close(partialSum(FOURIER.square, N, t), 0, 1e-12)
    expect(sq(0)).toBe(0)
    expect(sq(1)).toBe(1)
    expect(sq(-1)).toBe(-1)
    expect(sq(2 * Math.PI + 0.5)).toBe(1)
  })
  it('sawtooth S_10 is 0 at the jumps (midpoint) and ≈ t inside', () => {
    close(f113Saw10(Math.PI), 0, 1e-9)
    close(f113Saw10(-Math.PI), 0, 1e-9)
    close(f113Saw10(0.5), 0.5, 0.2)
  })
})

describe('UC05 ch11 — f11-2 relatives of the square wave', () => {
  it('functions and their partial sums through n = 9 agree away from the jumps and pass through the midpoints', () => {
    close(f112A(1), 1)
    close(f112B(1), 1)
    close(f112B(-1), 0)
    close(f112C(0.5), 1)
    close(f112C(-0.5), -1)
    close(f112D(0), 1)
    close(f112D(2), -1)
    close(f112AS(1.5), 1, 0.1)
    close(f112BS(1.5), 1, 0.06)
    close(f112BS(-1.5), 0, 0.06)
    close(f112CS(0.5), 1, 0.1)
    close(f112DS(0.4), 1, 0.12)
    close(f112AS(0), 0, 1e-12)
    close(f112BS(0), 0.5, 1e-12)
    close(f112CS(0), 0, 1e-12)
    close(f112DS(Math.PI / 2), 0, 1e-12)
    // the cosine series is the sine series shifted by π/2
    for (const t of [0.3, 1.1, 2.9]) close(f112DS(t), f112AS(t + Math.PI / 2), 1e-12)
  })
  it('piecewise: jumps and one-sided limits', () => {
    const p = piecewise(f112D, 2 * Math.PI, [Math.PI / 2, (3 * Math.PI) / 2], -2 * Math.PI, 2 * Math.PI)
    expect(p.jumps.length).toBe(4)
    expect(p.pieces.length).toBe(5)
    for (const j of p.limits) expect(Math.abs(j.left - j.right)).toBe(2)
  })
})

describe('UC05 ch11 — i11-1 coefficients, rms error (11.7) and Gibbs readouts', () => {
  it('defaults: coefficients b1.. and rms 0.2010, peak 1.1823 at 0.3142, overshoot 9.1 %', () => {
    const c = firstCoefficients(FOURIER.square)
    const want = [1.2732, 0.4244, 0.2546, 0.1819, 0.1415]
    c.forEach((x, i) => {
      close(x.value, want[i])
      expect(x.n).toBe(2 * i + 1)
      expect(x.label).toBe(`b${2 * i + 1}`)
    })
    const info = i111Info('square', 9)
    close(info.rms, 0.201, 5e-5)
    close(info.peak![1], 1.1823)
    close(info.peak![0], 0.3142)
    close(info.overshoot!, 0.1823)
    close(info.overshootPct!, 9.1, 0.06)
    expect(info.evenZero).toBe(false)
  })
  it('reference rms values at N = 9', () => {
    close(rmsError(FOURIER.sawtooth, 9), 0.4586, 5e-5)
    close(rmsError(FOURIER.triangle, 9), 0.0115, 5e-5)
    close(rmsError(FOURIER.parabola, 9), 0.0556, 5e-5)
    close(rmsError(FOURIER.onoff, 9), 0.1005, 5e-5)
    close(rmsError(FOURIER.shifted, 9), 0.201, 5e-5)
  })
  it('shifted square peak at π/2 − π/10, no peak readout for continuous functions, even N message', () => {
    const s = i111Info('shifted', 9)
    close(s.peak![0], 1.2566, 1e-4)
    close(s.peak![1], 1.1823)
    expect(i111Info('triangle', 9).peak).toBeNull()
    expect(i111Info('parabola', 9).peak).toBeNull()
    expect(i111Info('square', 10).evenZero).toBe(true)
    expect(i111Info('sawtooth', 10).evenZero).toBe(false)
    const saw = i111Info('sawtooth', 9)
    expect(saw.peak![0]).toBeGreaterThan(Math.PI / 2)
    expect(saw.peak![0]).toBeLessThan(Math.PI)
    // Gibbs: about 9 % of the jump (the slope of the sawtooth adds a little at finite N)
    const pct = i111Info('sawtooth', 99).overshootPct!
    expect(pct).toBeGreaterThan(8)
    expect(pct).toBeLessThan(10)
    close(i111Info('onoff', 9).peak![1], 1.0912, 1e-4)
  })
  it('the series converges to each function: partial sum error shrinks and rms is never negative or NaN', () => {
    for (const k of Object.keys(FOURIER) as (keyof typeof FOURIER)[]) {
      const fn = FOURIER[k]
      let prev = Infinity
      for (const N of [1, 3, 9, 33, 99]) {
        const r = rmsError(fn, N)
        expect(Number.isFinite(r)).toBe(true)
        expect(r).toBeGreaterThanOrEqual(0)
        expect(r).toBeLessThanOrEqual(prev + 1e-12)
        prev = r
      }
      // direct mean-square check against the function at N = 5
      let ms = 0
      const M = 20000
      for (let i = 0; i < M; i++) {
        const t = -Math.PI + ((i + 0.5) * 2 * Math.PI) / M
        ms += (fn.profile(t) - partialSum(fn, 5, t)) ** 2
      }
      close(Math.sqrt(ms / M), rmsError(fn, 5), 2e-3)
    }
  })
})

describe('UC05 ch11 — f11-4 square-wave push of x″ + 26x', () => {
  it('amplitudes, antiphase signs and the dominant fifth harmonic', () => {
    const inp = [1.273, 0.424, 0.255, 0.182, 0.141, 0.116]
    const out = [0.0509, 0.025, 0.2546, 0.0079, 0.0026, 0.0012]
    ;[1, 3, 5, 7, 9, 11].forEach((n, i) => {
      close(f114In(n), inp[i], 5e-4)
      close(f114Out(n), out[i], 5e-5)
      expect(f114Coef(n) < 0).toBe(n >= 7)
    })
    let best = 0
    for (let t = 0; t <= 2 * Math.PI; t += 0.01) best = Math.max(best, Math.abs(f114Xsp(t)))
    expect(best).toBeLessThan(0.4)
    // x'' + 26 x = sq(t): check the equation by finite differences at t = 1
    const h = 1e-3
    const xpp = (f114Xsp(1 + h) - 2 * f114Xsp(1) + f114Xsp(1 - h)) / (h * h)
    close(xpp + 26 * f114Xsp(1), 1, 5e-2)
  })
})

describe('UC05 ch11 — i11-2 steady periodic response', () => {
  it('defaults (square, ω0 = 5, b = 0.4) reproduce the table', () => {
    const m = i112Model(I112_DEFAULT)
    const row = (n: number) => m.harmonics[n - 1]
    close(row(1).gain!, 0.04166, 5e-6)
    close(row(1).lagDeg!, 1.0, 0.05)
    close(row(1).out, 0.053, 5e-5)
    close(row(3).gain!, 0.06232, 5e-6)
    close(row(3).lagDeg!, 4.3, 0.05)
    close(row(3).out, 0.0265, 5e-5)
    close(row(5).gain!, 0.5, 1e-9)
    close(row(5).lagDeg!, 90, 1e-9)
    close(row(5).out, 0.1273, 5e-5)
    close(row(7).gain!, 0.04139, 5e-6)
    close(row(7).lagDeg!, 173.3, 0.05)
    close(row(7).out, 0.0075, 5e-5)
    expect(m.constant).toBe(0)
    expect(m.dominant).toBe(5)
    expect(m.nearest).toBe(5)
  })
  it('triangle at the same settings', () => {
    const m = i112Model({ ...I112_DEFAULT, input: 'triangle' })
    close(m.constant, 0.0628, 5e-5)
    close(m.harmonics[0].out, 0.053, 5e-5)
    close(m.harmonics[4].out, 0.0255, 5e-5)
    expect(m.dominant).toBe(1)
  })
  it('the response satisfies the differential equation (finite differences)', () => {
    for (const input of ['square', 'triangle', 'sawtooth', 'onoff'] as const) {
      const s = { input, w0: 3.3, b: 0.6 }
      const m = i112Model(s)
      const x = (t: number) => i112Response(m, t)
      const h = 1e-3
      const t = 1.3
      const lhs = (x(t + h) - 2 * x(t) + x(t - h)) / (h * h) + (s.b * (x(t + h) - x(t - h))) / (2 * h) + s.w0 * s.w0 * x(t)
      close(lhs, FOURIER[input].profile(t), 0.3)
    }
  })
  it('b = 0: no periodic solution at a present harmonic; absent harmonic is computed normally; exact 0/180 degree lags', () => {
    const m5 = i112Model({ input: 'square', w0: 5, b: 0 })
    expect(m5.noPeriodic).toBe(5)
    const m4 = i112Model({ input: 'square', w0: 4, b: 0 })
    expect(m4.noPeriodic).toBeNull()
    expect(m4.absent).toBe(4)
    expect(m4.harmonics[0].lagDeg).toBe(0)
    expect(m4.harmonics[4].lagDeg).toBe(180)
    for (const h of m4.harmonics) expect(Number.isFinite(h.out)).toBe(true)
    expect(i112Model({ input: 'sawtooth', w0: 4, b: 0 }).noPeriodic).toBe(4)
    // near-resonance: large but finite
    const near = i112Model({ input: 'square', w0: 5.01, b: 0 })
    expect(near.noPeriodic).toBeNull()
    expect(Number.isFinite(near.harmonics[4].out)).toBe(true)
    close(near.harmonics[4].out, 2.5439, 1e-3)
    // constant term finite at the minimum natural frequency
    expect(Number.isFinite(i112Model({ input: 'onoff', w0: 0.5, b: 0 }).constant)).toBe(true)
  })
})
