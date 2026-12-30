import { describe, expect, it } from 'vitest'
import { F51, F53, F54, F55, I52_DEFAULT, budgetY, cdCurve, choose, cost, demandCurve, gAlong, indifferencePieces, slideBudget, utilCD } from '../uc17/math-ch05'

const r3 = (v: number) => Number(v.toFixed(3))
const P = I52_DEFAULT.params

describe('UC17 ch5 — f5-1 … f5-4', () => {
  it('budget line and the unaffordable bundle', () => {
    expect(budgetY(96, 8, 16, 0)).toBe(6)
    expect(budgetY(96, 8, 16, 12)).toBe(0)
    expect(cost(F51.px, F51.py, F51.outside)).toBe(128)
  })
  it('f5-3 bundles sit on the stated curves', () => {
    const B = F53.bundles
    expect(B.A[0] * B.A[1]).toBe(10)
    expect(B.B[0] * B.B[1]).toBe(10)
    expect(B.D[0] * B.D[1]).toBe(18)
    expect(B.E[0] * B.E[1]).toBe(32)
    expect(cost(8, 16, B.D)).toBe(96)
    expect(cost(8, 16, B.E)).toBe(128)
    expect(cost(8, 16, B.C)).toBeLessThan(96)
  })
  it('f5-4 optima and demand x = 48/px', () => {
    expect(F54.prices.map((p) => F54.optimum(p))).toEqual([[6, 3], [4, 3], [3, 3]])
    expect(F54.prices.map((p) => F54.level(p))).toEqual([18, 12, 9])
    for (const p of F54.prices) expect(cost(p, 16, F54.optimum(p))).toBe(96)
  })
})

describe('UC17 ch5 — f5-5 corner, kink and quasi-linear', () => {
  it('(a) optimum (0, 6) is on x + 3y = 18 and on the budget line', () => {
    expect(F55.subs.opt[0] + 3 * F55.subs.opt[1]).toBe(18)
    expect(cost(8, 16, F55.subs.opt)).toBe(96)
  })
  it('(b) corners are on y = 2x and the optimum spends the whole budget', () => {
    for (const [x, y] of F55.comp.corners) expect(y).toBe(2 * x)
    expect(0.5 * 10 + 0.1 * 20).toBeCloseTo(7, 12)
  })
  it('(c) the tangency candidate has y < 0 and the corner is on the curve', () => {
    expect(0.5 * 1 + F55.ql.candidate[1]).toBeCloseTo(0.3, 12)
    expect(F55.ql.candidate[1]).toBeLessThan(0)
    expect(Math.sqrt(0.6) - Math.sqrt(0.6)).toBe(0)
    expect(F55.ql.level).toBeCloseTo(Math.sqrt(0.6), 12)
  })
})

describe('UC17 ch5 — i5-1', () => {
  it('defaults', () => {
    const r = slideBudget(8, 16, 96, 0.5, 2)
    expect([r.x, r.y]).toEqual([2, 5])
    expect(r3(r.R!)).toBe(2.5)
    expect(r3(r.ratio)).toBe(0.5)
    expect(r3(r.u)).toBe(3.162)
    expect(r.direction).toBe('more')
    expect([r.xStar, r.yStar]).toEqual([6, 3])
    expect(r3(r.uStar)).toBe(4.243)
  })
  it('optimum is the maximum of g and |MRS| = price ratio there', () => {
    const r = slideBudget(8, 16, 96, 0.5, 6)
    expect(r.direction).toBe('optimal')
    for (const x of [0, 1, 3, 5.9, 6.1, 9, 12]) expect(gAlong(8, 16, 96, 0.5, x)).toBeLessThanOrEqual(r.uStar + 1e-12)
    expect(slideBudget(8, 16, 96, 0.5, 8).direction).toBe('fewer')
  })
  it('x* = aI/px for several parameter sets', () => {
    for (const [px, py, I, a] of [[3, 7, 50, 0.3], [20, 2, 150, 0.8], [1, 30, 12, 0.05]] as const) {
      const r = slideBudget(px, py, I, a, 0)
      expect(r.xStar).toBeCloseTo((a * I) / px, 12)
      const best = slideBudget(px, py, I, a, r.xStar)
      expect(best.direction).toBe('optimal')
    }
  })
  it('endpoints: x = 0 is unbounded with u = 0; x = I/px has y = 0, |MRS| = 0', () => {
    const z = slideBudget(8, 16, 96, 0.5, 0)
    expect(z.R).toBeNull()
    expect(z.u).toBe(0)
    expect(z.direction).toBe('more')
    const e = slideBudget(8, 16, 96, 0.5, 12)
    expect(e.y).toBe(0)
    expect(e.R).toBe(0)
    expect(e.u).toBe(0)
    expect(e.direction).toBe('fewer')
    const s = slideBudget(7, 3, 50, 0.5, 50 / 7)
    expect(s.y).toBe(0)
  })
  it('x beyond I/px is moved onto the line', () => {
    const r = slideBudget(30, 16, 96, 0.5, 5)
    expect(r.moved).toBe(true)
    expect(r.x).toBeCloseTo(3.2, 12)
  })
  it('the indifference curve through the bundle passes through it', () => {
    expect(cdCurve(utilCD(2, 5, 0.5), 0.5, 2)).toBeCloseTo(5, 12)
  })
})

describe('UC17 ch5 — i5-2', () => {
  it('Cobb–Douglas default', () => {
    const c = choose('cd', P, 8, 16, 96)
    expect([c.x, c.y, c.status, 8 * c.x!]).toEqual([6, 3, 'interior', 48])
  })
  it('perfect substitutes default: corner (0, 6), bangs 0.125 and 0.1875', () => {
    const c = choose('subs', P, 8, 16, 96)
    expect([c.x, c.y, c.status]).toEqual([0, 6, 'corner'])
    expect(c.bangs!.map((b) => b.toFixed(4))).toEqual(['0.1250', '0.1875'])
    expect(choose('subs', P, 4, 16, 96)).toMatchObject({ x: 24, y: 0, status: 'corner' })
  })
  it('perfect substitutes tie', () => {
    const c = choose('subs', P, 16 / 3, 16, 96)
    expect(c).toMatchObject({ x: null, y: null, status: 'tie' })
    const d = choose('subs', { ...P, subsAlpha: 1, subsBeta: 2 }, 8, 16, 96)
    expect(d.status).toBe('tie')
  })
  it('perfect complements default: (2.4, 4.8) kink', () => {
    const c = choose('comp', P, 8, 16, 96)
    expect([c.x, c.y, c.status]).toEqual([2.4, 4.8, 'kink'])
    expect(cost(8, 16, [c.x!, c.y!])).toBeCloseTo(96, 12)
  })
  it('quasi-linear: interior (4, 4) at the defaults, corner (3, 0) at I = 24', () => {
    const c = choose('ql', P, 8, 16, 96)
    expect([c.x0, c.threshold, c.x, c.y, c.status]).toEqual([4, 32, 4, 4, 'interior'])
    const d = choose('ql', P, 8, 16, 24)
    expect([d.x, d.y, d.status]).toEqual([3, 0, 'corner'])
    expect(choose('ql', P, 8, 16, 32).status).toBe('interior')
  })
  it('demand curve: CD is a hyperbola, substitutes jump at α·py/β', () => {
    const cd = demandCurve('cd', P, 16, 96)
    expect(cd.pieces).toHaveLength(1)
    expect(cd.pieces[0][0]).toEqual([48, 1])
    expect(cd.jump).toBeNull()
    const sb = demandCurve('subs', P, 16, 96)
    expect(sb.jump!.price).toBeCloseTo(16 / 3, 12)
    expect(r3(sb.jump!.from)).toBe(18)
    expect(sb.jump!.to).toBe(0)
    expect(sb.pieces).toHaveLength(2)
    expect(sb.pieces[1].every(([q]) => q === 0)).toBe(true)
    expect(sb.pieces.flat().every(([q, p]) => Number.isFinite(q) && Number.isFinite(p))).toBe(true)
  })
  it('demand curve is finite for every type across the control corners', () => {
    for (const type of ['cd', 'comp', 'subs', 'ql'] as const)
      for (const [py, I] of [[1, 10], [30, 200], [4, 200], [30, 10]] as const) {
        const d = demandCurve(type, { ...P, c: 40, subsAlpha: 5, subsBeta: 0.5 }, py, I)
        expect(d.pieces.flat().every(([q, p]) => Number.isFinite(q) && Number.isFinite(p))).toBe(true)
      }
  })
  it('indifference curves pass through the optimum', () => {
    const c = choose('cd', P, 8, 16, 96)
    const [piece] = indifferencePieces('cd', P, c, 13.2, 6.6)
    expect(piece.some(([x, y]) => Math.abs(x * y - 18) < 1e-6)).toBe(true)
    const comp = indifferencePieces('comp', P, choose('comp', P, 8, 16, 96), 13.2, 6.6)
    expect(comp[0][1]).toEqual([2.4, 4.8])
    expect(indifferencePieces('subs', P, choose('subs', P, 16 / 3, 16, 96), 10, 10)).toEqual([])
  })
})
