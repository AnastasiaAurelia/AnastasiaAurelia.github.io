import { describe, expect, it } from 'vitest'
import {
  F151_LEVELS,
  F152_CORNERS,
  F152_EDGES,
  F152_PLANE_GAP,
  F152_SDP_OPTIMUM,
  F153_LAMBDA_STAR,
  F153_PSTAR,
  F153_TABLE,
  F154_BARS,
  F154_P_SDP,
  F154_P_STAR,
  F154_ROUNDED_BALL,
  F154_SAMPLES,
  F155_GREEDY_STAIRS,
  F155_P_SDP,
  F155_POLISHED,
  F155_RAW,
  F155_RAW_STAIRS,
  GW_ALPHA,
  GW_T_STAR,
  GW_THETA_STAR_DEG,
  I152_DEFAULT,
  bestSoFar,
  ccpPath,
  ccpStatus,
  ccpStep,
  detCorr,
  dualG,
  elliptopePoint,
  expectedProduct,
  f151Value,
  globalMinimiser,
  gwMinimum,
  gwRatio,
  gwRatioT,
  halfPlaneLevel,
  makeLineSource,
  objective,
  optimalValue,
  sepProb,
  separates,
  separatingArcs,
  sqNorm,
  stdErr,
  traceWX,
} from '../uc08/math-ch15'

const close = (a: number, b: number, tol: number) => expect(Math.abs(a - b)).toBeLessThanOrEqual(tol)

describe('UC08 ch15 f15-1: lifting the Boolean constraint', () => {
  it('objective 0.8x: level values −0.8 … 0.8 and p⋆ = −0.8 at x = −1', () => {
    expect(F151_LEVELS.map((x) => Number(f151Value(x).toFixed(10)))).toEqual([-0.8, -0.4, 0, 0.4, 0.8])
    expect(Math.min(f151Value(-1), f151Value(1))).toBeCloseTo(-0.8, 12)
  })
})

describe('UC08 ch15 f15-2: elliptope of 3 × 3 correlation matrices', () => {
  it('the parametrised boundary has determinant 0 and entries in [−1, 1]', () => {
    for (let i = 0; i <= 24; i++) for (let j = 0; j <= 24; j++) {
      const p = elliptopePoint((2 * Math.PI * i) / 24, (2 * Math.PI * j) / 24)
      close(detCorr(...p), 0, 1e-12)
      p.forEach((v) => expect(Math.abs(v)).toBeLessThanOrEqual(1 + 1e-12))
    }
  })
  it('the four corners are the rank-one matrices xxᵀ of sign vectors, with det 0 and objective values 6 / −2', () => {
    for (const c of F152_CORNERS) close(detCorr(...c.at), 0, 1e-12)
    expect(F152_CORNERS.map((c) => traceWX(c.at))).toEqual([6, -2, -2, -2])
    expect(F152_EDGES).toHaveLength(6)
    // corner = (x1x2, x1x3, x2x3) for the sign vectors (1,1,1), (1,1,−1), (1,−1,1), (−1,1,1)
    const signs = [[1, 1, 1], [1, 1, -1], [1, -1, 1], [-1, 1, 1]]
    const got = signs.map(([x1, x2, x3]) => [x1 * x2, x1 * x3, x2 * x3])
    expect(got.map((g) => g.join())).toEqual(F152_CORNERS.map((c) => c.at.join()).map((s) => s))
  })
  it('SDP optimum (−½, −½, −½) lies on the surface, Tr(WX) = −3 < −2, and 3/2 I − 1/2 11ᵀ has that shape', () => {
    close(detCorr(...F152_SDP_OPTIMUM), 0, 1e-12)
    expect(traceWX(F152_SDP_OPTIMUM)).toBe(-3)
    // reachable by the parametrisation: s = 2π/3, t = 4π/3
    const p = elliptopePoint((2 * Math.PI) / 3, (4 * Math.PI) / 3)
    p.forEach((v) => close(v, -0.5, 1e-12))
    close(F152_PLANE_GAP, 0.288675, 1e-6)
    // distance between the planes a + b + c = −1 and −3/2, measured along (1,1,1)/√3
    close((1.5 - 1) / Math.sqrt(3), F152_PLANE_GAP, 1e-12)
  })
  it('the face a + b + c = −1 holds the three best corners', () => {
    expect(F152_CORNERS.slice(1).every((c) => c.at[0] + c.at[1] + c.at[2] === -1)).toBe(true)
  })
})

describe('UC08 ch15 f15-3: dual function of the one-constraint QCQP', () => {
  it('tabulated values and the maximum −2 at λ = 3/2', () => {
    for (const [l, g] of F153_TABLE) close(dualG(l), g, 1e-6)
    expect(dualG(F153_LAMBDA_STAR)).toBe(F153_PSTAR)
    expect(dualG(1.25)).toBe(dualG(2))
    close(dualG(1.05), -6.05, 1e-12)
  })
  it('−∞ for λ ≤ 1, and g never exceeds p⋆ (weak duality, grid)', () => {
    expect(dualG(0)).toBe(-Infinity)
    expect(dualG(1)).toBe(-Infinity)
    for (let i = 1001; i <= 8000; i++) expect(dualG(i / 1000)).toBeLessThanOrEqual(F153_PSTAR + 1e-12)
  })
  it('g(λ) equals the minimum of the Lagrangian (grid over x)', () => {
    const lam = 1.25
    let best = Infinity
    for (let i = -400; i <= 400; i++) for (let j = -400; j <= 400; j += 4) {
      const x1 = i / 100
      const x2 = j / 100
      best = Math.min(best, x1 * x1 - x2 * x2 + x2 + lam * (x1 * x1 + x2 * x2 - 1))
    }
    close(best, dualG(lam), 1e-3)
  })
})

describe('UC08 ch15 i15-1: random hyperplanes and the arcsine law', () => {
  it('reference values from the spec', () => {
    close(sepProb(120), 0.666667, 1e-6)
    close(expectedProduct(120), -0.333333, 1e-6)
    close(gwRatio(120)!, 0.888889, 1e-6)
    close(Math.cos((120 * Math.PI) / 180), -0.5, 1e-12)
    close(sepProb(144), 0.8, 1e-12)
    close(gwRatio(144)!, 0.884458, 1e-6)
    close(Math.cos((144 * Math.PI) / 180), -0.809017, 1e-6)
    close(sepProb(90), 0.5, 1e-12)
    close(expectedProduct(90), 0, 1e-12)
    close(gwRatio(90)!, 1, 1e-12)
    close(sepProb(45), 0.25, 1e-12)
    close(expectedProduct(45), 0.5, 1e-12)
    close(gwRatio(45)!, 1.707107, 1e-6)
    close(sepProb(180), 1, 1e-12)
    close(expectedProduct(180), -1, 1e-12)
    close(gwRatio(180)!, 1, 1e-12)
  })
  it('E[x̂₁x̂₂] = (2/π) arcsin(cos θ)', () => {
    for (const d of [10, 45, 90, 120, 170]) close(expectedProduct(d), (2 / Math.PI) * Math.asin(Math.cos((d * Math.PI) / 180)), 1e-12)
  })
  it('θ = 0 has no ratio (0/0); the minimum is α = 0.878567 at θ⋆ = 133.56°, t⋆ = −0.689158', () => {
    expect(gwRatio(0)).toBeNull()
    expect(sepProb(0)).toBe(0)
    expect(expectedProduct(0)).toBe(1)
    const m = gwMinimum()
    close(m.ratio, GW_ALPHA, 1e-6)
    close(m.deg, GW_THETA_STAR_DEG, 5e-3)
    close(m.t, GW_T_STAR, 1e-6)
    close(gwRatioT(GW_T_STAR), GW_ALPHA, 1e-6)
    for (let d = 1; d <= 180; d++) expect(gwRatio(d)!).toBeGreaterThanOrEqual(GW_ALPHA - 1e-6)
  })
  it('ratio as a function of t agrees with the θ form', () => {
    for (const d of [30, 100, 133.56, 170]) close(gwRatioT(Math.cos((d * Math.PI) / 180)), gwRatio(d)!, 1e-12)
  })
  it('separating arcs have total length 2θ and match the sign test', () => {
    for (const d of [20, 90, 120, 180]) {
      const arcs = separatingArcs(d)
      const len = arcs.reduce((s, [a, b]) => s + (b - a), 0)
      close(len, 2 * ((d * Math.PI) / 180), 1e-12)
      for (let i = 0; i < 720; i++) {
        const psi = (i + 0.5) * ((2 * Math.PI) / 720)
        const inArc = arcs.some(([a, b]) => [0, 2 * Math.PI, -2 * Math.PI].some((s) => psi + s > a && psi + s < b))
        expect(separates(psi, d)).toBe(inArc)
      }
    }
    expect(separatingArcs(0)).toEqual([])
  })
  it('a normal with a zero inner product counts as non-separating (no crash)', () => {
    expect(separates(Math.PI / 2, 120)).toBe(false)
    expect(separates(0, 90)).toBe(false) // u·v2 = cos(0)·cos(90°) = 6e-17 > 0 and u·v1 = 1 → same sign
  })
  it('the seeded sampler reproduces θ/π within three standard errors and is deterministic', () => {
    const draw = makeLineSource(15)
    let s = 0
    const N = 20000
    for (let i = 0; i < N; i++) if (draw(120).sep) s++
    const p = 120 / 180
    expect(Math.abs(s / N - p)).toBeLessThan(3 * stdErr(p, N)!)
    const a = makeLineSource(15)
    const b = makeLineSource(15)
    for (let i = 0; i < 50; i++) expect(a(100).psi).toBe(b(100).psi)
    expect(stdErr(0.5, 0)).toBeNull()
    close(stdErr(0.5, 100)!, 0.05, 1e-12)
  })
})

describe('UC08 ch15 f15-4 and f15-5: recorded experiments', () => {
  it('f15-4: bar counts add up, ratios are objective values over p_sdp', () => {
    expect(F154_BARS.reduce((s, b) => s + b.count, 0)).toBe(F154_SAMPLES)
    close(F154_P_STAR / F154_P_SDP, 1.0622, 1e-4)
    close(F154_ROUNDED_BALL / F154_P_SDP, 1.1, 1e-4)
    close((F154_P_STAR - F154_P_SDP) / F154_P_STAR, 0.0586, 1e-3)
    expect(F154_BARS[0].count / F154_SAMPLES).toBeCloseTo(0.432, 12)
  })
  it('f15-5: histograms have 17 bins and 1000 samples; the optimum −296 sits in the bin [−300, −280)', () => {
    expect(F155_RAW).toHaveLength(17)
    expect(F155_POLISHED).toHaveLength(17)
    expect(F155_RAW.reduce((s, v) => s + v, 0)).toBe(1000)
    expect(F155_POLISHED.reduce((s, v) => s + v, 0)).toBe(1000)
    expect(Math.floor((-296 + 340) / 20)).toBe(2)
    expect(F155_P_SDP).toBeLessThan(-296)
  })
  it('f15-5: staircases reach the optimum at sample 18 (raw) and sample 5 (polished)', () => {
    expect([1, 2, 3, 9, 10, 17, 18, 1000].map((k) => bestSoFar(F155_RAW_STAIRS, k))).toEqual([-212, -276, -288, -288, -292, -292, -296, -296])
    expect([1, 3, 4, 5, 1000].map((k) => bestSoFar(F155_GREEDY_STAIRS, k))).toEqual([-288, -288, -292, -296, -296])
  })
})

describe('UC08 ch15 i15-2: the convex-concave procedure', () => {
  const { a, x0 } = I152_DEFAULT
  it('defaults: f(x0) = 1.04, x1 = (0.2, 1), f = 1; x2 = (0.388462, 0.942308), f = 0.923462; x3 = (0.552147, 0.854217), f = 0.853694', () => {
    const p = ccpPath(a, x0, 12)
    close(objective(p[0], a), 1.04, 1e-12)
    close(p[1][0], 0.2, 1e-12)
    close(p[1][1], 1, 1e-12)
    close(objective(p[1], a), 1, 1e-12)
    close(p[2][0], 0.388462, 1e-6)
    close(p[2][1], 0.942308, 1e-6)
    close(objective(p[2], a), 0.923462, 1e-6)
    close(sqNorm(p[2]), 1.038846, 1e-6)
    close(p[3][0], 0.552147, 1e-6)
    close(p[3][1], 0.854217, 1e-6)
    close(objective(p[3], a), 0.853694, 1e-6)
    close(objective(p[12], a), 0.645738, 1e-6)
  })
  it('f⋆ = (1 − ‖a‖)² = 0.64 with minimiser a/‖a‖ = (1, 0); the objective never increases and iterates stay feasible', () => {
    close(optimalValue(a), 0.64, 1e-12)
    expect(globalMinimiser(a)).toEqual([1, 0])
    const p = ccpPath(a, x0, 50)
    for (let k = 0; k < p.length; k++) {
      expect(sqNorm(p[k])).toBeGreaterThanOrEqual(1 - 1e-12)
      if (k > 0) expect(objective(p[k], a)).toBeLessThanOrEqual(objective(p[k - 1], a) + 1e-12)
    }
  })
  it('half-plane constraint: c_k = (1 + ‖x_k‖²)/2; the half-plane lies inside the feasible set (random points)', () => {
    const x: [number, number] = [0.6, 1.1]
    close(halfPlaneLevel(x), (1 + 0.36 + 1.21) / 2, 1e-12)
    let seed = 3
    const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648)
    for (let i = 0; i < 500; i++) {
      const y: [number, number] = [(rnd() - 0.5) * 8, (rnd() - 0.5) * 8]
      if (x[0] * y[0] + x[1] * y[1] >= halfPlaneLevel(x)) expect(sqNorm(y)).toBeGreaterThanOrEqual(1 - 1e-12)
    }
  })
  it('start (−1, 0.01): after 50 steps x = (0.999821, 0.019558), f = 0.640096; start (−1, 0) is stationary', () => {
    const p = ccpPath(a, [-1, 0.01], 50)
    const x = p[50]
    close(x[0], 0.999821, 1e-6)
    close(x[1], 0.019558, 1e-6)
    close(objective(x, a), 0.640096, 1e-6)
    expect(ccpStep([-1, 0], a)).toEqual([-1, 0])
    expect(ccpStatus(a, [-1, 0])).toBe('stationary')
  })
  it('status: infeasible start, converged, and target outside the disk', () => {
    expect(ccpStatus(a, [0.3, 0.3])).toBe('start-infeasible')
    expect(ccpStatus(a, [1, 0])).toBe('converged')
    const far: [number, number] = [1.5, 0]
    expect(optimalValue(far)).toBe(0)
    expect(globalMinimiser(far)).toEqual([1.5, 0])
    const p = ccpPath(far, [0, 1], 3)
    expect(p[p.length - 1]).toEqual([1.5, 0])
    expect(ccpStatus(far, [1.5, 0])).toBe('converged')
  })
  it('a = (0, 0): every circle point is optimal (f⋆ = 1) and there is no unique minimiser', () => {
    expect(optimalValue([0, 0])).toBe(1)
    expect(globalMinimiser([0, 0])).toBeNull()
  })
  it('x = 0 never divides by zero', () => {
    expect(ccpStep([0, 0], a)).toBeNull()
    expect(ccpPath(a, [0, 0], 5)).toEqual([[0, 0]])
  })
})
