import { describe, expect, it } from 'vitest'
import * as m from '../uc10/math-ch13'
import { LOOP_LABELS, LOOP_PATHS, PEOPLE_EXPRESS, labelText } from '../uc10/cld-data-c'
import { layoutProblems, linkGeom, rectOf, type GNode } from '../uc10/cld-geom'

const close = (v: number, e: number, tol = 5e-4) => expect(Math.abs(v - e)).toBeLessThanOrEqual(tol)

describe('UC10 ch13 sketches (f13-1)', () => {
  it('employees and workweek are consistent with fleet and ratio', () => {
    const emp = [4.34, 14.47, 32.89, 57.89, 100, 71.05]
    const week = [40, 40, 44, 50, 57.9, 48.9]
    const qa = [1, 1, 0.91, 0.8, 0.69, 0.82]
    m.EMPLOYEES.forEach((v, i) => close(v, emp[i], 0.006))
    m.WEEK.forEach((v, i) => close(v, week[i], 0.06))
    m.Q_ACTUAL.forEach((v, i) => close(v, qa[i], 0.006))
  })
  it('ratio turns down before the fleet peaks; actual quality below perceived', () => {
    expect(m.RATIO[1]).toBeGreaterThanOrEqual(m.RATIO[2])
    expect(m.RATIO[3]).toBeLessThan(m.RATIO[2])
    expect(m.FLEET[3]).toBeLessThan(m.FLEET[4])
    for (let i = 2; i < 5; i++) expect(m.Q_ACTUAL[i]).toBeLessThan(m.Q_PERCEIVED[i])
  })
  it('sketchAt interpolates linearly and holds the ends', () => {
    expect(m.sketchAt(m.FLEET, 1981)).toBe(3)
    expect(m.sketchAt(m.FLEET, 1990)).toBe(60)
    close(m.sketchAt(m.FLEET, 1982.5), 17.5)
  })
})

describe('UC10 ch13 staffing ratio (f13-3, i13-1) — TS parity with the chapter script', () => {
  const tau = 0.5
  it('plateaus, rates and r(1) of f13-3', () => {
    const exp: [number, number, number, number][] = [
      [0.25, 0.8996, 2.223, 0.9105],
      [0.5, 0.8314, 2.405, 0.8466],
      [1, 0.7426, 2.693, 0.76],
    ]
    for (const [G, rs, lam, r1] of exp) {
      const g = m.growthRate(G)
      close(m.rStar(g, tau), rs)
      close(m.lambdaOf(g, tau), lam, 1e-3)
      close(m.ratioAt(m.rStar(g, tau), m.lambdaOf(g, tau), 1), r1)
    }
    const g = m.growthRate(1)
    const rs = m.rStar(g, tau)
    const lam = m.lambdaOf(g, tau)
    close(m.ratioAt(rs, lam, 0.25), 0.8739)
    close(m.ratioAt(rs, lam, 0.5), 0.8096)
    close(m.ratioAt(rs, lam, 2), 0.7438)
  })
  it('default readouts of i13-1', () => {
    const r = m.i131(m.I131_DEFAULT)
    close(r.rs, 0.7426)
    close(r.empPerAircraft, 40.8, 0.05)
    close(r.workweek, 53.9, 0.05)
    close(r.tauConst, 0.371, 5e-4)
    close(r.r1, 0.76)
    close(r.Q1, 0.8829)
    close(r.Q2, 0.7973)
    close(r.fleet1, 2, 1e-9)
    close(r.fleet2, 4, 1e-9)
    close(r.Tstar, 0.4293)
    close(r.TstarQuarters, 1.72, 0.005)
    close(r.Gcap, 11.1, 0.05)
    close(m.perceivedClosed(r.rs, r.lam, 1, 0.5), 0.9514)
  })
  it('hire-ahead at T* holds the ratio at one', () => {
    const g = m.growthRate(1)
    const T = m.optimalAhead(g, tau)
    const rs = m.rStar(g, tau, T)
    close(rs, 1, 1e-12)
    close(m.i131({ G: 1, tauH: tau, tauP: 1, T }).r1, 1, 1e-12)
  })
  it('the slower pace of the worked example', () => {
    const r = m.i131({ G: 0.25, tauH: 0.5, tauP: 1, T: 0 })
    close(r.rs, 0.8996)
    close(r.workweek, 44.5, 0.05)
    close(m.growthCap(0.25) * 100, 23.4, 0.05)
  })
  it('closed form of Q equals RK4 (2000 steps) for T = 0 and T > 0', () => {
    for (const p of [m.I131_DEFAULT, { G: 0.5, tauH: 1, tauP: 2, T: 0.2 }, { G: 2, tauH: 0.3, tauP: 0.3, T: 0.1 }]) {
      const g = m.growthRate(p.G)
      const rs = m.rStar(g, p.tauH, p.T)
      const lam = m.lambdaOf(g, p.tauH)
      const num = m.perceivedNumeric(rs, lam, p.tauP, 4, 2000)
      for (const i of [0, 500, 1000, 2000]) close(m.perceivedClosed(rs, lam, p.tauP, (4 * i) / 2000), num[i], 1e-6)
    }
  })
  it('λτP = 1 uses the limit formula without division by zero', () => {
    const rs = 0.7426
    const tauP = 0.5
    const lam = 1 / tauP
    const q = m.perceivedClosed(rs, lam, tauP, 1)
    expect(Number.isFinite(q)).toBe(true)
    const num = m.perceivedNumeric(rs, lam, tauP, 4, 2000)
    close(q, num[500], 1e-6)
    // just outside the 0.001 band the general formula agrees with the limit
    close(m.perceivedClosed(rs, 1 / tauP + 0.0011, tauP, 1), q, 2e-3)
  })
  it('edge cases: no growth, overstaffing, never NaN', () => {
    const r0 = m.i131({ G: 0, tauH: 0.5, tauP: 1, T: 0 })
    expect(r0.noGrowth).toBe(true)
    expect(r0.rs).toBe(1)
    expect(r0.Tstar).toBe(0.5)
    expect(r0.workweek).toBe(40)
    expect(r0.Q1).toBe(1)
    const over = m.i131({ G: 1, tauH: 0.5, tauP: 1, T: 1 })
    expect(over.rs).toBeGreaterThan(1)
    expect(over.workweek).toBe(40)
    expect(over.Q1).toBe(1)
    expect(over.overstaffedPct).toBeGreaterThan(0)
    for (const G of [0, 0.05, 1, 2]) for (const tauH of [0.1, 2]) for (const tauP of [0.1, 3]) for (const T of [0, 1.5]) {
      const r = m.i131({ G, tauH, tauP, T })
      for (const v of Object.values(r)) if (typeof v === 'number') expect(Number.isFinite(v)).toBe(true)
    }
  })
  it('hidden gap polygons only where Q exceeds r', () => {
    const { r, Q } = m.i131Curves(m.I131_DEFAULT)
    const gaps = m.hiddenGap(r, Q)
    expect(gaps.length).toBe(1)
    expect(m.hiddenGap(...(Object.values(m.i131Curves({ G: 0, tauH: 0.5, tauP: 1, T: 0 })).slice(0, 2) as [m.Pts, m.Pts]))).toEqual([])
  })
})

describe('UC10 ch13 loop dominance (f13-4)', () => {
  it('interpolates between key times and stays within [0, 1]', () => {
    close(m.dominanceAt(m.DOMINANCE[0].s, 1983), 1)
    close(m.dominanceAt(m.DOMINANCE[0].s, 1982.125), 0.9)
    close(m.dominanceAt(m.DOMINANCE[4].s, 1986.7), 1)
    for (const b of m.DOMINANCE) {
      for (const t of m.ribbonTimes()) {
        expect(m.dominanceAt(b.s, t)).toBeGreaterThanOrEqual(0)
        expect(m.dominanceAt(b.s, t)).toBeLessThanOrEqual(1)
      }
    }
    expect(m.ribbonTimes()).toContain(m.TURN_T)
  })
})

describe('UC10 ch13 causal loop diagram (f13-2)', () => {
  const L = PEOPLE_EXPRESS
  it('has no collisions between nodes, links, signs and delay marks', () => {
    expect(layoutProblems(L.nodes, L.links, { bounds: { w: L.w, h: L.h } })).toEqual([])
  })
  it('loop types follow the parity of the minus links', () => {
    const sign = (a: string, b: string) => L.links.find((l) => l.from === a && l.to === b)?.sign
    for (const [code, path] of Object.entries(LOOP_PATHS)) {
      let neg = 0
      for (let i = 0; i < path.length; i++) {
        const s = sign(path[i], path[(i + 1) % path.length])
        expect(s, `${code}: ${path[i]} → ${path[(i + 1) % path.length]}`).toBeDefined()
        if (s === '−') neg++
      }
      expect(neg).toBe(m.NEG_LINKS[code])
      expect(code[0] === 'R').toBe(neg % 2 === 0)
    }
  })
  it('three delays, 21 links, 15 nodes', () => {
    expect(L.nodes.length).toBe(15)
    expect(L.links.length).toBe(21)
    expect(L.links.filter((l) => l.delay).map((l) => `${l.from}→${l.to}`).sort()).toEqual(['APU→AC', 'HI→EMP', 'SQ→PAS'])
  })
  it('loop labels stay clear of nodes and links', () => {
    const map = Object.fromEntries(L.nodes.map((n) => [n.id, n]))
    for (const lab of LOOP_LABELS) {
      const w = Math.max(...lab.lines.map((s) => s.length)) * 13 * 0.6
      const h = lab.lines.length * 16
      const t = labelText(lab)
      const tl = t.anchor === 'start' ? t.x : t.anchor === 'end' ? t.x - w : t.x - w / 2
      const rects = [
        { l: lab.x - 24, r: lab.x + 24, t: lab.y - 24, b: lab.y + 24 },
        { l: tl, r: tl + w, t: t.y - h / 2, b: t.y + h / 2 },
      ]
      for (const r of rects) {
        for (const n of L.nodes as GNode[]) {
          const q = rectOf(n)
          expect(q.l < r.r && q.r > r.l && q.t < r.b && q.b > r.t, `${lab.code} over node ${n.id}`).toBe(false)
        }
        for (const l of L.links) {
          const g = linkGeom(map, l)
          for (let k = 0; k <= 40; k++) {
            const p = g.at(k / 40)
            expect(p[0] > r.l && p[0] < r.r && p[1] > r.t && p[1] < r.b, `${lab.code} on link ${l.from}→${l.to}`).toBe(false)
          }
        }
      }
    }
  })
})
