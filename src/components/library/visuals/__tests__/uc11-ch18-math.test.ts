import { describe, expect, it } from 'vitest'
import {
  F182,
  F185,
  I181_DEFAULT,
  I182_DEFAULT,
  blackScholes,
  bootstrap,
  bsCall,
  bsDigital,
  bsPut,
  f182Discounted,
  f182Mean,
  f182Median,
  f182ProbAbove,
  forwardRates,
  longCall,
  lognormalDensity,
  rampPayoff,
  replicate,
  shortPut,
  spreadValue,
  zeroRates,
} from '../uc11/math-ch18'

describe('UC11 ch18 — bootstrap (f18-1)', () => {
  const z = bootstrap()
  it('discount factors', () => {
    expect(z[0]).toBeCloseTo(0.961456, 6)
    expect(z[1]).toBeCloseTo(0.920906, 6)
    expect(z[2]).toBeCloseTo(0.871792, 6)
  })
  it('zero and forward rates', () => {
    const zr = zeroRates(z).map((v) => v * 100)
    expect(zr[0]).toBeCloseTo(3.931, 3)
    expect(zr[1]).toBeCloseTo(4.12, 3)
    expect(zr[2]).toBeCloseTo(4.573, 3)
    const f = forwardRates(z).map((v) => v * 100)
    expect(f[0]).toBeCloseTo(3.931, 3)
    expect(f[1]).toBeCloseTo(4.309, 3)
    expect(f[2]).toBeCloseTo(5.481, 3)
    expect(f[2]).toBeGreaterThan(zr[2])
  })
})

describe('UC11 ch18 — binomial replication (i18-1)', () => {
  it('defaults', () => {
    const r = replicate(I181_DEFAULT)
    if (r.kind !== 'ok') throw new Error('expected ok')
    expect(r.g).toBeCloseTo(1.012578, 6)
    expect(r.prn).toBeCloseTo(0.450314, 6)
    expect(r.a).toBeCloseTo(0.6, 4)
    expect(r.B).toBeCloseTo(-53.3292, 4)
    expect(r.f0).toBeCloseTo(6.6708, 4)
    expect(r.rnPrice).toBeCloseTo(r.f0, 10)
    expect(r.naive).toBeCloseTo(11.8509, 4)
    expect(r.naive - r.f0).toBeCloseTo(5.1801, 4)
    expect(r.port1).toBeCloseTo(r.f1, 10)
    expect(r.port2).toBeCloseTo(r.f2, 10)
  })
  it('the real-world probability does not change the price', () => {
    const a = replicate({ ...I181_DEFAULT, p: 0.1 })
    const b = replicate({ ...I181_DEFAULT, p: 0.95 })
    if (a.kind !== 'ok' || b.kind !== 'ok') throw new Error('expected ok')
    expect(a.f0).toBeCloseTo(b.f0, 12)
    expect(a.naive).not.toBeCloseTo(b.naive, 2)
  })
  it('replicates every claim type in both states', () => {
    for (const claim of ['call', 'put', 'forward', 'digital'] as const) {
      const r = replicate({ ...I181_DEFAULT, claim })
      if (r.kind !== 'ok') throw new Error('expected ok')
      expect(r.port1).toBeCloseTo(r.f1, 9)
      expect(r.port2).toBeCloseTo(r.f2, 9)
      expect(r.rnPrice).toBeCloseTo(r.f0, 9)
    }
  })
  it('edge states', () => {
    expect(replicate({ ...I181_DEFAULT, S1: 90, S2: 90 }).kind).toBe('order')
    expect(replicate({ ...I181_DEFAULT, S1: 80, S2: 90 }).kind).toBe('order')
    expect(replicate({ ...I181_DEFAULT, S2: 101 }).kind).toBe('ok') // S0 g = 101.2578 > 101
    expect(replicate({ ...I181_DEFAULT, S2: 120, S1: 130 }).kind).toBe('arbitrage-up')
    expect(replicate({ ...I181_DEFAULT, S1: 101 }).kind).toBe('arbitrage-down')
    const up = replicate({ ...I181_DEFAULT, S2: 120, S1: 130 })
    if (up.kind === 'ok' || up.kind === 'order') throw new Error('unexpected')
    expect(Number.isFinite(up.prn)).toBe(true)
  })
})

describe('UC11 ch18 — Black–Scholes (i18-2, f18-3)', () => {
  it('i18-2 defaults', () => {
    const b = blackScholes(I182_DEFAULT)
    expect(b.d1!).toBeCloseTo(-0.0745, 4)
    expect(b.d2!).toBeCloseTo(-0.2513, 4)
    expect(b.Nd1!).toBeCloseTo(0.4703, 4)
    expect(b.Nd2!).toBeCloseTo(0.4008, 4)
    expect(b.call).toBeCloseTo(5.7799, 4)
    expect(b.put).toBeCloseTo(8.7008, 4)
    expect(b.digital).toBeCloseTo(0.3929, 4)
    expect(b.gamma!).toBeCloseTo(0.0225, 4)
    expect(Math.abs(b.parity)).toBeLessThan(1e-12)
  })
  it('parity holds for assorted inputs', () => {
    for (const i of [
      { S: 50, K: 120, sigma: 1.4, r: 0.18, tau: 4.9 },
      { S: 250, K: 20, sigma: 0.05, r: -0.05, tau: 0.01 },
      { S: 1, K: 300, sigma: 0.3, r: 0.02, tau: 2 },
    ]) {
      expect(Math.abs(blackScholes(i).parity)).toBeLessThan(1e-9)
    }
  })
  it('maturity and vanishing-volatility limits', () => {
    const m = blackScholes({ ...I182_DEFAULT, tau: 0, S: 110 })
    expect(m.atMaturity).toBe(true)
    expect(m.call).toBe(5)
    expect(m.put).toBe(0)
    expect(m.digital).toBe(1)
    expect(m.d1).toBeNull()
    expect(m.gamma).toBeNull()
    expect(blackScholes({ ...I182_DEFAULT, tau: 0, S: 100 }).digital).toBe(0)
    const tiny = blackScholes({ S: 100, K: 90, sigma: 0.005, r: 0.04, tau: 1e-9 })
    expect(tiny.atMaturity).toBe(true)
    expect(Number.isFinite(tiny.call)).toBe(true)
    // σ → 0: C → max(S − Ke^{−rτ}, 0)
    expect(bsCall(100, 90, 1e-4, 0.04, 1)).toBeCloseTo(100 - 90 * Math.exp(-0.04), 6)
  })
  it('f18-3 check values (K = 80, r = 5%, σ = 30%)', () => {
    const rows: [number, number, number, number][] = [
      [2, 40, 0.8274, 33.2144],
      [2, 80, 16.955, 9.342],
      [2, 120, 49.837, 2.224],
      [1, 40, 0.0939, 36.1923],
      [1, 80, 11.385, 7.4834],
      [1, 120, 44.701, 0.7993],
      [0.25, 40, 0, 39.0062],
      [0.25, 80, 5.2665, 4.2727],
      [0.25, 120, 41.0054, 0.0116],
    ]
    for (const [tau, S, C, P] of rows) {
      expect(bsCall(S, 80, 0.3, 0.05, tau)).toBeCloseTo(C, 4)
      expect(bsPut(S, 80, 0.3, 0.05, tau)).toBeCloseTo(P, 4)
    }
  })
  it('S = 0 and τ = 0 edge cases', () => {
    expect(bsCall(0, 80, 0.3, 0.05, 2)).toBe(0)
    expect(bsPut(0, 80, 0.3, 0.05, 2)).toBeCloseTo(80 * Math.exp(-0.1), 12)
    expect(bsCall(100, 80, 0.3, 0.05, 0)).toBe(20)
    expect(bsPut(100, 80, 0.3, 0.05, 0)).toBe(0)
    expect(bsPut(60, 80, 0.3, 0.05, 0)).toBe(20)
    // deep in-the-money European put worth less than its payoff
    expect(bsPut(40, 80, 0.3, 0.05, 2)).toBeLessThan(40)
  })
})

describe('UC11 ch18 — real-world versus risk-neutral (f18-2)', () => {
  it('medians, means and probabilities', () => {
    expect(f182Median(F182.r)).toBeCloseTo(100.44, 2)
    expect(f182Median(F182.mu)).toBeCloseTo(104.54, 2)
    expect(f182Mean(F182.r)).toBeCloseTo(102.02, 2)
    expect(f182Mean(F182.mu)).toBeCloseTo(106.18, 2)
    expect(f182ProbAbove(F182.r)).toBeCloseTo(0.4008, 4)
    expect(f182ProbAbove(F182.mu)).toBeCloseTo(0.49, 4)
  })
  it('prices', () => {
    expect(f182Discounted(F182.r)).toBeCloseTo(5.7799, 4)
    expect(f182Discounted(F182.mu)).toBeCloseTo(7.8845, 4)
    expect(f182Discounted(F182.r)).toBeCloseTo(bsCall(100, 105, 0.25, 0.04, 0.5), 10)
  })
  it('the density integrates to one', () => {
    let s = 0
    const h = 0.05
    for (let x = h / 2; x < 600; x += h) s += lognormalDensity(x, F182.r) * h
    expect(s).toBeCloseTo(1, 4)
  })
})

describe('UC11 ch18 — forward payoff (f18-4)', () => {
  it('long call + short put = S_T − K for every S_T', () => {
    for (let s = 0; s <= 120; s += 7.5) expect(longCall(s) + shortPut(s)).toBeCloseTo(s - 60, 12)
  })
})

describe('UC11 ch18 — digital and call spreads (f18-5)', () => {
  it('values at S = 80', () => {
    expect(bsDigital(80, 80, 0.3, 0.05, 2)).toBeCloseTo(0.460926, 6)
    expect(spreadValue(80, 5)).toBeCloseTo(0.461446, 6)
    expect(spreadValue(80, 1)).toBeCloseTo(0.460947, 6)
    expect(spreadValue(80, 0.1)).toBeCloseTo(0.460926, 6)
    expect(F185.K).toBe(80)
  })
  it('S = 0 gives 0 and ramps converge to the step', () => {
    expect(bsDigital(0, 80, 0.3, 0.05, 2)).toBe(0)
    expect(spreadValue(0, 5)).toBe(0)
    expect(rampPayoff(70, 80, 5)).toBe(0)
    expect(rampPayoff(80, 80, 5)).toBeCloseTo(0.5, 12)
    expect(rampPayoff(90, 80, 5)).toBe(1)
    expect(rampPayoff(81.5, 80, 1)).toBe(1)
  })
})
