import { describe, expect, it } from 'vitest'
import {
  bugFacts,
  bugSpeed,
  cycloidChordLength,
  cycloidFacts,
  cycloidPolygon,
  ellipseAreaRate,
  ellipsePoint,
  ellipseSpeed,
  F41_DIR_A,
  F41_DIR_B,
  F41_P0,
  F42_D,
  F42_N,
  F42_R0,
  F42_V,
  F43_P3,
  F43_T3,
  lineAt,
  linePlane,
  polylineLength,
  shoelace,
  wedgeArea,
  wedgePolygon,
} from '../uc04/math-ch04'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC04 ch4 — f4-1 two schedules', () => {
  it('row A and row B points', () => {
    expect([0, 1, 2, 3, 4].map((t) => lineAt(F41_P0, F41_DIR_A, t))).toEqual([[1, 2], [3, 3], [5, 4], [7, 5], [9, 6]])
    expect([0, 1, 2, 3].map((t) => lineAt(F41_P0, F41_DIR_B, t))).toEqual([[1, 2], [5, 4], [9, 6], [13, 8]])
  })
})

describe('UC04 ch4 — f4-2 line meets plane', () => {
  it('N·v = −3, d − N·r0 = 2, t = −2/3, point (4/3, 7/3, −2)', () => {
    const r = linePlane(F42_R0, F42_V, F42_N, F42_D)
    expect(r.nDotV).toBe(-3)
    expect(r.rhs).toBe(2)
    close(r.t!, -2 / 3)
    close(r.point![0], 4 / 3)
    close(r.point![1], 7 / 3)
    close(r.point![2], -2)
  })
  it('a parallel line has no crossing parameter', () => {
    expect(linePlane([0, 0, 0], [1, -2, 0], F42_N, 7).t).toBeNull()
  })
})

describe('UC04 ch4 — f4-3 paths', () => {
  it('panel 3 visits (3,0), (1.5,1.5), (0,3), (1.5,1.5), (3,0) and stays on x + y = 3', () => {
    const pts = F43_T3.map(F43_P3)
    const want = [[3, 0], [1.5, 1.5], [0, 3], [1.5, 1.5], [3, 0]]
    pts.forEach((p, i) => {
      close(p[0], want[i][0])
      close(p[1], want[i][1])
      close(p[0] + p[1], 3)
    })
  })
})

describe('UC04 ch4 — f4-4 inscribed polygons (Python parity)', () => {
  it('lengths for n = 2, 4, 8, 16 and the limit 8', () => {
    close(cycloidChordLength(2), 7.4484, 5e-5)
    close(cycloidChordLength(4), 7.8198, 5e-5)
    close(cycloidChordLength(8), 7.9507, 5e-5)
    close(cycloidChordLength(16), 7.9873, 5e-5)
    expect(cycloidChordLength(16)).toBeLessThan(8)
    close(cycloidChordLength(20000), 8, 1e-6)
  })
  it('the polygon has n + 1 vertices from (0,0) to (2π,0)', () => {
    const p = cycloidPolygon(8)
    expect(p).toHaveLength(9)
    close(p[8][0], 2 * Math.PI)
    close(p[8][1], 0, 1e-12)
    expect(polylineLength([[0, 0], [3, 4]])).toBe(5)
  })
})

describe('UC04 ch4 — f4-5 equal areas', () => {
  it('area rate 6 at every t, wedge area 3π/4 ≈ 2.356, speeds 4 and 6', () => {
    for (const t of [0, 0.3, Math.PI / 4, 1.2, 2.5]) close(ellipseAreaRate(t), 6)
    for (let k = 0; k < 4; k++) close(wedgeArea(k), (3 * Math.PI) / 4)
    close(wedgeArea(0), 2.356, 5e-4)
    close(ellipseSpeed(0), 4)
    close(ellipseSpeed(Math.PI / 4), 6)
  })
  it('boundary points match the specification', () => {
    const p = ellipsePoint(Math.PI / 8)
    close(p[0], 2.121, 5e-4)
    close(p[1], 1.414, 5e-4)
    const q = ellipsePoint((7 * Math.PI) / 8)
    close(q[0], 2.121, 5e-4)
    close(q[1], -1.414, 5e-4)
  })
  it('a fine fan polygon of each wedge has the exact area (shoelace check)', () => {
    for (let k = 0; k < 4; k++) close(shoelace(wedgePolygon(k, 400)), (3 * Math.PI) / 4, 1e-4)
  })
})

describe('UC04 ch4 — i4-1 cycloid', () => {
  it('defaults at θ = π/2: position (0.571, 1), velocity (1, 1), speed 1.414, slope 1', () => {
    const f = cycloidFacts(Math.PI / 2)
    close(f.pos[0], 0.5708, 5e-4)
    close(f.pos[1], 1)
    close(f.vel[0], 1)
    close(f.vel[1], 1)
    close(f.speed, Math.SQRT2)
    close(f.slope!, 1)
    expect(f.atRest).toBe(false)
  })
  it('speed is 2 at the top and 0 at the cusp, where the slope is vertical and the acceleration is (0, 1)', () => {
    close(cycloidFacts(Math.PI).speed, 2)
    const c = cycloidFacts(2 * Math.PI)
    expect(c.atRest).toBe(true)
    expect(c.slope).toBeNull()
    close(c.acc[0], 0, 1e-12)
    close(c.acc[1], 1)
    expect(cycloidFacts(4 * Math.PI).atRest).toBe(true)
    expect(cycloidFacts(0).atRest).toBe(true)
  })
  it('speed equals |velocity| everywhere', () => {
    for (let i = 0; i <= 50; i++) {
      const f = cycloidFacts((i * 4 * Math.PI) / 50)
      close(f.speed, Math.hypot(...f.vel), 1e-9)
    }
  })
})

describe('UC04 ch4 — i4-2 ladybug', () => {
  it('defaults c = 3, t = π/4: position (3.063, 0.707), velocity (2.293, 0.707), speed 2.399, min 2, max 3.162', () => {
    const f = bugFacts(3, Math.PI / 4)
    close(f.pos[0], 3.0633, 5e-4)
    close(f.pos[1], 0.7071, 5e-4)
    close(f.vel[0], 2.2929, 5e-4)
    close(f.vel[1], 0.7071, 5e-4)
    close(f.speed, 2.399, 5e-4)
    close(f.min, 2)
    close(f.max, 3.1623, 5e-4)
    expect(f.notes).toEqual([])
  })
  it('speed formula equals |v| and min/max match a brute-force scan', () => {
    for (const c of [0, 0.5, 1, 3, 6]) {
      let lo = Infinity
      let hi = -Infinity
      for (let i = 0; i <= 3000; i++) {
        const t = (i * Math.PI) / 3000
        const f = bugFacts(c, t)
        close(f.speed, Math.hypot(...f.vel), 1e-9)
        lo = Math.min(lo, f.speed)
        hi = Math.max(hi, f.speed)
      }
      close(lo, bugFacts(c, 0).min, 1e-5)
      close(hi, bugFacts(c, 0).max, 1e-5)
    }
  })
  it('worded edge cases: c = 0, c < 1, c = 1 at the top, and no NaN for tiny negative rounding', () => {
    expect(bugFacts(0, 1).notes[0]).toContain('car at rest')
    expect(bugFacts(0, 1).speed).toBe(1)
    expect(bugFacts(0.5, 1).notes[0]).toContain('carried backwards')
    expect(bugFacts(1, Math.PI / 2).notes.join(' ')).toContain('speed = 0')
    expect(bugFacts(1, Math.PI / 2).speed).toBe(0)
    expect(Number.isFinite(bugSpeed(1, Math.PI / 2 + 1e-12))).toBe(true)
  })
})
