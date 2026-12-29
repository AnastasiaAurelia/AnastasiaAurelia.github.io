import { describe, expect, it } from 'vitest'
import {
  F121_ALPHAS,
  F121_BETA0,
  F122_N3,
  F122_N10,
  F122_N50,
  F122_NEWTON,
  F123_POINTS,
  F123_GUARANTEE,
  F124_COSTS,
  F124_EXACT,
  F124_SKETCH,
  arrowSpies,
  cgPath2,
  conditionBound,
  conditionL,
  ellipsePoints,
  firstBelow,
  gdAnormError,
  gdExactPath,
  hessianOps,
  quadraticQ,
  scaledCg,
  sketchExpectedRatio,
} from '../uc08/math-ch12'

const near = (v: number, p: number, tol: number) => expect(Math.abs(v - p)).toBeLessThanOrEqual(tol)

describe('UC08 ch12 f12-1: CG against gradient descent', () => {
  it('CG reaches the minimizer in two steps with α = 2/11, 11/20, β₀ = 81/121', () => {
    const { path, alphas, betas } = cgPath2()
    near(path[1][0], 90 / 11, 1e-12)
    near(path[1][1], -9 / 11, 1e-12)
    near(path[2][0], 0, 1e-12)
    near(path[2][1], 0, 1e-12)
    near(alphas[0], F121_ALPHAS[0], 1e-14)
    near(alphas[1], F121_ALPHAS[1], 1e-14)
    near(betas[0], F121_BETA0, 1e-14)
  })
  it('exact line search path, same first step, A-norm error √110 (9/11)^k', () => {
    const gd = gdExactPath(6)
    const exp = [[8.1818, -0.8182], [6.6942, 0.6694], [5.4771, -0.5477], [4.4813, 0.4481], [3.6665, -0.3666], [2.9998, 0.3]]
    exp.forEach((e, i) => {
      near(gd[i + 1][0], e[0], 5e-5)
      near(gd[i + 1][1], e[1], 5e-5)
    })
    near(gd[1][0], cgPath2().path[1][0], 1e-12)
    near(Math.sqrt(110), 10.488, 5e-4)
    for (let k = 0; k <= 6; k++) near(Math.sqrt(gd[k][0] ** 2 + 10 * gd[k][1] ** 2), gdAnormError(k), 1e-9)
    near(gdAnormError(6), 3.146, 5e-4)
  })
  it('q(x₀) = 55 and the ellipse for level 55 passes through x₀', () => {
    expect(quadraticQ([10, 1])).toBe(55)
    const e = ellipsePoints(55)
    expect(e[0][0]).toBeCloseTo(Math.sqrt(110), 12)
    near(e[0][0] ** 2 + 10 * e[0][1] ** 2, 110, 1e-9)
  })
})

describe('UC08 ch12 i12-1: scaled tridiagonal CG / PCG', () => {
  it('default s = 1.5: CG 246, PCG 32, ratio 7.7, κ(L) = 20.894, bound 2.089e4', () => {
    const cg = scaledCg(1.5, false)
    const pcg = scaledCg(1.5, true)
    expect(cg.steps).toBe(246)
    expect(pcg.steps).toBe(32)
    near(cg.steps! / pcg.steps!, 7.7, 0.05)
    near(conditionL(), 20.894, 5e-4)
    near(conditionBound(1.5) / 1e4, 2.089, 5e-4)
  })
  it('sweep from the verification script', () => {
    const exp: Record<number, [number, number]> = { 0: [30, 30], 0.5: [65, 31], 1: [128, 31], 2: [441, 33] }
    // PCG counts are robust and must match exactly. Plain-CG counts at 1e-6 are round-off sensitive for large s
    // (the residual is non-monotone near the tolerance; NumPy/BLAS and JS differ by a few steps): ±6 allowed.
    for (const [s, [a, b]] of Object.entries(exp)) {
      expect(scaledCg(Number(s), true).steps).toBe(b)
      near(scaledCg(Number(s), false).steps!, a, s === '0' || s === '0.5' ? 0 : 6)
    }
  })
  it('at s = 0 the preconditioner is a multiple of the identity (PCG = CG, same history)', () => {
    const cg = scaledCg(0, false)
    const pcg = scaledCg(0, true)
    expect(pcg.history.length).toBe(cg.history.length)
    pcg.history.forEach((v, i) => near(v, cg.history[i], 1e-9))
  })
  it('history starts at 1, ends below 1e-6, and never contains NaN', () => {
    const r = scaledCg(2, false)
    expect(r.history[0]).toBe(1)
    expect(r.history.at(-1)!).toBeLessThanOrEqual(1e-6)
    expect(r.history.every(Number.isFinite)).toBe(true)
  })
  it('cap: a run that cannot finish reports null (more than 1000)', () => {
    expect(scaledCg(2, false, 100, 1e-6, 20).steps).toBeNull()
  })
})

describe('UC08 ch12 f12-2: truncated Newton series', () => {
  it('final cumulative CG steps 63 / 130 / 344 and iteration counts', () => {
    expect([F122_N3.total, F122_N10.total, F122_N50.total]).toEqual([63, 130, 344])
    expect(F122_N3.cum.at(-1)).toBe(63)
    expect(F122_N10.cum.at(-1)).toBe(130)
    expect(F122_N50.cum.at(-1)).toBe(344)
    expect([F122_NEWTON.grad.length, F122_N50.grad.length, F122_N10.grad.length, F122_N3.grad.length]).toEqual([14, 14, 14, 22])
    for (const s of [F122_NEWTON, F122_N50, F122_N10, F122_N3]) expect(s.cum.length).toBe(s.grad.length)
  })
  it('every run starts at ‖∇f‖ = 0.326 and ends below the tolerance 1e-9 (N = 3 at 7.18e-10)', () => {
    for (const s of [F122_NEWTON, F122_N50, F122_N10, F122_N3]) {
      expect(s.grad[0]).toBe(0.326)
      expect(s.grad.at(-1)!).toBeLessThan(1e-9)
    }
  })
})

describe('UC08 ch12 f12-3: Gaussian sketch', () => {
  it('theory curve values 2.02, 1.34, 1.14, 1.07 at m/d = 2, 4, 8, 16', () => {
    const exp = [2.02, 1.34, 1.14, 1.07]
    F123_POINTS.forEach((p, i) => near(sketchExpectedRatio(p.ratio)!, exp[i], 0.006))
    expect(F123_GUARANTEE).toBe(2.25)
  })
  it('worst case at m = 4d is below the guarantee; undefined below d + 2', () => {
    expect(F123_POINTS[1].max).toBeLessThan(F123_GUARANTEE)
    expect(sketchExpectedRatio(1)).toBeNull()
    expect(sketchExpectedRatio(1.5)).not.toBeNull()
  })
})

describe('UC08 ch12 f12-4: Newton sketch', () => {
  it('2 exact steps and 11 sketch steps reach 1e-6; operation counts 404 000 and 44 000', () => {
    expect(firstBelow(F124_EXACT, 1e-6)).toBe(2)
    expect(firstBelow(F124_SKETCH, 1e-6)).toBe(11)
    expect(hessianOps(F124_COSTS.exact.steps, F124_COSTS.exact.perStep)).toBe(404000)
    expect(hessianOps(F124_COSTS.sketch.steps, F124_COSTS.sketch.perStep)).toBe(44000)
    expect(2020 * 10 ** 2).toBe(202000)
    expect(40 * 10 ** 2).toBe(4000)
  })
})

describe('UC08 ch12 f12-5: arrow matrix fill-in', () => {
  const sp = arrowSpies()
  it('nnz(A) = 148, natural-order factor 1275, reversed-order factor 99', () => {
    expect(sp.A.nnz).toBe(148)
    expect(sp.natural.nnz).toBe(1275)
    expect(sp.reversed.nnz).toBe(99)
  })
  it('reversed factor: diagonal plus last row only', () => {
    for (const [i, j] of sp.reversed.cells) expect(i === j || i === 49).toBe(true)
  })
})
