import { describe, expect, it } from 'vitest'
import { clipPolyline, eigenLines, flow, orbit, type Mat2, type Pt } from '../uc05/lin2'
import { autoOrbits, kernelDir } from '../uc05/phase'
import { companion } from '../uc05/math-ch16'
import {
  F171_SCALE,
  F172_PANELS,
  F173_A,
  F173_COEFFS,
  F174_PANELS,
  F175_ITEMS,
  F176_PATH1,
  F176_PATH2,
  classifyCompanion,
  classifyMatrix,
  companionRotation,
  f171,
  f171Field,
  f172Spiral,
  f173,
  snapTD,
  tdEigen,
} from '../uc05/math-ch17'

const close = (a: number, b: number, tol = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(tol)
const closePt = (a: Pt, b: Pt, tol = 1e-6) => {
  close(a[0], b[0], tol)
  close(a[1], b[1], tol)
}

describe('UC05 ch17 — f17-1 … f17-3', () => {
  it('f17-1: clockwise unit circle and the velocity field', () => {
    closePt(f171(0), [1, 0])
    closePt(f171(Math.PI / 2), [0, -1])
    closePt(f171(Math.PI), [-1, 0], 1e-12)
    closePt(f171(1.3), flow([[0, 1], [-1, 0]], 1.3, [1, 0]))
    closePt(f171Field([1, 0]), [0, -1])
    // the longest lattice arrow (corner, |v| = 1.5 √2) is 0.35 long
    close(F171_SCALE * Math.hypot(1.5, 1.5), 0.35, 1e-12)
  })
  it('f17-2: the invariants of each basic portrait hold along the exact orbits', () => {
    const [saddle, sink, source, centre, spiral] = F172_PANELS
    const along = (spec: (typeof F172_PANELS)[number], p: Pt, opts = {}) => orbit(spec.A, p, { rMin: 0.05, ...opts })
    // saddle: x² − y² constant
    for (const p of [[1, 0], [2, 0], [0, 1], [0, 2]] as Pt[]) {
      const pts = along(saddle, p, { rMax: 12 })
      const k = p[0] ** 2 - p[1] ** 2
      for (const q of pts) close(q[0] ** 2 - q[1] ** 2, k, 1e-6 * Math.max(1, Math.abs(k)) * 50)
    }
    // sink node: y / x² constant, arrows inward
    for (const C of [0.5, -0.5, 2, -2]) {
      const pts = along(sink, [1, C])
      for (const q of pts) close(q[1] / (q[0] * q[0]), C, 1e-6)
      expect(Math.hypot(...pts[pts.length - 1])).toBeLessThan(Math.hypot(...pts[0]))
    }
    for (const q of orbit(source.A, [1, 2], { rMin: 0.05 })) close(q[1] / (q[0] * q[0]), 2, 1e-6)
    // centre: circles, clockwise
    const c = orbit(centre.A, [2, 0], { fwd: 0.5, bwd: 0, rMin: 0 })
    for (const q of c) close(Math.hypot(...q), 2, 1e-9)
    expect(c[c.length - 1][1]).toBeLessThan(0)
    // velocity vectors of the spec
    closePt([centre.A[0][0] + 0, centre.A[1][0]], [0, -1])
    closePt([spiral.A[0][0], spiral.A[1][0]], [-1, -1])
    // spiral: x(t) = e^{-t}(sin t + cos t, cos t − sin t)
    for (const t of [-1.2, 0, 2, 6]) closePt(f172Spiral(t), flow(spiral.A, t, [1, 1]), 1e-9)
    // every panel stops at distance 0.05 from the origin (never passes through it)
    for (const p of [...F172_PANELS, ...F174_PANELS]) for (const s of p.starts) for (const q of orbit(p.A, s.p, { rMin: 0.05, fwd: s.fwd, bwd: s.bwd })) expect(Number.isFinite(q[0] + q[1])).toBe(true)
  })
  it('f17-3: eigen-data and the numbers of the text', () => {
    const lines = eigenLines(F173_A)
    expect(lines.map((l) => l.lambda.toFixed(6))).toEqual(['-1.000000', '-6.000000'])
    closePt(f173(1, 1, 1), [0.373, 0.733], 1e-3)
    closePt(f173(1, 1, -1), [809.6, -398.0], 0.1)
    close(f173(1, 1, -1)[1] / f173(1, 1, -1)[0], -0.4916, 1e-3)
    for (const [c1, c2] of F173_COEFFS) closePt(f173(c1, c2, 0.7), flow(F173_A, 0.7, f173(c1, c2, 0)), 1e-9)
    // near the origin the direction is the slow line y = 2x; far away it is the fast line
    const near = f173(1, 1, 5)
    close(near[1] / near[0], 2, 1e-3)
  })
})

describe('UC05 ch17 — classification (Theorem 17.2)', () => {
  const T = (a: Mat2) => classifyMatrix(a).summary
  it('the spec defaults', () => {
    expect(classifyCompanion(-2, 2).summary).toBe('spiral sink, asymptotically stable, clockwise')
    close(classifyCompanion(-2, 2).delta, -4)
    expect(classifyMatrix([[-2, -1], [1, -2]]).summary).toBe('spiral sink, asymptotically stable, counterclockwise')
    const e = classifyMatrix([[-2, -1], [1, -2]]).eig
    close(e.re, -2)
    close(e.im, 1)
  })
  it('every row of the table', () => {
    expect(T([[0, 1], [1, 0]])).toBe('saddle, unstable')
    expect(T([[-1, 0], [0, -2]])).toBe('sink node, asymptotically stable')
    expect(T([[1, 0], [0, 2]])).toBe('source node, unstable')
    expect(T([[0, 1], [-1, 0]])).toBe('centre, neutrally stable, clockwise')
    expect(T([[0, -1], [1, 0]])).toBe('centre, neutrally stable, counterclockwise')
    expect(T([[0.3, 1], [-1, 0.3]])).toBe('spiral source, unstable, clockwise')
    expect(T([[1, 0], [0, 1]])).toBe('star source, unstable')
    expect(T([[-1, 0], [0, -1]])).toBe('star sink, asymptotically stable')
    expect(T([[-1, 1], [0, -1]])).toBe('defective node (sink), asymptotically stable, clockwise')
    expect(T([[-1, -1], [0, -1]])).toBe('defective node (sink), asymptotically stable, counterclockwise')
    expect(T([[-1, 1], [-1, -3]])).toBe('defective node (sink), asymptotically stable, clockwise')
    expect(T([[0, 0], [0, -1]])).toBe('line of critical points, neutrally stable')
    expect(T([[0, 0], [0, 1]])).toBe('line of critical points, unstable')
    expect(T([[0, 1], [0, 0]])).toBe('shear, unstable')
    expect(T([[0, 0], [0, 0]])).toBe('zero matrix, neutrally stable')
    expect(classifyMatrix([[0, 0], [0, 0]]).note).toBe('zero matrix: every point is critical, neutrally stable')
    expect(classifyMatrix([[0, 1], [0, 0]]).note).toBe('shear: unstable')
    expect(classifyMatrix([[0, 0], [0, -1]]).note).toBe('line of critical points: neutrally stable')
    expect(classifyMatrix([[0, 0], [0, 1]]).note).toBe('line of critical points: unstable')
  })
  it('companion form edge cases of the spec', () => {
    expect(classifyCompanion(4, 4).note).toContain('defective node')
    expect(classifyCompanion(4, 4).type).toBe('defective node (source)')
    expect(classifyCompanion(0, 0).note).toBe('T = D = 0: shear, solutions (c1 + c2 t, c2), unstable')
    expect(classifyCompanion(-3, 0).note).toBe('D = 0: line of critical points')
    expect(classifyCompanion(-3, 0).eig.l1).toBeCloseTo(0, 9)
    expect(companionRotation(2)).toBe('clockwise')
    expect(companionRotation(-1)).toBeNull()
    const e = tdEigen(-2, 2)
    expect(e.kind).toBe('complex')
    // the companion matrix has trace T and determinant D
    for (const [t, d] of [[-2, 2], [3, -1], [-4, 4], [0, 5]]) {
      const c = companion(-t, d)
      close(c[0][0] + c[1][1], t)
      close(c[0][0] * c[1][1] - c[0][1] * c[1][0], d)
    }
  })
  it('rotation rule for defective nodes: sign of c, or of −b when c = 0', () => {
    expect(classifyMatrix([[1, 1], [0, 1]]).rotation).toBe('clockwise')
    expect(classifyMatrix([[1, -1], [0, 1]]).rotation).toBe('counterclockwise')
    expect(classifyMatrix([[0, 0], [1, 0]]).rotation).toBeNull() // shear has no rotation text
    expect(classifyMatrix([[3, 1], [-1, 1]]).rotation).toBe('clockwise')
    expect(classifyMatrix([[2, 0], [1, 2]]).rotation).toBe('counterclockwise')
  })
  it('snapping onto the parabola and the axes', () => {
    expect(snapTD(1, 0.2)).toEqual([1, 0.25])
    expect(snapTD(0.1, 3)).toEqual([0, 3])
    expect(snapTD(-3, 0.1)).toEqual([-3, 0])
    expect(snapTD(0.05, 0.05)).toEqual([0, 0])
    expect(snapTD(2, 3)).toEqual([2, 3])
  })
})

describe('UC05 ch17 — exact solutions for the companion portrait (formulas 17.2, 17.3, 17.6)', () => {
  // explicit formulas of the chapter, evaluated independently of the matrix exponential
  const explicit = (T: number, D: number, p: Pt, t: number): Pt => {
    const delta = T * T - 4 * D
    if (delta > 1e-9) {
      const s = Math.sqrt(delta)
      const l1 = (T + s) / 2
      const l2 = (T - s) / 2
      // p = c1 (1, l1) + c2 (1, l2)
      const c1 = (p[1] - l2 * p[0]) / (l1 - l2)
      const c2 = (l1 * p[0] - p[1]) / (l1 - l2)
      return [c1 * Math.exp(l1 * t) + c2 * Math.exp(l2 * t), c1 * l1 * Math.exp(l1 * t) + c2 * l2 * Math.exp(l2 * t)]
    }
    if (delta < -1e-9) {
      const a = T / 2
      const b = Math.sqrt(-delta) / 2
      // x = e^{at}(p0 cos bt + ((p1 − a p0)/b) sin bt)
      const k = (p[1] - a * p[0]) / b
      const x = (s: number) => Math.exp(a * s) * (p[0] * Math.cos(b * s) + k * Math.sin(b * s))
      const h = 1e-6
      return [x(t), (x(t + h) - x(t - h)) / (2 * h)]
    }
    throw new Error('repeated eigenvalue: use the defective formula')
  }
  it('real and complex cases agree with e^{At}', () => {
    for (const [T, D] of [[-5, 4], [3, 2], [-2, 2], [0, 4], [1, -3], [2, 5]]) {
      const A = companion(-T, D)
      for (const p of [[1, 0], [-2, 1.5]] as Pt[])
        for (const t of [0.2, 0.9]) {
          const a = explicit(T, D, p, t)
          const b = flow(A, t, p)
          close(a[0], b[0], 1e-4 * Math.max(1, Math.abs(b[0])))
          close(a[1], b[1], 1e-4 * Math.max(1, Math.abs(b[1])))
        }
    }
  })
  it('repeated case: u = e^{λt}(c1 v + c2 (t v + w)) with v = (1, λ), w = (0, 1)', () => {
    for (const T of [-4, -2, 2, 6]) {
      const D = (T * T) / 4
      const l = T / 2
      const A = companion(-T, D)
      for (const p of [[1, 0], [-2, 1.5]] as Pt[]) {
        const c1 = p[0]
        const c2 = p[1] - l * p[0]
        for (const t of [0.3, 1.1]) {
          const e = Math.exp(l * t)
          const got: Pt = [e * (c1 + c2 * t), e * (c1 * l + c2 * (t * l + 1))]
          closePt(got, flow(A, t, p), 1e-9 * Math.max(1, Math.abs(got[0]), Math.abs(got[1])))
        }
      }
    }
  })
})

describe('UC05 ch17 — f17-5 / f17-6 data and thumbnails', () => {
  it('each thumbnail matrix lies where it is placed (T, D) and has the stated type', () => {
    const expected: Record<number, string> = {
      1: 'saddle',
      2: 'sink node',
      3: 'source node',
      4: 'spiral sink',
      5: 'spiral source',
      6: 'centre',
      7: 'defective node (sink)',
      8: 'defective node (source)',
      9: 'line of critical points',
      10: 'line of critical points',
      11: 'shear',
    }
    for (const it of F175_ITEMS) {
      // the thumbnail matrix has the stated type, and so does the matrix at the place where it is drawn
      expect(classifyMatrix(it.A).type).toBe(expected[it.n])
      expect(classifyCompanion(it.at[0], it.at[1]).type).toBe(expected[it.n])
    }
  })
  it('f17-6 paths: (T, D) = (−b, 4) and (−4, 4 + c); both pass through the defective sink (−4, 4)', () => {
    for (const b of F176_PATH1.b) {
      const c = classifyMatrix(F176_PATH1.A(b))
      closePt([c.T, c.D], F176_PATH1.point(b))
    }
    for (const cc of F176_PATH2.c) {
      const c = classifyMatrix(F176_PATH2.A(cc))
      closePt([c.T, c.D], F176_PATH2.point(cc))
    }
    expect(classifyMatrix(F176_PATH1.A(5)).type).toBe('sink node')
    expect(classifyMatrix(F176_PATH1.A(4)).type).toBe('defective node (sink)')
    expect(classifyMatrix(F176_PATH1.A(2)).type).toBe('spiral sink')
    expect(classifyMatrix(F176_PATH1.A(0)).type).toBe('centre')
    expect(classifyMatrix(F176_PATH1.A(-1)).type).toBe('spiral source')
    expect(classifyMatrix(F176_PATH2.A(1)).type).toBe('spiral sink')
    expect(classifyMatrix(F176_PATH2.A(0)).type).toBe('defective node (sink)')
    expect(classifyMatrix(F176_PATH2.A(-1)).type).toBe('sink node')
    expect(classifyMatrix(F176_PATH2.A(-4)).type).toBe('line of critical points')
    expect(classifyMatrix(F176_PATH2.A(-5)).type).toBe('saddle')
  })
  it('auto portraits: finite, within the window after clipping, kernel line for D = 0', () => {
    for (const it of F175_ITEMS) {
      const orbits = autoOrbits(it.A, 3)
      expect(orbits.length).toBeGreaterThan(0)
      for (const o of orbits) {
        const pts = orbit(it.A, o.p, { rMax: 12, rMin: 0.15, fwd: o.fwd ?? 20, bwd: o.bwd ?? 20, maxPts: 400 })
        for (const q of clipPolyline(pts, [-3, 3], [-3, 3]).flat()) expect(Math.max(Math.abs(q[0]), Math.abs(q[1]))).toBeLessThanOrEqual(3 + 1e-9)
      }
    }
    const kd = kernelDir([[0, 0], [0, -1]])!
    close(Math.abs(kd[0]), 1)
    close(kd[1], 0)
    expect(kernelDir([[1, 0], [0, 1]])).toBeNull()
    expect(kernelDir([[0, 0], [0, 0]])).toBeNull()
  })
})
