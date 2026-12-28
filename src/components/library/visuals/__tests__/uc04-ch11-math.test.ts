import { describe, expect, it } from 'vitest'
import {
  BLOCK_TINY,
  BLOCK_ZERO,
  F111_CELL_AREA,
  F111_ELLIPSE_AREA,
  F111_IMAGE_AREA,
  F112_CELL_AREA,
  F112_PARALLELOGRAM_AREA,
  F113_CELL_AREA,
  F113_RINGS,
  I111_DEFAULT,
  applyLin,
  cellBoundaryImage,
  cellBounds,
  detLin,
  diskHalfChord,
  f111Image,
  f112Image,
  f114Entry,
  f114Exit,
  f114Hyperbola,
  isSingular,
  jacobian,
  leavesView,
  linReadout,
  m1CentredArea,
  mapXY,
  microscope,
  microscopeWindow,
  partials,
  polygonArea,
  rectCorners,
  sig,
  swapRows,
  UNIT_SQUARE,
  type MapId,
} from '../uc04/math-ch11'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)
const pt = (p: [number, number], x: number, y: number, tol = 1e-9) => {
  close(p[0], x, tol)
  close(p[1], y, tol)
}

describe('f11-1 stretch', () => {
  it('cell areas and the ellipse', () => {
    close(F111_CELL_AREA, 0.0625)
    close(F111_IMAGE_AREA, 0.375)
    close(F111_ELLIPSE_AREA, 6 * Math.PI)
    close(F111_ELLIPSE_AREA, 18.85, 5e-3)
    pt(f111Image([0.5, 0.5]), 1.5, 1)
    close(diskHalfChord(0.5), Math.sqrt(0.75))
    expect(diskHalfChord(1)).toBe(0)
  })
})

describe('i11-1 linear change of variables', () => {
  const m = I111_DEFAULT.m
  it('default readouts', () => {
    expect(detLin(m)).toBe(-3)
    const R = linReadout(m, 1, 0.5)
    expect(R.det).toBe(-3)
    expect(R.unitArea).toBe(3)
    close(R.rectArea, 0.5)
    close(R.imageArea, 1.5)
    close(R.ratio ?? NaN, 3)
    expect(R.orientation).toBe('reversed')
  })
  it('default images of the unit square and of the rectangle', () => {
    const img = UNIT_SQUARE.map((p) => applyLin(m, p))
    expect(img).toEqual([[0, 0], [1, 1], [3, 0], [2, -1]])
    const r = rectCorners(-1.5, 0.5, 1, 0.5).map((p) => applyLin(m, p))
    pt(r[0], -0.5, -2)
    pt(r[1], 0.5, -1)
    pt(r[2], 1.5, -1.5)
    pt(r[3], 0.5, -2.5)
    close(polygonArea(r), 1.5)
    close(polygonArea(img), 3)
  })
  it('ratio equals |det| for any rectangle and any matrix', () => {
    for (const mm of [{ a: 2, b: -1, c: 0.5, d: 3 }, { a: -3, b: 0.7, c: 1.1, d: -2 }]) {
      const r = rectCorners(0.3, -1.2, 1.7, 0.4).map((p) => applyLin(mm, p))
      close(polygonArea(r) / (1.7 * 0.4), Math.abs(detLin(mm)), 1e-12)
    }
  })
  it('singular matrices: zero areas, no ratio, no NaN', () => {
    const s = { a: 1, b: 2, c: 2, d: 4 }
    expect(isSingular(s)).toBe(true)
    const R = linReadout(s, 1, 0.5)
    expect(R.ratio).toBeNull()
    expect(R.imageArea).toBe(0)
    expect(R.orientation).toBe('collapsed')
    expect(linReadout({ a: 0, b: 0, c: 0, d: 0 }, 1, 1).det).toBe(0)
  })
  it('swap rows flips the determinant sign; view check', () => {
    expect(swapRows(m)).toEqual({ a: 1, b: -1, c: 1, d: 2 })
    expect(detLin(swapRows(m))).toBe(3)
    expect(leavesView([[0, 0], [3, 0]])).toBe(false)
    expect(leavesView([[0, 0], [9, 0]])).toBe(true)
  })
})

describe('f11-2 curved cell and its parallelogram', () => {
  it('corners, partial derivatives and areas', () => {
    pt(f112Image(1, 0.5), 0.75, 1)
    pt(f112Image(1.2, 0.5), 1.19, 1.2)
    pt(f112Image(1, 0.7), 0.51, 1.4)
    pt(f112Image(1.2, 0.7), 0.95, 1.68)
    const p = partials('M1', 1, 0.5)
    expect([p.xu, p.yu, p.xv, p.yv, p.J]).toEqual([2, 1, -1, 2, 5])
    close(F112_PARALLELOGRAM_AREA, 0.2)
    close(F112_CELL_AREA, 0.25227, 1e-5)
    const poly = cellBoundaryImage('M1', { u: [1, 1.2], v: [0.5, 0.7] }, 400)
    close(polygonArea(poly), F112_CELL_AREA, 1e-6)
  })
})

describe('i11-2 Jacobian microscope', () => {
  it('default M1 centred: exact 0.20107, ratio 1.0053, error 0.53%', () => {
    const M = microscope('M1', 1, 0.5, 0.2, 'centre')
    expect(M.blocked).toBeNull()
    pt(M.xy, 0.75, 1)
    close(M.J, 5)
    close(M.predicted, 0.2)
    expect(sig(M.exact, 5)).toBe('0.20107')
    expect(sig(M.predicted, 4)).toBe('0.2000')
    close(M.exact, m1CentredArea(1, 0.5, 0.2), 2e-5)
    close(M.ratio ?? NaN, 1.0053, 5e-5)
    close(M.relErrPct ?? NaN, 0.53, 5e-3)
    expect(M.orientation).toBe('kept')
  })
  it('corner anchor: exact 0.25227, ratio 1.2613', () => {
    const M = microscope('M1', 1, 0.5, 0.2, 'corner')
    expect(sig(M.exact, 5)).toBe('0.25227')
    close(M.ratio ?? NaN, 1.2613, 5e-5)
  })
  it('M2 and M3 centred cells have ratio 1 (J linear in u), M3 reversed', () => {
    for (const id of ['M2', 'M3'] as MapId[]) {
      const M = microscope(id, 1.3, -0.4, 0.3, 'centre')
      close(M.ratio ?? NaN, 1, 1e-4)
    }
    expect(microscope('M3', 1, 0.5, 0.2, 'centre').orientation).toBe('reversed')
    close(jacobian('M3', 0.7, 0.2), -1.4)
    close(jacobian('M2', 0.7, 0.2), 0.7)
  })
  it('the ratio tends to 1 as h shrinks (centre error O(h²), corner error O(h))', () => {
    const e = (anchor: 'centre' | 'corner', h: number) => Math.abs((microscope('M1', 1, 0.5, h, anchor).ratio ?? NaN) - 1)
    expect(e('centre', 0.05) / e('centre', 0.1)).toBeLessThan(0.3)
    expect(e('corner', 0.05) / e('corner', 0.1)).toBeGreaterThan(0.4)
    expect(e('corner', 0.05) / e('corner', 0.1)).toBeLessThan(0.6)
    expect(e('corner', 0.01)).toBeLessThan(0.07)
  })
  it('a cell that reaches u = 0 is blocked, with no numbers', () => {
    const c = microscope('M1', 0.2, 0, 0.5, 'centre')
    expect(c.blocked).toBe(BLOCK_ZERO)
    expect(c.ratio).toBeNull()
    expect(microscope('M2', 0.26, 0, 0.5, 'centre').blocked).toBeNull()
    expect(microscope('M1', 0.2, 0, 0.3, 'centre').blocked).toBeNull()
    expect(BLOCK_TINY.length).toBeGreaterThan(5)
  })
  it('cell bounds and window', () => {
    expect(cellBounds('centre', 1, 0.5, 0.2)).toEqual({ u: [0.9, 1.1], v: [0.4, 0.6] })
    expect(cellBounds('corner', 1, 0.5, 0.2)).toEqual({ u: [1, 1.2], v: [0.5, 0.7] })
    const w = microscopeWindow([0.75, 1], 5, 0.2)
    close(w.x[1] - w.x[0], 6 * 0.2 * Math.sqrt(5))
    const small = microscopeWindow([0, 0], 0.1, 0.1)
    close(small.x[1] - small.x[0], 0.6)
    pt(mapXY('M3', 1, 0), 1, 1)
  })
  it('number formatting', () => {
    expect(sig(0.2, 4)).toBe('0.2000')
    expect(sig(NaN, 4)).toBe('—')
  })
})

describe('f11-3 polar map', () => {
  it('areas', () => {
    close(F113_CELL_AREA, 0.3927, 1e-4)
    expect(F113_RINGS.map((a) => a.toFixed(3))).toEqual(['0.098', '0.295', '0.491', '0.687'])
    close(2 * F113_RINGS.reduce((s, a) => s + a, 0), Math.PI * 4 / 4 * 1, 1e-9) // two halves of a quarter disk of radius 2: π
    close(jacobian('M2', 0, 1), 0)
  })
})

describe('f11-4 hyperbolic slices', () => {
  it('entry and exit points; slices stay on xy = v', () => {
    pt(f114Entry(1), 0.5, 2)
    pt(f114Exit(1), 1, 1)
    pt(f114Hyperbola(1.5, 0), 0.75, 2)
    pt(f114Hyperbola(1.5, 1), 1, 1.5)
    for (const v of [0.25, 1, 1.75]) for (const t of [0, 0.3, 0.9, 1]) { const p = f114Hyperbola(v, t); close(p[0] * p[1], v) }
    // the hyperbola xy = 2 touches only the corner (1, 2)
    pt(f114Hyperbola(2, 0), 1, 2)
    pt(f114Hyperbola(2, 1), 1, 2)
  })
})
