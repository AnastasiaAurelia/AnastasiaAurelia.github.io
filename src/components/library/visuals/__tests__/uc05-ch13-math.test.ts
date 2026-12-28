import { describe, expect, it } from 'vitest'
import {
  F132_PANELS,
  F133_PANELS,
  I131_DEFAULT,
  I132_DEFAULT,
  areaExp,
  bigFmt,
  expm1Over,
  i131Info,
  i131LeftRange,
  i131Limit,
  i131Region,
  i131Running,
  i132F,
  i132Info,
  i132Range,
  integrandExp,
  niceRange,
  rightmost,
} from '../uc05/math-ch13'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)
/** Midpoint-rule reference integral of f(t)e^{−st} on [0, T]. */
const quad = (f: (t: number) => number, T: number, n = 200000): number => {
  let s = 0
  for (let i = 0; i < n; i++) s += f(((i + 0.5) * T) / n) * (T / n)
  return s
}

describe('UC05 ch13 — f13-1 integrand and areas', () => {
  it('values quoted in the spec', () => {
    close(integrandExp(1, 3, 6), Math.exp(-12), 1e-12)
    close(Math.exp(-12), 6.1e-6, 1e-7)
    close(Math.exp(3), 20.0855, 1e-4)
    close(areaExp(1, 3, 6), 0.5, 1e-5)
    close(areaExp(1, 1, 6), 6, 1e-12)
    close(areaExp(1, 0.5, 6), 38.171, 1e-3)
    close(expm1Over(0), 1, 1e-12)
  })
})

describe('UC05 ch13 — i13-1 running integral', () => {
  const st = (fn: 'exp' | 'sq' | 'cos' | 'box', over: Partial<typeof I131_DEFAULT> = {}) => ({ ...I131_DEFAULT, fn, ...over })
  it('defaults reproduce the readouts', () => {
    const i = i131Info(I131_DEFAULT)
    close(i.I, 0.9933, 1e-4)
    close(i.F ?? NaN, 1, 1e-12)
    close(i.gap ?? NaN, 0.0067, 1e-4)
    expect(i.region).toBe('converges for s > 1')
    expect(i.converges).toBe(true)
  })
  it('closed forms agree with numerical integration for every option', () => {
    for (const [fn, s, T, over] of [
      ['exp', 2, 5, { a: 1 }],
      ['exp', 0.5, 4, { a: 1 }],
      ['exp', 1, 7, { a: 1 }],
      ['sq', 1.5, 6, {}],
      ['sq', 0, 3, {}],
      ['cos', 0.7, 9, { w: 2 }],
      ['cos', 0, 5, { w: 3 }],
      ['box', 1.3, 1, {}],
      ['box', 1.3, 8, {}],
      ['box', 0, 8, {}],
    ] as const) {
      const state = st(fn, { ...over, s, T })
      const f = (t: number) => (fn === 'exp' ? Math.exp(state.a * t) : fn === 'sq' ? t * t : fn === 'cos' ? Math.cos(state.w * t) : t < 2 ? 1 : 0) * Math.exp(-s * t)
      close(i131Running(state, T), quad(f, T), 2e-4)
    }
  })
  it('limits F(s) and statuses', () => {
    close(i131Limit(st('sq', { s: 2 })) ?? NaN, 2 / 8, 1e-12)
    close(i131Limit(st('cos', { s: 2, w: 2 })) ?? NaN, 2 / 8, 1e-12)
    close(i131Limit(st('box', { s: 0 })) ?? NaN, 2, 1e-12)
    close(i131Limit(st('box', { s: 2 })) ?? NaN, (1 - Math.exp(-4)) / 2, 1e-12)
    expect(i131Limit(st('exp', { s: 1, a: 1 }))).toBeNull()
    expect(i131Info(st('exp', { s: 1, a: 1 })).status).toBe('diverges: I(T) = T')
    expect(i131Info(st('exp', { s: 0.5, a: 1 })).status).toBe('diverges: I(T) keeps growing')
    expect(i131Info(st('cos', { s: 0 })).status).toBe('no limit: I(T) = sin(wT)/w oscillates')
    expect(i131Info(st('cos', { s: 0, w: 2, T: 5 })).I).toBeCloseTo(Math.sin(10) / 2, 12)
    expect(i131Info(st('sq', { s: -1 })).converges).toBe(false)
    for (const s of [-1, 0, 2, 5]) expect(i131Info(st('box', { s })).converges).toBe(true)
    expect(i131Region(st('exp', { a: -1.5 }))).toBe('converges for s > −1.5')
  })
  it('never shows NaN/Infinity: huge values are worded', () => {
    const i = i131Info(st('exp', { s: -1, a: 2, T: 20 }))
    expect(i.huge).toBe(true)
    expect(bigFmt(i.I)).toBe('greater than 1e6')
    expect(i.gap).toBeNull()
    expect(bigFmt(0.99326)).toBe('0.9933')
    expect(bigFmt(-0.5)).toBe('−0.5000')
  })
  it('plot ranges: left capped at 25 with the clipped flag', () => {
    expect(i131LeftRange(I131_DEFAULT).clipped).toBe(false)
    const r = i131LeftRange(st('exp', { s: -1, a: 2 }))
    expect(r.clipped).toBe(true)
    expect(r.hi).toBeLessThanOrEqual(25)
  })
})

describe('UC05 ch13 — f13-2 / f13-3 data', () => {
  it('the region of convergence ends at the right-most pole', () => {
    for (const p of F132_PANELS) expect(rightmost(p.poles)).toBe(p.sigma)
    expect(F132_PANELS.map((p) => p.sigma)).toEqual([2, 0, -1, 0])
  })
  it('time functions at the spec values', () => {
    const [p1, p2, , p4, p5, p6] = F133_PANELS
    close(p1.f(0), 1, 1e-12)
    close(p2.f(4), Math.exp(2), 1e-12)
    close(Math.exp(2), 7.389, 1e-3)
    close(p5.f(1), Math.exp(-1), 1e-12)
    close(p5.f(1), 0.3679, 1e-4)
    close((p4.env ?? (() => NaN))(0), 1, 1e-12)
    close((p6.env ?? (() => NaN))(8), 2, 1e-12)
    // every curve stays inside the declared vertical range
    for (const p of F133_PANELS) for (let i = 0; i <= 400; i++) {
      const v = p.f((p.tMax * i) / 400)
      expect(v).toBeLessThanOrEqual(p.y[1] + 1e-9)
      expect(v).toBeGreaterThanOrEqual(p.y[0] - 1e-9)
    }
  })
})

describe('UC05 ch13 — i13-2 cover-up', () => {
  it('defaults: A = −2, B = 3, A + B = 1, F(0) = 3.5, f(1) = −5.0306', () => {
    const i = i132Info(I132_DEFAULT)
    close(i.A, -2, 1e-12)
    close(i.B, 3, 1e-12)
    close(i.sum, 1, 1e-12)
    close(i.F0 ?? NaN, 3.5, 1e-12)
    close(i.f0, -5.0306, 1e-4)
    close(i.f0, -2 * Math.E + 3 * Math.exp(-2), 1e-12)
    expect(i.check).toBe(true)
    expect(i.nearly).toBe(false)
  })
  it('A + B = 1 for all distinct roots and the cover-up check holds', () => {
    for (const [a, b, c] of [[1, -2, -7], [2.5, 0.3, 4], [-3, 3, 10], [0.5, 0.6, -1]] as const) {
      const i = i132Info({ a, b, c, t0: 1 })
      close(i.sum, 1, 1e-9)
      expect(i.check).toBe(true)
    }
  })
  it('repeated root: coefficients 1 and a + c, f = (1 + (a + c)t)e^{at}, limit of the distinct case', () => {
    const rep = { a: 1, b: 1, c: -7, t0: 1 }
    const i = i132Info(rep)
    expect(i.repeated).toBe(true)
    expect(i.second).toBe(-6)
    close(i132F(rep, 1), (1 - 6) * Math.E, 1e-12)
    close(i.F0 ?? NaN, -7, 1e-12)
    expect(i.check).toBe(true)
    const near = i132F({ a: 1, b: 1 - 1e-6, c: -7, t0: 1 }, 1)
    close(near, i132F(rep, 1), 1e-3)
  })
  it('warning for 0 < |a − b| < 0.2, pole at 0 makes F(0) undefined, ranges never blow up', () => {
    const w = i132Info({ a: 1, b: 0.9, c: 2, t0: 1 })
    expect(w.nearly).toBe(true)
    close(w.large, Math.max(Math.abs(w.A), Math.abs(w.B)), 1e-12)
    const z = i132Info({ a: 0, b: -2, c: 3, t0: 1 })
    expect(z.F0).toBeNull()
    expect(z.check).toBeNull()
    const r = i132Range({ a: 3, b: 2.9, c: 10, t0: 3 })
    expect(r.clipped).toBe(true)
    expect(r.hi).toBeLessThanOrEqual(60)
    const d = i132Range(I132_DEFAULT)
    expect(d.lo).toBeLessThanOrEqual(-1)
    expect(d.hi).toBeGreaterThanOrEqual(1)
  })
})

describe('UC05 ch13 — niceRange', () => {
  it('covers the data and includes 0', () => {
    const r = niceRange(-0.3, 7.4)
    expect(r.lo).toBeLessThanOrEqual(-0.3)
    expect(r.hi).toBeGreaterThanOrEqual(7.4)
    expect(niceRange(0.2, 1.1).lo).toBe(0)
  })
})
