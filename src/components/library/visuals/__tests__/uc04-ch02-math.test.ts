import { describe, expect, it } from 'vitest'
import { analyzeDet, crossFacts, det3, expandColumn, expandRow, F22_T, F23_M, F24, F25, F26, heightOver, planeEquation, planeFromPoints, PLANE_DEFAULT, shearTip, tripleFacts } from '../uc04/math-ch02'
import { cross3, dot3, sub3 } from '../uc04/vec3'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC04 ch2 — f2-1, f2-2 and i2-1 determinant', () => {
  it('f2-1: A′·B = 11 = det(A, B); foot (7/17)(4, 1); height 11/√17', () => {
    const h = heightOver([4, 1], [1, 3])
    close(h.foot[0], 28 / 17)
    close(h.foot[1], 7 / 17)
    close(h.heightVec[0], -0.647, 1e-3)
    close(h.heightVec[1], 2.588, 1e-3)
    close(h.height, 11 / Math.sqrt(17))
    close(h.height * h.base, 11)
    expect(-1 * 1 + 4 * 3).toBe(11)
  })
  it('f2-2: the shear B + tA has det 11, the tips (1,3), (5,4), (9,5), and height 2.668 for t = 0, 1, 2', () => {
    const tips = F22_T.map((t) => shearTip([4, 1], [1, 3], t))
    expect(tips).toEqual([[1, 3], [5, 4], [9, 5]])
    for (const t of F22_T) {
      const a = analyzeDet([4, 1], [1, 3], t)
      close(a.det, 11)
      close(heightOver([4, 1], shearTip([4, 1], [1, 3], t)).height, 2.668, 1e-3)
    }
  })
  it('i2-1 defaults: det 11, area 11, triangle 5.5, |A||B| sin θ = 11, θ = 57.5°, counterclockwise', () => {
    const a = analyzeDet([4, 1], [1, 3])
    close(a.det, 11)
    close(a.area, 11)
    close(a.triangle, 5.5)
    close(a.sinForm, 11)
    close(a.thetaDeg!, 57.5288, 1e-3)
    expect(a.orientation).toBe('counterclockwise (positive)')
    expect(a.showAngle).toBe(true)
    expect(a.note).toBeNull()
  })
  it('swapping the order flips the sign and the orientation word; the angle becomes negative', () => {
    const a = analyzeDet([1, 3], [4, 1])
    close(a.det, -11)
    close(a.area, 11)
    expect(a.orientation).toBe('clockwise (negative)')
    close(a.thetaDeg!, -57.5288, 1e-3)
    close(a.sinForm, -11)
  })
  it('the shear slider changes B but not det, area or the signed area form', () => {
    for (const t of [-3, -1.5, 0.7, 3]) {
      const a = analyzeDet([4, 1], [1, 3], t)
      close(a.det, 11)
      close(a.sinForm, 11, 1e-9)
    }
  })
  it('parallel: |det| < 1e-9 → "parallel: area 0", no angle arrow, no −0', () => {
    const a = analyzeDet([2, 1], [4, 2])
    expect(a.det).toBe(0)
    expect(a.orientation).toBe('parallel: area 0')
    expect(a.showAngle).toBe(false)
    const b = analyzeDet([2, 1], [-4, -2])
    expect(Object.is(b.det, -0)).toBe(false)
    close(b.thetaDeg!, 180)
  })
  it('zero vectors: worded message, area 0, undefined angle (null), nothing NaN', () => {
    const a = analyzeDet([0, 0], [1, 3])
    expect(a.note).toBe('A is the zero vector: the parallelogram is a segment, area 0')
    expect(a.thetaDeg).toBeNull()
    expect(a.showAngle).toBe(false)
    expect(a.area).toBe(0)
    const b = analyzeDet([4, 1], [0, 0])
    expect(b.note).toBe('B is the zero vector: the parallelogram is a segment, area 0')
    // shear can cancel B completely: B + t·A = 0
    expect(analyzeDet([2, 1], [-2, -1], 1).note).toMatch(/B is the zero vector/)
    expect(JSON.stringify([a, b])).not.toMatch(/NaN|Infinity/)
  })
})

describe('UC04 ch2 — f2-3 cofactor expansion', () => {
  it('column 2 gives 0 + 18 + 5 = 23 with minors 13, 6, −5 and signs −, +, −', () => {
    const e = expandColumn(F23_M, 1)
    expect(e.terms.map((t) => t.minor)).toEqual([13, 6, -5])
    expect(e.terms.map((t) => t.sign)).toEqual([-1, 1, -1])
    expect(e.terms.map((t) => t.cofactor)).toEqual([-13, 6, 5])
    expect(e.terms.map((t) => t.term)).toEqual([0, 18, 5])
    expect(e.sum).toBe(23)
  })
  it('row 1 expansion and every other row/column give the same 23', () => {
    expect(expandRow(F23_M, 0).sum).toBe(23)
    expect(det3(F23_M)).toBe(23)
    for (let i = 0; i < 3; i++) {
      expect(expandRow(F23_M, i).sum).toBe(23)
      expect(expandColumn(F23_M, i).sum).toBe(23)
    }
  })
  it('a zero entry contributes a plain 0 (never −0)', () => {
    expect(Object.is(expandColumn(F23_M, 1).terms[0].term, -0)).toBe(false)
  })
})

describe('UC04 ch2 — f2-4 cross product and f2-5 triple product', () => {
  it('f2-4: A × B = (3, −6, 2), length 7, cos θ = 1/√50, |A||B| sin θ = 7, centre (1, 1, 1.5)', () => {
    const c = crossFacts()
    expect(c.n).toEqual([3, -6, 2])
    close(c.length, 7)
    close(c.cos, 1 / Math.sqrt(50))
    close(c.sin, 7 / Math.sqrt(50))
    close(c.areaFromAngle, 7)
    expect(c.centre).toEqual([1, 1, 1.5])
    expect(cross3(F24.B, F24.A)).toEqual([-3, 6, -2])
    close(dot3(c.n, F24.A), 0)
    close(dot3(c.n, F24.B), 0)
  })
  it('f2-5: B × C = (12, 1, −3), |B × C| = √154, height 25/√154 ≈ 2.01, volume 25 = det', () => {
    const t = tripleFacts()
    expect(t.bc).toEqual([12, 1, -3])
    close(t.baseArea, Math.sqrt(154))
    close(t.baseArea, 12.41, 1e-2)
    close(t.height, 25 / Math.sqrt(154))
    close(t.height, 2.01, 1e-2)
    close(t.volume, 25)
    close(t.det, 25)
    close(t.baseArea * t.height, 25)
    close(t.foot[0], 0.052, 1e-3)
    close(t.foot[1], 0.838, 1e-3)
    close(t.foot[2], 0.487, 1e-3)
    close(dot3(t.foot, t.bc), 0, 1e-9)
    expect(F25.A).toEqual([2, 1, 0])
  })
})

describe('UC04 ch2 — f2-6 and i2-2 planes', () => {
  it('f2-6: P1, P2, P3 lie on −x + 3y + 5z = 5; N = P1P2 × P1P3 = (−1, 3, 5)', () => {
    const { P1, P2, P3, N, d } = F26
    expect(cross3(sub3(P2, P1), sub3(P3, P1))).toEqual(N)
    for (const p of [P1, P2, P3]) expect(dot3(N, p)).toBe(d)
    expect(dot3(N, sub3(P2, P1))).toBe(0)
    expect(dot3(N, sub3(P3, P1))).toBe(0)
  })
  it('i2-2 defaults: N (−1, 3, 5), d 5, equation "−x + 3y + 5z = 5", area 2.958, r = 1, distance 0.169', () => {
    const { P1, P2, P3, Q } = PLANE_DEFAULT
    const r = planeFromPoints(P1, P2, P3, Q)
    expect(r.degenerate).toBe(false)
    expect(r.N).toEqual([-1, 3, 5])
    expect(r.d).toBe(5)
    expect(r.equation).toBe('−x + 3y + 5z = 5')
    close(r.normN, Math.sqrt(35))
    close(r.area, 2.958, 1e-3)
    expect(r.r).toBe(1)
    close(r.distance, 0.169, 1e-3)
    expect(r.status).toBe('Q is on the side N points to')
    expect(dot3(r.N, r.foot!)).toBeCloseTo(5, 9)
  })
  it('status text on the plane, on the opposite side', () => {
    const { P1, P2, P3 } = PLANE_DEFAULT
    expect(planeFromPoints(P1, P2, P3, P1).status).toBe('Q is on the plane')
    expect(planeFromPoints(P1, P2, P3, [0, 0, 0]).status).toBe('Q is on the opposite side')
    expect(planeFromPoints(P1, P2, P3, [0, 0, 0]).distance).toBeLessThan(0)
  })
  it('collinear points or two coinciding points: the worded message, area 0, no normal/distance, no NaN', () => {
    const msg = 'The three points lie on one line: they do not determine a plane'
    const a = planeFromPoints([0, 0, 0], [1, 1, 1], [2, 2, 2], [1, 0, 0])
    expect(a.degenerate).toBe(true)
    expect(a.equation).toBe(msg)
    expect(a.area).toBe(0)
    expect(a.foot).toBeNull()
    const b = planeFromPoints([1, 1, 1], [1, 1, 1], [2, 0, 3], [0, 0, 0])
    expect(b.degenerate).toBe(true)
    expect(JSON.stringify([a, b])).not.toMatch(/NaN|Infinity|null,null/)
  })
  it('equation formatting: explicit signs, unit coefficients bare, zero terms omitted, decimals kept', () => {
    expect(planeEquation([1, 0, -1], 0)).toBe('x − z = 0')
    expect(planeEquation([0, -1, 2], -3)).toBe('−y + 2z = −3')
    expect(planeEquation([0.5, -0.25, 1.5], 1.25)).toBe('0.5x − 0.25y + 1.5z = 1.25')
  })
})
