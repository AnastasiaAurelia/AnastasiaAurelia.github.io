import { describe, expect, it } from 'vitest'
import { symEigen } from '../uc01/linalg'
import { eigenSym2 } from '../uc03/math-ch09'
import {
  F141_BOX,
  F143_LAMBDA,
  F143_MEAN,
  F143_V,
  F143_X,
  F144_LAMBDA,
  PHI_DEG,
  QUIZ,
  QUIZ_C,
  QUIZ_MEAN,
  QUIZ_S,
  QUIZ_V1,
  QUIZ_V1_DEG,
  QUIZ_V2,
  angleCurve,
  collisions,
  eigenvectorFor,
  f143Plane,
  f143Projection,
  f143Residual,
  f143Scores,
  f144Cumulative,
  f144K,
  i141Flag,
  mahalanobis2,
  project,
  projVariance,
  quizEllipse,
  sampleCov,
  simulateSpike,
  spikePrediction,
  stackLevels,
  symEigenvalues,
  unit,
  varianceCurve,
} from '../uc03/math-ch14'

const near = (a: number, b: number, d = 4) => expect(Math.abs(a - b)).toBeLessThan(0.5 * 10 ** -d)

describe('UC03 ch14 math — parity with the chapter checks', () => {
  it('f14-1 mean, covariance, eigenpairs, ellipses, Mahalanobis values', () => {
    expect(QUIZ.length).toBe(5)
    expect(QUIZ_MEAN).toEqual([10, 5])
    const S = sampleCov(QUIZ_C)
    near(S[0][0], 22, 12)
    near(S[0][1], 8, 12)
    near(S[1][1], 10, 12)
    expect(QUIZ_S[0][0]).toBe(22)
    const e = eigenSym2([[22, 8], [8, 10]])
    near(e.values[0], 26, 10)
    near(e.values[1], 6, 10)
    near(Math.abs(e.vectors[0][0]), QUIZ_V1[0], 10)
    near(QUIZ_V1[0], 0.8944)
    near(QUIZ_V1[1], 0.4472)
    near(QUIZ_V1_DEG, 26.565, 3)
    expect(QUIZ_V2[0] * QUIZ_V1[0] + QUIZ_V2[1] * QUIZ_V1[1]).toBeCloseTo(0, 12)
    const m = QUIZ.map(mahalanobis2)
    near(m[0], 400 / 156)
    near(m[1], 400 / 156)
    near(m[2], 520 / 156)
    near(m[3], 120 / 156)
    near(m[4], 120 / 156)
    expect(Math.max(...m)).toBeLessThan(4)
    // every point of the c = 2 ellipse has Mahalanobis value 4 and lies in the bounding box
    for (const p of quizEllipse(2)) {
      near(mahalanobis2(p), 4, 9)
      expect(p[0]).toBeGreaterThanOrEqual(F141_BOX.x[0] - 1e-9)
      expect(p[0]).toBeLessThanOrEqual(F141_BOX.x[1] + 1e-9)
      expect(p[1]).toBeGreaterThanOrEqual(F141_BOX.y[0] - 1e-9)
      expect(p[1]).toBeLessThanOrEqual(F141_BOX.y[1] + 1e-9)
    }
    near(F141_BOX.x[0], 0.62, 2)
    near(F141_BOX.x[1], 19.38, 2)
    near(F141_BOX.y[0], -1.32, 2)
    near(F141_BOX.y[1], 11.32, 2)
    near(Math.sqrt(26), 5.099, 3)
    near(2 * Math.sqrt(26), 10.198, 3)
    near(2 * Math.sqrt(6), 4.899, 3)
  })
  it('f14-2 projections onto e1, v1, v2', () => {
    expect(project([1, 0])).toEqual([5, -7, 2, 4, -4])
    expect(projVariance([1, 0])).toBe(22)
    const p1 = project(QUIZ_V1)
    ;[3 * Math.sqrt(5), -3 * Math.sqrt(5), 0, 2 * Math.sqrt(5), -2 * Math.sqrt(5)].forEach((v, i) => near(p1[i], v, 10))
    near(projVariance(QUIZ_V1), 26, 10)
    const p2 = project(QUIZ_V2)
    ;[Math.sqrt(5), Math.sqrt(5), -2 * Math.sqrt(5), 0, 0].forEach((v, i) => near(p2[i], v, 10))
    near(projVariance(QUIZ_V2), 6, 10)
    expect(stackLevels(p2)).toEqual([0, 1, 0, 0, 1])
    expect(stackLevels(p1)).toEqual([0, 0, 0, 0, 0])
  })
  it('i14-1 variance curve and check values', () => {
    near(PHI_DEG, 53.13, 2)
    const check = (theta: number, v: number) => {
      near(projVariance(unit(theta)), v, 9)
      near(varianceCurve(theta), v, 9)
    }
    check(0, 22)
    check(QUIZ_V1_DEG, 26)
    check(45, 24)
    check(90, 10)
    check(QUIZ_V1_DEG + 90, 6)
    const u0 = unit(0)
    const p0 = project(u0)
    near(p0[1], -7, 12)
    near((projVariance(u0) / 32) * 100, 68.75, 2)
    near(32 - projVariance(u0), 10, 12)
    const p = project(unit(QUIZ_V1_DEG))
    ;[6.708, -6.708, 0, 4.472, -4.472].forEach((v, i) => near(p[i], v, 3))
    const q = project(unit(QUIZ_V1_DEG + 90))
    ;[2.236, 2.236, -4.472, 0, 0].forEach((v, i) => near(q[i], v, 3))
    expect(collisions(q)).toEqual([[1, 2], [4, 5]])
    expect(collisions(p0)).toEqual([])
    // V(θ) + residual = 32 for every θ, and V is 180°-periodic
    for (const th of [0, 10, 33.3, 90, 150, 179.5]) {
      near(projVariance(unit(th)) + (32 - projVariance(unit(th))), 32, 12)
      near(varianceCurve(th), varianceCurve(th + 180), 9)
    }
    expect(i141Flag(26.6)).toBe('max')
    expect(i141Flag(116.5)).toBe('min')
    expect(i141Flag(180)).toBe('same')
    expect(i141Flag(60)).toBeNull()
  })
  it('f14-3 plane, projections, residuals and scores', () => {
    const proj = F143_X.map(f143Projection)
    const expected = [[11, 13, 8], [3, 9, 16], [5, 1, -4], [-3, -3, 4]]
    proj.forEach((p, i) => p.forEach((v, k) => near(v, expected[i][k], 10)))
    const signs = [3, -3, -3, 3]
    F143_X.forEach((x, i) => {
      const r = f143Residual(x)
      r.forEach((v, k) => near(v, signs[i] * F143_V[2][k], 10))
      near(Math.hypot(...r), 3, 10)
    })
    const sc = f143Scores()
    const exp = [[9, 6], [9, -6], [-9, 6], [-9, -6]]
    sc.forEach((s, i) => {
      near(s[0], exp[i][0], 10)
      near(s[1], exp[i][1], 10)
    })
    // eigenvalues 81, 36, 9 = mean squared scores (divisor 4)
    F143_LAMBDA.forEach((l, k) => near(sc.reduce((s, r) => s + r[k] * r[k], 0) / 4, l, 9))
    near((81 + 36) / 126, 0.9286, 4)
    near(f143Plane(0, 0)[0], F143_MEAN[0], 12)
    near(f143Plane(9, 0)[0], 4 + 3, 10)
  })
  it('f14-4 scree and explained variance', () => {
    near(F144_LAMBDA.reduce((s, v) => s + v, 0), 10, 12)
    const c = f144Cumulative()
    ;[0.6, 0.85, 0.94, 0.97, 0.983, 0.991, 0.996, 1].forEach((v, i) => near(c[i], v, 6))
    expect(f144K()).toBe(3)
    expect(f144K(0.4)).toBe(1)
  })
  it('i14-2 asymptotic predictions', () => {
    const d = spikePrediction(0.5, 4)
    near(d.tau, 1.7071, 4)
    near(d.bPlus, 2.9142, 4)
    near(d.lambda1, 4.6667, 4)
    near(d.bias * 100, 16.667, 3)
    near(d.cos2, 0.8095, 4)
    near(d.angle, 25.9, 1)
    const a = spikePrediction(1, 3)
    near(a.tau, 2, 10)
    near(a.lambda1, 4.5, 10)
    near(a.cos2, 0.5, 10)
    near(a.angle, 45, 8)
    const b = spikePrediction(0.25, 2)
    near(b.tau, 1.5, 10)
    near(b.lambda1, 2.5, 10)
    near(b.cos2, 0.6, 10)
    near(b.angle, 39.2, 1)
    const c = spikePrediction(2, 2)
    near(c.tau, 2.4142, 4)
    near(c.lambda1, 5.8284, 4)
    expect(c.cos2).toBe(0)
    near(c.angle, 90, 10)
    expect(c.detected).toBe(false)
    // at the threshold exactly both branches agree
    const t = spikePrediction(1, 2)
    expect(t.detected).toBe(false)
    near(t.lambda1, 4, 10)
    expect(spikePrediction(0.5, 1).noSpike).toBe(true)
    expect(angleCurve(0.5).every(([, ang]) => Number.isFinite(ang) && ang >= 0 && ang <= 90)).toBe(true)
  })
})

describe('UC03 ch14 math — the eigen-solver and the simulation', () => {
  it('symEigenvalues agrees with the Jacobi solver on random symmetric matrices', () => {
    let s = 7
    const rnd = () => ((s = (s * 48271) % 2147483647) / 2147483647) * 2 - 1
    for (const n of [1, 2, 3, 7, 25]) {
      const A = Array.from({ length: n }, () => Array.from({ length: n }, () => 0))
      for (let i = 0; i < n; i++) for (let j = i; j < n; j++) A[i][j] = A[j][i] = rnd()
      const ref = symEigen(A).values
      const got = symEigenvalues(Float64Array.from(A.flat()), n)
      got.forEach((v, i) => near(v, ref[i], 9))
    }
  })
  it('eigenvectorFor returns a unit eigenvector', () => {
    const n = 12
    let s = 3
    const rnd = () => ((s = (s * 48271) % 2147483647) / 2147483647) * 2 - 1
    const A = new Float64Array(n * n)
    for (let i = 0; i < n; i++) for (let j = i; j < n; j++) A[i * n + j] = A[j * n + i] = rnd()
    const vals = symEigenvalues(Float64Array.from(A), n)
    const v = eigenvectorFor(A, n, vals[0])
    expect(Math.hypot(...v)).toBeCloseTo(1, 10)
    for (let i = 0; i < n; i++) {
      let av = 0
      for (let j = 0; j < n; j++) av += A[i * n + j] * v[j]
      near(av, vals[0] * v[i], 7)
    }
  })
  it('simulateSpike: n = 200, γ = 0.5, ℓ = 4 is close to the limit and is reproducible', () => {
    const a = simulateSpike(0.5, 4, 200, 14)
    const b = simulateSpike(0.5, 4, 200, 14)
    expect(a.lambda1).toBe(b.lambda1)
    expect(a.d).toBe(100)
    expect(a.eigs.length).toBe(30)
    expect(Math.abs(a.lambda1 - 4.667)).toBeLessThan(0.8)
    expect(Math.abs(a.cos2 - 0.81)).toBeLessThan(0.1)
    expect(a.eigs[1]).toBeLessThan(a.eigs[0])
    expect(simulateSpike(0.5, 4, 200, 15).lambda1).not.toBe(a.lambda1)
  })
  it('simulateSpike: d > n uses the small matrix and below the threshold the vector is nearly orthogonal', () => {
    const w = simulateSpike(2, 2, 100, 5)
    expect(w.d).toBe(200)
    expect(w.eigs.length).toBe(30)
    expect(Math.abs(w.lambda1 - 5.83)).toBeLessThan(1)
    expect(w.cos2).toBeLessThan(0.2)
    const s = simulateSpike(2, 8, 100, 5)
    expect(s.cos2).toBeGreaterThan(0.5)
    const one = simulateSpike(0.05, 1, 100, 1)
    expect(one.d).toBe(5)
    expect(Number.isFinite(one.lambda1)).toBe(true)
  })
})
