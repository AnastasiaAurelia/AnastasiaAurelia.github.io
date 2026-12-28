import { describe, expect, it } from 'vitest'
import {
  BODY,
  F203,
  I201_DEFAULT,
  RAY_ANGLES,
  arcSweep,
  cleanZero,
  dumbbellTorqueDirect,
  faraday,
  gaussFlux,
  lobedRadius,
  rayThroughSquare,
  rescaleTime,
  secPhi,
  sphereFluxPointCharge,
  statusOf,
  timeMaxMs,
  timeStepMs,
  torques,
  volumeCylindrical,
  volumeRectangular,
  volumeSpherical,
} from '../uc04/math-ch20'

describe('f20-2 one solid, three systems', () => {
  it('all three volumes equal π/3 = 1.0472', () => {
    expect(volumeCylindrical()).toBeCloseTo(Math.PI / 3, 6)
    expect(volumeSpherical()).toBeCloseTo(Math.PI / 3, 6)
    expect(volumeRectangular(600)).toBeCloseTo(Math.PI / 3, 3)
    expect(Math.PI / 3).toBeCloseTo(1.0472, 4)
  })
  it('ρ = sec φ at φ = 0, 20, 40°: 1, 1.064, 1.305; point (0.5, 0.3) is on the cone at z = 0.583', () => {
    expect(secPhi(0)).toBe(1)
    expect(secPhi(20)).toBeCloseTo(1.064, 3)
    expect(secPhi(40)).toBeCloseTo(1.305, 3)
    expect(Math.sqrt(0.34)).toBeCloseTo(0.583, 3)
  })
})

describe('f20-3 Gauss', () => {
  it('Q/ε₀ = 338.8 V m for 3 nC; sphere flux matches at every radius', () => {
    expect(gaussFlux()).toBeCloseTo(338.8, 1)
    for (const R of [0.5, 1, 3]) expect(sphereFluxPointCharge(R)).toBeCloseTo(gaussFlux(), 3)
  })
  it('lobed curve encloses the origin (r between 1.5 and 2.5)', () => {
    for (let k = 0; k < 360; k += 5) {
      const r = lobedRadius((k * Math.PI) / 180)
      expect(r).toBeGreaterThanOrEqual(1.5 - 1e-12)
      expect(r).toBeLessThanOrEqual(2.5 + 1e-12)
    }
  })
  it('only the 30° and 60° rays cross [1,2]²: in then out', () => {
    const hits = RAY_ANGLES.map((a) => rayThroughSquare(a)).filter(Boolean)
    expect(hits.map((h) => h!.angleDeg)).toEqual([30, 60])
    const r30 = rayThroughSquare(30)!
    expect(r30.enter[0]).toBeCloseTo(Math.sqrt(3), 12)
    expect(r30.enter[1]).toBeCloseTo(1, 12)
    expect(r30.exit[0]).toBeCloseTo(2, 12)
    expect(r30.exit[1]).toBeCloseTo(2 * Math.tan(Math.PI / 6), 12)
    const r60 = rayThroughSquare(60)!
    expect(r60.enter[0]).toBeCloseTo(1, 12)
    expect(r60.enter[1]).toBeCloseTo(Math.sqrt(3), 12)
    expect(r60.exit[1]).toBeCloseTo(2, 12)
    expect(F203.rays).toBe(RAY_ANGLES.length)
  })
})

describe('i20-1 torque', () => {
  const D = I201_DEFAULT
  it('defaults: curl 4, disc 2, τ = (18 − 3√3)/8 = 1.6005, dumbbell 3.201, difference 1.201', () => {
    const t = torques(D.a, D.b, D.c, D.d, D.alpha)
    expect(t.curl).toBeCloseTo(4, 12)
    expect(t.discAccel).toBeCloseTo(2, 12)
    expect(t.tau).toBeCloseTo((18 - 3 * Math.sqrt(3)) / 8, 12)
    expect(t.tau).toBeCloseTo(1.6005, 4)
    expect(t.dumbAccel).toBeCloseTo(3.201, 3)
    expect(t.difference).toBeCloseTo(1.201, 3)
  })
  it('second-moment formula equals the direct sum over the two masses', () => {
    for (const [a, b, c, d, al] of [[2, 3, 7, -1, 30], [-4, 1.5, 1.5, 6, 117], [0, 1, 1, 0, 0]] as number[][])
      expect(torques(a, b, c, d, al).tau).toBeCloseTo(dumbbellTorqueDirect(a, b, c, d, al), 12)
  })
  it('F = ∇(xy): disc at rest, dumbbell along x is turned (τ = Mxx = 0.5)', () => {
    const t = torques(0, 1, 1, 0, 0)
    expect(t.discAccel).toBe(0)
    expect(t.tau).toBeCloseTo(BODY.dumbI, 12)
    expect(statusOf(t).kind).toBe('dumbbell-turned')
    expect(torques(0, 1, 1, 0, 45).tau).toBeCloseTo(0, 12) // the torque cancels at 45°
    expect(statusOf(torques(0, 1, 1, 0, 45)).kind).toBe('none')
  })
  it('pure rotation: disc accel 1', () => expect(torques(0, -1, 1, 0, 30).discAccel).toBe(1))
  it('never prints negative zero', () => {
    expect(Object.is(cleanZero(-0.0001), 0)).toBe(true)
    expect(cleanZero(-0.01)).toBe(-0.01)
    expect(arcSweep(0)).toBe(0)
    expect(arcSweep(-3)).toBeLessThan(0)
  })
})

describe('i20-2 Faraday', () => {
  it('defaults: flux amplitude 0.01571, peak EMF 4.935, E 7.854, EMF(0) = 0', () => {
    const f = faraday(0.1, 0.5, 50, 0)
    expect(f.fluxAmp).toBeCloseTo(0.01571, 5)
    expect(f.emfPeak).toBeCloseTo(4.935, 3)
    expect(f.emfPeak).toBeCloseTo(0.5 * Math.PI ** 2, 12)
    expect(f.eField).toBeCloseTo(7.854, 3)
    expect(f.emf(0)).toBe(0)
  })
  it('EMF = −dΦ/dt (central difference) and is a quarter period out of phase', () => {
    const f = faraday(0.15, 1.2, 30, 40)
    for (const t of [0.001, 0.01, 0.027]) {
      const h = 1e-7
      expect(f.emf(t)).toBeCloseTo(-(f.flux(t + h) - f.flux(t - h)) / (2 * h), 4)
    }
    expect(f.emf(f.period / 4)).toBeCloseTo(f.emfPeak, 9)
    expect(f.flux(f.period / 4)).toBeCloseTo(0, 12)
  })
  it('tilt scales by cos θ; 90° gives exact zero', () => {
    const a = faraday(0.1, 0.5, 50, 60)
    expect(a.emfPeak).toBeCloseTo(0.5 * faraday(0.1, 0.5, 50, 0).emfPeak, 12)
    const z = faraday(0.1, 0.5, 50, 90)
    expect(z.noFlux).toBe(true)
    expect(z.emfPeak).toBe(0)
    expect(z.eField).toBe(0)
    expect(z.flux(0.003)).toBe(0)
  })
  it('time slider: two periods, step 1/(40 f); rescale keeps the phase', () => {
    expect(timeMaxMs(50)).toBe(40)
    expect(timeStepMs(50)).toBeCloseTo(0.5, 12)
    expect(timeMaxMs(50) / timeStepMs(50)).toBeCloseTo(80, 9)
    expect(rescaleTime(10, 50, 100)).toBeCloseTo(5, 9)
    expect(rescaleTime(40, 50, 10)).toBeLessThanOrEqual(timeMaxMs(10))
  })
})
