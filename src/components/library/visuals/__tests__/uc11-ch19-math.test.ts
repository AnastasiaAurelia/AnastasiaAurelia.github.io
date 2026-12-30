import { describe, expect, it } from 'vitest'
import {
  F193_NET, F193_X, F193_Y, HALF_LIFE, analyzeGd, bestDegree, bigText, epsilonAt, factorR, fitDegree, fitTable, gdClosed, gdIterates, mseText, netPass, netStep, nimQ, nimTable, polyAt, quad,
} from '../uc11/math-ch19'

const close = (a: number, b: number, tol = 5e-3) => expect(Math.abs(a - b)).toBeLessThan(tol)
const r2 = (a: number, b: number) => close(a, b, 0.006) // same tolerance as verification/ch19_verify.py

describe('UC11 ch19 polynomial fits (Worked example 19.1)', () => {
  const expected = [
    [189.14, 212.03, 104.36],
    [58.41, 29.14, 57.79],
    [6.69, 0.16, 2.98],
    [3.98, 1.53, 5.15],
    [1.05, 3.86, 27.44],
    [0.0, 34.73, 22.53],
  ]
  it('train / validation / test MSE match the chapter table', () => {
    fitTable().forEach((r, d) => {
      r2(r.train, expected[d][0])
      r2(r.val, expected[d][1])
      r2(r.test, expected[d][2])
    })
  })
  it('coefficients of the three panels (ascending in u)', () => {
    const c1 = fitDegree(1).coeffs
    close(c1[0], 150.461, 1e-3)
    close(c1[1], 9.413, 1e-3)
    const c2 = fitDegree(2).coeffs
    ;[158.735, 9.655, -5.58].forEach((v, i) => close(c2[i], v, 1e-3))
    const c5 = fitDegree(5).coeffs
    ;[156.095, 19.56, 2.08, -10.911, -2.175, 2.351].forEach((v, i) => close(c5[i], v, 2e-3))
  })
  it('degree 2 has the lowest validation MSE; degree 5 interpolates exactly', () => {
    expect(bestDegree()).toBe(2)
    expect(fitDegree(5).train).toBe(0)
    expect(polyAt(fitDegree(2).coeffs, 40)).toBeCloseTo(158.735, 2)
  })
  it('moving the validation people into training gives eight points and no exact fit at degree 5', () => {
    const r = fitDegree(5, true)
    expect(r.train).toBeGreaterThan(0.005)
    expect(Number.isFinite(r.test)).toBe(true)
  })
  it('mse display floors at 0.00', () => {
    expect(mseText(0.004)).toBe('0.00')
    expect(mseText(6.689)).toBe('6.69')
  })
})

describe('UC11 ch19 network', () => {
  const p = netPass(F193_NET, F193_X, F193_Y)
  it('forward values', () => {
    close(p.z[0], 0.1, 1e-9)
    close(p.z[1], 0.2, 1e-9)
    close(p.h[0], 0.525, 1e-4)
    close(p.h[1], 0.5498, 1e-4)
    close(p.yhat, 0.3451, 1e-4)
    close(p.loss, 0.4289, 1e-4)
  })
  it('gradients', () => {
    close(p.dYhat, -1.3099, 1e-4)
    close(p.dv[0], -0.6877, 1e-4)
    close(p.dv[1], -0.7202, 1e-4)
    close(p.dz[0], -0.2613, 1e-4)
    close(p.dz[1], 0.1621, 1e-4)
    close(p.dW[0][1], -0.5226, 1e-4)
    close(p.dW[1][1], 0.3242, 1e-4)
  })
  it('one step with eta 0.5 lowers the loss to 0.3652', () => {
    close(netPass(netStep(F193_NET, p, 0.5), F193_X, F193_Y).loss, 0.3652, 1e-4)
  })
})

describe('UC11 ch19 gradient descent', () => {
  it('f19-4 iterates', () => {
    const x = gdIterates(1, 0.2, 3)
    ;[1, 2.2, 2.92, 3.352].forEach((v, i) => close(x[i], v, 1e-9))
    close(quad(x[3]), 4.4199, 1e-4)
  })
  it('closed form equals the iteration', () => {
    const it = gdIterates(1, 0.3, 12)
    it.forEach((v, k) => close(v, gdClosed(1, 0.3, k), 1e-9))
  })
  it('default readouts', () => {
    const r = analyzeGd(0.2, 1, 2)
    close(r.xk, 2.92, 1e-9)
    close(r.Lk, 5.1664, 1e-4)
    close(r.r, 0.6, 1e-9)
    expect(r.stepsFor1pct).toBe(10)
    expect(r.regime).toBe('smooth')
  })
  it('regimes', () => {
    expect(analyzeGd(0.5, 1, 2).regime).toBe('one-step')
    expect(analyzeGd(0.5, 1, 1).xk).toBe(4)
    expect(analyzeGd(0.75, 1, 2).regime).toBe('oscillating')
    expect(analyzeGd(1, 1, 5).regime).toBe('stuck')
    expect(analyzeGd(1.25, 1, 5).regime).toBe('diverging')
    expect(analyzeGd(0.2, 4, 5).regime).toBe('at-minimum')
    expect(factorR(1)).toBe(-1)
    expect(factorR(0.5)).toBe(0)
  })
  it('huge values are worded', () => {
    expect(bigText(analyzeGd(1.25, 10, 30).errors[30])).toBe('very large')
    expect(bigText(analyzeGd(1.25, 10, 30).errors[30] * 1e300 * 1e300)).toBe('very large')
  })
})

describe('UC11 ch19 exploration and Nim', () => {
  it('epsilon decay', () => {
    close(epsilonAt(1000), 0.6065, 1e-4)
    close(epsilonAt(5000), 0.082, 1e-4)
    close(epsilonAt(10000), 0.0067, 1e-4)
    expect(Math.round(HALF_LIFE)).toBe(1386)
  })
  it('exact Q table of Section 19.7', () => {
    const t = nimTable()
    const want: (number | null)[][] = [
      [-1, null, null],
      [1, -1, null],
      [0, 1, -1],
      [1 / 3, 0, 1],
      [1 / 3, 1 / 3, 0],
      [1, 1 / 3, 1 / 3],
      [7 / 9, 1, 1 / 3],
      [7 / 9, 7 / 9, 1],
    ]
    want.forEach((row, i) => row.forEach((v, j) => (v === null ? expect(t[i][j]).toBeNull() : close(t[i][j]!, v, 1e-12))))
    expect(nimQ(2, 3)).toBeNull()
  })
})
