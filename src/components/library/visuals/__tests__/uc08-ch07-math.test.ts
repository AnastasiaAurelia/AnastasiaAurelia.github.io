import { describe, expect, it } from 'vitest'
import {
  EPS,
  MSG_COLLAPSE,
  MSG_INFEASIBLE,
  MSG_ZERO,
  MSG_LIMIT,
  R2_BOUND,
  R2_NEUTRAL,
  RUN_LIMIT,
  bisectionQueries,
  det2,
  eig2,
  ellipsePts,
  ellipsoidUpdate,
  f72Floor,
  f72G,
  mahal,
  r2,
  rimPoints,
  runEllipsoid,
  semiAxes,
  symSqrt,
  type Sym,
  type V2,
} from '../uc08/math-ch07'
import {
  F73_BOX,
  F73_BASIC,
  F73_DEEP,
  F73_FSTAR,
  F73_FSTAR_BOX,
  F73_HITS_BASIC,
  F73_HITS_BOX,
  F73_HITS_DEEP,
  F73_HITVAL_BASIC,
  F73_HITVAL_BOX,
  F73_HITVAL_DEEP,
  F73_STEP,
  F75_ACTIVE,
  F75_ACTIVE_SKIPPED,
  F75_RANDOM,
  F75_RANDOM_SKIPPED,
} from '../uc08/data-ch07'

const d = (v: number, n = 4) => Number(v.toFixed(n))
const dv = (p: ArrayLike<number>, n = 4) => Array.from(p).map((v) => d(v, n))

describe('UC08 ch7 ellipse geometry', () => {
  it('eigen decomposition, semi-axes and square root', () => {
    const P: Sym = [5, 2, 2]
    const e = eig2(P)
    expect(d(e.l1)).toBe(6)
    expect(d(e.l2)).toBe(1)
    expect(dv(e.v1)).toEqual([0.8944, 0.4472])
    expect(dv(semiAxes(P))).toEqual([2.4495, 1])
    const B = symSqrt(P)
    expect(d(B[0] * B[0] + B[1] * B[1])).toBe(5)
    expect(d(B[0] * B[1] + B[1] * B[2])).toBe(2)
    expect(dv(semiAxes([2, 0.6, 1]))).toEqual([1.5103, 0.8479])
    expect(symSqrt([0, 0, 0])).toEqual([0, 0, 0])
  })
  it('every vertex of ellipsePts has Mahalanobis distance 1', () => {
    for (const z of ellipsePts([1, 1], [5, 2, 2], 24)) expect(mahal(z, [1, 1], [5, 2, 2])).toBeCloseTo(1, 10)
    expect(mahal([0, 0], [0, 0], [0, 0, 0])).toBe(Infinity)
  })
})

describe('UC08 ch7 f7-1 and the update formula', () => {
  it('panel A: unit disk cut by g = −e1', () => {
    const u = ellipsoidUpdate([0, 0], [1, 0, 1], [-1, 0], 0)
    expect(u.status).toBe('ok')
    expect(dv(u.x, 10)).toEqual([0.3333333333, 0])
    expect(d(u.P[0], 10)).toBeCloseTo(4 / 9, 10)
    expect(d(u.P[2], 10)).toBeCloseTo(4 / 3, 10)
    expect(Math.abs(u.P[1])).toBeLessThan(1e-12)
    expect(dv(semiAxes(u.P))).toEqual([1.1547, 0.6667])
    expect(mahal([1, 0], u.x, u.P)).toBeCloseTo(1, 12)
    expect(mahal([0, 1], u.x, u.P)).toBeCloseTo(1, 12)
    expect(mahal([0, -1], u.x, u.P)).toBeCloseTo(1, 12)
  })
  it('panel B: general ellipse, cut g = (1, 0)', () => {
    const u = ellipsoidUpdate([1, 1], [5, 2, 2], [1, 0], 0)
    expect(dv(u.x, 6)).toEqual([0.254644, 0.701858])
    expect(u.P[0]).toBeCloseTo(20 / 9, 12)
    expect(u.P[1]).toBeCloseTo(8 / 9, 12)
    expect(u.P[2]).toBeCloseTo(88 / 45, 12)
    expect(dv(u.tip, 5)[0]).toBe(-1.23607)
    expect(dv(u.tip, 6)[1]).toBe(0.105573)
    expect(mahal(u.tip, u.x, u.P)).toBeCloseTo(1, 12)
    const rim = rimPoints([1, 1], [5, 2, 2], [1, 0], 0) as [V2, V2]
    const ys = rim.map((p) => p[1]).sort((a, b) => a - b)
    expect(ys[0]).toBeCloseTo(1 - Math.sqrt(6 / 5), 12)
    expect(ys[1]).toBeCloseTo(1 + Math.sqrt(6 / 5), 12)
    for (const p of rim) {
      expect(p[0]).toBeCloseTo(1, 12)
      expect(mahal(p, [1, 1], [5, 2, 2])).toBeCloseTo(1, 12)
      expect(mahal(p, u.x, u.P)).toBeCloseTo(1, 12)
    }
    expect(Math.sqrt(det2(u.P) / det2([5, 2, 2]))).toBeCloseTo(R2_NEUTRAL, 12)
    expect(d(R2_NEUTRAL)).toBe(0.7698)
  })
  it('volume ratio depends only on α, not on θ or P (i7-1)', () => {
    const P: Sym = [2, 0.6, 1]
    for (const th of [0, 37, 123, 250]) {
      const g: V2 = [Math.cos((th * Math.PI) / 180), Math.sin((th * Math.PI) / 180)]
      for (const a of [0, 0.25, -0.3, 0.7]) {
        const u = ellipsoidUpdate([0, 0], P, g, a)
        expect(Math.sqrt(det2(u.P) / det2(P))).toBeCloseTo(r2(a), 12)
      }
    }
    expect(d(r2(0.25))).toBe(0.559)
    expect(d(R2_BOUND)).toBe(0.7788)
    expect(r2(-0.5)).toBe(1)
    expect(r2(1)).toBe(0)
  })
  it('i7-1 defaults', () => {
    const u = ellipsoidUpdate([0, 0], [2, 0.6, 1], [1, 0], 0)
    expect(dv(u.x)).toEqual([-0.4714, -0.1414])
    expect(dv(u.P)).toEqual([0.8889, 0.2667, 1.1733])
    expect(dv(semiAxes(u.P))).toEqual([1.1547, 0.8537])
  })
  it('edge cases: α = −½, α < −½, α = 1, α > 1, g = 0', () => {
    const P: Sym = [2, 0.6, 1]
    const h = ellipsoidUpdate([0, 0], P, [0.3, -0.8], -0.5)
    expect(h.status).toBe('ok')
    expect(dv(h.P, 10)).toEqual([2, 0.6, 1])
    expect(dv(h.x, 10)).toEqual([0, 0])
    expect(ellipsoidUpdate([0, 0], P, [1, 0], -0.55).status).toBe('skipped')
    const pt = ellipsoidUpdate([0, 0], P, [1, 0], 1)
    expect(pt.status).toBe('point')
    expect(pt.x).toEqual(pt.tip)
    expect(ellipsoidUpdate([0, 0], P, [1, 0], 1.1).status).toBe('empty')
    expect(ellipsoidUpdate([0, 0], P, [0, 0], 0).status).toBe('skipped')
    expect(rimPoints([0, 0], P, [1, 0], 1.1)).toBeNull()
  })
  it('Exercise values: Ex 4, Ex 12, Ex 16', () => {
    const e4 = ellipsoidUpdate([0, 1], [2, 1, 2], [1, 0], 0)
    expect(dv(e4.x)).toEqual([-0.4714, 0.7643])
    expect(dv(e4.P, 10)).toEqual([8 / 9, 4 / 9, 20 / 9].map((v) => d(v, 10)))
    const e12 = ellipsoidUpdate([0, 0], [4, 0, 4], [0, 2], 0.5)
    expect(dv(e12.x, 8)).toEqual([0, -4 / 3].map((v) => d(v, 8)))
    expect(dv(e12.P, 8)).toEqual([4, 0, 4 / 9].map((v) => d(v, 8)))
    const e16 = ellipsoidUpdate([0, 0], [25, 0, 25], [-1, 0], 0.2)
    expect(dv(e16.x, 8)).toEqual([7 / 3, 0].map((v) => d(v, 8)))
    expect(dv(e16.P, 8)).toEqual([64 / 9, 0, 32].map((v) => d(v, 8)))
  })
})

describe('UC08 ch7 i7-2 problem A (Worked example 7.3)', () => {
  const neutral = runEllipsoid('A', false)
  it('table of Worked example 7.3, k = 0…5', () => {
    const rows: [V2, number, number, number, number][] = [
      [[0, 0], 3.5, 10, 3.5, -6.5],
      [[0.4, 0.5333], 0.9756, 3.5098, 0.9756, -2.5342],
      [[0.7904, 0.7837], 0.1595, 1.0026, 0.1595, -0.8431],
      [[0.7859, 1.1731], 0.1287, 2.76, 0.1287, -0.8431],
      [[1.5584, 0.5608], 0.8536, 4.7398, 0.1287, -0.8431],
      [[1.0426, 0.9682], 0.0047, 0.2355, 0.0047, -0.2308],
    ]
    rows.forEach(([x, f, s, u, l], k) => {
      const st = neutral[k]
      expect(dv(st.x)).toEqual(x)
      expect(d(st.f0)).toBe(f)
      expect(d(st.gn)).toBe(s)
      expect(d(st.u as number)).toBe(u)
      expect(d(st.l as number)).toBe(l)
      expect(st.alpha).toBe(0)
    })
  })
  it('both stopping criteria first hold at k = 27; f(x27) = 5.3e-7', () => {
    const firstSimple = neutral.findIndex((s) => s.simpleStop)
    const firstCombined = neutral.findIndex((s) => s.combinedStop)
    expect(firstSimple).toBe(27)
    expect(firstCombined).toBe(27)
    expect(neutral[27].f0 * 1e7).toBeCloseTo(5.3, 1)
    expect(neutral[27].l as number).toBeLessThan(0)
  })
  it('area falls by 0.7698 per step; x⋆ stays inside every ellipse', () => {
    for (let k = 1; k < 60; k++) expect(neutral[k].areaRatio).toBeCloseTo(R2_NEUTRAL ** k, 9)
    expect(neutral.slice(0, 60).every((s) => s.inside)).toBe(true)
  })
  it('E³ of f7-2', () => {
    const s = neutral[3]
    expect(dv(s.x, 6)).toEqual([0.785945, 1.173094])
    expect(dv(s.P, 6)).toEqual([5.580396, -4.062666, 3.554376])
    expect(dv(s.axes)).toEqual([2.9588, 0.6167])
  })
  it('the run stops before 200 iterations: √(gᵀPg) ≤ 1e-12 ("g = 0") or det P < 1e-30 (collapse)', () => {
    const last = neutral[neutral.length - 1]
    expect([MSG_ZERO, MSG_COLLAPSE]).toContain(last.stop)
    expect(neutral.length - 1).toBeLessThan(RUN_LIMIT)
    expect(neutral.slice(0, -1).every((s) => s.stop === null)).toBe(true)
  })
  it('deep cuts: α = (f − f_best)/√(gᵀPg) ∈ [0, 1], first state is neutral, x⋆ inside', () => {
    const deep = runEllipsoid('A', true)
    expect(deep[0].alpha).toBe(0)
    for (const s of deep) {
      expect(s.alpha).toBeGreaterThanOrEqual(0)
      expect(s.alpha).toBeLessThanOrEqual(1 + 1e-9)
    }
    expect(deep.slice(0, 40).every((s) => s.inside)).toBe(true)
    expect(deep[5].areaRatio).toBeLessThan(neutral[5].areaRatio)
  })
})

describe('UC08 ch7 i7-2 problem B (Worked example 7.6)', () => {
  const run = runEllipsoid('B', false)
  it('k = 0: constraint iteration', () => {
    const s = run[0]
    expect(s.kind).toBe('constraint')
    expect(s.f1).toBeCloseTo(1.25, 12)
    expect(s.gn).toBeCloseTo(9, 12)
    expect(d(s.alpha)).toBe(0.1389)
    expect(s.u).toBeNull()
    expect(s.l).toBeNull()
    expect(run[1].x[0]).toBeCloseTo(2 / 9, 12)
    expect(run[1].x[1]).toBeCloseTo(0, 12)
    expect(run[1].kind).toBe('objective')
    expect(run[1].alpha).toBe(0)
  })
  it('kinds and best values of the first iterations', () => {
    expect(run[2].kind).toBe('constraint')
    expect(dv(run[2].x)).toEqual([-0.0353, -1.022])
    expect(d(run[2].f1 as number)).toBe(0.0456)
    expect(d(run[2].alpha)).toBe(0.0083)
    expect(run[3].kind).toBe('objective')
    expect(run[4].kind).toBe('objective')
    expect(d(run[3].u as number)).toBe(-0.3907)
    expect(d(run[4].u as number)).toBe(-1.1555)
  })
  it('the simple criterion first holds at k = 35 with f0 = −1.41387', () => {
    const k = run.findIndex((s) => s.simpleStop)
    expect(k).toBe(35)
    expect(d(run[35].f0, 5)).toBe(-1.41387)
    expect(dv(run[35].x)).toEqual([-0.7041, -0.7097])
    expect(run[35].gn).toBeLessThanOrEqual(EPS)
  })
  it('x⋆ stays inside every ellipse of the run', () => {
    expect(run.every((s) => s.inside)).toBe(true)
  })
  it('B never stops with the infeasibility message for this data', () => {
    expect(run.some((s) => s.stop === MSG_INFEASIBLE)).toBe(false)
    expect([MSG_COLLAPSE, MSG_LIMIT]).toContain(run[run.length - 1].stop)
  })
})

describe('UC08 ch7 f7-2 numbers', () => {
  it('G, floor and crossings', () => {
    expect(d(f72G(), 3)).toBe(12.583)
    const floor = f72Floor()
    expect(d(floor, 3)).toBe(-10.692)
    expect(d(-floor / 0.25, 2)).toBe(42.77)
    expect(d(-floor / -Math.log(R2_NEUTRAL), 2)).toBe(40.87)
    expect(d(0.12 / f72G(), 4)).toBe(0.0095)
    expect(d(Math.log(R2_NEUTRAL), 4)).toBe(-0.2616)
  })
  it('iterates 0..2 have f > 0.12 and S_ε lies inside E³', () => {
    const run = runEllipsoid('A', false)
    expect([run[0].f0, run[1].f0, run[2].f0].every((f) => f > 0.12)).toBe(true)
    for (const z of ellipsePts([1, 1], [0.12 / 1.5, 0, 0.12 / 2], 90)) expect(mahal(z, run[3].x, run[3].P)).toBeLessThanOrEqual(1)
    expect(d(Math.sqrt(0.12 / 1.5), 4)).toBe(0.2828)
    expect(d(Math.sqrt(0.12 / 2), 4)).toBe(0.2449)
  })
})

describe('UC08 ch7 f7-4 bisection on the circle', () => {
  const q = bisectionQueries()
  it('queries, labels and arcs of Worked example 7.9', () => {
    expect(q.map((s) => [s.query, s.label])).toEqual([[90, 1], [135, 1], [157.5, 1], [168.75, -1]])
    expect(q.map((s) => [s.next.from, s.next.to])).toEqual([[0, 90], [45, 90], [67.5, 90], [67.5, 78.75]])
    expect(q.map((s) => s.center)).toEqual([0, 45, 67.5, 78.75])
    expect(q.map((s) => s.next.to - s.next.from)).toEqual([90, 45, 22.5, 11.25])
  })
})

describe('UC08 ch7 generated data (numpy default_rng, verification/ch07_verify.py)', () => {
  it('f7-3: first-crossing iterations and optimum values', () => {
    expect(d(F73_FSTAR, 5)).toBe(1.08734)
    expect(d(F73_FSTAR_BOX, 5)).toBe(1.33421)
    expect([...F73_HITS_BASIC]).toEqual([90, 934, 2531])
    expect([...F73_HITS_DEEP]).toEqual([90, 641, 2157])
    expect([...F73_HITS_BOX]).toEqual([172, 1323, 2800])
    for (const [hits, vals] of [[F73_HITS_BASIC, F73_HITVAL_BASIC], [F73_HITS_DEEP, F73_HITVAL_DEEP], [F73_HITS_BOX, F73_HITVAL_BOX]] as const) {
      vals.forEach((v, i) => expect(v).toBeLessThanOrEqual([0.1, 0.01, 0.001][i]))
      expect(hits[0]).toBeLessThan(hits[1])
    }
  })
  it('f7-3: stored curves are non-increasing, decimated every 10 iterations, ending at k = 2999 below 1e-3 (basic, deep)', () => {
    expect(F73_STEP).toBe(10)
    for (const c of [F73_BASIC, F73_DEEP, F73_BOX]) {
      expect(c).toHaveLength(301)
      for (let i = 1; i < c.length; i++) expect(c[i]).toBeLessThanOrEqual(c[i - 1] + 1e-12)
    }
    expect(F73_BASIC[300]).toBeLessThan(1e-3)
    expect(F73_DEEP[300]).toBeLessThan(1e-3)
    expect(F73_BOX[300]).toBeGreaterThan(0)
    // curve values at a hit iteration agree with the stored crossing values (decimated points bracket them)
    expect(F73_BASIC[Math.floor(934 / 10)]).toBeGreaterThan(0.01)
    expect(F73_BASIC[Math.ceil(934 / 10)]).toBeLessThanOrEqual(0.01)
  })
  it('f7-5: tabulated error angles, skipped counts and 15° crossings', () => {
    expect(F75_ACTIVE).toHaveLength(100)
    expect(F75_RANDOM).toHaveLength(100)
    expect([9, 24, 49, 99].map((i) => d(F75_ACTIVE[i], 1))).toEqual([38.5, 19.8, 11.8, 5.9])
    expect([9, 24, 49, 99].map((i) => d(F75_RANDOM[i], 1))).toEqual([44.8, 28, 18.2, 14.9])
    expect(F75_ACTIVE.findIndex((e) => e <= 15) + 1).toBe(35)
    expect(F75_RANDOM.findIndex((e) => e <= 15) + 1).toBe(88)
    expect(F75_ACTIVE_SKIPPED).toBe(0)
    expect(F75_RANDOM_SKIPPED).toBe(55)
  })
})
