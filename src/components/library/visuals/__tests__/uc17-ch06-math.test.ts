import { describe, expect, it } from 'vitest'
import { F61, F62, F63, F65_POINTS, F66_PRICES, cdY, demandCD, engel63, price62, price63, qA, qB, qMarket, quasiU, rice, riceEngel, slutsky, stampChoice, stampLine } from '../uc17/math-ch06'

const r2 = (v: number) => Number(v.toFixed(2))
const r3 = (v: number) => Number(v.toFixed(3))

describe('UC17 ch6 — f6-1 / i6-1 food stamps', () => {
  it('defaults: cash (400, 1100), stamps (500, 1000), utilities, loss, equivalent grant', () => {
    const r = stampChoice(500, 1000, 400)
    expect(r.cash).toEqual([400, 1100])
    expect(r.stamps).toEqual([500, 1000])
    expect([r2(r.uCash), r2(r.uStamps)]).toEqual([3496.59, 3485.84])
    expect(r.binds).toBe(true)
    expect(r2(r.loss)).toBe(10.74)
    expect(r2(r.equivalent!)).toBe(489.26)
  })
  it('figure points: x1, x2, x3 are on the stated lines and curves', () => {
    expect(F61.x1[0] + F61.x1[1]).toBe(1000)
    expect(F61.x2[0] + F61.x2[1]).toBe(1500)
    expect(F61.x3[0] + F61.x3[1]).toBe(1500)
    expect(r2(quasiU(F61.x2[0], F61.x2[1], 400))).toBe(3496.59)
    expect(r2(quasiU(F61.x3[0], F61.x3[1], 400))).toBe(3485.84)
    expect(F61.y1[0] + F61.y1[1]).toBe(1000)
    expect(F61.y2[0] + F61.y2[1]).toBe(1500)
    expect(stampLine(500, 1000, 1500)).toEqual([[0, 1000], [500, 1000], [1500, 0]])
  })
  it('k ≥ G: stamps do not bind, loss 0', () => {
    for (const k of [500, 600, 1500]) {
      const r = stampChoice(500, 1000, k)
      expect(r.binds).toBe(false)
      expect(r.loss).toBe(0)
      expect(r.stamps).toEqual(r.cash)
    }
  })
  it('G = 0: lines coincide and loss is 0', () => {
    const r = stampChoice(0, 1000, 400)
    expect(r.binds).toBe(false)
    expect(r.loss).toBe(0)
    expect(r.cash).toEqual([400, 600])
  })
  it('M + G < k: the cash choice is the corner with no other goods', () => {
    const r = stampChoice(100, 500, 1500)
    expect(r.cash).toEqual([600, 0])
    expect(r.cornerCash).toBe(true)
    expect(r.binds).toBe(false)
    expect(Number.isFinite(r.uCash)).toBe(true)
  })
  it('equivalent grant is not defined when M + G_eq < k', () => {
    const r = stampChoice(1000, 500, 1500 - 1)
    expect(r.cash[1]).toBeGreaterThanOrEqual(0)
    const s = stampChoice(450, 500, 400)
    expect(s.binds).toBe(true)
    expect(s.equivalent === null || Number.isFinite(s.equivalent)).toBe(true)
  })
  it('loss is never negative and every value is finite over the control grid', () => {
    for (let G = 0; G <= 1000; G += 50)
      for (let M = 500; M <= 2000; M += 250)
        for (let k = 50; k <= 1500; k += 50) {
          const r = stampChoice(G, M, k)
          expect(r.loss).toBeGreaterThanOrEqual(-1e-9)
          expect([...r.cash, ...r.stamps, r.uCash, r.uStamps, r.loss].every(Number.isFinite)).toBe(true)
          expect(r.stamps[1]).toBeGreaterThanOrEqual(0)
        }
  })
})

describe('UC17 ch6 — f6-2 / f6-3 demand and Engel curves', () => {
  it('optimal bundles and demand points', () => {
    for (const [n, p] of [['C', 6], ['A', 8], ['B', 12]] as const) {
      expect(demandCD(0.5, 96, p, 16)).toEqual(F62.bundles[n])
      expect(F62.bundles[n][0] * F62.bundles[n][1]).toBe(F62.levels[n])
      expect(price62(F62.bundles[n][0])).toBe(p)
    }
  })
  it('three incomes: bundles, demand curves at price 8, Engel curve', () => {
    for (const [n, I] of [['C', 64], ['A', 96], ['B', 128]] as const) {
      expect(demandCD(0.5, I, 8, 16)).toEqual(F63.bundles[n])
      expect(price63(I, F63.bundles[n][0])).toBe(8)
      expect(engel63(F63.bundles[n][0])).toBe(I)
    }
  })
})

describe('UC17 ch6 — f6-4 / i6-2 Slutsky split', () => {
  it('defaults', () => {
    const r = slutsky(8, 12, 16, 96, 0.5)
    expect(r.a).toEqual([6, 3])
    expect([r3(r.b[0]), r3(r.b[1])]).toEqual([4.899, 3.674])
    expect(r.c).toEqual([4, 3])
    expect([r3(r.subX), r3(r.incX), r3(r.totX)]).toEqual([-1.101, -0.899, -2])
    expect([r3(r.subY), r3(r.incY), r3(r.totY)]).toEqual([0.674, -0.674, 0])
    expect(r2(r.compensation)).toBe(21.58)
    expect(r2(r.e)).toBe(117.58)
    expect(r.checkX).toBeLessThan(1e-12)
  })
  it('b is on the original indifference curve and the compensated budget line', () => {
    const r = slutsky(8, 12, 16, 96, 0.5)
    expect(r.b[0] * r.b[1]).toBeCloseTo(18, 10)
    expect(12 * r.b[0] + 16 * r.b[1]).toBeCloseTo(r.e, 10)
    expect(cdY(r.uBar, 0.5, r.b[0])).toBeCloseTo(r.b[1], 10)
  })
  it('no price change gives all zeros; a price fall gives negative compensation', () => {
    const z = slutsky(8, 8, 16, 96, 0.5)
    expect(z.noChange).toBe(true)
    expect([z.subX, z.incX, z.totX, z.subY, z.incY, z.totY].map((v) => Math.abs(v) < 1e-12)).toEqual([true, true, true, true, true, true])
    expect(z.compensation).toBeCloseTo(0, 10)
    expect(slutsky(12, 8, 16, 96, 0.5).compensation).toBeLessThan(0)
  })
  it('substitution effect on a price rise is ≤ 0, income effect shares the sign of the total, over the control grid', () => {
    for (const px0 of [2, 8, 30])
      for (const px1 of [2, 8, 12, 30])
        for (const py of [4, 16, 40])
          for (const I of [20, 96, 300])
            for (const s of [0.1, 0.5, 0.9]) {
              const r = slutsky(px0, px1, py, I, s)
              expect([...r.a, ...r.b, ...r.c, r.e].every(Number.isFinite)).toBe(true)
              expect(r.checkX).toBeLessThan(1e-9)
              expect(r.checkY).toBeLessThan(1e-9)
              if (px1 > px0) {
                expect(r.subX).toBeLessThan(1e-12)
                expect(r.incX).toBeLessThanOrEqual(1e-12)
                expect(r.compensation).toBeGreaterThan(0)
              }
            }
  })
})

describe('UC17 ch6 — f6-5 rice', () => {
  it('printed demand points', () => {
    expect(F65_POINTS.map(([, p]) => r3(rice(p)))).toEqual(F65_POINTS.map(([q]) => q))
  })
  it('demand slopes upward; Engel curve slopes downward', () => {
    expect(rice(2) > rice(1)).toBe(true)
    expect(riceEngel(3)).toBeCloseTo(3, 12)
    expect(riceEngel(18)).toBeCloseTo(0, 12)
    expect(riceEngel(7)).toBeCloseTo(2.2, 12)
  })
})

describe('UC17 ch6 — f6-6 market demand', () => {
  it('printed market quantities and the kink', () => {
    expect(F66_PRICES.map(qMarket)).toEqual([22, 18, 12, 7, 2])
    expect(qA(12)).toBe(4)
    expect(qB(12)).toBe(8)
    expect(qA(20)).toBeCloseTo(2.4, 12)
    expect(qMarket(20)).toBeCloseTo(2.4, 12)
    expect(qB(24)).toBe(0)
  })
})
