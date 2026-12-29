import { describe, expect, it } from 'vitest'
import { F133_XCOR } from '../uc08/data-ch13'
import {
  F132_EPS,
  F134_DATA,
  F134_KLNN,
  I131_DEFAULT,
  I132_C,
  LN11,
  card1,
  cardinalitySteps,
  envelope,
  f133Reconstructions,
  i131State,
  i132State,
  jumpCount,
  l2Smooth,
  rmsError,
  smallestGamma,
  softThreshold,
  surrogate,
  surrogateSlope,
  tangent,
  trueSignal,
  tvDenoise,
} from '../uc08/math-ch13'

describe('UC08 ch13 f13-1: convex envelope of cardinality', () => {
  it('|t|/R equals card at 0 and at ±R, halves when R doubles, is NaN outside the box', () => {
    expect(envelope(0, 1)).toBe(0)
    expect(envelope(1, 1)).toBe(1)
    expect(envelope(-2, 2)).toBe(1)
    expect(envelope(0.5, 1)).toBe(0.5)
    expect(envelope(0.5, 2)).toBe(0.25)
    expect(envelope(1.5, 1)).toBeNaN()
    expect(card1(0)).toBe(0)
    expect(card1(-0.001)).toBe(1)
  })
  it('never exceeds cardinality on the box', () => {
    for (const R of [0.5, 1, 2, 7]) for (let i = -100; i <= 100; i++) {
      const t = (R * i) / 100
      expect(envelope(t, R)).toBeLessThanOrEqual(card1(t) + 1e-12)
    }
  })
})

describe('UC08 ch13 f13-2: tangent of the log surrogate', () => {
  it('matches the spec numbers', () => {
    expect(LN11).toBeCloseTo(2.3979, 4)
    expect(surrogate(0)).toBe(0)
    expect(surrogate(1)).toBeCloseTo(1, 12)
    expect(surrogateSlope(1)).toBeCloseTo(0.37911, 4)
    expect(surrogate(0.1)).toBeCloseTo(0.28907, 4)
    expect(surrogateSlope(0.1)).toBeCloseTo(2.0852, 3)
    expect(tangent(1, 1)).toBeCloseTo(1, 12)
  })
  it('the tangent lies above the concave surrogate everywhere, touching at z_k', () => {
    for (const zk of [0.1, 1]) for (let i = 0; i <= 300; i++) {
      const z = i / 100
      expect(tangent(zk, z)).toBeGreaterThanOrEqual(surrogate(z) - 1e-12)
    }
    expect(F132_EPS).toBe(0.1)
  })
})

describe('UC08 ch13 f13-3: total variation versus ℓ2 smoothing', () => {
  const truth = trueSignal()
  it('data: n = 300 and the true signal has the stated plateaus', () => {
    expect(F133_XCOR).toHaveLength(300)
    expect([truth[0], truth[79], truth[80], truth[149], truth[150], truth[229], truth[230], truth[299]]).toEqual([1, 1, -0.5, -0.5, 1.5, 1.5, 0.2, 0.2])
    expect(jumpCount(truth)).toBe(3)
  })
  it('TV solution satisfies the optimality conditions (cumulative residual within ±γ, = −γ·sign at jumps)', () => {
    for (const g of [0.3, 3, 30]) {
      const x = tvDenoise(F133_XCOR, g)
      let S = 0
      for (let i = 0; i < x.length - 1; i++) {
        S += F133_XCOR[i] - x[i]
        expect(Math.abs(S)).toBeLessThanOrEqual(g + 1e-7)
        const d = x[i + 1] - x[i]
        if (Math.abs(d) > 1e-9) expect(S).toBeCloseTo(-g * Math.sign(d), 6)
      }
      S += F133_XCOR[x.length - 1] - x[x.length - 1]
      expect(Math.abs(S)).toBeLessThan(1e-7)
    }
  })
  it('TV on the worked n = 4 example: γ = 1 gives (0.7, 0.7, 2.3, 2.3)', () => {
    const x = tvDenoise([0, 0.4, 3, 2.6], 1)
    ;[0.7, 0.7, 2.3, 2.3].forEach((v, i) => expect(x[i]).toBeCloseTo(v, 9))
    const big = tvDenoise([0, 0.4, 3, 2.6], 3)
    big.forEach((v) => expect(v).toBeCloseTo(1.5, 9))
    expect(tvDenoise([0, 3], 1)).toEqual([1, 2].map((v) => expect.closeTo(v, 9)))
  })
  it('ℓ2 smoothing of the n = 4 example is (53, 106, 223, 248)/105', () => {
    const x = l2Smooth([0, 0.4, 3, 2.6], 1)
    ;[53, 106, 223, 248].forEach((v, i) => expect(x[i]).toBeCloseTo(v / 105, 12))
  })
  it('jump counts and RMS errors reproduce the Python reference (SciPy dual solve of the same problem)', () => {
    const r = f133Reconstructions()
    // Python: tv {0.3: (84, 0.147267), 3: (14, 0.080251), 30: (4, 0.628856)}, l2 {1: (294, 0.179883), 30: (284, 0.201524), 1000: (273, 0.493476)}
    const ref: [Record<string, { jumps: number; rms: number }>, string, number, number][] = [
      [r.tv, '0.3', 84, 0.147267],
      [r.tv, '3', 14, 0.080251],
      [r.tv, '30', 4, 0.628856],
      [r.l2, '1', 294, 0.179883],
      [r.l2, '30', 284, 0.201524],
      [r.l2, '1000', 273, 0.493476],
    ]
    for (const [set, key, jumps, rms] of ref) {
      expect(set[key].rms).toBeCloseTo(rms, 4)
      expect(Math.abs(set[key].jumps - jumps)).toBeLessThanOrEqual(2)
    }
    expect(rmsError(r.truth, r.truth)).toBe(0)
  })
  it('TV keeps few plateaus, ℓ2 never produces exact plateaus', () => {
    const r = f133Reconstructions()
    expect(r.tv['3'].jumps).toBeLessThan(30)
    expect(r.l2['1'].jumps).toBeGreaterThan(250)
    expect(r.tv['30'].overSmoothed).toBe(true)
    expect(r.tv['3'].overSmoothed).toBe(false)
  })
  it('γ = 0 returns the data', () => {
    expect(tvDenoise([1, 5, 2], 0)).toEqual([1, 5, 2])
  })
})

describe('UC08 ch13 f13-4: recovery table', () => {
  it('is the recorded table, with k ln n = 11.07', () => {
    expect(F134_DATA).toEqual([[6, 0], [8, 10], [10, 18], [12, 35], [14, 36], [18, 40], [24, 40]])
    expect(F134_KLNN).toBeCloseTo(11.07, 2)
  })
})

describe('UC08 ch13 i13-1: ℓ1 and ℓ2 minimisers on a line', () => {
  it('defaults a = (1, 2), b = 2', () => {
    const s = i131State(I131_DEFAULT.a1, I131_DEFAULT.a2, I131_DEFAULT.b)
    expect(s.kind).toBe('unique')
    expect(s.x1).toEqual([0, 1])
    expect(s.card1).toBe(1)
    expect(s.l1norm1).toBe(1)
    expect(s.x2![0]).toBeCloseTo(0.4, 12)
    expect(s.x2![1]).toBeCloseTo(0.8, 12)
    expect(s.card2).toBe(2)
    expect(s.l1norm2).toBeCloseTo(1.2, 12)
    expect(s.l2norm2).toBeCloseTo(0.894, 3)
    expect(s.outside).toBe(false)
  })
  it('worked example a = (2, 1, 4) analogue in the plane: the weight goes to the largest |a_j|', () => {
    const s = i131State(3, -1, 6)
    expect(s.x1).toEqual([2, 0])
    expect(s.x2![0]).toBeCloseTo(1.8, 12)
    expect(s.x2![1]).toBeCloseTo(-0.6, 12)
  })
  it('tie |a1| = |a2|: a segment with two sparse endpoints', () => {
    const s = i131State(1, -1, 2)
    expect(s.kind).toBe('tie')
    expect(s.x1).toEqual([2, 0])
    expect(s.x1b![0]).toBeCloseTo(0, 12)
    expect(s.x1b![1]).toBeCloseTo(-2, 12)
    expect(s.card1).toBe(1)
    expect(s.l1norm1).toBe(2)
  })
  it('edge cases: empty line, whole plane, b = 0', () => {
    expect(i131State(0, 0, 1).kind).toBe('empty')
    expect(i131State(0, 0, 0).kind).toBe('everything')
    const o = i131State(1, 2, 0)
    expect(o.kind).toBe('origin')
    expect(o.x1).toEqual([0, 0])
    expect(o.card1).toBe(0)
    expect(o.r).toBe(0)
  })
  it('small |a_j| puts a minimiser outside the window and says so', () => {
    expect(i131State(0.1, 0.2, 2).outside).toBe(true)
    expect(i131State(0, 1, 2).x1).toEqual([0, 2])
  })
  it('the ℓ1 minimiser has the smallest ℓ1 norm on the line (brute-force check)', () => {
    const [a1, a2, b] = [1.3, -0.7, 1.9]
    const s = i131State(a1, a2, b)
    let best = Infinity
    for (let i = -20000; i <= 20000; i++) {
      const x1 = i / 1000
      const x2 = (b - a1 * x1) / a2
      best = Math.min(best, Math.abs(x1) + Math.abs(x2))
    }
    expect(s.l1norm1).toBeLessThanOrEqual(best + 1e-3)
    expect(s.l1norm1).toBeCloseTo(best, 2)
  })
})

describe('UC08 ch13 i13-2: soft thresholding path', () => {
  it('default γ = 1: x̂ = (2, −0.5, 0, 1.2), J = 1.58 + 3.70, polished (3, −1.5, 0, 2.2)', () => {
    const s = i132State(1)
    ;[2, -0.5, 0, 1.2].forEach((v, i) => expect(s.xhat[i]).toBeCloseTo(v, 12))
    expect(s.card).toBe(3)
    expect(s.fit).toBeCloseTo(1.58, 12)
    expect(s.penalty).toBeCloseTo(3.7, 12)
    expect(s.J).toBeCloseTo(5.28, 12)
    expect(s.err).toBeCloseTo(3.16, 12)
    expect(s.polished).toEqual([3, -1.5, 0, 2.2])
    expect(s.errPolished).toBeCloseTo(0.16, 12)
  })
  it('γ = 0: x̂ = c, J = 0; γ ≥ 3: everything removed, polished error = ‖c‖² = 16.25', () => {
    const s0 = i132State(0)
    expect(s0.xhat).toEqual(I132_C)
    expect(s0.card).toBe(4)
    expect(s0.J).toBe(0)
    const s3 = i132State(3)
    expect(s3.card).toBe(0)
    expect(s3.polished).toEqual([0, 0, 0, 0])
    expect(s3.errPolished).toBeCloseTo(16.25, 12)
    expect(i132State(3.5).card).toBe(0)
  })
  it('smallest γ for k: 3, 2.2, 1.5, 0.4, 0', () => {
    expect([0, 1, 2, 3, 4].map((k) => smallestGamma(k))).toEqual([3, 2.2, 1.5, 0.4, 0])
    const s = i132State(smallestGamma(2))
    expect(s.xhat[0]).toBeCloseTo(1.5, 12)
    expect(s.xhat[1]).toBe(0)
    expect(s.xhat[3]).toBeCloseTo(0.7, 12)
    expect(s.polished).toEqual([3, 0, 0, 2.2])
    expect(s.onThreshold).toEqual([1])
  })
  it('card table of the worked example 13.3', () => {
    const cards = [0, 0.3, 0.5, 1, 1.5, 2.2, 2.5, 3, 3.5].map((g) => i132State(g).card)
    expect(cards).toEqual([4, 4, 3, 3, 2, 1, 1, 0, 0])
    expect(i132State(0.5).xhat.map((v) => Number(v.toFixed(12)))).toEqual([2.5, -1, 0, 1.7])
  })
  it('soft threshold is the minimiser of ½(x − c)² + γ|x| (grid check)', () => {
    for (const c of I132_C) for (const g of [0.2, 1, 2.5]) {
      let best = Infinity
      let arg = 0
      for (let i = -4000; i <= 4000; i++) {
        const x = i / 1000
        const v = 0.5 * (x - c) ** 2 + g * Math.abs(x)
        if (v < best - 1e-15) { best = v; arg = x }
      }
      expect(arg).toBeCloseTo(softThreshold(c, g), 2)
    }
  })
  it('cardinality steps are decreasing', () => {
    expect(cardinalitySteps().map((s) => s.card)).toEqual([3, 2, 1, 0])
    expect(cardinalitySteps().map((s) => s.gamma)).toEqual([0.4, 1.5, 2.2, 3])
  })
})
