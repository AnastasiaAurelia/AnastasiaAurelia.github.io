import { describe, expect, it } from 'vitest'
import { ellipsePoints, gaussStream, olsWithConstant, quantile, solveLinear } from '../uc19/linalg'
import { F101, I101_DEFAULT, f101, f102, f103, maimonides, maimonidesSegments, meExact, rdEstimate, simulateMe } from '../uc19/math-ch10'
import { F111_FACTS, I111_DEFAULT, I112_DEFAULT, demand60, equilibrium, f111, f112, f113, f114, marketExact, percentileWindow, simulateMarket, weightModel } from '../uc19/math-ch11'
import { F125, I121_DEFAULT, f121, f122, f125Ellipse, firstStageVerdict, labExact, lineTest, simulateLab, shortcutRatio, spreadOffsets, coveragePct } from '../uc19/math-ch12'

const close = (a: number, b: number, tol: number) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC19 linalg', () => {
  it('solves a linear system and detects singular ones', () => {
    const b = solveLinear([[2, 1], [1, 3]], [5, 10]) as number[]
    close(b[0], 1, 1e-12)
    close(b[1], 3, 1e-12)
    expect(solveLinear([[1, 2], [2, 4]], [1, 2])).toBeNull()
  })
  it('OLS with a constant recovers an exact plane', () => {
    const x = [1, 2, 3, 4, 5, 6]
    const z = [2, 1, 4, 3, 6, 5]
    const y = x.map((v, i) => 1 + 2 * v - 3 * z[i])
    const b = olsWithConstant([x, z], y) as number[]
    ;[1, 2, -3].forEach((v, i) => close(b[i], v, 1e-9))
    expect(olsWithConstant([x, x], y)).toBeNull()
  })
  it('seeded stream is reproducible and roughly standard normal', () => {
    const a = gaussStream(7)
    const b = gaussStream(7)
    const va = Array.from({ length: 20000 }, () => a.normal())
    expect(va.slice(0, 5)).toEqual(Array.from({ length: 5 }, () => b.normal()))
    const m = va.reduce((s, v) => s + v, 0) / va.length
    close(m, 0, 0.03)
    close(va.reduce((s, v) => s + (v - m) ** 2, 0) / va.length, 1, 0.04)
  })
  it('quantile and ellipse', () => {
    close(quantile([1, 2, 3, 4, 5], 0.5), 3, 1e-12)
    const e = ellipsePoints([0, 0], [[4, 0.4], [0.4, 0.29]], 5.991)
    expect(e.length).toBe(121)
    close(Math.max(...e.map((p) => p[0])), Math.sqrt(5.991 * 4), 1e-3)
  })
})

describe('UC19 ch10 f10-1', () => {
  it('slopes, reliability, ellipse extents', () => {
    const f = f101()
    close(f.reliability, 0.8, 1e-12)
    close(f.trueSlope, 0.1, 1e-12)
    close(f.olsSlope, 0.08, 1e-12)
    close(F101.varY, 0.25 + 0.01 * 4, 1e-12)
    close(f.trueRight, 12 + Math.sqrt(5.991 * 4), 1e-12)
    close(f.obsRight, 12 + Math.sqrt(5.991 * 5), 1e-12)
    // every ellipse point satisfies the quadratic form
    const [a, b, d] = [5, 0.4, 0.29]
    const det = a * d - b * b
    for (const [x, y] of f.obsEllipse) {
      const dx = x - 12
      const dy = y - 2.2
      close((d * dx * dx - 2 * b * dx * dy + a * dy * dy) / det, 5.991, 1e-9)
    }
  })
})

describe('UC19 ch10 i10-1', () => {
  it('default exact readouts', () => {
    const e = meExact(I101_DEFAULT)
    close(e.lambda, 0.8, 1e-12)
    close(e.plimOls, 0.08, 1e-12)
    close(e.plimIv as number, 0.1, 1e-12)
    close(e.corr, 0.763, 5e-4)
    close(e.impliedReliability, 0.8, 1e-12)
  })
  it('shared bias preset and edge cases', () => {
    close(meExact({ ...I101_DEFAULT, c: 0.5 }).plimIv as number, 0.0889, 5e-5)
    expect(meExact({ ...I101_DEFAULT, c: 1.3 }).feasible).toBe(false)
    expect(meExact({ ...I101_DEFAULT, c: 1.2 }).feasible).toBe(true)
    expect(meExact({ ...I101_DEFAULT, sT2: 0.5, c: -0.46 }).plimIv).toBeNull()
    const none = meExact({ ...I101_DEFAULT, s1: 0, c: 0 })
    close(none.lambda, 1, 1e-12)
    expect(none.noError).toBe(true)
    expect(simulateMe({ ...I101_DEFAULT, c: 2 }, 1)).toBeNull()
  })
  it('simulation centres on the plims', () => {
    const s = simulateMe({ ...I101_DEFAULT, n: 400 }, 2007, 200)!
    const m = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length
    close(m(s.ols), 0.08, 0.004)
    close(m(s.iv), 0.1, 0.006)
    expect(s.ols.length).toBe(200)
    expect(simulateMe({ ...I101_DEFAULT, n: 400 }, 2007, 200)!.ols).toEqual(s.ols)
  })
})

describe('UC19 ch10 f10-2, f10-3', () => {
  it('twins', () => {
    const t = f102()
    close(t.relLevels, 0.9302, 5e-5)
    close(t.relDiff, 0.5714, 5e-5)
    close(t.olsLevels, 0.0837, 5e-5)
    close(t.olsDiff, 0.0514, 5e-5)
    close(t.iv, 0.09, 1e-12)
  })
  it('regression discontinuity example', () => {
    const r = f103()
    close(r.leftAlpha, 20.1, 1e-9)
    close(r.leftBeta, 0.23, 1e-9)
    close(r.rightAlpha, 25, 1e-9)
    close(r.rightBeta, 0.4, 1e-9)
    close(r.jump, 4.9, 1e-9)
    close(r.meanLeft, 18.95, 1e-9)
    close(r.meanRight, 26.2, 1e-9)
    close(r.naiveGap, 7.25, 1e-9)
  })
})

describe('UC19 ch10 i10-2', () => {
  it('default readouts', () => {
    const r = rdEstimate({ h: 10, k: 0.01, tau: 5 })!
    close(r.estimate, 5.07, 5e-5)
    close(r.bias, 0.07, 5e-5)
    close(r.leftAlpha, 19.78, 5e-5)
    close(r.leftBeta, 0.29, 5e-5)
    close(r.rightAlpha, 24.85, 5e-5)
    close(r.rightBeta, 0.5, 5e-5)
  })
  it('other values and edge cases', () => {
    close(rdEstimate({ h: 5, k: 0.01, tau: 5 })!.estimate, 5.0367, 5e-5)
    close(rdEstimate({ h: 20, k: 0.01, tau: 5 })!.estimate, 5.1367, 5e-5)
    close(rdEstimate({ h: 10, k: 0, tau: 5 })!.estimate, 5, 1e-9)
    const neg = rdEstimate({ h: 10, k: -0.01, tau: 5 })!
    close(neg.estimate, 4.93, 5e-5)
    close(neg.leftAlpha, 20.22, 5e-5)
    close(neg.rightAlpha, 25.15, 5e-5)
    expect(rdEstimate({ h: 1, k: 0.01, tau: 5 })).toBeNull()
    expect(rdEstimate({ h: 2, k: 0.01, tau: 5 })).not.toBeNull()
  })
})

describe('UC19 ch10 f10-4', () => {
  it('sawtooth key points', () => {
    ;[[40, 40], [41, 20.5], [80, 40], [81, 27], [120, 40], [121, 30.25], [160, 40], [161, 32.2], [200, 40], [1, 1]].forEach(([e, f]) => close(maimonides(e), f, 1e-12))
    const s = maimonidesSegments()
    expect(s.length).toBe(5)
    expect(s.every((seg) => seg.length === 40)).toBe(true)
    expect(s[1][0]).toEqual([41, 20.5])
  })
})

describe('UC19 ch11 f11-1, f11-2', () => {
  it('equilibrium facts and the simulation window', () => {
    const [p, q] = equilibrium(20, 2)
    close(p, 1.8, 1e-12)
    close(q, 12.8, 1e-12)
    const [p2, q2] = (() => {
      // eps = 1, nu = 0
      const e = 1
      return [1.8 + e / 10, 12.8 + (6 * e) / 10]
    })()
    // the demand line q = 20 - 4p + eps and the supply line q = 2 + 6p hold at the shocked equilibrium
    close(q2, 20 - 4 * p2 + 1, 1e-12)
    close(q2, 2 + 6 * p2, 1e-12)
    close(F111_FACTS.covPQ / F111_FACTS.varP, -2, 1e-12)
    const f = f111()
    expect(f.pts.length + f.clipped).toBe(200)
    expect(f.clipped).toBeLessThanOrEqual(6)
    expect(f111().pts).toEqual(f.pts)
  })
  it('four equilibria of Worked example 11.2', () => {
    const e = f112()
    ;[e.e00, [1.8, 12.8]].forEach((v, i, a) => close(v[0], a[1 - i][0], 1e-12))
    close(e.e01[0], 2.3, 1e-12)
    close(e.e01[1], 10.8, 1e-12)
    close(e.e10[0], 2.1, 1e-12)
    close(e.e10[1], 14.6, 1e-12)
    close(e.e11[0], 2.6, 1e-12)
    close(e.e11[1], 12.6, 1e-12)
    close((e.e01[1] - e.e00[1]) / (e.e01[0] - e.e00[0]), -4, 1e-9)
    close((e.e10[1] - e.e00[1]) / (e.e10[0] - e.e00[0]), 6, 1e-9)
  })
})

describe('UC19 ch11 i11-1', () => {
  it('default exact readouts', () => {
    const e = marketExact(I111_DEFAULT)
    close(e.delta, 10, 1e-12)
    close(e.piPx, 0.3, 1e-12)
    close(e.piPz, 0.5, 1e-12)
    close(e.piQx, 1.8, 1e-12)
    close(e.piQz, -2, 1e-12)
    close(e.vd, 3.25, 1e-12)
    close(e.vs, 10.25, 1e-12)
    close(e.plimOls as number, -1.5926, 5e-5)
    expect(e.plimIlsDemand).toBe(-4)
    expect(e.plimIlsSupply).toBe(6)
    close(e.weight as number, 10.25 / 13.5, 1e-12)
  })
  it('Worked example 11.3 preset, constant price', () => {
    const e = marketExact({ ...I111_DEFAULT, alpha2: 0, beta2: 0 })
    close(e.plimOls as number, -2, 5e-5)
    expect(e.plimIlsDemand).toBeNull()
    expect(e.plimIlsSupply).toBeNull()
    expect(marketExact({ ...I111_DEFAULT, alpha2: 0, beta2: 0, sigmaE: 0, sigmaN: 0 }).plimOls).toBeNull()
  })
  it('simulation: ILS near the truth, OLS near its limit; no shifters undefined', () => {
    const s = simulateMarket({ ...I111_DEFAULT, n: 2000 }, 1111)
    close(s.ilsDemand as number, -4, 0.8)
    close(s.ilsSupply as number, 6, 0.8)
    close(s.olsSlope as number, -1.5926, 0.2)
    expect(s.cellMeans.every((c) => c !== null)).toBe(true)
    const none = simulateMarket({ ...I111_DEFAULT, alpha2: 0, beta2: 0, n: 500 }, 5)
    // reduced-form shifter coefficients exist but are pure noise; the exact model says "not identified"
    expect(marketExact({ ...I111_DEFAULT, alpha2: 0, beta2: 0 }).plimIlsDemand).toBeNull()
    expect(none.piPz).not.toBeNull()
    const flat = simulateMarket({ ...I111_DEFAULT, alpha2: 0, beta2: 0, sigmaE: 0, sigmaN: 0, n: 100 }, 5)
    expect(flat.olsSlope).toBeNull()
    expect(flat.ilsDemand).toBeNull()
    const w = percentileWindow(flat.p)
    expect(w[1]).toBeGreaterThan(w[0])
  })
})

describe('UC19 ch11 f11-3, f11-4', () => {
  it('day means and the 2SLS line', () => {
    const f = f113()
    close(f.grandMean[0], -0.08, 1e-12)
    close(f.grandMean[1], 8.702, 1e-12)
    close(f.sxy, 0.0558, 1e-12)
    close(f.sxx, 0.043, 1e-12)
    close(f.slope, 1.29767, 5e-6)
    close(f.intercept, 8.80581, 5e-6)
    ;[0.004, 0.0037, -0.0112, 0.0142, -0.0107].forEach((v, i) => close(f.deviations[i], v, 5e-5))
    ;[1.3, 1.6, 1.4, 1.2].forEach((v, i) => close(f.wald[i].est, v, 1e-9))
    close(f.intercept + f.slope * -0.24, 8.4944, 5e-5)
    close(f.intercept + f.slope * 0.08, 8.9096, 5e-5)
  })
  it('chord and tangents of q = 60/p', () => {
    const f = f114()
    close(f.chordSlope, -10, 1e-12)
    close(f.tangent2, -15, 1e-12)
    close(f.tangent3, -20 / 3, 1e-12)
    close(f.meanValueP, 2.4495, 5e-5)
    close(f.meanValueQ, 24.495, 5e-4)
    close(demand60(3.5), 17.143, 5e-4)
  })
})

describe('UC19 ch11 i11-2', () => {
  it('default Wald estimand and the check integral', () => {
    const r = weightModel(I112_DEFAULT)
    close(r.wald as number, 60 * Math.log(0.75), 1e-6)
    close(r.check as number, r.wald as number, 5e-5)
    close(r.slopeAtC, -26.6667, 5e-5)
    close(r.slopeAtMid, -15, 5e-5)
    close(r.slopeAtHigh, -9.6, 5e-5)
    expect(r.monotone).toBe(true)
    expect(r.outsideRange).toBe(false)
  })
  it('deterministic preset (Worked example 11.9)', () => {
    const r = weightModel({ ...I112_DEFAULT, h: 0.001, c: 2, s: 1 })
    close(r.wald as number, -10, 5e-3)
    close(r.check as number, r.wald as number, 5e-5)
  })
  it('check holds across the grid, including non-monotone and truncated cases', () => {
    for (const eta of [0.2, 1, 2.5]) {
      for (const f of [0, 0.3, 0.6]) {
        for (const [c, h] of [[1.5, 0.5], [1, 1], [3, 0.2], [2, 0.01]]) {
          const r = weightModel({ eta, c, h, s: 1.3, f })
          if (r.wald === null) continue
          close(r.check as number, r.wald, 5e-4 * Math.max(1, Math.abs(r.wald)))
        }
      }
    }
  })
  it('guards: shortened h, truncation and a vanishing first stage', () => {
    const a = weightModel({ ...I112_DEFAULT, c: 1, h: 1 })
    expect(a.hShortened).toBe(true)
    close(a.h, 0.95, 1e-12)
    const b = weightModel({ ...I112_DEFAULT, c: 1, h: 0.5, f: 0.3, s: 2 })
    expect(b.loweredTruncated).toBe(true)
    const c = weightModel({ ...I112_DEFAULT, f: 0.6 })
    expect(c.monotone).toBe(false)
    const none = weightModel({ ...I112_DEFAULT, f: 2 / 3 })
    expect(none.wald).toBeNull()
    expect(none.check).toBeNull()
  })
})

describe('UC19 ch12 f12-1, f12-2', () => {
  it('2SLS by hand', () => {
    const f = f121()
    close(f.mS0, 12, 1e-12)
    close(f.mS1, 13, 1e-12)
    close(f.mY0, 2.42, 1e-12)
    close(f.mY1, 2.57, 1e-12)
    close(f.slope, 0.15, 1e-12)
    close(f.intercept, 0.62, 1e-12)
    close(f.olsSlope, 0.121, 5e-4)
  })
  it('residual decompositions and standard errors', () => {
    const r = f122()
    ;[0.03, -0.02, 0.03, -0.02, -0.02, -0.02, 0.03, -0.02, -0.07, 0.08].forEach((v, i) => close(r.structural[i], v, 1e-9))
    ;[-0.12, -0.02, 0.03, 0.13, -0.02, -0.02, -0.12, 0.13, 0.08, -0.07].forEach((v, i) => close(r.manual[i], v, 1e-9))
    close(r.ssrStructural, 0.016, 1e-9)
    close(r.ssrManual, 0.076, 1e-9)
    close(r.seStructural, 0.0283, 5e-5)
    close(r.seManual, 0.0616, 5e-5)
  })
  it('duplicate offsets', () => {
    const o = spreadOffsets(['0|12', '0|12', '0|12', '1|13'], 0.06)
    close(o[0], -0.06, 1e-12)
    close(o[1], 0, 1e-12)
    close(o[2], 0.06, 1e-12)
    expect(o[3]).toBe(0)
    close(spreadOffsets(['a', 'a'], 0.06)[0], -0.03, 1e-12)
  })
})

describe('UC19 ch12 f12-3', () => {
  it('shortcut ratio values and the asymptote', () => {
    close(shortcutRatio(-0.5, 0.5) as number, 2, 1e-12)
    close(shortcutRatio(0.5, 0.5) as number, 0.6667, 5e-5)
    close(shortcutRatio(0.9, 0.5) as number, 0.5263, 5e-5)
    close(shortcutRatio(0.3, 0) as number, 1, 1e-12)
    close(shortcutRatio(-0.25, 1) as number, 2, 1e-12)
    close(shortcutRatio(0.2, 1) as number, 0.7143, 5e-5)
    close(shortcutRatio(0.5, 1) as number, 0.5, 1e-12)
    close(shortcutRatio(0.9, 1) as number, 0.3571, 5e-5)
    close(shortcutRatio(-0.7, 1) as number, -2.5, 1e-12)
    close(shortcutRatio(-0.9, 1) as number, -1.25, 1e-12)
    expect(shortcutRatio(-0.5, 1)).toBeNull()
  })
})

describe('UC19 ch12 i12-1', () => {
  it('default exact readouts', () => {
    const e = labExact(I121_DEFAULT)
    close(e.plimOls, 0.1955, 5e-5)
    close(e.plim2sls, 0.1, 1e-12)
    close(e.plimShortcut as number, 0.05, 1e-12)
    close(e.plimNaiveIv as number, 0.2, 1e-12)
    close(e.asymptoticSe as number, 0.0292, 5e-5)
    close(e.plimManualSe as number, 0.0386, 5e-5)
    close(e.manualRatio, 1.3229, 5e-5)
    close(e.mu2, 46.875, 5e-4)
    expect(firstStageVerdict(e.mu2)).toBe('strong')
    expect(firstStageVerdict(15)).toBe('moderate')
    expect(firstStageVerdict(9.9)).toBe('weak')
  })
  it('edge cases', () => {
    const none = labExact({ ...I121_DEFAULT, piZ: 0 })
    expect(none.asymptoticSe).toBeNull()
    const zero = labExact({ ...I121_DEFAULT, piZ: 0.5, piX: -1, r: 0.5 })
    expect(zero.zeroSimpleSlope).toBe(true)
    expect(zero.plimShortcut).toBeNull()
    expect(zero.plimNaiveIv).toBeNull()
    expect(coveragePct(40, 99)).toBeNull()
    close(coveragePct(95, 100) as number, 95, 1e-12)
  })
  it('simulation matches theory (centres, coverage of the correct and the manual SE)', () => {
    const p = { ...I121_DEFAULT, n: 1000, R: 300 }
    const s = simulateLab(p, 1201)
    const e = labExact(p)
    const m = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length
    expect(s.tsls.length + s.dropped).toBe(300)
    close(m(s.tsls), 0.1, 0.01)
    close(m(s.ols), e.plimOls, 0.01)
    close(m(s.shortcut), 0.05, 0.01)
    close(m(s.naive), 0.2, 0.03)
    close(m(s.seCorrect), e.asymptoticSe as number, 0.004)
    close(m(s.seManual), e.plimManualSe as number, 0.006)
    expect(s.coverCorrect / s.tsls.length).toBeGreaterThan(0.9)
    // the manual SE is 1.32 times too large at these defaults, so its interval over-covers (about 99 %)
    expect(s.coverManual / s.tsls.length).toBeGreaterThan(0.97)
    expect(s.coverManual).toBeGreaterThan(s.coverCorrect)
    expect(simulateLab(p, 1201).tsls).toEqual(s.tsls)
  })
  it('uncorrelated covariate puts the shortcut on the truth', () => {
    const s = simulateLab({ ...I121_DEFAULT, r: 0, R: 200 }, 3)
    const m = (v: number[]) => v.reduce((a, b) => a + b, 0) / v.length
    close(m(s.shortcut), 0.1, 0.01)
  })
})

describe('UC19 ch12 f12-5', () => {
  it('quadratic-form minima and closest points', () => {
    const a = lineTest(F125.theta, F125.V)
    close(a.t, -1.3774, 5e-5)
    close(a.min, 5.3066, 5e-5)
    const b = lineTest(F125.theta, F125.V0)
    close(b.t, -1.52, 5e-5)
    close(b.min, 2.25, 5e-5)
  })
  it('ellipse points satisfy the quadratic form (and the closest-point values straddle the 95 % chi-square)', () => {
    const pts = f125Ellipse(F125.V)
    const det = 0.16 * 0.09 - 0.072 ** 2
    for (const [x, y] of pts) {
      const dx = x + 2
      const dy = y + 1.25
      close((0.09 * dx * dx - 2 * 0.072 * dx * dy + 0.16 * dy * dy) / det, 3.8415, 1e-9)
    }
    expect(lineTest(F125.theta, F125.V).min).toBeGreaterThan(3.8415)
    expect(lineTest(F125.theta, F125.V0).min).toBeLessThan(3.8415)
  })
})
