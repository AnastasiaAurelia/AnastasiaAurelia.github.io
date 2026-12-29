import { describe, expect, it } from 'vitest'
import {
  EXPLICIT_BREAK,
  LQR_DECAY,
  LQR_GAIN,
  LQ_DEFAULTS,
  PHI,
  boxLeastSquares,
  clampDisplay,
  explicitMpc,
  fibonacciCost,
  greedyVsOptimal,
  horizonSweep,
  kktPattern,
  lqCostVsNoise,
  lqStochastic,
  mpcRun,
  mpcSummary,
  optimalTracking,
  planQP,
  rollingTracking,
  smallestFeasibleT,
  solveLinear,
} from '../uc08/math-ch19'
import { CE_MPC, J_RELAX, SATURATED_LQ } from '../uc08/data-ch19'

const near = (a: number, b: number, tol: number) => expect(Math.abs(a - b)).toBeLessThanOrEqual(tol)

describe('UC08 ch19 scalar Riccati (f19-1)', () => {
  it('gain, decay and value', () => {
    near(LQR_GAIN, -0.618034, 1e-6)
    near(LQR_DECAY, 0.381966, 1e-6)
    near(PHI, 1.618034, 1e-6)
    const g = greedyVsOptimal(15)
    expect(g.t).toHaveLength(16)
    expect(g.greedyX.every((v) => v === 1)).toBe(true)
    near(g.optimalX[3], 0.055728, 1e-6)
    near(g.optimalU[2], -0.09017, 1e-5)
    near(g.optimalX.reduce((s, x, i) => s + x * x + g.optimalU[i] ** 2, 0), PHI, 1e-3)
  })
})

describe('UC08 ch19 finite-horizon plans (f19-2, i19-1)', () => {
  it('unconstrained one-shot cost is the Fibonacci ratio', () => {
    for (let T = 1; T <= 8; T++) near(planQP(1, T, Infinity).cost, fibonacciCost(T), 1e-9)
    near(fibonacciCost(2), 5 / 3, 1e-12)
  })
  it('constrained one-shot costs match the SLSQP values', () => {
    for (const T of [1, 2, 3]) expect(planQP(1, T, 0.3).feasible).toBe(false)
    near(planQP(1, 4, 0.3).cost, 1.936667, 6e-6)
    near(planQP(1, 5, 0.3).cost, 1.93, 6e-6)
    near(planQP(1, 6, 0.3).cost, 1.929048, 6e-6)
    near(planQP(1, 8, 0.3).cost, 1.928889, 6e-6)
    near(planQP(1, 10, 0.3).cost, 1.928889, 6e-6)
    near(planQP(1, 60, 0.3).cost, 1.928889, 6e-6)
  })
  it('the plan meets the terminal constraint and the box', () => {
    const p = planQP(1, 6, 0.3)
    near(p.u.reduce((s, v) => s + v, 0), -1, 1e-9)
    expect(Math.max(...p.u.map(Math.abs))).toBeLessThanOrEqual(0.3 + 1e-9)
    near(p.u[0], -0.3, 1e-9)
    near(planQP(1, 3, 0.4).cost, 1.76, 1e-6)
    const q = planQP(1, 3, 0.4)
    near(q.u[0], -0.4, 1e-6)
    near(q.u[1], -0.4, 1e-6)
    near(q.u[2], -0.2, 1e-6)
    expect(planQP(1, 2, 0.4).feasible).toBe(false)
    expect(planQP(1, 9, 0.1).feasible).toBe(false)
    near(planQP(1, 10, 0.1).cost, 3.95, 1e-9)
  })
  it('MPC closed-loop costs (unconstrained and limited)', () => {
    near(mpcRun(1, 1, Infinity).cost, 2, 1e-9)
    near(mpcRun(1, 2, Infinity).cost, 1.625, 1e-9)
    near(mpcRun(1, 3, Infinity).cost, 89 / 55, 1e-9)
    near(mpcRun(1, 4, Infinity).cost, 610 / 377, 1e-9)
    near(mpcRun(1, 5, Infinity).cost, PHI, 1e-5)
    for (const T of [4, 5, 6, 8, 10]) near(mpcRun(1, T, 0.3).cost, 1.928889, 6e-6)
  })
  it('horizonSweep matches the figure data', () => {
    const rows = horizonSweep()
    expect(rows).toHaveLength(10)
    expect(rows[0].limited.oneShot).toBeNull()
    expect(rows[2].limited.mpc).toBeNull()
    near(rows[3].limited.oneShot!, 1.936667, 2e-6)
    for (const r of rows.slice(0, 4)) expect(r.free.mpc).toBeLessThanOrEqual(r.free.oneShot + 1e-9)
    for (const r of rows.slice(4)) near(r.free.mpc, PHI, 1e-5)
    for (const r of rows.slice(3)) near(r.limited.mpc!, 1.928889, 6e-6)
  })
  it('i19-1 defaults and edge cases', () => {
    const s = mpcSummary(1, 6, 0.3)
    expect(s.feasible).toBe(true)
    near(s.plan!.cost, 1.92905, 1e-5)
    near(s.run!.cost, 1.92889, 1e-5)
    near(s.ref!.cost, 1.92889, 1e-5)
    expect(s.smallestT).toBe(4)
    near(s.firstMove!, -0.3, 1e-9)
    const bad = mpcSummary(1, 3, 0.3)
    expect(bad.feasible).toBe(false)
    expect(bad.smallestT).toBe(4)
    expect(smallestFeasibleT(0.9, 0.3)).toBe(3)
    const zero = mpcSummary(0, 6, 0.3)
    expect(zero.run!.cost).toBe(0)
    expect(zero.plan!.u.every((v) => v === 0)).toBe(true)
    const neg = planQP(-2.5, 12, 0.3)
    near(neg.u.reduce((s, v) => s + v, 0), 2.5, 1e-8)
  })
  it('random plans satisfy KKT optimality (no feasible neighbour is better)', () => {
    let seed = 7
    const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296)
    for (let k = 0; k < 60; k++) {
      const T = 2 + Math.floor(rnd() * 18)
      const um = 0.05 + rnd() * 1.5
      const z = (rnd() * 2 - 1) * Math.min(3, T * um * 0.98)
      const p = planQP(z, T, um)
      expect(p.feasible).toBe(true)
      near(p.u.reduce((s, v) => s + v, 0), -z, 1e-8)
      // perturb two coordinates keeping the sum: the cost must not drop
      const cost = (u: number[]) => {
        let x = z
        let c = 0
        for (const v of u) {
          c += x * x + v * v
          x += v
        }
        return c
      }
      for (let tr = 0; tr < 20; tr++) {
        const i = Math.floor(rnd() * T)
        const j = Math.floor(rnd() * T)
        if (i === j) continue
        const d = (rnd() * 2 - 1) * 0.05
        const v = [...p.u]
        v[i] += d
        v[j] -= d
        if (Math.abs(v[i]) > um || Math.abs(v[j]) > um) continue
        expect(cost(v)).toBeGreaterThanOrEqual(p.cost - 1e-9)
      }
    }
  })
})

describe('UC08 ch19 explicit MPC (f19-3)', () => {
  it('three affine pieces', () => {
    near(EXPLICIT_BREAK, 0.809017, 1e-6)
    near(explicitMpc(0.4), -0.2472, 1e-4)
    near(explicitMpc(1), -0.5, 1e-12)
    near(explicitMpc(-1.5), 0.5, 1e-12)
    near(explicitMpc(0.809017), -0.5, 1e-6)
  })
})

describe('UC08 ch19 KKT pattern (f19-4)', () => {
  it('is 20 × 20 with the staircase blocks', () => {
    const p = kktPattern(2, 1, 4)
    expect(p.sizes.reduce((s, v) => s + v, 0)).toBe(20)
    expect(p.sizes).toEqual([1, 2, 1, 2, 1, 2, 1, 2, 2, 2, 2, 2])
    expect(p.names.slice(0, 8)).toEqual(['u0', 'x1', 'u1', 'x2', 'u2', 'x3', 'u3', 'x4'])
    // Hessian blocks on the diagonal of the variable part only
    for (let i = 0; i < 8; i++) expect(p.cells[i][i]).toBe('H')
    for (let i = 8; i < 12; i++) expect(p.cells[i][i]).toBeNull()
    // block row ν1: x1 and u0 only; ν2: x2, u1, x1
    expect(p.cells[8].map((c, j) => (c ? j : -1)).filter((j) => j >= 0)).toEqual([0, 1])
    expect(p.cells[9].map((c, j) => (c ? j : -1)).filter((j) => j >= 0)).toEqual([1, 2, 3])
    // symmetric
    for (let i = 0; i < 12; i++) for (let j = 0; j < 12; j++) expect(p.cells[i][j]).toBe(p.cells[j][i])
  })
})

describe('UC08 ch19 output tracking (f19-5)', () => {
  it('bounded least squares reproduces cost 112.478 and the stated structure', () => {
    const o = optimalTracking()!
    expect(o).not.toBeNull()
    near(o.cost, 112.478, 2e-3)
    near(Math.max(...o.y), 10.65, 0.01)
    near(Math.min(...o.y), -0.65, 0.01)
    expect(o.u.filter((v) => Math.abs(v) > 0.1 - 1e-9)).toHaveLength(35)
    expect(o.u.findIndex((v) => Math.abs(v) > 1e-3)).toBe(15)
  })
  it('rolling look-ahead costs, peaks and minima', () => {
    const cases: [number, number, number, number][] = [
      [8, 365.13, 14.0, -4.0],
      [10, 131.66, 11.5, -1.5],
      [12, 119.52, 10.8, -0.81],
    ]
    for (const [N, J, pk, lo] of cases) {
      const r = rollingTracking(N)!
      near(r.cost, J, 6e-3 * J)
      near(Math.max(...r.y), pk, 0.06)
      near(Math.min(...r.y), lo, 0.06)
      expect(Math.max(...r.u.map(Math.abs))).toBeLessThanOrEqual(0.1 + 1e-9)
    }
  })
  it('a small bounded problem (Exercise 19.9): u = (0.08, 0.8, 0.68), cost 0.032', () => {
    const G = [
      [1, 0, 0],
      [0.5, 1, 0],
      [-1, 0.5, 1],
    ]
    const u = boxLeastSquares(G, [0, 1, 1], 0.8)!
    near(u[0], 0.08, 1e-7)
    near(u[1], 0.8, 1e-7)
    near(u[2], 0.68, 1e-7)
  })
  it('solveLinear detects singular systems', () => {
    expect(solveLinear([[1, 2], [2, 4]], [1, 2])).toBeNull()
    expect(solveLinear([[2, 0], [0, 4]], [2, 4])).toEqual([1, 1])
  })
})

describe('UC08 ch19 cost histograms (f19-6)', () => {
  it('counts sum to 600 and the statistics match the chapter', () => {
    expect(SATURATED_LQ.counts).toHaveLength(31)
    expect(SATURATED_LQ.counts.reduce((s, v) => s + v, 0)).toBe(600)
    expect(CE_MPC.counts.reduce((s, v) => s + v, 0)).toBe(600)
    near(SATURATED_LQ.mean, 248.3, 0.06)
    near(CE_MPC.mean, 206.4, 0.06)
    near(SATURATED_LQ.median, 85.7, 0.06)
    near(CE_MPC.median, 76.1, 0.06)
    near(SATURATED_LQ.max, 3214, 1)
    near(CE_MPC.max, 2604, 1)
    near(J_RELAX, 41.81, 5e-3)
  })
})

describe('UC08 ch19 scalar LQ stochastic control (i19-2)', () => {
  it('defaults: P, q, K and J*', () => {
    const r = lqStochastic(LQ_DEFAULTS)
    expect(r.undefinedGain).toBe(false)
    near(r.P[0], 1.61538, 1e-5)
    near(r.P[1], 1.6, 1e-12)
    near(r.P[2], 1.5, 1e-12)
    near(r.P[3], 1, 1e-12)
    near(r.qv[0], 1.025, 1e-12)
    near(r.qv[1], 0.625, 1e-12)
    near(r.qv[2], 0.25, 1e-12)
    near(r.K[0], -0.61538, 1e-5)
    near(r.K[1], -0.6, 1e-12)
    near(r.K[2], -0.5, 1e-12)
    near(r.J, 2.64038, 1e-5)
  })
  it('gains do not depend on W; J* is linear in W', () => {
    const a = lqStochastic(LQ_DEFAULTS)
    const b = lqStochastic({ ...LQ_DEFAULTS, W: 0.5 })
    expect(b.K).toEqual(a.K)
    near(b.J, 3.66538, 1e-5)
    const line = lqCostVsNoise(LQ_DEFAULTS)
    expect(line).toHaveLength(21)
    near(line[0][1], 1.61538, 1e-5)
    near(line[20][1] - line[10][1], line[10][1] - line[0][1], 1e-9)
  })
  it('Exercise 19.10 (a = 2, T = 2, W = 0.5)', () => {
    const r = lqStochastic({ a: 2, b: 1, q: 1, r: 1, qT: 1, T: 2, S: 1, W: 0.5 })
    expect(r.P).toEqual([4, 3, 1])
    expect(r.K).toEqual([-1.5, -1])
    near(r.J, 6, 1e-12)
  })
  it('flags an undefined gain and clamps huge values', () => {
    expect(lqStochastic({ ...LQ_DEFAULTS, r: 0, qT: 0, b: 1 }).undefinedGain).toBe(true)
    expect(clampDisplay(5e7)).toBe('> 1e6')
    expect(clampDisplay(Infinity)).toBe('> 1e6')
    expect(clampDisplay(-0.0000001)).toBe('0.00000')
    const grow = lqStochastic({ ...LQ_DEFAULTS, a: 2, T: 10 })
    expect(Number.isFinite(grow.P[0])).toBe(true)
  })
})
