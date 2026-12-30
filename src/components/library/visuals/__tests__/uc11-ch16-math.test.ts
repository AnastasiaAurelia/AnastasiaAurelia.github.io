import { describe, expect, it } from 'vitest'
import { ASK_DEPTH, BID_DEPTH, F161, askQuote, bidQuote, breakEvenSpread, eventLoss, futuresLoss, hedge, shortfall, staircase, walkBook } from '../uc11/math-ch16'

describe('UC11 ch16 — hedge (f16-1, i16-2)', () => {
  it('f16-1: full hedge gives −2,250,000 in both outcomes', () => {
    const h = hedge(F161.L, F161.p, F161.N)
    expect(h.exposureEvent).toBe(-5_000_000)
    expect(h.exposureNo).toBe(0)
    expect(h.contractsEvent).toBeCloseTo(2_750_000, 6)
    expect(h.contractsNo).toBeCloseTo(-2_250_000, 6)
    expect(h.event).toBeCloseTo(-2_250_000, 6)
    expect(h.noEvent).toBeCloseTo(-2_250_000, 6)
    expect(h.range).toBeCloseTo(0, 6)
    expect(h.status).toBe('perfect')
  })
  it('i16-2 defaults', () => {
    const h = hedge(5_000_000, 0.45, 2_000_000)
    expect(h.event).toBeCloseTo(-3_900_000, 6)
    expect(h.noEvent).toBeCloseTo(-900_000, 6)
    expect(h.range).toBeCloseTo(3_000_000, 6)
    expect(h.cost).toBeCloseTo(900_000, 6)
    expect(h.status).toBe('partial')
    expect(h.gap).toBe(-3_000_000)
  })
  it('edge states: over-hedged keeps the range non-negative; L = 0 has no exposure', () => {
    const over = hedge(5_000_000, 0.45, 7_000_000)
    expect(over.status).toBe('over')
    expect(over.range).toBeCloseTo(2_000_000, 6)
    expect(over.event).toBeGreaterThan(over.noEvent)
    expect(hedge(0, 0.5, 1_000_000).status).toBe('none')
  })
})

describe('UC11 ch16 — order book (i16-1)', () => {
  it('book depth', () => {
    expect(ASK_DEPTH).toBe(2_000_000)
    expect(BID_DEPTH).toBe(1_300_000)
  })
  it('defaults: buy 1,200,000', () => {
    const w = walkBook('buy', 1_200_000)
    expect(w.filled).toBe(1_200_000)
    expect(w.cost).toBeCloseTo(636_000, 6)
    expect(w.average).toBeCloseTo(0.53, 12)
    expect(w.slipBest).toBeCloseTo(0.01, 12)
    expect(w.slipMid).toBeCloseTo(0.015, 12)
    expect(w.levelsUsed).toBe(3)
    expect(w.partial).toBe(false)
    expect(w.perLevel).toEqual([400_000, 600_000, 200_000])
  })
  it('check: sell 700,000 gives $355,000, average 0.5071', () => {
    const w = walkBook('sell', 700_000)
    expect(w.cost).toBeCloseTo(355_000, 6)
    expect(w.average!).toBeCloseTo(0.5071, 4)
    expect(w.slipBest!).toBeCloseTo(0.51 - 355_000 / 700_000, 12)
    expect(w.slipMid!).toBeCloseTo(0.515 - 355_000 / 700_000, 12)
    expect(w.levelsUsed).toBe(2)
  })
  it('size 0 has no average; oversize is a partial fill computed on the filled part', () => {
    const z = walkBook('buy', 0)
    expect(z.average).toBeNull()
    expect(z.filled).toBe(0)
    expect(z.levelsUsed).toBe(0)
    const big = walkBook('buy', 3_000_000)
    expect(big.partial).toBe(true)
    expect(big.filled).toBe(2_000_000)
    expect(big.cost).toBeCloseTo(208_000 + 318_000 + 550_000, 6)
    expect(big.average!).toBeCloseTo(1_076_000 / 2_000_000, 12)
    const bigSell = walkBook('sell', 3_000_000)
    expect(bigSell.filled).toBe(1_300_000)
    expect(bigSell.partial).toBe(true)
    // the book exactly consumed is not partial
    expect(walkBook('buy', 2_000_000).partial).toBe(false)
  })
  it('average lies between the best price and the worst level reached', () => {
    for (const q of [50_000, 400_000, 450_000, 1_000_000, 1_900_000]) {
      const w = walkBook('buy', q)
      expect(w.average!).toBeGreaterThanOrEqual(0.52 - 1e-12)
      expect(w.average!).toBeLessThanOrEqual(0.55 + 1e-12)
    }
  })
  it('staircase ends at the full depth', () => {
    expect(staircase('buy')[staircase('buy').length - 1]).toEqual([2_000_000, 0.55])
    expect(staircase('sell')[0]).toEqual([0, 0.51])
  })
})

describe('UC11 ch16 — margin versus collateral (f16-3)', () => {
  it('shortfall passes the deposit past 10 percent', () => {
    expect(shortfall(10)).toBe(0)
    expect(shortfall(12)).toBe(2)
    expect(futuresLoss(12)).toBe(12)
    expect(12 * 10_000).toBe(120_000) // 12% of $1,000,000 against the $100,000 deposit
  })
  it('event contract loss is capped at 40', () => {
    expect(eventLoss(25)).toBe(25)
    expect(eventLoss(40)).toBe(40)
    expect(eventLoss(60)).toBe(40)
  })
})

describe('UC11 ch16 — adverse-selection spread (f16-4)', () => {
  it('prior one half: spread equals α', () => {
    for (const a of [0, 0.01, 0.04, 0.2, 0.5]) expect(breakEvenSpread(0.5, a)).toBeCloseTo(a, 12)
  })
  it('prior 0.3 check values', () => {
    expect(breakEvenSpread(0.3, 0.01)).toBeCloseTo(0.0084, 4)
    expect(breakEvenSpread(0.3, 0.2)).toBeCloseTo(0.1691, 4)
    expect(breakEvenSpread(0.3, 0.2)).toBeCloseTo(35 / 207, 12)
    expect(askQuote(0.3, 0.2)).toBeCloseTo(0.36 / 0.92, 12)
    expect(bidQuote(0.3, 0.2)).toBeCloseTo(0.24 / 1.08, 12)
  })
  it('both curves pass through the origin and the smaller prior lies below', () => {
    expect(breakEvenSpread(0.3, 0)).toBe(0)
    expect(breakEvenSpread(0.5, 0)).toBe(0)
    for (const a of [0.05, 0.1, 0.3, 0.5]) expect(breakEvenSpread(0.3, a)).toBeLessThan(a)
  })
})
