import { describe, expect, it } from 'vitest'
import {
  BOND_PRICES,
  JOINT_A,
  JOINT_B,
  PORTFOLIO_DEFAULTS,
  WS_NODES,
  defaultTree,
  discountFunction,
  diversifiedSd,
  effectiveRate,
  expDiscount,
  jointStats,
  localSlope,
  onLongDiagonal,
  portfolio,
  powerLaw,
  wsValue,
} from '../uc12/math-ch07'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC12 ch7 f7-1 joint distributions', () => {
  it('same margins, covariance 1/3 and 0', () => {
    const a = jointStats(JOINT_A)
    const b = jointStats(JOINT_B)
    for (const s of [a, b]) {
      close(s.marginX[0], 0.5, 1e-12)
      close(s.marginY[0], 0.9, 1e-12)
      close(s.meanX, 0, 1e-12)
      close(s.meanY, 0, 1e-12)
    }
    close(a.cov, 1 / 3, 1e-12)
    close(a.corr, 1 / 3, 1e-9)
    close(b.cov, 0, 1e-12)
    close(b.corr, 0, 1e-12)
  })
  it('long diagonal cells', () => {
    expect(onLongDiagonal(0, 1)).toBe(true)
    expect(onLongDiagonal(1, 0)).toBe(true)
    expect(onLongDiagonal(0, 0)).toBe(false)
    expect(onLongDiagonal(1, 1)).toBe(false)
  })
})

describe('UC12 ch7 diversification', () => {
  it('rho 0 marked points and N = 1', () => {
    close(diversifiedSd(2, 0), 0.7071, 5e-5)
    close(diversifiedSd(10, 0), 0.3162, 5e-5)
    close(diversifiedSd(100, 0), 0.1, 1e-12)
    for (const rho of [0, 0.1, 0.3, 0.6]) close(diversifiedSd(1, rho), 1, 1e-12)
  })
  it('floors sqrt(rho)', () => {
    close(Math.sqrt(0.1), 0.3162, 5e-5)
    close(Math.sqrt(0.3), 0.5477, 5e-5)
    close(Math.sqrt(0.6), 0.7746, 5e-5)
    expect(diversifiedSd(1e9, 0.3)).toBeCloseTo(Math.sqrt(0.3), 4)
  })
  it('i7-1 default readouts and edge cases', () => {
    const r = portfolio(PORTFOLIO_DEFAULTS)
    close(r.mean, 8, 1e-12)
    close(r.variance, 40, 1e-9)
    close(r.sd, 6.3246, 5e-5)
    close(r.reduction * 100, 68.4, 0.05)
    close(r.floor, 0, 1e-12)
    const one = portfolio({ ...PORTFOLIO_DEFAULTS, N: 1 })
    close(one.sd, 20, 1e-12)
    close(one.reduction, 0, 1e-12)
    const zero = portfolio({ ...PORTFOLIO_DEFAULTS, sigma: 0 })
    expect(Number.isFinite(zero.reduction)).toBe(true)
    expect(zero.sd).toBe(0)
  })
})

describe('UC12 ch7 f7-3 best of three', () => {
  it('values 0.6, 0.84, 0.36, 0.648', () => {
    close(wsValue(1, 1), 0.6, 1e-12)
    close(wsValue(1, 0), 0.84, 1e-12)
    close(wsValue(0, 1), 0.36, 1e-12)
    close(wsValue(0, 0), 0.648, 1e-12)
    expect(WS_NODES).toHaveLength(6)
  })
})

describe('UC12 ch7 f7-4 default probabilities', () => {
  it('four prices give d1 = 0.4, d2 = 0.5, CDS 0.576', () => {
    const t = defaultTree()
    close(t.d1, 0.4, 1e-12)
    close(t.d2, 0.5, 1e-12)
    close(t.leaf1, 0.4, 1e-12)
    close(t.leaf2, 0.3, 1e-12)
    close(t.cds1, 0.36, 1e-12)
    close(t.cds2, 0.216, 1e-12)
    close(t.cds, 0.576, 1e-12)
    expect(BOND_PRICES.ar1).toBe(0.54)
  })
})

describe('UC12 ch7 f7-5 / i7-2 discount function', () => {
  const D = discountFunction(0.04, 1.16, 500)
  it('t = 30, 100, 500 values', () => {
    // random-walk rate (D) first, constant 4 % (exponential) second
    close(D[30], 0.30051, 5e-6)
    close(expDiscount(0.04, 30), 0.30832, 5e-6)
    close(D[100], 0.05925, 5e-6)
    close(expDiscount(0.04, 100), 0.0198, 5e-5)
    close(D[500], 0.009639, 5e-7)
    close(expDiscount(0.04, 500), 3.043e-9, 5e-13)
  })
  it('ratio, effective rate and slope at the default', () => {
    const ratio = D[500] / expDiscount(0.04, 500)
    expect(ratio / 1e6).toBeGreaterThan(3.1)
    expect(ratio / 1e6).toBeLessThan(3.25)
    close(100 * (effectiveRate(D[500], 500) as number), 0.93, 0.01)
    close(localSlope(D, 500) as number, -1.0, 0.1)
  })
  it('lecture example r0 = 100 %, f = 2', () => {
    const d = discountFunction(1, 2, 4)
    close(d[1], 0.5, 1e-12)
    close(d[2], 0.25, 1e-12)
    close(d[3], 0.1375, 1e-12)
    close(d[4], 0.08495, 5e-6)
  })
  it('f = 1 coincides with the exponential; underflow is reported, not NaN', () => {
    const d = discountFunction(0.04, 1, 200)
    for (const t of [1, 50, 200]) close(d[t], expDiscount(0.04, t), 1e-12)
    expect(effectiveRate(0, 10)).toBeNull()
    expect(localSlope(new Float64Array([1, 0, 0]), 2)).toBeNull()
  })
  it('reference power law passes through its anchor', () => {
    close(powerLaw(100, 0.05925, 100), 0.05925, 1e-12)
    close(powerLaw(100, 0.05925, 400), 0.05925 / 2, 1e-12)
  })
})
