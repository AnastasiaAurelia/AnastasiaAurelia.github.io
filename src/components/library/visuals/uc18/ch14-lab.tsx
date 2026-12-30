import { useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { HatchArea } from '../uc17/shared'
import { StackBars } from './bars'
import { ACCENT, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Ln, Panel, PanelGrid, Trace, VRule, pnum as num, psnum as snum, narrow } from './shared'
import { RICARDO_BASE, debtSummary, solveRicardo, type Ricardo } from './math-ch14'

const onOff = (label: string, value: boolean, onChange: (v: boolean) => void) => (
  <Toggle
    label={label}
    value={value ? 'on' : 'off'}
    onChange={(v) => onChange(v === 'on')}
    options={[
      { value: 'off', label: 'Off' },
      { value: 'on', label: 'On' },
    ]}
  />
)

/* ───────────────────────── i14-1 ───────────────────────── */

export function I141Fig() {
  const [s, setS] = useState<Ricardo>(RICARDO_BASE)
  const set = (k: keyof Ricardo) => (v: number) => setS((q) => ({ ...q, [k]: v }))
  const r = solveRicardo(s)
  const max = 1.6 * Math.max(s.Y1, s.Y2)
  const feasible = r.infeasible === null
  const slope = r.R
  const budget = (x: number) => slope * (r.H - x)
  const inBox = (x: number, y: number) => x >= 0 && x <= max && y >= 0 && y <= max
  const hatch: [number, number][] = [
    [r.Yd1, 0],
    [max, 0],
    [max, max],
    [r.Yd1, max],
  ]
  const messages: string[] = []
  if (r.infeasible === 'wealth') messages.push('After-tax wealth is not positive: no feasible plan with positive consumption')
  else if (r.infeasible === 'yd2') messages.push('Period-2 taxes exceed income: the plan is infeasible without borrowing')
  else {
    if (r.binds) messages.push('Borrowing constraint binds: C1 = disposable income')
    if (s.short && r.B1 !== 0) messages.push('Short horizon: deferred taxes PV = B1 shifted to next generation')
    if (messages.length === 0) messages.push('Ricardian: consumption independent of T1')
  }
  const reset = () => setS(RICARDO_BASE)
  const bars = [
    { x: 0, cat: 'T1', segs: [{ value: s.T1, series: 'lib-c1' as const }], top: num(s.T1, 1) },
    { x: 1, cat: 'T2', segs: [{ value: r.T2, series: 'lib-c1' as const }], top: num(r.T2, 1) },
    ...(r.T3 !== null ? [{ x: 2, cat: 'T3 paid by next generation', segs: [{ value: r.T3, series: 'lib-c3' as const, hatch: true }], top: num(r.T3, 1) }] : []),
  ]
  const money = (v: number) => (feasible ? num(v, 2) : '—')
  return (
    <Fig
      id="i14-1"
      number="14.3"
      kind="Interactive"
      title="Ricardian equivalence lab: choose the period-1 tax and watch saving, not consumption, respond, unless households cannot borrow or will not be around to pay."
      note="The horizontal axis is period-1 consumption, the vertical axis period-2 consumption. Moving T1 slides the endowment point along the budget line; the line itself moves only when spending, incomes or r change. The two toggles switch off the two assumptions of Ricardian equivalence that Section 14.8 examines."
    >
      <PanelGrid cols={2}>
        <Panel title="Consumption choice in the (C1, C2) plane">
          <ChartPlot
            x={[0, max]}
            y={[0, max]}
            xTicks={niceTicks(0, max, 4)}
            yTicks={niceTicks(0, max, 4)}
            xLabel="consumption in period 1, C1"
            yLabel="consumption in period 2, C2"
            height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.9)))}
            label={`Budget line C2 = ${num(slope, 3)} (${num(r.H, 2)} − C1), endowment point (${num(r.Yd1, 1)}, ${num(r.Yd2, 1)}), 45-degree line${feasible ? `, chosen point (${num(r.C1, 2)}, ${num(r.C2, 2)})` : ', no chosen point: plan infeasible'}.${s.constraint ? ' A vertical borrowing wall at C1 = disposable income, with the region to its right hatched.' : ''}`}
          >
            {(c: ChartCtx) => (
              <g>
                {s.constraint && r.Yd1 > 0 && r.Yd1 < max ? <HatchArea pts={hatch} c={c} series="lib-c3" /> : null}
                <Ln c={c} f={(x) => x} x0={0} x1={max} series="muted" dotted width={1.5} />
                {r.H > 0 ? (
                  <ClipBox c={c}>
                    <Trace
                      pts={[
                        [0, budget(0)],
                        [r.H, 0],
                      ]}
                      c={c}
                      series="lib-c1"
                      width={2.5}
                    />
                  </ClipBox>
                ) : null}
                {s.constraint && r.Yd1 > 0 && r.Yd1 < max ? <VRule c={c} x={r.Yd1} series="lib-c3" dashed={false} width={2} /> : null}
                {inBox(r.Yd1, r.Yd2) ? <ChartMarker c={c} at={[r.Yd1, r.Yd2]} series="lib-c2" size={5.5} /> : null}
                {feasible && inBox(r.C1, r.C2) ? <ChartMarker c={c} at={[r.C1, r.C2]} series="lib-c4" shape="ring" size={8} /> : null}
                {inBox(r.Yd1, r.Yd2) ? (
                  <Lbl c={c} at={[r.Yd1, r.Yd2]} dx={9} dy={-9} size={11} series="lib-c2" bold>
                    endowment
                  </Lbl>
                ) : null}
                {feasible && inBox(r.C1, r.C2) ? (
                  <Lbl c={c} at={[r.C1, r.C2]} dx={-10} dy={18} anchor="end" size={11} series="lib-c4" bold>
                    chosen
                  </Lbl>
                ) : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Taxes by period">
          <StackBars
            bars={bars}
            domain={[-0.6, bars.length - 0.4]}
            y={[Math.min(0, s.T1, r.T2) * 1.3, Math.max(60, s.T1, r.T2, r.T3 ?? 0) * 1.2]}
            yLabel="taxes"
            height={300}
            barW={0.6}
            label={`Taxes by period: T1 = ${num(s.T1, 1)}, T2 = ${num(r.T2, 1)}${r.T3 !== null ? `, T3 = ${num(r.T3, 1)} paid by the next generation` : ''}.`}
          />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Budget line C2 = (1 + r)(H − C1); bars: taxes this household pays' },
          { series: 'lib-c2', text: 'Endowment point (Yd1, Yd2)' },
          { series: 'lib-c4', text: 'Chosen point (ring)' },
          { series: 'lib-c3', text: s.constraint ? 'Borrowing wall at C1 = Yd1 (hatched: unavailable)' : 'T3: deferred taxes, paid by the next generation (short horizon only)' },
        ]}
      />
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <SliderField label="Period-1 tax T1" value={s.T1} min={0} max={120} step={1} format={(v) => num(v, 0)} onChange={set('T1')} />
          <SliderField label="Government spending G1" value={s.G1} min={0} max={100} step={1} format={(v) => num(v, 0)} onChange={set('G1')} />
          <SliderField label="Government spending G2" value={s.G2} min={0} max={100} step={1} format={(v) => num(v, 0)} onChange={set('G2')} />
          <SliderField label="Income Y1" value={s.Y1} min={100} max={300} step={1} format={(v) => num(v, 0)} onChange={set('Y1')} />
          <SliderField label="Income Y2" value={s.Y2} min={100} max={300} step={1} format={(v) => num(v, 0)} onChange={set('Y2')} />
          <SliderField label="Interest rate r" unit="percent" value={s.r} min={0} max={20} step={0.5} format={(v) => num(v, 1)} onChange={set('r')} />
        </ControlGrid>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <div className="space-y-1">
            <p className="text-sm text-ink">Borrowing constraint</p>
            {onOff('Borrowing constraint', s.constraint, (v) => setS((q) => ({ ...q, constraint: v })))}
          </div>
          <div className="space-y-1">
            <p className="text-sm text-ink">Short horizon (repay in period 3)</p>
            {onOff('Short horizon (repay in period 3)', s.short, (v) => setS((q) => ({ ...q, short: v })))}
          </div>
        </div>
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-3 space-y-1 text-sm leading-snug" role="status" aria-live="polite" style={feasible ? undefined : { color: ACCENT }}>
        {messages.map((m) => (
          <p key={m}>{m}</p>
        ))}
      </div>
      <StatGrid cols={3}>
        <Stat label="PDV(G) = G1 + G2/(1 + r)" value={num(r.pdvG, 2)} />
        <Stat label="Debt issued B1 = G1 − T1" value={num(r.B1, 2)} sub={r.B1 < 0 ? 'government lends' : undefined} />
        <Stat label="Period-2 tax T2" value={num(r.T2, 2)} />
        {r.T3 !== null ? <Stat label="T3 deferred = (1 + r)² B1" value={num(r.T3, 2)} sub="paid by next generation" /> : null}
        <Stat label="PV of taxes paid by this household" value={num(r.pdvTaxes, 2)} />
        <Stat label="After-tax wealth H" value={num(r.H, 2)} />
        <Stat label="Desired consumption C*" value={feasible || r.infeasible === 'yd2' ? num(r.Cstar, 2) : '—'} />
        <Stat label="Actual C1" value={money(r.C1)} emphasis />
        <Stat label="Actual C2" value={money(r.C2)} emphasis />
        <Stat label="Saving S1" value={money(r.S1)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── i14-2 ───────────────────────── */

interface Debt {
  b0: number
  d: number
  r: number
  g: number
  N: number
  exact: boolean
}
const DEBT0: Debt = { b0: 80, d: 3, r: 3, g: 2, N: 10, exact: true }

export function I142Fig() {
  const [s, setS] = useState<Debt>(DEBT0)
  const set = (k: keyof Debt) => (v: number) => setS((q) => ({ ...q, [k]: v }))
  const sm = debtSummary(s.b0, s.d, s.r, s.g, s.N, s.exact)
  const explodes = sm.explodesAt !== null
  const shown = explodes ? sm.path.slice(0, sm.explodesAt!) : sm.path
  const pts = shown.map((b, t) => [t, b] as [number, number])
  const showStar = sm.bStar !== null && sm.a < 1
  const pathMax = Math.max(...shown, s.b0)
  const pathMin = Math.min(...shown, s.b0)
  const starIn = showStar && Math.abs(sm.bStar!) <= 3 * Math.max(pathMax, 1)
  const hi = Math.max(pathMax, starIn ? sm.bStar! : -Infinity, 1)
  const lo = Math.min(0, pathMin, starIn ? sm.bStar! : Infinity)
  const dom: [number, number] = [lo < 0 ? lo * 1.1 : 0, hi * 1.1]
  const reset = () => setS(DEBT0)
  const dStabText = Math.abs(sm.dStab) < 0.005 ? 'balanced primary budget (0.00% of GDP)' : sm.dStab < 0 ? `primary surplus of ${num(-sm.dStab, 2)}% of GDP` : `primary deficit of ${num(sm.dStab, 2)}% of GDP`
  const starText = (() => {
    switch (sm.verdict) {
      case 'unit':
        return 'a = 1: the ratio changes by exactly d each year; no steady state unless d = 0'
      case 'stable':
        return `b* = ${num(sm.bStar!, 1)}%: stable`
      case 'tipping':
        return `b* = ${num(sm.bStar!, 1)}% is a tipping point: paths above it explode`
      default:
        return 'none: r > g with a deficit, the ratio rises without bound'
    }
  })()
  return (
    <Fig
      id="i14-2"
      number="14.6"
      kind="Interactive"
      title="Debt simulator: project the debt-to-GDP ratio for any interest rate, growth rate and primary deficit."
      note="The horizontal axis is years, the vertical axis the debt ratio in percent of GDP. The dashed flat line is the path with the primary balance that would keep the ratio at its starting value. Set r = g to see a straight line; compare raising r with lowering g to see the difference between the exact and approximate laws."
    >
      <ChartPlot
        x={[0, s.N]}
        y={dom}
        xTicks={(w) => {
          const all = niceTicks(0, s.N, w < 380 ? 3 : 6)
          return all
        }}
        yTicks={niceTicks(dom[0], dom[1], 5)}
        xFormat={(v) => num(v, 0)}
        yFormat={(v) => `${num(v, 0)}%`.replace('-', '−')}
        xLabel="year t"
        yLabel="debt ratio b(t), % of GDP"
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.7)))}
        label={`Debt-to-GDP ratio over ${s.N} years starting at ${s.b0}%: ${explodes ? 'it exceeds 1000% and the plot stops' : `final value ${num(sm.bN, 1)}%`}. A flat dashed line shows the path that holds the ratio at ${s.b0}%.${showStar ? ` The steady state is ${num(sm.bStar!, 1)}%.` : ''}`}
      >
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
            <HRule c={c} y={s.b0} series="lib-c3" width={1.75} />
            {starIn ? <HRule c={c} y={sm.bStar!} series="lib-c4" width={1.75} /> : null}
            <ClipBox c={c}>
              <Trace pts={pts} c={c} series="lib-c1" width={2.5} />
              {pts.length <= 61
                ? pts.map(([t, b]) => <ChartMarker key={t} c={c} at={[t, b]} series="lib-c1" size={3.5} />)
                : null}
            </ClipBox>
            {pts.length > 0 ? (
              <Lbl c={c} at={pts[pts.length - 1]} dx={narrow(c, 400) ? -6 : -8} dy={pts[pts.length - 1][1] >= s.b0 ? -10 : 17} anchor="end" size={11} series="lib-c1" bold>
                {explodes ? '>1000%' : `${num(sm.bN, 1)}%`}
              </Lbl>
            ) : null}
            {starIn ? (
              <Lbl c={c} at={[0, sm.bStar!]} dx={4} dy={sm.bStar! >= s.b0 ? -7 : 15} size={11} series="lib-c4" bold>
                {`b* ${num(sm.bStar!, 1)}%`}
              </Lbl>
            ) : null}
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Debt ratio path (a dot each year)' },
          { series: 'lib-c3', text: 'Stabilising path: ratio held at b0 (dashed)' },
          { series: 'lib-c4', text: 'Steady state b* (dashed; only when a < 1)' },
        ]}
      />
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <SliderField label="Initial ratio b0" unit="% of GDP" value={s.b0} min={0} max={250} step={1} format={(v) => num(v, 0)} onChange={set('b0')} />
          <SliderField label="Primary deficit d" unit="% of GDP" value={s.d} min={-10} max={10} step={0.1} format={(v) => num(v, 1)} onChange={set('d')} />
          <SliderField label="Real interest rate r" unit="percent" value={s.r} min={-5} max={15} step={0.1} format={(v) => num(v, 1)} onChange={set('r')} />
          <SliderField label="Growth rate g" unit="percent" value={s.g} min={-5} max={10} step={0.1} format={(v) => num(v, 1)} onChange={set('g')} />
          <SliderField label="Horizon N" unit="years" value={s.N} min={1} max={60} step={1} format={(v) => num(v, 0)} onChange={set('N')} />
        </ControlGrid>
        <div className="flex flex-wrap items-center gap-4">
          <Toggle
            label="Law of motion"
            value={s.exact ? 'exact' : 'approx'}
            onChange={(v) => setS((q) => ({ ...q, exact: v === 'exact' }))}
            options={[
              { value: 'exact', label: 'Exact' },
              { value: 'approx', label: 'Approximate' },
            ]}
          />
          <ResetButton onClick={reset} />
        </div>
      </div>
      {explodes ? (
        <p className="mt-3 text-sm leading-snug" role="status" style={{ color: ACCENT }}>
          ratio exceeds 1000% of GDP: explosive path
        </p>
      ) : null}
      <StatGrid cols={3}>
        <Stat label={`Final ratio b_${s.N}`} value={explodes ? 'above 1000%' : `${num(sm.bN, 1)}%`} emphasis />
        <Stat label="Change over the horizon" value={explodes ? '—' : `${snum(sm.bN - s.b0, 1)} points`} />
        <Stat label="Factor a" value={num(sm.a, 5)} />
        <Stat label="Steady state b*" value={starText} />
        <Stat label="Stabilising primary balance d_stab" value={dStabText} />
      </StatGrid>
    </Fig>
  )
}
