import { describe, expect, it } from 'vitest'
import * as m10 from '../uc10/math-ch10'
import * as m11 from '../uc10/math-ch11'
import * as m12 from '../uc10/math-ch12'

const close = (v: number, e: number, tol = 0.006) => expect(Math.abs(v - e)).toBeLessThanOrEqual(tol)

describe('UC10 ch10 math (Bass and modified Bass)', () => {
  it('base-case values of f10-2', () => {
    for (const [t, A] of [[2, 6.57], [4, 21.22], [6, 45.43], [8, 70.81], [10, 87.4], [15, 98.95], [20, 99.92]] as const) close(m10.bassPoint(0.02, 0.5, 100, t).A, A)
    const p = m10.bassPoint(0.02, 0.5, 100, 6.19)
    close(p.AR, 13.52)
    close(p.AA, 1.04)
    close(m10.bassPoint(0.02, 0.5, 100, 0).AA, 2)
    // closed form equals the Euler/ODE solution: dx/dt = (a + q x)(1 − x)
    let x = 0
    for (let k = 0; k < 20000; k++) x += 0.001 * (0.02 + 0.5 * x) * (1 - x)
    close(x, m10.bassShare(0.02, 0.5, 20), 1e-3)
  })
  it('i10-1 default readouts', () => {
    const r = m10.i101(m10.I101_DEFAULT)
    close(r.ratio, 25)
    close(r.peak!.t, 6.19)
    close(r.peak!.A, 48, 0.05)
    close(r.peak!.AR, 13.52)
    close(r.t50, 6.34)
    close(r.t90, 10.5)
    close(r.tCross!, 1.41)
    expect(r.tMax).toBeGreaterThanOrEqual(10)
  })
  it('loop gains cross at the peak', () => {
    const r = m10.i101({ a: 0.03, q: 0.9, N: 200 })
    const p = m10.bassPoint(0.03, 0.9, 200, r.peak!.t)
    close(p.GR, p.GB, 1e-9)
    // AR peaks there
    expect(m10.bassPoint(0.03, 0.9, 200, r.peak!.t - 0.3).AR).toBeLessThan(p.AR)
    expect(m10.bassPoint(0.03, 0.9, 200, r.peak!.t + 0.3).AR).toBeLessThan(p.AR)
  })
  it('q ≤ a: no interior peak, finite times', () => {
    for (const q of [0.05, 0.1]) {
      const r = m10.i101({ a: 0.1, q, N: 100 })
      expect(r.peak).toBeNull()
      expect(r.tCross).toBeNull()
      expect(Number.isFinite(r.t90)).toBe(true)
      expect(Number.isFinite(r.tMax)).toBe(true)
    }
    const r = m10.i101({ a: 0.005, q: 0.05, N: 10 })
    expect(r.tMax).toBeGreaterThanOrEqual(10)
  })
  it('FWA is clipped', () => {
    expect(m10.fwa(0, 2500)).toBe(1)
    expect(m10.fwa(-100, 2500)).toBe(1)
    close(m10.fwa(250, 2500), 0.9, 1e-12)
    close(m10.fwa(2400, 2500), 0.04, 1e-12)
    expect(m10.fwa(2600, 2500)).toBe(0)
    close(m10.fwaLinear(2600, 2500), -0.04, 1e-12)
  })
  it('f10-5 and i10-2 simulation table', () => {
    const run = m10.simulateMb({ ...m10.MB_BASE, T: 30 })
    const tab: Record<number, number[]> = { 10: [6.69, 32.63, 39.32, 83.31], 20: [63.5, 24.88, 88.38, 97.76], 30: [99.86, 3.84, 103.7, 114.71] }
    for (const [y, [A, P, M, N]] of Object.entries(tab)) {
      const yr = Number(y)
      close(m10.mbAt(run, run.A, yr), A)
      close(m10.mbAt(run, run.P, yr), P)
      close(m10.mbAt(run, run.M, yr), M)
      close(m10.mbAt(run, run.N, yr), N)
    }
    close(run.peak.t, 19.75, 0.01)
    close(run.peak.AR, 8.58)
    expect(run.balanceError).toBeLessThan(1e-9)
    const r = m10.i102(m10.I102_DEFAULT)
    close(r.run.peak.AR, 8.58)
    expect(r.peakAtEnd).toBe(false)
    expect(r.startsAtZero).toBe(false)
    expect(r.run.overAdopted).toBe(false)
    close(r.run.maxP.t, 13.8, 0.02)
    close(r.run.maxP.P, 37.5, 0.06)
  })
  it('i10-2 edge cases', () => {
    expect(m10.i102({ ...m10.I102_DEFAULT, Pref: 2400 }).startsAtZero).toBe(true)
    // price never falls below Pref: nobody is ever willing
    expect(m10.i102({ ...m10.I102_DEFAULT, Pref: 1500, Pend: 1600 }).noAdoption).toBe(true)
    // slow ramp, low wom: the peak lies beyond the horizon
    expect(m10.i102({ ...m10.I102_DEFAULT, L: 40, q: 0.1 }).peakAtEnd).toBeDefined()
    const over = m10.i102({ ...m10.I102_DEFAULT, Pref: 1500, g: 0, Pend: 1000 })
    expect(Number.isFinite(over.run.peak.AR)).toBe(true)
  })
})

describe('UC10 ch11 math (learning curves and test bench)', () => {
  it('gamma and doubling costs of f11-1', () => {
    close(m11.gamma(0.1), -0.152, 5e-4)
    close(m11.gamma(0.2), -0.3219, 5e-5)
    close(m11.gamma(0.3), -0.5146, 5e-5)
    close(m11.doublingCost(0.1, 6), 531.44, 0.005)
    close(m11.doublingCost(0.2, 6), 262.14, 0.005)
    close(m11.doublingCost(0.3, 6), 117.65, 0.005)
    close(m11.powerCost(1000, 1, 0.3, 64), 117.649, 0.001)
  })
  it('i11-1 default readouts and floor', () => {
    const r = m11.i111(m11.I111_DEFAULT)
    close(r.gamma, -0.415, 5e-5)
    close(r.n, 4.3219, 5e-5)
    close(r.cost, 576.84, 0.005)
    close(r.price, 692.21, 0.005)
    close(r.perTenfold!, 0.3846, 5e-5)
    close(r.remaining, 28.8, 0.05)
    close(m11.i111({ ...m11.I111_DEFAULT, floor: true }).cost, 719.15, 0.005)
    expect(m11.i111({ ...m11.I111_DEFAULT, floor: true }).perTenfold).toBeNull()
  })
  it('i11-1 edge cases', () => {
    const z = m11.i111({ ...m11.I111_DEFAULT, f: 0 })
    expect(z.gamma).toBe(0)
    expect(z.noLearning).toBe(true)
    expect(z.cost).toBe(2000)
    const e = m11.i111({ ...m11.I111_DEFAULT, E: 50000 })
    expect(e.n).toBe(0)
    expect(e.cost).toBe(2000)
    const reset = m11.i111({ ...m11.I111_DEFAULT, E0: 1000000, E: 50000 })
    expect(reset.targetReset).toBe(true)
    expect(reset.E).toBe(1000000)
  })
  it('f11-3 effect multiplier', () => {
    for (const [x, v] of [[0.25, 2.0408], [0.5, 1.4286], [1, 1], [2, 0.7], [4, 0.49], [16, 0.2401]] as const) close(m11.experienceEffect(0.3, x), v, 5e-4)
  })
  it('test bench default readouts', () => {
    const r = m11.runBench(m11.BENCH_DEFAULT)
    close(m11.benchAt(r.A, 20), 93.62)
    close(m11.benchAt(r.E, 20), 235.3)
    close(m11.benchAt(r.price, 20), 154.81)
    close(m11.benchAt(r.PR, 20), 11.88)
    close(r.peakPR.v, 25.5)
    close(r.peakPR.t, 8.33, 0.01)
    close(m11.benchAt(r.price, 5), 742.51)
    close(m11.benchAt(r.price, 10), 233.07)
    expect(r.minP).toBeGreaterThanOrEqual(0)
    expect(r.minPR).toBe(0)
  })
  it('test bench: switches and shock', () => {
    const d = m11.BENCH_DEFAULT
    const s1 = m11.runBench({ ...d, swPrice: true })
    close(m11.benchAt(s1.A, 20), 80)
    const s3 = m11.runBench({ ...d, swPrice: true, swPR: true, swExp: true })
    close(m11.benchAt(s3.B, 20), 35.79)
    const shock = m11.runBench({ ...d, shock: true })
    close(m11.benchAt(shock.A, 12), 89.28)
    close(m11.benchAt(shock.A, 20), 89.28)
    close(m11.benchAt(shock.PR, 20), 11.16)
    close(m11.benchAt(shock.E, 20), 227.91)
    close(m11.benchAt(shock.AR, 12), 0, 1e-9)
    const noP = m11.runBench({ ...d, shock: true, floorP: false })
    close(m11.benchAt(noP.AR, 12), -80.6)
    close(m11.benchAt(noP.A, 20), 10.46)
    close(m11.benchAt(noP.B, 20), 32.81)
    close(m11.benchAt(noP.E, 20), 138.57)
    close(m11.benchAt(noP.PR, 20), 0, 1e-9)
    const none = m11.runBench({ ...d, shock: true, floorP: false, floorPR: false })
    close(m11.benchAt(none.A, 20), 10.46)
    close(m11.benchAt(none.B, 20), 10.56)
    close(m11.benchAt(none.E, 20), 86.49)
    close(none.minPR, -49)
    expect(none.collapsedAt).toBeNull()
  })
  it('f11-4 marked values and f = 0', () => {
    const [c1, c2, c3] = m11.f114Runs()
    close(m11.benchAt(c1.E, 12), 138.42)
    close(m11.benchAt(c2.PR, 15), 0, 1e-9)
    close(m11.benchAt(c3.E, 20), 86.49)
    const flat = m11.runBench({ ...m11.BENCH_DEFAULT, f: 0 })
    close(m11.benchAt(flat.price, 20), 1800, 1e-9)
    for (const v of flat.A) expect(Number.isFinite(v)).toBe(true)
  })
  it('collapse of experience stops the cost computation', () => {
    const r = m11.runBench({ ...m11.BENCH_DEFAULT, shock: true, tShock: 2, floorP: false, floorPR: false, q: 2 })
    for (const arr of [r.A, r.B, r.E, r.price, r.PR]) for (const v of arr) expect(Number.isFinite(v)).toBe(true)
  })
})

describe('UC10 ch12 math (closed VCR model)', () => {
  const base = m12.simulateVcr()
  const at = (s: number[], y: number) => s[Math.round(y * 32)]
  it('base run table', () => {
    const tab: Record<number, number[]> = {
      0: [2280, 0.088, 0, 0, 0, -300],
      2: [1457, 0.417, 0.004, 0.31, 0, -224],
      8: [480, 0.808, 0.156, 5.87, 0.27, 170],
      12: [304, 0.878, 0.57, 12.13, 2.0, 314],
      18: [234, 0.906, 0.863, 11.13, 8.74, 134],
    }
    for (const [y, [pp, fw, ad, sl, rr, ni]] of Object.entries(tab)) {
      const yr = Number(y)
      close(at(base.price, yr), pp, 0.6)
      close(at(base.fwa, yr), fw, 0.0006)
      close(at(base.A, yr) / at(base.N, yr), ad, 0.0006)
      close(at(base.sales, yr), sl)
      close(at(base.R, yr), rr)
      close(at(base.ni, yr), ni, 0.6)
    }
  })
  it('i12-1 default readouts', () => {
    const m = m12.vcrMetrics(base)
    close(m.extrema.peak!.t, 11.72, 0.01)
    close(m.extrema.peak!.v, 12.17, 0.005)
    close(m.extrema.trough!.t, 15.41, 0.01)
    close(m.extrema.trough!.v, 10.35, 0.005)
    close(m.fallPct!, 15.0, 0.1)
    close(m.sales20, 11.81, 0.005)
    close(m.price20, 221, 0.6)
    close(m.adoptionShare20, 0.878, 0.0006)
    close(m.cumNet, 1606, 1)
    close(m.doublings20, 10.46, 0.006)
  })
  it('dead start and switches', () => {
    const dead = m12.simulateVcr({ Pref: 2000 })
    expect(Math.max(...dead.A)).toBe(0)
    expect(Math.max(...dead.sales)).toBe(0)
    close(m12.integrate(dead.t, dead.ni), -6000, 1e-6)
    expect(m12.isDeadStart(2280)).toBe(true)
    expect(m12.isDeadStart(2290)).toBe(false)
    expect(m12.isDeadStart(2000, true)).toBe(false)
    const sw = m12.simulateVcr({}, { price: true, testPrice: 800, purchases: true, testPurchases: 5, experience: true })
    expect(at(sw.sales, 1)).toBe(0)
    expect(at(sw.sales, 3)).toBe(5)
    for (const v of [...sw.A, ...sw.E, ...sw.B]) expect(Number.isFinite(v)).toBe(true)
  })
  it('calibration loss', () => {
    close(m12.sseOf(m12.CALIB_START), 1.758, 0.0006)
    close(m12.sseOf(m12.CALIB_TRUTH), 0.00596, 5e-6)
    close(m12.sseOf(m12.CALIB_FIT), 0.00581, 2e-5)
    const r = m12.simulateVcr(m12.CALIB_START)
    close(at(r.sales, 20), 15.4, 0.05)
    close(at(r.price, 20), 542, 0.6)
    close(m12.HISTORY.sales[19], 11.9, 0.05)
  })
  it('sensitivity experiments', () => {
    const cases: [Partial<m12.VcrParams>, number, number, number | null, number | null][] = [
      [{ a: 0.016, q: 1.3 }, 3415, 11.95, 5.69, 19.4],
      [{ a: 0.004, q: 0.325 }, -2718, 8.0, null, null],
      [{ f: 0.3 }, -3176, 12.67, 9.69, 13.86],
      [{ f: 0 }, -4860, 0.31, null, null],
      [{ life: 12 }, 446, 7.68, 11.34, 11.04],
      [{ life: 16 }, -97, 5.14, 11.25, 10.73],
      [{ life: 4 }, 4762, 22.83, null, null],
    ]
    for (const [over, cum, s20, tp, pk] of cases) {
      const m = m12.vcrMetrics(m12.simulateVcr(over))
      close(m.cumNet, cum, 1)
      close(m.sales20, s20)
      if (tp === null) expect(m.extrema.peak).toBeNull()
      else {
        close(m.extrema.peak!.t, tp, 0.01)
        close(m.extrema.peak!.v, pk!)
      }
    }
    for (const [over, t, v] of [[{ a: 0.016, q: 1.3 }, 8.94, 6.89], [{ f: 0.3 }, 13.56, 10.53], [{ life: 12 }, 16.63, 6.49], [{ life: 16 }, 17.56, 4.52]] as [Partial<m12.VcrParams>, number, number][]) {
      const tr = m12.salesExtrema(m12.simulateVcr(over).sales).trough!
      close(tr.t, t, 0.02)
      close(tr.v, v, 0.03)
    }
  })
  it('tornado', () => {
    const rows = m12.tornado()
    expect(rows.map((r) => r.key)).toEqual(['Pref', 'f', 'life', 'q', 'E0', 'a'])
    const want: Record<string, [number, number, number]> = { Pref: [-6000, 2146, 8146], f: [4188, -720, 4908], life: [2436, 1030, 1406], q: [954, 2060, 1106], E0: [1244, 1896, 652], a: [1319, 1824, 505] }
    for (const r of rows) {
      close(r.lo, want[r.key][0], 1)
      close(r.hi, want[r.key][1], 1)
      close(r.swing, want[r.key][2], 1.5)
    }
  })
  it('one-at-a-time losses are finite and above the fit', () => {
    for (const k of m12.CALIB_KEYS) expect(m12.oneAtATime(k, m12.CALIB_START[k])).toBeGreaterThan(m12.SSE_FIT)
  })
})
