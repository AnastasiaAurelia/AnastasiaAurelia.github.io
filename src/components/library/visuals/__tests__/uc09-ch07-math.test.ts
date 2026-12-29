import { describe, expect, it } from 'vitest'
import {
  JORDAN_BP,
  clayCurve,
  jordanPiece,
  jordanShadow,
  jordanValue,
  polygonVertices,
  potteryFrame,
  potteryRows,
  POTTERY_CORNERS,
  POTTERY_DEFAULT,
  profitAt,
  solveJordan,
  solvePottery,
} from '../uc09/math-ch07'

const P = POTTERY_DEFAULT
const close = (a: number, b: number, d = 2) => expect(a).toBeCloseTo(b, d)

describe('UC09 ch07 pottery (parity with ch07_verify)', () => {
  it('f7-1 corners and profits', () => {
    const vs = polygonVertices(potteryRows(P))
    expect(vs).toEqual(POTTERY_CORNERS)
    expect(vs.map((v) => profitAt(P, v))).toEqual([0, 1350, 1710, 1620, 1260])
  })
  it('i7-1 defaults', () => {
    const r = solvePottery(P)
    expect(r.plan).toEqual([45, 10])
    close(r.z, 1710)
    expect(r.slack).toEqual([0, 5, 0])
    expect(r.binding).toEqual([true, false, true])
    expect(r.shadow).toEqual([12, 0, 6])
    expect(r.alternative).toBe(false)
    expect(r.degenerate).toBe(false)
  })
  it('i7-1 C = 140', () => {
    const r = solvePottery({ ...P, C: 140 })
    close(r.plan[0], 45)
    close(r.plan[1], 12.5)
    close(r.z, 1800)
    expect(r.shadow).toEqual([0, 18, 12])
  })
  it('i7-1 alternative optima at p2 = 60', () => {
    const r = solvePottery({ ...P, p2: 60 })
    close(r.z, 2100)
    expect(r.alternative).toBe(true)
    expect(r.ties).toEqual([
      [30, 20],
      [0, 35],
    ])
    expect(r.plan).toEqual([30, 20])
    expect(r.shadow).toEqual([null, null, null])
  })
  it('degenerate corner when three lines meet', () => {
    // clay 90 and rack 45 both pass through (45, 0), where x2 = 0 is also tight
    const r = solvePottery({ ...P, C: 90, p2: 10 })
    expect(r.plan).toEqual([45, 0])
    expect(r.degenerate).toBe(true)
  })
  it('clay curve is non-decreasing, concave, and finite', () => {
    const c = clayCurve(P)
    expect(c.length).toBe(321)
    expect(c[0]).toEqual([0, 0])
    close(c[240][1], 1710)
    for (let i = 1; i < c.length; i++) expect(c[i][1]).toBeGreaterThanOrEqual(c[i - 1][1] - 1e-9)
    expect(c.every((p) => Number.isFinite(p[1]))).toBe(true)
  })
  it('frame grows only when the region does not fit 75 x 45', () => {
    expect(potteryFrame(polygonVertices(potteryRows(P)))).toEqual({ x: 75, y: 45 })
    const big = { ...P, C: 160, L: 100, M: 80 }
    const f = potteryFrame(solvePottery(big).vertices)
    expect(f.x).toBeGreaterThanOrEqual(75)
    expect(f.y).toBeGreaterThan(45)
  })
  it('extreme slider corners stay finite', () => {
    for (const C of [60, 160])
      for (const L of [30, 100])
        for (const M of [20, 80])
          for (const [p1, p2] of [[10, 80], [80, 10], [80, 80], [10, 10]]) {
            const r = solvePottery({ C, L, M, p1, p2 })
            expect(Number.isFinite(r.z)).toBe(true)
            expect(r.slack.every((s) => s >= 0)).toBe(true)
          }
  })
})

describe('UC09 ch07 Jordan Alloy (parity with ch07_verify)', () => {
  it('t = 400 plan, slacks, contribution', () => {
    const r = solveJordan(400)
    close(r.z, 150838.71)
    ;[0, 903.23, 0, 774.19].forEach((v, i) => close(r.plan[i], v))
    close(r.slack[0], 122.58)
    close(r.slack[1], 0)
    close(r.slack[2], 0)
    close(r.used[0], 14800 / 31, 6)
  })
  it('check values of i7-2', () => {
    const z: Record<number, number> = { 0: 0, 100: 47000, 200: 87379.31, 300: 119322.58, 500: 182354.84, 600: 213870.97, 800: 248888.89, 1200: 248888.89 }
    for (const [t, v] of Object.entries(z)) close(solveJordan(Number(t)).z, v)
    const r200 = solveJordan(200)
    ;[0, 1448.28, 0, 137.93].forEach((v, i) => close(r200.plan[i], v))
    const r800 = solveJordan(800)
    ;[0, 0, 0, 1777.78].forEach((v, i) => close(r800.plan[i], v))
  })
  it('exact piecewise value equals the LP on a grid (breakpoints at 150, 4600/21, 6400/9)', () => {
    for (let t = 0; t <= 1200; t += 7) close(jordanValue(t), solveJordan(t).z, 6)
    for (const t of JORDAN_BP.slice(1)) close(jordanValue(t), solveJordan(t).z, 6)
  })
  it('pieces, slopes and validity', () => {
    const a = jordanPiece(400)
    expect([a.lo, a.hi]).toEqual([JORDAN_BP[2], JORDAN_BP[3]])
    close(a.slopeRight, 315.16)
    expect(a.breakpoint).toBe(false)
    const b = jordanPiece(150)
    expect(b.breakpoint).toBe(true)
    close(b.slopeLeft ?? NaN, 470)
    close(b.slopeRight, 337.59)
    const c = jordanPiece(219.05)
    expect(c.breakpoint).toBe(true)
    close(c.slopeLeft ?? NaN, 337.59)
    close(c.slopeRight, 315.16)
    const d = jordanPiece(711.11)
    expect(d.breakpoint).toBe(true)
    close(d.slopeRight, 0)
    expect(jordanPiece(900).hi).toBe(Infinity)
    expect(jordanPiece(100).slopeRight).toBe(470)
    expect(jordanPiece(200).slopeRight).toBeCloseTo(337.59, 2)
    expect(jordanPiece(0).breakpoint).toBe(false)
  })
  it('shadow prices at t = 400 (0, 9770/31, 960/31)', () => {
    expect(jordanShadow(400)).toEqual([0, 315.16, 30.97])
  })
  it('breakpoint values', () => {
    close(jordanValue(150), 70500)
    close(jordanValue(4600 / 21), 93809.52)
    close(jordanValue(6400 / 9), 248888.89)
  })
})
