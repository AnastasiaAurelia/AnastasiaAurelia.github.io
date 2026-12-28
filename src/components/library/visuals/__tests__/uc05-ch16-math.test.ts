import { describe, expect, it } from 'vitest'
import { clipPolyline, clipSeg, defective, eig2, eigvec, fmtAny, flow, headOn, orbit, period, type Mat2, type Pt } from '../uc05/lin2'
import {
  F161_A,
  F161_CROSS_T,
  F161_CROSS_VALUE,
  F162_A,
  F163_A,
  F163_ENV_X,
  F163_ENV_Y,
  F164_A,
  analyze,
  companion,
  f162,
  f162Coeffs,
  f163X,
  f163Y,
  f164,
  fmtU,
  i161Info,
  i161Range,
  i161XRange,
  niceCeil,
  niceVec,
  oscillator,
  sampleSolution,
  scaleVec,
  slowWhite,
  slowYolk,
  white,
  yolk,
} from '../uc05/math-ch16'

const close = (a: number, b: number, tol = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(tol)
const closePt = (a: Pt, b: Pt, tol = 1e-6) => {
  close(a[0], b[0], tol)
  close(a[1], b[1], tol)
}
const mulA = (A: Mat2, u: Pt): Pt => [A[0][0] * u[0] + A[0][1] * u[1], A[1][0] * u[0] + A[1][1] * u[1]]
/** Central-difference check that u(t) solves u' = A u. */
const solvesOde = (A: Mat2, u: (t: number) => Pt, t: number, tol = 1e-5) => {
  const h = 1e-5
  const d: Pt = [(u(t + h)[0] - u(t - h)[0]) / (2 * h), (u(t + h)[1] - u(t - h)[1]) / (2 * h)]
  const rhs = mulA(A, u(t))
  const scale = Math.max(1, Math.abs(rhs[0]), Math.abs(rhs[1]))
  expect(Math.abs(d[0] - rhs[0]) / scale).toBeLessThan(tol)
  expect(Math.abs(d[1] - rhs[1]) / scale).toBeLessThan(tol)
}

describe('UC05 ch16 — f16-1 egg', () => {
  it('values quoted in the spec', () => {
    close(yolk(0), 60)
    close(white(0), 80)
    close(F161_CROSS_T, 0.0325, 1e-4)
    close(F161_CROSS_VALUE, 60.9, 0.05)
    close(yolk(F161_CROSS_T), white(F161_CROSS_T), 1e-9)
    close(slowYolk(0), 78)
    close(slowWhite(0), 26)
    // after the fast mode dies the yolk is three times the white
    close(yolk(1.5) / white(1.5), 3, 1e-4)
  })
  it('solves T1′ = −3T1 + 3T2, T2′ = 3T1 − 11T2', () => {
    for (const t of [0, 0.05, 0.3, 1]) solvesOde(F161_A, (s) => [yolk(s), white(s)], t)
  })
})

describe('UC05 ch16 — f16-2 … f16-4', () => {
  it('f16-2 coefficients and numbers', () => {
    closePt(f162Coeffs([7, 3]), [2, 3])
    closePt(f162([7, 3], 0), [7, 3])
    closePt(f162([7, 3], 0.5), [4 * Math.exp(2) + 3 * Math.exp(-0.5), 6 * Math.exp(2) - 3 * Math.exp(-0.5)])
    close(f162([7, 3], 0.5)[0], 31.4, 0.05)
    close(f162([7, 3], 0.5)[1], 42.5, 0.05)
    closePt(f162([-7, -3], 0), [-7, -3])
    for (const u0 of [[7, 3], [-7, -3], [3, 2], [-3, 2]] as Pt[]) {
      solvesOde(F162_A, (t) => f162(u0, t), 0.1)
      closePt(f162(u0, 0.3), flow(F162_A, 0.3, u0), 1e-6)
    }
  })
  it('f16-3 spiral and envelopes', () => {
    close(f163X(0), 2)
    close(f163Y(0), 3)
    solvesOde(F163_A, (t) => [f163X(t), f163Y(t)], 0.7)
    closePt([f163X(1), f163Y(1)], flow(F163_A, 1, [2, 3]))
    close(F163_ENV_X, Math.sqrt(40))
    close(F163_ENV_Y, Math.sqrt(10))
    for (let i = 0; i < 40; i++) {
      const t = i * 0.1
      expect(Math.abs(f163X(t))).toBeLessThanOrEqual(F163_ENV_X * Math.exp(-t) + 1e-12)
      expect(Math.abs(f163Y(t))).toBeLessThanOrEqual(F163_ENV_Y * Math.exp(-t) + 1e-12)
    }
    // velocity at (1, 0) is (−1, 1)
    closePt(mulA(F163_A, [1, 0]), [-1, 1])
  })
  it('f16-4 defective solution', () => {
    closePt(f164(1, 3, 0), [1, 2])
    closePt(f164(1, 3, 0.5), [6.8, 1.36], 0.01)
    closePt(f164(1, 3, -1), [-0.27, 0.68], 0.01)
    closePt(f164(0, 1, 0), [0, 1])
    closePt(f164(0, -1, 0), [0, -1])
    for (const [c1, c2] of [[1, 3], [1, 0], [0, 1], [0, -1]]) {
      solvesOde(F164_A, (t) => f164(c1, c2, t), 0.2)
      closePt(f164(c1, c2, 0.4), flow(F164_A, 0.4, f164(c1, c2, 0)), 1e-6)
    }
  })
})

describe('UC05 ch16 — i16-1 companion matrix', () => {
  it('default state: eigenvalues −1, −4, c1 = 4/3, c2 = −1/3', () => {
    const o = oscillator(5, 4, 1, 0)
    expect(o.kind).toBe('real')
    close(o.r1, -1)
    close(o.r2, -4)
    close(o.c1, 4 / 3)
    close(o.c2, -1 / 3)
    close(o.x(0), 1)
    close(o.v(0), 0)
    expect(o.tr).toBe(-5)
    expect(o.det).toBe(4)
    expect(o.D).toBe(9)
    const info = i161Info(o)
    expect(info.ode).toBe("x'' + 5 x' + 4 x = 0")
    expect(info.eigenText).toBe('−1.000 and −4.000')
    expect(info.vecText).toBe('(1, −1) and (1, −4)')
    expect(info.caseText).toBe('two distinct real eigenvalues')
  })
  it('all three cases reproduce x(0), x′(0) and solve the companion system', () => {
    for (const [b, k] of [[5, 4], [4, 4], [1, 4], [0, 4], [-2, 3], [3, 0], [0, 0], [2, -3], [-6, 12], [6, -6]]) {
      for (const [x0, v0] of [[1, 0], [-2, 1.5], [0, 3]]) {
        const o = oscillator(b, k, x0, v0)
        close(o.x(0), x0, 1e-9)
        close(o.v(0), v0, 1e-9)
        const C = companion(b, k)
        for (const t of [0.3, 1.1]) {
          const ref = flow(C, t, [x0, v0])
          close(o.x(t), ref[0], 1e-7 * Math.max(1, Math.abs(ref[0])))
          close(o.v(t), ref[1], 1e-7 * Math.max(1, Math.abs(ref[1])))
        }
      }
    }
  })
  it('edge-case wording', () => {
    expect(i161Info(oscillator(4, 4, 1, 0)).notes).toContain('repeated eigenvalue (defective): only one eigenline')
    expect(i161Info(oscillator(1, 4, 1, 0)).notes).toContain('no real eigenlines')
    expect(i161Info(oscillator(1, 4, 1, 0)).lines).toHaveLength(0)
    expect(i161Info(oscillator(3, 0, 1, 0)).notes).toContain('eigenvalue 0: det = 0')
    expect(i161Info(oscillator(3, 0, 1, 0)).lines).toHaveLength(2)
    expect(i161Info(oscillator(0, 4, 1, 0)).notes).toContain('undamped, pure oscillation')
    expect(i161Info(oscillator(-2, 3, 1, 0)).ode).toBe("x'' − 2 x' + 3 x = 0")
    expect(i161Info(oscillator(4, 4, 1, 0)).lines).toHaveLength(1)
  })
  it('window includes the curve (at least ±2) and is capped', () => {
    expect(i161Range(oscillator(5, 4, 1, 0)).m).toBe(2)
    expect(i161XRange(oscillator(5, 4, 1, 0)).m).toBe(2)
    const big = i161Range(oscillator(-6, -6, 3, 3))
    expect(big.capped).toBe(true)
    expect(big.m).toBe(1e6)
    expect(niceCeil(2.3)).toBe(5)
    expect(niceCeil(0.7)).toBe(1)
  })
})

describe('UC05 ch16 — i16-2 eigen workbench', () => {
  it('default readouts of the spec', () => {
    const an = analyze([[1, 2], [3, 2]], [7, 3])
    close(an.e.T, 3)
    close(an.e.D, -4)
    close(an.e.delta, 25)
    expect(an.caseLabel).toBe('two distinct real eigenvalues')
    close(an.e.l1, 4)
    close(an.e.l2, -1)
    closePt(an.s1, [2 / 3, 1], 1e-9)
    closePt(an.s2, [1, -1], 1e-9)
    closePt(an.v1, [2, 3])
    closePt(an.v2, [1, -1])
    close(an.c1, 2)
    close(an.c2, 3)
    const u = an.u(1.5)
    close(u[0], 4 * Math.exp(6) + 3 * Math.exp(-1.5), 1e-6)
    close(u[1], 6 * Math.exp(6) - 3 * Math.exp(-1.5), 1e-6)
    expect(fmtU(u[0])).toBe('1614.4')
    expect(fmtU(u[1])).toBe('2419.9')
  })
  it('the solution agrees with e^{At} u0 in every case (distinct, complex, repeated, defective, scalar, zero)', () => {
    const cases: Mat2[] = [
      [[1, 2], [3, 2]],
      [[-1, -4], [1, -1]],
      [[3, 1], [-1, 1]],
      [[2, 0], [0, 2]],
      [[0, 0], [0, 0]],
      [[2, 0], [0, -3]],
      [[0, 0], [1, 0]],
      [[-2, -1], [0, -2]],
      [[0, 1], [-1, 0]],
      [[1, 0], [3, 2]],
      [[2, 1], [0, 1]],
      [[1.5, -2.5], [0.5, -0.5]],
      [[-3, 0], [-1, 1]],
      [[1, 0], [0, 1]],
    ]
    for (const A of cases)
      for (const u0 of [[7, 3], [-2, 5], [0, 1]] as Pt[]) {
        const an = analyze(A, u0)
        for (const t of [-1, 0, 0.5, 1.5]) {
          const ref = flow(A, t, u0)
          const got = an.u(t)
          const scale = Math.max(1, Math.abs(ref[0]), Math.abs(ref[1]))
          expect(Math.abs(got[0] - ref[0]) / scale).toBeLessThan(1e-9)
          expect(Math.abs(got[1] - ref[1]) / scale).toBeLessThan(1e-9)
        }
      }
  })
  it('case labels, tolerance and notes', () => {
    expect(analyze([[1, 2], [3, 2]], [1, 1]).caseLabel).toBe('two distinct real eigenvalues')
    expect(analyze([[-1, -4], [1, -1]], [1, 1]).caseLabel).toBe('complex eigenvalues')
    expect(analyze([[3, 1], [-1, 1]], [1, 1]).caseLabel).toBe('repeated eigenvalue: defective (one eigenvector)')
    expect(analyze([[5, 0], [0, 5]], [1, 1]).caseLabel).toContain('multiple of the identity')
    expect(analyze([[0, 0], [0, 0]], [1, 1]).notes).toContain('A is the zero matrix: every point is constant')
    expect(analyze([[1, 2], [3, 2]], [0, 0]).notes).toContain('u = 0 for all t')
    expect(analyze([[1, 2], [2, 4]], [1, 1]).notes).toContain('det A = 0: an eigenvalue is 0, so constant solutions exist')
    // within 1e-9 of repeated counts as repeated
    expect(eig2([[1, 1e-12], [0, 1]]).kind).toBe('repeated')
    expect(eig2([[1, 0.1], [0.1, 1]]).kind).toBe('real')
  })
  it('defective data satisfy (A − λI) w = v1 and (A − λI) v1 = 0', () => {
    for (const A of [[[3, 1], [-1, 1]], [[-2, -1], [0, -2]], [[0, 0], [1, 0]], [[2, 1], [0, 2]], [[1, -1], [1, -1]]] as Mat2[]) {
      const { lambda, v1, w } = defective(A)
      const N: Mat2 = [[A[0][0] - lambda, A[0][1]], [A[1][0], A[1][1] - lambda]]
      closePt(mulA(N, v1), [0, 0], 1e-9)
      closePt(mulA(N, w), v1, 1e-9)
    }
  })
  it('eigenvectors: rule of the spec and scaling', () => {
    closePt(eigvec([[1, 2], [3, 2]], 4), [2, 3])
    closePt(eigvec([[1, 2], [3, 2]], -1), [2, -2])
    closePt(eigvec([[2, 0], [3, 5]], 2), [-3, 3])
    closePt(eigvec([[2, 0], [0, 5]], 5), [0, 1])
    closePt(scaleVec([2, -2]), [1, -1])
    closePt(scaleVec([-2, 2]), [1, -1])
    closePt(niceVec([2, -2]), [1, -1])
    closePt(niceVec([4, 6]), [2, 3])
    closePt(niceVec([1, Math.PI]), scaleVec([1, Math.PI]))
  })
  it('stops drawing beyond 1e6', () => {
    const an = analyze([[4, 4], [4, 4]], [10, 10])
    expect(sampleSolution(an, -3, 3).big).toBe(true)
    expect(sampleSolution(analyze([[1, 2], [3, 2]], [7, 3]), -3, 1.5).big).toBe(false)
  })
  it('number formatting never yields NaN, Infinity or −0', () => {
    expect(fmtAny(NaN)).toBe('—')
    expect(fmtAny(-0)).toBe('0.000')
    expect(fmtAny(-0.0001)).not.toContain('−0.000')
    expect(fmtAny(1e9)).toBe('1.00e9')
    expect(fmtU(Infinity)).toBe('not defined')
  })
})

describe('UC05 ch16–18 — lin2 helpers', () => {
  it('clipSeg and clipPolyline cut at the frame', () => {
    const c = clipSeg([-5, 0], [5, 0], [-1, 1], [-1, 1])
    expect(c).toEqual([[-1, 0], [1, 0]])
    expect(clipSeg([2, 2], [3, 3], [-1, 1], [-1, 1])).toBeNull()
    const pieces = clipPolyline([[-2, 0], [0, 0], [2, 0], [2, 5], [0.5, 5], [0.5, 0.5], [-3, 0.5]], [-1, 1], [-1, 1])
    expect(pieces.length).toBe(2)
    for (const pc of pieces) for (const q of pc) expect(Math.max(Math.abs(q[0]), Math.abs(q[1]))).toBeLessThanOrEqual(1 + 1e-12)
  })
  it('orbit of a centre closes after one period, of a sink decays, and ends stay finite', () => {
    const A: Mat2 = [[0, 1], [-1, 0]]
    expect(period(A)).toBeCloseTo(2 * Math.PI, 9)
    const pts = orbit(A, [1, 0], { fwd: 2 * Math.PI, bwd: 0 })
    closePt(pts[pts.length - 1], [1, 0], 1e-2)
    const sink = orbit([[-1, 0], [0, -2]], [1, 1], { rMin: 0.05 })
    expect(Math.hypot(...sink[sink.length - 1])).toBeLessThan(0.05)
    for (const q of sink) expect(Number.isFinite(q[0] + q[1])).toBe(true)
    const h = headOn([[[0, 0], [1, 0], [2, 0]]], 0.5)
    expect(h?.at).toEqual([1, 0])
    expect(h?.dir).toEqual([1, 0])
  })
})
