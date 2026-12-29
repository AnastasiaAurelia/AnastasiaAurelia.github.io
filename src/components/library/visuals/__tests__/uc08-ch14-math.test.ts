import { describe, expect, it } from 'vitest'
import {
  F141_ACCEPTED_PATH,
  F143_LEVELS,
  I142_DEFAULT,
  MULTIPLIER,
  OPTIMUM,
  SCP_DEFAULTS,
  angleDeg,
  biconvexContour,
  biconvexF,
  ccpHat,
  ccpIterates,
  ccpNext,
  ccpPhi,
  eig2,
  eigPath,
  eigStep,
  hFun,
  hHat,
  isPD,
  levelEllipse,
  norm2,
  phi,
  quad,
  scpRun,
  scpTrial,
  sinAngle,
  solveSubproblem,
} from '../uc08/math-ch14'

const close = (a: number, b: number, tol: number) => expect(Math.abs(a - b)).toBeLessThanOrEqual(tol)

describe('UC08 ch14: circle problem and sequential convex programming (f14-1, i14-1)', () => {
  it('constants: optimum −√2 at (−1, −1)/√2, multiplier 0.7071', () => {
    close(phi(OPTIMUM, 2), -Math.SQRT2, 1e-12)
    close(MULTIPLIER, 0.7071, 1e-4)
  })
  it('the model error of the linearised constraint is the squared step length: h = ĥ + ‖x − x_k‖²', () => {
    const xk: [number, number] = [0.37, -0.81]
    const x: [number, number] = [1.1, 0.2]
    close(hFun(x), hHat(x, xk) + (x[0] - xk[0]) ** 2 + (x[1] - xk[1]) ** 2, 1e-12)
  })
  it('f14-1 left panel: box 0.5 gives x̃ = (1, −0.5), δ̂ = 0.5, δ = 0, rejected', () => {
    const t = scpTrial(0, [1, 0], 0.5, SCP_DEFAULTS)
    close(t.xTilde[0], 1, 1e-9)
    close(t.xTilde[1], -0.5, 1e-9)
    close(t.dHat, 0.5, 1e-9)
    close(t.delta, 0, 1e-9)
    expect(t.accepted).toBe(false)
    close(Math.hypot(...t.xTilde), Math.sqrt(1.25), 1e-12)
  })
  it('f14-1 right panel: box 0.25 gives x̃ = (1, −0.25), δ̂ = 0.25, δ = 0.125, accepted', () => {
    const t = scpTrial(1, [1, 0], 0.25, SCP_DEFAULTS)
    close(t.xTilde[1], -0.25, 1e-9)
    close(t.dHat, 0.25, 1e-9)
    close(t.delta, 0.125, 1e-9)
    expect(t.accepted).toBe(true)
    close(Math.hypot(...t.xTilde), Math.sqrt(1.0625), 1e-12)
  })
  it('reference table of Section 14.6 (λ = 2, α = 0.1, βs = 1.1, βf = 0.5)', () => {
    const s = scpRun(SCP_DEFAULTS, 9)
    const exp = [
      [0, [1, 0], 0.5, 1.0, 0.5, 0.0, false],
      [1, [1, 0], 0.25, 1.0, 0.25, 0.125, true],
      [2, [1, -0.25], 0.275, 0.875, 0.5, 0.3287, true],
      [3, [0.9, -0.525], 0.3025, 0.5462, 0.6978, 0.4144, true],
      [4, [0.676, -0.8275], 0.3327, 0.1319, 0.8023, 0.5116, true],
      [5, [0.3432, -1.0137], 0.366, -0.3797, 0.709, 0.4356, true],
      [6, [-0.0228, -1.0659], 0.4026, -0.8153, 0.6033, 0.2685, true],
      [7, [-0.4254, -0.9932], 0.4429, -1.0838, 0.5037, -0.0387, false],
      [8, [-0.4254, -0.9932], 0.2214, -1.0838, 0.3771, 0.2149, true],
    ] as const
    for (const [k, x, rho, ph, dh, d, acc] of exp) {
      const t = s.trials[k]
      close(t.x[0], x[0], 6e-5)
      close(t.x[1], x[1], 6e-5)
      close(t.rho, rho, 6e-5)
      close(t.phi, ph, 6e-5)
      close(t.dHat, dh, 6e-5)
      close(t.delta, d, 6e-5)
      expect(t.accepted).toBe(acc)
    }
    // f14-1's accepted path (the right-hand panel)
    F141_ACCEPTED_PATH.forEach((p, i) => {
      close(s.path[i][0], p[0], 6e-5)
      close(s.path[i][1], p[1], 6e-5)
    })
  })
  it('after 14 trial steps: x = (−0.67045, −0.74698), φ = −1.40247, 9 accepted and 5 rejected', () => {
    const s = scpRun(SCP_DEFAULTS, 14)
    expect(s.k).toBe(14)
    expect(s.trials.filter((t) => t.accepted)).toHaveLength(9)
    expect(s.trials.filter((t) => !t.accepted)).toHaveLength(5)
    close(s.x[0], -0.6705, 6e-5)
    close(s.x[1], -0.747, 6e-5)
    close(s.phi, -1.4025, 6e-5)
  })
  it('with λ = 0.5 (below the multiplier) the iterates settle at (−1, −1), off the circle', () => {
    const s = scpRun({ ...SCP_DEFAULTS, lambda: 0.5 }, 150)
    close(s.x[0], -1, 1e-3)
    close(s.x[1], -1, 1e-3)
    expect(Math.abs(norm2(s.x) - 1)).toBeGreaterThan(0.9)
  })
  it('λ = 2: the long run converges to the optimum value −√2', () => {
    const s = scpRun(SCP_DEFAULTS, 120)
    close(s.phi, -Math.SQRT2, 1e-3)
  })
  it('stall at the maximiser (0.70711, 0.70711): no predicted decrease, ρ untouched', () => {
    const x0: [number, number] = [1 / Math.SQRT2, 1 / Math.SQRT2]
    const s = scpRun({ ...SCP_DEFAULTS, x0, rho0: 0.3 }, 5)
    expect(s.stalled).toBe(true)
    expect(s.trials).toHaveLength(0)
    expect(s.rho).toBe(0.3)
  })
  it('history is limited to 200 trials; a vanished radius stops stepping', () => {
    const s = scpRun({ ...SCP_DEFAULTS, lambda: 0.5 }, 5000)
    expect(s.trials.length).toBeLessThanOrEqual(200)
    const tiny = scpRun({ ...SCP_DEFAULTS, rho0: 1e-10 }, 3)
    expect(tiny.exhausted).toBe(true)
    expect(tiny.trials).toHaveLength(0)
  })
  it('subproblem minimiser agrees with a brute-force grid search over the box', () => {
    const xk: [number, number] = [0.9, -0.525]
    const rho = 0.3025
    const best = solveSubproblem(xk, rho, 2)
    let gmin = Infinity
    const n = 300
    for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) {
      const x: [number, number] = [xk[0] - rho + (2 * rho * i) / n, xk[1] - rho + (2 * rho * j) / n]
      gmin = Math.min(gmin, x[0] + x[1] + 2 * Math.abs(hHat(x, xk)))
    }
    expect(best.value).toBeLessThanOrEqual(gmin + 1e-9)
    close(best.value, gmin, 2e-3)
  })
})

describe('UC08 ch14 f14-2: convex-concave procedure for x⁴ − 2x²', () => {
  it('numbers: φ(0.5) = f̂(0.5) = −0.4375; x⁺ = 0.7937; f̂(x⁺) = −0.69055; φ(x⁺) = −0.86307; extra decrease 0.17252', () => {
    close(ccpPhi(0.5), -0.4375, 1e-12)
    close(ccpHat(0.5, 0.5), -0.4375, 1e-12)
    const xp = ccpNext(0.5)
    close(xp, 0.7937, 5e-5)
    close(ccpHat(xp, 0.5), -0.69055, 5e-6)
    close(ccpPhi(xp), -0.86307, 5e-6)
    close(ccpHat(xp, 0.5) - ccpPhi(xp), 0.17252, 5e-6)
  })
  it('f̂ lies above φ everywhere (majorisation) and f̂ = x⁴ − 2x + 0.5 at x_k = 0.5', () => {
    for (let i = -200; i <= 200; i++) {
      const x = i / 100
      expect(ccpHat(x, 0.5)).toBeGreaterThanOrEqual(ccpPhi(x) - 1e-12)
      close(ccpHat(x, 0.5), x ** 4 - 2 * x + 0.5, 1e-12)
    }
  })
  it('iterates 0.5, 0.79370, 0.92587, 0.97465, 0.99148; x = 0 is a fixed point', () => {
    const it = ccpIterates()
    ;[0.5, 0.7937, 0.92587, 0.97465, 0.99148].forEach((v, i) => close(it[i], v, 5e-5))
    expect(ccpNext(0)).toBe(0)
    expect(ccpIterates(0)).toEqual([0, 0, 0, 0, 0])
  })
})

describe('UC08 ch14 f14-3: F(u, v) = |u + v| + 3|u − v|', () => {
  it('values: F(1,1) = 2, F(0,0) = 0, F(−1,1) = 6, F(2,1) = 6, F(1,1.2) = F(1.2,1) = 2.8', () => {
    expect(biconvexF(1, 1)).toBe(2)
    expect(biconvexF(0, 0)).toBe(0)
    expect(biconvexF(-1, 1)).toBe(6)
    expect(biconvexF(2, 1)).toBe(6)
    close(biconvexF(1, 1.2), 2.8, 1e-12)
    close(biconvexF(1.2, 1), 2.8, 1e-12)
  })
  it('contours are parallelograms on which F equals the level; F = 2 has vertices (±1, ±1) and (±1/3, ∓1/3)', () => {
    for (const c of F143_LEVELS) for (const p of biconvexContour(c)) close(biconvexF(p[0], p[1]), c, 1e-12)
    const f2 = biconvexContour(2)
    close(f2[1][0], 1 / 3, 1e-12)
    close(f2[1][1], -1 / 3, 1e-12)
  })
  it('each axis-parallel slice through (1, 1) has its minimum at 1 (coordinate-wise optimum)', () => {
    let best = Infinity
    let arg = 0
    for (let i = -3000; i <= 3000; i++) {
      const u = i / 1000
      const v = biconvexF(u, 1)
      if (v < best) { best = v; arg = u }
    }
    close(arg, 1, 1e-9)
    close(best, 2, 1e-12)
    expect(biconvexF(0, 0)).toBeLessThan(2)
  })
})

describe('UC08 ch14 i14-2: convex-concave steps for the smallest eigenvalue', () => {
  const P = I142_DEFAULT.P
  it('eigenvalues (5 ∓ √5)/2 and the smallest eigenvector (0.52573, −0.85065)', () => {
    const e = eig2(P)
    close(e.lmin, 1.38197, 1e-5)
    close(e.lmax, 3.61803, 1e-5)
    close(Math.abs(e.vmin![0]), 0.52573, 1e-5)
    close(Math.abs(e.vmin![1]), 0.85065, 1e-5)
    expect(e.vmin![0] * e.vmin![1]).toBeLessThan(0)
  })
  it('reference iterates: k = 1 (1, −0.5), k = 2 (0.75, −0.75), k = 3 (0.60714, −0.80952), k = 7 (0.52737, −0.84964)', () => {
    const p = eigPath(P, [1, 0], 7)
    const ref: [number, number[], number, number][] = [
      [0, [1, 0], 1, 3],
      [1, [1, -0.5], 1.11803, 2.5],
      [2, [0.75, -0.75], 1.06066, 1.6875],
      [3, [0.60714, -0.80952], 1.0119, 1.43353],
      [7, [0.52737, -0.84964], 1.000005, 1.381988],
    ]
    for (const [k, x, n, q] of ref) {
      close(p[k][0], x[0], 1e-5)
      close(p[k][1], x[1], 1e-5)
      close(Math.hypot(...p[k]), n, 2e-5)
      close(quad(P, p[k]), q, 2e-5)
    }
  })
  it('feasibility: ‖x⁺‖ ≥ 1 and x_kᵀx⁺ ≥ β_k for random starts; the energy decreases after the first step', () => {
    let seed = 7
    const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648)
    for (let i = 0; i < 100; i++) {
      const x: [number, number] = [(rnd() - 0.5) * 6, (rnd() - 0.5) * 6]
      const nx = eigStep(P, x)!
      const beta = (1 + norm2(x)) / 2
      expect(Math.hypot(...nx)).toBeGreaterThanOrEqual(1 - 1e-12)
      expect(x[0] * nx[0] + x[1] * nx[1]).toBeGreaterThanOrEqual(beta - 1e-12)
    }
    const path = eigPath(P, [1, 0], 10)
    for (let k = 1; k < path.length - 1; k++) expect(quad(P, path[k + 1])).toBeLessThanOrEqual(quad(P, path[k]) + 1e-12)
  })
  it('small-norm start (0.2, 0) jumps out to (2.6, −1.3)', () => {
    const p = eigPath(P, [0.2, 0], 2)
    close(p[1][0], 2.6, 1e-4)
    close(p[1][1], -1.3, 1e-4)
    close(quad(P, p[1]), 16.9, 1e-3)
    close(p[2][0], 1.2115, 1e-4)
    close(p[2][1], -1.2115, 1e-4)
  })
  it('start (1, 1)/√2 for P = [[2, 1], [1, 2]] stays on the eigenvector of eigenvalue 3', () => {
    const P2 = { p11: 2, p12: 1, p22: 2 }
    const s = 1 / Math.SQRT2
    const e = eig2(P2)
    close(e.lmax, 3, 1e-12)
    const nx = eigStep(P2, [s, s])!
    close(nx[0], s, 1e-12)
    close(nx[1], s, 1e-12)
    const off = eigPath(P2, [1, 1], 1)[1]
    close(off[0], 0.75, 1e-12)
    expect(sinAngle([s, s], e.vmax!)).toBeLessThan(1e-12)
  })
  it('edge cases: x = 0 has no step; a non-positive-definite P is rejected', () => {
    expect(eigStep(P, [0, 0])).toBeNull()
    expect(isPD({ p11: 1, p12: 2, p22: 1 })).toBe(false)
    expect(isPD({ p11: -1, p12: 0, p22: 3 })).toBe(false)
    expect(isPD(P)).toBe(true)
    expect(eigStep({ p11: 1, p12: 2, p22: 1 }, [1, 0])).toBeNull()
  })
  it('angle to the smallest eigenvector shrinks along the path; level ellipses satisfy xᵀPx = c', () => {
    const e = eig2(P)
    const path = eigPath(P, [1, 0], 6)
    const ang = path.map((x) => angleDeg(x, e.vmin!))
    for (let k = 1; k < ang.length; k++) expect(ang[k]).toBeLessThan(ang[k - 1])
    for (const x of levelEllipse(P, 3)) close(quad(P, x), 3, 1e-9)
    expect(angleDeg([1, 0], [0, 1])).toBeCloseTo(90, 9)
  })
})
