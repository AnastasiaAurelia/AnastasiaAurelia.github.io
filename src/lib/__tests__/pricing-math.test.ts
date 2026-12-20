import { describe, expect, it } from 'vitest'
import fixture from './fixtures/pricing-parity.json'
import * as pm from '../pricing-math'

const close = (a: number, b: number, rel = 1e-9) =>
  expect(Math.abs(a - b)).toBeLessThanOrEqual(rel * Math.max(1, Math.abs(b)))

type Case = { args: number[]; expected: unknown }
const fns: Record<string, (...a: number[]) => unknown> = {
  ceiling: pm.ceiling,
  bargain: pm.bargain,
  pAcceptUniform: pm.pAcceptUniform,
  expectedGain: pm.expectedGain,
  optimalAskUniform: pm.optimalAskUniform,
  askOutcome: pm.askOutcome,
  lifetimeGap: pm.lifetimeGap,
  cumulativePayGap: pm.cumulativePayGap,
  realValueToday: pm.realValueToday,
  profit: pm.profit,
  breakevenVolumeChange: pm.breakevenVolumeChange,
  optimalPriceConstElasticity: pm.optimalPriceConstElasticity,
  profitConstElasticity: pm.profitConstElasticity,
  freelanceRate: pm.freelanceRate,
  effectiveHourly: pm.effectiveHourly,
}

describe('pricing-math parity with the Python reference model', () => {
  for (const [name, cases] of Object.entries(fixture as Record<string, Case[]>)) {
    it(name, () => {
      expect(fns[name]).toBeTypeOf('function')
      for (const c of cases) {
        const got = fns[name](...c.args)
        if (c.expected === null) expect(got).toBeNull()
        else if (typeof c.expected === 'number') close(got as number, c.expected)
        else if (c.expected && typeof c.expected === 'object') {
          const want = c.expected as Record<string, number | boolean | null>
          const have = got as Record<string, number | boolean | null>
          for (const k of Object.keys(want)) {
            if (typeof want[k] === 'number') close(have[k] as number, want[k] as number)
            else expect(have[k]).toBe(want[k])
          }
        }
      }
    })
  }
})

describe('pricing-math properties', () => {
  it('closed-form optimal ask maximises expected gain on a fine grid', () => {
    for (const [F, L, H] of [
      [70000, 68000, 92000],
      [50000, 50000, 80000],
      [60000, 40000, 100000],
    ]) {
      const star = pm.optimalAskUniform(F, L, H)
      let best = L
      for (let a = L; a <= H; a += 5) if (pm.expectedGain(a, F, L, H) > pm.expectedGain(best, F, L, H)) best = a
      expect(Math.abs(best - star)).toBeLessThanOrEqual(5)
    }
  })
  it('break-even volume change keeps contribution constant', () => {
    for (const [dp, m] of [
      [-0.1, 0.4],
      [0.15, 0.25],
    ]) {
      const p = 100
      const v = p * (1 - m)
      const dq = pm.breakevenVolumeChange(dp, m)
      expect(dq).not.toBeNull()
      close(1000 * (1 + (dq as number)) * (p * (1 + dp) - v), 1000 * (p - v))
    }
  })
  it('break-even volume change is null when the price cut eliminates the margin', () => {
    expect(pm.breakevenVolumeChange(-0.4, 0.4)).toBeNull() // price at unit cost exactly
    expect(pm.breakevenVolumeChange(-0.5, 0.4)).toBeNull() // price below unit cost
    expect(pm.breakevenVolumeChange(-0.39, 0.4)).not.toBeNull() // just above unit cost: still finite
  })
  it('askOutcome reports infeasibility when the floor is at or above the ceiling range', () => {
    const feasible = pm.askOutcome(70000, 68000, 92000)
    expect(feasible.feasible).toBe(true)
    const infeasible = pm.askOutcome(95000, 68000, 92000)
    expect(infeasible.feasible).toBe(false)
    expect(infeasible.expectedGain).toBe(0)
    const boundary = pm.askOutcome(92000, 68000, 92000) // floor exactly at hi: still infeasible (p_accept 0 at ask>=hi)
    expect(boundary.feasible).toBe(false)
    const corner = pm.askOutcome(50000, 50000, 80000) // (H+F)/2 = 65000 > L, so not a corner case here
    expect(corner.corner).toBe(false)
    const degenerate = pm.askOutcome(40000, 60000, 60000) // degenerate point-mass ceiling, floor below it
    expect(degenerate.feasible).toBe(true)
    expect(degenerate.corner).toBe(true)
    expect(degenerate.ask).toBe(60000)
  })
  it('realValueToday deflates by the full elapsed years, not years-1', () => {
    // r = g = inflation collapses lifetimeGap's closed form to n*gap0*(1+r)^(n-1); dividing by (1+inflation)^n
    // (not n-1) gives n*gap0/(1+inflation), which genuinely depends on the inflation rate (unlike the n-1 bug).
    const n = 44
    const gap0 = 5000
    const nominal = pm.lifetimeGap(gap0, 0.03, 0.03, n)
    const real = pm.realValueToday(nominal, 0.03, n)
    close(real, (n * gap0) / 1.03, 1e-6)
    expect(Math.round(real)).toBe(213592)
  })
  it('equivalentWage inverts freelanceRate', () => {
    const r = pm.freelanceRate(64064, pm.BENEFIT_LOAD_ECEC_2026, 8000, 46, 40, 0.6)
    close(pm.equivalentWage(r, pm.BENEFIT_LOAD_ECEC_2026, 8000, 46, 40, 0.6), 64064)
  })
  it('edge cases are finite or explicit', () => {
    expect(pm.freelanceRate(50000, 0.3, 0, 46, 40, 0)).toBe(Infinity)
    expect(pm.optimalPriceConstElasticity(60, 1)).toBe(Infinity)
    expect(pm.bargain(90000, 83000, 0.5).deal).toBe(false)
    expect(pm.pAcceptUniform(1, 5, 5)).toBe(1)
  })
})
