import { describe, expect, it } from 'vitest'
import {
  ALT_DEFAULTS,
  GA_COHORTS,
  OLG_DEFAULTS,
  RHO_FIXED,
  STEADY_LOSS,
  T0,
  T0_ROOTS,
  T1,
  T1_ROOTS,
  accountAt1940,
  alternating,
  altPath,
  cobweb,
  cohortAccount,
  hMap,
  olg,
  olgDemand,
  steadyTotal1940,
} from '../uc12/math-ch06'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC12 ch6 f6-1 generational accounts', () => {
  it('cohort accounts', () => {
    const want = [10.38, 22.31, 15.45, 7.56, -1.52, -11.95, -11.95, -11.95, -11.95, -11.95]
    GA_COHORTS.forEach((c, i) => close(cohortAccount(c), want[i], 0.006))
    close(STEADY_LOSS, 11.95, 0.005)
  })
  it('discounted to 1940', () => {
    const want = [24.0, 44.87, 27.02, 11.49, -2.01]
    want.forEach((v, i) => close(accountAt1940(GA_COHORTS[i]), v, 0.01))
    close(want.reduce((a, b) => a + b, 0), 105.37, 0.01)
    close(steadyTotal1940(), 105.37, 0.01)
    close(accountAt1940(1870) + accountAt1940(1880) + accountAt1940(1890) + accountAt1940(1900) + accountAt1940(1910), steadyTotal1940(), 1e-9)
  })
})

describe('UC12 ch6 f6-3 and f6-4', () => {
  it('T0, T1 values and crossings', () => {
    close(T0(1), 4)
    close(T0(0.2), 9.6)
    close(T0(6), 5.25)
    close(T1(1), 4)
    close(T1(0.2), 7.2)
    close(T1(6), 8.1667)
    T0_ROOTS.forEach((p) => close(T0(p), 5, 1e-9))
    T1_ROOTS.forEach((p) => close(T1(p), 5, 1e-9))
    close(T0_ROOTS[0], 0.5505)
    close(T1_ROOTS[0], 0.382)
  })
  it('cobweb paths', () => {
    const a = cobweb(0.56, 5)
    ;[0.56, 0.6429, 1.3333, 3.75, 5.2, 5.4231].forEach((v, i) => close(a[i], v, 5e-5))
    const b = cobweb(0.54)
    ;[0.54, 0.4444, -0.75].forEach((v, i) => close(b[i], v, 5e-5))
    expect(b).toHaveLength(3)
    close(hMap(0.43), -0.977, 1e-3)
    RHO_FIXED.forEach((r) => close(hMap(r), r, 1e-9))
  })
})

describe('UC12 ch6 i6-1 OLG with land', () => {
  it('defaults', () => {
    const r = olg(OLG_DEFAULTS)
    expect(r.status).toBe('ok')
    close(r.p!, 0.5505)
    close(r.r! * 100, 81.6, 0.06)
    close(r.rYear! * 100, 2.01, 0.005)
    close(r.np!, 0.551, 5e-4)
    close(r.Y!, 1.7753)
    close(r.Z!, 3.2247)
    close(r.land!, 1.2247)
    close(r.U!, 2.3926)
    close(r.gen0!, 3.2247)
    close(r.pvScheme!, 0, 1e-12)
  })
  it('b = 1', () => {
    const r = olg({ ...OLG_DEFAULTS, b: 1 })
    close(r.p!, 0.382)
    close(r.r! * 100, 161.8, 0.06)
    close(r.rYear! * 100, 3.26, 0.005)
    close(r.Y!, 1.382)
    close(r.Z!, 3.618)
    close(r.land!, 0.618)
    close(r.U!, 2.2361)
    close(r.pvScheme!, -0.618)
  })
  it('n = 2', () => {
    const r = olg({ ...OLG_DEFAULTS, n: 2 })
    close(r.p!, 0.2878)
    close(r.r! * 100, 247.5, 0.06)
    close(r.rYear! * 100, 4.24, 0.005)
    close(r.U!, 3.0644)
    close(r.land!, 2.7122)
    const s = olg({ ...OLG_DEFAULTS, n: 2, b: 1 })
    close(s.p!, 0.25)
    close(s.r! * 100, 300, 0.06)
    close(s.rYear! * 100, 4.73, 0.005)
    close(s.U!, 3)
  })
  it('demand crosses supply at p*', () => {
    const r = olg({ ...OLG_DEFAULTS, b: 0.7 })
    close(olgDemand({ ...OLG_DEFAULTS, b: 0.7 }, r.p!), r.S, 1e-9)
  })
  it('edge cases', () => {
    const nl = olg({ ...OLG_DEFAULTS, delta: 0 })
    expect(nl.status).toBe('no-land')
    close(nl.roots![0], 1)
    close(nl.roots![1], 3)
    expect(nl.land).toBeNull()
    expect(olg({ ...OLG_DEFAULTS, b: 3 }).status).toBe('tax-too-high')
    expect(olg({ ...OLG_DEFAULTS, b: 3.5 }).p).toBeNull()
    // 1 + r stays above the growth factor n whenever there is land
    for (const n of [0.5, 1, 2, 3]) for (const b of [0, 0.5, 1]) expect(olg({ ...OLG_DEFAULTS, n, b }).np!).toBeLessThan(1)
  })
})

describe('UC12 ch6 i6-2 alternating generations', () => {
  it('default', () => {
    const e = alternating(ALT_DEFAULTS)!
    close(e.pS, 0.418)
    close(e.pB, 0.9116)
    close(e.rS * 100, 139.2, 0.06)
    close(e.rB * 100, 9.7, 0.06)
    close(e.rSYear * 100, 2.95, 0.005)
    close(e.rBYear * 100, 0.31, 0.005)
    close(e.piS, 1.291)
    close(e.piB, 2.0884)
    close(e.prod, 0.381)
    close(e.Us, 2.6433)
    close(e.Ub, 2.0484)
    close(e.retS, 2.3923)
    close(e.retB, 1.097)
    close(e.retS, 1 / e.pS, 1e-6)
    close(e.retB, 1 / e.pB, 1e-6)
  })
  it('m = 1 and m = 3', () => {
    const e1 = alternating({ ...ALT_DEFAULTS, m: 1 })!
    close(e1.pS, 0.5505)
    close(e1.pB, 0.5505)
    close(e1.piS, 1.2247)
    const e3 = alternating({ ...ALT_DEFAULTS, m: 3 })!
    close(e3.pS, 0.3542)
    close(e3.pB, 1.1771)
    close(e3.rB * 100, -15, 0.06)
    close(e3.prod, 0.417, 5e-4)
    close(e3.piS, 1.3229)
    close(e3.piB, 2.7343)
    close(e3.Us, 2.8178)
    close(e3.Ub, 1.925)
  })
  it('time path alternates', () => {
    const path = altPath(alternating(ALT_DEFAULTS)!)
    expect(path).toHaveLength(12)
    close(path[0].price, 1.291)
    close(path[1].price, 2.0884)
    close(path[11].rate, 0.097, 1e-3)
  })
  it('no admissible equilibrium gives null, not NaN', () => {
    for (const a of [0.3, 0.7]) for (const D of [0.5, 3]) for (const m of [1, 4]) {
      const e = alternating({ m, D, a })
      if (e) expect(JSON.stringify(e)).not.toMatch(/NaN|null/)
    }
  })
})
