import { describe, expect, it } from 'vitest'
import { bifF, bifRoots, bifurcationPoints, classifyRoots, criticalPoints, EQ61, F61_EXTREMA, f61, f61InflectionTime, F62_SHIFT, linErrClosedPct, linInfo, logistic, logisticInflectionTime, logisticTimeAt, noCriticalText, rising, solutionThrough, solutionTypes, squareSol, squareTimeAt, traceAuto, uExact, uLinear } from '../uc05/math-ch06'

const close = (a: number, b: number, tol = 1e-9) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC05 ch6 — f6-1 x\' = (x + 1)(x − 2)(x − 4)', () => {
  it('extrema of f at 0.2137 (f = 8.2088) and 3.1196 (f = −4.0607)', () => {
    close(F61_EXTREMA[0], 0.2137, 5e-5)
    close(F61_EXTREMA[1], 3.1196, 5e-5)
    close(f61(F61_EXTREMA[0]), 8.2088, 5e-5)
    close(f61(F61_EXTREMA[1]), -4.0607, 5e-5)
  })
  it('critical points: −1 unstable, 2 stable, 4 unstable', () => {
    const c = classifyRoots(f61, [-1, 2, 4])
    expect(c.map((p) => p.type)).toEqual(['unstable', 'stable', 'unstable'])
  })
  it('RK4 solutions rise/fall toward 2, leave the window near 4 and −1, and stay at equilibria', () => {
    expect([-0.5, 0.5, 1.5, 4.3].map(rising)).toEqual([true, true, true, true])
    expect([3, 3.5, -1.3].map(rising)).toEqual([false, false, false])
    close(traceAuto(f61, 0, -0.5, 3, -2.5, 5.5).pts.at(-1)![1], 2, 1e-3)
    close(traceAuto(f61, 0, 3.5, 3, -2.5, 5.5).pts.at(-1)![1], 2, 1e-3)
    const up = traceAuto(f61, 0, 4.3, 3, -2.5, 5.5)
    expect(up.left).toBe(true)
    expect(up.pts.at(-1)![1]).toBe(5.5)
    const down = traceAuto(f61, 0, -1.3, 3, -2.5, 5.5)
    expect(down.left).toBe(true)
    expect(down.pts.at(-1)![1]).toBe(-2.5)
    const eq = traceAuto(f61, 0, 2, 3, -2.5, 5.5)
    expect(eq.left).toBe(false)
    close(eq.pts.at(-1)![1], 2)
  })
  it('inflection crossings exist for the curves from −0.5 and 3.5', () => {
    const t1 = f61InflectionTime(-0.5, F61_EXTREMA[0])
    const t2 = f61InflectionTime(3.5, F61_EXTREMA[1])
    expect(t1).not.toBeNull()
    expect(t2).not.toBeNull()
    expect(t1 as number).toBeGreaterThan(0)
    expect(t2 as number).toBeGreaterThan(0)
  })
})

describe('UC05 ch6 — f6-2 logistic y\' = 0.4(1 − y/1000)y', () => {
  it('half-capacity crossing times: 5.493 (y0 = 100), 7.361 (50), 2.118 (300); shift 1.868', () => {
    close(logisticTimeAt(100, 500) as number, 5.493, 5e-4)
    close(logisticTimeAt(50, 500) as number, 7.361, 5e-4)
    close(logisticTimeAt(300, 500) as number, 2.118, 5e-4)
    close(F62_SHIFT, 1.868, 5e-4)
    close(logisticTimeAt(100, 100) as number, 0)
    close(logisticTimeAt(50, 100) as number, 1.868, 5e-4)
  })
  it('the formula matches y(0) = y0, and above-capacity solutions (C = −1/3) have no inflection and no crossing of 500', () => {
    for (const y0 of [50, 100, 300, 700, 1500]) close(logistic(y0, 0), y0, 1e-9)
    expect(logisticTimeAt(1500, 500)).toBeNull()
    expect(logisticInflectionTime(1500)).toBeNull()
    expect(logisticInflectionTime(700)).toBeNull()
    close(logisticInflectionTime(100) as number, 5.493, 5e-4)
  })
})

describe('UC05 ch6 — f6-3 / i6-1 bifurcation of y\' = (1 − y)y − a', () => {
  it('a = 0: 0 unstable and 1 stable (5 types); a = 0.21: 0.3 and 0.7; a = 1/4: 0.5 semistable (3 types); a = 0.3: none (1 type)', () => {
    const eq = EQ61[0]
    const c0 = criticalPoints(eq, 0)
    expect(c0.map((c) => c.type)).toEqual(['unstable', 'stable'])
    close(c0[0].y, 0)
    close(c0[1].y, 1)
    expect(solutionTypes(c0.length)).toBe(5)
    const c21 = criticalPoints(eq, 0.21)
    close(c21[0].y, 0.3)
    close(c21[1].y, 0.7)
    expect(c21.map((c) => c.type)).toEqual(['unstable', 'stable'])
    const c25 = criticalPoints(eq, 0.25)
    expect(c25).toEqual([{ y: 0.5, type: 'semistable' }])
    expect(solutionTypes(1)).toBe(3)
    expect(criticalPoints(eq, 0.3)).toEqual([])
    expect(solutionTypes(0)).toBe(1)
    expect(bifRoots(0.3)).toEqual([])
    close(bifF(0.5, 0.25), 0)
  })
  it('equation 2: A = 1 gives 0.5 semistable; A = 1.25 gives 0.25 unstable and 1 stable', () => {
    const eq = EQ61[1]
    expect(criticalPoints(eq, 1)).toEqual([{ y: 0.5, type: 'semistable' }])
    const c = criticalPoints(eq, 1.25)
    close(c[0].y, 0.25)
    close(c[1].y, 1)
    expect(c.map((p) => p.type)).toEqual(['unstable', 'stable'])
  })
  it('equations 3–5: a y + 1 has none at a = 0 (worded); a + y² at a = 0 is semistable; the cubic has three points', () => {
    expect(noCriticalText(EQ61[2], 0)).toBe('No critical points (x′ = 1)')
    expect(noCriticalText(EQ61[3], 0.5)).toContain('increasing')
    expect(criticalPoints(EQ61[3], 0)).toEqual([{ y: 0, type: 'semistable' }])
    expect(criticalPoints(EQ61[3], -1).map((c) => c.type)).toEqual(['stable', 'unstable'])
    expect(criticalPoints(EQ61[4], 0).map((c) => c.type)).toEqual(['unstable', 'stable', 'unstable'])
    expect(criticalPoints(EQ61[2], 1)).toEqual([{ y: -1, type: 'unstable' }])
  })
  it('bifurcation points include the tangent point; solutions through a click stay in the window or report an exit', () => {
    const pts = bifurcationPoints(EQ61[0])
    expect(pts.some((p) => p.a === 0.25 && Math.abs(p.y - 0.5) < 1e-9 && p.type === 'semistable')).toBe(true)
    expect(bifurcationPoints(EQ61[4])).toEqual([])
    const s = solutionThrough(EQ61[3], 1, 5, 0)
    expect(s.exits.length).toBeGreaterThan(0)
    for (const [, y] of s.pts) expect(Number.isFinite(y)).toBe(true)
  })
})

describe('UC05 ch6 — f6-4 blow-up', () => {
  it('y\' = y² blows up at T = 1/y0; y0 = 2 → 5 at t = 0.4; y\' = y reaches 10 from 2 at ln 5', () => {
    close(squareSol(2, 0), 2)
    close(squareTimeAt(2, 10), 0.4)
    close(squareTimeAt(1, 10), 0.9)
    close(squareTimeAt(0.5, 10), 1.9)
    close(Math.log(5), 1.609, 5e-4)
    expect(squareSol(1, 0.999)).toBeGreaterThan(900)
  })
})

describe('UC05 ch6 — i6-2 linearization of u\' = −u/2 − u²', () => {
  it('b = 0.05: s = 1 → exact 0.0292, linear 0.0303, error 3.9%; s = 2 → 0.0173, 0.0184, 6.3%', () => {
    const a = linInfo(0.05, 1)
    close(a.exact as number, 0.0292, 5e-5)
    close(a.linear, 0.0303, 5e-5)
    close(a.errPct as number, 3.9, 0.05)
    const b = linInfo(0.05, 2)
    close(b.exact as number, 0.0173, 5e-5)
    close(b.linear, 0.0184, 5e-5)
    close(b.errPct as number, 6.3, 0.05)
  })
  it('b = 0.25, s = 1: exact 0.1267, linear 0.1516, error 19.7%; the quotient equals the closed form 200 b (1 − e^(−s/2))', () => {
    const c = linInfo(0.25, 1)
    close(c.exact as number, 0.1267, 5e-5)
    close(c.linear, 0.1516, 5e-5)
    close(c.errPct as number, 19.7, 0.05)
    for (const b of [-0.45, -0.2, 0.05, 0.5]) for (const s of [0.5, 1, 6]) {
      if (b < 0) continue
      close(linInfo(b, s).errPct as number, linErrClosedPct(b, s), 1e-7)
    }
  })
  it('equilibrium b = 0 gives the zero solution and no percentage; a vanishing denominator is undefined, not Infinity', () => {
    const z = linInfo(0, 3)
    expect(z.atEquilibrium).toBe(true)
    expect(z.exact).toBe(0)
    expect(z.errPct).toBeNull()
    close(uExact(0.5, 0) as number, 0.5)
    close(uLinear(0.5, 0), 0.5)
    expect(Number.isFinite(uExact(-0.45, 6) ?? 0)).toBe(true)
  })
})
