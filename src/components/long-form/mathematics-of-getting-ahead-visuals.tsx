import { useId, useMemo, useState, type ReactNode } from 'react'
import {
  cashConversion,
  cournotFreeEntry,
  earningsPerHour,
  experimentsToHit,
  fastlaneValue,
  freeEntry,
  freedomNumber,
  longTermGame,
  operatingLeverage,
  presellValue,
  skillStock,
  slowlaneWealth,
  unitsNeeded,
  type BlindDecision,
  type GameState,
  type PresellState,
} from '@/lib/mathematics-of-getting-ahead-math'
import graphData from '@/content/articles/data/mathematics-of-getting-ahead-graph-data.json'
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
import { MATHEMATICS_OF_GETTING_AHEAD_FIGURE_NUMBERS as NUM } from './mathematics-of-getting-ahead-visual-ids'

/**
 * Native figures and calculators for "The Mathematics of Getting Ahead".
 * Every calculator number is computed live from src/lib/mathematics-of-getting-ahead-math.ts, which is checked case
 * by case against the private Python reference model (72-case parity fixture). All inputs are ILLUSTRATIVE: none is a
 * prediction of any individual's results, and the sources contain no failure rates. Static figures are drawn from
 * graph-data.json (generated from the same Python model).
 */

/* ----------------------------------------------------------------------------- formatting */

const MINUS = '−'
const withSep = (v: number, dp: number) =>
  Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: dp, maximumFractionDigits: dp })
const signed = (v: number, s: string) => (v < 0 && Number(s.replace(/[,.]/g, '').replace(/0/g, '')) !== 0 ? MINUS + s : s)

/** Currency-neutral money: thousands separators, 2 dp below 10,000 (none when the amount is whole) and 0 dp from 10,000; true minus sign. */
export function fmtMoney(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (Math.abs(v) >= 1e9) return signed(v, `${withSep(Math.abs(v) / 1e9, 2)} billion`)  // extreme slider settings
  const dp = Math.abs(v) < 10000 && Math.abs(v - Math.round(v)) >= 0.005 ? 2 : 0
  return signed(v, withSep(v, dp))
}
/** Whole counts (units, firms) with separators. */
export function fmtInt(v: number): string {
  if (!Number.isFinite(v)) return '—'
  return signed(v, withSep(Math.round(v), 0))
}
const fmtDec = (v: number, dp: number) => (Number.isFinite(v) ? signed(v, withSep(v, dp)) : '—')
const fmtRate = (v: number) => fmtDec(v, 2)
const fmtPctD = (v: number, dp = 1) => `${(v * 100).toFixed(dp)}%`
const fmtPctField = (v: number) => fmtPctD(v, 2)
const fmtPct0 = (v: number) => fmtPctD(v, 0)

/** Compact axis labels: 950, 1.5k, 260k, 2.68M. */
export function fmtShort(v: number): string {
  if (!Number.isFinite(v)) return '—'
  const a = Math.abs(v)
  const sign = v < 0 ? MINUS : ''
  const trim = (x: number, dp: number) => x.toFixed(dp).replace(/\.?0+$/, '')
  if (a >= 1e6) return `${sign}${trim(a / 1e6, 2)}M`
  if (a >= 1e4) return `${sign}${Math.round(a / 1e3)}k`
  if (a >= 1e3) return `${sign}${trim(a / 1e3, 1)}k`
  return `${sign}${trim(a, 1)}`
}

const DISCLAIMER =
  'Illustrative inputs; not a prediction of any individual’s results. The sources contain no failure rates.'

/** Inline badge stating what kind of numbers a figure shows. */
function KindBadge({ children }: { children: ReactNode }) {
  return (
    <p className="label-mono mb-4 inline-block rounded-sm border border-line-strong px-2 py-1 text-ink-muted">{children}</p>
  )
}
function Toolbar({ children }: { children: ReactNode }) {
  return <div className="mb-5 flex flex-wrap items-center gap-3">{children}</div>
}
function PanelTitle({ children }: { children: ReactNode }) {
  return <h4 className="label-mono mb-3 text-ink">{children}</h4>
}
/** Two panels side by side from 60rem of the figure's own width, stacked below. */
function PanelPair({ children }: { children: ReactNode }) {
  return (
    <div className="@container">
      <div className="grid grid-cols-1 gap-x-10 gap-y-8 @min-[60rem]:grid-cols-2">{children}</div>
    </div>
  )
}
/** A result card whose value carries a state attribute for tests and assistive tech. */
function StateValue({ id, state, children }: { id: string; state: string; children: ReactNode }) {
  return (
    <span data-testid={id} data-state={state}>
      {children}
    </span>
  )
}

/* ----------------------------------------------------------------------------- shared line chart */

type Pt = [number, number | null]
type Series = { pts: Pt[]; cls: string; dash?: string; w?: number; axis?: 'y2' }
type HLine = { y: number; cls: string; dash?: string; label?: string; side?: 'left' | 'right' }
type VLine = { x: number; cls: string; dash?: string; label?: string }
type Dot = { x: number; y: number; cls: string; axis?: 'y2'; label?: string }

function pathFrom(pts: Pt[], px: (x: number) => number, py: (y: number) => number): string {
  let d = ''
  let pen = false
  for (const [x, y] of pts) {
    if (y === null || !Number.isFinite(y)) {
      pen = false
      continue
    }
    d += `${pen ? 'L' : 'M'}${px(x).toFixed(1)} ${py(y).toFixed(1)} `
    pen = true
  }
  return d.trim()
}

/** Generic responsive line chart (CSS-pixel SVG, theme tokens only). Values outside the y range are clipped. */
function LineChart({
  label,
  series,
  x,
  y,
  y2,
  xTicks,
  yTicks,
  y2Ticks,
  xFmt = fmtShort,
  yFmt = fmtShort,
  y2Fmt = fmtShort,
  xLabel,
  hlines = [],
  vlines = [],
  dots = [],
  height = (w) => (w < 480 ? 230 : 280),
}: {
  label: string
  series: Series[]
  x: [number, number]
  y: [number, number]
  y2?: [number, number]
  xTicks?: number[]
  yTicks?: number[]
  y2Ticks?: number[]
  xFmt?: (v: number) => string
  yFmt?: (v: number) => string
  y2Fmt?: (v: number) => string
  xLabel?: string
  hlines?: HLine[]
  vlines?: VLine[]
  dots?: Dot[]
  height?: (w: number) => number
}) {
  const clipId = `clip-${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <ChartFrame label={label} height={height}>
      {(w, h) => {
        const m = { l: 52, r: y2 ? 44 : 16, t: 14, b: xLabel ? 44 : 30 }
        const px = linear(x[0], x[1], m.l, w - m.r)
        const py = linear(y[0], y[1], h - m.b, m.t)
        const py2 = y2 ? linear(y2[0], y2[1], h - m.b, m.t) : py
        const xt = xTicks ?? niceTicks(x[0], x[1], w < 480 ? 3 : 5)
        const yt = yTicks ?? niceTicks(y[0], y[1], 4)
        const y2t = y2 ? (y2Ticks ?? niceTicks(y2[0], y2[1], 4)) : []
        return (
          <>
            <defs>
              <clipPath id={clipId}>
                <rect x={m.l} y={m.t} width={Math.max(0, w - m.l - m.r)} height={Math.max(0, h - m.t - m.b)} />
              </clipPath>
            </defs>
            {yt.map((t) => (
              <g key={`y${t}`}>
                <line x1={m.l} x2={w - m.r} y1={py(t)} y2={py(t)} className={t === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={1} />
                <text x={m.l - 6} y={py(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                  {yFmt(t)}
                </text>
              </g>
            ))}
            {y2t.map((t) => (
              <text key={`y2${t}`} x={w - m.r + 6} y={py2(t)} textAnchor="start" dominantBaseline="middle" className={TICK}>
                {y2Fmt(t)}
              </text>
            ))}
            {xt.map((t) => (
              <text key={`x${t}`} x={px(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                {xFmt(t)}
              </text>
            ))}
            {xLabel ? (
              <text x={(m.l + w - m.r) / 2} y={h - 6} textAnchor="middle" className={AXIS_LABEL}>
                {xLabel}
              </text>
            ) : null}
            <g clipPath={`url(#${clipId})`}>
              {vlines.map((v, i) => (
                <line key={`v${i}`} x1={px(v.x)} x2={px(v.x)} y1={m.t} y2={h - m.b} className={v.cls} strokeDasharray={v.dash} strokeWidth={1.5} />
              ))}
              {hlines.map((l, i) => (
                <line key={`h${i}`} x1={m.l} x2={w - m.r} y1={py(l.y)} y2={py(l.y)} className={l.cls} strokeDasharray={l.dash} strokeWidth={1.5} />
              ))}
              {series.map((s, i) => (
                <path
                  key={i}
                  d={pathFrom(s.pts, px, s.axis === 'y2' ? py2 : py)}
                  fill="none"
                  className={s.cls}
                  strokeDasharray={s.dash}
                  strokeWidth={s.w ?? 2.5}
                  strokeLinejoin="round"
                />
              ))}
            </g>
            {hlines.map((l, i) =>
              l.label && l.y >= y[0] && l.y <= y[1] ? (
                <text
                  key={`hl${i}`}
                  x={l.side === 'left' ? m.l + 4 : w - m.r - 4}
                  y={py(l.y) - 5}
                  textAnchor={l.side === 'left' ? 'start' : 'end'}
                  className={NOTE}
                >
                  {l.label}
                </text>
              ) : null,
            )}
            {vlines.map((v, i) =>
              v.label ? (
                <text key={`vl${i}`} x={px(v.x) + 4} y={m.t + 12} className={NOTE}>
                  {v.label}
                </text>
              ) : null,
            )}
            {dots.map((d, i) => {
              const cy = (d.axis === 'y2' ? py2 : py)(d.y)
              return (
                <g key={`d${i}`}>
                  <circle cx={px(d.x)} cy={cy} r={5} className={d.cls} stroke="var(--color-paper)" strokeWidth={1.5} />
                  {d.label ? (
                    <text x={px(d.x) > w - 90 ? px(d.x) - 8 : px(d.x) + 8} y={cy - 9} textAnchor={px(d.x) > w - 90 ? 'end' : 'start'} className={NOTE}>
                      {d.label}
                    </text>
                  ) : null}
                </g>
              )
            })}
          </>
        )
      }}
    </ChartFrame>
  )
}

const range = (a: number, b: number, step = 1) => {
  const out: number[] = []
  for (let v = a; v <= b + 1e-9; v += step) out.push(Number(v.toFixed(10)))
  return out
}

/* =========================================================== Figure 1: income shapes (static) */

const WAGE_HOURS = (graphData.income_shapes.hours as number[]).map((h, i) => [h, (graphData.income_shapes.wage_30 as number[])[i]] as [number, number])
const WAGE_MAX = Math.max(...WAGE_HOURS.map((p) => p[1]))

function IncomeShapesDiagram() {
  // Conceptual shapes on one normalised axis (no numbers on the savings and business curves).
  const wage: Pt[] = WAGE_HOURS.map(([h, v]) => [h, (v / WAGE_MAX) * 0.42])
  const savings: Pt[] = range(0, 80, 2).map((t) => [t, ((Math.exp((3 * t) / 80) - 1) / (Math.exp(3) - 1)) * 0.5])
  const business: Pt[] = range(0, 80, 2).map((t) => [t, -0.18 + 1.1 * (t / 80)])
  const breakEven = (0.18 / 1.1) * 80
  return (
    <Figure
      idPrefix="mga-shapes"
      number={NUM['income-shapes-diagram']}
      title="Three income shapes against effort: a capped wage, slow compounding, and a business that starts below zero"
      evidence={['CONCEPTUAL', 'SYNTHESIS']}
      note={
        <>
          Shapes, not forecasts. (a) is a wage of 30 an hour with a cap of 60 hours a week; (b) and (c) carry no numbers
          on their axes. A wage is capped by hours. Savings compound slowly. A business starts below zero and scales with
          units.
        </>
      }
    >
      <KindBadge>Identity · conceptual shapes</KindBadge>
      <LineChart
        label="Income against effort. Line a, a wage, rises in a straight line up to 60 hours a week and then goes flat. Line b, compounding savings, is convex but slow. Line c, units times margin minus fixed costs, starts below zero, crosses zero at the break-even point and then rises steeply."
        series={[
          { pts: wage, cls: 'stroke-ink-muted', w: 2.5 },
          { pts: savings, cls: 'stroke-ink', dash: '6 4', w: 2.5 },
          { pts: business, cls: 'stroke-accent', w: 3 },
        ]}
        x={[0, 80]}
        y={[-0.24, 1.0]}
        xTicks={[]}
        yTicks={[0]}
        yFmt={() => '0'}
        xLabel="effort (hours worked, or units sold)"
        vlines={[{ x: 60, cls: 'stroke-line-strong', dash: '2 4', label: 'hours cap' }]}
        dots={[{ x: breakEven, y: 0, cls: 'fill-accent', label: 'break-even' }]}
        height={(w) => (w < 480 ? 250 : 300)}
      />
      <Legend
        items={[
          { swatch: lineSwatch('stroke-ink-muted'), label: '(a) Wage: income = rate × hours, flat beyond the cap' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: '(b) Savings: convex, but slow' },
          { swatch: lineSwatch('stroke-accent'), label: '(c) Business: units × margin − fixed costs' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== Figure 2: slowlane nominal vs real (static) */

const SLOW_DATA = graphData.slowlane_real_nominal as [number, number, number][]

function SlowlaneRealNominalChart() {
  const end = SLOW_DATA[SLOW_DATA.length - 1]
  const nominal: Pt[] = SLOW_DATA.map(([t, n]) => [t, n])
  const real: Pt[] = SLOW_DATA.map(([t, , r]) => [t, r])
  const top = 2_800_000
  return (
    <Figure
      idPrefix="mga-slowlane"
      number={NUM['slowlane-real-nominal-chart']}
      title="10,000 at 15% for 40 years: nominal wealth against today’s money at 6% inflation"
      evidence={['PRACTITIONER', 'FORMAL MODEL']}
      note={
        <>
          DeMarco’s own example, recomputed: nominal = 10,000 × 1.15<sup>40</sup> = {fmtInt(end[1])}; real = nominal ÷
          1.06<sup>40</sup> = {fmtInt(end[2])}. The dashed reference lines are his claims (“over $2.5 million”; “$250,000
          in today’s dollars”). Certain yield, no taxes or fees.
        </>
      }
    >
      <KindBadge>Source example + identity</KindBadge>
      <LineChart
        label={`Wealth over 40 years from an initial 10,000 at a 15% nominal yield. Nominal wealth reaches ${fmtInt(end[1])}; in today's money at 6% inflation it is ${fmtInt(end[2])}, about a tenth of the nominal figure.`}
        series={[
          { pts: nominal, cls: 'stroke-accent', w: 3 },
          { pts: real, cls: 'stroke-ink', w: 3 },
        ]}
        x={[0, 40]}
        y={[0, top]}
        xTicks={[0, 10, 20, 30, 40]}
        yTicks={[0, 500_000, 1_000_000, 1_500_000, 2_000_000, 2_500_000]}
        xLabel="years"
        hlines={[
          { y: 2_500_000, cls: 'stroke-ink-faint', dash: '3 4', label: 'DeMarco: “over 2.5 million”', side: 'left' },
          { y: 250_000, cls: 'stroke-ink-faint', dash: '3 4', label: 'DeMarco: “250,000 in today’s dollars”', side: 'left' },
        ]}
        dots={[
          { x: end[0], y: end[1], cls: 'fill-accent', label: fmtInt(end[1]) },
          { x: end[0], y: end[2], cls: 'fill-ink', label: fmtInt(end[2]) },
        ]}
        height={(w) => (w < 480 ? 260 : 320)}
      />
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Nominal wealth' },
          { swatch: lineSwatch('stroke-ink'), label: 'In today’s money (6% inflation)' },
          { swatch: lineSwatch('stroke-ink-faint', '3 4'), label: 'DeMarco’s stated figures (E11, E13)' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== Figure 8: value equation (static) */

function ValueEquationDiagram() {
  const [ref, width] = useContainerWidth()
  const wide = width >= 560
  const Box = ({ x, y, w, h, text, sub, kind }: { x: number; y: number; w: number; h: number; text: string; sub?: string; kind: 'top' | 'bottom' }) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={3} className={kind === 'top' ? 'fill-accent-soft stroke-accent' : 'fill-paper stroke-line-strong'} strokeWidth={1.5} />
      <text x={x + 44} y={y + h / 2 - (sub ? 6 : 0)} dominantBaseline="middle" className="fill-ink" fontSize={14}>
        {text}
      </text>
      {sub ? (
        <text x={x + 44} y={y + h / 2 + 12} dominantBaseline="middle" className="fill-ink-muted" fontSize={12}>
          {sub}
        </text>
      ) : null}
    </g>
  )
  // Icons: simple geometric shapes, original (no copying of the book's image).
  const Icon = ({ x, y, kind }: { x: number; y: number; kind: 'dream' | 'likelihood' | 'time' | 'effort' }) => {
    const cls = 'stroke-ink'
    if (kind === 'dream')
      return (
        <g transform={`translate(${x} ${y})`}>
          <polygon points="0,-12 3.5,-4 12,-3.5 5.5,2 7.5,11 0,6.5 -7.5,11 -5.5,2 -12,-3.5 -3.5,-4" fill="none" className={cls} strokeWidth={1.8} />
        </g>
      )
    if (kind === 'likelihood')
      return (
        <g transform={`translate(${x} ${y})`}>
          <circle r={11} fill="none" className={cls} strokeWidth={1.8} />
          <circle r={5} fill="none" className={cls} strokeWidth={1.8} />
          <circle r={1.6} className="fill-ink" />
        </g>
      )
    if (kind === 'time')
      return (
        <g transform={`translate(${x} ${y})`}>
          <circle r={11} fill="none" className={cls} strokeWidth={1.8} />
          <path d="M0 -7 V0 L5 3" fill="none" className={cls} strokeWidth={1.8} strokeLinecap="round" />
        </g>
      )
    return (
      <g transform={`translate(${x} ${y})`}>
        <path d="M-11 9 L0 -10 L11 9 Z" fill="none" className={cls} strokeWidth={1.8} strokeLinejoin="round" />
        <line x1={-11} y1={9} x2={11} y2={9} className={cls} strokeWidth={1.8} />
      </g>
    )
  }
  const bh = 52
  let h: number
  let body: ReactNode
  const label =
    'Hormozi’s value equation as a fraction. Value equals the product of dream outcome and perceived likelihood of achievement, divided by the product of perceived time delay and perceived effort and sacrifice. A side note says: when the bottom tends to zero the expression is not defined, the author’s own caveat.'
  if (wide) {
    const lw = 96
    const rw = width - lw - 12
    const bw = (rw - 36) / 2
    const x0 = lw
    h = 2 * bh + 4 * 8 + 70
    const yTop = 12
    const yBar = yTop + bh + 18
    const yBot = yBar + 18
    body = (
      <>
        <text x={4} y={yBar} dominantBaseline="middle" className="fill-ink" fontSize={22}>
          Value =
        </text>
        <Box x={x0} y={yTop} w={bw} h={bh} text="Dream outcome" kind="top" />
        <text x={x0 + bw + 18} y={yTop + bh / 2} textAnchor="middle" dominantBaseline="middle" className="fill-ink" fontSize={22}>
          ×
        </text>
        <Box x={x0 + bw + 36} y={yTop} w={bw} h={bh} text="Perceived likelihood" sub="of achievement" kind="top" />
        <line x1={x0} x2={x0 + rw} y1={yBar} y2={yBar} className="stroke-ink" strokeWidth={2.5} />
        <Box x={x0} y={yBot} w={bw} h={bh} text="Perceived time delay" kind="bottom" />
        <text x={x0 + bw + 18} y={yBot + bh / 2} textAnchor="middle" dominantBaseline="middle" className="fill-ink" fontSize={22}>
          ×
        </text>
        <Box x={x0 + bw + 36} y={yBot} w={bw} h={bh} text="Effort & sacrifice" sub="(perceived)" kind="bottom" />
        <Icon x={x0 + 22} y={yTop + bh / 2} kind="dream" />
        <Icon x={x0 + bw + 36 + 22} y={yTop + bh / 2} kind="likelihood" />
        <Icon x={x0 + 22} y={yBot + bh / 2} kind="time" />
        <Icon x={x0 + bw + 36 + 22} y={yBot + bh / 2} kind="effort" />
      </>
    )
    h = yBot + bh + 12
  } else {
    const bw = width - 24
    const x0 = 12
    let y = 8
    const rows: ReactNode[] = []
    const add = (key: string, text: string, kind: 'top' | 'bottom', icon: 'dream' | 'likelihood' | 'time' | 'effort', sub?: string) => {
      rows.push(
        <g key={key}>
          <Box x={x0} y={y} w={bw} h={46} text={text} sub={sub} kind={kind} />
          <Icon x={x0 + 22} y={y + 23} kind={icon} />
        </g>,
      )
      y += 46
    }
    const sep = (key: string) => {
      rows.push(
        <text key={key} x={width / 2} y={y + 12} textAnchor="middle" dominantBaseline="middle" className="fill-ink" fontSize={18}>
          ×
        </text>,
      )
      y += 24
    }
    rows.push(
      <text key="v" x={x0} y={y + 12} dominantBaseline="middle" className="fill-ink" fontSize={18}>
        Value =
      </text>,
    )
    y += 28
    add('a', 'Dream outcome', 'top', 'dream')
    sep('s1')
    add('b', 'Perceived likelihood', 'top', 'likelihood', 'of achievement')
    y += 10
    rows.push(<line key="bar" x1={x0} x2={x0 + bw} y1={y} y2={y} className="stroke-ink" strokeWidth={2.5} />)
    y += 10
    add('c', 'Perceived time delay', 'bottom', 'time')
    sep('s2')
    add('d', 'Effort & sacrifice', 'bottom', 'effort', '(perceived)')
    body = rows
    h = y + 8
  }
  return (
    <Figure
      idPrefix="mga-value"
      number={NUM['value-equation-diagram']}
      title="Hormozi’s value equation, drawn as a fraction"
      evidence={['PRACTITIONER', 'CONCEPTUAL']}
      note={
        <>
          A heuristic, not a measured relationship: its terms have no units, and no data in the book estimate it. The
          structure follows the book’s text description (E22); the drawing is original.
        </>
      }
    >
      <KindBadge>Heuristic</KindBadge>
      <div ref={ref} className="w-full">
        <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} role="img" aria-label={label} className="block max-w-full">
          {body}
        </svg>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">bottom → 0: not defined (the author’s own caveat, E19).</p>
    </Figure>
  )
}

/* =========================================================== Interactive 3 / I1: two wealth equations */

const I1_DEFAULTS = {
  view: 'wealth',
  // Slowlane
  s: 0,
  S0: 10000,
  T: 40,
  y: 0.15,
  pi: 0.06,
  // Fastlane
  q: 5000,
  m: 40,
  F: 60000,
  k: 3,
  ownerHours: 0,
  ownerWage: 30,
  // Entry
  M: 200000,
  em: 40,
  eF: 60000,
  e: 100000,
  mode: 'fixed',
  A: 80,
}
/** Demand slope of the Cournot illustration (price falls by this much per extra unit sold). */
const COURNOT_SLOPE = 1e-4

const FASTLANE_WORD = { PROFIT: 'Profit', BREAKEVEN: 'Break-even', LOSS: 'Loss' } as const
const FASTLANE_TEXT = {
  PROFIT: 'Net profit above zero: valued at the multiple.',
  BREAKEVEN: 'Net profit is zero: every extra unit is profit, and the leverage is not defined.',
  LOSS: 'Net profit below zero: no earnings multiple applies, so the asset value is 0.',
} as const

function TwoWealthEquationsCalculator() {
  const [s, setS] = useState(I1_DEFAULTS)
  const set = (k: keyof typeof I1_DEFAULTS) => (v: number | string) => setS((o) => ({ ...o, [k]: v }))
  const slow = slowlaneWealth(s.s, s.T, s.y, s.pi, s.S0)
  const ownerCost = s.ownerHours * s.ownerWage
  const fast = fastlaneValue(s.q, s.m, s.F + ownerCost, s.k)
  const dol = operatingLeverage(s.q, s.m, s.F + ownerCost)
  const needBE = s.m > 0 ? unitsNeeded(s.F + ownerCost, s.m) : null
  const needPos = s.m > 0 ? unitsNeeded(s.F + ownerCost, s.m, 0, true) : null
  const entryFixed = freeEntry(s.M, s.em, s.eF, s.e)
  const entryCournot = cournotFreeEntry(s.A, COURNOT_SLOPE, s.eF, s.e)
  const cournot = s.mode === 'cournot'

  const slowSeries = useMemo(() => {
    const nom: Pt[] = []
    const real: Pt[] = []
    for (let t = 0; t <= s.T; t++) {
      const r = slowlaneWealth(s.s, t, s.y, s.pi, s.S0)
      nom.push([t, r.nominal])
      real.push([t, r.real])
    }
    return { nom, real }
  }, [s.s, s.T, s.y, s.pi, s.S0])

  const qMax = Math.max(2000, s.q * 1.15, (fast.breakeven_units ?? 0) * 2.4)
  const qTicks = niceTicks(0, qMax, 4)
  const qTop = qTicks[qTicks.length - 1]
  const npSeries = useMemo(() => {
    const np: Pt[] = []
    const dl: Pt[] = []
    const n = 80
    for (let i = 0; i <= n; i++) {
      const q = (qTop * i) / n
      np.push([q, fastlaneValue(q, s.m, s.F + ownerCost, s.k).net_profit])
      const d = operatingLeverage(q, s.m, s.F + ownerCost)
      dl.push([q, d.dol !== null && d.dol > 0 && d.dol <= 20 ? d.dol : null])
    }
    return { np, dl }
  }, [qTop, s.m, s.F, s.k, ownerCost])
  const npVals = npSeries.np.map((p) => p[1] as number)
  const npLo = Math.min(0, ...npVals)
  const npHi = Math.max(1, ...npVals)
  const npSpan = npHi - npLo || 1

  // Entry chart: profit per firm against the number of firms, with the barrier line.
  const entryN = cournot ? entryCournot.firms : entryFixed.firms
  const nMax = Math.max(10, Math.min(300, Math.ceil(entryN * 1.8)))
  const entrySeries = useMemo(() => {
    const pts: Pt[] = []
    for (let n = 1; n <= nMax; n++) {
      pts.push([n, cournot ? (s.A * s.A) / (COURNOT_SLOPE * (n + 1) ** 2) - s.eF : (s.M * s.em) / n - s.eF])
    }
    return pts
  }, [cournot, nMax, s.A, s.M, s.em, s.eF])
  const reset = () => setS(I1_DEFAULTS)
  const entry = cournot ? entryCournot : entryFixed
  const entryHi = Math.max(s.e * 1.5, (entry.profit_per_firm ?? 0) * 2.5, 1000)
  return (
    <Figure
      idPrefix="mga-wealth"
      number={NUM['two-wealth-equations-calculator']}
      kind="Interactive"
      title="Two wealth equations: hours and savings against units and margins"
      evidence={['FORMAL MODEL', 'PRACTITIONER']}
      note={
        <>
          Equations 2, 3, 3a and 3b. Slowlane: wealth = S₀(1+y)<sup>T</sup> + s((1+y)<sup>T</sup>−1)/y, real = nominal ÷
          (1+π)<sup>T</sup>. Fastlane: net profit = q·m − F; asset value = multiple × net profit (only if profit is above
          zero); leverage DOL = q·m ÷ (q·m − F). Certain yields, no taxes or fees; the multiple is illustrative and
          volumes are forecasts. {DISCLAIMER}
        </>
      }
    >
      <KindBadge>Illustrative model · identity arithmetic · inputs are not predictions</KindBadge>
      <Toolbar>
        <Toggle
          label="Panel"
          value={s.view}
          onChange={set('view')}
          options={[
            { value: 'wealth', label: 'Savings & units' },
            { value: 'entry', label: 'Entry' },
          ]}
        />
        <ResetButton onClick={reset} />
      </Toolbar>
      {s.view === 'wealth' ? (
        <>
          <PanelPair>
            <div>
              <PanelTitle>Slowlane: hours and savings</PanelTitle>
              <ControlGrid max={2}>
                <SliderField label="Annual saving (s)" value={s.s} min={0} max={50000} step={500} onChange={set('s')} format={fmtMoney} />
                <SliderField label="Initial sum (S₀)" value={s.S0} min={0} max={100000} step={1000} onChange={set('S0')} format={fmtMoney} />
                <SliderField label="Years (T)" value={s.T} min={0} max={60} step={1} onChange={set('T')} format={(v) => `${v} years`} unit="years" />
                <SliderField label="Nominal yield (y)" value={s.y} min={-0.05} max={0.2} step={0.0025} onChange={set('y')} format={fmtPctField} inputScale={100} unit="%" />
                <SliderField label="Inflation (π)" value={s.pi} min={0} max={0.1} step={0.0025} onChange={set('pi')} format={fmtPctField} inputScale={100} unit="%" />
              </ControlGrid>
              <StatGrid cols={2} className="mt-5">
                <Stat label="Nominal wealth" value={<span data-testid="i1-nominal">{fmtMoney(slow.nominal)}</span>} />
                <Stat label="Real wealth (today’s money)" value={<span data-testid="i1-real">{fmtMoney(slow.real)}</span>} emphasis />
                <Stat label="Deflator" value={<span data-testid="i1-deflator">{fmtRate(slow.deflator)}</span>} sub="(1 + π)^T: nominal ÷ deflator = real." />
              </StatGrid>
            </div>
            <div>
              <PanelTitle>Fastlane: units and margins</PanelTitle>
              <ControlGrid max={2}>
                <SliderField label="Units sold per year (q)" value={s.q} min={0} max={20000} step={100} onChange={set('q')} format={fmtInt} unit="units" />
                <SliderField label="Profit per unit (m)" value={s.m} min={-50} max={500} step={1} onChange={set('m')} format={fmtMoney} />
                <SliderField label="Fixed costs per year (F)" value={s.F} min={0} max={500000} step={1000} onChange={set('F')} format={fmtMoney} />
                <SliderField
                  label="Earnings multiple (k)"
                  value={s.k}
                  min={0}
                  max={10}
                  step={0.5}
                  onChange={set('k')}
                  format={(v) => `${v.toFixed(1)} × profit`}
                  unit="×"
                  hint="DeMarco: 2 to 6 in his industry."
                />
                <SliderField label="Owner’s own hours per year" value={s.ownerHours} min={0} max={4000} step={100} onChange={set('ownerHours')} format={fmtInt} unit="hours" hint="Optional: charged as a cost before the multiple." />
                <SliderField label="Owner’s wage per hour" value={s.ownerWage} min={0} max={200} step={1} onChange={set('ownerWage')} format={fmtMoney} />
              </ControlGrid>
              <StatGrid cols={2} className="mt-5">
                <Stat
                  label="Net profit"
                  value={<span data-testid="i1-np">{fmtMoney(fast.net_profit)}</span>}
                  sub={ownerCost > 0 ? `After the owner’s time (${fmtMoney(ownerCost)}).` : undefined}
                />
                <Stat label="Asset value" value={<span data-testid="i1-asset">{fmtMoney(fast.asset_value)}</span>} />
                <Stat label="Wealth (profit + asset value)" value={<span data-testid="i1-wealth">{fmtMoney(fast.wealth)}</span>} emphasis />
                <Stat
                  label="Break-even units"
                  value={<span data-testid="i1-be">{fast.breakeven_units === null ? 'None: no unit margin' : fmtInt(fast.breakeven_units)}</span>}
                />
                <Stat
                  label="Units needed (whole)"
                  value={<span data-testid="i1-units-needed">{needBE === null ? 'None' : fmtInt(needBE)}</span>}
                  sub={needPos === null ? 'No unit margin: no number of units breaks even.' : `${fmtInt(needBE as number)} to break even; ${fmtInt(needPos)} for a strictly positive profit.`}
                />
                <Stat
                  label="State"
                  value={
                    <StateValue id="i1-state" state={fast.state}>
                      {FASTLANE_WORD[fast.state]}
                    </StateValue>
                  }
                  sub={FASTLANE_TEXT[fast.state]}
                />
                <Stat
                  label="Operating leverage (DOL)"
                  value={<span data-testid="i1-dol">{dol.dol === null ? 'Undefined at break-even' : fmtRate(dol.dol)}</span>}
                  sub={dol.dol === null ? 'A 1% volume change moves a zero profit by a percentage that is not defined.' : 'Percent change in profit per 1% change in units.'}
                />
              </StatGrid>
            </div>
          </PanelPair>
          <div className="mt-8">
            <PanelPair>
              <div>
                <LineChart
                  label={`Slowlane wealth over ${s.T} years. Nominal ${fmtMoney(slow.nominal)}; in today's money ${fmtMoney(slow.real)}.`}
                  series={[
                    { pts: slowSeries.nom, cls: 'stroke-accent', w: 3 },
                    { pts: slowSeries.real, cls: 'stroke-ink', w: 3 },
                  ]}
                  x={[0, Math.max(1, s.T)]}
                  y={[0, Math.max(1, slow.nominal) * 1.05]}
                  xLabel="years"
                  dots={[
                    { x: s.T, y: slow.nominal, cls: 'fill-accent' },
                    { x: s.T, y: slow.real, cls: 'fill-ink' },
                  ]}
                />
                <Legend items={[{ swatch: lineSwatch('stroke-accent'), label: 'Nominal' }, { swatch: lineSwatch('stroke-ink'), label: 'Real (today’s money)' }]} />
              </div>
              <div>
                <LineChart
                  label={`Fastlane net profit against units sold. Break-even at ${fast.breakeven_units === null ? 'no number of units' : `${fmtInt(fast.breakeven_units)} units`}; at ${fmtInt(s.q)} units net profit is ${fmtMoney(fast.net_profit)}. The leverage curve is clipped at 20.`}
                  series={[
                    { pts: npSeries.np, cls: 'stroke-accent', w: 3 },
                    { pts: npSeries.dl, cls: 'stroke-ink', dash: '5 4', w: 2, axis: 'y2' },
                  ]}
                  x={[0, qTop]}
                  y={[npLo - npSpan * 0.05, npHi + npSpan * 0.05]}
                  y2={[0, 20]}
                  y2Ticks={[0, 5, 10, 15, 20]}
                  y2Fmt={(v) => String(v)}
                  xTicks={qTicks}
                  xLabel="units sold"
                  vlines={fast.breakeven_units !== null && fast.breakeven_units <= qTop ? [{ x: fast.breakeven_units, cls: 'stroke-line-strong', dash: '3 4' }] : []}
                  dots={[{ x: s.q, y: fast.net_profit, cls: 'fill-accent' }]}
                />
                <Legend
                  items={[
                    { swatch: lineSwatch('stroke-accent'), label: 'Net profit (left axis)' },
                    { swatch: lineSwatch('stroke-ink', '5 4'), label: 'Operating leverage (right axis, clipped at 20)' },
                    { swatch: lineSwatch('stroke-line-strong', '3 4'), label: 'Break-even' },
                  ]}
                />
              </div>
            </PanelPair>
          </div>
        </>
      ) : (
        <>
          <PanelTitle>Entry: free entry and the cost of getting in (Equation 3b)</PanelTitle>
          <Toolbar>
            <Toggle
              label="Margin erodes with entry (Cournot)"
              value={s.mode}
              onChange={set('mode')}
              options={[
                { value: 'fixed', label: 'Fixed margin' },
                { value: 'cournot', label: 'Cournot' },
              ]}
            />
          </Toolbar>
          <ControlGrid max={3}>
            {cournot ? (
              <SliderField
                label="Margin if one firm served the market (A)"
                value={s.A}
                min={1}
                max={200}
                step={1}
                onChange={set('A')}
                format={fmtMoney}
                hint="Linear demand: price falls 0.0001 per extra unit; margin per unit = A ÷ (firms + 1)."
              />
            ) : (
              <>
                <SliderField label="Market units per year (M)" value={s.M} min={0} max={1000000} step={10000} onChange={set('M')} format={fmtInt} unit="units" />
                <SliderField label="Margin per unit (m)" value={s.em} min={0} max={200} step={1} onChange={set('em')} format={fmtMoney} />
              </>
            )}
            <SliderField label="Fixed cost per firm per year (F)" value={s.eF} min={0} max={500000} step={5000} onChange={set('eF')} format={fmtMoney} />
            <SliderField
              label="Annual cost of entry (e)"
              value={s.e}
              min={0}
              max={1000000}
              step={10000}
              onChange={set('e')}
              format={fmtMoney}
              hint="Licences, capital, skills, reputation, per year."
            />
          </ControlGrid>
          <StatGrid cols={3} className="mt-5">
            <Stat label="Firms in equilibrium" value={<span data-testid="i1-firms">{fmtInt(entry.firms)}</span>} />
            <Stat
              label="Units per firm"
              value={
                <span data-testid="i1-upf">
                  {cournot
                    ? entryCournot.output_per_firm === null
                      ? '—'
                      : fmtInt(entryCournot.output_per_firm)
                    : entryFixed.units_per_firm === null
                      ? '—'
                      : fmtInt(entryFixed.units_per_firm)}
                </span>
              }
            />
            {cournot ? (
              <Stat label="Margin per unit" value={<span data-testid="i1-cmargin">{entryCournot.margin === null ? '—' : fmtRate(entryCournot.margin)}</span>} sub="Falls as entry gets cheaper." />
            ) : null}
            <Stat label="Profit per firm" value={<span data-testid="i1-ppf">{entry.profit_per_firm === null ? '—' : fmtMoney(entry.profit_per_firm)}</span>} />
            <Stat
              label="Profit after the cost of entry"
              value={<span data-testid="i1-pae">{entry.profit_after_entry === null ? '—' : fmtMoney(entry.profit_after_entry)}</span>}
              sub="A barrier pays a rent only to an entrant whose own cost of entry is below it."
              emphasis
            />
            <Stat
              label="State"
              value={
                <StateValue id="i1-entry-state" state={entry.state}>
                  {entry.state === 'OK' ? 'Firms enter' : 'No firm'}
                </StateValue>
              }
              sub={entry.state === 'OK' ? 'Firms enter until the next one would not cover its cost of entry.' : 'The market cannot support even one firm at this fixed cost and cost of entry.'}
            />
          </StatGrid>
          <div className="mt-6">
            <LineChart
              label={`Profit per firm against the number of firms, with the cost of entry as a horizontal line at ${fmtMoney(s.e)}. Entry stops at ${entry.firms} firms.`}
              series={[{ pts: entrySeries, cls: 'stroke-accent', w: 3 }]}
              x={[1, nMax]}
              y={[0, entryHi]}
              xLabel="number of firms (n)"
              hlines={[{ y: s.e, cls: 'stroke-ink', dash: '5 4', label: 'cost of entry (barrier)', side: 'right' }]}
              vlines={entry.firms > 0 ? [{ x: entry.firms, cls: 'stroke-line-strong', dash: '3 4' }] : []}
              dots={entry.firms > 0 && entry.profit_per_firm !== null ? [{ x: entry.firms, y: entry.profit_per_firm, cls: 'fill-accent' }] : []}
            />
            <Legend
              items={[
                { swatch: lineSwatch('stroke-accent'), label: 'Profit per firm at each n' },
                { swatch: lineSwatch('stroke-ink', '5 4'), label: 'Annual cost of entry' },
                { swatch: boxSwatch('bg-accent'), label: 'Equilibrium n*' },
              ]}
            />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            Entry convention: a firm enters if it would still cover its cost of entry, equality included. At the default
            cost of entry of 100,000 this is the boundary: 50 firms (a strict rule would give 49).
          </p>
        </>
      )}
    </Figure>
  )
}

/* =========================================================== Interactive 4 / I2: leverage per hour */

const I2_DEFAULTS = { n: 1000, m: 20, B: 500, tau: 0 }

const EPH_WORD = { UNBOUNDED: 'Unbounded', CAPPED: 'Capped', NO_HOURS: 'No hours worked' } as const
const EPH_TEXT = {
  UNBOUNDED: 'No marginal cost of replication: earnings per hour keep growing with copies.',
  CAPPED: 'Each copy needs time, so earnings per hour approach the ceiling m ÷ τ but never pass it.',
  NO_HOURS: 'No hours are worked, so earnings per hour are not defined.',
} as const

function LeveragePerHourCalculator() {
  const [s, setS] = useState(I2_DEFAULTS)
  const set = (k: keyof typeof I2_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const r = earningsPerHour(s.n, s.m, s.B, s.tau)
  const preset = s.tau === 0 ? 'code' : s.tau === 0.5 ? 'service' : 'custom'
  const nTop = Math.max(20000, Math.min(100000, s.n * 1.25))
  const curves = useMemo(() => {
    const cur: Pt[] = []
    const zero: Pt[] = []
    for (let i = 0; i <= 100; i++) {
      const n = (nTop * i) / 100
      cur.push([n, earningsPerHour(n, s.m, s.B, s.tau).per_hour])
      zero.push([n, earningsPerHour(n, s.m, s.B, 0).per_hour])
    }
    return { cur, zero }
  }, [nTop, s.m, s.B, s.tau])
  const yTop = r.ceiling !== null ? Math.max(r.ceiling * 1.2, 1) : Math.max(1, ...curves.cur.map((p) => p[1] ?? 0)) * 1.05
  return (
    <Figure
      idPrefix="mga-leverage"
      number={NUM['leverage-per-hour-calculator']}
      kind="Interactive"
      title="Earnings per hour as copies scale"
      evidence={['FORMAL MODEL', 'PRACTITIONER']}
      note={
        <>
          Equation 4: earnings per hour = n·m ÷ (B + n·τ); as n grows it approaches the ceiling m ÷ τ when τ &gt; 0 and
          has no limit when τ = 0. Assumes a constant margin and constant time per copy, and no competition effects.{' '}
          {DISCLAIMER}
        </>
      }
    >
      <KindBadge>Illustrative model</KindBadge>
      <Toolbar>
        <Toggle
          label="Preset"
          value={preset}
          onChange={(v) => setS((o) => ({ ...o, tau: v === 'service' ? 0.5 : 0 }))}
          options={[
            { value: 'code', label: 'Code · τ 0' },
            { value: 'service', label: 'Service · τ 0.5' },
          ]}
        />
        <ResetButton onClick={() => setS(I2_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={2}>
        <SliderField label="Copies sold (n)" value={s.n} min={0} max={100000} step={100} onChange={set('n')} format={fmtInt} unit="copies" />
        <SliderField label="Margin per copy (m)" value={s.m} min={0} max={500} step={1} onChange={set('m')} format={fmtMoney} />
        <SliderField label="Build hours (B)" value={s.B} min={0} max={5000} step={10} onChange={set('B')} format={(v) => `${fmtInt(v)} hours`} unit="hours" />
        <SliderField label="Hours per copy (τ)" value={s.tau} min={0} max={5} step={0.05} onChange={set('tau')} format={(v) => `${v.toFixed(2)} hours`} unit="hours" />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat label="Earnings" value={<span data-testid="i2-earnings">{fmtMoney(r.earnings)}</span>} />
        <Stat label="Total hours" value={<span data-testid="i2-hours">{fmtDec(r.hours, 1)}</span>} />
        <Stat label="Earnings per hour" value={<span data-testid="i2-eph">{r.per_hour === null ? '—' : fmtRate(r.per_hour)}</span>} emphasis />
        <Stat label="Ceiling (m ÷ τ)" value={<span data-testid="i2-ceiling">{r.ceiling === null ? 'Unbounded (τ = 0)' : fmtRate(r.ceiling)}</span>} />
        <Stat
          label="State"
          value={
            <StateValue id="i2-state" state={r.state}>
              {EPH_WORD[r.state]}
            </StateValue>
          }
          sub={EPH_TEXT[r.state]}
        />
      </StatGrid>
      <div className="mt-6">
        <LineChart
          label={`Earnings per hour against copies sold, from 0 to ${fmtInt(nTop)}. ${r.ceiling === null ? 'With no time per copy the curve keeps rising.' : `With ${s.tau.toFixed(2)} hours per copy the curve levels off below the ceiling of ${fmtRate(r.ceiling)}.`} At ${fmtInt(s.n)} copies: ${r.per_hour === null ? 'not defined' : fmtRate(r.per_hour)} per hour.`}
          series={[
            ...(s.tau > 0 ? [{ pts: curves.zero, cls: 'stroke-ink-faint', dash: '3 4', w: 2 } as Series] : []),
            { pts: curves.cur, cls: 'stroke-accent', w: 3 },
          ]}
          x={[0, nTop]}
          y={[0, yTop]}
          xLabel="copies sold (n)"
          hlines={r.ceiling !== null ? [{ y: r.ceiling, cls: 'stroke-ink', dash: '5 4', label: `ceiling ${fmtRate(r.ceiling)}`, side: 'right' }] : []}
          dots={r.per_hour !== null && s.n <= nTop ? [{ x: s.n, y: r.per_hour, cls: 'fill-accent' }] : []}
        />
        <Legend
          items={[
            { swatch: lineSwatch('stroke-accent'), label: `Current: τ = ${s.tau.toFixed(2)} h` },
            ...(s.tau > 0 ? [{ swatch: lineSwatch('stroke-ink-faint', '3 4'), label: 'τ = 0 (no marginal cost; clipped at the top)' }] : []),
            ...(r.ceiling !== null ? [{ swatch: lineSwatch('stroke-ink', '5 4'), label: 'Ceiling m ÷ τ' }] : []),
          ]}
        />
      </div>
    </Figure>
  )
}

/* =========================================================== Interactive 5 / I3: Freedom Number */

const I3_DEFAULTS = { build: 200, wage: 30, p0: 300, g: 0.1, fn: 3000, hrs: 20, p: 0.3, tax: 0 }
const HORIZON = 120

function FreedomNumberCalculator() {
  const [s, setS] = useState(I3_DEFAULTS)
  const set = (k: keyof typeof I3_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const target = s.fn / (1 - s.tax)
  const r = freedomNumber(s.build, s.wage, s.p0, s.g, target, s.hrs, s.p, HORIZON)
  const rate12 = r.hourly_rate[11]
  const rate24 = r.hourly_rate[23]
  const cum24 = r.cumulative_profit[23]
  const exp24 = r.expected_cumulative_profit[23]
  const monthText = (m: number | null) => (m === null ? 'Not within 10 years' : `Month ${m}`)
  const rateCard = (rate: number | null) => (rate === null ? '—' : `${fmtRate(rate)} / h`)
  const flag = (rate: number | null) => (rate === null ? undefined : rate < s.wage ? `Below your wage of ${fmtMoney(s.wage)} an hour.` : `At or above your wage of ${fmtMoney(s.wage)} an hour.`)

  const view = useMemo(() => {
    const M = r.freedom_month !== null ? Math.min(HORIZON, Math.max(24, Math.round(r.freedom_month * 1.5))) : s.g > 0 ? HORIZON : 60
    const months = range(1, M)
    const monthly: Pt[] = months.map((m) => [m, r.cumulative_profit[m - 1] - (m > 1 ? r.cumulative_profit[m - 2] : 0)])
    const cum: Pt[] = months.map((m) => [m, r.cumulative_profit[m - 1]])
    const cost: Pt[] = months.map((m) => [m, (s.build + m * s.hrs) * s.wage])
    const rates: Pt[] = months.map((m) => [m, r.hourly_rate[m - 1]])
    return { M, monthly, cum, cost, rates }
  }, [r, s.build, s.hrs, s.wage, s.g])
  const costTop = (s.build + view.M * s.hrs) * s.wage
  const cumTop = Math.max(1, costTop * 1.15, Math.min(r.cumulative_profit[view.M - 1] * 1.05, costTop * 2))
  const likely = s.p >= 1 ? 'Success is assumed (p = 100%): the expected line equals the plain line.' : `Most likely outcome at p = ${fmtPct0(s.p)}: no profit (probability ${fmtPct0(1 - s.p)}).`
  return (
    <Figure
      idPrefix="mga-freedom"
      number={NUM['freedom-number-calculator']}
      kind="Interactive"
      title="The Freedom Number: when a side project pays enough to quit"
      evidence={['FORMAL MODEL', 'PRACTITIONER']}
      note={
        <>
          Month m profit = first profit × (1 + growth)<sup>m−1</sup>. You are free in the first month profit reaches the
          Freedom Number (equality counts); payback is the first month cumulative profit covers the wage value of all
          hours so far. The calculator takes profit, not revenue, as input. Assumes smooth growth, constant hours, one
          success probability and no taxes unless you enter a rate. {DISCLAIMER}
        </>
      }
    >
      <KindBadge>Illustrative model · profit, not revenue</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I3_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Build hours" value={s.build} min={0} max={2000} step={10} onChange={set('build')} format={(v) => `${fmtInt(v)} hours`} unit="hours" />
        <SliderField label="Your wage per hour" value={s.wage} min={0} max={200} step={1} onChange={set('wage')} format={fmtMoney} />
        <SliderField label="First monthly profit" value={s.p0} min={0} max={5000} step={50} onChange={set('p0')} format={fmtMoney} />
        <SliderField label="Monthly growth" value={s.g} min={-0.1} max={0.3} step={0.005} onChange={set('g')} format={fmtPctField} inputScale={100} unit="%" />
        <SliderField
          label="Monthly profit you need (stricter than Kagan’s revenue goal)"
          value={s.fn}
          min={100}
          max={20000}
          step={100}
          onChange={set('fn')}
          format={fmtMoney}
        />
        <SliderField label="Tax on that profit" value={s.tax} min={0} max={0.5} step={0.01} onChange={set('tax')} format={fmtPct0} inputScale={100} unit="%" hint={s.tax > 0 ? `Model target: ${fmtMoney(target)} a month.` : 'Optional. At 25% the target becomes 4,000.'} />
        <SliderField label="Running hours per month" value={s.hrs} min={0} max={100} step={1} onChange={set('hrs')} format={(v) => `${v} hours`} unit="hours" />
        <SliderField label="Probability of success" value={s.p} min={0} max={1} step={0.05} onChange={set('p')} format={fmtPct0} inputScale={100} unit="%" hint="Horizon: 120 months." />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat label="Opportunity cost of build hours" value={<span data-testid="i3-oc">{fmtMoney(r.opportunity_cost_build)}</span>} />
        <Stat
          label="Freedom month"
          value={
            <StateValue id="i3-free" state={r.state}>
              {monthText(r.freedom_month)}
            </StateValue>
          }
          sub={r.freedom_month === null ? 'Profit never reaches the target within the 120-month horizon.' : `First month with profit ≥ ${fmtMoney(target)}.`}
          emphasis
        />
        <Stat label="Payback month" value={<span data-testid="i3-payback">{monthText(r.payback_month)}</span>} sub="Cumulative profit covers all hours at your wage." />
        <Stat label="Effective hourly rate, month 12" value={<span data-testid="i3-rate12">{rateCard(rate12)}</span>} sub={flag(rate12)} />
        <Stat label="Effective hourly rate, month 24" value={<span data-testid="i3-rate24">{rateCard(rate24)}</span>} sub={flag(rate24)} />
        <Stat label="Cumulative profit, month 24" value={<span data-testid="i3-cum24">{fmtMoney(cum24)}</span>} />
        <Stat label="Expected cumulative profit, month 24" value={<span data-testid="i3-exp24">{fmtMoney(exp24)}</span>} sub={<span data-testid="i3-likely">{likely}</span>} />
      </StatGrid>
      <div className="mt-6 grid gap-8">
        <div>
          <LineChart
            label={`Monthly profit over ${view.M} months against the monthly profit you need of ${fmtMoney(target)}. ${r.freedom_month === null ? 'The line does not reach the target in this window.' : `They cross in month ${r.freedom_month}.`}`}
            series={[{ pts: view.monthly, cls: 'stroke-accent', w: 3 }]}
            x={[1, view.M]}
            y={[0, Math.max(target * 1.5, 1)]}
            xLabel="month"
            hlines={[{ y: target, cls: 'stroke-ink', dash: '5 4', label: 'monthly profit you need', side: 'left' }]}
            dots={r.freedom_month !== null && r.freedom_month <= view.M ? [{ x: r.freedom_month, y: view.monthly[r.freedom_month - 1][1] as number, cls: 'fill-accent', label: `free: month ${r.freedom_month}` }] : []}
            height={(w) => (w < 480 ? 210 : 240)}
          />
          <Legend items={[{ swatch: lineSwatch('stroke-accent'), label: 'Monthly profit' }, { swatch: lineSwatch('stroke-ink', '5 4'), label: 'Monthly profit you need' }]} />
        </div>
        <div>
          <LineChart
            label={`Cumulative profit against the cumulative opportunity cost of all hours worked. ${r.payback_month === null ? 'Profit does not catch up with the cost in this window.' : `They cross in month ${r.payback_month}.`}`}
            series={[
              { pts: view.cost, cls: 'stroke-ink', dash: '5 4', w: 2.5 },
              { pts: view.cum, cls: 'stroke-accent', w: 3 },
            ]}
            x={[1, view.M]}
            y={[0, cumTop]}
            xLabel="month"
            dots={r.payback_month !== null && r.payback_month <= view.M ? [{ x: r.payback_month, y: r.cumulative_profit[r.payback_month - 1], cls: 'fill-accent', label: `payback: month ${r.payback_month}` }] : []}
            height={(w) => (w < 480 ? 210 : 240)}
          />
          <Legend items={[{ swatch: lineSwatch('stroke-accent'), label: 'Cumulative profit' }, { swatch: lineSwatch('stroke-ink', '5 4'), label: 'Cumulative opportunity cost (hours × wage)' }]} />
        </div>
        <div>
          <LineChart
            label={`Effective hourly rate of the side work (cumulative profit divided by cumulative hours) against your wage of ${fmtMoney(s.wage)} an hour.`}
            series={[{ pts: view.rates, cls: 'stroke-accent', w: 3 }]}
            x={[1, view.M]}
            y={[0, Math.max(s.wage * 2.5, 1)]}
            xLabel="month"
            hlines={[{ y: s.wage, cls: 'stroke-ink', dash: '5 4', label: 'your wage', side: 'right' }]}
            height={(w) => (w < 480 ? 210 : 240)}
          />
          <Legend items={[{ swatch: lineSwatch('stroke-accent'), label: 'Effective hourly rate' }, { swatch: lineSwatch('stroke-ink', '5 4'), label: 'Your wage' }]} />
        </div>
      </div>
    </Figure>
  )
}

/* =========================================================== Interactive 6 / I4: cash cycle */

const I4_DEFAULTS = { inv: 30, rec: 45, pay: 30, daily: 500 }
const CASH_WORD = { NEEDS_FINANCING: 'Needs financing', SELF_FINANCING: 'Self-financing', NEUTRAL: 'Neutral' } as const
const CASH_TEXT = {
  NEEDS_FINANCING: 'You pay suppliers before customers pay you: the gap must be funded from savings or credit.',
  SELF_FINANCING: 'Customers pay before you pay suppliers: they fund the business (and are owed the product).',
  NEUTRAL: 'Cash in and cash out coincide: no working capital is tied up.',
} as const

function CashCycleCalculator() {
  const [s, setS] = useState(I4_DEFAULTS)
  const set = (k: keyof typeof I4_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const r = cashConversion(s.inv, s.rec, s.pay, s.daily)
  const preset = s.inv === 30 && s.rec === 45 && s.pay === 30 ? 'standard' : s.inv === 0 && s.rec === -30 && s.pay === 0 ? 'presale' : 'custom'
  const payDay = s.pay
  const collectDay = s.inv + s.rec
  const lo = Math.min(0, payDay, collectDay)
  const hi = Math.max(1, payDay, collectDay, s.inv)
  const pad = (hi - lo) * 0.06
  return (
    <Figure
      idPrefix="mga-cash"
      number={NUM['cash-cycle-calculator']}
      kind="Interactive"
      title="Getting paid first: the cash conversion cycle"
      evidence={['FORMAL MODEL', 'PRACTITIONER']}
      note={
        <>
          Equation 5a: CCC = days of inventory + days to collect − days to pay suppliers; working capital = daily costs ×
          CCC when CCC &gt; 0. A negative collection period means customers pay before delivery (presale). Assumes
          constant daily costs, no growth effects, and ignores bad debts and refunds on presales. {DISCLAIMER}
        </>
      }
    >
      <KindBadge>Illustrative model · identity arithmetic</KindBadge>
      <Toolbar>
        <Toggle
          label="Preset"
          value={preset}
          onChange={(v) => setS((o) => (v === 'presale' ? { ...o, inv: 0, rec: -30, pay: 0 } : { ...o, inv: 30, rec: 45, pay: 30 }))}
          options={[
            { value: 'standard', label: 'Standard' },
            { value: 'presale', label: 'Presale' },
          ]}
        />
        <ResetButton onClick={() => setS(I4_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={2}>
        <SliderField label="Days of inventory" value={s.inv} min={0} max={180} step={1} onChange={set('inv')} format={(v) => `${v} days`} unit="days" />
        <SliderField label="Days to collect from customers" value={s.rec} min={-90} max={120} step={1} onChange={set('rec')} format={(v) => `${v} days`} unit="days" hint="Negative: customers pay before delivery." />
        <SliderField label="Days to pay suppliers" value={s.pay} min={0} max={120} step={1} onChange={set('pay')} format={(v) => `${v} days`} unit="days" />
        <SliderField label="Daily costs" value={s.daily} min={0} max={10000} step={50} onChange={set('daily')} format={fmtMoney} />
      </ControlGrid>
      <StatGrid cols={4} className="mt-6">
        <Stat label="Cash conversion cycle" value={<span data-testid="i4-ccc">{fmtInt(r.ccc_days)} days</span>} />
        <Stat label="Working capital to finance" value={<span data-testid="i4-wc">{fmtMoney(r.working_capital_need)}</span>} />
        <Stat label="Customer-funded amount" value={<span data-testid="i4-funded">{fmtMoney(r.customer_funded)}</span>} />
        <Stat
          label="State"
          value={
            <StateValue id="i4-state" state={r.state}>
              {CASH_WORD[r.state]}
            </StateValue>
          }
          sub={CASH_TEXT[r.state]}
          emphasis={r.state !== 'NEUTRAL'}
        />
      </StatGrid>
      <div className="mt-6">
        <ChartFrame
          label={`Timeline in days from buying inputs. Suppliers are paid on day ${payDay}; customers pay on day ${collectDay}. ${r.state === 'NEEDS_FINANCING' ? `You fund the ${r.ccc_days} days in between.` : r.state === 'SELF_FINANCING' ? `Customers fund the ${-r.ccc_days} days before you pay suppliers.` : 'The two dates coincide.'}`}
          height={(w) => (w < 480 ? 190 : 170)}
        >
          {(w, h) => {
            const m = { l: 16, r: 16 }
            const x = linear(lo - pad, hi + pad, m.l, w - m.r)
            const axisY = h - 38
            const clampX = (v: number) => Math.min(w - 70, Math.max(70, v))
            const hatchId = 'mga-hatch'
            const a = Math.min(x(payDay), x(collectDay))
            const b = Math.max(x(payDay), x(collectDay))
            return (
              <>
                <defs>
                  <pattern id={hatchId} width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <line x1={0} y1={0} x2={0} y2={8} className="stroke-ink-muted" strokeWidth={2} />
                  </pattern>
                </defs>
                {r.ccc_days !== 0 ? (
                  <>
                    <rect x={a} y={axisY - 30} width={Math.max(2, b - a)} height={30} className={r.state === 'NEEDS_FINANCING' ? 'fill-accent-soft stroke-accent' : 'stroke-ink-muted'} fill={r.state === 'SELF_FINANCING' ? `url(#${hatchId})` : undefined} strokeWidth={1.5} />
                    <text x={clampX((a + b) / 2)} y={axisY - 38} textAnchor="middle" className={KEY_TEXT}>
                      {r.state === 'NEEDS_FINANCING' ? `You fund ${fmtInt(r.ccc_days)} days` : `Customers fund ${fmtInt(-r.ccc_days)} days`}
                    </text>
                  </>
                ) : (
                  <text x={clampX(x(payDay))} y={axisY - 38} textAnchor="middle" className={KEY_TEXT}>
                    No gap: cash in = cash out
                  </text>
                )}
                <line x1={m.l} x2={w - m.r} y1={axisY} y2={axisY} className="stroke-ink-muted" strokeWidth={1.5} />
                {niceTicks(lo, hi, w < 480 ? 3 : 6).map((t) => (
                  <g key={t}>
                    <line x1={x(t)} x2={x(t)} y1={axisY} y2={axisY + 5} className="stroke-ink-muted" />
                    <text x={x(t)} y={axisY + 18} textAnchor="middle" className={TICK}>
                      {t}
                    </text>
                  </g>
                ))}
                <circle cx={x(payDay)} cy={axisY} r={5} className="fill-ink" />
                <circle cx={x(collectDay)} cy={axisY} r={5} className="fill-accent" />
                <text x={clampX(x(payDay))} y={axisY + 34} textAnchor="middle" className={NOTE}>
                  Pay suppliers (day {payDay})
                </text>
                <text x={clampX(x(collectDay))} y={axisY - 70 > 10 ? axisY - 56 : 14} textAnchor="middle" className={NOTE}>
                  Customers pay (day {collectDay})
                </text>
              </>
            )
          }}
        </ChartFrame>
        <Legend
          items={[
            { swatch: boxSwatch('border border-accent bg-accent-soft'), label: 'Owner-funded gap (you pay first)' },
            { swatch: boxSwatch('border border-ink-muted bg-line'), label: 'Customer-funded gap (they pay first)' },
          ]}
        />
      </div>
    </Figure>
  )
}
const KEY_TEXT = 'fill-ink text-[13px] font-semibold'

/* =========================================================== Interactive 7 / I5: presell */

const I5_DEFAULTS = { p: 0.2, V: 50000, B: 20000, c: 500, n: 5, sens: 1, fp: 0 }
const PRESELL_WORD: Record<PresellState, string> = { TEST: 'Test', INDIFFERENT: 'Indifferent', DO_NOT_TEST: 'Do not test' }
const PRESELL_TEXT: Record<PresellState, string> = {
  TEST: 'The test is worth more than it costs.',
  INDIFFERENT: 'The test is worth exactly what it costs.',
  DO_NOT_TEST: 'The test costs more than it is worth.',
}
const BLIND_WORD: Record<BlindDecision, string> = { BUILD: 'Build', SKIP: 'Skip', INDIFFERENT: 'Indifferent' }

function PresellCalculator() {
  const [s, setS] = useState(I5_DEFAULTS)
  const set = (k: keyof typeof I5_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const r = presellValue(s.p, s.V, s.B, s.c, s.sens, s.fp)
  const hits = experimentsToHit(s.p, s.n)
  const perfect = s.sens === 1 && s.fp === 0
  return (
    <Figure
      idPrefix="mga-presell"
      number={NUM['presell-calculator']}
      kind="Interactive"
      title="Presell before you build: what a test is worth"
      evidence={['FORMAL MODEL', 'PRACTITIONER']}
      note={
        <>
          Equations 5 and 5b. EV(build blind) = p·V − B. With a test you build only on a positive result:
          p·s·(V − B) − (1 − p)·f·B, minus the test cost. At the defaults (sensitivity 100%, false positives 0%) the test
          is perfect, the optimistic limit; real tests are noisy. Assumes independent ideas and a known probability; the
          accuracies are illustrative and no source measures them. {DISCLAIMER}
        </>
      }
    >
      <KindBadge>Illustrative model</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I5_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Probability the idea works" value={s.p} min={0} max={1} step={0.01} onChange={set('p')} format={fmtPct0} inputScale={100} unit="%" />
        <SliderField label="Payoff if it works (V)" value={s.V} min={0} max={1000000} step={1000} onChange={set('V')} format={fmtMoney} />
        <SliderField label="Build cost (B)" value={s.B} min={0} max={500000} step={1000} onChange={set('B')} format={fmtMoney} />
        <SliderField label="Test cost (c)" value={s.c} min={0} max={50000} step={100} onChange={set('c')} format={fmtMoney} />
        <SliderField label="Ideas tried" value={s.n} min={1} max={30} step={1} onChange={set('n')} format={(v) => `${v} ideas`} unit="ideas" />
        <SliderField label="Test passes a good idea (sensitivity)" value={s.sens} min={0} max={1} step={0.05} onChange={set('sens')} format={fmtPct0} inputScale={100} unit="%" />
        <SliderField label="Test passes a bad idea (false positive)" value={s.fp} min={0} max={1} step={0.05} onChange={set('fp')} format={fmtPct0} inputScale={100} unit="%" />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat
          label="EV building blind"
          value={<span data-testid="i5-blind">{fmtMoney(r.ev_build_blind)}</span>}
          sub={
            <span data-testid="i5-blind-decision" data-state={r.blind_decision}>
              Decision without a test: {BLIND_WORD[r.blind_decision]}
            </span>
          }
        />
        <Stat label="EV with the test" value={<span data-testid="i5-test">{fmtMoney(r.ev_test)}</span>} sub={perfect ? 'Perfect test (optimistic limit).' : 'Imperfect test (Equation 5b).'} />
        <Stat label="Value of the test (max test cost)" value={<span data-testid="i5-vot">{fmtMoney(r.value_of_test)}</span>} sub="The most a test is worth paying." />
        <Stat
          label="Verdict"
          value={
            <StateValue id="i5-verdict" state={r.state}>
              {PRESELL_WORD[r.state]}
            </StateValue>
          }
          sub={PRESELL_TEXT[r.state]}
          emphasis={r.state === 'TEST'}
        />
        <Stat label={`P(at least one hit in ${s.n} tries)`} value={<span data-testid="i5-hit">{fmtPctD(hits.p_at_least_one)}</span>} />
        <Stat label="Expected tries to the first hit" value={<span data-testid="i5-tries">{hits.expected_tries === null ? 'Never' : fmtDec(hits.expected_tries, 1)}</span>} />
      </StatGrid>
      <div className="mt-6 grid gap-8">
        <ChartFrame
          label={`Decision tree. Build without a test: expected value ${fmtMoney(r.ev_build_blind)}, so ${BLIND_WORD[r.blind_decision].toLowerCase()}. Test first at a cost of ${fmtMoney(s.c)}: expected value ${fmtMoney(r.ev_test)}. The test is worth ${fmtMoney(r.value_of_test)}: verdict ${PRESELL_WORD[r.state].toLowerCase()}.`}
          height={() => 190}
        >
          {(w, h) => {
            const bx = 70
            const bw = w - bx - 8
            const bh = 66
            const y1 = 14
            const y2 = h - bh - 14
            const midY = h / 2
            const Branch = ({ y, title, l2, l3, accent }: { y: number; title: string; l2: string; l3: string; accent?: boolean }) => (
              <g>
                <path d={`M 34 ${midY} C 50 ${midY}, 50 ${y + bh / 2}, ${bx} ${y + bh / 2}`} fill="none" className="stroke-ink-muted" strokeWidth={1.5} />
                <rect x={bx} y={y} width={bw} height={bh} rx={3} className={accent ? 'fill-accent-soft stroke-accent' : 'fill-paper stroke-line-strong'} strokeWidth={1.5} />
                <text x={bx + 10} y={y + 20} className="fill-ink text-[13px] font-semibold">{title}</text>
                <text x={bx + 10} y={y + 40} className="fill-ink text-[13px]">{l2}</text>
                <text x={bx + 10} y={y + 58} className="fill-ink-muted text-[12px]">{l3}</text>
              </g>
            )
            return (
              <>
                <circle cx={22} cy={midY} r={12} className="fill-paper stroke-ink" strokeWidth={1.5} />
                <text x={22} y={midY} textAnchor="middle" dominantBaseline="middle" className="fill-ink text-[11px]">idea</text>
                <Branch y={y1} title="Build without a test" l2={`EV ${fmtMoney(r.ev_build_blind)}`} l3={`→ ${BLIND_WORD[r.blind_decision]}`} />
                <Branch y={y2} title={`Test first (cost ${fmtMoney(s.c)})`} l2={`EV ${fmtMoney(r.ev_test)}`} l3={`Test worth ${fmtMoney(r.value_of_test)}: ${PRESELL_WORD[r.state].toLowerCase()}`} accent={r.state === 'TEST'} />
              </>
            )
          }}
        </ChartFrame>
        <div>
          <ChartFrame
            label={`Probability of at least one hit against the number of ideas tried, from 1 to 30, when each works with probability ${fmtPct0(s.p)}. With ${s.n} ideas it is ${fmtPctD(hits.p_at_least_one)}.`}
            height={(w) => (w < 480 ? 170 : 190)}
          >
            {(w, h) => {
              const m = { l: 40, r: 8, t: 10, b: 30 }
              const bw = (w - m.l - m.r) / 30
              const y = linear(0, 1, h - m.b, m.t)
              return (
                <>
                  {[0, 0.5, 1].map((t) => (
                    <g key={t}>
                      <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" />
                      <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                        {fmtPct0(t)}
                      </text>
                    </g>
                  ))}
                  {range(1, 30).map((n) => {
                    const v = experimentsToHit(s.p, n).p_at_least_one
                    return <rect key={n} x={m.l + (n - 1) * bw + 1} y={y(v)} width={Math.max(1, bw - 2)} height={Math.max(0, h - m.b - y(v))} className={n === s.n ? 'fill-accent' : 'fill-line-strong'} />
                  })}
                  {[1, 10, 20, 30].map((n) => (
                    <text key={n} x={m.l + (n - 0.5) * bw} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                      {n}
                    </text>
                  ))}
                  <text x={(m.l + w - m.r) / 2} y={h - 2} textAnchor="middle" className={AXIS_LABEL}>
                    ideas tried (n)
                  </text>
                </>
              )
            }}
          </ChartFrame>
          <Legend items={[{ swatch: boxSwatch('bg-accent'), label: 'P(at least one hit) at your number of ideas' }, { swatch: boxSwatch('bg-line-strong'), label: 'Other numbers of ideas' }]} />
        </div>
      </div>
    </Figure>
  )
}

/* =========================================================== Interactive 9 / I6: skill stock */

const I6_DEFAULTS = { h: 500, a: 1, beta: 0.7, delta: 0.1, years: 30, k0: 0 }

function SkillStockSimulator() {
  const [s, setS] = useState(I6_DEFAULTS)
  const set = (k: keyof typeof I6_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const r = skillStock(s.h, s.a, s.beta, s.delta, s.years, s.k0)
  const r10 = skillStock(s.h, s.a, s.beta, s.delta, 10, s.k0)
  const dbl = skillStock(s.h, s.a, s.beta, s.delta, 0, s.k0).doubling_hours_gain
  const halved = s.delta > 0 ? skillStock(s.h, s.a, s.beta, s.delta / 2, 0, s.k0).steady_state : null
  const halveGain = halved !== null && r.steady_state ? halved / r.steady_state : null
  const refs = useMemo(
    () =>
      [0.05, 0.1, 0.2].map((d) => ({
        d,
        pts: skillStock(s.h, s.a, s.beta, d, s.years, s.k0).path.map((v, t) => [t, v] as Pt),
      })),
    [s.h, s.a, s.beta, s.years, s.k0],
  )
  const cur: Pt[] = r.path.map((v, t) => [t, v])
  const top = Math.max(1, ...r.path, ...refs.flatMap((x) => x.pts.map((p) => p[1] as number)), r.steady_state ?? 0) * 1.05
  return (
    <Figure
      idPrefix="mga-skill"
      number={NUM['skill-stock-simulator']}
      kind="Interactive"
      title="A skill stock: practice, diminishing returns and decay"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note={
        <>
          Equation 7: K<sub>t+1</sub> = (1 − δ)K<sub>t</sub> + a·h<sup>β</sup>. The skill accumulates, saturates and decays;
          there is no compounding term: each year’s learning does not depend on the skill already held. Steady state
          a·h<sup>β</sup>/δ; half-life ln 2 ÷ −ln(1 − δ). The parameters are invented, the units arbitrary, and this is
          not a law of learning; individual variation is ignored. {DISCLAIMER}
        </>
      }
    >
      <KindBadge>Illustrative model · invented parameters, arbitrary units</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I6_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Practice hours per year (h)" value={s.h} min={0} max={3000} step={50} onChange={set('h')} format={(v) => `${fmtInt(v)} hours`} unit="hours" />
        <SliderField label="Efficiency (a)" value={s.a} min={0.1} max={5} step={0.1} onChange={set('a')} format={(v) => v.toFixed(1)} />
        <SliderField label="Curvature (β)" value={s.beta} min={0.1} max={1} step={0.05} onChange={set('beta')} format={(v) => v.toFixed(2)} hint="Below 1: diminishing returns to hours." />
        <SliderField label="Decay (δ)" value={s.delta} min={0} max={0.5} step={0.005} onChange={set('delta')} format={fmtPctField} inputScale={100} unit="%" />
        <SliderField label="Years shown" value={s.years} min={5} max={60} step={1} onChange={set('years')} format={(v) => `${v} years`} unit="years" />
        <SliderField label="Starting stock (K₀)" value={s.k0} min={0} max={2000} step={10} onChange={set('k0')} format={fmtInt} />
      </ControlGrid>
      <StatGrid cols={3} className="mt-6">
        <Stat
          label="Steady state"
          value={
            <StateValue id="i6-ss" state={r.state}>
              {r.steady_state === null ? 'No steady state (no decay)' : fmtDec(r.steady_state, 1)}
            </StateValue>
          }
          sub={r.steady_state === null ? 'With no decay the stock keeps rising linearly.' : 'Where yearly learning equals yearly decay.'}
          emphasis
        />
        <Stat label="Half-life (years)" value={<span data-testid="i6-hl">{r.half_life_years === null ? '—' : fmtDec(r.half_life_years, 1)}</span>} sub="Time for an unrefreshed skill to lose half its value." />
        <Stat label="Years to 90% of steady state" value={<span data-testid="i6-t90">{r.years_to_90pct === null ? '—' : fmtDec(r.years_to_90pct, 1)}</span>} sub="Counted from a starting stock of zero." />
        <Stat label="Stock after 10 years" value={<span data-testid="i6-y10">{fmtDec(r10.path[10], 1)}</span>} />
        <Stat label="Gain from doubling hours" value={<span data-testid="i6-dbl">×{fmtDec(dbl, 2)}</span>} sub="Doubling hours raises the steady state by 2^β." />
        <Stat label="Gain from halving decay" value={<span data-testid="i6-half">{halveGain === null ? '—' : `×${fmtDec(halveGain, 2)}`}</span>} sub="Halving δ doubles the steady state." />
      </StatGrid>
      <div className="mt-6">
        <LineChart
          label={`Skill stock over ${s.years} years for decay of 5%, 10% and 20%, and for your settings (${fmtPctD(s.delta)} decay). ${r.steady_state === null ? 'With no decay there is no steady state and the stock keeps rising.' : `Your stock levels off at ${fmtDec(r.steady_state, 1)}.`}`}
          series={[
            ...refs.map((x) => ({ pts: x.pts, cls: 'stroke-ink-faint', dash: x.d === 0.05 ? '2 3' : x.d === 0.1 ? '6 4' : '10 4 2 4', w: 1.8 }) as Series),
            { pts: cur, cls: 'stroke-accent', w: 3 },
          ]}
          x={[0, s.years]}
          y={[0, top]}
          xLabel="years"
          hlines={r.steady_state !== null ? [{ y: r.steady_state, cls: 'stroke-ink', dash: '5 4', label: `steady state ${fmtDec(r.steady_state, 1)}`, side: 'left' }] : []}
        />
        <Legend
          items={[
            { swatch: lineSwatch('stroke-accent'), label: `Your settings (δ ${fmtPctD(s.delta)})` },
            { swatch: lineSwatch('stroke-ink-faint', '2 3'), label: 'δ = 5%' },
            { swatch: lineSwatch('stroke-ink-faint', '6 4'), label: 'δ = 10%' },
            { swatch: lineSwatch('stroke-ink-faint', '10 4 2 4'), label: 'δ = 20%' },
            ...(r.steady_state !== null ? [{ swatch: lineSwatch('stroke-ink', '5 4'), label: 'Your steady state' }] : []),
          ]}
        />
      </div>
    </Figure>
  )
}

/* =========================================================== Interactive 10 / I7: long-term games */

const I7_DEFAULTS = { R: 3, T: 5, P: 1, d: 0.6 }
const GAME_WORD: Record<GameState, string> = { TRUST_PAYS: 'Trust pays', AT_THRESHOLD: 'At threshold', CHEATING_PAYS: 'Cheating pays' }
const GAME_TEXT: Record<GameState, string> = {
  TRUST_PAYS: 'Continuation is above the threshold: cooperating is worth more than cheating once.',
  AT_THRESHOLD: 'The two values are equal: you are indifferent (cooperation is still an equilibrium).',
  CHEATING_PAYS: 'Continuation is below the threshold: the relationship is too short to protect trust.',
}

function LongTermGamesCalculator() {
  const [s, setS] = useState(I7_DEFAULTS)
  const set = (k: keyof typeof I7_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const valid = s.T > s.R && s.R > s.P
  const g = valid ? longTermGame(s.R, s.T, s.P, s.d) : null
  const lines = useMemo(() => {
    if (!valid) return null
    const coop: Pt[] = []
    const cheat: Pt[] = []
    for (let i = 0; i <= 95; i++) {
      const d = i / 100
      const r = longTermGame(s.R, s.T, s.P, d)
      coop.push([d, r.value_cooperate])
      cheat.push([d, r.value_cheat])
    }
    return { coop, cheat }
  }, [valid, s.R, s.T, s.P])
  const yTop = lines ? Math.max(s.T * 2.2, (g?.value_cooperate ?? 0) * 1.2, 5) : 1
  return (
    <Figure
      idPrefix="mga-game"
      number={NUM['long-term-games-calculator']}
      kind="Interactive"
      title="Long-term games: when trust pays"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note={
        <>
          Equation 8: cooperating is worth R ÷ (1 − d); cheating once is worth T + d·P ÷ (1 − d). Cooperation is
          self-enforcing when d ≥ d* = (T − R) ÷ (T − P). Assumes permanent breakdown after cheating, known payoffs and a
          risk-neutral player. This is standard theory, not drawn from the sources. {DISCLAIMER}
        </>
      }
    >
      <KindBadge>Illustrative model · standard repeated-game theory</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I7_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={2}>
        <SliderField label="Reward for cooperating (R)" value={s.R} min={0} max={10} step={0.1} onChange={set('R')} format={(v) => v.toFixed(1)} />
        <SliderField label="Temptation to cheat (T)" value={s.T} min={0} max={20} step={0.1} onChange={set('T')} format={(v) => v.toFixed(1)} />
        <SliderField label="Punishment payoff (P)" value={s.P} min={-5} max={10} step={0.1} onChange={set('P')} format={(v) => v.toFixed(1)} />
        <SliderField label="Continuation probability (d)" value={s.d} min={0} max={0.99} step={0.01} onChange={set('d')} format={fmtPct0} inputScale={100} unit="%" />
      </ControlGrid>
      {g === null ? (
        <p role="status" data-testid="i7-invalid" className="mt-6 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
          Not a dilemma: requires temptation &gt; reward &gt; punishment.
        </p>
      ) : (
        <>
          <StatGrid cols={3} className="mt-6">
            <Stat label="Threshold d*" value={<span data-testid="i7-thr">{fmtRate(g.threshold)}</span>} sub="Cooperation needs continuation at or above this." />
            <Stat label="Value of cooperating" value={<span data-testid="i7-vc">{fmtRate(g.value_cooperate)}</span>} />
            <Stat label="Value of cheating" value={<span data-testid="i7-vd">{fmtRate(g.value_cheat)}</span>} />
            <Stat label="Expected relationship length" value={<span data-testid="i7-len">{fmtDec(g.expected_length, 1)} periods</span>} sub="1 ÷ (1 − d)." />
            <Stat
              label="Verdict"
              value={
                <StateValue id="i7-verdict" state={g.state}>
                  {GAME_WORD[g.state]}
                </StateValue>
              }
              sub={GAME_TEXT[g.state]}
              emphasis={g.state === 'TRUST_PAYS'}
            />
          </StatGrid>
          <div className="mt-6">
            <LineChart
              label={`Value of cooperating and of cheating against the continuation probability, from 0 to 95%. The lines cross at d* = ${fmtRate(g.threshold)}. At d = ${fmtPct0(s.d)} the verdict is ${GAME_WORD[g.state].toLowerCase()}.`}
              series={[
                { pts: lines?.coop ?? [], cls: 'stroke-accent', w: 3 },
                { pts: lines?.cheat ?? [], cls: 'stroke-ink', dash: '6 4', w: 2.5 },
              ]}
              x={[0, 0.95]}
              y={[Math.min(0, s.P), yTop]}
              xFmt={(v) => fmtPct0(v)}
              xTicks={[0, 0.2, 0.4, 0.6, 0.8]}
              xLabel="continuation probability (d)"
              vlines={g.threshold <= 0.95 ? [{ x: g.threshold, cls: 'stroke-line-strong', dash: '3 4', label: `d* = ${fmtRate(g.threshold)}` }] : []}
              dots={[{ x: s.d, y: g.value_cooperate, cls: 'fill-accent' }, { x: s.d, y: g.value_cheat, cls: 'fill-ink' }]}
            />
            <Legend
              items={[
                { swatch: lineSwatch('stroke-accent'), label: 'Cooperate: R ÷ (1 − d)' },
                { swatch: lineSwatch('stroke-ink', '6 4'), label: 'Cheat once: T + d·P ÷ (1 − d)' },
                { swatch: lineSwatch('stroke-line-strong', '3 4'), label: 'Threshold d*' },
              ]}
            />
          </div>
        </>
      )}
    </Figure>
  )
}

/* =========================================================== cover */

export function MathematicsOfGettingAheadCover() {
  const W = 960
  const H = 400
  const ox = 130
  const oy = 300
  const px = (t: number) => ox + t * 760
  const flat = `M ${px(0)} ${oy} L ${px(0.62)} ${oy - 150} L ${px(1)} ${oy - 150}`
  const gentle = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40
    return `${i ? 'L' : 'M'} ${px(t).toFixed(1)} ${(oy - 125 * ((Math.exp(2.6 * t) - 1) / (Math.exp(2.6) - 1)) * 1.0).toFixed(1)}`
  }).join(' ')
  const steep = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40
    return `${i ? 'L' : 'M'} ${px(t).toFixed(1)} ${(oy + 50 - 330 * t).toFixed(1)}`
  }).join(' ')
  return (
    <figure className="mb-10">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="mga-cover-desc" className="block h-auto w-full rounded-sm border border-line bg-paper">
        <title id="mga-cover-desc">Three rising lines with different shapes.</title>
        <desc>
          Three curves on one pair of axes: a line that rises and then goes flat, a gentle curve that bends upward, and a
          steep line that starts below zero and rises fastest.
        </desc>
        <line x1={ox} x2={ox} y1={50} y2={oy + 60} className="stroke-line-strong" strokeWidth={1.5} />
        <line x1={ox - 20} x2={px(1) + 20} y1={oy} y2={oy} className="stroke-ink-muted" strokeWidth={1.5} />
        <path d={flat} fill="none" className="stroke-ink-muted" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        <path d={gentle} fill="none" className="stroke-ink" strokeWidth={3} strokeLinecap="round" />
        <path d={steep} fill="none" className="stroke-accent" strokeWidth={4.5} strokeLinecap="round" />
        <circle cx={px(50 / 330)} cy={oy} r={6} className="fill-accent" />
      </svg>
      <figcaption className="mt-2 text-sm text-ink-faint">Cover: three income shapes on one axis. Only one starts below zero.</figcaption>
    </figure>
  )
}

/* =========================================================== dispatch */

export function MathematicsOfGettingAheadVisual({ id }: { id: string }) {
  switch (id) {
    case 'income-shapes-diagram':
      return <IncomeShapesDiagram />
    case 'slowlane-real-nominal-chart':
      return <SlowlaneRealNominalChart />
    case 'two-wealth-equations-calculator':
      return <TwoWealthEquationsCalculator />
    case 'leverage-per-hour-calculator':
      return <LeveragePerHourCalculator />
    case 'freedom-number-calculator':
      return <FreedomNumberCalculator />
    case 'cash-cycle-calculator':
      return <CashCycleCalculator />
    case 'presell-calculator':
      return <PresellCalculator />
    case 'value-equation-diagram':
      return <ValueEquationDiagram />
    case 'skill-stock-simulator':
      return <SkillStockSimulator />
    case 'long-term-games-calculator':
      return <LongTermGamesCalculator />
    default:
      return null
  }
}
