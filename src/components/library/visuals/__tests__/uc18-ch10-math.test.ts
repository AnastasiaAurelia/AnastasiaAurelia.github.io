import { describe, expect, it } from 'vitest'
import { BASE10, CONF_SHOCK, MARKUP_SHOCK, SLUMP, adOutput, adPrice, asPrice, derive, expectationPath, isRate10, lmRate10, runToMedium, shortRun, zlbPrice, type Econ, type ShortRun } from '../uc18/math-ch10'

const ok = (p: Econ, Pe = 1, floor = true): ShortRun => {
  const r = shortRun(p, Pe, floor)
  if (!r.ok) throw new Error(r.reason)
  return r.v
}
const medium = (p: Econ, floor = true, lambda = 1): ShortRun => {
  const Pe = runToMedium(p, floor, lambda, 1).at(-1) ?? 1
  return ok(p, Pe, floor)
}

describe('UC18 ch10 — baseline', () => {
  it('derived constants', () => {
    const d = derive(BASE10)
    expect(d.A).toBe(550)
    expect(d.D).toBeCloseTo(0.5, 12)
    expect(d.a).toBeCloseTo(1100, 9)
    expect(d.b).toBeCloseTo(800, 9)
    expect(d.un).toBeCloseTo(0.05, 12)
    expect(d.k).toBeCloseTo(100, 9)
    expect(d.Yn).toBeCloseTo(1900, 9)
    expect(d.r).toBeCloseTo(0.1111, 4)
    expect(d.Pstar).toBeCloseTo(1, 12)
  })
  it('equilibrium Y 1900, P 1, i 3, C 1190, I 310, S 460', () => {
    const v = ok(BASE10)
    expect(v.P).toBeCloseTo(1, 12)
    expect(v.Y).toBeCloseTo(1900, 9)
    expect(v.i).toBeCloseTo(3, 9)
    expect(v.C).toBeCloseTo(1190, 9)
    expect(v.I).toBeCloseTo(310, 9)
    expect(v.S).toBeCloseTo(460, 9)
  })
})

describe('UC18 ch10 — f10-1, f10-2 points', () => {
  it('AS points', () => {
    const k = derive(BASE10).k
    expect(asPrice(k, 1, 1800)).toBeCloseTo(0.5, 12)
    expect(asPrice(k, 1, 1950)).toBeCloseTo(2, 12)
    expect(asPrice(k, 1, 1966.7)).toBeCloseTo(3, 2)
    expect(asPrice(k, 1.2, 1800)).toBeCloseTo(0.6, 12)
    expect(asPrice(k, 1.2, 1950)).toBeCloseTo(2.4, 12)
    expect(asPrice(k, 1.2, 1960)).toBeCloseTo(3, 12)
    expect(asPrice(k, 1, 2000)).toBeNull()
  })
  it('IS-LM equilibria for three prices lie on AD', () => {
    const d = derive(BASE10)
    for (const [P, Y, i] of [[0.9, 1988.89, 2.111], [1, 1900, 3], [1.25, 1740, 4.6]] as const) {
      expect(adOutput(d, P)).toBeCloseTo(Y, 1)
      expect(isRate10(BASE10, d, Y)).toBeCloseTo(i, 2)
      expect(lmRate10(BASE10.M, P, adOutput(d, P))).toBeCloseTo(i, 3)
      expect(adPrice(d, adOutput(d, P))).toBeCloseTo(P, 9)
    }
    expect(adPrice(d, 1100)).toBeNull()
  })
  it('LM(P = 0.9) crosses i = 0 at Y = 1777.8', () => {
    expect(lmRate10(800, 0.9, 1777.78)).toBeCloseTo(0, 3)
  })
})

describe('UC18 ch10 — f10-3 confidence shock (c0 = 170)', () => {
  it('short run', () => {
    const v = ok(CONF_SHOCK)
    expect(v.P).toBeCloseTo(0.9375, 4)
    expect(v.Y).toBeCloseTo(1893.33, 2)
    expect(v.i).toBeCloseTo(1.867, 3)
    expect(v.C).toBeCloseTo(1156, 2)
    expect(v.I).toBeCloseTo(337.33, 2)
    expect(v.S).toBeCloseTo(487.33, 2)
  })
  it('medium run and ratio', () => {
    const d = derive(CONF_SHOCK)
    expect(d.A).toBe(520)
    expect(d.r).toBeCloseTo(0.1042, 4)
    expect(d.Pstar).toBeCloseTo(0.9302, 4)
    const v = medium(CONF_SHOCK)
    expect(v.P).toBeCloseTo(0.9302, 4)
    expect(v.Y).toBeCloseTo(1900, 1)
    expect(v.i).toBeCloseTo(1.8, 2)
    expect(v.I).toBeCloseTo(340, 1)
    expect(v.S).toBeCloseTo(490, 1)
    expect(v.C).toBeCloseTo(1160, 1)
  })
  it('chapter table: P_t = 0.9375, 0.9310, … and Y_1 = 1899.30', () => {
    const path = expectationPath(CONF_SHOCK, true, 1, 4)
    const prices = path.map((Pe) => ok(CONF_SHOCK, Pe).P)
    expect(prices[0]).toBeCloseTo(0.9375, 4)
    expect(prices[1]).toBeCloseTo(0.931, 4)
    expect(ok(CONF_SHOCK, path[1]).Y).toBeCloseTo(1899.3, 1)
    expect(path[3]).toBeCloseTo(0.9303, 4)
    expect(prices[3]).toBeCloseTo(0.9302, 4)
  })
})

describe('UC18 ch10 — other shocks', () => {
  it('G = 420', () => {
    const v = ok({ ...BASE10, G: 420 })
    expect(v.P).toBeCloseTo(1.0465, 4)
    expect(v.Y).toBeCloseTo(1904.44, 2)
    expect(v.i).toBeCloseTo(3.756, 3)
    expect(v.I).toBeCloseTo(291.78, 2)
    const m = medium({ ...BASE10, G: 420 })
    expect(m.P).toBeCloseTo(1.0526, 4)
    expect(m.i).toBeCloseTo(3.8, 2)
    expect(m.I).toBeCloseTo(290, 1)
  })
  it('M = 880', () => {
    const v = ok({ ...BASE10, M: 880 })
    expect(v.P).toBeCloseTo(1.0889, 4)
    expect(v.Y).toBeCloseTo(1908.16, 2)
    const m = medium({ ...BASE10, M: 880 })
    expect(m.P).toBeCloseTo(1.1, 4)
    expect(m.Y).toBeCloseTo(1900, 1)
    expect(m.i).toBeCloseTo(3, 2)
  })
  it('markup shock m = 0.375 (f10-4)', () => {
    const d = derive(MARKUP_SHOCK)
    expect(d.un).toBeCloseTo(0.055, 12)
    expect(d.k).toBeCloseTo(110, 9)
    expect(d.Yn).toBeCloseTo(1890, 9)
    const v = ok(MARKUP_SHOCK)
    expect(v.P).toBeCloseTo(1.0111, 4)
    expect(v.Y).toBeCloseTo(1891.21, 2)
    const m = medium(MARKUP_SHOCK)
    expect(m.Y).toBeCloseTo(1890, 1)
    expect(m.P).toBeCloseTo(1.0127, 4)
    // real wage 1/(1 + m) = 0.7273 and the benefit-shock twin has the same Y_n
    expect(1 / 1.375).toBeCloseTo(0.7273, 4)
    expect(derive({ ...BASE10, z: 0.044 }).Yn).toBeCloseTo(1890, 9)
    // E2 price 1.012658 = 800/790
    expect(derive(MARKUP_SHOCK).Pstar).toBeCloseTo(1.012658, 6)
  })
  it('z = 0.036', () => {
    const d = derive({ ...BASE10, z: 0.036 })
    expect(d.Yn).toBeCloseTo(1910, 9)
    const v = ok({ ...BASE10, z: 0.036 })
    expect(v.P).toBeCloseTo(0.9889, 4)
    expect(v.Y).toBeCloseTo(1908.99, 2)
  })
})

describe('UC18 ch10 — zero lower bound (c0 = 100)', () => {
  it('vertical AD at 4A = 1800 below Y_n', () => {
    const d = derive(SLUMP)
    expect(d.A).toBe(450)
    expect(d.Yz).toBe(1800)
    expect(zlbPrice(SLUMP, d)).toBeCloseTo(0.8889, 4)
    const v = ok(SLUMP)
    expect(v.Y).toBeCloseTo(1800, 9)
    expect(v.i).toBe(0)
    expect(v.P).toBeCloseTo(0.5, 12)
    expect(v.bound).toBe(true)
  })
  it('each step halves P with Y unchanged (λ = 1)', () => {
    const path = expectationPath(SLUMP, true, 1, 3)
    const prices = path.map((Pe) => ok(SLUMP, Pe).P)
    expect(prices).toEqual([0.5, 0.25, 0.125, 0.0625])
    path.forEach((Pe) => expect(ok(SLUMP, Pe).Y).toBeCloseTo(1800, 9))
  })
  it('floor off: negative interest rate, output below zero-bound level not enforced', () => {
    const v = ok(SLUMP, 1, false)
    expect(v.i).toBeLessThan(0)
    expect(v.bound).toBe(false)
  })
  it('4A ≥ L: the bound does not bind (unconstrained solution)', () => {
    const p = { ...BASE10, c0: 400, G: 800 }
    expect(derive(p).Yz).toBeGreaterThanOrEqual(2000)
    const r = shortRun(p, 1, true)
    expect(r.ok === false || r.v.bound === false).toBe(true)
  })
})

describe('UC18 ch10 — edge cases', () => {
  it('demand exceeds labor force', () => {
    const r = shortRun({ ...BASE10, c0: 400, G: 800, Ibar: 300 }, 1, true)
    expect(r).toEqual({ ok: false, reason: 'labor' })
  })
  it('no medium-run equilibrium when Y_n ≤ a', () => {
    const p = { ...BASE10, G: 600 } // a = 1500 + … > Y_n? A = 750, a = 1500 < 1900 → pick bigger
    expect(derive(p).Pstar).not.toBeNull()
    const q = { ...BASE10, G: 800, c0: 300 } // A = 1050, a = 2100 > L
    expect(derive(q).Pstar).toBeNull()
    const q2 = { ...BASE10, G: 760, c0: 220 } // A = 930 → a = 1860 < 1900
    expect(derive(q2).Pstar).not.toBeNull()
    const q3 = { ...BASE10, G: 780, c0: 240 } // A = 1010 → a = 2020 > L
    expect(derive(q3).r).toBeNull()
  })
  it('every solved state is finite and below L', () => {
    for (const c0 of [0, 100, 200, 400]) {
      for (const M of [200, 800, 1600]) {
        const r = shortRun({ ...BASE10, c0, M }, 1, true)
        if (r.ok) {
          expect(Number.isFinite(r.v.Y) && Number.isFinite(r.v.P) && Number.isFinite(r.v.i)).toBe(true)
          expect(r.v.Y).toBeLessThan(2000)
        }
      }
    }
  })
  it('λ < 1 converges to the same medium-run price', () => {
    const steps = runToMedium(CONF_SHOCK, true, 0.5, 1)
    expect(steps.length).toBeGreaterThan(3)
    expect(steps.length).toBeLessThan(200)
    expect(ok(CONF_SHOCK, steps.at(-1)!).P).toBeCloseTo(0.9302, 3)
  })
})
