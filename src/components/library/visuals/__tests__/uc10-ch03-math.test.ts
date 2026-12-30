import { describe, expect, it } from 'vitest'
import {
  F33_DAYS,
  F33_PARAMS,
  F34_DS,
  F34_R0,
  I31_DEFAULT,
  I32_DEFAULT,
  atDay,
  attackRate,
  finalFraction,
  i31,
  i32,
  iterate,
  pathI,
  peakInfected,
  peakOf,
  runSir,
  siInfected,
} from '../uc10/math-ch03'

describe('UC10 ch03 math', () => {
  const run = runSir(F33_PARAMS)
  const col = (s: number[]) => F33_DAYS.map((d) => atDay(run, s, d))
  const close = (a: number[], b: number[], digits = 3) => a.forEach((v, i) => expect(v).toBeCloseTo(b[i], digits))
  it('f3-3 Euler values at days 0 … 200', () => {
    close(col(run.I), [1, 4.6, 18.584, 48.736, 58.889, 38.152, 5.217, 0.557])
    close(col(run.S), [349.0, 342.0, 313.6, 236.5, 144.5, 94.3, 64.8, 62.0], 1)
    close(col(run.IR), [0.15, 0.674, 2.498, 4.94, 3.647, 1.542, 0.145, 0.015])
    close(col(run.RR), [0.071, 0.329, 1.327, 3.481, 4.206, 2.725, 0.373, 0.04])
    const p = peakOf(run)
    expect(p.value).toBeCloseTo(60.43, 2)
    expect(p.day).toBeCloseTo(74.5, 1)
  })
  it('f3-3 SI curve reaches N', () => {
    expect(siInfected(0)).toBeCloseTo(1, 12)
    expect(siInfected(200)).toBeCloseTo(350, 6)
  })
  it('f3-4 peaks and final sizes', () => {
    const finals = F34_DS.map((D) => 350 * finalFraction(F34_R0(D), 349 / 350))
    close(finals, [304.2, 62.0, 17.5], 1)
    const peaks = F34_DS.map((D) => pathI(350 / F34_R0(D), F34_R0(D)))
    close(peaks, [1.36, 60.15, 111.72], 2)
    expect(pathI(349, 2.1)).toBeCloseTo(1, 12)
    F34_DS.forEach((D, i) => expect(pathI(finals[i], F34_R0(D))).toBeCloseTo(0, 8))
  })
  it('f3-5 attack rates and threshold', () => {
    expect(attackRate(7)!).toBeCloseTo(0.131, 3)
    expect(attackRate(14)!).toBeCloseTo(0.823, 3)
    expect(attackRate(21)!).toBeCloseTo(0.95, 3)
    expect(attackRate(1 / 0.15)).toBeNull()
    expect(attackRate(3)).toBeNull()
    const peak = (D: number) => peakOf(runSir({ c: 1.5, f: 0.1, D, I0: 1, T: 200, dt: 0.05, method: 'rk4' }))
    expect(peak(7).value).toBeCloseTo(1.36, 2)
    expect(peak(7).day).toBeCloseTo(87.2, 1)
    expect(peak(14).value).toBeCloseTo(60.15, 2)
    expect(peak(14).day).toBeCloseTo(74.1, 1)
    expect(peak(21).value).toBeCloseTo(111.72, 2)
    expect(peak(21).day).toBeCloseTo(65.4, 1)
  })
  it('i3-1 defaults', () => {
    const r = i31(I31_DEFAULT.R0, I31_DEFAULT.I0)
    expect(r.epidemic).toBe(true)
    expect(r.x).toBeCloseTo(0.177125, 5) // chapter: x = 0.177125 (spec's "0.17712" is the same number truncated)
    expect(r.x.toFixed(5)).toBe('0.17713')
    expect(r.never).toBeCloseTo(62.0, 1)
    expect(r.attack * 100).toBeCloseTo(82.3, 1)
    expect(r.peak).toBeCloseTo(60.154, 3)
    expect(peakInfected(2.1, 1)).toBeCloseTo(60.154, 3)
    const it = iterate(2.1, r.s0, 0.5, 40)
    expect(it.used).toBe(15)
    expect(it.xs[it.xs.length - 1]).toBeCloseTo(r.x, 5)
  })
  it('i3-1 edge cases: R0 s0 <= 1, not converged, near-critical creep', () => {
    const r = i31(1, 1)
    expect(r.epidemic).toBe(false)
    expect(r.attack).toBeCloseTo(1 / 350, 12)
    expect(r.peak).toBe(1)
    expect(iterate(2.1, 349 / 350, 0.5, 5).used).toBeNull()
    expect(iterate(2.1, 349 / 350, 0.5, 20).xs.length).toBe(21)
    const slow = iterate(1.05, 349 / 350, 0.5, 40)
    expect(slow.used === null || slow.used > 15).toBe(true)
    expect(slow.xs.every(Number.isFinite)).toBe(true)
  })
  it('i3-2 defaults', () => {
    const r = i32(I32_DEFAULT)
    expect(r.beta).toBeCloseTo(0.15, 12)
    expect(r.R0).toBeCloseTo(2.1, 12)
    expect(r.lambda).toBeCloseTo(0.15 - 1 / 14, 12)
    expect(r.peak.value).toBeCloseTo(60.154, 2)
    expect(r.peak.day).toBeCloseTo(74.1, 1)
    expect(r.infected).toBeCloseTo(287.7, 1)
    expect(r.notInfected).toBeCloseTo(62.3, 1)
    expect(r.check).toBeCloseTo(350, 9)
    expect(r.state).toBe('normal')
  })
  it('i3-2 edge cases: no seed, R0 <= 1, SI mode', () => {
    expect(i32({ ...I32_DEFAULT, I0: 0 }).state).toBe('noSeed')
    expect(i32({ ...I32_DEFAULT, c: 0 }).state).toBe('noSeed')
    expect(i32({ ...I32_DEFAULT, D: 6 }).state).toBe('subcritical')
    const si = i32({ ...I32_DEFAULT, noRecovery: true })
    expect(si.run.I[si.run.I.length - 1]).toBeCloseTo(350, 1)
    expect(si.run.RR.every((v) => v === 0)).toBe(true)
    expect(si.run.R.every((v) => v === 0)).toBe(true)
    expect(si.check).toBeCloseTo(350, 9)
  })
})
