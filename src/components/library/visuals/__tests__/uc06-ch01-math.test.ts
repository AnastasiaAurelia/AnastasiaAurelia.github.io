import { describe, expect, it } from 'vitest'
import {
  ARROW_PANELS,
  CSB_N,
  I12_DEFAULT,
  IDENTITIES,
  analyzeMap,
  braces,
  deMorganSets,
  evalIdentity,
  factorize,
  fracToNat,
  hCSB,
  hInverse,
  identityStatus,
  inX,
  intPartner,
  natToFrac,
  phi,
  phiInv,
  regions4,
} from '../uc06/math-ch01'

describe('UC06 ch1 — f1-1 regions and De Morgan', () => {
  it('four regions of {1..12}', () => {
    expect(regions4()).toEqual({ neither: [1, 5, 7, 11], aOnly: [2, 4, 8, 10], bOnly: [3, 9], both: [6, 12] })
  })
  it('(A ∪ B)^c = A^c ∩ B^c = {1, 5, 7, 11}', () => {
    const { left, right } = deMorganSets()
    expect(left).toEqual([1, 5, 7, 11])
    expect(right).toEqual(left)
    expect(braces(left)).toBe('{1, 5, 7, 11}')
  })
})

describe('UC06 ch1 — i1-1 identities on eight regions', () => {
  const expected: Record<number, [number, number, number]> = { 1: [2, 2, 0], 2: [6, 6, 0], 3: [1, 1, 0], 4: [3, 3, 0], 5: [3, 3, 0], 6: [5, 5, 0], 7: [3, 1, 2] }
  for (const I of IDENTITIES) {
    it(`identity ${I.id}: counts ${expected[I.id].join(', ')}`, () => {
      const r = evalIdentity(I.id)
      expect([r.leftCount, r.rightCount, r.differ.length]).toEqual(expected[I.id])
      expect(r.differ.length === 0).toBe(I.holds)
    })
  }
  it('status lines', () => {
    expect(identityStatus(evalIdentity(1))).toBe('Same on all 8 regions: the identity holds for all sets')
    expect(identityStatus(evalIdentity(7))).toBe('Differs on 2 region(s): A B^c C, A B C^c')
  })
})

describe('UC06 ch1 — f1-2 arrow diagrams', () => {
  it('injective / surjective flags of the four panels', () => {
    const flags = ARROW_PANELS.map((p) => {
      const a = analyzeMap(p)
      return [a.injective, a.surjective]
    })
    expect(flags).toEqual([
      [true, false],
      [false, true],
      [true, true],
      [false, false],
    ])
    expect(analyzeMap(ARROW_PANELS[0]).missed).toEqual([3])
    expect(analyzeMap(ARROW_PANELS[1]).doubled).toEqual([0])
    expect(analyzeMap(ARROW_PANELS[3]).missed).toEqual([2])
  })
})

describe('UC06 ch1 — f1-3 Cantor–Schröder–Bernstein', () => {
  it('membership in X on 1..24', () => {
    const inside = Array.from({ length: CSB_N }, (_, i) => i + 1).filter(inX)
    expect(inside).toEqual([1, 2, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 16, 17, 19, 20, 22, 23, 24])
    const outside = Array.from({ length: CSB_N }, (_, i) => i + 1).filter((x) => !inX(x))
    expect(outside).toEqual([3, 9, 15, 18, 21])
  })
  it('h(1..12) = 2 4 1 8 10 12 14 16 3 20 22 24 and h(not X) = x/3', () => {
    expect(Array.from({ length: 12 }, (_, i) => hCSB(i + 1))).toEqual([2, 4, 1, 8, 10, 12, 14, 16, 3, 20, 22, 24])
    expect([3, 9, 15, 18, 21].map(hCSB)).toEqual([1, 3, 5, 6, 7])
  })
  it('h is a bijection of the naturals: every t has exactly one preimage (checked on 1..500)', () => {
    for (let t = 1; t <= 500; t++) {
      const x = hInverse(t)
      expect(hCSB(x)).toBe(t)
      const pre = Array.from({ length: 3 * t }, (_, i) => i + 1).filter((v) => hCSB(v) === t)
      expect(pre).toEqual([x])
    }
  })
})

describe('UC06 ch1 — f1-4 pairings', () => {
  it('integers visited 0, 1, −1, 2, −2, 3, −3, 4', () => {
    expect(Array.from({ length: 8 }, (_, i) => intPartner(i + 1))).toEqual([0, 1, -1, 2, -2, 3, -3, 4])
  })
})

describe('UC06 ch1 — i1-2 prime-exponent bijection', () => {
  it('phi and its inverse', () => {
    expect([2, 1, 0, -1, -2].map(phi)).toEqual([4, 2, 0, 1, 3])
    for (let e = -20; e <= 20; e++) expect(phiInv(phi(e))).toBe(e)
    for (let a = 0; a <= 40; a++) expect(phi(phiInv(a))).toBe(a)
  })
  it('factorize', () => {
    expect(factorize(450)).toEqual([[2, 1], [3, 2], [5, 2]])
    expect(factorize(1)).toEqual([])
    expect(factorize(99991)).toEqual([[99991, 1]])
  })
  it('default 7/12 → 1176', () => {
    const r = fracToNat(I12_DEFAULT.num, I12_DEFAULT.den)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.rows.map((x) => [x.prime, x.e, x.phi])).toEqual([[2, -2, 3], [3, -1, 1], [7, 1, 2]])
    expect(r.value).toBe(1176n)
  })
  it('default 450 → 15/2; 450 is not a square', () => {
    const r = natToFrac(I12_DEFAULT.n)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.rows.map((x) => [x.prime, x.a, x.e])).toEqual([[2, 1, -1], [3, 2, 1], [5, 2, 1]])
    expect([r.p, r.d]).toEqual([15n, 2n])
    expect(r.isSquare).toBe(false)
  })
  it('round trip on a grid of fractions and on all n ≤ 2000', () => {
    for (let p = 1; p <= 40; p++)
      for (let d = 1; d <= 40; d++) {
        const f = fracToNat(p, d)
        if (!f.ok) throw new Error('unexpected refusal')
        const back = natToFrac(Number(f.value))
        if (!back.ok) throw new Error('unexpected refusal')
        expect([back.p, back.d]).toEqual([BigInt(f.p), BigInt(f.d)])
      }
    const seen = new Set<string>()
    for (let n = 1; n <= 2000; n++) {
      const b = natToFrac(n)
      if (!b.ok) throw new Error('unexpected refusal')
      const f = fracToNat(Number(b.p), Number(b.d))
      if (!f.ok) continue // fraction too large for the forward field; skip
      expect(f.value).toBe(BigInt(n))
      seen.add(`${b.p}/${b.d}`)
    }
    expect(seen.size).toBeGreaterThan(1000)
  })
  it('perfect squares are exactly the images of integers', () => {
    expect(natToFrac(36).ok && (natToFrac(36) as { isSquare: boolean }).isSquare).toBe(true)
    expect((natToFrac(1) as { one: boolean }).one).toBe(true)
  })
  it('edge cases: zero denominator, out of range, unreduced', () => {
    expect(fracToNat(5, 0)).toEqual({ ok: false, message: 'A fraction needs a nonzero denominator' })
    expect(fracToNat(0, 5)).toEqual({ ok: false, message: 'Use whole numbers from 1 to 99999' })
    expect(fracToNat(100000, 3)).toEqual({ ok: false, message: 'Use whole numbers from 1 to 99999' })
    expect(fracToNat(1.5, 3).ok).toBe(false)
    expect(fracToNat(Number.NaN, 3).ok).toBe(false)
    const r = fracToNat(14, 24)
    expect(r.ok && r.reducedFrom).toEqual([14, 24])
    expect(r.ok && [r.p, r.d]).toEqual([7, 12])
    expect(natToFrac(0).ok).toBe(false)
    expect(natToFrac(1_000_000_000).ok).toBe(false)
  })
})
