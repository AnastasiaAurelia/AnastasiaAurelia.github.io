import { describe, expect, it } from 'vitest'
import { fmt } from '../../viz-kit'
import type { Mat2 } from '../uc01/math-ch11'
import {
  applyExpm,
  arrowMarks,
  classifyFlow,
  compartment1,
  compartment2,
  diskWhere,
  directionField,
  expm2,
  halfPlaneWhere,
  I121_PRESETS,
  LEFT_POINTS,
  markovDirect,
  markovRatio,
  markovSeries,
  markovState,
  markovStatus,
  overshoot,
  partialSumSamples,
  realEigenLines,
  RIGHT_POINTS,
  squareWavePartialSum,
  squareWaveValue,
  tdCategory,
  TD_POINTS,
  trajectory,
} from '../uc01/math-ch12'

const close = (a: number[], b: number[], d = 4) => {
  expect(a).toHaveLength(b.length)
  a.forEach((v, i) => expect(v).toBeCloseTo(b[i], d))
}
const preset = (id: string): Mat2 => I121_PRESETS.find((p) => p.id === id)!.A

describe('UC01 ch12 — f12-1 compartments', () => {
  it('check values', () => {
    close([compartment1(0), compartment2(0)], [4, 0])
    close([compartment1(0.25), compartment2(0.25)], [2.1036, 1.8964])
    close([compartment1(0.5), compartment2(0.5)], [1.406, 2.594])
    close([compartment1(1), compartment2(1)], [1.0549, 2.9451])
    close([compartment1(1.5), compartment2(1.5)], [1.0074, 2.9926])
  })
  it('the total stays 4 and the gap at t = 0.25 is 3e^{-1}', () => {
    for (const t of [0, 0.1, 0.7, 1.5]) expect(compartment1(t) + compartment2(t)).toBeCloseTo(4, 12)
    expect(compartment1(0.25) - 1).toBeCloseTo(3 * Math.exp(-1), 12)
    expect(3 * Math.exp(-1)).toBeCloseTo(1.1, 1)
  })
  it('agrees with e^{At}(4, 0)', () => {
    for (const t of [0.25, 0.5, 1]) close(applyExpm([[-3, 1], [3, -1]], t, [4, 0]), [compartment1(t), compartment2(t)], 10)
  })
})

describe('UC01 ch12 — f12-2 stability regions', () => {
  it('left panel: decay iff Re λ < 0', () => {
    const w = LEFT_POINTS.map((p) => halfPlaneWhere(p.re))
    expect(w).toEqual(['boundary', 'inside', 'inside', 'inside', 'boundary', 'boundary', 'inside', 'outside'])
  })
  it('right panel: unit disk, leapfrog on the circle', () => {
    const w = RIGHT_POINTS.map((p) => diskWhere(p.re, p.im))
    expect(w).toEqual(['boundary', 'inside', 'outside', 'inside', 'boundary', 'boundary', 'inside'])
  })
})

describe('UC01 ch12 — f12-3 trace–determinant map', () => {
  it('marked matrices fall in the right class', () => {
    const cats = TD_POINTS.map((p) => tdCategory(p.T, p.D))
    expect(cats).toEqual(['stable', 'unstable', 'boundary', 'boundary', 'stable', 'boundary'])
  })
})

describe('UC01 ch12 — i12-1 phase portraits', () => {
  it('default: 3e^{-t}(cos 2t, sin 2t); at t = 1 ≈ (−0.459, 1.004)', () => {
    const A: Mat2 = [[-1, -2], [2, -1]]
    close(applyExpm(A, 1, [3, 0]), [3 * Math.exp(-1) * Math.cos(2), 3 * Math.exp(-1) * Math.sin(2)], 12)
    close(applyExpm(A, 1, [3, 0]), [-0.459, 1.004], 3)
    const c = classifyFlow(A, fmt)
    expect([fmt(c.T), fmt(c.D), fmt(c.delta)]).toEqual(['−2.00', '5.00', '−16.00'])
    expect(c.eigenvalues).toBe('−1.00 ± 2.00i')
    expect(c.text).toBe('stable spiral, counterclockwise')
    expect(c.stability).toBe('stable (T < 0 and D > 0)')
  })
  it('e^{A·0} = I and the semigroup property e^{A(s+t)} = e^{As}e^{At}', () => {
    for (const p of I121_PRESETS) {
      close(expm2(p.A, 0).flat(), [1, 0, 0, 1], 12)
      const a = applyExpm(p.A, 0.7, applyExpm(p.A, 0.4, [1, 2]))
      close(a, applyExpm(p.A, 1.1, [1, 2]), 9)
    }
  })
  it('solves du/dt = Au (finite-difference derivative)', () => {
    for (const p of I121_PRESETS) {
      const h = 1e-6
      const u = applyExpm(p.A, 0.8, [3, 0])
      const du = [0, 1].map((i) => (applyExpm(p.A, 0.8 + h, [3, 0])[i] - applyExpm(p.A, 0.8 - h, [3, 0])[i]) / (2 * h))
      close(du, [p.A[0][0] * u[0] + p.A[0][1] * u[1], p.A[1][0] * u[0] + p.A[1][1] * u[1]], 4)
    }
  })
  it('defective (repeated eigenvalue) case is exact: A = [[3, 2], [0, 3]]', () => {
    const E = expm2([[3, 2], [0, 3]], 0.5)
    const g = Math.exp(1.5)
    close(E.flat(), [g, 2 * 0.5 * g, 0, g], 12)
    const R = expm2(preset('repeated'), 1)
    close(R.flat(), [Math.exp(-2) * (1 - 2), Math.exp(-2) * -4, Math.exp(-2) * 1, Math.exp(-2) * (1 + 2)], 12)
  })
  it('compartments: steady state along (1, 3)', () => {
    close(applyExpm(preset('compartments'), 30, [4, 0]), [1, 3], 9)
    const c = classifyFlow(preset('compartments'), fmt)
    expect(c.text).toBe('line of steady states along the eigenvector for λ = 0; other eigenvalue −4.00: approach')
    expect(c.stable).toBe(false)
    expect(c.stability).toBe('not stable')
  })
  it('classification of every preset', () => {
    const t = (id: string) => classifyFlow(preset(id), fmt)
    expect(t('saddle').text).toBe('saddle: unstable')
    expect([t('saddle').T, t('saddle').D]).toEqual([-1, -2])
    expect(t('center').text).toBe('center: solutions go round closed curves (neutral), counterclockwise')
    expect(t('center').eigenvalues).toBe('0.00 ± 3.00i')
    expect(t('spring').text).toBe('stable spiral, counterclockwise')
    expect(classifyFlow([[-1, 2], [-2, -1]], fmt).text).toBe('stable spiral, clockwise')
    expect(t('node').text).toBe('stable node')
    expect(t('node').eigenvalues).toBe('λ1 = −1.00, λ2 = −2.00')
    expect(t('repeated').text).toBe('repeated eigenvalue: stable')
    expect(t('repeated').eigenvalues).toBe('λ = −2.00 (twice)')
    expect(t('unstable').text).toBe('unstable spiral, counterclockwise')
    expect(t('unstable').eigenvalues).toBe('1.00 ± 2.00i')
  })
  it('edge cases: zero matrix, scalar matrix, degenerate, line of steady states escaping', () => {
    expect(classifyFlow([[0, 0], [0, 0]], fmt).text).toBe('every point is a steady state')
    expect(classifyFlow([[-2, 0], [0, -2]], fmt).text).toBe('repeated eigenvalue: stable (every direction is an eigenvector)')
    expect(classifyFlow([[0, 1], [0, 0]], fmt).text).toBe('degenerate: solutions drift along straight lines (not stable)')
    expect(classifyFlow([[1, 1], [1, 1]], fmt).text).toBe('line of steady states along the eigenvector for λ = 0; other eigenvalue 2.00: escape')
    expect(classifyFlow([[2, 0], [0, 3]], fmt).text).toBe('unstable node')
  })
  it('zero matrix: trajectories do not move; no NaN anywhere', () => {
    const Z: Mat2 = [[0, 0], [0, 0]]
    const tr = trajectory(Z, [3, 0], 6)
    expect(tr.pts.every((p) => p[0] === 3 && p[1] === 0)).toBe(true)
    expect(arrowMarks(Z, [3, 0], 6)).toEqual([])
    expect(directionField(Z)).toEqual([])
  })
  it('trajectories stop at |u| > 1000 and report leaving the window', () => {
    const grow: Mat2 = [[5, 0], [0, 5]]
    const tr = trajectory(grow, [3, 0], 20)
    expect(tr.blewUp).toBe(true)
    expect(tr.leftWindow).toBe(true)
    expect(tr.pts.every((p) => Math.hypot(p[0], p[1]) <= 1000)).toBe(true)
    expect(tr.pts.every((p) => Number.isFinite(p[0]) && Number.isFinite(p[1]))).toBe(true)
    const calm = trajectory([[-1, -2], [2, -1]], [3, 0], 6)
    expect(calm.blewUp).toBe(false)
    expect(calm.leftWindow).toBe(false)
    expect(calm.pts).toHaveLength(401)
    close(calm.pts[400], applyExpm([[-1, -2], [2, -1]], 6, [3, 0]), 12)
  })
  it('arrowheads every 0.5 time units and the direction field', () => {
    expect(arrowMarks([[-1, -2], [2, -1]], [3, 0], 6)).toHaveLength(12)
    const f = directionField([[-1, -2], [2, -1]])
    expect(f).toHaveLength(80)
    f.forEach((v) => expect(Math.hypot(v.dir[0], v.dir[1])).toBeCloseTo(1, 12))
  })
  it('real eigenvector lines', () => {
    expect(realEigenLines([[-1, -2], [2, -1]])).toEqual([])
    const lines = realEigenLines(preset('node'))
    expect(lines).toHaveLength(2)
    expect(realEigenLines(preset('repeated'))).toHaveLength(1)
    expect(realEigenLines([[-2, 0], [0, -2]])).toEqual([])
  })
})

describe('UC01 ch12 — i12-2 Markov explorer', () => {
  it('defaults: k = 0, 1, 2, 10 and the steady state', () => {
    const at = (k: number) => markovState(0.1, 0.15, 1, k)
    close(at(0).u, [1000, 0], 9)
    close(at(1).u, [900, 100], 9)
    close(at(2).u, [825, 175], 9)
    close(at(10).u, [622.5, 377.5], 1)
    expect(at(10).u[0]).toBeCloseTo(622.4, 0)
    close(at(0).steady as number[], [600, 400], 9)
    expect(at(0).lambda2).toBeCloseTo(0.75, 12)
  })
  it('closed form equals repeated multiplication, total stays 1000', () => {
    for (const [p, q, s] of [[0.1, 0.15, 1], [0.6, 0.7, 0.3], [0.9, 0.05, 0.5], [1, 1, 0.2], [0.3, 0.7, 0.8]]) {
      for (let k = 0; k <= 40; k++) {
        const a = markovState(p, q, s, k).u
        close(a, markovDirect(p, q, s, k), 7)
        expect(a[0] + a[1]).toBeCloseTo(1000, 7)
      }
    }
  })
  it('ratio to the previous step is λ2 (also when negative)', () => {
    expect(markovRatio(0.1, 0.15, 1, 3)).toBeCloseTo(0.75, 12)
    expect(markovRatio(0.8, 0.5, 1, 4)).toBeCloseTo(-0.3, 12)
    expect(markovRatio(0.1, 0.15, 1, 0)).toBeNull()
  })
  it('ratio is "—" (null) when the previous distance is below 1e-9', () => {
    expect(markovRatio(0.3, 0.7, 0.7, 3)).toBeNull() // λ2 = 0: deviation vanishes after one step
    expect(markovRatio(0.1, 0.15, 0.6, 5)).toBeNull() // start already at the steady state (600, 400)
  })
  it('p = q = 0: identity, no steady-state formula', () => {
    const m = markovState(0, 0, 0.3, 7)
    expect(m.steady).toBeNull()
    expect(m.dev).toBeNull()
    close(m.u, [300, 700], 12)
    expect(markovRatio(0, 0, 0.3, 4)).toBeNull()
    expect(markovStatus(0, 0)).toBe('nobody moves: every split is a steady state')
  })
  it('p = q = 1 swaps every step; (500, 500) is fixed', () => {
    close(markovState(1, 1, 1, 1).u, [0, 1000], 12)
    close(markovState(1, 1, 1, 2).u, [1000, 0], 12)
    close(markovState(1, 1, 0.5, 3).u, [500, 500], 12)
    expect(markovStatus(1, 1)).toBe('the states swap every step: no limit unless the split is (500, 500)')
  })
  it('p + q = 1: steady state after one step', () => {
    expect(markovStatus(0.3, 0.7)).toBe('steady state reached after one step')
    close(markovState(0.3, 0.7, 1, 1).u, [700, 300], 9)
    close(markovState(0.3, 0.7, 1, 5).u, [700, 300], 9)
    expect(markovStatus(0.1, 0.15)).toBeNull()
  })
  it('series has k + 1 entries', () => {
    expect(markovSeries(0.1, 0.15, 1, 40)).toHaveLength(41)
  })
})

describe('UC01 ch12 — f12-4 square-wave partial sums', () => {
  it('check values at π/2', () => {
    expect(squareWavePartialSum(1, Math.PI / 2)).toBeCloseTo(1.2732, 4)
    expect(squareWavePartialSum(5, Math.PI / 2)).toBeCloseTo(1.1035, 4)
    expect(squareWavePartialSum(19, Math.PI / 2)).toBeCloseTo(0.9682, 4)
  })
  it('every S_N is 0 at the jumps', () => {
    for (const N of [1, 5, 19]) for (const x of [0, Math.PI, 2 * Math.PI]) expect(squareWavePartialSum(N, x)).toBeCloseTo(0, 12)
  })
  it('overshoot of S_19 ≈ 1.1798 at π/20', () => {
    const o = overshoot(19)
    expect(o.value).toBeCloseTo(1.1798, 4)
    expect(o.x).toBeCloseTo(Math.PI / 20, 3)
    expect(o.x).toBeCloseTo(0.1571, 3)
  })
  it('the overshoot does not shrink as terms are added', () => {
    expect(overshoot(99).value).toBeGreaterThan(1.17)
    expect(overshoot(99).x).toBeLessThan(overshoot(19).x)
  })
  it('sampling and the wave', () => {
    const s = partialSumSamples(19)
    expect(s).toHaveLength(2000)
    expect(s[0][0]).toBe(0)
    expect(s[1999][0]).toBeCloseTo(2 * Math.PI, 12)
    expect(squareWaveValue(1)).toBe(1)
    expect(squareWaveValue(4)).toBe(-1)
    expect(squareWaveValue(Math.PI)).toBe(0)
  })
})
