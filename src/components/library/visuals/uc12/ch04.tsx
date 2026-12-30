import { useId, useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, fmtUsdShort, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { sample } from '../uc11/chart'
import { Arr, ChartMarker, ClipBox, Fig, HRule, HatchDef, Lbl, Lines, Panel, PanelGrid, SBar, Trace, VRule, money } from './shared'
import {
  F41_CASES,
  F42_RATES,
  F43,
  I41_DEFAULTS,
  LOAN_DEFAULTS,
  annuityParts,
  demand,
  doublingExact,
  fisherI41,
  i41Econ,
  loan,
  midPayment,
  realFactor,
  rule693,
  rule72,
  ruleError,
  type I41Params,
  type LoanParams,
} from './math-ch04'

type Pt = [number, number]
const f4 = (v: number | null) => (v === null ? '—' : fmt(v, 4))
const pct1 = (v: number | null) => (v === null ? '—' : `${fmt(v * 100, 1)}%`)

/* ───────────────────────── f4-1 ───────────────────────── */

const F41_SERIES = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const

function F41Fig() {
  const curves = useMemo(() => F41_CASES.map((c) => sample((R) => demand(c.econ, R), 1.5, 6, 180)), [])
  const cross = useMemo(() => F41_CASES.map((c) => realFactor(c.econ)!), [])
  const [base, imp, win, red] = cross
  // label rows: drop-line labels sit just above the axis; the shift arrows one step higher
  return (
    <Fig
      id="f4-1"
      number="4.1"
      title="Demand for today's apple as a function of the real rate factor R: how impatience, a windfall and a redistribution move the crossing with supply."
      note="Each curve shows how many date-1 apples people want at each value of R = p₁/p₂; the horizontal line is the 2 apples available today. The base curve crosses at R = 3. More impatience or a windfall tomorrow shifts the curve up so the crossing moves right (higher rate); moving wealth from the impatient to the patient shifts it down so the crossing moves left."
    >
      <ChartPlot
        x={[1.5, 6]}
        y={[1, 4]}
        xTicks={(w) => (w < 420 ? [2, 3, 4, 5, 6] : [1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6])}
        yTicks={[1, 1.5, 2, 2.5, 3, 3.5, 4]}
        xFormat={(v) => fmt(v, v % 1 ? 1 : 0)}
        yFormat={(v) => fmt(v, v % 1 ? 1 : 0)}
        xLabel="real rate factor R = p₁/p₂"
        yLabel="apples demanded today"
        label={`Demand for date-1 apples against R from 1.5 to 6 for four cases, with the supply line at 2. The base curve crosses supply at R = 3, the more impatient case at ${fmt(imp, 2)}, the windfall case at ${fmt(win, 1)} and the redistribution case at ${fmt(red, 2)}.`}
        height={(w) => Math.min(420, Math.max(300, w * 0.75))}
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              {curves.map((pts, i) => (
                <Trace key={F41_CASES[i].key} pts={pts} c={c} series={F41_SERIES[i]} width={i === 0 ? 3 : 2.25} />
              ))}
              <HRule c={c} y={2} series="muted" />
            </ClipBox>
            {cross.map((R, i) => (
              <VRule key={`v${i}`} c={c} x={R} y0={1} y1={2} series={F41_SERIES[i]} dashed={false} dotted width={1.75} />
            ))}
            {cross.map((R, i) => (
              <ChartMarker key={`m${i}`} c={c} at={[R, 2]} series={F41_SERIES[i]} size={4.5} />
            ))}
            <Lbl c={c} at={[1.5, 2]} dx={6} dy={-6} size={11}>supply of today&apos;s apple = 2</Lbl>
            <Lbl c={c} at={[red, 1.08]} anchor="end" dx={-4} size={11} series="lib-c4">{fmt(red, 2)}</Lbl>
            <Lbl c={c} at={[base, 1.08]} anchor="start" dx={4} size={11} series="lib-c1">{fmt(base, 0)}</Lbl>
            <Lbl c={c} at={[imp, 1.08]} anchor="end" dx={-4} size={11} series="lib-c2">{fmt(imp, 2)}</Lbl>
            <Lbl c={c} at={[win, 1.08]} anchor="start" dx={4} size={11} series="lib-c3">{fmt(win, 1)}</Lbl>
            <Arr c={c} from={[base, 1.36]} to={[imp, 1.36]} series="lib-c2" />
            <Arr c={c} from={[base, 1.52]} to={[win, 1.52]} series="lib-c3" />
            <Arr c={c} from={[base, 1.36]} to={[red, 1.36]} series="lib-c4" />
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Base: D = 7/6 + 5/(2R), crossing at R = 3</LegendItem>
        <LegendItem series="lib-c2">A more impatient (γ_A = 1/3): D = 5/4 + 11/(4R), R = 11/3 ≈ 3.67</LegendItem>
        <LegendItem series="lib-c3">Windfall for A at date 2 (e²_A = 4): D = 7/6 + 19/(6R), R = 3.8</LegendItem>
        <LegendItem series="lib-c4">0.5 apple today moved from A to B: D = 13/12 + 5/(2R), R = 30/11 ≈ 2.73</LegendItem>
        <li className="flex items-baseline gap-2"><span aria-hidden="true">- - -</span><span>Supply of today&apos;s apple = 2. Arrows above the R axis show each shift of the crossing from the base.</span></li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i4-1 ───────────────────────── */

const I41_GHOST = i41Econ(I41_DEFAULTS)

function I41Fig() {
  const [prm, setPrm] = useState<I41Params>(I41_DEFAULTS)
  const r = useMemo(() => fisherI41(prm), [prm])
  const econ = useMemo(() => i41Econ(prm), [prm])
  const set = (k: keyof I41Params) => (v: number) => setPrm((s) => ({ ...s, [k]: v }))
  const live = useMemo(() => sample((R) => demand(econ, R), 1, 8, 140), [econ])
  const ghost = useMemo(() => sample((R) => demand(I41_GHOST, R), 1, 8, 140), [])
  const hi = Math.max(demand(econ, 1), demand(I41_GHOST, 1), 4)
  const yt = niceTicks(0, hi * 1.05, 5)
  const yMax = yt[yt.length - 1]
  const R = r.R
  const off = R !== null && (R < 1 || R > 8)
  const cons = r.cons
  const barMax = cons ? Math.max(...cons, 1) * 1.15 : 3
  const bt = niceTicks(0, barMax, 4)
  const bars: { x: number; v: number; s: 'lib-c1' | 'lib-c2'; t: string }[] = cons
    ? [
        { x: 0.72, v: cons[0], s: 'lib-c1', t: 'A today' },
        { x: 1.28, v: cons[2], s: 'lib-c2', t: 'B today' },
        { x: 2.72, v: cons[1], s: 'lib-c1', t: 'A next year' },
        { x: 3.28, v: cons[3], s: 'lib-c2', t: 'B next year' },
      ]
    : []
  return (
    <Fig
      id="i4-1"
      number="4.2"
      kind="Interactive"
      title="A two-person Fisher economy: change patience, windfalls, transfers and inflation and watch the real rate, the nominal rate and stock prices."
      note="Move one slider at a time and compare with the faint default curve. Lowering a discount factor or raising a date-2 endowment raises R; a transfer from the more impatient to the more patient person lowers R; inflation changes only the nominal rate."
    >
      {R === null ? <p className="mb-4 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">no equilibrium: nobody holds date-1 apples</p> : null}
      <PanelGrid>
        <Panel title="Demand for today's apple against R">
          <ChartPlot
            x={[1, 8]}
            y={[0, yMax]}
            xTicks={[1, 2, 3, 4, 5, 6, 7, 8]}
            yTicks={yt}
            yFormat={(v) => fmt(v, v % 1 ? 1 : 0)}
            xLabel="real rate factor R"
            yLabel="apples demanded today"
            label={`Demand for date-1 apples against R from 1 to 8 with the supply line at 2 and the faint default curve. ${R === null ? 'There is no equilibrium.' : off ? `The crossing is off scale, R = ${fmt(R, 3)}.` : `The curves cross at R = ${fmt(R, 3)}.`}`}
            height={(w) => Math.min(340, Math.max(250, w * 0.75))}
          >
            {(c) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={ghost} c={c} series="lib-c2" width={2} opacity={0.4} />
                  <Trace pts={live} c={c} series="lib-c1" width={2.75} />
                  <HRule c={c} y={2} series="muted" />
                </ClipBox>
                {R !== null && !off ? (
                  <g>
                    <VRule c={c} x={R} y0={0} y1={2} series="lib-c3" dashed={false} dotted width={1.75} />
                    <ChartMarker c={c} at={[R, 2]} series="lib-c3" size={5.5} title="equilibrium" />
                    <Lbl c={c} at={[R, 2]} anchor={R > 6 ? 'end' : 'start'} dx={R > 6 ? -10 : 10} dy={-10} series="lib-c3" size={11}>{`R = ${fmt(R, 3)}`}</Lbl>
                  </g>
                ) : null}
                {R !== null && off ? (
                  <g>
                    <Arr c={c} from={[R > 8 ? 7 : 2, 1]} to={[R > 8 ? 8 : 1, 1]} series="lib-c3" />
                    <Lbl c={c} at={[R > 8 ? 8 : 1, 1]} anchor={R > 8 ? 'end' : 'start'} dx={R > 8 ? -6 : 6} dy={-12} series="lib-c3" size={11}>{`off scale, R = ${fmt(R, 3)}`}</Lbl>
                  </g>
                ) : null}
                <Lbl c={c} at={[1, 2]} dx={6} dy={-6} size={11}>supply = 2</Lbl>
              </g>
            )}
          </ChartPlot>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
            <LegendItem series="lib-c1">Demand at the current settings</LegendItem>
            <LegendItem series="lib-c2">Faint: demand at the default settings</LegendItem>
            <LegendItem series="lib-c3">Equilibrium</LegendItem>
          </ul>
        </Panel>
        <Panel title="Consumption at the two dates">
          {cons ? (
            <ChartPlot
              x={[0, 4]}
              y={[0, bt[bt.length - 1]]}
              xTicks={[1, 3]}
              yTicks={bt}
              xFormat={(v) => (v === 1 ? 'today' : 'next year')}
              yFormat={(v) => fmt(v, v % 1 ? 1 : 0)}
              yLabel="apples"
              label={`Consumption of A and B: today A ${fmt(cons[0], 4)}, B ${fmt(cons[2], 4)}; next year A ${fmt(cons[1], 4)}, B ${fmt(cons[3], 4)}.`}
              height={(w) => Math.min(340, Math.max(250, w * 0.75))}
            >
              {(c) => (
                <g>
                  {bars.map((b) => (
                    <g key={b.t}>
                      <SBar c={c} x={b.x} w={0.5} to={b.v} series={b.s} title={`${b.t}: ${fmt(b.v, 4)}`} />
                      <Lbl c={c} at={[b.x, b.v]} anchor="middle" dy={-5} size={11}>{fmt(b.v, 2)}</Lbl>
                    </g>
                  ))}
                </g>
              )}
            </ChartPlot>
          ) : (
            <p className="text-sm text-ink-muted">No consumption plan: there is no equilibrium for these inputs.</p>
          )}
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
            <LegendItem series="lib-c1">Person A</LegendItem>
            <LegendItem series="lib-c2">Person B</LegendItem>
          </ul>
        </Panel>
      </PanelGrid>
      <div className="mt-5">
        <ControlGrid max={3}>
          <StrictSliderField name="A's discount factor" label="A's discount factor γ_A (lower = more impatient)" value={prm.gammaA} min={0.1} max={1} step={0.01} onChange={set('gammaA')} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="B's discount factor" label="B's discount factor γ_B (lower = more impatient)" value={prm.gammaB} min={0.1} max={1} step={0.01} onChange={set('gammaB')} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="A's date-2 apples" label="A's apples at date 2, e²_A" value={prm.e2A} min={0.5} max={8} step={0.1} unit="apples" onChange={set('e2A')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="B's date-2 apples" label="B's apples at date 2, e²_B" value={prm.e2B} min={0.5} max={8} step={0.1} unit="apples" onChange={set('e2B')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="Transfer τ" label="Transfer τ of date-1 apples from A to B (negative: from B to A)" value={prm.tau} min={-1} max={1} step={0.05} unit="apples" onChange={set('tau')} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="Inflation" label="Inflation g" value={prm.g} min={0} max={300} step={5} unit="%" onChange={set('g')} format={(v) => fmt(v, 0)} />
        </ControlGrid>
        <div className="mt-4">
          <ResetButton onClick={() => setPrm(I41_DEFAULTS)} />
        </div>
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="Real rate factor R" value={R === null ? '—' : fmt(R, 3)} emphasis />
          <Stat label="Real rate r = R − 1" value={pct1(r.real)} sub={r.negativeRate ? 'negative real rate' : undefined} />
          <Stat label="Nominal rate i = R(1 + g) − 1" value={pct1(r.nominal)} />
          <Stat label="Stock price π_α (pays 1)" value={f4(r.piAlpha)} />
          <Stat label="Stock price π_β (pays 2)" value={f4(r.piBeta)} />
          <Stat label="Date-1 market check x₁ᴬ + x₁ᴮ − 2" value={r.check === null ? '—' : fmt(r.check, 4)} />
          <Stat label="A consumes (today, next year)" value={cons ? `(${f4(cons[0])}, ${f4(cons[1])})` : '—'} />
          <Stat label="B consumes (today, next year)" value={cons ? `(${f4(cons[2])}, ${f4(cons[3])})` : '—'} />
        </StatGrid>
      </div>
      {r.equalPatience ? <p className="mt-3 text-sm text-ink" role="status">equal patience: transfers do not change R</p> : null}
    </Fig>
  )
}

/* ───────────────────────── f4-2 ───────────────────────── */

function F42Fig() {
  const exact = useMemo(() => sample((i) => doublingExact(i / 100), 1, 20, 190), [])
  const r72 = useMemo(() => sample((i) => rule72(i), 1, 20, 190), [])
  const r693 = useMemo(() => sample((i) => rule693(i), 1, 20, 190), [])
  const e72 = useMemo(() => sample((i) => ruleError(rule72(i), doublingExact(i / 100)), 1, 20, 190), [])
  const e693 = useMemo(() => sample((i) => ruleError(rule693(i), doublingExact(i / 100)), 1, 20, 190), [])
  const ticks = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 20]
  const xt = (w: number) => (w < 420 ? [1, 4, 6, 8, 10, 14, 20] : ticks)
  return (
    <Fig
      id="f4-2"
      number="4.3"
      title="How long does money take to double? The exact time against the rules of 72 and 69.3."
      note="The three curves are almost on top of each other; the table of labelled points shows the gaps in years. The exact time sits above 69.3/i and crosses 72/i near 8%."
    >
      <ChartPlot
        x={[1, 20]}
        y={[0, 72]}
        xTicks={xt}
        yTicks={[0, 12, 24, 36, 48, 60, 72]}
        xFormat={(v) => `${v}%`}
        xLabel="interest rate i"
        yLabel="years to double"
        label="Years to double against the interest rate from 1 to 20 percent: the exact time ln 2 over ln(1 + i) and the rules 72/i and 69.3/i almost coincide, falling from about 70 years at 1 percent to under 4 years at 20 percent. The band from 6 to 10 percent is highlighted."
        height={(w) => Math.min(380, Math.max(260, w * 0.62))}
      >
        {(c) => (
          <g>
            <rect x={c.sx(6)} y={c.box.t} width={c.sx(10) - c.sx(6)} height={c.box.b - c.box.t} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.12 }} />
            <Lbl c={c} at={[8, 72]} anchor="middle" dy={14} size={11}>typical range,</Lbl>
            <Lbl c={c} at={[8, 72]} anchor="middle" dy={27} size={11}>72 works best</Lbl>
            <Trace pts={r72} c={c} series="lib-c2" width={2} dashed />
            <Trace pts={r693} c={c} series="lib-c3" width={2} dashed />
            <Trace pts={exact} c={c} series="lib-c1" width={3.25} />
            {F42_RATES.map((i) => (
              <ChartMarker key={i} c={c} at={[i, doublingExact(i / 100)]} series="lib-c1" size={4} title={`${i}%: ${fmt(doublingExact(i / 100), 2)} years`} />
            ))}
            <Lbl c={c} at={[1, doublingExact(0.01)]} dx={8} dy={16} size={11}>1%: 69.66</Lbl>
            <Lbl c={c} at={[2, doublingExact(0.02)]} dx={8} dy={-6} size={11}>2%: 35.00</Lbl>
            <Lbl c={c} at={[3, doublingExact(0.03)]} dx={8} dy={-6} size={11}>3%: 23.45</Lbl>
            <Lbl c={c} at={[20, doublingExact(0.2)]} anchor="end" dx={-4} dy={-10} size={11}>20%: 3.80</Lbl>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Exact: n = ln 2 / ln(1 + i)</LegendItem>
        <LegendItem series="lib-c2">Rule of 72: 72/i</LegendItem>
        <LegendItem series="lib-c3">Rule of 69.3: 69.3/i</LegendItem>
      </ul>
      <p className="label-mono mb-2 mt-6 text-ink-muted">Relative error of each rule</p>
      <ChartPlot
        x={[1, 20]}
        y={[-6, 4]}
        xTicks={xt}
        yTicks={[-6, -4, -2, 0, 2, 4]}
        xFormat={(v) => `${v}%`}
        yFormat={(v) => `${v}%`}
        xLabel="interest rate i"
        yLabel="rule vs exact"
        label="Relative error of the rule of 72 and the rule of 69.3 against the exact doubling time, in percent: the rule of 72 is about 3 percent too high at 1 percent interest and 0 near 8 percent; the rule of 69.3 is about half a percent too low at 1 percent and 6 percent too low at 20 percent."
        height={(w) => Math.min(280, Math.max(210, w * 0.45))}
      >
        {(c) => (
          <g>
            <HRule c={c} y={0} series="muted" dashed={false} width={1} />
            <Trace pts={e72} c={c} series="lib-c2" width={2.25} dashed />
            <Trace pts={e693} c={c} series="lib-c3" width={2.25} dashed />
          </g>
        )}
      </ChartPlot>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[20rem] border-collapse text-sm tabular-nums">
          <caption className="sr-only">Exact doubling time and the two rules at eight interest rates</caption>
          <thead>
            <tr className="border-b border-line-strong text-left text-ink-muted">
              <th scope="col" className="py-1 pr-3 font-normal">i</th>
              <th scope="col" className="py-1 pr-3 text-right font-normal">exact</th>
              <th scope="col" className="py-1 pr-3 text-right font-normal">72/i</th>
              <th scope="col" className="py-1 text-right font-normal">69.3/i</th>
            </tr>
          </thead>
          <tbody>
            {F42_RATES.map((i) => (
              <tr key={i} className="border-b border-line">
                <th scope="row" className="py-1 pr-3 text-left font-normal">{i}%</th>
                <td className="py-1 pr-3 text-right">{fmt(doublingExact(i / 100), 2)}</td>
                <td className="py-1 pr-3 text-right">{fmt(rule72(i), 2)}</td>
                <td className="py-1 text-right">{fmt(rule693(i), 2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f4-3 ───────────────────────── */

function F43Fig() {
  const hid = useId().replace(/:/g, '')
  const p = useMemo(() => annuityParts(F43.C, F43.i, F43.T), [])
  const rows: { base: number; from: number; to: number; series: 'lib-c1' | 'lib-c2' | 'lib-c3'; hatched?: boolean; name: string }[] = [
    { base: 40, from: 1, to: 40, series: 'lib-c1', name: 'perpetuity' },
    { base: 20, from: 25, to: 40, series: 'lib-c2', hatched: true, name: 'perpetuity starting after year 24' },
    { base: 0, from: 1, to: 24, series: 'lib-c3', name: 'annuity' },
  ]
  return (
    <Fig
      id="f4-3"
      number="4.4"
      title="An annuity is a perpetuity minus a perpetuity that starts later (12 a year, 6%, 24 years)."
      note="Each bar is one 12-dollar payment. Cutting the perpetuity off at year 24 removes every payment after year 24, whose present value is the perpetuity's value discounted back 24 years; the remainder is the annuity."
    >
      <ChartPlot
        x={[0.5, 42.5]}
        y={[-2, 58]}
        xTicks={(w) => (w < 420 ? [1, 10, 20, 24, 30, 40] : [1, 5, 10, 15, 20, 24, 25, 30, 35, 40])}
        yTicks={[]}
        xLabel="year"
        label="Three rows of 12-dollar payment bars on a shared time axis from year 1 to 40. Row 1: the perpetuity, a bar every year, present value 200. Row 2: a perpetuity that starts at year 25, worth 49.40 today. Row 3: the annuity, bars only in years 1 to 24, present value 150.60. A dashed line marks T = 24."
        height={(w) => Math.min(400, Math.max(300, w * 0.7))}
        padRight={24}
      >
        {(c) => (
          <g>
            <HatchDef id={`${hid}h`} series="lib-c2" />
            {rows.map((r) => (
              <g key={r.name}>
                <line x1={c.box.l} x2={c.box.r} y1={c.sy(r.base)} y2={c.sy(r.base)} style={{ stroke: 'var(--color-line-strong)' }} strokeWidth={1} />
                {Array.from({ length: r.to - r.from + 1 }, (_, k) => r.from + k).map((yr) => {
                  const l = c.sx(yr - 0.4)
                  const rr = c.sx(yr + 0.4)
                  return (
                    <rect key={yr} x={l} y={c.sy(r.base + 12)} width={Math.max(1, rr - l)} height={c.sy(r.base) - c.sy(r.base + 12)} fill={r.hatched ? `url(#${hid}h)` : `var(--${r.series})`} fillOpacity={r.hatched ? 1 : 0.85} style={{ stroke: `var(--${r.series})` }} strokeWidth={1} />
                  )
                })}
                {r.to === 40 ? (
                  <g>
                    <line x1={c.sx(41)} x2={c.sx(42.3)} y1={c.sy(r.base + 6)} y2={c.sy(r.base + 6)} style={{ stroke: `var(--${r.series})` }} strokeWidth={2} />
                    <polygon points={`${c.sx(42.5)},${c.sy(r.base + 6)} ${c.sx(42.5) - 6},${c.sy(r.base + 6) - 4} ${c.sx(42.5) - 6},${c.sy(r.base + 6) + 4}`} style={{ fill: `var(--${r.series})` }} />
                  </g>
                ) : null}
              </g>
            ))}
            <VRule c={c} x={24.5} y0={-2} y1={56} series="muted" />
            <Lbl c={c} at={[24.5, 56]} anchor="middle" dy={2} size={11} bold>T = 24</Lbl>
            <Lbl c={c} at={[0.5, 54]} dx={6} size={11} series="lib-c1">perpetuity: PV = 200</Lbl>
            <Lbl c={c} at={[0.5, 34]} dx={6} size={11} series="lib-c2">minus the later perpetuity: 49.40 today</Lbl>
            <Lbl c={c} at={[0.5, 14]} dx={6} size={11} series="lib-c3">equals the annuity: PV = 150.60</Lbl>
            <Lbl c={c} at={[0.5, 38]} dx={6} size={14} bold>−</Lbl>
            <Lbl c={c} at={[0.5, 18]} dx={6} size={14} bold>=</Lbl>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Row 1, years 1 onwards without end: PV = 12/0.06 = {fmt(p.perpetuity, 0)}.</LegendItem>
        <LegendItem series="lib-c2">Row 2, years 25 onwards (hatched): worth 200 at year 24, so 200/1.06²⁴ = 200/{fmt(p.discount, 4)} = {fmt(p.delayedToday, 2)} today.</LegendItem>
        <LegendItem series="lib-c3">Row 3, years 1 to 24: PV = 200 − {fmt(p.delayedToday, 2)} = {fmt(p.annuity, 2)}.</LegendItem>
        <li>Rule of 72 check: 1.06²⁴ is about 4, so 200 × (1 − 1/4) = 150.</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i4-2 ───────────────────────── */

type Freq = 'monthly' | 'annual'

function I42Fig() {
  const [V, setV] = useState(LOAN_DEFAULTS.V)
  const [ratePct, setRate] = useState(LOAN_DEFAULTS.ratePct)
  const [years, setYears] = useState(LOAN_DEFAULTS.years)
  const [freq, setFreq] = useState<Freq>('monthly')
  const k: LoanParams['k'] = freq === 'monthly' ? 12 : 1
  const L = useMemo(() => loan({ V, ratePct, years, k }), [V, ratePct, years, k])
  const reset = () => {
    setV(LOAN_DEFAULTS.V)
    setRate(LOAN_DEFAULTS.ratePct)
    setYears(LOAN_DEFAULTS.years)
    setFreq('monthly')
  }
  const balance: Pt[] = useMemo(() => [[0, V] as Pt, ...L.schedule.map((s) => [s.j / k, s.balance] as Pt)], [L, V, k])
  const cum: Pt[] = useMemo(() => [[0, 0] as Pt, ...L.schedule.map((s) => [s.j / k, s.cumInterest] as Pt)], [L, k])
  const yHi = Math.max(V, L.totalInterest, 1)
  const yt = niceTicks(0, yHi * 1.04, 5)
  const mid = midPayment(L.n)
  const picks = [1, mid, L.n].map((j) => L.schedule[j - 1])
  const bMax = niceTicks(0, L.C * 1.05, 4)
  const first = L.schedule[0]
  const rows = L.schedule.slice(0, 3)
  const big = L.tooLarge
  return (
    <Fig
      id="i4-2"
      number="4.5"
      kind="Interactive"
      title="Build a fixed-rate loan: payment, interest and the falling balance."
      note="The payment is chosen so that the discounted payments equal the amount borrowed. Move the rate slider and note how little the principal falls in the first years; compare annual and monthly payments at the same quoted rate."
    >
      {big ? <p className="mb-4 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">payment too large to display</p> : null}
      {L.zeroRate ? <p className="mb-4 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">no interest: the balance falls in straight line</p> : null}
      {!big ? (
        <PanelGrid>
          <Panel title="Balance and cumulative interest">
            <ChartPlot
              x={[0, years]}
              y={[0, yt[yt.length - 1]]}
              xTicks={(w) => niceTicks(0, years, w < 420 ? 4 : 8)}
              yTicks={yt}
              xFormat={(v) => fmt(v, 0)}
              yFormat={fmtUsdShort}
              xLabel="years"
              yLabel="dollars"
              padRight={18}
              label={`Remaining balance falling from ${money(V, 0)} to 0 over ${years} years and cumulative interest paid rising to ${money(L.totalInterest, 0)}.`}
              height={(w) => Math.min(340, Math.max(250, w * 0.75))}
            >
              {(c) => (
                <g>
                  <Trace pts={balance} c={c} series="lib-c1" width={2.75} />
                  <Trace pts={cum} c={c} series="lib-c2" width={2.75} />
                </g>
              )}
            </ChartPlot>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
              <LegendItem series="lib-c1">Balance after each payment</LegendItem>
              <LegendItem series="lib-c2">Cumulative interest paid</LegendItem>
            </ul>
          </Panel>
          <Panel title="Split of the first, middle and last payments">
            <ChartPlot
              x={[0, 4]}
              y={[0, bMax[bMax.length - 1]]}
              xTicks={[1, 2, 3]}
              yTicks={bMax}
              xFormat={(v) => (v === 1 ? 'first' : v === 2 ? 'middle' : 'last')}
              yFormat={(v) => fmt(v, 0)}
              yLabel="dollars per payment"
              label={`Stacked bars of interest and principal for payment 1 (${money(picks[0].interest)} interest), payment ${mid} (${money(picks[1].interest)}) and payment ${L.n} (${money(picks[2].interest)}).`}
              height={(w) => Math.min(340, Math.max(250, w * 0.75))}
            >
              {(c) => (
                <g>
                  {picks.map((s, i) => (
                    <g key={i}>
                      <SBar c={c} x={i + 1} w={0.6} from={0} to={s.interest} series="lib-c2" title={`payment ${s.j}: interest ${money(s.interest)}`} />
                      <SBar c={c} x={i + 1} w={0.6} from={s.interest} to={L.C} series="lib-c1" title={`payment ${s.j}: principal ${money(s.principal)}`} />
                    </g>
                  ))}
                </g>
              )}
            </ChartPlot>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
              <LegendItem series="lib-c2">Interest</LegendItem>
              <LegendItem series="lib-c1">Principal repaid</LegendItem>
            </ul>
            <p className="mt-1 text-sm text-ink-muted">Payments {picks.map((s) => s.j).join(', ')} of {L.n}.</p>
          </Panel>
        </PanelGrid>
      ) : null}
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="Principal" label="Principal V" value={V} min={10000} max={1000000} step={1000} unit="dollars" onChange={setV} format={(v) => money(v, 0)} />
          <StrictSliderField name="Quoted annual rate" label="Quoted annual rate i" value={ratePct} min={0} max={20} step={0.05} unit="%" onChange={setRate} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="Maturity" label="Maturity T" value={years} min={1} max={40} step={1} unit="years" onChange={setYears} format={(v) => fmt(v, 0)} />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-sm text-ink">Payment frequency</span>
            <Toggle
              label="Payment frequency"
              value={freq}
              onChange={(v) => setFreq(v as Freq)}
              options={[
                { value: 'monthly', label: 'Monthly' },
                { value: 'annual', label: 'Annual' },
              ]}
            />
          </div>
        </ControlGrid>
        <div className="mt-4">
          <ResetButton onClick={reset} />
        </div>
      </div>
      {!big ? (
        <div className="mt-5">
          <StatGrid cols={3}>
            <Stat label="Payment C" value={money(L.C, 2)} sub={L.zeroRate ? 'C = V/n' : `${L.n} payments of ${fmt(L.m * 100, 4)}% per period`} emphasis />
            <Stat label="Total paid" value={money(L.total, 2)} />
            <Stat label="Total interest" value={money(L.totalInterest, 2)} />
            <Stat label="Effective annual rate" value={`${fmt(L.effective * 100, 2)}%`} />
            <Stat label="First payment: interest" value={money(first.interest, 2)} />
            <Stat label="First payment: principal" value={money(first.principal, 2)} sub={`balance after it ${money(first.balance, 2)}`} />
          </StatGrid>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[22rem] border-collapse text-sm tabular-nums">
              <caption className="sr-only">First payments of the loan</caption>
              <thead>
                <tr className="border-b border-line-strong text-left text-ink-muted">
                  <th scope="col" className="py-1 pr-3 font-normal">payment</th>
                  <th scope="col" className="py-1 pr-3 text-right font-normal">interest</th>
                  <th scope="col" className="py-1 pr-3 text-right font-normal">principal</th>
                  <th scope="col" className="py-1 text-right font-normal">balance</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((s) => (
                  <tr key={s.j} className="border-b border-line">
                    <th scope="row" className="py-1 pr-3 text-left font-normal">{s.j}</th>
                    <td className="py-1 pr-3 text-right">{money(s.interest, 2)}</td>
                    <td className="py-1 pr-3 text-right">{money(s.principal, 2)}</td>
                    <td className="py-1 text-right">{money(s.balance, 2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
      <Lines>
        <p>Quoted rate {fmt(ratePct, 2)}% paid {freq === 'monthly' ? 'monthly' : 'annually'}: {fmt(L.m * 100, 4)}% per period, effective {fmt(L.effective * 100, 2)}% a year.</p>
      </Lines>
    </Fig>
  )
}

export function Ch04Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f4-1':
      return <F41Fig />
    case 'i4-1':
      return <I41Fig />
    case 'f4-2':
      return <F42Fig />
    case 'f4-3':
      return <F43Fig />
    case 'i4-2':
      return <I42Fig />
    default:
      return null
  }
}
