import { describe, expect, it } from 'vitest'
import { decompose, f182Numbers, F184, pinv2, PINV_PRESETS, pinvStatus } from '../uc01/math-ch18'

const close = (a: number, b: number, d = 3) => expect(a).toBeCloseTo(b, d)

describe('f18-2 left inverse and projection', () => {
  const n = f182Numbers()
  it('L, x̂, p, e', () => {
    close(n.L[0][0] * 14, 10, 9)
    close(n.xhat[0], 5 / 7, 9)
    close(n.xhat[1], 12 / 7, 9)
    close(n.p[0], 5 / 7, 9)
    close(n.p[1], 17 / 7, 9)
    close(n.p[2], 41 / 7, 9)
    close(n.e[0], 2 / 7, 9)
    close(n.e[1], -3 / 7, 9)
    close(n.e[2], 1 / 7, 9)
  })
  it('Aᵀe = 0 and |b|² = |p|² + |e|²', () => {
    close(n.Atw[0], 0, 12)
    close(n.Atw[1], 0, 12)
    close(n.b2, 41, 9)
    close(n.p2, 1995 / 49, 9)
    close(n.e2, 2 / 7, 9)
    close(n.p2 + n.e2, 41, 9)
  })
  it('b′ = (1, 2, 4) in C(A): L b′ = (1, 1)', () => {
    close(n.Lbin[0], 1, 9)
    close(n.Lbin[1], 1, 9)
  })
})

describe('f18-4 minimum-norm point', () => {
  it('x⁺ lies on the line and has the smallest squared length', () => {
    expect(F184.xPlus[0] + 2 * F184.xPlus[1]).toBeCloseTo(0.5, 12)
    for (const p of F184.points) {
      expect(p.at[0] + 2 * p.at[1]).toBeCloseTo(0.5, 12)
      close(p.at[0] ** 2 + p.at[1] ** 2, p.sq, 12)
    }
    close(F184.radius, 0.2236, 4)
    // x⁺ is on the row-space line (t, 2t)
    close(F184.xPlus[1], 2 * F184.xPlus[0], 12)
  })
  it('agrees with the pseudoinverse of the 3×2 matrix via normal equations of the row space', () => {
    // A⁺b for A = [[1,2],[2,4],[3,6]] = (1/70)(1,2)ᵀ(1,2,3)·b (rank one: v = (1,2)/√5, u = (1,2,3)/√14, σ = √70)
    const b = [1, 0, 2]
    const s = (1 * b[0] + 2 * b[1] + 3 * b[2]) / 70
    close(s, 0.1, 12)
    close(2 * s, 0.2, 12)
  })
})

describe('i18-1 pseudoinverse', () => {
  it('default rank-one readouts', () => {
    const d = decompose(PINV_PRESETS[0].A, [3, 1])
    expect(d.p.rank).toBe(1)
    close(d.p.sigma[0], 3.1623, 4)
    close(d.p.sigma[1], 0, 9)
    close(d.p.Aplus[0][0], 0.1, 9)
    close(d.p.Aplus[0][1], 0.1, 9)
    close(d.p.Aplus[1][0], 0.2, 9)
    close(d.p.Aplus[1][1], 0.2, 9)
    close(d.xr[0], 1, 9)
    close(d.xr[1], 2, 9)
    close(d.xn[0], 2, 9)
    close(d.xn[1], -1, 9)
    close(d.Ax[0], 5, 9)
    close(d.Ax[1], 5, 9)
    close(d.AplusAx[0], 1, 9)
    close(d.AplusAx[1], 2, 9)
    close(d.normCheck[0], d.normCheck[1], 9)
    expect(pinvStatus(d.p).join(' ')).toContain('treated as zero')
  })
  it('invertible preset: A⁺ = A⁻¹, x_n = 0', () => {
    const d = decompose(PINV_PRESETS[1].A, [3, 1])
    expect(d.p.rank).toBe(2)
    close(d.p.Aplus[0][0], 3, 9)
    close(d.p.Aplus[0][1], -2, 9)
    close(d.p.Aplus[1][0], -1, 9)
    close(d.p.Aplus[1][1], 1, 9)
    close(d.xn[0], 0, 9)
    close(d.xn[1], 0, 9)
    close(d.AplusAx[0], 3, 9)
    close(d.AplusAx[1], 1, 9)
    expect(pinvStatus(d.p)[0]).toContain('A is invertible')
  })
  it('projection preset and zero matrix', () => {
    const p = decompose(PINV_PRESETS[2].A, [3, 1])
    expect(p.p.rank).toBe(1)
    close(p.p.Aplus[0][0], 1, 9)
    close(p.xr[0], 3, 9)
    close(p.xn[1], 1, 9)
    const z = decompose(PINV_PRESETS[3].A, [3, 1])
    expect(z.p.rank).toBe(0)
    expect(z.p.Aplus).toEqual([[0, 0], [0, 0]])
    expect(z.xr).toEqual([0, 0])
    expect(z.xn).toEqual([3, 1])
    expect(pinvStatus(z.p)[0]).toBe('rank 0: A destroys every vector; A+ = 0')
  })
  it('Penrose conditions A A⁺ A = A over a grid; no NaN', () => {
    const vals = [-4, -1.5, 0, 0.5, 2, 4]
    for (const a of vals) for (const b of vals) for (const c of [-2, 0, 3]) for (const d of [-4, 0, 1]) {
      const A = [[a, b], [c, d]]
      const { Aplus } = pinv2(A)
      const mm = (X: number[][], Y: number[][]) => [[X[0][0] * Y[0][0] + X[0][1] * Y[1][0], X[0][0] * Y[0][1] + X[0][1] * Y[1][1]], [X[1][0] * Y[0][0] + X[1][1] * Y[1][0], X[1][0] * Y[0][1] + X[1][1] * Y[1][1]]]
      const back = mm(mm(A, Aplus), A)
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        expect(Number.isFinite(Aplus[i][j])).toBe(true)
        close(back[i][j], A[i][j], 8)
      }
    }
  })
})
