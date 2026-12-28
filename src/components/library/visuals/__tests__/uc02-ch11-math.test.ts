import { describe, expect, it } from 'vitest'
import {
  bitCompute,
  clampReading,
  combineNormals,
  F111,
  f111Posterior,
  F113,
  F114_LINEAR_AT_ONE,
  F114_OVERALL,
  linearEstimate,
  linearMse,
  linearOvershootStart,
  linearRomeo,
  linearSlope,
  lmsEstimate,
  mapEstimate,
  modelValid,
  normalDensity,
  overallLinear,
  overallLms,
  parallelogram,
  posteriorPlus,
  priorVariance,
  romeoMse,
  scaledLikeMinus,
  scaledLikePlus,
  sliceAt,
} from '../uc02/math-ch11'

const r4 = (v: number) => Number(v.toFixed(4))

describe('UC02 ch11 — f11-1 coin posterior', () => {
  it('posterior check values', () => {
    expect([0.25, 0.5, 0.75, 0.9].map((q) => r4(f111Posterior(q)))).toEqual([0.2344, 1.25, 2.1094, 1.458])
    expect(r4(f111Posterior(2 / 3))).toBe(1.9753)
    expect(f111Posterior(0)).toBe(0)
    expect(f111Posterior(1)).toBe(0)
  })
  it('MAP, mean, sd and tail probability', () => {
    expect(F111.map).toBe(0.75)
    expect(F111.mean).toBeCloseTo(0.6667, 4)
    expect(F111.sd).toBeCloseTo(0.178, 3)
    expect(F111.mean - F111.sd).toBeCloseTo(0.488, 3)
    expect(F111.mean + F111.sd).toBeCloseTo(0.845, 3)
    // numeric integral of the posterior over (1/2, 1) = 13/16
    let s = 0
    const N = 20000
    for (let i = 0; i < N; i++) s += f111Posterior(0.5 + ((i + 0.5) / N) * 0.5) * (0.5 / N)
    expect(s).toBeCloseTo(13 / 16, 6)
    expect(F111.pAbove).toBe(13 / 16)
    // the maximum is at 0.75
    expect(f111Posterior(0.75)).toBeGreaterThan(f111Posterior(0.74))
    expect(f111Posterior(0.75)).toBeGreaterThan(f111Posterior(0.76))
  })
})

describe('UC02 ch11 — i11-1 bit in Laplace noise', () => {
  it('posterior at the defaults (p = 0.3, λ = 2)', () => {
    expect(r4(posteriorPlus(0.3, 2, -1.5))).toBe(0.0078)
    expect(r4(posteriorPlus(0.3, 2, -1))).toBe(0.0078)
    expect(r4(posteriorPlus(0.3, 2, 0))).toBe(0.3)
    expect(r4(posteriorPlus(0.3, 2, 0.5))).toBe(0.76)
    expect(r4(posteriorPlus(0.3, 2, 1))).toBe(0.959)
    expect(r4(posteriorPlus(0.3, 2, 3))).toBe(0.959)
    expect(r4(posteriorPlus(0.3, 2, 0.25))).toBe(0.5381)
  })
  it('threshold, error probabilities and decision at the defaults', () => {
    const r = bitCompute(0.3, 2, 0.25)
    expect(r.regime).toBe('normal')
    expect(r4(r.threshold!)).toBe(0.2118)
    expect(r4(posteriorPlus(0.3, 2, r.threshold!))).toBe(0.5)
    expect(r4(r.errMap)).toBe(0.062)
    expect(r4(r.errMid)).toBe(0.0677)
    expect(r.errNone).toBe(0.3)
    expect(r.decision).toBe('+1')
    expect(r.errMap).toBeLessThan(r.errMid)
  })
  it('scaled likelihoods cross at z* inside [−1, 1]', () => {
    const z = bitCompute(0.3, 2, 0).threshold!
    expect(scaledLikePlus(0.3, 2, z)).toBeCloseTo(scaledLikeMinus(0.3, 2, z), 12)
  })
  it('the MAP error equals a direct integral of min of the scaled likelihoods', () => {
    let s = 0
    const N = 200000
    for (let i = 0; i < N; i++) {
      const z = -12 + ((i + 0.5) / N) * 24
      s += Math.min(scaledLikePlus(0.3, 2, z), scaledLikeMinus(0.3, 2, z)) * (24 / N)
    }
    expect(s).toBeCloseTo(bitCompute(0.3, 2, 0).errMap, 5)
  })
  it('lopsided prior: data are ignored', () => {
    const lo = bitCompute(0.01, 2, 0)
    expect(lo.regime).toBe('alwaysMinus')
    expect(lo.threshold).toBeNull()
    expect(lo.errMap).toBe(0.01)
    const hi = bitCompute(0.99, 2, 0)
    expect(hi.regime).toBe('alwaysPlus')
    expect(hi.errMap).toBeCloseTo(0.01, 12)
    // boundary: ln((1 − p)/p) = 2λ exactly counts as "always −1"
    const p = 1 / (1 + Math.exp(4))
    expect(bitCompute(p, 2, 0).regime).toBe('alwaysMinus')
  })
  it('p = 0.5: z* = 0 and the error readouts coincide', () => {
    const r = bitCompute(0.5, 2, 0)
    expect(r.threshold).toBeCloseTo(0, 12)
    expect(r.errMap).toBeCloseTo(r.errMid, 12)
    expect(r.decision).toBe('tie')
  })
  it('never NaN over the slider ranges', () => {
    for (const p of [0.01, 0.3, 0.5, 0.99]) for (const l of [0.2, 2, 5]) for (const z of [-4, 0, 4]) for (const v of Object.values(bitCompute(p, l, z))) if (typeof v === 'number') expect(Number.isFinite(v)).toBe(true)
  })
})

describe('UC02 ch11 — f11-2 / i11-2 uniform unknown, uniform noise', () => {
  it('LMS curve corners (L = 8, a = 1)', () => {
    expect([-1, 1, 7, 9].map((x) => sliceAt(x, 8, 1).mid)).toEqual([0, 1, 7, 8])
    expect(sliceAt(0.5, 8, 1)).toMatchObject({ lo: 0, hi: 1.5, mid: 0.75 })
    expect(sliceAt(4, 8, 1).mse).toBeCloseTo(1 / 3, 14)
    expect(sliceAt(-1, 8, 1).mse).toBe(0)
    expect(sliceAt(9, 8, 1).mse).toBe(0)
    expect(sliceAt(0.5, 8, 1).mse).toBeCloseTo(0.1875, 14)
    expect(sliceAt(8, 8, 1).mse).toBeCloseTo(1 / 12, 14)
  })
  it('linear LMS line and its end points', () => {
    expect(linearSlope(8, 1)).toBeCloseTo(16 / 17, 14)
    expect(r4(linearEstimate(-1, 8, 1))).toBe(-0.7059)
    expect(r4(linearEstimate(9, 8, 1))).toBe(8.7059)
    expect(r4(linearEstimate(0.5, 8, 1))).toBe(0.7059)
  })
  it('conditional MSE of the linear estimator', () => {
    // spec check values (the x = 1 value is 0.364475…, which the spec prints truncated as 0.3644)
    const got = [-1, 1, 3, 0.5].map((x) => linearMse(x, 8, 1))
    const want = [0.4983, 0.3644, 0.3368, 0.1894]
    got.forEach((g, i) => expect(Math.abs(g - want[i])).toBeLessThan(1e-4))
    expect(r4(got[1])).toBe(0.3645)
  })
  it('overall MSEs match 7/24, 16/51 and the prior variance', () => {
    expect(overallLms(8, 1)).toBeCloseTo(7 / 24, 14)
    expect(overallLinear(8, 1)).toBeCloseTo(16 / 51, 14)
    expect(r4(priorVariance(8))).toBe(5.3333)
  })
  it('overall MSE equals the average of the conditional MSEs over the density of X', () => {
    for (const [L, a] of [[8, 1], [6, 2], [12, 0.5], [2, 1]] as const) {
      // density of X: (1/(2a L)) * length of the slice
      let lms = 0
      let lin = 0
      const N = 40000
      for (let i = 0; i < N; i++) {
        const x = -a + ((i + 0.5) / N) * (L + 2 * a)
        const s = sliceAt(x, L, a)
        const fx = (s.hi - s.lo) / (2 * a * L)
        lms += s.mse * fx * ((L + 2 * a) / N)
        lin += linearMse(x, L, a) * fx * ((L + 2 * a) / N)
      }
      expect(lms).toBeCloseTo(overallLms(L, a), 5)
      expect(lin).toBeCloseTo(overallLinear(L, a), 5)
    }
  })
  it('validity, clamping and the parallelogram', () => {
    expect(modelValid(8, 1)).toBe(true)
    expect(modelValid(2, 1)).toBe(true)
    expect(modelValid(2, 1.1)).toBe(false)
    expect(clampReading(10, 8, 1)).toEqual({ x: 9, moved: true })
    expect(clampReading(-3, 8, 1)).toEqual({ x: -1, moved: true })
    expect(clampReading(4, 8, 1)).toEqual({ x: 4, moved: false })
    expect(parallelogram(8, 1)).toEqual([[-1, 0], [1, 0], [9, 8], [7, 8]])
  })
})

describe('UC02 ch11 — f11-3 normal prior and two thermometers', () => {
  it('weights, posterior mean and variance', () => {
    const r = combineNormals([F113.prior, F113.t1, F113.t2])
    expect(r.weights).toEqual([0.25, 1, 0.25])
    expect(r.totalWeight).toBe(1.5)
    expect(r.mean).toBeCloseTo(21.6667, 4)
    expect(r.variance).toBeCloseTo(2 / 3, 14)
    expect(r4(r.sd)).toBe(0.8165)
    expect(r4(normalDensity(r.mean, r.mean, r.sd))).toBe(0.4886)
  })
  it('prior + thermometer 1 only', () => {
    const r = combineNormals([F113.prior, F113.t1])
    expect(r.mean).toBeCloseTo(22.4, 12)
    expect(r.variance).toBeCloseTo(0.8, 12)
    expect(r4(normalDensity(r.mean, r.mean, r.sd))).toBe(0.446)
  })
  it('peaks of the ingredient curves', () => {
    expect(r4(normalDensity(20, 20, 2))).toBe(0.1995)
    expect(r4(normalDensity(23, 23, 1))).toBe(0.3989)
    expect(r4(normalDensity(18, 18, 2))).toBe(0.1995)
  })
})

describe('UC02 ch11 — f11-4 Romeo and Juliet', () => {
  it('estimates and conditional MSEs (check table)', () => {
    const rows: [number, number, number, number, number, number][] = [
      [0.1, 0.3909, 0.3714, 0.1468, 0.0622, 0.0626],
      [0.4, 0.6548, 0.6286, 0.0945, 0.0296, 0.0303],
      [0.7, 0.8411, 0.8857, 0.0274, 0.0075, 0.0095],
      [0.9, 0.9491, 1.0571, 0.0032, 0.0008, 0.0125],
    ]
    for (const [x, lms, lin, mMap, mLms, mLin] of rows) {
      expect(r4(lmsEstimate(x))).toBe(lms)
      expect(r4(linearRomeo(x))).toBe(lin)
      expect(r4(romeoMse(mapEstimate(x), x))).toBe(mMap)
      expect(r4(romeoMse(lmsEstimate(x), x))).toBe(mLms)
      expect(r4(romeoMse(linearRomeo(x), x))).toBe(mLin)
    }
  })
  it('end values, limits and overall MSEs', () => {
    expect(lmsEstimate(0)).toBe(0)
    expect(lmsEstimate(1)).toBe(1)
    expect(lmsEstimate(0.999999)).toBeCloseTo(1, 5)
    expect(r4(linearRomeo(0))).toBe(0.2857)
    expect(r4(linearRomeo(1))).toBe(1.1429)
    expect(F114_OVERALL.map).toBeCloseTo(0.1111, 4)
    expect(F114_OVERALL.lms).toBeCloseTo(0.0457, 4)
    expect(F114_OVERALL.linear).toBeCloseTo(0.0476, 4)
    expect(F114_LINEAR_AT_ONE).toBeCloseTo(0.0204, 4)
    expect(romeoMse(linearRomeo(0.9999), 0.9999)).toBeCloseTo(F114_LINEAR_AT_ONE, 3)
  })
  it('LMS has the smallest conditional MSE everywhere', () => {
    for (let x = 0.02; x < 1; x += 0.01) {
      const m = romeoMse(lmsEstimate(x), x)
      expect(m).toBeLessThanOrEqual(romeoMse(mapEstimate(x), x) + 1e-12)
      expect(m).toBeLessThanOrEqual(romeoMse(linearRomeo(x), x) + 1e-12)
    }
  })
  it('overall MSEs equal the integral of conditional MSE against the density of X, f(x) = −ln x', () => {
    const N = 200000
    const acc = { map: 0, lms: 0, lin: 0 }
    for (let i = 0; i < N; i++) {
      const x = (i + 0.5) / N
      const fx = -Math.log(x)
      acc.map += romeoMse(mapEstimate(x), x) * fx / N
      acc.lms += romeoMse(lmsEstimate(x), x) * fx / N
      acc.lin += romeoMse(linearRomeo(x), x) * fx / N
    }
    expect(acc.map).toBeCloseTo(F114_OVERALL.map, 4)
    expect(acc.lms).toBeCloseTo(F114_OVERALL.lms, 4)
    expect(acc.lin).toBeCloseTo(F114_OVERALL.linear, 4)
  })
  it('the linear MSE exceeds the MAP MSE only near x = 1', () => {
    const s = linearOvershootStart()
    expect(s).toBeGreaterThan(0.7)
    expect(s).toBeLessThan(0.9)
    expect(romeoMse(linearRomeo(s + 0.01), s + 0.01)).toBeGreaterThan(romeoMse(mapEstimate(s + 0.01), s + 0.01))
    expect(romeoMse(linearRomeo(s - 0.01), s - 0.01)).toBeLessThan(romeoMse(mapEstimate(s - 0.01), s - 0.01))
  })
})
