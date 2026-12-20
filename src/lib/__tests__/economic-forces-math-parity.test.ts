import { describe, expect, it } from 'vitest'
import fixture from './fixtures/economic-forces-parity.json'
import * as em from '../economic-forces-math'

const close = (a: number, b: number, rel = 1e-9) =>
  expect(Math.abs(a - b)).toBeLessThanOrEqual(rel * Math.max(1, Math.abs(b)))

type Case = { args: number[]; expected: unknown }
const fns: Record<string, (...a: number[]) => unknown> = {
  arbitrageRound: em.arbitrageRound,
  velocity: em.velocity,
  priceLevel: em.priceLevel,
  panicContractionComparison: em.panicContractionComparison,
  commonsEquilibrium: em.commonsEquilibrium,
  cobbDouglasMrs: em.cobbDouglasMrs,
  contractCurvePoint: em.contractCurvePoint,
  ricardoGains: em.ricardoGains,
  unequalExchangeTerms: em.unequalExchangeTerms,
}

describe('economic-forces-math parity with the Python reference model (Article 03)', () => {
  for (const [name, cases] of Object.entries(fixture as Record<string, Case[]>)) {
    it(name, () => {
      expect(fns[name]).toBeTypeOf('function')
      for (const c of cases) {
        const got = fns[name](...c.args)
        if (typeof c.expected === 'number') {
          close(got as number, c.expected)
        } else if (c.expected && typeof c.expected === 'object') {
          const want = c.expected as Record<string, number | boolean | string | null>
          const have = got as Record<string, number | boolean | string | null>
          for (const k of Object.keys(want)) {
            if (typeof want[k] === 'number') close(have[k] as number, want[k] as number)
            else expect(have[k]).toBe(want[k])
          }
        } else {
          expect(got).toBe(c.expected)
        }
      }
    })
  }
})

describe('economic-forces-math: domain/boundary conditions (not covered by the shared fixture)', () => {
  it('arbitrage: alertness=0 never closes the gap; shock reopens it; gap never negative', () => {
    const flat = em.arbitragePath(10, 0, 20)
    close(flat[flat.length - 1].gapAfter, 10)
    const shocked = em.arbitragePath(10, 0.5, 6, 3, 4.0)
    expect(shocked[3].gapBefore).toBeGreaterThan(shocked[2].gapBefore)
    for (const r of em.arbitragePath(10, 0.99, 50)) {
      expect(r.gapAfter).toBeGreaterThanOrEqual(0)
      expect(Number.isFinite(r.gapAfter)).toBe(true)
    }
    expect(() => em.arbitrageRound(-1, 0.5)).toThrow()
    expect(() => em.arbitrageRound(1, 1)).toThrow()
  })

  it('confidence: contraction during a panic is worse than holding steady', () => {
    const r = em.panicContractionComparison(1000, 500, 0.9, 0.2, 0.3)
    expect(r.contractionMakesItWorse).toBe(true)
    expect(r.priceAfterPanicAndContraction).toBeLessThan(r.priceAfterPanicHoldSteady)
    expect(() => em.velocity(1.5)).toThrow()
    expect(() => em.priceLevel(0, 0.5, 100)).toThrow()
  })

  it('commons: the 0.5 accuracy-margin threshold flips the equilibrium exactly where derived', () => {
    const perfect = em.commonsEquilibrium(0.0, 1.0)
    expect(perfect.sanctionsFlipEquilibrium).toBe(true)
    expect(perfect.defectionDominant).toBe(false)
    expect(perfect.equilibriumRegime).toBe('cooperation_dominant')
    const game4 = em.commonsEquilibrium(0.3, 0.7)
    close(game4.accuracyMargin, 0.4)
    close(game4.accuracyThresholdNeeded, 0.5)
    expect(game4.defectionDominant).toBe(true)
    expect(game4.equilibriumRegime).toBe('defection_dominant')
    expect(() => em.commonsEquilibrium(1.5, 0.5)).toThrow()
    expect(() => em.commonsEquilibrium(0.1, 0.1, 10, 5, -1, 0)).toThrow() // R=10,T=5 violates T>R
  })

  it('commons: an exact tie at the threshold is "indifferent", not silently cooperation', () => {
    // Corrected after independent review: the old logic classified an exact tie as the
    // complement of a failed strict inequality (i.e. "cooperation"), which is wrong -- neither
    // side strictly dominates at an exact tie, so it must be its own regime.
    for (const [errorRate, catchRate] of [[0.0, 0.5], [0.2, 0.7], [0.4, 0.9]] as const) {
      const r = em.commonsEquilibrium(errorRate, catchRate)
      expect(r.equilibriumRegime).toBe('indifferent')
      expect(r.defectionDominant).toBe(false)
      expect(r.sanctionsFlipEquilibrium).toBe(false)
    }
    const justAbove = em.commonsEquilibrium(0.0, 0.51)
    expect(justAbove.equilibriumRegime).toBe('cooperation_dominant')
    const justBelow = em.commonsEquilibrium(0.0, 0.49)
    expect(justBelow.equilibriumRegime).toBe('defection_dominant')
  })

  it('commons: a mixed regime is possible with asymmetric R/T/S/P (no pure dominant strategy)', () => {
    const r = em.commonsEquilibrium(0.0, 0.5, 10.0, 11.0, -5.0, 0.0, 2.0)
    expect(r.equilibriumRegime).toBe('mixed_no_pure_dominant_strategy')
    expect(r.defectionDominant).toBe(false)
    expect(r.sanctionsFlipEquilibrium).toBe(false)
  })

  it('commons: error_rate only hits cooperators; catch_rate only hits defectors', () => {
    const lowError = em.commonsEquilibrium(0.1, 0.7)
    const highError = em.commonsEquilibrium(0.9, 0.7)
    expect(highError.payoffCooperateCooperate).toBeLessThan(lowError.payoffCooperateCooperate)
    close(highError.payoffDefectDefect, lowError.payoffDefectDefect)
    const lowCatch = em.commonsEquilibrium(0.3, 0.1)
    const highCatch = em.commonsEquilibrium(0.3, 0.9)
    expect(highCatch.payoffDefectDefect).toBeLessThan(lowCatch.payoffDefectDefect)
    close(highCatch.payoffCooperateCooperate, lowCatch.payoffCooperateCooperate)
  })

  it('Pareto: MRS_A equals MRS_B exactly at the derived contract-curve point', () => {
    const totalX = 10, totalY = 20, a = 0.7, b = 0.3, xA = 4
    const yA = em.contractCurvePoint(xA, totalX, totalY, a, b)
    const mrsA = em.cobbDouglasMrs(xA, yA, a)
    const mrsB = em.cobbDouglasMrs(totalX - xA, totalY - yA, b)
    close(mrsA, mrsB)
    expect(() => em.cobbDouglasMrs(0, 1, 0.5)).toThrow()
    expect(() => em.contractCurvePoint(10, 10, 20, 0.5, 0.5)).toThrow() // xA == totalX
  })

  it('trade: Ricardo arithmetic needs no wage assumption; the markup model is a separate, simplified layer', () => {
    // Corrected after independent review: these are two separate functions answering two
    // separate questions (comparative advantage/production-cost savings vs. a simplified
    // pedagogical wage-markup distortion), not one theory "nested inside" the other.
    const r = em.ricardoGains(80, 90, 120, 100)
    close(r.totalHoursBeforeSpecialization, 390)
    close(r.totalHoursAfterSpecialization, 360)
    expect(r.aSpecializesIn).toBe('wine')
    const equalWage = em.unequalExchangeTerms(80, 100, 10, 10, 0.2)
    close(equalWage.wageDrivenDistortion, 1.0) // the boundary at which the distortion term vanishes
    const unequalWage = em.unequalExchangeTerms(80, 100, 20, 5, 0.2)
    expect(unequalWage.wageDrivenDistortion).toBeGreaterThan(1.0)
    expect(() => em.ricardoGains(0, 90, 120, 100)).toThrow()
  })
})
