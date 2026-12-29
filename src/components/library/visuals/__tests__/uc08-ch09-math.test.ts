import { describe, expect, it } from 'vitest'
import {
  F92_KINK,
  F92_PAIR,
  F95_OPT,
  SUBDIFF_INV_PIECES,
  SUBDIFF_PIECES,
  bestDampedFactor,
  bestFactor,
  bestStep,
  contractionLimit,
  cubicF92,
  dampedFactor,
  dampedRotation,
  gdIterate,
  gradFactor,
  gradStatus,
  gradStepFactor,
  monotonePair,
  norm2,
  phi95,
  ppIterate,
  proxFactor,
  proxGradRun,
  rotate,
  rotationResidualFactor,
  softThreshold,
  stabilityThreshold,
  status91,
  swapPairs,
  symlog,
  tiltedPieces,
} from '../uc08/math-ch09'

const d = (v: number, n = 4) => Number(v.toFixed(n))

describe('UC08 ch9 f9-1 / f9-3: subdifferential, inverse, resolvent', () => {
  it('the inverse is the coordinate swap of every pair', () => {
    expect(SUBDIFF_INV_PIECES[0]).toEqual([[-1, -3], [-1, 0]])
    expect(SUBDIFF_INV_PIECES[1]).toEqual([[-1, 0], [1, 0]])
    expect(SUBDIFF_INV_PIECES[2]).toEqual([[1, 0], [1, 3]])
    expect(swapPairs(SUBDIFF_PIECES[0])).toEqual(SUBDIFF_INV_PIECES[0])
    expect(swapPairs([[-2.7, -1]])).toEqual([[-1, -2.7]])
  })
  it('soft thresholding values of f9-3', () => {
    expect(softThreshold(-3)).toBe(-2)
    expect(softThreshold(-1)).toBe(0)
    expect(softThreshold(1)).toBe(0)
    expect(softThreshold(3)).toBe(2)
    expect(softThreshold(2.5)).toBe(1.5)
    expect(softThreshold(0.4)).toBe(0)
  })
  it('the tilted relation I + ∂|x| is clipped to z in [−2, 2]', () => {
    const p = tiltedPieces(1, 3)
    expect(p[0]).toEqual([[-2, -3], [0, -1]])
    expect(p[1]).toEqual([[0, -1], [0, 1]])
    expect(p[2]).toEqual([[0, 1], [2, 3]])
  })
  it('swapping the tilted graph gives the soft-thresholding graph', () => {
    for (const piece of tiltedPieces(1, 3)) for (const [z, y] of piece) expect(softThreshold(y)).toBeCloseTo(z, 12)
  })
  it('resolvent is nonexpansive (slopes 0 and 1)', () => {
    for (let i = 0; i < 50; i++) {
      const a = -3 + i * 0.13
      const b = a + 0.37
      expect(Math.abs(softThreshold(b) - softThreshold(a))).toBeLessThanOrEqual(Math.abs(b - a) + 1e-12)
    }
  })
})

describe('UC08 ch9 f9-2 monotonicity', () => {
  it('x³ − x decreases between ±1/√3 and the marked pair has product −0.75', () => {
    expect(d(F92_KINK)).toBe(0.5774)
    expect(F92_PAIR).toEqual([[-0.5, 0.375], [0.5, -0.375]])
    expect(monotonePair(F92_PAIR[0], F92_PAIR[1])).toBeCloseTo(-0.75, 12)
    expect(cubicF92(F92_KINK)).toBeCloseTo(cubicF92(-F92_KINK) * -1, 12)
  })
  it('the point (0, 0.5) can be added to the sign relation with output 0 at 0', () => {
    const rel: [number, number][] = [[-1, -1], [-0.3, -1], [0, 0], [0.3, 1], [1, 1]]
    for (const q of rel) expect(monotonePair([0, 0.5], q)).toBeGreaterThanOrEqual(0)
  })
  it('∂(|x| + x²/2) is monotone along its pieces', () => {
    const pts: [number, number][] = [[-2, -3], [-1, -2], [0, -1], [0, 0], [0, 1], [1, 2], [2, 3]]
    for (const a of pts) for (const b of pts) expect(monotonePair(a, b)).toBeGreaterThanOrEqual(0)
  })
})

describe('UC08 ch9 f9-4 Lipschitz constant of the gradient step (m = 1, L = 4)', () => {
  it('marked values', () => {
    expect(gradStepFactor(0.4, 1, 4)).toBeCloseTo(0.6, 12)
    expect(gradStepFactor(0.5, 1, 4)).toBeCloseTo(1, 12)
    expect(gradStepFactor(0.25, 1, 4)).toBeCloseTo(0.75, 12)
    expect(gradStepFactor(0.45, 1, 4)).toBeCloseTo(0.8, 12)
    expect(bestStep(1, 4)).toBeCloseTo(0.4, 12)
    expect(bestFactor(1, 4)).toBeCloseTo(0.6, 12)
    expect(contractionLimit(4)).toBe(0.5)
  })
  it('contracts exactly below 2/L and the minimum is at 2/(m+L)', () => {
    for (let a = 0.01; a < 0.5; a += 0.01) expect(gradStepFactor(a, 1, 4)).toBeLessThan(1)
    for (let a = 0.51; a < 0.7; a += 0.01) expect(gradStepFactor(a, 1, 4)).toBeGreaterThan(1)
    for (let a = 0.01; a < 0.7; a += 0.01) expect(gradStepFactor(a, 1, 4)).toBeGreaterThanOrEqual(0.6 - 1e-12)
  })
})

describe('UC08 ch9 i9-1 damped rotation', () => {
  it('default readouts', () => {
    expect(d(dampedFactor(90, 0.5))).toBe(0.7071)
    const xs = dampedRotation(90, 0.5, 20, [1, 0])
    expect(xs).toHaveLength(21)
    const dist = norm2(xs[20])
    expect(dist).toBeCloseTo(2 ** -10, 12)
    expect(Number(dist.toPrecision(3))).toBe(9.77e-4)
    const res = rotationResidualFactor(90) * dist
    expect(Number(res.toPrecision(3))).toBe(1.38e-3)
    expect(norm2([rotate(90, xs[20])[0] - xs[20][0], rotate(90, xs[20])[1] - xs[20][1]])).toBeCloseTo(res, 12)
    expect(d(bestDampedFactor(90))).toBe(0.7071)
  })
  it('θ = 1 keeps the distance, θ = 0 never moves, φ = 180 and θ = 1/2 lands on the origin', () => {
    expect(dampedFactor(90, 1)).toBeCloseTo(1, 12)
    expect(norm2(dampedRotation(90, 1, 30, [1, 0.5])[30])).toBeCloseTo(norm2([1, 0.5]), 10)
    expect(dampedRotation(90, 0, 5, [0.3, 0.2])[5]).toEqual([0.3, 0.2])
    expect(dampedFactor(180, 0.5)).toBe(0)
    expect(norm2(dampedRotation(180, 0.5, 1, [1, 0.5])[1])).toBeLessThan(1e-15)
    expect(dampedFactor(0, 0.3)).toBeCloseTo(1, 12)
  })
  it('the factor matches the iterates and θ = 1/2 is best', () => {
    const xs = dampedRotation(60, 0.3, 8, [1, 0])
    expect(norm2(xs[8])).toBeCloseTo(dampedFactor(60, 0.3) ** 8, 12)
    for (let t = 0; t <= 1; t += 0.05) expect(dampedFactor(60, t)).toBeGreaterThanOrEqual(bestDampedFactor(60) - 1e-12)
  })
  it('worded special cases in priority order', () => {
    expect(status91(90, 1, [1, 0])).toBe('plain')
    expect(status91(90, 0, [1, 0])).toBe('zero-theta')
    expect(status91(0, 0.5, [1, 0])).toBe('identity')
    expect(status91(180, 0.5, [1, 0])).toBe('instant')
    expect(status91(90, 0.5, [0, 0])).toBe('origin')
    expect(status91(90, 0.5, [1, 0])).toBeNull()
  })
})

describe('UC08 ch9 i9-2 gradient vs proximal point', () => {
  it('default readouts (a = 2, λ = 1.5, x⁰ = 1, K = 10)', () => {
    expect(gradFactor(1.5, 2)).toBe(-2)
    expect(proxFactor(1.5, 2)).toBe(0.25)
    expect(gdIterate(10, 1.5, 2, 1)).toBe(1024)
    expect(Number(ppIterate(10, 1.5, 2, 1).toPrecision(3))).toBe(9.54e-7)
    expect(stabilityThreshold(2)).toBe(1)
    expect(gradStatus(1.5, 2, 1)).toBe('diverges')
  })
  it('special cases', () => {
    expect(gradStatus(0.5, 2, 1)).toBe('one-step')
    expect(gradStatus(1, 2, 1)).toBe('oscillates-forever')
    expect(gradStatus(0.5, 2, 0)).toBe('minimizer-start')
    expect(gradStatus(0.25, 2, 1)).toBe('converges')
    expect(gdIterate(5, 0.5, 2, 1)).toBe(0)
  })
  it('the proximal factor is below 1 for every λ > 0', () => {
    for (const a of [0.1, 2, 10]) for (const l of [0.05, 1, 3]) expect(proxFactor(l, a)).toBeLessThan(1)
  })
  it('symmetric log scale is odd, zero at 0 and monotone', () => {
    expect(symlog(0)).toBe(0)
    expect(symlog(-3)).toBeCloseTo(-symlog(3), 12)
    expect(symlog(1)).toBeCloseTo(Math.log10(1e6 + 1), 12)
    expect(symlog(2)).toBeGreaterThan(symlog(1))
  })
})

describe('UC08 ch9 f9-5 proximal gradient', () => {
  const run = proxGradRun(3)
  it('iterates and forward points', () => {
    expect(run[0].x).toEqual([0, 0])
    expect(run[0].forward[0]).toBeCloseTo(1, 12)
    expect(run[0].forward[1]).toBeCloseTo(1 / 6, 12)
    expect(run[0].next[0]).toBeCloseTo(2 / 3, 12)
    expect(run[0].next[1]).toBe(0)
    expect(run[1].forward[0]).toBeCloseTo(11 / 9, 12)
    expect(run[1].forward[1]).toBeCloseTo(-1 / 18, 12)
    expect(run[1].next[0]).toBeCloseTo(8 / 9, 12)
    expect(run[2].forward[0]).toBeCloseTo(35 / 27, 12)
    expect(run[2].forward[1]).toBeCloseTo(-7 / 54, 12)
    expect(run[2].next[0]).toBeCloseTo(26 / 27, 12)
    expect(run[2].next[1]).toBe(0)
  })
  it('x₁^k = 1 − 3^−k and the objective values', () => {
    const long = proxGradRun(6)
    long.forEach((s, k) => expect(s.x[0]).toBeCloseTo(1 - 3 ** -k, 12))
    expect(phi95([0, 0])).toBe(0)
    expect(phi95(run[0].next)).toBeCloseTo(-8 / 9, 12)
    expect(phi95(run[1].next)).toBeCloseTo(-80 / 81, 12)
    expect(phi95(F95_OPT)).toBe(-1)
  })
  it('the optimum is a fixed point and no point of a grid does better', () => {
    expect(proxGradRun(1, F95_OPT)[0].next).toEqual([1, 0])
    for (let i = 0; i <= 40; i++) for (let j = 0; j <= 40; j++) expect(phi95([-0.3 + i * 0.05, -0.6 + j * 0.03])).toBeGreaterThanOrEqual(-1 - 1e-12)
  })
})
