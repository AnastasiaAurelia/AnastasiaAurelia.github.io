import { describe, expect, it } from 'vitest'
import {
  F62,
  LN2,
  POWER_ROWS,
  SERIES61,
  altPartial,
  blockRect,
  blockSum,
  envelope62,
  factorialTerms,
  fixed,
  fracText,
  harmonic,
  rearrStats,
  rearrange,
  run61,
  verdict61,
} from '../uc06/math-ch06'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC06 ch6 — f6-1 dyadic blocks', () => {
  it('block sums and rectangles', () => {
    close(blockSum(1), 0.5)
    close(blockSum(2), 7 / 12)
    close(blockSum(3), 533 / 840)
    close(blockSum(4), 0.6629)
    ;[1, 2, 3, 4].forEach((l) => {
      const r = blockRect(l)
      expect(r.area).toBe(0.5)
      expect(r.h).toBe(1 / 2 ** l)
      expect(blockSum(l)).toBeGreaterThanOrEqual(0.5)
    })
    close(harmonic(16), 3.3807)
    expect(harmonic(16)).toBeGreaterThanOrEqual(3)
  })
})

describe('UC06 ch6 — f6-2 terms 5^n/n!', () => {
  const xs = factorialTerms(F62.a, F62.N)
  it('values', () => {
    ;[1, 5, 12.5, 20.8333, 26.0417, 26.0417, 21.7014].forEach((v, i) => close(xs[i], v))
    close(xs[10], 2.6911)
    expect(xs[20] / 3.919e-5).toBeCloseTo(1, 3)
    expect(xs[30] / 3.511e-12).toBeCloseTo(1, 3)
    expect(xs[4]).toBe(xs[5])
  })
  it('ratio 5/(n+1) < 1/2 exactly for n ≥ 10; envelope; sums', () => {
    for (let n = 0; n < 30; n++) {
      expect(xs[n + 1] / xs[n]).toBeCloseTo(5 / (n + 1), 12)
      expect(xs[n + 1] / xs[n] < 0.5).toBe(n >= 10)
    }
    expect(envelope62(xs[10], 10)).toBe(xs[10])
    expect(envelope62(xs[10], 20) / 2.628e-3).toBeCloseTo(1, 3)
    expect(envelope62(xs[10], 30) / 2.566e-6).toBeCloseTo(1, 3)
    for (let n = 10; n <= 30; n++) expect(xs[n]).toBeLessThanOrEqual(envelope62(xs[10], n) * (1 + 1e-12))
    const head = xs.slice(0, 10).reduce((s, v) => s + v, 0)
    close(head, 143.689, 1e-3)
    close(head + 2 * xs[10], 149.072, 2e-3)
    close(Math.exp(5), 148.413, 1e-3)
  })
})

describe('UC06 ch6 — i6-1 ratio/root tests', () => {
  it('default A, N = 30: r_30 = 5/31, ρ_30 ≈ 0.41513, s_30 ≈ 148.413', () => {
    const r = run61('A', 30, 2)
    const rN = r.r[r.r.length - 1]
    expect(fixed(rN, 5)).toBe('0.16129')
    expect(fixed(r.rho[r.rho.length - 1], 5)).toBe('0.41513')
    close(r.s[r.s.length - 1], 148.413, 1e-3)
    expect(verdict61('A', 2)).toBe('converges absolutely (L < 1)')
    expect(SERIES61[0].ratioLimit).toBe('0')
  })
  it('known sums: B ≈ 2.1190, C ≈ 0.64976, D = 1', () => {
    const b = run61('B', 60, 2)
    const c = run61('C', 60, 2)
    const d = run61('D', 60, 2)
    close(b.s[b.s.length - 1], 2.119, 1e-3)
    close(c.s[c.s.length - 1], 0.64976, 1e-5)
    close(d.s[d.s.length - 1], 1, 1e-9)
  })
  it('limits: B → 2/3, C → 1/2, D ratios alternate 2 and 1/8 while roots → 1/2', () => {
    const b = run61('B', 60, 2)
    close(b.r[b.r.length - 1], 2 / 3, 0.02)
    close(b.rho[b.rho.length - 1], 2 / 3, 0.07)
    const c = run61('C', 60, 2)
    close(c.rho[c.rho.length - 1], 60 / 121, 1e-12)
    const d = run61('D', 20, 2)
    d.n.forEach((n, i) => close(d.r[i], n % 2 === 1 ? 2 : 1 / 8, 1e-12))
    close(d.rho[d.rho.length - 1], 0.5 * 2 ** (1 / 20), 1e-12)
  })
  it('p-series: tests silent, ratio and root creep up to 1; verdict by p', () => {
    const e = run61('E', 60, 2)
    close(e.r[e.r.length - 1], (60 / 61) ** 2, 1e-12)
    expect(verdict61('E', 2)).toBe('tests silent (L = 1); converges by the p-series theorem')
    expect(verdict61('E', 1)).toBe('tests silent (L = 1); diverges by the p-series theorem')
    expect(verdict61('E', 0.5)).toBe('tests silent (L = 1); diverges by the p-series theorem')
  })
  it('F stays finite (log arithmetic), ratios (n+1)/10, partial sums huge but finite', () => {
    const f = run61('F', 60, 2)
    f.n.forEach((n, i) => close(f.r[i], (n + 1) / 10, 1e-9))
    expect(Number.isFinite(f.s[f.s.length - 1])).toBe(true)
    expect(f.s[f.s.length - 1]).toBeGreaterThan(1e6)
    expect(verdict61('F', 2)).toBe('diverges (L > 1)')
    expect(fixed(Number.POSITIVE_INFINITY, 5)).toBe('too large to display')
  })
})

describe('UC06 ch6 — f6-3 alternating harmonic', () => {
  it('values and bracket', () => {
    close(altPartial(1), 1)
    close(altPartial(2), 0.5)
    close(altPartial(3), 0.83333)
    close(altPartial(4), 0.58333)
    close(altPartial(10), 1627 / 2520, 1e-12)
    close(altPartial(11), 0.73654, 1e-5)
    close(altPartial(19), 0.71877, 1e-5)
    close(altPartial(20), 0.66877, 1e-5)
    close(altPartial(11) - altPartial(10), 1 / 11, 1e-12)
    close(LN2 - altPartial(10), 0.0475, 5e-5)
    for (let m = 1; m <= 20; m++) {
      expect(Math.abs(LN2 - altPartial(m))).toBeLessThanOrEqual(1 / (m + 1))
      expect(altPartial(m) > LN2).toBe(m % 2 === 1)
    }
  })
})

describe('UC06 ch6 — i6-2 greedy rearrangement', () => {
  it('default target 0.5: first ten terms and partial sums', () => {
    const r = rearrange(0.5, 10)
    expect(r.terms.map(fracText)).toEqual(['+1', '−1/2', '+1/3', '−1/4', '−1/6', '+1/5', '−1/8', '+1/7', '−1/10', '−1/12'])
    ;[1, 0.5, 0.833333, 0.583333, 0.416667, 0.616667, 0.491667, 0.634524, 0.534524, 0.45119].forEach((v, i) => close(r.S[i], v, 1e-6))
    const st = rearrStats(r, 10, 0.5)
    expect([st.posCount, st.posMaxDenom, st.negCount, st.negMaxDenom, fracText(st.last), st.crossed]).toEqual([4, 7, 6, 12, '−1/12', true])
    expect(fixed(Math.abs(r.S[9] - 0.5), 6)).toBe('0.048810')
  })
  it('S_200 ≈ 0.498715 and S_1000 ≈ 0.500390 (the spec values; the UI caps N at 500)', () => {
    const r = rearrange(0.5, 1000)
    close(r.S[199], 0.498715, 1e-6)
    close(r.S[999], 0.50039, 1e-6)
    expect(Math.abs(r.S[499] - 0.5)).toBeLessThan(1 / 400)
  })
  it('exact tie: S = L takes a positive term (L = 1 right after the first term; L = 0.5 after −1/2)', () => {
    expect(rearrange(1, 3).terms.map(fracText)).toEqual(['+1', '+1/3', '−1/2'])
    expect(rearrange(0.5, 3).terms.map(fracText)).toEqual(['+1', '−1/2', '+1/3'])
  })
  it('large |L|: first crossing not yet reached for small N, reached later; every term used exactly once', () => {
    const r = rearrange(3, 500)
    expect(rearrStats(r, 5, 3).crossed).toBe(false)
    expect(rearrStats(r, 500, 3).crossed).toBe(true)
    const r2 = rearrange(-2, 500)
    expect(rearrStats(r2, 500, -2).crossed).toBe(true)
    const pos = r.terms.filter((t) => t.sign === 1).map((t) => t.denom)
    expect(pos).toEqual(pos.map((_, i) => 2 * i + 1))
    const neg = r.terms.filter((t) => t.sign === -1).map((t) => t.denom)
    expect(neg).toEqual(neg.map((_, i) => 2 * i + 2))
  })
  it('converges to a chosen target for several L', () => {
    for (const L of [-2, -1, 0, 0.25, 0.693147, 1, 1.5, 2.5, 3]) {
      const r = rearrange(Math.round(L * 20) / 20, 500)
      // far targets start with the large unused terms of the other sign, so they converge more slowly
      expect(Math.abs(r.S[499] - Math.round(L * 20) / 20)).toBeLessThan(Math.abs(L) >= 2 ? 0.15 : 0.05)
    }
  })
})

describe('UC06 ch6 — f6-4 convergence sets', () => {
  it('five rows with the stated centres, radii and endpoint behaviours', () => {
    expect(POWER_ROWS.map((r) => [r.centre, r.radius])).toEqual([
      [0, 1],
      [0, 1],
      [-2, 3],
      [4, Infinity],
      [0, 0],
    ])
    expect(POWER_ROWS.map((r) => [r.left, r.right])).toEqual([
      ['div', 'div'],
      ['abs', 'abs'],
      ['cond', 'div'],
      [null, null],
      [null, null],
    ])
    expect(POWER_ROWS.map((r) => r.rho)).toEqual(['ρ = 1', 'ρ = 1', 'ρ = 3', 'ρ = ∞', 'ρ = 0'])
    const r3 = POWER_ROWS[2]
    expect([r3.centre - r3.radius, r3.centre + r3.radius]).toEqual([-5, 1])
  })
})
