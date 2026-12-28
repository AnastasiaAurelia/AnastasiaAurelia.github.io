import { describe, expect, it } from 'vitest'
import {
  coordinates91,
  F91,
  GS3_DEFAULT,
  GS3_PRESETS,
  gramSchmidt2,
  gramSchmidt3,
  gs2Message,
  gs3Message,
  isExactInteger,
  partialSum,
  Q_REF,
  Q_ROT,
  ROT_ANGLE_DEG,
  signedArea,
  squareWave,
  squaredError,
  TILE,
  transformTile,
  type Cols3,
} from '../uc01/math-ch09'

const close = (a: number[], b: number[], d = 9) => {
  expect(a).toHaveLength(b.length)
  a.forEach((v, i) => expect(v).toBeCloseTo(b[i], d))
}
const preset = (id: string): Cols3 => GS3_PRESETS.find((p) => p.id === id)!.cols

describe('UC01 ch9 — f9-1 coordinates', () => {
  it('c1 = 22/5, c2 = 4/5, components and rectangle', () => {
    const r = coordinates91()
    expect(r.c1).toBeCloseTo(4.4, 12)
    expect(r.c2).toBeCloseTo(0.8, 12)
    close(r.p1, [2.64, 3.52], 12)
    close(r.p2, [-0.64, 0.48], 12)
    expect(r.normSq).toBeCloseTo(20, 12)
    close(r.corners[1], [2.64, 3.52], 12)
    expect(F91.v).toEqual([2, 4])
    // the rectangle closes: p1 + p2 = v
    close([r.p1[0] + r.p2[0], r.p1[1] + r.p2[1]], [2, 4], 12)
  })
})

describe('UC01 ch9 — f9-2 tile', () => {
  it('rotation image vertices', () => {
    const img = transformTile(Q_ROT)
    const want = [[0, 0], [0.6, 0.8], [0.28, 1.04], [-0.08, 0.56], [-0.72, 1.04], [-0.96, 0.72]]
    img.forEach((p, i) => close(p, want[i], 12))
    expect(ROT_ANGLE_DEG).toBeCloseTo(53.1301, 4)
  })
  it('reflection image vertices', () => {
    const img = transformTile(Q_REF)
    const want = [[0, 0], [0.6, 0.8], [0.92, 0.56], [0.56, 0.08], [1.2, -0.4], [0.96, -0.72]]
    img.forEach((p, i) => close(p, want[i], 12))
  })
  it('signed areas +0.72, +0.72, −0.72 (lengths preserved by both)', () => {
    expect(signedArea(TILE)).toBeCloseTo(0.72, 12)
    expect(signedArea(transformTile(Q_ROT))).toBeCloseTo(0.72, 12)
    expect(signedArea(transformTile(Q_REF))).toBeCloseTo(-0.72, 12)
  })
  it('the mirror line through (2, 1) is fixed by Q_ref', () => {
    const [x, y] = [2, 1]
    close([Q_REF[0][0] * x + Q_REF[0][1] * y, Q_REF[1][0] * x + Q_REF[1][1] * y], [x, y], 12)
  })
})

describe('UC01 ch9 — i9-1 Gram–Schmidt in the plane', () => {
  it('defaults', () => {
    const r = gramSchmidt2([4, 3], [1, 3])
    expect(r.status).toBe('ok')
    close([r.r11, r.q1[0], r.q1[1], r.r12], [5, 0.8, 0.6, 2.6], 12)
    close(r.proj, [2.08, 1.56], 12)
    close(r.B, [-1.08, 1.44], 12)
    expect(r.aTB).toBe(0)
    close([r.r22, r.q2[0], r.q2[1]], [1.8, -0.6, 0.8], 12)
    expect(r.q1Tq2).toBe(0)
    close(r.R.flat(), [5, 2.6, 0, 1.8], 12)
    close(r.QR.flat(), [4, 1, 3, 3], 12)
  })
  it('QR = [a b] and q1ᵀq2 = 0 for random inputs', () => {
    for (const [a, b] of [[[-2.3, 1.7], [4.1, -3.2]], [[0.4, 0.4], [-1, 2.5]]] as [[number, number], [number, number]][]) {
      const r = gramSchmidt2(a, b)
      close(r.QR.flat(), [a[0], b[0], a[1], b[1]], 9)
      expect(Math.abs(r.q1Tq2)).toBeLessThan(1e-12)
    }
  })
  it('edge cases', () => {
    expect(gramSchmidt2([0.02, 0.01], [1, 1]).status).toBe('a-zero')
    expect(gs2Message('a-zero')).toBe('a must be nonzero: Gram–Schmidt starts by dividing by ‖a‖.')
    const dep = gramSchmidt2([2, 1], [-4, -2])
    expect(dep.status).toBe('dependent')
    expect(Number.isNaN(dep.r22)).toBe(true)
    expect(gramSchmidt2([2, 1], [0, 0]).status).toBe('dependent')
    expect(gs2Message('dependent')).toContain('B = 0')
  })
})

describe('UC01 ch9 — i9-2 Gram–Schmidt in R³', () => {
  it('Worked example 9.4: all lengths 7, R = [[7, 14, 7], [0, 7, 14], [0, 0, 7]]', () => {
    const r = gramSchmidt3(GS3_DEFAULT)
    expect(r.status).toBe('ok')
    expect(r.rank).toBe(3)
    close(r.q[0]!, [2 / 7, 3 / 7, 6 / 7], 12)
    close(r.B!, [6, 2, -3], 12)
    close(r.q[1]!, [6 / 7, 2 / 7, -3 / 7], 12)
    close(r.C!, [3, -6, 2], 12)
    close(r.q[2]!, [3 / 7, -6 / 7, 2 / 7], 12)
    close(r.R.flat(), [7, 14, 7, 0, 7, 14, 0, 0, 7], 12)
    expect(r.orthDev!).toBeLessThan(1e-12)
    expect(r.qrDev!).toBeLessThan(1e-12)
    expect([r.r11, r.r12, r.r22, r.r13, r.r23, r.r33].every(isExactInteger)).toBe(true)
  })
  it('preset "square roots"', () => {
    const r = gramSchmidt3(preset('roots'))
    const s2 = Math.SQRT2
    const s3 = Math.sqrt(3)
    close(r.q[0]!, [1 / s2, 0, 1 / s2], 12)
    close(r.B!, [1, 1, -1], 12)
    close(r.q[1]!, [1 / s3, 1 / s3, -1 / s3], 12)
    close(r.C!, [-1 / 3, 2 / 3, 1 / 3], 12)
    close(r.q[2]!, [-1 / Math.sqrt(6), 2 / Math.sqrt(6), 1 / Math.sqrt(6)], 12)
    close(r.R.flat(), [s2, s2, s2, 0, s3, 1 / s3, 0, 0, Math.sqrt(6) / 3], 12)
    const Q = [0, 1, 2].map((k) => r.q.map((q) => q![k]))
    close(Q.flat(), [0.7071, 0.5774, -0.4082, 0, 0.5774, 0.8165, 0.7071, -0.5774, 0.4082], 4)
    expect(r.qrDev!).toBeLessThan(1e-12)
  })
  it('preset "dependent": stops at the third vector, rank 2', () => {
    const r = gramSchmidt3(preset('dep'))
    expect(r.status).toBe('c-dependent')
    expect(r.rank).toBe(2)
    expect(r.q[2]).toBeNull()
    close(r.B!, [-0.5, 0.5, 1], 12)
    expect(r.r22).toBeCloseTo(Math.sqrt(1.5), 12)
    expect(r.r13).toBeCloseTo(1 / Math.SQRT2, 12)
    expect(r.r23).toBeCloseTo(Math.sqrt(1.5), 12)
    close(r.C!, [0, 0, 0], 12)
    expect(Number.isNaN(r.R[2][2])).toBe(true)
    expect(gs3Message(r)).toBe('c is a combination of a and b: C = 0 and the process stops (rank 2). Q has only two columns; R is 2 by 3.')
    // chapter solution: R = [[√2, 3/√2, 1/√2], [0, √(3/2), √(3/2)]] and A = QR still rebuilds all three columns
    close([r.R[0][0], r.R[0][1], r.R[0][2], r.R[1][1], r.R[1][2]], [Math.SQRT2, 3 / Math.SQRT2, 1 / Math.SQRT2, Math.sqrt(1.5), Math.sqrt(1.5)], 12)
    expect(r.qrDev!).toBeLessThan(1e-12)
  })
  it('a = 0 and b ∥ a edge cases never divide by zero', () => {
    const z = gramSchmidt3([[0, 0, 0], [1, 2, 3], [4, 5, 6]])
    expect(z.status).toBe('a-zero')
    expect(z.q).toEqual([null, null, null])
    expect(z.orthDev).toBeNull()
    expect(gs3Message(z)).toBe('a = 0: there is nothing to normalise; the columns are dependent.')
    const b = gramSchmidt3([[1, 2, 3], [2, 4, 6], [0, 0, 1]])
    expect(b.status).toBe('b-dependent')
    expect(b.rank).toBe(1)
    expect(b.cIndependentOfA).toBe(true)
    expect(gs3Message(b)).toBe('b is a multiple of a: B = 0 and the process stops after one vector (rank 1).')
    for (const r of [z, b]) for (const q of r.q) if (q) q.forEach((v) => expect(Number.isFinite(v)).toBe(true))
  })
})

describe('UC01 ch9 — f9-3 Fourier partial sums', () => {
  it('values at π/2', () => {
    expect(partialSum(1, Math.PI / 2)).toBeCloseTo(1.2732, 4)
    expect(partialSum(3, Math.PI / 2)).toBeCloseTo(0.8488, 4)
    expect(partialSum(5, Math.PI / 2)).toBeCloseTo(1.1035, 4)
  })
  it('squared errors 1.190, 0.624, 0.421 (formula and numerical integral)', () => {
    expect(squaredError(1)).toBeCloseTo(1.19, 3)
    expect(squaredError(3)).toBeCloseTo(0.624, 3)
    expect(squaredError(5)).toBeCloseTo(0.421, 3)
    for (const K of [1, 3, 5]) {
      const N = 200000
      let s = 0
      for (let i = 0; i < N; i++) {
        const x = ((i + 0.5) * 2 * Math.PI) / N
        s += (squareWave(x) - partialSum(K, x)) ** 2
      }
      expect((s * 2 * Math.PI) / N).toBeCloseTo(squaredError(K), 4)
    }
  })
  it('errors decrease; square wave is +1 then −1', () => {
    expect(squaredError(3)).toBeLessThan(squaredError(1))
    expect(squaredError(5)).toBeLessThan(squaredError(3))
    expect([squareWave(1), squareWave(4)]).toEqual([1, -1])
  })
})
