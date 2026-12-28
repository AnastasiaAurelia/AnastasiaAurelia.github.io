import { describe, expect, it } from 'vitest'
import {
  F144_P,
  I142_DEFAULT,
  LAKE_DEFAULT,
  f141W,
  f141X,
  i142Behaviour,
  i142Range,
  i142RootText,
  i142Roots,
  i142W,
  lakeBounds,
  lakeInfo,
  lakePieces,
  lakeTop,
  snapG,
  xImpulse,
  xImpulseLeft,
  xPeriodic,
  xSingle,
} from '../uc05/math-ch14'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)
const f1 = (v: number, d: number) => v.toFixed(d).replace('-', '−')

describe('UC05 ch14 — f14-1 delayed impulse response', () => {
  it('values quoted in the spec', () => {
    close(f141W(1), 0.0498, 1e-4)
    close(f141X(3), 0.0498, 1e-4)
    expect(f141W(-0.1)).toBe(0)
    expect(f141X(1.9)).toBe(0)
    close(f141W(1e-9), 1, 1e-6)
    close(f141X(2 + 1e-9), 1, 1e-6)
    for (const t of [0.3, 1, 2.5]) close(f141X(t + 2), f141W(t), 1e-12)
  })
})

describe('UC05 ch14 — f14-4 / i14-1 stocking schedules (k = 2, r = 6, A = 1)', () => {
  it('scenario 1 marks', () => {
    close(xSingle(F144_P, 0.5), 2.2642)
    close(xSingle(F144_P, 1), 0.833)
    close(xSingle(F144_P, 3), 0.0153)
    close(xSingle(F144_P, 0.5 + 1e-12), xSingle(F144_P, 0.5 - 1e-12), 1e-9)
  })
  it('scenario 2 marks and continuity', () => {
    for (const [t, v] of [[0.5, 2.2642], [1, 0.833], [1.5, 2.2028], [2, 0.8104], [2.5, 2.1945], [3, 0.8073]] as const) close(xPeriodic(F144_P, t), v)
    for (const t of [0.5, 1, 1.5, 2, 4.5]) close(xPeriodic(F144_P, t + 1e-9), xPeriodic(F144_P, t - 1e-9), 1e-6)
  })
  it('periodic solution solves x′ + kx = f on each half-year (finite-difference check)', () => {
    const h = 1e-6
    for (const t of [0.25, 0.75, 1.25, 2.6, 3.9, 5.2]) {
      const dx = (xPeriodic(F144_P, t + h) - xPeriodic(F144_P, t - h)) / (2 * h)
      const f = Math.floor(t * 2) % 2 === 0 ? 6 : 0
      close(dx + 2 * xPeriodic(F144_P, t), f, 1e-4)
    }
  })
  it('scenario 3 marks, left/right limits and exact dump time uses the value after', () => {
    close(xImpulseLeft(F144_P, 1), 0.5413)
    close(xImpulse(F144_P, 1), 3.5413)
    close(xImpulseLeft(F144_P, 2), 0.4793)
    close(xImpulse(F144_P, 2), 3.4793)
    close(xImpulse(F144_P, 3), 3.4709)
    close(xImpulse(F144_P, 1) - xImpulseLeft(F144_P, 1), 3, 1e-12)
  })
  it('long-run cycle bounds and the average', () => {
    const p = lakeBounds('periodic', LAKE_DEFAULT)!
    close(p.max, 2.1932)
    close(p.min, 0.8068)
    const i = lakeBounds('impulse', LAKE_DEFAULT)!
    close(i.max, 3.4696)
    close(i.min, 0.4696)
    expect(lakeBounds('single', LAKE_DEFAULT)).toBeNull()
    close(lakeInfo('periodic', LAKE_DEFAULT).average ?? NaN, 1.5, 1e-12)
    // k = 0.2 and k = 4 (r = 6)
    const a = lakeBounds('periodic', { k: 0.2, r: 6, A: 1 })!
    close(a.max, 15.7, 0.05)
    close(a.min, 14.3, 0.05)
    close(lakeBounds('impulse', { k: 0.2, r: 6, A: 1 })!.max, 16.5, 0.05)
    close(lakeInfo('impulse', { k: 0.2, r: 6, A: 1 }).average ?? NaN, 15, 1e-12)
    const b = lakeBounds('periodic', { k: 4, r: 6, A: 1 })!
    close(b.max, 1.3212)
    close(b.min, 0.1788)
    close(lakeBounds('impulse', { k: 4, r: 6, A: 1 })!.max, 3.056)
    // the cycle is reached: x one year apart converge to the bounds
    close(xPeriodic(LAKE_DEFAULT, 5.5 - 1e-9), p.max, 1e-3)
  })
  it('spec readouts at k = 0.2: x(6) of the schedules matches the chapter text (≈ 11.3 and 12.8)', () => {
    const p = { k: 0.2, r: 6, A: 1 }
    // the on/off schedule peaks at the end of its last on-phase (t = 5.5), not at t = 6
    close(xPeriodic(p, 5.5), 11.3, 0.15)
    close(xImpulse(p, 6), 12.8, 0.15)
  })
  it('defaults of the interactive: x(3) per scenario and edge cases', () => {
    close(lakeInfo('periodic', LAKE_DEFAULT).x3, 0.8073)
    close(lakeInfo('single', LAKE_DEFAULT).x3, 0.0153)
    close(lakeInfo('impulse', LAKE_DEFAULT).x3, 3.4709)
    expect(lakeInfo('single', LAKE_DEFAULT).average).toBeNull()
    const off = lakeInfo('periodic', { k: 2, r: 0, A: 1 })
    expect(off.noStocking).toBe(true)
    expect(off.max).toBeNull()
    close(off.x3, Math.exp(-6), 1e-12)
    const zero = lakeInfo('impulse', { k: 2, r: 0, A: 0 })
    expect(zero.zero).toBe(true)
    expect(zero.x3).toBe(0)
    expect(lakeTop('periodic', { k: 2, r: 0, A: 0 })).toBe(1)
  })
  it('vertical range: whole number ≥ 1.1 × max and the plotted pieces are finite', () => {
    for (const sc of ['single', 'periodic', 'impulse'] as const) {
      for (const p of [LAKE_DEFAULT, { k: 0.2, r: 10, A: 5 }, { k: 4, r: 0.5, A: 0 }]) {
        const top = lakeTop(sc, p)
        expect(Number.isInteger(top)).toBe(true)
        for (const piece of lakePieces(sc, p)) for (const [, v] of piece) {
          expect(Number.isFinite(v)).toBe(true)
          expect(v).toBeLessThanOrEqual(top / 1.1 + 1e-9)
        }
      }
    }
  })
})

describe('UC05 ch14 — i14-2 feedback roots', () => {
  it('roots and behaviour for the spec gains', () => {
    const r0 = i142Roots(0)
    close(r0.re, -0.5, 1e-12)
    close(r0.im, 1.936, 1e-3)
    expect(i142RootText(0, f1)).toBe('−0.500 ± 1.936 i')
    expect(i142Behaviour(0)).toBe('oscillating, decaying')
    const r3 = i142Roots(3)
    expect(r3.double).toBe(true)
    close(r3.r1, -2, 1e-12)
    expect(i142Behaviour(3)).toBe('critically damped')
    const r6 = i142Roots(6)
    close(r6.r1, -0.628, 1e-3)
    close(r6.r2, -6.372, 1e-3)
    expect(i142Behaviour(6)).toBe('overdamped, decaying')
    expect(i142Roots(-2).re).toBe(0.5)
    expect(i142Behaviour(-2)).toBe('oscillating, growing')
    expect(i142Behaviour(-1)).toBe('undamped oscillation')
    expect(i142Behaviour(-5)).toBe('critically damped')
    expect(i142Behaviour(-6)).toBe('growing')
  })
  it('g = 3 weight function is (1 − 2t)e^{−2t}; g = −1 is cos 2t; w(0) = 1 everywhere', () => {
    for (const t of [0, 0.4, 1.7, 5]) close(i142W(3, t), (1 - 2 * t) * Math.exp(-2 * t), 1e-12)
    for (const t of [0, 0.4, 1.7, 5]) close(i142W(-1, t), Math.cos(2 * t), 1e-12)
    for (const g of [-3, -2, 0, 1.5, 3, 4.9, 6, 8]) close(i142W(g, 0), 1, 1e-12)
  })
  it('weight function is the impulse response: w′ + (1 + g)w + 4∫w = δ-derived identity (second-order ODE check)', () => {
    // W = s/(s² + ps + 4) ⇒ w″ + p w′ + 4 w = 0 for t > 0 with w(0) = 1, w′(0) = −p
    const h = 1e-4
    for (const g of [0, 3, 6, -2]) {
      const p = 1 + g
      close((i142W(g, h) - i142W(g, 0)) / h, -p, 1e-2)
      for (const t of [0.5, 1.3, 2.9]) {
        const d1 = (i142W(g, t + h) - i142W(g, t - h)) / (2 * h)
        const d2 = (i142W(g, t + h) - 2 * i142W(g, t) + i142W(g, t - h)) / (h * h)
        close(d2 + p * d1 + 4 * i142W(g, t), 0, 5e-3 * Math.max(1, Math.abs(i142W(g, t))))
      }
    }
  })
  it('range is clipped at ±1000 with a flag and snapG fixes float noise', () => {
    expect(i142Range(I142_DEFAULT.g).clipped).toBe(false)
    // 1 + g = −2: w grows like e^t and passes 1000 inside 0 ≤ t ≤ 8
    expect(i142Range(-3).clipped).toBe(true)
    expect(snapG(2.9999999999999996)).toBe(3)
    expect(i142Behaviour(snapG(0.1 + 0.2 + 2.7))).toBe('critically damped')
    const big = i142Range(-8)
    expect(big.hi).toBeLessThanOrEqual(1000)
  })
})
