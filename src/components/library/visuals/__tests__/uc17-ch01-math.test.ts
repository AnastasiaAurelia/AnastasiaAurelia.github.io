import { describe, expect, it } from 'vitest'
import { F11, REV_REF_R, boatyard, classifyRevenue, kayaksEfficient, kayaksWrong, marginal, petrolPrice, petrolQuantity, revenue } from '../uc17/math-ch01'

describe('UC17 ch1 — petrol demand (f1-1)', () => {
  it('lies on L1 (Y = 100) and L2 (Y = 120)', () => {
    expect(petrolQuantity(2.12, 100)).toBeCloseTo(88.8, 9)
    expect(petrolQuantity(2.88, 100)).toBeCloseTo(81.2, 9)
    expect(petrolQuantity(2.88, 120)).toBeCloseTo(91.2, 9)
    expect(petrolPrice(75, 100)).toBeCloseTo(3.5, 9)
    expect(petrolPrice(95, 100)).toBeCloseTo(1.5, 9)
    expect(petrolPrice(85, 120)).toBeCloseTo(3.5, 9)
    expect(petrolPrice(105, 120)).toBeCloseTo(1.5, 9)
  })
  it('splits the observed change 2.4 into −7.6 and +10', () => {
    expect(F11.B[0] - F11.A[0]).toBeCloseTo(F11.observed, 9)
    expect(F11.C[0] - F11.A[0]).toBeCloseTo(F11.priceEffect, 9)
    expect(F11.B[0] - F11.C[0]).toBeCloseTo(F11.incomeEffect, 9)
  })
})

describe('UC17 ch1 — revenue line (f1-2, i1-1)', () => {
  it('reference point', () => {
    expect(revenue(150, 8, 20)).toBe(REV_REF_R)
    expect(REV_REF_R).toBe(310)
  })
  it('classifies movement, shift, rotation, both and none', () => {
    expect(classifyRevenue(150, 8, 20)).toBe('none')
    expect(classifyRevenue(150, 8, 30)).toBe('movement')
    expect(classifyRevenue(250, 8, 20)).toBe('shift')
    expect(classifyRevenue(150, 12, 20)).toBe('rotation')
    expect(classifyRevenue(250, 12, 20)).toBe('both')
  })
  it('figure panels: grants and prices', () => {
    expect(revenue(250, 8, 10) - revenue(150, 8, 10)).toBe(100)
    expect([0, 20, 40].map((n) => revenue(150, 12, n) - revenue(150, 8, n))).toEqual([0, 80, 160])
  })
})

describe('UC17 ch1 — boatyard (f1-3, i1-2)', () => {
  it('matches the corner points', () => {
    expect([0, 60, 150, 210].map(kayaksEfficient)).toEqual([240, 210, 120, 0])
    expect([0, 60, 150, 210].map(kayaksWrong)).toEqual([240, 120, 30, 0])
  })
  it('default and wrong order at b = 100', () => {
    expect(boatyard(100, 'efficient')).toEqual({ kayaks: 170, frontier: 170, lost: 0, marginal: { plant: 'Q', cost: 1 } })
    expect(boatyard(100, 'wrong')).toEqual({ kayaks: 80, frontier: 170, lost: 90, marginal: { plant: 'Q', cost: 1 } })
  })
  it('edges: b = 0 is plant R, b = 210 ends the frontier, never negative kayaks', () => {
    expect(marginal(0, 'efficient')).toEqual({ plant: 'R', cost: 0.5 })
    expect(marginal(210, 'efficient')).toBeNull()
    expect(marginal(0, 'wrong')).toEqual({ plant: 'P', cost: 2 })
    for (let b = 0; b <= 220; b += 5) {
      expect(kayaksEfficient(b)).toBeGreaterThanOrEqual(0)
      expect(kayaksWrong(b)).toBeGreaterThanOrEqual(0)
      expect(kayaksWrong(b)).toBeLessThanOrEqual(kayaksEfficient(b))
    }
  })
})
