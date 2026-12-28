import { describe, expect, it } from 'vitest'
import {
  F121,
  F123,
  P12,
  approx122,
  bound122,
  bounds121,
  checkN122,
  cn12,
  dfn122,
  dsum121,
  errors121,
  exact121,
  fn122,
  integrate,
  mass12,
  kernel12,
  partials121,
  sum121,
  termsNeeded121,
} from '../uc06/math-ch12'

const close = (a: number, b: number, tol = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC06 ch12 — f12-1 ε/3 argument', () => {
  it('values and the three pieces', () => {
    close(F121.fc, 0.25)
    close(F121.fMc, 0.173286)
    close(F121.fx, 0.3136)
    close(F121.fMx, 0.263099)
    close(F121.gapX, 0.050501)
    close(F121.mid, 0.089813)
    close(F121.gapC, 0.076714)
    close(F121.total, 0.0636)
    for (const v of [F121.gapX, F121.mid, F121.gapC]) expect(v).toBeLessThan(0.1)
    expect(F121.total).toBeLessThan(0.3)
  })
})

describe('UC06 ch12 — f12-2 sqrt(x² + 1/n²)', () => {
  it('values and derivative samples', () => {
    expect([1, 2, 4, 8].map((n) => fn122(n, 0))).toEqual([1, 0.5, 0.25, 0.125])
    close(dfn122(8, 0.5), 0.970143)
    close(dfn122(8, 0.1), 0.624695)
    close(dfn122(10, 0.1), 0.707107)
  })
  it('0 ≤ f_n − |x| ≤ 1/n', () => {
    for (const n of [1, 2, 4, 8]) for (let i = -100; i <= 100; i++) {
      const g = fn122(n, i / 100) - Math.abs(i / 100)
      expect(g).toBeGreaterThanOrEqual(0)
      expect(g).toBeLessThanOrEqual(1 / n + 1e-15)
    }
  })
})

describe('UC06 ch12 — i12-1 power series', () => {
  it('A defaults: e_10 = B_10, e_10′ = B_10′, terms 27', () => {
    const ex = exact121('A', 0.8)
    expect(ex.x.length).toBe(2001)
    const er = errors121('A', ex, 10)
    const b = bounds121('A', 0.8, 10)
    close(er.e, 0.429497)
    close(b.B, 0.429497)
    close(er.eAt, 0.8, 1e-12)
    close(er.ed ?? NaN, 8.05306, 1e-5)
    close(b.Bd ?? NaN, 8.05306, 1e-5)
    expect(termsNeeded121('A', 0.8)).toBe(27)
  })
  it('A terms needed at r = 0.9 and 0.99', () => {
    expect(termsNeeded121('A', 0.9)).toBe(65)
    expect(termsNeeded121('A', 0.99)).toBe(916)
  })
  it('B at r = 1, n = 10: π²/6 − Σ; derived series diverges', () => {
    const b = bounds121('B', 1, 10)
    close(b.B, 0.0951663, 1e-7)
    expect(b.Bd).toBeNull()
    const ex = exact121('B', 1)
    const er = errors121('B', ex, 10)
    expect(er.ed).toBeNull()
    close(er.e, 0.0951663, 1e-7)
    expect(termsNeeded121('B', 1)).toBeGreaterThan(90)
    expect(dsum121('B', 1)).toBeNull()
  })
  it('B: sum, derived sum and bound agree with the brute-force error', () => {
    close(sum121('B', 1), Math.PI ** 2 / 6, 1e-15)
    close(sum121('B', -1), -(Math.PI ** 2) / 12, 1e-15)
    close(sum121('B', 0.5), Math.PI ** 2 / 12 - Math.LN2 ** 2 / 2, 1e-12)
    close(dsum121('B', 0.5) ?? NaN, 2 * Math.LN2, 1e-12)
    const ex = exact121('B', 0.9)
    const er = errors121('B', ex, 10)
    const b = bounds121('B', 0.9, 10)
    expect(er.e).toBeLessThanOrEqual(b.B + 1e-12)
    close(er.e, b.B, 1e-9)
    expect(er.ed ?? NaN).toBeLessThanOrEqual((b.Bd ?? 0) + 1e-9)
  })
  it('C: exponential, bounds dominate errors, no NaN for large n', () => {
    const ex = exact121('C', 3)
    for (const n of [1, 10, 60, 200]) {
      const er = errors121('C', ex, n)
      const b = bounds121('C', 3, n)
      expect(Number.isFinite(er.e)).toBe(true)
      expect(er.e).toBeLessThanOrEqual(b.B + 1e-9)
      expect(er.ed ?? NaN).toBeLessThanOrEqual((b.Bd ?? 0) + 1e-9)
    }
    expect(termsNeeded121('C', 3)).toBeGreaterThan(5)
  })
  it('partial sums', () => {
    const p = partials121('A', 0.5, 3)
    expect(p.s).toEqual([1, 1.5, 1.75, 1.875])
    expect(p.d).toEqual([0, 1, 1 + 2 * 0.5, 1 + 1 + 3 * 0.25])
    const b = partials121('B', 1, 2)
    expect(b.s).toEqual([0, 1, 1.25])
  })
})

describe('UC06 ch12 — kernels (f12-3) and Weierstrass polynomials (i12-2)', () => {
  it('c_n and peak values', () => {
    close(cn12(1), 0.75, 1e-12)
    close(cn12(4), 315 / 256, 1e-12)
    close(cn12(16), 2.309174, 1e-6)
    close(cn12(64), 4.539903, 1e-6)
    for (const n of [1, 4, 16, 64, 2000]) expect(cn12(n)).toBeLessThan(Math.sqrt(n) + 1e-12)
    expect(Number.isFinite(cn12(2000))).toBe(true)
  })
  it('values at 0.25 and masses inside |x| ≤ 0.25', () => {
    F123.ns.forEach((n, i) => {
      close(kernel12(n, 0.25), F123.atQuarter[i], 1e-6)
      close(mass12(n, 0.25), F123.masses[i], 1e-4)
      close(mass12(n, 1), 1, 1e-10)
    })
  })
  it('quadrature: integrates a polynomial exactly', () => {
    close(integrate((t) => t * t, -1, 1, [0], 0.1), 2 / 3, 1e-14)
  })
  it('Q at n = 1: P_1(x) = 7/80 + x/8 − x²/8 and P_1(0.5) = 19/160', () => {
    for (const x of [0, 0.1, 0.5, 0.9, 1]) close(P12('Q', 1, x), 7 / 80 + x / 8 - (x * x) / 8, 1e-12)
    close(P12('Q', 1, 0.5), 19 / 160, 1e-12)
  })
  it('T defaults: n = 100, δ = 0.2', () => {
    const a = approx122('T', 100)
    expect(a.xs.length).toBe(201)
    close(a.e, 0.05607, 1e-4)
    close(a.eAt, 0.5, 1e-12)
    close(a.P[100], 0.44393, 1e-4)
    const b = bound122('T', 100, 0.2)
    close(b.m, 0.99587, 1e-6)
    close(b.near, 0.2)
    close(b.far, 0.337406, 1e-6)
    close(b.total, 0.537406, 1e-6)
    expect(b.useless).toBe(false)
  })
  it('T references e_5 and e_20', () => {
    close(approx122('T', 5).e, 0.22, 1e-3)
    close(approx122('T', 20).e, 0.122, 1e-3)
  })
  it('the true error stays below the proof bound, and P_n → f (n = 2000 works)', () => {
    for (const id of ['T', 'S', 'Q'] as const)
      for (const n of [1, 10, 100]) {
        const a = approx122(id, n, 50)
        const b = bound122(id, n, 0.3)
        expect(a.e).toBeLessThanOrEqual(b.total + 1e-9)
      }
    const big = approx122('T', 2000, 40)
    expect(Number.isFinite(big.e)).toBe(true)
    expect(big.e).toBeLessThan(approx122('T', 100, 40).e)
  })
  it('n validation messages', () => {
    expect(checkN122(2001)).toBe('n must be at most 2000')
    expect(checkN122(0)).toMatch(/whole number/)
    expect(checkN122(1.5)).toMatch(/whole number/)
    expect(checkN122(2000)).toBeNull()
  })
})
