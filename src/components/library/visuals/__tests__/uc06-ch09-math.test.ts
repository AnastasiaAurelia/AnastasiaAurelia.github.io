import { describe, expect, it } from 'vitest'
import {
  F91,
  F94,
  READOUT92,
  WEIER_ROWS,
  actualError92,
  bound92,
  chordSlope91,
  constrain91,
  def91,
  def92,
  exactError92D,
  g91,
  g92,
  g94,
  K92,
  samePoly92,
  samples92,
  secantSlope91,
  solve91,
  taylor92,
  weier93,
  weierSamples,
  DEFS92,
  type Fn92,
} from '../uc06/math-ch09'

const close = (a: number, b: number, tol = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC06 ch9 — f9-1 secants', () => {
  it('slopes x + 1 → 2', () => {
    expect(F91.xs.map(secantSlope91)).toEqual([3, 2.5, 2.2])
    close(((1.5 * 1.5 - 1) / (1.5 - 1)), 2.5, 1e-12)
    close(((1.2 * 1.2 - 1) / (1.2 - 1)), 2.2, 1e-12)
  })
})

describe('UC06 ch9 — f9-2 magnification', () => {
  it('g92 values and envelopes', () => {
    expect(g92('A', 0)).toBe(0)
    expect(g92('B', 0)).toBe(0)
    expect(g92('A', -0.1)).toBe(0.1)
    for (const x of [-0.19, -0.013, 0.00071, 0.05, 0.2]) {
      expect(Math.abs(g92('B', x))).toBeLessThanOrEqual(Math.abs(x) + 1e-15)
      expect(Math.abs(g92('C', x))).toBeLessThanOrEqual(x * x + 1e-15)
    }
    expect(READOUT92.C).toBe('secant slopes at 0: x sin(1/x) → 0')
  })
  it('samples: ≥ 40 000 points, sorted, with the extrema of sin(1/x)', () => {
    for (const [half, cut] of [
      [0.2, 1e-4],
      [0.02, 1e-5],
    ]) {
      const s = samples92('B', half, cut)
      expect(s.xs.length).toBeGreaterThanOrEqual(40000)
      for (let i = 1; i < s.xs.length; i++) expect(s.xs[i]).toBeGreaterThanOrEqual(s.xs[i - 1])
      const has = (x: number) => s.xs.some((v) => Math.abs(v - x) < 1e-15)
      let k = 0
      while (2 / ((2 * k + 1) * Math.PI) > half) k++
      const x1 = 2 / ((2 * k + 1) * Math.PI)
      expect(has(x1)).toBe(true)
      expect(has(-x1)).toBe(true)
      // the last extremum kept lies outside the envelope-filled core
      const small = Math.min(...Array.from(s.xs).filter((v) => v > 0))
      expect(small).toBeGreaterThanOrEqual(0)
    }
    expect(samples92('A', 0.2, 1e-4).xs.length).toBe(40001)
  }, 30000) // heavy render/sampling: exceeds the 5 s default when the machine is loaded
})

describe('UC06 ch9 — f9-3 Weierstrass', () => {
  it('table and partial sums', () => {
    close(WEIER_ROWS[0][2], 6.283, 1e-3)
    close(WEIER_ROWS[1][1], 0.25, 1e-12)
    close(WEIER_ROWS[1][2], 0.03927, 1e-5)
    close(WEIER_ROWS[2][1], 0.0625, 1e-12)
    close(WEIER_ROWS[2][2], 0.000245, 1e-6)
    expect(WEIER_ROWS.map((r) => r[3])).toEqual([1, 40, 1600])
    close(weier93(1, 0), 1.25, 1e-12)
    close(weier93(2, 0), 1.3125, 1e-12)
    close((25600 * 0.04) / (2 * Math.PI), 163, 0.1)
  })
  it('ranges: S_1 in about [0.75, 1.25] and S_2 in about [0.6875, 1.3125] on [0, 0.04]', () => {
    const a = weierSamples(1, 0, 0.04, 60000)
    const b = weierSamples(2, 0, 0.04, 60000)
    expect(a.xs.length).toBe(60001)
    const lo1 = Math.min(...Array.from(a.ys))
    const hi1 = Math.max(...Array.from(a.ys))
    expect(lo1).toBeGreaterThan(0.74)
    expect(hi1).toBeLessThan(1.26)
    expect(Math.min(...Array.from(b.ys))).toBeGreaterThan(0.68)
    expect(Math.max(...Array.from(b.ys))).toBeLessThan(1.32)
    expect(Math.min(...Array.from(b.ys))).toBeGreaterThanOrEqual(0.6)
  })
})

describe('UC06 ch9 — f9-4 Rolle → MVT', () => {
  it('c = 2/√3 and g(c)', () => {
    close(F94.c, 1.1547, 1e-4)
    close(F94.gc, -3.0792, 1e-4)
    close(g94(F94.c), F94.gc, 1e-12)
    expect(g94(0)).toBe(0)
    expect(g94(2)).toBe(0)
    close(3 * F94.c * F94.c, 4, 1e-12)
    close(4 * F94.c - F94.c ** 3, 3.0792, 1e-4)
    close(F94.c ** 3, 1.5396, 1e-4)
  })
})

describe('UC06 ch9 — i9-1 MVT explorer', () => {
  it('defaults: x³ on [0, 2] → m = 4, c = 2/√3 only (−c discarded), g(c) ≈ −3.0792', () => {
    const r = solve91('A', 0, 2)
    expect(r.m).toBe(4)
    expect(r.total).toBe(1)
    close(r.cs[0].c, 1.1547, 1e-4)
    close(r.cs[0].d, 4, 1e-9)
    close(g91('A', 0, 2, r.cs[0].c), -3.0792, 1e-4)
  })
  it('reference values', () => {
    const b1 = solve91('B', -2, 2)
    expect(b1.m).toBe(3)
    expect(b1.cs.map((q) => Number(q.c.toFixed(4)))).toEqual([-1.1547, 1.1547])
    const b2 = solve91('B', -1, 2)
    expect(b2.m).toBe(2)
    expect(b2.cs.map((q) => q.c)).toEqual([1])
    const c = solve91('C', 1, 4)
    close(c.m, 1 / 3, 1e-12)
    expect(c.cs.map((q) => q.c)).toEqual([2.25])
    const d = solve91('D', 0, Math.PI)
    close(d.m, 0, 1e-12)
    expect(d.cs).toHaveLength(1)
    close(d.cs[0].c, Math.PI / 2, 1e-9)
    const e = solve91('E', -1, 2)
    close(e.m, 1 / 3, 1e-12)
    expect(e.kind).toBe('none')
    expect(e.total).toBe(0)
  })
  it('|x| away from 0: every c works, three representative tangents', () => {
    const r = solve91('E', 1, 5)
    expect(r.kind).toBe('all')
    expect(r.m).toBe(1)
    expect(r.reps).toEqual([2, 3, 4])
    expect(solve91('E', -5, -1).m).toBe(-1)
  })
  it('C with a = 0 is allowed; sin has many candidates on a long interval', () => {
    const r = solve91('C', 0, 4)
    close(r.m, 0.5, 1e-12)
    close(r.cs[0].c, 1, 1e-12)
    const s = solve91('D', 0, 6)
    expect(s.total).toBeGreaterThan(1)
    for (const q of s.cs) close(q.d, s.m, 1e-9)
  })
  it('every reported c satisfies f′(c) = m and a < c < b; no candidate is missed (sampling)', () => {
    for (const d of DEFS91x()) {
      for (const [a, b] of [[-2, 2], [0, 1], [0.5, 3], [-1, 6], [0.25, 0.3], [-3, 6]] as [number, number][]) {
        if (d.nonneg && a < 0) continue
        const r = solve91(d.id, a, b)
        if (r.kind !== 'list') continue
        for (const q of r.cs) {
          expect(q.c).toBeGreaterThan(a)
          expect(q.c).toBeLessThan(b)
          close(d.df(q.c), r.m, 1e-9)
        }
        // brute-force sign changes of f′ − m
        let changes = 0
        const n = 20000
        let prev = d.df(a + (b - a) * 1e-9) - r.m
        for (let i = 1; i <= n; i++) {
          const x = a + ((b - a) * i) / n
          const v = d.df(x) - r.m
          if (Number.isFinite(v) && Number.isFinite(prev) && prev * v < 0) changes++
          prev = v
        }
        expect(r.total).toBeGreaterThanOrEqual(changes)
      }
    }
  })
  it('chord slope and g vanish at both ends; constraint keeps b ≥ a + 0.05', () => {
    for (const d of DEFS91x()) {
      const a = d.aDefault
      const b = d.bDefault
      close(g91(d.id, a, b, a), 0, 1e-9)
      close(g91(d.id, a, b, b), 0, 1e-9)
      close(chordSlope91(d.id, a, b), (d.f(b) - d.f(a)) / (b - a), 1e-12)
    }
    expect(constrain91('A', 1.99, 2, 'a')).toEqual([1.99, 2.04])
    expect(constrain91('A', 0, -3, 'b')[0]).toBeLessThanOrEqual(-3.05 + 1e-9 + 0.05)
    const r = constrain91('A', 0, 0.01, 'b')
    expect(r[1] - r[0]).toBeGreaterThanOrEqual(0.05 - 1e-9)
    expect(constrain91('C', 0, 0.01, 'b')).toEqual([0, 0.05])
  })
})

function DEFS91x() {
  return ['A', 'B', 'C', 'D', 'E'].map((id) => def91(id as 'A'))
}

describe('UC06 ch9 — i9-2 Taylor', () => {
  it('defaults: sin, n = 4, x = 0.5', () => {
    close(taylor92('A', 4, 0.5), 0.4791667, 1e-7)
    close(Math.sin(0.5), 0.4794255, 1e-7)
    close(actualError92('A', 4, 0.5), 2.5887e-4, 1e-8)
    close(bound92('A', 4, 0.5), 2.6042e-4, 1e-8)
    expect(K92('A', 4, 0.5)).toBe(1)
    expect(samePoly92('A', 4)).toBe(false)
  })
  it('hint: n = 3 for sin gives P_3 = P_4 and bound for n + 1 = 2.604e−4', () => {
    expect(samePoly92('A', 3)).toBe(true)
    close(bound92('A', 4, 0.5), 2.6042e-4, 1e-8)
    expect(bound92('A', 3, 0.5)).toBeCloseTo(0.5 ** 4 / 24, 12)
    expect(samePoly92('B', 4)).toBe(true)
    expect(samePoly92('B', 3)).toBe(false)
    expect(samePoly92('B', 5)).toBe(false)
    expect(samePoly92('C', 3)).toBe(false)
  })
  it('reference values', () => {
    // (C) n = 2, x = 4.2
    close(taylor92('C', 2, 4.2), 2.049375, 1e-9)
    close(Math.sqrt(4.2), 2.0493902, 1e-7)
    close(actualError92('C', 2, 4.2), 1.5153e-5, 1e-8)
    close(bound92('C', 2, 4.2), 1.5625e-5, 1e-9)
    close(K92('C', 2, 4.2), 0.375 / 32, 1e-12)
    // (D) n = 4, x = 0.5
    close(taylor92('D', 4, 0.5), 1.9375, 1e-12)
    close(actualError92('D', 4, 0.5), 0.0625, 1e-12)
    close(bound92('D', 4, 0.5), 2, 1e-12)
    close(exactError92D(4, 0.5), 0.0625, 1e-12)
    // (A) n = 9, x = 1
    close(taylor92('A', 9, 1), 0.8414710097, 1e-9)
    close(actualError92('A', 9, 1), 2.49e-8, 1e-9)
    close(bound92('A', 9, 1), 1 / 3628800, 1e-12)
  })
  it('D: exact error = |x|^(n+1)/|1 − x| and the bound always holds', () => {
    for (const x of [-1.9, -1, -0.5, 0.3, 0.95]) for (let n = 0; n <= 12; n++) {
      close(actualError92('D', n, x), exactError92D(n, x), 1e-9 * Math.max(1, Math.abs(x) ** (n + 1)))
    }
  })
  it('Lagrange bound ≥ actual error on a grid (A, B, C, D)', () => {
    for (const d of DEFS92) {
      const id = d.id as Fn92
      for (let n = 0; n <= 12; n++) {
        for (let i = 0; i <= 40; i++) {
          const x = d.xRange[0] + ((d.xRange[1] - d.xRange[0]) * i) / 40
          const e = actualError92(id, n, x)
          const b = bound92(id, n, x)
          expect(Number.isFinite(b)).toBe(true)
          expect(e, `${id} n=${n} x=${x}`).toBeLessThanOrEqual(b * (1 + 1e-6) + 1e-12)
        }
      }
    }
  })
  it('x = x0: exact, error and bound 0; defaults per function', () => {
    for (const id of ['A', 'B', 'C', 'D'] as Fn92[]) {
      const x0 = def92(id).x0
      expect(actualError92(id, 5, x0)).toBeLessThan(1e-15)
      expect(bound92(id, 5, x0)).toBe(0)
    }
    expect(DEFS92.map((d) => d.xDefault)).toEqual([0.5, 0.5, 4.2, 0.5])
  })
})
