import { describe, expect, it } from 'vitest'
import { integrate } from '../uc05/nl'
import {
  F192_HIGHLIGHT,
  F192_LEVELS,
  F193_LEAVE,
  F193_STARTS,
  F191_STARTS,
  contourClosed,
  eigLine,
  f191Trajectory,
  f192Field,
  f193Trajectory,
  f194A,
  f194B,
  f194C,
  gridPoints,
  hOf,
  i192Info,
  arrowScale,
  perturbed,
  baseOf,
  shapeOf,
  presetOf,
  probe,
  saddleLines,
  tdTrail,
  topOfContour,
  typeOf,
  vPrime,
} from '../uc05/math-ch19'

const close = (a: number, b: number, tol = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('nl.ts integrator', () => {
  it('matches exp(-t) and a harmonic oscillator to 1e-9', () => {
    const r = integrate((_t, y) => [-y[0]], [1], 0, 5, { rtol: 1e-10, atol: 1e-12 })
    close(r.y[r.y.length - 1][0], Math.exp(-5), 1e-9)
    const h = integrate((_t, y) => [y[1], -y[0]], [1, 0], 0, 20, { rtol: 1e-10, atol: 1e-12 })
    close(h.y[h.y.length - 1][0], Math.cos(20), 1e-7)
  })
  it('stops exactly at an event', () => {
    const r = integrate((_t, y) => [y[0]], [1], 0, 10, { stop: (_t, y) => y[0] >= 2 })
    expect(r.stopped).toBe(true)
    close(r.t[r.t.length - 1], Math.log(2), 1e-9)
  })
})

describe('i19-1 linearization error (spec values)', () => {
  const e = (id: 'A' | 'B' | 'C', r: number, phi: number) => probe(presetOf(id), r, phi).err as number
  it('preset A', () => {
    close(e('A', 1, 45), 0.0514, 5e-5)
    close(e('A', 0.5, 45), 0.0131, 5e-5)
  })
  it('presets B and C', () => {
    close(e('B', 1, 45), 0.7071, 5e-5)
    close(e('C', 1, 45), 0.3536, 5e-5)
  })
  it('the error falls at least in proportion to r: like r for B (quadratic terms), like r² for A and C (cubic terms)', () => {
    const ratio = (id: 'A' | 'B' | 'C') => e(id, 0.2, 45) / e(id, 0.4, 45)
    close(ratio('B'), 0.5, 0.02)
    close(ratio('A'), 0.25, 0.02)
    close(ratio('C'), 0.25, 0.02)
  })
  it('null when the linear part vanishes in the probe direction', () => {
    const P = { ...presetOf('A'), A: [[1, 1], [1, 1]] as [[number, number], [number, number]] }
    const p = probe(P, 1, 135)
    expect(p.err).toBeNull()
    expect(Number.isFinite(p.absErr)).toBe(true)
  })
  it('grid has 81 points and the true arrows are at most 0.3 long', () => {
    const P = presetOf('B')
    const g = gridPoints(P)
    expect(g.length).toBe(81)
    const s = arrowScale(P)
    const longest = Math.max(...g.map((p) => Math.hypot(...P.F(p[0], p[1])))) * s
    close(longest, 0.3, 1e-12)
  })
  it('readout of the matrices: T, D, Delta, eigenvalues, types', () => {
    const A = presetOf('A').A
    const tA = typeOf(A)
    close(tA.T, -1)
    close(tA.D, 2)
    close(tA.delta, -7)
    expect(tA.label).toBe('spiral sink')
    expect(tA.stable).toBe(true)
    expect(eigLine(A)).toBe('−0.500 ± 1.323 i')
    const tB = typeOf(presetOf('B').A)
    expect(tB.label).toBe('spiral sink')
    close(tB.delta, -3)
    expect(eigLine(presetOf('B').A)).toBe('−0.500 ± 0.866 i')
    const tC = typeOf(presetOf('C').A)
    expect(tC.label).toBe('centre')
    expect(tC.stable).toBe(false)
    expect(eigLine(presetOf('C').A)).toBe('0.000 ± 1.000 i')
  })
})

describe('typeOf thresholds', () => {
  it('covers every kind', () => {
    expect(typeOf([[1, 2], [3, -1]]).key).toBe('saddle')
    expect(typeOf([[-1, 0], [0, -2]]).key).toBe('nodal-sink')
    expect(typeOf([[1, 0], [0, 2]]).key).toBe('nodal-source')
    expect(typeOf([[0.1, 1], [-1, 0.1]]).key).toBe('spiral-source')
    expect(typeOf([[3, -1], [-6, 2]]).key).toBe('zero')
    expect(typeOf([[-1, 0], [0, -1]]).label).toBe('star node (stable)')
    expect(typeOf([[-1, 1], [0, -1]]).key).toBe('defective')
    expect(typeOf([[0, 0], [0, 0]]).key).toBe('zero-matrix')
    expect(eigLine([[-1, 1], [0, -1]])).toBe('repeated eigenvalue −1.000')
    expect(eigLine([[1, 2], [3, -1]])).toMatch(/^2\.646, −2\.646$/)
  })
})

describe('f19-1 pendulum', () => {
  const end = (i: number) => f191Trajectory(F191_STARTS[i].p).end
  it('T1 goes over the top and ends at (2π, 0); T2 and T3 end at (0, 0)', () => {
    const e1 = end(0)
    close(e1[0], 2 * Math.PI, 0.011)
    close(e1[1], 0, 1e-3)
    const e2 = end(1)
    close(Math.hypot(e2[0], e2[1]), 0, 0.011)
    const e3 = end(2)
    close(Math.hypot(e3[0], e3[1]), 0, 0.011)
  })
  it('saddle eigenlines have half-length 0.9 in θ', () => {
    const s = saddleLines(Math.PI)
    close(s.stable[1][0] - s.stable[0][0], 1.8)
    close(s.unstable[1][1] - s.unstable[0][1], 1.8)
    // directions (1, -2) and (1, 1)
    close((s.stable[1][1] - s.stable[0][1]) / (s.stable[1][0] - s.stable[0][0]), -2)
    close((s.unstable[1][1] - s.unstable[0][1]) / (s.unstable[1][0] - s.unstable[0][0]), 1)
  })
})

describe('f19-2 contours of h', () => {
  it('h(1, 1) = e^-2 and the highlighted level passes through (2, 1) and (0.4064, 1)', () => {
    close(hOf(1, 1), Math.exp(-2), 1e-12)
    close(F192_HIGHLIGHT, 0.0996, 1e-4)
    close(hOf(2, 1), F192_HIGHLIGHT, 1e-12)
    close(hOf(0.4064, 1), F192_HIGHLIGHT, 1e-4)
  })
  it('every drawn contour is closed and h is constant on it', () => {
    for (const C of F192_LEVELS) {
      const c = contourClosed(C)
      close(c[0][0], c[c.length - 1][0], 1e-12)
      for (const p of c) close(hOf(p[0], p[1]) / C, 1, 1e-6)
    }
  })
  it('(1, 2) lies on the highlighted contour and the field there points right', () => {
    close(hOf(1, 2), F192_HIGHLIGHT, 1e-12)
    expect(f192Field(1, 2)).toEqual([1, 0])
    close(topOfContour(F192_HIGHLIGHT)[1], 2, 1e-9)
  })
})

describe('f19-3 predator–prey portrait', () => {
  it('every start ends at (1, 1)', () => {
    for (const p of [...F193_STARTS, F193_LEAVE]) {
      const t = f193Trajectory(p)
      const e = t[t.length - 1]
      close(Math.hypot(e[0] - 1, e[1] - 1), 0, 2e-3)
    }
  })
})

describe('f19-4 one linearization, three fates', () => {
  it('panel (a) spirals in: V falls from 0.25 to about 0.0126, ending near (0.093, 0.062)', () => {
    const a = f194A()
    close(a.V1, 0.0126, 6e-4)
    close(a.end[0], 0.093, 0.01)
    close(a.end[1], 0.062, 0.01)
    expect(a.turns).toBeGreaterThan(12)
    expect(a.drawn.length).toBeLessThan(5000)
  })
  it('panel (b) is the circle of radius 0.5', () => {
    for (const p of f194B()) close(Math.hypot(p[0], p[1]), 0.5, 1e-12)
  })
  it('panel (c) stops at distance 1.5 near t = 14.17', () => {
    const c = f194C()
    close(c.tStop, 14.17, 0.1)
    const e = c.pts[c.pts.length - 1]
    close(Math.hypot(e[0], e[1]), 1.5, 1e-9)
  })
  it('V′ = −2y⁴, 0, +2y⁴', () => {
    close(vPrime(-1, 0.3, 0.7), -2 * 0.7 ** 4, 1e-12)
    close(vPrime(0, 0.3, 0.7), 0, 1e-12)
    close(vPrime(1, 0.3, 0.7), 2 * 0.7 ** 4, 1e-12)
  })
})

describe('i19-2 structural stability', () => {
  it('default readouts: centre, identity, eps = 0', () => {
    const i = i192Info('centre', 'identity', 0)
    close(i.now.T, 0)
    close(i.now.D, 1)
    close(i.now.delta, -4)
    expect(i.now.label).toBe('centre')
    expect(i.changed).toBe(false)
    expect(i.base.stable).toBe(false)
  })
  it('eps = 0.05: 0.050 ± 1.000 i, spiral source, per-turn factor 1.369', () => {
    const i = i192Info('centre', 'identity', 0.05)
    expect(eigLine(i.A)).toBe('0.050 ± 1.000 i')
    expect(i.now.label).toBe('spiral source')
    expect(i.changed).toBe(true)
    close(i.turn as number, 1.369, 5e-4)
  })
  it('lower-left entry keeps the centre a centre below eps = 1', () => {
    for (const eps of [-1, -0.5, 0.3, 0.99]) {
      const i = i192Info('centre', 'lowerleft', eps)
      expect(i.now.key).toBe('centre')
      expect(i.note).toMatch(/stays 0/)
    }
    expect(i192Info('centre', 'lowerleft', 1).now.key).toBe('zero')
  })
  it('saddles and nodal sinks keep their type under small nudges; the borderline kinds do not', () => {
    for (const shape of ['identity', 'diag2', 'lowerleft'] as const) {
      expect(i192Info('saddle', shape, 0.05).changed).toBe(false)
      expect(i192Info('saddle', shape, -0.05).changed).toBe(false)
      expect(i192Info('sink', shape, 0.05).changed).toBe(false)
      expect(i192Info('sink', shape, -0.05).changed).toBe(false)
    }
    expect(i192Info('zero', 'identity', 0.05).changed).toBe(true)
    expect(i192Info('star', 'diag2', 0.05).changed).toBe(true)
    expect(i192Info('defective', 'lowerleft', 0.05).changed).toBe(true)
    expect(i192Info('defective', 'lowerleft', -0.05).now.key).toBe('spiral-sink')
  })
  it('star node + identity stays a star node; at eps = 1 it is the zero matrix', () => {
    const i = i192Info('star', 'identity', 0.5)
    expect(i.now.key).toBe('star')
    expect(i.note).toMatch(/star node, stable/)
    expect(i192Info('star', 'identity', 1).now.label).toBe('zero matrix (every point critical)')
  })
  it('trail has 101 finite points', () => {
    const t = tdTrail(baseOf('centre'), shapeOf('identity'))
    expect(t.length).toBe(101)
    for (const p of t) expect(p.every(Number.isFinite)).toBe(true)
    expect(perturbed(baseOf('centre'), shapeOf('identity'), 0.5)[0][0]).toBe(0.5)
  })
})
