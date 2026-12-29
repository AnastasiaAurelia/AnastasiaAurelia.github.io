import { describe, expect, it } from 'vitest'
import {
  DRUG_CROSS,
  DRUG_PRICE,
  F172_X,
  HIST_BINS,
  LP_NOMINAL_REGION,
  dualNorm,
  fEntriesHi,
  fEntriesLo,
  fOp,
  fRows,
  nominalBelowBankExact,
  nominalProfit,
  priceOfRobustness,
  relLoss,
  robustFeasible,
  robustPortfolio,
  robustRadius,
  robustRegion,
  robustS,
  robustValue,
  sampleRows,
  simulatePortfolios,
  supportValue,
  worstPoint,
  worstRow1,
  type SetKind,
} from '../uc08/math-ch17'

const d = (v: number, n = 4) => Number(v.toFixed(n))

describe('UC08 ch17 f17-1: drug production', () => {
  it('points on the nominal curve and the crossing', () => {
    expect(d(nominalProfit(0.0196), 2)).toBe(6888.99)
    expect(d(nominalProfit(0.0198), 2)).toBe(7854.32)
    expect(d(nominalProfit(0.02), 2)).toBe(8819.66)
    expect(nominalProfit(0.0204)).toBe(8819.66)
    expect(d(DRUG_CROSS, 7)).toBe(0.0198912)
    expect(d(relLoss(nominalProfit(0.0196)) * 100, 2)).toBe(21.89)
    expect(d(DRUG_PRICE * 100, 2)).toBe(5.95)
    expect(d(8819.66 - 6888.99, 2)).toBe(1930.67)
  })
})

describe('UC08 ch17 f17-2: support functions are dual norms', () => {
  it('values for x = (2, 1)', () => {
    expect(supportValue('box', F172_X)).toBe(3)
    expect(d(supportValue('disk', F172_X), 4)).toBe(2.2361)
    expect(supportValue('diamond', F172_X)).toBe(2)
    expect(worstPoint('box', F172_X)).toEqual([1, 1])
    const w = worstPoint('disk', F172_X)
    expect([d(w[0]), d(w[1])]).toEqual([0.8944, 0.4472])
    expect(worstPoint('diamond', F172_X)).toEqual([1, 0])
  })
  it('nesting: diamond ≤ disk ≤ box for every direction', () => {
    for (let i = 0; i < 100; i++) {
      const x: [number, number] = [Math.cos(i), Math.sin(2 * i)]
      expect(dualNorm('diamond', x)).toBeLessThanOrEqual(dualNorm('disk', x) + 1e-12)
      expect(dualNorm('disk', x)).toBeLessThanOrEqual(dualNorm('box', x) + 1e-12)
    }
  })
})

describe('UC08 ch17 i17-1: robust LP region', () => {
  it('rho = 0 reproduces the nominal polygon vertices and value 8/3', () => {
    const pts = robustRegion('box', 0, 400)
    const at = (th: number) => robustRadius('box', 0, th)
    expect(at(0)).toBeCloseTo(2, 12)
    expect(at(Math.PI / 2)).toBeCloseTo(2, 12)
    expect(at(Math.PI / 4)).toBeCloseTo(Math.hypot(4 / 3, 4 / 3), 12)
    expect(pts.length).toBe(402)
    expect(LP_NOMINAL_REGION[2]).toEqual([4 / 3, 4 / 3])
    expect(robustValue('box', 0)).toBeCloseTo(8 / 3, 12)
  })
  it('default readouts and the quoted values', () => {
    const rows: [SetKind, number, number, number, number][] = [
      ['box', 0.5, 1, 2, 25],
      ['disk', 0.5, 1.079, 2.158, 19.07],
      ['diamond', 0.5, 1.1429, 2.2857, 14.29],
      ['box', 1, 0.8, 1.6, 40],
      ['disk', 1, 0.9062, 1.8123, 32.04],
      ['diamond', 1, 1, 2, 25],
    ]
    for (const [k, rho, s, v, price] of rows) {
      expect(d(robustS(k, rho))).toBe(s)
      expect(d(robustValue(k, rho))).toBe(v)
      expect(d(priceOfRobustness(k, rho), 2)).toBe(price)
    }
  })
  it('the optimum (s, s) lies on the robust boundary and nothing larger on the diagonal is feasible', () => {
    for (const k of ['box', 'disk', 'diamond'] as SetKind[]) {
      for (const rho of [0.1, 0.5, 1]) {
        const s = robustS(k, rho)
        expect(robustFeasible(k, rho, [s, s])).toBe(true)
        expect(robustFeasible(k, rho, [s * 1.001, s * 1.001])).toBe(false)
      }
    }
  })
  it('worst u of row 1', () => {
    expect(worstRow1('box', 0.5)).toEqual({ kind: 'vector', u: [0.5, 0.5] })
    const dk = worstRow1('disk', 0.5)
    expect(dk.kind === 'vector' && d(dk.u[0])).toBe(0.3536)
    expect(worstRow1('diamond', 0.5).kind).toBe('tie')
    expect(worstRow1('diamond', 0)).toEqual({ kind: 'vector', u: [0, 0] })
  })
  it('samples lie in the chosen set and are reproducible', () => {
    for (const k of ['box', 'disk', 'diamond'] as SetKind[]) {
      const [r1, r2] = sampleRows(k, 0.5, 3)
      expect(r1.length).toBe(40)
      for (const u of [...r1, ...r2]) expect(dualNorm(k === 'box' ? 'diamond' : k === 'diamond' ? 'box' : 'disk', u)).toBeLessThanOrEqual(0.5 + 1e-12)
      expect(sampleRows(k, 0.5, 3)[0]).toEqual(r1)
    }
  })
})

describe('UC08 ch17 f17-3: robust SOCP portfolio', () => {
  const p = robustPortfolio()
  it('Proposition 17.9 numbers', () => {
    expect(d(p.kappa)).toBe(4.1273)
    expect(d(p.nu, 6)).toBe(0.015659)
    expect(d(p.guarantee, 5)).toBe(1.06566)
    expect(d(p.mean, 5)).toBe(1.19328)
    expect(d(p.sd, 6)).toBe(0.017852)
    expect(p.y.slice(0, 94).every((v) => v > 0)).toBe(true)
    expect(p.y.slice(94).every((v) => v === 0)).toBe(true)
    expect(p.y.reduce((s, v) => s + v, 0)).toBeCloseTo(1, 12)
    expect(d(Math.max(...p.y), 5)).toBe(0.01476)
  })
  it('nominal portfolio: 22.75 % below the bank', () => {
    expect(d(nominalBelowBankExact(p) * 100, 2)).toBe(22.75)
    expect(d(p.u[0] * 2, 3)).toBe(1.09)
  })
  it('simulation: robust mean, no sample below the guarantee, nominal mass below the bank', () => {
    const s = simulatePortfolios()
    expect(s.nominal.length).toBe(HIST_BINS)
    expect(s.nominal.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 9)
    expect(s.robust.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 9)
    expect(s.robustMean).toBeCloseTo(1.19328, 3)
    expect(s.robustMin).toBeGreaterThan(p.guarantee)
    expect(s.nominalBelowBank).toBeCloseTo(0.2275, 2)
    expect(Math.max(...s.robust)).toBeGreaterThan(0.19)
    expect(Math.max(...s.robust)).toBeLessThan(0.25)
    expect(Math.max(...s.nominal)).toBeLessThan(0.012)
  })
})

describe('UC08 ch17 f17-4: inflation factors', () => {
  it('check values', () => {
    const rows: [number, number, number, number, number][] = [
      [1e-1, 1.8, 5.6136, 4.0016, 8.9478],
      [1e-2, 1.9623, 6.2377, 4.5407, 10.1533],
      [1e-6, 2.368, 8.1041, 6.2481, 13.9711],
      [1e-10, 2.6472, 9.5062, 7.5802, 16.9498],
    ]
    for (const [eta, op, rows2, lo, hi] of rows) {
      expect(d(fOp(eta))).toBe(op)
      expect(d(fRows(eta))).toBe(rows2)
      expect(d(fEntriesLo(eta))).toBe(lo)
      expect(d(fEntriesHi(eta))).toBe(hi)
    }
  })
})
