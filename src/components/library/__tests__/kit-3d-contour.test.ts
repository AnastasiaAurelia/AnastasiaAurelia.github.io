import { describe, expect, it } from 'vitest'
import { contourSegments, rayHit, segmentsPath } from '../contour'
import { clippedCurve, makeView, paramQuads, surfaceQuads } from '../view3d'

describe('view3d — orthographic camera (MATLAB azimuth/elevation)', () => {
  it('az = 0, el = 0 looks along +y: x to the right, z up', () => {
    const v = makeView(0, 0)
    expect(v.project([1, 0, 0]).x).toBeCloseTo(1, 12)
    expect(v.project([0, 0, 1]).y).toBeCloseTo(1, 12)
    expect(v.project([0, 1, 0]).depth).toBeCloseTo(-1, 12)
  })
  it('screen axes are orthonormal for any view', () => {
    for (const [az, el] of [[-60, 30], [35, 20], [120, 75]]) {
      const v = makeView(az, el)
      const dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
      expect(dot(v.right, v.right)).toBeCloseTo(1, 12)
      expect(dot(v.up, v.up)).toBeCloseTo(1, 12)
      expect(dot(v.right, v.up)).toBeCloseTo(0, 12)
      expect(dot(v.toCamera, v.right)).toBeCloseTo(0, 12)
      expect(dot(v.toCamera, v.up)).toBeCloseTo(0, 12)
    }
  })
  it('higher points appear higher on screen', () => {
    const v = makeView(-60, 30)
    expect(v.project([0, 0, 2]).y).toBeGreaterThan(v.project([0, 0, 1]).y)
  })
})

describe('view3d — meshes', () => {
  it('surface grid: 60 × 60 quads for a 61 × 61 vertex grid, clipped quads dropped', () => {
    const f = (x: number, y: number) => 2 * x * x + 12 * x * y + 20 * y * y
    const all = surfaceQuads(f, [-1.5, 1.5], [-1.5, 1.5], 60, [-1000, 1000])
    expect(all).toHaveLength(3600)
    const clipped = surfaceQuads(f, [-1.5, 1.5], [-1.5, 1.5], 60, [-10, 30])
    expect(clipped.length).toBeLessThan(3600)
    expect(clipped.length).toBeGreaterThan(0)
    for (const q of clipped) for (const p of q.pts) expect(p[2]).toBeLessThanOrEqual(30 + 1e-9)
  })
  it('non-finite heights are dropped, never drawn', () => {
    const q = surfaceQuads((x) => (x > 0 ? NaN : 1), [-1, 1], [-1, 1], 4, [-10, 10])
    expect(q).toHaveLength(8)
  })
  it('parametric mesh', () => {
    const q = paramQuads((u, v) => [Math.cos(u), Math.sin(u), v], [0, 2 * Math.PI], [0, 1], 8, 2)
    expect(q).toHaveLength(16)
  })
  it('clipped curve splits into runs at out-of-range points', () => {
    const runs = clippedCurve((x) => x * x * 10, [1, 0], [-2, 2], 40, [-10, 30])
    expect(runs.length).toBeGreaterThanOrEqual(1)
    for (const r of runs) for (const p of r) expect(p[2]).toBeLessThanOrEqual(30 + 1e-9)
    const split = clippedCurve((x) => (Math.abs(x) < 0.5 ? 100 : 0), [1, 0], [-2, 2], 40, [-10, 30])
    expect(split).toHaveLength(2)
  })
})

describe('contour — marching squares', () => {
  it('unit circle level curve: every segment end lies on the circle', () => {
    const segs = contourSegments((x, y) => x * x + y * y, [-2, 2], [-2, 2], 80, 80, 1)
    expect(segs.length).toBeGreaterThan(100)
    for (const [a, b] of segs) for (const p of [a, b]) expect(Math.hypot(p[0], p[1])).toBeCloseTo(1, 2)
  })
  it('a level above the data gives no segments', () => {
    expect(contourSegments((x, y) => x * x + y * y, [-1, 1], [-1, 1], 20, 20, 100)).toHaveLength(0)
  })
  it('saddle cell: x·y = 0 level gives the two axes (centre value decides the joining)', () => {
    const segs = contourSegments((x, y) => x * y - 1e-3, [-1, 1], [-1, 1], 2, 2, 0)
    expect(segs.length).toBeGreaterThan(0)
  })
  it('ray hit on the circle and path data', () => {
    const segs = contourSegments((x, y) => x * x + y * y, [-2, 2], [-2, 2], 200, 200, 1)
    const hit = rayHit(segs, [0, 0], 45)!
    expect(hit[0]).toBeCloseTo(Math.SQRT1_2, 2)
    expect(hit[1]).toBeCloseTo(Math.SQRT1_2, 2)
    expect(rayHit([], [0, 0], 0)).toBeNull()
    expect(segmentsPath([[[0, 0], [1, 1]]], (p) => p)).toBe('M0.00,0.00L1.00,1.00')
  })
})
