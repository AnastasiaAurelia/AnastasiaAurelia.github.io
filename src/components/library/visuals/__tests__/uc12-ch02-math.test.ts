import { describe, expect, it } from 'vitest'
import {
  AUCTION_DEFAULTS,
  TICKET_BUYERS,
  TICKET_SELLERS,
  aggregateDemand,
  auctionDemands,
  cdCurve,
  clearWord,
  equilibriumFraction,
  equilibriumPrice,
  excessDemandX,
  F23_K,
  F23_OPT,
  f23Budget,
  f23Curve,
  isCycling,
  tatonnementStep,
  ticketMarket,
  unitsBought,
  xA,
  xB,
} from '../uc12/math-ch02'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC12 ch2 — ticket market', () => {
  it('defaults: q = 4, interval 24–28, gain 106', () => {
    const m = ticketMarket(TICKET_BUYERS, TICKET_SELLERS)
    expect([m.q, m.lo, m.hi, m.gain]).toEqual([4, 24, 28, 106])
    expect(m.topCheck).toBe(true)
  })
  it('9th buyer at 26: q = 4, interval 26–28, gain 106', () => {
    const m = ticketMarket([...TICKET_BUYERS, 26], TICKET_SELLERS)
    expect([m.q, m.lo, m.hi, m.gain]).toEqual([4, 26, 28, 106])
    expect(m.topCheck).toBe(true)
  })
  it('rows: traded, marginal', () => {
    const m = ticketMarket(TICKET_BUYERS, TICKET_SELLERS)
    expect(m.buyerRows.map((r) => r.trades)).toEqual([true, true, true, true, false, false, false, false])
    expect(m.buyerRows.filter((r) => r.marginal).map((r) => r.value)).toEqual([31, 24])
    expect(m.sellerRows.filter((r) => r.marginal).map((r) => r.value)).toEqual([22, 28])
  })
  it('no trade: interval from r(1) to c(1)', () => {
    const m = ticketMarket([10, 9, 8, 7, 6, 5, 4, 3], [20, 21, 22, 23, 24, 25, 26, 27])
    expect([m.q, m.lo, m.hi, m.gain]).toEqual([0, 10, 20, 0])
    expect(m.topCheck).toBe(true)
  })
  it('all eight trade: interval from c(8) to r(8)', () => {
    const m = ticketMarket([60, 59, 58, 57, 56, 55, 54, 53], [1, 2, 3, 4, 5, 6, 7, 8])
    expect([m.q, m.lo, m.hi]).toEqual([8, 8, 53])
  })
  it('interval may collapse to a point', () => {
    const m = ticketMarket([50, 40, 30, 20, 10, 5, 4, 3], [1, 2, 3, 20, 30, 40, 50, 60])
    // r4 = 20 ≥ c4 = 20 trades; r5 = 10 < c5 = 30
    expect(m.q).toBe(4)
    expect(m.lo).toBeLessThanOrEqual(m.hi)
    const t = ticketMarket([30, 25], [20, 25])
    expect([t.q, t.lo, t.hi]).toEqual([2, 25, 25])
    const u = ticketMarket([30, 20], [20, 30])
    expect([u.q, u.lo, u.hi]).toEqual([1, 20, 30])
  })
  it('L ≤ U and top-8 check hold for random markets', () => {
    let seed = 12345
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296
      return Math.floor((seed / 4294967296) * 61)
    }
    for (let t = 0; t < 400; t++) {
      const nb = 8 + (t % 2)
      const b = Array.from({ length: nb }, rnd)
      const s = Array.from({ length: 8 }, rnd)
      const m = ticketMarket(b, s)
      expect(m.lo).toBeLessThanOrEqual(m.hi)
      expect(m.topCheck).toBe(true)
    }
  })
  it('non-marginal traders do not move the interval', () => {
    const base = ticketMarket(TICKET_BUYERS, TICKET_SELLERS)
    const b: number[] = [...TICKET_BUYERS]
    b[0] = 60
    b[7] = 0
    const s: number[] = [...TICKET_SELLERS]
    s[0] = 0
    const m = ticketMarket(b, s)
    expect([m.lo, m.hi]).toEqual([base.lo, base.hi])
  })
})

describe('UC12 ch2 — f2-2 / f2-3 / f2-4', () => {
  it('units bought at price 42', () => {
    expect(unitsBought(42)).toBe(1)
    expect(unitsBought(36)).toBe(2)
    expect(unitsBought(50)).toBe(0)
  })
  it('Cobb–Douglas optimum is tangent and on the budget line', () => {
    close(F23_K.chosen, (11 / 3) * (44 / 3) ** 2)
    close(F23_K.chosen, 21296 / 27)
    close(f23Curve(F23_K.chosen)(F23_OPT[0]), F23_OPT[1])
    close(f23Budget(F23_OPT[0]), F23_OPT[1])
    close(f23Curve(F23_K.endowment)(6), 10)
    // slope of x y² = K at the optimum: −y/(2x) = −2
    close(-F23_OPT[1] / (2 * F23_OPT[0]), -2)
  })
  it('quasi-linear economy: equilibrium at p = 20', () => {
    close(aggregateDemand(20), 60)
    close(xA(20), 40)
    close(xB(20), 20)
    close(aggregateDemand(40), 20)
    close(aggregateDemand(50), 10)
    close(aggregateDemand(60), 0)
    close(aggregateDemand(70), 0)
  })
})

describe('UC12 ch2 — i2-2 auctioneer', () => {
  const a = AUCTION_DEFAULTS
  it('defaults at p = 1', () => {
    const d = auctionDemands(a, 1)
    close(d.wC, 4)
    close(d.wD, 4)
    close(d.xC, 2)
    close(d.yC, 2)
    close(d.xD, 1)
    close(d.yD, 3)
    close(d.zx, -1)
    close(d.zy, 1)
    close(d.walras, 0)
  })
  it('equilibrium price 5/9 and exact fraction', () => {
    close(equilibriumPrice(a)!, 5 / 9)
    expect(equilibriumFraction(a)).toBe('5/9')
    const d = auctionDemands(a, 5 / 9)
    close(d.zx, 0)
    close(d.zy, 0)
    expect(clearWord(d.zx)).toBe('clears')
  })
  it('Walras law holds for random parameters and prices', () => {
    for (let i = 0; i < 100; i++) {
      const aa = { aC: 0.05 + 0.05 * (i % 19), aD: 0.95 - 0.05 * ((i * 7) % 19), eCx: (i % 7) * 0.5, eCy: ((i * 3) % 5) * 0.5, eDx: ((i * 5) % 9) * 0.5, eDy: (i % 4) * 0.5 }
      const p = 0.05 + (i % 50) * 0.1
      const d = auctionDemands(aa, p)
      expect(Math.abs(d.walras)).toBeLessThan(1e-9)
      close(d.zx, excessDemandX(aa, p), 1e-9)
    }
  })
  it('tâtonnement from defaults, λ = 0.2', () => {
    let p = 1
    const seen = [p]
    for (let i = 0; i < 2; i++) {
      const r = tatonnementStep(a, p, 0.2)
      if (!r.ok) throw new Error('unexpected')
      p = r.p
      seen.push(p)
    }
    close(seen[1], 0.8)
    close(seen[2], 0.6625)
    for (let i = 0; i < 200; i++) {
      const r = tatonnementStep(a, p, 0.2)
      if (!r.ok) throw new Error('unexpected')
      p = r.p
    }
    close(p, 5 / 9, 1e-6)
  })
  it('tâtonnement with λ = 0.5 cycles 1 → 0.5 → 0.625 → 0.5', () => {
    const hist = [1]
    let p = 1
    for (let i = 0; i < 4; i++) {
      const r = tatonnementStep(a, p, 0.5)
      if (!r.ok) throw new Error('unexpected')
      p = r.p
      hist.push(p)
    }
    expect(hist).toEqual([1, 0.5, 0.625, 0.5, 0.625])
    expect(isCycling(a, hist.slice(0, 3))).toBe(false)
    expect(isCycling(a, hist.slice(0, 4))).toBe(true)
  })
  it('a converged price is not reported as cycling', () => {
    expect(isCycling(a, [5 / 9, 5 / 9])).toBe(false)
  })
  it('refuses steps that leave the price range', () => {
    const r = tatonnementStep(a, 0.06, 1)
    // z_x(0.06) is large and positive → p would be > 5
    expect(r.ok).toBe(false)
    const r2 = tatonnementStep({ ...a, aC: 0.05, aD: 0.05, eCx: 10, eDx: 10 }, 5, 1)
    // z_x(5) = −(0.95·20) + tiny → p would drop below range
    expect(r2.ok).toBe(false)
  })
  it('degenerate economies', () => {
    expect(equilibriumPrice({ ...a, eCx: 0, eDx: 0 })).toBeNull()
    expect(equilibriumPrice({ ...a, eCy: 0, eDy: 0 })).toBeNull()
    const nothing = auctionDemands({ ...a, eCx: 0, eCy: 0 }, 1)
    expect([nothing.wC, nothing.xC, nothing.yC]).toEqual([0, 0, 0])
  })
  it('Cobb–Douglas indifference curve passes through the point', () => {
    const f = cdCurve(0.5, 2, 2)!
    close(f(2), 2)
    close(f(1), 4)
    expect(cdCurve(0.5, 0, 2)).toBeNull()
  })
})
