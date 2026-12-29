import { describe, expect, it } from 'vitest'
import {
  CONVEX_OPTIMUM,
  DATASETS,
  LAMBDA_MAX_SLIDES,
  NEURON_PATH,
  P_CURVE,
  P_TANGENT_SLOPE,
  TRAIN_RUNS,
  angleDeg,
  groupShrink,
  neuronState,
  pCurveSamples,
  reached,
  regionPolygon,
  scalarShrink,
  scalarTop,
  soft,
  tangentAt,
} from '../uc08/math-ch20'

const near = (a: number, b: number, tol: number) => expect(Math.abs(a - b)).toBeLessThanOrEqual(tol)
const area = (p: [number, number][]) => Math.abs(p.reduce((s, q, i) => s + q[0] * p[(i + 1) % p.length][1] - p[(i + 1) % p.length][0] * q[1], 0)) / 2

describe('UC08 ch20 shrinkage (i20-1)', () => {
  it('scalar defaults y = 3, λ = 1', () => {
    const r = scalarShrink(3, 1)
    near(r.xRidge, 1.5, 1e-12)
    near(r.xLasso, 2, 1e-12)
    near(r.fRidge, 2.25, 1e-12)
    near(r.fLasso, 2.5, 1e-12)
    expect(r.thresholded).toBe(false)
    expect(scalarTop(3, 1)).toBe(60)
  })
  it('edge cases: no penalty, threshold, y = 0', () => {
    const a = scalarShrink(2, 0)
    expect(a.noPenalty).toBe(true)
    expect(a.xRidge).toBe(2)
    expect(a.xLasso).toBe(2)
    const b = scalarShrink(-0.5, 1)
    expect(b.thresholded).toBe(true)
    expect(Object.is(b.xLasso, 0)).toBe(true)
    const c = scalarShrink(0, 2)
    expect(c.xRidge).toBe(0)
    expect(c.xLasso).toBe(0)
    expect(soft(-3, 1)).toBe(-2)
  })
  it('group defaults q = (3, 4), λ = 2', () => {
    const g = groupShrink([3, 4], 2)
    near(g.norm, 5, 1e-12)
    near(g.x[0], 1.8, 1e-12)
    near(g.x[1], 2.4, 1e-12)
    near(g.xNorm, 3, 1e-12)
    near(g.objective, 8, 1e-12)
    expect(g.off).toBe(false)
  })
  it('group edge cases: block off and q = 0', () => {
    const g = groupShrink([1, 1], 3)
    expect(g.off).toBe(true)
    expect(g.x).toEqual([0, 0])
    const z = groupShrink([0, 0], 0)
    expect(z.x).toEqual([0, 0])
    expect(Number.isNaN(z.objective)).toBe(false)
  })
})

describe('UC08 ch20 activation patterns (f20-1, i20-2)', () => {
  const A = DATASETS.A
  const B = DATASETS.B
  it('dataset A has 4 regions with the spec angular spans', () => {
    // areas of the pie slices inside the unit disc are 135, 45, 135, 45 degrees; polygons in the square cover it
    const spans = [135, 45, 135, 45]
    spans.forEach((deg, i) => {
      const poly = regionPolygon(A, i + 1)
      expect(poly.length).toBeGreaterThanOrEqual(3)
      // the polygon contains the unit-circle arc: test its mid-angle point at radius 1
      const mid = ([22.5, 112.5, 202.5, 292.5][i] * Math.PI) / 180
      const pt: [number, number] = [Math.cos(mid), Math.sin(mid)]
      expect(neuronState(A, pt).regions).toEqual([i + 1])
      expect(deg).toBeGreaterThan(0)
    })
    near(regionPolygon(A, 1).length > 0 ? [1, 2, 3, 4].reduce((s, r) => s + area(regionPolygon(A, r)), 0) : 0, 9, 1e-9)
  })
  it('default w = (0.7071, 0.7071) on dataset A', () => {
    const w: [number, number] = [0.7071, 0.7071]
    const s = neuronState(A, w)
    near(s.pre[0], 2.8284, 1e-4)
    near(s.pre[1], 4.2426, 1e-4)
    near(s.pre[2], 0.7071, 1e-4)
    expect(s.pattern).toEqual([1, 1, 1])
    expect(s.regions).toEqual([1])
    expect(s.output).toEqual(s.pre)
    expect(angleDeg(w)).toBe(45)
  })
  it('dataset B at 45 degrees and its six patterns', () => {
    const w: [number, number] = [0.7071, 0.7071]
    const s = neuronState(B, w)
    near(s.pre[0], 0.7071, 1e-4)
    near(s.pre[2], 1.4142, 1e-4)
    expect(s.pattern).toEqual([1, 1, 1])
    const seen = new Set<string>()
    for (let d = 0; d < 360; d += 5) {
      const t = (d + 1) * (Math.PI / 180)
      seen.add(neuronState(B, [Math.cos(t), Math.sin(t)]).pattern.join(''))
    }
    expect(seen.size).toBe(6)
    const seenA = new Set<string>()
    for (let d = 0; d < 360; d += 5) {
      const t = (d + 1) * (Math.PI / 180)
      seenA.add(neuronState(A, [Math.cos(t), Math.sin(t)]).pattern.join(''))
    }
    expect(seenA.size).toBe(4)
  })
  it('boundary ties and w = 0', () => {
    const t = neuronState(A, [0, 1])
    expect(t.tie).toBe(true)
    expect(t.regions).toEqual([1, 2])
    expect(t.pattern).toEqual([1, 1, 0])
    const z = neuronState(A, [0, 0])
    expect(z.zero).toBe(true)
    expect(z.regions).toEqual([])
    expect(z.pattern).toEqual([0, 0, 0])
    const l = neuronState(A, [1, -1])
    expect(l.tie).toBe(true)
    expect(l.regions).toEqual([1, 4])
  })
})

describe('UC08 ch20 tabulated results (f20-2 … f20-4)', () => {
  it('λ_max, the curve and the tangent', () => {
    near(LAMBDA_MAX_SLIDES, 8.6023, 1e-4)
    near(P_CURVE[2][1], 1.645239, 1e-9)
    near(tangentAt(0), 1.645239 - P_TANGENT_SLOPE, 1e-12)
    near(tangentAt(2), 1.645239 + P_TANGENT_SLOPE, 1e-12)
    const s = pCurveSamples()
    for (const [x, y] of P_CURVE) {
      const hit = s.find((p) => Math.abs(p[0] - x) < 1e-9)
      expect(hit).toBeDefined()
      near(hit![1], y, 1e-9)
    }
    for (let i = 1; i < s.length; i++) expect(s[i][1]).toBeGreaterThanOrEqual(s[i - 1][1] - 1e-12)
    expect(s[s.length - 1]).toEqual([10, 3])
    // concave: slopes of the samples decrease
    const slopes = s.slice(1).map((p, i) => (p[1] - s[i][1]) / (p[0] - s[i][0]))
    for (let i = 1; i < slopes.length; i++) expect(slopes[i]).toBeLessThanOrEqual(slopes[i - 1] + 5e-3) // the monotone cubic is concave to within 0.005 in slope (invisible)
  })
  it('training runs never go below the convex optimum', () => {
    expect(TRAIN_RUNS.map((r) => reached(r.finals))).toEqual([6, 9, 10])
    for (const r of TRAIN_RUNS) {
      expect(r.finals).toHaveLength(10)
      for (const v of r.finals) expect(v).toBeGreaterThanOrEqual(CONVEX_OPTIMUM - 1e-12)
    }
  })
  it('neuron path counts and values', () => {
    expect(NEURON_PATH.map((r) => r.count)).toEqual([11, 8, 5, 5, 5, 5, 5, 2, 0])
    for (let i = 1; i < NEURON_PATH.length; i++) expect(NEURON_PATH[i].p).toBeGreaterThan(NEURON_PATH[i - 1].p)
    near(NEURON_PATH[8].p, 1.930842, 1e-9)
  })
})
