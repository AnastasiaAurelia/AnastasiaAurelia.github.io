import { describe, expect, it } from 'vitest'
import {
  AXIS_TEXT,
  F101_HEIGHTS,
  F101_SUM,
  F101_VOLUME,
  F103_LEFT,
  F103_RIGHT,
  F104_CELL,
  F104_INSET,
  F105_COM,
  F105_MASS,
  F105_SHIFT,
  PRESETS,
  REGION_AREA,
  axisCase,
  columnHeights,
  f103Horizontal,
  f103Vertical,
  iCm,
  iParallel,
  iRatio,
  polarCell,
  regionPolygon,
  riemannError,
  riemannSeries,
  riemannSum,
  showsSqueeze,
  simpson,
  stripeEnds,
  stripeIsPoint,
  stripeLength,
  stripeSpec,
  sweptNumeric,
  sweptPolygon,
  triangleMoments,
  type Order,
  type RegionId,
} from '../uc04/math-ch10'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)
const [P1, P2, P3] = PRESETS

describe('i10-1 Riemann sums (spec readouts)', () => {
  it('default state: preset 1, lower-left, N = 4', () => {
    close(riemannSum(P1.f, 'll', 4), 0.140625)
    close(P1.exact - riemannSum(P1.f, 'll', 4), 0.109375)
  })
  it('upper-right, centre and the other presets', () => {
    close(riemannSum(P1.f, 'ur', 4), 0.390625)
    for (const n of [1, 2, 4, 7, 40]) close(riemannSum(P1.f, 'c', n), 0.25, 1e-12)
    close(riemannSum(P2.f, 'c', 4), 0.34375)
    close(P2.exact - riemannSum(P2.f, 'c', 4), -0.010417, 1e-6)
    close(riemannSum(P3.f, 'll', 4), 1.625)
    close(riemannSum(P3.f, 'ur', 4), 1.375)
  })
  it('exact values and N = 1', () => {
    expect([P1.exact, P2.exact, P3.exact]).toEqual([0.25, 1 / 3, 1.5])
    close(riemannSum(P1.f, 'll', 1), 0)
    close(riemannSum(P1.f, 'ur', 1), 1)
  })
  it('converges to the exact value and brackets it for the increasing preset 1', () => {
    for (const [P, rule] of [[P1, 'll'], [P2, 'c'], [P3, 'll']] as const) close(riemannSum(P.f, rule, 400), P.exact, 2e-3)
    const lo = riemannSeries(P1.f, 'll')
    const hi = riemannSeries(P1.f, 'ur')
    expect(lo.length).toBe(40)
    lo.forEach((v, k) => {
      expect(v).toBeLessThanOrEqual(0.25 + 1e-12)
      expect(hi[k]).toBeGreaterThanOrEqual(0.25 - 1e-12)
    })
  })
  it('"exact for this rule" only for the linear centre sums', () => {
    expect(riemannError(P1.exact, riemannSum(P1.f, 'c', 9)).isExact).toBe(true)
    expect(riemannError(P3.exact, riemannSum(P3.f, 'c', 9)).isExact).toBe(true)
    expect(riemannError(P2.exact, riemannSum(P2.f, 'c', 9)).isExact).toBe(false)
    expect(riemannError(P1.exact, riemannSum(P1.f, 'll', 9)).isExact).toBe(false)
  })
  it('column heights are the sample values; squeeze flag', () => {
    expect(columnHeights(P1.f, 'll', 4)[3][2]).toBeCloseTo(0.75 * 0.5)
    expect(showsSqueeze(1, 'll')).toBe(true)
    expect(showsSqueeze(2, 'll')).toBe(false)
    expect(showsSqueeze(1, 'c')).toBe(false)
  })
})

describe('f10-1 sixteen columns', () => {
  it('heights and sum', () => {
    close(F101_HEIGHTS[0][0], 0.96875)
    close(F101_HEIGHTS[1][1], 0.71875)
    close(F101_HEIGHTS[2][2], 0.21875)
    close(F101_HEIGHTS[3][3], -0.53125)
    close(F101_HEIGHTS[0][3], 0.21875)
    close(F101_SUM, 5.5)
    close(F101_VOLUME, 0.34375)
  })
})

describe('i10-2 stripes', () => {
  const sp = (r: RegionId, o: Order) => stripeSpec(r, o)
  it('default: A, dy dx, s = 1', () => {
    const s = sp('A', 'dydx')
    expect(s.mid).toBe(1)
    close(s.lo(1), 1)
    close(s.hi(1), 2)
    close(stripeLength(s, 1), 1)
    close(s.swept(1), 2 / 3)
    expect(s.pieces).toBe(1)
    close(REGION_AREA.A, 4 / 3)
    close(s.swept(2), 4 / 3)
  })
  it('A, dx dy, s = 2', () => {
    const s = sp('A', 'dxdy')
    close(s.lo(2), 1)
    close(s.hi(2), Math.SQRT2)
    close(stripeLength(s, 2), 0.4142, 1e-4)
    close(s.swept(4), 4 / 3)
  })
  it('B has two pieces in dy dx and one in dx dy', () => {
    const s = sp('B', 'dydx')
    close(s.hi(0.5), 0.5)
    close(s.swept(0.5), 0.125)
    expect(s.pieces).toBe(2)
    expect(s.split).toBe(1)
    close(s.swept(2), 1)
    close(s.hi(1.5), 0.5)
    const t = sp('B', 'dxdy')
    expect(t.pieces).toBe(1)
    close(t.lo(0.25), 0.25)
    close(t.hi(0.25), 1.75)
    close(t.swept(1), 1)
  })
  it('C: y from 0.5 to 0.8660, area π/4 − 1/2', () => {
    for (const o of ['dydx', 'dxdy'] as Order[]) {
      const s = sp('C', o)
      close(s.lo(0.5), 0.5)
      close(s.hi(0.5), 0.8660254, 1e-6)
      close(stripeLength(s, 0.5), 0.366, 1e-3)
      close(s.swept(1), Math.PI / 4 - 0.5)
    }
    close(REGION_AREA.C, 0.285398, 1e-6)
  })
  it('length 0 at both ends of the outer range', () => {
    for (const [r, o, ends] of [['A', 'dydx', [0, 2]], ['B', 'dydx', [0, 2]], ['C', 'dydx', [0, 1]], ['C', 'dxdy', [0, 1]]] as const) {
      const s = sp(r, o)
      for (const e of ends) expect(stripeIsPoint(s, e)).toBe(true)
    }
    expect(stripeIsPoint(sp('A', 'dydx'), 1)).toBe(false)
  })
  it('closed-form swept area equals numerical integration of the length for every region and order', () => {
    for (const r of ['A', 'B', 'C'] as RegionId[])
      for (const o of ['dydx', 'dxdy'] as Order[]) {
        const s = sp(r, o)
        for (const f of [0.1, 0.37, 0.5, 0.9, 1]) {
          const v = s.range[0] + f * (s.range[1] - s.range[0])
          close(s.swept(v), sweptNumeric(s, v), 5e-4)
        }
        close(s.swept(s.range[1]), REGION_AREA[r], 1e-9)
      }
  })
  it('stripe ends and swept polygon', () => {
    expect(stripeEnds(sp('A', 'dydx'), 1)).toEqual([[1, 1], [1, 2]])
    const [e0, e1] = stripeEnds(sp('A', 'dxdy'), 2)
    close(e0[0], 1)
    close(e1[0], Math.SQRT2)
    expect(sweptPolygon(sp('A', 'dydx'), 0)).toEqual([])
    expect(sweptPolygon(sp('B', 'dydx'), 1.5).length).toBeGreaterThan(100)
    expect(regionPolygon('C').every((p) => Number.isFinite(p[0]) && Number.isFinite(p[1]))).toBe(true)
  })
})

describe('f10-3 triangle', () => {
  it('horizontal stripe lengths and inner integral', () => {
    expect([0.25, 0.5, 0.75].map((y) => f103Horizontal(y).length)).toEqual([1.5, 1, 0.5])
    close(simpson((y) => f103Horizontal(y).inner, 0, 1), 1)
  })
  it('vertical pieces add to the same answer', () => {
    expect([0.5, 1, 1.5].map((x) => f103Vertical(x).height)).toEqual([0.5, 1, 0.5])
    close(simpson((x) => f103Vertical(x).inner, 0, 1), F103_LEFT, 1e-12)
    close(simpson((x) => f103Vertical(x).inner, 1, 2), F103_RIGHT, 1e-12)
    close(F103_LEFT + F103_RIGHT, 1)
  })
})

describe('f10-4 polar cell', () => {
  it('areas and arcs', () => {
    close(F104_CELL.innerArc, 1)
    close(F104_CELL.outerArc, 1.25)
    close(F104_CELL.exact, 0.5625)
    close(F104_CELL.rDrDt, 0.5)
    close(F104_CELL.midR, 2.25)
    close(F104_CELL.midDrDt, 0.5625)
    close(F104_INSET.exact, 0.3125)
    close(polarCell(1, 1.0001, 0, 1).exact / (1.0001 - 1), 1, 1e-3)
  })
})

describe('f10-5 centre of mass', () => {
  it('mass, centroid shift and numerical moments', () => {
    close(F105_MASS, 1 / 3)
    close(F105_COM[0], 0.75)
    close(F105_COM[1], 0.375)
    close(F105_SHIFT[0], 0.0833333, 1e-6)
    close(F105_SHIFT[1], 0.0416667, 1e-6)
    const m = triangleMoments((x) => x)
    close(m.mass, 1 / 3, 2e-3)
    close(m.cx, 0.75, 2e-3)
    close(m.cy, 0.375, 2e-3)
    const u = triangleMoments(() => 1)
    close(u.cx, 2 / 3, 2e-3)
    close(u.cy, 1 / 3, 2e-3)
  })
})

describe('i10-3 parallel-axis theorem', () => {
  it('spec readouts', () => {
    close(iCm(1, 1), 0.5)
    close(iParallel(1, 1, 0), 0.5)
    close(iRatio(1, 0), 1)
    close(iParallel(1, 1, 1), 1.5)
    close(iRatio(1, 1), 3)
    close(iCm(2, 1.5), 2.25)
    close(2 * 4, 8)
    close(iParallel(2, 1.5, 2), 10.25)
  })
  it('I of a disc by direct integration about the point (d, 0)', () => {
    const M = 2
    const a = 1.5
    const d = 2
    // ∬ ((x − d)² + y²) dA · M/(πa²) in polar coordinates: ∫∫ (r² − 2 r d cosθ + d²) r dr dθ
    const inner = (t: number) => simpson((r) => (r * r - 2 * r * d * Math.cos(t) + d * d) * r, 0, a, 400)
    const I = (simpson(inner, 0, 2 * Math.PI, 400) * M) / (Math.PI * a * a)
    close(I, iParallel(M, a, d), 1e-6)
  })
  it('axis cases', () => {
    expect(axisCase(1, 0.5)).toBe('inside')
    expect(axisCase(1, 1)).toBe('rim')
    expect(axisCase(1, 2)).toBe('outside')
    expect(AXIS_TEXT.rim).toBe('axis on the rim')
  })
})
