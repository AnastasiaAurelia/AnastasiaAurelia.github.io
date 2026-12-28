import { describe, expect, it } from 'vitest'
import { analyzeExp, analyzeHarvest, blowUpSolution, blowUpTime, expSolution, harvestCurve, harvestX, I11_DEFAULT, I12_DEFAULT, lostFamily, residualStrip } from '../uc05/math-ch01'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC05 ch1 — f1-1 and i1-1 (y\' = ky)', () => {
  it('f1-1: C e^(kt) at t = 0 is C; curves of one panel never cross', () => {
    for (const C of [-2, -1, 0, 1, 2]) close(expSolution(C, 0.5, 0), C)
    expect(expSolution(2, -0.5, 4)).toBeLessThan(expSolution(2, -0.5, 0))
    expect(expSolution(1, 0.5, 3)).toBeLessThan(expSolution(2, 0.5, 3))
  })
  it('i1-1 defaults: T = ln2/0.4 = 1.733, y(5) = 14.778, marker (T, 4), guide at 2 y0', () => {
    const a = analyzeExp(I11_DEFAULT.k, I11_DEFAULT.y0)
    expect(a.kind).toBe('growth')
    close(a.T ?? 0, 1.7328679514, 1e-9)
    close(a.y5, 14.7781121978, 1e-8)
    close(a.marker?.[0] ?? 0, 1.7328679514, 1e-9)
    close(a.marker?.[1] ?? 0, 4)
    close(a.guideY ?? 0, 4)
    expect(a.clipped).toBe(false)
  })
  it('i1-1: half-life for k < 0, independent of y0; doubling time does not depend on y0', () => {
    const a = analyzeExp(-0.5, 3)
    expect(a.kind).toBe('decay')
    close(a.T ?? 0, Math.LN2 / 0.5)
    close(a.marker?.[1] ?? 0, 1.5)
    close(analyzeExp(0.4, 5).T ?? 0, analyzeExp(0.4, 0.1).T ?? 0)
  })
  it('i1-1 edge cases: k = 0 and y0 = 0 have no marker; slow growth puts T beyond the window', () => {
    expect(analyzeExp(0, 2)).toMatchObject({ kind: 'flat', T: null, marker: null })
    expect(analyzeExp(0.4, 0)).toMatchObject({ kind: 'zero', T: null, marker: null })
    const slow = analyzeExp(0.05, 1)
    expect(slow.beyondWindow).toBe(true)
    expect(slow.marker).toBeNull()
    for (const k of [-1, -0.5, 0, 0.4, 1]) for (const y0 of [-5, 0, 2, 5]) expect(analyzeExp(k, y0).yRange.every(Number.isFinite)).toBe(true)
  })
  it('i1-1: the y-range includes 0 with 5 percent padding', () => {
    const a = analyzeExp(0.4, 2)
    const top = 2 * Math.exp(4)
    close(a.yRange[0], -0.05 * top, 1e-9)
    close(a.yRange[1], 1.05 * top, 1e-9)
  })
  it('i1-1 residual: below 1e-5 at the defaults, scale 1e-6·max(1,|y|)', () => {
    const r = residualStrip(I11_DEFAULT.k, I11_DEFAULT.y0)
    expect(r.maxAbs).toBeLessThan(1e-5)
    close(r.scale, 1e-6 * 2 * Math.exp(0.4 * 9.99), 1e-9)
    expect(residualStrip(0, 3).maxAbs).toBeLessThan(1e-12)
  })
})

describe('UC05 ch1 — i1-2 harvesting x\' = kx − a', () => {
  it('defaults: a/k = 200, t_e = 2 ln 2 = 1.386, x(t_e) = 0', () => {
    const { x0, k, a } = I12_DEFAULT
    const h = analyzeHarvest(x0, k, a)
    close(h.eq, 200)
    expect(h.status).toBe('extinction')
    close(h.te ?? 0, 2 * Math.LN2)
    close(harvestX(x0, k, a, h.te ?? 0), 0, 1e-9)
    close(harvestX(x0, k, a, 0), 100)
  })
  it('status words at, above, and without harvesting; x0 = 0 is extinct at once', () => {
    expect(analyzeHarvest(200, 0.5, 100)).toMatchObject({ status: 'equilibrium', te: null })
    expect(analyzeHarvest(250, 0.5, 100)).toMatchObject({ status: 'growth', te: null })
    expect(analyzeHarvest(50, 0.5, 0)).toMatchObject({ status: 'no-harvest', te: null })
    expect(analyzeHarvest(0, 0.5, 100)).toMatchObject({ status: 'extinct-now', te: 0 })
  })
  it('extinction time grows without bound as x0 rises toward a/k', () => {
    const t1 = analyzeHarvest(190, 0.5, 100).te ?? 0
    const t2 = analyzeHarvest(199, 0.5, 100).te ?? 0
    expect(t2).toBeGreaterThan(t1)
    expect(t2).toBeGreaterThan(5)
  })
  it('curves are finite and non-negative for every control combination on a grid', () => {
    for (const x0 of [0, 5, 100, 200, 400]) for (const k of [0.1, 0.5, 1]) for (const a of [0, 5, 100, 200]) {
      for (const p of harvestCurve(x0, k, a)) {
        expect(Number.isFinite(p[0]) && Number.isFinite(p[1])).toBe(true)
        expect(p[1]).toBeGreaterThanOrEqual(0)
      }
    }
  })
})

describe('UC05 ch1 — f1-2 and f1-3', () => {
  it('f1-2: y0/(1 − y0 x) blows up at 1/y0 and satisfies y(0) = y0', () => {
    for (const y0 of [0.5, 1, 2]) {
      close(blowUpSolution(y0, 0), y0)
      close(blowUpTime(y0), 1 / y0)
      expect(blowUpSolution(y0, 1 / y0 - 0.02)).toBeGreaterThan(10)
    }
    close(blowUpSolution(-1, 1), -0.5)
    close(blowUpSolution(1, 0.5), 2)
  })
  it('f1-3: y = 1 − 1/(x² + C) approaches 1 but never equals it; C = −1 is undefined at ±1', () => {
    for (const C of [1, 2, 4]) {
      expect(lostFamily(C, 3)).toBeLessThan(1)
      expect(Math.abs(lostFamily(C, 3) - 1)).toBeLessThan(Math.abs(lostFamily(C, 0) - 1))
    }
    close(lostFamily(1, 0), 0)
    expect(Number.isFinite(lostFamily(-1, 1))).toBe(false)
    close(lostFamily(-1, 3), 1 - 1 / 8)
    // y' = 2x(1 − y)² holds for the family (numeric derivative)
    const x = 0.7
    const d = (lostFamily(2, x + 1e-6) - lostFamily(2, x - 1e-6)) / 2e-6
    close(d, 2 * x * (1 - lostFamily(2, x)) ** 2, 1e-6)
  })
})
