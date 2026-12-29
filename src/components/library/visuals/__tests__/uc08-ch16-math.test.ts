import { describe, expect, it } from 'vitest'
import {
  BB_DEFAULT,
  COVER_NODES,
  COVER_TABLE,
  F163_LPS,
  F163_RUN,
  F_STAR,
  K_SAFE,
  bbAt,
  bbFacts,
  bbInit,
  bbRun,
  bbStep,
  coverBruteForce,
  coverRelax,
  mainYRange,
  makeLeaf,
  mergeIntervals,
  wiggly,
  type BBParams,
} from '../uc08/math-ch16'

const d = (v: number, n = 4) => Number(v.toFixed(n))
const run = (p: BBParams) => bbRun(bbInit(p), p)

describe('UC08 ch16: the wiggly curve and its Lipschitz tents', () => {
  it('global minimum (5.1457, −1.8996)', () => {
    expect(d(F_STAR.x)).toBe(5.1457)
    expect(d(F_STAR.f)).toBe(-1.8996)
  })
  it('tent values quoted in f16-1', () => {
    const rows: [number, number, number, number][] = [
      [2.7, 3.9, -1.1577, -3.7577],
      [3.9, 5.1, -0.3272, -2.9272],
      [5.1, 6.3, -0.4008, -3.0008],
      [6.3, 7.5, -0.2678, -2.8678],
      [3.3, 3.9, -0.9791, -2.2791],
      [4.8, 5.1, -1.6837, -2.3337],
      [5.1, 5.25, -1.8945, -2.2195],
      [5.25, 5.4, -1.7092, -2.0342],
    ]
    for (const [a, b, ub, lb] of rows) {
      const l = makeLeaf(a, b, K_SAFE)
      expect(d(l.ub)).toBe(ub)
      expect(d(l.lb)).toBe(lb)
    }
    expect(d(wiggly(5.1))).toBe(-1.8872)
  })
})

describe('UC08 ch16 i16-1: branch and bound run', () => {
  it('iteration table of the default run (eps = 0.5)', () => {
    const tab: Record<number, [number, number, number, number, number]> = {
      1: [-12.2872, -1.8872, 10.4, 1, 0],
      4: [-3.7577, -1.8872, 1.871, 4, 0],
      5: [-3.0008, -1.8872, 1.114, 4, 0.6],
      8: [-2.8238, -1.8872, 0.937, 3, 3.0],
      11: [-2.3337, -1.8945, 0.439, 4, 3.6],
    }
    for (const [k, [L, U, gap, nl, pr]] of Object.entries(tab)) {
      const s = bbAt(BB_DEFAULT, Number(k))
      expect(d(s.L)).toBe(L)
      expect(d(s.U)).toBe(U)
      expect(d(s.U - s.L, 3)).toBe(gap)
      expect(s.leaves.length).toBe(nl)
      expect(s.prunedLen).toBeCloseTo(pr, 9)
    }
    const end = run(BB_DEFAULT)
    expect(end.k).toBe(11)
    expect(end.status).toBe('converged')
    expect(mergeIntervals(end.pruned)).toEqual([[2.7, 3.3], [3.9, 4.8], [5.4, 7.5]].map(([a, b]) => [expect.closeTo(a, 9), expect.closeTo(b, 9)]))
    expect(bbFacts(end, BB_DEFAULT).containsTruth).toBe(true)
  })
  it('iterations and leaves grow as eps shrinks: 11/4, 19/8, 45/24, 139/84', () => {
    const exp: [number, number, number][] = [[0.5, 11, 4], [0.1, 19, 8], [0.01, 45, 24], [0.001, 139, 84]]
    for (const [eps, k, leaves] of exp) {
      const s = run({ ...BB_DEFAULT, eps })
      expect(s.k).toBe(k)
      expect(s.leaves.length).toBe(leaves)
    }
  })
  it('unpruned + pruned leaves = k while pruning is on', () => {
    for (let k = 2; k <= 11; k++) {
      const s = bbAt(BB_DEFAULT, k)
      expect(s.leaves.length + s.pruned.length).toBe(k)
    }
  })
  it('bounds are monotone along the run', () => {
    const s = run({ ...BB_DEFAULT, eps: 0.01 })
    for (let i = 1; i < s.hist.length; i++) {
      expect(s.hist[i][1]).toBeGreaterThanOrEqual(s.hist[i - 1][1] - 1e-12)
      expect(s.hist[i][2]).toBeLessThanOrEqual(s.hist[i - 1][2] + 1e-12)
    }
  })
  it('a wrong Lipschitz constant gives a wrong certificate: K = 2 stops at k = 4, K = 1 at k = 2', () => {
    const p2: BBParams = { ...BB_DEFAULT, K: 2, eps: 0.05 }
    const s2 = run(p2)
    expect(s2.k).toBe(4)
    expect(s2.status).toBe('allPruned')
    expect(d(s2.L)).toBe(-1.8872)
    expect(d(s2.U)).toBe(-1.8872)
    expect(bbFacts(s2, p2)).toMatchObject({ containsTruth: false, wrong: true, kBelowSafe: true })
    const p1: BBParams = { ...BB_DEFAULT, K: 1, eps: 0.05 }
    expect(run(p1).k).toBe(2)
    const ok = run({ ...BB_DEFAULT, eps: 0.05 })
    expect(ok.k).toBe(23)
    expect(bbFacts(ok, BB_DEFAULT).wrong).toBe(false)
  })
  it('widest-interval rule and pruning off still terminate and bracket the minimum for the safe K', () => {
    const w = run({ ...BB_DEFAULT, rule: 'width', eps: 0.05 })
    expect(w.status).toBe('converged')
    expect(w.L).toBeLessThanOrEqual(F_STAR.f + 1e-9)
    const np = run({ ...BB_DEFAULT, prune: false, eps: 0.05 })
    expect(np.pruned.length).toBe(0)
    expect(np.leaves.length).toBe(np.k)
    expect(np.L).toBeLessThanOrEqual(F_STAR.f + 1e-9)
  })
  it('the 5000-iteration limit is reported, never NaN', () => {
    const p: BBParams = { ...BB_DEFAULT, prune: false, rule: 'width', eps: 0.001, K: 8 }
    const s = run(p)
    expect(s.status).toBe('limit')
    expect(s.k).toBe(5000)
    expect(Number.isFinite(s.U - s.L)).toBe(true)
  })
  it('bbStep is immutable and does nothing once finished', () => {
    const s0 = bbInit(BB_DEFAULT)
    const s1 = bbStep(s0, BB_DEFAULT)
    expect(s0.k).toBe(1)
    expect(s1.k).toBe(2)
    const end = run(BB_DEFAULT)
    expect(bbStep(end, BB_DEFAULT)).toBe(end)
  })
  it('main plot y-range extends downward for a large K', () => {
    expect(mainYRange(13 / 3)[0]).toBe(-14)
    expect(mainYRange(8)[0]).toBeLessThan(-14)
  })
})

describe('UC08 ch16 f16-2: three-supplier coverage tree', () => {
  it('node relaxations match the chapter (values and fractional solutions)', () => {
    const val: Record<string, number> = { root: 8.5, A: 26 / 3, B: 8.6, C: 9, D: 11, A0: 10, E: 8.8, E0: 12, E1: 10 }
    for (const n of COVER_NODES) expect(coverRelax(n.fixed).value).toBeCloseTo(val[n.id], 9)
    expect(coverRelax({}).z).toEqual([0, 0.5, 1])
    expect(coverRelax({ 1: 0 }).z[0]).toBeCloseTo(2 / 3, 12)
    expect(coverRelax({ 1: 1 }).z[2]).toBeCloseTo(0.6, 12)
    expect(coverRelax({ 1: 0, 0: 1 }).z[2]).toBeCloseTo(0.8, 12)
    expect(coverRelax({ 1: 0, 0: 0 }).x).toBe(2)
    expect(coverRelax({ 1: 0, 0: 1, 2: 0 }).x).toBe(4)
  })
  it('global bounds after each split and brute force', () => {
    expect(COVER_TABLE.map((r) => d(r.L, 3))).toEqual([8.5, 8.6, 8.667, 8.8, 9])
    expect(COVER_TABLE.map((r) => r.U)).toEqual([10, 10, 9, 9, 9])
    for (let i = 1; i < COVER_TABLE.length; i++) {
      expect(COVER_TABLE[i].L).toBeGreaterThanOrEqual(COVER_TABLE[i - 1].L)
      expect(COVER_TABLE[i].U).toBeLessThanOrEqual(COVER_TABLE[i - 1].U)
    }
    expect(coverBruteForce()).toEqual({ best: 9, z: [1, 1, 0] })
    expect(COVER_NODES.length).toBe(9)
  })
  it('pruned nodes are exactly those whose bound exceeds the optimum 9', () => {
    for (const n of COVER_NODES) {
      const v = coverRelax(n.fixed).value
      expect(!!n.pruned).toBe(v > 9 + 1e-9 && !['root', 'A', 'B', 'E'].includes(n.id))
    }
  })
})

describe('UC08 ch16 f16-3: recorded minimum-cardinality run', () => {
  const H = Object.fromEntries(F163_RUN.map((r) => [r[0], r]))
  it('key values from the specification', () => {
    expect(F163_RUN.length).toBe(32)
    expect([H[1][1], H[1][2]]).toEqual([8, 14])
    expect(H[2][1]).toBe(9)
    expect(H[6][1]).toBe(10)
    expect(H[12][1]).toBe(11)
    expect(H[12][2]).toBe(14)
    expect(H[13][2]).toBe(13)
    expect(H[27][1]).toBe(12)
    expect([H[32][1], H[32][2]]).toEqual([12, 12])
    expect([H[2][4], H[3][4], H[13][4], H[27][4], H[31][4], H[32][4]]).toEqual([1, 0.75, 0.3125, 0.13671875, 0.08984375, 0])
    expect([1, 2, 6, 12, 13, 26, 31, 32].map((k) => H[k][3])).toEqual([1, 2, 4, 6, 7, 10, 9, 0])
    expect(F163_LPS).toBe(95)
  })
  it('bounds are monotone and the fraction never increases', () => {
    for (let i = 1; i < F163_RUN.length; i++) {
      expect(F163_RUN[i][1]).toBeGreaterThanOrEqual(F163_RUN[i - 1][1])
      expect(F163_RUN[i][2]).toBeLessThanOrEqual(F163_RUN[i - 1][2])
      expect(F163_RUN[i][4]).toBeLessThanOrEqual(F163_RUN[i - 1][4])
    }
  })
})
