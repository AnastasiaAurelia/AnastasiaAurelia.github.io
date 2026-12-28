import { describe, expect, it } from 'vitest'
import { detN, mul2, rankOf, svd2, type M2 } from '../uc01/linalg'
import {
  A151,
  blockCounts,
  figure151,
  fourthRootsOfEps,
  I151_DEFAULT_M,
  I151_PRESETS,
  I152_PRESETS,
  J153,
  jordanMatrix,
  jordanPerturbed,
  K153,
  matrixInfo,
  M151,
  parabolaD,
  parseBlocks,
  POINTS_152,
  rankPower,
  rankSequence,
  similarity,
  verdict152,
} from '../uc01/math-ch15'

const close = (a: number[], b: number[], d = 3) => {
  expect(a).toHaveLength(b.length)
  a.forEach((v, i) => expect(v).toBeCloseTo(b[i], d))
}
const sim = (id: string, M: M2 = I151_DEFAULT_M) => similarity(I151_PRESETS.find((p) => p.id === id)!.A, M)

describe('UC01 ch15 — f15-1 one map in two bases', () => {
  it('B = M⁻¹AM = [[1, −4], [1, 6]] and the coordinates (1, 1) ↦ (−3, 7)', () => {
    const r = figure151()
    expect(r.Minv).toEqual([[1, -2], [0, 1]])
    close(r.B.flat(), [1, -4, 1, 6], 12)
    close(r.Ax, [11, 7], 12)
    close(r.xCoords, [1, 1], 12)
    close(r.AxCoords, [-3, 7], 12)
    close(r.By, [-3, 7], 12)
    // M(−3, 7) = (11, 7)
    close([M151[0][0] * -3 + M151[0][1] * 7, M151[1][0] * -3 + M151[1][1] * 7], [11, 7], 12)
    expect(A151).toEqual([[3, 2], [1, 4]])
  })
})

describe('UC01 ch15 — f15-2 trace–determinant plane', () => {
  it('parabola passes through the stated points', () => {
    for (const [T, D] of [[0, 0], [4, 4], [7, 12.25], [10, 25], [12, 36]]) expect(parabolaD(T)).toBe(D)
  })
  it('marked points: discriminants and eigenvalues of the representatives', () => {
    const disc = (p: (typeof POINTS_152)[number]) => p.T * p.T - 4 * p.D
    const byId = Object.fromEntries(POINTS_152.map((p) => [p.id, p]))
    expect(disc(byId.P1)).toBe(9)
    expect(disc(byId.P2)).toBe(0)
    expect(disc(byId.P3)).toBe(-4)
    expect(disc(byId.P4)).toBe(16)
    for (const p of POINTS_152) {
      for (const m of p.reps) {
        const info = matrixInfo(m as M2)
        expect(info.T).toBeCloseTo(p.T, 12)
        expect(info.D).toBeCloseTo(p.D, 12)
      }
    }
    close(matrixInfo([[3, 2], [1, 4]]).eig.values, [5, 2], 12)
    expect(matrixInfo([[1, -2], [1, 3]]).eig.re).toBe(2)
    expect(matrixInfo([[1, -2], [1, 3]]).eig.im).toBe(1)
    close(matrixInfo([[3, 6], [0, -1]]).eig.values, [3, -1], 12)
  })
  it('the P2 family: 5I alone, J2(5) and its similar matrices have one eigenvector', () => {
    expect(matrixInfo([[5, 0], [0, 5]]).independent).toBe(2)
    expect(matrixInfo([[5, 1], [0, 5]]).independent).toBe(1)
    expect(matrixInfo([[6, 1], [-1, 4]]).independent).toBe(1)
    expect(matrixInfo([[5, 100], [0, 5]]).independent).toBe(1)
  })
})

describe('UC01 ch15 — i15-1 similarity explorer', () => {
  it('default: det M = 1, B = [[1, −4], [1, 6]], same trace/det/eigenvalues, directions', () => {
    const s = sim('default')
    expect(s.detM).toBe(1)
    close(s.B!.flat(), [1, -4, 1, 6], 12)
    expect([s.infoA.T, s.infoB!.T, s.infoA.D, s.infoB!.D]).toEqual([7, 7, 10, 10])
    close(s.infoA.eig.values, [5, 2], 12)
    close(s.infoB!.eig.values, [5, 2], 12)
    expect([s.infoA.independent, s.infoB!.independent]).toEqual([2, 2])
    close(s.infoA.lines.map((l) => l.deg), [45, 153.43], 2)
    close(s.infoB!.lines.map((l) => l.deg), [135, 165.96], 2)
    expect(s.consistent).toBe(true)
  })
  it('5I is unchanged for every M; J = [[5, 1], [0, 5]] is fixed by the default M', () => {
    for (const M of [[[1, 2], [0, 1]], [[2, 1], [1, 1]], [[-1, 3], [4, 5]]] as M2[]) {
      expect(sim('5i', M).B).toEqual([[5, 0], [0, 5]])
    }
    expect(sim('5i').infoA.scalar).toBe(true)
    expect(sim('5i').infoA.lines).toHaveLength(0)
    expect(sim('j').B).toEqual([[5, 1], [0, 5]])
    const moved = sim('j', [[1, 0], [1, 1]])
    expect(moved.B).not.toEqual([[5, 1], [0, 5]])
    expect(moved.infoB!.eig.kind).toBe('repeated')
    expect(moved.infoB!.independent).toBe(1)
  })
  it('[[6, 1], [−1, 4]] gives B = [[8, 9], [−1, 2]], trace 10, determinant 25, one eigenvector', () => {
    const s = sim('rep')
    close(s.B!.flat(), [8, 9, -1, 2], 12)
    expect([s.infoB!.T, s.infoB!.D]).toEqual([10, 25])
    expect(s.infoB!.eig.kind).toBe('repeated')
    expect(s.infoB!.eig.values).toEqual([5, 5])
    expect([s.infoA.independent, s.infoB!.independent]).toEqual([1, 1])
    expect(s.consistent).toBe(true)
  })
  it('complex preset: eigenvalues 2 ± i, no real lines', () => {
    const s = sim('cx')
    expect(s.infoA.eig.kind).toBe('complex')
    expect(s.infoA.eig.re).toBe(2)
    expect(s.infoA.eig.im).toBe(1)
    expect(s.infoA.lines).toHaveLength(0)
    expect(s.infoB!.eig.kind).toBe('complex')
  })
  it('singular M: no B, A readouts kept', () => {
    const s = sim('default', [[1, 2], [2, 4]])
    expect(s.singular).toBe(true)
    expect(s.B).toBeNull()
    expect(s.infoB).toBeNull()
    expect(s.infoA.T).toBe(7)
    const tiny = sim('default', [[1, 1], [1, 1 + 1e-12]])
    expect(tiny.singular).toBe(true)
  })
  it('random-ish invertible M: trace, determinant and eigenvalues are invariant', () => {
    const Ms: M2[] = [[[2, 1], [1, 1]], [[-1, 3], [4, 5]], [[0.5, -2], [3, 0.5]], [[5, 5], [-5, 0.5]]]
    for (const p of I151_PRESETS) {
      for (const M of Ms) {
        const s = similarity(p.A, M)
        expect(s.infoB!.T).toBeCloseTo(s.infoA.T, 9)
        expect(s.infoB!.D).toBeCloseTo(s.infoA.D, 9)
        expect(s.infoB!.eig.kind).toBe(s.infoA.eig.kind)
        expect(s.infoB!.independent).toBe(s.infoA.independent)
        expect(s.consistent).toBe(true)
        for (const v of s.B!.flat()) expect(Number.isFinite(v)).toBe(true)
      }
    }
  })
  it('SVD helper: axes of the image ellipse', () => {
    const s = svd2([[4, 1], [2, 3]])
    close(s.sigma, [5.117, 1.954])
    expect(mul2([[1, 0], [0, 1]], [[2, 3], [4, 5]])).toEqual([[2, 3], [4, 5]])
  })
})

describe('UC01 ch15 — f15-3 and i15-2 Jordan blocks', () => {
  const nilpotentPowerRank = (J: number[][], m: number) => {
    let P: number[][] = J.map((_, i) => J.map((__, j) => (i === j ? 1 : 0)))
    for (let k = 0; k < m; k++) P = P.map((row, i) => row.map((_, j) => row.reduce((s, __, t) => s + J[i][t] * P[t][j], 0)))
    return rankOf(P)
  }
  it('K and J: rank tables and block counts of the figure', () => {
    expect(rankSequence([3, 1], 4)).toEqual([4, 2, 1, 0, 0])
    expect(rankSequence([2, 2], 4)).toEqual([4, 2, 0, 0, 0])
    expect(blockCounts([3, 1], 4)).toEqual([2, 1, 1, 0])
    expect(blockCounts([2, 2], 4)).toEqual([2, 2, 0, 0])
    for (let m = 0; m <= 4; m++) {
      expect(nilpotentPowerRank(K153, m)).toBe(rankPower([3, 1], m))
      expect(nilpotentPowerRank(J153, m)).toBe(rankPower([2, 2], m))
    }
    expect(K153).toEqual([[0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 0], [0, 0, 0, 0]])
    expect(J153).toEqual([[0, 1, 0, 0], [0, 0, 0, 0], [0, 0, 0, 1], [0, 0, 0, 0]])
    expect(detN(K153)).toBe(0)
  })
  it('formula ranks equal numeric ranks of (J − λI)^m for all presets', () => {
    for (const p of I152_PRESETS) {
      for (const text of [p.b1, p.b2]) {
        const sizes = text.split(',').map(Number)
        const N = jordanMatrix(sizes, 0)
        for (let m = 0; m <= p.n; m++) expect(nilpotentPowerRank(N, m)).toBe(rankPower(sizes, m))
      }
    }
  })
  it('default verdict: 3+1 vs 2+2, not similar, first difference at m = 2 (1 versus 0)', () => {
    const v = verdict152([3, 1], [2, 2], 4)
    expect(v.similar).toBe(false)
    expect([v.eig1, v.eig2]).toEqual([2, 2])
    expect(v.r1).toEqual([4, 2, 1, 0, 0])
    expect(v.r2).toEqual([4, 2, 0, 0, 0])
    expect(v.firstDiff).toEqual({ m: 2, a: 1, b: 0 })
    expect(v.diffColumns).toEqual([2])
  })
  it('presets: 3+3 vs 4+1+1; 4+1+1 vs 3+2+1; identical lists', () => {
    const b = verdict152([3, 3], [4, 1, 1], 6)
    expect(b.r1).toEqual([6, 4, 2, 0, 0, 0, 0])
    expect(b.r2).toEqual([6, 3, 2, 1, 0, 0, 0])
    expect([b.eig1, b.eig2]).toEqual([2, 3])
    expect(b.firstDiff).toEqual({ m: 1, a: 4, b: 3 })
    const c = verdict152([4, 1, 1], [3, 2, 1], 6)
    expect(c.r1.slice(0, 5)).toEqual([6, 3, 2, 1, 0])
    expect(c.r2.slice(0, 5)).toEqual([6, 3, 1, 0, 0])
    expect([c.eig1, c.eig2]).toEqual([3, 3])
    expect(c.similar).toBe(false)
    const d = verdict152([2, 1], [1, 2], 3)
    expect(d.similar).toBe(true)
    expect(d.firstDiff).toBeNull()
    expect(verdict152([2, 1], [2, 1], 3).similar).toBe(true)
  })
  it('similar exactly when the rank sequences agree (all partitions of n ≤ 6)', () => {
    const parts = (n: number, max = n): number[][] => (n === 0 ? [[]] : Array.from({ length: Math.min(n, max) }, (_, i) => i + 1).flatMap((k) => parts(n - k, k).map((r) => [k, ...r])))
    for (let n = 1; n <= 6; n++) {
      const all = parts(n)
      for (const a of all) for (const b of all) expect(verdict152(a, b, n).similar).toBe(verdict152(a, b, n).diffColumns.length === 0)
    }
  })
  it('two different lists with the same number of blocks first occur at n = 4 (3+1 vs 2+2)', () => {
    const parts = (n: number, max = n): number[][] => (n === 0 ? [[]] : Array.from({ length: Math.min(n, max) }, (_, i) => i + 1).flatMap((k) => parts(n - k, k).map((r) => [k, ...r])))
    const found = (n: number) => parts(n).some((a) => parts(n).some((b) => a.join() !== b.join() && a.length === b.length))
    expect([1, 2, 3, 4].map(found)).toEqual([false, false, false, true])
  })
  it('block-list parsing', () => {
    expect(parseBlocks('3,1')).toEqual({ ok: true, sizes: [3, 1] })
    expect(parseBlocks(' 2 , 2 ')).toEqual({ ok: true, sizes: [2, 2] })
    for (const bad of ['', '0,1', '-1,2', '2.5,1', 'a', '1,,2', '3,']) expect(parseBlocks(bad).ok).toBe(false)
  })
})

describe('UC01 ch15 — f15-4 fragile Jordan form', () => {
  it('eigenvalues of X_ε are the fourth roots of ε', () => {
    close(fourthRootsOfEps(1e-8).flat(), [0.01, 0, 0, 0.01, -0.01, 0, 0, -0.01], 12)
    close(fourthRootsOfEps(1e-4).flat(), [0.1, 0, 0, 0.1, -0.1, 0, 0, -0.1], 12)
  })
  it('det(λI − X_ε) = λ⁴ − ε at sample points, so each root is an eigenvalue', () => {
    for (const eps of [1e-8, 1e-4]) {
      const X = jordanPerturbed(eps)
      for (const lam of [0.3, -0.7, 1.1, 2]) {
        const M = X.map((row, i) => row.map((v, j) => (i === j ? lam : 0) - v))
        expect(detN(M)).toBeCloseTo(lam ** 4 - eps, 12)
      }
      const r = eps ** 0.25
      const M = X.map((row, i) => row.map((v, j) => (i === j ? r : 0) - v))
      expect(Math.abs(detN(M))).toBeLessThan(1e-12)
    }
  })
})
