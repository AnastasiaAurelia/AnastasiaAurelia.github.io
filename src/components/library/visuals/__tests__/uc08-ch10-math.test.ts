import { describe, expect, it } from 'vitest'
import {
  FC_OPT,
  GRID_LIMITS,
  checkFn,
  consensusRun,
  dosePenalty,
  flowRun,
  gridRun,
  I101_REFERENCE,
  iterationsToTol,
  proxCheck,
  proxDose,
  rhoRun,
} from '../uc08/math-ch10'

const r4 = (v: number) => Number(v.toFixed(4)) + 0

describe('UC08 ch10 f10-1: consensus ADMM (Worked example 10.3)', () => {
  const rows = consensusRun(10)
  it('matches the tabulated x, z, u, v', () => {
    expect(rows[1]).toMatchObject({ x: 1.5, z: 0, u: 1.5, v: 1.5 })
    expect(rows[2]).toMatchObject({ x: 0.75, z: 0.25, u: 2, v: 2.25 })
    expect(rows[3]).toMatchObject({ x: 0.625, z: 0.625, u: 2, v: 2.625 })
    expect(rows[4].x).toBeCloseTo(0.8125, 12)
    expect(rows[5].v).toBeCloseTo(2.90625, 12)
  })
  it('residual vanishes at k = 3 while x is still far from 1; error then halves', () => {
    expect(rows.map((r) => r.res!).slice(1, 4)).toEqual([1.5, 0.5, 0])
    for (let k = 3; k < 10; k++) {
      expect(rows[k].u).toBe(2)
      expect((1 - rows[k + 1].x!) / (1 - rows[k].x!)).toBeCloseTo(0.5, 12)
    }
  })
})

describe('UC08 ch10 f10-2: flow control (Worked example 10.5)', () => {
  const rows = flowRun(8)
  it('optimum 1 − 1/√3', () => expect(FC_OPT).toBeCloseTo(0.42265, 5))
  it('matches the table rows k = 1, 2, 3, 5, 8', () => {
    const exp: Record<number, number[]> = { 1: [0.5, 0, 0.5, 0], 2: [0.3934, 0.3038, 0.5896, 0.3038], 3: [0.4149, 0.3852, 0.6193, 0.3852], 5: [0.4219, 0.4186, 0.6324, 0.4186], 8: [0.4226, 0.4225, 0.6339, 0.4225] }
    for (const [k, e] of Object.entries(exp)) {
      const r = rows[Number(k) - 1]
      expect([r4(r.fc1), r4(r.fc2), r4(r.u), r4(r.min)]).toEqual(e)
    }
  })
  it('group 2 copy climbs from below; the feasible minimum is group 2 copy at every k', () => {
    for (let i = 0; i < 8; i++) {
      expect(rows[i].fc2).toBeLessThanOrEqual(FC_OPT + 1e-12)
      expect(rows[i].min).toBe(rows[i].fc2)
      if (i > 0) expect(rows[i].fc2).toBeGreaterThan(rows[i - 1].fc2)
    }
    expect(rows[1].fc1).toBeLessThan(FC_OPT)
  })
})

describe('UC08 ch10 f10-3: smart grid', () => {
  const rows = gridRun(8)
  it('k = 0 row and the table k = 1..5', () => {
    expect(rows[0]).toMatchObject({ p1: 0, p2: 0, u: 0 })
    expect(rows[0].pbar).toBe(2)
    const exp = [[-0.6667, -0.5, 1.6111, 1.6111], [-1.2963, -1.3611, 1.1142, 2.7253], [-1.7119, -2.1003, 0.7293, 3.4546], [-1.9652, -2.6421, 0.4642, 3.9188], [-2.1161, -3.0125, 0.2905, 4.2092]]
    exp.forEach((e, i) => {
      const r = rows[i + 1]
      expect([r4(r.p1), r4(r.p2), r4(r.pbar), r4(r.u)]).toEqual(e)
    })
  })
  it('converges to p1* = −7/3, p2* = −11/3, u* = 14/3', () => {
    const far = gridRun(300)[300]
    expect(far.p1).toBeCloseTo(GRID_LIMITS.p1, 6)
    expect(far.p2).toBeCloseTo(GRID_LIMITS.p2, 6)
    expect(far.u).toBeCloseTo(GRID_LIMITS.u, 6)
  })
})

describe('UC08 ch10 f10-4 / f10-5: proximal operators', () => {
  it('dose prox at the five marked points and its pieces', () => {
    for (const [v, e] of [[1, 1.5], [1.8, 2], [2.5, 2.5], [3.2, 3], [4, 3.5]]) expect(proxDose(v)).toBeCloseTo(e, 12)
    expect(proxDose(1.5)).toBe(2)
    expect(proxDose(3.5)).toBe(3)
  })
  it('dose prox minimises φ(t) + (t − v)²/(2λ) (brute force)', () => {
    for (const v of [0, 0.7, 1.4, 1.9, 2.4, 3.1, 3.4, 4.6, 5]) {
      let best = 0
      let bv = Infinity
      for (let i = 0; i <= 60000; i++) {
        const t = -2 + (i * 10) / 60000
        const val = dosePenalty(t) + (t - v) ** 2 / (2 * 0.5)
        if (val < bv) { bv = val; best = t }
      }
      expect(proxDose(v)).toBeCloseTo(best, 3)
    }
  })
  it('check-function prox: marked points, dead interval, α = 1/2 is soft thresholding', () => {
    expect(proxCheck(3)).toBeCloseTo(2.3, 12)
    expect(proxCheck(0.5)).toBe(0)
    expect(proxCheck(-2)).toBeCloseTo(-1.7, 12)
    expect(proxCheck(-0.3)).toBeCloseTo(0, 12)
    expect(proxCheck(0.7)).toBeCloseTo(0, 12)
    for (const v of [-3, -0.2, 0.1, 2]) {
      const s = Math.sign(v) * Math.max(Math.abs(v) - 0.5, 0)
      expect(proxCheck(v, 0.5, 1)).toBeCloseTo(s, 12)
    }
    expect(checkFn(2)).toBeCloseTo(1.4, 12)
    expect(checkFn(-2)).toBeCloseTo(0.6, 12)
  })
})

describe('UC08 ch10 i10-1: ρ and the iteration count', () => {
  it('reference table N(ρ)', () => {
    for (const [rho, n] of Object.entries(I101_REFERENCE)) expect(iterationsToTol(Number(rho))).toBe(n)
  })
  it('extra verified values', () => {
    expect([0.1, 0.5, 2, 8, 50].map(iterationsToTol)).toEqual([8, 8, 14, 37, 193])
  })
  it('default ρ = 1 reaches x* = 2.75 and never produces NaN', () => {
    const r = rhoRun(1)
    expect(r.N).toBe(10)
    expect(Math.abs(r.z[9] - 2.75)).toBeLessThan(1e-6)
    expect(r.err.every(Number.isFinite)).toBe(true)
  })
  it('a very large ρ does not reach the tolerance within 200 iterations (reported as null)', () => {
    expect(iterationsToTol(1e4)).toBeNull()
  })
})
