import { describe, expect, it } from 'vitest'
import {
  analyzeForm,
  directionValue,
  evalPoly,
  F62_LEVELS,
  F63,
  F64_CANDIDATES,
  F64_EDGES,
  F64_LEVELS,
  F65_DATA,
  fitPoly,
  folium,
  foliumAbc,
  foliumFx,
  foliumFy,
  I61_PRESETS,
  lsBest,
  lsD,
  lsOutOfRange,
  lsResiduals,
  lsSums,
  polyD,
  quadForm,
  rect6,
  rect6Fx,
  rect6Fy,
  residualSquare,
  solveLinear,
  zeroLines,
} from '../uc04/math-ch06'
import { levelPointsRotating } from '../uc04/math-ch05'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC04 ch6 — f6-2 folium', () => {
  it('critical points (0,0) saddle f=0 and (2,2) minimum f=−8', () => {
    for (const [x, y] of [[0, 0], [2, 2]]) {
      close(foliumFx(x, y), 0)
      close(foliumFy(x, y), 0)
    }
    close(folium(2, 2), -8)
    const s = foliumAbc(0, 0)
    expect(s.A * s.C - s.B * s.B).toBeLessThan(0)
    const m = foliumAbc(2, 2)
    expect(m.A * m.C - m.B * m.B).toBeGreaterThan(0)
    expect(m.A).toBeGreaterThan(0)
  })
  it('the tip of the loop (3,3) lies on f = 0 and every labelled level gets a label point', () => {
    close(folium(3, 3), 0)
    const rest = F62_LEVELS.filter((c) => c !== 0)
    const pts = levelPointsRotating(folium, [-3, 4.5], [-3, 4.5], rest, [2, 2], [25, 145, 265, 85])
    expect(pts.map((p) => p.level)).toEqual(rest)
    for (const p of pts) close(folium(p.at[0], p.at[1]), p.level, 0.15)
  })
})

describe('UC04 ch6 — i6-1 quadratic form', () => {
  it('defaults a=1, b=4, c=3: A=2, B=4, C=6, AC−B²=−4, saddle, (x + 2.000y)² − 1.000y², zero lines x=−y and x=−3y', () => {
    const r = analyzeForm(1, 4, 3)
    expect([r.A, r.B, r.C, r.disc]).toEqual([2, 4, 6, -4])
    expect(r.kind).toBe('saddle')
    expect(r.completed).toBe('w = (x + 2.000y)² − 1.000y²')
    expect(r.zeroLines.map((l) => l.eq).sort()).toEqual(['x = −1.00y', 'x = −3.00y'])
    const l1 = r.zeroLines.find((l) => l.eq === 'x = −1.00y')!
    close(l1.angles[0], 135, 1e-9)
    close(l1.angles[1], 315, 1e-9)
    const l3 = r.zeroLines.find((l) => l.eq === 'x = −3.00y')!
    close(l3.angles[0], 161.5651, 1e-3)
    close(l3.angles[1], 341.5651, 1e-3)
    expect(directionValue(1, 4, 3, 0)).toBe(1)
  })
  it('presets: minimum, saddle, degenerate; maximum for a < 0', () => {
    const p = I61_PRESETS
    expect(analyzeForm(p.minimum.a, p.minimum.b, p.minimum.c).kind).toBe('minimum')
    expect(analyzeForm(p.saddle.a, p.saddle.b, p.saddle.c).kind).toBe('saddle')
    const d = analyzeForm(p.degenerate.a, p.degenerate.b, p.degenerate.c)
    expect(d.kind).toBe('degenerate')
    expect(d.label).toBe('degenerate: test fails')
    expect(d.zeroLines).toHaveLength(1)
    expect(d.note).toBe('degenerate: w vanishes on the line x = −1.00y')
    expect(analyzeForm(-2, 0, -3).kind).toBe('maximum')
    expect(analyzeForm(-2, 0, -3).zeroLines).toEqual([])
  })
  it('a = 0 uses the c-based forms; a = c = 0 gives the axes; all zero is worded', () => {
    const r = analyzeForm(0, 2, 1)
    expect(r.kind).toBe('saddle')
    expect(r.zeroLines.map((l) => l.eq).sort()).toEqual(['x = −0.50y', 'y = 0'].sort())
    expect(r.completed).toBe('w = (y + 1.000x)² − 1.000x²')
    const xy = analyzeForm(0, 3, 0)
    expect(xy.kind).toBe('saddle')
    expect(xy.note).toBe('w = bxy: saddle, zero lines are the axes')
    expect(xy.zeroLines.map((l) => l.eq).sort()).toEqual(['x = 0', 'y = 0'])
    expect(xy.completed).toBe('w = 3.000xy')
    const z = analyzeForm(0, 0, 0)
    expect(z.kind).toBe('zero')
    expect(z.note).toContain('identically 0')
    expect(z.zeroLines).toEqual([])
    const dy = analyzeForm(0, 0, 2)
    expect(dy.kind).toBe('degenerate')
    expect(dy.note).toBe('degenerate: w vanishes on the line y = 0')
    const dx = analyzeForm(2, 0, 0)
    expect(dx.note).toBe('degenerate: w vanishes on the line x = 0')
  })
  it('zero lines really are zeros of w, and no output contains NaN', () => {
    for (const [a, b, c] of [[1, 4, 3], [2, -3, 1], [0, 2, 1], [1, 2, 1], [-1, 5, 2], [0.3, 0, -0.7]]) {
      const w = quadForm(a, b, c)
      for (const l of zeroLines(a, b, c)) close(w(l.dir[0], l.dir[1]), 0, 1e-9)
      const r = analyzeForm(a, b, c)
      expect(JSON.stringify(r)).not.toMatch(/NaN|Infinity/)
    }
  })
  it('direction graph crosses zero four times for a saddle and never for a minimum', () => {
    const crossings = (a: number, b: number, c: number) => {
      let n = 0
      let prev = directionValue(a, b, c, 0.5)
      for (let d = 1.5; d < 360; d++) {
        const v = directionValue(a, b, c, d)
        if (Math.sign(v) !== Math.sign(prev)) n++
        prev = v
      }
      return n
    }
    expect(crossings(1, 4, 3)).toBe(4)
    expect(crossings(2, 6, 5)).toBe(0)
  })
})

describe('UC04 ch6 — f6-3 degenerate points', () => {
  it('all three have A = 2, B = 0, C = 0 at the origin and the quoted level crossings', () => {
    const h = 1e-4
    for (const p of F63) {
      close(p.f(0, 0), 0)
      close((p.f(h, 0) - 2 * p.f(0, 0) + p.f(-h, 0)) / (h * h), 2, 1e-3)
    }
    close(F63[0].f(0, 0.05 ** 0.25), 0.05, 1e-12)
    close(0.05 ** 0.25, 0.473, 5e-4)
    close(Math.sqrt(0.05), 0.2236, 5e-4)
    // zero level of g = x² − y⁴ is x = ±y²; of h = x² + y³ is x = ±(−y)^{3/2}
    close(F63[1].f(0.64, 0.8), 0, 1e-12)
    close(F63[2].f(Math.pow(4, 1.5), -4), 0, 1e-9)
    expect(F63.map((p) => p.inset(1))).toEqual([1, -1, 1])
    expect(F63.map((p) => p.inset(-1))).toEqual([1, -1, -1])
  })
})

describe('UC04 ch6 — f6-4 rectangle', () => {
  it('candidate values match f; global max 9 at (3,0), global min −1 at (1,1) by brute force', () => {
    for (const c of F64_CANDIDATES) close(rect6(c.at[0], c.at[1]), c.f)
    let lo = Infinity
    let hi = -Infinity
    let argLo: number[] = []
    let argHi: number[] = []
    for (let i = 0; i <= 300; i++) {
      for (let j = 0; j <= 200; j++) {
        const x = i / 100
        const y = j / 100
        const v = rect6(x, y)
        if (v < lo) {
          lo = v
          argLo = [x, y]
        }
        if (v > hi) {
          hi = v
          argHi = [x, y]
        }
      }
    }
    close(lo, -1, 1e-9)
    expect(argLo).toEqual([1, 1])
    close(hi, 9, 1e-9)
    expect(argHi).toEqual([3, 0])
    expect(Math.max(...F64_CANDIDATES.map((c) => c.f))).toBe(9)
    expect(Math.min(...F64_CANDIDATES.map((c) => c.f))).toBe(-1)
  })
  it('critical point, tangency at the edge minima and the edge restrictions', () => {
    close(rect6Fx(1, 1), 0)
    close(rect6Fy(1, 1), 0)
    close(rect6Fy(0, 0.5), 0)
    close(rect6Fx(2, 2), 0)
    close(F64_EDGES.bottom(1.7), rect6(1.7, 0))
    close(F64_EDGES.top(1.3), rect6(1.3, 2))
    close(F64_EDGES.left(0.8), rect6(0, 0.8))
    close(F64_EDGES.right(1.4), rect6(3, 1.4))
    expect(F64_LEVELS).toHaveLength(8)
  })
})

describe('UC04 ch6 — i6-2 least squares (Python parity)', () => {
  it('defaults: Σy = 16, Σxy = 47, D(1, 1) = 2, residuals 0, 0, 1, 1', () => {
    const y = [2, 3, 5, 6]
    const s = lsSums(y)
    expect([s.sx, s.sxx, s.sy, s.sxy]).toEqual([10, 30, 16, 47])
    expect(lsResiduals(1, 1, y)).toEqual([0, 0, 1, 1])
    expect(lsD(1, 1, y)).toBe(2)
  })
  it('best fit a* = 1.4, b* = 0.5, D_min = 0.2, ratio 10', () => {
    const y = [2, 3, 5, 6]
    const f = lsBest(y)
    close(f.a, 1.4)
    close(f.b, 0.5)
    close(f.dMin, 0.2)
    ;[0.1, -0.3, 0.3, -0.1].forEach((r, i) => close(f.residuals[i], r))
    close(lsD(1, 1, y) / f.dMin, 10)
    expect(f.collinear).toBe(false)
  })
  it('outlier y4 = 10: Σy = 20, Σxy = 63, a* = 2.6, b* = −1.5, residuals 0.9, −0.7, −1.3, 1.1, D_min = 4.2', () => {
    const y = [2, 3, 5, 10]
    const s = lsSums(y)
    expect([s.sy, s.sxy]).toEqual([20, 63])
    const f = lsBest(y)
    close(f.a, 2.6)
    close(f.b, -1.5)
    ;[0.9, -0.7, -1.3, 1.1].forEach((r, i) => close(f.residuals[i], r))
    close(f.dMin, 4.2)
  })
  it('best-fit is the minimum of D, and collinear data give D_min = 0 and the worded case', () => {
    const y = [2, 3, 5, 6]
    const f = lsBest(y)
    for (const [da, db] of [[0.01, 0], [-0.01, 0], [0, 0.01], [0, -0.01]]) expect(lsD(f.a + da, f.b + db, y)).toBeGreaterThan(f.dMin)
    const c = lsBest([1, 3, 5, 7])
    expect(c.collinear).toBe(true)
    close(c.a, 2)
    close(c.b, -1)
  })
  it('slider range check and the residual square geometry', () => {
    expect(lsOutOfRange(2.6, -1.5)).toBe(false)
    expect(lsOutOfRange(4.5, 0)).toBe(true)
    expect(lsOutOfRange(1, -5)).toBe(true)
    // point 3 (x = 3, y = 5) against the line y = x + 1 (prediction 4): square of side 1 to the right of the segment
    expect(residualSquare(2, 1, 1, [2, 3, 5, 6])).toEqual([[3, 4], [4, 4], [4, 5], [3, 5]])
    // point below the line: the square sits on the segment from y to ŷ
    expect(residualSquare(0, 1, 1, [0, 3, 5, 6])).toEqual([[1, 0], [3, 0], [3, 2], [1, 2]])
  })
})

describe('UC04 ch6 — f6-5 line and parabola (Python parity)', () => {
  it('least-squares line −0.4x + 3.2, D = 9.2; parabola 1.7 − 1.9x + 1.5x², D = 0.2; ratio 46', () => {
    const line = fitPoly(F65_DATA, 1)!
    const par = fitPoly(F65_DATA, 2)!
    close(line[0], 3.2, 1e-9)
    close(line[1], -0.4, 1e-9)
    close(par[0], 1.7, 1e-9)
    close(par[1], -1.9, 1e-9)
    close(par[2], 1.5, 1e-9)
    close(polyD(line, F65_DATA), 9.2, 1e-9)
    close(polyD(par, F65_DATA), 0.2, 1e-9)
    close(polyD(line, F65_DATA) / polyD(par, F65_DATA), 46, 1e-6)
    ;[5.1, 1.7, 1.3, 3.9].forEach((v, i) => close(evalPoly(par, F65_DATA[i][0]), v, 1e-9))
    close(1.9 / 3, 0.6333, 5e-4)
    close(evalPoly(par, 1.9 / 3), 1.098, 5e-4)
  })
  it('a singular system returns null', () => {
    expect(solveLinear([[1, 2], [2, 4]], [1, 2])).toBeNull()
    expect(fitPoly([[1, 1], [1, 2]], 1)).toBeNull()
  })
})
