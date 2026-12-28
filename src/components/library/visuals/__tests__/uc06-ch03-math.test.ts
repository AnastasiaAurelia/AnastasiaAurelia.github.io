import { describe, expect, it } from 'vitest'
import {
  ALL_ONES,
  EX316,
  PRESETS,
  SQRT2,
  WORKED,
  absFacts,
  archimedeanN,
  chips,
  copyYIntoRow,
  decReal,
  density,
  diagDigits,
  firstInBand,
  fracText,
  irrationalShift,
  isEx316Case,
  multiples,
  rangeText,
  ratReal,
  roomIn01,
  yDigits,
  hasZeroOrNine,
  type DensityOk,
} from '../uc06/math-ch03'

const close = (a: number | null, b: number, tol = 1e-7) => expect(Math.abs((a ?? NaN) - b)).toBeLessThan(tol)
const ok = (r: ReturnType<typeof density>): DensityOk => {
  if (r.status !== 'ok') throw new Error('expected ok')
  return r
}

describe('UC06 ch3 — f3-1..f3-4 numbers', () => {
  it('f3-1: x = 0.7, y = 4.5 → n = 7; multiples', () => {
    expect(archimedeanN(0.7, 4.5)).toBe(7)
    expect(multiples(0.7, 7)).toEqual([0.7, 1.4, 2.1, 2.8, 3.5, 4.2, 4.9])
    expect(archimedeanN(1, 5)).toBe(6) // strict inequality: 5·1 is not > 5
    expect(archimedeanN(0.5, -3)).toBe(1)
  })
  it('f3-2: first element in the band', () => {
    expect(firstInBand(0.15)).toBe(7)
    expect(firstInBand(0.05)).toBe(21)
    close(1 - 1 / 7, 0.857143, 1e-6)
    close(1 - 1 / 21, 0.952381, 1e-6)
  })
  it('f3-3: absolute value facts', () => {
    const a = absFacts(-2, 3)
    expect([a.ax, a.ay, a.dist, a.sum, a.absSum, a.sumAbs, a.rev]).toEqual([2, 3, 5, 1, 1, 5, 1])
    const b = absFacts(1.5, 2)
    expect([b.absSum, b.sumAbs]).toEqual([3.5, 3.5])
  })
  it('f3-4: room in (0, 1)', () => {
    expect([0.1, 0.5, 0.9, 0.97].map(roomIn01)).toEqual([0.1, 0.5, 0.1, 0.03])
  })
})

describe('UC06 ch3 — i3-1 density machine presets', () => {
  it('preset 1: √2 and 10/7 → n 70, m 99, r = 99/70', () => {
    const r = ok(density(PRESETS[0].x, PRESETS[0].y))
    expect(r.case).toBe(2)
    close(r.gap, 0.014357866, 1e-9)
    expect([r.n, r.m]).toEqual([70, 99])
    close(r.nGap, 1.005051, 1e-6)
    close(r.nx, 98.994949, 1e-6)
    expect(fracText(r.r)).toBe('99/70')
    close(r.rVal, 1.41428571, 1e-8)
    expect(r.chain.every((c) => c.ok) && r.inside && !r.internalError).toBe(true)
  })
  it('preset 1 irrational mode: x′ = 0, n′ = 70, m′ = 1, s = √2 + 1/70', () => {
    const s = irrationalShift(PRESETS[0].x, PRESETS[0].y)
    expect(s).not.toBeNull()
    expect(s!.xs.v).toBe(0)
    expect([s!.inner.case, s!.inner.n, s!.inner.m]).toEqual([2, 70, 1])
    expect(fracText(s!.inner.r)).toBe('1/70')
    close(s!.sVal, 1.4284993, 1e-7)
    expect(s!.inside).toBe(true)
  })
  it('preset 2: −√3 and −1.7 → Case 3, n 32, m 55, r = −55/32', () => {
    const r = ok(density(PRESETS[1].x, PRESETS[1].y))
    expect(r.case).toBe(3)
    expect([r.n, r.m]).toEqual([32, 55])
    expect(fracText(r.r)).toBe('−55/32'.replace('−', '-'))
    close(r.rVal, -1.71875)
    expect(r.reflected?.[0]).toBeCloseTo(1.7, 12)
    expect(r.inside && !r.internalError).toBe(true)
  })
  it('preset 3: 3.14 and π → n 628, nx 1971.92, m 1972, r = 493/157', () => {
    const r = ok(density(PRESETS[2].x, PRESETS[2].y))
    expect([r.n, r.m]).toEqual([628, 1972])
    close(r.nx, 1971.92, 1e-6)
    expect(fracText(r.r)).toBe('493/157')
    close(r.rVal, 3.1401274, 1e-7)
    expect(r.internalError).toBe(false)
  })
  it('preset 4: 0.333 and 1/3 → gap 1/3000 exactly, n 3001, m 1000, r = 1000/3001', () => {
    const r = ok(density(PRESETS[3].x, PRESETS[3].y))
    expect([r.n, r.m]).toEqual([3001, 1000])
    expect(fracText(r.r)).toBe('1000/3001')
    close(r.rVal, 0.33322226, 1e-8)
    expect(r.chain.every((c) => c.ok)).toBe(true)
  })
  it('Case 1 and x = 0 (Case 2)', () => {
    const c1 = ok(density(decReal(-1), decReal(2)))
    expect(c1.case).toBe(1)
    expect(c1.n).toBeNull()
    expect(c1.rVal).toBe(0)
    const c2 = ok(density(decReal(0), decReal(0.5)))
    expect(c2.case).toBe(2)
    expect([c2.n, c2.m]).toEqual([3, 1])
  })
  it('x ≥ y is refused', () => {
    expect(density(decReal(1), decReal(1)).status).toBe('order')
    expect(density(decReal(2), decReal(1)).status).toBe('order')
  })
  it('chain never fails for every pair of decimals on a grid (exact arithmetic)', () => {
    let count = 0
    for (let xi = -30; xi <= 30; xi += 7)
      for (let yi = xi + 1; yi <= 31; yi += 5) {
        const r = density(decReal(xi / 10), decReal(yi / 10))
        if (r.status !== 'ok') throw new Error('order')
        expect(r.internalError).toBe(false)
        if (r.n !== null) expect(r.n * r.gap).toBeGreaterThan(1 - 1e-9)
        count++
      }
    expect(count).toBeGreaterThan(50)
  })
  it('exact grid decimals: gap 0.001 at the slider limits gives n = 1001, grid thinned', () => {
    const r = ok(density(decReal(1), decReal(1.001)))
    expect(r.n).toBe(1001)
    expect(r.tiny).toBe(false)
    expect(r.thinned).toBe(false)
    const wide = ok(density(ratReal(0), ratReal(1, 100000)))
    expect(wide.n).toBe(100001)
    expect(wide.thinned).toBe(false) // the window holds only 2–3 grid points whatever the gap
    expect(wide.ticks.length).toBeLessThanOrEqual(3)
  })
  it('tiny gap: no ticks, n still exact', () => {
    const r = ok(density(ratReal(1), ratReal(10_000_001, 10_000_000)))
    expect(r.tiny).toBe(true)
    expect(r.ticks).toHaveLength(0)
    expect(r.n).toBeGreaterThan(1_000_000)
  })
  it('SQRT2 minus √2 is exactly 0', () => expect(irrationalShift(SQRT2, ratReal(3, 2))?.xs.q?.n).toBe(0n))
})

describe('UC06 ch3 — i3-2 diagonal on decimals', () => {
  it('worked example: diagonal 3 9 1 8 1 1, y = 1 1 2 1 2 2, range', () => {
    expect(diagDigits(WORKED)).toEqual([3, 9, 1, 8, 1, 1])
    expect(yDigits(WORKED, 'course')).toEqual([1, 1, 2, 1, 2, 2])
    expect(rangeText([1, 1, 2, 1, 2, 2])).toEqual({ lo: '0.112122', hi: '0.112123' })
  })
  it('course rule: chips always differ, for every digit matrix of a random sample', () => {
    let seed = 12345
    const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff
    for (let t = 0; t < 300; t++) {
      const D = Array.from({ length: 6 }, () => Array.from({ length: 8 }, () => Math.floor(rnd() * 10)))
      expect(chips(D, 'course').every((c) => c.differs)).toBe(true)
      expect(yDigits(D, 'course').every((e) => e === 1 || e === 2)).toBe(true)
      expect(chips(D, 'student').every((c) => c.differs)).toBe(true)
    }
  })
  it('all ones → y = 2 2 2 2 2 2', () => expect(yDigits(ALL_ONES, 'course')).toEqual([2, 2, 2, 2, 2, 2]))
  it('copy y into row k changes the diagonal and moves y', () => {
    const y = yDigits(WORKED, 'course')
    for (let k = 0; k < 6; k++) {
      const D = copyYIntoRow(WORKED, y, k)
      expect(D[k].slice(0, 6)).toEqual(y)
      expect(D[k].slice(6)).toEqual(WORKED[k].slice(6))
      expect(yDigits(D, 'course')).not.toEqual(y)
    }
  })
  it('Exercise 3.16 preset: rows, student-rule y = 1 0 0 0 0 0, special status', () => {
    expect(EX316[0]).toEqual([0, 9, 9, 9, 9, 9, 9, 9])
    expect(EX316[1]).toEqual([9, 9, 7, 9, 9, 9, 9, 9])
    expect(EX316[5]).toEqual([9, 9, 9, 9, 9, 9, 7, 9])
    const y = yDigits(EX316, 'student')
    expect(y).toEqual([1, 0, 0, 0, 0, 0])
    expect(hasZeroOrNine(y)).toBe(true)
    expect(isEx316Case(EX316, y)).toBe(true)
    expect(isEx316Case(WORKED, yDigits(WORKED, 'student'))).toBe(false)
  })
})
