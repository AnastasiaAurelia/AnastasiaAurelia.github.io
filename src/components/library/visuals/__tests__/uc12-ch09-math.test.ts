import { describe, expect, it } from 'vitest'
import {
  HEDGE_DEFAULTS,
  WATERFALL_DEFAULTS,
  annuityFlows,
  averageLife,
  betAt,
  betPaths,
  betValue,
  bondFlows,
  floater,
  hedgeAt,
  hedgeModel,
  inverseFloater,
  oneStep,
  structure,
  walkPath,
  waterfall,
} from '../uc12/math-ch09'
import { mortgageSchedule } from '../uc12/math-ch08'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC12 ch9 f9-1 floater', () => {
  it('check values and conservation', () => {
    const want: [number, number, number][] = [
      [0, 100, 1100],
      [2, 300, 900],
      [5, 600, 600],
      [8, 900, 300],
      [11, 1200, 0],
      [14, 1200, 0],
    ]
    for (const [r, f, i] of want) {
      close(floater(r), f, 1e-9)
      close(inverseFloater(r), i, 1e-9)
      close(floater(r) + inverseFloater(r), 1200, 1e-9)
    }
  })
})

describe('UC12 ch9 i9-1 waterfall', () => {
  const find = (rows: ReturnType<typeof waterfall>['rows'], n: string) => rows.find((r) => r.short === n)!
  it('attachment points', () => {
    const s = structure(6)
    expect(s.find((t) => t.name === 'BBB')).toMatchObject({ attach: 8, detach: 13 })
    expect(s.find((t) => t.name === 'AAA')).toMatchObject({ attach: 25, detach: 106 })
    expect(structure(0).find((t) => t.name === 'AAA')?.attach).toBe(19)
  })
  it('lecture stress case', () => {
    const w = waterfall(WATERFALL_DEFAULTS)
    close(w.L, 16, 1e-12)
    const want: [string, number, number][] = [['excess spread', 6, 1], ['OC', 2, 1], ['BBB', 5, 1], ['A', 3, 0.6], ['AA', 0, 0], ['AAA', 0, 0]]
    for (const [n, loss, fr] of want) {
      close(find(w.rows, n).loss, loss, 1e-12)
      close(find(w.rows, n).fraction, fr, 1e-12)
    }
    close(find(w.rows, 'AA').threshold as number, 45, 1e-9)
    close(find(w.rows, 'AAA').threshold as number, 62.5, 1e-9)
    close(w.rows.reduce((s, r) => s + r.loss, 0), 16, 1e-12)
  })
  it('refinance toggle and severe case', () => {
    const w = waterfall({ ...WATERFALL_DEFAULTS, refi: true })
    close(w.L, 4.8, 1e-12)
    close(find(w.rows, 'excess spread').loss, 4.8, 1e-12)
    close(find(w.rows, 'excess spread').fraction, 0.8, 1e-12)
    expect(find(w.rows, 'AA').threshold).toBeNull()
    expect(find(w.rows, 'AAA').threshold).toBeNull()
    const s = waterfall({ f: 50, lambda: 60, E: 6, refi: false })
    close(s.L, 30, 1e-12)
    close(find(s.rows, 'AA').fraction, 1, 1e-12)
    close(find(s.rows, 'AAA').loss, 5, 1e-12)
    close(find(s.rows, 'AAA').fraction * 100, 6.2, 0.05)
    close(find(s.rows, 'AAA').threshold as number, 41.667, 5e-3)
  })
  it('zero severity or zero default never NaN', () => {
    const z = waterfall({ f: 40, lambda: 0, E: 6, refi: false })
    expect(z.zeroSeverity).toBe(true)
    for (const r of z.rows) {
      expect(r.threshold).toBeNull()
      expect(r.loss).toBe(0)
    }
    expect(waterfall({ f: 0, lambda: 40, E: 6, refi: false }).L).toBe(0)
  })
})

describe('UC12 ch9 f9-3 hedged best-of-three', () => {
  it('values and bets', () => {
    close(betValue(0, 0), 29.6, 1e-12)
    close(betValue(1, 0), 68, 1e-12)
    close(betValue(0, 1), -28, 1e-12)
    close(betValue(1, 1), 20, 1e-12)
    const want: [number, number, number, number][] = [[0, 0, 38.4, 57.6], [1, 0, 32, 48], [0, 1, 48, 72], [1, 1, 80, 120]]
    for (const [a, b, l, w] of want) {
      close(betAt(a, b).lose, l, 1e-9)
      close(betAt(a, b).win, w, 1e-9)
      close(0.6 * betAt(a, b).lose, 0.4 * betAt(a, b).win, 1e-9)
    }
  })
  it('every path totals 29.6', () => {
    const paths = betPaths()
    expect(paths.map((p) => p.path).sort()).toEqual(['PP', 'PYP', 'PYY', 'YPP', 'YPY', 'YY'])
    for (const p of paths) close(p.total, 29.6, 1e-9)
  })
})

describe('UC12 ch9 f9-4 / i9-2 dynamic hedge', () => {
  const m = hedgeModel(HEDGE_DEFAULTS)
  it('root values', () => {
    close(m.V[0][0], 98.8374, 5e-5)
    close(m.Vn[0][0], 120.5878, 5e-5)
    close(m.Vn[0][0] - m.V[0][0], 21.7505, 5e-5)
    close(m.Vb[0][0], 140.9315, 5e-5)
    close(m.X, 8.8827, 5e-5)
  })
  it('one-step construction', () => {
    const o = oneStep(m)
    close(o.xL, 0.170408, 5e-7)
    close(o.target[0], 101.5352, 5e-5)
    close(o.target[1], 108, 1e-9)
    close(o.longPoint[0], 22.2244, 5e-4)
    close(o.longPoint[1], 28.6892, 5e-4)
    close(o.shortPayoff, 79.3108, 5e-5)
    close(o.longUp, 130.4188, 5e-5)
    close(o.longDown, 168.356, 5e-5)
    close(o.gapTarget, 6.4648, 5e-5)
    close(o.gapLong, 37.9372, 5e-5)
    close(o.longCost, 24.0158, 5e-5)
    close(o.shortCost, 74.8215, 5e-5)
    close(o.cost, 98.8374, 5e-5)
  })
  it('root readouts, up and down moves', () => {
    const h = hedgeAt(m, 0, 0)
    close(h.rate * 100, 6, 1e-12)
    close(h.xL, 0.1704, 5e-5)
    const up = walkPath(m, [1])
    expect(up.status).toBe('continuing')
    const hu = hedgeAt(m, up.t, up.j)
    close(hu.rate * 100, 7.3284, 5e-5)
    close(hu.value, 92.6525, 5e-5)
    close(hu.xL, 0.37, 5e-5)
    close(hu.longDollars, 44.93, 5e-3)
    close(hu.shortDollars, 47.72, 5e-3)
    close(hu.cu, 92.8291, 5e-5)
    close(hu.cd, 106.0557, 5e-5)
    const dn = walkPath(m, [0])
    expect(dn.status).toBe('prepaid')
    close(dn.delivered as number, 108, 1e-9)
  })
  it('no money is ever added on any path', () => {
    for (let k = 0; k < 40; k++) {
      const moves: number[] = []
      let w = walkPath(m, moves)
      while (w.status === 'continuing') {
        moves.push(Math.random() < 0.5 ? 1 : 0)
        w = walkPath(m, moves)
      }
      expect(Math.abs(w.added)).toBeLessThan(1e-9)
    }
  })
  it('sigma = 0 has no hedge; high rate prepays at the root', () => {
    const z = hedgeModel({ ...HEDGE_DEFAULTS, sigma: 0 })
    const h = hedgeAt(z, 0, 0)
    expect(h.noRisk).toBe(true)
    expect(h.xL).toBe(0)
    expect(Number.isFinite(h.shortDollars)).toBe(true)
    const p = hedgeModel({ ...HEDGE_DEFAULTS, r0: 1, M: 15 })
    expect(p.prepay[0][0]).toBe(true)
  })
  it('mortgage schedule closes at zero', () => {
    const s = mortgageSchedule(0.08, 30)
    close(s.B[1], 99.1173, 5e-5)
    close(s.B[30], 0, 1e-12)
  })
})

describe('UC12 ch9 f9-5 average life', () => {
  it('three panels', () => {
    const a = averageLife(bondFlows(9, 10), 0.06)
    close(a.pv, 122.0803, 5e-5)
    close(a.life, 7.2989, 5e-5)
    close(a.weights[0], 0.0695, 5e-5)
    close(a.weights[9], 0.4986, 5e-5)
    const b = averageLife(bondFlows(9, 30), 0.06)
    close(b.pv, 141.2945, 5e-5)
    close(b.life, 13.6413, 5e-5)
    close(b.weights[0], 0.0601, 5e-5)
    close(b.weights[29], 0.1343, 5e-5)
    const X = mortgageSchedule(0.08, 30).X
    close(X, 8.8827, 5e-5)
    const c = averageLife(annuityFlows(X, 30), 0.06)
    close(c.pv, 122.2695, 5e-4)
    close(c.life, 11.3422, 5e-5)
    close(c.weights[0], 0.0685, 5e-5)
    close(c.weights[29], 0.0126, 5e-5)
  })
})
