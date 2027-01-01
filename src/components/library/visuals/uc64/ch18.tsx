import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { Fig, Key, Lbl, Reading, Seg, Trace, VRule, HRule, ClipBox, f, roleColour, thousands, type Role } from './shared'
import { Card } from './blocks'
import { Badge, BarKey, ShareBars, type BarSeg } from './eval-blocks'
import { StatusLine, Swatch, tint } from './marks'
import {
  HW1_PROBLEMS,
  HW1_TOTAL,
  MAPPED_POINTS,
  MEMO_POINTS,
  MIDPOINT_DAY,
  MILESTONES,
  N_REQ_CAP,
  PCT_PER_POINT,
  RUBRIC,
  SPAN_DAYS,
  WEIGHTS,
  afterMidpointShare,
  allSuccessLower,
  compareStats,
  dayDate,
  groupTotal,
  tasksForLower,
  type Lane,
  type Weight,
} from './math-ch18'

/* ───────────────────────── f18-1 ───────────────────────── */

const AX_LO = -5
const AX_HI = 65
const pct = (day: number): string => `${((day - AX_LO) / (AX_HI - AX_LO)) * 100}%`
const minus = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : String(n))
const LANE_ROLE: Record<Lane, Role> = { project: 'c1', other: 'c2' }
/** Vertical placement of each marker: lane heading, then two sub-rows so that close days never overlap. */
const ROW_OF: Record<number, 0 | 1> = { 63: 1, 57: 1 }
const LANE_TOP: Record<Lane, number> = { project: 22, other: 108 }
const TICKS = Array.from({ length: 10 }, (_, i) => i * 7)

function F181() {
  const share = afterMidpointShare()
  return (
    <Fig
      id="f18-1"
      number="18.3"
      title="The Fall 2026 deadline calendar, counted in days from the project proposal."
      evidence={['SYNTHESIS']}
      note={`Axis = days since the proposal due date; project milestones are in the top lane. More than half of the ${SPAN_DAYS}-day span (${f(share * 100, 1)}%) lies after the midpoint, and the non-project deadlines at days 35, 52 and 57 fall inside it.`}
    >
      <div
        role="img"
        aria-label={`Timeline of days since the proposal deadline, Friday October 9, from day −5 to day 65. Project lane: ${MILESTONES.filter((m) => m.lane === 'project')
          .map((m) => `day ${m.day} ${m.label}`)
          .join('; ')}. Other coursework lane: ${MILESTONES.filter((m) => m.lane === 'other')
          .map((m) => `day ${m.day} ${m.label}`)
          .join('; ')}. The band from day ${MIDPOINT_DAY} to day ${SPAN_DAYS} is after the midpoint.`}
      >
        <div className="relative mx-4" style={{ height: 196 }}>
          <div aria-hidden className="absolute bottom-6 top-0 rounded-sm" style={{ left: pct(MIDPOINT_DAY), width: `${((SPAN_DAYS - MIDPOINT_DAY) / (AX_HI - AX_LO)) * 100}%`, background: tint('c3', 14) }} />
          <p aria-hidden className="absolute right-0 top-0 whitespace-nowrap text-xs font-semibold leading-none text-ink" style={{ left: pct(MIDPOINT_DAY), paddingLeft: 4 }}>
            after the midpoint
          </p>
          <p aria-hidden className="absolute left-0 whitespace-nowrap text-xs font-semibold leading-none" style={{ top: 2, color: roleColour('c1') }}>
            Project
          </p>
          <p aria-hidden className="absolute left-0 whitespace-nowrap text-xs font-semibold leading-none" style={{ top: LANE_TOP.other - 20, color: roleColour('c2') }}>
            Other coursework
          </p>
          {MILESTONES.map((m) => (
            <span key={m.day} aria-hidden className="absolute bottom-6 top-0 border-l border-dotted" style={{ left: pct(m.day), borderColor: 'var(--color-ink-muted)', opacity: 0.6 }} />
          ))}
          {MILESTONES.map((m) => {
            const row = ROW_OF[m.day] ?? 0
            const role = LANE_ROLE[m.lane]
            return (
              <span key={m.day} aria-hidden className="absolute -translate-x-1/2" style={{ left: pct(m.day), top: LANE_TOP[m.lane] + row * 30 }}>
                <span
                  className="inline-flex h-6 min-w-6 items-center justify-center rounded-full border-2 px-1 font-mono text-xs font-semibold text-ink"
                  style={{ borderColor: roleColour(role), background: m.release ? 'var(--color-paper)' : tint(role, 55), borderStyle: m.release ? 'dashed' : 'solid' }}
                >
                  {minus(m.day)}
                </span>
              </span>
            )
          })}
          <div aria-hidden className="absolute inset-x-0 bottom-6 border-t border-line-strong" />
          {TICKS.map((t) => (
            <span key={t} aria-hidden className="absolute bottom-0 -translate-x-1/2 font-mono text-xs text-ink-muted" style={{ left: pct(t) }}>
              {t}
            </span>
          ))}
        </div>
        <p className="mx-4 mt-1 text-xs text-ink-muted">days since the proposal deadline (day 0 = Fri Oct 9, 2026)</p>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <Swatch role="c1">project milestone (filled)</Swatch>
        <Swatch role="c2">other coursework (filled)</Swatch>
        <Swatch role="c3">after the midpoint, days {MIDPOINT_DAY} to {SPAN_DAYS}</Swatch>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="inline-block h-3 w-3 rounded-full border-2 border-dashed" style={{ borderColor: roleColour('c2') }} />
          release date (hollow)
        </span>
      </p>
      <ol className="mt-3 space-y-1.5 text-sm leading-snug text-ink">
        {MILESTONES.map((m) => {
          const d = dayDate(m.day)
          return (
            <li key={m.day} className="flex gap-2">
              <Badge role={LANE_ROLE[m.lane]}>{minus(m.day)}</Badge>
              <span className="min-w-0">
                <span className="font-mono text-xs text-ink-muted">
                  day {minus(m.day)} · {d.weekday} {d.label}
                </span>
                <br />
                {m.label}
                <span className="text-ink-muted"> ({m.lane === 'project' ? 'project' : 'other coursework'})</span>
              </span>
            </li>
          )
        })}
      </ol>
    </Fig>
  )
}

/* ───────────────────────── f18-2 ───────────────────────── */

const GROUP_ROLE: Record<Weight['group'], { role: Role; hatch?: boolean }> = {
  Project: { role: 'c1' },
  Homework: { role: 'c2' },
  'HW-based quizzes': { role: 'c3' },
  'Paper video': { role: 'c4' },
  'Peer review': { role: 'c1', hatch: true },
}
const GROUPS = Object.keys(GROUP_ROLE) as Weight['group'][]
const fmtPts = (v: number): string => (Number.isInteger(v) ? String(v) : f(v, 1))

function F182() {
  const finalPts = RUBRIC.reduce((s, r) => s + r.pts, 0)
  const segs: BarSeg[] = WEIGHTS.map((w) => ({ n: w.pts, ...GROUP_ROLE[w.group], text: fmtPts(w.pts) }))
  const rubric: BarSeg[] = RUBRIC.map((r) => ({ n: r.pts, role: r.name === 'Results' ? 'c3' : r.name === 'Methods' || r.name === 'Reproducibility' ? 'c1' : 'c2', text: String(r.pts) }))
  return (
    <Fig
      id="f18-2"
      number="18.1"
      title="How the 100 points of the course grade are distributed."
      evidence={['SYNTHESIS']}
      note="Percent of the course grade; the lower bar splits the 15% final submission into its 25 rubric points. The Results section alone is worth 6 percentage points."
    >
      <ShareBars
        total={100}
        ticks={[0, 0.25, 0.5, 0.75, 1]}
        ariaLabel={`Stacked bar of the 100 percent course grade: ${GROUPS.map((g) => `${g} ${fmtPts(groupTotal(g))}`).join(', ')}.`}
        rows={[{ label: 'Course grade, 100 points (each segment is one graded item)', segs, end: '100%' }]}
      />
      <BarKey items={GROUPS.map((g) => ({ role: GROUP_ROLE[g].role, hatch: GROUP_ROLE[g].hatch, text: `${g} ${fmtPts(groupTotal(g))}%` }))} />
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink">
        {GROUPS.map((g) => (
          <li key={g}>
            <span className="font-semibold">
              {g} {fmtPts(groupTotal(g))}%
            </span>
            <span className="text-ink-muted">: {WEIGHTS.filter((w) => w.group === g).map((w) => `${w.name} ${fmtPts(w.pts)}`).join(', ')}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <ShareBars
          total={finalPts}
          ticks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
          ariaLabel={`The 25 rubric points of the final submission: ${RUBRIC.map((r) => `${r.name} ${r.pts}`).join(', ')}.`}
          rows={[{ label: `Final submission, ${finalPts} rubric points = 15% of the grade (1 point = ${f(PCT_PER_POINT, 1)} percentage points)`, segs: rubric, end: '15%' }]}
        />
      </div>
      <div className="@container">
        <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1 text-sm leading-snug text-ink @min-[30rem]:grid-cols-2">
          {RUBRIC.map((r) => (
            <li key={r.name} className={r.name === 'Results' ? 'font-semibold' : undefined}>
              {r.name} {r.pts} {r.pts === 1 ? 'pt' : 'pts'} = {f(r.pts * PCT_PER_POINT, 1)}%
            </li>
          ))}
        </ul>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f18-3 ───────────────────────── */

interface Memo {
  n: number
  label: string
  to: string
  dashed?: boolean
  via?: string
}
const MEMO: Memo[] = [
  { n: 1, label: 'retriever', to: 'P3' },
  { n: 2, label: 'tool-call protocol', to: 'P6' },
  { n: 3, label: 'termination rule', to: 'P7' },
  { n: 4, label: 'search tool', to: 'P9' },
  { n: 5, label: 'terminal observation', to: 'P10' },
  { n: 6, label: 'compaction', to: 'P11' },
  { n: 7, label: 'memory', to: 'P12' },
  { n: 8, label: 'approval policy', to: 'P13' },
  { n: 9, label: 'sandbox', to: 'P10', dashed: true, via: 'provided sandbox.py' },
  { n: 10, label: 'limitations', to: 'whole', dashed: true, via: 'spans several' },
]

function F183() {
  const prob = (id: string) => HW1_PROBLEMS.find((p) => p.id === id)
  return (
    <Fig
      id="f18-3"
      number="18.4"
      title="Each of the ten design-memo questions points back to a Homework 1 decision."
      evidence={['SYNTHESIS']}
      note="Left: memo questions. Right: the HW1 problems (with points) where each decision is made. Dashed lines mark questions that are not tied to one problem alone."
    >
      <div className="@container" role="img" aria-label={`Ten design-memo questions and the Homework 1 problems they point to: ${MEMO.map((m) => `${m.n} ${m.label} to ${m.to === 'whole' ? 'the whole harness' : m.to}${m.via ? ` (${m.via}, dashed)` : ''}`).join('; ')}. Mapped problem points sum to ${MAPPED_POINTS}; the memo is ${MEMO_POINTS} of ${HW1_TOTAL} HW1 points.`}>
        <p className="mb-2 hidden grid-cols-[minmax(0,1fr)_5.5rem_minmax(0,1fr)] gap-2 text-sm font-semibold text-ink @min-[34rem]:grid">
          <span style={{ color: roleColour('c1') }}>Design-memo question</span>
          <span aria-hidden />
          <span style={{ color: roleColour('c2') }}>HW1 problem (points)</span>
        </p>
        <ol className="space-y-2">
          {MEMO.map((m) => {
            const p = prob(m.to)
            return (
              <li key={m.n} className="grid grid-cols-1 items-stretch gap-1 @min-[34rem]:grid-cols-[minmax(0,1fr)_5.5rem_minmax(0,1fr)] @min-[34rem]:gap-2">
                <Card role="c1">
                  <span className="mr-2 font-mono text-xs text-ink-muted">{m.n}</span>
                  {m.label}
                </Card>
                <p className="flex flex-col items-center justify-center text-center text-xs leading-tight text-ink-muted" aria-hidden={!m.via}>
                  <span aria-hidden className="text-xl leading-none" style={{ color: roleColour(m.dashed ? 'c3' : 'ink') }}>
                    <span className="@min-[34rem]:hidden">{m.dashed ? '┆ ↓' : '↓'}</span>
                    <span className="hidden @min-[34rem]:inline">{m.dashed ? '╌╌▸' : '──▸'}</span>
                  </span>
                  {m.via ? <span>{m.via}</span> : null}
                </p>
                <Card role="c2" dashed={m.dashed}>
                  {p ? (
                    <>
                      <span className="font-mono text-xs text-ink-muted">{p.id} </span>
                      <span className="font-semibold">{p.name}</span> <span className="text-ink-muted">({p.pts})</span>
                      {m.n === 9 ? <span className="block text-xs text-ink-muted">same problem as question 5</span> : null}
                    </>
                  ) : (
                    <span className="font-semibold">whole harness</span>
                  )}
                </Card>
              </li>
            )
          })}
        </ol>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <Swatch role="c1">memo question</Swatch>
        <Swatch role="c2">HW1 problem</Swatch>
        <Swatch role="c3">dashed link: not tied to one problem alone</Swatch>
      </p>
      <p className="mt-3 rounded-sm border border-line-strong px-3 py-2 text-sm leading-snug text-ink">
        Mapped problem points sum to {MAPPED_POINTS}; the memo is worth {MEMO_POINTS} of {HW1_TOTAL} HW1 points ({f((MEMO_POINTS / HW1_TOTAL) * 100, 1)}%).
      </p>
      <Reading items={['Grading criterion: decisions visible in your code and saved conversations; reasoning holds up.']} />
    </Fig>
  )
}

/* ───────────────────────── i18-1 ───────────────────────── */

const N0 = 30
const K1_0 = 24
const K2_0 = 18
const curve: [number, number][] = Array.from({ length: 60 }, (_, i) => [i + 1, allSuccessLower(i + 1)])
const NEEDED = tasksForLower(0.9)

function I181() {
  const [n, setN] = useState(N0)
  const [k1, setK1] = useState(K1_0)
  const [k2, setK2] = useState(K2_0)
  const [clamped, setClamped] = useState<string | null>(null)
  const reset = () => {
    setN(N0)
    setK1(K1_0)
    setK2(K2_0)
    setClamped(null)
  }
  const changeN = (v: number) => {
    const msgs: string[] = []
    if (k1 > v) msgs.push(`agent successes lowered from ${k1} to ${v}`)
    if (k2 > v) msgs.push(`baseline successes lowered from ${k2} to ${v}`)
    setN(v)
    setK1((k) => Math.min(k, v))
    setK2((k) => Math.min(k, v))
    setClamped(msgs.length ? `Tasks reduced to ${v}: ${msgs.join('; ')}.` : null)
  }
  const s = useMemo(() => compareStats(n, k1, k2), [n, k1, k2])
  const ci = (a: [number, number]) => `[${f(a[0], 3)}, ${f(a[1], 3)}]`
  const nReq = s.nReq === null ? null : s.nReq > N_REQ_CAP ? 'more than 100,000' : thousands(s.nReq)
  const nReqText = s.seZero ? 'not defined (SE = 0)' : s.noGap ? 'no gap: n_req not defined' : (nReq ?? '—')
  const bar = (c: ChartCtx, p: number, [lo, hi]: [number, number], y: number, series: 'lib-c1' | 'lib-c2', name: string) => (
    <g>
      <Seg c={c} a={[lo, y]} b={[hi, y]} series={series} width={4} />
      <Seg c={c} a={[lo, y - 0.14]} b={[lo, y + 0.14]} series={series} width={2.5} />
      <Seg c={c} a={[hi, y - 0.14]} b={[hi, y + 0.14]} series={series} width={2.5} />
      <circle cx={c.sx(p)} cy={c.sy(y)} r={6.5} style={{ fill: `var(--${series})`, stroke: 'var(--color-paper)' }} strokeWidth={2} />
      <Lbl c={c} at={[lo, y]} dx={-6} dy={4} anchor="end" series={series} size={11}>
        {f(lo, 3)}
      </Lbl>
      <Lbl c={c} at={[hi, y]} dx={6} dy={4} anchor="start" series={series} size={11}>
        {f(hi, 3)}
      </Lbl>
      <Lbl c={c} at={[p, y]} dy={-14} anchor={p < 0.15 ? 'start' : p > 0.85 ? 'end' : 'middle'} series={series} bold size={12}>
        {`${name} ${f(p, 3)}`}
      </Lbl>
    </g>
  )
  return (
    <Fig
      id="i18-1"
      number="18.2"
      kind="Interactive"
      title="How many tasks make a comparison believable?"
      note="Bars are 95% Wilson intervals for the success rate of each system. Raising n at fixed rates narrows the bars and raises z by about the square root of the ratio of task counts; the dashed curve shows why one success proves little."
    >
      <ControlGrid max={3}>
        <SliderField label="Tasks per system n" unit="tasks" value={n} min={1} max={200} step={1} format={(v) => String(Math.round(v))} onChange={changeN} />
        <SliderField label="Agent successes k1" unit="tasks" value={k1} min={0} max={n} step={1} format={(v) => String(Math.round(v))} onChange={(v) => { setK1(v); setClamped(null) }} />
        <SliderField label="Baseline successes k2" unit="tasks" value={k2} min={0} max={n} step={1} format={(v) => String(Math.round(v))} onChange={(v) => { setK2(v); setClamped(null) }} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      {clamped ? <StatusLine>{clamped}</StatusLine> : null}
      <div className="mt-4">
        <ChartPlot
          x={[0, 1]}
          y={[0, 3]}
          xTicks={(w) => (w < 430 ? [0, 0.25, 0.5, 0.75, 1] : [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1])}
          yTicks={[]}
          xFormat={(v) => (v === 0 || v === 1 ? String(v) : f(v, v * 100 % 25 === 0 ? 2 : 1))}
          xLabel="success rate"
          padRight={44}
          height={(w) => Math.round(Math.min(240, Math.max(190, w * 0.42)))}
          label={`Success rates with 95 percent Wilson intervals. Agent ${f(s.p1, 3)}, interval ${ci(s.ci1)}. Baseline ${f(s.p2, 3)}, interval ${ci(s.ci2)}.`}
        >
          {(c: ChartCtx) => (
            <g>
              {bar(c, s.p1, s.ci1, 2.1, 'lib-c1', 'Agent')}
              {bar(c, s.p2, s.ci2, 0.9, 'lib-c2', 'Baseline')}
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'agent: point = success rate, bar = 95% Wilson interval' },
          { series: 'lib-c2', text: 'baseline' },
        ]}
      />
      <div className="mt-3">
        <StatGrid cols={2}>
          <Stat label="Agent rate p1 and 95% interval" value={`${f(s.p1, 3)} ${ci(s.ci1)}`} />
          <Stat label="Baseline rate p2 and 95% interval" value={`${f(s.p2, 3)} ${ci(s.ci2)}`} />
          <Stat label="Difference d = p1 − p2" value={f(s.d, 3)} />
          <Stat label="Standard error of d" value={f(s.se, 4)} />
          <Stat label="z statistic" value={s.z === null ? 'omitted (SE = 0)' : f(s.z, 2)} />
          <Stat label="Two-sided p-value" value={s.pValue === null ? 'omitted (SE = 0)' : f(s.pValue, 3)} />
          <Stat label="Tasks per system for 80% power at these rates" value={nReqText} emphasis />
        </StatGrid>
      </div>
      {s.seZero ? <StatusLine tone="warn">SE = 0: all tasks agree, no test possible.</StatusLine> : null}
      {s.baselineAhead && !s.seZero ? <StatusLine>Baseline is ahead: d is negative; the required n uses |d|.</StatusLine> : null}
      <p className="label-mono mb-1 mt-5 text-ink-muted">If every task succeeds: lower bound on the success rate</p>
      <ChartPlot
        x={[1, 60]}
        y={[0, 1]}
        xTicks={(w) => (w < 430 ? [1, 20, 40, 60] : [1, 10, 20, 30, 40, 50, 60])}
        yTicks={[0, 0.25, 0.5, 0.75, 1]}
        yFormat={(v) => f(v, 2)}
        xLabel="tasks n (all successes)"
        yLabel="lower bound 0.025^(1/n)"
        height={(w) => Math.round(Math.min(280, Math.max(210, w * 0.45)))}
        label={`The 95 percent lower bound 0.025 to the power 1 over n after n successes in n tasks. It reaches 0.9 at n = ${NEEDED}. ${n <= 60 ? `Current n = ${n}: ${f(allSuccessLower(n), 3)}.` : `Current n = ${n} is off the right edge: ${f(allSuccessLower(n), 3)}.`}`}
      >
        {(c: ChartCtx) => (
          <g>
            <HRule c={c} y={0.9} series="lib-c3" />
            <VRule c={c} x={NEEDED} series="lib-c3" dotted />
            <Trace pts={curve} c={c} series="lib-c4" width={2.5} />
            <ClipBox c={c}>
              {n <= 60 ? (
                <g>
                  <VRule c={c} x={n} series="lib-c1" dashed={false} width={1.5} />
                  <circle cx={c.sx(n)} cy={c.sy(allSuccessLower(n))} r={5.5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
                </g>
              ) : null}
            </ClipBox>
            <Lbl c={c} at={[NEEDED, 0.9]} dx={6} dy={22} series="lib-c3" bold size={11}>
              n = {NEEDED}
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Reading
        items={[
          `Dashed line: 0.9. The all-success lower bound 0.025^(1/n) first reaches 0.9 at n = ${NEEDED}. At n = ${n} it is ${f(allSuccessLower(n), 3)}${n > 60 ? ' (beyond the plotted range of 60)' : ''}.`,
        ]}
      />
    </Fig>
  )
}

export function Ch18Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f18-1':
      return <F181 />
    case 'f18-2':
      return <F182 />
    case 'i18-1':
      return <I181 />
    case 'f18-3':
      return <F183 />
    default:
      return null
  }
}
