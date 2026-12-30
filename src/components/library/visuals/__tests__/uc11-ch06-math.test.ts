import { describe, expect, it } from 'vitest'
import {
  F62,
  F64,
  F65_D2,
  I62_X,
  I62_Y,
  SERIES,
  ar1Reference,
  changeTest,
  f24Pdf,
  f24Upper,
  f61Projection,
  fUpper,
  fitBasis,
  fitLine,
  lstsq,
  ridgeFactor,
  seriesMean,
  seriesTss,
  t4Pdf,
  tPdf,
  tTwoSidedP,
} from '../uc11/math-ch06'

describe('UC11 ch6 — f6-1 projection', () => {
  const r = f61Projection()
  it('numbers of Section 6.4', () => {
    expect(r.beta[0]).toBeCloseTo(0.5, 12)
    expect(r.beta[1]).toBeCloseTo(1.5, 12)
    r.yhat.forEach((v, i) => expect(v).toBeCloseTo([0.5, 2, 3.5][i], 12))
    r.eps.forEach((v, i) => expect(v).toBeCloseTo([0.5, -1, 0.5][i], 12))
    expect(r.dotX1).toBeCloseTo(0, 12)
    expect(r.dotX2).toBeCloseTo(0, 12)
    expect(r.yy).toBeCloseTo(18, 12)
    expect(r.yhatNorm2).toBeCloseTo(16.5, 12)
    expect(r.epsNorm2).toBeCloseTo(1.5, 12)
  })
})

describe('UC11 ch6 — f6-2 t test', () => {
  it('statistic, P-value, critical value', () => {
    expect(F62.tObs).toBeCloseTo(3.2418, 4)
    expect(tTwoSidedP(F62.tObs, 4)).toBeCloseTo(0.0316, 4)
    expect(tTwoSidedP(2.7764, 4)).toBeCloseTo(0.05, 4)
  })
  it('closed form of the t4 density', () => {
    for (const t of [-5, -1, 0, 2.5]) expect(t4Pdf(t)).toBeCloseTo(tPdf(t, 4), 12)
  })
})

describe('UC11 ch6 — f6-3 F(2, 4)', () => {
  it('tails', () => {
    expect(f24Upper(6.9443)).toBeCloseTo(0.05, 4)
    expect(f24Upper(4.2678)).toBeCloseTo(0.1018, 4)
    expect(f24Upper(14.449)).toBeCloseTo(0.0148, 4)
    expect(fUpper(14.449, 2, 4)).toBeCloseTo(f24Upper(14.449), 10)
    expect(f24Pdf(0)).toBe(1)
    expect(f24Pdf(-1)).toBe(0)
  })
})

describe('UC11 ch6 — i6-2 model change', () => {
  it('defaults (Worked example 6.6)', () => {
    const r = changeTest(I62_X, I62_Y, 4)
    expect(r.A.a).toBeCloseTo(-0.5, 4)
    expect(r.A.b).toBeCloseTo(1, 4)
    expect(r.A.rss).toBeCloseTo(1, 4)
    expect(r.B.a).toBeCloseTo(0.5769, 4)
    expect(r.B.b).toBeCloseTo(1.6154, 4)
    expect(r.B.rss).toBeCloseTo(0.0769, 4)
    expect(r.pooled.a).toBeCloseTo(0.0714, 4)
    expect(r.pooled.b).toBeCloseTo(1.4286, 4)
    expect(r.rss0).toBeCloseTo(8.8571, 4)
    expect(r.F).toBeCloseTo(14.449, 3)
    expect(r.p).toBeCloseTo(0.0148, 4)
    expect(r.reject).toBe(true)
    expect(r.dIntercept).toBeCloseTo(1.0769, 4)
    expect(r.dSlope).toBeCloseTo(0.6154, 4)
  })
  it('edge cases', () => {
    const x = [1, 1, 1, 1, 0, 1, 2, 3]
    expect(changeTest(x, I62_Y, 4).state).toBe('notIdentifiable')
    expect(changeTest(x, I62_Y, 4).badPeriod).toBe('A')
    const line = [0, 1, 2, 3, 4, 5, 6, 7]
    expect(changeTest(line, line.map((v) => 2 * v + 1), 4).state).toBe('allOnOneLine')
    const twoLines = [0, 1, 2, 3, 0, 1, 2, 3]
    const ys = [0, 1, 2, 3, 5, 5, 5, 5]
    const exact = changeTest(twoLines, ys, 4)
    expect(exact.state).toBe('exactFit')
    expect(exact.F).toBe(Infinity)
    expect(exact.p).toBe(0)
    expect(changeTest(I62_X, I62_Y, 2).twoPointPeriod).toBe(true)
    expect(changeTest(I62_X, I62_Y, 2).A.rss).toBeCloseTo(0, 12)
    expect(changeTest(I62_X, I62_Y, 6).twoPointPeriod).toBe(true)
  })
  it('fitLine on identical x reports not ok', () => {
    expect(fitLine([2, 2], [1, 3]).ok).toBe(false)
  })
})

describe('UC11 ch6 — f6-4 GE lines', () => {
  it('values at x = 0.04 and crossing', () => {
    const at = (l: { alpha: number; beta: number }, x: number) => l.alpha + l.beta * x
    expect(at(F64.pooled, 0.04)).toBeCloseTo(0.04278, 5)
    expect(at(F64.A, 0.04)).toBeCloseTo(0.02807, 5)
    expect(at(F64.B, 0.04)).toBeCloseTo(0.04557, 5)
    expect(F64.cross).toBeCloseTo(-0.009451, 6)
    expect(F64.B.alpha).toBeCloseTo(0.0004618, 7)
    expect(F64.B.beta).toBeCloseTo(1.1276532, 7)
  })
})

describe('UC11 ch6 — i6-1 polynomial or Fourier', () => {
  it('series summary', () => {
    expect(Math.min(...SERIES)).toBeCloseTo(1.9067, 4)
    expect(Math.max(...SERIES)).toBeCloseTo(3.0652, 4)
    expect(seriesMean()).toBeCloseTo(2.602, 4)
    expect(seriesTss()).toBeCloseTo(11.78197, 5)
  })
  it('polynomial d = 3', () => {
    const f = fitBasis('polynomial', 3)
    expect(f.p).toBe(4)
    expect(f.rss).toBeCloseTo(1.19117, 5)
    expect(f.r2).toBeCloseTo(0.8989, 4)
    expect(f.adjR2).toBeCloseTo(0.89511, 5)
    expect(f.sigma).toBeCloseTo(0.12202, 5)
    expect(f.F!).toBeCloseTo(164.91, 2)
    expect(f.pValue!).toBeLessThan(1e-4)
  })
  it('polynomial d = 7 and 8', () => {
    const f7 = fitBasis('polynomial', 7)
    expect(f7.rss).toBeCloseTo(0.24206, 5)
    expect(f7.F!).toBeCloseTo(0.112, 3)
    expect(f7.pValue!).toBeCloseTo(0.739, 3)
    expect(fitBasis('polynomial', 8).r2).toBeCloseTo(0.9816, 4)
    expect(fitBasis('polynomial', 8).unstable).toBe(false)
  })
  it('Fourier K = 2 and orthogonality', () => {
    const f = fitBasis('fourier', 2)
    expect(f.p).toBe(5)
    expect(f.rss).toBeCloseTo(0.37962, 5)
    expect(f.r2).toBeCloseTo(0.96778, 5)
    expect(f.adjR2).toBeCloseTo(0.96615, 5)
    expect(f.sigma).toBeCloseTo(0.06932, 5)
    expect(f.F!).toBeCloseTo(113.68, 2)
    const want = [2.602, 0.0041, 0.4954, 0.1541, 0.0476]
    want.forEach((v, i) => expect(f.beta[i]).toBeCloseTo(v, 4))
    // adding frequencies leaves the earlier coefficients unchanged
    const f4 = fitBasis('fourier', 4)
    f.beta.forEach((v, i) => expect(f4.beta[i]).toBeCloseTo(v, 9))
    expect(fitBasis('fourier', 3).F!).toBeCloseTo(4.89, 2)
    expect(fitBasis('fourier', 3).pValue!).toBeCloseTo(0.01, 3)
    expect(fitBasis('fourier', 4).F!).toBeCloseTo(2.898, 3)
    expect(fitBasis('fourier', 4).pValue!).toBeCloseTo(0.0613, 4)
  })
  it('constant-only model', () => {
    for (const b of ['polynomial', 'fourier'] as const) {
      const f = fitBasis(b, 0)
      expect(f.r2).toBeCloseTo(0, 12)
      expect(f.F).toBeNull()
      expect(f.p).toBe(1)
    }
  })
  it('AR(1) reference', () => {
    const a = ar1Reference()
    expect(a.slope).toBeCloseTo(0.9659, 4)
    expect(a.r2).toBeCloseTo(0.942, 4)
  })
  it('lstsq solves an exact system', () => {
    const r = lstsq([[1, 0], [1, 1], [1, 2]], [1, 3, 5])
    expect(r.beta[0]).toBeCloseTo(1, 12)
    expect(r.beta[1]).toBeCloseTo(2, 12)
    expect(r.rss).toBeCloseTo(0, 20)
  })
})

describe('UC11 ch6 — f6-5 ridge', () => {
  it('d² and reference factors', () => {
    const want = [2221.76, 159.462, 55.849, 6.928]
    F65_D2.forEach((v, i) => expect(v).toBeCloseTo(want[i], 2))
    const at6 = F65_D2.map((d) => ridgeFactor(d, 6.928))
    ;[0.9969, 0.9584, 0.8896, 0.5].forEach((v, i) => expect(at6[i]).toBeCloseTo(v, 3))
    const at55 = F65_D2.map((d) => ridgeFactor(d, 55.849))
    ;[0.9755, 0.7406, 0.5, 0.1104].forEach((v, i) => expect(at55[i]).toBeCloseTo(v, 3))
    F65_D2.forEach((d) => expect(ridgeFactor(d, d)).toBeCloseTo(0.5, 12))
  })
})
