import { useMemo, useState, type ReactNode } from 'react'
import graphData from '@/content/articles/data/knowing-more-than-one-thing-graph-data.json'
import {
  BABBAGE_PINS,
  babbagePrinciple,
  babbageScale,
  combinationValue,
  comb,
  learningAllocation,
  parallelSuccess,
  recombination,
  teamValue,
  weakestLink,
  type AllocationState,
  type BabbageState,
  type NetState,
  type ComplementState,
  type ScaleState,
  type TeamState,
} from '@/lib/knowing-more-than-one-thing-math'
import {
  AXIS_LABEL,
  ChartFrame,
  ControlGrid,
  Figure,
  Legend,
  NOTE,
  ResetButton,
  SliderField,
  Stat,
  StatGrid,
  TICK,
  Toggle,
  boxSwatch,
  lineSwatch,
  linear,
  niceTicks,
  useContainerWidth,
} from './chart-kit'
import { KNOWING_MORE_THAN_ONE_THING_FIGURE_NUMBERS as NUM } from './knowing-more-than-one-thing-visual-ids'

/**
 * Native figures and calculators for "The Unfair Advantage of Knowing More Than One Thing".
 * Every number is computed live from src/lib/knowing-more-than-one-thing-math.ts, which is checked case by case
 * against the private Python reference model (49-case parity fixture). The only source data are Babbage's pin table
 * (his own approximate estimate) and Uglow's list of the principal Lunar men; every other input is ILLUSTRATIVE.
 */

/* ----------------------------------------------------------------------------- formatting */

/** Fixed decimals with a true minus sign and thousands separators; never prints "-0.00". */
function fix(v: number, d: number): string {
  if (!Number.isFinite(v)) return '—'
  const a = Math.abs(v)
  // large values: whole numbers (decimals add nothing and overflow narrow stat cards)
  const s = a.toLocaleString('en-US', { minimumFractionDigits: a >= 1e6 ? 0 : d, maximumFractionDigits: a >= 1e6 ? 0 : d })
  return v < 0 && Number(a.toFixed(d)) !== 0 ? `−${s}` : s
}
/** Up to d decimals, trailing zeros trimmed (120, 0.5, 1.25). */
function trim(v: number, d = 2): string {
  if (!Number.isFinite(v)) return '—'
  const a = Math.abs(v)
  const s = Number(a.toFixed(d)).toLocaleString('en-US', { maximumFractionDigits: d })
  return v < 0 && Number(a.toFixed(d)) !== 0 ? `−${s}` : s
}
const pct = (v: number, d = 1) => (Number.isFinite(v) ? `${fix(v * 100, d)}%` : '—')
const signedPct = (v: number, d = 1) => (Number.isFinite(v) ? `${v > 0.5 * 10 ** -(d + 2) ? '+' : ''}${fix(v * 100, d)}%` : '—')

const SURVIVORSHIP = 'Illustrative parameters; not a measured law of skills or careers. The biographies describe successful people.'

/** Inline badge stating what kind of numbers a figure shows. */
function KindBadge({ children }: { children: ReactNode }) {
  return <p className="label-mono mb-4 inline-block rounded-sm border border-line-strong px-2 py-1 text-ink-muted">{children}</p>
}

function Toolbar({ children }: { children: ReactNode }) {
  return <div className="mb-5 flex flex-wrap items-center gap-3">{children}</div>
}

function Footnote({ children }: { children?: ReactNode }) {
  return (
    <>
      {children} {SURVIVORSHIP}
    </>
  )
}

const roundStep = (v: number, step: number) => Number((Math.round(v / step) * step).toFixed(10))

/* =========================================================== shared: Babbage pin bars */

interface PinRow {
  label: string
  hours: number
  rate: number | null
}

/** Colour bucket by cost per hour relative to the top rate: under 1/4, 1/4 to 1/2, 1/2 or more. */
function rateBucket(rate: number | null, top: number): 0 | 1 | 2 {
  if (rate === null || top <= 0) return rate === null ? 0 : 2
  const f = rate / top
  return f < 0.25 ? 0 : f < 0.5 ? 1 : 2
}
const BUCKET_FILL = ['fill-accent/30', 'fill-accent/60', 'fill-accent'] as const
const BUCKET_BG = ['bg-accent/30', 'bg-accent/60', 'bg-accent'] as const

function PinChart({
  rows,
  topRate,
  ariaLabel,
  costs,
}: {
  rows: PinRow[]
  topRate: number
  ariaLabel: string
  costs?: { divided: number; single: number; ratio: number }
}) {
  return (
    <>
      <ChartFrame
        label={ariaLabel}
        height={(w) => {
          const rowH = w < 480 ? 44 : 30
          return rows.length * rowH + 34 + (costs ? (w < 480 ? 130 : 96) : 0)
        }}
      >
        {(w) => {
          const narrow = w < 480
          const rowH = narrow ? 44 : 30
          const labelW = narrow ? 0 : 196
          const m = { l: labelW + 6, r: 10, t: 6, b: 28 }
          const maxH = Math.max(0.0001, ...rows.map((r) => r.hours)) * 1.02
          const x = linear(0, maxH, m.l, w - m.r)
          const top = m.t
          const axisY = top + rows.length * rowH + 2
          const ticks = niceTicks(0, maxH, narrow ? 3 : 5)
          const costTop = axisY + 36
          const cmax = costs ? Math.max(costs.divided, costs.single, 1e-9) : 1
          const cx = linear(0, cmax, m.l, w - m.r - (narrow ? 0 : 70))
          return (
            <>
              {ticks.map((t) => (
                <g key={t}>
                  <line x1={x(t)} x2={x(t)} y1={top} y2={axisY} className="stroke-line" strokeWidth={1} />
                  <text x={x(t)} y={axisY + 14} textAnchor="middle" className={TICK}>
                    {t}
                  </text>
                </g>
              ))}
              <text x={w - m.r} y={axisY + 28} textAnchor="end" className={AXIS_LABEL}>
                hours to make one pound of pins
              </text>
              {rows.map((r, i) => {
                const yTop = top + i * rowH
                const barY = narrow ? yTop + 18 : yTop + 5
                const bw = Math.max(1.5, x(r.hours) - m.l)
                const b = rateBucket(r.rate, topRate)
                const txt = `${fix(r.hours, 4)} h · ${r.rate === null ? '—' : fix(r.rate, 2)} d/h`
                const tw = txt.length * 6.6 + 8
                const fits = m.l + bw + 6 + tw <= w - 2
                const inside = !fits && bw > tw + 8
                return (
                  <g key={`${r.label}-${i}`}>
                    {narrow ? (
                      <text x={m.l} y={yTop + 12} className={TICK}>
                        {r.label}
                      </text>
                    ) : (
                      <text x={m.l - 8} y={barY + 10} textAnchor="end" dominantBaseline="middle" className={TICK}>
                        {r.label}
                      </text>
                    )}
                    <rect x={m.l} y={barY} width={bw} height={20} rx={2} className={BUCKET_FILL[b]} />
                    <text
                      x={inside ? m.l + bw - 6 : m.l + bw + 6}
                      y={barY + 10}
                      textAnchor={inside ? 'end' : 'start'}
                      dominantBaseline="middle"
                      className={inside && b === 2 ? 'fill-paper text-[12px]' : 'fill-ink text-[12px]'}
                    >
                      {txt}
                    </text>
                  </g>
                )
              })}
              {costs ? (
                <g>
                  {[
                    { label: 'Divided labour', v: costs.divided, cls: 'fill-accent' },
                    { label: 'One all-rounder', v: costs.single, cls: 'fill-ink-muted' },
                  ].map((c, i) => {
                    const yTop = costTop + i * (narrow ? 44 : 30)
                    const barY = narrow ? yTop + 18 : yTop + 5
                    const bw = Math.max(1.5, cx(c.v) - m.l)
                    return (
                      <g key={c.label}>
                        {narrow ? (
                          <text x={m.l} y={yTop + 12} className={TICK}>
                            {c.label}
                          </text>
                        ) : (
                          <text x={m.l - 8} y={barY + 10} textAnchor="end" dominantBaseline="middle" className={TICK}>
                            {c.label}
                          </text>
                        )}
                        <rect x={m.l} y={barY} width={bw} height={20} rx={2} className={c.cls} />
                        <text x={m.l + bw + 6} y={barY + 10} dominantBaseline="middle" className="fill-ink text-[12px]">
                          {fix(c.v, 2)} d{i === 1 ? ` · ×${fix(costs.ratio, 2)}` : ''}
                        </text>
                      </g>
                    )
                  })}
                </g>
              ) : null}
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: boxSwatch(BUCKET_BG[0]), label: `Under ${fix(topRate * 0.25, 2)} d/h` },
          { swatch: boxSwatch(BUCKET_BG[1]), label: `${fix(topRate * 0.25, 2)} to ${fix(topRate * 0.5, 2)} d/h` },
          { swatch: boxSwatch(BUCKET_BG[2]), label: `Half the top rate (${fix(topRate * 0.5, 2)} d/h) or more` },
        ]}
      />
    </>
  )
}

/* =========================================================== F1: specialist and integrator (static) */

function SpecialistIntegratorDiagram() {
  const [ref, width] = useContainerWidth()
  const wide = width >= 576
  const gap = 24
  const pw = wide ? (width - gap) / 2 : width
  const ph = 262
  const H = wide ? ph : ph * 2 + 16
  const label =
    'Two panels. Left: one all-rounder connected to ten task boxes, doing every task, at a cost of 3.58 times the divided cost on Babbage’s table. Right: ten specialists in task boxes, joined by an integrator node that designs the division and joins the outputs, with dashed interaction arcs between complementary boxes.'
  const pad = 8
  const gx = 8
  const bw = (pw - 2 * pad - 4 * gx) / 5
  const bh = 32
  const bx = (i: number) => pad + (i % 5) * (bw + gx)
  const cxm = pw / 2
  const fs = bw < 40 ? 12 : 13

  const Box = ({ i, y }: { i: number; y: number }) => (
    <g>
      <rect x={bx(i)} y={y} width={bw} height={bh} rx={3} className="fill-paper stroke-line-strong" strokeWidth={1.5} />
      <text x={bx(i) + bw / 2} y={y + bh / 2} textAnchor="middle" dominantBaseline="middle" className="fill-ink" fontSize={fs}>
        {i + 1}
      </text>
    </g>
  )

  const left = (
    <g>
      <text x={pad} y={18} className={KEY_CLASS}>
        One all-rounder
      </text>
      {Array.from({ length: 10 }, (_, i) => {
        const y = i < 5 ? 100 : 140
        return <line key={i} x1={cxm} y1={78} x2={bx(i) + bw / 2} y2={y} className="stroke-ink-muted" strokeWidth={1} />
      })}
      <circle cx={cxm} cy={46} r={10} className="fill-ink" />
      <path d={`M ${cxm - 16} 80 Q ${cxm - 16} 60 ${cxm} 60 Q ${cxm + 16} 60 ${cxm + 16} 80 Z`} className="fill-ink" />
      {Array.from({ length: 10 }, (_, i) => (
        <Box key={i} i={i} y={i < 5 ? 100 : 140} />
      ))}
      <text x={pad} y={215} className="fill-ink text-[13px]">
        Every task by one person,
      </text>
      <text x={pad} y={233} className="fill-ink text-[13px]">
        paid the top rate for all of it.
      </text>
      <text x={pad} y={252} className="fill-accent text-[14px] font-semibold">
        Cost ×3.58 (Babbage’s table)
      </text>
    </g>
  )

  const arc = (i: number, j: number, y: number, dir: -1 | 1) => (
    <path
      key={`${i}-${j}`}
      d={`M ${bx(i) + bw / 2} ${y} Q ${(bx(i) + bx(j) + bw) / 2} ${y + dir * 22} ${bx(j) + bw / 2} ${y}`}
      fill="none"
      className="stroke-accent"
      strokeDasharray="5 4"
      strokeWidth={1.8}
    />
  )
  const right = (
    <g>
      <text x={pad} y={18} className={KEY_CLASS}>
        Specialists and an integrator
      </text>
      {Array.from({ length: 10 }, (_, i) => {
        const y = i < 5 ? 92 : 176
        return <line key={i} x1={cxm} y1={133} x2={bx(i) + bw / 2} y2={y} className="stroke-ink-muted" strokeWidth={1} />
      })}
      {arc(0, 1, 60, -1)}
      {arc(2, 3, 60, -1)}
      {arc(5, 6, 208, 1)}
      {arc(8, 9, 208, 1)}
      {Array.from({ length: 10 }, (_, i) => (
        <Box key={i} i={i} y={i < 5 ? 60 : 176} />
      ))}
      <circle cx={cxm} cy={133} r={17} className="fill-accent stroke-paper" strokeWidth={2} />
      <text x={cxm + 24} y={137} className="fill-ink stroke-paper text-[12px] font-semibold" strokeWidth={4} paintOrder="stroke">
        Integrator
      </text>
      <text x={pad} y={242} className="fill-ink text-[13px]">
        Each task paid only its own skill; the
      </text>
      <text x={pad} y={258} className="fill-ink text-[13px]">
        integrator designs and joins. Dashed: interactions.
      </text>
    </g>
  )

  return (
    <Figure
      idPrefix="kmot-diagram"
      number={NUM['specialist-integrator-diagram']}
      title="The polymath’s advantage: designing the division of labour and joining the pieces"
      evidence={['CONCEPTUAL', 'SYNTHESIS']}
      note={
        <>
          The polymath’s advantage is not doing every job. It is designing the division of labour and joining the pieces. The ×3.58 is
          Babbage’s table (Part I); the dashed arcs mark interactions between complementary tasks (Part II).
        </>
      }
    >
      <KindBadge>Conceptual diagram</KindBadge>
      <div ref={ref} className="w-full">
        <svg width={width} height={H} viewBox={`0 0 ${width} ${H}`} role="img" aria-label={label} className="block max-w-full">
          <g>{left}</g>
          {wide ? (
            <line x1={pw + gap / 2} x2={pw + gap / 2} y1={8} y2={ph - 8} className="stroke-line" strokeWidth={1} />
          ) : (
            <line x1={0} x2={width} y1={ph + 8} y2={ph + 8} className="stroke-line" strokeWidth={1} />
          )}
          <g transform={wide ? `translate(${pw + gap} 0)` : `translate(0 ${ph + 16})`}>{right}</g>
        </svg>
      </div>
    </Figure>
  )
}
const KEY_CLASS = 'fill-ink text-[14px] font-semibold'

/* =========================================================== F2: Babbage's pin table (static, source data) */

const PIN_SRC = graphData.babbage_pins_SOURCE_DATA
const PIN_ROWS: PinRow[] = PIN_SRC.rows.map((r) => ({
  label: `${r.process} (${r.worker.toLowerCase()})`,
  hours: r.hours,
  rate: r.hours > 0 ? r.cost_pence / r.hours : null,
}))
const PIN_TOTAL_HOURS = PIN_SRC.rows.reduce((a, r) => a + r.hours, 0)
const HEADING_SHARE = (PIN_SRC.rows.find((r) => r.process === 'Heading')?.hours ?? 0) / PIN_TOTAL_HOURS

function BabbagePinChart() {
  const alt = `Babbage’s English pin table, hours per pound by process: ${PIN_SRC.rows
    .map((r) => `${r.process} (${r.worker.toLowerCase()}) ${fix(r.hours, 4)} hours`)
    .join('; ')}. Total ${fix(PIN_TOTAL_HOURS, 4)} hours; heading takes ${fix(HEADING_SHARE * 100, 0)} percent of the time.`
  return (
    <Figure
      idPrefix="kmot-pins"
      number={NUM['babbage-pin-chart']}
      title="Babbage’s pin table: where the hours go, and what each hour costs"
      evidence={['EMPIRICAL']}
      note={
        <>
          Source: Babbage, English pins (“Elevens”), per pound. Costs as printed by Babbage; his own approximate estimate. Heading takes
          about {fix(HEADING_SHARE * 100, 0)}% of the {fix(PIN_TOTAL_HOURS, 4)} hours, at a low rate. Colour and the text label both show
          cost per hour (pence per hour, d/h).
        </>
      }
    >
      <KindBadge>Source data</KindBadge>
      <PinChart rows={PIN_ROWS} topRate={6} ariaLabel={alt} />
    </Figure>
  )
}

/* =========================================================== I1: Babbage pin calculator */

interface TaskRow {
  name: string
  hours: number
  cost: number
}
const BABBAGE_ROWS: TaskRow[] = BABBAGE_PINS.map((r) => ({ name: `${r[0]} (${r[1].toLowerCase()})`, hours: r[2], cost: r[3] }))
const I1_DEFAULTS = { preset: 'babbage', rows: BABBAGE_ROWS, rate: 6, scale: 'off', lbs: 8 }

const BABBAGE_WORD: Record<BabbageState, string> = {
  DIVISION_CHEAPER: 'Division cheaper',
  EQUAL: 'Equal cost',
  SINGLE_CHEAPER: 'Single worker cheaper',
}
const SCALE_WORD: Record<ScaleState, string> = {
  DIVISION_CHEAPER: 'Division cheaper',
  EQUAL: 'Equal cost',
  ALL_ROUNDER_CHEAPER: 'All-rounders cheaper',
}

/** A compact editable number with its unit inside the field group; clamps, snaps to step, reverts on invalid input. */
function CellField({
  label,
  value,
  min,
  max,
  step,
  unit,
  onCommit,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  unit: string
  onCommit: (v: number) => void
}) {
  const [draft, setDraft] = useState<string | null>(null)
  const commit = (raw: string) => {
    const parsed = Number(raw.replace(/[,\s]/g, ''))
    if (raw.trim() !== '' && Number.isFinite(parsed)) {
      onCommit(roundStep(Math.min(max, Math.max(min, parsed)), step))
    }
    setDraft(null)
  }
  return (
    <span className="calc-field justify-self-start">
      <input
        type="text"
        inputMode="decimal"
        aria-label={label}
        value={draft ?? String(value)}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={(e) => commit(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit((e.target as HTMLInputElement).value)
          if (e.key === 'Escape') setDraft(null)
        }}
        style={{ minWidth: '8ch', width: '8ch' }}
        className="calc-field-input"
      />
      <span className="calc-field-unit" aria-hidden="true">
        {unit}
      </span>
    </span>
  )
}

function BabbagePinCalculator() {
  const [s, setS] = useState(I1_DEFAULTS)
  const isBabbage = s.preset === 'babbage'
  const res = babbagePrinciple(
    s.rows.map((r) => r.hours),
    s.rows.map((r) => r.cost),
    s.rate,
  )
  const avg = res.total_hours > 0 ? res.divided_cost / res.total_hours : null
  const atDefaults = isBabbage && s.rate === 6
  const sc = babbageScale(s.lbs)
  const total = (rows: TaskRow[]) => rows.reduce((a, r) => a + r.cost, 0)
  /** Any table edit switches to Custom; an edit that would make the total cost zero is refused (the field reverts). */
  const setRows = (rows: TaskRow[]) => {
    if (rows.length < 1 || rows.length > 10 || total(rows) <= 0) return
    setS((o) => ({ ...o, preset: 'custom', rows }))
  }
  const editRow = (i: number, key: 'hours' | 'cost') => (v: number) => setRows(s.rows.map((r, j) => (j === i ? { ...r, [key]: v } : r)))
  const chartRows: PinRow[] = s.rows.map((r) => ({ label: r.name, hours: r.hours, rate: r.hours > 0 ? r.cost / r.hours : null }))
  const scaleOn = s.scale === 'on'
  return (
    <Figure
      idPrefix="kmot-i1"
      number={NUM['babbage-pin-calculator']}
      kind="Interactive"
      title="One worker or ten? Babbage’s principle on his own table"
      evidence={['FORMAL MODEL']}
      note={
        <Footnote>
          Equation 1: divided cost = the sum of the task costs; one all-rounder is paid the top rate for every hour, so its cost is
          (total hours) × (top rate). Equation 1a: ratio = top rate ÷ average rate. Seven processes, ten workers; the table is Babbage’s
          estimate (approximate), and its cost column is not exactly hours × wage on every row. The all-rounder is assumed to work as fast
          as the specialists, which is Babbage’s assumption and favours the all-rounder. The scale example adds whole workers and a
          12-hour day: illustrative assumptions.
        </Footnote>
      }
    >
      <KindBadge>{isBabbage ? 'Source data: Babbage’s table (his approximate estimate)' : 'Illustrative model: edited table'}</KindBadge>
      <Toolbar>
        <Toggle
          label="Table preset: Babbage’s English pins (source data) or a custom table"
          value={s.preset}
          onChange={(v) => (v === 'babbage' ? setS((o) => ({ ...o, preset: 'babbage', rows: BABBAGE_ROWS })) : setS((o) => ({ ...o, preset: 'custom' })))}
          options={[
            { value: 'babbage', label: 'Babbage’s pins' },
            { value: 'custom', label: 'Custom' },
          ]}
        />
        <Toggle
          label="Scale example (pounds made per day)"
          value={s.scale}
          onChange={(v) => setS((o) => ({ ...o, scale: v }))}
          options={[
            { value: 'off', label: 'Scale off' },
            { value: 'on', label: 'Scale on' },
          ]}
        />
        <ResetButton onClick={() => setS(I1_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={2}>
        <SliderField
          label="All-rounder’s rate (pence per hour)"
          value={s.rate}
          min={0}
          max={20}
          step={0.25}
          onChange={(v) => setS((o) => ({ ...o, rate: v }))}
          format={(v) => `${fix(v, 2)} pence per hour`}
          unit="d/h"
          hint="Default 6 = 6 shillings a day over a 12-hour day."
        />
      </ControlGrid>
      <div className="@container mt-5">
        <p className="label-mono mb-2 text-ink-muted">Tasks (per pound of pins)</p>
        <div
          className="hidden gap-x-4 border-b border-line pb-2 text-xs text-ink-muted @min-[36rem]:grid @min-[36rem]:grid-cols-[minmax(0,1fr)_9.5rem_9.5rem_4.5rem]"
          aria-hidden="true"
        >
          <span>Task</span>
          <span>Hours per lb</span>
          <span>Cost (pence)</span>
          <span />
        </div>
        <ul>
          {s.rows.map((r, i) => (
            <li
              key={i}
              className="grid grid-cols-1 items-center gap-x-4 gap-y-2 border-t border-line py-3 first:border-t-0 @min-[36rem]:grid-cols-[minmax(0,1fr)_9.5rem_9.5rem_4.5rem] @min-[36rem]:py-2"
              data-testid="i1-row"
            >
              <span className="text-sm text-ink [overflow-wrap:anywhere]">{r.name}</span>
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-ink-muted @min-[36rem]:sr-only">Hours per lb</span>
                <CellField label={`${r.name}: hours per lb`} value={r.hours} min={0} max={10} step={0.0001} unit="h" onCommit={editRow(i, 'hours')} />
              </span>
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-ink-muted @min-[36rem]:sr-only">Cost (pence)</span>
                <CellField label={`${r.name}: cost in pence`} value={r.cost} min={0} max={20} step={0.0001} unit="d" onCommit={editRow(i, 'cost')} />
              </span>
              <button
                type="button"
                aria-label={`Remove ${r.name}`}
                disabled={s.rows.length <= 1}
                onClick={() => setRows(s.rows.filter((_, j) => j !== i))}
                className="label-mono justify-self-start rounded-sm border border-line-strong px-2 py-1.5 text-ink-muted transition-colors hover:text-ink disabled:opacity-40"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          disabled={s.rows.length >= 10}
          onClick={() => setRows([...s.rows, { name: `Task ${s.rows.length + 1}`, hours: 1, cost: 1 }])}
          className="label-mono mt-2 rounded-sm border border-line-strong px-3 py-1.5 text-ink-muted transition-colors hover:text-ink disabled:opacity-40"
        >
          Add task
        </button>
      </div>
      <StatGrid cols={3} className="mt-6">
        <Stat label="Total hours per lb" value={`${fix(res.total_hours, 4)} h`} />
        <Stat label="Divided-labour cost" value={`${fix(res.divided_cost, 4)} d`} sub="Pence: the sum of the cost column." />
        <Stat label="Average rate required" value={avg === null ? '—' : `${fix(avg, 2)} d/h`} sub="Divided cost ÷ hours (Eq. 1a: ratio = top rate ÷ average rate)." />
        <Stat label="One all-rounder" value={`${fix(res.single_cost, 2)} d`} sub={`${fix(res.total_hours, 4)} h × ${fix(s.rate, 2)} d/h.`} />
        <Stat
          label="Cost ratio (all-rounder ÷ divided)"
          value={`×${fix(res.ratio, 2)}`}
          emphasis
          sub={
            atDefaults ? (
              <>
                Babbage’s wording: “three times and three quarters”. The exact ratio from his table is {fix(res.ratio, 2)}.
              </>
            ) : (
              'Single cost ÷ divided cost.'
            )
          }
        />
        <Stat
          label="Hours on tasks paid below half the top rate"
          value={res.low_skill_share === null ? '—' : pct(res.low_skill_share)}
          sub="Where the all-rounder’s skill is most wasted."
        />
        <Stat label="Verdict" value={<span data-testid="i1-state" data-state={res.state}>{BABBAGE_WORD[res.state]}</span>} />
      </StatGrid>
      <div className="mt-6">
        <PinChart
          rows={chartRows}
          topRate={s.rate}
          ariaLabel={`Hours per process with cost per hour, then divided cost ${fix(res.divided_cost, 2)} pence against one all-rounder at ${fix(res.single_cost, 2)} pence, a ratio of ${fix(res.ratio, 2)}.`}
          costs={{ divided: res.divided_cost, single: res.single_cost, ratio: res.ratio }}
        />
      </div>
      {scaleOn ? (
        <div className="mt-8 border-t border-line pt-6" data-testid="i1-scale">
          <p className="label-mono mb-4 text-ink-muted">Scale: division of labour needs volume (illustrative assumptions)</p>
          <ControlGrid max={2}>
            <SliderField
              label="Pounds made per day"
              value={s.lbs}
              min={1}
              max={200}
              step={1}
              onChange={(v) => setS((o) => ({ ...o, lbs: v }))}
              format={(v) => `${fix(v, 0)} pounds a day`}
              unit="lb/day"
              hint="Whole workers, a 12-hour day, Babbage’s table and wages; an all-rounder earns 72 d a day."
            />
          </ControlGrid>
          <StatGrid cols={3} className="mt-4">
            <Stat label="Divided, per lb" value={`${fix(sc.divided_cost_per_lb, 1)} d`} sub={`${sc.specialists} specialists`} />
            <Stat label="All-rounders, per lb" value={`${fix(sc.all_rounder_cost_per_lb, 1)} d`} sub={`${sc.all_rounders} all-rounders`} />
            <Stat label="Verdict at this volume" value={<span data-testid="i1-scale-state" data-state={sc.state}>{SCALE_WORD[sc.state]}</span>} emphasis={sc.state === 'DIVISION_CHEAPER'} />
          </StatGrid>
          <p className="mt-3 text-sm text-ink-muted">
            Babbage’s 12.87 d assumes a continuous flow with no idle time; whole workers add idle time, so at small volumes the
            all-rounder is cheaper. Division first wins at 8 pounds a day. Illustrative assumptions.
          </p>
        </div>
      ) : null}
    </Figure>
  )
}

/* =========================================================== I2: complementarity explorer */

const I2_DEFAULTS = { a: 10, b: 10, al: 5, be: 5, g: 0.2, ca: 40, cb: 60 }
const TYPE_WORD: Record<ComplementState, string> = { COMPLEMENTS: 'Complements', UNRELATED: 'Unrelated', SUBSTITUTES: 'Substitutes' }
const VERDICT_WORD: Record<NetState, string> = { WORTH_LEARNING_BOTH: 'Learn both', INDIFFERENT: 'Indifferent', SPECIALISE: 'Specialise' }

function ComplementarityExplorer() {
  const [s, setS] = useState(I2_DEFAULTS)
  const set = (k: keyof typeof I2_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const r = combinationValue(s.a, s.b, s.al, s.be, s.g, s.ca, s.cb)
  const bestSingle = Math.max(r.net_only_a, r.net_only_b)
  const series = useMemo(() => {
    const pts: [number, number][] = []
    for (let i = 0; i <= 100; i++) {
      const g = Number((-0.5 + i / 100).toFixed(2))
      pts.push([g, combinationValue(s.a, s.b, s.al, s.be, g, s.ca, s.cb).net_both])
    }
    return pts
  }, [s.a, s.b, s.al, s.be, s.ca, s.cb])
  const star = r.breakeven_gamma
  return (
    <Figure
      idPrefix="kmot-i2"
      number={NUM['complementarity-explorer']}
      kind="Interactive"
      title="Complements, not collections: when one skill raises another’s value"
      evidence={['FORMAL MODEL']}
      note={
        <Footnote>
          Equation 2: V = αa + βb + γab, net = V − learning costs; γ* is the interaction at which learning both only matches the better
          single skill. Defaults are the article’s example (a = b = 10, α = β = 5, costs 40 and 60). The interaction is assumed
          constant; costs are fixed; values are additive except for the interaction.
        </Footnote>
      }
    >
      <KindBadge>Illustrative model</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I2_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Skill level in A (a)" value={s.a} min={0} max={20} step={1} onChange={set('a')} format={(v) => `level ${v}`} unit="levels" />
        <SliderField label="Skill level in B (b)" value={s.b} min={0} max={20} step={1} onChange={set('b')} format={(v) => `level ${v}`} unit="levels" />
        <SliderField label="Value per level of A (α)" value={s.al} min={0} max={10} step={0.5} onChange={set('al')} format={(v) => trim(v)} unit="per level" />
        <SliderField label="Value per level of B (β)" value={s.be} min={0} max={10} step={0.5} onChange={set('be')} format={(v) => trim(v)} unit="per level" />
        <SliderField label="Interaction (γ)" value={s.g} min={-0.5} max={0.5} step={0.01} onChange={set('g')} format={(v) => fix(v, 2)} unit="per a·b" hint="Above 0: complements. Below 0: substitutes." />
        <SliderField label="Learning cost of A" value={s.ca} min={0} max={200} step={5} onChange={set('ca')} format={(v) => `${v} value units`} unit="value" />
        <SliderField label="Learning cost of B" value={s.cb} min={0} max={200} step={5} onChange={set('cb')} format={(v) => `${v} value units`} unit="value" />
      </ControlGrid>
      <StatGrid cols={4} className="mt-6">
        <Stat label="Value of both (V)" value={trim(r.value)} />
        <Stat label="Synergy γab" value={trim(r.synergy)} />
        <Stat label="Net of both" value={trim(r.net_both)} emphasis={r.net_state === 'WORTH_LEARNING_BOTH'} />
        <Stat label="Net of A only" value={trim(r.net_only_a)} />
        <Stat label="Net of B only" value={trim(r.net_only_b)} />
        <Stat
          label="Break-even interaction γ*"
          value={star === null ? '—' : fix(star, 2)}
          sub={star === null ? 'Undefined when a·b = 0: there is no overlap to value.' : 'Learning both matches the better single skill.'}
        />
        <Stat label="Type" value={<span data-testid="i2-type" data-state={r.state} className="text-lg">{TYPE_WORD[r.state]}</span>} />
        <Stat label="Verdict" value={<span data-testid="i2-verdict" data-state={r.net_state}>{VERDICT_WORD[r.net_state]}</span>} emphasis={r.net_state === 'WORTH_LEARNING_BOTH'} />
      </StatGrid>
      <ChartFrame
        label={`Net value of learning both against the interaction γ from −0.5 to 0.5, with the better single skill at ${trim(bestSingle)}. ${star === null ? 'There is no break-even interaction.' : `The lines cross at γ* = ${fix(star, 2)}.`} The current γ = ${fix(s.g, 2)} gives ${trim(r.net_both)}.`}
        height={(w) => (w < 480 ? 230 : 270)}
      >
        {(w, h) => {
          const m = { l: 52, r: 14, t: 14, b: 36 }
          const ys = series.map((d) => d[1])
          const lo = Math.min(...ys, bestSingle)
          const hi = Math.max(...ys, bestSingle)
          const span = hi - lo || 1
          const x = linear(-0.5, 0.5, m.l, w - m.r)
          const y = linear(lo - span * 0.06, hi + span * 0.06, h - m.b, m.t)
          const pts = series.map(([g, v]) => `${x(g)},${y(v)}`).join(' ')
          return (
            <>
              {niceTicks(lo, hi, 4).map((t) => (
                <g key={`y${t}`}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {trim(t, 1)}
                  </text>
                </g>
              ))}
              {[-0.5, -0.25, 0, 0.25, 0.5].map((t) => (
                <text key={`x${t}`} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {t}
                </text>
              ))}
              <line x1={m.l} x2={w - m.r} y1={y(bestSingle)} y2={y(bestSingle)} className="stroke-ink" strokeDasharray="6 4" strokeWidth={1.75} />
              <polyline points={pts} fill="none" className="stroke-accent" strokeWidth={2.5} />
              {star !== null && star >= -0.5 && star <= 0.5 ? (
                <>
                  <line x1={x(star)} x2={x(star)} y1={m.t} y2={h - m.b} className="stroke-ink-muted" strokeDasharray="2 3" strokeWidth={1} />
                  <circle cx={x(star)} cy={y(bestSingle)} r={5} className="fill-accent stroke-paper" strokeWidth={1.5} />
                  <text x={x(star) + 7} y={m.t + 10} className={NOTE}>
                    γ* = {fix(star, 2)}
                  </text>
                </>
              ) : null}
              <circle cx={x(s.g)} cy={y(r.net_both)} r={4} className="fill-ink stroke-paper" strokeWidth={1.5} />
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                interaction γ
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Net value of learning both' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Best single skill (net)' },
          { swatch: boxSwatch('bg-accent'), label: 'Break-even γ*' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== I3: learning allocation frontier */

const I3_BASE = { T: 1000, pa: 1, pb: 1, be: 0.5, g: 0 }
const I3_PRESETS: Record<string, { pb: number; be: number; g: number; name: string }> = {
  dim: { pb: 1, be: 0.5, g: 0, name: 'Diminishing returns' },
  inc: { pb: 0.6, be: 1.2, g: 0, name: 'Increasing returns' },
  comp: { pb: 0.6, be: 1.2, g: 0.0005, name: 'Increasing returns + complements' },
}
const ALLOC_WORD: Record<AllocationState, string> = {
  SPECIALISE_A: 'Specialise in A',
  SPECIALISE_B: 'Specialise in B',
  SPECIALISE_EITHER: 'Specialise in either',
  COMBINE: 'Combine',
  INDIFFERENT: 'Indifferent',
}
function presetOf(s: typeof I3_BASE): string {
  for (const [k, p] of Object.entries(I3_PRESETS)) if (s.pb === p.pb && s.be === p.be && s.g === p.g) return k
  return 'custom'
}

function LearningAllocationFrontier() {
  const [s, setS] = useState(I3_BASE)
  const set = (k: keyof typeof I3_BASE) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const r = learningAllocation(s.T, s.pa, s.pb, s.be, s.g)
  const best = Math.max(r.value_all_a, r.value_all_b)
  const gain = best > 0 ? r.best_value / best - 1 : null
  const interactionShare =
    s.g > 0 && r.best_value > 0 ? (s.g * Math.max(0, r.best_x) ** s.be * Math.max(0, s.T - r.best_x) ** s.be) / r.best_value : null
  const preset = presetOf(s)
  return (
    <Figure
      idPrefix="kmot-i3"
      number={NUM['learning-allocation-frontier']}
      kind="Interactive"
      title="Depth or breadth? Splitting learning time between two skills"
      evidence={['FORMAL MODEL']}
      note={
        <Footnote>
          Equation 3: skill = hours^β, value V = pₐsₐ + p_b s_b + γ sₐ s_b; the optimum is searched on a grid of 2,000 steps (ties go to
          the smaller share in A). Functional check: with β = 1.2 and B’s price 0.6, γ = 0.0003 keeps the optimum at 100% A while
          γ = 0.0004 moves it to an interior split; the jump lands near 76% A at γ ≈ 0.000334 and the split is 64% at γ = 0.0005. The
          learning curve and prices are invented; no depreciation.
        </Footnote>
      }
    >
      <KindBadge>Illustrative model</KindBadge>
      <Toolbar>
        <Toggle
          label="Preset"
          value={preset}
          onChange={(v) => {
            const p = I3_PRESETS[v]
            if (p) setS((o) => ({ ...o, pb: p.pb, be: p.be, g: p.g }))
          }}
          options={[
            { value: 'dim', label: 'Concave' },
            { value: 'inc', label: 'Convex' },
            { value: 'comp', label: 'Convex + γ' },
          ]}
        />
        <ResetButton onClick={() => setS(I3_BASE)} />
      </Toolbar>
      <p className="-mt-2 mb-5 text-sm text-ink-muted" data-testid="i3-preset-name">
        Preset: {preset === 'custom' ? 'custom values' : I3_PRESETS[preset].name}
      </p>
      <ControlGrid max={3}>
        <SliderField label="Total learning hours (T)" value={s.T} min={100} max={10000} step={100} onChange={set('T')} format={(v) => `${fix(v, 0)} hours`} unit="hours" />
        <SliderField label="Price of skill A (pₐ)" value={s.pa} min={0} max={2} step={0.05} onChange={set('pa')} format={(v) => fix(v, 2)} unit="per unit" />
        <SliderField label="Price of skill B (p_b)" value={s.pb} min={0} max={2} step={0.05} onChange={set('pb')} format={(v) => fix(v, 2)} unit="per unit" />
        <SliderField label="Curvature (β)" value={s.be} min={0.1} max={1.5} step={0.05} onChange={set('be')} format={(v) => fix(v, 2)} hint="Below 1: diminishing returns. Above 1: increasing returns." />
        <SliderField label="Interaction (γ)" value={s.g} min={0} max={0.002} step={0.0001} onChange={set('g')} format={(v) => fix(v, 4)} />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat label="Best share of time in A" value={pct(r.share_a)} emphasis />
        <Stat
          label="Best value"
          value={fix(r.best_value, 2)}
          sub={
            interactionShare !== null
              ? `An interaction that looks tiny in these units supplies ~${fix(interactionShare * 100, 0)}% of value.`
              : undefined
          }
        />
        <Stat label="State" value={<span data-testid="i3-state" data-state={r.state}>{ALLOC_WORD[r.state]}</span>} />
        <Stat label="Value if all time goes to A" value={fix(r.value_all_a, 2)} />
        <Stat label="Value if all time goes to B" value={fix(r.value_all_b, 2)} />
        <Stat label="Gain over the best specialisation" value={gain === null ? '—' : signedPct(gain)} />
      </StatGrid>
      <ChartFrame
        label={`Value against hours given to skill A, from 0 (all B, value ${fix(r.value_all_b, 2)}) to ${fix(s.T, 0)} (all A, value ${fix(r.value_all_a, 2)}). The best split is ${pct(r.share_a)} in A with value ${fix(r.best_value, 2)}; state ${ALLOC_WORD[r.state]}.`}
        height={(w) => (w < 480 ? 240 : 280)}
      >
        {(w, h) => {
          const m = { l: 56, r: 16, t: 20, b: 38 }
          const ys = r.frontier.map((d) => d[1])
          const lo = Math.min(...ys)
          const hi = Math.max(...ys)
          const span = hi - lo || 1
          const x = linear(0, s.T, m.l, w - m.r)
          const y = linear(lo - span * 0.05, hi + span * 0.1, h - m.b, m.t)
          const pts = r.frontier.map(([hh, v]) => `${x(hh)},${y(v)}`).join(' ')
          return (
            <>
              {niceTicks(lo, hi, 4).map((t) => (
                <g key={`y${t}`}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fix(t, 0)}
                  </text>
                </g>
              ))}
              {niceTicks(0, s.T, w < 480 ? 3 : 5).map((t) => (
                <text key={`x${t}`} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {fix(t, 0)}
                </text>
              ))}
              <polyline points={pts} fill="none" className="stroke-accent" strokeWidth={2.5} />
              <circle cx={x(0)} cy={y(r.value_all_b)} r={4} className="fill-ink stroke-paper" strokeWidth={1.5} />
              <circle cx={x(s.T)} cy={y(r.value_all_a)} r={4} className="fill-ink stroke-paper" strokeWidth={1.5} />
              <text x={x(0) + 6} y={y(r.value_all_b) - 8} className={NOTE}>
                all B
              </text>
              <text x={x(s.T) - 6} y={y(r.value_all_a) - 8} textAnchor="end" className={NOTE}>
                all A
              </text>
              <circle cx={x(r.best_x)} cy={y(r.best_value)} r={6} className="fill-accent stroke-paper" strokeWidth={2} />
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                hours given to skill A (the rest go to B)
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Value for every split' },
          { swatch: boxSwatch('bg-accent'), label: 'Best split' },
          { swatch: boxSwatch('bg-ink'), label: 'The two specialisations' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== F6: the Lunar Society network (static) */

const LUNAR_YEARS: Record<string, number> = {
  'John Whitehurst': 1713,
  'Matthew Boulton': 1728,
  'Josiah Wedgwood': 1730,
  'Erasmus Darwin': 1731,
  'Joseph Priestley': 1733,
  'William Small': 1734,
  'James Keir': 1735,
  'James Watt': 1736,
  'William Withering': 1741,
  'Richard Lovell Edgeworth': 1744,
  'Thomas Day': 1748,
  'Samuel Galton': 1753,
}
/** Unique short labels (two people share the initials JW). */
const LUNAR_SHORT: Record<string, string> = {
  'John Whitehurst': 'JWh',
  'Matthew Boulton': 'MB',
  'Josiah Wedgwood': 'JWe',
  'Erasmus Darwin': 'ED',
  'Joseph Priestley': 'JP',
  'William Small': 'WS',
  'James Keir': 'JK',
  'James Watt': 'JWa',
  'William Withering': 'WWi',
  'Richard Lovell Edgeworth': 'RE',
  'Thomas Day': 'TD',
  'Samuel Galton': 'SG',
}

function LunarNetworkDiagram() {
  const [ref, width] = useContainerWidth()
  const members = graphData.lunar_members_SOURCE_DATA.members
  const n = members.length
  const pairs = comb(n, 2)
  const wide = width >= 480
  const pad = wide ? 170 : 34
  const R = Math.max(64, Math.min((width - 2 * pad) / 2, wide ? 160 : 130))
  const H = Math.round(2 * R + 80)
  const cx = width / 2
  const cy = H / 2
  const pos = members.map((_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n
    return { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a), c: Math.cos(a), s: Math.sin(a) }
  })
  const links: [number, number][] = []
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) links.push([i, j])
  const label = `Twelve names around a circle, every pair joined: ${pairs} links. ${members.map((m) => `${m} (${LUNAR_YEARS[m]})`).join('; ')}.`
  return (
    <Figure
      idPrefix="kmot-lunar"
      number={NUM['lunar-network-diagram']}
      title="Twelve Lunar men, every pair joined: 66 possible links"
      evidence={['EMPIRICAL', 'FORMAL MODEL']}
      note={
        <>
          Names and birth years: Uglow’s list of the principal Lunar men, in order of age. The links are the pair count n(n − 1)/2 = {n} × {n - 1} ÷ 2 = {pairs}:
          potential channels, not recorded conversations.
        </>
      }
    >
      <KindBadge>Source data (names) + identity (pair count)</KindBadge>
      <div ref={ref} className="w-full">
        <svg width={width} height={H} viewBox={`0 0 ${width} ${H}`} role="img" aria-label={label} className="block max-w-full">
          {links.map(([i, j]) => (
            <line key={`${i}-${j}`} x1={pos[i].x} y1={pos[i].y} x2={pos[j].x} y2={pos[j].y} className="stroke-ink-muted" strokeOpacity={0.28} strokeWidth={1} />
          ))}
          <rect x={cx - 52} y={cy - 22} width={104} height={44} rx={3} className="fill-paper stroke-line" strokeWidth={1} />
          <text x={cx} y={cy - 4} textAnchor="middle" className="fill-ink text-[15px] font-semibold">
            {pairs} links
          </text>
          <text x={cx} y={cy + 14} textAnchor="middle" className={TICK}>
            {n}·{n - 1}/2
          </text>
          {members.map((m, i) => {
            const p = pos[i]
            const anchor = p.c > 0.25 ? 'start' : p.c < -0.25 ? 'end' : 'middle'
            const off = wide ? 12 : 11
            const tx = p.x + p.c * off
            const ty = p.y + p.s * off + (Math.abs(p.s) > 0.9 ? (p.s > 0 ? 10 : -4) : 4)
            return (
              <g key={m}>
                <circle cx={p.x} cy={p.y} r={6} className="fill-accent stroke-paper" strokeWidth={1.5} />
                {wide ? (
                  <text x={tx} y={ty - 6} textAnchor={anchor} className="fill-ink text-[12px]">
                    {m}
                    <tspan x={tx} dy={14} className="fill-ink-muted">
                      b. {LUNAR_YEARS[m]}
                    </tspan>
                  </text>
                ) : (
                  <text x={tx} y={ty} textAnchor={anchor} className="fill-ink text-[12px] font-semibold">
                    {LUNAR_SHORT[m]}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
        {!wide ? (
          <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-1 text-sm text-ink-muted min-[380px]:grid-cols-2" aria-hidden="true">
            {members.map((m) => (
              <li key={m}>
                <span className="font-mono font-semibold text-ink">{LUNAR_SHORT[m]}</span> {m} ({LUNAR_YEARS[m]})
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Figure>
  )
}

/* =========================================================== I4: recombination calculator */

const I4_DEFAULTS = { n: 12, p: 0.05, H: 2000, h: 250, mode: 'mind' }

function RecombinationCalculator() {
  const [s, setS] = useState(I4_DEFAULTS)
  const set = (k: keyof typeof I4_DEFAULTS) => (v: number | string) => setS((o) => ({ ...o, [k]: v }))
  const club = s.mode === 'club'
  const hh = club ? 0 : s.h
  const r = recombination(s.n, s.p, s.H, hh)
  const N = s.n > 60 ? 200 : 60
  const series = useMemo(() => {
    const out: { n: number; e: number; pairs: number }[] = []
    for (let m = 0; m <= N; m++) {
      const q = recombination(m, s.p, s.H, hh)
      out.push({ n: m, e: q.expected_fruitful, pairs: q.pairs })
    }
    return out
  }, [N, s.p, s.H, hh])
  return (
    <Figure
      idPrefix="kmot-i4"
      number={NUM['recombination-calculator']}
      kind="Interactive"
      title="Recombination: pairs grow with breadth, depth caps what they yield"
      evidence={['FORMAL MODEL']}
      note={
        <Footnote>
          Equations 4–5: pairs = n(n − 1)/2 (an identity). With a fixed learning budget H spread evenly, each skill has depth H/n and a pair
          is fruitful with probability p·q², q = d/(d + h); expected fruitful pairs approach the ceiling pH²/(2h²). Pairs are possible
          combinations, not observed ones. Even spreading, independent pairs, invented p and h.
        </Footnote>
      }
    >
      <KindBadge>Identity (pairs) · Illustrative model (yield)</KindBadge>
      <Toolbar>
        <Toggle
          label="A club of experts (no dilution)"
          value={s.mode}
          onChange={set('mode')}
          options={[
            { value: 'mind', label: 'One mind' },
            { value: 'club', label: 'Club of experts' },
          ]}
        />
        <ResetButton onClick={() => setS(I4_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={2}>
        <SliderField label="Number of skills (n)" value={s.n} min={0} max={200} step={1} onChange={set('n')} format={(v) => `${v} skills`} unit="skills" />
        <SliderField label="Chance a pair is fruitful (p)" value={s.p} min={0} max={1} step={0.01} onChange={set('p')} format={(v) => pct(v, 0)} inputScale={100} unit="%" />
        <SliderField label="Learning budget (H)" value={s.H} min={100} max={10000} step={100} onChange={set('H')} format={(v) => `${fix(v, 0)} hours`} unit="hours" />
        <SliderField
          label="Depth at which a skill is half useful (h)"
          value={s.h}
          min={0}
          max={2000}
          step={10}
          onChange={set('h')}
          format={(v) => `${fix(v, 0)} hours`}
          unit="hours"
          hint={club ? 'Ignored while the club of experts toggle is on (h = 0).' : undefined}
        />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat label="Possible pairs" value={fix(r.pairs, 0)} />
        <Stat label="New pairs from the next skill" value={`+${fix(r.added_by_next, 0)}`} />
        <Stat label="Depth quality q" value={fix(r.depth_quality, 2)} sub={club ? 'Each member keeps full depth: q = 1.' : 'Depth ÷ (depth + h), depth = H/n.'} />
        <Stat label="Expected fruitful pairs" value={fix(r.expected_fruitful, 3)} emphasis />
        <Stat label="Ceiling pH²/(2h²)" value={r.limit === null ? 'No ceiling' : trim(r.limit, 3)} sub={r.limit === null ? 'Pairs, and yield, grow without limit.' : 'The most one mind’s breadth can yield.'} />
        <Stat label="Share of the ceiling" value={r.share_of_limit === null ? '—' : pct(r.share_of_limit)} sub={<span data-testid="i4-state" data-state={r.state}>{r.state === 'DILUTION' ? 'Depth is diluted by breadth.' : 'No dilution.'}</span>} />
      </StatGrid>
      <ChartFrame
        label={`Expected fruitful pairs against the number of skills from 0 to ${N}${r.limit !== null ? `, rising toward the ceiling ${trim(r.limit, 3)}` : ', with no ceiling'}; a second line shows the number of possible pairs on a log axis. At n = ${s.n}: ${fix(r.pairs, 0)} pairs, ${fix(r.expected_fruitful, 3)} expected fruitful.`}
        height={(w) => (w < 480 ? 250 : 290)}
      >
        {(w, h) => {
          const m = { l: 46, r: w < 480 ? 40 : 52, t: 14, b: 36 }
          const maxE = Math.max(...series.map((d) => d.e), r.limit ?? 0, 0.1)
          const hi = maxE * 1.1
          const maxPairs = Math.max(10, ...series.map((d) => d.pairs))
          const x = linear(0, N, m.l, w - m.r)
          const y = linear(0, hi, h - m.b, m.t)
          const lp = (v: number) => h - m.b - (Math.log10(Math.max(1, v)) / Math.log10(maxPairs)) * (h - m.b - m.t)
          const pe = series.map((d) => `${x(d.n)},${y(d.e)}`).join(' ')
          const pp = series.filter((d) => d.pairs >= 1).map((d) => `${x(d.n)},${lp(d.pairs)}`).join(' ')
          const pairTicks = [1, 10, 100, 1000, 10000].filter((t) => t <= maxPairs)
          return (
            <>
              {niceTicks(0, hi, 4).map((t) => (
                <g key={`y${t}`}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {trim(t, 2)}
                  </text>
                </g>
              ))}
              {pairTicks.map((t) => (
                <text key={`p${t}`} x={w - m.r + 6} y={lp(t)} dominantBaseline="middle" className={TICK}>
                  {fix(t, 0)}
                </text>
              ))}
              {niceTicks(0, N, w < 480 ? 3 : 6).map((t) => (
                <text key={`x${t}`} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {t}
                </text>
              ))}
              {r.limit !== null ? (
                <>
                  <line x1={m.l} x2={w - m.r} y1={y(r.limit)} y2={y(r.limit)} className="stroke-ink" strokeDasharray="6 4" strokeWidth={1.75} />
                  <text x={m.l + 6} y={y(r.limit) - 6} className={NOTE}>
                    ceiling {trim(r.limit, 3)}
                  </text>
                </>
              ) : null}
              <polyline points={pp} fill="none" className="stroke-ink-muted" strokeDasharray="2 3" strokeWidth={1.75} />
              <polyline points={pe} fill="none" className="stroke-accent" strokeWidth={2.5} />
              <line x1={x(s.n)} x2={x(s.n)} y1={m.t} y2={h - m.b} className="stroke-ink-muted" strokeDasharray="2 3" strokeWidth={1} />
              <circle cx={x(s.n)} cy={y(r.expected_fruitful)} r={5} className="fill-accent stroke-paper" strokeWidth={1.5} />
              <text x={m.l} y={h - 4} className={AXIS_LABEL}>
                number of skills n
              </text>
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                pairs (log axis, right)
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Expected fruitful pairs (left axis)' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Ceiling' },
          { swatch: lineSwatch('stroke-ink-muted', '2 3'), label: 'Possible pairs (log axis, right)' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== I5: weakest link calculator */

const I5_DEFAULTS = { k: 3, q: [0.9, 0.9, 0.5, 0.9, 0.9, 0.9], step: 10, par: 'off', pi: 3 }

function WeakestLinkCalculator() {
  const [s, setS] = useState(I5_DEFAULTS)
  const qs = s.q.slice(0, s.k)
  const r = weakestLink(qs, s.step / 100)
  const pi = Math.min(s.pi, s.k)
  const parOn = s.par === 'on'
  const parP = qs.reduce((acc, q, j) => acc * (j === pi - 1 ? parallelSuccess(q, 2) : q), 1)
  const fixP = r.success + r.gains[pi - 1]
  const setQ = (i: number) => (v: number) => setS((o) => ({ ...o, q: o.q.map((q, j) => (j === i ? v : q)) }))
  return (
    <Figure
      idPrefix="kmot-i5"
      number={NUM['weakest-link-calculator']}
      kind="Interactive"
      title="The weakest link: where improvement pays most"
      evidence={['FORMAL MODEL']}
      note={
        <Footnote>
          Equation 6: project success P = q₁q₂…qₖ; the gain from raising one component equals the product of all the others times the
          improvement, so it is largest at the weakest component. Ties go to the lowest index. Optional parallel attempts follow
          Ramo’s idea: two independent tries at component i succeed with 1 − (1 − q)². Components are independent and all essential.
        </Footnote>
      }
    >
      <KindBadge>Illustrative model</KindBadge>
      <Toolbar>
        <Toggle
          label="Run two parallel attempts on component i (costs two attempts)"
          value={s.par}
          onChange={(v) => setS((o) => ({ ...o, par: v }))}
          options={[
            { value: 'off', label: 'One attempt' },
            { value: 'on', label: 'Two attempts' },
          ]}
        />
        <ResetButton onClick={() => setS(I5_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Number of components (k)" value={s.k} min={1} max={6} step={1} onChange={(v) => setS((o) => ({ ...o, k: v }))} format={(v) => `${v} components`} unit="components" />
        {qs.map((q, i) => (
          <SliderField key={i} label={`Quality of component ${i + 1}`} value={q} min={0} max={1} step={0.01} onChange={setQ(i)} format={(v) => pct(v, 0)} inputScale={100} unit="%" />
        ))}
        <SliderField label="Improvement step" value={s.step} min={0} max={50} step={1} onChange={(v) => setS((o) => ({ ...o, step: v }))} format={(v) => `${v} percentage points`} unit="points" />
        {parOn ? (
          <SliderField label="Component to attempt twice (i)" value={pi} min={1} max={s.k} step={1} onChange={(v) => setS((o) => ({ ...o, pi: Math.min(v, o.k) }))} format={(v) => `component ${v}`} unit="i" />
        ) : null}
      </ControlGrid>
      <StatGrid cols={4} className="mt-6">
        <Stat label="Project success" value={<span data-testid="i5-success">{pct(r.success)}</span>} emphasis />
        <Stat label="Average quality" value={pct(r.average_quality)} />
        <Stat label="Best to improve" value={`Component ${r.best_index + 1}`} sub={`+${fix(r.gains[r.best_index] * 100, 1)} points of success`} />
        <Stat label="Weakest component" value={`Component ${r.weakest_index + 1}`} sub={pct(qs[r.weakest_index], 0)} />
        {parOn ? (
          <>
            <Stat label={`Two attempts on component ${pi}`} value={<span data-testid="i5-parallel">{pct(parP, 2)}</span>} sub="Costs two attempts." emphasis />
            <Stat label={`Improve component ${pi} by ${s.step} points`} value={<span data-testid="i5-fix">{pct(fixP, 2)}</span>} sub="One attempt, better quality." />
          </>
        ) : null}
      </StatGrid>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full text-left text-sm" data-testid="i5-table">
          <caption className="sr-only">Gain in project success from improving each component by {s.step} percentage points</caption>
          <thead>
            <tr className="border-b border-line-strong text-ink-muted">
              <th className="py-1.5 pr-3 font-normal">Component</th>
              <th className="py-1.5 pr-3 font-normal">Quality</th>
              <th className="py-1.5 pr-3 font-normal">Gain (points)</th>
              <th className="py-1.5 font-normal">Note</th>
            </tr>
          </thead>
          <tbody>
            {qs.map((q, i) => (
              <tr key={i} className={i === r.best_index ? 'bg-accent-soft' : undefined}>
                <td className="py-1.5 pr-3 text-ink">{i + 1}</td>
                <td className="py-1.5 pr-3 text-ink">{pct(q, 0)}</td>
                <td className="py-1.5 pr-3 text-ink" data-testid={`i5-gain-${i + 1}`}>
                  +{fix(r.gains[i] * 100, 1)}
                </td>
                <td className="py-1.5 text-ink-muted">{[i === r.best_index ? 'best to improve' : '', i === r.weakest_index ? 'weakest' : ''].filter(Boolean).join(', ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ChartFrame
        label={`Quality of each component with the gain from improving it by ${s.step} points: ${qs.map((q, i) => `component ${i + 1} ${pct(q, 0)}, gain ${fix(r.gains[i] * 100, 1)} points`).join('; ')}. Project success ${pct(r.success)}.`}
        height={(w) => (qs.length + 1) * (w < 480 ? 44 : 32) + 12}
      >
        {(w) => {
          const narrow = w < 480
          const rowH = narrow ? 44 : 32
          const labelW = narrow ? 0 : 130
          const m = { l: labelW + 6, r: 10, t: 6 }
          const x = linear(0, 1, m.l, w - m.r)
          const rows = [
            ...qs.map((q, i) => ({ label: `Component ${i + 1}`, v: q, txt: `${pct(q, 0)} · +${fix(r.gains[i] * 100, 1)} pts`, cls: i === r.best_index ? 'fill-accent' : 'fill-accent/35' })),
            { label: 'Project success', v: r.success, txt: pct(r.success), cls: 'fill-ink' },
          ]
          return (
            <>
              {rows.map((row, i) => {
                const yTop = m.t + i * rowH
                const barY = narrow ? yTop + 18 : yTop + 4
                const bw = Math.max(1.5, x(row.v) - m.l)
                const tw = row.txt.length * 6.6 + 8
                const inside = m.l + bw + 6 + tw > w - 2 && bw > tw + 8
                return (
                  <g key={row.label}>
                    {narrow ? (
                      <text x={m.l} y={yTop + 12} className={TICK}>
                        {row.label}
                      </text>
                    ) : (
                      <text x={m.l - 8} y={barY + 11} textAnchor="end" dominantBaseline="middle" className={TICK}>
                        {row.label}
                      </text>
                    )}
                    <rect x={m.l} y={barY} width={bw} height={22} rx={2} className={row.cls} />
                    <text
                      x={inside ? m.l + bw - 6 : m.l + bw + 6}
                      y={barY + 11}
                      textAnchor={inside ? 'end' : 'start'}
                      dominantBaseline="middle"
                      className={inside && row.cls !== 'fill-accent/35' ? 'fill-paper text-[12px]' : 'fill-ink text-[12px]'}
                    >
                      {row.txt}
                    </text>
                  </g>
                )
              })}
            </>
          )
        }}
      </ChartFrame>
    </Figure>
  )
}

/* =========================================================== I6: team coordination calculator */

const I6_DEFAULTS = { n: 10, d: 10, c: 1, io: 0, F: 15 }
const TEAM_WORD: Record<TeamState, string> = {
  LIMITED: 'Limited by coordination',
  NO_COORDINATION_LIMIT: 'No coordination limit',
  AT_SEARCH_LIMIT: 'At the search limit',
}

function TeamCoordinationCalculator() {
  const [s, setS] = useState(I6_DEFAULTS)
  const set = (k: keyof typeof I6_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const r = teamValue(s.n, s.d, s.c, s.io, s.F)
  const base = teamValue(s.n, s.d, s.c)
  const tie = r.best_n !== null && r.best_n < 200 && r.best_value !== null && Math.abs(teamValue(r.best_n + 1, s.d, s.c, s.io, s.F).value - r.best_value) < 1e-9
  const N = useMemo(() => {
    const stars = [base.n_star_continuous, r.n_star_continuous].filter((v): v is number => v !== null)
    return Math.min(200, Math.max(30, Math.ceil(1.4 * Math.max(0, ...stars))))
  }, [base.n_star_continuous, r.n_star_continuous])
  const curves = useMemo(() => {
    const a: [number, number][] = []
    const b: [number, number][] = []
    for (let m = 1; m <= N; m++) {
      a.push([m, teamValue(m, s.d, s.c).value])
      b.push([m, teamValue(m, s.d, s.c, s.io, s.F).value])
    }
    return { a, b }
  }, [N, s.d, s.c, s.io, s.F])
  const ioPreset = s.io === 0 ? 'none' : s.io === 0.5 ? 'half' : 'custom'
  const bestWord =
    r.state === 'LIMITED' ? String(r.best_n) : r.state === 'AT_SEARCH_LIMIT' ? '200+ (beyond the calculator’s range)' : '—'
  return (
    <Figure
      idPrefix="kmot-i6"
      number={NUM['team-coordination-calculator']}
      kind="Interactive"
      title="Specialists, channels and the integrator"
      evidence={['FORMAL MODEL']}
      note={
        <Footnote>
          Equation 7: V(n) = nd − (1 − ι)c·n(n − 1)/2 − F (F only if ι &gt; 0); the continuous optimum is d/c<sub>eff</sub> + ½. Channel counts
          are counts of possible channels in model units, not measured productivity. Specialists are identical and every pair communicates; real
          organisations cut channels with hierarchy and modules. The article derives when an integrator pays (Equation 8); here ι is an
          input.
        </Footnote>
      }
    >
      <KindBadge>Illustrative model</KindBadge>
      <Toolbar>
        <Toggle
          label="Integrator preset"
          value={ioPreset}
          onChange={(v) => setS((o) => ({ ...o, io: v === 'half' ? 0.5 : 0 }))}
          options={[
            { value: 'none', label: 'No integrator' },
            { value: 'half', label: 'Integrator 50%' },
          ]}
        />
        <ResetButton onClick={() => setS(I6_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Team size (n)" value={s.n} min={1} max={60} step={1} onChange={set('n')} format={(v) => `${v} specialists`} unit="people" />
        <SliderField label="Value per specialist (d)" value={s.d} min={0} max={50} step={1} onChange={set('d')} format={(v) => `${v} value units`} unit="value" />
        <SliderField label="Cost per channel (c)" value={s.c} min={0} max={5} step={0.1} onChange={set('c')} format={(v) => fix(v, 1)} unit="per channel" />
        <SliderField label="Integrator’s cut in channel cost (ι)" value={s.io} min={0} max={1} step={0.05} onChange={set('io')} format={(v) => pct(v, 0)} inputScale={100} unit="%" />
        <SliderField label="Integrator’s fixed cost (F)" value={s.F} min={0} max={100} step={1} onChange={set('F')} format={(v) => `${v} value units`} unit="value" hint={s.io > 0 ? undefined : 'Paid only when the integrator cuts channel cost (ι > 0).'} />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat label="Team value V(n)" value={trim(r.value)} emphasis />
        <Stat label="Possible channels" value={fix(r.channels, 0)} sub="n(n − 1)/2, in model units." />
        <Stat label="State" value={<span data-testid="i6-state" data-state={r.state} className="text-lg">{TEAM_WORD[r.state]}</span>} />
        <Stat
          label="Best team size"
          value={<span data-testid="i6-best-n">{bestWord}</span>}
          sub={
            r.state === 'AT_SEARCH_LIMIT'
              ? 'The search stops at 200; the continuous optimum is larger. 200 is not the optimum.'
              : r.state === 'NO_COORDINATION_LIMIT'
                ? 'Channels cost nothing, so value grows with every specialist.'
                : tie
                  ? `Ties with ${(r.best_n as number) + 1} specialists (same value).`
                  : undefined
          }
        />
        <Stat label="Value at the best size" value={r.best_value === null || r.state === 'AT_SEARCH_LIMIT' ? '—' : trim(r.best_value)} />
        <Stat label="Continuous optimum d/c + ½" value={r.n_star_continuous === null ? '—' : trim(r.n_star_continuous, 1)} sub="With the integrator: c is replaced by (1 − ι)c." />
      </StatGrid>
      <p className="mt-4 text-sm text-ink-muted">
        From the article: Prony’s 84-person hierarchy has {fix(comb(84, 2), 0)} possible mesh channels against about 133 along a tree of
        reporting lines (an assumption). Possible channels, not measured ones.
      </p>
      <ChartFrame
        label={`Team value against team size from 1 to ${N}. ${r.best_n !== null && r.state === 'LIMITED' ? `Best size ${r.best_n}, value ${trim(r.best_value as number)}.` : 'There is no interior optimum in range.'} At n = ${s.n} the value is ${trim(r.value)}.`}
        height={(w) => (w < 480 ? 240 : 280)}
      >
        {(w, h) => {
          const m = { l: 52, r: 16, t: 14, b: 38 }
          const all = [...curves.a, ...(s.io > 0 ? curves.b : [])].map((d) => d[1])
          const lo = Math.min(0, ...all)
          const hi = Math.max(0, ...all)
          const span = hi - lo || 1
          const x = linear(1, N, m.l, w - m.r)
          const y = linear(lo - span * 0.05, hi + span * 0.08, h - m.b, m.t)
          const line = (pts: [number, number][]) => pts.map(([a, v]) => `${x(a)},${y(v)}`).join(' ')
          return (
            <>
              {niceTicks(lo, hi, 4).map((t) => (
                <g key={`y${t}`}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fix(t, 0)}
                  </text>
                </g>
              ))}
              {niceTicks(1, N, w < 480 ? 3 : 6).map((t) => (
                <text key={`x${t}`} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {t}
                </text>
              ))}
              <polyline points={line(curves.a)} fill="none" className="stroke-ink" strokeDasharray="6 4" strokeWidth={2} />
              {s.io > 0 ? <polyline points={line(curves.b)} fill="none" className="stroke-accent" strokeWidth={2.5} /> : null}
              {base.state === 'LIMITED' && base.best_n !== null ? <circle cx={x(base.best_n)} cy={y(base.best_value as number)} r={5} className="fill-ink stroke-paper" strokeWidth={1.5} /> : null}
              {s.io > 0 && r.state === 'LIMITED' && r.best_n !== null ? <circle cx={x(r.best_n)} cy={y(r.best_value as number)} r={6} className="fill-accent stroke-paper" strokeWidth={2} /> : null}
              {s.n <= N ? <circle cx={x(s.n)} cy={y(r.value)} r={4} className="fill-paper stroke-ink" strokeWidth={2} /> : null}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                team size n
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'No integrator' },
          ...(s.io > 0 ? [{ swatch: lineSwatch('stroke-accent'), label: 'With the integrator set above' }] : []),
          { swatch: boxSwatch('bg-accent'), label: 'Best size (marker)' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== cover */

export function KnowingMoreThanOneThingCover() {
  const W = 960
  const H = 400
  const s = 26
  const g = 10
  const cells: ReactNode[] = []
  for (let i = 0; i < 24; i++)
    for (let j = 0; j < 9; j++)
      cells.push(<rect key={`${i}-${j}`} x={60 + i * (s + g)} y={22 + j * (s + g)} width={s} height={s} className="fill-none stroke-line-strong" strokeWidth={1.2} />)
  return (
    <figure className="mb-10">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="kmot-cover-desc" className="block h-auto w-full rounded-sm border border-line bg-paper">
        <desc id="kmot-cover-desc">Two overlapping squares with a highlighted overlap.</desc>
        {cells}
        <rect x={290} y={60} width={250} height={250} className="fill-ink/10 stroke-ink" strokeWidth={2} />
        <rect x={420} y={150} width={250} height={250 - 20} className="fill-ink-muted/15 stroke-ink" strokeWidth={2} />
        <rect x={420} y={150} width={120} height={160} className="fill-accent" />
        <text x={300} y={84} className="fill-ink font-mono" fontSize={16}>
          field A
        </text>
        <text x={660} y={392} textAnchor="end" className="fill-ink font-mono" fontSize={16}>
          field B
        </text>
        <text x={480} y={236} textAnchor="middle" className="fill-paper font-mono" fontSize={16}>
          γab
        </text>
      </svg>
      <figcaption className="mt-2 text-sm text-ink-faint">Cover: the value of knowing two things lives in the overlap.</figcaption>
    </figure>
  )
}

/* =========================================================== dispatch */

export function KnowingMoreThanOneThingVisual({ id }: { id: string }) {
  switch (id) {
    case 'specialist-integrator-diagram':
      return <SpecialistIntegratorDiagram />
    case 'babbage-pin-chart':
      return <BabbagePinChart />
    case 'babbage-pin-calculator':
      return <BabbagePinCalculator />
    case 'complementarity-explorer':
      return <ComplementarityExplorer />
    case 'learning-allocation-frontier':
      return <LearningAllocationFrontier />
    case 'lunar-network-diagram':
      return <LunarNetworkDiagram />
    case 'recombination-calculator':
      return <RecombinationCalculator />
    case 'weakest-link-calculator':
      return <WeakestLinkCalculator />
    case 'team-coordination-calculator':
      return <TeamCoordinationCalculator />
    default:
      return null
  }
}
