import { describe, expect, it } from 'vitest'
import {
  SUP43,
  countIn,
  dist41,
  elemE,
  envHigh,
  envLow,
  findWitness,
  insideBand,
  isWitness,
  minM41,
  outsideBefore,
  partialSquares,
  proofM41,
  sig4,
  status42,
  term41,
  term42,
  terms42,
  xA,
  xD,
} from '../uc06/math-ch04'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)
const okM = (r: ReturnType<typeof minM41>): number => {
  if (r.status !== 'ok') throw new Error('expected ok')
  return r.M
}

describe('UC06 ch4 — f4-1 / i4-1', () => {
  it('f4-1 terms and band entry', () => {
    ;[0, 1.5, 0.6667, 1.25, 0.8, 1.1667, 0.8571, 1.125].forEach((v, i) => close(xA(i + 1), v))
    expect([1, 2, 3, 4, 5, 6].map((n) => 1 / n >= 0.15)).toEqual([true, true, true, true, true, true])
    expect(1 / 7 < 0.15).toBe(true)
  })
  it('i4-1 defaults (A, ε = 0.15): smallest 7, proof 7, outside 6, d(7) = 0.1429', () => {
    expect(okM(minM41('A', 0.15, 0))).toBe(7)
    expect(proofM41('A', 0.15)).toBe(7)
    expect(outsideBefore('A', 7, 0.15, 0)).toBe(6)
    expect(sig4(dist41('A', 7, 0))).toBe('0.1429')
  })
  it('reference values at ε = 0.15: B 78/141, C 9/27, D 1/6', () => {
    expect([okM(minM41('B', 0.15, 0)), proofM41('B', 0.15)]).toEqual([78, 141])
    expect([okM(minM41('C', 0.15, 0)), proofM41('C', 0.15)]).toEqual([9, 27])
    expect([okM(minM41('D', 0.15, 0)), proofM41('D', 0.15)]).toEqual([1, 6])
  })
  it('smallest M agrees with brute force for A–D over a grid of ε', () => {
    for (const k of ['A', 'B', 'C', 'D'] as const) {
      for (const eps of [2, 1, 0.5, 0.25, 0.2, 0.15, 0.1, 0.05, 0.02, 0.01]) {
        let last = 0
        for (let n = 1; n <= 5000; n++) if (dist41(k, n, 0) >= eps - 1e-12) last = n
        expect(okM(minM41(k, eps, 0))).toBe(last + 1)
        expect(proofM41(k, eps)!).toBeGreaterThanOrEqual(okM(minM41(k, eps, 0)))
      }
    }
  })
  it('exact ties count as violations (ε = 0.25, A → M = 5)', () => {
    expect(okM(minM41('A', 0.25, 0))).toBe(5)
    expect(okM(minM41('A', 0.1, 0))).toBe(11)
  })
  it('sequence E: M = 1 only when ε exceeds the larger distance', () => {
    expect(okM(minM41('E', 1.6, 0.5))).toBe(1) // max(|1 − 0.5|, |−1 − 0.5|) = 1.5
    expect(minM41('E', 1.5, 0.5).status).toBe('none')
    expect(minM41('E', 0.15, 0).status).toBe('none')
    expect(proofM41('E', 0.15)).toBeNull()
    expect([term41('E', 1), term41('E', 2)]).toEqual([-1, 1])
  })
})

describe('UC06 ch4 — f4-2 / i4-2', () => {
  it('f4-2 terms and bands', () => {
    const t = terms42(5)
    ;[-2, 1.5, -1.3333, 1.25, -1.2].forEach((v, i) => close(t[i], v))
    expect(terms42(20).map((v) => insideBand(v, 1, 1))).toEqual(Array.from({ length: 20 }, (_, i) => (i + 1) % 2 === 0))
    expect(terms42(20).every((v) => !insideBand(v, 0, 1))).toBe(true)
    close(term42('P', 10), 1.1)
    close(term42('P', 11), -12 / 11)
  })
  it('i4-2 defaults: witness n = 11 at distance 2.0909; infinite status', () => {
    const w = findWitness('P', 1, 1, 10)
    expect(w).toBe(11)
    expect(sig4(Math.abs(term42('P', 11) - 1))).toBe('2.091')
    expect(status42('P', 1, 1)).toEqual({ infinite: true })
  })
  it('P and Q: a witness always lies in {M, M+1} for ε0 ≤ 1', () => {
    for (const k of ['P', 'Q'] as const)
      for (const x of [-1, 0, 0.5, 1, 1.5]) for (let M = 1; M < 40; M++) expect([M, M + 1]).toContain(findWitness(k, x, 1, M))
  })
  it('R with x = 1: witness iff M ≤ floor(1/ε0); K = floor(1/ε0) + 1', () => {
    for (const e of [0.05, 0.1, 0.25, 0.3, 0.5, 1, 2]) {
      const K = Math.floor(1 / e + 1e-9) + 1
      expect(status42('R', 1, e)).toEqual({ infinite: false, K })
      expect(findWitness('R', 1, e, K)).toBeNull()
      if (K > 1) expect(findWitness('R', 1, e, K - 1)).toBe(K - 1)
    }
  })
  it('status agrees with a long brute-force search (all sequences, grid of x and ε0)', () => {
    for (const k of ['P', 'Q', 'R'] as const)
      for (const x of [-1.5, -1, -0.5, 0, 0.5, 0.9, 1, 1.5, 2])
        for (const e of [0.05, 0.1, 0.5, 1, 1.5, 2]) {
          const st = status42(k, x, e)
          let last = 0
          for (let n = 1; n <= 20000; n++) if (isWitness(k, n, x, e)) last = n
          if (st.infinite) expect(last).toBeGreaterThan(19000)
          else expect(st.K).toBe(last + 1)
        }
  })
  it('R boundary |1 − x| = ε0: x < 1 the even terms escape forever, x > 1 the odd terms do', () => {
    expect(status42('R', 0.5, 0.5)).toEqual({ infinite: true })
    expect(status42('R', 1.5, 0.5)).toEqual({ infinite: true })
    expect(findWitness('R', 0.5, 0.5, 100)! % 2).toBe(0)
    expect(findWitness('R', 1.5, 0.5, 100)! % 2).toBe(1)
  })
  it('Q: no term is ε0 away when ε0 exceeds max(|1 − x|, |−1 − x|)', () => {
    expect(findWitness('Q', 0, 1.5, 1)).toBeNull()
    expect(status42('Q', 0, 1.5)).toEqual({ infinite: false, K: 1 })
  })
})

describe('UC06 ch4 — f4-3, f4-4, f4-5', () => {
  it('f4-3 partial sums of 1/k²', () => {
    const s = partialSquares(40)
    ;[1, 1.25, 1.3611, 1.4236].forEach((v, i) => close(s[i], v))
    close(s[9], 1.5498)
    close(s[39], 1.6202)
    close(SUP43, 1.6449)
    for (let n = 2; n <= 40; n++) expect(s[n - 1]).toBeLessThan(2 - 1 / n)
    expect(s[0]).toBe(1)
    for (let i = 1; i < 40; i++) expect(s[i]).toBeGreaterThan(s[i - 1])
  })
  it('f4-4 sample values and funnel', () => {
    close(xD(1), 0.6138)
    close(xD(10), 0.4503)
    close(xD(100), 0.495)
    expect([envLow(1), envHigh(1)]).toEqual([0, 1])
    for (let n = 1; n <= 60; n++) {
      expect(xD(n)).toBeGreaterThanOrEqual(envLow(n) - 1e-12)
      expect(xD(n)).toBeLessThanOrEqual(envHigh(n) + 1e-12)
    }
  })
  it('f4-5 counts: 25, 25, 0 and 150', () => {
    ;[0, 1.5, -0.6667, 1.25, -0.8, 1.1667, -0.8571].forEach((v, i) => close(elemE(i + 1), v))
    expect(countIn(0.9, 1.1, 60)).toBe(25)
    expect(countIn(-1.1, -0.9, 60)).toBe(25)
    expect(countIn(0.25, 0.75, 60)).toBe(0)
    expect(countIn(0.99, 1.01, 400)).toBe(150)
  })
})
