import { describe, expect, it } from 'vitest'
import { CREDIT, EXPECTED, FORECLOSURES, INDUSTRY, INVENTORY, PRICE, PRICE_PEAK_YEAR, STARTS, peakOf, valueAt } from '../uc10/sketch-ch05'

describe('UC10 f5-6 sketches', () => {
  it('price rises 80 percent from 1998 to 2006, then falls', () => {
    expect(valueAt(PRICE, 1998)).toBe(100)
    expect(valueAt(PRICE, 2006)).toBe(180)
    expect(peakOf(PRICE).year).toBe(PRICE_PEAK_YEAR)
    expect(valueAt(PRICE, 2012)).toBeLessThan(valueAt(PRICE, 2006))
  })
  it('qualitative shapes follow the narrative', () => {
    expect(peakOf(EXPECTED).value).toBe(10)
    expect(valueAt(EXPECTED, 2009)).toBeLessThan(0)
    expect(peakOf(CREDIT).value).toBeCloseTo(1.6, 6)
    expect(valueAt(CREDIT, 2009)).toBeLessThan(1)
    expect(peakOf(STARTS).year).toBe(2005)
    expect(valueAt(STARTS, 2009)).toBeLessThan(valueAt(STARTS, 2005))
    expect(valueAt(FORECLOSURES, 2005)).toBeLessThan(0.3)
    expect(valueAt(FORECLOSURES, 2009)).toBeGreaterThan(1.5)
    expect(valueAt(INVENTORY, 2005)).toBeLessThan(1.5)
    expect(peakOf(INVENTORY).year).toBeGreaterThan(2006)
    expect(peakOf(INDUSTRY).year).toBe(2006)
  })
  it('interpolation is linear and holds the ends', () => {
    expect(valueAt(PRICE, 2000)).toBeCloseTo(114, 9)
    expect(valueAt(PRICE, 1990)).toBe(88)
    expect(valueAt(PRICE, 2030)).toBe(120)
  })
})
