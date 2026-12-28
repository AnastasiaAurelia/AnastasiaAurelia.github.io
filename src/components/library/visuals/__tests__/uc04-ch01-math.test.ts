import { describe, expect, it } from 'vitest'
import { analyzeDot, dihedral, F11_DIFF, F11_SUM, fmtSig, lawOfCosines, medianFacts, rot90, snap01, tack } from '../uc04/math-ch01'
import { cross3, dot3, planeBasis, planeBoxPolygon, planePatch, norm3 } from '../uc04/vec3'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC04 ch1 — f1-1, f1-2', () => {
  it('f1-1: A + B = (4, 3), A − B = (2, −1)', () => {
    expect(F11_SUM).toEqual([4, 3])
    expect(F11_DIFF).toEqual([2, -1])
  })
  it('f1-2: centroid (11/3, 3) cuts the median from A in 10/3 and 5/3', () => {
    const m = medianFacts()
    expect(m.mBC).toEqual([5, 4])
    expect(m.mAC).toEqual([2, 3.5])
    expect(m.mAB).toEqual([4, 1.5])
    close(m.G[0], 11 / 3)
    close(m.G[1], 3)
    close(m.longPiece, 10 / 3)
    close(m.shortPiece, 5 / 3)
    close(m.longPiece / m.shortPiece, 2)
  })
})

describe('UC04 ch1 — f1-3 and i1-1 dot product', () => {
  it('f1-3 law of cosines: 13 = 17 + 10 − 2·7, cos θ = 7/√170, θ ≈ 57.53°, comp 1.698, proj (28/17, 7/17)', () => {
    const L = lawOfCosines()
    expect([L.dot, L.a2, L.b2, L.c2, L.expanded]).toEqual([7, 17, 10, 13, 13])
    close(L.cos, 7 / Math.sqrt(170))
    close(L.thetaDeg, 57.5288, 1e-3)
    close(L.comp, 1.698, 1e-3)
    close(L.proj[0], 28 / 17)
    close(L.proj[1], 7 / 17)
  })
  it('i1-1 defaults: 7.000, |A| 4.123, |B| 3.162, cos 0.5369, 57.53°, comp 1.698, acute', () => {
    const r = analyzeDot([4, 1], [1, 3])
    expect(r.dot).toBe(7)
    close(r.normA, 4.1231, 1e-4)
    close(r.normB, 3.1623, 1e-4)
    expect(fmtSig(r.cos!)).toBe('0.5369')
    close(r.thetaDeg!, 57.53, 5e-3)
    close(r.comp!, 1.698, 1e-3)
    close(r.proj![0], 1.647, 1e-3)
    close(r.proj![1], 0.412, 1e-3)
    expect(r.status).toBe('acute')
    expect(r.parallel).toBe('none')
  })
  it('identity A·B = |A||B|cos θ at several positions; status follows the sign', () => {
    for (const [A, B] of [[[4, 1], [-2, 3]], [[-3, 2], [1, -5]], [[0.5, 6], [6, -0.2]]] as [number, number][][] ) {
      const r = analyzeDot(A as [number, number], B as [number, number])
      close(r.dot, r.normA * r.normB * r.cos!, 1e-9)
      expect(r.status).toBe(r.dot > 0 ? 'acute' : 'obtuse')
    }
  })
  it('Perpendicular button: B = (−a2, a1) gives A·B = 0 exactly and status perpendicular', () => {
    const A: [number, number] = [4, 1]
    const r = analyzeDot(A, rot90(A))
    expect(r.dot).toBe(0)
    expect(r.status).toBe('perpendicular')
    close(r.thetaDeg!, 90)
    expect(Object.is(rot90([3, 0])[0], -0)).toBe(false)
  })
  it('parallel and antiparallel get their own status and θ', () => {
    const p = analyzeDot([2, 1], [4, 2])
    expect(p.status).toBe('parallel (θ = 0°)')
    close(p.thetaDeg!, 0)
    const q = analyzeDot([2, 1], [-4, -2])
    expect(q.status).toBe('antiparallel (θ = 180°)')
    close(q.thetaDeg!, 180)
  })
  it('zero vector: worded message, A·B = 0, no angle/NaN; the projection on a non-zero vector stays defined', () => {
    const r = analyzeDot([0, 0], [1, 3])
    expect(r.dot).toBe(0)
    expect(r.zero).toBe(true)
    expect(r.cos).toBeNull()
    expect(r.thetaDeg).toBeNull()
    expect(r.proj).toBeNull()
    expect(r.status).toBe('Angle and projection undefined: a zero vector has no direction')
    expect(JSON.stringify(r)).not.toMatch(/NaN|Infinity/)
    const s = analyzeDot([0, 0], [0, 0])
    expect(s.status).toBe(r.status)
  })
  it('snap01 never returns −0 or floating dust', () => {
    expect(Object.is(snap01(-0.04), 0)).toBe(true)
    expect(snap01(1.2999999)).toBe(1.3)
  })
  it('fmtSig: 4 significant digits, true minus, no −0', () => {
    expect(fmtSig(-0.12345)).toBe('−0.1235')
    expect(fmtSig(1e-12)).toBe('0')
    expect(fmtSig(NaN)).toBe('—')
  })
})

describe('UC04 ch1 — i1-2 tacking', () => {
  it('defaults α = β = 60°: w2 = (−0.1250, 0.2165), |w1| = 0.5, |w2| = 0.25, −12.5 %, pushes INTO the wind', () => {
    const t = tack(60, 60)
    close(t.x, -0.125)
    close(t.y, 0.2165, 1e-4)
    close(t.len1, 0.5)
    close(t.len2, 0.25)
    close(t.pct, -12.5)
    expect(t.sumDeg).toBe(120)
    expect(t.status).toBe('pushes INTO the wind')
  })
  it('closed form: x = cos α cos β cos(α+β)', () => {
    for (const [a, b] of [[10, 80], [45, 30], [75, 75]]) {
      const r = (d: number) => (d * Math.PI) / 180
      close(tack(a, b).x, Math.cos(r(a)) * Math.cos(r(b)) * Math.cos(r(a + b)))
    }
  })
  it('most negative x over the whole slider grid is −1/8 at 60°, 60°; negative exactly when α + β > 90°', () => {
    let best = Infinity
    let at: number[] = []
    for (let a = 0; a <= 89.5; a += 0.5) {
      for (let b = 0; b <= 89.5; b += 0.5) {
        const t = tack(a, b)
        if (t.x < best) {
          best = t.x
          at = [a, b]
        }
        if (a + b > 90 + 1e-9) expect(t.x).toBeLessThan(0)
        if (a + b < 90 - 1e-9) expect(t.x).toBeGreaterThan(0)
      }
    }
    close(best, -1 / 8, 1e-12)
    expect(at).toEqual([60, 60])
  })
  it('α = β = 0: w2 = (1, 0), WITH the wind; α + β = 90° exactly: zero-push status, no −0', () => {
    const t0 = tack(0, 0)
    expect(t0.w2).toEqual([1, 0])
    expect(t0.status).toBe('pushes WITH the wind')
    const t90 = tack(45, 45)
    expect(t90.status).toBe('no push along the wind (α + β = 90°)')
    expect(Object.is(t90.x, -0)).toBe(false)
    expect(tack(30, 60).status).toBe('no push along the wind (α + β = 90°)')
  })
  it('never NaN at the slider ends', () => {
    expect(JSON.stringify(tack(89.5, 89.5))).not.toMatch(/NaN|null/)
  })
})

describe('UC04 ch1 — f1-4 tetrahedron in the cube', () => {
  it('normals (1,−1,−1) and (−1,1,−1): dot −1, angle 109.47°, dihedral 70.53°, cos 1/3', () => {
    const d = dihedral()
    expect(d.dot).toBe(-1)
    close(d.cosBetweenNormals, -1 / 3)
    close(d.betweenNormalsDeg, 109.4712, 1e-3)
    close(d.dihedralDeg, 70.5288, 1e-3)
    close(d.cosDihedral, 1 / 3)
    close(d.betweenNormalsDeg + d.dihedralDeg, 180)
  })
})

describe('UC04 vec3 helpers', () => {
  it('plane patches are flat and orthogonal to the normal', () => {
    const n: [number, number, number] = [1, 2, -2]
    const [u, v] = planeBasis(n)!
    close(dot3(u, n), 0)
    close(dot3(v, n), 0)
    close(norm3(u), 1)
    close(norm3(cross3(u, v)), 1)
    const q = planePatch(n, [0, 0, 0], 2, 3)
    expect(q).toHaveLength(9)
    for (const quad of q) for (const p of quad.pts) close(dot3(n, p), 0, 1e-9)
  })
  it('plane ∩ box polygon: x + y + z = 0 cuts [−1,1]³ in a hexagon; a far plane gives nothing', () => {
    expect(planeBoxPolygon([1, 1, 1], 0, -1, 1)).toHaveLength(6)
    expect(planeBoxPolygon([1, 1, 1], 100, -1, 1)).toHaveLength(0)
    expect(planeBoxPolygon([0, 0, 0], 1, -1, 1)).toHaveLength(0)
    for (const p of planeBoxPolygon([-1, 3, 5], 5, -5, 5)) close(dot3([-1, 3, 5], p), 5, 1e-9)
  })
})
