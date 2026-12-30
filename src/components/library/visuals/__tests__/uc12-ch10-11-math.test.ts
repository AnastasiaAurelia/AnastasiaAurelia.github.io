import { describe, expect, it } from 'vitest'
import {
  ARROW_DOWN,
  ARROW_UP,
  OLG_NODES,
  SHARPE_DEFAULTS,
  TOBIN_DEFAULTS,
  fracText,
  landPricePerDividend,
  logGamble,
  marginalSharpe,
  minVarianceT,
  mixCurve,
  mixMean,
  mixSd,
  olgSummary,
  risklessT,
  smlEconomy,
  tobin,
} from '../uc12/math-ch10'
import {
  AAA_POINTS,
  defaultNeeded,
  equilibrium2,
  fallWaterfall,
  housingLeverage,
  leverageSummary,
  nodeD,
  pivotalRevision,
  priceCurve,
  reachable,
  solveCrash,
} from '../uc12/math-ch11'

const close = (a: number, b: number, tol = 1e-4) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC12 f10-1 certainty equivalent', () => {
  it('50/50 gamble between 50 and 150 under ln', () => {
    const g = logGamble()
    close(g.uA, 3.91202, 1e-5)
    close(g.uB, 5.01064, 1e-5)
    close(g.expectedUtility, 4.46133, 1e-5)
    close(g.uOfMean, 4.60517, 1e-5)
    close(g.ce, Math.sqrt(7500), 1e-9)
    close(g.ce, 86.603, 1e-3)
    close(g.premium, 13.397, 1e-3)
  })
})

describe('UC12 f10-2 mixing', () => {
  const ts = [0, 0.25, 0.5, 0.75, 1]
  const table: Record<string, number[]> = {
    '-1': [0.1, 0, 0.1, 0.2, 0.3],
    '-0.5': [0.1, 0.075, 0.1323, 0.2136, 0.3],
    '0': [0.1, 0.1061, 0.1581, 0.2264, 0.3],
    '0.5': [0.1, 0.1299, 0.1803, 0.2385, 0.3],
    '1': [0.1, 0.15, 0.2, 0.25, 0.3],
  }
  it.each(Object.keys(table))('sd check values at rho = %s', (r) => {
    ts.forEach((t, i) => close(mixSd(t, Number(r)) / 100, table[r][i], 6e-5))
  })
  it('means and special points', () => {
    expect(ts.map(mixMean)).toEqual([6, 7.5, 9, 10.5, 12])
    close(minVarianceT(), 0.1, 1e-12)
    close(mixSd(0.1, 0), 9.487, 1e-3)
    close(mixMean(0.1), 6.6, 1e-12)
    close(risklessT(), 0.25, 1e-12)
    expect(mixSd(0.25, -1)).toBeLessThan(1e-6)
  })
  it('curves have 101 points; rho = -1 kinks at t = 0.25; mix never above the straight line', () => {
    const c = mixCurve(-1)
    expect(c).toHaveLength(101)
    close(c[25][0], 0, 1e-6)
    for (const rho of [-1, -0.5, 0, 0.5, 1]) for (let i = 0; i <= 100; i++) expect(mixSd(i / 100, rho)).toBeLessThanOrEqual(mixSd(i / 100, 1) + 1e-9)
  })
})

describe('UC12 i10-1 Tobin', () => {
  it('default fund, investor and minimum variance', () => {
    const r = tobin(TOBIN_DEFAULTS)
    const T = r.tangency!
    close(T.w1, 26 / 41, 1e-9)
    close(T.w2, 15 / 41, 1e-9)
    close(T.mean, 10.195, 1e-3)
    close(T.sd, 15.897, 1e-3)
    close(T.sharpe, 0.453, 1e-3)
    close(r.sharpe1, 0.333, 1e-3)
    close(r.sharpe2, 0.367, 1e-3)
    const I = r.investor!
    close(I.t, 0.7118, 1e-4)
    close(I.bank, 0.2882, 1e-4)
    close(I.h1, 0.4514, 1e-4)
    close(I.h2, 0.2604, 1e-4)
    close(I.mean, 8.12, 5e-3)
    close(I.sd, 11.32, 5e-3)
    close(r.minVar.w1, 0.857, 1e-3)
    close(r.minVar.mean, 8.86, 5e-3)
    close(r.minVar.sd, 14.34, 5e-3)
  })
  it('alpha = 1 doubles t and borrows; fund unchanged', () => {
    const a = tobin(TOBIN_DEFAULTS)
    const b = tobin({ ...TOBIN_DEFAULTS, alpha: 1 })
    close(b.investor!.t, 1.4236, 1e-4)
    close(b.investor!.borrowing, 0.4236, 1e-4)
    expect(b.investor!.leveraged).toBe(true)
    expect(b.tangency!.w1).toBe(a.tangency!.w1)
  })
  it('no tangency when rf is above the minimum-variance return', () => {
    const r = tobin({ ...TOBIN_DEFAULTS, rf: 10 })
    expect(r.tangency).toBeNull()
    expect(r.investor).toBeNull()
    expect(r.message).toMatch(/No tangency fund/)
  })
  it('extreme corners stay finite', () => {
    for (const rho of [-0.95, 0.95]) for (const rf of [0, 10]) {
      const r = tobin({ mu1: 20, s1: 5, mu2: 0, s2: 60, rho, rf, alpha: 10 })
      expect(JSON.stringify(r)).not.toMatch(/NaN|Infinity/)
    }
  })
})

describe('UC12 f10-3 security market line', () => {
  it('matches the chapter economy', () => {
    const e = smlEconomy()
    close(e.r0, 20 / 13, 1e-9)
    close(e.marketPrice, 194, 1e-9)
    close(e.marketReturn, 340 / 194, 1e-9)
    close(e.slope, 0.21412, 1e-5)
    const want: Record<string, [number, number, number]> = {
      bond: [0, 1.53846, 0],
      Z: [0, 1.53846, 1.41317],
      A: [0.18908, 1.57895, 0.37216],
      G: [0.43991, 1.63265, 0.24995],
      M: [1, 1.75258, 0.53569],
      B: [1.26293, 1.80887, 0.68642],
      H: [-2.18122, 1.07143, 1.18451],
    }
    for (const p of e.points) {
      const [beta, er, sd] = want[p.key]
      close(p.beta, beta, 2e-5)
      close(p.expected, er, 2e-5)
      close(p.sd, sd, 2e-5)
      close(p.expected, e.r0 + e.slope * p.beta, 1e-9)
    }
  })
})

describe('UC12 i10-2 marginal Sharpe', () => {
  it('default readouts', () => {
    const r = marginalSharpe(SHARPE_DEFAULTS)
    close(r.SM, 0.3125, 1e-9)
    close(r.SH, 0.2, 1e-9)
    close(r.threshold, 0.03125, 1e-9)
    close(r.slope, 0.1582, 1e-4)
    close(r.wStar!, 0.615, 1e-3)
    close(r.sStar, 0.3556, 1e-4)
    expect(r.verdict).toBe('raises')
    expect(r.curve).toHaveLength(301)
  })
  it('S(w*) equals S*', () => {
    const r = marginalSharpe(SHARPE_DEFAULTS)
    const best = Math.max(...r.curve.map((p) => p[1]))
    close(best, r.sStar, 2e-4)
  })
  it('verdicts and the undefined optimum', () => {
    expect(marginalSharpe({ ...SHARPE_DEFAULTS, rho: 0.95, muH: 1 }).verdict).toBe('lowers')
    expect(marginalSharpe({ ...SHARPE_DEFAULTS, rho: 0, muH: 0 }).verdict).toBe('neutral')
    const u = marginalSharpe({ muM: 1, sM: 30, muH: 15, sH: 1, rho: 0.95 })
    expect(u.wStar).toBeNull()
    expect(JSON.stringify(u)).not.toMatch(/NaN|Infinity/)
  })
})

describe('UC12 f10-4 land tree', () => {
  it('Arrow prices, land price and returns', () => {
    close(landPricePerDividend(), 1.5, 1e-12)
    const s = olgSummary()
    close(s.bond, 0.75, 1e-12)
    close(s.r, 4 / 3, 1e-12)
    close(s.landUp, 10 / 3, 1e-12)
    close(s.landDown, 5 / 6, 1e-12)
    close(s.landExpected, 25 / 12, 1e-12)
    close(s.premium, 0.75, 1e-12)
    close(s.perProbUp, 0.3, 1e-12)
    close(s.perProbDown, 1.2, 1e-12)
    close(ARROW_UP + ARROW_DOWN, 0.75, 1e-12)
  })
  it('every node clears: wage + dividend = young + old', () => {
    for (const n of OLG_NODES) close(n.wage + n.d, n.young + n.old, 1e-12)
    const n4 = OLG_NODES.find((n) => n.id === '3uu')!
    expect([n4.wage, n4.young, n4.old]).toEqual([12, 6, 10])
  })
  it('fraction text', () => {
    expect([1.5, 5 / 8, 12, 0.25, 5 / 4].map(fracText)).toEqual(['3/2', '5/8', '12', '1/4', '5/4'])
  })
})

describe('UC12 f11-1 tranche arithmetic', () => {
  it('AAA points and reachability', () => {
    for (const [s, f] of AAA_POINTS) close(defaultNeeded(0.19, s), f, 6e-5)
    expect(defaultNeeded(0.19, 0.1)).toBe(1)
    expect(reachable(0.19, 0.1)).toBe(false)
    expect(reachable(0.19, 0.19)).toBe(true)
    expect(reachable(0.09, 0.1)).toBe(true)
  })
})

describe('UC12 f11-2 / i11-1 two-period equilibrium', () => {
  it('defaults', () => {
    const e = leverageSummary(0.2, 0.2)
    close(e.a, 0.6861)
    close(e.p, 0.7489)
    close(e.p0, 0.677, 5e-5)
    close(100 * e.gain, 10.6, 0.05)
    close(e.leverage, 1.364, 5e-4)
    close(e.spending, 0.5139)
    close(e.priceTimesA, 0.5139)
    close(e.buyers, 0.3139)
    const z = equilibrium2(0.2, 0)
    close(z.a, 0.5963)
    close(z.p, 0.677, 5e-5)
    expect(z.leverage).toBe(1)
  })
  it('d = 0.6, L = 0.6', () => {
    const e = equilibrium2(0.6, 0.6)
    close(e.a, 0.8284)
    close(e.p, 0.9314)
    close(e.leverage, 2.811, 5e-4)
  })
  it('finite on the whole domain, price increasing in L', () => {
    for (let d = 0.05; d <= 0.6001; d += 0.01) {
      const c = priceCurve(d, 20)
      for (let i = 0; i < c.length; i++) {
        expect(Number.isFinite(c[i][1])).toBe(true)
        if (i) expect(c[i][1]).toBeGreaterThan(c[i - 1][1])
      }
      expect(Number.isFinite(equilibrium2(d, d).leverage)).toBe(true)
    }
  })
})

describe('UC12 f11-3 / f11-5 / i11-2 three-period economy', () => {
  it('d = 0.2', () => {
    const e = solveCrash(0.2)!
    close(e.b, 0.8699)
    close(e.c, 0.6165)
    close(e.p0, 0.9465)
    close(e.pD, 0.6932)
    close(e.fall, 0.2533)
    close(e.fallPct, 26.8, 0.05)
    close(e.leverage0, 3.74, 5e-3)
    close(e.leverageD, 1.41, 5e-3)
    close(100 * e.wipedOut, 13.0, 0.05)
    close(e.largestRevision, 0.2, 1e-12)
    close(e.overshoot, 1.267, 5e-4)
    close(e.B(e.b), 1.0535, 5e-4)
    close(e.W(e.b), 1.0535, 5e-4)
  })
  it('table of four strategies', () => {
    const e = solveCrash(0.2)!
    const s = e.strategies(0.8)
    close(s.unlevered, 1.023, 6e-4)
    close(s.buyNow, 0.969, 6e-4)
    close(s.wait, 1.06, 6e-4)
    close(e.strategies(1).buyNow, 1.211, 6e-4)
  })
  it('d = 0.4 check values', () => {
    const e = solveCrash(0.4)!
    close(e.b, 0.9201)
    close(e.c, 0.7063)
    close(e.p0, 0.9821)
    close(e.pD, 0.8238)
    close(e.fall, 0.1583)
    close(e.leverage0, 6.2, 5e-3)
    close(e.leverageD, 1.94, 5e-3)
    close(e.overshoot, 1.055, 5e-4)
  })
  it('a single equilibrium exists on the whole control range and is finite', () => {
    for (let d = 0.02; d <= 0.6001; d += 0.01) {
      const e = solveCrash(Math.round(d * 100) / 100)
      expect(e).not.toBeNull()
      expect(JSON.stringify([e!.b, e!.c, e!.p0, e!.pD, e!.overshoot])).not.toMatch(/NaN|Infinity|null/)
    }
  })
  it('pivotal agent', () => {
    const r = pivotalRevision(0.87, 0.2)
    close(r.v0, 0.9865, 5e-5)
    close(r.vD, 0.896, 1e-9)
    close(r.revision, 0.0905, 5e-5)
  })
  it('node D with b = 1 and L = d is the two-period equilibrium', () => {
    close(nodeD(1, 0.2, 0.2).p, equilibrium2(0.2, 0.2).p, 1e-12)
  })
  it('waterfall', () => {
    const w = fallWaterfall(0.2)!
    close(w.start, 0.9465)
    close(w.end, 0.6932)
    close(w.steps[0].to, 0.9094)
    close(w.steps[1].to, 0.7489)
    close(w.steps[0].change, -0.0371)
    close(w.steps[1].change, -0.1605)
    close(w.steps[2].change, -0.0557)
    close(w.total, 0.2533)
    expect(w.steps.map((s) => Number(s.share.toFixed(1)))).toEqual([14.6, 63.4, 22.0])
    close(w.steps.reduce((a, s) => a + s.change, 0), -w.total, 1e-12)
  })
})

describe('UC12 f11-4 housing numbers', () => {
  it('leverage = 1 / down payment', () => {
    close(housingLeverage(14), 7.14, 5e-3)
    close(housingLeverage(3), 33.3, 5e-2)
    close(housingLeverage(25), 4, 1e-12)
  })
})
