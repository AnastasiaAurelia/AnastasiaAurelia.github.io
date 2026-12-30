import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks, useContainerWidth } from '@/components/long-form/chart-kit'
import { ChartPlot, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { ActionButton, CatLabels, MarkList, Segment, catLines, isWide, useHatch } from './draw'
import { AxisBreak, BarLabel, Waterfall, type WaterStep } from './waterfall'
import { ChartMarker, Fig, HRule, KeyList, Lbl, Lines, OnOff, Panel, PanelGrid, RectArea, Seg, Trace, VRule, num, snum } from './shared'
import {
  LOAN_DEFAULT,
  MOD_DEFAULT,
  MOD_DRAFT,
  NWC_RELEASE,
  breakEvenSaving,
  layers,
  loan,
  loanPath,
  matchingLoan,
  modFlows,
  modIrr,
  modPayback,
  modNpv,
  plantFlows,
  repairs,
  type LoanInput,
  type ModInput,
} from './math-ch10'

const halo = { paintOrder: 'stroke', stroke: 'var(--color-paper)' } as const
const pct1 = (x: number): string => `${Number((x * 100).toFixed(1))}%`
const int = (v: number): string => num(v, 0)

/* ───────────────────────── f10-1 ───────────────────────── */

function F101Fig() {
  const flows = useMemo(() => plantFlows(), [])
  const rel = Number(NWC_RELEASE.toFixed(1))
  return (
    <Fig
      id="f10-1"
      number="10.1"
      title="The plant's free cash flow climbs for five years, steps up when capital expenditure falls, and ends with a spike from recovered working capital."
      note="Each bar is one year's free cash flow in thousands of dollars. The jump in year 6 is the drop in capital expenditure from 700 to 600; the tall final bar is mostly working capital turned back into cash. Discounted at 9.26%, the release alone is worth 890.5, more than the plant's NPV of 299.4."
    >
      <ChartPlot
        x={[-0.6, 9.6]}
        y={[0, 3000]}
        xTicks={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]}
        xFormat={(v) => String(v + 1)}
        yTicks={[0, 500, 1000, 1500, 2000, 2500, 3000]}
        xLabel="Year t"
        yLabel="Thousand dollars"
        label={`Free cash flow of the plant in thousand dollars by year: ${flows.map((f) => `year ${f.t} ${int(f.fcf)}`).join(', ')}. The vertical axis starts at 0. Year 10 is 2,739, of which working capital released at shutdown is ${num(rel, 1)}. A shaded band marks years 6 to 10, where the stated post-forecast rules apply: EBIT flat at 1,400, capex 600, NWC growth 8 percent.`}
        height={(w) => Math.min(400, Math.max(300, w * 0.72))}
      >
        {(c: ChartCtx) => {
          const slot = Math.abs(c.sx(1) - c.sx(0))
          const vertical = slot < 36
          const wide = c.width >= 540
          return (
            <g>
              <RectArea c={c} x0={4.5} x1={9.6} y0={0} y1={3000} series="muted" opacity={0.1} />
              {flows.map((f, i) => (
                <g key={f.t}>
                  <Segment c={c} x={i} w={0.64} from={0} to={f.base} series="lib-c1" />
                  {f.release > 0 ? <Segment c={c} x={i} w={0.64} from={f.base} to={f.fcf} series="lib-c3" /> : null}
                  <BarLabel cx={c.sx(i)} y={c.sy(f.fcf)} text={int(f.fcf)} vertical={vertical} />
                </g>
              ))}
              <VRule c={c} x={4.5} series="muted" width={1.5} />
              {wide ? (
                <g>
                  <Lbl c={c} at={[4.5, 2930]} dx={7} dy={4}>
                    stated post-forecast rules begin
                  </Lbl>
                  <Lbl c={c} at={[8.55, 1500]} anchor="end" series="lib-c3" bold>
                    {`working capital released at shutdown: ${num(rel, 1)}`}
                  </Lbl>
                </g>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'free cash flow' },
          { series: 'lib-c3', text: `working capital recovered at shutdown (${num(rel, 1)})` },
          { series: 'muted', opacity: 0.25, text: 'years 6–10: EBIT flat at 1,400, capex 600, NWC growth 8%' },
        ]}
      />
      <MarkList items={['The vertical line between years 5 and 6 marks where the stated post-forecast rules begin.', `Year 10 is 2,739.0 = ${num(2739 - rel, 1)} of operating cash flow + ${num(rel, 1)} of working capital released at shutdown.`]} />
    </Fig>
  )
}

/* ───────────────────────── f10-2 ───────────────────────── */

function F102Fig() {
  const a = useMemo(() => loanPath(1500), [])
  const b = useMemo(() => loanPath(2800), [])
  const up = (v: number) => `${num(v * 100, 1)}%`
  const dn = (v: number) => `${num(v * 100, 2)}%`
  return (
    <Fig
      id="f10-2"
      number="10.2"
      title="A single 30% debt ratio matches neither loan: the real debt ratios fall steadily and the implied yearly WACC rises toward the asset rate."
      note="Upper panel: debt as a fraction of the value of the plant at the start of each year. Lower panel: the one-year discount rate that, applied year by year, reproduces the APV value exactly. Both loans are repaid in equal instalments over ten years; the heavier one starts far above the WACC's assumed 30% and ends well below it."
    >
      <PanelGrid>
        <Panel title="Debt ratio D/V at the start of year t + 1">
          <ChartPlot
            x={[0, 9]}
            y={[0, 80]}
            xTicks={(w) => (w < 300 ? [0, 3, 6, 9] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9])}
            yTicks={[0, 10, 20, 30, 40, 50, 60, 70, 80]}
            yFormat={(v) => `${v}%`}
            xLabel="Time t (years)"
            padRight={46}
            label={`Debt ratio D over V in percent at t = 0 to 9. Loan 1,500 falls from ${up(a.ratio[0])} to ${up(a.ratio[9])}. Loan 2,800 falls from ${up(b.ratio[0])} to ${up(b.ratio[9])}. A dashed line marks the 30 percent that a single WACC assumes.`}
            height={(w) => Math.min(320, Math.max(250, w * 0.8))}
          >
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={30} series="muted" width={1.75} />
                <Trace pts={a.ratio.map((v, t) => [t, v * 100])} c={c} series="lib-c1" width={2.5} />
                <Trace pts={b.ratio.map((v, t) => [t, v * 100])} c={c} series="lib-c2" width={2.5} />
                {a.ratio.map((v, t) => (
                  <ChartMarker key={`a${t}`} c={c} at={[t, v * 100]} series="lib-c1" size={3.5} />
                ))}
                {b.ratio.map((v, t) => (
                  <ChartMarker key={`b${t}`} c={c} at={[t, v * 100]} series="lib-c2" size={3.5} />
                ))}
                <Lbl c={c} at={[0, a.ratio[0] * 100]} dx={7} dy={-9} series="lib-c1" bold>{up(a.ratio[0])}</Lbl>
                <Lbl c={c} at={[0, b.ratio[0] * 100]} dx={7} dy={-9} series="lib-c2" bold>{up(b.ratio[0])}</Lbl>
                <Lbl c={c} at={[9, a.ratio[9] * 100]} dx={7} dy={12} series="lib-c1" bold>{up(a.ratio[9])}</Lbl>
                <Lbl c={c} at={[9, b.ratio[9] * 100]} dx={7} dy={-3} series="lib-c2" bold>{up(b.ratio[9])}</Lbl>
                {isWide(c, 420) ? (
                  <Lbl c={c} at={[4.5, 30]} dy={-6} anchor="middle" bold>
                    WACC assumes 30%
                  </Lbl>
                ) : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Implied one-year WACC in year t">
          <ChartPlot
            x={[1, 10]}
            y={[7.5, 10.5]}
            xTicks={(w) => (w < 300 ? [1, 4, 7, 10] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10])}
            yTicks={[7.5, 8, 8.5, 9, 9.5, 10, 10.5]}
            yFormat={(v) => `${v}%`}
            xLabel="Year t"
            padRight={52}
            label={`Implied yearly WACC in percent for years 1 to 10. Loan 1,500 rises from ${dn(a.wacc[0])} to ${dn(a.wacc[9])}. Loan 2,800 rises from ${dn(b.wacc[0])} to ${dn(b.wacc[9])}. A dashed line marks the single WACC 9.26 percent and a dotted line the all-equity rate 10.1 percent.`}
            height={(w) => Math.min(320, Math.max(250, w * 0.8))}
          >
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={9.26} series="muted" width={1.75} />
                <HRule c={c} y={10.1} series="lib-c3" dashed={false} dotted width={2} />
                <Trace pts={a.wacc.map((v, i) => [i + 1, v * 100])} c={c} series="lib-c1" width={2.5} />
                <Trace pts={b.wacc.map((v, i) => [i + 1, v * 100])} c={c} series="lib-c2" width={2.5} />
                {a.wacc.map((v, i) => (
                  <ChartMarker key={`a${i}`} c={c} at={[i + 1, v * 100]} series="lib-c1" size={3.5} />
                ))}
                {b.wacc.map((v, i) => (
                  <ChartMarker key={`b${i}`} c={c} at={[i + 1, v * 100]} series="lib-c2" size={3.5} />
                ))}
                <Lbl c={c} at={[1, a.wacc[0] * 100]} dx={6} dy={-8} series="lib-c1" bold>{dn(a.wacc[0])}</Lbl>
                <Lbl c={c} at={[1, b.wacc[0] * 100]} dx={6} dy={16} series="lib-c2" bold>{dn(b.wacc[0])}</Lbl>
                <Lbl c={c} at={[10, a.wacc[9] * 100]} dx={7} dy={-2} series="lib-c1" bold>{dn(a.wacc[9])}</Lbl>
                <Lbl c={c} at={[10, b.wacc[9] * 100]} dx={7} dy={12} series="lib-c2" bold>{dn(b.wacc[9])}</Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'loan 1,500' },
          { series: 'lib-c2', text: 'loan 2,800' },
          { series: 'muted', text: 'dashed: WACC assumes 30% (upper) · single WACC 9.26% (lower)' },
          { series: 'lib-c3', text: 'dotted: all-equity rate kA 10.1% (lower)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i10-1 ───────────────────────── */

function I101Fig() {
  const [p, setP] = useState<LoanInput>(LOAN_DEFAULT)
  const set = (k: keyof LoanInput) => (v: number) => setP((s) => ({ ...s, [k]: v }))
  const o = useMemo(() => loan(p), [p])
  const match = useMemo(() => matchingLoan(p), [p])
  const [ref, width] = useContainerWidth(560)
  const labels = ['all-equity value U', 'APV = U + PVTS', 'WACC value']
  const slot = Math.max(20, (width - 62 - 14) / 3.2)
  const lines = catLines(labels, slot)
  const vals = [o.u, o.apv, o.vWacc ?? o.u, 3700]
  const lo = Math.min(...vals)
  const hi = Math.max(...vals)
  const yLo = Math.min(3000, Math.floor((lo - 100) / 250) * 250)
  const yHi = Math.max(4500, Math.ceil((hi + 150) / 250) * 250)
  const step = (yHi - yLo) / 250 > 8 ? 500 : 250
  const yTicks: number[] = []
  for (let v = yLo; v <= yHi + 1e-9; v += step) yTicks.push(v)
  const notes: string[] = []
  if (o.noShield) notes.push('no debt tax shield')
  if (o.kdAboveKa) notes.push('kD above kA: debt is riskier than the assets, which is unusual')
  if (!o.waccOk) notes.push('WACC not positive: inputs inconsistent')
  const signed2 = (v: number | null) => (v === null ? '—' : snum(v, 2))
  return (
    <Fig
      id="i10-1"
      number="10.3"
      kind="Interactive"
      title="Move the acquisition loan and watch the single-WACC value and the APV value separate."
      note="Each bar is the value of the same ten cash flows under a different treatment of financing. The APV bar uses the loan's own repayment schedule; the WACC bar assumes the debt ratio stays at the target in every year. Move the loan until the two top bars are the same height."
    >
      <div ref={ref}>
        <ChartPlot
          x={[-0.6, 2.6]}
          y={[yLo, yHi]}
          xTicks={[]}
          yTicks={yTicks}
          yFormat={int}
          yLabel="Thousand dollars (axis starts at 3,000)"
          padBottom={13 * (lines - 1)}
          label={`Three bars of value in thousand dollars on a vertical axis that does not start at zero. All-equity value U ${num(o.u, 2)}. APV ${num(o.apv, 2)}, which is U plus the present value of tax shields ${num(o.pvts, 2)}. ${o.vWacc === null ? 'WACC value not shown because the WACC is not positive.' : `Value by WACC ${num(o.vWacc, 2)}.`} A dashed line marks the price 3,700.`}
          height={(w) => Math.min(400, Math.max(300, w * 0.75))}
        >
          {(c: ChartCtx) => {
            const base = yLo
            const bw = 0.62
            const x0 = (i: number) => c.sx(i - bw / 2)
            const rect = (i: number, from: number, to: number, series: 'lib-c1' | 'lib-c2' | 'lib-c3', opacity: number) => (
              <rect x={x0(i)} y={c.sy(to)} width={Math.max(1, c.sx(i + bw / 2) - x0(i))} height={Math.max(0, c.sy(from) - c.sy(to))} style={{ fill: seriesColour(series), fillOpacity: opacity, stroke: seriesColour(series) }} strokeWidth={1.25} />
            )
            return (
              <g>
                {rect(0, base, o.u, 'lib-c1', 0.85)}
                {rect(1, base, o.u, 'lib-c2', 0.85)}
                {o.pvts > 0 ? rect(1, o.u, o.apv, 'lib-c2', 0.4) : null}
                {o.vWacc !== null ? rect(2, base, o.vWacc, 'lib-c3', 0.85) : null}
                <BarLabel cx={c.sx(0)} y={c.sy(o.u)} text={num(o.u, 1)} />
                <BarLabel cx={c.sx(1)} y={c.sy(o.apv)} text={num(o.apv, 1)} />
                {o.vWacc !== null ? <BarLabel cx={c.sx(2)} y={c.sy(o.vWacc)} text={num(o.vWacc, 1)} /> : <text x={c.sx(2)} y={c.sy((yLo + yHi) / 2)} textAnchor="middle" fontSize={12} style={{ fill: 'var(--color-ink-muted)' }}>no WACC bar</text>}
                <HRule c={c} y={3700} series="lib-ink" width={1.75} />
                {isWide(c, 420) ? (
                  <text x={c.box.r - 4} y={c.sy(3700) - 6} textAnchor="end" fontSize={12} fontWeight={600} {...halo} strokeWidth={4} style={{ fill: 'var(--color-ink)' }}>
                    price 3,700
                  </text>
                ) : null}
                <CatLabels c={c} labels={labels} />
                {yLo > 0 ? <AxisBreak c={c} /> : null}
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'all-equity value U' },
          { series: 'lib-c2', text: 'APV = U + PVTS (lighter layer: tax shields)' },
          { series: 'lib-c3', text: 'value by single WACC' },
          { series: 'lib-ink', text: 'dashed line: price 3,700' },
        ]}
      />
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="WACC" value={`${num(o.wacc * 100, 2)}%`} />
          <Stat label="Value by WACC" value={o.vWacc === null ? '—' : num(o.vWacc, 2)} />
          <Stat label="PVTS at kD" value={num(o.pvts, 2)} />
          <Stat label="APV" value={num(o.apv, 2)} emphasis />
          <Stat label="WACC minus APV" value={signed2(o.diff)} />
          <Stat label="NPV at price 3,700, WACC / APV" value={`${signed2(o.npvWacc)} / ${snum(o.npvApv, 2)}`} />
          <Stat label="Initial debt ratio D0/APV" value={Number.isFinite(o.debtRatio0) ? `${num(o.debtRatio0 * 100, 1)}%` : '—'} />
        </StatGrid>
      </div>
      <Lines>
        {notes.map((n) => (
          <p key={n}>{n}</p>
        ))}
        <p>{match === null ? 'No loan between 0 and 3,500 makes the two values agree at these rates.' : `The two values agree at an initial loan of about ${num(match, 0)}.`}</p>
      </Lines>
      <div className="mt-5 space-y-4">
        <ResetButton onClick={() => setP(LOAN_DEFAULT)} />
        <ControlGrid max={2}>
          <StrictSliderField name="Initial loan D0" label="Initial loan D0" value={p.d0} min={0} max={3500} step={100} unit="$ thousand" format={int} onChange={set('d0')} />
          <StrictSliderField name="Target debt ratio d" label="Target debt ratio d" value={p.d} min={0} max={0.6} step={0.01} inputScale={100} unit="%" format={pct1} onChange={set('d')} />
          <StrictSliderField name="Asset rate kA" label="Asset rate kA" value={p.kA} min={0.08} max={0.13} step={0.001} inputScale={100} unit="%" format={pct1} onChange={set('kA')} />
          <StrictSliderField name="Cost of debt kD" label="Cost of debt kD" value={p.kD} min={0.04} max={0.09} step={0.001} inputScale={100} unit="%" format={pct1} onChange={set('kD')} />
          <StrictSliderField name="Tax rate" label="Tax rate" value={p.tau} min={0} max={0.5} step={0.01} inputScale={100} unit="%" format={pct1} onChange={set('tau')} />
        </ControlGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f10-3 ───────────────────────── */

function F103Fig() {
  const l = useMemo(() => layers(), [])
  const hatch = useHatch('lib-c4')
  const [ref, width] = useContainerWidth(560)
  const slot = Math.max(20, (width - 62 - 14) / 4.2)
  const compact = slot < 90
  const labels = compact ? ['no debt', 'loan 1,500', 'loan 2,800', 'loan 2,800 + distress'] : ['no debt', 'loan 1,500', 'loan 2,800', 'loan 2,800 with illustrative distress cost']
  const lines = catLines(labels, slot)
  const bars = [
    { shield: 0, distress: 0 },
    { shield: l.s1500, distress: 0 },
    { shield: l.s2800, distress: 0 },
    { shield: l.s2800, distress: l.distress },
  ]
  const total = (b: (typeof bars)[number]) => l.base + b.shield - b.distress
  return (
    <Fig
      id="f10-3"
      number="10.4"
      title="Debt adds a small layer of value on top of the operating value, and an illustrative distress cost can cancel most of the extra layer."
      note="Bars show the value of the plant under four financing choices. The lower layer is identical; the upper layers are the financing side effects that APV adds one term at a time. The distress cost in the last bar is an assumed number chosen to show the trade-off."
      evidence="SYNTHESIS"
    >
      <div ref={ref}>
        <ChartPlot
          x={[-0.6, 3.6]}
          y={[3600, 4200]}
          xTicks={[]}
          yTicks={[3600, 3700, 3800, 3900, 4000, 4100, 4200]}
          yFormat={int}
          yLabel="Thousand dollars (axis starts at 3,600)"
          padBottom={13 * (lines - 1)}
          label={`Four stacked bars of plant value in thousand dollars on an axis that starts at 3,600. No debt ${num(total(bars[0]), 1)}. Loan 1,500: operating value ${num(l.base, 1)} plus tax shield ${num(l.s1500, 1)} equals ${num(total(bars[1]), 1)}. Loan 2,800: ${num(l.base, 1)} plus ${num(l.s2800, 1)} equals ${num(total(bars[2]), 1)}. Loan 2,800 with an illustrative distress cost of 100: ${num(total(bars[3]), 1)}. A dashed line marks the price 3,700.`}
          height={(w) => Math.min(420, Math.max(320, w * 0.78))}
        >
          {(c: ChartCtx) => {
            const wide = slot >= 90
            return (
              <g>
                <defs>{hatch.defs}</defs>
                {bars.map((b, i) => {
                  const top = l.base + b.shield
                  return (
                    <g key={i}>
                      <Segment c={c} x={i} w={0.68} from={3600} to={l.base} series="lib-c1" />
                      {b.shield > 0 ? <Segment c={c} x={i} w={0.68} from={l.base} to={top} series="lib-c2" label={wide ? `shield ${num(b.shield, 1)}` : num(b.shield, 1)} /> : null}
                      {b.distress > 0 ? <Segment c={c} x={i} w={0.68} from={top - b.distress} to={top} series="lib-c4" hatchId={hatch.id} label="−100" /> : null}
                      <BarLabel cx={c.sx(i)} y={c.sy(top)} text={num(total(b), 1)} />
                    </g>
                  )
                })}
                <HRule c={c} y={3700} series="lib-ink" width={1.75} />
                <CatLabels c={c} labels={labels} />
                <AxisBreak c={c} />
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'operating value (discounted at kA)' },
          { series: 'lib-c2', text: 'PV of tax shields (discounted at kD)' },
          { series: 'lib-c4', hatch: true, text: 'illustrative distress cost (an assumption, not an estimate)' },
        ]}
      />
      <MarkList
        items={[
          'Dashed line: price 3,700. The vertical axis starts at 3,600, not at zero.',
          `Tax shield layers: loan 1,500 → ${num(l.s1500, 1)}; loan 2,800 → ${num(l.s2800, 1)}.`,
          `Last bar: distress cost 100 (illustration) is drawn hatched inside the top of the bar; the net value is ${num(total(bars[3]), 1)}.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f10-4 ───────────────────────── */

function F104Fig() {
  const r = useMemo(() => repairs(), [])
  const steps: WaterStep[] = [
    { label: "Analyst's draft", value: r.draft, total: true, series: 'lib-c1' },
    ...r.steps.map((s) => ({ label: s.label, value: s.delta, series: s.delta >= 0 ? ('lib-c2' as const) : ('lib-c4' as const) })),
    { label: 'Corrected', value: r.corrected, total: true, series: 'lib-c1' },
  ]
  return (
    <Fig
      id="f10-4"
      number="10.5"
      title="Five repairs turn the analyst's draft NPV of -1,007 into +2,218: four raise the value and one lowers it."
      note="Each floating bar is the change in NPV caused by one repair, in thousands of dollars. Start at the draft on the left; add the bars to reach the corrected NPV on the right."
    >
      <Waterfall
        steps={steps}
        y={[-1500, 3000]}
        yTicks={[-1500, -1000, -500, 0, 500, 1000, 1500, 2000, 2500, 3000]}
        yLabel="NPV (thousand dollars)"
        format={(v) => num(v, 2)}
        label={`Waterfall of NPV in thousand dollars. ${steps.map((s) => `${s.label} ${s.total ? num(s.value, 2) : snum(s.value, 2)}`).join('. ')}.`}
      />
      <KeyList
        items={[
          { series: 'lib-c1', text: 'NPV total' },
          { series: 'lib-c2', text: 'repair that raises NPV' },
          { series: 'lib-c4', text: 'repair that lowers NPV' },
        ]}
      />
      <MarkList items={['Facts: capex 10,000, life 8 years, straight-line depreciation 1,250, tax 40%, savings 2,800 in year 1, discount rate 10%, a 6,000 loan at 8% (interest 480).']} />
    </Fig>
  )
}

/* ───────────────────────── i10-2 ───────────────────────── */

function I102Fig() {
  const [m, setM] = useState<ModInput>(MOD_DEFAULT)
  const set = (k: keyof ModInput) => (v: number) => setM((s) => ({ ...s, [k]: v }))
  const flag = (k: 'sunk' | 'interest' | 'overhead' | 'inflation' | 'wc') => (v: boolean) => setM((s) => ({ ...s, [k]: v }))
  const o = useMemo(() => {
    const f = modFlows(m)
    const pb = modPayback(f.outlay, f.cf)
    return { ...f, npv: modNpv(m), irr: modIrr(f.outlay, f.cf), cum: pb.cum, payback: pb.payback, be: breakEvenSaving(m) }
  }, [m])
  const barTicks = niceTicks(-o.outlay, Math.max(...o.cf), 6)
  const cumTicks = niceTicks(Math.min(...o.cum), Math.max(...o.cum, 0), 6)
  const recovery = m.wc ? 500 : 0
  return (
    <Fig
      id="i10-2"
      number="10.6"
      kind="Interactive"
      title="Switch each flaw of the draft analysis on and off and see the NPV, IRR and payback of the modernization."
      note="Bars are the yearly after-tax cash flows from the modernization; the line shows cumulative cash. Toggling a flaw changes the cash flows by an amount that does not depend on the other toggles, so the NPV changes by the same amount whatever order you use."
    >
      <div className="space-y-2">
        <OnOff label="sunk study 300 charged" value={m.sunk} onChange={flag('sunk')} />
        <OnOff label="interest 480 deducted" value={m.interest} onChange={flag('interest')} />
        <OnOff label="overhead 250 deducted" value={m.overhead} onChange={flag('overhead')} />
        <OnOff label="savings grow with inflation" value={m.inflation} onChange={flag('inflation')} />
        <OnOff label="working capital 500 included" value={m.wc} onChange={flag('wc')} />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <ActionButton onClick={() => setM(MOD_DRAFT)}>Analyst's draft</ActionButton>
        <ActionButton onClick={() => setM(MOD_DEFAULT)}>Corrected</ActionButton>
        <ResetButton onClick={() => setM(MOD_DEFAULT)} />
      </div>
      <div className="mt-4">
        <PanelGrid>
          <Panel title="After-tax cash flow by year">
            <ChartPlot
              x={[-0.6, 8.6]}
              y={[barTicks[0], barTicks[barTicks.length - 1]]}
              xTicks={[0, 1, 2, 3, 4, 5, 6, 7, 8]}
              yTicks={barTicks}
              yFormat={int}
              xLabel="Year (0 = outlay)"
              label={`Bars of after-tax cash flow in thousand dollars. Date 0 outlay minus ${int(o.outlay)}. Years 1 to 8: ${o.cf.map((v) => int(v)).join(', ')}${recovery ? ', including a working-capital recovery of 500 in year 8' : ''}.`}
              height={(w) => Math.min(320, Math.max(250, w * 0.8))}
            >
              {(c: ChartCtx) => (
                <g>
                  <HRule c={c} y={0} series="lib-ink" dashed={false} width={1.5} />
                  <Segment c={c} x={0} w={0.64} from={0} to={-o.outlay} series="lib-c4" />
                  {o.cf.map((v, i) => (
                    <g key={i}>
                      <Segment c={c} x={i + 1} w={0.64} from={0} to={i === 7 ? v - recovery : v} series="lib-c1" />
                      {i === 7 && recovery > 0 ? <Segment c={c} x={i + 1} w={0.64} from={v - recovery} to={v} series="lib-c3" /> : null}
                    </g>
                  ))}
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Cumulative cash flow (undiscounted)">
            <ChartPlot
              x={[0, 8]}
              y={[cumTicks[0], cumTicks[cumTicks.length - 1]]}
              xTicks={[0, 1, 2, 3, 4, 5, 6, 7, 8]}
              yTicks={cumTicks}
              yFormat={int}
              xLabel="Year"
              label={`Cumulative cash flow in thousand dollars from minus ${int(o.outlay)} at date 0 to ${int(o.cum[8])} in year 8. ${o.payback === null ? 'It never turns non-negative within 8 years.' : `It turns non-negative at ${num(o.payback, 2)} years.`}`}
              height={(w) => Math.min(320, Math.max(250, w * 0.8))}
            >
              {(c: ChartCtx) => (
                <g>
                  <HRule c={c} y={0} series="lib-ink" dashed={false} width={1.5} />
                  <Trace pts={o.cum.map((v, t) => [t, v])} c={c} series="lib-c2" width={2.5} />
                  {o.cum.map((v, t) => (
                    <ChartMarker key={t} c={c} at={[t, v]} series="lib-c2" size={3} />
                  ))}
                  {o.payback !== null ? (
                    <g>
                      <Seg c={c} a={[o.payback, 0]} b={[o.payback, cumTicks[0]]} series="muted" dotted width={1.25} />
                      <ChartMarker c={c} at={[o.payback, 0]} series="lib-c3" shape="ring" size={6} />
                    </g>
                  ) : null}
                </g>
              )}
            </ChartPlot>
          </Panel>
        </PanelGrid>
        <KeyList
          items={[
            { series: 'lib-c4', text: 'outlay at date 0' },
            { series: 'lib-c1', text: 'yearly after-tax cash flow' },
            { series: 'lib-c3', text: 'working capital recovered in year 8 (500)' },
            { series: 'lib-c2', text: 'cumulative cash flow; ring = payback point' },
          ]}
        />
      </div>
      <div className="mt-4">
        <StatGrid cols={4}>
          <Stat label="NPV" value={snum(o.npv, 2)} emphasis />
          <Stat label="IRR" value={o.irr === null ? 'no IRR between −50% and 200%' : `${num(o.irr * 100, 2)}%`} />
          <Stat label="Payback" value={o.payback === null ? 'payback: not within 8 years' : `${num(o.payback, 2)} years`} />
          <Stat label="Break-even year-1 saving" value={o.be === null ? 'no break-even in range' : num(o.be, 1)} />
        </StatGrid>
      </div>
      <div className="mt-5">
        <ControlGrid max={3}>
          <StrictSliderField name="Year-1 saving S1" label="Year-1 saving S1" value={m.s1} min={1500} max={4000} step={50} unit="$ thousand" format={int} onChange={set('s1')} />
          <StrictSliderField name="Inflation g" label="Inflation g" value={m.g} min={0} max={0.06} step={0.005} inputScale={100} unit="%" format={pct1} onChange={set('g')} />
          <StrictSliderField name="Discount rate r" label="Discount rate r" value={m.r} min={0.06} max={0.16} step={0.005} inputScale={100} unit="%" format={pct1} onChange={set('r')} />
        </ControlGrid>
      </div>
      <Lines>{!m.inflation ? <p>Savings are flat in nominal terms: the inflation rate g is not used.</p> : null}</Lines>
    </Fig>
  )
}

export function Ch10Visual({ id }: { id: string }) {
  switch (id) {
    case 'f10-1':
      return <F101Fig />
    case 'f10-2':
      return <F102Fig />
    case 'i10-1':
      return <I101Fig />
    case 'f10-3':
      return <F103Fig />
    case 'f10-4':
      return <F104Fig />
    case 'i10-2':
      return <I102Fig />
    default:
      return null
  }
}
