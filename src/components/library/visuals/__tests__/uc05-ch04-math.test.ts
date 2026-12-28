import { describe, expect, it } from 'vitest'
import { arg, cadd, cmul, cpow, expInfo, expWt, F41_POWERS_OF_I, F41_RADIUS, F41_W, F41_Z, F42_P, F43_PRODUCT, F43_Z1, F43_Z2, F44_CUBE_OF_MINUS_8, F44_SIXTH, F45_LAG, F45_PERIOD, F45_ZEROS, f45, firstMax, formulaLine, expCurve, modulus, nthRoots, sinusoidForm, sinusoidInfo, sinusoidSum, wrapPi } from '../uc05/math-ch04'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC05 ch4 — f4-1 … f4-3 fixed complex numbers', () => {
  it('z + w = 4 − 2i and the powers of i times z rotate through the four points on a circle of radius √13', () => {
    expect(cadd(F41_Z, F41_W)).toEqual([4, -2])
    expect(F41_POWERS_OF_I.map(([x, y]) => [Math.round(x), Math.round(y)])).toEqual([[3, 2], [-2, 3], [-3, -2], [2, -3]])
    for (const p of F41_POWERS_OF_I) close(modulus(p), F41_RADIUS)
    close(F41_RADIUS, 3.6056, 5e-5)
  })
  it('P = e^(i 2π/3) = (−1/2, √3/2)', () => {
    close(F42_P[0], -0.5)
    close(F42_P[1], Math.sqrt(3) / 2)
  })
  it('(1 − √3 i)(−2 + 2i) = (2√3 − 2) + (2 + 2√3) i; moduli multiply, angles add (−60° + 135° = 75°)', () => {
    close(F43_PRODUCT[0], 2 * Math.sqrt(3) - 2)
    close(F43_PRODUCT[1], 2 + 2 * Math.sqrt(3))
    close(modulus(F43_PRODUCT), 4 * Math.sqrt(2))
    close(modulus(F43_PRODUCT), 5.657, 5e-4)
    close(arg(F43_Z1), -Math.PI / 3)
    close(arg(F43_Z2), (3 * Math.PI) / 4)
    close(arg(F43_PRODUCT), (5 * Math.PI) / 12)
  })
})

describe('UC05 ch4 — i4-1 e^((a + bi)t)', () => {
  it('defaults a = −0.3, b = 2, t = 3: 0.4066, −0.2832, 0.3904 − 0.1136i, lap 3.1416, factor 0.3897', () => {
    const s = expInfo(-0.3, 2, 3)
    close(s.modulus, 0.4066, 5e-5)
    close(s.arg, -0.2832, 5e-5)
    close(s.x, 0.3904, 5e-5)
    close(s.y, -0.1136, 5e-5)
    close(s.lap as number, 3.1416, 5e-5)
    close(s.lapFactor as number, 0.3897, 5e-5)
    expect(s.constantOne).toBe(false)
  })
  it('edge cases: b ≈ 0 has no lap; a = b = 0 is the constant 1; the argument is reduced to (−π, π]', () => {
    const s = expInfo(0.2, 0, 2)
    expect(s.lap).toBeNull()
    expect(s.lapFactor).toBeNull()
    expect(expInfo(0, 0, 5).constantOne).toBe(true)
    close(wrapPi(3 * Math.PI), Math.PI)
    close(wrapPi(-Math.PI), Math.PI)
    close(wrapPi(7), 7 - 2 * Math.PI)
  })
  it('the curve is cut where it leaves the window and reports it', () => {
    const grow = expCurve(0.5, 2, 10)
    expect(grow.leaves).toBe(true)
    expect(grow.pts.length).toBeGreaterThan(1)
    const decay = expCurve(-0.3, 2, 10)
    expect(decay.leaves).toBe(false)
    expect(decay.pts.length).toBe(1001)
    const [x, y] = expWt(0, 1, Math.PI)
    close(x, -1)
    close(y, 0, 1e-12)
  })
})

describe('UC05 ch4 — f4-4 roots', () => {
  it('the six sixth roots of 1 are e^(i k π/3) and each satisfies z^6 = 1', () => {
    close(F44_SIXTH[1][0], 0.5)
    close(F44_SIXTH[1][1], Math.sqrt(3) / 2)
    close(F44_SIXTH[3][0], -1)
    for (const z of F44_SIXTH) {
      const p = cpow(z, 6)
      close(p[0], 1)
      close(p[1], 0)
    }
  })
  it('the cube roots of −8 are 1 + √3 i, −2, 1 − √3 i', () => {
    const [a, b, c] = F44_CUBE_OF_MINUS_8
    close(a[0], 1)
    close(a[1], Math.sqrt(3))
    close(b[0], -2)
    close(b[1], 0, 1e-12)
    close(c[0], 1)
    close(c[1], -Math.sqrt(3))
    for (const z of nthRoots([-8, 0], 3)) close(cpow(z, 3)[0], -8, 1e-9)
    const m = cmul([0, 1], [0, 1])
    expect(m).toEqual([-1, 0])
  })
})

describe('UC05 ch4 — f4-5 and i4-2 sinusoids', () => {
  it('f4-5: lag π/6 = 0.5236, period π, f(0) = 1.5, zeros τ ± P/4 = 1.3090 and −0.2618', () => {
    close(F45_LAG, 0.5236, 5e-5)
    close(F45_PERIOD, Math.PI)
    close(f45(0), 1.5)
    close(f45(F45_LAG), 3)
    close(F45_ZEROS[1], 1.309, 5e-4)
    close(F45_ZEROS[0], -0.2618, 5e-5)
    close(f45(F45_ZEROS[0]), 0, 1e-12)
    close(f45(F45_ZEROS[1]), 0, 1e-12)
  })
  it('i4-2 defaults a = 3, b = 4, ω = 2: A = 5, φ = 0.9273 (53.13°), τ = 0.4636, P = 3.1416', () => {
    const s = sinusoidInfo(3, 4, 2)
    close(s.A, 5)
    close(s.phi, 0.9273, 5e-5)
    close(s.phiDeg, 53.13, 5e-3)
    close(s.tau, 0.4636, 5e-5)
    close(s.period, 3.1416, 5e-5)
    expect(formulaLine(3, 4, 2)).toBe('3.0 cos(2.0 t) + 4.0 sin(2.0 t) = 5.0000 cos(2.0 t − 0.9273)')
  })
  it('the sum a cos + b sin equals A cos(ωt − φ) in every quadrant', () => {
    for (const a of [-5, -1, 0, 2, 5]) for (const b of [-4, 0, 3]) for (const w of [0.5, 2, 7]) for (const t of [0, 0.4, 1.3, 5]) {
      close(sinusoidSum(a, b, w, t), sinusoidForm(a, b, w, t), 1e-9)
    }
    close(sinusoidInfo(-3, -4, 2).phi, -2.2143, 5e-5)
    close(sinusoidInfo(-3, 4, 2).phi, 2.2143, 5e-5)
  })
  it('zero function has no phase; the first maximum lies in [0, P)', () => {
    const z = sinusoidInfo(0, 0, 2)
    expect(z.zero).toBe(true)
    expect(z.phi).toBe(0)
    expect(formulaLine(0, 0, 2)).toContain('zero function')
    const t = firstMax(-3, -4, 2)
    expect(t).toBeGreaterThanOrEqual(0)
    expect(t).toBeLessThan(Math.PI)
    close(sinusoidSum(-3, -4, 2, t), 5, 1e-9)
  })
})
