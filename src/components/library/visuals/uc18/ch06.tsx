import { useId, useMemo, useState } from 'react'
import { ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField, WidthBox } from '@/components/library/viz-kit'
import { VBracket } from '../uc11/draw'
import { KeyList, OnOff } from '../uc13/shared'
import { InsetTable } from '../uc17/shared'
import { ACCENT, Arr, Badge, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Panel, Reading, Seg, Trace, VRule, narrow, num, sample, ticks } from './shared'
import { StackBars, fmtInt, type StackBar } from './bars'
import { BREAD, EXAMPLE_C, F63, growthFactor, indexes, parseEntry, tabletSeries, TABLETS, threeCounts, withConstantRelativePrice, type Firms, type Panel2 } from './math-ch06'

export function Ch06Visual({ id }: { id: string }) {
  switch (id) {
    case 'f6-1':
      return <F61Fig />
    case 'i6-1':
      return <I61Fig />
    case 'f6-2':
      return <F62Fig />
    case 'f6-3':
      return <F63Fig />
    case 'i6-2':
      return <I62Fig />
    default:
      return null
  }
}

const dollars = (v: number): string => `$${fmtInt(v)}`
const STAGES: { name: string; short: string; series: ChartColour }[] = [
  { name: 'Farm (wheat)', short: 'Farm', series: 'lib-c1' },
  { name: 'Mill (flour)', short: 'Mill', series: 'lib-c2' },
  { name: 'Bakery (bread)', short: 'Bakery', series: 'lib-c3' },
]

/* ───────────────────────── three-count bars (f6-1 and i6-1) ───────────────────────── */

/** The three bars of stage `i` placed at x0, x0 + 1, x0 + 2. Revenue = inputs (hatched) + value added; income = wages + profit. */
function stageBars(f: Firms, i: number, x0: number, compact: boolean): StackBar[] {
  const t = threeCounts(f)
  const col = STAGES[i].series
  const va = t.valueAdded[i]
  const M = t.M[i]
  const pi = t.profit[i]
  const rev: StackBar = va >= 0 ? { x: x0, segs: [...(M > 0 ? [{ value: M, series: 'lib-c4' as ChartColour, hatch: true }] : []), { value: va, series: col }], bracket: M > 0 ? [0, M] : undefined } : { x: x0, segs: [{ value: f.R[i], series: 'lib-c4' as ChartColour, hatch: true }] }
  const vaBar: StackBar = { x: x0 + 1, segs: [{ value: va, series: va < 0 ? 'lib-c4' : col, text: va < 0 ? `${fmtInt(va)} (negative)` : undefined }] }
  const inc: StackBar = { x: x0 + 2, segs: [{ value: f.W[i], series: col, opacity: 0.95 }, { value: pi, series: pi < 0 ? 'lib-c4' : col, opacity: pi < 0 ? 0.85 : 0.45, text: pi < 0 ? `${fmtInt(pi)} loss` : undefined }] }
  return [
    { ...rev, cat: compact ? 'Rev.' : 'Revenue' },
    { ...vaBar, cat: compact ? 'VA' : 'Value added' },
    { ...inc, cat: compact ? 'Inc.' : 'Income' },
  ]
}

function gdpBars(f: Firms, x0: number, compact: boolean): StackBar[] {
  const t = threeCounts(f)
  return [
    { x: x0, cat: 'GDP', top: fmtInt(t.gdpValueAdded), segs: t.valueAdded.map((v, i) => ({ value: v, series: v < 0 ? ('lib-c4' as ChartColour) : STAGES[i].series })) },
    { x: x0 + 1.2, cat: compact ? 'Sum of revenues' : 'Sum of revenues', top: fmtInt(t.sumRevenues), segs: [{ value: f.R[2], series: 'muted', opacity: 0.4 }, { value: Math.max(0, t.doubleCounted), series: 'lib-c4', opacity: 0.6, text: `${fmtInt(t.doubleCounted)} double counted` }] },
  ]
}

/**
 * Bars of the three counts for a three-stage chain. At 600 px and wider: one chart (stages side by side, then GDP and the
 * sum of revenues). Narrower: one small chart per stage plus one for GDP, stacked, so every label stays ≥ 11 px.
 */
function CountBars({ firms, fixed }: { firms: Firms; fixed: boolean }) {
  const y: [number, number] | undefined = fixed ? [0, 400] : undefined
  const yTicks = fixed ? ticks(0, 400, 40) : undefined
  const t = threeCounts(firms)
  const desc = `Bars per stage: farm revenue ${firms.R[0]}, value added ${t.valueAdded[0]}, income ${firms.W[0]} wages plus ${t.profit[0]} profit; mill revenue ${firms.R[1]}, value added ${t.valueAdded[1]}, income ${firms.W[1]} wages plus ${t.profit[1]} profit; bakery revenue ${firms.R[2]}, value added ${t.valueAdded[2]}, income ${firms.W[2]} wages plus ${t.profit[2]} profit. GDP ${t.gdpValueAdded} against a sum of revenues ${t.sumRevenues}, of which ${t.doubleCounted} is double counted.`
  return (
    <WidthBox>
      {(width) => {
        if (width >= 600) {
          const bars = [...STAGES.flatMap((_, i) => stageBars(firms, i, i * 3.6, true)), ...gdpBars(firms, 11.1, true)]
          return <StackBars bars={bars} domain={[-0.7, 13.2]} y={y} yTicks={yTicks} yLabel="dollars" height={340} groups={STAGES.map((s, i) => ({ x: i * 3.6 + 1, text: s.name }))} label={desc} />
        }
        return (
          <div className="space-y-4">
            {STAGES.map((s, i) => (
              <Panel key={s.name} title={s.name}>
                <StackBars bars={stageBars(firms, i, 0, false)} domain={[-0.6, 2.6]} y={y} yTicks={yTicks} yLabel="dollars" height={230} label={`${s.name}: revenue ${firms.R[i]}, value added ${t.valueAdded[i]}, income ${firms.W[i]} wages plus ${t.profit[i]} profit.`} />
              </Panel>
            ))}
            <Panel title="GDP against the sum of revenues">
              <StackBars bars={gdpBars(firms, 0, false)} domain={[-0.6, 1.8]} y={y} yTicks={yTicks} yLabel="dollars" height={230} label={`GDP ${t.gdpValueAdded} against a sum of revenues ${t.sumRevenues}, of which ${t.doubleCounted} is double counted.`} />
            </Panel>
          </div>
        )
      }}
    </WidthBox>
  )
}

const COUNT_KEY = [
  { series: 'lib-c1' as ChartColour, text: 'Farm (value added); wages darker, profit lighter' },
  { series: 'lib-c2' as ChartColour, text: 'Mill' },
  { series: 'lib-c3' as ChartColour, text: 'Bakery' },
  { series: 'lib-c4' as ChartColour, hatch: true, text: 'Inputs bought from the previous stage (bracketed)' },
  { series: 'lib-c4' as ChartColour, opacity: 0.6, text: 'Double counted (and losses, negative value added)' },
]

/* ───────────────────────── f6-1 ───────────────────────── */

function F61Fig() {
  return (
    <Fig
      id="f6-1"
      number="6.1"
      title="Three ways to count the output of a three-stage bread economy: final goods, value added and incomes all give 220, while summing revenues gives 360."
      note="Each bar is one firm’s flow over one year. The hatched part of a revenue bar was already counted at the previous stage. The three counts of GDP agree at 220."
    >
      <CountBars firms={BREAD} fixed />
      <KeyList items={COUNT_KEY} />
      <Reading items={['Revenue bars: 40, 100, 220; the mill’s 40 and the bakery’s 100 of inputs are hatched and bracketed, leaving value added 60 and 120. Income bars split value added into wages 30, 35, 80 and profit 10, 25, 40.', 'GDP column: 40 + 60 + 120 = 220. Sum of revenues: 220 plus 140 (= 40 + 100) double counted = 360. Rev. = revenue, VA = value added, Inc. = income.']} />
    </Fig>
  )
}

/* ───────────────────────── i6-1 ───────────────────────── */

type Trio = [number, number, number]
const BREAD_UNSOLD = 20

function I61Fig() {
  const [R, setR] = useState<Trio>([...BREAD.R])
  const [W, setW] = useState<Trio>([...BREAD.W])
  const [inv, setInv] = useState(false)
  const [unsoldRaw, setUnsold] = useState(BREAD_UNSOLD)
  const f: Firms = { R, W }
  const t = useMemo(() => threeCounts({ R, W }), [R, W])
  const unsold = Math.min(unsoldRaw, R[2])
  const setAt = (arr: Trio, set: (v: Trio) => void, i: number) => (v: number) => {
    const next = [...arr] as Trio
    next[i] = v
    set(next)
  }
  const reset = () => {
    setR([...BREAD.R])
    setW([...BREAD.W])
    setInv(false)
    setUnsold(BREAD_UNSOLD)
  }
  return (
    <Fig
      id="i6-1"
      number="6.2"
      kind="Interactive"
      title="Edit the books of a three-stage economy and watch the three GDP counts agree."
      note="Edit any firm’s accounts. Inputs are always the previous firm’s revenue, and profit is whatever is left. The three counts of GDP stay equal because intermediate sales cancel."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-4 @min-[44rem]:grid-cols-3">
          {STAGES.map((s, i) => {
            const va = t.valueAdded[i]
            const pi = t.profit[i]
            return (
              <div key={s.name} className="min-w-0 space-y-3 rounded-sm border-2 p-1 @min-[22rem]:p-3" style={{ borderColor: `var(--${s.series})` }}>
                <p className="text-sm font-semibold text-ink">
                  Firm {i + 1}: {s.name}
                </p>
                <StrictSliderField name={`Revenue ${i + 1}`} label={`Revenue of firm ${i + 1}`} unit="$" value={R[i]} min={0} max={400} step={1} onChange={setAt(R, setR, i)} format={fmtInt} />
                <StrictSliderField name={`Wages ${i + 1}`} label={`Wages of firm ${i + 1}`} unit="$" value={W[i]} min={0} max={400} step={1} onChange={setAt(W, setW, i)} format={fmtInt} />
                <dl className="space-y-1 text-sm leading-snug text-ink-muted" aria-live="polite">
                  <div className="flex justify-between gap-2">
                    <dt>Inputs (previous firm’s revenue)</dt>
                    <dd className="font-mono text-ink">{dollars(t.M[i])}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Profit</dt>
                    <dd className="text-right font-mono text-ink" style={pi < 0 ? { color: ACCENT } : undefined}>
                      {dollars(pi)}
                      {pi < 0 ? ' loss' : ''}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt>Value added</dt>
                    <dd className="text-right font-mono text-ink" style={va < 0 ? { color: ACCENT } : undefined}>
                      {dollars(va)}
                    </dd>
                  </div>
                  {va < 0 ? (
                    <p style={{ color: ACCENT }}>negative value added: the firm destroys value</p>
                  ) : null}
                </dl>
              </div>
            )
          })}
        </div>
      </div>
      <div className="mt-4 space-y-3">
        <OnOff label="Unsold output (inventory)" value={inv} onChange={setInv} />
        {inv ? <StrictSliderField name="Unsold" label="Unsold part of the bakery’s output" unit="$" value={unsold} min={0} max={Math.max(R[2], 1)} step={1} onChange={setUnsold} format={fmtInt} /> : null}
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <CountBars firms={f} fixed={false} />
      </div>
      <KeyList items={COUNT_KEY} />
      <div className="mt-3" aria-live="polite">
        <Badge strong={!t.agree}>
          <span aria-hidden="true">{t.agree ? '✓ ' : '✗ '}</span>
          {t.agree ? 'All three counts agree' : 'The counts differ'}
        </Badge>
      </div>
      <StatGrid cols={3}>
        <Stat label="GDP, final goods" value={dollars(t.gdpFinal)} />
        <Stat label="GDP, value added" value={dollars(t.gdpValueAdded)} />
        <Stat label="GDP, incomes" value={dollars(t.gdpIncome)} sub={`wages ${dollars(t.wages)}, profits ${dollars(t.profits)}`} />
        <Stat label="Sum of revenues" value={dollars(t.sumRevenues)} />
        <Stat label="Overstatement by double counting" value={dollars(t.doubleCounted)} emphasis />
        {inv ? <Stat label="Final sales" value={dollars(R[2] - unsold)} sub={`plus inventory investment ${dollars(unsold)} = GDP ${dollars(R[2])}`} /> : null}
        {inv ? <Stat label="Inventory investment" value={dollars(unsold)} /> : null}
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f6-2: one good ───────────────────────── */

function F62Fig() {
  const s = useMemo(() => tabletSeries(), [])
  const years = [...TABLETS.years]
  const nom = years.map((y, i) => [y, s.nominal[i]] as [number, number])
  const real = years.map((y, i) => [y, s.real[i]] as [number, number])
  return (
    <Fig
      id="f6-2"
      number="6.3"
      title="Nominal and real GDP of a one-good economy cross in the base year, and their gap is the price level."
      evidence="SYNTHESIS"
      note="Real GDP multiplies each year’s quantity by the 2020 price 1,100. Nominal GDP multiplies it by that year’s own price. The deflator is nominal divided by real, times 100."
    >
      <ChartPlot
        x={[2018.55, 2021.45]}
        y={[40000, 80000]}
        xTicks={years}
        xFormat={(v) => String(v)}
        yTicks={ticks(40000, 80000, 10000)}
        yFormat={fmtInt}
        yLabel="dollars"
        padBottom={20}
        height={(w) => Math.round(Math.min(440, Math.max(340, w * 0.7)))}
        label="Nominal and real GDP of a one-good economy, 2019 to 2021. Nominal GDP: 50,000, 60,500, 75,900. Real GDP in 2020 prices: 55,000, 60,500, 72,600. They are equal in the base year 2020. In 2019 nominal is 5,000 below real (prices below the 2020 level); in 2021 nominal is 3,300 above real (prices above the 2020 level). Deflator: 90.91, 100.00, 104.55."
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          return (
            <g>
              <ClipBox c={c}>
                <VRule c={c} x={2020} series="muted" dashed={false} dotted width={1.5} />
              </ClipBox>
              <HaloText x={c.sx(2020)} y={c.sy(79000)} anchor="middle" size={11} bold>
                {wide ? 'base year: nominal = real' : 'base year'}
              </HaloText>
              <Trace pts={real} c={c} series="lib-c2" width={2.5} />
              <Trace pts={nom} c={c} series="lib-c1" width={2.5} />
              {years.map((y, i) => (
                <g key={y}>
                  <ChartMarker c={c} at={[y, s.real[i]]} series="lib-c2" shape="diamond" size={5.5} />
                  <ChartMarker c={c} at={[y, s.nominal[i]]} series="lib-c1" shape="circle" size={4.5} />
                  {s.nominal[i] === s.real[i] ? (
                    <HaloText x={c.sx(y) + 8} y={c.sy(s.nominal[i]) + 17} size={11} bold>
                      {fmtInt(s.nominal[i])}
                    </HaloText>
                  ) : (
                    <>
                      <HaloText x={c.sx(y) + (i === 0 ? 8 : -8)} y={c.sy(Math.max(s.nominal[i], s.real[i])) - 9} anchor={i === 0 ? 'start' : 'end'} size={11} series={s.nominal[i] > s.real[i] ? 'lib-c1' : 'lib-c2'} bold>
                        {fmtInt(Math.max(s.nominal[i], s.real[i]))}
                      </HaloText>
                      <HaloText x={c.sx(y) + (i === 0 ? 8 : -8)} y={c.sy(Math.min(s.nominal[i], s.real[i])) + 17} anchor={i === 0 ? 'start' : 'end'} size={11} series={s.nominal[i] > s.real[i] ? 'lib-c2' : 'lib-c1'} bold>
                        {fmtInt(Math.min(s.nominal[i], s.real[i]))}
                      </HaloText>
                    </>
                  )}
                </g>
              ))}
              <VBracket x={c.sx(2019) - 10} y1={c.sy(s.nominal[0])} y2={c.sy(s.real[0])} dir={-1} series="lib-c4" />
              <HaloText x={c.sx(2019) - 17} y={(c.sy(s.nominal[0]) + c.sy(s.real[0])) / 2 + 4} anchor="end" size={11} series="lib-c4" bold>
                −5,000
              </HaloText>
              <VBracket x={c.sx(2021) + 10} y1={c.sy(s.nominal[2])} y2={c.sy(s.real[2])} dir={1} series="lib-c4" />
              <HaloText x={c.sx(2021) + 17} y={(c.sy(s.nominal[2]) + c.sy(s.real[2])) / 2 + 4} size={11} series="lib-c4" bold>
                +3,300
              </HaloText>
              {years.map((y, i) => (
                <text key={y} x={c.sx(y)} y={c.box.b + 33} textAnchor="middle" fontSize={11} className="fill-ink-muted">
                  {`deflator ${num(s.deflator[i], 2)}`}
                </text>
              ))}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Nominal GDP (circles)' },
          { series: 'lib-c2', text: 'Real GDP in 2020 prices (diamonds)' },
          { series: 'lib-c4', text: 'Gap: 2019 −5,000 prices below 2020 level; 2021 +3,300 prices above 2020 level' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f6-3 ───────────────────────── */

function F63Fig() {
  const f = (r: number) => growthFactor(r, F63.A, F63.B)
  const curve = useMemo(() => sample(f, 0, 12, 200), [])
  const rhoL = 10
  const rhoP = 60 / 11
  const L = f(rhoL)
  const Pa = f(rhoP)
  const avg = (L + Pa) / 2
  return (
    <Fig
      id="f6-3"
      number="6.4"
      title="The growth factor of real GDP depends on which relative price is used as the weight."
      note="Each point is a valid answer to “how much did real GDP grow?”. The chain index averages them. If the relative price had not moved, the two points would sit at the same horizontal position."
    >
      <ChartPlot
        x={[0, 12]}
        y={[1, 3.2]}
        xTicks={(w) => (w < 380 ? ticks(0, 12, 4) : ticks(0, 12, 2))}
        yTicks={ticks(1, 3, 0.4)}
        yFormat={(v) => num(v, 1)}
        xFormat={(v) => String(v)}
        xLabel="relative price ρ = P₁/P₂"
        yLabel="growth factor of real GDP"
        height={(w) => Math.round(Math.min(440, Math.max(320, w * 0.7)))}
        label={`The growth factor f(ρ) = (30ρ + 102)/(10ρ + 100) of real GDP from year 1 to year 2 against the relative price ρ from 0 to 12: it rises from 1.02 at ρ = 0 to 2.1 at ρ = 12, bending downward. Old prices (year 1, ρ = 10) give ${num(L, 4)}; new prices (year 2, ρ = ${num(rhoP, 4)}) give ${num(Pa, 4)}; the gap is ${num(L - Pa, 4)}. The chain average is ${num(avg, 4)}.`}
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          return (
            <g>
              <ClipBox c={c}>
                <HRule c={c} y={avg} series="muted" dashed={false} dotted width={1.75} />
                <Trace pts={curve} c={c} series="lib-c3" width={2.75} />
              </ClipBox>
              <HaloText x={c.box.r - 4} y={c.sy(avg) + 16} anchor="end" size={11} bold>
                {wide ? 'chain average (L + Pa)/2' : 'chain avg'}
              </HaloText>
              <Seg c={c} a={[rhoL, 1]} b={[rhoL, L]} series="lib-c1" dashed />
              <Seg c={c} a={[0, L]} b={[rhoL, L]} series="lib-c1" dashed />
              <Seg c={c} a={[rhoP, 1]} b={[rhoP, Pa]} series="lib-c2" dashed />
              <Seg c={c} a={[0, Pa]} b={[rhoP, Pa]} series="lib-c2" dashed />
              <Arr c={c} from={[0.55, Pa]} to={[0.55, L]} series="lib-c4" width={2} />
              <Arr c={c} from={[0.55, L]} to={[0.55, Pa]} series="lib-c4" width={2} />
              <Lbl c={c} at={[0.55, (L + Pa) / 2]} dx={8} dy={4} size={11} series="lib-c4" bold>
                {num(L - Pa, 4)}
              </Lbl>
              <ChartMarker c={c} at={[rhoL, L]} series="lib-c1" size={6} />
              <ChartMarker c={c} at={[rhoP, Pa]} series="lib-c2" size={6} />
              <Lbl c={c} at={[rhoL, L]} dx={-9} dy={-10} anchor="end" size={11} series="lib-c1" bold>
                {wide ? `L: old prices, year 1 (${num(L, 2)})` : 'L'}
              </Lbl>
              <Lbl c={c} at={[rhoP, Pa]} dx={9} dy={20} size={11} series="lib-c2" bold>
                {wide ? `Pa: new prices, year 2 (${num(Pa, 4)})` : 'Pa'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c3', text: 'Growth factor f(ρ) = (30ρ + 102)/(10ρ + 100)' },
          { series: 'lib-c1', text: 'L: old (year-1) prices, ρ = 10, factor 2.01' },
          { series: 'lib-c2', text: 'Pa: new (year-2) prices, ρ = 60/11 ≈ 5.4545, factor 1.7188' },
          { series: 'lib-c4', text: 'Gap 0.2912' },
        ]}
      />
      <Reading items={[`Chain average (L + Pa)/2 = ${num(avg, 4)} (dotted line). Quantities: year 2 = (30, 102), year 1 = (10, 100).`]} />
    </Fig>
  )
}

/* ───────────────────────── i6-2: chain index ───────────────────────── */

type Cell = { good: 0 | 1; year: number; kind: 'price' | 'quantity' }

/** A text number field that hands the raw text to the parser on blur / Enter, so bad input gets the spec's wording. */
function Entry({ label, value, onCommit, disabled }: { label: string; value: string; onCommit: (raw: string) => void; disabled?: boolean }) {
  const id = useId()
  const [draft, setDraft] = useState<string | null>(null)
  const commit = (raw: string) => {
    onCommit(raw)
    setDraft(null)
  }
  return (
    <input
      id={id}
      type="text"
      inputMode="decimal"
      aria-label={label}
      disabled={disabled}
      value={draft ?? value}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={(e) => draft !== null && commit(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') commit((e.target as HTMLInputElement).value)
        if (e.key === 'Escape') setDraft(null)
      }}
      className="w-full min-w-0 rounded-sm border border-line-strong bg-paper px-1.5 py-1.5 text-center font-mono text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:opacity-50"
    />
  )
}

const cloneC = (): Panel2 => ({ price: EXAMPLE_C.price.map((r) => [...r]), quantity: EXAMPLE_C.quantity.map((r) => [...r]) })
const cellLabel = (c: Cell): string => `${c.kind === 'price' ? 'Price' : 'Quantity'} of good ${c.good + 1}, year ${c.year + 1}`

function I62Fig() {
  const [data, setData] = useState<Panel2>(cloneC)
  const [constant, setConstant] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const shown = useMemo(() => (constant ? withConstantRelativePrice(data) : data), [data, constant])
  const x = useMemo(() => indexes(shown), [shown])
  const commit = (cell: Cell) => (raw: string) => {
    const r = parseEntry(raw)
    if (!r.ok) {
      setError(`${cellLabel(cell)}: ${r.message}. The previous value is kept.`)
      return
    }
    setError(null)
    setData((d) => {
      const next = { price: d.price.map((row) => [...row]), quantity: d.quantity.map((row) => [...row]) }
      next[cell.kind === 'price' ? 'price' : 'quantity'][cell.good][cell.year] = r.value
      return next
    })
  }
  const reset = () => {
    setData(cloneC())
    setConstant(false)
    setError(null)
  }
  const top = Math.max(50, Math.ceil((Math.max(...x.fixed1, ...x.fixed3, ...x.chain) + 1e-9) / 50) * 50)
  const yrs = [1, 2, 3]
  const pts = (s: number[]) => s.map((v, i) => [yrs[i], v] as [number, number])
  const same = constant && x.maxDiff < 1e-9
  const rows: { good: 0 | 1; kind: 'price' | 'quantity'; name: string }[] = [
    { good: 0, kind: 'price', name: 'Price, good 1 ($)' },
    { good: 1, kind: 'price', name: 'Price, good 2 ($)' },
    { good: 0, kind: 'quantity', name: 'Quantity, good 1' },
    { good: 1, kind: 'quantity', name: 'Quantity, good 2' },
  ]
  return (
    <Fig
      id="i6-2"
      number="6.5"
      kind="Interactive"
      title="Compare fixed-base real GDP with the chain index for two goods over three years."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Each line shows real GDP growth relative to year 1. Fixed-base lines value all years at one year’s prices. The chain line chains year-to-year averages of the old-price and new-price growth factors."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-5 @min-[44rem]:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
          <div className="min-w-0">
            <table className="w-full table-fixed text-sm text-ink">
              <caption className="sr-only">Prices and quantities of two goods in three years (editable)</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-[34%] pb-1 text-left font-medium text-ink-muted">
                    &nbsp;
                  </th>
                  {yrs.map((y) => (
                    <th key={y} scope="col" className="pb-1 text-center font-medium text-ink-muted">
                      Year {y}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.name}>
                    <th scope="row" className="py-1 pr-1 text-left text-sm font-normal leading-tight text-ink-muted">
                      {r.name}
                    </th>
                    {[0, 1, 2].map((yi) => {
                      const cell: Cell = { good: r.good, year: yi, kind: r.kind }
                      const locked = constant && r.kind === 'price' && r.good === 1
                      return (
                        <td key={yi} className="px-0.5 py-1">
                          <Entry label={cellLabel(cell)} value={fmtInt(shown[r.kind][r.good][yi])} disabled={locked} onCommit={commit(cell)} />
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-3 space-y-3">
              <OnOff label="Keep the relative price constant" value={constant} onChange={setConstant} />
              {constant ? <p className="text-sm leading-snug text-ink-muted">Good-2 prices are set to P₁/10 in every year (fields locked).</p> : null}
              <ResetButton onClick={reset} />
            </div>
            <p className="mt-2 min-h-5 text-sm leading-snug" role="alert" style={{ color: ACCENT }}>
              {error}
            </p>
          </div>
          <div className="min-w-0">
            <ChartPlot
              x={[0.6, 3.4]}
              y={[0, top]}
              xTicks={[1, 2, 3]}
              xFormat={(v) => String(v)}
              yTicks={ticks(0, top, top > 250 ? 100 : 50)}
              yFormat={fmtInt}
              xLabel="year"
              yLabel="real GDP index, year 1 = 100"
              height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.7)))}
              label={`Real GDP index with year 1 = 100. Fixed base, year-1 prices: ${x.fixed1.map((v) => num(v, 2)).join(', ')}. Fixed base, year-3 prices: ${x.fixed3.map((v) => num(v, 2)).join(', ')}. Chain index: ${x.chain.map((v) => num(v, 2)).join(', ')}.`}
            >
              {(c: ChartCtx) => (
                <g>
                  <Trace pts={pts(x.fixed1)} c={c} series="lib-c1" width={2.25} />
                  <Trace pts={pts(x.fixed3)} c={c} series="lib-c2" width={2.25} dashed />
                  <Trace pts={pts(x.chain)} c={c} series="lib-c3" width={3} />
                  {yrs.map((y, i) => (
                    <g key={y}>
                      <ChartMarker c={c} at={[y, x.fixed1[i]]} series="lib-c1" shape="circle" size={4.5} />
                      <ChartMarker c={c} at={[y, x.fixed3[i]]} series="lib-c2" shape="diamond" size={5} />
                      <ChartMarker c={c} at={[y, x.chain[i]]} series="lib-c3" shape="square" size={4.5} />
                    </g>
                  ))}
                </g>
              )}
            </ChartPlot>
            <Key
              items={[
                { series: 'lib-c1', text: 'Fixed base, year-1 prices' },
                { series: 'lib-c2', text: 'Fixed base, year-3 prices (dashed)' },
                { series: 'lib-c3', text: 'Chain index' },
              ]}
            />
          </div>
        </div>
      </div>
      <div className="mt-3 space-y-1 text-sm leading-snug" aria-live="polite">
        {constant ? <p className="font-semibold text-ink">{same ? 'Relative price constant: all three series coincide' : 'Relative price constant: series differ'} (largest difference {num(x.maxDiff < 1e-9 ? 0 : x.maxDiff, 2)}).</p> : null}
        {!constant && x.fixedDiff < 0.005 ? <p className="font-semibold text-ink">Base year makes no difference here.</p> : null}
      </div>
      <InsetTable caption="Real GDP indexes, year 1 = 100" head={['Index', 'Year 1', 'Year 2', 'Year 3']} rows={[['Chain index', ...x.chain.map((v) => num(v, 2))], ['Fixed base, year-1 prices', ...x.fixed1.map((v) => num(v, 2))], ['Fixed base, year-3 prices', ...x.fixed3.map((v) => num(v, 2))]]} />
      <InsetTable caption="Year-to-year links" head={['Link', 'Old prices L', 'New prices Pa', 'Average g']} rows={[['Year 2 / year 1', ...[x.links[0].L, x.links[0].Pa, x.links[0].g].map((v) => num(v, 4))], ['Year 3 / year 2', ...[x.links[1].L, x.links[1].Pa, x.links[1].g].map((v) => num(v, 4))]]} />
      <StatGrid cols={3}>
        <Stat label="Growth, year 1 to 3: chain" value={`${num(x.growth.chain, 2)}%`} emphasis />
        <Stat label="Fixed base, year-1 prices" value={`${num(x.growth.fixed1, 2)}%`} />
        <Stat label="Fixed base, year-3 prices" value={`${num(x.growth.fixed3, 2)}%`} />
        <Stat label="Spread between the two fixed-base growth rates" value={`${num(x.spread, 2)} percentage points`} />
      </StatGrid>
    </Fig>
  )
}
