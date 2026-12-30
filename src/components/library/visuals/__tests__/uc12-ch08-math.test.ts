import { describe, expect, it } from 'vitest'
import {
  BURNOUT_PATH,
  CONVEXITY_RATES,
  TREE_DEFAULTS,
  best,
  burnout,
  callBoundary,
  convexityValue,
  marriage,
  rbDecision,
  redBlack,
  second,
  singleDraw,
  stopCount,
  stopThreshold,
  treeValue,
} from '../uc12/math-ch08'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC12 ch8 i8-1 red and black', () => {
  const { v, c } = redBlack()
  it('reference values', () => {
    close(v[1][1], 0.5, 1e-12)
    close(v[1][2], 0, 1e-12)
    close(v[2][2], 2 / 3, 1e-12)
    close(v[2][3], 0.2, 1e-12)
    close(v[3][4], 12 / 35, 1e-12)
    close(v[26][26], 2.6245, 5e-5)
    const run = [2.6245, 1.9273, 1.296, 0.7513, 0.3223, 0.051, 0]
    run.forEach((x, k) => close(v[26 - k][26], x, 5e-5))
    close(c[20][26] as number, -0.1152, 5e-5)
  })
  it('decisions: exactly indifferent at (1, 2), five blacks draw, six stop', () => {
    expect(rbDecision(1, 2)).toBe('indifferent')
    expect(rbDecision(26, 26)).toBe('draw')
    expect(rbDecision(21, 26)).toBe('draw')
    expect(rbDecision(20, 26)).toBe('stop')
    expect(rbDecision(0, 0)).toBe('empty')
    expect(rbDecision(0, 5)).toBe('only-red')
    expect(rbDecision(5, 0)).toBe('only-black')
    expect(singleDraw(0, 0)).toBeNull()
    close(singleDraw(20, 26) as number, -0.1304, 5e-5)
  })
  it('251 stopping cells and thresholds', () => {
    expect(stopCount()).toBe(251)
    expect(stopThreshold(26)).toBe(20)
    expect(stopThreshold(10)).toBe(7)
    expect(stopThreshold(5)).toBe(3)
    expect(stopThreshold(2)).toBe(1)
    expect(stopThreshold(3)).toBe(1)
    expect(stopThreshold(1)).toBeNull()
  })
  it('edges: V(B, 0) = B, V(0, R) = 0', () => {
    for (let k = 0; k <= 26; k++) {
      expect(v[k][0]).toBe(k)
      expect(v[0][k]).toBe(0)
    }
  })
})

describe('UC12 ch8 f8-1 marriage problem', () => {
  const V = marriage(1000)
  it('check values', () => {
    close(V[1], 0.5, 1e-12)
    close(V[2], 0.625, 1e-12)
    close(V[3], 89 / 128, 1e-12)
    ;[
      [4, 0.7417],
      [5, 0.7751],
      [10, 0.8611],
      [20, 0.9199],
      [50, 0.9641],
    ].forEach(([t, x]) => close(V[t], x, 5e-5))
    close(V[100], 0.98121, 5e-6)
    close(V[1000], 0.998017, 5e-7)
  })
  it('benchmarks and sandwich', () => {
    close(best(10), 0.9091, 5e-5)
    close(second(10), 0.8182, 5e-5)
    close(second(50), 0.9608, 5e-5)
    close(second(100), 0.9802, 5e-5)
    expect(second(1)).toBe(0)
    close(best(1), 0.5, 1e-12)
    for (let t = 1; t <= 1000; t++) {
      expect(V[t]).toBeGreaterThan(second(t))
      expect(V[t]).toBeLessThanOrEqual(best(t) + 1e-15)
    }
  })
})

describe('UC12 ch8 i8-2 / f8-2 callable bond and mortgage tree', () => {
  const bond = treeValue(TREE_DEFAULTS.bond)
  it('bond defaults', () => {
    close(bond.vnc, 113.236, 5e-4)
    close(bond.vc, 95.529, 5e-4)
    close(bond.option, 17.707, 1e-3)
    expect(bond.exerciseCount).toBe(225)
    expect(bond.firstExercise).toBe(2)
    expect(bond.immediate).toBe(false)
  })
  it('annotated nodes and the call boundary', () => {
    close(bond.nodes[1][0].cont, 99.97, 5e-3)
    expect(bond.nodes[1][0].exercise).toBe(false)
    close(bond.nodes[5][2].cont, 100.03, 5e-3)
    expect(bond.nodes[5][2].exercise).toBe(true)
    expect(bond.nodes[26][13].exercise).toBe(true)
    const bd = callBoundary(bond)
    expect(bd[0]).toBeNull()
    expect(bd[1]).toBeNull()
    const want: Record<number, number> = { 2: 5.809, 3: 4.95, 4: 5.809, 26: 8, 27: 6.817, 28: 8, 29: 6.817 }
    for (let t = 5; t <= 25; t++) want[t] = t % 2 ? 6.817 : 5.809
    for (const [t, x] of Object.entries(want)) close(100 * (bd[+t] as { r: number }).r, x, 5e-4)
  })
  it('N = 3 bond exercises at the root', () => {
    const r = treeValue({ ...TREE_DEFAULTS.bond, N: 3 })
    close(r.vnc, 102.373, 5e-4)
    close(r.vc, 100, 1e-9)
    close(r.option, 2.373, 5e-4)
    expect(r.immediate).toBe(true)
  })
  it('mortgage defaults', () => {
    const m = treeValue(TREE_DEFAULTS.mortgage)
    close(m.X as number, 8.0586, 5e-5)
    close(m.vnc, 109.4, 5e-4)
    close(m.vc, 95.55, 5e-4)
    close(m.option, 13.85, 5e-4)
    const m8 = treeValue({ ...TREE_DEFAULTS.mortgage, rate: 8 })
    close(m8.vc, 98.837, 5e-4)
    close(m8.vnc, 120.588, 5e-4)
  })
  it('sigma = 0 is a single path, finite values', () => {
    const z = treeValue({ ...TREE_DEFAULTS.bond, sigma: 0 })
    expect(z.nodes[10]).toHaveLength(1)
    expect(Number.isFinite(z.vc)).toBe(true)
    expect(z.vc).toBeLessThanOrEqual(z.vnc)
  })
  it('option never negative', () => {
    for (const sigma of [0, 5, 20, 40]) for (const N of [1, 5, 40]) expect(treeValue({ ...TREE_DEFAULTS.bond, sigma, N }).option).toBeGreaterThanOrEqual(-1e-9)
  })
})

describe('UC12 ch8 f8-3 burnout', () => {
  const rows = burnout()
  it('path and values', () => {
    expect(BURNOUT_PATH).toBe('DDUUDDUU')
    const rate = [4.912, 4.022, 4.912, 6, 4.912, 4.022, 4.912, 6]
    const pool = [56.67, 31.54, 28.43, 16.08, 27.01, 24.81, 23.2, 18.61]
    const psi = [54.06, 67.42, 54.06, 37.74, 54.06, 67.42, 54.06, 37.74]
    rows.forEach((r, i) => {
      close(r.rate, rate[i], 5e-4)
      close(r.pool, pool[i], 0.005)
      close(r.psi, psi[i], 0.005)
    })
  })
})

describe('UC12 ch8 f8-4 negative convexity', () => {
  it('check values at 2, 4, 6, 8, 10 percent', () => {
    const want: Record<number, [number, number, number, number]> = {
      2: [192.69, 100, 108.67, 100.92],
      4: [149.3, 100, 105.1, 101.26],
      6: [120.59, 98.84, 101.02, 99.77],
      8: [100.29, 89.86, 90.95, 90.34],
      10: [85.29, 79.78, 80.37, 80.08],
    }
    for (const [r, vals] of Object.entries(want))
      (['never', 'optimal', 'pool', 'variant'] as const).forEach((k, i) => close(convexityValue(k, +r / 100), vals[i], 0.005))
  })
  it('grid', () => {
    expect(CONVEXITY_RATES[0]).toBe(1)
    expect(CONVEXITY_RATES[CONVEXITY_RATES.length - 1]).toBe(14)
    for (const r of CONVEXITY_RATES.filter((x) => x % 3 === 0)) expect(convexityValue('optimal', r / 100)).toBeLessThanOrEqual(100 + 1e-9)
  })
})
