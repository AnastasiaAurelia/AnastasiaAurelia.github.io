import { describe, expect, it } from 'vitest'
import {
  eigenvaluesOf,
  f162Panels,
  f162Product,
  f163Samples,
  frobenius,
  imageMatrix,
  imageStatus,
  probeAt,
  probeInBounds,
  relError,
  storage,
  svd2Closed,
  svdJacobi,
  svdStatus,
  truncate,
} from '../uc01/math-ch16'

const close = (a: number, b: number, d = 3) => expect(a).toBeCloseTo(b, d)

describe('ch16 closed-form 2×2 SVD (parity with ch16_verify.py)', () => {
  it('Example A = [[6,2],[−7,6]]', () => {
    const r = svd2Closed(6, 2, -7, 6)
    expect(r.kind).toBe('general')
    close(r.sigma[0], 10)
    close(r.sigma[1], 5)
    close(r.v[0][0], 0.894)
    close(r.v[0][1], -0.447)
    close(r.v[1][0], 0.447)
    close(r.v[1][1], 0.894)
    close(r.u[0][0], 0.447)
    close(r.u[0][1], -0.894)
    close(r.u[1][0], 0.894)
    close(r.u[1][1], 0.447)
    close(r.det, 50)
    close(r.sigma[0] * r.sigma[1], 50)
    const e = eigenvaluesOf(6, 2, -7, 6)
    expect(e.real).toBe(false)
    close(e.values[0], 6)
    close(e.im, 3.742)
    close(e.abs[0], 7.071)
  })
  it('probe at θ = 0', () => {
    const p = probeAt(6, 2, -7, 6, 0, 10)
    close(p.Ax[0], 6)
    close(p.Ax[1], -7)
    close(p.norm, 9.22)
    close(p.ratio!, 0.922)
    expect(probeInBounds(p.norm, [10, 5])).toBe(true)
  })
  it('Lecture 29 preset', () => {
    const r = svd2Closed(4, 4, -3, 3)
    close(r.sigma[0], 5.657)
    close(r.sigma[1], 4.243)
    close(r.v[0][0], 0.707)
    close(r.v[0][1], 0.707)
    close(r.v[1][0], 0.707)
    close(r.v[1][1], -0.707)
    close(r.u[0][0], 1)
    close(r.u[0][1], 0)
    close(r.u[1][0], 0)
    close(r.u[1][1], -1)
  })
  it('Rank one preset: σ2 = 0, u2 turned by −90°', () => {
    const r = svd2Closed(2, 2, 1, 1)
    expect(r.kind).toBe('rank1')
    close(r.sigma[0], 3.162)
    expect(r.sigma[1]).toBe(0)
    close(r.v[0][0], 0.707)
    close(r.v[1][1], -0.707)
    close(r.u[0][0], 0.894)
    close(r.u[0][1], 0.447)
    close(r.u[1][0], 0.447)
    close(r.u[1][1], -0.894)
    expect(svdStatus(r).text).toContain('Rank one')
  })
  it('A = 0, σ1 = σ2 and det < 0 states', () => {
    const z = svd2Closed(0, 0, 0, 0)
    expect(z.kind).toBe('zero')
    expect(svdStatus(z).text).toContain('A = 0')
    const rot = svd2Closed(0, -1, 1, 0)
    expect(rot.kind).toBe('equal')
    expect(rot.v[0]).toEqual([1, 0])
    expect(rot.v[1]).toEqual([0, 1])
    close(rot.u[0][0], 0)
    close(rot.u[0][1], 1)
    const refl = svd2Closed(5, 0, 0, -5)
    expect(refl.kind).toBe('equal')
    expect(svdStatus(refl).detNote).toContain('det A < 0')
    const shear = svd2Closed(1, 1, 0, 1)
    close(shear.sigma[0], 1.618)
    close(shear.sigma[1], 0.618)
    close(shear.sigma[0] * shear.sigma[1], 1)
  })
  it('diagonal AᵀA orders by the larger diagonal entry', () => {
    const r = svd2Closed(1, 0, 0, 3)
    expect(r.v[0]).toEqual([0, 1])
    close(r.sigma[0], 3)
  })
  it('never produces NaN over a grid of entries', () => {
    for (const a of [-10, -0.5, 0, 0.5, 10])
      for (const b of [-10, 0, 3])
        for (const c of [-7, 0, 0.5])
          for (const d of [-10, 0, 4]) {
            const r = svd2Closed(a, b, c, d)
            for (const x of [...r.sigma, ...r.v.flat(), ...r.u.flat()]) expect(Number.isFinite(x)).toBe(true)
            // A v_i = σ_i u_i
            for (let i = 0; i < 2; i++) {
              const av = [a * r.v[i][0] + b * r.v[i][1], c * r.v[i][0] + d * r.v[i][1]]
              close(av[0], r.sigma[i] * r.u[i][0], 6)
              close(av[1], r.sigma[i] * r.u[i][1], 6)
            }
          }
  })
})

describe('Figure 16.2 and 16.3 fixed numbers', () => {
  it('four stages of A = UΣVᵀ', () => {
    const [p1, p2, p3, p4] = f162Panels()
    close(p1.v1[0], 0.894)
    close(p1.v1[1], -0.447)
    close(p2.v1[0], 1)
    close(p2.v1[1], 0)
    close(p2.v2[1], 1)
    close(p2.marker[0], 0.894)
    close(p2.marker[1], 0.447)
    close(p3.v1[0], 10)
    close(p3.v2[1], 5)
    close(p3.marker[0], 8.944)
    close(p3.marker[1], 2.236)
    close(p4.v1[0], 4.472)
    close(p4.v1[1], -8.944)
    close(p4.v2[0], 4.472)
    close(p4.v2[1], 2.236)
    close(p4.marker[0], 6)
    close(p4.marker[1], -7)
    const m = f162Product()
    close(m[0][0], 6)
    close(m[0][1], 2)
    close(m[1][0], -7)
    close(m[1][1], 6)
  })
  it('rank-one samples', () => {
    const s = f163Samples()
    expect(s).toHaveLength(12)
    close(s[0].Ax[0], 2)
    close(s[0].Ax[1], 1)
    close(s[1].t, 30)
    const at45 = s.find((q) => q.t === 150)
    expect(at45).toBeDefined()
    const p135 = s.find((q) => q.t === 120)!
    close(p135.Ax[0], (Math.cos((120 * Math.PI) / 180) + Math.sin((120 * Math.PI) / 180)) * 2)
    // t = 90°: (2, 1)
    close(s[3].Ax[0], 2)
    close(s[3].Ax[1], 1)
    // t = 225° is not a sample (multiples of 30°); the symmetric t = 210°, 240° satisfy A x = (cos+sin)(2, 1).
    for (const q of s) {
      const k = Math.cos((q.t * Math.PI) / 180) + Math.sin((q.t * Math.PI) / 180)
      close(q.Ax[0], 2 * k, 9)
      close(q.Ax[1], k, 9)
    }
  })
})

describe('Interactive 16.5 image and truncated SVD', () => {
  const A = imageMatrix()
  const svd = svdJacobi(A)
  it('image statistics', () => {
    const flat = A.flat()
    expect(flat.filter((v) => v === 1)).toHaveLength(284)
    expect(flat.filter((v) => v === 0.5)).toHaveLength(104)
    close(frobenius(A), 17.6068, 4)
  })
  it('singular values σ1..σ8 and rank 8', () => {
    const expected = [16.5216, 3.9322, 2.7431, 2.2194, 1.7591, 1.5919, 1.4686, 1.1565]
    expected.forEach((v, i) => close(svd.s[i], v, 4))
    expect(svd.s.filter((s) => s > 0)).toHaveLength(8)
    expect(svd.s[8]).toBe(0)
  })
  it('relative error check values and storage', () => {
    const F = frobenius(A)
    close(relError(svd.s, 1, F), 0.3456, 4)
    close(relError(svd.s, 3, F), 0.2129, 4)
    expect(relError(svd.s, 8, F)).toBe(0)
    expect(relError(svd.s, 32, F)).toBe(0)
    expect(storage(3)).toBe(195)
    expect(storage(16)).toBeGreaterThanOrEqual(1024)
  })
  it('A_k error equals the tail energy; A_8 is exact', () => {
    const Ak = truncate(svd, 3, 32, 32)
    const diff = A.map((r, i) => r.map((v, j) => v - Ak[i][j]))
    close(frobenius(diff) / frobenius(A), relError(svd.s, 3, frobenius(A)), 8)
    const A8 = truncate(svd, 8, 32, 32)
    expect(Math.max(...A.flatMap((r, i) => r.map((v, j) => Math.abs(v - A8[i][j]))))).toBeLessThan(1e-9)
  })
  it('status lines', () => {
    expect(imageStatus(3, 8)).toEqual([])
    expect(imageStatus(8, 8)[0]).toContain('k ≥ rank 8')
    expect(imageStatus(16, 8)).toHaveLength(2)
    expect(imageStatus(16, 8)[1]).toContain('more storage')
  })
})
