import { describe, expect, it } from 'vitest'
import {
  F162_W,
  F162_X,
  F162_Y,
  f161,
  f161Hat,
  f161Newton,
  f161d1,
  f161d2,
  f161q,
  f162Fits,
  f163Series,
  f164Left,
  f164Right,
  irlsStates,
  logLik,
  logisticMle,
  quadModel,
  runIterations,
  sci2,
  oneParam,
  conditionXtWX,
} from '../uc03/math-ch16'

const near = (a: number, b: number, d = 4) => expect(Math.abs(a - b)).toBeLessThan(0.5 * 10 ** -d)

describe('UC03 ch16 math — parity with the chapter checks', () => {
  it('f16-1 Taylor parabola and Newton step', () => {
    near(f161(1), -1.013262, 6)
    near(f161d1(1), -0.431059, 6)
    near(f161d2(1), -0.196612, 6)
    near(f161Newton(1), -1.192433, 6)
    near(f161Hat(), -0.847298, 6)
    near(f161(f161Hat()), -0.610864, 6)
    near(f161q(1), f161(1), 12)
  })

  it('i16-1 model A defaults: Newton = Fisher', () => {
    const n = runIterations('A', 0.3, 1, 'newton', false)
    const f = runIterations('A', 0.3, 1, 'fisher', false)
    const b = n.rows.map((r) => r.beta)
    near(b[1], -1.192433, 6)
    near(b[2], -0.816344, 6)
    near(b[3], -0.847111, 6)
    near(b[4], -0.847298, 6)
    near(n.rows[0].err, 1.847298, 5)
    near(n.rows[1].err, 0.345135, 4)
    expect(n.rows[4].err).toBeLessThan(3e-4)
    expect(n.rows[5].err).toBeLessThan(1e-7)
    near(oneParam('A', 0.3).hat, -0.8472979, 7)
    expect(f.rows.map((r) => r.beta)).toEqual(b)
    expect(n.status).toBe('converged')
  })

  it('i16-1 model B: Newton map beta(2 - beta/2), Fisher one step', () => {
    const n = runIterations('B', 0.3, 1, 'newton', false)
    expect(n.rows.slice(0, 4).map((r) => r.beta)).toEqual([1, 1.5, 1.875, 1.9921875])
    near(n.rows[4].beta, 1.9999695, 7)
    const f = runIterations('B', 0.3, 1, 'fisher', false)
    expect(f.rows[1].beta).toBeCloseTo(2, 12)
    const m = oneParam('B', 0.5)
    expect(-m.d2(1)).toBe(20)
    expect(m.info(1)).toBe(10)
  })

  it('i16-1 edge cases', () => {
    const d = runIterations('A', 0.5, 3, 'newton', false)
    near(d.rows[1].beta, -7.0179, 4)
    expect(d.rows[2].beta).toBeGreaterThan(500)
    expect(d.rows[2].beta).toBeLessThan(600)
    expect(d.status).toBe('diverged')
    const h = runIterations('A', 0.5, 3, 'newton', true)
    near(h.rows[1].beta, -2.0089, 4)
    near(h.rows[1].f, -1.1303, 4)
    near(h.rows[0].f, -1.5486, 4)
    expect(h.status).toBe('converged')
    const l = runIterations('B', 0.3, 4, 'newton', false)
    expect(l.status).toBe('left-space')
    expect(l.rows).toHaveLength(1)
    expect(runIterations('B', 0.3, 5, 'newton', false).status).toBe('left-space')
    expect(runIterations('B', 0.3, 5, 'fisher', false).rows[1].beta).toBeCloseTo(2, 12)
    expect(runIterations('B', 0.3, 5, 'newton', true).rows[1].beta).toBeGreaterThan(0)
  })

  it('i16-1 Fisher parabola peaks at the Fisher update', () => {
    const q = quadModel('B', 0.3, 1, 'fisher')
    expect(q(2)).toBeGreaterThan(q(1.9))
    expect(q(2)).toBeGreaterThan(q(2.1))
    expect(sci2(1.87e-4)).toBe('1.9e−4')
    expect(sci2(0)).toBe('0')
  })

  it('f16-2 ordinary and weighted fits', () => {
    expect(F162_Y).toEqual([11.5, -1.0, 15.5, 11.0, 14.5, 5.4, 5.2, 6.2, 6.3, 7.1].map((v, i) => (i === 1 ? -1 : v)))
    expect(F162_X).toHaveLength(10)
    expect(F162_W.slice(0, 5)).toEqual([0.01, 0.01, 0.01, 0.01, 0.01])
    const { ols, wls } = f162Fits()
    near(ols.intercept, 10.22, 2)
    near(ols.slope, -0.3727, 4)
    near(wls.intercept, 3.5398, 4)
    near(wls.slope, 0.3198, 4)
  })

  it('f16-3 convergence distances', () => {
    const s = f163Series()
    near(s.hat[0], -3.035069, 6)
    near(s.hat[1], 1.214028, 6)
    const d = s.irls.map((p) => p[1])
    near(d[0], 3.27, 2)
    near(d[1], 1.11, 2)
    near(d[2], 0.281, 3)
    near(d[3], 0.0213, 4)
    expect(d[4]).toBeGreaterThan(1.2e-4)
    expect(d[4]).toBeLessThan(1.4e-4)
    expect(d[5]).toBeGreaterThan(4e-9)
    expect(d[5]).toBeLessThan(5e-9)
    expect(s.irls).toHaveLength(6)
    expect(s.grad).toHaveLength(201)
    const g = (k: number) => s.grad[k][1]
    near(g(1), 3.078, 3)
    expect(Math.abs(g(2) - 2.871)).toBeLessThan(1e-3)
    near(g(5), 2.415, 3)
    near(g(10), 1.863, 3)
    near(g(20), 1.213, 3)
    near(g(50), 0.430, 3)
    near(g(100), 0.0959, 4)
    expect(Math.abs(g(200) - 0.00553)).toBeLessThan(1e-5)
  })

  it('i16-2 IRLS on the dose-response data', () => {
    const s = irlsStates('A', 'zero')
    expect(s[0].beta).toEqual([0, 0])
    near(s[0].loglik ?? NaN, -4.158883, 6)
    near(s[0].grad ?? NaN, 3.5, 6)
    expect(s[0].w).toEqual([0.25, 0.25, 0.25, 0.25, 0.25, 0.25])
    expect(s[0].z).toEqual([-2, -2, 2, -2, 2, 2])
    near(s[1].beta![0], -2, 6)
    near(s[1].beta![1], 0.8, 6)
    near(s[1].loglik ?? NaN, -2.606451, 6)
    near(s[2].beta![0], -2.774439, 6)
    near(s[2].beta![1], 1.109776, 6)
    near(s[2].loglik ?? NaN, -2.484874, 6)
    const last = s[s.length - 1]
    expect(last.status).toBe('converged')
    near(last.beta![0], -3.035069, 6)
    near(last.beta![1], 1.214028, 6)
    near(last.loglik ?? NaN, -2.477987, 6)
  })

  it('i16-2 mu(0) start and separated data', () => {
    const m = irlsStates('A', 'mu')
    expect(m[0].beta).toBeNull()
    near(m[0].next![0], -2.431946, 6)
    near(m[0].next![1], 0.972778, 6)
    const b = irlsStates('B', 'zero')
    near(b[1].beta![0], -2.666667, 6)
    near(b[1].beta![1], 2, 6)
    near(b[2].beta![0], -5.05, 2)
    near(b[2].beta![1], 3.58, 2)
    near(b[3].beta![0], -8.15, 2)
    near(b[3].beta![1], 5.62, 2)
    expect(b[b.length - 1].status).toBe('separated')
    for (const st of b) expect(st.w.every((v) => v >= 1e-12) === st.z.every((v) => Number.isFinite(v))).toBe(true)
    expect(conditionXtWX([0, 1, 2], [1, 1, 1])).toBeLessThan(100)
    expect(conditionXtWX([1, 1, 1], [1, 1, 1])).toBe(Infinity)
  })

  it('f16-4 log-likelihood along the centred lines', () => {
    near(f164Left(0), -4.158883, 6)
    near(f164Left(1.214028), -2.477987, 6)
    near(f164Right(0), -2.0794, 4)
    near(f164Right(1), -1.15, 2)
    near(f164Right(2), -0.675, 3)
    near(f164Right(4), -0.2563, 4)
    expect(f164Right(6)).toBeLessThan(0)
    expect(f164Right(6)).toBeGreaterThan(f164Right(4))
    const mle = logisticMle([0, 1, 2, 3, 4, 5], [0, 0, 1, 0, 1, 1])
    near(logLik([0, 1, 2, 3, 4, 5], [0, 0, 1, 0, 1, 1], mle), -2.477987, 6)
  })
})
