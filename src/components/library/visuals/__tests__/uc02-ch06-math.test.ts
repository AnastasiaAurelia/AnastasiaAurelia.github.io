import { describe, expect, it } from 'vitest'
import {
  F61_BAND,
  F61_T1,
  F61_T2,
  F62_A,
  F62_B,
  F62_P,
  F62_Q,
  F63_AT_MEAN,
  F63_LIKELIHOOD,
  F63_MEAN,
  F63_PB,
  F63_PEAK,
  F63_POSTERIOR,
  F64_INTERVALS,
  bitCompute,
  bitPosterior,
  condArea61,
  condMean61,
  condPeak61,
  cond61,
  density64,
  densityPolyline,
  densityY64,
  dens63,
  formsTriangle,
  g64,
  g64Inverse,
  marginal61,
  meetProbability,
  numericConvolution,
  overlap,
  polyArea,
  posteriorText,
  slice61,
  stickPieces,
  sumDensity,
  trapezoid,
  triangleProbabilityGrid,
} from '../uc02/math-ch06'

describe('UC02 ch6 — f6-1 meeting problem', () => {
  it('band area 5/9, corners 2/9 each', () => {
    expect(meetProbability(1 / 3)).toBeCloseTo(5 / 9, 12)
    expect(polyArea(F61_BAND)).toBeCloseTo(5 / 9, 12)
    expect(polyArea(F61_T1)).toBeCloseTo(2 / 9, 12)
    expect(polyArea(F61_T2)).toBeCloseTo(2 / 9, 12)
    expect(meetProbability(0)).toBe(0)
    expect(meetProbability(2)).toBe(1)
  })
})

describe('UC02 ch6 — f6-2 broken stick', () => {
  it('two triangles of area 1/8, total 1/4; brute force agrees', () => {
    expect(polyArea(F62_A)).toBeCloseTo(1 / 8, 12)
    expect(polyArea(F62_B)).toBeCloseTo(1 / 8, 12)
    expect(triangleProbabilityGrid(400)).toBeCloseTo(0.25, 2)
  })
  it('sample points P (inside) and Q (outside)', () => {
    expect(stickPieces(...F62_P).map((v) => Number(v.toFixed(1)))).toEqual([0.3, 0.4, 0.3])
    expect(stickPieces(...F62_Q).map((v) => Number(v.toFixed(1)))).toEqual([0.2, 0.7, 0.1])
    expect(formsTriangle(...F62_P)).toBe(true)
    expect(formsTriangle(...F62_Q)).toBe(false)
    expect(formsTriangle(0.5, 0.5)).toBe(false) // degenerate vertex: pieces 1/2, 0, 1/2
  })
})

describe('UC02 ch6 — i6-1 conditional density as a rescaled slice', () => {
  it('defaults y0 = 0.6: 0.864, 0.400, 3.333, area 1.000', () => {
    expect(marginal61(0.6)).toBeCloseTo(0.864, 12)
    expect(condMean61(0.6)).toBeCloseTo(0.4, 12)
    expect(condPeak61(0.6)).toBeCloseTo(3.3333333, 6)
    expect(condArea61(0.6)).toBeCloseTo(1, 3)
  })
  it('y0 = 1: 4.000, 0.667, 2.000', () => {
    expect(marginal61(1)).toBe(4)
    expect(condMean61(1)).toBeCloseTo(2 / 3, 12)
    expect(condPeak61(1)).toBe(2)
  })
  it('slice and conditional have the same shape; slice area is f_Y', () => {
    for (const y0 of [0.05, 0.2, 0.6, 1]) {
      expect(trapezoid((x) => slice61(y0, x), 0, y0, 2000)).toBeCloseTo(marginal61(y0), 6)
      expect(condArea61(y0)).toBeCloseTo(1, 3)
      expect(slice61(y0, y0 / 2) / cond61(y0, y0 / 2)).toBeCloseTo(marginal61(y0), 9)
    }
    expect(condPeak61(0.05)).toBeCloseTo(40, 9)
  })
})

describe('UC02 ch6 — i6-2 inferring a bit', () => {
  it('defaults: A1 = 0.1760, A0 = 0.0648, posterior 0.7311, y* = 0, Pe = 0.1587 (Python: 0.176033, 0.064759, 0.731059, 0.158655)', () => {
    const r = bitCompute(0.5, 1, 0.5)
    expect(r.a1).toBeCloseTo(0.176033, 6)
    expect(r.a0).toBeCloseTo(0.064759, 6)
    expect(r.posterior).toBeCloseTo(0.731059, 6)
    expect(r.threshold).toBeCloseTo(0, 12)
    expect(r.pe).toBeCloseTo(0.158655, 6)
  })
  it('other parameters (Python reference)', () => {
    const a = bitCompute(0.3, 1.5, -1)
    expect(a.a1).toBeCloseTo(0.032802, 6)
    expect(a.a0).toBeCloseTo(0.186173, 6)
    expect(a.posterior).toBeCloseTo(0.149798, 6)
    expect(a.threshold).toBeCloseTo(0.95321, 5)
    expect(a.pe).toBeCloseTo(0.213771, 6)
    const b = bitCompute(0.9, 0.5, 2)
    expect(b.threshold).toBeCloseTo(-0.274653, 6)
    expect(b.pe).toBeCloseTo(0.0122, 4)
  })
  it('posterior equals A1/(A1 + A0), is 1/2 at the threshold, and never NaN', () => {
    const r = bitCompute(0.7, 0.8, 0.3)
    expect(r.posterior).toBeCloseTo(r.a1 / r.mixture, 12)
    expect(bitPosterior(0.7, 0.8, bitCompute(0.7, 0.8, 0).threshold)).toBeCloseTo(0.5, 12)
    for (const [p, s, y] of [[0.01, 0.2, 4], [0.99, 0.2, -4], [0.5, 0.2, -4], [0.5, 0.2, 4]] as const) {
      expect(Number.isFinite(bitPosterior(p, s, y))).toBe(true)
    }
  })
  it('extreme posteriors are worded, not rounded', () => {
    expect(posteriorText(0.99999)).toBe('> 0.9999')
    expect(posteriorText(0.00001)).toBe('< 0.0001')
    expect(posteriorText(0.7310586)).toBe('0.7311')
  })
})

describe('UC02 ch6 — f6-3 posterior for a reliability', () => {
  it('prior 1, P(B) = 1/6, posterior 30 q⁴(1 − q) with mode 0.8 and mean 5/7', () => {
    expect(trapezoid((q) => F63_LIKELIHOOD(q), 0, 1, 4001)).toBeCloseTo(F63_PB, 6)
    expect(trapezoid(F63_POSTERIOR, 0, 1, 4001)).toBeCloseTo(1, 6)
    expect(F63_POSTERIOR(0.8)).toBeCloseTo(1536 / 625, 12)
    expect(F63_PEAK).toBeCloseTo(2.4576, 4)
    expect(F63_POSTERIOR(5 / 7)).toBeCloseTo(F63_AT_MEAN, 12)
    expect(F63_AT_MEAN).toBeCloseTo(2.2312, 4)
    expect(trapezoid((q) => q * F63_POSTERIOR(q), 0, 1, 4001)).toBeCloseTo(F63_MEAN, 6)
    let best = 0
    for (let q = 0; q <= 1; q += 0.001) if (F63_POSTERIOR(q) > F63_POSTERIOR(best)) best = q
    expect(best).toBeCloseTo(0.8, 3)
  })
})

describe('UC02 ch6 — f6-4 derived density', () => {
  it('images of the two input intervals (Python: 0.006451, 0.021241, 0.5, 0.599182)', () => {
    const [i1, i2] = F64_INTERVALS
    expect(g64(i1[0])).toBeCloseTo(0.006451, 6)
    expect(g64(i1[1])).toBeCloseTo(0.021241, 6)
    expect(g64(i1[1]) - g64(i1[0])).toBeCloseTo(0.0148, 4)
    expect(g64(i2[0])).toBeCloseTo(0.5, 12)
    expect(g64(i2[1])).toBeCloseTo(0.599182, 6)
    expect(g64(i2[1]) - g64(i2[0])).toBeCloseTo(0.0992, 4)
  })
  it('marked points and equal areas of 0.05', () => {
    expect(density64(0.5)).toBeCloseTo(0.5, 12)
    expect(density64(0.25)).toBeCloseTo(1, 12)
    expect(g64(0.25)).toBeCloseTo(0.0908, 4)
    expect(densityY64(0.5)).toBeCloseTo(0.5, 9)
    expect(g64Inverse(g64(0.3))).toBeCloseTo(0.3, 9)
    for (const [a, b] of F64_INTERVALS) expect(trapezoid(densityY64, g64(a), g64(b), 4000)).toBeCloseTo(0.05, 4)
  })
})

describe('UC02 ch6 — i6-3 convolution', () => {
  it('reference values: U[0,1]+U[0,2] at 1.5 = 0.500; U[0,1]+Exp at 0.5 = 0.3935; Exp+Exp at 1 = 0.3679', () => {
    expect(sumDensity('u1', 'u2', 1.5)).toBeCloseTo(0.5, 12)
    expect(sumDensity('u1', 'exp', 0.5)).toBeCloseTo(0.3935, 4)
    expect(sumDensity('exp', 'exp', 1)).toBeCloseTo(0.3679, 4)
  })
  it('closed form matches the numerical trapezoid to 3 decimals for every pair and many w', () => {
    const ids = ['u1', 'u2', 'exp'] as const
    for (const dx of ids)
      for (const dy of ids)
        for (let w = -1; w <= 6.0001; w += 0.25) {
          const closed = sumDensity(dx, dy, w)
          expect(Math.abs(closed - numericConvolution(dx, dy, w))).toBeLessThan(0.0005)
          expect(Number.isFinite(closed)).toBe(true)
        }
  })
  it('symmetry in the two factors and continuity at the kinks', () => {
    for (const w of [0.3, 1, 1.7, 2.5]) {
      expect(sumDensity('u1', 'u2', w)).toBeCloseTo(sumDensity('u2', 'u1', w), 12)
      expect(sumDensity('u1', 'exp', w)).toBeCloseTo(sumDensity('exp', 'u1', w), 12)
    }
    expect(sumDensity('u1', 'u2', 1)).toBeCloseTo(0.5, 12)
    expect(sumDensity('u1', 'u2', 2)).toBeCloseTo(0.5, 12)
    expect(sumDensity('u1', 'u2', 3)).toBeCloseTo(0, 12)
    expect(sumDensity('u2', 'u2', 2)).toBeCloseTo(0.5, 12) // triangle peak 1/a
    expect(sumDensity('u1', 'exp', 1)).toBeCloseTo(1 - Math.exp(-1), 12)
  })
  it('each sum integrates to 1', () => {
    const ids = ['u1', 'u2', 'exp'] as const
    for (const dx of ids) for (const dy of ids) expect(trapezoid((w) => sumDensity(dx, dy, w), 0, 40, 40001)).toBeCloseTo(1, 4)
  })
  it('overlap interval, empty overlap, default [0.00, 1.00]', () => {
    expect(overlap('u1', 'u2', 1.5)).toEqual([0, 1])
    expect(overlap('u1', 'u2', -0.5)).toBeNull()
    expect(overlap('u1', 'u2', 3)).toBeNull()
    expect(overlap('exp', 'exp', 4)).toEqual([0, 4])
    expect(numericConvolution('u1', 'u2', -0.5)).toBe(0)
    expect(sumDensity('u1', 'u2', -0.5)).toBe(0)
  })
  it('densities and the explicit jump polyline', () => {
    expect(dens63('u2', 1)).toBe(0.5)
    expect(dens63('u1', 1)).toBe(1)
    expect(dens63('u1', 1.01)).toBe(0)
    expect(dens63('exp', -0.1)).toBe(0)
    const pts = densityPolyline((x) => dens63('u1', x), -1, 6, [0, 1])
    expect(pts.some(([x, y]) => x > -1e-6 && x < 1e-6 && y === 0)).toBe(true)
    expect(pts.every(([x, y]) => Number.isFinite(x) && Number.isFinite(y))).toBe(true)
  })
})
