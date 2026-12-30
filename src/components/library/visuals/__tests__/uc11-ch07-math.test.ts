import { describe, expect, it } from 'vitest'
import { PAR_DEFAULT, annuity, bondExpansion, bondPrice, bootstrap, f71Replication, forwardRate, logLinearZ, pv01, swapValue } from '../uc11/math-ch07'

const near = (a: number | null, b: number, d = 4) => expect(a as number).toBeCloseTo(b, d)

describe('UC11 ch7 — f7-1 forward rate', () => {
  it('Worked example 7.5', () => {
    const r = f71Replication()
    near(r.f * 100, 4.6025)
    near(r.receive, 1.0230125, 6)
    near(r.sum, 0, 3)
    near(r.pvReceive, 0.978, 3)
  })
  it('degenerate inputs give null', () => {
    expect(forwardRate(0.9, 0.9, 0)).toBeNull()
    expect(forwardRate(0, 0.9, 1)).toBeNull()
  })
})

describe('UC11 ch7 — bootstrap (Worked example 7.7)', () => {
  const c = bootstrap(PAR_DEFAULT)
  it('discount factors, zero and forward rates', () => {
    expect(c.ok).toBe(true)
    ;[0.961538, 0.920936, 0.881164, 0.843107, 0.805846].forEach((v, i) => near(c.z[i], v, 6))
    ;[4.0, 4.2042, 4.3072, 4.3589, 4.4118].forEach((v, i) => near(c.zero[i], v, 4))
    ;[4.0, 4.4088, 4.5136, 4.5139, 4.6238].forEach((v, i) => near(c.fwd[i], v, 4))
    expect(c.negativeForward).toBe(false)
  })
  it('is triangular: changing S3 leaves Z1, Z2 untouched', () => {
    const d = bootstrap([4.0, 4.2, 5.3, 4.35, 4.4])
    expect(d.z[0]).toBe(c.z[0])
    expect(d.z[1]).toBe(c.z[1])
    expect(d.z[2]).not.toBeCloseTo(c.z[2], 3)
  })
  it('invalid curves', () => {
    expect(bootstrap([-100, 4, 4, 4, 4]).ok).toBe(false)
    expect(bootstrap([-120, 4, 4, 4, 4]).badAt).toBe(1)
  })
  it('negative forwards are flagged but valid', () => {
    const d = bootstrap([4, 1, 0.5, 0.5, 0.5])
    expect(d.ok).toBe(true)
    expect(d.negativeForward).toBe(true)
  })
  it('log-linear interpolation hits the knots, is constant-forward in between', () => {
    expect(logLinearZ(c.z, 0)).toBe(1)
    near(logLinearZ(c.z, 3), 0.881164, 6)
    near(logLinearZ(c.z, 2.5), Math.sqrt(c.z[1] * c.z[2]), 12)
    near(logLinearZ(c.z, 9), c.z[4], 12)
  })
})

describe('UC11 ch7 — swap, PV01, ladder', () => {
  const inp = { par: PAR_DEFAULT, n: 3, fixed: 3.5, notional: 100 }
  it('values with defaults', () => {
    const s = swapValue(PAR_DEFAULT, 3, 3.5, 100)
    near(annuity(bootstrap(PAR_DEFAULT).z, 3), 2.763638, 6)
    near(s.parRate, 4.3, 4)
    expect(Math.round(s.fixedLeg)).toBe(9672733)
    expect(Math.round(s.floatLeg)).toBe(11883644)
    expect(Math.round(s.payer)).toBe(2210910)
  })
  it('PV01 and ladder', () => {
    const p = pv01(inp, 1)
    near(p.parallel, 27217.78, 1)
    ;[-68.06, -138.57, 27424.41, 0, 0].forEach((v, i) => near(p.ladder[i], v, 1))
  })
  it('invalid bump gives null, invalid curve gives not ok', () => {
    expect(pv01(inp, 0).parallel).toBeNull()
    expect(swapValue([-100, 4, 4, 4, 4], 3, 3.5, 100).ok).toBe(false)
  })
})

describe('UC11 ch7 — i7-2 bond', () => {
  it('reference numbers', () => {
    const b = bondExpansion(4, 4.4, 4.4)
    near(b.p0, 98.2391)
    near(b.d1, -435.309, 2)
    near(b.d2, 2435.8, 0) // chapter prints 2435.90 (rounded from the convexity 24.80); exact value 2435.80
    near(b.modDur, 4.4311)
    near(b.macDur, 4.6261)
    near(b.dv01, 0.04353, 5)
    near(b.convexity, 24.8, 1) // exact 24.795; the spec's 24.80 comes from its rounded P″ = 2435.90
    // analytic derivatives agree with central finite differences of the price
    const h = 1e-3
    const fd1 = ((bondPrice(4, 4.4 + h) - bondPrice(4, 4.4 - h)) / (2 * h / 100))
    const fd2 = (bondPrice(4, 4.4 + h) - 2 * bondPrice(4, 4.4) + bondPrice(4, 4.4 - h)) / (h / 100) ** 2
    near(fd1, b.d1, 1)
    near(fd2, b.d2, 0)
  })
  it('estimates at 4.9 % and 5.4 %', () => {
    const a = bondExpansion(4, 4.4, 4.9)
    near(a.exact, 96.0927)
    near(a.linear, 96.0626)
    near(a.quadratic, 96.093)
    near(a.linearError, 0.0301)
    const b = bondExpansion(4, 4.4, 5.4)
    near(b.exact, 94.0052)
    near(b.linear, 93.886)
    near(b.quadratic, 94.0078)
  })
  it('linear estimate understates a plain bond; zero coupon and zero yield are finite', () => {
    for (const y of [0, 2, 7, 10]) expect(bondExpansion(4, 4.4, y).linearError).toBeGreaterThan(0)
    near(bondPrice(4, 0), 120, 9)
    const z = bondExpansion(0, 4.4, 0)
    expect(Number.isFinite(z.modDur) && Number.isFinite(z.convexity)).toBe(true)
  })
})
