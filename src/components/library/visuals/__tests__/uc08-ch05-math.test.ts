import { describe, expect, it } from 'vitest'
import {
  CLARKE,
  F_INF,
  X_STAR,
  clarke55,
  clarkeSlopes,
  dr5,
  f52Series,
  gradientRun,
  guaranteeSteps,
  i51Numbers,
  loss55,
  lower5,
  r5,
  step55,
  tangent5,
  upper5,
  violationRuns,
  wellIterates,
  ddr5,
} from '../uc08/math-ch05'

const d = (v: number, n = 5) => Number(v.toFixed(n))

describe('UC08 ch5 running example', () => {
  it('minimizers, f_inf, curvature range', () => {
    expect(d(X_STAR)).toBe(1.23729)
    expect(d(F_INF)).toBe(-0.02023)
    expect(ddr5(0)).toBe(-3)
    expect(ddr5(Math.PI / 2)).toBeCloseTo(5, 12)
  })
})

describe('UC08 ch5 f5-1 smoothness band', () => {
  it('values at the base point 0.5 and the test point 1.5', () => {
    expect(d(r5(0.5))).toBe(0.6653)
    expect(d(dr5(0.5))).toBe(-1.18294)
    expect(d(tangent5(0.5)(1.5))).toBe(-0.51764)
    expect(d(upper5(0.5)(1.5))).toBe(1.98236)
    expect(d(lower5(0.5)(1.5))).toBe(-3.01764)
    expect(d(r5(1.5))).toBe(0.13501)
  })
  it('the curve stays inside the band', () => {
    for (let y = -2.5; y <= 2.5; y += 0.01) {
      expect(r5(y)).toBeLessThanOrEqual(upper5(0.5)(y) + 1e-12)
      expect(r5(y)).toBeGreaterThanOrEqual(lower5(0.5)(y) - 1e-12)
    }
  })
})

describe('UC08 ch5 i5-1 gradient step', () => {
  it('defaults', () => {
    const n = i51Numbers(0.3, 0.2, 5)
    expect(d(n.g)).toBe(-0.82928)
    expect(d(n.xPlus)).toBe(0.46586)
    expect(d(n.r)).toBe(0.87034)
    expect(d(n.rPlus)).toBe(0.70497)
    expect(d(n.mPlus)).toBe(0.80156)
    expect(d(n.q)).toBe(0.06877)
    expect(d(n.actual)).toBe(0.16537)
    expect(d(n.slack)).toBe(0.09659)
    expect(d(n.La, 3)).toBe(1)
    expect(n.status).toBe('α ≤ 1/L: safe range')
  })
  it('nearly tight at x = π/2', () => {
    const n = i51Numbers(Math.PI / 2, 0.2, 5)
    expect(d(n.g)).toBe(1.5708)
    expect(d(n.xPlus)).toBe(1.25664)
    expect(d(n.q)).toBe(0.24674)
    expect(d(n.actual)).toBe(0.25315)
  })
  it('stationary point, alpha = 0, status bands, bound violations when L < 5', () => {
    expect(i51Numbers(0, 0.2, 5).stationary).toBe(true)
    expect(i51Numbers(0.3, 0, 5).noStep).toBe(true)
    expect(i51Numbers(0.3, 0.3, 5).status).toBe('1/L < α < 2/L: guaranteed decrease, smaller than at 1/L')
    expect(i51Numbers(0.3, 0.4, 5).status).toBe('α ≥ 2/L: no guarantee')
    expect(violationRuns(1.5, 5)).toHaveLength(0)
    expect(violationRuns(1.5, 3).length).toBeGreaterThan(0)
    expect(i51Numbers(1.5, 0.2, 3).belowTrueL).toBe(true)
  })
  it('the guarantee always holds for α ≤ 2/L, L ≥ 5', () => {
    for (let x = -2.4; x <= 2.4; x += 0.1) for (const a of [0.05, 0.2, 0.39]) expect(i51Numbers(x, a, 5).slack).toBeGreaterThanOrEqual(-1e-12)
  })
})

describe('UC08 ch5 f5-2 best-so-far guarantee', () => {
  const s = f52Series()
  it('reference values', () => {
    expect(d(s.sq[0], 5)).toBe(0.68771)
    expect(d(s.sq[1], 5)).toBe(1.2983)
    expect(d(s.sq[2], 5)).toBe(1.61989)
    expect(s.best[2]).toBe(s.sq[0])
    expect(d(s.sq[4], 5)).toBe(0.14932)
    expect(s.sq[7]).toBeCloseTo(8.6593e-6, 9)
    expect(s.sq[9]).toBeCloseTo(7.5268e-9, 12)
    expect(d(s.bConst, 5)).toBe(8.90566)
    expect(d(s.bound[19], 5)).toBe(0.44528)
    expect(d(s.bound[29], 5)).toBe(0.29686)
  })
  it('crossings and positivity', () => {
    expect(s.best.findIndex((v) => v <= 1e-4) + 1).toBe(8)
    expect(guaranteeSteps(s.bConst)).toBe(89057)
    expect(Math.min(...s.sq)).toBeGreaterThan(1e-32)
    expect(s.sq[29]).toBeGreaterThan(1e-31)
    expect(s.sq[29]).toBeLessThan(5e-31)
    for (let k = 0; k < 30; k++) expect(s.best[k]).toBeLessThanOrEqual(s.bound[k])
  })
})

describe('UC08 ch5 f5-3 double well', () => {
  it('basin run from 0.05 with α = 0.5', () => {
    const it = wellIterates(0.05, 0.5, 12)
    expect(it.map((v) => d(v, 4))).toEqual([0.05, 0.0749, 0.1122, 0.1676, 0.249, 0.3658, 0.5243, 0.7143, 0.8892, 0.9823, 0.9995, 1])
    expect(wellIterates(-0.05, 0.5, 12).map((v) => -v)).toEqual(it)
  })
  it('overshoot with α = 1.1 from 1.01', () => {
    const it = wellIterates(1.01, 1.1, 8).map((v) => v - 1)
    expect(it.map((v) => d(v, 5))).toEqual([0.01, -0.01233, 0.0143, -0.01783, 0.02036, -0.02581, 0.02879, -0.03731])
  })
})

describe('UC08 ch5 i5-2 gradient descent on two landscapes', () => {
  it('monkey saddle default run', () => {
    const run = gradientRun('monkey', [0.1, 0.001], 0.5, 100)
    expect(run.steps).toBe(54)
    expect(run.left).toBe(true)
    expect(run.path[10].map((v) => d(v))).toEqual([0.03777, 0.00541])
    expect(run.path[20].map((v) => d(v))).toEqual([0.02462, 0.01303])
    expect(d(Math.hypot((3 * 0.02462 ** 2 - 3 * 0.01303 ** 2), -6 * 0.02462 * 0.01303), 4)).toBeCloseTo(0.0023, 3)
    expect(run.path[40].map((v) => d(v))).toEqual([0.03153, 0.05135])
    expect(run.path[54].map((v) => d(v, 4))).toEqual([1.5558, 2.6947])
    expect(d(run.fEnd, 1)).toBe(-30.1)
    expect(d(run.angle as number, 1)).toBe(60)
    expect(run.outcome).toBe('left the region at step 54 (f → −∞ along a valley)')
  })
  it('monkey ridge, negative ridge, stationary start', () => {
    const ridge = gradientRun('monkey', [0.1, 0], 0.5, 100)
    expect(ridge.left).toBe(false)
    expect(d(ridge.path[10][0])).toBe(0.03767)
    expect(d(ridge.path[40][0])).toBe(0.01368)
    expect(ridge.outcome).toBe('approaching the degenerate saddle along a ridge')
    const neg = gradientRun('monkey', [-0.1, 0], 0.5, 100)
    expect(neg.steps).toBe(9)
    expect(neg.path[9][0]).toBeCloseTo(-2.6944, 3)
    expect(gradientRun('monkey', [0, 0], 0.5, 100).outcome).toBe('start is stationary: gradient is zero, the iterates never move')
  })
  it('many saddles reference runs', () => {
    const a = gradientRun('saddles', [0.05, 1.5], 0.5, 100)
    expect(a.path[a.steps].map((v) => d(v, 4))).toEqual([1, 1])
    expect(a.outcome).toBe('converged to minimum (1, 1)')
    const b = gradientRun('saddles', [0, 1.5], 0.5, 100)
    expect(b.outcome).toBe('converged to saddle (0, 1)')
    expect(d(b.fEnd, 4)).toBe(0.25)
    const c = gradientRun('saddles', [-0.02, 0.01], 0.5, 100)
    expect(c.outcome).toBe('converged to minimum (−1, 1)')
  })
  it('never NaN with a big step', () => {
    const r = gradientRun('saddles', [0.5, 1.5], 1.2, 400)
    for (const p of r.path) expect(Number.isFinite(p[0] + p[1])).toBe(true)
    expect(Number.isFinite(r.fEnd)).toBe(true)
  })
})

describe('UC08 ch5 f5-4 Clarke fans', () => {
  it('seven slopes between the endpoints', () => {
    const s = clarkeSlopes(-1, 1)
    expect(s).toHaveLength(7)
    expect(s[0]).toBe(-1)
    expect(s[6]).toBe(1)
    expect(s[3]).toBeCloseTo(0, 12)
    expect(clarkeSlopes(0, 1)[0]).toBe(0)
    expect(CLARKE.map((c) => [c.lo, c.hi])).toEqual([[-1, 1], [-1, 1], [0, 1]])
  })
})

describe('UC08 ch5 f5-5 one-neuron ReLU loss', () => {
  it('sample values', () => {
    expect(loss55(1, 1)).toBe(0)
    expect(loss55(1, 0.5)).toBeCloseTo(1.25, 12)
    expect(loss55(0.5, 2)).toBe(0)
    expect(loss55(-1, -1)).toBe(5)
    expect(loss55(0.01, 0.5)).toBeCloseTo(4.950125, 9)
    expect(loss55(0.1, 0.5)).toBeCloseTo(4.5125, 9)
    expect(loss55(1.5, 2)).toBe(20)
  })
  it('gradient step', () => {
    const s = step55()
    expect(d(s.to[0], 4)).toBe(0.3375)
    expect(d(s.to[1], 4)).toBe(0.5475)
    expect(d(s.before, 5)).toBe(4.5125)
    expect(d(s.after, 5)).toBe(3.32291)
  })
  it('Clarke segments', () => {
    expect(clarke55(-1).to).toEqual([10, 0])
    expect(clarke55(0).to[0] + 0).toBe(0)
    expect(clarke55(0.5).to).toEqual([-5, 0])
  })
})
