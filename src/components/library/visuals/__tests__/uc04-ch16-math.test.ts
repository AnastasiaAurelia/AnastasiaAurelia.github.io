import { describe, expect, it } from 'vitest'
import {
  F161,
  F162,
  F163,
  F164,
  I161_DEFAULT,
  bowlHeight,
  bowlVolumeNumeric,
  capFacts,
  capVolume,
  capVolumeNumeric,
  cellFacts,
  hemisphereTop,
  pullFacts,
  rz,
  shrinkIncrements,
  sphericalPointFacts,
} from '../uc04/math-ch16'
import { cyl, sph } from '../uc04/solid3'

describe('f16-1', () => {
  it('rim radius √2 at height 2, volume 4π', () => {
    expect(F161.rim).toBeCloseTo(Math.SQRT2, 14)
    expect(F161.rim ** 2).toBeCloseTo(2, 14)
    expect(bowlHeight(F161.rim)).toBeCloseTo(0, 12)
    expect(bowlVolumeNumeric()).toBeCloseTo(4 * Math.PI, 6)
  })
  it('sample line over (0.8, 0.6) runs from z = 1 to z = 3', () => {
    const { x, y, zLow, zHigh } = F161.sample
    expect(x * x + y * y).toBeCloseTo(1, 14)
    expect(zLow).toBe(1)
    expect(4 - (x * x + y * y)).toBeCloseTo(zHigh, 14)
  })
})

describe('f16-2 and f16-3', () => {
  it('cylindrical point (2, π/3, 1.5) = (1, √3, 1.5); strip height 2.4', () => {
    expect(F162.point[0]).toBeCloseTo(1, 12)
    expect(F162.point[1]).toBeCloseTo(Math.sqrt(3), 12)
    expect(cyl(2, Math.PI / 3, 1.5)[1]).toBeCloseTo(1.732, 3)
    expect(hemisphereTop(F162.R, F162.stripR)).toBeCloseTo(2.4, 12)
  })
  it('spherical point (2, π/4, π/4) = (1, 1, √2)', () => {
    const f = sphericalPointFacts(F163.rho, F163.phi, F163.theta)
    expect(f.x).toBeCloseTo(1, 12)
    expect(f.y).toBeCloseTo(1, 12)
    expect(f.z).toBeCloseTo(Math.SQRT2, 12)
    expect(f.r).toBeCloseTo(Math.SQRT2, 12)
    expect(sph(2, Math.PI / 4, Math.PI / 4)[2]).toBeCloseTo(f.z, 14)
  })
})

describe('i16-1', () => {
  it('default readouts match the chapter verification', () => {
    const c = cellFacts(I161_DEFAULT)
    expect(c.edges.rho).toBeCloseTo(0.5, 12)
    expect(c.edges.phi).toBeCloseTo(0.349, 3)
    expect(c.edges.theta).toBeCloseTo(0.302, 3)
    expect(c.vExact).toBeCloseTo(0.070081, 6)
    expect(c.vEst).toBeCloseTo(0.052761, 6)
    expect(c.ratio!).toBeCloseTo(0.7529, 4)
    expect(c.relErrPct!).toBeCloseTo(-24.71, 2)
    expect(c.clamped).toBe(false)
    expect(c.nearPole).toBe(false)
  })
  it('the ratio tends to 1 as the increments shrink', () => {
    let inp = I161_DEFAULT
    let last = 0
    for (let i = 0; i < 6; i++) {
      inp = shrinkIncrements(inp)
      const r = cellFacts(inp).ratio!
      expect(Math.abs(r - 1)).toBeLessThan(Math.abs(last - 1) + 1e-12 || 1)
      last = r
    }
    expect(Math.abs(last - 1)).toBeLessThan(0.1)
    expect(inp.dRho).toBe(0.05)
    expect(inp.dPhiDeg).toBe(1)
    expect(inp.dThetaDeg).toBe(1)
  })
  it('clamps Δφ near 180° with a flag, and flags the poles', () => {
    const c = cellFacts({ ...I161_DEFAULT, phi0Deg: 175, dPhiDeg: 10 })
    expect(c.clamped).toBe(true)
    expect(c.dPhiEffDeg).toBe(5)
    expect(c.nearPole).toBe(true)
    expect(Number.isFinite(c.ratio!)).toBe(true)
    expect(cellFacts({ ...I161_DEFAULT, phi0Deg: 5 }).nearPole).toBe(true)
  })
  it('reports no volume for a degenerate cell, never NaN', () => {
    const c = cellFacts({ rho0: 2, phi0Deg: 60, dRho: 0, dPhiDeg: 10, dThetaDeg: 10 })
    expect(c.state).toBe('no-volume')
    expect(c.ratio).toBeNull()
  })
})

describe('i16-2', () => {
  it('default c = 0.71, φ = 30°', () => {
    const f = capFacts(0.71, 30)
    expect(f.state).toBe('hits')
    expect(f.rimDeg).toBeCloseTo(44.8, 1)
    // the chapter script checks 0.8199 / 0.1801 to 1e-4; the exact values are 0.81984 and 0.18016
    expect(f.entry!).toBeCloseTo(0.8199, 3)
    expect(f.entry!).toBeCloseTo(0.71 / Math.cos(Math.PI / 6), 14)
    expect(f.length!).toBeCloseTo(0.1801, 3)
    expect(f.volume).toBeCloseTo(0.23867, 5)
  })
  it('c = 1/√2 gives volume 2π/3 − 5π/(6√2) = 0.24319 and rim 45°', () => {
    const f = capFacts(Math.SQRT1_2, 30)
    expect(f.rimDeg).toBeCloseTo(45, 10)
    expect(f.volume).toBeCloseTo(0.24319, 5)
    expect(f.volume).toBeCloseTo((2 * Math.PI) / 3 - (5 * Math.PI) / (6 * Math.SQRT2), 12)
  })
  it('misses beyond the rim, grazes on it, half ball at c = 0', () => {
    expect(capFacts(0.71, 60).state).toBe('misses')
    expect(capFacts(0.71, 60).entry).toBeNull()
    const g = capFacts(0.5, 60)
    expect(g.state).toBe('grazes')
    expect(g.length).toBe(0)
    const e = capFacts(0, 90)
    expect(e.state).toBe('grazes')
    expect(e.rimDeg).toBeCloseTo(90, 10)
    expect(capVolume(0)).toBeCloseTo((2 * Math.PI) / 3, 12)
    expect(capFacts(0, 0).entry).toBe(0)
  })
  it('the closed form agrees with the spherical triple integral', () => {
    for (const c of [0, 0.3, 0.71, 0.95]) expect(capVolumeNumeric(c)).toBeCloseTo(capVolume(c), 6)
  })
})

describe('f16-4 and f16-5', () => {
  it('panel (a) ray points', () => {
    const A = F164.a
    expect(A.entryRho).toBeCloseTo(1.1547, 4)
    expect(A.exitRho).toBeCloseTo(1.7321, 4)
    const en = rz(A.entryRho, A.rayPhi)
    const ex = rz(A.exitRho, A.rayPhi)
    expect(en[0]).toBeCloseTo(0.5774, 4)
    expect(en[1]).toBeCloseTo(1, 12)
    expect(ex[0]).toBeCloseTo(0.866, 3)
    expect(ex[1]).toBeCloseTo(1.5, 12)
    expect(A.rimRho).toBeCloseTo(2 * Math.cos(A.rimPhi), 12)
    // the exit point is on the circle r² + (z − 1)² = 1
    expect(ex[0] ** 2 + (ex[1] - 1) ** 2).toBeCloseTo(1, 12)
  })
  it('panel (b) cap of Worked example 16.8', () => {
    const B = F164.b
    expect(B.entryRho).toBeCloseTo(0.8165, 4)
    const r = rz(1, B.rimPhi)
    expect(r[0]).toBeCloseTo(0.7071, 4)
    expect(r[1]).toBeCloseTo(0.7071, 4)
  })
  it('piece at (0.5, 1.5): ρ = 1.5811, φ = 18.43°, cos φ = 0.9487, pull 0.4', () => {
    const k = pullFacts(0.5, 1.5)
    expect(k.rho).toBeCloseTo(1.5811, 4)
    expect(k.phiDeg).toBeCloseTo(18.43, 2)
    expect(k.cosPhi).toBeCloseTo(0.9487, 4)
    expect(k.len).toBeCloseTo(0.4, 12)
    expect(k.vertical).toBeCloseTo(0.4 * 0.9487, 4)
  })
})
