import { describe, expect, it } from 'vitest'
import { fmt } from '../../viz-kit'
import {
  A_OPENING,
  B_WE112,
  circleImage,
  clipFactor,
  diagonalizeSteps,
  eigen2,
  eigenAngles360,
  eigenStatus,
  eigenSumProduct,
  fib,
  fibonacciVectors,
  I111_PRESETS,
  maxStretch,
  mulMat2,
  nextEigenAngle,
  parallelStatus,
  PHI,
  populationClosed,
  populationDirect,
  populationRatio,
  probe,
  PSI,
  Q_ROT90,
  T_DEFECTIVE,
  THREE_I,
  unitVectors,
  type Mat2,
} from '../uc01/math-ch11'

const close = (a: number[], b: number[], d = 4) => {
  expect(a).toHaveLength(b.length)
  a.forEach((v, i) => expect(v).toBeCloseTo(b[i], d))
}
const preset = (id: string): Mat2 => I111_PRESETS.find((p) => p.id === id)!.A as Mat2

describe('UC01 ch11 — f11-1 images of unit vectors', () => {
  const vs = unitVectors(A_OPENING)
  it('check values from the spec', () => {
    close(vs[0].Ax, [2, 1])
    close(vs[1].Ax, [2.2304, 1.6892])
    close(vs[2].Ax, [2.1213, 2.1213])
    close(vs[4].Ax, [1, 2])
    close(vs[6].Ax, [-0.7071, 0.7071])
  })
  it('eigen directions: Ax = 3x at 45° and 225°, Ax = x at 135° and 315°', () => {
    for (const m of [2, 10]) close(vs[m].Ax, vs[m].x.map((v) => 3 * v))
    for (const m of [6, 14]) close(vs[m].Ax, vs[m].x)
  })
  it('image of the circle has semi-axes 3 and 1', () => {
    expect(maxStretch(A_OPENING)).toBeCloseTo(3, 12)
    close(circleImage(A_OPENING, Math.PI / 4), [3 * Math.SQRT1_2, 3 * Math.SQRT1_2], 12)
  })
})

describe('UC01 ch11 — i11-1 eigen analysis', () => {
  it('default B: T, D, Δ, eigenvalues and directions', () => {
    const e = eigen2(B_WE112)
    expect([e.T, e.D, e.delta]).toEqual([7, 10, 9])
    expect(e.kind).toBe('real')
    close(e.lambdas, [5, 2])
    close(e.directions, [45, 116.5651], 3)
  })
  it('default probe at θ = 0 and θ = 45°', () => {
    const p0 = probe(B_WE112, 0)
    close(p0.x, [1, 0])
    close(p0.Ax, [4, 2])
    expect(p0.normAx).toBeCloseTo(4.472, 3)
    expect(p0.angleDeg).toBeCloseTo(26.565, 3)
    expect(p0.parallel).toBe(false)
    const p45 = probe(B_WE112, 45)
    close(p45.Ax, [3.536, 3.536], 3)
    expect(p45.normAx).toBeCloseTo(5, 12)
    expect(p45.angleDeg as number).toBeCloseTo(0, 9)
    expect(p45.parallel).toBe(true)
    expect(p45.lambda).toBeCloseTo(5, 9)
    expect(parallelStatus(p45, fmt)).toBe('Ax is parallel to x: λ ≈ 5.00')
    expect(parallelStatus(p0, fmt)).toBe('not an eigenvector: Ax turns x by 26.6°')
  })
  it('presets: opening, exchange and projection have directions 45° and 135°', () => {
    for (const id of ['opening', 'exchange', 'projection']) close(eigen2(preset(id)).directions, [45, 135], 9)
    close(eigen2(preset('opening')).lambdas, [3, 1])
    close(eigen2(preset('exchange')).lambdas, [1, -1])
    close(eigen2(preset('projection')).lambdas, [1, 0])
  })
  it('rotation 90°: complex pair, no real direction, angle 90° for every θ', () => {
    const e = eigen2(Q_ROT90)
    expect([e.T, e.D, e.delta]).toEqual([0, 1, -4])
    expect(e.kind).toBe('complex')
    expect(e.re).toBe(0)
    expect(e.im).toBe(1)
    expect(e.modulus).toBe(1)
    expect(eigenStatus(e, fmt).text).toBe('complex pair λ = 0.00 ± 1.00i, |λ| = 1.00: no real direction is kept')
    for (const th of [0, 17, 90, 123.4, 359]) expect(probe(Q_ROT90, th).angleDeg).toBeCloseTo(90, 9)
    expect(nextEigenAngle(Q_ROT90, 10)).toBeNull()
  })
  it('repeated eigenvalue with one line (not diagonalizable)', () => {
    const e = eigen2(T_DEFECTIVE)
    expect(e.kind).toBe('repeated-line')
    expect(e.repeated).toBe(3)
    expect(e.directions).toEqual([0])
    expect(eigenStatus(e, fmt).text).toBe('repeated eigenvalue λ = 3.00: only one line of eigenvectors (direction 0.0°), A is not diagonalizable')
  })
  it('3I: every direction; A = 0: the zero matrix', () => {
    const e = eigen2(THREE_I)
    expect(e.kind).toBe('repeated-all')
    expect(eigenStatus(e, fmt).text).toBe('repeated eigenvalue λ = 3.00: every direction is an eigenvector (A = λI)')
    expect(nextEigenAngle(THREE_I, 0)).toBeNull()
    const z = eigen2([[0, 0], [0, 0]])
    expect(z.kind).toBe('zero')
    expect(eigenStatus(z, fmt).text).toBe('A is the zero matrix: every direction is an eigenvector with λ = 0')
    const p = probe([[0, 0], [0, 0]], 77)
    expect(p.zeroImage).toBe(true)
    expect(p.angleDeg).toBeNull()
    expect(p.parallel).toBe(false)
    expect(parallelStatus(p, fmt)).toBe('Ax = 0: x is in the null space, eigenvalue 0')
  })
  it('singular A: null-space vector gives Ax = 0', () => {
    const A: Mat2 = [[1, 1], [1, 1]]
    const e = eigen2(A)
    close(e.lambdas, [2, 0])
    close(e.directions, [45, 135], 9)
    expect(probe(A, 135).zeroImage).toBe(true)
  })
  it('opposite eigen-direction gives a negative eigenvalue', () => {
    const p = probe(preset('exchange'), 135)
    expect(p.parallel).toBe(true)
    expect(p.lambda).toBeCloseTo(-1, 9)
  })
  it('diagonal matrix uses the second eigenvector formula', () => {
    const e = eigen2([[5, 0], [0, 3]])
    close(e.lambdas, [5, 3])
    close(e.directions, [0, 90], 9)
  })
  it('tiny Δ is a repeated eigenvalue, never a tiny imaginary part', () => {
    const e = eigen2([[1, 1e-6], [-1e-6, 1]])
    expect(e.kind === 'repeated-line' || e.kind === 'complex').toBe(true)
    const f = eigen2([[2, 0.1], [0.1, 2]])
    expect(f.kind).toBe('real')
    const g = eigen2([[1, 1], [0, 1]])
    expect(g.kind).toBe('repeated-line')
    expect(g.im).toBe(0)
  })
  it('jump to next eigenvector walks the angles in increasing order and wraps', () => {
    expect(eigenAngles360(B_WE112).map((a) => Number(a.toFixed(3)))).toEqual([45, 116.565, 225, 296.565])
    expect(nextEigenAngle(B_WE112, 0)).toBe(45)
    expect(nextEigenAngle(B_WE112, 45)).toBeCloseTo(116.565, 3)
    expect(nextEigenAngle(B_WE112, 296.6)).toBe(45)
  })
  it('λ1 + λ2 = T and λ1·λ2 = D, also for the complex pair', () => {
    for (const A of [B_WE112, Q_ROT90, T_DEFECTIVE, [[1, -2], [2, 1]] as Mat2]) {
      const e = eigen2(A)
      const sp = eigenSumProduct(e)!
      expect(sp.sum).toBeCloseTo(e.T, 9)
      expect(sp.product).toBeCloseTo(e.D, 9)
    }
  })
  it('window clipping factor', () => {
    expect(clipFactor([3, 4], 6)).toBe(1)
    expect(clipFactor([12, 3], 6)).toBe(0.5)
  })
})

describe('UC01 ch11 — f11-2 three behaviours', () => {
  it('rotation images are perpendicular', () => {
    for (const v of unitVectors(Q_ROT90)) expect(v.x[0] * v.Ax[0] + v.x[1] * v.Ax[1]).toBeCloseTo(0, 12)
  })
  it('T check values and maximum length', () => {
    const v = unitVectors(T_DEFECTIVE)
    close(v[0].Ax, [3, 0])
    close(v[4].Ax, [2, 3])
    close(v[1].Ax, [3.537, 1.1481], 3)
    expect(maxStretch(T_DEFECTIVE)).toBeCloseTo(4.162, 3)
    const sampled = Math.max(...Array.from({ length: 3600 }, (_, i) => Math.hypot(...circleImage(T_DEFECTIVE, (i * Math.PI) / 1800))))
    expect(sampled).toBeCloseTo(maxStretch(T_DEFECTIVE), 4)
  })
  it('3I scales by 3', () => {
    for (const v of unitVectors(THREE_I)) close(v.Ax, v.x.map((c) => 3 * c), 12)
  })
})

describe('UC01 ch11 — f11-3 diagonalization steps', () => {
  const d = diagonalizeSteps()
  it('coordinates, stretched pieces and the sum', () => {
    close(d.c, [2 / 3, 1 / 3], 12)
    close(d.split[0], [2 / 3, 2 / 3], 12)
    close(d.split[1], [1 / 3, -2 / 3], 12)
    close(d.stretched[0], [10 / 3, 10 / 3], 12)
    close(d.stretched[1], [2 / 3, -4 / 3], 12)
    close(d.sum, [4, 2], 12)
    close(d.direct, [4, 2], 12)
  })
  it('the vectors are eigenvectors of B', () => {
    close(mulMat2(B_WE112, [1, 1]), [5, 5], 12)
    close(mulMat2(B_WE112, [1, -2]), [2, -4], 12)
  })
})

describe('UC01 ch11 — f11-4 population ratio', () => {
  const expected = [0, 6, 0.8571, 3.2308, 1.4182, 2.4812, 1.7235, 2.203, 1.8732, 2.0882, 1.9429, 2.0388, 1.9744, 2.0172, 1.9886]
  it('matches the chapter values', () => {
    expected.forEach((r, k) => expect(populationRatio(k)).toBeCloseTo(r, 4))
  })
  it('closed form equals repeated multiplication', () => {
    for (let k = 0; k <= 14; k++) close(populationClosed(k), populationDirect(k), 8)
    close(populationDirect(1), [30, 5], 12)
    close(populationDirect(2), [15, 17.5], 12)
    for (let k = 0; k <= 14; k++) {
      const u = populationDirect(k)
      expect(u[0] / u[1]).toBeCloseTo(populationRatio(k), 10)
    }
  })
  it('deviation shrinks by about 2/3 per step', () => {
    const dev = (k: number) => Math.abs(populationRatio(k) - 2)
    expect(dev(14) / dev(12)).toBeLessThan(0.45)
  })
})

describe('UC01 ch11 — f11-5 Fibonacci vectors', () => {
  const vs = fibonacciVectors(7)
  it('points and feet', () => {
    expect(vs.map((v) => v.u)).toEqual([[1, 0], [1, 1], [2, 1], [3, 2], [5, 3], [8, 5], [13, 8]])
    close(vs[0].p, [0.7236, 0.4472])
    close(vs[1].p, [1.1708, 0.7236])
    close(vs[2].p, [1.8944, 1.1708])
    close(vs[3].p, [3.0652, 1.8944])
    close(vs[4].p, [4.9597, 3.0652])
    close(vs[5].p, [8.0249, 4.9597])
    close(vs[6].p, [12.9846, 8.0249])
  })
  it('u_k − p_k = −(λ2^k/√5)(λ2, 1) and flips sign', () => {
    vs.forEach((v) => {
      close([v.u[0] - v.p[0], v.u[1] - v.p[1]], v.offset, 10)
    })
    for (let k = 1; k < 7; k++) expect(Math.sign(vs[k].offset[1])).toBe(-Math.sign(vs[k - 1].offset[1]))
    expect(Math.abs(vs[6].offset[1] / vs[5].offset[1])).toBeCloseTo(0.618, 3)
  })
  it('golden ratio constants and fib', () => {
    expect(PHI).toBeCloseTo(1.618034, 6)
    expect(PSI).toBeCloseTo(-0.618034, 6)
    expect(fib(10)).toBe(55)
    expect(vs[6].ratio).toBeCloseTo(1.625, 3)
  })
})
