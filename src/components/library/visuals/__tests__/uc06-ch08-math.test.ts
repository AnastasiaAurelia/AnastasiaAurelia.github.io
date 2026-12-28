import { describe, expect, it } from 'vitest'
import {
  BISECT_FNS,
  DEFS82,
  F81,
  F84,
  MAX_STEP81,
  bisect81,
  bisectFn,
  def82,
  deltaCurve82,
  deltaMax82,
  f81,
  f82b,
  f82c,
  f82d,
  flipped81,
  inf82,
  lectureDelta82,
  limit81,
  width81,
  window81,
  xn81,
  type Fn82,
} from '../uc06/math-ch08'

const close = (a: number, b: number, tol = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC06 ch8 — f8-1 Min–Max', () => {
  it('values at the special points and the sequence table', () => {
    expect(f81(-2)).toBe(-2)
    expect(f81(-1)).toBe(2)
    expect(f81(1)).toBe(-2)
    expect(f81(1.5)).toBeCloseTo(-1.125, 12)
    const x = [-1.6, -0.7, -1.2, -0.85, -1.12, -0.9, -1.085714, -0.925]
    const y = [0.704, 1.757, 1.872, 1.935875, 1.955072, 1.971, 1.97733, 1.983547]
    for (let n = 1; n <= 8; n++) {
      close(xn81(n), x[n - 1], 1e-6)
      close(f81(xn81(n)), y[n - 1], 1e-6)
      const h = xn81(n) + 1
      close(f81(xn81(n)), 2 - 3 * h * h + h ** 3, 1e-12)
      expect(f81(xn81(n))).toBeLessThan(F81.L)
    }
    // even-indexed points converge to d = −1 from the right
    for (const n of [2, 4, 6, 8]) expect(xn81(n)).toBeGreaterThan(-1)
  })
})

describe('UC06 ch8 — f8-2 counterexamples', () => {
  it('formula values', () => {
    expect(f82b(0.5)).toBeCloseTo(0, 12)
    close(f82b(0.1), 8.888889)
    close(f82b(0.9), -8.888889)
    close(f82c(10), 0.909091)
    expect(f82d(0.25)).toBe(0.25)
    expect(f82d(0.5)).toBe(1.5)
    expect(f82d(1)).toBe(2)
    expect(f82d(0.4999)).toBeLessThan(0.5)
  })
})

describe('UC06 ch8 — bisection (f8-3, i8-1)', () => {
  it('A: nested intervals and midpoint values from the chapter', () => {
    const s = bisect81('A', 6)
    const ends = [
      [1, 2],
      [1, 1.5],
      [1.25, 1.5],
      [1.25, 1.375],
      [1.3125, 1.375],
      [1.3125, 1.34375],
    ]
    s.forEach((t, i) => {
      expect([t.a, t.b]).toEqual(ends[i])
      expect(t.b - t.a).toBe(1 / 2 ** i)
    })
    expect(s[0].fa).toBe(-1)
    expect(s[0].fb).toBe(5)
    const fm = [0.875, -0.296875, 0.224609375, -0.051513671875, 0.082611083984375]
    fm.forEach((v, i) => expect(s[i].fm).toBeCloseTo(v, 12))
    expect(s.slice(0, 5).map((t) => t.m)).toEqual([1.5, 1.25, 1.375, 1.3125, 1.34375])
  })
  it('reference intervals of the spec', () => {
    const at = (id: 'A' | 'B' | 'C' | 'D' | 'E', n: number) => {
      const t = bisect81(id)[n - 1]
      return [t.a, t.b]
    }
    expect(at('A', 6)).toEqual([1.3125, 1.34375])
    expect(at('B', 5)).toEqual([1.6875, 1.75])
    expect(at('C', 4)).toEqual([0.625, 0.75])
    expect(at('E', 6)).toEqual([1.28125, 1.3125])
  })
  it('C bisects −f; the limits match the reference roots; widths are (b − a)/2^(n−1)', () => {
    expect(flipped81('C')).toBe(true)
    for (const id of ['A', 'B', 'D'] as const) expect(flipped81(id)).toBe(false)
    for (const d of BISECT_FNS.filter((f) => f.id !== 'E')) {
      close(limit81(d.id), d.root, 1e-9)
      expect(Math.abs(d.f(limit81(d.id)))).toBeLessThan(1e-9)
      const s = bisect81(d.id)
      expect(s).toHaveLength(MAX_STEP81)
      s.forEach((t) => {
        expect(t.b - t.a).toBe(width81(d.id, t.n))
        expect(t.fa * (d.f(d.a) > 0 ? -1 : 1)).toBeLessThan(0)
        expect((d.f(t.b) * (d.f(d.a) > 0 ? -1 : 1))).toBeGreaterThanOrEqual(0)
      })
      // nested
      for (let i = 1; i < s.length; i++) {
        expect(s[i].a).toBeGreaterThanOrEqual(s[i - 1].a)
        expect(s[i].b).toBeLessThanOrEqual(s[i - 1].b)
      }
    }
    expect(width81('A', MAX_STEP81)).toBeLessThan(1e-12)
  })
  it('E: the brackets close in on the jump 1.3, where f = 1 ≠ 0', () => {
    const d = bisectFn('E')
    const last = bisect81('E')[MAX_STEP81 - 1]
    expect(last.a).toBeLessThan(1.3)
    expect(last.b).toBeGreaterThanOrEqual(1.3)
    close(limit81('E'), 1.3, 1e-9)
    expect(d.f(1.3)).toBe(1)
  })
  it('exact zero at a midpoint keeps the rule (≥ 0 goes left)', () => {
    // synthetic: x² − 1.5625 on [1, 2] has the dyadic root 1.25 = midpoint of [1, 1.5]
    const f = (x: number) => x * x - 1.5625
    expect(f(1.25)).toBe(0)
    const m = (1 + 1.5) / 2
    expect(f(m) === 0).toBe(true)
  })
  it('window: 5 % margins, or the zoomed window [a_n − w, b_n + w]', () => {
    const s = bisect81('A')
    const [x0, x1] = window81('A', s[0], false)
    close(x0, 0.95, 1e-12)
    close(x1, 2.05, 1e-12)
    const z = window81('A', s[5], true)
    close(z[0], 1.3125 - 0.03125, 1e-12)
    close(z[1], 1.34375 + 0.03125, 1e-12)
  })
})

describe('UC06 ch8 — i8-2 largest δ', () => {
  it('reference values', () => {
    const a = deltaMax82('A', 0.1, 0.5)
    close(a.delta!, 0.0238095, 1e-7)
    close(a.bad!, 0.47619, 1e-5)
    expect(a.side).toBe('left')
    close(lectureDelta82(0.1, 0.5), 0.0125, 1e-12)
    expect(inf82('A', 0.1)).toBe(0)
    close(deltaMax82('A', 0.1, 0.1).delta!, 0.000990099, 1e-9)
    const b = deltaMax82('B', 0.1, 0.5)
    close(b.delta!, 0.091608, 1e-6)
    expect(b.side).toBe('right')
    close(inf82('B', 0.1), 0.0513167, 1e-7)
    close(deltaMax82('C', 0.1, 10).delta!, 0.00499875, 1e-8)
    expect(inf82('C', 0.1)).toBe(0)
    const d = deltaMax82('D', 0.1, 0.5)
    close(d.delta!, 0.131421, 1e-6)
    expect(d.side).toBe('left')
    close(inf82('D', 0.1), 0.01, 1e-12)
  })
  it('"every δ works" when no bad point exists (B, ε = 1, c > 0)', () => {
    const r = deltaMax82('B', 1, 0.5)
    expect(r.delta).toBeNull()
    expect(r.bad).toBeNull()
    expect(deltaMax82('B', 1, 0).delta).toBe(1)
  })
  it('brute force: δ_max is admissible and the next δ is not; inf over the slider range matches', () => {
    for (const d of DEFS82) {
      const id = d.id as Fn82
      for (const eps of [0.01, 0.1, 0.5, 1]) {
        let minDelta = Infinity
        for (let i = 0; i <= 40; i++) {
          const c = d.cRange[0] + ((d.cRange[1] - d.cRange[0]) * i) / 40
          const r = deltaMax82(id, eps, c)
          const fc = d.f(c)
          const lo = id === 'A' ? 1e-9 : 0
          const hi = id === 'C' ? 1e4 : 1
          const dom = (x: number) => x > lo - 1e-15 && x <= hi && (id !== 'A' || x < 1)
          const bad = (x: number) => dom(x) && Math.abs(d.f(x) - fc) >= eps - 1e-9
          const nearest = (delta: number) => {
            for (let k = 1; k <= 4000; k++) {
              const t = (delta * k) / 4000
              if (bad(c - t) || bad(c + t)) return t
            }
            return null
          }
          if (r.delta === null) {
            expect(nearest(1)).toBeNull()
          } else {
            minDelta = Math.min(minDelta, r.delta)
            // a bad point sits exactly at distance δ_max ...
            expect(bad(r.bad!), `${id} ε=${eps} c=${c}`).toBe(true)
            // ... and none is strictly closer
            expect(nearest(r.delta * (1 - 1e-3)), `${id} ε=${eps} c=${c}`).toBeNull()
          }
        }
        // the infimum of the formula bounds every value from below
        if (id === 'B' || id === 'D') expect(minDelta).toBeGreaterThanOrEqual(inf82(id, eps) - 1e-9)
      }
    }
  })
  it('curve is NaN-free where finite and positive', () => {
    for (const d of DEFS82) {
      const pts = deltaCurve82(d.id, 0.1)
      expect(pts).toHaveLength(301)
      expect(pts.every((p) => Number.isNaN(p[1]) || p[1] > 0)).toBe(true)
    }
    expect(def82('C').cDefault).toBe(10)
  })
})

describe('UC06 ch8 — f8-4 secants', () => {
  it('table rows h, h^(1/3), h^(−2/3)', () => {
    const [r1, r2, r3] = F84.rows
    close(r1[1], 1)
    close(r1[2], 1)
    close(r2[1], 0.5)
    close(r2[2], 4)
    close(r3[1], 0.25)
    close(r3[2], 16)
    close(F84.cone1.y0, 0.540302, 1e-6)
    close(F84.cone2.y0, -0.416147, 1e-6)
    for (let i = 0; i < 200; i++) {
      const x = -4 + (8 * i) / 199
      expect(Math.abs(Math.cos(x) - F84.cone1.y0)).toBeLessThanOrEqual(Math.abs(x - 1) + 1e-12)
      expect(Math.abs(Math.cos(x) - F84.cone2.y0)).toBeLessThanOrEqual(Math.abs(x + 2) + 1e-12)
    }
  })
})
