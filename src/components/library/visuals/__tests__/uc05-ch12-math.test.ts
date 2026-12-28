import { describe, expect, it } from 'vitest'
import {
  C3,
  F124_EQ,
  F124_OVERSHOOT_PCT,
  F124_PEAK,
  F124_PEAK_T,
  F124_ZEROS,
  F125_W,
  I121_DEFAULT,
  I122_DEFAULT,
  boxResponse,
  contributionCurve,
  expm1Over,
  f121F,
  f122Q,
  f122Ramp,
  f123F,
  f123R,
  f124V,
  f124W,
  f125Delayed,
  f125V,
  f125Y,
  i121Info,
  i121Top,
  i122Info,
  i122Lag,
  i122X,
  impulseResponse,
  riemann,
  riemannCurve,
  sliceCount,
  snapT,
  u,
} from '../uc05/math-ch12'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC05 ch12 — f12-1 switches', () => {
  it('values quoted in the spec', () => {
    close(f121F(1), 1.4546)
    close(f121F(3), 0.8603)
    close(f121F(0), 1, 1e-12)
    expect(u(0.999 - 1)).toBe(0)
    expect(u(1 - 1)).toBe(1)
    // u(t−1) f(t−1) starts at f(0) = 1, u(t−1) f(t) starts at f(1)
    close(u(1 - 1) * f121F(1 - 1), 1, 1e-12)
  })
})

describe('UC05 ch12 — f12-2 boxes and ramps', () => {
  it('every box has area 1 and the ramp is its running integral', () => {
    for (const h of [1, 0.5, 0.25]) {
      let area = 0
      const n = 20000
      for (let i = 0; i < n; i++) area += f122Q(h, -0.5 + ((i + 0.5) * 2) / n) * (2 / n)
      close(area, 1, 2e-3)
      expect(f122Q(h, h / 2)).toBeCloseTo(1 / h, 12)
      expect(f122Ramp(h, -0.1)).toBe(0)
      expect(f122Ramp(h, h)).toBe(1)
      expect(f122Ramp(h, h / 2)).toBe(0.5)
    }
  })
})

describe('UC05 ch12 — f12-3 generalized derivative', () => {
  it('key values of Worked example 12.3', () => {
    close(f123F(-2), 0.1353)
    close(f123F(-1e-9), 1, 1e-6)
    close(f123F(1e-9), 3, 1e-6)
    close(f123F(2 - 1e-9), 1, 1e-6)
    close(f123F(2 + 1e-9), -1, 1e-6)
    close(f123F(3), 4)
    close(f123R(-2), 0.1353)
    expect(f123R(1)).toBe(-1)
    close(f123R(3.2), 6.4)
    // jump sizes
    close(f123F(1e-9) - f123F(-1e-9), 2, 1e-6)
    close(f123F(2 + 1e-9) - f123F(2 - 1e-9), -2, 1e-6)
  })
})

describe('UC05 ch12 — i12-1 box response', () => {
  it('defaults and h = 0.05 readouts', () => {
    const i = i121Info(I121_DEFAULT)
    close(i.peak, 0.7869)
    close(i.c3, 1.2974)
    close(i.gap, 0.1804)
    close(i.kh, 0.5, 1e-12)
    expect(i.status).toBeNull()
    const j = i121Info({ h: 0.05, k: 1 })
    close(j.peak, 0.9754)
    close(j.c3, 1.0254)
    expect(j.status).toBe('kh small: the box looks like an impulse to this system')
    expect(i121Info({ h: 2, k: 3 }).status).toBe('kh large: the box is long compared with the decay time 1/k')
  })
  it('continuity at t = h, gap equals the largest |x_h − w| for t ≥ h, convergence to the impulse response', () => {
    for (const [h, k] of [[0.5, 1], [2, 3], [0.05, 0.1]] as const) {
      close(boxResponse(h, k, h - 1e-12), boxResponse(h, k, h + 1e-12), 1e-9)
      const gap = i121Info({ h, k }).gap
      let mx = 0
      for (let t = h; t <= 20; t += 0.001) mx = Math.max(mx, Math.abs(boxResponse(h, k, t) - impulseResponse(k, t)))
      close(mx, gap, 1e-6)
    }
    let prev = Infinity
    for (const h of [2, 1, 0.5, 0.25, 0.1, 0.05]) {
      const g = i121Info({ h, k: 1 }).gap
      expect(g).toBeLessThan(prev)
      prev = g
    }
    expect(boxResponse(0.5, 1, -1)).toBe(0)
  })
  it('series branch avoids cancellation; top of the left panel is capped', () => {
    close(expm1Over(1e-8), 1 + 5e-9, 1e-12)
    close(expm1Over(2e-6), Math.expm1(2e-6) / 2e-6, 1e-12)
    close(C3(0.05, 0.1), 1.0025, 1e-4)
    close(i121Top(0.05), 21, 1e-12)
    close(i121Top(0.5), 2.2, 1e-12)
    close(i121Top(2), 1.1, 1e-12)
  })
})

describe('UC05 ch12 — f12-4 step and impulse response of 2x″ + 8x′ + 58x', () => {
  it('overshoot, equilibrium, v′ = w and the zeros of w', () => {
    close(F124_EQ, 0.017241, 1e-6)
    close(F124_PEAK, 0.022148, 1e-6)
    close(f124V(F124_PEAK_T), F124_PEAK, 1e-12)
    close(F124_OVERSHOOT_PCT, 28.5, 0.05)
    const h = 1e-6
    for (const t of [0.2, 0.9, 1.7]) close((f124V(t + h) - f124V(t - h)) / (2 * h), f124W(t), 1e-7)
    for (const z of F124_ZEROS) close(f124W(z), 0, 1e-12)
    close(F124_ZEROS[3], 2.513, 1e-3)
    // slope of w at the origin is 1/m = 1/2; v starts with zero slope
    close(f124W(1e-6) / 1e-6, 0.5, 1e-4)
    close(f124V(1e-4) / 1e-4, 0, 1e-3)
    // inside the vertical axis ranges of the spec
    for (let t = 0; t <= 3; t += 0.01) {
      expect(f124V(t)).toBeLessThan(0.025)
      expect(f124W(t)).toBeGreaterThan(-0.04)
      expect(f124W(t)).toBeLessThan(0.07)
    }
  })
})

describe('UC05 ch12 — f12-5 half-period push of y″ + 4y', () => {
  it('y = v(t) − v(t − π/2) and continuity at the switch-off', () => {
    for (const t of [0.4, 1.2, 2, 4, 7]) close(f125Y(t), f125V(t) + f125Delayed(t), 1e-12)
    close(f125Y(F125_W), 0.5, 1e-12)
    close(f125Y(Math.PI), -0.5, 1e-12)
    close(f125Y((3 * Math.PI) / 2), 0.5, 1e-12)
    const h = 1e-6
    close((f125Y(F125_W + h) - f125Y(F125_W - h)) / (2 * h), 0, 1e-5)
    expect(f125Y(-0.2)).toBe(0)
  })
})

describe('UC05 ch12 — i12-2 slices and the convolution integral', () => {
  it('defaults: n = 48, first deposit 0.25, S(6), x(6), error, lag', () => {
    const i = i122Info(I122_DEFAULT)
    expect(i.n).toBe(48)
    close(i.first, 0.25, 1e-12)
    close(i.S, 1.9263)
    close(i.x, 2.041)
    close(i.error, -0.1147)
    close(i.lag, 1.1071)
  })
  it('Δ = 1/16: n = 96, S(6) = 1.9833, error −0.0577', () => {
    const i = i122Info({ ...I122_DEFAULT, delta: 1 / 16 })
    expect(i.n).toBe(96)
    close(i.S, 1.9833)
    close(i.error, -0.0577)
  })
  it('the Riemann sum converges to the exact convolution as Δ → 0', () => {
    let prev = Infinity
    for (const d of [1, 1 / 2, 1 / 4, 1 / 8, 1 / 16, 1 / 32]) {
      const i = i122Info({ ...I122_DEFAULT, delta: d })
      expect(Math.abs(i.error)).toBeLessThan(prev)
      prev = Math.abs(i.error)
    }
    expect(prev).toBeLessThan(0.03)
    // exact convolution solves x′ + a x = f with x(0) = 0
    const { a, b } = I122_DEFAULT
    const h = 1e-6
    for (const t of [0.5, 3, 9]) close((i122X(a, b, t + h) - i122X(a, b, t - h)) / (2 * h) + a * i122X(a, b, t), 1 + Math.cos(b * t), 1e-6)
    expect(i122X(a, b, 0)).toBe(0)
  })
  it('edge cases: T = 0, b = 0, snapping, the step-like curve matches the sum', () => {
    const z = i122Info({ ...I122_DEFAULT, T: 0 })
    expect(z.n).toBe(0)
    expect(z.S).toBe(0)
    expect(z.x).toBe(0)
    const c = i122Info({ ...I122_DEFAULT, b: 0 })
    expect(Number.isFinite(c.x)).toBe(true)
    close(c.first, 0.25, 1e-12)
    close(c.lag, 2, 1e-12)
    close(i122Lag(0.5, 1), 1.1071, 1e-4)
    close(snapT(6.05, 1 / 8), 6, 1e-12)
    close(snapT(6.07, 1 / 8), 6.125, 1e-12)
    close(snapT(6.07, 1), 6, 1e-12)
    expect(snapT(13, 1 / 8)).toBe(12)
    expect(sliceCount(12, 1 / 32)).toBe(384)
    const { a, b, delta } = I122_DEFAULT
    const n = 48
    const curve = riemannCurve(a, b, delta, n, 6)
    const last = curve[curve.length - 1]
    close(last[0], 6, 1e-9)
    close(last[1], riemann(a, b, delta, n, 6), 1e-9)
    for (const p of curve) expect(Number.isFinite(p[1])).toBe(true)
    const cc = contributionCurve(a, b, delta, 3, 12)
    close(cc[0][1], 0, 1e-12)
    close(cc[1][1], (1 + Math.cos(b * 3 * delta)) * delta, 1e-12)
  })
})
