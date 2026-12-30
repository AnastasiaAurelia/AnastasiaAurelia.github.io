import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { ChartMarker, ClipBox, EqualWrap, Fig, GroupedBars, HRule, KeyList, Lbl, Lines, Panel, PanelGrid, Pie, Seg, Trace, VRule, equalHeight, num, snum } from './shared'
import { F31, F33, I31_DEFAULT, I32_DEFAULT, REGIMES, VU, afterTax, chordValue, fourSlicePie, marginalCost, overhang, raceWinner, shareholderNpv, taxPie, tradeoff, valueL, type OverhangDecision, type OverhangInput, type TradeoffInput } from './math-ch03'

type Pt = [number, number]
const sample = (f: (x: number) => number, a: number, b: number, n = 160): Pt[] => Array.from({ length: n + 1 }, (_, i) => [a + ((b - a) * i) / n, f(a + ((b - a) * i) / n)] as Pt)
const trim2 = (v: number): string => String(Number(v.toFixed(2)))

/* ───────────────────────── f3-1 ───────────────────────── */

function F31Fig() {
  const a = taxPie(F31.x, F31.rate, F31.t, 0)
  const b = taxPie(F31.x, F31.rate, F31.t, 500)
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="Borrowing does not change the size of the pie; it shrinks the government's slice and enlarges what investors own."
      note="Each pie is the value of the same before-tax cash flows, 1,000. Interest is paid before tax is computed, so debt of 500 halves the government's slice; the 150 it loses is exactly what investors gain. This is MM's pie with a tax slice added (Theorem 3.1)."
    >
      <div className="@container">
        <div className="grid grid-cols-1 items-start gap-6 @min-[40rem]:grid-cols-[1fr_auto_1fr]">
          <Panel title="All equity">
            <Pie
              slices={[
                { label: 'Equity', value: a.equity, series: 'lib-c1' },
                { label: 'Government', value: a.government, series: 'lib-c4' },
              ]}
              label="Pie of the all-equity firm: equity 700, 70 percent, government 300, 30 percent. Total 1,000."
            />
            <p className="mt-2 text-sm font-semibold text-ink">Investors: {num(a.equity, 0)}</p>
          </Panel>
          <div className="text-center text-sm leading-snug text-ink @min-[40rem]:mt-24" aria-label="Government slice shrinks from 300 to 150: minus 150 equals t times D">
            <span className="block font-serif text-3xl text-ink-muted">→</span>
            <span className="block font-semibold">−150 = t·D</span>
            <span className="block text-ink-muted">government 300 → 150</span>
          </div>
          <Panel title="Debt of 500">
            <Pie
              slices={[
                { label: 'Debt', value: b.debt, series: 'lib-c2' },
                { label: 'Equity', value: b.equity, series: 'lib-c1' },
                { label: 'Government', value: b.government, series: 'lib-c4' },
              ]}
              label="Pie of the firm with debt of 500: debt 500, 50 percent, equity 350, 35 percent, government 150, 15 percent. Total 1,000."
            />
            <p className="mt-2 text-sm font-semibold text-ink">Investors: {num(b.debt + b.equity, 0)}</p>
          </Panel>
        </div>
      </div>
      <p className="mt-4 text-sm text-ink-muted">Values in $ million; all claims discounted at 8%.</p>
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

function F32Fig() {
  const groups = REGIMES.map((r, i) => ({ label: String(i + 1), values: afterTax(r), outline: raceWinner(r) }))
  return (
    <Fig
      id="f3-2"
      number="3.2"
      title="What investors keep from $100 of operating profit under the course's four tax regimes: debt versus capital-gains equity versus dividend equity."
      note="Each group follows $100 of operating profit to the investor along three routes under the rates assumed in the course's slides and notes (2003-era US figures, quoted for method only). The corporate tax hits only equity; the personal tax hits interest hardest. Debt wins three of the four races, but not when capital gains escape tax and interest is taxed at 40%."
    >
      <GroupedBars
        groups={groups}
        series={['lib-c2', 'lib-c1', 'lib-c3']}
        yDomain={[0, 80]}
        yTicks={[0, 10, 20, 30, 40, 50, 60, 70, 80]}
        yLabel="After-tax income from $100 ($)"
        xLabel="Tax regime (listed below)"
        format={trim2}
        label={`Grouped bars of after-tax dollars from 100 dollars of operating profit in four regimes. ${REGIMES.map((r, i) => `Regime ${i + 1}, ${r.name}: debt ${trim2(afterTax(r)[0])}, capital-gains equity ${trim2(afterTax(r)[1])}, dividend equity ${trim2(afterTax(r)[2])}.`).join(' ')}`}
      />
      <KeyList
        items={[
          { series: 'lib-c2', opacity: 0.85, text: 'Debt: 100 (1 − t_d)' },
          { series: 'lib-c1', opacity: 0.85, text: 'Capital-gains equity: 100 (1 − t)(1 − t_e)' },
          { series: 'lib-c3', opacity: 0.85, text: 'Dividend equity: 100 (1 − t)(1 − t_d)' },
        ]}
      />
      <p className="mt-2 text-sm text-ink-muted">The bold outline marks the winner of the debt versus capital-gains equity race in each group.</p>
      <ol className="mt-3 space-y-0.5 text-sm leading-snug text-ink" style={{ listStyle: 'none', paddingLeft: 0 }}>
        {REGIMES.map((r, i) => (
          <li key={r.name}>
            <span className="font-semibold">{i + 1}.</span> {r.name} <span className="text-ink-muted">({r.detail})</span>
          </li>
        ))}
      </ol>
    </Fig>
  )
}

/* ───────────────────────── i3-1 ───────────────────────── */

const decisionText = (d: OverhangDecision, f: number): string => {
  switch (d) {
    case 'accept':
      return f === 0 ? 'No debt outstanding: shareholders accept and keep the whole NPV.' : 'Shareholders accept the project.'
    case 'overhang':
      return 'Shareholders reject: a positive-NPV project is lost to debt overhang.'
    case 'efficient-reject':
      return 'Project has non-positive NPV; rejecting it is efficient.'
    default:
      return 'Shareholders are indifferent.'
  }
}

function SplitBars({ npv, s, dd }: { npv: number; s: number; dd: number }) {
  const lo = Math.min(0, s, npv)
  const hi = Math.max(0, s, npv)
  const pad = Math.max((hi - lo) * 0.1, 1)
  const ticks = niceTicks(lo - pad, hi + pad, 6)
  return (
    <ChartPlot
      x={[lo - pad, hi + pad]}
      y={[0, 2]}
      xTicks={ticks}
      yTicks={[]}
      xLabel="Value today"
      label={`The project NPV of ${num(npv, 2)} split into shareholders' NPV ${num(s, 2)} and creditors' gain ${num(dd, 2)}. The two parts always add up to the NPV.`}
      height={() => 190}
    >
      {(c) => {
        const seg = (y: number, from: number, to: number, series: 'lib-c1' | 'lib-c2', text: string) => {
          const x0 = c.sx(Math.min(from, to))
          const w = Math.abs(c.sx(to) - c.sx(from))
          return (
            <g>
              <rect x={x0} y={c.sy(y) - 15} width={Math.max(w, 1)} height={30} style={{ fill: seriesColour(series), fillOpacity: 0.85, stroke: 'var(--color-paper)' }} />
              {w >= 44 ? (
                <text x={x0 + w / 2} y={c.sy(y) + 4} textAnchor="middle" fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3} style={{ fill: 'var(--color-ink)' }}>
                  {text}
                </text>
              ) : null}
            </g>
          )
        }
        return (
          <g>
            <rect x={c.sx(Math.min(0, npv))} y={c.sy(1.5) - 15} width={Math.max(Math.abs(c.sx(npv) - c.sx(0)), 1)} height={30} style={{ fill: 'none', stroke: 'var(--lib-c4)' }} strokeWidth={2.5} />
            <text x={c.box.l + 4} y={c.sy(1.5) - 20} fontSize={11} style={{ fill: 'var(--color-ink)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
              Project NPV {snum(npv, 2)}
            </text>
            {seg(0.5, 0, s, 'lib-c1', snum(s, 2))}
            {seg(0.5, s, npv, 'lib-c2', snum(dd, 2))}
            <line x1={c.sx(0)} x2={c.sx(0)} y1={c.box.t} y2={c.box.b} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} />
          </g>
        )
      }}
    </ChartPlot>
  )
}

const I31_STATE: OverhangInput = { ...I31_DEFAULT }

function I31Fig() {
  const [p, setP] = useState<OverhangInput>(I31_STATE)
  const set = (k: keyof OverhangInput) => (x: number) => setP((s) => ({ ...s, [k]: x }))
  const o = useMemo(() => overhang(p), [p])
  const curve = useMemo(() => sample((f) => shareholderNpv(f, p.q, p.i, p.c), 0, 200, 200), [p.q, p.i, p.c])
  const lo = Math.min(0, ...curve.map((q) => q[1]))
  const hi = Math.max(0, ...curve.map((q) => q[1]))
  const pad = Math.max((hi - lo) * 0.1, 1)
  const ticks = niceTicks(lo - pad, hi + pad, 5)
  const tone = o.decision === 'accept' ? 'lib-c1' : o.decision === 'overhang' ? 'lib-c3' : null
  return (
    <Fig
      id="i3-1"
      number="3.3"
      kind="Interactive"
      title="Debt overhang explorer: how existing debt splits a project's NPV between shareholders and creditors."
      note="The firm's assets are worth 140 or 20 next year and it owes F. Shareholders pay the full cost of the project but receive its payoff only in states where the debt is already covered; the rest goes to creditors. The bars always add up to the project's NPV; financing only decides who gets it."
    >
      <div
        role="status"
        aria-live="polite"
        className="rounded-sm border-2 px-4 py-3 text-sm font-semibold text-ink"
        style={{ borderColor: tone ? `var(--${tone})` : 'var(--color-line-strong)', background: tone ? `color-mix(in oklab, var(--${tone}) 12%, transparent)` : undefined }}
      >
        {decisionText(o.decision, p.f)}
      </div>
      <div className="mt-4">
        <SplitBars npv={o.npv} s={o.shareholders} dd={o.creditors} />
        <p className="mt-1 text-sm tabular-nums text-ink">
          Shareholders {snum(o.shareholders, 2)} + creditors {snum(o.creditors, 2)} = project NPV {snum(o.npv, 2)}
        </p>
        <KeyList
          items={[
            { series: 'lib-c1', opacity: 0.85, text: "Shareholders' NPV = E₁ − I − E₀" },
            { series: 'lib-c2', opacity: 0.85, text: "Creditors' gain ΔD = D₁ − D₀" },
            { series: 'lib-c4', text: 'Outline: project NPV = −I + C/1.1' },
          ]}
        />
      </div>
      <p className="label-mono mt-5 text-ink-muted">Shareholders&apos; NPV as a function of the face value F</p>
      <ChartPlot
        x={[0, 200]}
        y={[lo - pad, hi + pad]}
        xTicks={[0, 25, 50, 75, 100, 125, 150, 175, 200]}
        yTicks={ticks}
        xLabel="Face value F"
        yLabel="Shareholders' NPV"
        label={`Shareholders' NPV against the face value F from 0 to 200 for q = ${num(p.q, 2)}, I = ${num(p.i, 1)}, C = ${num(p.c, 1)}. The curve never rises with F. The marker shows F = ${num(p.f, 0)}, where shareholders' NPV is ${num(o.shareholders, 2)}. ${o.maxF === null ? 'There is no face value at which shareholders accept.' : `Shareholders accept up to F = ${num(o.maxF, 2)}.`}`}
        height={(w) => Math.min(320, Math.max(240, w * 0.5))}
      >
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={0} series="muted" dashed={false} width={1.5} />
            {o.maxF !== null ? <VRule c={c} x={o.maxF} series="lib-c3" dotted /> : null}
            <Trace pts={curve} c={c} series="lib-c1" width={2.5} />
            <VRule c={c} x={p.f} series="muted" />
            <ChartMarker c={c} at={[p.f, o.shareholders]} series="lib-c4" size={5} />
          </g>
        )}
      </ChartPlot>
      <p className="mt-1 text-sm text-ink-muted">Dotted vertical line: the largest face value at which shareholders still accept (when one exists).</p>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[22rem] border-collapse text-sm tabular-nums" aria-label="Payoffs next year with and without the project">
          <caption className="label-mono pb-2 text-left text-ink-muted">Payoffs next year</caption>
          <thead>
            <tr className="border-b border-line-strong text-left">
              <th className="py-1 pr-3 font-medium">Project</th>
              <th className="py-1 pr-3 font-medium">State</th>
              <th className="py-1 pr-3 text-right font-medium">Assets</th>
              <th className="py-1 pr-3 text-right font-medium">Creditors</th>
              <th className="py-1 text-right font-medium">Shareholders</th>
            </tr>
          </thead>
          <tbody>
            {o.table.map((r) => (
              <tr key={r.project + r.state} className="border-b border-line">
                <td className="py-1 pr-3">{r.project}</td>
                <td className="py-1 pr-3">{r.state}</td>
                <td className="py-1 pr-3 text-right">{num(r.assets, 1)}</td>
                <td className="py-1 pr-3 text-right">{num(r.creditors, 1)}</td>
                <td className="py-1 text-right">{num(r.shareholders, 1)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="Project NPV = −I + C/1.1" value={snum(o.npv, 2)} />
          <Stat label="Shareholders' NPV" value={snum(o.shareholders, 2)} emphasis />
          <Stat label="Creditors' gain ΔD" value={snum(o.creditors, 2)} />
          <Stat label="Overhang tax ΔD / (C/1.1)" value={o.tax === null ? '—' : `${num(o.tax * 100, 1)}%`} sub={o.tax === null ? 'no payoff to tax' : undefined} />
          <Stat label="Largest face value shareholders accept" value={o.maxF === null ? 'none' : num(o.maxF, 2)} />
        </StatGrid>
      </div>
      <Lines>{p.f === 0 ? <p>F = 0: debt is worthless and ΔD = 0; the firm behaves like an all-equity firm.</p> : null}</Lines>
      <div className="mt-5 space-y-4">
        <ControlGrid max={2}>
          <StrictSliderField name="Face value" label="Face value F" value={p.f} min={0} max={200} step={1} format={(x) => num(x, 0)} onChange={set('f')} />
          <StrictSliderField name="Bad-state probability" label="Bad-state probability q" value={p.q} min={0} max={1} step={0.01} format={(x) => num(x, 2)} onChange={set('q')} />
          <StrictSliderField name="Project cost" label="Project cost I" value={p.i} min={0} max={60} step={0.5} format={(x) => num(x, 1)} onChange={set('i')} />
          <StrictSliderField name="Project payoff" label="Project payoff C" value={p.c} min={0} max={80} step={0.5} format={(x) => num(x, 1)} onChange={set('c')} />
        </ControlGrid>
        <ResetButton onClick={() => setP(I31_STATE)} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f3-3 ───────────────────────── */

function F33Fig() {
  const face = F33.face
  const debt = (v: number) => Math.min(v, face)
  const eq = (v: number) => Math.max(v - face, 0)
  const eqChord = chordValue(eq, F33.low, F33.high, 95)
  const debtChord = chordValue(debt, F33.low, F33.high, 95)
  return (
    <Fig
      id="f3-3"
      number="3.4"
      title="Debt's payoff is concave and equity's is convex, so a risky gamble lowers the value of debt and raises the value of equity even when it destroys value."
      note="Creditors receive min(V, 75) and shareholders max(V − 75, 0). The gamble (probability 1/3 of 165, 2/3 of 60) lowers expected firm value from 100 to 95, yet its expected equity value, read off the equity chord, is 30 instead of 25. Shareholders gain 5 and creditors lose 10: gambling with the creditors' money."
    >
      <EqualWrap maxWidth={540}>
        <ChartPlot
          x={[0, 180]}
          y={[0, 180]}
          xTicks={[0, 30, 60, 75, 90, 120, 150, 180]}
          yTicks={[0, 30, 60, 75, 90, 120, 150, 180]}
          xLabel="Firm value V"
          yLabel="Payoff"
          label="Payoff to debt, min(V, 75), and to equity, max(V − 75, 0), against firm value V from 0 to 180. A gamble replaces the certain value 100 by 60 or 165, expected 95. The dashed equity chord from (60, 0) to (165, 90) gives 30 at V = 95, above the 25 of the certain case. The dashed debt chord from (60, 60) to (165, 75) gives 65 at V = 95, below the 75 of the certain case."
          height={equalHeight(180, 180, 76, 60)}
        >
          {(c: ChartCtx) => (
            <g>
              <VRule c={c} x={95} series="muted" />
              <VRule c={c} x={100} series="muted" />
              <VRule c={c} x={face} y0={0} y1={face} series="muted" dotted />
              <HRule c={c} y={face} x0={0} x1={face} series="muted" dotted />
              <Trace pts={[[0, 0], [face, face], [180, face]]} c={c} series="lib-c2" width={2.5} />
              <Trace pts={[[0, 0], [face, 0], [180, 180 - face]]} c={c} series="lib-c1" width={2.5} />
              <Seg c={c} a={[F33.low, eq(F33.low)]} b={[F33.high, eq(F33.high)]} series="lib-c1" width={2} dashed />
              <Seg c={c} a={[F33.low, debt(F33.low)]} b={[F33.high, debt(F33.high)]} series="lib-c2" width={2} dashed />
              <ChartMarker c={c} at={[F33.low, eq(F33.low)]} series="lib-c1" shape="ring" size={4.5} />
              <ChartMarker c={c} at={[F33.high, eq(F33.high)]} series="lib-c1" shape="ring" size={4.5} />
              <ChartMarker c={c} at={[F33.low, debt(F33.low)]} series="lib-c2" shape="ring" size={4.5} />
              <ChartMarker c={c} at={[F33.high, debt(F33.high)]} series="lib-c2" shape="ring" size={4.5} />
              <ChartMarker c={c} at={[95, eqChord]} series="lib-c1" size={5} />
              <ChartMarker c={c} at={[95, debtChord]} series="lib-c2" size={5} />
              <ChartMarker c={c} at={[100, eq(100)]} series="lib-c1" shape="square" size={4.5} />
              <ChartMarker c={c} at={[100, debt(100)]} series="lib-c2" shape="square" size={4.5} />
              <Lbl c={c} at={[95, eqChord]} dx={-8} dy={-4} anchor="end" series="lib-c1" size={11} bold>
                30 &gt; 25
              </Lbl>
              <Lbl c={c} at={[95, debtChord]} dx={8} dy={18} anchor="start" series="lib-c2" size={11} bold>
                65 &lt; 75
              </Lbl>
              <Lbl c={c} at={[2, face]} dy={-6} anchor="start" size={11}>
                Face value 75
              </Lbl>
              <Lbl c={c} at={[95, 0]} dx={-4} dy={-6} anchor="end" size={11}>
                95
              </Lbl>
              <Lbl c={c} at={[100, 0]} dx={4} dy={-6} anchor="start" size={11}>
                100
              </Lbl>
            </g>
          )}
        </ChartPlot>
      </EqualWrap>
      <KeyList
        items={[
          { series: 'lib-c2', text: 'Debt payoff min(V, 75); dashed chord = expected debt with the gamble' },
          { series: 'lib-c1', text: 'Equity payoff max(V − 75, 0); dashed chord = expected equity with the gamble' },
        ]}
      />
      <ul className="mt-2 space-y-0.5 text-sm leading-snug text-ink">
        <li>Equity with gamble: 30 &gt; 25 (filled circle on the equity chord at V = 95; square: certain case at V = 100).</li>
        <li>Debt with gamble: 65 &lt; 75 (filled circle on the debt chord at V = 95; square: certain case at V = 100).</li>
        <li className="text-ink-muted">Open circles: the gamble&apos;s two outcomes V = 60 and V = 165. Vertical lines: V = 95 (expected firm value with the gamble) and V = 100 (without it).</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f3-4 ───────────────────────── */

function F34Fig() {
  const p = I32_DEFAULT
  const dMax = 640
  const value = useMemo(() => sample((d) => valueL(d, p), 0, dMax, 128), [p])
  const o = tradeoff(p)
  const shield = valueL(o.dStar, p) + o.distress
  const common = { x: [0, dMax] as [number, number], xTicks: [0, 80, 160, 240, 320, 400, 480, 560, 640], xFormat: (v: number) => String(v) }
  return (
    <Fig
      id="f3-4"
      number="3.5"
      title="The static trade-off: firm value rises with debt while tax savings dominate, peaks where marginal benefit equals marginal cost, and then falls."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Author-built quadratic model of the course's “textbook view”: V_L = V_U + tD − cV_U (D/(L̄ V_U))². The gap between the straight line and the curve is the present value of expected distress costs. At the optimum the two marginal curves cross; note how flat the value curve is near its top."
    >
      <p className="label-mono mb-1 text-ink-muted">Firm value</p>
      <ChartPlot
        {...common}
        y={[800, 1250]}
        yTicks={[800, 850, 900, 950, 1000, 1050, 1100, 1150, 1200, 1250]}
        yLabel="Firm value"
        label="Firm value against debt D from 0 to 640. The line V_U = 1,000 is flat. The line V_U + 0.35 D rises to 1,224. The curve V_L rises from 1,000 to its maximum 1,049 at D = 280 and then falls to 968 at D = 640. The gap between the line and the curve at D = 280 is 49, the expected distress cost."
        height={(w) => Math.min(380, Math.max(300, w * 0.55))}
      >
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={1000} series="muted" dashed={false} width={1.5} />
            <Trace pts={[[0, 1000], [dMax, 1000 + 0.35 * dMax]]} c={c} series="lib-c2" width={2} />
            <Trace pts={value} c={c} series="lib-c1" width={3.5} />
            <VRule c={c} x={o.dStar} series="muted" />
            <Seg c={c} a={[o.dStar, o.vStar]} b={[o.dStar, shield]} series="lib-c3" width={6} />
            <ChartMarker c={c} at={[o.dStar, o.vStar]} series="lib-c4" size={5.5} />
            <Lbl c={c} at={[o.dStar, shield]} dx={8} dy={32} anchor="start" series="lib-c3" size={11} bold>
              gap 49 = expected distress cost
            </Lbl>
            <Seg c={c} a={[130, 1205]} b={[o.dStar, o.vStar]} series="lib-c4" width={1} dotted />
            <Lbl c={c} at={[8, 1222]} anchor="start" series="lib-c4" size={11} bold>
              Optimal capital structure:
            </Lbl>
            <Lbl c={c} at={[8, 1222]} dy={14} anchor="start" series="lib-c4" size={11} bold>
              D = 280, V_L = 1,049
            </Lbl>
            <Lbl c={c} at={[dMax, 1000]} dy={-6} anchor="end" size={11}>
              V_U
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'muted', text: 'V_U, MM' },
          { series: 'lib-c2', text: 'V_U + 0.35 D (tax shields, no distress)' },
          { series: 'lib-c1', text: 'V_L(D) (tax shields and distress)' },
          { series: 'lib-c3', text: 'Gap at the optimum: 49' },
        ]}
      />
      <p className="label-mono mb-1 mt-5 text-ink-muted">Per dollar of debt</p>
      <ChartPlot
        {...common}
        y={[0, 0.8]}
        yTicks={[0, 0.2, 0.4, 0.6, 0.8]}
        xLabel="Debt D"
        yLabel="Per dollar of debt"
        label="Marginal benefit and marginal cost of debt against D from 0 to 640. The marginal tax benefit is the flat line 0.35. The marginal expected distress cost D/800 rises from 0 to 0.8. They cross at D = 280, the optimum."
        height={(w) => Math.min(300, Math.max(240, w * 0.45))}
      >
        {(c: ChartCtx) => (
          <g>
            <Trace pts={[[0, 0.35], [dMax, 0.35]]} c={c} series="lib-c2" width={2.5} />
            <Trace pts={[[0, 0], [dMax, marginalCost(dMax, p)]]} c={c} series="lib-c3" width={2.5} />
            <VRule c={c} x={o.dStar} series="muted" />
            <ChartMarker c={c} at={[o.dStar, 0.35]} series="lib-c4" size={5.5} />
            <Lbl c={c} at={[dMax, 0.35]} dy={-6} anchor="end" series="lib-c2" size={11} bold>
              marginal tax benefit t
            </Lbl>
            <Lbl c={c} at={[dMax, 0.8]} dx={-6} dy={16} anchor="end" series="lib-c3" size={11} bold>
              marginal distress cost D/800
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <p className="mt-2 text-sm text-ink-muted">Marginal expected distress cost = 2cD/(L̄² V_U) = D/800. Dashed vertical line: D = 280 in both panels.</p>
    </Fig>
  )
}

/* ───────────────────────── f3-5 ───────────────────────── */

function F35Fig() {
  const s = fourSlicePie()
  const rest = s.pretax
  const gov0 = s.pretax - VU
  return (
    <Fig
      id="f3-5"
      number="3.6"
      title="The four-slice pie at the optimum: debt, equity, the government, and value destroyed in expected distress."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="The course's “pie theory” with all four claimants, drawn for the trade-off model at its optimum. The government's slice is smaller than in the all-equity pie by the tax shield (98); the hatched slice is the expected value destroyed in distress (49), which nobody receives."
    >
      <PanelGrid>
        <Panel title="At the optimum, D = 280">
          <Pie
            total={rest}
            slices={[
              { label: 'Equity', value: s.equity, series: 'lib-c1' },
              { label: 'Debt', value: s.debt, series: 'lib-c2' },
              { label: 'Government', value: s.government, series: 'lib-c4' },
              { label: 'Destroyed in financial distress', value: s.destroyed, series: 'lib-c3', hatch: true },
            ]}
            label="Pie of the pre-tax value 1,538.46 at the optimum: equity 769, 50 percent; debt 280, 18.2 percent; government 440.46, 28.6 percent; destroyed in financial distress 49, 3.2 percent."
          />
        </Panel>
        <Panel title="All equity (for comparison)">
          <Pie
            total={rest}
            slices={[
              { label: 'Equity', value: VU, series: 'lib-c1' },
              { label: 'Government', value: gov0, series: 'lib-c4' },
            ]}
            label="Pie of the all-equity firm with the same pre-tax value 1,538.46: equity 1,000, 65 percent; government 538.46, 35 percent."
          />
        </Panel>
      </PanelGrid>
      <p className="mt-4 text-sm text-ink-muted">Both pies show the same pre-tax value, V_U / (1 − t) = 1,538.46, at the same size. Values in $ million.</p>
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

function I32Fig() {
  const [p, setP] = useState<TradeoffInput>(I32_DEFAULT)
  const set = (k: keyof TradeoffInput) => (x: number) => setP((s) => ({ ...s, [k]: x }))
  const o = useMemo(() => tradeoff(p), [p])
  const dMax = VU * p.lbar
  const model = useMemo(() => {
    const value = sample((d) => valueL(d, p), 0, dMax, 160)
    const ghost = sample((d) => valueL(d, I32_DEFAULT), 0, VU * I32_DEFAULT.lbar, 160)
    const yLo = Math.min(...value.map((q) => q[1]), VU) - 20
    const yHi = 1000 + p.t * dMax + 20
    return { value, ghost, yLo, yHi }
  }, [p, dMax])
  const xTicks = niceTicks(0, dMax, 6)
  const yTicks = niceTicks(model.yLo, model.yHi, 6)
  const dash = '—'
  const f1 = (v: number) => (o.hasOptimum || o.noTax ? num(v, 1) : dash)
  const reset = () => setP(I32_DEFAULT)
  const note: ReactNode = o.noTax ? 'No tax benefit: in this model the optimal debt is zero.' : !o.hasOptimum ? 'Distress costs are too small to restrain borrowing in this model: value keeps rising until distress is certain, where the model is no longer credible.' : null
  return (
    <Fig
      id="i3-2"
      number="3.7"
      kind="Interactive"
      title="Trade-off explorer: how the tax rate, the cost of distress and cash-flow volatility move the optimal amount of debt."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Author-built quadratic trade-off model. The tax shield is tD; expected distress costs are c V_U (D/(L̄ V_U))², combining the cost of distress (c) and how fast its probability rises (L̄). Move each slider and watch the hump: the course's checklist in one picture."
    >
      <ChartPlot
        x={[0, dMax]}
        y={[model.yLo, model.yHi]}
        xTicks={xTicks}
        yTicks={yTicks}
        xLabel="Debt D"
        yLabel="Firm value"
        label={`Firm value against debt D from 0 to ${num(dMax, 0)} for tax rate ${num(p.t, 2)}, distress cost ${num(p.c, 2)} and L bar ${num(p.lbar, 2)}. ${o.hasOptimum ? `The value curve peaks at D = ${num(o.dStar, 1)} with value ${num(o.vStar, 1)}.` : o.noTax ? 'With no tax the curve only falls from V_U = 1,000; the optimal debt is zero.' : 'No interior optimum: the value curve is still rising when distress becomes certain.'} A faint dashed curve shows the default case for comparison.`}
        height={(w) => Math.min(420, Math.max(300, w * 0.6))}
      >
        {(c: ChartCtx) => (
          <g>
            <ClipBox c={c}>
              <Trace pts={model.ghost} c={c} series="muted" width={1.5} dashed opacity={0.55} />
              <HRule c={c} y={1000} series="muted" dashed={false} width={1.5} />
              <Trace pts={[[0, 1000], [dMax, 1000 + p.t * dMax]]} c={c} series="lib-c2" width={2} />
              <Trace pts={model.value} c={c} series="lib-c1" width={3.5} />
            </ClipBox>
            {o.hasOptimum ? (
              <g>
                <VRule c={c} x={o.dStar} series="muted" />
                <ChartMarker c={c} at={[o.dStar, o.vStar]} series="lib-c4" size={5.5} />
              </g>
            ) : null}
          </g>
        )}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'V_L(D)' },
          { series: 'lib-c2', text: 'V_U + tD' },
          { series: 'muted', text: 'V_U = 1,000 (solid), default case (faint dashed)' },
          { series: 'lib-c4', text: 'Optimum' },
        ]}
      />
      <div className="mt-5 space-y-4">
        <ControlGrid max={3}>
          <StrictSliderField name="Tax rate" label="Tax rate t" value={p.t} min={0} max={0.5} step={0.01} format={(x) => num(x, 2)} onChange={set('t')} />
          <StrictSliderField name="Distress cost" label="Distress-cost fraction c" value={p.c} min={0.05} max={0.8} step={0.01} format={(x) => num(x, 2)} onChange={set('c')} />
          <StrictSliderField name="L bar" label="Leverage at which distress is certain, L̄" value={p.lbar} min={0.2} max={1} step={0.05} format={(x) => num(x, 2)} onChange={set('lbar')} />
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="Optimal debt D*" value={f1(o.dStar)} emphasis />
          <Stat label="Tax shield t D*" value={f1(o.shield)} />
          <Stat label="Expected distress cost" value={f1(o.distress)} />
          <Stat label="Firm value V_L*" value={f1(o.vStar)} />
          <Stat label="Probability of distress at D*" value={o.hasOptimum || o.noTax ? `${num(o.prob * 100, 2)}%` : dash} />
          <Stat label="Debt ratio D*/V_L*" value={o.hasOptimum || o.noTax ? `${num(o.ratio * 100, 2)}%` : dash} />
        </StatGrid>
      </div>
      <Lines>{note ? <p>{note}</p> : null}</Lines>
    </Fig>
  )
}

export function Ch03Visual({ id }: { id: string }) {
  switch (id) {
    case 'f3-1':
      return <F31Fig />
    case 'f3-2':
      return <F32Fig />
    case 'i3-1':
      return <I31Fig />
    case 'f3-3':
      return <F33Fig />
    case 'f3-4':
      return <F34Fig />
    case 'f3-5':
      return <F35Fig />
    case 'i3-2':
      return <I32Fig />
    default:
      return null
  }
}
