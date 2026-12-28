import { describe, expect, it } from 'vitest'
import { coolingInfo, coolingX, f32X, homog, I32_DEFAULT, inputQ, JUMPS, lineQ, paddedRange, residualAt, respExp, rootBeerCrossing, rootBeerOutside, rootBeerSteady, rootBeerX, stairQ, steadyState, superposInfo, totalX, transient, transientC } from '../uc05/math-ch03'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC05 ch3 — f3-1 deposits', () => {
  it('line and staircase meet exactly at t = j/12 (Q = 100 j); between jumps the staircase is below the line', () => {
    for (const j of JUMPS) {
      close(stairQ(j.t), j.Q)
      close(lineQ(j.t), j.Q)
    }
    close(lineQ(5 / 12), 500)
    expect(stairQ(0.2)).toBeLessThan(lineQ(0.2))
    close(lineQ(3 / 12), 300)
    close(1200, 100 * 12)
  })
})

describe('UC05 ch3 — i3-1 superposition for x\' + 2x = a + b e^(−2t)', () => {
  it('defaults: x(1) = 1.4060, x(0) = 1.0000, peak 0.5518, residual 0', () => {
    const s = superposInfo(2, 3, 0)
    close(s.x1, 1.406, 5e-5)
    close(s.x0, 1)
    close(s.peakValue, 0.5518, 5e-5)
    expect(s.peakKind).toBe('peak')
    expect(s.nullCase).toBe(false)
    expect(Math.abs(s.residual1)).toBeLessThan(1e-12)
  })
  it('the total is the sum of the responses to the parts, and the residual vanishes for all a, b, c', () => {
    for (const a of [-4, 0.5, 4]) for (const b of [-6, 0, 3]) for (const c of [-3, 0, 2.5]) {
      for (const t of [0, 0.3, 1, 2.7, 4]) {
        close(totalX(a, b, c, t), a / 2 + respExp(b, t) + homog(c, t))
        expect(Math.abs(residualAt(a, b, c, t))).toBeLessThan(1e-12)
      }
    }
  })
  it('response to the exponential part peaks at t = 1/2 with value b/(2e); negative b gives a trough; b = 0 none', () => {
    close(respExp(3, 0.5), 3 / (2 * Math.E))
    expect(respExp(3, 0.4)).toBeLessThan(respExp(3, 0.5))
    expect(respExp(3, 0.6)).toBeLessThan(respExp(3, 0.5))
    expect(superposInfo(0, -4, 0).peakKind).toBe('trough')
    expect(superposInfo(1, 0, 0).peakKind).toBe('none')
    expect(superposInfo(0, 0, 0).nullCase).toBe(true)
  })
  it('numeric check: x\' + 2x = q by central differences', () => {
    const [a, b, c] = [2, 3, -1]
    const t = 1.3
    const dx = (totalX(a, b, c, t + 1e-6) - totalX(a, b, c, t - 1e-6)) / 2e-6
    close(dx + 2 * totalX(a, b, c, t), inputQ(a, b, t), 1e-6)
  })
  it('paddedRange always includes 0 and never returns NaN', () => {
    const r = paddedRange([1, 1.5])
    close(r[0], -0.15)
    close(r[1], 1.65)
    expect(paddedRange([0, 0])).toEqual([-1, 1])
    expect(paddedRange([Number.NaN, 2]).every(Number.isFinite)).toBe(true)
  })
})

describe('UC05 ch3 — f3-2 and f3-3', () => {
  it('f3-2: every x = 2 + c e^(−2t) solves x\' + 2x = 4; gap to 2 shrinks by e^(−2) per unit time', () => {
    for (const c of [-2, -1, 0, 1, 2, 3]) {
      const t = 0.8
      const dx = (f32X(c, t + 1e-6) - f32X(c, t - 1e-6)) / 2e-6
      close(dx + 2 * f32X(c, t), 4, 1e-6)
      if (c !== 0) close((f32X(c, 2) - 2) / (f32X(c, 1) - 2), Math.exp(-2), 1e-12)
    }
    close(f32X(3, 0), 5)
    close(f32X(1, 3) - 2, Math.exp(-6))
  })
  it('f3-3: x(0) = 32, x(6) = 76.65, crossing of 60 at t = 3.52 h, lag 18 F', () => {
    close(rootBeerX(0), 32)
    close(rootBeerX(6), 76.65, 5e-3)
    const t = rootBeerCrossing(60) ?? 0
    close(t, 3.52, 5e-3)
    close(rootBeerX(t), 60, 1e-9)
    close(rootBeerOutside(5) - rootBeerSteady(5), 18)
    close(rootBeerOutside(5), 90)
    close(rootBeerSteady(5), 72)
    close(rootBeerSteady(6), 78)
    expect(rootBeerCrossing(200)).toBeNull()
  })
})

describe('UC05 ch3 — i3-2 transient and steady state', () => {
  const p = { ...I32_DEFAULT }
  it('defaults reproduce the root beer: k = 0.333, lag 18, x_ss(0) = 42, C = −10, 13.82 h, x(3.5) = 59.89, x_ss(3.5) = 63', () => {
    const i = coolingInfo(p, 3.5)
    close(i.k, 1 / 3)
    close(i.lag ?? 0, 18)
    close(i.xss0, 42)
    close(i.C, -10)
    close(i.onePercent, 13.8155, 5e-4)
    expect(i.onePercentBeyond).toBe(true)
    close(i.xAt, 59.89, 5e-3)
    close(i.xssAt, 63)
    expect(i.ampl).toBeNull()
    expect(i.phase).toBeNull()
    for (const t of [0, 1, 3.5, 6]) close(coolingX(p, t), 42 + 6 * t - 10 * Math.exp(-t / 3))
  })
  it('the solution satisfies x\' + k x = k T_ext (central difference) with an oscillating input too', () => {
    const q = { ...p, b: 10, w: 1.7, tau: 2 }
    const k = 1 / q.tau
    for (const t of [0.5, 2, 7]) {
      const dx = (coolingX(q, t + 1e-6) - coolingX(q, t - 1e-6)) / 2e-6
      close(dx + k * coolingX(q, t), k * (q.T0 + q.a * t + q.b * Math.cos(q.w * t)), 1e-5)
    }
    close(coolingX(q, 0), q.x0)
  })
  it('oscillation amplitude b k/√(k² + w²) and phase delay arctan(w/k) appear only for b > 0', () => {
    const i = coolingInfo({ ...p, b: 6, w: 1 }, 3)
    close(i.ampl ?? 0, (6 * (1 / 3)) / Math.hypot(1 / 3, 1), 1e-12)
    close(i.phase ?? 0, Math.atan(3), 1e-12)
  })
  it('C = 0 when the start equals the steady state; at tau = 10 the 1 percent time is 46.05 h', () => {
    const q = { ...p, x0: 42 }
    expect(coolingInfo(q, 1).noTransient).toBe(true)
    close(transient(q, 5), 0)
    close(coolingInfo({ ...p, tau: 10 }, 1).onePercent, 46.0517, 1e-3)
    expect(coolingInfo({ ...p, tau: 10 }, 1).onePercentBeyond).toBe(true)
    close(coolingInfo({ ...p, tau: 0.25 }, 1).onePercent, 1.1513, 1e-3)
    expect(coolingInfo({ ...p, a: 0 }, 1).lag).toBeNull()
    close(transientC(p), -10)
    close(steadyState(p, 0), 42)
  })
  it('never NaN over the control grid', () => {
    for (const tau of [0.25, 3, 10]) for (const w of [0.1, 1, 3]) for (const b of [0, 20]) for (const a of [-10, 0, 10]) {
      const i = coolingInfo({ tau, x0: 0, T0: 100, a, b, w }, 12)
      for (const v of Object.values(i)) if (typeof v === 'number') expect(Number.isFinite(v)).toBe(true)
    }
  })
})
