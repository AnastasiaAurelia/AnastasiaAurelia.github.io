import { describe, expect, it } from 'vitest'
import { F22_PARAMS, I21_DEFAULT, closedForm, firstCrossing, halfwayClosed, runSars, sarsReadouts } from '../uc10/math-ch02'

const at = (run: ReturnType<typeof runSars>, day: number) => run.t.findIndex((t) => Math.abs(t - day) < 1e-9)

describe('UC10 ch02 math', () => {
  const run = runSars(F22_PARAMS)
  it('f2-2 checkpoints (Euler dt 0.25)', () => {
    expect(run.I[at(run, 20)]).toBeCloseTo(18.113, 3)
    expect(run.I[at(run, 40)]).toBeCloseTo(180.369, 3)
    expect(run.I[at(run, 60)]).toBeCloseTo(334.842, 3)
    expect(run.I[at(run, 120)]).toBeCloseTo(349.998, 3)
    expect(run.S[at(run, 40)]).toBeCloseTo(169.631, 3)
  })
  it('i2-1 default readouts', () => {
    const r = sarsReadouts(I21_DEFAULT, run)
    expect(r.I120).toBeCloseTo(349.998, 3)
    expect(r.S120).toBeCloseTo(0.002, 3)
    expect(r.total).toBeCloseTo(350, 9)
    expect(r.conserved).toBe(true)
    expect(r.halfway!).toBeCloseTo(39.59, 2)
    expect(r.peakIR).toBeCloseTo(13.12, 2)
    expect(r.peakDay).toBeGreaterThan(39)
    expect(r.peakDay).toBeLessThan(40)
    expect(r.closedHalf!).toBeCloseTo(39.03, 2)
    expect(r.beta).toBeCloseTo(0.15, 12)
    expect(r.betaDt).toBeCloseTo(0.0375, 12)
    expect(r.negative).toBeNull()
  })
  it('closed form and half-way time ln(349)/0.15', () => {
    expect(halfwayClosed(350, 1, 0.15)!).toBeCloseTo(Math.log(349) / 0.15, 12)
    expect(closedForm(350, 1, 0.15, 0)).toBeCloseTo(1, 12)
    expect(closedForm(350, 1, 0.15, Math.log(349) / 0.15)).toBeCloseTo(175, 9)
    expect(halfwayClosed(350, 0, 0.15)).toBeNull()
  })
  it('f2-3 half-way times for Euler dt 0.25, 1, 5 and RK4 dt 5', () => {
    const half = (p: Partial<typeof I21_DEFAULT>) => {
      const r = runSars({ ...I21_DEFAULT, ...p })
      return firstCrossing(r.t, r.I, 175)!
    }
    expect(half({ dt: 0.25 })).toBeCloseTo(39.59, 2)
    expect(half({ dt: 1 })).toBeCloseTo(41.24, 2)
    expect(half({ dt: 5 })).toBeCloseTo(49.49, 2)
    expect(half({ dt: 5, method: 'rk4' })).toBeCloseTo(39.05, 2)
  })
  it('f2-3 dt = 10 overshoots: I(120) = 350.78 and S(120) = −0.78', () => {
    const r = runSars({ ...I21_DEFAULT, dt: 10 })
    const last = r.t.length - 1
    expect(r.t[last]).toBe(120)
    expect(r.I[last]).toBeCloseTo(350.78, 2)
    expect(r.S[last]).toBeCloseTo(-0.78, 2)
    const ro = sarsReadouts({ ...I21_DEFAULT, dt: 10 }, r)
    expect(ro.negative).not.toBeNull()
    expect(ro.negative!.S).toBeLessThan(0)
  })
  it('edge cases: I0 = 0, uncorrected initial S, blow-up', () => {
    const none = runSars({ ...I21_DEFAULT, I0: 0 })
    expect(Math.max(...none.IR)).toBe(0)
    expect(none.I.every((v) => v === 0)).toBe(true)
    const bad = runSars({ ...I21_DEFAULT, I0: 10, correct: false })
    const ro = sarsReadouts({ ...I21_DEFAULT, I0: 10, correct: false }, bad)
    expect(ro.conserved).toBe(false)
    expect(ro.total).toBeCloseTo(359, 9)
    const huge = runSars({ ...I21_DEFAULT, c: 5, f: 1, N: 1000, I0: 50, dt: 10 })
    expect(huge.S.every(Number.isFinite)).toBe(true)
    expect(huge.I.every(Number.isFinite)).toBe(true)
  })
})
