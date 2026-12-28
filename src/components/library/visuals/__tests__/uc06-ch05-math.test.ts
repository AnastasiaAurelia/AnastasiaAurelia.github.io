import { describe, expect, it } from 'vitest'
import {
  LIMITS51,
  bisection,
  bruteTail,
  evenGE,
  f4,
  harmonicDiag,
  infP,
  infinitelyManyP,
  membersP,
  mWin,
  oddGE,
  q1GE,
  raisePlot,
  sci,
  seriesData,
  sig6,
  subClass,
  supP,
  tailInf,
  tailSup,
  term51,
  windowW,
  xP,
  xTri,
  type Seq51,
} from '../uc06/math-ch05'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC06 ch5 — f5-1', () => {
  it('terms and staircases', () => {
    ;[-2, 1.5, -1.3333, 1.25, -1.2, 1.1667, -1.1429, 1.125].forEach((v, i) => close(xP(i + 1), v))
    ;[1, 2, 3, 4, 5, 6, 7, 8].forEach((n, i) => close(supP(n), [1.5, 1.5, 1.25, 1.25, 1.1667, 1.1667, 1.125, 1.125][i]))
    ;[1, 2, 3, 4, 5, 6, 7].forEach((n, i) => close(infP(n), [-2, -1.3333, -1.3333, -1.2, -1.2, -1.1429, -1.1429][i]))
    close(supP(5), xP(6))
    close(infP(5), xP(5))
  })
  it('helpers e(n), o(n), q(n)', () => {
    expect([evenGE(5), evenGE(6), oddGE(5), oddGE(6), q1GE(2), q1GE(5), q1GE(6), q1GE(8), q1GE(9)]).toEqual([6, 6, 5, 7, 5, 5, 9, 9, 9])
  })
})

describe('UC06 ch5 — i5-1 closed forms vs brute force', () => {
  const kinds: Seq51[] = ['A', 'B', 'C', 'D', 'E', 'F']
  it('reference values', () => {
    const a1 = tailSup('A', 1)
    expect([f4(a1.value), a1.at]).toEqual(['1.5000', 2])
    const b1 = tailInf('A', 1)
    expect([f4(b1.value), b1.at]).toEqual(['−2.0000', 1])
    expect([f4(tailSup('A', 5).value), tailSup('A', 5).at, f4(tailInf('A', 5).value), tailInf('A', 5).at]).toEqual(['1.1667', 6, '−1.2000', 5])
    expect([f4(tailSup('B', 3).value), tailSup('B', 3).at, tailInf('B', 3).value, tailInf('B', 3).at]).toEqual(['1.2500', 4, -1, null])
    expect([f4(tailSup('D', 3).value), tailSup('D', 3).at, f4(tailInf('D', 3).value), tailInf('D', 3).at]).toEqual(['1.5000', 3, '−0.5000', 4])
    expect([f4(tailSup('E', 2).value), tailSup('E', 2).at, tailInf('E', 2).value, tailInf('E', 2).at]).toEqual(['1.2000', 5, -1, null])
  })
  it('sup/inf match a long finite window (attained exactly, non-attained within 1e-3)', () => {
    for (const k of kinds)
      for (let n = 1; n <= 60; n++) {
        const br = bruteTail(k, n, 6000)
        const a = tailSup(k, n)
        const b = tailInf(k, n)
        if (a.at !== null) {
          expect(a.value).toBeCloseTo(br.max, 12)
          expect(a.at).toBe(br.argMax) // first index attaining the maximum
        } else {
          expect(a.value).toBeGreaterThanOrEqual(br.max - 1e-12)
          expect(a.value - br.max).toBeLessThan(1e-3)
        }
        if (b.at !== null) {
          expect(b.value).toBeCloseTo(br.min, 12)
          expect(b.at).toBe(br.argMin)
        } else {
          expect(b.value).toBeLessThanOrEqual(br.min + 1e-12)
          expect(br.min - b.value).toBeLessThan(1e-3)
        }
      }
  })
  it('a_n decreases, b_n increases, limits as listed', () => {
    for (const k of kinds) {
      for (let n = 1; n < 60; n++) {
        expect(tailSup(k, n + 1).value).toBeLessThanOrEqual(tailSup(k, n).value + 1e-15)
        expect(tailInf(k, n + 1).value).toBeGreaterThanOrEqual(tailInf(k, n).value - 1e-15)
      }
      close(tailSup(k, 100000).value, LIMITS51[k].limsup, 1e-3)
      close(tailInf(k, 100000).value, LIMITS51[k].liminf, 1e-3)
    }
    expect(term51('D', 1)).toBe(2)
    expect(term51('D', 2)).toBe(-1)
    expect(term51('E', 4)).toBe(0.25)
  })
  it('raisePlot: N_plot rises to the next multiple of 10 ≥ n', () => {
    expect([raisePlot(40, 30), raisePlot(40, 41), raisePlot(40, 60), raisePlot(10, 11)]).toEqual([40, 50, 60, 20])
  })
})

describe('UC06 ch5 — f5-2', () => {
  it('terms and subsequence classes', () => {
    ;[2, 0.5, -0.6667, 0.25, 1.2, 0.1667, -0.8571, 0.125].forEach((v, i) => close(xTri(i + 1), v))
    expect([1, 2, 3, 4, 5].map(subClass)).toEqual([1, 0, -1, 0, 1])
  })
})

describe('UC06 ch5 — f5-3 bisection', () => {
  const rows = bisection(6)
  it('intervals and lengths', () => {
    expect(rows.map((r) => [r.lo, r.hi])).toEqual([
      [-2, 2],
      [-2, 0],
      [-2, -1],
      [-1.5, -1],
      [-1.25, -1],
      [-1.125, -1],
      [-1.0625, -1],
    ])
    expect(rows.map((r) => r.len)).toEqual([4, 2, 1, 0.5, 0.25, 0.125, 0.0625])
  })
  it('chosen indices 1, 3, 5, 7, 9, 17 and reasons', () => {
    expect(rows.slice(1).map((r) => r.chosen)).toEqual([1, 3, 5, 7, 9, 17])
    expect(rows.slice(1).map((r) => r.discarded?.why)).toEqual(['left half preferred', 'no terms', 'finitely many terms', 'finitely many terms', 'finitely many terms', 'finitely many terms'])
    expect(rows[3].discardedN).toEqual([1])
    expect(rows[4].discardedN).toEqual([3])
    expect(rows[5].discardedN).toEqual([5, 7])
    expect(rows[6].discardedN).toEqual([9, 11, 13, 15])
    close(xP(17), -1.0588)
  })
  it('infinitely-many test', () => {
    expect(infinitelyManyP(-2, -1.5)).toBe(false)
    expect(infinitelyManyP(-2, -1)).toBe(true)
    expect(infinitelyManyP(0, 2)).toBe(true)
    expect(infinitelyManyP(-1, 0)).toBe(false)
    expect(membersP(-2, -1.5, 500)).toEqual([1])
  })
})

describe('UC06 ch5 — i5-2 series', () => {
  it('default G (r = 0.5, m_max = 50, ε = 0.05): s_50, M_win = 5, W(5), D', () => {
    const d = seriesData('G', 0.5, 50)
    expect(d.s[50]).toBe(2 - 0.5 ** 50)
    expect(d.sum).toBe(2)
    expect(2 - d.s[50]).toBe(0.5 ** 50) // 8.88e−16
    expect(sci(2 - d.s[50])).toBe('8.88e−16')
    const w = mWin(d, 0.05)!
    expect(w.M).toBe(5)
    expect(w.W).toBeCloseTo(0.5 ** 5 - 0.5 ** 50, 15)
    expect(windowW(d)[4]).toBeCloseTo(0.5 ** 4 - 0.5 ** 50, 15)
    const h = harmonicDiag(d)
    expect(h.h).toBe(25)
    expect(h.D).toBeCloseTo(0.5 ** 25 - 0.5 ** 50, 15)
    expect(sci(h.D)).toBe('2.98e−08')
    expect(sig6(d.s[50])).toBe('2.00000')
  })
  it('harmonic m_max = 50: s_50 = 4.49921, D = 0.683247, no M_win for ε = 0.05', () => {
    const d = seriesData('H', 0, 50)
    expect(sig6(d.s[49])).toBe('4.49921')
    expect(sig6(harmonicDiag(d).D)).toBe('0.683247')
    expect(mWin(d, 0.05)).toBeNull()
    expect(d.sum).toBeNull()
    expect(d.diverges).toBe(true)
  })
  it('T2 m_max = 10: s_10 = 175/264; T1 formula; S m_max = 100', () => {
    const t2 = seriesData('T2', 0, 10)
    close(t2.s[9], 175 / 264, 1e-12)
    expect(sig6(t2.s[9])).toBe('0.662879')
    // T2 partial sum equals the direct sum of 1/(n(n+2))
    let acc = 0
    for (let n = 1; n <= 10; n++) acc += 1 / (n * (n + 2))
    close(t2.s[9], acc, 1e-12)
    const t1 = seriesData('T1', 0, 30)
    close(t1.s[29], 1 - 1 / 31, 1e-12)
    const s = seriesData('S', 0, 100)
    expect(sig6(s.s[99])).toBe('1.63498')
    expect(sci(Math.abs((s.sum as number) - s.s[99]))).toBe('9.95e−03')
    close((s.sum as number) - s.s[99], 0.00995017, 1e-8)
  })
  it('alternating Σ(−1)^n: partial sums −1, 0, −1, 0; geometric |r| ≥ 1 has no sum', () => {
    const a = seriesData('A', 0, 6)
    expect(a.s).toEqual([-1, 0, -1, 0, -1, 0])
    expect(seriesData('G', 1, 5).s).toEqual([1, 2, 3, 4, 5, 6])
    expect(seriesData('G', -1, 5).s).toEqual([1, 0, 1, 0, 1, 0])
    expect(seriesData('G', 1.5, 5).sum).toBeNull()
    expect(seriesData('G', -0.5, 5).sum).toBeCloseTo(2 / 3, 12)
  })
  it('formatting never yields NaN/Infinity', () => {
    expect(sig6(Number.POSITIVE_INFINITY)).toBe('too large to display')
    expect(sci(Number.NaN)).toBe('too large to display')
    expect(sig6(1.5 ** 500)).toMatch(/e\+/)
  })
})
