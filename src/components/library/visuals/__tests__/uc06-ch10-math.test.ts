import { describe, expect, it } from 'vitest'
import {
  F101,
  F102,
  ROWS105,
  bn105,
  bn105Numeric,
  def101,
  def102,
  f103,
  g104,
  lobes105,
  omegaAffine,
  omegaSqrt,
  omegaSquare,
  parseN101,
  quotient102,
  riemann101,
  rng,
  simpson,
  tags101,
  window101,
} from '../uc06/math-ch10'

const close = (a: number, b: number, tol = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC06 ch10 — Riemann sums (f10-1, i10-1)', () => {
  it('defaults F1, n = 4, left', () => {
    const r = riemann101('F1', 4, 'left', 1)
    close(r.norm, 0.5)
    close(r.S, 1.75)
    close(r.exact, 2.666667)
    close(r.error, -0.916667)
    close(r.spread, 2)
    close(r.upper, 3.75)
    close(r.lower, 1.75)
    close(r.bound, 3.5)
  })
  it('right, midpoint and f10-1 panel numbers', () => {
    close(riemann101('F1', 4, 'right', 1).S, 3.75)
    close(riemann101('F1', 4, 'midpoint', 1).S, 2.625)
    for (const p of F101.panels) {
      expect(tags101('F1', 4, p.tag, 1)).toEqual(p.tags)
      close(riemann101('F1', 4, p.tag, 1).S, p.S, 1e-12)
      p.tags.forEach((t, i) => close(t * t, p.heights[i], 1e-12))
    }
  })
  it('F2 n = 4 midpoint and F3 n = 100 right', () => {
    close(riemann101('F2', 4, 'midpoint', 1).S, 2.052344)
    const r = riemann101('F3', 100, 'right', 1)
    close(r.S, 0.671463)
    close(r.error, 0.004796)
    close(r.bound, 0.1)
  })
  it('n = 1 and edge values', () => {
    close(riemann101('F1', 1, 'left', 1).bound, 8)
    close(riemann101('F3', 1, 'left', 1).S, 0)
    close(riemann101('F2', 1, 'right', 1).S, 0, 1e-12)
    for (const id of ['F1', 'F2', 'F3'] as const) {
      const r = riemann101(id, 1, 'random', 3)
      for (const v of [r.S, r.lower, r.upper, r.bound]) expect(Number.isFinite(v)).toBe(true)
    }
  })
  it('F2 upper sum sees the maximum at π/2; lower ≤ S ≤ upper; |error| ≤ bound for every tag rule', () => {
    const r = riemann101('F2', 2, 'left', 1)
    close(r.upper, (Math.PI / 2) * 2, 1e-12)
    for (const id of ['F1', 'F2', 'F3'] as const)
      for (const n of [1, 2, 3, 7, 50, 400])
        for (const tag of ['left', 'right', 'midpoint', 'random'] as const) {
          const q = riemann101(id, n, tag, 5)
          expect(q.S).toBeGreaterThanOrEqual(q.lower - 1e-12)
          expect(q.S).toBeLessThanOrEqual(q.upper + 1e-12)
          expect(Math.abs(q.error)).toBeLessThanOrEqual(q.bound + 1e-12)
        }
  })
  it('seeded random tags: reproducible, inside their pieces, different seeds differ', () => {
    const a = tags101('F1', 8, 'random', 1)
    expect(tags101('F1', 8, 'random', 1)).toEqual(a)
    expect(tags101('F1', 8, 'random', 2)).not.toEqual(a)
    a.forEach((t, k) => {
      expect(t).toBeGreaterThanOrEqual(k * 0.25)
      expect(t).toBeLessThanOrEqual((k + 1) * 0.25)
    })
    const u = rng(7)
    for (let i = 0; i < 1000; i++) {
      const v = u()
      expect(v).toBeGreaterThanOrEqual(0)
      expect(v).toBeLessThan(1)
    }
  })
  it('n parsing', () => {
    expect(parseN101('4')).toBe(4)
    expect(parseN101('400')).toBe(400)
    expect(parseN101('0')).toBeNull()
    expect(parseN101('401')).toBeNull()
    expect(parseN101('2.5')).toBeNull()
    expect(parseN101('abc')).toBeNull()
    expect(parseN101('')).toBeNull()
  })
  it('plot window', () => {
    const w = window101('F1')
    close(w.x[0], -0.1)
    close(w.x[1], 2.1)
    close(w.y[0], -0.2)
    close(w.y[1], 4.3)
  })
  it('moduli of continuity agree with the definitions', () => {
    close(def101('F1').omega(0.5), 1.75)
    close(def101('F2').omega(0.5), Math.sin(0.5))
    close(def101('F2').omega(2), 1)
    close(def101('F3').omega(0.25), 0.5)
  })
})

describe('UC06 ch10 — f10-2 modulus of continuity', () => {
  it('rises and ω(0.25)', () => {
    close(F102.windowA.rise, 0.5)
    close(F102.windowB.rise, 0.158919, 1e-6)
    close(omegaSqrt(0.25), 0.5)
    close(omegaSquare(0.25), 0.9375)
    close(omegaAffine(0.25), 0.5)
  })
})

describe('UC06 ch10 — f10-3 refinement', () => {
  it('block differences and totals', () => {
    const d = f103()
    close(d.S, 5)
    close(d.Sp, 2.625)
    close(d.blocks[0].fineArea, 0.3125)
    close(d.blocks[1].fineArea, 2.3125)
    close(d.blocks[0].diff, 0.6875)
    close(d.blocks[1].diff, 1.6875)
    close(d.total, 2.375)
    close(d.omega1, 3)
    close(d.bound, 6)
  })
})

describe('UC06 ch10 — f10-4 / i10-2 accumulation function', () => {
  it('G values of f10-4', () => {
    expect([0, 1, 2, 3, 4].map(g104)).toEqual([0, 1.5, 2, 1.5, 0])
  })
  it('P1 defaults', () => {
    const q = quotient102('P1', 1, 0.5)
    close(q.Gx, 1.5)
    close(q.Gother, 1.875)
    close(q.Q, 0.75)
    close(q.fx, 1)
    close(q.gap, 0.25)
    close(q.bound ?? NaN, 0.5)
    expect(q.backward).toBe(false)
  })
  it('P2 reference', () => {
    const q = quotient102('P2', 1, 0.5)
    close(q.Gx, 0.459698)
    close(q.Gother, 0.929263)
    close(q.Q, 0.93913)
    close(q.fx, 0.841471)
    close(q.gap, 0.097659)
    close(q.bound ?? NaN, 0.494808)
  })
  it('P3 by Simpson', () => {
    const q = quotient102('P3', 1, 0.01)
    close(q.Gx, 0.904524)
    close(q.Q, 0.531824)
    close(q.fx, 0.540302)
    close(q.gap, 0.008478)
    expect(q.bound).toBeNull()
    close(simpson((t) => Math.cos(t * t), 0, 1, 2000), 0.9045242379, 1e-9)
  })
  it('backward quotient near b and the too-large case', () => {
    const q = quotient102('P1', 3.8, 0.5)
    expect(q.backward).toBe(true)
    close(q.other, 3.3)
    close(q.Q, (g104(3.8) - g104(3.3)) / 0.5, 1e-12)
    expect(quotient102('P1', 4, 1).backward).toBe(true)
    expect(quotient102('P1', 0.5, 1).backward).toBe(false)
    const big = quotient102('P3', 2.9, 1)
    expect(big.backward).toBe(true)
    expect(big.tooLarge).toBe(false)
    expect(def102('P1').G(0)).toBe(0)
    expect(quotient102('P1', 4, 1).Gother).toBeCloseTo(g104(3), 12)
  })
  it('gap never exceeds ω(h) (P1, P2)', () => {
    for (const id of ['P1', 'P2'] as const)
      for (const x of [0, 0.3, 1, 2.2]) for (const h of [0.001, 0.1, 0.5, 1]) {
        const q = quotient102(id, x, h)
        expect(q.gap).toBeLessThanOrEqual((q.bound ?? 0) + 1e-9)
      }
  })
})

describe('UC06 ch10 — f10-5 Riemann–Lebesgue', () => {
  it('table values', () => {
    expect(ROWS105.map((r) => r.n)).toEqual([1, 2, 4, 12])
    close(ROWS105[0].b, -4)
    close(ROWS105[1].b, 1)
    close(ROWS105[2].b, 0.25)
    close(ROWS105[3].b, 0.027778)
    close(ROWS105[0].bound, 6.283185)
    close(ROWS105[1].bound, 3.141593)
    close(ROWS105[2].bound, 1.570796)
    close(ROWS105[3].bound, 0.523599)
  })
  it('numerical integral equals 4(−1)^n/n²', () => {
    for (const n of [1, 2, 4, 12]) close(bn105Numeric(n), bn105(n), 1e-6)
  })
  it('lobes alternate in sign and their signed areas total π b_n', () => {
    const L = lobes105(12)
    for (let i = 1; i < L.length; i++) expect(L[i].sign).toBe(-L[i - 1].sign)
    let total = 0
    for (const l of L) for (let i = 1; i < l.pts.length; i++) total += ((l.pts[i][1] + l.pts[i - 1][1]) / 2) * (l.pts[i][0] - l.pts[i - 1][0])
    close(total, Math.PI * bn105(12), 1e-3)
  })
})
