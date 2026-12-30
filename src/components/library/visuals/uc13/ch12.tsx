import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks, useContainerWidth } from '@/components/long-form/chart-kit'
import { ChartPlot, seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { HBracket } from '../uc11/draw'
import { ActionButton, CatLabels, MarkList, Segment, catLines, isWide, wrapWords } from './draw'
import { BarLabel, Waterfall, type WaterStep } from './waterfall'
import { ChartMarker, Fig, HRule, KeyList, Lbl, Lines, RectArea, Trace, num, snum } from './shared'
import {
  ADI,
  BRIGHT_MARKS,
  SCENARIOS,
  TARN,
  TARN_DEFAULT,
  XYZ,
  XYZ_DEFAULT,
  adiPrice,
  breakEvenMargin,
  brightwater,
  scenarioValues,
  tarn,
  terminalValue,
  xyz,
  zeroCrossing,
  type TarnInput,
  type TarnScenario,
  type Verdict,
  type XyzInput,
} from './math-ch12'

const halo = { paintOrder: 'stroke', stroke: 'var(--color-paper)' } as const
const pct1 = (x: number): string => `${Number((x * 100).toFixed(1))}%`
const pct2 = (x: number): string => `${num(x * 100, 2)}%`

/* ───────────────────────── value bars shared by f12-1, i12-1 and i12-2 ───────────────────────── */

interface VBar {
  label: string
  segs: { value: number; series: ChartColour; opacity?: number }[]
  /** Printed above the bar (default: the total). */
  top?: string
  thin?: boolean
}

/** Stacked value bars (segments stack from 0, a negative segment steps down) with a dashed debt line. */
function ValueBars({ bars, y, yTicks, yLabel, label, debt, debtLabel, extra, height }: { bars: VBar[]; y: [number, number]; yTicks: number[]; yLabel: string; label: string; debt: number; debtLabel: string; extra?: (c: ChartCtx) => ReactNode; height?: (w: number) => number }) {
  const [ref, width] = useContainerWidth(560)
  const n = bars.length
  const slot = Math.max(10, (width - 62 - 14) / (n + 0.2))
  const compact = slot < 64
  const labels = compact ? bars.map((_, i) => String(i + 1)) : bars.map((b) => b.label)
  const lines = catLines(labels, slot)
  const vertical = slot < 40
  return (
    <div ref={ref} className="min-w-0">
      <ChartPlot x={[-0.6, n - 0.4]} y={y} xTicks={[]} yTicks={yTicks} yLabel={yLabel} label={label} padBottom={13 * (lines - 1)} height={height ?? ((w) => Math.min(400, Math.max(300, w * 0.75)))}>
        {(c) => (
          <g>
            {y[0] < 0 ? <HRule c={c} y={0} series="lib-ink" dashed={false} width={1.5} /> : null}
            {bars.map((b, i) => {
              let level = 0
              let hi = 0
              return (
                <g key={i}>
                  {b.segs.map((s, k) => {
                    const from = level
                    level += s.value
                    hi = Math.max(hi, level, from)
                    return <Segment key={k} c={c} x={i} w={b.thin ? 0.34 : 0.62} from={from} to={level} series={s.series} opacity={s.opacity} />
                  })}
                  <BarLabel cx={c.sx(i)} y={c.sy(Math.max(hi, level))} text={b.top ?? num(level, 2)} vertical={vertical} />
                </g>
              )
            })}
            <HRule c={c} y={debt} series="lib-c4" width={2} />
            {slot * n >= 300 ? (
              <text x={c.box.r - 4} y={c.sy(debt) + 14} textAnchor="end" fontSize={11} fontWeight={600} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                {debtLabel}
              </text>
            ) : null}
            <CatLabels c={c} labels={labels} />
            {extra?.(c)}
          </g>
        )}
      </ChartPlot>
      {compact ? (
        <ol className="mt-2 space-y-0.5 text-sm leading-snug text-ink-muted">
          {bars.map((b, i) => (
            <li key={i} className="flex gap-2">
              <span className="w-5 shrink-0 text-right tabular-nums">{i + 1}.</span>
              <span>{b.label}</span>
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  )
}

/* ───────────────────────── f12-1 ───────────────────────── */

function F121Fig() {
  const vals = useMemo(() => SCENARIOS.map((s) => scenarioValues(s)), [])
  const bars: VBar[] = SCENARIOS.map((s, i) => ({
    label: s.name,
    segs: [
      { value: vals[i].pv5, series: 'lib-c1' },
      { value: vals[i].pvtv, series: i === 0 ? 'lib-c3' : 'lib-c2' },
    ],
    top: num(vals[i].stock, 1),
  }))
  const add = vals[1].stock - vals[2].stock
  const sub = vals[3].stock - vals[4].stock
  return (
    <Fig
      id="f12-1"
      number="12.1"
      title="Five assumptions about the years after year 5 move XYZ's stock value from 18.2 to 87.0, and all of the movement is in the terminal value."
      note="Every bar starts with the same five forecast years; the coloured top segment is the present value of the terminal value. Stock value is firm value minus the debt of 30. With a 10% margin growth raises value; with a 5% margin it lowers it."
      evidence="SYNTHESIS"
    >
      <ValueBars
        bars={bars}
        y={[0, 145]}
        yTicks={[0, 20, 40, 60, 80, 100, 120, 140]}
        yLabel="Value (currency units)"
        debt={30}
        debtLabel="Debt 30"
        label={`Five stacked bars of firm value. ${SCENARIOS.map((s, i) => `${s.name}: years 1 to 5 present value ${num(vals[i].pv5, 2)} plus discounted terminal value ${num(vals[i].pvtv, 1)}, firm ${num(vals[i].firm, 1)}, stock ${num(vals[i].stock, 1)}`).join('. ')}. A dashed line marks the debt of 30. Growth adds ${num(add, 1)} with a 10 percent margin and subtracts ${num(-sub, 1)} with a 5 percent margin.`}
        extra={(c) =>
          isWide(c, 460) ? (
            <g>
              <HBracket x1={c.sx(1)} x2={c.sx(2)} y={c.sy(vals[1].firm) - 30} dir={1} series="muted" />
              <text x={(c.sx(1) + c.sx(2)) / 2} y={c.sy(vals[1].firm) - 36} textAnchor="middle" fontSize={11} fontWeight={600} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                {`growth adds ${num(add, 1)}`}
              </text>
              <HBracket x1={c.sx(3)} x2={c.sx(4)} y={c.sy(vals[4].firm) - 30} dir={1} series="muted" />
              <text x={(c.sx(3) + c.sx(4)) / 2} y={c.sy(vals[4].firm) - 36} textAnchor="middle" fontSize={11} fontWeight={600} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                {`growth subtracts ${num(-sub, 1)}`}
              </text>
            </g>
          ) : null
        }
      />
      <KeyList
        items={[
          { series: 'lib-c1', text: 'Years 1-5, PV 22.71' },
          { series: 'lib-c2', text: 'PV of terminal value (perpetuity scenarios)' },
          { series: 'lib-c3', text: 'PV of liquidation' },
          { series: 'lib-c4', text: 'Debt 30 (dashed line)' },
        ]}
      />
      <MarkList
        items={[
          'Bold number above each bar: stock value (firm value minus debt 30).',
          `Scenarios 2 and 3 (10% margin): growth adds ${num(add, 1)} (${num(vals[1].stock, 1)} − ${num(vals[2].stock, 1)}).`,
          `Scenarios 4 and 5 (5% margin): growth subtracts ${num(-sub, 1)} (${num(vals[3].stock, 1)} against ${num(vals[4].stock, 1)}).`,
          `Terminal values discounted: ${vals.map((v) => num(v.pvtv, 1)).join(', ')}. Firm values: ${vals.map((v) => num(v.firm, 1)).join(', ')}.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f12-2 ───────────────────────── */

const G_GRID = Array.from({ length: 101 }, (_, i) => i / 1000)

function F122Fig() {
  const alphaBE = breakEvenMargin()
  const curves = useMemo(
    () => ({
      hi: G_GRID.map((g) => [g, terminalValue(0.1, g, 0.13) as number] as [number, number]),
      be: G_GRID.map((g) => [g, terminalValue(alphaBE, g, 0.13) as number] as [number, number]),
      lo: G_GRID.map((g) => [g, terminalValue(0.05, g, 0.13) as number] as [number, number]),
    }),
    [alphaBE],
  )
  const cross = zeroCrossing(0.05) as number
  const pts: { n: number; g: number; a: number }[] = [
    { n: 2, g: 0.05, a: 0.1 },
    { n: 3, g: 0, a: 0.1 },
    { n: 4, g: 0.05, a: 0.05 },
    { n: 5, g: 0, a: 0.05 },
  ]
  const tvOf = (a: number, g: number) => terminalValue(a, g, 0.13) as number
  return (
    <Fig
      id="f12-2"
      number="12.2"
      title="Whether growth helps depends on the margin: terminal value rises with growth above the break-even margin and falls below it."
      note="Each curve holds the margin fixed and varies growth; net assets (128) and the cost of capital (13%) are those of XYZ. The break-even margin makes profit exactly pay for the capital that growth needs. The terminal value has a vertical asymptote at g = 13%, outside the axis range."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <ChartPlot
        x={[0, 0.1]}
        y={[-100, 300]}
        xTicks={(w) => (w < 400 ? [0, 0.02, 0.04, 0.06, 0.08, 0.1] : [0, 0.01, 0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.08, 0.09, 0.1])}
        xFormat={(v) => `${Math.round(v * 100)}%`}
        yTicks={[-100, -50, 0, 50, 100, 150, 200, 250, 300]}
        xLabel="Growth rate g after year 5"
        yLabel="Terminal value at year 5"
        label={`Terminal value at the end of year 5 against growth from 0 to 10 percent. Margin 10 percent rises from 148.8 at zero growth to 173.8 at 5 percent and 282.4 at 10 percent. The break-even margin ${num(alphaBE * 100, 2)} percent is flat at 113.3. Margin 5 percent falls from 74.4 to 46.9 at 5 percent and minus 72.1 at 10 percent, crossing zero at g = ${num(cross * 100, 1)} percent. Scenario points: scenario 2 at 5 percent growth ${num(tvOf(0.1, 0.05), 1)}, scenario 3 at zero ${num(tvOf(0.1, 0), 1)}, scenario 4 at 5 percent ${num(tvOf(0.05, 0.05), 1)}, scenario 5 at zero ${num(tvOf(0.05, 0), 1)}. The region below zero is shaded.`}
        height={(w) => Math.min(440, Math.max(330, w * 0.85))}
      >
        {(c: ChartCtx) => {
          const wide = c.width >= 540
          return (
            <g>
              <RectArea c={c} x0={0} x1={0.1} y0={-100} y1={0} series="lib-c4" opacity={0.1} />
              <HRule c={c} y={0} series="muted" dashed={false} width={1} />
              <Trace pts={curves.hi} c={c} series="lib-c1" width={3} />
              <Trace pts={curves.be} c={c} series="lib-c2" width={2.5} dashed />
              <Trace pts={curves.lo} c={c} series="lib-c4" width={3} />
              {pts.map((p) => (
                <ChartMarker key={p.n} c={c} at={[p.g, tvOf(p.a, p.g)]} series={p.a === 0.1 ? 'lib-c1' : 'lib-c4'} size={5.5} />
              ))}
              {isWide(c, 440) ? (
                <g>
                  <Lbl c={c} at={[0.05, tvOf(0.1, 0.05)]} dx={-8} dy={-9} anchor="end" bold>
                    Scenario 2: {num(tvOf(0.1, 0.05), 1)}
                  </Lbl>
                  <Lbl c={c} at={[0, tvOf(0.1, 0)]} dx={8} dy={-9} bold>
                    Scenario 3: {num(tvOf(0.1, 0), 1)}
                  </Lbl>
                  <Lbl c={c} at={[0.05, tvOf(0.05, 0.05)]} dx={8} dy={-9} bold>
                    Scenario 4: {num(tvOf(0.05, 0.05), 1)}
                  </Lbl>
                  <Lbl c={c} at={[0, tvOf(0.05, 0)]} dx={8} dy={-9} bold>
                    Scenario 5: {num(tvOf(0.05, 0), 1)}
                  </Lbl>
                </g>
              ) : null}
              {wide ? (
                <g>
                  <Lbl c={c} at={[0, 215]} dx={4} series="lib-c1" bold>
                    margin 10%: EVA positive
                  </Lbl>
                  <Lbl c={c} at={[0.1, 113.3]} dx={-4} dy={-8} anchor="end" series="lib-c2" bold>
                    margin 7.6%: break-even
                  </Lbl>
                  <Lbl c={c} at={[0, 28]} dx={4} dy={0} series="lib-c4" bold>
                    margin 5%: EVA negative
                  </Lbl>
                  <Lbl c={c} at={[0.0, -85]} dx={6} dy={0} bold>
                    terminal value negative: the model says shut down, not grow
                  </Lbl>
                </g>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'margin 10%: EVA positive (rising)' },
          { series: 'lib-c2', text: `margin ${num(alphaBE * 100, 1)}%: break-even, flat at 113.3 (dashed)` },
          { series: 'lib-c4', text: 'margin 5%: EVA negative (falling)' },
          { series: 'lib-c4', opacity: 0.25, text: 'below zero: terminal value negative' },
        ]}
      />
      <MarkList
        items={[
          `Scenario 2 (margin 10%, g 5%): ${num(tvOf(0.1, 0.05), 1)}. Scenario 3 (margin 10%, g 0): ${num(tvOf(0.1, 0), 1)}.`,
          `Scenario 4 (margin 5%, g 5%): ${num(tvOf(0.05, 0.05), 1)}. Scenario 5 (margin 5%, g 0): ${num(tvOf(0.05, 0), 1)}.`,
          `The 5% curve crosses zero at g = ${num(cross * 100, 1)}%: beyond it the model says shut down, not grow.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i12-1 ───────────────────────── */

function VerdictStrip({ verdict, growing }: { verdict: Verdict; growing: boolean }) {
  const word = growing ? 'Growth' : 'Shrinking'
  const text = verdict === 'adds' ? `${word} adds value` : verdict === 'destroys' ? `${word} destroys value` : 'Growth is neutral'
  const icon = verdict === 'adds' ? '▲' : verdict === 'destroys' ? '▼' : '■'
  const series = verdict === 'adds' ? 'lib-c2' : verdict === 'destroys' ? 'lib-c4' : 'muted'
  return (
    <p className="mt-4 flex items-center gap-3 rounded-sm border border-line-strong px-4 py-3 text-base font-medium text-ink" role="status">
      <span aria-hidden="true" className="text-lg" style={{ color: seriesColour(series) }}>
        {icon}
      </span>
      <span>{text}</span>
    </p>
  )
}

const PRESETS: { name: string; alpha: number; g: number }[] = [
  { name: 'Scenario 2', alpha: 0.1, g: 0.05 },
  { name: 'Scenario 3', alpha: 0.1, g: 0 },
  { name: 'Scenario 4', alpha: 0.05, g: 0.05 },
  { name: 'Scenario 5', alpha: 0.05, g: 0 },
]

function I121Fig() {
  const [p, setP] = useState<XyzInput>(XYZ_DEFAULT)
  const set = (k: keyof XyzInput) => (v: number) => setP((s) => ({ ...s, [k]: v }))
  const o = useMemo(() => xyz(p), [p])
  const bars: VBar[] = o.ok
    ? [
        {
          label: 'this margin and growth',
          segs: [
            { value: o.pv5, series: 'lib-c1' },
            { value: o.pvtv, series: 'lib-c2' },
          ],
          top: num(o.firm, 2),
        },
        {
          label: 'same margin, g = 0',
          thin: true,
          segs: [
            { value: o.pv5, series: 'lib-c1', opacity: 0.6 },
            { value: o.flatPvtv, series: 'lib-c3' },
          ],
          top: num(o.flatFirm, 2),
        },
      ]
    : []
  const ymax = o.ok ? Math.max(o.firm, o.flatFirm, XYZ.debt) * 1.15 : 100
  const ymin = o.ok ? Math.min(0, o.firm, o.flatFirm) * 1.15 : 0
  const ticks = niceTicks(ymin, ymax, 6)
  return (
    <Fig
      id="i12-1"
      number="12.3"
      kind="Interactive"
      title="Change the margin, the growth rate and the cost of capital and watch XYZ's value and the growth test."
      note="Sliders change the assumptions after year 5 only; the five forecast years and the debt of 30 never change. Growth helps only if after-tax operating profit per unit of net assets is above k/(1+k)."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <div className="flex flex-wrap items-center gap-2">
        {PRESETS.map((s) => (
          <ActionButton key={s.name} onClick={() => setP((q) => ({ ...q, alpha: s.alpha, g: s.g }))}>
            {s.name}
          </ActionButton>
        ))}
        <ResetButton onClick={() => setP(XYZ_DEFAULT)} />
      </div>
      {o.ok ? (
        <div className="mt-4">
          <ValueBars
            bars={bars}
            y={[ticks[0], ticks[ticks.length - 1]]}
            yTicks={ticks}
            yLabel="Value (currency units)"
            debt={XYZ.debt}
            debtLabel="Debt 30"
            label={`Two stacked bars of firm value. This margin and growth: years 1 to 5 present value ${num(o.pv5, 2)} plus discounted terminal value ${num(o.pvtv, 2)}, firm ${num(o.firm, 2)}, stock ${num(o.stock, 2)}. Same margin with zero growth: ${num(o.pv5, 2)} plus ${num(o.flatPvtv, 2)}, firm ${num(o.flatFirm, 2)}. A dashed line marks the debt of 30.`}
          />
          <KeyList
            items={[
              { series: 'lib-c1', text: 'PV of years 1–5' },
              { series: 'lib-c2', text: 'PV of terminal value (this g)' },
              { series: 'lib-c3', text: 'PV of terminal value with g = 0' },
              { series: 'lib-c4', text: 'Debt 30 (dashed line)' },
            ]}
          />
        </div>
      ) : null}
      {o.ok ? <VerdictStrip verdict={o.verdict} growing={p.g >= 0} /> : null}
      <div className="mt-4">
        {o.ok ? (
          <StatGrid cols={3}>
            <Stat label="TV at year 5" value={num(o.tv, 2)} emphasis />
            <Stat label="PVTV" value={num(o.pvtv, 2)} />
            <Stat label="Firm value" value={num(o.firm, 2)} />
            <Stat label="Stock value" value={num(o.stock, 2)} emphasis />
            <Stat label="Flat-perpetuity TV, same margin" value={num(o.flatTv, 2)} />
            <Stat label="X/NA and k/(1+k)" value={`${pct2(o.ratio)} and ${pct2(o.threshold)}`} />
          </StatGrid>
        ) : (
          <StatGrid cols={3}>
            <Stat label="TV at year 5" value="—" />
            <Stat label="PVTV" value="—" />
            <Stat label="Firm value" value="—" />
            <Stat label="Stock value" value="—" />
          </StatGrid>
        )}
      </div>
      <Lines>
        {!o.ok ? <p>{o.message}</p> : null}
        {o.ok && o.tv < 0 ? <p>Negative terminal value: stopping would be better than growing.</p> : null}
        {o.ok && p.g < 0 ? <p>Negative growth means shrinking the business and releasing net assets.</p> : null}
      </Lines>
      <div className="mt-5">
        <ControlGrid max={3}>
          <StrictSliderField name="EBIT/sales after year 5" label="Margin α, EBIT/sales after year 5" value={p.alpha} min={0} max={0.15} step={0.005} inputScale={100} unit="% of sales" format={pct1} onChange={set('alpha')} />
          <StrictSliderField name="Growth g" label="Growth g" value={p.g} min={-0.05} max={0.12} step={0.005} inputScale={100} unit="%/year" format={pct1} onChange={set('g')} />
          <StrictSliderField name="Cost of capital k" label="Cost of capital k" value={p.k} min={0.08} max={0.2} step={0.005} inputScale={100} unit="%" format={pct1} onChange={set('k')} />
        </ControlGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f12-3 ───────────────────────── */

function F123Fig() {
  const prices = ADI.bars.map((b) => adiPrice(b.equity))
  return (
    <Fig
      id="f12-3"
      number="12.4"
      title="Four multiples applied to ADI give four different share prices, from 18.0 to 23.0 dollars."
      note="Each bar multiplies a shaded comparables multiple by ADI's own figure, subtracts debt where the multiple is a firm-value multiple, and divides by 114.5 million shares. The shading (15% below the comparables' average) is a judgment, not a formula."
      evidence="SYNTHESIS"
    >
      <HBars prices={prices} />
      <KeyList
        items={[
          { series: 'lib-c1', text: 'Cash-flow multiples' },
          { series: 'lib-c2', text: 'Asset multiples' },
          { series: 'lib-c3', opacity: 0.25, text: `range of the four answers, ${num(Math.min(...prices), 1)} to ${num(Math.max(...prices), 1)}` },
        ]}
      />
      <MarkList items={ADI.bars.map((b, i) => `${b.label}: equity ${num(b.equity, 1)} ÷ ${ADI.shares} million shares = $${num(prices[i], 1)}`)} />
      <p className="mt-2 text-sm leading-snug text-ink-muted">Unrounded multiples used: 20.9 × 0.85, 23.1 × 0.85, 4.6 × 0.85, 3.5 × 0.85.</p>
    </Fig>
  )
}

function HBars({ prices }: { prices: number[] }) {
  const rowGap = 12
  const barH = 24
  const geometry = (w: number) => {
    const iw = Math.max(100, w - 46 - 14)
    const maxChars = Math.max(10, Math.floor(iw / 6.2))
    const rows = ADI.bars.map((b) => wrapWords(b.label, maxChars))
    const total = rows.reduce((a, r) => a + r.length * 14 + barH + rowGap, 0)
    return { rows, total }
  }
  return (
    <ChartPlot
      x={[0, 26]}
      y={[0, 1]}
      xTicks={(w) => (w < 400 ? [0, 6, 12, 18, 24] : [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26])}
      yTicks={[]}
      xLabel="Price per share ($)"
      label={`Horizontal bars of ADI price per share in dollars on an axis from 0 to 26. ${ADI.bars.map((b, i) => `${b.label}: ${num(prices[i], 1)}`).join('. ')}. A shaded band marks the range of the four answers from ${num(Math.min(...prices), 1)} to ${num(Math.max(...prices), 1)}.`}
      height={(w) => geometry(w).total + 12 + 48}
    >
      {(c: ChartCtx) => {
        const { rows } = geometry(c.width)
        let y = c.box.t + 4
        return (
          <g>
            <rect x={c.sx(Math.min(...prices))} y={c.box.t} width={c.sx(Math.max(...prices)) - c.sx(Math.min(...prices))} height={c.box.b - c.box.t} style={{ fill: seriesColour('lib-c3'), fillOpacity: 0.15 }} />
            {ADI.bars.map((b, i) => {
              const lines = rows[i]
              const top = y + lines.length * 14
              y = top + barH + rowGap
              const series: ChartColour = b.kind === 'cash' ? 'lib-c1' : 'lib-c2'
              return (
                <g key={i}>
                  <text x={c.box.l + 2} y={y - barH - rowGap - lines.length * 14 + 11} fontSize={12} style={{ fill: 'var(--color-ink)' }}>
                    {lines.map((ln, k) => (
                      <tspan key={k} x={c.box.l + 2} dy={k === 0 ? 0 : 14}>
                        {ln}
                      </tspan>
                    ))}
                  </text>
                  <rect x={c.sx(0)} y={top} width={Math.max(1, c.sx(prices[i]) - c.sx(0))} height={barH} style={{ fill: seriesColour(series), fillOpacity: 0.85, stroke: seriesColour(series) }} strokeWidth={1.25} />
                  <text x={c.sx(prices[i]) + 5} y={top + barH / 2 + 4} fontSize={12} fontWeight={600} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                    {num(prices[i], 1)}
                  </text>
                </g>
              )
            })}
          </g>
        )
      }}
    </ChartPlot>
  )
}

/* ───────────────────────── i12-2 ───────────────────────── */

const SCEN_LABEL: Record<TarnScenario, string> = {
  a: 'a. No improvement',
  b: 'b. Cost of goods only',
  c: 'c. Cost of goods and SG&A',
}

function I122Fig() {
  const [p, setP] = useState<TarnInput>(TARN_DEFAULT)
  const set = (k: 'w' | 'k') => (v: number) => setP((s) => ({ ...s, [k]: v }))
  const o = useMemo(() => tarn(p), [p])
  const all = useMemo(
    () =>
      (['a', 'b', 'c'] as const).map((sc) => {
        const r = tarn({ ...p, sc })
        return { sc, price: r.ok ? r.price : null }
      }),
    [p],
  )
  const slope = useMemo(() => {
    const a = tarn(p)
    const b = tarn({ ...p, w: p.w - 0.01 })
    return a.ok && b.ok ? b.price - a.price : null
  }, [p])
  const prices = all.map((a) => a.price).filter((v): v is number => v !== null)
  const lo = Math.min(0, ...prices, TARN.market)
  const hi = Math.max(70, ...prices, TARN.market)
  const xMin = Math.floor(lo / 10) * 10
  const xMax = Math.ceil(hi / 10) * 10
  const tickStep = (xMax - xMin) / 10 > 10 ? 20 : 10
  const xTicks: number[] = []
  for (let v = xMin; v <= xMax + 1e-9; v += tickStep) xTicks.push(v)
  const ymax = o.ok ? Math.max(o.firm, TARN.debt) * 1.15 : 100
  const ymin = o.ok ? Math.min(0, o.pv + o.pvtv) * 1.15 : 0
  const ticks = niceTicks(ymin, ymax, 6)
  const cur = all.find((a) => a.sc === p.sc)?.price ?? null
  return (
    <Fig
      id="i12-2"
      number="12.5"
      kind="Interactive"
      title="How much can a bidder pay for Tarn Tools? Choose the improvement scenario, the working-capital ratio and the cost of capital."
      note="The gap between the market price and the maximum price is the value that the buyer's plan creates, to be shared between buyer and sellers. Moving w shows how much each point of working capital is worth."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <div className="flex flex-wrap items-center gap-3">
        <Toggle
          label="Improvement scenario"
          value={p.sc}
          options={(['a', 'b', 'c'] as const).map((s) => ({ value: s, label: SCEN_LABEL[s] }))}
          onChange={(v) => setP((s) => ({ ...s, sc: v as TarnScenario }))}
        />
        <ResetButton onClick={() => setP(TARN_DEFAULT)} />
      </div>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="Working capital w" label="Working capital w" value={p.w} min={0.1} max={0.4} step={0.005} inputScale={100} unit="% of sales" format={pct1} onChange={set('w')} />
          <StrictSliderField
            name="Cost of capital k"
            label="Cost of capital k"
            value={p.k}
            min={0.08}
            max={0.14}
            step={0.0025}
            inputScale={100}
            unit="%"
            format={(x) => `${num(x * 100, 2)}%`}
            onChange={set('k')}
            message="Cost of capital must exceed the growth rate of 6%, and this control runs from 8% to 14%."
          />
        </ControlGrid>
      </div>
      {o.ok ? (
        <div className="mt-5">
          <ValueBars
            bars={[
              {
                label: `Scenario ${p.sc}`,
                segs: [
                  { value: o.pv, series: 'lib-c1' },
                  { value: o.pvtv, series: 'lib-c2' },
                ],
                top: num(o.firm, 2),
              },
            ]}
            y={[ticks[0], ticks[ticks.length - 1]]}
            yTicks={ticks}
            yLabel="Value ($ million)"
            debt={TARN.debt}
            debtLabel="Debt 20"
            label={`Stacked bar of firm value in dollars million: present value of years 1 to 5 ${num(o.pv, 2)} plus present value of the terminal value ${num(o.pvtv, 2)}, firm ${num(o.firm, 2)}. A dashed line marks the debt of 20.`}
            height={(w) => Math.min(340, Math.max(260, w * 0.62))}
          />
          <KeyList
            items={[
              { series: 'lib-c1', text: 'PV of years 1–5' },
              { series: 'lib-c2', text: 'PV of terminal value' },
              { series: 'lib-c4', text: 'Debt 20 (dashed line)' },
            ]}
          />
        </div>
      ) : null}
      {o.ok ? (
        <div className="mt-5">
          <p className="label-mono mb-1 text-ink-muted">Price per share by scenario at this w and k</p>
          <ChartPlot
            x={[xMin, xMax]}
            y={[0, 1]}
            xTicks={xTicks}
            yTicks={[]}
            xFormat={(v) => `$${v}`}
            xLabel="Price per share ($)"
            label={`Price-per-share axis. Market price ${TARN.market}. Scenario prices at the current working-capital ratio and cost of capital: ${all.map((a) => `${a.sc} ${a.price === null ? 'not available' : num(a.price, 2)}`).join(', ')}. The gap between the market price and the current scenario price is tinted.`}
            height={() => 130}
          >
            {(c: ChartCtx) => {
              const yMid = (c.box.t + c.box.b) / 2
              return (
                <g>
                  {cur !== null ? <rect x={c.sx(Math.min(cur, TARN.market))} y={yMid - 14} width={Math.abs(c.sx(cur) - c.sx(TARN.market))} height={28} style={{ fill: seriesColour('lib-c3'), fillOpacity: 0.2 }} /> : null}
                  <line x1={c.box.l} x2={c.box.r} y1={yMid} y2={yMid} className="stroke-ink-muted" strokeWidth={1.25} />
                  <line x1={c.sx(TARN.market)} x2={c.sx(TARN.market)} y1={yMid - 24} y2={yMid + 24} style={{ stroke: seriesColour('lib-c4') }} strokeWidth={3} />
                  <text x={c.sx(TARN.market)} y={yMid + 40} textAnchor="middle" fontSize={11} fontWeight={600} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                    market 20
                  </text>
                  {all.map((a) =>
                    a.price === null ? null : (
                      <g key={a.sc}>
                        <line x1={c.sx(a.price)} x2={c.sx(a.price)} y1={yMid - 20} y2={yMid + 20} style={{ stroke: seriesColour('lib-c3') }} strokeWidth={a.sc === p.sc ? 4 : 2} />
                        <text x={c.sx(a.price)} y={yMid - 26} textAnchor="middle" fontSize={12} fontWeight={a.sc === p.sc ? 700 : 500} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                          {a.sc}
                        </text>
                      </g>
                    ),
                  )}
                </g>
              )
            }}
          </ChartPlot>
          <KeyList
            items={[
              { series: 'lib-c4', text: 'market price 20' },
              { series: 'lib-c3', text: `scenario prices: ${all.map((a) => `${a.sc} ${a.price === null ? '—' : `$${num(a.price, 2)}`}`).join(' · ')} (thick tick = chosen scenario; tinted gap = premium)` },
            ]}
          />
        </div>
      ) : null}
      <div className="mt-4">
        {o.ok ? (
          <StatGrid cols={3}>
            <Stat label="PV of years 1–5 ($M)" value={num(o.pv, 2)} />
            <Stat label="PVTV ($M)" value={num(o.pvtv, 2)} />
            <Stat label="Firm value ($M)" value={num(o.firm, 2)} />
            <Stat label="Equity value ($M)" value={num(o.equity, 2)} />
            <Stat label="Price per share" value={`$${num(o.price, 2)}`} emphasis />
            <Stat label="Premium over market price of 20" value={`${snum(o.premium, 1)}%`} />
            <Stat label="Terminal return on net assets" value={`${num(o.ratio * 100, 1)}% against threshold ${num(o.threshold * 100, 2)}%`} />
          </StatGrid>
        ) : null}
      </div>
      {o.ok ? <VerdictStrip verdict={o.verdict} growing /> : null}
      <Lines>
        {!o.ok ? <p>{o.message}</p> : null}
        {o.ok && o.negative ? <p>Equity worth less than zero: limited liability sets the true floor at zero.</p> : null}
        {slope !== null ? <p>Rule of thumb at these settings: each point of w changes the price by about ${num(slope, 2)}.</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f12-4 ───────────────────────── */

function F124Fig() {
  const b = useMemo(() => brightwater(), [])
  const s = useMemo(() => brightwater(true), [])
  const steps: WaterStep[] = [
    { label: 'PV of FCF years 1-5', value: b.pvFcf, series: 'lib-c1' },
    { label: 'PV of terminal value', value: b.pvtv, series: 'lib-c2' },
    { label: 'All-equity value', value: b.unlevered, total: true, series: 'muted' },
    { label: 'PV of shields years 1-5', value: b.pvShield5, series: 'lib-c3' },
    { label: 'PV of shields after year 5', value: b.pvShieldAfter, series: 'lib-c3' },
    { label: 'APV', value: b.apv, total: true, series: 'muted' },
    { label: 'Existing debt', value: -150, series: 'lib-c4' },
    { label: 'Equity value', value: b.equity, total: true, series: 'muted' },
  ]
  const marks: { name: string; v: number; series: ChartColour; dy: number; anchor: 'start' | 'end' | 'middle' }[] = [
    { name: 'stress-case', v: s.perShare, series: 'lib-c4', dy: -10, anchor: 'end' },
    { name: 'market', v: BRIGHT_MARKS.market, series: 'muted', dy: -10, anchor: 'start' },
    { name: 'bid', v: BRIGHT_MARKS.bid, series: 'lib-c2', dy: 24, anchor: 'middle' },
    { name: 'base-case', v: b.perShare, series: 'lib-c1', dy: -10, anchor: 'middle' },
  ]
  return (
    <Fig
      id="f12-4"
      number="12.6"
      title="Brightwater's APV builds up from cash flow, terminal value and tax shields to 961 of equity, 9.61 a share."
      note="Each bar adds a piece of the value of the company under the LBO plan; the last step subtracts the debt that is refinanced. The small scale underneath converts equity value to dollars per share and compares it with a market price and a bid."
      evidence="SYNTHESIS"
    >
      <Waterfall
        steps={steps}
        y={[0, 1200]}
        yTicks={[0, 200, 400, 600, 800, 1000, 1200]}
        yLabel="Value ($ million)"
        format={(v) => num(v, 2)}
        label={`Waterfall in dollars million. ${steps.map((st) => `${st.label} ${st.total ? num(st.value, 2) : snum(st.value, 2)}`).join('. ')}. With 100 million shares equity value is ${num(b.perShare, 2)} a share.`}
      />
      <KeyList
        items={[
          { series: 'lib-c1', text: 'cash flow (PV of years 1–5)' },
          { series: 'lib-c2', text: 'terminal value' },
          { series: 'lib-c3', text: 'tax shields' },
          { series: 'lib-c4', text: 'existing debt refinanced' },
          { series: 'muted', text: 'subtotals and totals' },
        ]}
      />
      <div className="mt-5">
        <p className="label-mono mb-1 text-ink-muted">Equity value per share (100 million shares)</p>
        <ChartPlot
          x={[7, 10.5]}
          y={[0, 1]}
          xTicks={[7, 7.5, 8, 8.5, 9, 9.5, 10, 10.5]}
          yTicks={[]}
          xFormat={(v) => `$${v}`}
          xLabel="Dollars per share"
          label={`Per-share scale from 7 to 10.5 dollars with four markers: stress-case value ${num(s.perShare, 2)}, market price ${num(BRIGHT_MARKS.market, 2)}, bid ${num(BRIGHT_MARKS.bid, 2)} and base-case value ${num(b.perShare, 2)}.`}
          height={() => 120}
        >
          {(c: ChartCtx) => {
            const yMid = (c.box.t + c.box.b) / 2
            return (
              <g>
                <line x1={c.box.l} x2={c.box.r} y1={yMid} y2={yMid} className="stroke-ink-muted" strokeWidth={1.25} />
                {marks.map((m) => (
                  <g key={m.name}>
                    <line x1={c.sx(m.v)} x2={c.sx(m.v)} y1={yMid - 12} y2={yMid + 12} style={{ stroke: seriesColour(m.series) }} strokeWidth={4} />
                    <text x={c.sx(m.v)} y={yMid + m.dy} textAnchor={m.anchor} fontSize={12} fontWeight={600} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                      {num(m.v, 2)}
                    </text>
                  </g>
                ))}
              </g>
            )
          }}
        </ChartPlot>
        <KeyList
          items={[
            { series: 'lib-c4', text: `stress-case value ${num(s.perShare, 2)}` },
            { series: 'muted', text: `market price ${num(BRIGHT_MARKS.market, 2)}` },
            { series: 'lib-c2', text: `bid ${num(BRIGHT_MARKS.bid, 2)}` },
            { series: 'lib-c1', text: `base-case value ${num(b.perShare, 2)}` },
          ]}
        />
      </div>
      <MarkList
        items={[
          `Inputs: k_A = 5% + 0.9 × 6% = 10.4%; FCF 60, 66, 72, 78, 84; g = 3% after year 5; debt 600, 540, 470, 390, 330, 300; k_D = 10%; tax 36%; 100 million shares.`,
          `All-equity value ${num(b.unlevered, 2)}; shields ${num(b.pvShield5, 2)} + ${num(b.pvShieldAfter, 2)}; APV ${num(b.apv, 2)}; less existing debt 150 = equity ${num(b.equity, 2)}.`,
        ]}
      />
    </Fig>
  )
}

export function Ch12Visual({ id }: { id: string }) {
  switch (id) {
    case 'f12-1':
      return <F121Fig />
    case 'f12-2':
      return <F122Fig />
    case 'i12-1':
      return <I121Fig />
    case 'f12-3':
      return <F123Fig />
    case 'i12-2':
      return <I122Fig />
    case 'f12-4':
      return <F124Fig />
    default:
      return null
  }
}

