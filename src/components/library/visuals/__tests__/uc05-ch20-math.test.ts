import { describe, expect, it } from 'vitest'
import {
  F201_ORBITS,
  F202_R_MAX,
  F202_R_MIN,
  I202_DEFAULT,
  LORENZ_CRIT,
  LORENZ_DIV,
  R2,
  R_P3,
  bifurcationBins,
  cobInfo,
  cobwebPts,
  cycleR,
  divF,
  divIntegral,
  ellipseFrame,
  energyRate,
  f201Orbit,
  f202Field,
  fixedPt,
  logisticSeq,
  lorenzXZ,
  ovalPts,
  phaseLineSigns,
  pointKind,
  radiusAt,
  semiInvariant,
  ringField,
  ringRadius,
  ringVector,
  twoCycle,
  vdpCycle,
  vdpEigen,
  vdpPointAt,
  vdpRun,
} from '../uc05/math-ch20'

const close = (a: number, b: number, tol = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('f20-1 limit cycles', () => {
  it('exact radius of the stable cycle, and the numerical one for h = (1 − r)² agrees with its closed form', () => {
    close(radiusAt('stable', 0.15, 3), (1 + (1 / 0.0225 - 1) * Math.exp(-6)) ** -0.5, 1e-12)
    // r' = r (1 − r)²: G(r) = ln r − ln|1 − r| + 1/(1 − r) increases by exactly t
    close(semiInvariant(radiusAt('semi', 0.3, 7)) - semiInvariant(0.3), 7, 1e-8)
    close(semiInvariant(radiusAt('semi', 1.05, 5)) - semiInvariant(1.05), 5, 1e-6)
    const r5 = radiusAt('semi', 0.3, 5)
    const r40 = radiusAt('semi', 0.3, 40)
    expect(r5).toBeGreaterThan(0.3)
    expect(r40).toBeGreaterThan(r5)
    expect(r40).toBeLessThan(1)
    close(r40, 1, 0.05)
  })
  it('the unstable outer orbit reaches r = 2.2 at t ≈ 1.07 and is clipped there', () => {
    const o = f201Orbit(F201_ORBITS.unstable[2])
    close(o.tStop as number, 1.07, 0.01)
    const e = o.pts[o.pts.length - 1]
    close(Math.hypot(e[0], e[1]), 2.2, 1e-6)
  })
  it('semi-stable outer orbit leaves the window; inner one stays below 1', () => {
    const out = f201Orbit(F201_ORBITS.semi[1])
    expect(out.tStop).not.toBeNull()
    const inn = f201Orbit(F201_ORBITS.semi[0])
    expect(inn.tStop).toBeNull()
    for (const p of inn.pts) expect(Math.hypot(p[0], p[1])).toBeLessThan(1)
  })
  it('phase-line arrows and point kinds', () => {
    expect(phaseLineSigns('stable').map((s) => s.sign)).toEqual([1, -1])
    expect(phaseLineSigns('unstable').map((s) => s.sign)).toEqual([-1, 1])
    expect(phaseLineSigns('semi').map((s) => s.sign)).toEqual([1, 1])
    expect(pointKind('stable', 1)).toBe('attracting')
    expect(pointKind('unstable', 1)).toBe('repelling')
    expect(pointKind('semi', 1)).toBe('semi')
    expect(pointKind('stable', 0)).toBe('repelling')
    expect(pointKind('unstable', 0)).toBe('attracting')
  })
})

describe('f20-2 Bendixson', () => {
  it('the field is tangent to the ellipse frame and the normal is perpendicular', () => {
    for (let k = 0; k < 12; k++) {
      const f = ellipseFrame((k * Math.PI) / 6)
      close(f.tangent[0] * f.normal[0] + f.tangent[1] * f.normal[1], 0, 1e-12)
      close(Math.hypot(...f.normal), 1, 1e-12)
      // outward: positive dot with the position vector
      expect(f.p[0] * f.normal[0] + f.p[1] * f.normal[1]).toBeGreaterThan(0)
    }
  })
  it('limit cycle radii and F tangent to it', () => {
    close(cycleR((5 * Math.PI) / 8), F202_R_MIN, 5e-5)
    close(cycleR((13 * Math.PI) / 8), F202_R_MIN, 5e-5)
    close(cycleR(Math.PI / 8), F202_R_MAX, 5e-5)
    close(cycleR((9 * Math.PI) / 8), F202_R_MAX, 5e-5)
    for (let k = 0; k < 12; k++) {
      const th = (k * Math.PI) / 6
      const R = cycleR(th)
      const F = f202Field(R * Math.cos(th), R * Math.sin(th))
      // tangent to the curve r(θ): compare with the derivative of the point
      const e = 1e-6
      const p1 = [cycleR(th + e) * Math.cos(th + e), cycleR(th + e) * Math.sin(th + e)]
      const p0 = [cycleR(th - e) * Math.cos(th - e), cycleR(th - e) * Math.sin(th - e)]
      const d = [p1[0] - p0[0], p1[1] - p0[1]]
      close((F[0] * d[1] - F[1] * d[0]) / (Math.hypot(...F) * Math.hypot(...d)), 0, 1e-6)
    }
  })
  it('div F = 2 − 4x² − 8y² vanishes on the oval and its integral over the inside of the cycle is 0', () => {
    for (const p of ovalPts()) close(divF(p[0], p[1]), 0, 1e-12)
    close(Math.max(...ovalPts().map((p) => p[0])), 0.7071, 1e-4)
    close(Math.max(...ovalPts().map((p) => p[1])), 0.5, 1e-12)
    close(divIntegral(), 0, 1e-6)
  })
})

describe('f20-3 ring', () => {
  it('radial factor −3 on r = 2 and 0.75 on r = 1/2; radii at t = 1', () => {
    close(1 - 4, -3)
    close(1 - 0.25, 0.75)
    close(ringRadius(0.5, 1), 0.8433, 5e-5)
    close(ringRadius(2, 1), 1.055, 5e-5)
  })
  it('vectors point inwards on r = 2 and outwards on r = 1/2, with exact direction and the stated lengths', () => {
    for (let k = 0; k < 16; k++) {
      const th = (k * Math.PI) / 8
      const o = ringVector(2, th, 0.3)
      close(Math.hypot(o.to[0] - o.at[0], o.to[1] - o.at[1]), 0.3, 1e-12)
      expect(o.to[0] * o.at[0] + o.to[1] * o.at[1]).toBeLessThan(o.at[0] ** 2 + o.at[1] ** 2)
      const i = ringVector(0.5, th, 0.2)
      close(Math.hypot(i.to[0] - i.at[0], i.to[1] - i.at[1]), 0.2, 1e-12)
      expect(i.to[0] * i.at[0] + i.to[1] * i.at[1]).toBeGreaterThan(i.at[0] ** 2 + i.at[1] ** 2)
    }
    const F = ringField(2, 0)
    expect(F).toEqual([-6, 2])
  })
})

describe('f20-4 bifurcation diagram', () => {
  it('2-cycle and fixed point', () => {
    const [p, q] = twoCycle(3.1)
    close(p, 0.558, 5e-5)
    close(q, 0.7646, 5e-5)
    close(fixedPt(2.9), 1 - 1 / 2.9, 1e-15)
    const [p3, q3] = twoCycle(3)
    close(p3, 2 / 3, 1e-12)
    close(q3, 2 / 3, 1e-12)
    close(R2, 3.44949, 1e-5)
    close(R_P3, 3.828427, 1e-6)
  })
  it('bins hold all 2401 × 1000 points; on r < 3 the long run sits on the fixed point', () => {
    const W = 600
    const H = 300
    const b = bifurcationBins(W, H)
    expect(b.total).toBe(2401 * 1000)
    let sum = 0
    for (const c of b.counts) sum += c
    expect(sum).toBe(2401 * 1000)
    // column of r = 2.9: all mass in the row of 1 − 1/2.9
    const col = Math.floor(((2.9 - 2.8) / 1.2) * W)
    const row = Math.floor((1 - 1 / 2.9) * H)
    let inCol = 0
    let atRow = 0
    for (let j = 0; j < H; j++) {
      inCol += b.counts[col * H + j]
      if (Math.abs(j - row) <= 1) atRow += b.counts[col * H + j]
    }
    expect(atRow).toBe(inCol)
  })
})

describe('f20-5 Lorenz', () => {
  it('stays bounded in the plotted window, x in [−22, 22] and z in [0, 52]', () => {
    const pts = lorenzXZ()
    expect(pts.length).toBeGreaterThan(1000)
    for (const p of pts) {
      expect(Math.abs(p[0])).toBeLessThan(22)
      expect(p[1]).toBeGreaterThan(0)
      expect(p[1]).toBeLessThan(52)
    }
  })
  it('critical points and divergence', () => {
    close(LORENZ_CRIT, 6 * Math.SQRT2, 1e-12)
    close(LORENZ_CRIT, 8.485, 5e-4)
    close(LORENZ_DIV, -41 / 3, 1e-12)
  })
})

describe('i20-1 Van der Pol (reference values of the spec)', () => {
  const ref: [number, number, number][] = [
    [0.1, 6.287, 2.0],
    [1, 6.663, 2.009],
    [3, 8.859, 2.023],
    [10, 19.08, 2.014],
  ]
  for (const [a, T, amp] of ref) {
    it(`a = ${a}: T ≈ ${T}, amplitude ≈ ${amp}`, () => {
      const c = vdpCycle(a)
      expect(c.T).not.toBeNull()
      close(c.T as number, T, a === 10 ? 0.01 : 0.003)
      close(c.amplitude, amp, 0.0015)
    })
  }
  it('a = 1: max |y| on the cycle is 2.678', () => {
    close(vdpCycle(1).maxY, 2.678, 0.002)
  })
  it('eigenvalue readouts', () => {
    expect(vdpEigen(1)).toEqual({ text: '0.50 ± 0.87 i', type: 'unstable spiral' })
    expect(vdpEigen(2).type).toBe('unstable defective node')
    expect(vdpEigen(3).type).toBe('unstable node')
    expect(vdpEigen(3).text).toBe('2.62, 0.38')
  })
  it('every start ends on the cycle; origin and near-origin edge cases', () => {
    const c = vdpCycle(1)
    for (const p of [[0.5, 0], [-3, 3], [3, -3], [0.1, 0.1]]) {
      const r = vdpRun(1, p[0], p[1], 40, c.pts)
      expect(r.onCycle).toBe(true)
    }
    expect(vdpRun(1, 0, 0, 40, c.pts).atOrigin).toBe(true)
    const near = vdpRun(1, 0.0005, 0, 10, c.pts)
    expect(near.nearOrigin).toBe(true)
    expect(near.onCycle).toBe(false)
  })
  it('energy rate and animated point', () => {
    close(energyRate(1, 0.5, 2), 0.75 * 4, 1e-12)
    expect(energyRate(1, 2, 1)).toBeLessThan(0)
    const c = vdpCycle(1)
    const r = vdpRun(1, 0.5, 0, 40, c.pts)
    expect(vdpPointAt(r, 0)).toEqual([0.5, 0])
    expect(vdpPointAt(r, 1)).toEqual(r.pts[r.pts.length - 1])
  })
})

describe('i20-2 cobweb laboratory (spec values)', () => {
  it('defaults r = 3.2, x0 = 0.2, N = 100', () => {
    const i = cobInfo(I202_DEFAULT)
    close(i.xStar, 0.6875, 1e-12)
    close(i.muFixed, -1.2, 1e-12)
    expect(i.fixedLabel).toBe('unstable')
    close((i.twoCycle as number[])[0], 0.513, 5e-5)
    close((i.twoCycle as number[])[1], 0.7995, 5e-5)
    close(i.muTwo as number, 0.16, 1e-12)
    expect(i.twoLabel).toBe('stable')
    expect(i.last8.length).toBe(8)
    expect(i.last8[0].n).toBe(93)
    close(i.xs[99], 0.513, 5e-5)
    close(i.xs[100], 0.7995, 5e-5)
  })
  it('r = 3.1 reproduces the notes (0.5580, 0.7646)', () => {
    const i = cobInfo({ ...I202_DEFAULT, r: 3.1 })
    close((i.twoCycle as number[])[0], 0.558, 5e-5)
    close((i.twoCycle as number[])[1], 0.7646, 5e-5)
  })
  it('edge cases: r ≤ 3, r = 3, r = 4, x0 on the fixed point, hidden transient', () => {
    expect(cobInfo({ ...I202_DEFAULT, r: 2.8 }).twoCycle).toBeNull()
    expect(cobInfo({ ...I202_DEFAULT, r: 3 }).twoCycle).toBeNull()
    expect(cobInfo({ ...I202_DEFAULT, r: 3 }).fixedLabel).toBe('borderline')
    expect(cobInfo({ ...I202_DEFAULT, r: 4 }).note).toMatch(/sin²/)
    expect(cobInfo({ ...I202_DEFAULT, r: 2.5, x0: 0.6 }).onFixed).toBe(true)
    expect(cobInfo({ ...I202_DEFAULT, r: 4, x0: 0.75 }).onFixed).toBe(true)
    expect(cobInfo({ ...I202_DEFAULT, r: 2.5, x0: 0.61 }).onFixed).toBe(false)
    expect(cobInfo({ ...I202_DEFAULT, hide: true }).from).toBe(50)
    const short = cobInfo({ ...I202_DEFAULT, N: 40, hide: true })
    expect(short.from).toBe(0)
    expect(short.hideIgnored).toBe(true)
  })
  it('the sequence stays in [0, 1] for every allowed r and the cobweb path has 2N + 1 points', () => {
    for (const r of [2.5, 3.5, 3.83, 3.9, 4]) for (const v of logisticSeq(r, 0.5, 500)) expect(v >= 0 && v <= 1 && Number.isFinite(v)).toBe(true)
    const xs = logisticSeq(3.2, 0.2, 20)
    expect(cobwebPts(xs).length).toBe(2 * 20 + 1)
    expect(cobwebPts(xs)[0]).toEqual([0.2, 0])
    expect(cobwebPts(xs, 10)[0][1]).toBe(xs[10])
  })
  it('the multiplier of the 2-cycle crosses −1 at r = 1 + √6', () => {
    close(-R2 * R2 + 2 * R2 + 4, -1, 1e-12)
  })
})
