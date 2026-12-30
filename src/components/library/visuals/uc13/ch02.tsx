import { useId, useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { ChartPlot, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, LegendItem, StrictSliderField } from '@/components/library/viz-kit'
import { HatchDef } from '../uc11/draw'
import { Area, ChartMarker, ClipBox, EqualWrap, Fig, HRule, KeyList, Lbl, Lines, Panel, PanelGrid, Pie, Seg, Trace, VRule, equalHeight, num, pctText, snum } from './shared'
import { F21, F24, F24_BREAKEVEN, F24_STATES, I21_DEFAULT, I22_DEFAULT, arbitrage, debtPayoff, epsL, epsU, equityPayoff, f23Point, fairPrices, leverage, type ArbitrageInput, type Row } from './math-ch02'

type Pt = [number, number]
const sample = (f: (x: number) => number, a: number, b: number, n = 120): Pt[] => Array.from({ length: n + 1 }, (_, i) => [a + ((b - a) * i) / n, f(a + ((b - a) * i) / n)] as Pt)

/* ───────────────────────── f2-1 ───────────────────────── */

function PayoffTable({ rows }: { rows: { name: string; boom: number; bust: number }[] }) {
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full border-collapse text-sm tabular-nums">
        <caption className="sr-only">Payoffs next year</caption>
        <thead>
          <tr className="border-b border-line-strong text-left">
            <th className="py-1 pr-3 font-medium">Claim</th>
            <th className="py-1 pr-3 text-right font-medium">Boom</th>
            <th className="py-1 text-right font-medium">Bust</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className="border-b border-line">
              <td className="py-1 pr-3">{r.name}</td>
              <td className="py-1 pr-3 text-right">{r.boom}</td>
              <td className="py-1 text-right">{r.bust}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function F21Fig() {
  return (
    <Fig
      id="f2-1"
      number="2.1"
      title="Cutting the pie differently does not change its size: the levered firm's debt and equity together are worth exactly what the unlevered firm is worth."
      note="Each pie is the value today of the same asset payoff, $180 million in a boom or $60 million in a bust. Firm L splits that payoff into a senior debt claim (face value 80) and a residual equity claim; the slices change, the total of 111 does not. This is MM's Proof 1 with numbers."
    >
      <div className="@container">
        <div className="grid grid-cols-1 items-start gap-6 @min-[40rem]:grid-cols-[1fr_auto_1fr]">
          <Panel title="Firm U">
            <Pie slices={[{ label: 'Equity', value: 111, series: 'lib-c1' }]} label="Pie of firm U: equity 111, 100 percent." />
            <PayoffTable rows={[{ name: 'U equity', boom: 180, bust: 60 }]} />
            <p className="mt-2 text-sm text-ink-muted">$0.45 · 180 + $0.50 · 60 = 111</p>
          </Panel>
          <div className="text-center font-serif text-5xl leading-none text-ink-muted @min-[40rem]:mt-24" aria-label="equals">
            =
          </div>
          <Panel title="Firm L (debt face 80)">
            <Pie
              slices={[
                { label: 'Debt', value: 66, series: 'lib-c2' },
                { label: 'Equity', value: 45, series: 'lib-c1' },
              ]}
              label="Pie of firm L: debt 66, 59.5 percent, then equity 45, 40.5 percent; the same total of 111 as firm U."
            />
            <PayoffTable
              rows={[
                { name: 'L debt', boom: debtPayoff(F21.boom, F21.face), bust: debtPayoff(F21.bust, F21.face) },
                { name: 'L equity', boom: equityPayoff(F21.boom, F21.face), bust: equityPayoff(F21.bust, F21.face) },
              ]}
            />
            <p className="mt-2 text-sm text-ink-muted">$0.45 · 80 + $0.50 · 60 = 66; $0.45 · 100 = 45</p>
          </Panel>
        </div>
      </div>
      <p className="mt-4 text-sm text-ink-muted">State prices: boom 0.45, bust 0.50. Values in $ millions.</p>
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

function F22Fig() {
  const hatch = `uc13h${useId().replace(/:/g, '')}`
  const F = F21.face
  const debtArea: Pt[] = [[0, 0], [F, F], [200, F], [200, 0]]
  const equityArea: Pt[] = [[F, F], [200, 200], [200, F]]
  const defaultTri: Pt[] = [[0, 0], [F, F], [F, 0]]
  return (
    <Fig
      id="f2-2"
      number="2.3"
      title="Debt receives min(X, F), equity receives max(X − F, 0), and the two always stack up to the asset payoff X."
      note="The horizontal axis is what the assets turn out to be worth; the shaded bands show how that amount is divided. Debt is paid first up to its face value of 80, equity gets the rest, and the top of the two bands is always the 45-degree line: no payoff is lost or created by the split."
    >
      <EqualWrap maxWidth={540}>
        <ChartPlot
          x={[0, 200]}
          y={[0, 200]}
          xTicks={[0, 40, 80, 120, 160, 200]}
          yTicks={[0, 40, 80, 120, 160, 200]}
          xLabel="Asset payoff next year X ($ millions)"
          yLabel="Payoff ($M)"
          label="Stacked payoff bands against the asset payoff X from 0 to 200. Debt receives min(X, 80): rising along the diagonal to 80, then flat. Equity receives max(X − 80, 0): nothing up to 80, then rising one for one, stacked on top of debt so the top of the stack is the 45-degree line. In the bust, X = 60, debt gets 60 and equity 0. In the boom, X = 180, debt gets 80 and equity 100."
          height={equalHeight(200, 200, 76, 60)}
        >
          {(c: ChartCtx) => (
            <g>
              <HatchDef id={hatch} series="lib-c2" />
              <Area pts={debtArea} c={c} series="lib-c2" opacity={0.3} />
              <Area pts={equityArea} c={c} series="lib-c1" opacity={0.3} />
              <Area pts={defaultTri} c={c} fill={`url(#${hatch})`} opacity={0.45} />
              <Trace pts={[[0, 0], [F, F], [200, F]]} c={c} series="lib-c2" width={2.5} />
              <Trace pts={[[0, 0], [F, 0], [200, 200 - F]]} c={c} series="lib-c1" width={2.5} />
              <Trace pts={[[0, 0], [200, 200]]} c={c} series="lib-c3" width={2} dashed />
              <VRule c={c} x={60} y0={0} y1={200} series="muted" dotted />
              <VRule c={c} x={180} y0={0} y1={200} series="muted" dotted />
              <ChartMarker c={c} at={[60, 60]} series="lib-c2" size={4.5} />
              <ChartMarker c={c} at={[60, 0]} series="lib-c1" size={4.5} shape="diamond" />
              <ChartMarker c={c} at={[180, 80]} series="lib-c2" size={4.5} />
              <ChartMarker c={c} at={[180, 180]} series="lib-c3" size={4.5} shape="square" />
              <ChartMarker c={c} at={[180, 0]} series="lib-c1" size={4.5} shape="diamond" />
              <Lbl c={c} at={[62, 30]} dx={4} anchor="start" size={11} bold>
                bust (60): D 60, E 0
              </Lbl>
              <Lbl c={c} at={[178, 130]} dx={-4} anchor="end" size={11} bold>
                boom (180): D 80, E 100
              </Lbl>
              <Lbl c={c} at={[F, F]} dx={-8} dy={-10} anchor="end" size={12} bold>
                F = 80
              </Lbl>
              <Lbl c={c} at={[198, 200]} dy={14} anchor="end" series="lib-c3" size={11} bold>
                assets X
              </Lbl>
              <Lbl c={c} at={[4, 178]} anchor="start" size={11}>
                default: debt
              </Lbl>
              <Lbl c={c} at={[4, 178]} dy={13} anchor="start" size={11}>
                takes everything
              </Lbl>
              <Seg c={c} a={[22, 168]} b={[58, 28]} series="muted" width={1} dotted />
            </g>
          )}
        </ChartPlot>
      </EqualWrap>
      <KeyList
        items={[
          { series: 'lib-c2', opacity: 0.45, text: 'Debt: min(X, F)' },
          { series: 'lib-c1', opacity: 0.45, text: 'Equity: max(X − F, 0), stacked on debt' },
          { series: 'lib-c3', text: 'Total payoff X (45° line)' },
          { series: 'lib-c2', hatch: true, text: 'Hatched: default region X < 80' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f2-3 ───────────────────────── */

const MathLabel = ({ children }: { children: string }) => <InlineMath latex={children} />

function F23Panel({ kind }: { kind: 'beta' | 'return' }) {
  const beta = kind === 'beta'
  const pick = (risky: boolean, key: 'betaE' | 'betaD' | 'rE' | 'rD') => (x: number) => f23Point(x, risky)[key]
  const asset = beta ? 0.9 : 9.4
  const scale = beta ? 1 : 100
  const curve = (risky: boolean, k: 'E' | 'D') => sample((x) => pick(risky, (beta ? `beta${k}` : `r${k}`) as 'betaE')(x) * scale, 0, 1.5, 60)
  const eS = curve(false, 'E')
  const eR = curve(true, 'E')
  const dS = curve(false, 'D')
  const dR = curve(true, 'D')
  const at1 = (pts: Pt[]) => pts[40]
  const names = beta ? { a: 'βA', e: 'βE', d: 'βD' } : { a: 'rA', e: 'rE', d: 'rD' }
  return (
    <ChartPlot
      x={[0, 1.5]}
      y={beta ? [0, 2.5] : [0, 20]}
      xTicks={[0, 0.25, 0.5, 0.75, 1, 1.25, 1.5]}
      yTicks={beta ? [0, 0.5, 1, 1.5, 2, 2.5] : [0, 4, 8, 12, 16, 20]}
      yFormat={beta ? undefined : (v) => `${v}%`}
      xFormat={(v) => String(v)}
      xLabel="Debt-to-equity ratio D/E"
      label={
        beta
          ? 'Beta against D/E from 0 to 1.5. Asset beta is flat at 0.9. Equity beta rises from 0.9 to 2.25 with safe debt and to 1.818 with risky debt. Debt beta is 0 with safe debt and rises to 0.288 with risky debt.'
          : 'Required return against D/E from 0 to 1.5. The asset return is flat at 9.4 percent. The cost of equity rises from 9.4 to 17.5 percent with safe debt and to 14.9 percent with risky debt. The cost of debt is 4 percent when safe and rises to 5.7 percent when risky.'
      }
      padRight={36}
      height={(w) => Math.min(340, Math.max(260, w * 0.8))}
    >
      {(c) => (
        <g>
          <Trace pts={[[0, asset], [1.5, asset]]} c={c} series="lib-c3" width={2.5} />
          <Trace pts={dS} c={c} series="lib-c2" width={2.5} />
          <Trace pts={dR} c={c} series="lib-c2" width={2.5} dashed />
          <Trace pts={eS} c={c} series="lib-c1" width={2.5} />
          <Trace pts={eR} c={c} series="lib-c1" width={2.5} dashed />
          <VRule c={c} x={1} series="muted" dotted />
          {[eS, eR, dS, dR].map((pts, i) => (
            <ChartMarker key={i} c={c} at={at1(pts)} series={i < 2 ? 'lib-c1' : 'lib-c2'} size={3.5} />
          ))}
          <ChartMarker c={c} at={[1, asset]} series="lib-c3" size={3.5} />
          <Lbl c={c} at={[1.5, asset]} dx={4} dy={4} anchor="start" series="lib-c3" bold size={11}>
            {names.a}
          </Lbl>
          <Lbl c={c} at={eS[60]} dx={4} dy={4} anchor="start" series="lib-c1" bold size={11}>
            {names.e}
          </Lbl>
          <Lbl c={c} at={eR[60]} dx={4} dy={4} anchor="start" series="lib-c1" bold size={11}>
            {names.e}
          </Lbl>
          <Lbl c={c} at={dS[60]} dx={4} dy={-3} anchor="start" series="lib-c2" bold size={11}>
            {names.d}
          </Lbl>
          <Lbl c={c} at={dR[60]} dx={4} dy={-7} anchor="start" series="lib-c2" bold size={11}>
            {names.d}
          </Lbl>
        </g>
      )}
    </ChartPlot>
  )
}

function F23Fig() {
  return (
    <Fig
      id="f2-3"
      number="2.4"
      title="Leverage leaves the asset beta and the asset return flat but raises the equity beta and the cost of equity."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="The horizontal axis is the debt-to-equity ratio. The asset line is flat in both panels because leverage does not change what the assets are; the equity curves rise because a fixed claim stands ahead of equity. The risky-debt schedule is an author illustration chosen to match Worked example 2.6 (βD = 0.2 at D/E = 1); the course's slides 31–32 show the same three curves."
    >
      <PanelGrid>
        <Panel title="Beta">
          <F23Panel kind="beta" />
        </Panel>
        <Panel title="Required return">
          <F23Panel kind="return" />
        </Panel>
      </PanelGrid>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c3">
          Asset: <MathLabel>{'\\beta_A = 0.9,\\ r_A = 9.4\\%'}</MathLabel> (flat)
        </LegendItem>
        <LegendItem series="lib-c1">
          Equity: <MathLabel>{'\\beta_E,\\ r_E'}</MathLabel>
        </LegendItem>
        <LegendItem series="lib-c2">
          Debt: <MathLabel>{'\\beta_D,\\ r_D'}</MathLabel>
        </LegendItem>
      </ul>
      <p className="mt-2 text-sm text-ink-muted">
        Solid: safe debt; dashed: risky debt (illustrative <MathLabel>{'\\beta_D = 0.8\\,(D/V)^2'}</MathLabel>). Dots mark D/E = 1. Here <MathLabel>{'r_f = 4\\%'}</MathLabel> and the market risk premium is 6%.
      </p>
    </Fig>
  )
}

/* ───────────────────────── f2-4 ───────────────────────── */

const fmtK = (v: number): string => (v === 0 ? '0' : `${v / 1000}k`)

function F24Fig() {
  const ebits = [0, 400000] as const
  const u: Pt[] = ebits.map((e) => [e, epsU(e)] as Pt)
  const l: Pt[] = ebits.map((e) => [e, epsL(e)] as Pt)
  return (
    <Fig
      id="f2-4"
      number="2.6"
      title="Leverage makes EPS a steeper function of EBIT, raising EPS above the break-even EBIT and lowering it below."
      note="Each line shows EPS for a given EBIT before (40,000 shares, no debt) and after (24,000 shares, $800,000 debt at 8%) the recap of Worked example 2.7. The levered line is steeper because there are fewer shares, and lower at zero EBIT because interest is paid first; the share price stays $50 because the cost of equity rises from 12% to 14.67%."
    >
      <ChartPlot
        x={[0, 400000]}
        y={[-3, 15]}
        xTicks={(w) => (w < 480 ? [0, 80000, 160000, 240000, 320000, 400000] : [0, 40000, 80000, 120000, 160000, 200000, 240000, 280000, 320000, 360000, 400000])}
        yTicks={Array.from({ length: 19 }, (_, i) => i - 3)}
        xFormat={fmtK}
        yFormat={(v) => (v < 0 ? `−${-v}` : String(v))}
        xLabel="EBIT ($)"
        yLabel="EPS ($)"
        label="EPS against EBIT from 0 to 400,000 dollars. Unlevered EPS is EBIT divided by 40,000 shares. Levered EPS is EBIT minus 64,000 interest, divided by 24,000 shares; it is steeper and crosses zero at 64,000. The lines cross at EBIT 160,000 where EPS is 4. At the bad, expected and good EBIT of 120,000, 240,000 and 360,000 unlevered EPS is 3, 6 and 9 and levered EPS is 2.33, 7.33 and 12.33."
        height={(w) => Math.min(460, Math.max(390, w * 0.72))}
      >
        {(c) => (
          <g>
            <HRule c={c} y={0} series="muted" dashed={false} width={1.5} />
            <Trace pts={u} c={c} series="lib-c3" width={2.5} />
            <Trace pts={l} c={c} series="lib-c1" width={2.5} />
            {F24_STATES.map((s) => {
              const eu = epsU(s.ebit)
              const el = epsL(s.ebit)
              const lowerIsL = el < eu
              return (
                <g key={s.name}>
                  <VRule c={c} x={s.ebit} y0={-3} y1={15} series="muted" dotted />
                  <ChartMarker c={c} at={[s.ebit, eu]} series="lib-c3" size={4} />
                  <ChartMarker c={c} at={[s.ebit, el]} series="lib-c1" size={4} />
                  <Lbl c={c} at={[s.ebit, eu]} anchor={lowerIsL ? 'end' : 'start'} dx={lowerIsL ? -8 : 8} dy={lowerIsL ? -8 : 16} series="lib-c3" size={11} bold>
                    {num(eu, 2)}
                  </Lbl>
                  <Lbl c={c} at={[s.ebit, el]} anchor={lowerIsL ? 'start' : 'end'} dx={lowerIsL ? 8 : -8} dy={lowerIsL ? 16 : -8} series="lib-c1" size={11} bold>
                    {num(el, 2)}
                  </Lbl>
                </g>
              )
            })}
            <ChartMarker c={c} at={[F24_BREAKEVEN, 4]} series="lib-c4" size={5.5} shape="diamond" />
            <Seg c={c} a={[70000, 8.1]} b={[F24_BREAKEVEN, 4]} series="lib-c4" width={1} dotted />
            <Lbl c={c} at={[8000, 9.6]} anchor="start" series="lib-c4" size={11} bold>
              break-even EBIT 160,000
            </Lbl>
            <Lbl c={c} at={[8000, 8.6]} anchor="start" series="lib-c4" size={11} bold>
              = 8% of assets
            </Lbl>
            <Lbl c={c} at={[8000, 13.8]} anchor="start" size={11}>
              Share price $50 in both cases
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c3">Unlevered: EPS = EBIT / {F24.sharesU.toLocaleString('en-US')}</LegendItem>
        <LegendItem series="lib-c1">
          Levered: EPS = (EBIT − {F24.interest.toLocaleString('en-US')}) / {F24.sharesL.toLocaleString('en-US')}
        </LegendItem>
        <LegendItem series="lib-c4">Break-even EBIT 160,000, EPS 4</LegendItem>
      </ul>
      <p className="mt-2 text-sm text-ink-muted">Marked states (EBIT 120,000 / 240,000 / 360,000): unlevered EPS 3.00 / 6.00 / 9.00; levered EPS 2.33 / 7.33 / 12.33.</p>
    </Fig>
  )
}

/* ───────────────────────── i2-1 ───────────────────────── */

type LevState = { w: number; betaA: number; rf: number; m: number; safe: boolean; betaD: number; sigmaA: number }
const L0: LevState = { w: I21_DEFAULT.w, betaA: I21_DEFAULT.betaA, rf: I21_DEFAULT.rf * 100, m: I21_DEFAULT.m * 100, safe: true, betaD: I21_DEFAULT.betaD, sigmaA: I21_DEFAULT.sigmaA * 100 }

function BalanceBar({ w }: { w: number }) {
  const h = 200
  const dh = h * w
  return (
    <div className="mx-auto w-[7.5rem]">
      <svg width="120" height={h + 4} viewBox={`0 0 120 ${h + 4}`} role="img" aria-label={`Balance sheet of value V: debt ${num(w * 100, 0)} percent on top, equity ${num((1 - w) * 100, 0)} percent below.`} className="block max-w-full">
        <rect x={20} y={2} width={80} height={dh} style={{ fill: 'var(--lib-c2)', fillOpacity: 0.85 }} />
        <rect x={20} y={2 + dh} width={80} height={h - dh} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.85 }} />
        {dh >= 20 ? (
          <text x={60} y={2 + dh / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3} style={{ fill: 'var(--color-ink)' }}>
            D {num(w * 100, 0)}%
          </text>
        ) : null}
        {h - dh >= 20 ? (
          <text x={60} y={2 + dh + (h - dh) / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3} style={{ fill: 'var(--color-ink)' }}>
            E {num((1 - w) * 100, 0)}%
          </text>
        ) : null}
      </svg>
      <p className="mt-1 text-center text-sm text-ink-muted">Value V = D + E</p>
    </div>
  )
}

function I21Fig() {
  const [s, setS] = useState(L0)
  const set = <K extends keyof LevState>(k: K) => (x: LevState[K]) => setS((p) => ({ ...p, [k]: x }))
  const inp = { w: s.w, betaA: s.betaA, rf: s.rf / 100, m: s.m / 100, betaD: s.betaD, sigmaA: s.sigmaA / 100, safe: s.safe }
  const l = useMemo(() => leverage(inp), [s.w, s.betaA, s.rf, s.m, s.betaD, s.sigmaA, s.safe]) // eslint-disable-line react-hooks/exhaustive-deps
  const curves = useMemo(() => {
    const ws = Array.from({ length: 91 }, (_, i) => i / 100)
    const rows = ws.map((w) => leverage({ ...inp, w }))
    return {
      rA: ws.map((w, i) => [w, rows[i].rA * 100] as Pt),
      rD: ws.map((w, i) => [w, rows[i].rD * 100] as Pt),
      rE: rows[0].impossible ? [] : ws.map((w, i) => [w, rows[i].rE * 100] as Pt),
      wacc: rows[0].impossible ? [] : ws.map((w, i) => [w, rows[i].wacc * 100] as Pt),
    }
  }, [s.betaA, s.rf, s.m, s.betaD, s.safe]) // eslint-disable-line react-hooks/exhaustive-deps
  const top = Math.max(10, ...curves.rE.map((p) => p[1]), ...curves.rA.map((p) => p[1]), ...curves.rD.map((p) => p[1]))
  const yTicks = niceTicks(0, top, 5)
  const yMax = yTicks[yTicks.length - 1] < top ? yTicks[yTicks.length - 1] + (yTicks[1] - yTicks[0]) : yTicks[yTicks.length - 1]
  const ok = !l.impossible
  const dash = '—'
  return (
    <Fig
      id="i2-1"
      number="2.5"
      kind="Interactive"
      title="Leverage lab: move the debt ratio and watch the cost of equity rise while the WACC stays put."
      note="The slider sets the fraction of the firm financed by debt; the asset beta and asset return are properties of the business and do not move. The cost of equity rises to compensate shareholders for financial risk, and it rises by exactly enough to keep the weighted average equal to the asset return: the WACC curve lies on top of the flat r_A line."
    >
      <div className="@container">
        <div className="grid grid-cols-1 items-start gap-5 @min-[40rem]:grid-cols-[1fr_8rem]">
          <div className="min-w-0">
            <ChartPlot
              x={[0, 0.9]}
              y={[0, yMax]}
              xTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]}
              yTicks={yTicks}
              yFormat={(v) => `${v}%`}
              xFormat={(v) => String(v)}
              xLabel="Debt ratio D/V"
              yLabel="Required return"
              label={`Required returns against the debt ratio from 0 to 0.9. The asset return is flat at ${num(l.rA * 100, 2)} percent and the WACC lies on top of it. ${ok ? `The cost of equity rises to ${num(curves.rE[90][1], 1)} percent at D/V = 0.9.` : 'The cost of equity is not drawn because the debt beta exceeds the asset beta.'} The cost of debt is ${num(l.rD * 100, 2)} percent. A vertical marker shows the current debt ratio ${num(s.w, 2)}.`}
              padRight={20}
              height={(w) => Math.min(380, Math.max(280, w * 0.7))}
            >
              {(c) => (
                <g>
                  <ClipBox c={c}>
                    {ok ? <Trace pts={curves.wacc} c={c} series="lib-c4" width={7} dashed={false} opacity={0.45} /> : null}
                    <Trace pts={curves.rA} c={c} series="lib-c3" width={2.5} />
                    <Trace pts={curves.rD} c={c} series="lib-c2" width={2.5} />
                    {ok ? <Trace pts={curves.rE} c={c} series="lib-c1" width={2.5} /> : null}
                  </ClipBox>
                  <VRule c={c} x={s.w} series="muted" />
                  <ChartMarker c={c} at={[s.w, l.rA * 100]} series="lib-c3" size={4} />
                  <ChartMarker c={c} at={[s.w, l.rD * 100]} series="lib-c2" size={4} />
                  {ok ? <ChartMarker c={c} at={[s.w, l.rE * 100]} series="lib-c1" size={4} /> : null}
                  <Lbl c={c} at={[0.02, l.rA * 100]} dy={-18} anchor="start" series="lib-c4" size={11} bold>
                    WACC = rA
                  </Lbl>
                  <Lbl c={c} at={[0.02, l.rA * 100]} dy={-6} anchor="start" series="lib-c3" size={11} bold>
                    rA
                  </Lbl>
                  <Lbl c={c} at={[0.9, l.rD * 100]} dy={-6} anchor="end" series="lib-c2" size={11} bold>
                    rD
                  </Lbl>
                  {ok ? (
                    <Lbl c={c} at={[0.9, curves.rE[90][1]]} dx={-4} dy={14} anchor="end" series="lib-c1" size={11} bold>
                      rE
                    </Lbl>
                  ) : null}
                </g>
              )}
            </ChartPlot>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
              <LegendItem series="lib-c1">
                Cost of equity <MathLabel>r_E</MathLabel>
              </LegendItem>
              <LegendItem series="lib-c2">
                Cost of debt <MathLabel>r_D</MathLabel>
              </LegendItem>
              <LegendItem series="lib-c3">
                Asset return <MathLabel>r_A</MathLabel> (flat)
              </LegendItem>
              <LegendItem series="lib-c4">WACC (thick, underneath r_A)</LegendItem>
            </ul>
          </div>
          <BalanceBar w={s.w} />
        </div>
      </div>
      <div className="mt-5 space-y-4">
        <ControlGrid max={2}>
          <StrictSliderField name="Debt ratio" label="Debt ratio D/V" value={s.w} min={0} max={0.9} step={0.01} format={(x) => num(x, 2)} onChange={set('w')} />
          <StrictSliderField name="Asset beta" label="Asset beta βA" value={s.betaA} min={0.2} max={2} step={0.05} format={(x) => num(x, 2)} onChange={set('betaA')} />
          <StrictSliderField name="Riskless rate" label="Riskless rate rf" value={s.rf} min={0} max={10} step={0.1} unit="%" format={(x) => `${num(x, 1)}%`} onChange={set('rf')} />
          <StrictSliderField name="Market risk premium" label="Market risk premium m" value={s.m} min={2} max={10} step={0.1} unit="%" format={(x) => `${num(x, 1)}%`} onChange={set('m')} />
          <StrictSliderField name="Asset volatility" label="Asset volatility σA" value={s.sigmaA} min={5} max={60} step={1} unit="%" format={(x) => `${x}%`} onChange={set('sigmaA')} />
        </ControlGrid>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="text-sm text-ink">Debt mode</span>
          <Toggle
            label="Debt mode"
            value={s.safe ? 'safe' : 'risky'}
            onChange={(v) => set('safe')(v === 'safe')}
            options={[
              { value: 'safe', label: 'Safe debt' },
              { value: 'risky', label: 'Risky debt' },
            ]}
          />
        </div>
        <div className="min-w-0">
          <ControlGrid max={2}>
            <StrictSliderField name="Debt beta" label={s.safe ? 'Debt beta βD (risky mode only)' : 'Debt beta βD'} value={s.betaD} min={0} max={1} step={0.01} format={(x) => num(x, 2)} onChange={set('betaD')} />
          </ControlGrid>
          <p className="mt-2 text-sm text-ink-muted" aria-live="polite">
            {s.safe ? `Debt beta ${num(s.betaD, 2)} is set but not used while debt is safe (βD = 0); switch to risky debt to apply it.` : `Risky debt: βD = ${num(s.betaD, 2)} is used.`}
          </p>
        </div>
        <ResetButton onClick={() => setS(L0)} />
      </div>
      <div className="mt-5">
        <StatGrid cols={4}>
          <Stat label="D/E" value={num(l.de, 2)} />
          <Stat label="Debt beta βD" value={num(l.betaD, 3)} />
          <Stat label="Equity beta βE" value={ok ? num(l.betaE, 3) : dash} />
          <Stat label="Asset return rA" value={pctText(l.rA, 2)} />
          <Stat label="Cost of debt rD" value={pctText(l.rD, 2)} />
          <Stat label="Cost of equity rE" value={ok ? pctText(l.rE, 2) : dash} emphasis />
          <Stat label="WACC" value={ok ? pctText(l.wacc, 2) : dash} emphasis />
          <Stat label="Equity volatility σE" value={l.sigmaE !== null ? pctText(l.sigmaE, 1) : 'needs the debt–equity covariance'} />
        </StatGrid>
      </div>
      <Lines>
        {ok ? (
          <>
            <p>
              Check: r_A + (D/E)(r_A − r_D) = {pctText(l.rECheck, 2)}
            </p>
            <p>WACC − r_A = {num((l.wacc - l.rA) * 100, 2)} points</p>
          </>
        ) : (
          <p>Debt riskier than the assets is not possible: set β_D ≤ β_A. The equity readouts are not computed.</p>
        )}
        {s.w === 0 ? <p>All-equity firm: r_E = r_A.</p> : null}
        {l.equalRisk ? <p>Debt as risky as the assets: β_E = β_A at every leverage.</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── i2-2 ───────────────────────── */

const colourOf = (v: number): string | undefined => (v > 0.0049 ? 'var(--lib-c3)' : v < -0.0049 ? 'var(--lib-c1)' : undefined)

function Cell({ v, bold }: { v: number; bold?: boolean }) {
  return (
    <td className={`py-1 pl-3 text-right tabular-nums ${bold ? 'font-semibold' : ''}`} style={{ color: colourOf(v) }}>
      {snum(v, 2)}
    </td>
  )
}

function StateBars({ x, f, title }: { x: number; f: number; title: string }) {
  const debt = debtPayoff(x, f)
  const eq = equityPayoff(x, f)
  const top = Math.max(x, 1) * 1.15
  const ticks = niceTicks(0, top, 4)
  return (
    <ChartPlot
      x={[0, 2.1]}
      y={[0, ticks[ticks.length - 1] >= top ? ticks[ticks.length - 1] : top]}
      xTicks={[0.55, 1.55]}
      xFormat={(v) => (v < 1 ? 'L: debt + equity' : 'U: equity')}
      yTicks={ticks}
      label={`${title}: firm L pays debt ${num(debt, 1)} and equity ${num(eq, 1)}, total ${num(x, 1)}; firm U's equity pays ${num(x, 1)}. The two bars have equal height.`}
      height={() => 230}
    >
      {(c) => {
        const bar = (cx: number, from: number, to: number, series: 'lib-c1' | 'lib-c2' | 'lib-c3', text: string) =>
          to - from > 0 ? (
            <g key={text + cx}>
              <rect x={c.sx(cx - 0.4)} y={c.sy(to)} width={c.sx(cx + 0.4) - c.sx(cx - 0.4)} height={c.sy(from) - c.sy(to)} style={{ fill: seriesColour(series), fillOpacity: 0.85, stroke: 'var(--color-paper)' }} />
              {c.sy(from) - c.sy(to) >= 16 ? (
                <text x={c.sx(cx)} y={(c.sy(from) + c.sy(to)) / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3} style={{ fill: 'var(--color-ink)' }}>
                  {text}
                </text>
              ) : null}
            </g>
          ) : null
        return (
          <g>
            {bar(0.55, 0, debt, 'lib-c2', `D ${num(debt, 1)}`)}
            {bar(0.55, debt, debt + eq, 'lib-c1', `E ${num(eq, 1)}`)}
            {bar(1.55, 0, x, 'lib-c3', `E_U ${num(x, 1)}`)}
          </g>
        )
      }}
    </ChartPlot>
  )
}

const A0 = { ...I22_DEFAULT }

function I22Fig() {
  const [p, setP] = useState<ArbitrageInput>(A0)
  const set = (k: keyof ArbitrageInput) => (x: number) => setP((s) => ({ ...s, [k]: x }))
  const a = useMemo(() => arbitrage(p), [p])
  const [eq, debt, u] = a.rows
  const row = (r: Row, highlight?: boolean) => (
    <tr key={r.name} className={`border-b border-line ${highlight ? 'bg-paper-muted font-semibold' : ''}`} style={highlight ? { background: 'color-mix(in oklab, var(--lib-c4) 12%, transparent)' } : undefined}>
      <td className="py-1 pr-3">{r.name}</td>
      <Cell v={r.today} bold={highlight} />
      <Cell v={r.boom} bold={highlight} />
      <Cell v={r.bust} bold={highlight} />
    </tr>
  )
  const debtText = a.debtState === 'riskless' ? 'Debt is riskless.' : a.debtState === 'both' ? 'Debt defaults in both states.' : `Debt defaults in the ${a.debtState}.`
  const sl = (k: keyof ArbitrageInput, name: string, label: string, max: number, step: number, unit?: string, min = 0) => (
    <StrictSliderField name={name} label={label} value={p[k]} min={min} max={max} step={step} unit={unit} format={(x) => num(x, step < 1 ? 1 : 0)} onChange={set(k)} />
  )
  return (
    <Fig
      id="i2-2"
      number="2.2"
      kind="Interactive"
      title="Arbitrage desk: if an unlevered firm and a levered twin are priced inconsistently, a riskless profit appears."
      note="Each row is a trade in a fraction α of a firm's securities; the columns show cash today and payoffs next year in each state. Buying L's debt and equity together reproduces U's payoff exactly, so the only possible difference between the two sides is today's price, and any such difference is free money."
    >
      <div
        role="status"
        aria-live="polite"
        className="rounded-sm border px-4 py-3 text-sm font-semibold text-ink"
        style={{ borderColor: a.consistent ? 'var(--color-line-strong)' : 'var(--lib-c3)', background: a.consistent ? undefined : 'color-mix(in oklab, var(--lib-c3) 12%, transparent)' }}
      >
        {a.consistent ? 'No arbitrage: prices consistent with MM (E_U = D_L + E_L).' : `Arbitrage: profit today $${a.profitDollars.toLocaleString('en-US')}, zero later.`}
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[22rem] border-collapse text-sm" aria-label="Arbitrage trades: cash today and payoffs next year in boom and bust, in dollars millions">
          <caption className="label-mono pb-2 text-left text-ink-muted">Trades ($ millions): a + sign is cash in or a payoff received, a − sign is cash out or a payoff owed</caption>
          <thead>
            <tr className="border-b border-line-strong text-left">
              <th className="py-1 pr-3 font-medium">Position</th>
              <th className="py-1 pl-3 text-right font-medium">Today</th>
              <th className="py-1 pl-3 text-right font-medium">Boom</th>
              <th className="py-1 pl-3 text-right font-medium">Bust</th>
            </tr>
          </thead>
          <tbody>
            {row(eq)}
            {row(debt)}
            {row(a.subtotal, true)}
            {row(u)}
            {row(a.total, true)}
          </tbody>
        </table>
      </div>
      <p className="mt-1 text-sm text-ink-muted">{a.sign === 0 ? 'No trade: all positions are zero.' : a.sign > 0 ? 'Gap is positive: buy L’s equity and debt, sell U’s equity.' : 'Gap is negative: reverse every position (sell L’s equity and debt, buy U’s equity).'}</p>
      <div className="mt-4">
        <PanelGrid>
          <Panel title={`Boom: X = ${num(p.x1, 0)}`}>
            <StateBars x={p.x1} f={p.f} title="Boom" />
          </Panel>
          <Panel title={`Bust: X = ${num(p.x2, 0)}`}>
            <StateBars x={p.x2} f={p.f} title="Bust" />
          </Panel>
        </PanelGrid>
        <KeyList
          items={[
            { series: 'lib-c2', opacity: 0.85, text: "L's debt min(X, F)" },
            { series: 'lib-c1', opacity: 0.85, text: "L's equity max(X − F, 0), stacked on the debt" },
            { series: 'lib-c3', opacity: 0.85, text: "U's equity X" },
          ]}
        />
      </div>
      <div className="mt-5 space-y-4">
        <ControlGrid max={2}>
          {sl('x1', 'Boom payoff', 'Boom payoff X₁', 300, 1)}
          {sl('x2', 'Bust payoff', 'Bust payoff X₂', 300, 1)}
          {sl('f', 'Face value', 'Face value F', 300, 1)}
          {sl('dL', 'Debt value', "L's debt value D_L", 300, 0.5)}
          {sl('eL', 'Equity value', "L's equity value E_L", 300, 0.5)}
          {sl('eU', 'Equity value', "U's equity value E_U", 400, 0.5)}
          {sl('alpha', 'Fraction traded', 'Fraction traded α', 100, 0.1, '%', 0.1)}
        </ControlGrid>
        <ButtonRow label="Presets">
          <ActionButton onClick={() => setP((s) => { const [d, e, eu] = fairPrices(s); return { ...s, dL: d, eL: e, eU: eu } })}>Fair prices (state prices 0.45 / 0.50)</ActionButton>
          <ActionButton onClick={() => setP({ ...A0, eU: 105 })}>Reverse case</ActionButton>
        </ButtonRow>
        <ResetButton onClick={() => setP(A0)} />
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="Gap g = E_U − (D_L + E_L)" value={snum(a.gap, 2)} sub="$ millions" />
          <Stat label="Profit today α|g|" value={`${num(a.profit, 4)}`} sub={`$ millions = $${a.profitDollars.toLocaleString('en-US')}`} emphasis />
          <Stat label="Net payoff next year" value="0.00 boom, 0.00 bust" sub="always zero" />
        </StatGrid>
      </div>
      <Lines>
        <p>{debtText}</p>
        {a.equityWorthless ? <p>Equity is worthless at these payoffs; any positive E_L is itself mispriced.</p> : null}
        {a.unlevered ? <p>Firm L is unlevered: the debt rows are zero.</p> : null}
        {a.riskless ? <p>Payoff is riskless: X₁ = X₂.</p> : null}
      </Lines>
    </Fig>
  )
}

export function Ch02Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f2-1':
      return <F21Fig />
    case 'i2-2':
      return <I22Fig />
    case 'f2-2':
      return <F22Fig />
    case 'f2-3':
      return <F23Fig />
    case 'i2-1':
      return <I21Fig />
    case 'f2-4':
      return <F24Fig />
    default:
      return null
  }
}

