import { describe, expect, it } from 'vitest'
import { ROOK_CHOICES, attacked, binomialModes, binomialPmf, birthdayQ, birthdayThreshold, choose, countSafe, groupDigits, listTree, pairs, pascalRows, probText, rookNumbers } from '../uc02/math-ch03'

describe('UC02 ch3 — f3-1 ordered lists', () => {
  it('levels have 1, 4, 12, 24 nodes; the 24 leaves are distinct lists', () => {
    const t = listTree()
    const per = [0, 1, 2, 3].map((d) => t.filter((n) => n.depth === d).length)
    expect(per).toEqual([1, 4, 12, 24])
    const leaves = t.filter((n) => n.depth === 3).map((n) => n.id)
    expect(new Set(leaves).size).toBe(24)
    expect(leaves.slice(0, 6)).toEqual(['ABC', 'ABD', 'ACB', 'ACD', 'ADB', 'ADC'])
    expect(leaves.at(-1)).toBe('DCB')
    expect(leaves.filter((l) => l.startsWith('A'))).toHaveLength(6)
  })
})

describe('UC02 ch3 — f3-2 rooks', () => {
  it('64·49·36·25·16·9·4·1 = (8!)² = 1 625 702 400; 64!/56! = 178 462 987 637 760; ratio 9.109e-6', () => {
    const r = rookNumbers()
    expect(r.safe).toBe(1_625_702_400n)
    expect(r.safe).toBe(40320n ** 2n)
    expect(r.all).toBe(178_462_987_637_760n)
    expect(r.ratio.toExponential(3)).toBe('9.109e-6')
    expect(ROOK_CHOICES.map((c) => Math.sqrt(c))).toEqual([8, 7, 6, 5, 4, 3, 2, 1])
  })
  it('after rook 1 at d3 there are 49 safe squares; after rook 2 at g6 there are 36', () => {
    const one = attacked([[3, 2]])
    expect(one.flat().filter((x) => x)).toHaveLength(15)
    expect(countSafe(one)).toBe(49)
    expect(one[2][3]).toBe(true)
    expect(one[5][6]).toBe(false)
    expect(countSafe(attacked([[3, 2], [6, 5]]))).toBe(36)
  })
  it('digit grouping', () => {
    expect(groupDigits(1_625_702_400n)).toBe('1\u202f625\u202f702\u202f400')
    expect(groupDigits(178_462_987_637_760n)).toBe('178\u202f462\u202f987\u202f637\u202f760')
  })
})

describe('UC02 ch3 — f3-3 Pascal triangle', () => {
  it('rows 0…8 match the chapter; row sums are 2^n; C(6,2) = C(5,1) + C(5,2)', () => {
    const rows = pascalRows(8)
    expect(rows[6]).toEqual([1, 6, 15, 20, 15, 6, 1])
    expect(rows[8]).toEqual([1, 8, 28, 56, 70, 56, 28, 8, 1])
    expect(rows.map((r) => r.reduce((a, b) => a + b, 0))).toEqual([1, 2, 4, 8, 16, 32, 64, 128, 256])
    expect(rows[6][2]).toBe(rows[5][1] + rows[5][2])
    expect(rows[6][2]).toBe(15)
    rows.forEach((r, n) => r.forEach((v, k) => expect(v).toBe(choose(n, k))))
  })
})

describe('UC02 ch3 — i3-1 binomial', () => {
  it('defaults n = 10, p = 1/2, k = 3: C = 120, per-sequence 9.766e-4, P = 120/1024, mode 5, sum 1', () => {
    const pmf = binomialPmf(10, 0.5)
    expect(choose(10, 3)).toBe(120)
    expect(probText(0.5 ** 10)).toBe('9.766e−4')
    expect(pmf[3]).toBeCloseTo(120 / 1024, 15)
    expect(pmf[3].toFixed(4)).toBe('0.1172')
    expect(binomialModes(pmf)).toEqual([5])
    expect(pmf.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12)
    expect(pmf[0]).toBeCloseTo(0.0009765625, 15)
  })
  it('matches Python for n = 20, p = 0.3 and ties are reported (n = 9, p = 1/2)', () => {
    const pmf = binomialPmf(20, 0.3)
    expect(pmf[6]).toBeCloseTo(0.19163898275344238, 14)
    expect(binomialModes(pmf)).toEqual([6])
    expect(binomialModes(binomialPmf(9, 0.5))).toEqual([4, 5])
  })
  it('p = 0 and p = 1 are exact point masses (0^0 = 1)', () => {
    expect(binomialPmf(7, 0)).toEqual([1, 0, 0, 0, 0, 0, 0, 0])
    expect(binomialPmf(7, 1)).toEqual([0, 0, 0, 0, 0, 0, 0, 1])
  })
  it('n up to 40 sums to 1, no NaN, and C(40,20) is exact', () => {
    expect(choose(40, 20)).toBe(137_846_528_820)
    for (let n = 1; n <= 40; n++) {
      for (const p of [0, 0.01, 0.37, 0.5, 0.99, 1]) {
        const pmf = binomialPmf(n, p)
        expect(pmf.every(Number.isFinite)).toBe(true)
        expect(pmf.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12)
      }
    }
  })
})

describe('UC02 ch3 — i3-2 birthdays', () => {
  it('d = 365: Q(23) = 0.4927, S(23) = 0.5073, 253 pairs, m* = 23; table values', () => {
    const q = birthdayQ(365, 100)
    expect(q[23]).toBeCloseTo(0.4927027656760144, 12)
    expect(1 - q[23]).toBeCloseTo(0.5072972343239857, 12)
    expect(pairs(23)).toBe(253)
    expect(birthdayThreshold(365)).toBe(23)
    const table: Record<number, number> = { 10: 0.1169, 20: 0.4114, 23: 0.5073, 30: 0.7063, 40: 0.8912, 50: 0.9704, 57: 0.9901, 70: 0.9992 }
    for (const [n, v] of Object.entries(table)) expect(1 - q[Number(n)]).toBeCloseTo(v, 4)
    expect(1 - q[10]).toBeCloseTo(0.11694817771107768, 12)
  })
  it('thresholds: d = 100 → 13, d = 2 → 2, d = 1000 → 38', () => {
    expect(birthdayThreshold(100)).toBe(13)
    expect(birthdayThreshold(2)).toBe(2)
    expect(birthdayThreshold(1000)).toBe(38)
  })
  it('edge cases: n = 1 → Q = 1; n > d → Q = 0 (pigeonhole); never NaN', () => {
    expect(birthdayQ(365, 1)[1]).toBe(1)
    const q = birthdayQ(10, 100)
    expect(q[10]).toBeGreaterThan(0)
    expect(q[11]).toBe(0)
    expect(q.every((v) => Number.isFinite(v) && v >= 0 && v <= 1)).toBe(true)
    expect(pairs(1)).toBe(0)
  })
})
