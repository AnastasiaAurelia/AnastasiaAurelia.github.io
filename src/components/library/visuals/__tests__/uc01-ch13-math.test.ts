import { describe, expect, it } from 'vitest'
import {
  A131,
  B131,
  classify,
  contourLevels131,
  critical133,
  ellipsoidAxes,
  ellipsoidPoint,
  energy,
  explorer131,
  f133,
  I131_PRESETS,
  imageEllipse,
  K27,
  mirrorEdit,
  panel131,
  quadForm,
  shift132,
  signParts,
  sym2,
} from '../uc01/math-ch13'

const close = (a: number[], b: number[], d = 3) => {
  expect(a).toHaveLength(b.length)
  a.forEach((v, i) => expect(v).toBeCloseTo(b[i], d))
}
const preset = (id: string) => I131_PRESETS.find((p) => p.id === id)!
const run = (id: string, P: [number, number] = [1, -1]) => {
  const p = preset(id)
  return explorer131(p.a, p.b, p.c, P)
}

describe('UC01 ch13 — f13-1 symmetric vs non-symmetric', () => {
  it('A: eigenvalues 6, 1 on perpendicular axes that are the ellipse axes', () => {
    const p = panel131(A131)
    close(p.values, [6, 1])
    close(p.deg, [26.565, 116.565], 2)
    expect(p.between).toBeCloseTo(90, 9)
    close(p.sigma, [6, 1], 9)
    close(p.axisDeg, [26.565, 116.565], 2)
    // semi-axis end points ±(5.367, 2.683) and ±(0.447, −0.894)
    close([p.vectors[0][0] * 6, p.vectors[0][1] * 6], [5.367, 2.683])
    close([p.vectors[1][0], p.vectors[1][1]], [0.447, -0.894])
  })
  it('B: eigenvalues 5, 2, eigenvectors 108.43° apart, ellipse axes elsewhere (5.117, 1.954 at 39.85°, 129.85°)', () => {
    const p = panel131(B131)
    close(p.values, [5, 2])
    close(p.deg, [45, 116.565], 2)
    expect(p.between).toBeCloseTo(108.435, 3)
    close(p.sigma, [5.117, 1.954])
    close(p.axisDeg, [39.85, 129.85], 2)
  })
  it('image ellipse samples: 241 points, check values at t = 0 and 90°', () => {
    const a = imageEllipse(A131)
    expect(a).toHaveLength(241)
    close(a[0], [5, 2], 12)
    close(a[60], [2, 2], 12)
    close(a[240], a[0], 12)
    const b = imageEllipse(B131)
    close(b[0], [4, 2], 12)
    close(b[60], [1, 3], 12)
  })
})

describe('UC01 ch13 — symmetric 2 by 2 data (f13-2 and i13-1)', () => {
  it('c = 20: eigenvalues 11 ± 3√13, directions 73.15° and 163.15°', () => {
    const s = sym2(2, 6, 20)
    expect(s.l1).toBeCloseTo(11 + 3 * Math.sqrt(13), 12)
    expect(s.l2).toBeCloseTo(11 - 3 * Math.sqrt(13), 12)
    expect(s.deg1).toBeCloseTo(73.15, 2)
    expect(s.deg2).toBeCloseTo(163.15, 2)
  })
  it('c = 18 and c = 7', () => {
    const s18 = sym2(2, 6, 18)
    expect(s18.l1).toBeCloseTo(20, 12)
    expect(s18.l2).toBeCloseTo(0, 12)
    expect(s18.deg1).toBeCloseTo(71.57, 2)
    expect(s18.deg2).toBeCloseTo(161.57, 2)
    const s7 = sym2(2, 6, 7)
    close([s7.l1, s7.l2], [11, -2], 12)
    close(s7.v1!, [6, 9], 12) // eigenvector (2, 3) direction
    expect(s7.deg1).toBeCloseTo(56.31, 2)
    expect(s7.deg2).toBeCloseTo(146.31, 2)
  })
  it('energy check values from the spec', () => {
    const f20 = energy(2, 6, 20)
    const f18 = energy(2, 6, 18)
    const f7 = energy(2, 6, 7)
    expect(f20(1, 0)).toBe(2)
    expect(f20(0, 1)).toBe(20)
    expect(f20(1.5, -0.5)).toBeCloseTo(0.5, 12)
    expect(f20(1, -1)).toBe(10)
    expect(f18(1.5, -0.5)).toBeCloseTo(0, 12)
    expect(f18(1, 0)).toBe(2)
    expect(f7(1, -1)).toBe(-3)
    expect(f7(1, 0)).toBe(2)
    expect(f7(0, 1)).toBe(7)
    expect(f7(1, 1)).toBe(21)
  })
  it('classification covers every case and the A = λI direction rule', () => {
    expect(classify(2, 1)).toBe('positive definite')
    expect(classify(-1, -3)).toBe('negative definite')
    expect(classify(1, -1)).toBe('indefinite')
    expect(classify(20, 0)).toBe('positive semidefinite')
    expect(classify(0, -3)).toBe('negative semidefinite')
    expect(classify(0, 0)).toContain('zero matrix')
    const s = sym2(2, 0, 2)
    expect(s.scalar).toBe(true)
    expect(s.deg1).toBeNull()
    // diag(−1, −3): direction rule falls through to the second formula for λ = −1
    const d = sym2(-1, 0, -3)
    expect(d.deg1).toBeCloseTo(0, 9)
    expect(d.deg2).toBeCloseTo(90, 9)
  })
})

describe('UC01 ch13 — i13-1 explorer defaults, presets and edge cases', () => {
  it('default: lecture 27, c = 20', () => {
    const e = run('lec27')
    expect(e.s.l1).toBeCloseTo(21.817, 3)
    expect(e.s.l2).toBeCloseTo(0.183, 3)
    expect([e.D1, e.D2]).toEqual([2, 4])
    close([e.pivots!.d1, e.pivots!.d2, e.pivots!.multiplier], [2, 2, 3], 12)
    expect(e.verdict).toBe('positive definite')
    expect(e.tests.every((t) => t.pass)).toBe(true)
    expect(e.fP).toBe(10)
    if (e.levelSet.kind !== 'ellipse') throw new Error('expected an ellipse')
    expect(e.levelSet.semi1).toBeCloseTo(0.214, 3)
    expect(e.levelSet.semi2).toBeCloseTo(2.335, 3)
    expect(e.levelSet.area).toBeCloseTo(1.571, 3)
  })
  it('borderline c = 18: two parallel lines at 0.224 along 161.57°', () => {
    const e = run('c18')
    expect(e.verdict).toBe('positive semidefinite')
    expect(e.D2).toBeCloseTo(0, 12)
    close([e.pivots!.d1, e.pivots!.d2], [2, 0], 12)
    expect(e.pivots!.secondIsZero).toBe(true)
    if (e.levelSet.kind !== 'lines') throw new Error('expected lines')
    expect(e.levelSet.distance).toBeCloseTo(0.224, 3)
    expect(e.levelSet.lineDeg).toBeCloseTo(161.57, 2)
    expect(e.tests[0].pass).toBe(false)
  })
  it('indefinite c = 7: hyperbola, pivots 2 and −11, test point f = −3', () => {
    const e = run('c7', [1, -1])
    expect(e.verdict).toBe('indefinite')
    expect(e.D2).toBeCloseTo(-22, 12)
    close([e.pivots!.d1, e.pivots!.d2], [2, -11], 12)
    expect(e.fP).toBe(-3)
    if (e.levelSet.kind !== 'hyperbola') throw new Error('expected a hyperbola')
    expect(e.levelSet.vertex).toBeCloseTo(0.302, 3)
    expect(e.levelSet.vertexDeg).toBeCloseTo(56.31, 2)
    // asymptotes are the zero set of f: f vanishes along both directions
    const f = energy(2, 6, 7)
    for (const d of e.levelSet.asymptoteDeg!) {
      const r = (d * Math.PI) / 180
      expect(f(Math.cos(r), Math.sin(r))).toBeCloseTo(0, 9)
    }
  })
  it('worked example 13.8: pivots 5 and 1.2, semi-axes 0.408 and 1, area 1.283', () => {
    const e = run('ex138')
    close([e.pivots!.d1, e.pivots!.d2], [5, 1.2], 12)
    expect(e.s.deg1).toBeCloseTo(26.57, 2)
    expect(e.s.deg2).toBeCloseTo(116.57, 2)
    if (e.levelSet.kind !== 'ellipse') throw new Error('expected an ellipse')
    expect(e.levelSet.semi1).toBeCloseTo(0.408, 3)
    expect(e.levelSet.semi2).toBeCloseTo(1, 12)
    expect(e.levelSet.area).toBeCloseTo(1.283, 3)
  })
  it('negative definite: level set empty; Lecture 25 diag(−1, −3): det > 0 is not enough', () => {
    const n = run('neg')
    expect(n.verdict).toBe('negative definite')
    close([n.s.l1, n.s.l2], [-1, -3], 12)
    expect(n.levelSet.kind).toBe('empty')
    expect(n.detNotEnough).toBe(true)
    const l = run('lec25')
    expect(l.verdict).toBe('negative definite')
    expect(l.D2).toBe(3)
    expect(l.D1).toBe(-1)
    expect(l.detNotEnough).toBe(true)
    expect(run('lec27').detNotEnough).toBe(false)
  })
  it('a = 0: no first pivot, other tests still computed; b ≠ 0 gives indefinite', () => {
    const e = explorer131(0, 3, 5, [1, -1])
    expect(e.pivots).toBeNull()
    expect(e.tests[2].pass).toBeNull()
    expect(e.D2).toBe(-9)
    expect(e.verdict).toBe('indefinite')
    expect(Number.isFinite(e.s.l1) && Number.isFinite(e.s.l2)).toBe(true)
  })
  it('A = λI: circle, no eigenvector lines; zero matrix: empty level set', () => {
    const e = explorer131(2, 0, 2, [1, 1])
    expect(e.s.scalar).toBe(true)
    if (e.levelSet.kind !== 'circle') throw new Error('expected a circle')
    expect(e.levelSet.radius).toBeCloseTo(1 / Math.sqrt(2), 12)
    const z = explorer131(0, 0, 0, [1, 1])
    expect(z.verdict).toContain('zero matrix')
    expect(z.levelSet.kind).toBe('empty')
    expect(z.pivots).toBeNull()
  })
  it('the four tests agree on positive definiteness over a grid of entries', () => {
    for (let a = -10; a <= 25; a += 2.5) {
      for (let b = -10; b <= 25; b += 2.5) {
        for (let c = -10; c <= 25; c += 2.5) {
          const e = explorer131(a, b, c, [1, -1])
          const pd = e.verdict === 'positive definite'
          expect(e.tests[0].pass).toBe(pd)
          expect(e.tests[1].pass).toBe(pd)
          // With a = 0 there is no first pivot (test not applicable) and the matrix is never positive definite.
          if (e.tests[2].pass === null) expect(pd).toBe(false)
          else expect(e.tests[2].pass).toBe(pd)
          for (const v of [e.s.l1, e.s.l2, e.D2, e.fP]) expect(Number.isFinite(v)).toBe(true)
        }
      }
    }
  })
  it('sign parts and contour levels', () => {
    expect(signParts(-0.0004)).toEqual(['+', 0])
    expect(signParts(-3)).toEqual(['−', 3])
    expect(contourLevels131(false)).toEqual([0.25, 1, 4, 9])
    expect(contourLevels131(true)).toEqual([-9, -4, -1, -0.25, 0.25, 1, 4, 9])
  })
})

describe('UC01 ch13 — f13-3 level curves of x³ + y² − 2xy − x', () => {
  it('check values and critical points', () => {
    expect(f133(0, 0)).toBe(0)
    expect(f133(2, 2)).toBe(2)
    expect(f133(-1, 0)).toBe(0)
    expect(f133(0, 1)).toBe(1)
    const [mn, sd] = critical133()
    close(mn.at, [1, 1], 12)
    expect(mn.f).toBe(-1)
    expect(sd.f).toBeCloseTo(5 / 27, 12)
    close([mn.s.l1, mn.s.l2], [4 + 2 * Math.SQRT2, 4 - 2 * Math.SQRT2], 12)
    expect(mn.s.deg1).toBeCloseTo(157.5, 6)
    expect(mn.s.deg2).toBeCloseTo(67.5, 6)
    close([sd.s.l1, sd.s.l2], [2 * Math.SQRT2, -2 * Math.SQRT2], 12)
    expect(sd.s.deg1).toBeCloseTo(112.5, 6)
    expect(sd.s.deg2).toBeCloseTo(22.5, 6)
    expect(classify(mn.s.l1, mn.s.l2)).toBe('positive definite')
    expect(classify(sd.s.l1, sd.s.l2)).toBe('indefinite')
  })
  it('gradient vanishes at both critical points', () => {
    const grad = (x: number, y: number): [number, number] => [3 * x * x - 2 * y - 1, 2 * y - 2 * x]
    close(grad(1, 1), [0, 0], 12)
    close(grad(-1 / 3, -1 / 3), [0, 0], 12)
  })
})

describe('UC01 ch13 — f13-4 ellipsoid of Lecture 27’s K', () => {
  const axes = ellipsoidAxes()
  it('eigenvalues, unit eigenvectors and half-lengths', () => {
    close(axes.map((a) => a.lambda), [2 - Math.SQRT2, 2, 2 + Math.SQRT2], 12)
    close(axes[0].q, [0.5, Math.SQRT1_2, 0.5], 9)
    close(axes[1].q, [Math.SQRT1_2, 0, -Math.SQRT1_2], 9)
    close(axes[2].q, [0.5, -Math.SQRT1_2, 0.5], 9)
    close(axes.map((a) => a.halfLength), [1.3066, 0.7071, 0.5412], 4)
  })
  it('axis end points match the spec and lie on x^T K x = 1', () => {
    close(axes[0].end, [0.6533, 0.9239, 0.6533], 4)
    close(axes[1].end, [0.5, 0, -0.5], 4)
    close(axes[2].end, [0.2706, -0.3827, 0.2706], 4)
    for (const ax of axes) {
      expect(quadForm(K27, ax.end)).toBeCloseTo(1, 12)
      expect(quadForm(K27, ax.end.map((v) => -v))).toBeCloseTo(1, 12)
    }
  })
  it('every mesh point lies on the ellipsoid; axes are perpendicular', () => {
    for (let i = 0; i <= 48; i += 6) {
      for (let j = 0; j <= 24; j += 4) {
        const p = ellipsoidPoint(axes, (2 * Math.PI * i) / 48, (Math.PI * j) / 24)
        expect(quadForm(K27, p)).toBeCloseTo(1, 12)
      }
    }
    for (const [i, j] of [[0, 1], [0, 2], [1, 2]]) {
      expect(axes[i].q.reduce((s, v, k) => s + v * axes[j].q[k], 0)).toBeCloseTo(0, 12)
    }
  })
})

describe('UC01 ch13 — i13-2 counting eigenvalues with pivots', () => {
  const A = [[1, 2, 0], [2, 1, 2], [0, 2, 1]]
  it('default s = 0: pivots 1, −3, 7/3, two positive, one negative, det −7', () => {
    const r = shift132(A, 0)
    close(r.pivots!, [1, -3, 7 / 3], 9)
    expect([r.positive, r.negative, r.above]).toEqual([2, 1, 2])
    expect(r.detM).toBeCloseTo(-7, 12)
    expect(r.pivots!.reduce((p, v) => p * v, 1)).toBeCloseTo(-7, 9)
    close(r.eigenvalues, [1 + 2 * Math.SQRT2, 1, 1 - 2 * Math.SQRT2], 9)
  })
  it('check values at s = 2, −2, 4', () => {
    const s2 = shift132(A, 2)
    close(s2.pivots!, [-1, 3, -7 / 3], 9)
    expect([s2.positive, s2.above]).toEqual([1, 1])
    const m2 = shift132(A, -2)
    close(m2.minors, [3, 5, 3], 9)
    close(m2.pivots!, [3, 5 / 3, 0.6], 9)
    expect([m2.positive, m2.above]).toEqual([3, 3])
    const s4 = shift132(A, 4)
    close(s4.minors, [-3, 5, -3], 9)
    close(s4.pivots!, [-3, -5 / 3, -0.6], 9)
    expect([s4.positive, s4.above]).toEqual([0, 0])
  })
  it('s = 1: a zero in the first pivot position hides the pivot count but not the eigenvalue count', () => {
    const r = shift132(A, 1)
    expect(r.zeroInPivot).toBe(true)
    expect(r.pivots).toBeNull()
    expect(r.positive).toBeNull()
    expect(r.above).toBe(1)
    expect(r.sIsEigenvalue).toBe(true)
  })
  it('s at an eigenvalue: last pivot is 0 and only strictly positive pivots are counted', () => {
    const s = 1 + 2 * Math.SQRT2
    const r = shift132(A, s)
    expect(r.sIsEigenvalue).toBe(true)
    expect(r.pivots![2]).toBe(0)
    expect(r.positive).toBe(r.above)
  })
  it('presets: Lecture 27 K and Exercise 7', () => {
    const K = [[2, -1, 0], [-1, 2, -1], [0, -1, 2]]
    close(shift132(K, 0).eigenvalues, [2 + Math.SQRT2, 2, 2 - Math.SQRT2], 9)
    close(shift132(K, 0).pivots!, [2, 1.5, 4 / 3], 9)
    const E = [[2, 1, 0], [1, -1, 1], [0, 1, 3]]
    close(shift132(E, 0).eigenvalues, [3.285, 2.222, -1.507], 3)
    close(shift132(E, 0).pivots!, [2, -1.5, 11 / 3], 9)
    close(shift132(E, 1).pivots!, [1, -3, 7 / 3], 9)
    close(shift132(E, 3).pivots!, [-1, -3, 1 / 3], 9)
  })
  it('positive pivots = eigenvalues above s on a fine sweep for every preset', () => {
    const mats = [A, [[2, -1, 0], [-1, 2, -1], [0, -1, 2]], [[2, 1, 0], [1, -1, 1], [0, 1, 3]]]
    for (const M of mats) {
      for (let k = -400; k <= 600; k++) {
        const r = shift132(M, k / 100)
        if (r.positive !== null) expect(r.positive).toBe(r.above)
      }
    }
  })
  it('mirrorEdit mirrors the changed entry', () => {
    const next = A.map((r) => r.slice())
    next[0][2] = 3
    expect(mirrorEdit(A, next)[2][0]).toBe(3)
    const diag = A.map((r) => r.slice())
    diag[1][1] = 4
    expect(mirrorEdit(A, diag)).toEqual(diag)
  })
})
