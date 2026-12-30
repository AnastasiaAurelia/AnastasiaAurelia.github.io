import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks, useContainerWidth } from '@/components/long-form/chart-kit'
import { ChartPlot, seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { areaUnder } from '../uc11/chart'
import { CatLabels, MarkList, Segment, catLines, isWide, useHatch } from './draw'
import { Area, ChartMarker, Fig, HRule, KeyList, Lbl, Lines, OnOff, Trace, VRule, num, snum } from './shared'
import {
  SEQUEL_LOWER,
  TV_DEFAULT,
  ZIZ_CFS,
  ZIZ_COMPONENTS,
  ZIZ_DEFAULT,
  highlightRates,
  npvCurve,
  componentSum,
  sequelCall,
  sequelCurve,
  terminalGrowth,
  tvCurve,
  tvGMax,
  tvTooClose,
  zizNpv,
  zizanic,
  type Decision,
  type TvInput,
  type TvStatus,
  type ZizInput,
} from './math-ch13'

const ink = 'var(--color-ink)'
const range = (a: number, b: number, step: number): number[] => {
  const out: number[] = []
  for (let v = a; v <= b + 1e-9; v += step) out.push(Number(v.toFixed(10)))
  return out
}

/* ───────────────────────── f13-1: the valuation toolkit ───────────────────────── */

interface Stage {
  n: number
  series: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'
  col: number
  row: 0 | 1
  lines: string[]
  /** Plain-text version for the stacked layout. */
  text: string
  feeds: string
}

const STAGES: Stage[] = [
  { n: 1, series: 'lib-c1', col: 0, row: 0, lines: ['Forecast', 'sales, margins,', 'CAPX, NWC'], text: 'Forecast: sales, margins, CAPX, NWC', feeds: 'stage 2' },
  { n: 2, series: 'lib-c1', col: 1, row: 0, lines: ['Free cash flow', 'EBIT(1−t) + Dep', '− CAPX − ΔNWC', '(no financing)'], text: 'Free cash flow: EBIT(1−t) + Dep − CAPX − ΔNWC (no financing)', feeds: 'stage 3' },
  { n: 3, series: 'lib-c1', col: 2, row: 0, lines: ['Discount rate', 'asset beta from', 'comparables:', 'kA = rf + bA×MRP'], text: 'Discount rate: asset beta from comparables, kA = rf + bA × MRP', feeds: 'stage 4' },
  { n: 4, series: 'lib-c2', col: 3, row: 0, lines: ['Financing', 'WACC (adjust', 'rate) or APV', '(add PV of tax', 'shield)'], text: 'Financing: WACC (adjust the rate) or APV (add the PV of the tax shield)', feeds: 'stage 5' },
  { n: 5, series: 'lib-c2', col: 4, row: 0, lines: ['Value of', 'operations'], text: 'Value of operations', feeds: 'stage 8' },
  { n: 6, series: 'lib-c3', col: 2, row: 1, lines: ['Real options', 'call with S, X,', 'T, σ, r'], text: 'Real options: call with S, X, T, σ, r', feeds: 'stage 8' },
  { n: 7, series: 'lib-c3', col: 3, row: 1, lines: ['Terminal value', 'and multiples', '(1+g)EBIT(1−t)', '− g·NA over k−g;', 'EV/EBITDA, P/E'], text: 'Terminal value and multiples: (1+g)EBIT(1−t) − g·NA over (k − g); EV/EBITDA, P/E', feeds: 'stage 5, and back and forth with stage 2 (dashed)' },
  { n: 8, series: 'lib-c4', col: 4, row: 1, lines: ['Decision', 'NPV or APV plus', 'option value,', 'with sensitivity'], text: 'Decision: NPV or APV plus option value, with sensitivity', feeds: 'nothing: this is the end of the chain' },
]

const BW = 112
const BH = 120
const colX = (c: number): number => c * (BW + 20)
const rowY = (r: number): number => (r === 0 ? 0 : 210)

type P2 = [number, number]

/** Polyline with a filled head at the end (and at the start when `both`). */
function Ar({ pts, dashed, both, series }: { pts: P2[]; dashed?: boolean; both?: boolean; series?: ChartColour }) {
  const colour = series ? seriesColour(series) : 'var(--color-ink-muted)'
  const head = (tip: P2, from: P2) => {
    const a = Math.atan2(tip[1] - from[1], tip[0] - from[0])
    const l = 8
    const w = 4
    const bx = tip[0] - l * Math.cos(a)
    const by = tip[1] - l * Math.sin(a)
    const px = -Math.sin(a) * w
    const py = Math.cos(a) * w
    return <polygon points={`${tip[0]},${tip[1]} ${bx + px},${by + py} ${bx - px},${by - py}`} style={{ fill: colour }} />
  }
  const n = pts.length
  return (
    <g>
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" style={{ stroke: colour }} strokeWidth={1.75} strokeDasharray={dashed ? '6 4' : undefined} />
      {head(pts[n - 1], pts[n - 2])}
      {both ? head(pts[0], pts[1]) : null}
    </g>
  )
}

function ToolkitSvg() {
  return (
    <svg viewBox="0 0 640 385" role="img" aria-label="Flow diagram of the valuation toolkit. Forecast feeds free cash flow, which feeds the discount rate, then the financing treatment (WACC or APV), then the value of operations, then the decision. Real options feed the decision. Terminal value and multiples feed the value of operations and are cross-checked back and forth with the free cash flow." className="lib-viz mx-auto block h-auto w-full select-none" style={{ maxWidth: 640 }}>
      {STAGES.map((s) => {
        const x = colX(s.col)
        const y = rowY(s.row)
        const lh = 15
        const y0 = y + BH / 2 - ((s.lines.length - 1) * lh) / 2 + 4
        return (
          <g key={s.n}>
            <rect x={x} y={y} width={BW} height={BH} rx={4} style={{ fill: seriesColour(s.series), fillOpacity: 0.18, stroke: seriesColour(s.series) }} strokeWidth={1.5} />
            <text textAnchor="middle" fontSize={12.5} style={{ fill: ink }}>
              {s.lines.map((ln, i) => (
                <tspan key={i} x={x + BW / 2} y={y0 + i * lh} fontWeight={i === 0 ? 700 : 400}>
                  {ln}
                </tspan>
              ))}
            </text>
          </g>
        )
      })}
      {/* solid chain */}
      <Ar pts={[[112, 60], [132, 60]]} />
      <Ar pts={[[244, 60], [264, 60]]} />
      <Ar pts={[[376, 60], [396, 60]]} />
      <Ar pts={[[508, 60], [528, 60]]} />
      <Ar pts={[[600, 120], [600, 210]]} />
      <Ar pts={[[320, 330], [320, 362], [584, 362], [584, 330]]} />
      <Ar pts={[[500, 210], [500, 182], [548, 182], [548, 120]]} />
      {/* dashed cross-check */}
      <Ar dashed both series="lib-c3" pts={[[410, 210], [410, 170], [232, 170], [232, 120]]} />
      <text x={321} y={163} textAnchor="middle" fontSize={12.5} fontWeight={600} style={{ fill: ink }}>
        go back and forth
      </text>
      {/* tags */}
      <text fontSize={12.5} style={{ fill: 'var(--color-ink-muted)' }}>
        {['ignore sunk', 'costs, count', 'opportunity', 'costs'].map((ln, i) => (
          <tspan key={i} x={132} y={140 + i * 15}>
            {ln}
          </tspan>
        ))}
      </text>
      <text fontSize={12.5} style={{ fill: 'var(--color-ink-muted)' }}>
        {['count financing', 'once'].map((ln, i) => (
          <tspan key={i} x={396} y={140 + i * 15}>
            {ln}
          </tspan>
        ))}
      </text>
    </svg>
  )
}

function ToolkitList() {
  return (
    <ol className="space-y-2 text-sm leading-snug text-ink" aria-label="The eight stages of a valuation">
      {STAGES.map((s) => (
        <li key={s.n} className="rounded-sm border px-3 py-2" style={{ borderColor: seriesColour(s.series), background: `color-mix(in oklab, ${seriesColour(s.series)} 14%, transparent)` }}>
          <p>
            <strong>{s.n}. </strong>
            {s.text}
          </p>
          {s.n === 2 ? <p className="mt-1 text-ink-muted">Tag: ignore sunk costs, count opportunity costs.</p> : null}
          {s.n === 4 ? <p className="mt-1 text-ink-muted">Tag: count financing once.</p> : null}
          <p className="mt-1 text-ink-muted">Feeds: {s.feeds}.</p>
        </li>
      ))}
    </ol>
  )
}

function F131Fig() {
  const [ref, width] = useContainerWidth(560)
  return (
    <Fig
      id="f13-1"
      number="13.1"
      title="The valuation toolkit as one chain, from forecasts to a decision, with multiples as a cross-check."
      note="Boxes are stages of one valuation; solid arrows show how the output of one stage is the input of the next. The dashed arrow shows the course's advice to compare DCF with multiples and iterate."
      evidence="SYNTHESIS"
    >
      <div ref={ref} className="min-w-0">
        {width >= 580 ? <ToolkitSvg /> : <ToolkitList />}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f13-2: Zizanic free cash flows ───────────────────────── */

const CATS = ['Today (2002)', '2003', '2004', '2005']
const COMP_STYLE: Record<string, { series: ChartColour; opacity?: number; hatch?: boolean }> = {
  ebit: { series: 'lib-c1' },
  dep: { series: 'lib-c2' },
  capx: { series: 'lib-c4' },
  costume: { series: 'lib-c3', hatch: true },
  nwc: { series: 'muted' },
  salvage: { series: 'lib-c2', opacity: 0.45 },
}

function F132Fig() {
  const hatch = useHatch('lib-c3')
  const [ref, width] = useContainerWidth(560)
  const slot = Math.max(10, (width - 62 - 14) / 4.2)
  const lines = catLines(CATS, slot)
  const barW = 0.6
  const yTicks = range(-50, 40, 10)
  return (
    <Fig
      id="f13-2"
      number="13.3"
      title="The Zizanic free cash flows, year by year, broken into the pieces the exam requires."
      note="Each bar splits that year's free cash flow (diamond) into its components, in millions of dollars. Interest is absent on purpose: financing is handled in the discount rate or the APV tax-shield term. The negative after-tax EBIT in 2004 and 2005 is a tax refund, since the studio's other divisions have taxable profits."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <div ref={ref} className="min-w-0">
        <ChartPlot
          x={[-0.6, 3.6]}
          y={[-55, 40]}
          xTicks={[]}
          yTicks={yTicks}
          yLabel="Millions of dollars"
          padBottom={13 * (lines - 1)}
          height={(w) => Math.min(430, Math.max(330, w * 0.8))}
          label={`Stacked and signed bar chart of the Zizanic free cash flows in millions of dollars. ${CATS.map((c, i) => `${c}: net ${snum(ZIZ_CFS[i], 2)}`).join('; ')}. Components are listed below the chart.`}
        >
          {(c: ChartCtx) => {
            const pxW = Math.abs(c.sx(barW) - c.sx(0))
            const labelled = pxW >= 40
            return (
              <g>
                {hatch.defs}
                {CATS.map((_, i) => {
                  let up = 0
                  let down = 0
                  return (
                    <g key={i}>
                      {ZIZ_COMPONENTS.map((comp) => {
                        const v = comp.values[i]
                        if (v === 0) return null
                        const from = v > 0 ? up : down
                        const to = from + v
                        if (v > 0) up = to
                        else down = to
                        const st = COMP_STYLE[comp.key]
                        return <Segment key={comp.key} c={c} x={i} w={barW} from={from} to={to} series={st.series} opacity={st.opacity} hatchId={st.hatch ? hatch.id : undefined} label={labelled ? num(v, 2) : undefined} />
                      })}
                    </g>
                  )
                })}
                <HRule c={c} y={0} series="lib-ink" dashed={false} width={1.5} />
                <CatLabels c={c} labels={CATS} />
                {CATS.map((_, i) => (
                  <g key={`d${i}`}>
                    <ChartMarker c={c} at={[i, componentSum(i)]} shape="diamond" series="lib-ink" size={6} />
                    {slot >= 95 ? (
                      <Lbl c={c} at={[i, componentSum(i)]} dx={pxW / 2 + 8} dy={4} size={12} bold>
                        {snum(componentSum(i), 2)}
                      </Lbl>
                    ) : null}
                  </g>
                ))}
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <KeyList
        items={[
          ...ZIZ_COMPONENTS.map((comp) => ({ series: COMP_STYLE[comp.key].series, opacity: COMP_STYLE[comp.key].opacity, hatch: COMP_STYLE[comp.key].hatch, text: comp.label })),
          { series: 'lib-ink', text: '◆ Net free cash flow of the year' },
        ]}
      />
      <MarkList items={CATS.map((cat, i) => `${cat}: net free cash flow ${snum(componentSum(i), 2)}`)} />
    </Fig>
  )
}

/* ───────────────────────── f13-3: NPV profile ───────────────────────── */

function F133Fig() {
  const curve = useMemo(() => npvCurve(), [])
  const marks = useMemo(() => highlightRates().map((m) => ({ ...m, npv: zizNpv(m.rate / 100) })), [])
  const irr = marks[2].rate
  const pos = [...curve.filter((p) => p[1] >= 0), [irr, 0] as [number, number]]
  const neg = [[irr, 0] as [number, number], ...curve.filter((p) => p[1] < 0)]
  const kindSeries = (k: string): ChartColour => (k === 'pos' ? 'lib-c3' : k === 'irr' ? 'lib-ink' : 'lib-c4')
  return (
    <Fig
      id="f13-3"
      number="13.4"
      title="The Zizanic NPV falls with the discount rate and crosses zero at an IRR of 9.96%, below every rate the exam's comparables suggest."
      note="The horizontal axis is the discount rate and the vertical axis the net present value of the cash flows (−50.1, 34.74, 12.34, 11.04) in millions of dollars. The curve is fixed; the marked points show the rate implied by different comparables. The project is worth taking only to the left of the IRR."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <ChartPlot
        x={[0, 20]}
        y={[-7, 9]}
        xTicks={(w) => (w < 420 ? [0, 5, 10, 15, 20] : range(0, 20, 2.5))}
        yTicks={range(-7, 9, 1)}
        xFormat={(v) => `${v}`}
        xLabel="Discount rate (%)"
        yLabel="NPV (millions of dollars)"
        height={(w) => Math.min(440, Math.max(320, w * 0.78))}
        label={`Net present value of the Zizanic cash flows against the discount rate from 0 to 20 percent. The value falls from ${num(curve[0][1], 2)} at 0 percent to ${num(curve[80][1], 2)} at 20 percent and crosses zero at the IRR of ${num(irr, 2)} percent. Marked rates: ${marks.map((m) => `${num(m.rate, 2)} percent, ${snum(m.npv, 2)}`).join('; ')}.`}
      >
        {(c: ChartCtx) => (
          <g>
            <Area pts={areaUnder(pos, 0)} c={c} series="lib-c3" opacity={0.22} />
            <Area pts={areaUnder(neg, 0)} c={c} series="lib-c4" opacity={0.22} />
            <HRule c={c} y={0} series="muted" dashed={false} width={1.5} />
            {marks.map((m, i) => (
              <VRule key={`v${i}`} c={c} x={m.rate} y0={-7} y1={m.npv} series="muted" dotted dashed={false} />
            ))}
            <Trace pts={curve} c={c} series="lib-c1" width={3} />
            {marks.map((m, i) => (
              <g key={i}>
                <ChartMarker c={c} at={[m.rate, m.npv]} shape="circle" series={kindSeries(m.kind)} size={5.5} />
                {m.kind === 'pos' ? (
                  <Lbl c={c} at={[m.rate, m.npv]} dx={9} dy={-8} bold>
                    {String(i + 1)}
                  </Lbl>
                ) : m.kind === 'irr' ? (
                  <Lbl c={c} at={[m.rate, m.npv]} dx={0} dy={-12} anchor="middle" bold>
                    {String(i + 1)}
                  </Lbl>
                ) : (
                  <Lbl c={c} at={[m.rate, m.npv]} dx={i === 3 ? -9 : 9} dy={i === 3 ? 18 : 18} anchor={i === 3 ? 'end' : 'start'} bold>
                    {String(i + 1)}
                  </Lbl>
                )}
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'NPV curve' },
          { series: 'lib-c3', opacity: 0.35, text: 'NPV above zero: take the project' },
          { series: 'lib-c4', opacity: 0.35, text: 'NPV below zero: reject' },
        ]}
      />
      <MarkList items={marks.map((m, i) => `${i + 1}. ${num(m.rate, 2)}%: NPV ${snum(m.npv, 2)}. ${m.kind === 'irr' ? 'IRR 9.96%' : m.label}`)} />
    </Fig>
  )
}

/* ───────────────────────── f13-4: sequel option ───────────────────────── */

function F134Fig() {
  const curve = useMemo(() => sequelCurve(), [])
  const marks: { s: number; big?: boolean }[] = [{ s: 30 }, { s: 50, big: true }, { s: 70 }]
  const full = [
    `σ 30%: ${num(sequelCall(0.3), 3)}`,
    `σ 50%: ${num(sequelCall(0.5), 3)} (the answer key prints 0.69)`,
    `σ 70%: ${num(sequelCall(0.7), 3)}`,
  ]
  return (
    <Fig
      id="f13-4"
      number="13.5"
      title="The sequel option is worth about 0.68 million at 50% volatility and always more than its lower bound."
      note="The horizontal axis is the annual volatility of the sequel's value; the vertical axis the Black-Scholes value of the right to buy it for 2 million within three years. The current value 1.95, the strike 2, the maturity 3 years and the 2% rate are fixed."
    >
      <ChartPlot
        x={[0, 100]}
        y={[0, 1.4]}
        xTicks={(w) => (w < 420 ? [0, 20, 40, 60, 80, 100] : range(0, 100, 10))}
        yTicks={range(0, 1.4, 0.2)}
        xLabel="Annual volatility σ (%)"
        yLabel="Call value (millions of dollars)"
        height={(w) => Math.min(420, Math.max(300, w * 0.72))}
        label={`Black-Scholes value of the sequel call against volatility from 1 to 100 percent. It rises from ${num(curve[0][1], 3)} at 1 percent to ${num(curve[99][1], 3)} at 100 percent, always above the lower bound ${num(SEQUEL_LOWER, 3)}. At 50 percent it is ${num(sequelCall(0.5), 3)}.`}
      >
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={SEQUEL_LOWER} series="lib-c4" dashed width={1.75} />
            <Lbl c={c} at={[100, SEQUEL_LOWER]} anchor="end" dy={-8} series="lib-c4" bold>
              {isWide(c, 400) ? 'lower bound S − PV(X) = 0.065' : 'bound 0.065'}
            </Lbl>
            <Trace pts={curve} c={c} series="lib-c1" width={3} />
            {marks.map((m) => {
              const v = sequelCall(m.s / 100)
              return (
                <g key={m.s}>
                  <ChartMarker c={c} at={[m.s, v]} shape="circle" series="lib-c2" size={m.big ? 7 : 5} />
                  <Lbl c={c} at={[m.s, v]} dx={9} dy={20} bold={m.big}>
                    {num(v, 3)}
                  </Lbl>
                </g>
              )
            })}
          </g>
        )}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'Call value C(σ)' },
          { series: 'lib-c4', text: 'Lower bound S − PV(X) = 1.95 − 1.8846 = 0.0654 (dashed)' },
          { series: 'lib-c2', text: 'Marked volatilities' },
        ]}
      />
      <MarkList items={full} />
    </Fig>
  )
}

/* ───────────────────────── i13-1: Rock's decision ───────────────────────── */

const pct2 = (x: number): string => `${num(x * 100, 2)}%`
const DEC_TEXT: Record<Decision, string> = { accept: 'accept', reject: 'reject', indifferent: 'indifferent' }

function DecisionBars({ rows }: { rows: { name: string; dcf: number; option: number }[] }) {
  const bars = rows.flatMap((r) => [
    { label: `${r.name}: DCF value`, dcf: r.dcf, option: 0 },
    { label: `${r.name}: plus option`, dcf: r.dcf, option: r.option },
  ])
  const peak = Math.max(...bars.map((b) => Math.max(Math.abs(b.dcf), Math.abs(b.dcf + b.option))))
  const T = Math.max(3, Math.ceil(peak * 1.1))
  const ticks = niceTicks(-T, T, 6)
  const n = bars.length
  const tone = (v: number): ChartColour => (v < 0 ? 'lib-c4' : 'lib-c3')
  return (
    <ChartPlot
      x={[-T, T]}
      y={[-0.6, n - 0.4]}
      xTicks={ticks.filter((t) => Math.abs(t) <= T)}
      yTicks={[]}
      xLabel="Value (millions of dollars)"
      height={() => n * 40 + 50}
      label={`Horizontal bars of the six values on a common axis from minus ${T} to plus ${T} million dollars: ${bars.map((b) => `${b.label} ${snum(b.dcf + b.option, 2)}`).join('; ')}.`}
    >
      {(c: ChartCtx) => (
        <g>
          {bars.map((b, i) => {
            const y = c.sy(n - 1 - i)
            const total = b.dcf + b.option
            const rect = (a: number, z: number, series: ChartColour, op: number) => (
              <rect x={Math.min(c.sx(a), c.sx(z))} y={y - 7} width={Math.abs(c.sx(z) - c.sx(a))} height={14} style={{ fill: seriesColour(series), fillOpacity: op, stroke: seriesColour(series) }} strokeWidth={1} />
            )
            const end = c.sx(total)
            const inside = total >= 0 ? c.box.r - end < 46 : end - c.box.l < 46
            const anchor = total >= 0 ? (inside ? 'end' : 'start') : inside ? 'start' : 'end'
            const tx = total >= 0 ? (inside ? end - 4 : end + 5) : inside ? end + 4 : end - 5
            return (
              <g key={i}>
                {rect(0, b.dcf, tone(b.dcf), 0.85)}
                {b.option > 0 ? rect(b.dcf, total, tone(total), 0.35) : null}
                <text x={c.box.l + 4} y={y - 10} fontSize={11} style={{ fill: ink }}>
                  {b.label}
                </text>
                <text x={tx} y={y + 4} textAnchor={anchor} fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3} style={{ fill: ink }}>
                  {snum(total, 2)}
                </text>
                <title>{`${b.label} ${snum(total, 2)}`}</title>
              </g>
            )
          })}
          <VRule c={c} x={0} series="lib-ink" dashed={false} width={1.5} />
        </g>
      )}
    </ChartPlot>
  )
}

function I131Fig() {
  const [p, setP] = useState<ZizInput>(ZIZ_DEFAULT)
  const set = <K extends keyof ZizInput>(k: K) => (v: ZizInput[K]) => setP((s) => ({ ...s, [k]: v }))
  const z = useMemo(() => zizanic(p), [p])
  const rows = [
    { name: 'All-equity NPV', dcf: z.npvA, total: z.totals[0], dec: z.decisions[0] },
    { name: 'WACC NPV', dcf: z.npvW, total: z.totals[1], dec: z.decisions[1] },
    { name: 'APV', dcf: z.apv, total: z.totals[2], dec: z.decisions[2] },
  ]
  return (
    <Fig
      id="i13-1"
      number="13.6"
      kind="Interactive"
      title="Rock's decision: change the assumptions and watch NPV, APV and the sequel option move."
      note="Each row values the same Zizanic cash flows under a different financing assumption; the last column adds the value of the right to buy the sequel script. Cash flows, tax rate and sequel terms are fixed; the sliders change the discount rates, the debt policy and the volatility."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <div className="@container">
        <div className="grid gap-6 @min-[48rem]:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
          <div className="min-w-0 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <OnOff label="Tax the salvage" value={p.taxSalvage} onChange={set('taxSalvage')} />
              <ResetButton onClick={() => setP(ZIZ_DEFAULT)} />
            </div>
            <ControlGrid max={1}>
              <StrictSliderField name="Asset beta" label="Asset beta" value={p.beta} min={0.4} max={1.6} step={0.01} format={(v) => num(v, 2)} onChange={set('beta')} />
              <StrictSliderField name="Market risk premium" label="Market risk premium" value={p.mrp} min={0.05} max={0.09} step={0.0025} inputScale={100} unit="%" format={pct2} onChange={set('mrp')} />
              <StrictSliderField name="Risk-free rate" label="Risk-free rate" value={p.rf} min={0.01} max={0.045} step={0.0025} inputScale={100} unit="%" format={pct2} onChange={set('rf')} />
              <StrictSliderField name="Cost of debt kD" label="Cost of debt kD" value={p.kD} min={0.04} max={0.08} step={0.001} inputScale={100} unit="%" format={pct2} onChange={set('kD')} />
              <StrictSliderField name="Debt share w" label="Debt share w of the project's value" value={p.w} min={0} max={0.4} step={0.001} inputScale={100} unit="%" format={pct2} onChange={set('w')} />
              <StrictSliderField name="Volatility σ" label="Volatility σ" value={p.sigma} min={0.2} max={0.8} step={0.01} inputScale={100} unit="%" format={(v) => `${num(v * 100, 0)}%`} onChange={set('sigma')} />
            </ControlGrid>
          </div>
          <div className="min-w-0">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm tabular-nums" aria-label="Zizanic value under three financing assumptions, with and without the sequel option">
                <thead>
                  <tr className="border-b border-line-strong text-left">
                    <th className="py-1 pr-3 font-medium">Method</th>
                    <th className="py-1 pr-3 text-right font-medium">DCF value</th>
                    <th className="py-1 pr-3 text-right font-medium">plus sequel option</th>
                    <th className="py-1 font-medium">decision</th>
                  </tr>
                </thead>
                <tbody aria-live="polite">
                  {rows.map((r) => (
                    <tr key={r.name} className="border-b border-line">
                      <th scope="row" className="py-1 pr-3 text-left font-normal">
                        {r.name}
                      </th>
                      <td className="py-1 pr-3 text-right">{snum(r.dcf, 2)}</td>
                      <td className="py-1 pr-3 text-right">{snum(r.total, 2)}</td>
                      <td className="py-1 font-medium">{DEC_TEXT[r.dec]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-1 text-sm text-ink-muted">The decision is read from the value with the sequel option.</p>
            <div className="mt-3">
              <DecisionBars rows={rows.map((r) => ({ name: r.name, dcf: r.dcf, option: z.option }))} />
              <KeyList
                items={[
                  { series: 'lib-c3', text: 'positive value' },
                  { series: 'lib-c4', text: 'negative value' },
                  { series: 'lib-ink', opacity: 0.3, text: 'lighter part of a bar = sequel option' },
                ]}
              />
            </div>
            <Lines>
              <p>
                NPV at 0% = {snum(z.npvZero, 2)}; IRR of the current cash flows = {z.irr === null ? 'IRR not defined' : pct2(z.irr)}.
              </p>
              {z.noExtraDebt ? <p>no extra debt: APV = NPV</p> : null}
            </Lines>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="rA" value={pct2(z.rA)} />
          <Stat label="kE" value={pct2(z.kE)} />
          <Stat label="WACC" value={pct2(z.wacc)} />
          <Stat label="NPV all-equity" value={snum(z.npvA, 2)} />
          <Stat label="NPV at WACC" value={snum(z.npvW, 2)} />
          <Stat label="New debt" value={num(z.newDebt, 2)} />
          <Stat label="PV of tax shield" value={num(z.pvTs, 2)} />
          <Stat label="APV" value={snum(z.apv, 2)} emphasis />
          <Stat label="Sequel option" value={num(z.option, 2)} emphasis />
          <Stat label="All-equity plus option" value={snum(z.totals[0], 2)} />
          <Stat label="WACC plus option" value={snum(z.totals[1], 2)} />
          <Stat label="APV plus option" value={snum(z.totals[2], 2)} />
          <Stat label="IRR" value={z.irr === null ? 'IRR not defined' : pct2(z.irr)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i13-2: terminal value and growth ───────────────────────── */

const STATUS_TEXT: Record<TvStatus, (nStar: number, na: number) => string> = {
  adds: (nStar, na) => `Growth adds value: net assets ${num(na, 0)} are below N* = ${num(nStar, 1)}.`,
  destroys: () => 'EVA below zero: growth destroys value',
  timing: () => 'EVA below zero but growth still adds value under the formula (timing effect)',
  neutral: () => 'growth has no effect on value',
}

function I132Fig() {
  const [p, setP] = useState<TvInput>(TV_DEFAULT)
  const set = (k: keyof TvInput) => (v: number) => setP((s) => ({ ...s, [k]: v }))
  const r = useMemo(() => terminalGrowth(p), [p])
  const x = p.ebit * (1 - p.t)
  const gMax = tvGMax(p.k, p.g)
  const curve = useMemo(() => tvCurve(x, p.na, p.k, gMax), [x, p.na, p.k, gMax])
  const flat = x / p.k
  const vals = curve.map((q) => q[1]).concat(flat)
  const yHi = Math.max(...vals) * 1.1
  const yLo = Math.min(0, ...vals) * 1.1
  const yTicks = niceTicks(yLo, yHi, 6)
  const gTop = Math.floor(gMax * 100 + 1e-9)
  const tooClose = tvTooClose(p.k, p.g)
  return (
    <Fig
      id="i13-2"
      number="13.2"
      kind="Interactive"
      title="Terminal value and growth: see when a faster growth rate helps and when it hurts."
      note="The curve is the terminal value as the growth rate varies, for the chosen profit, net assets and discount rate; the dashed line is the no-growth value. The curve slopes up when net assets are below the threshold N* and down when they are above it."
    >
      <div className="flex flex-wrap items-center gap-3">
        <ResetButton onClick={() => setP(TV_DEFAULT)} />
      </div>
      <div className="mt-4">
        <ControlGrid max={3}>
          <StrictSliderField name="Discount rate k" label="Discount rate k" value={p.k} min={0.06} max={0.15} step={0.0025} inputScale={100} unit="%" format={pct2} onChange={set('k')} />
          <StrictSliderField name="Growth rate g" label="Growth rate g" value={p.g} min={0} max={0.08} step={0.001} inputScale={100} unit="%" format={(v) => `${num(v * 100, 1)}%`} onChange={set('g')} />
          <StrictSliderField name="Tax rate t" label="Tax rate t" value={p.t} min={0} max={0.5} step={0.01} inputScale={100} unit="%" format={(v) => `${num(v * 100, 0)}%`} onChange={set('t')} />
          <StrictSliderField name="EBIT" label="EBIT in the last forecast year" value={p.ebit} min={20} max={200} step={1} format={(v) => num(v, 0)} onChange={set('ebit')} />
          <StrictSliderField name="Net assets" label="Net assets" value={p.na} min={100} max={1200} step={10} format={(v) => num(v, 0)} onChange={set('na')} />
          <StrictSliderField name="Horizon T" label="Horizon T" value={p.horizon} min={1} max={10} step={1} unit="years" format={(v) => num(v, 0)} onChange={set('horizon')} />
        </ControlGrid>
      </div>
      <div className="mt-5">
        <ChartPlot
          x={[0, gMax * 100]}
          y={[yTicks[0], yTicks[yTicks.length - 1]]}
          xTicks={(w) => range(0, gTop, w < 420 && gTop > 4 ? 2 : 1)}
          yTicks={yTicks}
          xFormat={(v) => `${v}`}
          xLabel="Growth rate g (%)"
          yLabel="Terminal value"
          height={(w) => Math.min(400, Math.max(290, w * 0.68))}
          label={`Terminal value against the growth rate from 0 to ${num(gMax * 100, 1)} percent for discount rate ${num(p.k * 100, 2)} percent. The no-growth value is ${num(flat, 2)}.${r.ok ? ` At g ${num(p.g * 100, 1)} percent the terminal value is ${num(r.tv, 2)}.` : ' The chosen growth rate is too close to the discount rate: value not shown.'}`}
        >
          {(c: ChartCtx) => (
            <g>
              {yTicks[0] < 0 ? <HRule c={c} y={0} series="lib-ink" dashed={false} width={1.25} /> : null}
              <HRule c={c} y={flat} series="lib-c3" dashed width={1.75} />
              <Lbl c={c} at={[gMax * 100, flat]} anchor="end" dy={-7} series="lib-c3" bold>
                {isWide(c, 380) ? `no growth TV(0) = ${num(flat, 2)}` : `TV(0) = ${num(flat, 0)}`}
              </Lbl>
              <Trace pts={curve} c={c} series="lib-c1" width={3} />
              {r.ok ? (
                <g>
                  <VRule c={c} x={p.g * 100} y0={yTicks[0]} y1={r.tv} series="muted" dotted dashed={false} />
                  <ChartMarker c={c} at={[p.g * 100, r.tv]} shape="circle" series="lib-c2" size={6.5} />
                </g>
              ) : null}
            </g>
          )}
        </ChartPlot>
        <KeyList
          items={[
            { series: 'lib-c1', text: 'TV(g) = ((1 + g) x − g NA) / (k − g)' },
            { series: 'lib-c3', text: 'flat value TV(0) = x / k (dashed)' },
            { series: 'lib-c2', text: 'chosen g' },
          ]}
        />
      </div>
      <p className="mt-3 rounded-sm border border-line-strong px-3 py-2 text-sm font-medium text-ink" role="status">
        {tooClose ? 'g is too close to k: the formula blows up; value not shown' : r.ok ? STATUS_TEXT[r.status](r.nStar, p.na) : ''}
      </p>
      <div className="mt-4">
        {r.ok ? (
          <StatGrid cols={3}>
            <Stat label="Terminal value" value={num(r.tv, 2)} emphasis />
            <Stat label="Flat value TV(0)" value={num(r.flat, 2)} />
            <Stat label="Change due to growth" value={snum(r.change, 2)} emphasis />
            <Stat label="ROA = x / NA" value={pct2(r.roa)} />
            <Stat label="EVA = x − k NA" value={snum(r.eva, 2)} />
            <Stat label="TV over EBIT" value={`${num(r.tvOverEbit, 2)}x`} />
            <Stat label="TV over net assets" value={num(r.tvOverNa, 2)} />
            <Stat label="Threshold N*" value={num(r.nStar, 1)} />
            <Stat label={`PV of TV over ${p.horizon} ${p.horizon === 1 ? 'year' : 'years'}`} value={num(r.pv, 2)} />
          </StatGrid>
        ) : (
          <StatGrid cols={3}>
            <Stat label="Terminal value" value="—" />
            <Stat label="Flat value TV(0)" value="—" />
            <Stat label="Change due to growth" value="—" />
          </StatGrid>
        )}
      </div>
    </Fig>
  )
}

export function Ch13Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f13-1':
      return <F131Fig />
    case 'i13-2':
      return <I132Fig />
    case 'f13-2':
      return <F132Fig />
    case 'f13-3':
      return <F133Fig />
    case 'f13-4':
      return <F134Fig />
    case 'i13-1':
      return <I131Fig />
    default:
      return null
  }
}
