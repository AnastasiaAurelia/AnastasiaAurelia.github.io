import { describe, expect, it } from 'vitest'
import {
  F172,
  F173,
  F174,
  I171_A,
  capArea,
  capFlux,
  capFluxFacts,
  capFluxNumeric,
  capSamples,
  cylinderPatchFacts,
  lattice,
  liftFacts,
  pointSource,
  prismFacts,
  rotationY,
  rotationZ,
  slantFacts,
  sourceMagnitude,
  sphereFlux,
  spherePatchFacts,
  tiltFacts,
  tiltFluxByCross,
} from '../uc04/math-ch17'

describe('f17-1', () => {
  it('lattice has 27 points; the source is undefined at the origin', () => {
    expect(lattice().length).toBe(27)
    expect(pointSource([0, 0, 0])).toBeNull()
  })
  it('point-source magnitudes 1/4, 1/8, 1/12', () => {
    const mag = (p: [number, number, number]) => Math.hypot(...pointSource(p)!)
    expect(mag([2, 0, 0])).toBeCloseTo(1 / 4, 14)
    expect(mag([2, 2, 0])).toBeCloseTo(1 / 8, 14)
    expect(mag([2, 2, 2])).toBeCloseTo(1 / 12, 14)
    expect(sourceMagnitude(Math.sqrt(12))).toBeCloseTo(1 / 12, 14)
  })
  it('rotation fields', () => {
    const close = (a: number[], b: number[]) => a.forEach((v, i) => expect(v).toBeCloseTo(b[i], 14))
    close(rotationZ([2, 0, 1]), [0, 2, 0])
    close(rotationZ([0, 2, -2]), [-2, 0, 0])
    close(rotationZ([0, 0, 2]), [0, 0, 0])
    close(rotationY([2, 1, 0]), [0, 0, -2])
    close(rotationY([0, 1, 2]), [2, 0, 0])
    close(rotationY([0, 3, 0]), [0, 0, 0])
  })
})

describe('f17-2', () => {
  it('prism of height F·n = 3.0 on a unit patch', () => {
    const k = prismFacts()
    expect(k.e2DotN).toBeCloseTo(0, 14)
    expect(k.e2Len).toBeCloseTo(1, 14)
    expect(k.fLen).toBeCloseTo(Math.sqrt(14), 14)
    expect(k.area).toBeCloseTo(1, 14)
    expect(k.height).toBeCloseTo(3, 14)
    expect(k.volume).toBeCloseTo(3, 14)
    expect(F172.n[1] ** 2 + F172.n[2] ** 2).toBeCloseTo(1, 14)
  })
})

describe('f17-3', () => {
  it('cylinder patch: 0.8 × 0.5 = 0.4', () => {
    const C = F173.cylinder
    const k = cylinderPatchFacts(C.a, C.dTheta, C.dz)
    expect(k.sideTheta).toBeCloseTo(0.8, 12)
    expect(k.sideZ).toBeCloseTo(0.5, 12)
    expect(k.area).toBeCloseTo(0.4, 12)
  })
  it('sphere patch: sides 0.6 and 0.693, area 0.416', () => {
    const S = F173.sphere
    const k = spherePatchFacts(S.a, S.phi0, S.dPhi, S.dTheta)
    expect(k.sidePhi).toBeCloseTo(0.6, 12)
    expect(k.sideTheta).toBeCloseTo(0.693, 3)
    expect(k.area).toBeCloseTo(0.4157, 4)
    expect(k.area).toBeCloseTo(4 * Math.sin(Math.PI / 3) * 0.3 * 0.4, 12)
  })
})

describe('f17-4', () => {
  it('A × B = (−0.16, −0.16, 0.16), length 0.277', () => {
    const k = liftFacts(F174.x, F174.y, F174.dx, F174.dy)
    expect(k.fx).toBe(1)
    expect(k.fy).toBe(1)
    expect(k.A).toEqual([0.4, 0, 0.4])
    expect(k.B).toEqual([0, 0.4, 0.4])
    expect(k.AxB[0]).toBeCloseTo(-0.16, 12)
    expect(k.AxB[1]).toBeCloseTo(-0.16, 12)
    expect(k.AxB[2]).toBeCloseTo(0.16, 12)
    expect(k.area).toBeCloseTo(0.16 * Math.sqrt(3), 12)
    expect(k.area).toBeCloseTo(0.277, 3)
    k.formula.forEach((v, i) => expect(v).toBeCloseTo(k.AxB[i], 12))
    expect(k.base[2]).toBeCloseTo(0.5, 14)
  })
})

describe('f17-5', () => {
  it('N = (1, 0, 1): α = 45°, dS = √2 dA', () => {
    const s = slantFacts(1, 1)
    expect(s.alphaDeg).toBeCloseTo(45, 10)
    expect(s.cosA).toBeCloseTo(Math.SQRT1_2, 14)
    expect(s.ratioDSdA).toBeCloseTo(Math.SQRT2, 14)
  })
  it('N = (√3, 0, 1): α = 60°, dS = 2 dA', () => {
    const s = slantFacts(Math.sqrt(3), 1)
    expect(s.alphaDeg).toBeCloseTo(60, 10)
    expect(s.ratioDSdA).toBeCloseTo(2, 14)
    // the plane with this normal has slope −√3 and a patch of length 1 has a shadow of length cos 60°
    expect(Math.abs(s.slope)).toBeCloseTo(Math.sqrt(3), 14)
    expect(1 / Math.hypot(1, s.slope)).toBeCloseTo(0.5, 14)
  })
})

describe('i17-1', () => {
  it('defaults: flux 14π/3, area 4π, fraction 7/16, mean 7/6', () => {
    const k = capFluxFacts(60)
    expect(k.flux).toBeCloseTo((14 * Math.PI) / 3, 12)
    expect(k.flux).toBeCloseTo(14.661, 3)
    expect(k.area).toBeCloseTo(4 * Math.PI, 12)
    expect(k.fraction).toBeCloseTo(7 / 16, 12)
    expect(k.mean!).toBeCloseTo(7 / 6, 12)
  })
  it('edge cases: Φ = 0, 90, 180', () => {
    const z = capFluxFacts(0)
    expect(z.flux).toBe(0)
    expect(z.area).toBe(0)
    expect(z.mean).toBeNull()
    expect(capFlux(90)).toBeCloseTo((16 * Math.PI) / 3, 12)
    expect(capFluxFacts(90).fraction).toBeCloseTo(0.5, 12)
    expect(capFlux(180)).toBeCloseTo(sphereFlux(), 12)
    expect(sphereFlux()).toBeCloseTo(33.51, 2)
    expect(capFluxFacts(180).fraction).toBeCloseTo(1, 12)
  })
  it('closed form agrees with the numeric surface integral, and never decreases', () => {
    for (const P of [10, 60, 90, 135, 180]) expect(capFluxNumeric(P)).toBeCloseTo(capFlux(P), 4)
    let prev = -1
    for (let P = 0; P <= 180; P += 5) {
      expect(capFlux(P)).toBeGreaterThanOrEqual(prev)
      prev = capFlux(P)
    }
    expect(capArea(180)).toBeCloseTo(4 * Math.PI * I171_A ** 2, 12)
  })
  it('20 sample points lie on the sphere inside the cap', () => {
    const pts = capSamples(60)
    expect(pts.length).toBe(20)
    for (const p of pts) {
      expect(Math.hypot(...p)).toBeCloseTo(I171_A, 12)
      expect(p[2]).toBeGreaterThanOrEqual(I171_A * Math.cos(Math.PI / 3) - 1e-12)
    }
    expect(capSamples(0)).toEqual([])
  })
})

describe('i17-2', () => {
  it('defaults a = 1, b = 2, F = (1, 0, 2)', () => {
    const k = tiltFacts(1, 2, [1, 0, 2])
    expect(k.nds).toEqual([1, 2, 1])
    expect(k.flux).toBeCloseTo(3, 14)
    expect(k.area).toBeCloseTo(Math.sqrt(6), 14)
    expect(k.area).toBeCloseTo(2.449, 3)
    expect(k.cosAlpha).toBeCloseTo(0.408, 3)
    expect(k.fDotN).toBeCloseTo(1.225, 3)
    expect(k.check).toBeCloseTo(3, 12)
    expect(k.tangent).toBe(false)
  })
  it('flux equals F · (T₁ × T₂) and horizontal patch gives F₃', () => {
    for (const [a, b] of [[1, 2], [-3, 0.5], [0, 0]] as [number, number][]) {
      expect(tiltFacts(a, b, [1.3, -2, 0.7]).flux).toBeCloseTo(tiltFluxByCross(a, b, [1.3, -2, 0.7]), 12)
    }
    const h = tiltFacts(0, 0, [1, 2, 3])
    expect(h.area).toBe(1)
    expect(h.flux).toBe(3)
  })
  it('tangent field: flux exactly 0', () => {
    const k = tiltFacts(1, 2, [2, -1, 0]) // 2·1 − 1·2 + 0 = 0
    expect(k.flux).toBe(0)
    expect(k.tangent).toBe(true)
  })
})
