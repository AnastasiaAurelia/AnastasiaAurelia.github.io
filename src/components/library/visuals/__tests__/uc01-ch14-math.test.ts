import { describe, expect, it } from 'vitest'
import {
  analyze141,
  bitReversal,
  butterfly,
  cabs,
  count142,
  eighthRoots,
  entryText,
  factors142,
  fftCount,
  fftCountByRecurrence,
  fmtComplex,
  fourier,
  groupDec1,
  groupInt,
  I141_PRESETS,
  matmul,
  nonzeroCount,
  parseComponent,
  permutationMatrix,
  rootOfUnity,
  selfTWarning,
  squareTarget,
  type C,
} from '../uc01/math-ch14'

const close = (a: number[], b: number[], d = 3) => {
  expect(a).toHaveLength(b.length)
  a.forEach((v, i) => expect(v).toBeCloseTo(b[i], d))
}
const maxDiff = (a: C[][], b: C[][]) => Math.max(...a.flatMap((row, i) => row.map((z, j) => Math.hypot(z[0] - b[i][j][0], z[1] - b[i][j][1]))))

describe('UC01 ch14 — f14-1 roots of unity', () => {
  it('positions and angles of the eight eighth roots', () => {
    const r = eighthRoots()
    close(r[1].w, [Math.SQRT1_2, Math.SQRT1_2], 12)
    close(r[2].w, [0, 1], 12)
    close(r[3].w, [-Math.SQRT1_2, Math.SQRT1_2], 12)
    close(r[4].w, [-1, 0], 12)
    close(r[5].w, [-Math.SQRT1_2, -Math.SQRT1_2], 12)
    close(r[6].w, [0, -1], 12)
    close(r[7].w, [Math.SQRT1_2, -Math.SQRT1_2], 12)
    expect(r.map((x) => x.deg)).toEqual([0, 45, 90, 135, 180, 225, 270, 315])
  })
  it('W⁸ = 1, the eight vectors sum to zero, and squaring doubles the angle (two to one)', () => {
    const r = eighthRoots()
    expect(r.reduce((s, x) => s + x.w[0], 0)).toBeCloseTo(0, 12)
    expect(r.reduce((s, x) => s + x.w[1], 0)).toBeCloseTo(0, 12)
    expect(r.map((x) => x.squareDeg)).toEqual([0, 90, 180, 270, 0, 90, 180, 270])
    r.forEach((x) => {
      const target = rootOfUnity(4, squareTarget(x.k))
      close(x.square, target, 12)
    })
    expect(r.map((x) => squareTarget(x.k))).toEqual([0, 1, 2, 3, 0, 1, 2, 3])
    // W^8 = 1
    close([...Array(8)].reduce<C>((p) => [p[0] * r[1].w[0] - p[1] * r[1].w[1], p[0] * r[1].w[1] + p[1] * r[1].w[0]], [1, 0]), [1, 0], 12)
  })
})

describe('UC01 ch14 — f14-2 F8 = S8 S4 S2 P', () => {
  const [F, S8, S4, S2, P] = factors142()
  it('product equals F8 to machine precision', () => {
    const prod = matmul(matmul(matmul(S8.m, S4.m), S2.m), P.m)
    expect(maxDiff(prod, F.m)).toBeLessThan(1e-12)
  })
  it('nonzero counts: 64, 16, 16, 16 and one per row for P', () => {
    expect([F, S8, S4, S2, P].map((f) => nonzeroCount(f.m))).toEqual([64, 16, 16, 16, 8])
  })
  it('bit reversal order and permutation cells', () => {
    expect(bitReversal(8)).toEqual([0, 4, 2, 6, 1, 5, 3, 7])
    const cells = P.m.flatMap((row, i) => row.flatMap((z, j) => (cabs(z) > 0.5 ? [[i, j]] : [])))
    expect(cells).toEqual([[0, 0], [1, 4], [2, 2], [3, 6], [4, 1], [5, 5], [6, 3], [7, 7]])
    expect(maxDiff(permutationMatrix([0, 4, 2, 6, 1, 5, 3, 7]), P.m)).toBe(0)
  })
  it('S8 entries: 1 at (j, j) and W^j at (j, j+4); −W^j at (j+4, j+4)', () => {
    for (let j = 0; j < 4; j++) {
      close(S8.m[j][j], [1, 0], 12)
      close(S8.m[j][j + 4], rootOfUnity(8, j), 12)
      close(S8.m[j + 4][j], [1, 0], 12)
      close(S8.m[j + 4][j + 4], [-rootOfUnity(8, j)[0], -rootOfUnity(8, j)[1]], 12)
    }
    close(S8.m[1][5], [Math.SQRT1_2, Math.SQRT1_2], 12)
    close(S8.m[2][6], [0, 1], 12)
    close(S8.m[3][7], [-Math.SQRT1_2, Math.SQRT1_2], 12)
  })
  it('S4 uses D2 = diag(1, i) in two blocks; S2 is four copies of F2', () => {
    close(S4.m[1][3], [0, 1], 12)
    close(S4.m[3][3], [0, -1], 12)
    close(S4.m[5][7], [0, 1], 12)
    expect(S4.m[0][4]).toEqual([0, 0])
    close(S2.m[1][1], [-1, 0], 12)
    expect(S2.m[1][2]).toEqual([0, 0])
    expect(maxDiff(butterfly(2, 2), fourier(2))).toBeLessThan(1e-12)
  })
  it('multiplication count: 4 + 2×2 + 4×1 = 12 = (8/2) log2 8, against 64', () => {
    expect(S8.mults + S4.mults + S2.mults).toBe(12)
    expect(fftCount(8)).toBe(12)
    expect(8 * 8).toBe(64)
  })
  it('entry labels', () => {
    expect(entryText([1, 0])).toBe('1')
    expect(entryText([-1, 0])).toBe('−1')
    expect(entryText(rootOfUnity(8, 3))).toBe('W³')
    const minusW3: C = [-rootOfUnity(8, 3)[0], -rootOfUnity(8, 3)[1]]
    expect(entryText(minusW3)).toBe('W⁷') // plain mode: −W³ = W⁷
    expect(entryText(minusW3, true)).toBe('−W³')
    expect(entryText(rootOfUnity(8, 2), true)).toBe('W²')
    expect(entryText([0, 0])).toBeNull()
  })
})

describe('UC01 ch14 — i14-1 conjugate or not', () => {
  const pre = (id: string) => {
    const p = I141_PRESETS.find((q) => q.id === id)!
    return analyze141(p.y.slice(0, p.n), p.x.slice(0, p.n))
  }
  it('default (1, i) and (1, −i): yHx = 0, yTx = 2, norms 2, yTy = 0', () => {
    const r = pre('default')
    close(r.yHx, [0, 0], 12)
    close(r.xHy, [0, 0], 12)
    close(r.yTx, [2, 0], 12)
    expect([r.yy, r.xx]).toEqual([2, 2])
    close(r.yTy, [0, 0], 12)
    expect(r.orthogonal).toBe(true)
    expect(selfTWarning(r.yTy)).toBe('0')
  })
  it('worked example 14.2: yHx = i, xHy = −i, norms 4 and 16', () => {
    const r = pre('ex142')
    close(r.yHx, [0, 1], 12)
    close(r.xHy, [0, -1], 12)
    expect([r.yy, r.xx]).toEqual([4, 16])
    expect(r.orthogonal).toBe(false)
    expect(r.csLeft).toBeLessThanOrEqual(r.csRight + 1e-12)
  })
  it('zTz = 0 example: yTy = 0 and yHy = 18', () => {
    const r = pre('ztz')
    close(r.yTy, [0, 0], 12)
    expect(r.yy).toBe(18)
    expect(selfTWarning(r.yTy)).toBe('0')
    expect(selfTWarning([-2, 0])).toBe('negative')
    expect(selfTWarning([1, 2])).toBe('complex')
    expect(selfTWarning([5, 0])).toBeNull()
  })
  it('swapping y and x conjugates the answer; zero vectors are flagged', () => {
    const y: C[] = [[1, 2], [-3, 0.5]]
    const x: C[] = [[0.5, -1], [2, 2]]
    const a = analyze141(y, x)
    const b = analyze141(x, y)
    close(b.yHx, [a.yHx[0], -a.yHx[1]], 12)
    const z = analyze141([[0, 0], [0, 0]], x)
    expect(z.yZero).toBe(true)
    expect(z.xZero).toBe(false)
  })
  it('complex formatting and input parsing', () => {
    expect(fmtComplex([0, 0])).toBe('0')
    expect(fmtComplex([2, 0])).toBe('2')
    expect(fmtComplex([0, 1])).toBe('i')
    expect(fmtComplex([0, -1])).toBe('−i')
    expect(fmtComplex([1.5, -2])).toBe('1.5 − 2i')
    expect(fmtComplex([0.0001, 0.0002])).toBe('0')
    expect(parseComponent('−2.5')).toBe(-2.5)
    expect(parseComponent('')).toBeNull()
    expect(parseComponent('abc')).toBeNull()
    expect(parseComponent('6')).toBeNull()
  })
})

describe('UC01 ch14 — i14-2 multiplication counts', () => {
  it('default p = 10: 1,048,576; 5,120; 204.8; 10 levels; 512 per level', () => {
    const c = count142(10)
    expect([c.n, c.direct, c.fft, c.levels, c.perLevel]).toEqual([1024, 1048576, 5120, 10, 512])
    expect(c.ratio).toBeCloseTo(204.8, 12)
    expect(groupInt(c.direct)).toBe('1,048,576')
    expect(groupDec1(c.ratio)).toBe('204.8')
  })
  it('checks at p = 3, 6, 20, 1', () => {
    const a = count142(3)
    expect([a.direct, a.fft]).toEqual([64, 12])
    expect(groupDec1(a.ratio)).toBe('5.3')
    const b = count142(6)
    expect([b.direct, b.fft]).toEqual([4096, 192])
    expect(groupDec1(b.ratio)).toBe('21.3')
    const c = count142(20)
    expect([c.direct, c.fft]).toEqual([1099511627776, 10485760])
    expect(groupDec1(c.ratio)).toBe('104,857.6')
    const d = count142(1)
    expect([d.direct, d.fft]).toEqual([4, 1])
    expect(groupDec1(d.ratio)).toBe('4.0')
  })
  it('recurrence C(2m) = 2C(m) + m agrees with the formula for every p and the ratio is 2n/p', () => {
    for (let p = 1; p <= 20; p++) {
      const c = count142(p)
      expect(fftCountByRecurrence(p)).toBe((2 ** p / 2) * p)
      expect(c.agrees).toBe(true)
      expect(c.ratio).toBeCloseTo((2 * 2 ** p) / p, 9)
      expect(c.direct).toBeLessThan(2 ** 53)
    }
  })
  it('out-of-range or non-integer p is rounded into [1, 20]; never NaN', () => {
    expect(count142(0).p).toBe(1)
    expect(count142(25).p).toBe(20)
    expect(count142(9.6).p).toBe(10)
    expect(count142(Number.NaN).p).toBe(1)
  })
})
