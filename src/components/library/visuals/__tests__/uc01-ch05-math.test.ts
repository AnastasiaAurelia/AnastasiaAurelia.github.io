import { describe, expect, it } from 'vitest'
import {
  analyzeExplorer,
  applyA,
  balanceMatrix,
  EXPLORER_PRESETS,
  F51_PANEL1,
  F51_PANEL2,
  F52_PANELS,
  F53_B,
  F53_EDGES,
  F53_SPECIALS,
  fitToWindow,
  loopFlow,
  q,
  qNum,
  qStr,
  qVec,
  runStepper,
  shorten,
  snapToColumnSpace,
  solutionAt,
  solutionCase,
  STEP_PRESETS,
  typicalEchelonCells,
  type Mat22,
  type Q,
} from '../uc01/math-ch05'

const run = (i: number, carry = true) => runStepper(STEP_PRESETS[i - 1].A, carry ? STEP_PRESETS[i - 1].b : null)
const strs = (m: Q[][]) => m.map((r) => r.map(qStr))
const vecs = (v: Q[][]) => v.map(qVec)

describe('UC01 ch5 — rationals', () => {
  it('reduced, positive denominator, no −0', () => {
    expect(qStr(q(6, -8))).toBe('−3/4')
    expect(qStr(q(0, -5))).toBe('0')
    expect(qStr(q(4, 2))).toBe('2')
  })
})

describe('UC01 ch5 — i5-1 stepper (ch05_verify.py presets)', () => {
  it('preset 1: S = 6 with the expected texts', () => {
    const r = run(1)
    expect(r.steps.map((s) => s.text)).toEqual([
      'Column 1: pivot 1 in row 1. Eliminate below: ℓ21 = 3, ℓ31 = 4.',
      'Column 2: no nonzero entry in rows 2 to 3. No pivot: column 2 is free.',
      'Column 3: pivot 2 in row 2. Eliminate below: ℓ32 = 1.',
      'Column 4: no nonzero entry in row 3. No pivot: column 4 is free. Echelon form U reached (rank 2).',
      'Divide row 2 by its pivot 2.',
      'Clear above the pivot in column 3: row 1 − 2 × row 2. Reduced row echelon form R reached.',
    ])
    expect(strs(r.steps[0].W)).toEqual([['1', '2', '2', '4', '1'], ['0', '0', '2', '2', '4'], ['0', '0', '2', '2', '4']])
    expect(strs(r.steps[2].W)[2]).toEqual(['0', '0', '0', '0', '0'])
    expect(strs(r.steps[4].W)[1]).toEqual(['0', '0', '1', '1', '2'])
    expect(strs(r.steps[5].W)[0]).toEqual(['1', '2', '0', '2', '−3'])
    expect(strs(r.R)).toEqual([['1', '2', '0', '2'], ['0', '0', '1', '1'], ['0', '0', '0', '0']])
    expect([r.r, r.pivotCols, r.freeCols]).toEqual([2, [0, 2], [1, 3]])
    expect(vecs(r.specials)).toEqual(['(−2, 1, 0, 0)', '(−2, 0, −1, 1)'])
    expect(qVec(r.d!)).toBe('(−3, 2, 0)')
    expect([r.solvable, qVec(r.xp!)]).toEqual([true, '(−3, 0, 2, 0)'])
    expect(strs(r.C)).toEqual([['1', '2'], ['3', '8'], ['4', '10']])
    expect([r.checkSpecials, r.checkFactor, r.checkXp]).toEqual([true, true, true])
  })
  it('preset 2 (propane): S = 9, fractions, exchange step', () => {
    const r = run(2)
    expect(r.steps).toHaveLength(9)
    const t = r.steps.map((s) => s.text)
    expect(t[0]).toBe('Column 1: pivot 3 in row 1. Eliminate below: ℓ21 = 8/3, ℓ31 = 0.')
    expect(t[1]).toBe('Column 2: the pivot position (2, 2) holds 0; exchange rows 2 and 3.')
    expect(r.steps[1].exchangedRows).toEqual([1, 2])
    expect(t[2]).toBe('Column 2: pivot 2 in row 2. Eliminate below: ℓ32 = 0.')
    expect(t[3]).toBe('Column 3: pivot 8/3 in row 3. No rows below.')
    expect(t[4]).toBe('Column 4: no rows left below the last pivot. No pivot: column 4 is free. Echelon form U reached (rank 3).')
    expect(t[5]).toBe('Divide row 3 by its pivot 8/3.')
    expect(t[6]).toBe('Clear above the pivot in column 3: row 2 − (−2) × row 3, row 1 − (−1) × row 3.')
    expect(t[7]).toBe('Divide row 2 by its pivot 2.')
    expect(t[8]).toBe('Divide row 1 by its pivot 3. Reduced row echelon form R reached.')
    expect(strs(r.R)).toEqual([['1', '0', '0', '−1/4'], ['0', '1', '0', '−5/4'], ['0', '0', '1', '−3/4']])
    expect(vecs(r.specials)).toEqual(['(1/4, 5/4, 3/4, 1)'])
    expect(qVec(r.xp!)).toBe('(0, 0, 0, 0)')
    expect(r.checkSpecials && r.checkFactor).toBe(true)
  })
  it('preset 3 (zero first column): S = 6', () => {
    const r = run(3)
    expect(r.steps).toHaveLength(6)
    const t = r.steps.map((s) => s.text)
    expect(t[0]).toBe('Column 1: no nonzero entry in rows 1 to 3. No pivot: column 1 is free.')
    expect(t[1]).toBe('Column 2: pivot 1 in row 1. Eliminate below: ℓ21 = 2, ℓ31 = 1.')
    expect(t[2]).toBe('Column 3: no nonzero entry in rows 2 to 3. No pivot: column 3 is free.')
    expect(t[3]).toBe('Column 4: pivot 2 in row 2. Eliminate below: ℓ32 = 1. Echelon form U reached (rank 2).')
    expect(t[5]).toBe('Clear above the pivot in column 4: row 1 − 1 × row 2. Reduced row echelon form R reached.')
    expect(strs(r.R)).toEqual([['0', '1', '3', '0'], ['0', '0', '0', '1'], ['0', '0', '0', '0']])
    expect(qVec(r.d!)).toBe('(1, 1, 0)')
    expect(qVec(r.xp!)).toBe('(0, 1, 0, 1)')
    expect(vecs(r.specials)).toEqual(['(1, 0, 0, 0)', '(0, −3, 1, 0)'])
    expect(strs(r.C)).toEqual([['1', '1'], ['2', '4'], ['1', '3']])
  })
  it('preset 4 (full row rank): S = 6', () => {
    const r = run(4)
    expect(r.steps).toHaveLength(6)
    expect(r.steps[2].text).toBe('Column 3: pivot 1 in row 3. No rows below.')
    expect(r.steps[3].text).toBe('Column 4: no rows left below the last pivot. No pivot: column 4 is free. Echelon form U reached (rank 3).')
    expect(r.steps[4].text).toBe('Clear above the pivot in column 3: row 2 − 2 × row 3, row 1 − 1 × row 3.')
    expect(r.steps[5].text).toBe('Clear above the pivot in column 2: row 1 − 1 × row 2. Reduced row echelon form R reached.')
    expect(strs(r.R)).toEqual([['1', '0', '0', '1'], ['0', '1', '0', '−3'], ['0', '0', '1', '3']])
    expect(vecs(r.specials)).toEqual(['(−1, 3, −3, 1)'])
    expect(qVec(r.d!)).toBe('(2, −2, 4)')
    expect(qVec(r.xp!)).toBe('(2, −2, 4, 0)')
    expect(r.solvable).toBe(true)
  })
  it('preset 5: same six steps, d = (−3, 2, 1), row 3 reads 0 = 1', () => {
    const r = run(5)
    expect(r.steps).toHaveLength(6)
    expect(qVec(r.d!)).toBe('(−3, 2, 1)')
    expect([r.solvable, r.badRow, r.xp, r.checkXp]).toEqual([false, 3, null, null])
  })
  it('preset 6 (zero matrix): four no-pivot steps, specials e1..e4', () => {
    const r = run(6)
    expect(r.steps).toHaveLength(4)
    r.steps.forEach((s, i) => expect(s.text).toContain(`Column ${i + 1}: no nonzero entry in rows 1 to 3. No pivot: column ${i + 1} is free.`))
    expect(r.steps[3].text.endsWith('Echelon form U reached (rank 0). Reduced row echelon form R reached.')).toBe(true)
    expect(r.r).toBe(0)
    expect(vecs(r.specials)).toEqual(['(1, 0, 0, 0)', '(0, 1, 0, 0)', '(0, 0, 1, 0)', '(0, 0, 0, 1)'])
    expect(qVec(r.xp!)).toBe('(0, 0, 0, 0)')
    expect(r.checkFactor).toBe(true)
  })
  it('without b there is no d, solvability or x_p; without carrying b the array has 4 columns', () => {
    const r = run(1, false)
    expect([r.d, r.solvable, r.xp]).toEqual([null, null, null])
    expect(r.W0[0]).toHaveLength(4)
  })
  it('every preset: R is reduced, A s = 0, A = C R0, never NaN', () => {
    for (let i = 1; i <= 6; i++) {
      const r = run(i)
      expect(r.checkSpecials && r.checkFactor).toBe(true)
      expect(JSON.stringify(r.steps.map((s) => s.W))).not.toContain('null')
      expect(r.steps.every((s) => s.text.endsWith('.'))).toBe(true)
    }
  })
  it('qNum', () => expect(qNum(q(-3, 4))).toBe(-0.75))
})

const explore = (A: Mat22, b: [number, number]) => analyzeExplorer(A, b)

describe('UC01 ch5 — i5-2 explorer (ch05_verify.py)', () => {
  it('default: rank 1, pivot column 1, k = 2, s = (−2, 1), x_p = (4, 0)', () => {
    const e = explore([[1, 2], [2, 4]], [4, 8])
    expect([e.r, e.pivotCol, e.k, e.t]).toEqual([1, 1, 2, 4])
    expect(e.s).toEqual([-2, 1])
    expect(e.xp).toEqual([4, 0])
    expect(e.solvable).toBe(true)
    expect(e.cross).toBe(0)
    expect(e.xRow![0]).toBeCloseTo(0.8, 12)
    expect(e.xRow![1]).toBeCloseTo(1.6, 12)
    expect(e.normXp!.toFixed(3)).toBe('4.000')
    expect(e.normXRow!.toFixed(3)).toBe('1.789')
    for (const c of [-4, 0, 1.7, 4]) expect(applyA([[1, 2], [2, 4]], solutionAt(e, c)!)).toEqual([expect.closeTo(4, 12), expect.closeTo(8, 12)])
  })
  it('preset 2: b off the line, p1·b2 − p2·b1 = −1', () => {
    const e = explore([[1, 2], [2, 4]], [4, 7])
    expect(e.solvable).toBe(false)
    expect(e.cross).toBe(-1)
  })
  it('preset 3: rank 2, x = (1, 1), det 5', () => {
    const e = explore([[2, 1], [1, 3]], [3, 4])
    expect([e.r, e.det]).toEqual([2, 5])
    expect(e.xUnique).toEqual([1, 1])
  })
  it('preset 4: zero first column, pivot column 2, s = (1, 0), x_p = (0, 3), x_p is shortest', () => {
    const e = explore([[0, 1], [0, 2]], [3, 6])
    expect([e.r, e.pivotCol, e.t]).toEqual([1, 2, 3])
    expect(e.s).toEqual([1, 0])
    expect(e.xp).toEqual([0, 3])
    expect(e.xRow).toEqual([0, 3])
  })
  it('preset 5 (Exercise 7)', () => {
    const e = explore([[2, 1], [4, 2]], [4, 8])
    expect(e.k).toBe(0.5)
    expect(e.s).toEqual([-0.5, 1])
    expect(e.xp).toEqual([2, 0])
    expect(e.xRow![0]).toBeCloseTo(1.6, 12)
    expect(e.xRow![1]).toBeCloseTo(0.8, 12)
    expect(e.normXp!.toFixed(3)).toBe('2.000')
    expect(e.normXRow!.toFixed(3)).toBe('1.789')
  })
  it('preset 6 and rank 0 with b ≠ 0', () => {
    const e = explore([[0, 0], [0, 0]], [0, 0])
    expect([e.r, e.solvable]).toEqual([0, true])
    expect(explore([[0, 0], [0, 0]], [1, 0]).solvable).toBe(false)
  })
  it('snap projects b onto C(A); rank 0 → 0; rank 2 unchanged; window fit', () => {
    const bs = snapToColumnSpace([[1, 2], [2, 4]], [4, 7])
    expect(bs[0]).toBeCloseTo(3.6, 12)
    expect(bs[1]).toBeCloseTo(7.2, 12)
    expect(explore([[1, 2], [2, 4]], bs).solvable).toBe(true)
    expect(snapToColumnSpace([[0, 0], [0, 0]], [3, 3])).toEqual([0, 0])
    expect(snapToColumnSpace([[2, 1], [1, 3]], [3, 4])).toEqual([3, 4])
    expect(fitToWindow([6, 12])).toEqual([5, 10])
    expect(fitToWindow([1, 2])).toEqual([1, 2])
  })
  it('all presets are consistent with their stated outcome', () => {
    expect(EXPLORER_PRESETS.map((p) => explore(p.A, p.b).solvable)).toEqual([true, false, true, true, true, true])
  })
})

describe('UC01 ch5 — f5-1 / f5-2', () => {
  it('f5-1 panels', () => {
    expect(F51_PANEL1.pivots).toEqual([[1, 1], [2, 3]])
    expect(typicalEchelonCells(F51_PANEL2)).toEqual([
      ['p', '•', '•', '•', '•', '•', '•', '•'],
      ['0', '0', 'p', '•', '•', '•', '•', '•'],
      ['0', '0', '0', 'p', '•', '•', '•', '•'],
      ['0', '0', '0', '0', '0', '0', 'p', '•'],
      ['0', '0', '0', '0', '0', '0', '0', '0'],
    ])
    expect(F51_PANEL2.free).toEqual([2, 5, 6, 8])
  })
  it('f5-2 cases follow Theorem 5.7', () => {
    expect(solutionCase(3, 3, 3)).toBe('one')
    expect(solutionCase(2, 4, 2)).toBe('zero-or-one')
    expect(solutionCase(2, 2, 4)).toBe('infinite')
    expect(solutionCase(2, 3, 4)).toBe('zero-or-infinite')
    expect(F52_PANELS).toHaveLength(4)
  })
})

describe('UC01 ch5 — f5-3 network', () => {
  it('B from the edge list, special solutions solve B y = 0', () => {
    expect(balanceMatrix(F53_EDGES, 4)).toEqual(F53_B)
    for (const s of F53_SPECIALS) expect(F53_B.map((row) => row.reduce((t, a, j) => t + a * s[j], 0))).toEqual([0, 0, 0, 0])
  })
  it('loop flows follow the listed loops', () => {
    const f = loopFlow(F53_SPECIALS[1]).map((x) => `${x.from}>${x.to}`)
    // loop 1 → 3 → 4 → 2 → 1: e2 (1→3), e5 (3→4), e4 reversed (4→2), e1 reversed (2→1)
    expect(new Set(f)).toEqual(new Set(['2>1', '1>3', '4>2', '3>4']))
    expect(new Set(loopFlow(F53_SPECIALS[0]).map((x) => `${x.from}>${x.to}`))).toEqual(new Set(['1>2', '3>1', '2>3']))
    expect(new Set(loopFlow(F53_SPECIALS[2]).map((x) => `${x.from}>${x.to}`))).toEqual(new Set(['2>1', '4>2', '1>4']))
  })
  it('shorten stops before the node', () => {
    const [a, b] = shorten([0, 0], [6, 0])
    expect([a, b]).toEqual([[0.25, 0], [5.75, 0]])
  })
})
