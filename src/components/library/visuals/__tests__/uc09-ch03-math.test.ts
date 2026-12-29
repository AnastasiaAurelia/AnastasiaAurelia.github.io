import { describe, expect, it } from 'vitest'
import {
  F35,
  I31_DEFAULT,
  centralArea,
  densityHistogram,
  drawNormal,
  f33B,
  fmtNormalProb,
  fractionBelow,
  gaussCdf,
  gaussPdf,
  i31,
  i32Normal,
  i32Uniform,
  normCdf,
  normInv,
  uniformProb,
} from '../uc09/math-ch03'

describe('UC09 ch03 — uniform and Normal (Python statistics.NormalDist)', () => {
  it('f3-1 uniform slice', () => {
    expect(uniformProb(450, 500, 400, 600)).toBeCloseTo(0.25, 12)
    expect(uniformProb(300, 350, 400, 600)).toBe(0)
    expect(uniformProb(350, 450, 400, 600)).toBeCloseTo(0.25, 12)
  })
  it('f3-2 central areas and quartiles', () => {
    expect(centralArea(1)).toBeCloseTo(0.6826894921370859, 12)
    expect(centralArea(2)).toBeCloseTo(0.9544997361036416, 12)
    expect(centralArea(3)).toBeCloseTo(0.9973002039367398, 12)
    expect(1 - normCdf(2)).toBeCloseTo(0.02275013194817921, 12)
    expect(normInv(0.75)).toBeCloseTo(0.6744897501960817, 12)
    expect(gaussPdf(0, 0, 1)).toBeCloseTo(0.3989422804, 9)
  })
  it('f3-3 revenue model', () => {
    expect(gaussCdf(0, 10000, 6500)).toBeCloseTo(0.06196790283637124, 12)
    expect(1 - gaussCdf(9500, 10000, 6500)).toBeCloseTo(0.5306576303966125, 12)
    expect(f33B()).toBeCloseTo(8353.243829617302, 7)
    expect(gaussPdf(10000, 10000, 6500)).toBeCloseTo(0.0000613, 6)
  })
  it('f3-4 gold quantiles', () => {
    expect(50 + 10 * normInv(0.25)).toBeCloseTo(43.255102498039186, 10)
    expect(50 + 10 * normInv(0.75)).toBeCloseTo(56.744897501960817, 10)
    expect(gaussCdf(30, 50, 10)).toBeCloseTo(0.02275013194817922, 12)
    expect(gaussCdf(70, 50, 10)).toBeCloseTo(0.9772498680518208, 12)
  })
  it('f3-5 uniform vs Normal tails', () => {
    expect(F35.sigma).toBeCloseTo(57.73502691896258, 12)
    expect(gaussPdf(500, 500, F35.sigma)).toBeCloseTo(0.00690988298942671, 12)
    expect(1 - gaussCdf(580, 500, F35.sigma)).toBeCloseTo(0.08292833017145496, 10)
    expect(1 - gaussCdf(600, 500, F35.sigma)).toBeCloseTo(0.041632258331775196, 10)
    expect(uniformProb(580, 1e12, 400, 600)).toBeCloseTo(0.1, 12)
    expect(uniformProb(600, 1e12, 400, 600)).toBe(0)
  })
  it('normInv inverts normCdf', () => {
    for (const p of [0.001, 0.01, 0.25, 0.4, 0.5, 0.9, 0.999]) expect(normCdf(normInv(p))).toBeCloseTo(p, 12)
  })
})

describe('UC09 ch03 — i3-1 explorer', () => {
  it('defaults: z, P(X > 9500), P(X < 0)', () => {
    const r = i31(I31_DEFAULT)
    expect(r.z!).toBeCloseTo(-0.07692307692307693, 12)
    expect(r.probability!).toBeCloseTo(0.5306576303966125, 12)
    expect(r.pLoss!).toBeCloseTo(0.06196790283637124, 12)
  })
  it('inverse mode p = 0.40 gives 8353.24', () => {
    const r = i31({ ...I31_DEFAULT, event: 'inverse' })
    expect(r.inverse!.x).toBeCloseTo(8353.243829617302, 7)
    expect(r.inverse!.z!).toBeCloseTo(-0.2533471031357998, 12)
  })
  it('interval swap, tails, lower tail', () => {
    const r = i31({ ...I31_DEFAULT, event: 'between', c: 15000, d: 9500 })
    expect(r.swapped).toBe(true)
    expect(r.c).toBe(9500)
    expect(r.probability!).toBeCloseTo(gaussCdf(15000, 10000, 6500) - gaussCdf(9500, 10000, 6500), 12)
    const t = i31({ ...I31_DEFAULT, event: 'tails', k: 2 })
    expect(t.probability!).toBeCloseTo(0.04550026389635842, 12)
    expect(i31({ ...I31_DEFAULT, event: 'lt', c: 0 }).probability!).toBeCloseTo(0.06196790283637124, 12)
  })
  it('invalid parameters are worded, uniform edge cases', () => {
    expect(i31({ ...I31_DEFAULT, sigma: 0 }).message).toBe('Standard deviation must be positive')
    expect(i31({ ...I31_DEFAULT, sigma: NaN }).invalid).toBe(true)
    expect(i31({ ...I31_DEFAULT, model: 'uniform', ua: 600, ub: 400 }).message).toBe('Need a < b')
    const u = i31({ ...I31_DEFAULT, model: 'uniform', event: 'gt', c: 450 })
    expect(u.probability!).toBeCloseTo(0.75, 12)
    const out = i31({ ...I31_DEFAULT, model: 'uniform', event: 'between', c: 300, d: 350 })
    expect(out.probability).toBe(0)
    expect(out.outside).toBe(true)
    const inv = i31({ ...I31_DEFAULT, model: 'uniform', event: 'inverse', p: 0.25 })
    expect(inv.inverse!.x).toBeCloseTo(450, 12)
  })
  it('tiny Normal probabilities are never shown as zero', () => {
    expect(fmtNormalProb(1e-9)).toBe('< 0.0001')
    expect(fmtNormalProb(0.00004)).toBe('< 0.0001')
    expect(fmtNormalProb(0.5307)).toBe('0.5307')
    expect(fmtNormalProb(0, true)).toBe('0.0000')
    expect(fmtNormalProb(NaN)).toBe('—')
    const far = i31({ ...I31_DEFAULT, event: 'gt', c: 10000 + 6500 * 12 })
    expect(far.probability!).toBeGreaterThanOrEqual(0)
    expect(fmtNormalProb(far.probability!)).toBe('< 0.0001')
  })
})

describe('UC09 ch03 — i3-2 inverse-transform sampling', () => {
  it('default u = 0.25', () => {
    expect(i32Uniform(0.25)).toBeCloseTo(450, 12)
    expect(normInv(0.25)).toBeCloseTo(-0.6744897501960817, 12)
    expect(i32Normal(0.25)).toBeCloseTo(5615.816623725469, 8)
  })
  it('seeded draws are reproducible, prefix-stable, and settle near the model probability', () => {
    const a = drawNormal(1000)
    const b = drawNormal(1000)
    expect(a).toEqual(b)
    expect(drawNormal(2000).slice(0, 1000)).toEqual(a)
    const big = drawNormal(100000)
    const frac = fractionBelow(big, 0)!
    expect(Math.abs(frac - 0.06196790283637124)).toBeLessThan(0.004)
    expect(fractionBelow([], 0)).toBeNull()
  })
  it('histogram integrates to the share of draws inside the range', () => {
    const xs = drawNormal(5000)
    const h = densityHistogram(xs, -13000, 33000, 40)
    const area = h.density.reduce((s, d) => s + d * h.width, 0)
    const inside = xs.filter((x) => x >= -13000 && x < 33000).length / xs.length
    expect(area).toBeCloseTo(inside, 10)
  })
})
