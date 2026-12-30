import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { NoteBox } from '../uc11/draw'
import { ChartMarker, ClipBox, Fig, HRule, KeyList, Lbl, Lines, OnOff, Panel, PanelGrid, RectArea, Trace, VRule, num } from './shared'
import { ActionButton, MarkList, isWide } from './draw'
import {
  COMPS_DEFAULT,
  F81,
  F82,
  I81_DEFAULT,
  I81_PRESETS,
  PLOT_R,
  TURBO_CFS,
  TURBO_RATE,
  comparables,
  discounted,
  freeCashFlow,
  npv1,
  npv2,
  profile,
  type Comp,
} from './math-ch08'

const halo = { paintOrder: 'stroke', stroke: 'var(--color-paper)' } as const
const pct2 = (x: number): string => `${num(x * 100, 2)}%`
const sample = (f: (x: number) => number, a: number, b: number, n = 240): [number, number][] => Array.from({ length: n + 1 }, (_, i) => [a + ((b - a) * i) / n, f(a + ((b - a) * i) / n)])

/* ───────────────────────── f8-1 ───────────────────────── */

function F81Fig() {
  const c1 = useMemo(() => sample(npv1, 0, 1.2), [])
  const c2 = useMemo(() => sample(npv2, 0, 1.2), [])
  const x = F81.crossover
  return (
    <Fig
      id="f8-1"
      number="8.1"
      title="Project 2 has the lower IRR but the higher NPV at a 10% cost of capital, and the two NPV curves cross at 50%."
      note="Each curve is a project's NPV as a function of the discount rate. The IRR is where a curve meets the zero line; the crossover is where the curves meet each other. Below 50% Project 2 is worth more, above 50% Project 1 is, and at the 10% cost of capital Project 2 wins by 3.64."
    >
      <ChartPlot
        x={[0, 1.2]}
        y={[-5, 16]}
        xTicks={(w) => (w < 400 ? [0, 0.4, 0.8, 1.2] : [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2])}
        yTicks={[-5, 0, 5, 10, 15]}
        xFormat={(v) => `${Math.round(v * 100)}%`}
        xLabel="Discount rate r"
        yLabel="NPV ($)"
        label="NPV against the discount rate from 0 to 120 percent. Project 1, cash flows minus 10 then plus 20: NPV 10 at r = 0, IRR 100 percent. Project 2, minus 20 then plus 35: NPV 15 at r = 0, IRR 75 percent. The curves cross at r = 50 percent where NPV is 3.333. At the 10 percent cost of capital, NPV is 8.18 for Project 1 and 11.82 for Project 2."
        height={(w) => Math.min(430, Math.max(320, w * 0.8))}
      >
        {(c: ChartCtx) => {
          const wide = isWide(c)
          return (
            <g>
              <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
              <VRule c={c} x={F81.cost} series="lib-ink" dashed width={1.25} />
              <ClipBox c={c}>
                <Trace pts={c1} c={c} series="lib-c1" width={3} />
                <Trace pts={c2} c={c} series="lib-c2" width={3} />
              </ClipBox>
              <ChartMarker c={c} at={[F81.irr1, 0]} series="lib-c1" size={5} />
              <ChartMarker c={c} at={[F81.irr2, 0]} series="lib-c2" size={5} />
              <ChartMarker c={c} at={[x, npv1(x)]} series="lib-ink" size={5} shape="diamond" />
              <ChartMarker c={c} at={[F81.cost, npv1(F81.cost)]} series="lib-c1" size={4.5} />
              <ChartMarker c={c} at={[F81.cost, npv2(F81.cost)]} series="lib-c2" size={4.5} />
              {wide ? (
                <g>
                  <Lbl c={c} at={[F81.irr1, 0]} dx={-6} dy={-9} anchor="end" bold>
                    IRR 100%
                  </Lbl>
                  <Lbl c={c} at={[F81.irr2, 0]} dx={-6} dy={18} anchor="end" bold>
                    IRR 75%
                  </Lbl>
                  <Lbl c={c} at={[x, npv1(x)]} dx={8} dy={-10} bold>
                    crossover 50%
                  </Lbl>
                  <Lbl c={c} at={[F81.cost, 14.5]} dx={6} bold>
                    cost of capital 10%
                  </Lbl>
                  <Lbl c={c} at={[F81.cost, npv1(F81.cost)]} dx={8} dy={16} bold>
                    8.18
                  </Lbl>
                  <Lbl c={c} at={[F81.cost, npv2(F81.cost)]} dx={8} dy={-8} bold>
                    11.82
                  </Lbl>
                </g>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'Project 1: (−10, +20)' },
          { series: 'lib-c2', text: 'Project 2: (−20, +35)' },
        ]}
      />
      <MarkList
        items={[
          'IRR 100% (Project 1) and IRR 75% (Project 2): where each curve meets the zero line.',
          'Crossover 50% (= IRR of Project 2 minus Project 1): both NPVs equal 3.333.',
          'Dashed vertical at the cost of capital 10%: NPV 8.18 (Project 1) and 11.82 (Project 2).',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i8-1 ───────────────────────── */

const CF_LABELS = ['C0 (year 0)', 'C1 (year 1)', 'C2 (year 2)', 'C3 (year 3)', 'C4 (year 4)', 'C5 (year 5)']

function I81Fig() {
  const [cfs, setCfs] = useState<number[]>(I81_DEFAULT)
  const [r, setR] = useState(0.15)
  const o = useMemo(() => profile(cfs, r), [cfs, r])
  const setCf = (i: number) => (v: number) => setCfs((s) => s.map((x, k) => (k === i ? v : x)))
  const reset = () => {
    setCfs(I81_DEFAULT)
    setR(0.15)
  }
  const rootText = o.roots.map((x) => pct2(x)).join(' and ')
  const irrs =
    o.state === 'empty' ? 'enter at least one nonzero cash flow' : o.state === 'nosign' ? 'none (cash flows never change sign)' : o.state === 'noroot' ? 'no IRR between −50% and 300%' : rootText
  const between =
    o.roots.length === 2 ? `${pct2(o.roots[0])} to ${pct2(o.roots[1])}` : null
  const ticks = niceTicks(o.yRange[0], o.yRange[1], 6)
  return (
    <Fig
      id="i8-1"
      number="8.2"
      kind="Interactive"
      title="Type in a stream of cash flows and see its NPV profile, every IRR, and the NPV at your cost of capital."
      note="The curve is the project's NPV at each discount rate; where it crosses zero is an IRR. An ordinary stream crosses once, from positive to negative. Try the “Loan” preset to see the curve rise with the rate."
    >
      {o.state === 'empty' ? (
        <p className="rounded-sm border-2 border-dashed border-line-strong px-4 py-6 text-sm text-ink" role="status">
          Enter at least one nonzero cash flow.
        </p>
      ) : (
        <>
          <ChartPlot
            x={PLOT_R}
            y={o.yRange}
            xTicks={(w) => (w < 400 ? [-0.2, 0.2, 0.6, 1] : [-0.2, 0, 0.2, 0.4, 0.6, 0.8, 1])}
            yTicks={ticks}
            xFormat={(v) => `${Math.round(v * 100)}%`}
            xLabel="Discount rate r"
            yLabel="NPV ($)"
            label={`NPV against the discount rate from −20 to 100 percent. ${o.roots.length ? `IRRs: ${rootText}.` : 'No IRR in range.'} At the chosen rate ${pct2(r)} the NPV is ${num(o.npvAt, 2)}.`}
            height={(w) => Math.min(420, Math.max(300, w * 0.75))}
          >
            {(c: ChartCtx) => (
              <g>
                {o.positive.map(([a, b], i) => (
                  <RectArea key={i} c={c} x0={a} x1={b} y0={o.yRange[0]} y1={o.yRange[1]} series="lib-c2" opacity={0.14} />
                ))}
                <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
                <ClipBox c={c}>
                  <Trace pts={o.curve} c={c} series="lib-c1" width={3} />
                </ClipBox>
                <VRule c={c} x={r} series="lib-c3" dashed width={1.75} />
                <ChartMarker c={c} at={[r, o.npvAt]} series="lib-c3" size={5.5} />
                {o.roots
                  .filter((x) => x >= PLOT_R[0] && x <= PLOT_R[1])
                  .map((x) => (
                    <ChartMarker key={x} c={c} at={[x, 0]} series="lib-c2" size={5.5} />
                  ))}
                {isWide(c)
                  ? o.roots
                      .filter((x) => x >= PLOT_R[0] && x <= PLOT_R[1])
                      .map((x, i) => (
                        <Lbl key={x} c={c} at={[x, 0]} dx={i % 2 ? 7 : -7} dy={i % 2 ? 18 : -9} anchor={i % 2 ? 'start' : 'end'} bold>
                          IRR {pct2(x)}
                        </Lbl>
                      ))
                  : null}
              </g>
            )}
          </ChartPlot>
          <KeyList
            items={[
              { series: 'lib-c1', text: 'NPV(r)' },
              { series: 'lib-c2', text: 'IRR (dot on the zero line)' },
              { series: 'lib-c3', text: `Chosen r = ${pct2(r)} (dashed line and dot)` },
              { series: 'lib-c2', opacity: 0.3, text: 'Shaded: NPV above zero' },
            ]}
          />
        </>
      )}
      <div className="mt-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {I81_PRESETS.map((p) => (
            <ActionButton key={p.label} onClick={() => setCfs(p.cfs)}>
              {p.label}
            </ActionButton>
          ))}
          <ResetButton onClick={reset} />
        </div>
        <ControlGrid max={3}>
          {CF_LABELS.map((l, i) => (
            <StrictSliderField key={l} name={l} label={l} value={cfs[i]} min={-1000} max={1000} step={1} unit="$" format={(x) => num(x, 0)} onChange={setCf(i)} />
          ))}
        </ControlGrid>
        <ControlGrid max={1}>
          <StrictSliderField name="Cost of capital" label="Cost of capital r" value={r} min={0} max={0.6} step={0.005} inputScale={100} unit="%" format={pct2} onChange={setR} />
        </ControlGrid>
      </div>
      <div className="mt-4">
        <StatGrid cols={2}>
          <Stat label="NPV at r" value={o.state === 'empty' ? '—' : num(o.npvAt, 2)} emphasis />
          <Stat label="IRRs" value={<span className="text-lg">{irrs}</span>} />
          {between ? <Stat label={o.betweenSign === 1 ? 'NPV positive for r between' : 'NPV negative for r between'} value={<span className="text-lg">{between}</span>} /> : null}
          <Stat
            label="IRR rule says"
            value={<span className="text-lg">{o.state === 'empty' ? '—' : o.irrRule ? o.irrRule : 'IRR rule unreliable for this stream'}</span>}
            sub={o.state === 'empty' ? undefined : `NPV rule says ${o.npvRule}`}
          />
        </StatGrid>
      </div>
      <Lines>{o.state !== 'empty' && o.irrRule === null ? <p>IRR rule unreliable; NPV rule says {o.npvRule}</p> : null}</Lines>
    </Fig>
  )
}

/* ───────────────────────── f8-2 ───────────────────────── */

function F82Fig() {
  const o = freeCashFlow(F82)
  const rows = [
    { label: 'EBIT', from: 0, to: o.ebit, series: 'lib-c1' as const, text: num(o.ebit, 1) },
    { label: 'Tax on EBIT at 38%', from: o.ebit, to: o.nopat, series: 'lib-c4' as const, text: `−${num(o.tax, 1)}` },
    { label: 'EBIT(1 − t)', from: 0, to: o.nopat, series: 'lib-c1' as const, text: num(o.nopat, 1) },
    { label: 'Add depreciation', from: o.nopat, to: o.afterDep, series: 'lib-c2' as const, text: `+${num(F82.dep, 1)}` },
    { label: 'Capital expenditure', from: o.afterDep, to: o.afterCapex, series: 'lib-c4' as const, text: `−${num(F82.capex, 1)}` },
    { label: 'Increase in NWC', from: o.afterCapex, to: o.fcf, series: 'lib-c4' as const, text: `−${num(o.dNwc, 1)}` },
    { label: 'Free cash flow', from: 0, to: o.fcf, series: 'lib-c1' as const, text: num(o.fcf, 1) },
  ]
  const n = rows.length
  return (
    <Fig
      id="f8-2"
      number="8.3"
      title="From EBIT of 315 to a free cash flow of 175.3: tax on EBIT, add back depreciation, subtract investment."
      note="Each column is a step of the calculation, in the units of the lecture's example. Subtotals show the value after each step. The result, 175.3, is the same from the three equivalent formulas."
    >
      <ChartPlot
        x={[0, 400]}
        y={[-0.6, n - 0.2]}
        xTicks={(w) => (w < 400 ? [0, 100, 200, 300] : [0, 50, 100, 150, 200, 250, 300, 350])}
        yTicks={[]}
        xLabel="Currency units"
        label="Waterfall of seven steps drawn as horizontal bars from top to bottom. EBIT 315. Tax on EBIT at 38 percent minus 119.7, leaving 195.3. Add depreciation plus 35, giving 230.3. Capital expenditure minus 40, giving 190.3. Increase in net working capital minus 15, giving 175.3. Free cash flow 175.3."
        height={(w) => Math.min(460, Math.max(380, w * 0.9))}
      >
        {(c: ChartCtx) => (
          <g>
            {rows.map((r, i) => {
              const y = n - 1 - i
              const l = c.sx(Math.min(r.from, r.to))
              const rr = c.sx(Math.max(r.from, r.to))
              const next = rows[i + 1]
              return (
                <g key={r.label}>
                  <text x={c.box.l + 2} y={c.sy(y + 0.36) - 3} fontSize={12} fontWeight={600} style={{ fill: 'var(--color-ink)' }}>
                    {r.label}
                  </text>
                  <rect x={l} y={c.sy(y + 0.3)} width={Math.max(1, rr - l)} height={c.sy(y - 0.3) - c.sy(y + 0.3)} style={{ fill: seriesColour(r.series), fillOpacity: 0.85, stroke: seriesColour(r.series) }} strokeWidth={1.25} />
                  <text x={rr + 5} y={c.sy(y) + 4} fontSize={12} fontWeight={600} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                    {r.text}
                  </text>
                  {next ? (
                    <line x1={c.sx(r.to)} x2={c.sx(r.to)} y1={c.sy(y - 0.3)} y2={c.sy(y - 1 + 0.3)} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1} strokeDasharray="3 3" />
                  ) : null}
                </g>
              )
            })}
          </g>
        )}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'Total or subtotal' },
          { series: 'lib-c4', text: 'Decrease' },
          { series: 'lib-c2', text: 'Increase (depreciation added back)' },
        ]}
      />
      <NoteBox>Interest expense (50) is not used.</NoteBox>
      <MarkList items={['Inputs: sales 1,200, COGS 850, depreciation 35, tax rate 38%, capital expenditure 40, net working capital 95 against 80.']} />
    </Fig>
  )
}

/* ───────────────────────── f8-3 ───────────────────────── */

function F83Fig() {
  const disc = useMemo(() => discounted(TURBO_CFS, TURBO_RATE), [])
  const total = disc.reduce((a, b) => a + b, 0)
  return (
    <Fig
      id="f8-3"
      number="8.4"
      title="Turbo Widgets: cash flows of the project by year, with the 12% discounted value of each."
      note="Dark bars are the incremental after-tax cash flows in millions of dollars; light bars are the same flows discounted at an assumed 12% a year. Their total is the NPV, 128.06."
    >
      <ChartPlot
        x={[-0.7, 10.7]}
        y={[-25, 35]}
        xTicks={(w) => (w < 400 ? [0, 2, 4, 6, 8, 10] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10])}
        yTicks={[-25, -20, -15, -10, -5, 0, 5, 10, 15, 20, 25, 30, 35]}
        xLabel="Year"
        yLabel="Millions of dollars"
        label={`Paired bars for years 0 to 10 in millions of dollars. Cash flows: year 0 minus 22; years 1 to 5, 26.784; years 6 to 9, 25.344; year 10, 30.544. Discounted at 12 percent: year 1 ${num(disc[1], 3)}, year 5 ${num(disc[5], 3)}, year 6 ${num(disc[6], 3)}, year 9 ${num(disc[9], 3)}, year 10 ${num(disc[10], 3)}. The discounted bars sum to ${num(total, 3)}. The depreciation tax shield ends after year 5 and salvage and working capital are recovered in year 10.`}
        height={(w) => Math.min(440, Math.max(340, w * 0.8))}
      >
        {(c: ChartCtx) => {
          const bw = 0.4
          const bar = (x: number, v: number, light: boolean) => {
            const l = c.sx(x)
            const r = c.sx(x + bw)
            return <rect key={`${x}`} x={l} y={Math.min(c.sy(0), c.sy(v))} width={Math.max(1, r - l - 0.5)} height={Math.abs(c.sy(v) - c.sy(0))} style={{ fill: seriesColour('lib-c1'), fillOpacity: light ? 0.35 : 0.95, stroke: seriesColour('lib-c1') }} strokeWidth={1} />
          }
          return (
            <g>
              {TURBO_CFS.map((v, t) => (
                <g key={t}>
                  {bar(t - bw, v, false)}
                  {bar(t, disc[t], true)}
                </g>
              ))}
              <HRule c={c} y={0} series="lib-ink" dashed={false} width={1.25} />
              {isWide(c) ? (
                <g>
                  <Lbl c={c} at={[5.55, 33]} dx={0} anchor="start" size={11} bold>
                    year 6: depreciation ends,
                  </Lbl>
                  <Lbl c={c} at={[5.55, 33]} dy={13} size={11} bold>
                    tax shield 1.44 a year lost
                  </Lbl>
                  <Lbl c={c} at={[10.6, -9]} anchor="end" size={11} bold>
                    year 10: salvage 5 (taxed)
                  </Lbl>
                  <Lbl c={c} at={[10.6, -9]} dy={13} anchor="end" size={11} bold>
                    and working capital 2 recovered
                  </Lbl>
                  <Lbl c={c} at={[-0.4, -17]} dy={0} size={11} bold>
                    NPV at 12% = {num(total, 2)} (assumed rate)
                  </Lbl>
                </g>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'Incremental after-tax cash flow (dark)' },
          { series: 'lib-c1', opacity: 0.35, text: 'Discounted at 12% (light)' },
        ]}
      />
      <MarkList
        items={[
          `NPV at 12% = ${num(total, 2)} (assumed rate, the author's assumption, not given by the example).`,
          'Year 6: depreciation ends, a tax shield of 1.44 a year is lost (26.784 falls to 25.344).',
          'Year 10: salvage 5 (taxed) and working capital 2 recovered (25.344 rises to 30.544).',
        ]}
      />
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[17rem] border-collapse text-sm tabular-nums" aria-label="Turbo Widgets cash flows by year">
          <thead>
            <tr className="border-b border-line-strong text-left">
              <th className="py-1 pr-3 font-medium">Year</th>
              <th className="py-1 pr-3 text-right font-medium">Cash flow</th>
              <th className="py-1 text-right font-medium">Discounted at 12%</th>
            </tr>
          </thead>
          <tbody>
            {TURBO_CFS.map((v, t) => (
              <tr key={t} className="border-b border-line">
                <th scope="row" className="py-1 pr-3 text-left font-medium">
                  {t}
                </th>
                <td className="py-1 pr-3 text-right">{num(v, 3)}</td>
                <td className="py-1 text-right">{num(disc[t], 3)}</td>
              </tr>
            ))}
            <tr className="font-semibold">
              <th scope="row" className="py-1 pr-3 text-left">
                Sum
              </th>
              <td className="py-1 pr-3 text-right" />
              <td className="py-1 text-right">{num(total, 3)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i8-2 ───────────────────────── */

const FIRMS = ['A', 'B', 'C', 'D']
const RF_DEFAULT = 0.04
const MRP_DEFAULT = 0.05

function I82Fig() {
  const [comps, setComps] = useState<Comp[]>(COMPS_DEFAULT)
  const [rf, setRf] = useState(RF_DEFAULT)
  const [mrp, setMrp] = useState(MRP_DEFAULT)
  const [zero, setZero] = useState(false)
  const setComp = (i: number, patch: Partial<Comp>) => setComps((s) => s.map((c, k) => (k === i ? { ...c, ...patch } : c)))
  const o = useMemo(() => comparables(comps, rf, mrp, zero), [comps, rf, mrp, zero])
  const shown = o.rows.map((r, i) => ({ r, i })).filter(({ r }) => r.comp.include && r.assetBeta !== null)
  const n = shown.length
  const reset = () => {
    setComps(COMPS_DEFAULT)
    setRf(RF_DEFAULT)
    setMrp(MRP_DEFAULT)
    setZero(false)
  }
  const b2 = (v: number | null) => (v === null ? '—' : num(v, 2))
  return (
    <Fig
      id="i8-2"
      number="8.5"
      kind="Interactive"
      title="Build a project's discount rate from comparable firms: unlever each equity beta, average, and apply the CAPM."
      note="Each bar is the systematic risk of one comparable's assets after removing the effect of its debt. The project is valued at the average. Switch a debt beta to zero or add the third firm to see how much the assumptions matter."
    >
      {n === 0 ? (
        <p className="rounded-sm border-2 border-dashed border-line-strong px-4 py-6 text-sm text-ink" role="status">
          Include at least one firm{o.anyIncluded ? ' with D + E greater than 0' : ''}.
        </p>
      ) : (
        <>
          <ChartPlot
            x={[0, 4]}
            y={[-0.6, n - 0.4]}
            xTicks={[0, 1, 2, 3, 4]}
            yTicks={shown.map((_, k) => n - 1 - k)}
            yFormat={(v) => `Firm ${FIRMS[shown[n - 1 - Math.round(v)]?.i ?? 0]}`}
            xLabel="Beta"
            label={`Horizontal bars of equity beta and asset beta for ${shown.map(({ r, i }) => `firm ${FIRMS[i]}: equity ${num(r.comp.be, 2)}, asset ${b2(r.assetBeta)}`).join('; ')}. Average asset beta ${b2(o.avg)}.`}
            height={() => Math.max(190, 70 * n + 60)}
          >
            {(c: ChartCtx) => (
              <g>
                {shown.map(({ r, i }, k) => {
                  const y = n - 1 - k
                  const bars = [
                    { v: r.comp.be, series: 'lib-c2' as const, dy: 0.28 },
                    { v: r.assetBeta as number, series: 'lib-c1' as const, dy: -0.28 },
                  ]
                  return (
                    <g key={i}>
                      {bars.map((b) => (
                        <g key={b.series}>
                          <rect x={c.sx(0)} y={c.sy(y + b.dy + 0.24)} width={Math.max(1, c.sx(b.v) - c.sx(0))} height={c.sy(y + b.dy - 0.24) - c.sy(y + b.dy + 0.24)} style={{ fill: seriesColour(b.series), fillOpacity: 0.85, stroke: seriesColour(b.series) }} strokeWidth={1} />
                          <text x={c.sx(b.v) + 5} y={c.sy(y + b.dy) + 4} fontSize={11} fontWeight={600} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                            {num(b.v, 2)}
                          </text>
                        </g>
                      ))}
                    </g>
                  )
                })}
                {o.avg !== null ? <VRule c={c} x={o.avg} series="lib-c3" dashed={false} width={2} /> : null}
              </g>
            )}
          </ChartPlot>
          <KeyList
            items={[
              { series: 'lib-c2', text: 'Equity beta' },
              { series: 'lib-c1', text: 'Asset beta' },
              { series: 'lib-c3', text: `Average asset beta ${b2(o.avg)} (vertical line)` },
            ]}
          />
        </>
      )}
      <div className="mt-5 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <OnOff label="Set every debt beta to zero" value={zero} onChange={setZero} />
          <ResetButton onClick={reset} />
        </div>
        <ControlGrid max={2}>
          <StrictSliderField name="Risk-free rate" label="Risk-free rate" value={rf} min={0} max={0.1} step={0.0025} inputScale={100} unit="%" format={pct2} onChange={setRf} />
          <StrictSliderField name="Market premium" label="Market premium" value={mrp} min={0.02} max={0.09} step={0.0025} inputScale={100} unit="%" format={pct2} onChange={setMrp} />
        </ControlGrid>
        <PanelGrid>
          {comps.map((c, i) => (
            <Panel key={i} title={`Firm ${FIRMS[i]}${i === 3 ? ' (unused by default)' : ''}`}>
              <div className="space-y-3">
                <OnOff label={`Include firm ${FIRMS[i]}`} value={c.include} onChange={(v) => setComp(i, { include: v })} />
                <ControlGrid max={1}>
                  <StrictSliderField name={`Firm ${FIRMS[i]} debt D`} label={`Firm ${FIRMS[i]} debt D`} value={c.d} min={0} max={5000} step={10} unit="$" format={(x) => num(x, 0)} onChange={(v) => setComp(i, { d: v })} />
                  <StrictSliderField name={`Firm ${FIRMS[i]} equity E`} label={`Firm ${FIRMS[i]} equity E`} value={c.e} min={0} max={5000} step={10} unit="$" format={(x) => num(x, 0)} onChange={(v) => setComp(i, { e: v })} />
                  <StrictSliderField name={`Firm ${FIRMS[i]} debt beta`} label={`Firm ${FIRMS[i]} debt beta`} value={c.bd} min={0} max={1} step={0.05} format={(x) => num(x, 2)} onChange={(v) => setComp(i, { bd: v })} />
                  <StrictSliderField name={`Firm ${FIRMS[i]} equity beta`} label={`Firm ${FIRMS[i]} equity beta`} value={c.be} min={0} max={4} step={0.05} format={(x) => num(x, 2)} onChange={(v) => setComp(i, { be: v })} />
                </ControlGrid>
              </div>
            </Panel>
          ))}
        </PanelGrid>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[22rem] border-collapse text-sm tabular-nums" aria-label="Asset beta of each comparable">
          <thead>
            <tr className="border-b border-line-strong text-left">
              <th className="py-1 pr-3 font-medium">Firm</th>
              <th className="py-1 pr-3 text-right font-medium">Debt beta</th>
              <th className="py-1 pr-3 text-right font-medium">Equity beta</th>
              <th className="py-1 text-right font-medium">Asset beta</th>
            </tr>
          </thead>
          <tbody>
            {o.rows.map((r, i) => (
              <tr key={i} className="border-b border-line">
                <th scope="row" className="py-1 pr-3 text-left font-medium">
                  {FIRMS[i]}
                </th>
                <td className="py-1 pr-3 text-right">{num(r.comp.bd, 2)}</td>
                <td className="py-1 pr-3 text-right">{num(r.comp.be, 2)}</td>
                <td className="py-1 text-right">
                  {!r.comp.include ? `${b2(r.assetBeta)} (not included)` : r.invalid ? 'needs D + E greater than 0' : `${b2(r.assetBeta)}${r.unusual ? ' (unusual: equity beta below debt beta)' : ''}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Lines>{zero ? <p>Every debt beta is treated as zero.</p> : null}</Lines>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="Average asset beta" value={b2(o.avg)} emphasis />
          <Stat label="Required return r_A = r_f + β × premium" value={o.rA === null ? '—' : pct2(o.rA)} emphasis />
          <Stat label="Equity beta alone would give" value={o.avgEquity === null ? '—' : `${num(o.avgEquity, 2)} and ${pct2(o.rEquity as number)}`} />
        </StatGrid>
      </div>
    </Fig>
  )
}

export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81Fig />
    case 'i8-1':
      return <I81Fig />
    case 'f8-2':
      return <F82Fig />
    case 'f8-3':
      return <F83Fig />
    case 'i8-2':
      return <I82Fig />
    default:
      return null
  }
}
