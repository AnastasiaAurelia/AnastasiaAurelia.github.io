import { describe, expect, it } from 'vitest'
import {
  CVAR_01,
  PF_CORNER,
  TRUE_TAIL,
  VAR_01,
  bestExp,
  bestHinge,
  cantelliBound,
  coverageErr,
  exactTail,
  expBound,
  hingeBound,
  hoeffdingBound,
  kappaCvar,
  kappaExact,
  kappaMgf,
  logSpace,
  methodResult,
  signAxisMax,
  signFacts,
} from '../uc08/math-ch18'

const d = (v: number, n = 4) => Number(v.toFixed(n))

describe('UC08 ch18 f18-1: majorant bounds for Z ~ N(−2, 1)', () => {
  it('hinge and exponential check values', () => {
    const h: [number, number][] = [[0.3, 0.061], [0.5, 0.0586], [1, 0.0833], [2, 0.1995], [3, 0.3611], [4, 0.5021]]
    const e: [number, number][] = [[0.3, 0.3292], [0.5, 0.1353], [1, 0.2231], [2, 0.4169], [3, 0.5427], [4, 0.6258]]
    for (const [a, v] of h) expect(d(hingeBound(a))).toBe(v)
    for (const [a, v] of e) expect(d(expBound(a))).toBe(v)
  })
  it('minima and the true value', () => {
    const bh = bestHinge()
    const be = bestExp()
    expect([d(bh.x), d(bh.f)]).toEqual([0.4281, 0.058])
    expect([d(be.x), d(be.f)]).toEqual([0.5, 0.1353])
    expect(d(TRUE_TAIL)).toBe(0.0228)
    expect(bh.f).toBeGreaterThan(TRUE_TAIL)
  })
})

describe('UC08 ch18 f18-2 / f18-3: VaR, CVaR and the three multipliers', () => {
  it('VaR and CVaR of N(0, 1) at the worst 10 %', () => {
    expect(d(VAR_01)).toBe(1.2816)
    expect(d(CVAR_01)).toBe(1.755)
  })
  it('check values', () => {
    const rows: [number, number, number, number][] = [
      [0.5, 0, 0.7979, 1.1774],
      [0.1, 1.2816, 1.755, 2.146],
      [0.05, 1.6449, 2.0627, 2.4477],
      [0.01, 2.3263, 2.6652, 3.0349],
      [0.001, 3.0902, 3.3671, 3.7169],
      [1e-6, 4.7534, 4.9483, 5.2565],
    ]
    for (const [eps, ex, cv, mg] of rows) {
      expect(Math.abs(d(kappaExact(eps)))).toBe(ex)
      expect(d(kappaCvar(eps))).toBe(cv)
      expect(d(kappaMgf(eps))).toBe(mg)
    }
  })
  it('ordering exact < CVaR < MGF on the whole axis', () => {
    for (const e of logSpace(1e-6, 0.49, 200)) {
      expect(kappaExact(e)).toBeLessThan(kappaCvar(e))
      expect(kappaCvar(e)).toBeLessThan(kappaMgf(e))
    }
  })
})

describe('UC08 ch18 i18-1: two-asset portfolio', () => {
  it('corner threshold c/√a', () => expect(d(PF_CORNER)).toBe(0.6667))
  it('defaults at eps = 0.05', () => {
    const [ex, cv, mg] = (['exact', 'cvar', 'mgf'] as const).map((m) => methodResult(m, 0.05))
    expect([d(ex.kappa), d(ex.theta), d(ex.t), d(ex.mean), d(ex.sd)]).toEqual([1.6449, 0.2912, 0.9814, 1.0633, 0.0498])
    expect(d(ex.failure, 5)).toBe(0.05)
    expect(d(ex.ratio, 2)).toBe(1)
    expect([d(cv.kappa), d(cv.theta), d(cv.t)]).toEqual([2.0627, 0.2589, 0.961])
    expect(d(cv.failure, 5)).toBe(0.01957)
    expect(d(cv.ratio, 2)).toBe(2.55)
    expect([d(mg.kappa), d(mg.theta), d(mg.t)]).toEqual([2.4477, 0.2401, 0.9425])
    expect(d(mg.failure, 6)).toBe(0.007188)
    expect(d(mg.ratio, 2)).toBe(6.96)
  })
  it('other eps values', () => {
    const at = (eps: number) => (['exact', 'cvar', 'mgf'] as const).map((m) => methodResult(m, eps))
    expect(at(0.01).map((r) => d(r.theta))).toEqual([0.2453, 0.2322, 0.2214])
    expect(at(0.01).map((r) => d(r.t))).toEqual([0.9483, 0.9321, 0.9147])
    expect(at(0.1).map((r) => d(r.theta))).toEqual([0.3423, 0.2809, 0.2542])
    expect(at(0.1).map((r) => d(r.t))).toEqual([1, 0.976, 0.9569])
    expect(at(0.5).map((r) => d(r.theta))).toEqual([1, 0.5781, 0.3656])
    expect(at(0.5).map((r) => d(r.t))).toEqual([1.12, 1.0284, 1.0055])
  })
  it('corner and zero-kappa states, never NaN', () => {
    const r = methodResult('exact', 0.5)
    expect(r.zeroKappa).toBe(true)
    expect(r.corner).toBe(true)
    expect(methodResult('exact', 0.26).corner).toBe(true)
    expect(methodResult('exact', 0.25).corner).toBe(false)
    for (const e of [0.001, 0.2525, 0.5]) for (const m of ['exact', 'cvar', 'mgf'] as const) {
      const x = methodResult(m, e)
      for (const v of [x.kappa, x.theta, x.t, x.mean, x.sd, x.failure, x.ratio]) expect(Number.isFinite(v)).toBe(true)
    }
  })
})

describe('UC08 ch18 i18-2: tail bounds for a sum of random signs', () => {
  it('defaults n = 50, t = 15', () => {
    const f = signFacts(50, 15)
    expect(d(f.exact, 5)).toBe(0.01642)
    expect(d(f.hoeffding)).toBe(0.1054)
    expect(d(f.cantelli)).toBe(0.1818)
    expect(d(f.normal, 5)).toBe(0.01695)
    expect(Number(f.ratio!.toPrecision(2))).toBe(6.4)
    expect(f.normalBelow).toBe(false)
  })
  it('exact tail by direct summation, t = 0 and t > n', () => {
    expect(exactTail(4, 2)).toBeCloseTo(5 / 16, 12) // S ≥ 2: K ≥ 3 → (4 + 1)/16
    expect(exactTail(10, 0)).toBeGreaterThan(0.5)
    expect(hoeffdingBound(10, 0)).toBe(1)
    expect(cantelliBound(10, 0)).toBe(1)
    const over = signFacts(5, 6)
    expect(over.exact).toBe(0)
    expect(over.exceeds).toBe(true)
    expect(over.ratio).toBeNull()
    expect(signFacts(200, 200).exact).toBeCloseTo(Math.pow(2, -200), 70)
  })
  it('Hoeffding and Cantelli are upper bounds; the normal approximation can be below the truth', () => {
    for (const n of [1, 7, 50, 200]) {
      for (let t = 1; t <= n; t += Math.max(1, Math.floor(n / 9))) {
        const f = signFacts(n, t)
        expect(f.hoeffding).toBeGreaterThanOrEqual(f.exact - 1e-15)
        expect(f.cantelli).toBeGreaterThanOrEqual(f.exact - 1e-15)
      }
    }
    expect(signFacts(200, 60).normalBelow).toBe(true)
  })
  it('axis end', () => {
    expect(signAxisMax(50)).toBe(29)
    expect(signAxisMax(1)).toBe(1)
    expect(signAxisMax(200)).toBe(57)
  })
})

describe('UC08 ch18 f18-4: coverage data', () => {
  it('error bars', () => {
    expect(d(coverageErr(0.5), 3)).toBe(0.015)
    expect(d(coverageErr(0.95), 3)).toBe(0.007)
  })
})
