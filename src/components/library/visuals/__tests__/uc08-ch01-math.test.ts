import { describe, expect, it } from 'vitest'
import {
  F11_CROSS,
  F12_SLOPES,
  I11_G,
  I12_LINE_DIST,
  PWL_FSTAR,
  PWL_G,
  PWL_R,
  distDisc,
  distLine,
  f11,
  f12,
  f12Level,
  f13,
  f13Step,
  i11Active,
  i11Creases,
  i11F,
  i11Run,
  i12Chord,
  i12Path,
  i12Ratio,
  i12Relation,
  pwlAllRuns,
  pwlAsymptote,
  pwlInstance,
  rayInBox,
} from '../uc08/math-ch01'

describe('UC08 ch1 f1-1 / f1-2 / f1-3', () => {
  it('f1-1 piecewise function, breakpoints and failing line', () => {
    expect(f11(-2)).toBe(2)
    expect(f11(0)).toBe(0)
    expect(f11(2)).toBe(1)
    expect(f11(4)).toBe(5)
    expect(f11(1)).toBe(0.5)
    expect(0.6 * F11_CROSS).toBeCloseTo(f11(F11_CROSS), 12)
    expect(0.6 * 1).toBeGreaterThan(f11(1))
    // supporting lines stay below, failing line crosses above
    for (const s of [-1, -0.25, 0.5]) for (let x = -2; x <= 4; x += 0.25) expect(s * x).toBeLessThanOrEqual(f11(x) + 1e-12)
    for (const s of [0.5, 1.25, 2]) for (let x = -2; x <= 4; x += 0.25) expect(1 + s * (x - 2)).toBeLessThanOrEqual(f11(x) + 1e-12)
  })
  it('f1-2 level curve vertices on the crease; one-sided slopes at (5, 5)', () => {
    expect(f12(5, 5)).toBeCloseTo(1, 12)
    expect(f12(2, 5)).toBeCloseTo(3.7, 12)
    for (const c of [-0.5, 0, 0.5, 1, 1.5, 2]) {
      const branches = f12Level(c, [-1, 8], [-1, 8])
      // f ≥ −0.2 on the window, so the level c = −0.5 of the spec lies entirely outside it
      if (c === -0.5) expect(branches).toHaveLength(0)
      else expect(branches.length).toBeGreaterThan(0)
      for (const [a, b] of branches) for (const p of [a, b]) expect(f12(p[0], p[1])).toBeCloseTo(c, 9)
    }
    expect(f12Level(1, [-1, 8], [-1, 8])).toHaveLength(2)
    expect((f12(5.1, 5) - f12(5, 5)) / 0.1).toBeCloseTo(F12_SLOPES.e1, 9)
    expect((f12(4.9, 5) - f12(5, 5)) / 0.1).toBeCloseTo(-(-F12_SLOPES.me1), 9)
    expect(f12(4, 4) - 1).toBeCloseTo(F12_SLOPES.diagonalPerUnit, 9)
    // f(t, t) = 0.2 t
    expect(f12(30, 30)).toBeCloseTo(6, 12)
    expect(rayInBox([20, 20], [-1, -1], [-1, 8], [-1, 8])).toEqual([[8, 8], [-1, -1]])
  })
  it('f1-3 the step raises f but shrinks the distance', () => {
    expect(f13(1, 0)).toBe(1)
    const s = f13Step()
    expect(s[0]).toBeCloseTo(0.9, 12)
    expect(s[1]).toBeCloseTo(-0.2, 12)
    expect(f13(s[0], s[1])).toBeCloseTo(1.3, 12)
    expect(Math.hypot(s[0], s[1])).toBeCloseTo(0.922, 3)
    // distance decreases for 0 < α < 0.4
    const dist = (a: number) => Math.hypot(1 - a, -2 * a)
    expect(dist(0.39)).toBeLessThan(1)
    expect(dist(0.41)).toBeGreaterThan(1)
  })
})

describe('UC08 ch1 f1-4 (Park–Miller instance) parity with ch01_verify.py', () => {
  const inst = pwlInstance()
  const runs = pwlAllRuns(3000)
  const at = (gap: Float64Array, ks: number[]) => ks.map((k) => Number(gap[k - 1].toPrecision(4)))
  const KS = [1, 10, 100, 500, 1000, 2000, 3000]
  it('f⋆, G, R and initial value', () => {
    const b0 = Math.max(...inst.b)
    expect(b0).toBeCloseTo(2.90296, 5)
    expect(PWL_FSTAR).toBeCloseTo(1.42774, 5)
    expect(PWL_G).toBeCloseTo(5.581, 3)
    expect(PWL_R).toBeCloseTo(1.935, 3)
    let g = 0
    for (let i = 0; i < 100; i++) g = Math.max(g, Math.hypot(...Array.from(inst.A.subarray(i * 20, i * 20 + 20))))
    expect(g).toBeCloseTo(PWL_G, 9)
  })
  const expected: Record<string, number[]> = {
    'γ = 0.05': [1.475, 0.7407, 0.2047, 0.1296, 0.1054, 0.05827, 0.04676],
    'γ = 0.01': [1.475, 1.245, 0.5336, 0.1449, 0.1112, 0.09483, 0.08309],
    'γ = 0.005': [1.475, 1.319, 0.6607, 0.2351, 0.1403, 0.1061, 0.09719],
    '0.1/√k': [1.475, 0.7005, 0.1662, 0.1063, 0.09279, 0.07544, 0.06603],
    '1/√k': [1.475, 1.475, 0.604, 0.2067, 0.1603, 0.08527, 0.06544],
    '1/k': [1.475, 1.475, 0.1915, 0.06815, 0.05938, 0.0533, 0.05025],
    '10/k': [1.475, 1.475, 0.7003, 0.09676, 0.05259, 0.02132, 0.01298],
    'Polyak (f⋆ known)': [1.475, 0.7021, 0.168, 0.1242, 0.08812, 0.04913, 0.03045],
    'Polyak (estimated, γ_k = 10/(10+k))': [1.475, 0.6983, 0.1527, 0.1058, 0.0972, 0.09261, 0.08998],
    'filtered, β = 0.25': [1.475, 0.7656, 0.3247, 0.09728, 0.03604, 0.01728, 0.0104],
    'CFM, γ = 1.5': [1.475, 0.5281, 0.2094, 0.09217, 0.03975, 0.01858, 0.01165],
  }
  for (const run of [...runs.a, ...runs.b, ...runs.c]) {
    it(`check values: ${run.label}`, () => {
      expect(at(run.gap, KS)).toEqual(expected[run.label])
    })
  }
  it('asymptotic guarantees G γ / 2', () => {
    expect([0.05, 0.01, 0.005].map((g) => Number(pwlAsymptote(g).toFixed(3)))).toEqual([0.14, 0.028, 0.014])
  })
})

describe('UC08 ch1 i1-1 three-piece function', () => {
  const R0 = Math.sqrt(12.5)
  it('first steps of the constant step size α = 0.1', () => {
    const r = i11Run('size', 0.1, 4, [-1.5, 3])
    const want: [number, number, number][] = [[-1.5, 3, 8.5], [-1.3, 2.9, 8], [-1.1, 2.8, 7.5], [-0.9, 2.7, 7]]
    want.forEach(([a, b, f], i) => {
      expect(r.xs[i][0]).toBeCloseTo(a, 12)
      expect(r.xs[i][1]).toBeCloseTo(b, 12)
      expect(r.f[i]).toBeCloseTo(f, 12)
    })
  })
  it('default readouts (constant step length γ = 0.1, K = 100)', () => {
    const r = i11Run('length', 0.1, 100, [-1.5, 3])
    expect(r.xs).toHaveLength(100)
    expect(r.xs[99][0]).toBeCloseTo(0.9479, 4)
    expect(r.xs[99][1]).toBeCloseTo(0.5757, 4)
    expect(r.f[99]).toBeCloseTo(1.1799, 4)
    expect(r.fBest[99]).toBeCloseTo(1.033, 4)
    expect(r.fBest[99] - 1).toBeCloseTo(0.03301, 5)
    expect(r.R).toBeCloseTo(R0, 12)
    expect(r.R).toBeCloseTo(3.536, 3)
    expect(I11_G).toBeCloseTo(3.162, 3)
    expect(r.bound[99]).toBeCloseTo(2.135, 3)
  })
  it('other presets at K = 100', () => {
    const c = i11Run('size', 0.07, 100, [-1.5, 3])
    expect(c.xs[99][0]).toBeCloseTo(1.02, 4)
    expect(c.xs[99][1]).toBeCloseTo(0.69, 4)
    expect(c.f[99]).toBeCloseTo(1.4, 4)
    expect(c.fBest[99]).toBeCloseTo(1.15, 4)
    expect(c.bound[99]).toBeCloseTo(1.243, 3)
    const s = i11Run('sqrt', 0.5, 100, [-1.5, 3])
    expect(s.xs[99][0]).toBeCloseTo(0.9253, 4)
    expect(s.xs[99][1]).toBeCloseTo(0.5499, 4)
    expect(s.f[99]).toBeCloseTo(1.1994, 4)
    expect(s.fBest[99]).toBeCloseTo(1.0263, 4)
    const k = i11Run('inv', 1, 100, [-1.5, 3])
    expect(k.xs[99][0]).toBeCloseTo(1.0093, 4)
    expect(k.xs[99][1]).toBeCloseTo(0.5221, 4)
    expect(k.f[99]).toBeCloseTo(1.0536, 4)
    expect(k.fBest[99]).toBeCloseTo(1.0036, 4)
  })
  it('Polyak reaches x⋆ at k = 3 and then stops', () => {
    const p = i11Run('polyak', 0, 100, [-1.5, 3])
    expect(p.xs[1][0]).toBeCloseTo(1.5, 12)
    expect(p.xs[1][1]).toBeCloseTo(1.5, 12)
    expect(p.xs[2][0]).toBeCloseTo(1, 12)
    expect(p.xs[2][1]).toBeCloseTo(0.5, 12)
    expect(p.fBest[99]).toBeCloseTo(1, 12)
    expect(p.stoppedAt).toBe(3)
    expect(p.alphas[2]).toBe(0)
    expect(p.xs[99][0]).toBeCloseTo(1, 9)
  })
  it('ties use the lowest index; creases lie on tied pieces above the third', () => {
    expect(i11Active([1, 0.5])).toMatchObject({ j: 0, tie: true })
    expect(i11Active([-1.5, 3]).tie).toBe(false)
    expect(i11F([1, 0.5])).toBe(1)
    for (const c of i11Creases()) {
      const p: [number, number] = [c.from[0] + 0.7 * c.dir[0], c.from[1] + 0.7 * c.dir[1]]
      const v = [0, 1, 2].map((i) => [[1, 2], [-2, 1], [1, -3]][i][0] * p[0] + [[1, 2], [-2, 1], [1, -3]][i][1] * p[1] + [-1, 2.5, 1.5][i])
      expect(v[c.pieces[0]]).toBeCloseTo(v[c.pieces[1]], 9)
      expect(v[c.pieces[0]]).toBeGreaterThan(Math.min(...v) + 1e-6)
      expect(v[c.pieces[0]]).toBeCloseTo(Math.max(...v), 9)
    }
  })
})

describe('UC08 ch1 i1-2 alternating projections', () => {
  it('default trace (r = 2, start (4, 2))', () => {
    const p = i12Path(2, [4, 2])
    expect(p).toHaveLength(106)
    expect(p[0].d1).toBeCloseTo(2.4721, 4)
    expect(p[0].d2).toBeCloseTo(1.7889, 4)
    expect(p[0].next).toBe('disc')
    expect(p[1].x[0]).toBeCloseTo(1.7889, 4)
    expect(p[1].x[1]).toBeCloseTo(0.8944, 4)
    expect(p[1].d1).toBe(0)
    expect(p[1].d2).toBeCloseTo(0.1889, 4)
    expect(p[2].x[0]).toBeCloseTo(1.8733, 4)
    expect(p[2].x[1]).toBeCloseTo(1.0633, 4)
    expect(p[2].d1).toBeCloseTo(0.1541, 4)
    expect(p[3].x[0]).toBeCloseTo(1.7393, 4)
    expect(p[3].d2).toBeCloseTo(0.1279, 4)
    expect(p.slice(0, 6).map((s) => s.max.toFixed(4))).toEqual(['2.4721', '0.1889', '0.1541', '0.1279', '0.1075', '0.0912'])
    const ratios = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => Number(i12Ratio(p, i)!.toFixed(3)))
    expect(ratios).toEqual([0.816, 0.83, 0.84, 0.849, 0.855, 0.861, 0.865, 0.869, 0.872, 0.875])
    const last = p[105]
    expect(last.max).toBeLessThan(1e-6)
    expect(p[104].max).toBeGreaterThanOrEqual(1e-6)
    expect(last.next).toBeNull()
    expect(last.x[0]).toBeCloseTo(1.6, 4)
    expect(last.x[1]).toBeCloseTo(1.2, 4)
  })
  it('chord, relations and the disjoint two-point cycle', () => {
    const [a, b] = i12Chord(2)!
    expect(a[0]).toBeCloseTo(1.6, 12)
    expect(a[1]).toBeCloseTo(1.2, 12)
    expect(b[0]).toBeCloseTo(0, 12)
    expect(b[1]).toBeCloseTo(2, 12)
    expect(i12Chord(1.5)).toBeNull()
    expect(i12Relation(2)).toBe('intersect')
    expect(i12Relation(1.5)).toBe('disjoint')
    expect(i12Relation(I12_LINE_DIST)).toBe('touch')
    const p = i12Path(1.5, [4, 2])
    expect(p).toHaveLength(201)
    const last = p[p.length - 1]
    expect(last.max).toBeCloseTo(I12_LINE_DIST - 1.5, 4)
    expect(last.max.toFixed(4)).toBe('0.2889')
    expect(last.next).toBeNull()
  })
  it('edge cases: start on the chord, start at the origin', () => {
    const f = i12Path(2, [1.6, 1.2])
    expect(f).toHaveLength(1)
    expect(f[0].max).toBeLessThan(1e-6)
    const o = i12Path(2, [0, 0])
    expect(Number.isFinite(o[1].x[0])).toBe(true)
    expect(o[0].d1).toBe(0)
    expect(distLine([0.8, 1.6])).toBeCloseTo(0, 12)
    expect(distDisc([0.8, 1.6], 2)).toBe(0)
  })
})
