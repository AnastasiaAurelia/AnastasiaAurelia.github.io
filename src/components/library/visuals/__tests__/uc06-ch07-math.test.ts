import { describe, expect, it } from 'vitest'
import {
  F71,
  F74,
  POINTS72,
  deltaStar71,
  f71,
  fAtC72,
  fixedN,
  graphXs71,
  irr75,
  limit72,
  oscSide,
  rat75,
  setup71,
  sig,
  sigFull,
  sciE,
  sup71,
  terms72,
  verdict71,
  verdict72,
  wn75,
  xn72,
  yn72,
  zn72,
  type Fn71,
} from '../uc06/math-ch07'

const close = (a: number, b: number, tol = 1e-5) => expect(Math.abs(a - b)).toBeLessThan(tol)
const pt = (id: string) => POINTS72.find((p) => p.id === id)!

describe('UC06 ch7 — formatting', () => {
  it('sig / sigFull / sciE / fixedN', () => {
    expect(sig(0.41000000000000003, 4)).toBe('0.41')
    expect(sig(0.1, 4)).toBe('0.1')
    expect(sigFull(0.0916080, 6)).toBe('0.0916080')
    expect(sigFull(0.47619047, 6)).toBe('0.476190')
    expect(sciE(2.5887e-4, 4)).toBe('2.589e−4')
    expect(sig(-2, 4)).toBe('−2')
    expect(sig(Number.NaN)).toBe('—')
    expect(fixedN(-0.00001, 2)).toBe('0.00')
  })
})

describe('UC06 ch7 — f7-1', () => {
  it('δ = min{1, ε/(2|c|+1)} = 0.2, endpoint values, largest δ', () => {
    close(F71.delta, 0.2)
    close(f71(1.8), 3.24)
    close(f71(2.2), 4.84)
    expect(f71(2)).toBe(5.5)
    close(F71.bestDelta, 0.23607)
    close(Math.sqrt(5) - 2, 0.23607)
    close(2 - Math.sqrt(3), 0.26795)
  })
})

describe('UC06 ch7 — i7-1 ε–δ game', () => {
  it('defaults: A, c = 2, ε = 0.5, δ = 0.1 → M = 0.41, δ* = 0.1, works', () => {
    const s = setup71('A', 2, 0)
    const v = verdict71(s, 0.5, 0.1)
    close(v.M!, 0.41, 1e-12)
    expect(v.works).toBe(true)
    expect(v.text).toBe('δ works')
    close(deltaStar71('A', 0.5, 2)!, 0.1, 1e-12)
  })
  it('A fails with a witness for δ = 0.2 (M = 0.84)', () => {
    const s = setup71('A', 2, 0)
    const v = verdict71(s, 0.5, 0.2)
    expect(v.works).toBe(false)
    expect(v.text).toMatch(/^δ fails: \|f\(x\) − L\| = /)
    expect(v.witness!.dev).toBeGreaterThanOrEqual(0.5)
    expect(Math.abs(v.witness!.x - 2)).toBeLessThan(0.2)
  })
  it('the chapter δ* works for every menu function over a grid of c and ε', () => {
    const cases: [Fn71, number[]][] = [
      ['A', [-3, -1, -0.37, 0, 0.5, 2, 3]],
      ['B', [0, 0.01, 0.5, 4, 9]],
      ['C', [1]],
      ['E', [0]],
    ]
    for (const [id, cs] of cases) {
      for (const c of cs) {
        for (const eps of [0.001, 0.01, 0.1, 0.5, 1, 2]) {
          const s = setup71(id, c, 0)
          const d = deltaStar71(id, eps, s.c)!
          const v = verdict71(s, eps, d)
          expect(v.works, `${id} c=${c} eps=${eps} δ*=${d}`).toBe(true)
        }
      }
    }
  })
  it('B at c = 0: δ* = ε² and sup = √δ', () => {
    expect(deltaStar71('B', 0.1, 0)).toBeCloseTo(0.01, 12)
    close(sup71(setup71('B', 0, 0), 0.01).M!, 0.1, 1e-12)
    close(deltaStar71('B', 0.5, 4)!, 1, 1e-12)
  })
  it('C: sup = δ, f(1) never evaluated; D: sup = 1 + |L| attained, no δ for ε < 1', () => {
    const c = setup71('C', 1, 0)
    close(sup71(c, 0.3).M!, 0.3, 1e-12)
    expect(c.inDomain(1)).toBe(false)
    expect(deltaStar71('D', 0.5, 0)).toBeNull()
    for (const L of [-1, -0.3, 0, 0.5, 1]) {
      const s = setup71('D', 0, L)
      for (const delta of [0.0001, 0.01, 1, 2]) {
        const v = verdict71(s, 0.5, delta)
        expect(v.works).toBe(false)
        close(v.M!, 1 + Math.abs(L), 1e-12)
        expect(Math.abs(v.witness!.x)).toBeLessThan(delta)
        close(Math.abs(Math.sin(1 / v.witness!.x)), 1, 1e-6)
        expect(v.witness!.dev).toBeGreaterThanOrEqual(0.5)
      }
    }
  })
  it('D with ε > 1 + |L| is trivially satisfied', () => {
    const v = verdict71(setup71('D', 0, 0.5), 1.8, 0.1)
    expect(v.works).toBe(true)
    expect(v.text).toBe('δ works (tolerance too large to test anything)')
  })
  it('E: sampled sup stays below δ; δ = ε works, δ = 1 with ε = 0.5 fails', () => {
    const s = setup71('E', 0, 0)
    const m = sup71(s, 0.2).M!
    expect(m).toBeLessThan(0.2)
    expect(m).toBeGreaterThan(0.19)
    expect(verdict71(s, 0.5, 1).works).toBe(false)
  })
  it('graph samples are sorted, inside the domain, and never contain NaN', () => {
    for (const id of ['A', 'B', 'C', 'D', 'E'] as Fn71[]) {
      const s = setup71(id, id === 'B' ? 0 : id === 'A' ? 2 : 0, 0)
      const xs = graphXs71(s, 0.5, 0.1)
      expect(xs.length).toBeGreaterThan(1000)
      for (let i = 1; i < xs.length; i++) expect(xs[i]).toBeGreaterThanOrEqual(xs[i - 1])
      expect(xs.every((x) => s.inDomain(x) && Number.isFinite(s.f(x)))).toBe(true)
    }
  })
})

describe('UC06 ch7 — f7-2 sequences and sampling', () => {
  it('x_n, y_n, z_n values from the spec', () => {
    const x = [0.63662, 0.21221, 0.12732, 0.09095, 0.07074, 0.05787]
    x.forEach((v, i) => close(xn72(i + 1), v, 1e-5))
    ;[0.31831, 0.15915, 0.1061, 0.07958, 0.06366, 0.05305].forEach((v, i) => close(yn72(i + 1), v, 1e-5))
    ;[0.63662, 0.12732, 0.07074, 0.04897].forEach((v, i) => close(zn72(i + 1), v, 1e-5))
    for (let n = 1; n <= 6; n++) {
      close(Math.sin(1 / xn72(n)), n % 2 === 1 ? 1 : -1, 1e-9)
      close(Math.sin(1 / yn72(n)), 0, 1e-9)
    }
    for (let n = 1; n <= 4; n++) close(Math.sin(1 / zn72(n)), 1, 1e-9)
  })
  it('oscSide has ≥ 20 samples per half oscillation down to |x| = 0.01', () => {
    const pts = oscSide('sin', 1)
    expect(pts[0][0]).toBeCloseTo(0.7, 12)
    expect(pts[pts.length - 1][0]).toBeCloseTo(0.01, 12)
    // u = 1/x spacing: half period is π
    const du = 1 / pts[1][0] - 1 / pts[0][0]
    expect(Math.PI / du).toBeGreaterThanOrEqual(20)
    expect(Math.max(...pts.map((p) => Math.abs(p[1])))).toBeLessThanOrEqual(1)
    const xs = oscSide('xsin', -1)
    expect(xs.every(([x, y]) => x < 0 && Math.abs(y) <= Math.abs(x) + 1e-12)).toBe(true)
  })
})

describe('UC06 ch7 — f7-4 and f7-5', () => {
  it('f7-4 values', () => {
    close(F74.sinC, 0.841471, 1e-6)
    close(F74.lo, 0.479426, 1e-6)
    close(F74.hi, 0.997495, 1e-6)
    close(F74.sinC - F74.lo, 0.362045, 1e-6)
    close(F74.hi - F74.sinC, 0.156024, 1e-6)
    close(F74.sinMid, 0.783327, 1e-6)
    close(F74.sinC - F74.sinMid, 0.058144, 1e-6)
    for (let i = 0; i < 400; i++) {
      const x = -1.5 + (5 * i) / 399
      expect(Math.abs(Math.sin(x) - Math.sin(1))).toBeLessThanOrEqual(Math.abs(x - 1) + 1e-12)
    }
  })
  it('f7-5 sequences', () => {
    ;[0.641421, 0.570711, 0.54714, 0.535355, 0.528284].forEach((v, i) => close(irr75(i + 1), v, 1e-6))
    ;[0.8, 0.71, 0.708, 0.7072].forEach((v, i) => close(rat75(i + 1), v, 1e-9))
    ;[1.282843, 1.235702, 1.202031, 1.176777, 1.157135].forEach((v, i) => close(wn75(i + 5), v, 1e-6))
    ;[2.565685, 2.471405, 2.404061, 2.353553, 2.31427].forEach((v, i) => close(2 * wn75(i + 5), v, 1e-6))
  })
})

describe('UC06 ch7 — i7-2 sequence probe', () => {
  it('default: Dirichlet at 1/2 along irrational terms → limit 0 ≠ f(c) = 1', () => {
    const p = pt('1/2')
    const t = terms72('A', p, 'irrational', 10)
    expect(t).toHaveLength(10)
    close(t[0].x, 0.5 + Math.SQRT2, 1e-12)
    expect(t.every((q) => !q.rational && q.fx === 0)).toBe(true)
    expect(fAtC72('A', p).text).toBe('1')
    expect(limit72('A', p, 'irrational').text).toBe('0')
    const v = verdict72('A', p, 'irrational')
    expect(v.consistent).toBe(false)
    expect(v.text).toBe('f(x_n) does not converge to f(c): discontinuous at c')
  })
  it('Dirichlet: rational sequence at an irrational point → 1 ≠ 0, alternating has no limit', () => {
    const p = pt('r2/2')
    expect(terms72('A', p, 'rational', 4).map((t) => t.x)).toEqual([0.8, 0.71, 0.708, 0.7072])
    expect(limit72('A', p, 'rational').text).toBe('1')
    expect(fAtC72('A', p).text).toBe('0')
    expect(limit72('A', p, 'alternating').text).toBeNull()
    expect(verdict72('A', p, 'alternating').consistent).toBe(false)
  })
  it('every Dirichlet point is discontinuous for some sequence', () => {
    for (const p of POINTS72) {
      const bad = (['rational', 'irrational'] as const).some((k) => !verdict72('A', p, k).consistent)
      expect(bad).toBe(true)
    }
  })
  it('B = 0 on Q, 2x off Q: only c = 0 is consistent for every type', () => {
    for (const p of POINTS72) {
      const all = (['rational', 'irrational', 'alternating'] as const).every((k) => verdict72('B', p, k).consistent)
      expect(all).toBe(p.id === '0')
    }
    expect(verdict72('B', pt('0'), 'irrational').note).toMatch(/ε–δ proof/)
    expect(limit72('B', pt('1/2'), 'irrational').text).toBe('1')
    expect(fAtC72('B', pt('r2/2')).text).toBe('√2')
  })
  it('C = x on Q, 1 − x off Q: only c = 1/2 is consistent for every type', () => {
    for (const p of POINTS72) {
      const all = (['rational', 'irrational', 'alternating'] as const).every((k) => verdict72('C', p, k).consistent)
      expect(all).toBe(p.id === '1/2')
    }
    expect(verdict72('C', pt('1/2'), 'alternating').note).toMatch(/ε–δ proof/)
    expect(limit72('C', pt('1/2'), 'alternating').text).toBe('1/2')
    expect(fAtC72('C', pt('r2-1')).text).toBe('2 − √2')
  })
  it('step function at 0: right sequences → 1 = s(0), left sequence → −1', () => {
    const p = pt('0')
    for (const k of ['rational', 'irrational', 'alternating'] as const) expect(verdict72('D', p, k).consistent).toBe(true)
    const left = terms72('D', p, 'left', 5)
    expect(left.map((t) => t.fx)).toEqual([-1, -1, -1, -1, -1])
    expect(limit72('D', p, 'left').text).toBe('−1')
    expect(verdict72('D', p, 'left').consistent).toBe(false)
    expect(verdict72('D', p, 'left').note).toBe('the step function ignores rationality')
  })
  it('irrational terms are never decided from floating-point values', () => {
    // 1/3 + √2/n and ⌈10^n c⌉/10^n are flagged symbolically, whatever their doubles look like
    const t = terms72('A', pt('1/3'), 'alternating', 6)
    expect(t.map((q) => q.rational)).toEqual([true, false, true, false, true, false])
    expect(t.map((q) => q.fx)).toEqual([1, 0, 1, 0, 1, 0])
    for (const p of POINTS72) for (const t2 of terms72('B', p, 'alternating', 50)) expect(Number.isFinite(t2.fx)).toBe(true)
  })
})
