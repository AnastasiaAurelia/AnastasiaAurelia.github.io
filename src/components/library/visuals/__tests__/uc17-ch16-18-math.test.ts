import { describe, expect, it } from 'vitest'
import * as m16 from '../uc17/math-ch16'
import * as m17 from '../uc17/math-ch17'
import * as m18 from '../uc17/math-ch18'

const r = (v: number, d: number) => Number(v.toFixed(d))
const close = (a: number, b: number, d = 2) => expect(r(a, d)).toBe(r(b, d))

describe('UC17 ch16 — international trade', () => {
  it('f16-1 frontiers, autarky points and joint corner', () => {
    expect([m16.US_C(0), m16.US_C(1000), m16.CO_C(0), m16.CO_C(2000)]).toEqual([2000, 0, 1000, 0])
    expect(m16.US_C(m16.US_AUTARKY[0])).toBe(m16.US_AUTARKY[1])
    expect(m16.CO_C(m16.CO_AUTARKY[0])).toBe(m16.CO_AUTARKY[1])
    expect([m16.jointC(0), m16.jointC(2000), m16.jointC(3000)]).toEqual([3000, 2000, 0])
    expect(m16.CORNER_SUM).toBe(4000)
  })
  it('i16-1 defaults and verdicts', () => {
    const t = m16.trade161(1, 750)
    expect([t.us.R, t.us.C, t.us.dR, t.us.dC, t.us.verdict]).toEqual([750, 1250, 250, 250, 'better off in both goods'])
    expect([t.co.R, t.co.C, t.co.dR, t.co.dC, t.co.verdict]).toEqual([1250, 750, 250, 250, 'better off in both goods'])
    expect(t.feasible && !t.outside).toBe(true)
    expect(m16.trade161(0.5, 750).outside).toBe(true)
    expect(m16.trade161(2, 750).outside).toBe(true)
    expect(m16.trade161(1.5, 1500).feasible).toBe(false)
    // r = 0: the US keeps only computers (R −500, C +1000)
    expect(m16.trade161(1, 0).us.verdict).toBe('better in one good, worse in the other')
    // p = 2, r = 500: R = 500, C = 2000 − 1000 = 1000, exactly the autarky point
    expect(m16.trade161(2, 500).us.verdict).toBe('no change')
    expect(m16.trade161(2.5, 500).us.verdict).toBe('worse off')
    // Colombia at p = 0.5, r = 500: R 1500 (+500), C 250 (−250)
    expect(m16.trade161(0.5, 500).co.verdict).toBe('better in one good, worse in the other')
    // p = 0.25, r = 1000: R unchanged, C falls
    expect(m16.trade161(0.25, 1000).co.verdict).toBe('worse off')
    // Colombia at p = 1, r = 500: R 1500 (+500), C 500 (0)
    expect(m16.trade161(1, 500).co.verdict).toBe('better in one good, unchanged in the other')
  })
  it('f16-2 and f16-3: surplus changes', () => {
    expect([m16.F162.dCS, m16.F162.dPS, m16.F162.net, m16.F162.volume]).toEqual([2.5, -1.5, 1, 2])
    expect([m16.F163.dCS, m16.F163.dPS, m16.F163.net, m16.F163.volume]).toEqual([-1.5, 2.5, 1, 2])
  })
  it('f16-4 tariff areas', () => {
    const a = m16.F164
    expect([a.A, a.B, a.C, a.D]).toEqual([0.625, 0.125, 0.5, 0.125])
    expect([a.qsT, a.qdT, a.importsBefore, a.importsAfter, a.dCS]).toEqual([1.5, 2.5, 2, 1, -1.375])
  })
  it('f16-5 tax and rebate', () => {
    const t = m16.F165
    expect([t.tax, t.QD, t.QS, t.imports, t.revenue, t.DWL, t.CS, t.PS, t.PSplusRebate, t.prohibitiveDWL]).toEqual([1, 2, 1, 1, 2, 0.5, 2, 0.5, 2.5, 1])
  })
  it('i16-2 default tariff 0.5', () => {
    const o = m16.market162(m16.I162_DEFAULT)
    expect([o.P, o.QD, o.QS, o.imports, o.CS, o.PS, o.C, o.W, o.DWL, o.A, o.B, o.C, o.D].map((v) => r(v, 3))).toEqual([1.5, 2.5, 1.5, 1, 3.125, 1.125, 0.5, 4.75, 0.25, 0.625, 0.125, 0.5, 0.125])
  })
  it('i16-2 quota at 1 gives the same price; foreign rent gives W = 4.25 and DWL = 0.75', () => {
    const home = m16.market162({ ...m16.I162_DEFAULT, policy: 'quota' })
    expect([home.P, home.QD, home.QS, home.imports, home.W, home.DWL]).toEqual([1.5, 2.5, 1.5, 1, 4.75, 0.25])
    const foreign = m16.market162({ ...m16.I162_DEFAULT, policy: 'quota', rentHome: false })
    expect([foreign.W, foreign.DWL]).toEqual([4.25, 0.75])
  })
  it('i16-2 edge cases', () => {
    const noImp = m16.market162({ ...m16.I162_DEFAULT, PW: 2 })
    expect([noImp.noImport, noImp.DWL, noImp.imports]).toEqual([true, 0, 0])
    expect(m16.market162({ ...m16.I162_DEFAULT, PW: 3 }).noImport).toBe(true)
    const pro = m16.market162({ ...m16.I162_DEFAULT, t: 1 })
    expect([pro.prohibitive, pro.imports, pro.P, pro.DWL]).toEqual([true, 0, 2, 1])
    const nb = m16.market162({ ...m16.I162_DEFAULT, policy: 'quota', Mbar: 3 })
    expect([nb.quotaNotBinding, nb.P, nb.DWL]).toEqual([true, 1, 0])
    const z = m16.market162({ ...m16.I162_DEFAULT, policy: 'quota', Mbar: 0 })
    expect([z.quotaZero, z.P, z.imports, z.DWL]).toEqual([true, 2, 0, 1])
    // exporter case with a below-intercept demand never yields NaN
    const x = m16.market162({ ...m16.I162_DEFAULT, a: 2, PW: 4 })
    for (const v of Object.values(x)) if (typeof v === 'number') expect(Number.isFinite(v)).toBe(true)
  })
})

describe('UC17 ch17 — uncertainty', () => {
  it('f17-1 and f17-2 numbers', () => {
    const f = m17.F171
    close(f.d[1], 10.607, 3)
    expect([f.CE, f.riskPremium, f.payToAvoid]).toEqual([56.25, 56.25, 43.75])
    expect(m17.sqrtU(f.e[0])).toBe(7.5)
    expect(m17.chordU(112.5)).toBe(7.5)
    expect([m17.lin(100), m17.lin(225), m17.lin(112.5)]).toEqual([10, 22.5, 11.25])
    expect([m17.conv(100), m17.conv(225), m17.conv(112.5)].map((v) => r(v, 4))).toEqual([10, 50.625, 12.6563])
    // the spec's expected utility at the bet is the chord midpoint (U(0) + U(225))/2
    expect((m17.conv(0) + m17.conv(225)) / 2).toBe(25.3125)
  })
  it('i17-1 lecture default', () => {
    const o = m17.lottery(m17.I171_DEFAULT)
    expect([o.EV, o.EU, r(o.CE, 2), r(o.RP, 2), r(o.payToAvoid, 2), o.decision]).toEqual([112.5, 7.5, 56.25, 56.25, 43.75, 'refuse'])
    expect(o.attitude).toBe('risk averse')
    expect(m17.sig4(o.EU)).toBe('7.500')
  })
  it('i17-1 reference states', () => {
    const d = m17.I171_DEFAULT
    const g = m17.lottery({ ...d, G: 300 })
    expect([g.EU, g.CE, g.decision]).toEqual([10, 100, 'indifferent'])
    const lin = m17.lottery({ ...d, rho: 1 })
    expect([lin.CE, lin.RP, lin.decision]).toEqual([112.5, 0, 'accept'])
    const cv = m17.lottery({ ...d, rho: 2 })
    expect([cv.EU, r(cv.CE, 2), r(cv.RP, 2), cv.decision]).toEqual([25312.5, 159.1, -46.6, 'accept'])
    expect(m17.sig4(cv.EU)).toBe('25312.5')
    const small = m17.lottery({ ...d, L: 1, G: 1.25 })
    expect([small.EV, r(small.CE, 4), r(small.RP, 4), small.decision]).toEqual([100.125, 100.1218, 0.0032, 'accept'])
  })
  it('i17-1 degenerate and wipe-out bets stay finite', () => {
    expect(m17.lottery({ ...m17.I171_DEFAULT, p: 0 }).degenerate).toBe(true)
    expect(m17.lottery({ ...m17.I171_DEFAULT, p: 1 }).degenerate).toBe(true)
    expect(m17.lottery({ ...m17.I171_DEFAULT, L: 0, G: 0 }).degenerate).toBe(true)
    const w = m17.lottery({ ...m17.I171_DEFAULT, L: 100, rho: 0.1 })
    for (const v of [w.EV, w.EU, w.CE, w.RP]) expect(Number.isFinite(v)).toBe(true)
  })
  it('f17-3 spot values', () => {
    for (const [L, v] of m17.F173_LEFT) close(m17.riskPremium(40000, L), v)
    for (const [w, v] of m17.F173_RIGHT) close(m17.riskPremium(w, 30000), v)
  })
  it('i17-2 defaults and reference states', () => {
    const d = m17.insurance(m17.I172_DEFAULT)
    expect([d.EU0, d.CE, d.xmax, d.F, d.RP, r(d.EU1, 3), d.decision]).toEqual([199, 39601, 399, 300, 99, 199.249, 'buy'])
    expect(m17.insurance({ ...m17.I172_DEFAULT, x: 399 }).decision).toBe('indifferent')
    expect(m17.insurance({ ...m17.I172_DEFAULT, x: 500 }).decision).toBe('do not buy')
    const lin = m17.insurance({ ...m17.I172_DEFAULT, kind: 'linear' })
    expect([lin.xmax, lin.RP]).toEqual([300, 0])
    const rich = m17.insurance({ ...m17.I172_DEFAULT, w: 160000 })
    expect([r(rich.xmax, 2), r(rich.RP, 2)]).toEqual([315.4, 15.4])
    const small = m17.insurance({ ...m17.I172_DEFAULT, L: 10000 })
    expect([r(small.xmax, 2), r(small.RP, 2)]).toEqual([107.11, 7.11])
    const log = m17.insurance({ ...m17.I172_DEFAULT, kind: 'log' })
    expect([r(log.EU0, 4), r(log.CE, 2), r(log.xmax, 2), r(log.RP, 2)]).toEqual([10.5828, 39449.31, 550.69, 250.69])
  })
  it('i17-2 edge cases', () => {
    const wipe = m17.insurance({ ...m17.I172_DEFAULT, kind: 'log', L: 40000 })
    expect([wipe.logWipeout, wipe.decision]).toEqual([true, 'buy'])
    expect(m17.insurance({ ...m17.I172_DEFAULT, p: 0 }).noRisk).toBe(true)
    expect(Number.isNaN(m17.insurance({ ...m17.I172_DEFAULT, L: 0 }).rpPct)).toBe(true)
    const hi = m17.insurance({ ...m17.I172_DEFAULT, x: 40000 })
    expect([hi.premiumTooHigh, hi.decision]).toEqual([true, 'none'])
  })
  it('f17-4 pooling', () => {
    expect(m17.F174.map((p) => r(p.sd, 2))).toEqual([2984.96, 943.93, 298.5, 94.39])
    const b = (n: number) => m17.F174.find((p) => p.n === n)!.bars.map(([, pr]) => r(pr, 4))
    expect(b(1)).toEqual([0.99, 0.01])
    expect(b(10)).toEqual([0.9044, 0.0914, 0.0042])
    expect(b(100)).toEqual([0.366, 0.3697, 0.1849, 0.061, 0.0149, 0.0029])
    const k = m17.F174[3].bars
    expect([k[0][0], k[k.length - 1][0]]).toEqual([60, 600])
    expect(r(k.find(([x]) => x === 270)![1], 4)).toBe(0.1256)
    expect(r(k.find(([x]) => x === 300)![1], 4)).toBe(0.1257)
    expect(r(k.find(([x]) => x === 330)![1], 4)).toBe(0.1143)
  })
  it('f17-5 Friedman–Savage', () => {
    expect([0, 5, 15, 25, 40].map((w) => r(m17.fs(w), 4))).toEqual([0, 3.6667, 6, 8.3333, 29.3333])
    expect([m17.fs(2), m17.fs(10), m17.fs(18), m17.fs(26)].map((v) => r(v, 4))).toEqual([1.7707, 5.3333, 6.336, 8.8747])
    const b = m17.chordMid(2, 10)
    expect([b[0], r(b[1], 4), r(m17.fs(6), 4)]).toEqual([6, 3.552, 4.128])
    const d = m17.chordMid(18, 26)
    expect([d[0], r(d[1], 4), r(m17.fs(22), 4)]).toEqual([22, 7.6053, 7.1573])
  })
})

describe('UC17 ch18 — equity and redistribution', () => {
  it('f18-1 floor line endpoints', () => {
    expect(m18.F181.floorLines[0]).toEqual([[3, 5], [5, 3]])
    expect(m18.F181.floorLines[2]).toEqual([[3, 9], [9, 3]])
  })
  it('f18-2 frontiers, optima, Rawlsian points', () => {
    const [a, b, c] = m18.F182
    expect([r(a.end[1], 3), r(b.end[1], 3), r(c.end[1], 3)]).toEqual([10, 9.165, 8.246])
    expect([a.Tu, r(b.Tu, 3), r(c.Tu, 3)]).toEqual([30, 21.667, 9.167])
    expect(a.util.map((v) => r(v, 3))).toEqual([7.071, 7.071])
    expect(b.util.map((v) => r(v, 3))).toEqual([7.638, 6.11])
    expect(c.util.map((v) => r(v, 3))).toEqual([8.416, 5.05])
    expect([a, b, c].map((x) => r(x.rawls[0], 3))).toEqual([7.071, 6.831, 6.519])
    expect([a.Tr, r(b.Tr, 3), c.Tr]).toEqual([30, 33.333, 37.5])
    expect(m18.F182_STATUS_QUO.map((v) => r(v, 3))).toEqual([8.944, 4.472])
    expect(r(m18.welfare(80, 20, 0.2, 0), 3)).toBe(13.416)
    expect(r(m18.welfare(80, 20, 0.2, b.Tu), 3)).toBe(13.748)
  })
  it('f18-3 shares, Lorenz and Gini', () => {
    expect(m18.SHARES_1967.reduce((s, v) => s + v, 0)).toBeCloseTo(100.1, 9)
    expect(m18.lorenz(m18.SHARES_2007).map(([, y]) => r(y, 3))).toEqual([0, 0.034, 0.131, 0.279, 0.503, 1])
    expect(m18.lorenz(m18.SHARES_1967).map(([, y]) => r(y, 4))).toEqual([0, 0.04, 0.1479, 0.3207, 0.5624, 1])
    expect(r(m18.giniOf(m18.lorenz(m18.SHARES_1967)), 3)).toBe(0.372)
    expect(r(m18.giniOf(m18.lorenz(m18.SHARES_2007)), 3)).toBe(0.421)
  })
  it('f18-4 budget lines and Cobb–Douglas workers', () => {
    expect([m18.newBudget(0), m18.newBudget(1000), m18.newBudget(1500), m18.newBudget(1800), m18.newBudget(2000)]).toEqual([36000, 20000, 10000, 10000, 10000])
    expect(m18.oldBudget(0)).toBe(40000)
    expect(r(m18.lnU(0.3, 12000, 1400), 3)).toBe(7.889)
    expect(r(m18.lnU(0.3, 10000, 2000), 3)).toBe(8.084)
    // indifference curve through B passes through B
    close(m18.indiff(0.3, m18.lnU(0.3, 12000, 1400), 1400), 12000, 6)
  })
  it('f18-5 wedge and Laffer', () => {
    expect([m18.F185.revenue, m18.F185.dwl, m18.laffer(4), m18.laffer(10), m18.laffer(20)]).toEqual([3200, 400, 3200, 5000, 0])
  })
  it('f18-6 EITC schedule', () => {
    expect([m18.eitc(0), m18.eitc(12570), m18.eitc(16400), m18.EITC_MAX]).toEqual([0, 5028, 5028, 5028])
    expect(Math.round(m18.EITC_END)).toBe(40343)
    expect([0, 10000, 16400, 30000, 40343].map((y) => Math.round(m18.netEitc(y)))).toEqual([0, 14000, 21428, 32172, 40343])
    expect(Math.round(m18.netEitc(16500))).toBe(21507)
    expect([m18.netGuarantee(0), m18.netGuarantee(10000), m18.netGuarantee(15000)]).toEqual([10000, 10000, 15000])
  })
  it('i18-1 defaults, ρ = −20, ρ = 0, θ = 1', () => {
    const d = m18.dial(1, 2)
    expect([r(d.c1, 1), r(d.c2, 1), r(d.u1, 3), r(d.u2, 3), r(d.W, 3), r(d.min, 3), d.dial]).toEqual([20, 80, 4.472, 17.889, 22.361, 4.472, 'Utilitarian'])
    const raw = m18.dial(-20, 2)
    expect([r(raw.ratio, 2), r(raw.c1, 1), r(raw.c2, 1), raw.dial]).toEqual([3.53, 77.9, 22.1, 'Rawlsian-like'])
    const eq = m18.dial(0, 2)
    expect([eq.ratio, eq.c1, eq.dial]).toEqual([1, 50, 'Equal incomes'])
    expect(m18.dial(-5, 1).equalSplit).toBe(true)
    expect(r(m18.dial(-5, 1).c1, 6)).toBe(50)
    expect(m18.dial(-5, 2).dial).toBe('Intermediate')
    expect(m18.socialWelfare(-3, 0, 4)).toBe(0)
    expect(m18.socialWelfare(0, 0, 4)).toBe(0)
  })
  it('i18-1 isowelfare curve passes through the optimum and stays finite', () => {
    for (const rho of [1, 0.5, 0, -2, -20]) {
      const o = m18.dial(rho, 2)
      const pts = m18.isowelfare(rho, o.W, 12)
      expect(pts.length).toBeGreaterThan(5)
      for (const [x, y] of pts) {
        expect(Number.isFinite(x) && Number.isFinite(y)).toBe(true)
        expect(m18.socialWelfare(rho, x, y)).toBeCloseTo(o.W, 4)
      }
    }
  })
  it('i18-2 defaults and edge cases', () => {
    const o = m18.leaky(80, 20, 0.2)
    expect([r(o.lambdaStar, 3), r(o.Tutil, 2), r(o.Trawls, 2), r(o.W0, 3), r(o.Wutil, 3), r(o.minRawls, 3)]).toEqual([0.5, 21.67, 33.33, 13.416, 13.748, 6.831])
    const hi = m18.leaky(80, 20, 0.6)
    expect([hi.noTransfer, hi.Tutil]).toEqual([true, 0])
    const max = m18.leaky(200, 1, 0.95)
    for (const v of [max.Tutil, max.Trawls, max.W0, max.Wutil, max.minRawls, ...max.rawlsFinal]) expect(Number.isFinite(v)).toBe(true)
    expect(max.Trawls).toBeLessThan(200)
  })
})
