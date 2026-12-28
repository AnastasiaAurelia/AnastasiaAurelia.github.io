import { describe, expect, it } from 'vitest'
import {
  AIRFARE_DEFAULT,
  AIRFARE_TREE,
  BLACKJACK_NO_INFO,
  BLACKJACK_PERFECT,
  DECK_DEFAULT,
  JUAN_TREE,
  bestPlans,
  crossing,
  deckValues,
  envelope,
  planCost,
  refundNeverUsed,
  screeningCounts,
  show3,
  solveTree,
} from '../uc07/math-ch11'

const close = (a: number, b: number, d = 9) => expect(a).toBeCloseTo(b, d)

describe('UC07 ch11: decision trees', () => {
  it("Juan Lee's tree: E = D = 68, C = 80, B = A = 75.2, reject ABC", () => {
    const s = solveTree(JUAN_TREE)
    close(s.value.E, 68)
    close(s.value.D, 68)
    expect(s.value.C).toBe(80)
    close(s.value.B, 75.2)
    close(s.value.A, 75.2)
    expect(s.chosen.A).toBe(1) // reject ABC
    expect(s.chosen.C).toBe(0) // accept Mary's offer
  })
  it('airfare tree: D = 320, E = 450, C = 385, B = 450, A = 385 via the refundable ticket', () => {
    const s = solveTree(AIRFARE_TREE)
    expect(s.value.D).toBe(320)
    expect(s.value.E).toBe(450)
    expect(s.value.C).toBe(385)
    expect(s.value.B).toBe(450)
    expect(s.value.A).toBe(385)
    expect(s.chosen.A).toBe(2)
    expect(s.chosen.D).toBe(0)
    expect(s.chosen.E).toBe(0)
  })
  it('blackjack: no information 0 (bet = −0.10), perfect information 4.95, EVPI 4.95', () => {
    const a = solveTree(BLACKJACK_NO_INFO)
    close(a.value.B, -0.1)
    expect(a.value.A).toBe(0)
    const b = solveTree(BLACKJACK_PERFECT)
    close(b.value.M, 4.95)
    expect(b.value.W).toBe(10)
    expect(b.value.X).toBe(0)
    close(b.value.M - a.value.A, 4.95)
  })
})

describe('UC07 ch11: airfare lines (i11-1)', () => {
  it('defaults: costs 400, 450, 385; crossings 5/13 and 15/17', () => {
    const a = AIRFARE_DEFAULT
    expect(planCost(a, 'buy')).toBe(400)
    expect(planCost(a, 'wait')).toBe(450)
    expect(planCost(a, 'refund')).toBe(385)
    expect(bestPlans(a)).toEqual(['refund'])
    close(crossing(a, 'buy', 'refund') as number, 5 / 13)
    close(crossing(a, 'wait', 'refund') as number, 15 / 17)
  })
  it('envelope: buy now, refundable, wait', () => {
    const e = envelope(AIRFARE_DEFAULT)
    expect(e.winners).toEqual(['buy', 'refund', 'wait'])
    close(e.breaks[1], 5 / 13)
    close(e.breaks[2], 15 / 17)
  })
  it('a large refund fee removes the refundable region and the crossings', () => {
    const a = { ...AIRFARE_DEFAULT, fee: 200 }
    expect(refundNeverUsed(a)).toBe(true)
    expect(envelope(a).winners).not.toContain('refund')
    expect(crossing(a, 'buy', 'refund')).toBeNull() // flat 450 never meets the flat 400
    expect(crossing({ ...a, P: 450 }, 'buy', 'refund')).toBeNull() // parallel lines
  })
  it('ties within 0.005 are reported', () => {
    const q = 5 / 13
    expect(bestPlans({ ...AIRFARE_DEFAULT, q }).sort()).toEqual(['buy', 'refund'])
  })
})

describe('UC07 ch11: value of a signal (i11-2)', () => {
  it('defaults: w0 0.496, EVWOI 0 (betting −0.080), EVII 0.080, EVPI 4.960', () => {
    const v = deckValues(DECK_DEFAULT)
    close(v.w0, 0.496)
    expect(v.evwoi).toBe(0)
    close(v.betNoInfo, -0.08)
    close(v.evii, 0.08)
    close(v.evpi, 4.96)
    expect(v.good.bet).toBe(true)
    expect(v.bad.bet).toBe(false)
    expect(show3(v.evwoi)).toBe('0.000')
  })
  it('EVII is 0 when the signal never changes the decision or the deck is certain', () => {
    const same = deckValues({ g: 0.5, wg: 0.6, wb: 0.55, S: 10 })
    expect(same.signalIrrelevant).toBe(true)
    close(same.evii, 0)
    expect(deckValues({ ...DECK_DEFAULT, g: 1 }).noUncertainty).toBe(true)
    close(deckValues({ ...DECK_DEFAULT, g: 0 }).evii, 0)
  })
  it('EVII ≤ EVPI everywhere on a grid; no negative zero in the display', () => {
    for (let g = 0; g <= 1.0001; g += 0.1) for (let wg = 0.3; wg <= 0.7001; wg += 0.05) for (let wb = 0.3; wb <= 0.7001; wb += 0.05) {
      const v = deckValues({ g, wg, wb, S: 10 })
      expect(v.evii).toBeLessThanOrEqual(v.evpi + 1e-9)
      expect(v.evii).toBeGreaterThan(-1e-9)
    }
    expect(show3(-0.0001)).toBe('0.000')
  })
})

describe('UC07 ch11: screening (f11-4)', () => {
  it('1,000,000 people: 98 true and 9,999 false positives, PPV 0.0097', () => {
    const c = screeningCounts()
    expect([c.sick, c.well, c.tp, c.fn, c.fp, c.tn]).toEqual([100, 999900, 98, 2, 9999, 989901])
    expect(c.ppv.toFixed(4)).toBe('0.0097')
    expect(c.npv.toFixed(6)).toBe('0.999998')
  })
})
