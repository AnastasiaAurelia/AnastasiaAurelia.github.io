import { describe, expect, it } from 'vitest'
import { fr, fromDecimal, frText, rref } from '../uc04/fraction'
import { classify, compose, detNote, detText, F31_A, F32, F33, f34Gap, f34Solve, f35Line, f35Plane, frDecimal, frVec, gridSegments, I31_DEFAULT, I31_IDENTITY, I31_ROT90, applyM, detM, mulM, windowHalf, closestToOrigin } from '../uc04/math-ch03'
import { cross3, dot3, norm3 } from '../uc04/vec3'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)
const sys = (A: number[][], b: number[]) => classify(A, b)

describe('UC04 ch3 — exact fractions', () => {
  it('decimals become exact fractions: 0.1 = 1/10, 0.3 + 0.6 = 9/10 exactly', () => {
    expect(frText(fromDecimal(0.1))).toBe('1/10')
    expect(frText(fromDecimal(-2.5))).toBe('−5/2')
    expect(frText(fromDecimal(0))).toBe('0')
    expect(fr(3, 6)).toEqual({ n: 1n, d: 2n })
  })
  it('rref ranks', () => {
    expect(rref([[fr(1), fr(2)], [fr(2), fr(4)]].map((r) => r)).rank).toBe(1)
  })
})

describe('UC04 ch3 — f3-1 and i3-1 matrices acting on the unit square', () => {
  it('f3-1: A = [[3,1],[1,2]] sends i, j, (1,1) to (3,1), (1,2), (4,3); det 5; grid lines map to grid lines', () => {
    expect(applyM(F31_A, [1, 0])).toEqual([3, 1])
    expect(applyM(F31_A, [0, 1])).toEqual([1, 2])
    expect(applyM(F31_A, [1, 1])).toEqual([4, 3])
    expect(detM(F31_A)).toBe(5)
    const g = gridSegments(F31_A)
    expect(g).toHaveLength(8)
    expect(g[0]).toEqual([[0, 0], [1, 2]])
  })
  it('i3-1 defaults: AB = [[1,−2],[3,0]], BA = [[0,−3],[2,1]], dets 6, 1, 6, 6; A(Bi) = (1,3), B(Ai) = (0,2)', () => {
    const c = compose(I31_DEFAULT.A, I31_DEFAULT.B)
    expect(c.AB).toEqual([[1, -2], [3, 0]])
    expect(c.BA).toEqual([[0, -3], [2, 1]])
    expect([c.detA, c.detB, c.detAB, c.detBA]).toEqual([6, 1, 6, 6])
    expect(c.ABi).toEqual([1, 3])
    expect(c.BAi).toEqual([0, 2])
    expect(c.commute).toBe(false)
  })
  it('det(AB) = det A · det B and det(BA) the same, for several matrices', () => {
    const cases: [number[][], number[][]][] = [[[[1.5, -2], [0.3, 4]], [[-1, 0.5], [2, 2]]], [[[0.1, 0.2], [0.3, 0.4]], [[4, -4], [-4, 4]]]]
    for (const [A, B] of cases) {
      const c = compose(A as never, B as never)
      close(c.detAB, c.detA * c.detB, 1e-9)
      close(c.detBA, c.detA * c.detB, 1e-9)
    }
  })
  it('commuting pair: identity as B gives AB = BA; tolerance 0.005 on each entry', () => {
    const c = compose(I31_DEFAULT.A, I31_IDENTITY)
    expect(c.commute).toBe(true)
    expect(compose([[0, 1], [1, 0]], [[1.004, 0], [0, 1]]).commute).toBe(true)
    expect(compose([[0, 1], [1, 0]], [[1.006, 0], [0, 1]]).commute).toBe(false)
    expect(mulM(I31_ROT90, I31_ROT90).map((r) => r.map((v) => v + 0))).toEqual([[-1, 0], [0, -1]])
  })
  it('determinant notes: |det| < 0.005 flattened, negative flips, otherwise none', () => {
    expect(detNote(0)).toMatch(/flattened onto a line \(or a point\); area 0/)
    expect(detNote(0.004)).toMatch(/determinant 0/)
    expect(detNote(-0.004)).toMatch(/determinant 0/)
    expect(detNote(-0.5)).toBe('negative determinant: orientation reversed (flag flips)')
    expect(detNote(2)).toBeNull()
    const flat = compose([[1, 2], [2, 4]], I31_ROT90)
    expect(detNote(flat.detAB)).toMatch(/determinant 0/)
  })
  it('window: 6 by default; enlarges to the next multiple of 2 when an image corner leaves it', () => {
    expect(windowHalf([[5, -6], [0, 0]])).toBe(6)
    expect(windowHalf([[6.1, 0]])).toBe(8)
    expect(windowHalf([[0, -9]])).toBe(10)
    expect(windowHalf([[0, -10]])).toBe(10)
    const big = compose([[4, 4], [4, 4]], [[4, 4], [4, 4]])
    expect(windowHalf(big.points)).toBe(64) // the image of the corner (1, 1) is (64, 64)
  })
})

describe('UC04 ch3 — f3-2 and i3-2 systems of three planes', () => {
  it('default: det 7, ranks 3, solution (1, 2, 3), case 1', () => {
    const r = sys(F32.A, F32.b)
    expect(frText(r.det)).toBe('7')
    expect([r.rankA, r.rankAb, r.kind, r.caseId]).toEqual([3, 3, 'unique', '1'])
    expect(frVec(r.x!)).toBe('(1, 2, 3)')
    expect(detText(r.det)).toBe('det A = 7 [7]')
  })
  it('f3-2: N1 × N2 = (3, −1, −2) is the line direction, N3·(N1 × N2) = 7, the line passes through S at t = −3/2', () => {
    const d = cross3([1, 1, 1], [1, -1, 2])
    expect(d).toEqual([3, -1, -2])
    expect(dot3([2, 1, -1], d)).toBe(7)
    expect(F32.lineAt(-1.5)).toEqual([1, 2, 3])
    expect(F32.lineAt(-2.5)).toEqual([-2, 3, 5])
    expect(F32.lineAt(0)).toEqual([5.5, 0.5, 0])
    for (const t of [-2.5, -1, 0]) {
      const p = F32.lineAt(t)
      close(p[0] + p[1] + p[2], 6)
      close(p[0] - p[1] + 2 * p[2], 5)
    }
  })
  it('the catalogue of the chapter: every row classified as in the table', () => {
    const rows: [string, number[][], number[], string, string][] = [
      ['2a', [[1, 1, 1], [1, -1, 1], [2, 0, 2]], [3, 1, 4], 'line', '2a'],
      ['2b', [[1, 1, 1], [2, 2, 2], [1, -1, 0]], [3, 6, 0], 'line', '2b'],
      ['3a', [[1, 1, 1], [2, 2, 2], [-1, -1, -1]], [3, 6, -3], 'plane', '3a'],
      ['4a', [[1, 1, 1], [1, 1, 1], [1, 1, 1]], [1, 2, 3], 'none', '4a'],
      ['4b', [[1, 1, 1], [1, 1, 1], [1, -1, 0]], [1, 2, 0], 'none', '4b'],
      ['4c', [[1, 0, 0], [0, 1, 0], [1, 1, 0]], [0, 0, 1], 'none', '4c'],
      ['4d', [[1, 1, 1], [2, 2, 2], [1, 1, 1]], [1, 2, 5], 'none', '4d'],
    ]
    for (const [name, A, b, kind, id] of rows) {
      const r = sys(A, b)
      expect([name, r.kind, r.caseId, frText(r.det)]).toEqual([name, kind, id, '0'])
    }
  })
  it('2a: line (x, y, z) = point + t·direction with exact vectors; both satisfy the equations', () => {
    const r = sys([[1, 1, 1], [1, -1, 1], [2, 0, 2]], [3, 1, 4])
    expect(r.rankA).toBe(2)
    expect(r.rankAb).toBe(2)
    expect(frVec(r.dir!)).toBe('(2, 0, −2)') // N1 × N2 = (1,1,1)×(1,−1,1)
    const p = r.point!.map((v) => Number(v.n) / Number(v.d))
    close(p[0] + p[1] + p[2], 3)
    close(p[0] - p[1] + p[2], 1)
    close(2 * p[0] + 2 * p[2], 4)
  })
  it('3a: plane N·x = d from the first non-zero row', () => {
    const r = sys([[0, 0, 0], [2, 2, 2], [-1, -1, -1]], [0, 6, -3])
    expect(r.kind).toBe('plane')
    expect(frVec(r.N!)).toBe('(2, 2, 2)')
    expect(frText(r.d!)).toBe('6')
  })
  it('relation for none: b3 = b1 + b2 would be needed when row 3 = row 1 + row 2 and b3 is wrong', () => {
    const r = sys([[1, 1, 1], [1, -1, 2], [2, 0, 3]], [6, 5, 10])
    expect(r.kind).toBe('none')
    expect(r.relation).toBe('b3 = b1 + b2 would be needed')
    // consistent right-hand side: b3 = b1 + b2 → a line
    const ok = sys([[1, 1, 1], [1, -1, 2], [2, 0, 3]], [6, 5, 11])
    expect(ok.kind).toBe('line')
  })
  it('relation with coefficients: row 3 = 2·row 1 − row 2', () => {
    const r = sys([[1, 1, 1], [1, -1, 2], [1, 3, 0]], [6, 5, 0])
    expect(r.relation).toBe('b3 = 2·b1 − b2 would be needed')
  })
  it('relation for parallel rows (rank 1): b2 = 2·b1', () => {
    const r = sys([[1, 1, 1], [2, 2, 2], [3, 3, 3]], [1, 3, 3])
    expect(r.kind).toBe('none')
    expect(r.relation).toBe('b2 = 2·b1 would be needed')
  })
  it('exact arithmetic: a determinant that floating point would call non-zero is zero', () => {
    // row 3 = row 1 + row 2 with decimal entries (0.1 + 0.2 ≠ 0.3 in floating point)
    const r = sys([[0.1, 0.7, 1], [0.2, 0.1, 2], [0.3, 0.8, 3]], [1, 2, 3])
    expect(frText(r.det)).toBe('0')
    expect(r.rankA).toBe(2)
    expect(detText(r.det)).toBe('det = 0: A is not invertible')
  })
  it('zero rows: worded notes; ignored when b_i = 0 (classification uses the others)', () => {
    const r = sys([[1, 1, 1], [1, -1, 2], [0, 0, 0]], [6, 5, 0])
    expect(r.notes).toContain('equation 3 has no unknowns: 0 = b3')
    expect(r.notes.join(' ')).toMatch(/equation 3 imposes no condition and is ignored; classification uses the other two equations/)
    expect(r.kind).toBe('line')
    const bad = sys([[1, 1, 1], [1, -1, 2], [0, 0, 0]], [6, 5, 1])
    expect(bad.kind).toBe('none')
    expect(bad.caseId).toBe('')
    expect(bad.notes.join(' ')).toMatch(/no solution/)
    expect(bad.relation).toBe('b3 = 0 would be needed')
  })
  it('all three rows zero: plane undefined; all of space iff b = 0', () => {
    const z = sys([[0, 0, 0], [0, 0, 0], [0, 0, 0]], [0, 0, 0])
    expect(z.kind).toBe('all-space')
    expect(z.headline).toMatch(/plane undefined; solution set is all of space if b = 0, otherwise empty/)
    expect(sys([[0, 0, 0], [0, 0, 0], [0, 0, 0]], [0, 1, 0]).kind).toBe('empty')
  })
  it('det text shows the exact fraction only when the denominator is ≤ 100', () => {
    const r = sys([[0.5, 0, 0], [0, 1, 0], [0, 0, 1]], [1, 1, 1])
    expect(detText(r.det)).toBe('det A = 0.5 [1/2]')
    expect(frDecimal(r.x![0])).toBe('2')
    const big = sys([[0.01, 0, 0], [0, 0.01, 0], [0, 0, 0.01]], [1, 1, 1])
    expect(detText(big.det)).toBe('det A = 0')
  })
  it('closest point of a plane to the origin', () => {
    expect(closestToOrigin([0, 0, 2], 6)).toEqual([0, 0, 3])
    expect(closestToOrigin([0, 0, 0], 6)).toBeNull()
  })
})

describe('UC04 ch3 — f3-3 end-on catalogue', () => {
  it('has the seven panels, matching solution wording, and 2a lines meeting at (1, 2)', () => {
    expect(F33.map((p) => p.id)).toEqual(['2a', '2b', '3a', '4a', '4b', '4c', '4d'])
    expect(F33.map((p) => p.solutions)).toEqual(['line of solutions', 'line', 'plane', 'none', 'none', 'none', 'none'])
    const [p2a] = F33
    // y + s = 3, s − y = 1, s = 2 at (y, s) = (1, 2)
    expect(1 + 2).toBe(3)
    expect(2 - 1).toBe(1)
    expect(p2a.point).toEqual([1, 2])
    for (const l of p2a.lines) {
      // the point lies on the line p + t d (cross product of (point − p) and d vanishes)
      const v: [number, number] = [1 - l.p[0], 2 - l.p[1]]
      expect(v[0] * l.d[1] - v[1] * l.d[0]).toBe(0)
    }
    expect(F33[2].lines[0].mult).toBe(3)
    expect(F33[1].lines[0].mult).toBe(2)
    expect(F33[6].lines.map((l) => l.mult)).toEqual([2, 1])
  })
})

describe('UC04 ch3 — f3-4 sensitivity', () => {
  it('a data change of 1e−4 moves the solution from (1, 1) to (0, 2): distance √2', () => {
    const a = f34Solve(0.0001)
    const b = f34Solve(0.0002)
    close(a[0], 1, 1e-9)
    close(a[1], 1, 1e-9)
    close(b[0], 0, 1e-9)
    close(b[1], 2, 1e-9)
    close(Math.hypot(a[0] - b[0], a[1] - b[1]), Math.SQRT2, 1e-9)
  })
  it('magnified gaps: L2a crosses 0 at x = 1, L2b at x = 0, with slope 1/1.0001', () => {
    close(f34Gap(1, 2.0001), 0, 1e-6)
    close(f34Gap(0, 2.0002), 0, 1e-6)
    close(f34Gap(2, 2.0001), 1 / 1.0001, 1e-6)
    close(f34Gap(3, 2.0002), 3 / 1.0001, 1e-6)
  })
})

describe('UC04 ch3 — f3-5 distances', () => {
  it('plane: |N| = 3, PQ·N = −6, foot (2/3, 1/3, 7/3), distance 2', () => {
    const p = f35Plane()
    expect(p.dotPQN).toBe(-6)
    expect(p.normN).toBe(3)
    close(p.R[0], 2 / 3)
    close(p.R[1], 1 / 3)
    close(p.R[2], 7 / 3)
    close(p.dist, 2)
    expect(p.PQ).toEqual([-2, 1, 0])
  })
  it('line: QP × v = (5, −10, 0), length 5√5, |v| = 3, foot (25/9, 8/9, 34/9), distance 5√5/3 ≈ 3.727', () => {
    const l = f35Line()
    expect(l.QP).toEqual([4, 2, -1])
    expect(l.cross).toEqual([5, -10, 0])
    close(l.crossNorm, 5 * Math.sqrt(5))
    expect(l.normV).toBe(3)
    close(l.foot[0], 25 / 9)
    close(l.foot[1], 8 / 9)
    close(l.foot[2], 34 / 9)
    close(l.dist, (5 * Math.sqrt(5)) / 3)
    close(l.dist, 3.727, 1e-3)
    close(norm3([5 - 25 / 9, 2 - 8 / 9, 1 - 34 / 9]), l.dist)
  })
})
