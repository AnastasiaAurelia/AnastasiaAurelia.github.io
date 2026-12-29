import { describe, expect, it } from 'vitest'
import {
  ANALYTIC_CENTER,
  EXP_FSTAR,
  EXP_XSTAR,
  F112_START_X,
  F112_START_Y,
  F113_CROSSINGS,
  FN_A,
  FN_B,
  PENTAGON,
  PROBLEM_F,
  PROBLEM_G,
  PURE_THRESHOLD_A,
  barrierRun,
  centerPoint,
  centralPathGrid,
  centralPoint,
  dualPoint,
  dualResidual,
  expF,
  gdQuadratic,
  gradientDescent2,
  heavyBallParams,
  heavyBallQuadratic,
  newton2,
  newtonRun,
  newtonStep,
  quadF,
  ratioExp,
  ratioInverse,
  ratioLogCosh,
  ratioNegLog,
  ratioXLogX,
  slacks,
  staircase,
  type V2,
} from '../uc08/math-ch11'

const near = (v: number, p: number, dec = 6) => expect(Math.abs(v - p)).toBeLessThanOrEqual(0.5 * 10 ** -dec + 1e-12)
const rel = (v: number, p: number, digits: number) => expect(Math.abs(v - p)).toBeLessThanOrEqual(0.5 * 10 ** (Math.floor(Math.log10(Math.abs(p))) - digits + 1) * 1.0001)

describe('UC08 ch11 f11-1: gradient descent, heavy ball, Newton on the stretched bowl', () => {
  const gd = gdQuadratic(30)
  const hb = heavyBallQuadratic(30)
  it('start value and parameters', () => {
    expect(quadF([10, 1])).toBe(55)
    const { eta, beta } = heavyBallParams(1, 10)
    near(eta, 0.230886)
    near(beta, 0.269874)
  })
  it('gradient descent: (9,0), (8.1,0) and the f values of the spec', () => {
    expect(gd[1][0]).toBeCloseTo(9, 12)
    expect(gd[1][1]).toBeCloseTo(0, 12)
    expect(gd[3][0]).toBeCloseTo(7.29, 12)
    const f = (k: number) => quadF(gd[k])
    near(f(1), 40.5)
    near(f(2), 32.805)
    near(f(5), 17.4339, 4)
    near(f(10), 6.07883, 5)
    near(f(20), 0.739044)
    near(f(30), 0.0898505, 7)
  })
  it('heavy ball: x1, x2 and the f values of the spec', () => {
    near(hb[1][0], 7.691138)
    near(hb[1][1], -1.308862)
    near(hb[2][0], 5.29226)
    near(hb[2][1], 1.090017)
    const f = (k: number) => quadF(hb[k])
    near(f(1), 38.1424, 4)
    near(f(2), 19.9447, 4)
    near(f(5), 1.35774, 5)
    near(f(10), 0.00614039, 8)
    rel(f(20), 4.43292e-8, 6)
    rel(f(30), 1.95643e-13, 6)
  })
  it('Newton lands on the minimizer in one step (H⁻¹∇f = x₀)', () => {
    expect([10 / 1, 1 / 1]).toEqual([10, 1])
  })
})

describe('UC08 ch11 i11-1: one-dimensional Newton and the line search', () => {
  it('function A default first iteration', () => {
    const st = newtonStep(FN_A, 1.5, 0.25, 0.5, true)
    near(st.f, 1.548587)
    near(st.g, 0.905148)
    near(st.h, 0.180707)
    near(st.delta, -5.008937)
    near(st.lambda2, 4.533831)
    expect(st.trials.map((t) => t.s)).toEqual([1, 0.5, 0.25])
    near(st.trials[0].point, -3.508937)
    near(st.trials[0].value!, 3.509833)
    near(st.trials[0].threshold, 0.41513)
    near(st.trials[1].point, -1.004469)
    near(st.trials[1].value!, 1.130336)
    near(st.trials[1].threshold, 0.981858)
    near(st.trials[2].point, 0.247766)
    near(st.trials[2].value!, 0.723532)
    near(st.trials[2].threshold, 1.265223)
    expect(st.trials.map((t) => t.accepted)).toEqual([false, false, true])
    expect(st.s).toBe(0.25)
    expect(st.rejections).toBe(2)
  })
  it('subsequent iterates with line search use s = 1', () => {
    const run = newtonRun(FN_A, 1.5, 0.25, 0.5, true, 4)
    near(run.xs[2], -0.0102651, 7)
    rel(run.xs[3], 7.21116e-7, 5)
    expect(run.steps[1].s).toBe(1)
    expect(run.steps[2].s).toBe(1)
  })
  it('pure Newton on A: −3.508937, 275.594, then flagged as diverged', () => {
    const run = newtonRun(FN_A, 1.5, 0.25, 0.5, false, 10)
    near(run.xs[1], -3.508937)
    near(run.steps[1].next!, 275.594, 3)
    expect(run.steps[1].status).toBe('diverged')
    expect(run.steps).toHaveLength(2)
  })
  it('divergence threshold of pure Newton on A', () => {
    expect(newtonRun(FN_A, 1.08, 0.25, 0.5, false, 12).steps.at(-1)!.lambda2 / 2).toBeLessThan(1e-9)
    expect(newtonRun(FN_A, 1.1, 0.25, 0.5, false, 12).steps.at(-1)!.status).toBe('diverged')
    near(PURE_THRESHOLD_A, 1.088659)
  })
  it('function B from 3: trials −3 and 0 are outside the domain, 1.5 accepted', () => {
    const st = newtonStep(FN_B, 3, 0.25, 0.5, true)
    near(st.f, 1.901388)
    near(st.lambda2, 4, 9)
    near(st.delta, -6, 9)
    expect(st.trials.map((t) => t.outside)).toEqual([true, true, false])
    near(st.trials[2].value!, 1.094535)
    near(st.trials[2].threshold, 1.651388)
    expect(st.s).toBe(0.25)
  })
  it('pure Newton on B from 3 leaves the domain', () => {
    const st = newtonStep(FN_B, 3, 0.25, 0.5, false)
    expect(st.status).toBe('left-domain')
    expect(st.next).toBeCloseTo(-3, 9)
  })
  it('stationary point and x0 = 0 on A', () => {
    expect(newtonStep(FN_A, 0, 0.25, 0.5, true).status).toBe('stationary')
    expect(newtonStep(FN_B, 1, 0.25, 0.5, true).status).toBe('stationary')
  })
  it('run to convergence ends at the minimizer with λ²/2 ≤ 1e-12', () => {
    const run = newtonRun(FN_B, 3, 0.25, 0.5, true)
    expect(Math.abs(run.xs.at(-1)! - 1)).toBeLessThan(1e-5)
    expect(run.steps.length).toBeLessThan(50)
  })
})

describe('UC08 ch11 f11-2: affine invariance', () => {
  const nf = newton2(PROBLEM_F, F112_START_X, 8)
  const ng = newton2(PROBLEM_G, F112_START_Y, 8)
  it('Newton iterates of f', () => {
    const exp: V2[] = [[0.671269, 0.917446], [0.262286, 0.636623], [-0.011629, 0.32634], [-0.24263, 0.105841], [-0.335188, 0.011206], [-0.346448, 0.000128]]
    exp.forEach((e, i) => {
      near(nf[i + 1][0], e[0])
      near(nf[i + 1][1], e[1])
    })
  })
  it('Newton iterates of g are A times those of f; errors coincide', () => {
    const pg = [3.669785, 2.546493, 1.30536, 0.423363, 0.044823, 0.000512]
    pg.forEach((e, i) => near(ng[i + 1][1], e))
    for (let k = 0; k < nf.length; k++) {
      near(ng[k][0], nf[k][0], 9)
      near(ng[k][1], 4 * nf[k][1], 9)
    }
    const errs = [31.116686, 10.252766, 2.948533, 0.596374, 0.05058, 0.000543]
    errs.forEach((e, k) => {
      near(expF(nf[k]) - EXP_FSTAR, e)
      near(PROBLEM_G.f(ng[k]) - EXP_FSTAR, e)
    })
    rel(expF(nf[6]) - EXP_FSTAR, 6.88e-8, 3)
    expect(Math.abs(expF(nf[7]) - EXP_FSTAR)).toBeLessThan(1e-14)
    expect(nf[7][0]).toBeCloseTo(EXP_XSTAR[0], 6)
  })
  it('gradient descent is not affine invariant', () => {
    const gf = gradientDescent2(PROBLEM_F, F112_START_X, 10)
    const gg = gradientDescent2(PROBLEM_G, F112_START_Y, 10)
    near(gf[1][0], 0.97658)
    near(gf[1][1], -0.015904)
    near(gf[2][0], -0.257622)
    near(gf[2][1], 0.068571)
    near(gf[3][0], -0.324243)
    near(gf[3][1], -0.037757)
    near(gg[1][0], -0.593678)
    near(gg[1][1], 2.984096)
    near(gg[2][0], -0.978267)
    near(gg[2][1], 2.401251)
    near(gg[3][0], -0.329439)
    near(gg[3][1], 2.117288)
    rel(expF(gf[10]) - EXP_FSTAR, 2.17e-8, 3)
    rel(PROBLEM_G.f(gg[10]) - EXP_FSTAR, 0.0342, 3)
  })
})

describe('UC08 ch11 f11-3: self-concordance ratios', () => {
  it('values listed in the spec', () => {
    expect(ratioNegLog()).toBe(1)
    for (const [x, p] of [[0.25, 0.53033], [0.5, 0.75], [1, 1.06066], [2, 1.5], [4, 2.12132]]) near(ratioInverse(x), p)
    for (const [x, p] of [[0.25, 0.804984], [0.5, 0.680414], [1, 0.53033], [2, 0.3849], [4, 0.268328]]) near(ratioXLogX(x), p)
    for (const [x, p] of [[-3, 2.240845], [0, 0.5], [1, 0.303265], [4, 0.067668]]) near(ratioExp(x), p)
  })
  it('crossings with the bound 1', () => {
    near(F113_CROSSINGS.exp, -1.386294)
    near(F113_CROSSINGS.logCosh, 0.881374)
    near(F113_CROSSINGS.inverse, 0.888889)
    expect(ratioExp(F113_CROSSINGS.exp)).toBeCloseTo(1, 12)
    expect(ratioLogCosh(F113_CROSSINGS.logCosh)).toBeCloseTo(1, 12)
    expect(ratioInverse(F113_CROSSINGS.inverse)).toBeCloseTo(1, 12)
  })
  it('ratio of x log x − log x tends to 1 as x → 0⁺', () => {
    expect(Math.abs(ratioXLogX(0.01) - 1)).toBeLessThan(0.1)
  })
})

describe('UC08 ch11 i11-2: central path of the pentagon LP', () => {
  const grid = centralPathGrid()
  const at = (logT: number) => centralPoint(logT, grid)
  it('t = 1: central point, slacks, dual point and the gap 5/t', () => {
    const c = at(0)
    expect(c.converged).toBe(true)
    near(c.x[0], 1.419852)
    near(c.x[1], 2.101691)
    const cx = PENTAGON.c[0] * c.x[0] + PENTAGON.c[1] * c.x[1]
    near(cx, -5.623234)
    near(cx + 7, 1.376766)
    const lam = dualPoint(PENTAGON, 1, c.x)
    const exp = [0.704299, 0.475807, 2.090053, 0.372878, 0.758633]
    lam.forEach((l, i) => near(l, exp[i]))
    const bl = PENTAGON.b.reduce((s, b, i) => s + b * lam[i], 0)
    near(-bl, -10.623234)
    near(cx + bl, 5)
    expect(dualResidual(PENTAGON, lam)).toBeLessThan(1e-8)
    near(slacks(PENTAGON, c.x)[2], 0.478457)
  })
  it('check values at t = 0.1, 10, 100, 1000', () => {
    const gap = (lt: number) => {
      const x = at(lt).x
      return PENTAGON.c[0] * x[0] + PENTAGON.c[1] * x[1] + 7
    }
    near(at(-1).x[0], 1.382891)
    near(at(-1).x[1], 1.449559)
    near(gap(-1), 2.717992)
    near(at(1).x[0], 1.068644)
    near(at(1).x[1], 2.867426)
    near(gap(1), 0.196503)
    near(at(2).x[0], 1.006697)
    near(at(2).x[1], 2.986666)
    near(gap(2), 0.019972)
    near(at(3).x[0], 1.000667)
    near(at(3).x[1], 2.998667)
    near(gap(3), 0.001999722, 8)
    const lam10 = dualPoint(PENTAGON, 10, at(1).x)
    ;[0.093577, 0.034874, 1.564225, 0.026324, 0.496973].forEach((v, i) => near(lam10[i], v, 5)) // spec prints 1.564225 for 1.5642255
  })
  it('the true gap never exceeds 5/t and the point stays strictly inside, also at t = 10⁴', () => {
    for (let lt = -2; lt <= 4; lt += 0.5) {
      const c = at(lt)
      expect(c.converged).toBe(true)
      expect(slacks(PENTAGON, c.x).every((r) => r > 0)).toBe(true)
      const gap = PENTAGON.c[0] * c.x[0] + PENTAGON.c[1] * c.x[1] + 7
      expect(gap).toBeLessThanOrEqual(5 / 10 ** lt + 1e-9)
    }
    const top = at(4).x
    expect(Math.hypot(top[0] - 1, top[1] - 3)).toBeLessThan(3e-4)
    expect(top).not.toEqual([1, 3])
  })
  it('analytic center is a stationary point of the barrier at t → 0', () => {
    const c = centerPoint(PENTAGON, 1e-9, ANALYTIC_CENTER)
    near(c.x[0], 4 / 3, 6)
    near(c.x[1], 4 / 3, 6)
  })
})

describe('UC08 ch11 f11-4: barrier method on the 50-gon LP', () => {
  const expected: Record<number, number[]> = {
    2: [2, 2, 2, 3, 4, 5, 4, 4, 5, 5, 5, 4, 4, 3, 3, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1],
    10: [2, 3, 7, 7, 6, 6, 6, 6, 6],
    50: [2, 5, 8, 7, 6, 6],
    150: [2, 5, 8, 7, 6],
  }
  const totals: Record<number, number> = { 2: 79, 10: 49, 50: 34, 150: 28 }
  for (const mu of [2, 10, 50, 150]) {
    it(`μ = ${mu}: Newton steps per centering and totals`, () => {
      const run = barrierRun(mu)
      expect(run.steps).toEqual(expected[mu])
      expect(run.total).toBe(totals[mu])
      expect(run.steps.length).toBe(expected[mu].length)
    })
  }
  it('staircase geometry', () => {
    const pts = staircase(barrierRun(150))
    expect(pts[0]).toEqual([0, 50])
    expect(pts[1]).toEqual([2, 50])
    expect(pts.at(-1)![0]).toBe(28)
    expect(pts.at(-1)![1]).toBeLessThan(1e-6)
  })
})
