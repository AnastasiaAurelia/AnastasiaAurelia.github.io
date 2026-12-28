import { describe, expect, it } from 'vitest'
import { flow, type Mat2, type Pt } from '../uc05/lin2'
import {
  F183_A,
  I181_DEFAULT,
  S2,
  S4,
  S8,
  TANK_A,
  col1,
  col2,
  colSum,
  f184Res,
  f184X,
  f184Y,
  fmtW,
  gInt,
  gridMax,
  i181Frame,
  i181Trail,
  i182Info,
  phi,
  tankExp,
  tanks,
  wronskianA,
  wronskianB,
  wronskianC,
} from '../uc05/math-ch18'

const close = (a: number, b: number, tol = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(tol)
const closePt = (a: Pt, b: Pt, tol = 1e-6) => {
  close(a[0], b[0], tol)
  close(a[1], b[1], tol)
}

/** Classical RK4 for u' = A u + (c e^{−kt}, 0), the independent check of the variation-of-parameters formula. */
function rk4(c: number, k: number, x0: number, y0: number, T: number, n = 4000): Pt {
  const f = (t: number, u: Pt): Pt => [TANK_A[0][0] * u[0] + TANK_A[0][1] * u[1] + c * Math.exp(-k * t), TANK_A[1][0] * u[0] + TANK_A[1][1] * u[1]]
  let u: Pt = [x0, y0]
  const h = T / n
  for (let i = 0; i < n; i++) {
    const t = i * h
    const k1 = f(t, u)
    const k2 = f(t + h / 2, [u[0] + (h / 2) * k1[0], u[1] + (h / 2) * k1[1]])
    const k3 = f(t + h / 2, [u[0] + (h / 2) * k2[0], u[1] + (h / 2) * k2[1]])
    const k4 = f(t + h, [u[0] + h * k3[0], u[1] + h * k3[1]])
    u = [u[0] + (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), u[1] + (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])]
  }
  return u
}

describe('UC05 ch18 — f18-1 Wronskians', () => {
  it('values of the three panels', () => {
    close(wronskianA(1), -2)
    close(wronskianA(2), -8)
    close(wronskianB(-2), -2)
    close(wronskianB(0), 0)
    expect(wronskianC()).toBe(0)
    // panel A: det[t^3 (1,1), t^-1 (1,-1)] = -2 t^2
    for (const t of [0.5, 1, 1.7]) close(t ** 3 * -(1 / t) - (1 / t) * t ** 3, wronskianA(t), 1e-12)
  })
})

describe('UC05 ch18 — i18-1 parallelogram', () => {
  it('default readouts of the spec', () => {
    const f = i181Frame(I181_DEFAULT)
    close(f.trace, 2)
    closePt(f.X1, [2.5441, 0.9688], 5e-5)
    closePt(f.X2, [3.8752, 2.5441], 5e-5)
    close(f.W0, 1)
    close(f.W, Math.E, 1e-9)
    close(f.predicted, Math.E, 1e-9)
    expect(fmtW(f.W)).toBe('2.718')
    expect(fmtW(f.predicted)).toBe('2.718')
    expect(f.tooBig).toBe(false)
    expect(f.flat).toBe(false)
  })
  it('W(t) = W(0) e^{t tr A} for any matrix and start (Liouville), and e^{At} matches the generic flow', () => {
    for (const [a, b, c, d] of [[1, 4, 1, 1], [0, 1, -4, 0], [-1, -2, 2, -1], [2.5, -1.5, 0.5, -3], [0, 0, 0, 0]])
      for (const t of [-1, -0.3, 0.7, 1.5]) {
        const s = { ...I181_DEFAULT, a, b, c, d, x1: [1.3, -0.7] as Pt, x2: [-2, 2.2] as Pt, t }
        const f = i181Frame(s)
        close(f.W, f.predicted, 1e-9 * Math.max(1, Math.abs(f.predicted)))
        closePt(f.X1, flow([[a, b], [c, d]] as Mat2, t, s.x1), 1e-9 * Math.max(1, Math.abs(f.X1[0])))
      }
  })
  it('presets: trace 0 keeps the area, negative trace shrinks it', () => {
    const t0 = i181Frame({ ...I181_DEFAULT, a: 0, b: 1, c: -4, d: 0, t: 1.2 })
    close(t0.W, t0.W0, 1e-9)
    const neg = i181Frame({ ...I181_DEFAULT, a: -1, b: -2, c: 2, d: -1, t: 1.5 })
    close(neg.W, Math.exp(-3), 1e-9)
  })
  it('parallel start: W(0) = 0 and stays 0; a negative area appears for a reflected start', () => {
    const f = i181Frame({ ...I181_DEFAULT, x1: [1, 0.5], x2: [2, 1] })
    expect(f.flat).toBe(true)
    expect(Math.abs(f.W)).toBeLessThan(1e-12)
    const r = i181Frame({ ...I181_DEFAULT, x1: [0, 1], x2: [1, 0] })
    expect(r.W0).toBe(-1)
    expect(r.W).toBeLessThan(0)
  })
  it('too-large entries are flagged, small W is shown in scientific notation, never rounded to 0', () => {
    const big = i181Frame({ ...I181_DEFAULT, a: 3, b: 3, c: 3, d: 3, t: 1.5 }, 1.5)
    expect(big.tooBig).toBe(false)
    const huge = i181Frame({ ...I181_DEFAULT, a: 3, b: 3, c: 3, d: 3 }, 100)
    expect(huge.tooBig).toBe(true)
    expect(fmtW(0.00012346)).toBe('1.235e−4')
    expect(fmtW(-2.5e-7)).toBe('−2.500e−7')
    expect(fmtW(12345)).toBe('1.235e4')
    expect(fmtW(0.001)).toBe('0.001')
    expect(fmtW(-2)).toBe('−2')
    expect(fmtW(0)).toBe('0')
    expect(fmtW(Infinity)).toBe('—')
  })
  it('trail runs from the start to the current position', () => {
    const tr = i181Trail(I181_DEFAULT, [1, 0], 0.5)
    closePt(tr[0], [1, 0])
    closePt(tr[tr.length - 1], i181Frame(I181_DEFAULT).X1)
  })
})

describe('UC05 ch18 — f18-2 exponential series', () => {
  it('numbers quoted in the spec', () => {
    close(S4(1), 1.5417, 5e-5)
    close(Math.cosh(1), 1.5431, 5e-5)
    close(S2(4), 9)
    close(S4(4), 19.667, 5e-4)
    close(S8(4), 26.981, 5e-4)
    close(Math.cosh(4), 27.308, 5e-4)
    for (let t = 0; t <= 4; t += 0.25) {
      expect(Math.cosh(t)).toBeGreaterThanOrEqual(S8(t))
      expect(S8(t)).toBeGreaterThanOrEqual(S4(t))
      expect(S4(t)).toBeGreaterThanOrEqual(S2(t))
      expect(Math.cosh(t)).toBeLessThan(30)
    }
    // (1,1) entry of e^{At} for A = [[0,1],[1,0]] is cosh t
    close(flow([[0, 1], [1, 0]], 2.3, [1, 0])[0], Math.cosh(2.3), 1e-12)
  })
})

describe('UC05 ch18 — f18-3 columns of e^{At}', () => {
  it('columns, sum and the quoted values', () => {
    closePt(col1(0.25), [0.6835, 0.3734], 5e-5)
    closePt(col2(0.25), [-0.3734, 0.6835], 5e-5)
    closePt(colSum(0.25), [0.3101, 1.0568], 5e-5)
    closePt(col1(0.5), [0.3277, 0.5104], 5e-5)
    closePt(col2(0.5), [-0.5104, 0.3277], 5e-5)
    closePt(colSum(0.5), [-0.1827, 0.8381], 5e-5)
    for (const t of [0, 0.4, 2.2]) {
      closePt(col1(t), flow(F183_A, t, [1, 0]), 1e-12)
      closePt(col2(t), flow(F183_A, t, [0, 1]), 1e-12)
      closePt(colSum(t), flow(F183_A, t, [1, 1]), 1e-12)
    }
    // nothing is clipped: every coordinate stays below 1.2 on [0, 3]
    for (let t = 0; t <= 3; t += 0.01) for (const f of [col1, col2, colSum]) expect(Math.max(...f(t).map(Math.abs))).toBeLessThan(1.2)
  })
})

describe('UC05 ch18 — f18-4 and i18-2 two tanks', () => {
  it('f18-4: values and peaks of the spec', () => {
    close(f184X(2), 0.8661, 5e-5)
    close(f184Y(2), 0.7308, 5e-5)
    const mx = gridMax(f184X, 0, 8)
    const my = gridMax(f184Y, 0, 8)
    close(mx.v, 1.259, 5e-4)
    close(mx.t, 0.877, 5e-4)
    close(my.v, 0.904, 5e-4)
    close(my.t, 1.197, 5e-4)
    // slopes at the origin 5 and 0
    close((f184X(1e-6) - f184X(0)) / 1e-6, 5, 1e-3)
    close((f184Y(1e-6) - f184Y(0)) / 1e-6, 0, 1e-3)
    expect(f184Res(1)).toBeCloseTo(3 / Math.E, 9)
    for (let t = 0; t <= 8; t += 0.01) expect(Math.max(f184X(t), f184Y(t))).toBeLessThan(1.3)
  })
  it('e^{At} formula equals the generic exponential of A', () => {
    for (const t of [0, 0.3, 1.7]) {
      const E = tankExp(t)
      closePt(E[0], [flow(TANK_A, t, [1, 0])[0], flow(TANK_A, t, [0, 1])[0]], 1e-12)
      closePt(E[1], [flow(TANK_A, t, [1, 0])[1], flow(TANK_A, t, [0, 1])[1]], 1e-12)
    }
  })
  it('i18-2 default readouts', () => {
    const info = i182Info({ c: 5, k: 1, x0: 0, y0: 0, T: 2, total: false, split: false })
    close(info.x, 0.8661, 5e-5)
    close(info.y, 0.7308, 5e-5)
    close(info.total, 1.597, 5e-4)
    close(info.maxX.v, 1.2589, 5e-4)
    close(info.maxX.t, 0.877, 1e-9 + 5e-4)
    close(info.maxY.v, 0.904, 5e-4)
    close(info.maxY.t, 1.197, 5e-4)
    expect(info.resonant).toBe('resonant with eigenvalue −1')
    expect(info.equilibrium).toBeNull()
    expect(info.yMax).toBe(1.5)
  })
  it('variation of parameters agrees with an independent RK4 integration', () => {
    for (const [c, k, x0, y0] of [[5, 1, 0, 0], [5, 6, 0, 0], [3, 0, 1, 2], [10, 0.5, 5, 0], [2, 3.5, 0, 4], [7, 10, 2, 2], [4, 0.95, 1, 1]])
      for (const T of [0.5, 2, 8]) {
        const got = tanks(c, k, x0, y0, T).total
        const ref = rk4(c, k, x0, y0, T)
        close(got[0], ref[0], 1e-6 * Math.max(1, Math.abs(ref[0])))
        close(got[1], ref[1], 1e-6 * Math.max(1, Math.abs(ref[1])))
      }
  })
  it('passes continuously through the resonant rates k = 1 and k = 6 (phi, no division by zero)', () => {
    close(phi(0), 1, 1e-15)
    close(phi(1e-7), 1 + 5e-8, 1e-12)
    close(gInt(0, 3), 3, 1e-15)
    for (const k0 of [1, 6]) {
      const at = tanks(5, k0, 0, 0, 2).total
      for (const dk of [1e-9, -1e-9, 1e-4, -1e-4]) {
        const near = tanks(5, k0 + dk, 0, 0, 2).total
        close(near[0], at[0], 1e-3)
        close(near[1], at[1], 1e-3)
      }
      expect(Number.isFinite(at[0] + at[1])).toBe(true)
    }
    // k = 1: g1 = t, so x = 3 t e^{-t} + (2/5)(e^{-t} − e^{-6t}) for c = 5
    close(tanks(5, 1, 0, 0, 2).total[0], f184X(2), 1e-12)
  })
  it('k = 0: tends to the equilibrium (2c/3, c/2); c = x0 = y0 = 0 is identically zero', () => {
    const info = i182Info({ c: 6, k: 0, x0: 0, y0: 0, T: 8, total: false, split: false })
    expect(info.equilibrium).toEqual([4, 3])
    close(info.x, 4, 0.01)
    close(info.y, 3, 0.01)
    const z = i182Info({ c: 0, k: 2, x0: 0, y0: 0, T: 3, total: false, split: false })
    expect(z.zero).toBe(true)
    expect(z.x).toBe(0)
    expect(z.y).toBe(0)
    expect(z.yMax).toBe(1.5)
  })
  it('badges and bounds', () => {
    const s = { c: 5, k: 6.02, x0: 0, y0: 0, T: 2, total: true, split: false }
    expect(i182Info(s).resonant).toBe('resonant with eigenvalue −6')
    expect(i182Info({ ...s, k: 6.05 }).resonant).toBeNull()
    const worst = i182Info({ c: 10, k: 0, x0: 5, y0: 5, T: 8, total: true, split: false })
    expect(worst.top).toBeLessThan(5 + 2 * 10 + 1e-9)
    expect(worst.yMax).toBeCloseTo(1.1 * worst.top, 9)
  })
})
