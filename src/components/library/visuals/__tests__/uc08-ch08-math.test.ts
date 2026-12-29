import { describe, expect, it } from 'vitest'
import {
  F82_NUSTAR,
  F82_PSTAR,
  F82_YSTAR,
  delayConj,
  delayCost,
  delayFlow,
  dualG,
  g1,
  g2,
  gSum,
  lamStar,
  pStar,
  phi1,
  phi2,
  rateOptimum,
  runPlants,
  runRate,
  slackLinks,
  stableLimit,
  triG,
  triRun,
  xStar,
} from '../uc08/math-ch08'

const d = (v: number, n = 4) => Number(v.toFixed(n))

describe('UC08 ch8 f8-2 (Example 8.3)', () => {
  it('both extreme values are 32/7', () => {
    expect(phi1(F82_YSTAR) + phi2(F82_YSTAR)).toBeCloseTo(F82_PSTAR, 12)
    expect(g1(F82_NUSTAR) + g2(F82_NUSTAR)).toBeCloseTo(F82_PSTAR, 12)
    expect(gSum(F82_NUSTAR)).toBeCloseTo(F82_PSTAR, 12)
    expect([d(phi1(F82_YSTAR)), d(phi2(F82_YSTAR))]).toEqual([2.6122, 1.9592])
    expect([d(g1(F82_NUSTAR)), d(g2(F82_NUSTAR))]).toEqual([-7.1837, 11.7551])
    expect(F82_PSTAR).toBeCloseTo(4.5714, 4)
  })
  it('weak duality: g ≤ p⋆ everywhere, φ₁ + φ₂ ≥ p⋆ everywhere', () => {
    for (let i = 0; i <= 60; i++) {
      expect(gSum(-5 + i * 0.1)).toBeLessThanOrEqual(F82_PSTAR + 1e-12)
      expect(phi1(i * 0.13) + phi2(i * 0.13)).toBeGreaterThanOrEqual(F82_PSTAR - 1e-12)
    }
  })
})

describe('UC08 ch8 i8-1 two plants', () => {
  it('closed forms at D = 10', () => {
    expect(d(pStar(10))).toBe(66.6667)
    expect(d(lamStar(10))).toBe(13.3333)
    expect(xStar(10).map((v) => d(v))).toEqual([6.6667, 3.3333])
    expect(dualG(10, lamStar(10))).toBeCloseTo(pStar(10), 10)
  })
  it('default dual readouts at K = 5', () => {
    const r = runPlants('dual', 10, 1, 5)
    const s = r.states[4]
    expect(d(s.v)).toBe(13.2813)
    expect(d(s.x1 + s.x2)).toBe(9.9609)
    expect(d(s.unmet as number)).toBe(0.0391)
    expect(d(s.bound as number)).toBe(66.6656)
    expect(d(s.cost)).toBe(66.6668)
    expect(d(s.cost - (s.bound as number))).toBe(0.0011)
    expect(r.states.slice(0, 3).map((q) => q.v)).toEqual([0, 10, 10 + 2.5])
    expect(r.divergedAt).toBeNull()
    expect(r.tooLarge).toBe(false)
  })
  it('dual feasible companion allocations sum to D and bounds sandwich p⋆', () => {
    const r = runPlants('dual', 10, 1, 40)
    for (const s of r.states) {
      expect(s.a1 + s.a2).toBeCloseTo(10, 12)
      expect(s.bound as number).toBeLessThanOrEqual(pStar(10) + 1e-9)
      expect(s.cost).toBeGreaterThanOrEqual(pStar(10) - 1e-9)
    }
  })
  it('default primal readouts at K = 5', () => {
    const r = runPlants('primal', 10, 0.1, 5)
    const s = r.states[4]
    expect(d(s.v)).toBe(-1.624)
    expect(d(s.cost)).toBe(66.6721)
    expect(d(s.cost - pStar(10))).toBe(0.0055)
    expect(r.states.map((q) => q.v.toFixed(4))).toEqual(['0.0000', '-1.0000', '-1.4000', '-1.5600', '-1.6240'])
    expect(r.states.map((q) => d(q.cost, 4))).toEqual([75, 68, 66.88, 66.7008, 66.6721])
    expect(r.states.every((q) => q.x1 + q.x2 >= 10 - 1e-12)).toBe(true)
  })
  it('stability thresholds 8/3 (dual) and 1/3 (primal)', () => {
    expect(stableLimit('dual')).toBeCloseTo(8 / 3, 12)
    expect(stableLimit('primal')).toBeCloseTo(1 / 3, 12)
    const ok = runPlants('dual', 10, 2.5, 40)
    expect(Math.abs(ok.states[39].v - lamStar(10))).toBeLessThan(0.1)
    const bad = runPlants('dual', 10, 2.8, 40)
    expect(bad.tooLarge).toBe(true)
    expect(Math.abs(bad.states[bad.states.length - 1].v - lamStar(10))).toBeGreaterThan(1)
    expect(runPlants('primal', 10, 0.3, 40).tooLarge).toBe(false)
    expect(runPlants('primal', 10, 0.34, 40).tooLarge).toBe(true)
  })
  it('price clipped at zero: demand already met (tiny D, large step)', () => {
    const r = runPlants('dual', 2, 3, 6)
    expect(r.states.every((s) => s.v >= 0)).toBe(true)
    expect(r.states.some((s) => s.clipped)).toBe(true)
  })
  it('primal with an allocation outside the useful range clamps the output at 0', () => {
    const r = runPlants('primal', 10, 0.3, 40)
    expect(r.states.every((s) => s.x1 >= 0 && s.x2 >= 0 && Number.isFinite(s.cost))).toBe(true)
    const big = runPlants('primal', 10, 3, 30)
    expect(big.states.some((s) => s.negative)).toBe(true)
  })
  it('stops a diverging run at 1e9 and never yields NaN', () => {
    const r = runPlants('primal', 20, 3, 40)
    for (const s of r.states) for (const v of [s.v, s.cost, s.x1, s.x2]) expect(Number.isFinite(v)).toBe(true)
    const q = runPlants('dual', 20, 3, 40)
    for (const s of q.states) for (const v of [s.v, s.cost, s.bound as number]) expect(Number.isFinite(v)).toBe(true)
  })
})

describe('UC08 ch8 f8-4 / i8-2 rate control (Example 8.7)', () => {
  const run = runRate(0.5, 40)
  it('table of Example 8.7', () => {
    const tab: Record<number, [number[], number[], number, number, number]> = {
      0: [[1, 1], [0.5, 1, 1], -0.6931, -1.2164, 0.5],
      1: [[1.25, 0.75], [0.5, 0.8, 1.3333], -0.8786, -1.0663, 0.3],
      2: [[1.4, 0.6667], [0.4839, 0.7143, 1.5], -0.9236, -1.0104, 0.1982],
      5: [[1.6098, 0.6452], [0.4435, 0.6212, 1.55], -0.9509, -0.973, 0.0646],
      10: [[1.7046, 0.6363], [0.4272, 0.5867, 1.5716], -0.9546, -0.9586, 0.0139],
      20: [[1.7305, 0.6341], [0.4229, 0.5779, 1.577], -0.9548, -0.955, 0.0008],
    }
    for (const [k, [lam, f, up, lo, viol]] of Object.entries(tab)) {
      const s = run.states[Number(k)]
      expect(s.lam.map((v) => d(v))).toEqual(lam)
      expect((s.f as number[]).map((v) => d(v))).toEqual(f)
      expect(d(s.upper as number)).toBe(up)
      expect(d(s.lower as number)).toBe(lo)
      expect(d(s.viol as number)).toBe(viol)
    }
  })
  it('optimum U⋆ = −0.9548 and the sandwich lower ≤ U⋆ ≤ upper', () => {
    const o = rateOptimum([1, 2])
    expect(d(o.U)).toBe(-0.9548)
    expect(o.lam[0]).toBeCloseTo(Math.sqrt(3), 10)
    expect(o.lam[1]).toBeCloseTo((3 - Math.sqrt(3)) / 2, 10)
    expect(o.f[0]).toBeCloseTo(1 - 1 / Math.sqrt(3), 10)
    for (const s of run.states) {
      expect(s.lower as number).toBeLessThanOrEqual(o.U + 1e-9)
      expect(s.upper as number).toBeGreaterThanOrEqual(o.U - 1e-9)
    }
  })
  it('gaps: 0.5232 at k = 0 and 0.0041 at k = 10', () => {
    const gap = (k: number) => (run.states[k].upper as number) - (run.states[k].lower as number)
    expect(d(gap(0))).toBe(0.5232)
    expect(d(gap(10))).toBe(0.0041)
  })
  it('step sizes: α = 0.1 slow, α = 1 jumps, α = 2 hits a zero price at the first update', () => {
    expect(d(runRate(0.1, 60).states[5].upper as number)).toBe(-0.8551)
    expect(d(runRate(0.1, 60).states[60].upper as number)).toBe(-0.9546)
    expect(runRate(1, 5).states.map((s) => d(s.upper as number))).toEqual([-0.6931, -0.9055, -0.825, -0.8247, -0.3553, -0.9173])
    const r = runRate(2, 10)
    expect(r.stoppedAt).toBe(1)
    expect(r.states[1].lam).toEqual([2, 0])
    expect(r.states[1].zero).toBe(true)
    expect(r.states[1].f).toBeNull()
  })
  it('best upper bound is non-increasing', () => {
    const r = runRate(1, 40)
    for (let i = 1; i < r.states.length; i++) expect(r.states[i].best as number).toBeLessThanOrEqual(r.states[i - 1].best as number)
  })
  it('the optimum for other capacities keeps both prices positive (no slack link exists in this problem)', () => {
    for (const c of [[1, 4], [0.3, 3], [3, 0.3], [2, 2]] as [number, number][]) {
      const o = rateOptimum(c)
      expect(o.lam[0]).toBeGreaterThan(0)
      expect(o.lam[1]).toBeGreaterThan(0)
      expect(slackLinks(o.lam)).toEqual([false, false])
      expect(o.f[0] + o.f[1]).toBeCloseTo(c[0], 9)
      expect(o.f[0] + o.f[2]).toBeCloseTo(c[1], 9)
    }
  })
  it('default readouts at K = 10 and exact initial point', () => {
    const s = run.states[10]
    expect(s.lam.map((v) => d(v))).toEqual([1.7046, 0.6363])
    expect(s.f?.map((v) => d(v))).toEqual([0.4272, 0.5867, 1.5716])
    expect(d(s.viol as number)).toBe(0.0139)
  })
})

describe('UC08 ch8 f8-5 resistive triangle', () => {
  it('optimal potentials give g = p⋆ = 1.5', () => {
    expect(triG([1.5, 1, 0])).toBeCloseTo(1.5, 12)
    expect(triG([0.5, 0, -0.5])).toBeLessThanOrEqual(1.5)
  })
  it('dual iterates g(ν(k)) for α = 0.5', () => {
    expect(triRun(0.5, 8).map((v) => d(v))).toEqual([0, 1.25, 1.4375, 1.4844, 1.4961, 1.499, 1.4998, 1.4999, 1.5])
    expect(triRun(0.5, 8).every((v) => v <= 1.5 + 1e-12)).toBe(true)
  })
})

describe('UC08 ch8 f8-6 queueing delay', () => {
  it('cost, conjugate and flow at the marked points', () => {
    expect(delayCost(0.5)).toBe(1)
    expect(delayConj(4)).toBeCloseTo(1, 12)
    expect(delayFlow(4)).toBeCloseTo(0.5, 12)
    expect(delayFlow(25)).toBeCloseTo(0.8, 12)
    expect(delayConj(1)).toBe(0)
    expect(delayConj(-1)).toBe(0)
    expect(delayFlow(1)).toBe(0)
    expect(delayFlow(0.3, 2)).toBe(0)
    expect(delayFlow(0.5, 2)).toBe(0)
    expect(d(delayFlow(1, 2))).toBe(0.5858)
    expect(d(delayFlow(2, 2))).toBe(1)
  })
  it('no kink at 1/c: derivative of the conjugate vanishes at the threshold', () => {
    const h = 1e-6
    expect((delayConj(1 + h) - delayConj(1)) / h).toBeLessThan(1e-5)
    expect(delayFlow(1 + 1e-9)).toBeLessThan(1e-4)
  })
})
