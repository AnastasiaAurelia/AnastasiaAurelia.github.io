import { describe, expect, it } from 'vitest'
import {
  MARKET,
  PUT_T,
  THREE,
  TWO_STATE_DEFAULT,
  analyzeTwoState,
  callReplication,
  panelA,
  panelB,
  panelC,
  payoff,
  payoffWindow,
  priceRange,
  pricingMeasure,
  rebalancing,
  replicate,
  stateCall,
  statePrices,
  triPoint,
  zeroCostDirection,
  zeroCostPoints,
} from '../uc11/math-ch03'

const close = (a: number, b: number, tol = 1e-6) => expect(Math.abs(a - b)).toBeLessThan(tol)

describe('UC11 ch3 — f3-1 replication in the running market', () => {
  it('πB = −35/104, πS = 0.5, scaled vectors', () => {
    const r = callReplication()
    close(r.piB, -35 / 104, 1e-12)
    close(r.piS, 0.5, 1e-12)
    close(r.bondScaled[0], -35, 1e-9)
    close(r.stockScaled[0], 35, 1e-9)
    close(r.stockScaled[1], 50, 1e-9)
    close(r.price, 6.3462, 5e-5)
  })
})

describe('UC11 ch3 — f3-2 reachable payoffs', () => {
  it('panel (a): 11 points between all bond and all stock, cost 100', () => {
    const a = panelA()
    expect(a).toHaveLength(11)
    expect(a[0].pay).toEqual([104, 104])
    close(a[10].pay[0], 87.5, 1e-9)
    close(a[10].pay[1], 125, 1e-9)
    a.forEach((p) => close(p.cost, 100, 1e-9))
  })
  it('panel (b): 121 points with the four corners', () => {
    const b = panelB()
    expect(b).toHaveLength(121)
    const has = (x: number, y: number) => b.some((p) => Math.abs(p.pay[0] - x) < 1e-9 && Math.abs(p.pay[1] - y) < 1e-9)
    expect([has(0, 0), has(104, 104), has(70, 100), has(174, 204)]).toEqual([true, true, true, true])
  })
  it('panel (c): 1681 points, exactly 9 at zero cost on the line y = −(16.8/13.2)x', () => {
    const c = panelC()
    expect(c).toHaveLength(1681)
    const z = zeroCostPoints(c)
    expect(z).toHaveLength(9)
    z.forEach((p) => {
      close(p.piB, -0.8 * p.piS, 1e-9)
      close(p.pay[0], p.piS * -13.2, 1e-9)
      close(p.pay[1], p.piS * 16.8, 1e-9)
    })
    const xs = c.map((p) => p.pay[0])
    const ys = c.map((p) => p.pay[1])
    close(Math.min(...xs), -348, 1e-9)
    close(Math.max(...xs), 348, 1e-9)
    close(Math.min(...ys), -408, 1e-9)
    close(Math.max(...ys), 408, 1e-9)
    expect(z.some((p) => p.pay[0] > 1e-9 && p.pay[1] > 1e-9)).toBe(false)
    const costs = c.map((p) => p.cost)
    close(Math.min(...costs), -360, 1e-9)
    close(Math.max(...costs), 360, 1e-9)
  })
  it('payoff helper', () => {
    const p = payoff(-0.8, 1)
    close(p[0], -13.2, 1e-9)
    close(p[1], 16.8, 1e-9)
  })
})

describe('UC11 ch3 — f3-3 zero-cost line and state prices', () => {
  it('ψ ≈ (0.5385, 0.4231), orthogonal to z = (−13.2, 16.8)', () => {
    const sp = statePrices()
    close(sp.psi[0], 0.56 / 1.04, 1e-12)
    close(sp.psi[1], 0.44 / 1.04, 1e-12)
    const z = zeroCostDirection(80, 1.04, 70, 100)
    close(z[0], -13.2, 1e-9)
    close(z[1], 16.8, 1e-9)
    close(sp.psi[0] * z[0] + sp.psi[1] * z[1], 0, 1e-12)
    close(sp.psi[0] * 40, 21.54, 0.01)
    close(sp.psi[1] * 40, 16.92, 0.01)
  })
  it('S0 = 100: direction (−34, −4), arbitrage point (34, 4)', () => {
    const z = zeroCostDirection(100, 1.04, 70, 100)
    close(z[0], -34, 1e-9)
    close(z[1], -4, 1e-9)
    close(-1 * z[0], 34, 1e-9)
  })
})

describe('UC11 ch3 — i3-1 two-state pricing', () => {
  it('defaults: band, q, π, price 6.3462 twice', () => {
    const r = analyzeTwoState(TWO_STATE_DEFAULT)
    expect(r.status).toBe('ok')
    close(r.band[0], 67.3077, 1e-4)
    close(r.band[1], 96.1538, 1e-4)
    expect(r.qu!.toFixed(4)).toBe('0.4400')
    expect(r.qd!.toFixed(4)).toBe('0.5600')
    expect(r.piB!.toFixed(5)).toBe('-0.33654')
    expect(r.piS!.toFixed(5)).toBe('0.50000')
    expect(r.claim).toEqual([0, 15])
    expect(r.replicationCost!.toFixed(4)).toBe('6.3462')
    expect(r.riskNeutral!.toFixed(4)).toBe('6.3462')
  })
  it('the two prices agree for random in-band inputs and all claim types', () => {
    let seed = 7
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    let n = 0
    for (let i = 0; i < 300; i++) {
      const Sd = Math.round(rnd() * 100) / 2
      const Su = Sd + 1 + Math.round(rnd() * 100) / 2
      const rho = 1 + Math.round(rnd() * 40) / 200
      const S0 = Math.round((Sd / rho + (Su / rho - Sd / rho) * (0.05 + 0.9 * rnd())) * 2) / 2
      for (const type of ['call', 'put', 'custom'] as const) {
        const r = analyzeTwoState({ rho, S0, Su, Sd, type, K: Math.round(rnd() * 100), Cd: rnd() * 10 - 5, Cu: rnd() * 10 - 5 })
        if (r.status === 'ok') {
          n++
          close(r.replicationCost!, r.riskNeutral!, 1e-9)
        }
      }
    }
    expect(n).toBeGreaterThan(300)
  })
  it('S0 = 100: arbitrage with profits up 4.00, down 34.00', () => {
    const r = analyzeTwoState({ ...TWO_STATE_DEFAULT, S0: 100 })
    expect(r.status).toBe('arbHigh')
    close(r.arbitrage!.up, 4, 1e-9)
    close(r.arbitrage!.down, 34, 1e-9)
    close(r.arbitrage!.bonds, 1, 1e-12)
    expect(r.replicationCost).toBeNull()
  })
  it('S0 = 65: arbitrage with profits up 32.40, down 2.40', () => {
    const r = analyzeTwoState({ ...TWO_STATE_DEFAULT, S0: 65 })
    expect(r.status).toBe('arbLow')
    close(r.arbitrage!.up, 32.4, 1e-9)
    close(r.arbitrage!.down, 2.4, 1e-9)
  })
  it('edges are strict: exactly at an edge is still arbitrage with a zero profit', () => {
    const r = analyzeTwoState({ ...TWO_STATE_DEFAULT, rho: 1, S0: 100 })
    expect(r.status).toBe('arbHigh')
    expect(r.arbitrage!.up).toBe(0)
    const l = analyzeTwoState({ ...TWO_STATE_DEFAULT, rho: 1, S0: 70 })
    expect(l.status).toBe('arbLow')
    expect(l.arbitrage!.down).toBe(0)
  })
  it('Su ≤ Sd: ordering message, nothing else computed; Su = Sd is flagged riskless', () => {
    const lo = analyzeTwoState({ ...TWO_STATE_DEFAULT, Su: 60 })
    expect(lo.status).toBe('badOrder')
    expect(lo.riskless).toBe(false)
    expect(lo.qu).toBeNull()
    expect(lo.piB).toBeNull()
    const eq = analyzeTwoState({ ...TWO_STATE_DEFAULT, Su: 70 })
    expect(eq.riskless).toBe(true)
  })
  it('put and custom claims', () => {
    const put = analyzeTwoState({ ...TWO_STATE_DEFAULT, type: 'put', K: 85 })
    expect(put.claim).toEqual([15, 0])
    const cu = analyzeTwoState({ ...TWO_STATE_DEFAULT, type: 'custom', Cd: -3, Cu: 7 })
    expect(cu.claim).toEqual([-3, 7])
    expect(Number.isFinite(cu.replicationCost!)).toBe(true)
  })
  it('replicate returns null for a riskless stock', () => {
    expect(replicate([0, 1], 104, 100, 80, 70, 70)).toBeNull()
  })
  it('payoff window contains the origin and all points with 10% padding', () => {
    const w = payoffWindow([[104, 104], [70, 100], [0, 15]])
    expect(w.x[0]).toBeLessThan(0)
    expect(w.x[1]).toBeCloseTo(114.4, 9)
    expect(w.y[1]).toBeCloseTo(114.4, 9)
    const z = payoffWindow([[0, 0]])
    expect(z.x[1] - z.x[0]).toBeGreaterThan(0)
  })
})

describe('UC11 ch3 — i3-2 three-state incomplete market', () => {
  it('price ranges: call (0, 2.0779), put (0.9524, 3.0303)', () => {
    const c = priceRange(THREE.callT)
    close(c[0], 0, 1e-12)
    close(c[1], 160 / 77, 1e-12)
    const p = priceRange(PUT_T)
    close(p[0], 20 / 21, 1e-12)
    close(p[1], 100 / 33, 1e-12)
  })
  it('default c = 1.40', () => {
    const r = stateCall(1.4)
    expect(r.status).toBe('ok')
    expect(r.psi.map((v) => v.toFixed(6))).toEqual(['0.350000', '0.310714', '0.291667'])
    expect(r.q.map((v) => v.toFixed(5))).toEqual(['0.36750', '0.32625', '0.30625'])
    expect(r.t.toFixed(4)).toBe('0.3675')
    expect(r.putPrice.toFixed(6)).toBe('2.352381')
    close(r.q[0] + r.q[1] + r.q[2], 1, 1e-12)
  })
  it('q lies on the pricing segment at t = 1.05c/4 and prices bond and stock', () => {
    const r = stateCall(1.4)
    const q = pricingMeasure(r.t)
    q.forEach((v, i) => close(v, r.q[i], 1e-12))
    close(THREE.alpha * (q[0] * 26 + q[1] * 21 + q[2] * 15), 20, 1e-12)
  })
  it('c = 2.50: middle-state arbitrage (−2.380952 bonds, +0.166667 shares, −0.458333 calls; cost −0.193452)', () => {
    const r = stateCall(2.5)
    expect(r.status).toBe('middle')
    expect(r.portfolio!.bonds.toFixed(6)).toBe('-2.380952')
    expect(r.portfolio!.shares.toFixed(6)).toBe('0.166667')
    expect(r.portfolio!.calls.toFixed(6)).toBe('-0.458333')
    expect(r.portfolio!.cost.toFixed(6)).toBe('-0.193452')
    close(r.portfolio!.cost, r.psi[1], 1e-12)
  })
  it('c = 0: down-state arbitrage (+3.333333, −0.166667, +0.208333; cost 0)', () => {
    const r = stateCall(0)
    expect(r.status).toBe('down')
    expect(r.portfolio!.bonds.toFixed(6)).toBe('3.333333')
    expect(r.portfolio!.shares.toFixed(6)).toBe('-0.166667')
    expect(r.portfolio!.calls.toFixed(6)).toBe('0.208333')
    close(r.portfolio!.cost, 0, 1e-12)
    expect(r.psi[2].toFixed(6)).toBe('0.000000')
  })
  it('threshold: 2.07 in range, 2.08 out; 0.01 in range', () => {
    expect(stateCall(2.07).status).toBe('ok')
    expect(stateCall(2.08).status).toBe('middle')
    expect(stateCall(0.01).status).toBe('ok')
  })
  it('every slider value stays finite', () => {
    for (let i = 0; i <= 300; i++) {
      const r = stateCall(i / 100)
      expect([...r.psi, ...r.q, r.t, r.putPrice].every(Number.isFinite)).toBe(true)
    }
  })
  it('triangle geometry: vertices map to corners, endpoints on the edges', () => {
    expect(triPoint([1, 0, 0])).toEqual([-1, 0])
    expect(triPoint([0, 0, 1])).toEqual([1, 0])
    const mid = triPoint([0, 1, 0])
    close(mid[1], Math.sqrt(3), 1e-12)
    close(triPoint(pricingMeasure(THREE.tMax))[1], 0, 1e-12)
  })
})

describe('UC11 ch3 — f3-4 rebalancing', () => {
  const d = rebalancing()
  it('values: buy and hold 1000, 1100, 1125; rebalanced 1000, 1100, 1168.75', () => {
    expect(d.buyHold).toEqual([1000, 1100, 1125])
    expect(d.rebalanced[0]).toBe(1000)
    expect(d.rebalanced[1]).toBe(1100)
    close(d.rebalanced[2], 1168.75, 1e-9)
  })
  it('weights drift to winners', () => {
    expect(d.weights[0]).toEqual([0.25, 0.25, 0.25, 0.25])
    ;[375 / 1100, 250 / 1100, 200 / 1100, 275 / 1100].forEach((v, i) => close(d.weights[1][i], v, 1e-12))
    ;[300 / 1125, 300 / 1125, 250 / 1125, 275 / 1125].forEach((v, i) => close(d.weights[2][i], v, 1e-12))
    expect(d.weights[3]).toEqual([0.25, 0.25, 0.25, 0.25])
    d.weights.forEach((w) => close(w.reduce((s, v) => s + v, 0), 1, 1e-12))
  })
  it('market constants', () => {
    close(MARKET.rho * MARKET.B0, MARKET.BT, 1e-12)
  })
})
