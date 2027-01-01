import { describe, expect, it } from 'vitest'
import {
  COMMANDS,
  confusion,
  correctedEstimate,
  costFor,
  crossingPoint,
  observedRate,
  precision,
  seAt,
  trajectoryStats,
  trialOnlySe,
  trialShare,
  varianceModel,
  verifierKind,
} from '../uc64/math-ch10'
import { expectedBestScore, filterEconomics, flywheel, flywheelState, mixedGroup, tokenSummary } from '../uc64/math-ch11'
import { ORCHARD, agreement, judgeAudit, lego, peakMixed, rowMean, rowSpread } from '../uc64/math-ch12'
import { advantages } from '../uc64/math-ch09'

describe('UC64 ch10 leaky verifier (i10-1)', () => {
  it('defaults', () => {
    const obs = observedRate(0.3, 0.9, 0.9)
    expect(obs).toBeCloseTo(0.34, 10)
    expect(obs - 0.3).toBeCloseTo(0.04, 10)
    expect(precision(0.3, 0.9, 0.9)).toBeCloseTo(0.27 / 0.34, 10)
    expect(crossingPoint(0.9, 0.9)).toBeCloseTo(0.5, 10)
    expect(correctedEstimate(obs, 0.9, 0.9)).toBeCloseTo(0.3, 10)
    const c = confusion(0.3, 0.9, 0.9)
    expect([c.tp, c.fn, c.fp, c.tn].map((v) => Math.round(v * 1e6) / 1e6)).toEqual([54, 6, 14, 126])
  })
  it('edge cases', () => {
    expect(verifierKind(1, 1)).toBe('perfect')
    expect(crossingPoint(1, 1)).toBeNull()
    expect(verifierKind(0.5, 0.5)).toBe('noInfo')
    expect(crossingPoint(0.5, 0.5)).toBeNull()
    expect(correctedEstimate(0.5, 0.5, 0.5)).toBeNull()
    expect(verifierKind(0.3, 0.4)).toBe('anti')
    expect(correctedEstimate(0.5, 0.3, 0.4)).toBeNull()
    expect(precision(0, 0.9, 1)).toBeNull()
  })
})

describe('UC64 ch10 variance (i10-2)', () => {
  it('defaults', () => {
    const m = varianceModel({ g0: 30, g1: 29, gh: 30 })!
    expect(m.n).toBe(89)
    expect(m.pbar).toBeCloseTo(0.4944, 4)
    expect(m.sigma2).toBeCloseTo(0.1657, 4)
    expect(m.epq).toBeCloseTo(0.0843, 4)
    expect(seAt(m, 1)).toBeCloseTo(0.053, 3)
    expect(m.floorSe).toBeCloseTo(0.0431, 4)
    expect(1.96 * seAt(m, 1)).toBeCloseTo(0.1039, 3)
    expect(trialShare(m, 1)).toBeCloseTo(0.337, 3)
    expect(seAt(m, 1) ** 2).toBeCloseTo((m.pbar * (1 - m.pbar)) / m.n, 10) // Bernoulli at k = 1
    expect(trialOnlySe(m, 4)).toBeCloseTo(trialOnlySe(m, 1) / 2, 10)
    expect(seAt(m, 20)).toBeGreaterThan(m.floorSe)
  })
  it('edge cases', () => {
    expect(varianceModel({ g0: 0, g1: 0, gh: 0 })).toBeNull()
    const det = varianceModel({ g0: 10, g1: 10, gh: 0 })!
    expect(det.epq).toBe(0)
    expect(seAt(det, 1)).toBeCloseTo(seAt(det, 20), 12)
  })
})

describe('UC64 ch10 versioning and trajectory', () => {
  it('cost row', () => {
    expect(costFor('rerun')).toBeCloseTo(1068, 8)
    expect(costFor('regrade')).toBeCloseTo(26.7, 8)
    expect(costFor('reuse')).toBe(0)
  })
  it('12-step trajectory', () => {
    const s = trajectoryStats(COMMANDS)
    expect(s.share.inspect).toBeCloseTo(5 / 12, 10)
    expect(s.share.edit).toBeCloseTo(0.25, 10)
    expect(s.share.test).toBeCloseTo(1 / 3, 10)
    expect(s.firstEdit).toBe(6)
    expect(s.transition).toBe(0.5)
  })
})

describe('UC64 ch11', () => {
  it('mixed-group probability (f11-3)', () => {
    expect(mixedGroup(0.05, 4)).toBeCloseTo(0.185, 3)
    expect(mixedGroup(0.05, 8)).toBeCloseTo(0.337, 3)
    expect(mixedGroup(0.05, 16)).toBeCloseTo(0.56, 3)
    expect(mixedGroup(0.5, 4)).toBeCloseTo(0.875, 3)
    expect(mixedGroup(0.5, 8)).toBeCloseTo(0.992, 3)
    expect(mixedGroup(0.5, 16)).toBeCloseTo(1, 3)
    expect([0, 0.1, 0.5, 0.9, 1].map((p) => Math.round(mixedGroup(p, 8) * 1000) / 1000)).toEqual([0, 0.57, 0.992, 0.57, 0])
  })
  it('advantages (f11-1, f11-6)', () => {
    const a = advantages([1, 0, 0, 1, 0, 0, 0, 1], 'population')
    expect(a[0]).toBeCloseTo(1.291, 3)
    expect(a[1]).toBeCloseTo(-0.775, 3)
    const b = advantages([0, 0, 1, 0, 0, 0, 0, 0], 'population')
    expect(b[2]).toBeCloseTo(2.646, 3)
    expect(b[0]).toBeCloseTo(-0.378, 3)
  })
  it('token strip (f11-2)', () => {
    const t = tokenSummary()
    expect(t.total).toBe(1630)
    expect(t.learned).toBe(230)
    expect(t.context).toBe(1400)
    expect(t.share).toBeCloseTo(0.141, 3)
    expect(t.lossSum).toBeCloseTo(129.5, 8)
    expect(t.masked).toBeCloseTo(0.563, 3)
  })
  it('best of K (f11-4)', () => {
    const n100: [number, number][] = [[1, 0.5], [2, 0.5282], [3, 0.5423], [5, 0.5581], [10, 0.5768], [20, 0.5931]]
    for (const [K, v] of n100) expect(expectedBestScore(100, K)).toBeCloseTo(v, 3)
    const n400: [number, number][] = [[1, 0.5], [2, 0.5141], [3, 0.5212], [5, 0.5291], [10, 0.5384], [20, 0.5467]]
    for (const [K, v] of n400) expect(expectedBestScore(400, K)).toBeCloseTo(v, 3)
  })
  it('filter economics (i11-1)', () => {
    const r = filterEconomics({ N: 1000, c: 0.2, s: 0.4, alpha: 0.9, f: 0.15 })
    expect(r.good).toBeCloseTo(360, 8)
    expect(r.bad).toBeCloseTo(90, 8)
    expect(r.kept).toBeCloseTo(450, 8)
    expect(r.precision).toBeCloseTo(0.8, 8)
    expect(r.totalCost).toBeCloseTo(200, 8)
    expect(r.costPerKept).toBeCloseTo(0.4444, 3)
    expect(r.costPerGood).toBeCloseTo(0.5556, 3)
    expect(filterEconomics({ N: 1000, c: 0.2, s: 0.4, alpha: 0.9, f: 0.5 }).costPerGood).toBeCloseTo(0.5556, 3) // independent of f
    expect(filterEconomics({ N: 1000, c: 0.2, s: 0.4, alpha: 0, f: 0 }).kept).toBe(0)
    expect(filterEconomics({ N: 1000, c: 0.2, s: 0.4, alpha: 0, f: 0 }).costPerGood).toBeNull()
  })
  it('flywheel (i11-2)', () => {
    const inp = { q0: 0.5, qmax: 0.95, U0: 1000, f: 0.2, a: 0.9, K: 400, beta: 1 }
    const r = flywheel(inp)
    expect(r).toHaveLength(7)
    expect([r[1].q, r[2].q, r[3].q].map((v) => Math.round(v * 1000) / 1000)).toEqual([0.629, 0.736, 0.815])
    expect(r[6].q).toBeCloseTo(0.922, 3)
    expect(r[1].U).toBeCloseTo(1257.1, 1)
    expect(r[2].U).toBeCloseTo(1472.2, 1)
    expect(r[1].q - r[0].q).toBeCloseTo(0.129, 3)
    expect(2 * inp.a - 1).toBeCloseTo(0.8, 10)
    const flat = flywheel({ ...inp, a: 0.5 })
    expect(flywheelState({ ...inp, a: 0.5 })).toBe('chance')
    expect(flat.every((x) => x.q === 0.5)).toBe(true)
    expect(flywheelState({ ...inp, qmax: 0.4 })).toBe('noCeiling')
  })
})

describe('UC64 ch12', () => {
  it('funnel (f12-1)', () => {
    const l = lego()
    expect(l.widths.map((w) => Math.round(w * 10) / 10)).toEqual([400, 247.3, 235.1, 29.3])
    expect(l.steps.map((s) => (s * 100).toFixed(1))).toEqual(['61.8', '95.1', '12.4'])
    expect((l.survive * 100).toFixed(1)).toBe('7.3')
  })
  it('m(p, G) (f12-2, i12-1)', () => {
    expect(mixedGroup(0.5, 8)).toBeCloseTo(0.9922, 4)
    expect(mixedGroup(0.9, 8)).toBeCloseTo(0.5695, 4)
    expect(mixedGroup(0.95, 8)).toBeCloseTo(0.3366, 4)
    expect(mixedGroup(0.99, 8)).toBeCloseTo(0.0773, 4)
    expect(mixedGroup(0.9, 4)).toBeCloseTo(0.3438, 4)
    expect(mixedGroup(0.9, 16)).toBeCloseTo(0.8147, 4)
    expect(peakMixed(8)).toBeCloseTo(0.9922, 4)
    expect(1 / mixedGroup(0.9, 8)).toBeCloseTo(1.76, 2)
    expect(mixedGroup(1, 8)).toBe(0)
  })
  it('Orchard (f12-4)', () => {
    expect(ORCHARD.map(rowMean).map((v) => v.toFixed(2))).toEqual(['47.13', '51.08', '53.20'])
    expect(ORCHARD.map(rowSpread).map((v) => v.toFixed(1))).toEqual(['5.5', '3.2', '2.0'])
    expect(ORCHARD[2][1] - ORCHARD[0][1]).toBeCloseTo(8.2, 8)
    expect(Math.min(...ORCHARD[2])).toBeGreaterThan(Math.max(...ORCHARD[0]))
  })
  it('agreement and judge audit (i12-2)', () => {
    const a = agreement(70, 10, 5, 15)
    expect(a.po).toBeCloseTo(0.85, 10)
    expect(a.pe).toBeCloseTo(0.65, 10)
    expect(a.kappa).toBeCloseTo(0.5714, 4)
    const z = agreement(81, 9, 9, 1)
    expect(z.po).toBeCloseTo(0.82, 10)
    expect(Math.abs(z.kappa ?? 1)).toBeLessThan(1e-9)
    expect(agreement(0, 0, 0, 0).status).toBe('empty')
    expect(agreement(10, 0, 0, 0).status).toBe('degenerate')
    const j = judgeAudit(108, 12, 16, 64)
    expect(j.agreement).toBeCloseTo(0.86, 10)
    expect(j.s).toBeCloseTo(0.9, 10)
    expect(j.t).toBeCloseTo(0.8, 10)
    expect(j.observed).toBeCloseTo(0.62, 10)
    expect(j.truth).toBeCloseTo(0.6, 10)
    expect(j.corrected).toBeCloseTo(0.6, 10)
    expect(judgeAudit(0, 0, 0, 0).status).toBe('empty')
    expect(judgeAudit(0, 0, 5, 5).status).toBe('needsBoth')
    expect(judgeAudit(10, 0, 5, 0).status).toBe('noBetterThanChance')
    expect(judgeAudit(5, 5, 5, 5).status).toBe('noBetterThanChance')
  })
})
