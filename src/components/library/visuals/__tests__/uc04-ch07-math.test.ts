import { describe, expect, it } from 'vitest'
import { bugRate, bugStep, f71Diff, f71Direct, f71Err, f71Exact, i71Valid, plateRadius, plateT, plateTx, plateTy, PLATE_LEVELS, polarPartials, polarVelocities, routes } from '../uc04/math-ch07'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC04 ch7 — f7-1 differential vs exact change', () => {
  it('closed form equals the direct difference and matches the spec values', () => {
    for (const k of [0, 0.01, 0.1, 0.5, 1, 2]) close(f71Exact(k), f71Direct(k), 1e-12)
    close(f71Exact(1), -0.702)
    close(f71Exact(2), -1.616)
    close(f71Diff(1), -0.6)
    close(f71Diff(2), -1.2)
    close(f71Err(1), -0.102)
    close(f71Err(0.5), -0.02525)
  })
})

describe('UC04 ch7 — plate temperature and the bug (f7-2, i7-1)', () => {
  it('values at the base point (1, 1)', () => {
    close(plateT(1, 1), 54.5878, 5e-5)
    close(plateTx(1, 1), -27.2939, 5e-5)
    close(plateTy(1, 1), -27.2939, 5e-5)
    close(bugRate(1), -81.8816, 5e-5)
  })
  it('marked times of f7-2', () => {
    close(plateT(0, 0), 90)
    close(bugRate(0), 0)
    close(plateT(1, 1), 54.59, 5e-3)
    close(plateT(2, 4), 0.61, 5e-3)
    close(bugRate(2), -5.46, 5e-3)
  })
  it('level circle radii', () => {
    const want = [0.6864, 1.2736, 1.801, 2.4529, 2.9647, 3.4003]
    PLATE_LEVELS.forEach((c, i) => close(plateRadius(c), want[i], 1e-4))
  })
  it('i7-1 defaults and shrinking Δt', () => {
    const s = bugStep(0.5)
    close(s.dx, 0.5)
    close(s.dy, 1.25)
    close(s.dxRate, 1)
    close(s.dyRate, 2.5)
    close(s.T1, 14.4643, 5e-5)
    close(s.quotient, -80.2469, 5e-4)
    close(s.S, -95.5286, 5e-4)
    close(s.chain, -81.8816, 5e-5)
    const t = bugStep(0.1)
    close(t.quotient, -84.6601, 5e-4)
    close(t.S, -84.611, 5e-4)
    close(bugStep(0.001).quotient, -81.9157, 5e-4)
    // both approach the chain-rule value
    expect(Math.abs(bugStep(0.001).S - bugRate(1))).toBeLessThan(0.1)
  })
  it('input validation range', () => {
    expect(i71Valid(0.001)).toBe(true)
    expect(i71Valid(1)).toBe(true)
    expect(i71Valid(0)).toBe(false)
    expect(i71Valid(1.5)).toBe(false)
    expect(i71Valid(NaN)).toBe(false)
  })
})

describe('UC04 ch7 — i7-2 sum over routes', () => {
  it('defaults at (2, 1)', () => {
    const r = routes(2, 1)
    expect([r.x, r.y, r.w]).toEqual([3, 2, 14])
    expect([r.wx, r.wy, r.xu, r.xv, r.yu, r.yv]).toEqual([12, 5, 4, -1, 1, 2])
    expect([r.Au, r.Bu, r.wu]).toEqual([48, 5, 53])
    expect([r.Av, r.Bv, r.wv]).toEqual([-12, 10, -2])
    close(r.cdU, 53, 1e-3)
    close(r.cdV, -2, 1e-3)
  })
  it('chain-rule sum agrees with a central difference over the whole range', () => {
    for (const u of [-3, -1.3, 0, 0.7, 3]) for (const v of [-3, -0.4, 0, 1.1, 3]) {
      const r = routes(u, v)
      expect(Math.abs(r.wu - r.cdU)).toBeLessThan(1e-3 * Math.max(1, Math.abs(r.wu)))
      expect(Math.abs(r.wv - r.cdV)).toBeLessThan(1e-3 * Math.max(1, Math.abs(r.wv)))
    }
  })
  it('v = 0 gives y = 0, y_u = 0 and B_u = 0', () => {
    const r = routes(2, 0)
    expect(r.y).toBe(0)
    expect(r.yu).toBe(0)
    expect(r.Bu).toBe(0)
  })
})

describe('UC04 ch7 — f7-4 polar coordinates', () => {
  it('point and velocities at r = 2, θ = π/4', () => {
    const p = polarVelocities(2, Math.PI / 4)
    close(p.point[0], 1.4142, 5e-5)
    close(p.dr[0], 0.7071, 5e-5)
    close(p.dtheta[0], -1.4142, 5e-5)
    close(p.dtheta[1], 1.4142, 5e-5)
  })
  it('f_r and f_θ for f = x² + y² (f_r = 2r, f_θ = 0)', () => {
    const r = 2
    const th = 0.7
    const x = r * Math.cos(th)
    const y = r * Math.sin(th)
    const d = polarPartials(2 * x, 2 * y, r, th)
    close(d.fr, 2 * r)
    close(d.ftheta, 0)
  })
})
