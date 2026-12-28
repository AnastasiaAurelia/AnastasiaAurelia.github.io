import { describe, expect, it } from 'vitest'
import { applyOperator, equationLine, f91Wobble, f91X1, f91X2, f91X3, F91_XP, f93Input, f93Resp, F93_LAG, fractionText, I91_DEFAULT, i91Model, polyEval, polyText, pulseSeries, pulseStats, rootsInfo, simpson, solvePoly, xA, xB, zeroMultiplicity } from '../uc05/math-ch09'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC05 ch9 — f9-1 x″ + 2x′ + 5x = 5t', () => {
  it('initial states, ODE residual, merge with t − 0.4 by t = 4, constant lag 0.4', () => {
    close(f91X1(0), 0)
    close(f91X2(0), 1)
    close(f91X3(0), -1)
    const h = 1e-4
    const d = (f: (t: number) => number, t: number) => (f(t + h) - f(t - h)) / (2 * h)
    close(d(f91X1, 0), 0, 1e-6)
    close(d(f91X2, 0), 0, 1e-6)
    close(d(f91X3, 0), 1, 1e-6)
    for (const f of [f91X1, f91X2, f91X3, F91_XP]) for (const t of [0.3, 2, 6]) close((f(t + h) - 2 * f(t) + f(t - h)) / (h * h) + 2 * d(f, t) + 5 * f(t), 5 * t, 2e-4)
    for (const [f, a, b] of [[f91X1, 0.4, -0.3], [f91X2, 1.4, 0.2], [f91X3, -0.6, -0.3]] as const) {
      expect(Math.abs(f(4) - F91_XP(4))).toBeLessThanOrEqual(f91Wobble(a, b, 4) + 1e-12)
      expect(f91Wobble(a, b, 4)).toBeLessThan(0.03)
    }
    close(7 - F91_XP(7), 0.4)
  })
})

describe('UC05 ch9 — i9-1 undetermined coefficients', () => {
  it('defaults: k = 0, A = 2, B = −6, C = 8, x_p = 2t² − 6t + 8, residual 0, roots −1 and −2, stable', () => {
    const m = i91Model(I91_DEFAULT)
    expect(m.poly.k).toBe(0)
    close(m.poly.A, 2)
    close(m.poly.B, -6)
    close(m.poly.C, 8)
    expect(polyText(m.poly.coef)).toBe('2 t² − 6 t + 8')
    expect(m.residual).toBeLessThan(1e-9)
    expect(m.roots.text).toBe('−1, −2')
    expect(m.roots.allNegative).toBe(true)
    expect(equationLine({ a2: 1, a1: 3, a0: 2 }, { c2: 4, c1: 0, c0: 2 })).toBe('1 x″ + 3 x′ + 2 x = 4 t² + 0 t + 2')
    expect(m.poly.eqs.map((e) => e.terms.map((t) => `${t.coef}${t.letter}${t.diag ? '*' : ''}`).join('+'))).toEqual(['2A*', '2B*+6A', '2C*+3B+2A'])
    expect(m.poly.eqs.map((e) => e.rhs)).toEqual([4, 0, 2])
    for (const t of [0, 1, 4, 10]) close(m.rest!(t), -10 * Math.exp(-t) + 2 * Math.exp(-2 * t) + 2 * t * t - 6 * t + 8, 1e-9)
    expect(m.leaves).toBe(false)
    expect(fractionText(m.poly.A)).toBeNull()
  })
  it('k = 1 (a0 = 0) and k = 2 (a0 = a1 = 0): the trial form gains powers and the residual is zero', () => {
    const op1 = { a2: 1, a1: 2, a0: 0 }
    const q = { c2: 3, c1: -2, c0: 5 }
    const p1 = solvePoly(op1, q)
    expect(p1.k).toBe(1)
    expect(p1.coef[0]).toBe(0)
    close(p1.A, 3 / (3 * 2))
    expect(p1.trial).toBe('x = A t³ + B t² + C t')
    const lhs = applyOperator(op1, p1.coef)
    close(lhs[2], 3)
    close(lhs[1], -2)
    close(lhs[0], 5)
    const op2 = { a2: 2, a1: 0, a0: 0 }
    const p2 = solvePoly(op2, q)
    expect(p2.k).toBe(2)
    close(p2.A, 3 / 24)
    close(p2.B, -2 / 12)
    close(p2.C, 5 / 4)
    const m = i91Model({ a2: 2, a1: 0, a0: 0, c2: 3, c1: -2, c0: 5 })
    expect(m.residual).toBeLessThan(1e-9)
    expect(m.roots.allNegative).toBe(false)
    expect(zeroMultiplicity({ a2: 0, a1: 0, a0: 0 })).toBeNull()
    expect(zeroMultiplicity({ a2: 1, a1: 0, a0: 0 })).toBe(2)
  })
  it('residual is zero over random coefficient sets of every case', () => {
    const vals = [-5, -2.5, -1, 0.5, 1, 3, 5]
    for (const a2 of [0, ...vals]) for (const a1 of [0, ...vals]) for (const a0 of [0, ...vals]) {
      if (a2 === 0 && a1 === 0 && a0 === 0) continue
      const m = i91Model({ a2, a1, a0, c2: 4, c1: -3.5, c0: 7 })
      expect(m.residual).toBeLessThan(1e-7)
    }
  })
  it('first-order and algebraic cases; the zero operator; zero input', () => {
    const f = i91Model({ a2: 0, a1: 2, a0: 4, c2: 0, c1: 2, c0: 0 })
    expect(f.roots.text).toBe('−2')
    expect(f.roots.allNegative).toBe(true)
    close(f.rest!(0), 0)
    const alg = i91Model({ a2: 0, a1: 0, a0: 2, c2: 4, c1: 2, c0: 6 })
    expect(alg.poly.status).toBe('algebraic')
    expect(alg.roots.text).toBeNull()
    expect(alg.rest).toBeNull()
    expect(polyText(alg.poly.coef)).toBe('2 t² + t + 3')
    const z = i91Model({ a2: 0, a1: 0, a0: 0, c2: 4, c1: 2, c0: 6 })
    expect(z.poly.status).toBe('zero-operator')
    expect(z.xpPts).toEqual([])
    const zi = i91Model({ ...I91_DEFAULT, c2: 0, c1: 0, c0: 0 })
    expect(zi.zeroInput).toBe(true)
    expect(polyText(zi.poly.coef)).toBe('0')
  })
  it('an unstable system leaves the plot range; ranges stay finite', () => {
    const u = i91Model({ a2: 1, a1: -3, a0: 2, c2: 4, c1: 0, c0: 2 })
    expect(u.roots.allNegative).toBe(false)
    expect(u.leaves).toBe(true)
    expect(u.range[1]).toBeLessThanOrEqual(1000)
    expect(u.range[0]).toBeGreaterThanOrEqual(-1000)
    for (const [, v] of u.restPts) expect(Number.isNaN(v) || Math.abs(v) <= 1000).toBe(true)
  })
  it('fractions with denominator ≤ 100', () => {
    expect(fractionText(1 / 3)).toBe('1/3')
    expect(fractionText(-2 / 7)).toBe('−2/7')
    expect(fractionText(2)).toBeNull()
    expect(fractionText(Math.PI)).toBeNull()
    expect(rootsInfo({ a2: 1, a1: 2, a0: 5 }).text).toBe('−1 ± 2 i')
    expect(polyEval([8, -6, 2, 0, 0], 2)).toBe(4)
  })
})

describe('UC05 ch9 — f9-3 time invariance', () => {
  it('amplitude √5, lag 0.4636, peaks at the stated times, delayed copies are exact shifts', () => {
    close(F93_LAG, 0.4636, 5e-5)
    close(f93Resp(0, 0), 2)
    const peak = (f: (t: number) => number, lo: number, hi: number) => {
      let best = lo
      for (let t = lo; t <= hi; t += 1e-4) if (f(t) > f(best)) best = t
      return best
    }
    close(peak((t) => f93Resp(0, t), 0, 2), 0.4636, 2e-4)
    close(peak((t) => f93Resp(0, t), 5.5, 8), 6.7468, 2e-4)
    close(peak((t) => f93Resp(Math.PI / 3, t), 0.5, 3), 1.5108, 2e-4)
    close(peak((t) => f93Resp(Math.PI / 3, t), 6.5, 9), 7.794, 2e-4)
    close(peak((t) => f93Input(Math.PI / 3, t), 0, 3), 1.0472, 2e-4)
    close(peak((t) => f93Input(Math.PI / 3, t), 6, 9), 7.3304, 2e-4)
    for (const t of [0, 1, 2.2, 5]) {
      close(f93Resp(Math.PI / 3, t + Math.PI / 3), f93Resp(0, t))
      close(f93Input(Math.PI / 3, t + Math.PI / 3), f93Input(0, t))
    }
    close(Math.sqrt(5) / 10, 0.2236, 5e-5)
  })
})

describe('UC05 ch9 — i9-2 delayed pulse', () => {
  it('Simpson and the closed forms: A peak 1 − 1/e, B vs an RK4 integration of x′ + (t/2)x = q', () => {
    close(simpson((s) => s * s, 0, 3), 9, 1e-12)
    close(xA(2, 3), 1 - Math.exp(-1))
    close(xA(2, 2.5), 1 - Math.exp(-0.5))
    expect(xA(2, 1)).toBe(0)
    const rk = (c: number, T: number) => {
      const h = 0.001
      let x = 0
      const f = (t: number, y: number) => (t >= c && t <= c + 1 ? 1 : 0) - (t / 2) * y
      for (let i = 0; i < Math.round(T / h); i++) {
        const t = i * h
        const k1 = f(t, x)
        const k2 = f(t + h / 2, x + (h / 2) * k1)
        const k3 = f(t + h / 2, x + (h / 2) * k2)
        const k4 = f(t + h, x + h * k3)
        x += (h * (k1 + 2 * k2 + 2 * k3 + k4)) / 6
      }
      return x
    }
    for (const [c, T] of [[2, 3], [0, 1], [0.75, 5], [4, 9]] as const) close(xB(c, T), rk(c, T), 2e-3)
  })
  it('defaults (c = 2): peaks 0.6321 / 0.5482 at 3.00, B(c = 0) peak 0.8489 at 1.00, differences 0.0000 and 0.3791', () => {
    const s = pulseStats(pulseSeries(2))
    close(s.peakA.value, 0.6321, 5e-5)
    close(s.peakA.at, 3, 1e-9)
    close(s.peakB.value, 0.5482, 5e-5)
    close(s.peakB.at, 3, 1e-9)
    close(s.diffA, 0, 1e-12)
    close(s.diffB, 0.3791, 5e-5)
    expect(s.ok).toBe(true)
    const z = pulseStats(pulseSeries(0))
    close(z.peakB.value, 0.8489, 5e-5)
    close(z.peakB.at, 1, 1e-9)
    close(z.diffA, 0, 1e-15)
    close(z.diffB, 0, 1e-15)
  })
  it('every grid value is finite for every delay; the LTI response is an exact shift', () => {
    for (const c of [0, 0.25, 1, 3.5, 6]) {
      const p = pulseSeries(c)
      expect(p.ts).toHaveLength(4001)
      for (const arr of [p.a, p.aRef, p.b, p.bRef]) for (const v of arr) expect(Number.isFinite(v)).toBe(true)
      close(pulseStats(p).diffA, 0, 1e-12)
    }
  })
})
