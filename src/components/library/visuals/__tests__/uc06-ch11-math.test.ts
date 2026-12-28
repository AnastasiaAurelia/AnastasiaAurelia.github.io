import { describe, expect, it } from 'vitest'
import {
  F111,
  F112,
  F113,
  F114,
  argmax112,
  d112,
  dense114,
  dfam113,
  domain112,
  fam113,
  fn112,
  mCurve111,
  powerCurve,
  read111,
  s114,
  samples112,
  smallestM111,
  smallestM112,
  yRange112,
} from '../uc06/math-ch11'

const close = (a: number, b: number, tol = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC06 ch11 — f11-1 x^n', () => {
  it('sample values at 0.9 and 0.99', () => {
    F111.ns.forEach((n, i) => close(0.9 ** n, F111.atGuide[i], 1e-6))
    close(0.99 ** 100, 0.366032, 1e-6)
  })
  it('1001 points, endpoints (0,0) and (1,1)', () => {
    for (const n of F111.ns) {
      const c = powerCurve(n)
      expect(c.length).toBe(1001)
      expect(c[0]).toEqual([0, 0])
      expect(c[1000]).toEqual([1, 1])
    }
  })
})

describe('UC06 ch11 — i11-1 smallest index M(x0, ε)', () => {
  it('reference values for ε = 0.01', () => {
    expect(smallestM111(0.5, 0.01)).toBe(7)
    expect(smallestM111(0.9, 0.01)).toBe(44)
    expect(smallestM111(0.99, 0.01)).toBe(459)
    expect(smallestM111(0.999, 0.01)).toBe(4603)
  })
  it('defaults and ends of the interval', () => {
    const r = read111(0.9, 0.01, 10)
    close(r.fn, 0.348678)
    close(r.gap, 0.348678)
    expect(r.M).toBe(44)
    expect(r.inside).toBe(false)
    const one = read111(1, 0.01, 10)
    expect(one.gap).toBe(0)
    expect(one.M).toBe(1)
    expect(read111(0, 0.01, 10).M).toBe(1)
    expect(read111(0, 0.01, 10).gap).toBe(0)
  })
  it('exact-integer ratio does not subtract 1 (x0^M < ε strictly, x0^(M−1) ≥ ε)', () => {
    expect(smallestM111(0.1, 0.01)).toBe(3)
    expect(smallestM111(0.5, 0.25)).toBe(3)
    expect(smallestM111(0.5, 0.125)).toBe(4)
  })
  it('M is the least index: inside the band from M on, outside just before', () => {
    for (const [x0, eps] of [[0.3, 0.05], [0.77, 0.001], [0.95, 0.5], [0.999, 0.001]] as const) {
      const M = smallestM111(x0, eps)
      expect(x0 ** M).toBeLessThan(eps)
      if (M > 1) expect(x0 ** (M - 1)).toBeGreaterThanOrEqual(eps)
    }
  })
  it('curve covers x = 0.01 … 0.999 and stays inside the 10^4 axis for ε ≥ 0.001', () => {
    const c = mCurve111(0.001)
    expect(c[0][0]).toBeCloseTo(0.01)
    expect(c[c.length - 1][0]).toBeCloseTo(0.999)
    expect(Math.max(...c.map((p) => p[1]))).toBeLessThan(10000)
  })
})

describe('UC06 ch11 — f11-2 tube', () => {
  it('numbers of the figure', () => {
    close(F112.maxOn09, 0.098477, 1e-6)
    close(F112.escape, 0.900628, 1e-6)
    close(F112.escape ** 22, 0.1, 1e-12)
  })
})

describe('UC06 ch11 — i11-2 uniform-convergence tester', () => {
  it('A: defaults, escape point, M = 22', () => {
    close(d112('A', 0.9, 10), 0.348678)
    close(argmax112('A', 1, 10, 0.1), 0.794328)
    expect(smallestM112('A', 0.9, 0.1)).toEqual({ kind: 'M', M: 22 })
    expect(d112('A', 1, 10)).toBe(1)
    expect(smallestM112('A', 1, 0.1)).toEqual({ kind: 'none' })
  })
  it('B, C, D, E reference values', () => {
    close(d112('B', 2, 100), 0.05)
    expect(d112('C', 0, 10)).toBe(20)
    expect(smallestM112('C', 0, 0.1)).toEqual({ kind: 'none' })
    close(d112('D', 0.5, 200), 0.009999, 1e-7)
    expect(smallestM112('D', 0.5, 0.01)).toEqual({ kind: 'M', M: 200 })
    expect(d112('D', 0, 200)).toBe(0.5)
    expect(smallestM112('D', 0, 0.1)).toEqual({ kind: 'none' })
    close(d112('E', 0.5, 10), 0.000976563, 1e-9)
  })
  it('B with small L uses the boundary value', () => {
    close(d112('B', 0.1, 10), 0.1 / (1 + 10 * 0.01))
  })
  it('d_n matches a brute-force supremum of |f_n − f| on the domain', () => {
    const cases: [Parameters<typeof d112>[0], number, number][] = [['A', 0.9, 10], ['B', 2, 100], ['B', 0.1, 10], ['C', 0, 5], ['D', 0.5, 200], ['D', 0.01, 10], ['E', 0.5, 10], ['E', 0.9, 20]]
    for (const [id, p, n] of cases) {
      const brute = samples112(id, p, n, 200000).reduce((m, s) => Math.max(m, s.gap), 0)
      close(brute, d112(id, p, n), 1e-6 * Math.max(1, d112(id, p, n)))
    }
  })
  it('smallest M agrees with d_m < ε for all m ≥ M (and fails just before)', () => {
    for (const [id, p, eps] of [['B', 2, 0.01], ['D', 0.5, 0.05], ['E', 0.5, 0.001], ['A', 0.9, 0.05], ['E', 0.99, 0.5]] as const) {
      const r = smallestM112(id, p, eps)
      expect(r.kind).toBe('M')
      if (r.kind !== 'M') continue
      for (const m of [r.M, r.M + 1, r.M + 7, r.M + 5000]) expect(d112(id, p, m)).toBeLessThan(eps)
      if (r.M > 1) expect(d112(id, p, r.M - 1)).toBeGreaterThanOrEqual(eps)
    }
  })
  it('reports "> 10^6" when the index is beyond the scan range', () => {
    expect(smallestM112('D', 0.0005, 0.001)).toEqual({ kind: 'beyond' })
  })
  it('tent area 1 and ranges', () => {
    expect(fn112('C', 4, 1 / 8)).toBe(8)
    expect(fn112('C', 4, 0.3)).toBe(0)
    expect(domain112('D', 0.3)).toEqual([0.3, 1])
    const [lo, hi] = yRange112('C', 0, 100, 0.1)
    expect(hi).toBe(50)
    expect(lo).toBeLessThan(0)
    expect(yRange112('E', 0.5, 10, 0.1)[1]).toBe(3)
    expect(yRange112('B', 5, 1, 0.1)[1]).toBeLessThanOrEqual(3)
  })
  it('A with b = 1 includes x = 1 exactly, where f_n = f = 1', () => {
    const s = samples112('A', 1, 10)
    expect(s[s.length - 1]).toMatchObject({ x: 1, y: 1, lim: 1, gap: 0 })
  })
})

describe('UC06 ch11 — f11-3 counterexamples', () => {
  it('tents have peak (1/2n, 2n) and area 1', () => {
    expect(F113.tents.map((t) => t.peak)).toEqual([[0.5, 2], [0.25, 4], [0.125, 8], [0.0625, 16]])
    for (const t of F113.tents) {
      const n = t.n
      let a = 0
      const N = 100000
      for (let i = 0; i < N; i++) a += fn112('C', n, (i + 0.5) / N) / N
      close(a, 1, 1e-6)
    }
  })
  it('maxima 0.5, 0.25, 0.1 and derivative values 1 at x = 1', () => {
    close(fam113(1, 1), 0.5)
    close(fam113(3, 1), 0.25)
    close(fam113(9, 1), 0.1)
    for (const n of F113.powers) expect(dfam113(n, 1)).toBe(1)
  })
})

describe('UC06 ch11 — f11-4 M-test band', () => {
  it('check values', () => {
    close(s114(2, 0), 0.75, 1e-12)
    close(s114(8, 0), 0.99609375, 1e-12)
  })
  it('|s_8 − s_2| ≤ 0.24609375 < 0.25 everywhere, and the limit stays within 0.25 of s_2', () => {
    const a = dense114(2)
    const b = dense114(8)
    expect(a.xs.length).toBeGreaterThanOrEqual(20000)
    let worst = 0
    for (let i = 0; i < a.xs.length; i++) worst = Math.max(worst, Math.abs(b.ys[i] - a.ys[i]))
    expect(worst).toBeLessThanOrEqual(F114.bound + 1e-12)
    expect(F114.bound).toBeLessThan(0.25)
    close(s114(60, 0), 1, 1e-15)
  })
})
