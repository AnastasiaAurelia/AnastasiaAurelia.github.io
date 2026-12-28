import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, LegendItem, Plane, PlaneText, PolyLine, Poly, Segment, usePlane, fmt, fmtTrim } from '@/components/library/viz-kit'
import { BarChart } from '@/components/library/raster-kit'
import { Fig, IntegerField, LegendList, Panel, PanelGrid, ScaledSvg, SelectField, SeriesDot, Status, UnitFrame, useSvgId } from './shared'
import { TreeDiagram, type TreeNodeSpec } from '@/components/library/tree-kit'
import {
  FREQ_EVENTS,
  OUTCOMES16,
  REGION_CODES,
  SURVEY,
  VENN3,
  VENN_EVENTS,
  drawTrials,
  gridMeeting,
  isMeeting,
  meetingSeries,
  minutesText,
  summarize,
  vennLabelPoints,
  wobble,
  type FreqEventKey,
} from './math-ch01'

/* ───────────────────────── f1-1 ───────────────────────── */

function F11() {
  const nodes = useMemo<TreeNodeSpec[]>(() => {
    const out: TreeNodeSpec[] = [{ id: 'root', parent: null }]
    for (let x = 1; x <= 4; x++) {
      const hx = x === 2 ? 'lib-c1' : x === 3 ? 'lib-c2' : undefined
      out.push({ id: `x${x}`, parent: 'root', edge: `X = ${x}`, colour: hx })
      for (let y = 1; y <= 4; y++) {
        const hit = (x === 2 && y === 3 ? 'lib-c1' : x === 3 && y === 2 ? 'lib-c2' : undefined) as 'lib-c1' | 'lib-c2' | undefined
        out.push({ id: `x${x}y${y}`, parent: `x${x}`, edge: `Y = ${y}`, label: `(${x},${y})`, colour: hit, labelColour: hit })
      }
    }
    return out
  }, [])
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="Two rolls of a four-sided die as a grid of 16 outcomes and as a tree with 16 leaves."
      note="Left: each dot is one outcome (first roll on the horizontal axis, second roll on the vertical axis). Right: the same 16 outcomes as paths of a tree. The two highlighted outcomes are different because order matters in this model."
    >
      <PanelGrid>
        <Panel title="Grid" footer="16 outcomes">
          <Plane x={[0.5, 4.5]} y={[0.5, 4.5]} tickStep={1} axisLabels={['X (first roll)', 'Y (second roll)']} label="Grid of the 16 outcomes (x, y) of two rolls of a four-sided die, with (2,3) and (3,2) highlighted in different colours">
            {OUTCOMES16.map(([x, y]) => (
              <SeriesDot key={`${x}${y}`} at={[x, y]} series="lib-c4" r={4.5} />
            ))}
            <SeriesDot at={[2, 3]} series="lib-c1" r={7} />
            <SeriesDot at={[3, 2]} series="lib-c2" r={7} />
          </Plane>
        </Panel>
        <Panel title="Tree" footer="16 outcomes">
          <TreeDiagram nodes={nodes} rowHeight={21} leafLabelWidth={46} label="Tree of two rolls of a four-sided die: 4 first-roll branches, each with 4 second-roll branches, 16 leaves; the paths to (2,3) and (3,2) are highlighted in different colours" />
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">(2,3): a 2 then a 3</LegendItem>
        <LegendItem series="lib-c2">(3,2): a 3 then a 2</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f1-2 ───────────────────────── */

const LABELS = vennLabelPoints()
const circlePath = (c: { cx: number; cy: number; r: number }) => `M${c.cx - c.r} ${c.cy}a${c.r} ${c.r} 0 1 0 ${2 * c.r} 0a${c.r} ${c.r} 0 1 0 ${-2 * c.r} 0Z`

/** Three-circle Venn diagram with the given region codes shaded (clip paths intersect: inside / outside each circle). */
function Venn3({ shaded, label }: { shaded: readonly string[]; label: string }) {
  const uid = useSvgId()
  const { A, B, C, w, h } = VENN3
  const circles = { A, B, C }
  const clip = (name: 'A' | 'B' | 'C', inn: boolean) => `url(#${uid}-${inn ? 'in' : 'out'}-${name})`
  return (
    <ScaledSvg w={w} h={h} label={label} maxWidth={300}>
      <defs>
        {(['A', 'B', 'C'] as const).map((k) => (
          <g key={k}>
            <clipPath id={`${uid}-in-${k}`}>
              <path d={circlePath(circles[k])} />
            </clipPath>
            <clipPath id={`${uid}-out-${k}`}>
              <path clipRule="evenodd" d={`M0 0H${w}V${h}H0Z${circlePath(circles[k])}`} />
            </clipPath>
          </g>
        ))}
      </defs>
      <rect x={0.5} y={0.5} width={w - 1} height={h - 1} className="stroke-line-strong" style={{ fill: 'var(--color-line)', fillOpacity: 0.45 }} strokeWidth={1} />
      {shaded.map((code) => (
        <g key={code} clipPath={clip('A', code[0] === '1')}>
          <g clipPath={clip('B', code[1] === '1')}>
            <g clipPath={clip('C', code[2] === '1')}>
              <rect x={0} y={0} width={w} height={h} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.5 }} />
            </g>
          </g>
        </g>
      ))}
      {(['A', 'B', 'C'] as const).map((k) => (
        <circle key={k} cx={circles[k].cx} cy={circles[k].cy} r={circles[k].r} style={{ fill: 'none', stroke: 'var(--lib-c4)' }} strokeWidth={0.9} />
      ))}
      {REGION_CODES.map((c) => (
        <text key={c} x={LABELS[c][0]} y={LABELS[c][1] + 1.6} textAnchor="middle" className="fill-ink" style={{ fontSize: 4.6 }}>
          {c}
        </text>
      ))}
      <g className="fill-ink-muted" style={{ fontSize: 5.2, fontWeight: 600 }}>
        <text x={5} y={9}>A</text>
        <text x={w - 5} y={9} textAnchor="end">B</text>
        <text x={w - 5} y={h - 4} textAnchor="end">C</text>
      </g>
    </ScaledSvg>
  )
}

function F12() {
  return (
    <Fig
      id="f1-2"
      number="1.2"
      title="Three events cut the sample space into eight regions, and every combination of events is a union of regions."
      note="Each region is labelled by whether A, B, C occur (1) or not (0). Shaded regions show the event named above each copy of the diagram. The same eight regions are used in all four panels; only the shading changes."
    >
      <PanelGrid cols={4}>
        {VENN_EVENTS.map((e) => (
          <Panel key={e.key} title={e.title} footer={`${e.regions.length} ${e.regions.length === 1 ? 'region' : 'regions'} — ${e.name}`}>
            <Venn3 shaded={e.regions} label={`Venn diagram of three events A, B, C with eight labelled regions; shaded: ${e.name}, ${e.regions.length} of 8 regions (${e.regions.join(', ')})`} />
          </Panel>
        ))}
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f1-3 ───────────────────────── */

function F13() {
  const uid = useSvgId()
  const F = { cx: 40, cy: 52, r: 30 }
  const N = { cx: 80, cy: 52, r: 30 }
  const w = 120
  const h = 104
  const t = (v: number) => (v / 100).toFixed(2)
  const font = { fontSize: 4.8 }
  const bracket = (x1: number, x2: number, y: number, up: boolean) => `M${x1} ${y + (up ? 2.5 : -2.5)}V${y}H${x2}V${y + (up ? 2.5 : -2.5)}`
  return (
    <Fig
      id="f1-3"
      number="1.3"
      title="A survey of library members, partitioned into four disjoint pieces whose probabilities add to 1."
      note="Rectangle = all members; circles = readers of each type. The 62% and 48% are totals over two pieces each, so the overlap 0.30 is counted in both. Subtracting the overlap and normalizing gives the 0.20 outside both circles."
    >
      <ScaledSvg w={w} h={h} maxWidth={460} label="Venn diagram of library members: fiction readers F and nonfiction readers N. Neither X = 0.20, fiction only Y = 0.32, both Z = 0.30, nonfiction only W = 0.18. P(F) = Y + Z = 0.62 and P(N) = Z + W = 0.48">
        <defs>
          <clipPath id={`${uid}-f`}>
            <circle cx={F.cx} cy={F.cy} r={F.r} />
          </clipPath>
        </defs>
        <rect x={0.5} y={0.5} width={w - 1} height={h - 1} className="stroke-line-strong" style={{ fill: 'var(--color-line)', fillOpacity: 0.45 }} strokeWidth={1} />
        <circle cx={F.cx} cy={F.cy} r={F.r} style={{ fill: 'var(--color-paper)' }} />
        <circle cx={N.cx} cy={N.cy} r={N.r} style={{ fill: 'var(--color-paper)' }} />
        <circle cx={F.cx} cy={F.cy} r={F.r} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.18 }} />
        <circle cx={N.cx} cy={N.cy} r={N.r} style={{ fill: 'var(--lib-c2)', fillOpacity: 0.18 }} />
        <circle cx={N.cx} cy={N.cy} r={N.r} clipPath={`url(#${uid}-f)`} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.25 }} />
        <circle cx={F.cx} cy={F.cy} r={F.r} style={{ fill: 'none', stroke: 'var(--lib-c1)' }} strokeWidth={1.3} />
        <circle cx={N.cx} cy={N.cy} r={N.r} style={{ fill: 'none', stroke: 'var(--lib-c2)' }} strokeWidth={1.3} />
        <g className="fill-ink" style={font} textAnchor="middle">
          <text x={25} y={45}>Y = {t(SURVEY.fictionOnly)}</text>
          <text x={25} y={52}>fiction</text>
          <text x={25} y={59}>only</text>
          <text x={60} y={49.5}>Z = {t(SURVEY.both)}</text>
          <text x={60} y={56.5}>both</text>
          <text x={95} y={45}>W = {t(SURVEY.nonfictionOnly)}</text>
          <text x={95} y={52}>nonfiction</text>
          <text x={95} y={59}>only</text>
          <text x={14} y={93} textAnchor="middle">X = {t(SURVEY.neither)}</text>
          <text x={14} y={100} textAnchor="middle">neither</text>
        </g>
        <g className="fill-ink-muted" style={{ fontSize: 5.2, fontWeight: 600 }}>
          <text x={12} y={30}>F</text>
          <text x={w - 12} y={30} textAnchor="end">N</text>
        </g>
        <path d={bracket(10, 70, 14, true)} className="stroke-ink-muted" style={{ fill: 'none' }} strokeWidth={0.9} />
        <text x={40} y={10} textAnchor="middle" className="fill-ink" style={font}>P(F) = Y + Z = 0.62</text>
        <path d={bracket(50, 110, 90, false)} className="stroke-ink-muted" style={{ fill: 'none' }} strokeWidth={0.9} />
        <text x={80} y={99} textAnchor="middle" className="fill-ink" style={font}>P(N) = Z + W = 0.48</text>
      </ScaledSvg>
      <LegendList>
        <LegendItem series="lib-c1">F: fiction readers</LegendItem>
        <LegendItem series="lib-c2">N: nonfiction readers</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f1-4 ───────────────────────── */

const THIRDS: [number, string][] = [[0, '0'], [1 / 3, '1/3'], [2 / 3, '2/3'], [1, '1']]

function F14() {
  const dots = useMemo(() => {
    const o: { s: number; t: number; meet: boolean; border: boolean }[] = []
    for (let i = 0; i <= 3; i++) for (let j = 0; j <= 3; j++) o.push({ s: i / 3, t: j / 3, meet: isMeeting(i, j, 1), border: Math.abs(i - j) === 1 })
    return o
  }, [])
  return (
    <Fig
      id="f1-4"
      number="1.4"
      title="The meeting problem as an area in the unit square, beside a 4 by 4 grid version of the same problem."
      note="Left: uniform law = area; the friends fail to meet in the two corner triangles. Right: the same problem with arrival times restricted to four values; borderline pairs (exactly 20 minutes apart) count as meetings, so the probability is larger."
    >
      <PanelGrid>
        <Panel title="Continuous: area" footer={<span className="font-mono">P(meet) = 1 − 2(2/9) = 5/9</span>}>
          <Plane x={[-0.16, 1.05]} y={[-0.16, 1.05]} bare label="Unit square of arrival times s (Friend 1) and t (Friend 2). The band where the two differ by at most 1/3 hour is the meeting region, area 5/9; two corner triangles of area 2/9 each are the failing region">
            <UnitFrame ticks={THIRDS} xName="s: Friend 1 arrival (hours after noon)" yName="t: Friend 2" />
            <Poly pts={[[0, 0], [1 / 3, 0], [1, 2 / 3], [1, 1], [2 / 3, 1], [0, 1 / 3]]} series="lib-c1" opacity={0.35} width={1} />
            <Poly pts={[[0, 1 / 3], [0, 1], [2 / 3, 1]]} series="lib-c2" opacity={0.35} width={1} />
            <Poly pts={[[1 / 3, 0], [1, 0], [1, 2 / 3]]} series="lib-c2" opacity={0.35} width={1} />
            <Segment a={[0, 1 / 3]} b={[2 / 3, 1]} dashed className="stroke-ink" width={1.25} />
            <Segment a={[1 / 3, 0]} b={[1, 2 / 3]} dashed className="stroke-ink" width={1.25} />
            <PlaneText at={[0.5, 0.5]} anchor="middle" series="lib-c1" offset={[0, 4]}>5/9</PlaneText>
            <PlaneText at={[0.2, 0.84]} anchor="middle" series="lib-c2" offset={[0, 4]}>2/9</PlaneText>
            <PlaneText at={[0.82, 0.2]} anchor="middle" series="lib-c2" offset={[0, 4]}>2/9</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Grid: 16 points" footer={<span className="font-mono">P(meet) = 10/16</span>}>
          <Plane x={[-0.16, 1.05]} y={[-0.16, 1.05]} bare label="The same problem on a 4 by 4 grid of arrival times 0, 1/3, 2/3, 1: ten points where the arrival times differ by at most 1/3 hour are meetings, six are not; the six borderline pairs exactly one step apart are ringed">
            <UnitFrame ticks={THIRDS} xName="s: Friend 1 arrival (hours after noon)" yName="t: Friend 2" />
            {dots.filter((d) => d.border).map((d) => (
              <SeriesDot key={`r${d.s}${d.t}`} at={[d.s, d.t]} series="lib-ink" r={10} ring />
            ))}
            {dots.map((d) => (
              <SeriesDot key={`d${d.s}${d.t}`} at={[d.s, d.t]} series={d.meet ? 'lib-c1' : 'lib-c4'} r={5} />
            ))}
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">continuous: meeting band |s − t| ≤ 1/3 (area 5/9), dashed boundary lines t = s ± 1/3</LegendItem>
        <LegendItem series="lib-c2">continuous: the two no-meeting triangles (area 2/9 each), t − s &gt; 1/3 and s − t &gt; 1/3</LegendItem>
        <LegendItem series="lib-c4">grid: not meeting (6 points); coloured dots meet (10 points); rings mark the six borderline pairs, exactly one step (20 min) apart</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

/** All grid points (i/N, j/N) in two paths (meeting / not meeting): round-capped zero-length segments, one element per colour. */
function GridDots({ N, k }: { N: number; k: number }) {
  const { sx, sy, unit } = usePlane()
  const r = Math.min(4.5, Math.max(1.1, (unit / N) * 0.3))
  let meet = ''
  let miss = ''
  for (let i = 0; i <= N; i++) {
    for (let j = 0; j <= N; j++) {
      const seg = `M${sx(i / N).toFixed(1)} ${sy(j / N).toFixed(1)}h0`
      if (isMeeting(i, j, k)) meet += seg
      else miss += seg
    }
  }
  return (
    <g strokeLinecap="round" strokeWidth={2 * r}>
      <path d={miss} style={{ stroke: 'var(--lib-c4)' }} />
      <path d={meet} style={{ stroke: 'var(--lib-c1)' }} />
    </g>
  )
}

function I11() {
  const [N, setN] = useState(3)
  const [k, setK] = useState(1)
  const [note, setNote] = useState(false)
  const g = gridMeeting(N, k)
  const series = useMemo(() => meetingSeries(N, k), [N, k])
  const reset = () => {
    setN(3)
    setK(1)
    setNote(false)
  }
  const changeN = (n: number) => {
    if (k > n) {
      setK(n)
      setNote(true)
    } else setNote(false)
    setN(n)
  }
  const [cn, cd] = g.continuousFraction
  const pf = (p: number) => p.toFixed(4)
  const signed = (v: number) => (Math.abs(v) < 5e-5 ? '0.0000' : `${v > 0 ? '+' : '−'}${Math.abs(v).toFixed(4)}`)
  return (
    <Fig
      id="i1-1"
      number="1.5"
      kind="Interactive"
      title="From a coarse grid to the continuous square: how the discrete meeting probability approaches the area."
      note="Each dot is one equally likely outcome of the grid model; green dots are meetings. As N grows the dots fill the square and the grid probability approaches the shaded area. The patience in hours is k/N."
    >
      <ControlGrid max={2}>
        <SliderField label="Grid size N" value={N} min={1} max={60} step={1} onChange={changeN} format={(v) => String(v)} />
        <SliderField label="Patience k (grid steps)" value={k} min={0} max={N} step={1} onChange={(v) => { setK(v); setNote(false) }} format={(v) => String(v)} unit="steps" />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      {note ? <Status>k was reduced to N</Status> : null}
      <div className="mt-5">
        <PanelGrid>
          <Panel title="The grid and the area">
            <Plane x={[-0.16, 1.05]} y={[-0.16, 1.05]} bare label={`Unit square with the ${g.outcomes} grid outcomes for N = ${N}; green dots meet (${g.meeting}), grey dots do not; the two shaded corner triangles are the continuous failing region for patience ${fmt(g.w, 4)} hours`}>
              <UnitFrame ticks={[[0, '0'], [0.5, '0.5'], [1, '1']]} xName="s (hours after noon)" yName="t" />
              {g.w < 1 ? <Poly pts={[[0, g.w], [0, 1], [1 - g.w, 1]]} series="lib-c2" opacity={0.25} width={1} /> : null}
              {g.w < 1 ? <Poly pts={[[g.w, 0], [1, 0], [1, 1 - g.w]]} series="lib-c2" opacity={0.25} width={1} /> : null}
              <GridDots N={N} k={k} />
            </Plane>
          </Panel>
          <Panel title="P_N(meet) against N">
            <Plane equal={false} aspect={0.62} x={[0, 60]} y={[0, 1.05]} tickStep={[10, 0.25]} axisLabels={['N', 'P']} label={`Grid probability of meeting against grid size N for the current patience ratio k/N = ${fmt(g.w, 4)}; the dashed line is the continuous value ${fmt(g.continuous, 4)}`}>
              <Segment a={[0, g.continuous]} b={[60, g.continuous]} dashed className="stroke-ink" width={1.5} />
              <PlaneText at={[60, g.continuous]} anchor="end" offset={[-4, g.continuous > 0.5 ? 16 : -6]} className="fill-ink text-[11px]">continuous {fmt(g.continuous, 4)}</PlaneText>
              {series.length > 1 ? <PolyLine pts={series.map((s) => [s.N, s.p] as [number, number])} series="lib-c3" width={1.25} /> : null}
              {series.map((s) => (
                <SeriesDot key={s.N} at={[s.N, s.p]} series="lib-c1" r={3} />
              ))}
              <SeriesDot at={[N, g.p]} series="lib-c2" r={6} />
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">meeting outcomes (|i − j| ≤ k)</LegendItem>
        <LegendItem series="lib-c4">outcomes that do not meet</LegendItem>
        <LegendItem series="lib-c2">right: the current N; the other dots are the grids with the same ratio k/N whose patience is a whole number of steps</LegendItem>
      </LegendList>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="Outcomes (N+1)²" value={g.outcomes.toLocaleString('en-US')} />
          <Stat label="Meeting outcomes" value={g.meeting.toLocaleString('en-US')} sub={`(N+1)² − (N−k)(N−k+1) = ${g.outcomes} − ${g.nonMeeting}`} />
          <Stat label="P_N(meet)" value={pf(g.p)} sub={`${g.meeting}/${g.outcomes}`} emphasis />
          <Stat label="Patience w = k/N" value={`${fmtTrim(g.w, 4)} h`} sub={minutesText(g.w)} />
          <Stat label="Continuous 1 − (1 − w)²" value={pf(g.continuous)} sub={`${cn}/${cd}`} />
          <Stat label="Gap P_N − continuous" value={signed(g.gap)} />
        </StatGrid>
      </div>
      {k === 0 ? <Status>patience 0: meeting only at exact ties</Status> : null}
      {k === N ? <Status>patience equals the whole window: certain meeting</Status> : null}
    </Fig>
  )
}

/* ───────────────────────── i1-2 ───────────────────────── */

const N_CHOICES = [10, 30, 100, 300, 1000, 3000, 10000]
const RUN_NOTE = 'Bars are the 16 outcomes in the order (1,1), (1,2), …, (4,4); green bars belong to the selected event.'

function I12() {
  const [eventKey, setEventKey] = useState<FreqEventKey>('sum6')
  const [n, setN] = useState(100)
  const [seed, setSeed] = useState(1)
  const [run, setRun] = useState<{ seed: number; count: number } | null>(null)
  const ev = FREQ_EVENTS.find((e) => e.key === eventKey) ?? FREQ_EVENTS[0]
  const p = ev.favourable / 16
  const trials = useMemo(() => (run ? drawTrials(run.seed, run.count) : []), [run])
  const sum = useMemo(() => summarize(trials, ev.test), [trials, ev])
  const m = sum.n
  const wob = wobble(p, m > 0 ? m : n)
  const frac = m > 0 ? sum.count / m : null
  const reset = () => {
    setEventKey('sum6')
    setN(100)
    setSeed(1)
    setRun(null)
  }
  const curve = useMemo(() => {
    if (m === 0) return []
    const step = Math.max(1, Math.ceil(m / 400))
    const pts: [number, number][] = []
    for (let i = 1; i <= m; i += step) pts.push([i, sum.running[i - 1]])
    if ((m - 1) % step !== 0) pts.push([m, sum.running[m - 1]])
    return pts
  }, [m, sum])
  const xTicks = niceTicks(0, Math.max(1, m), 5)
  const xStep = xTicks.length > 1 ? xTicks[1] - xTicks[0] : 1
  const expected = m / 16
  const top = Math.max(Math.max(...sum.counts16), expected, 1) * 1.15
  const yTicks = niceTicks(0, top, 4)
  const bars = sum.counts16.map((c, i) => ({ value: c, series: ev.test(OUTCOMES16[i][0], OUTCOMES16[i][1]) ? ('lib-c1' as const) : ('muted' as const), title: `(${OUTCOMES16[i][0]},${OUTCOMES16[i][1]}): ${c}` }))
  const dash = '—'
  const diff = frac === null ? null : frac - p
  return (
    <Fig
      id="i1-2"
      number="1.6"
      kind="Interactive"
      evidence="SYNTHESIS"
      title="Watch relative frequencies settle near a model probability."
      note="The dashed line is the model probability; the curve is the observed fraction after each trial. The shaded band is the typical size of the wobble. Repeating the run with another seed gives a different curve around the same line."
    >
      <ControlGrid max={2}>
        <SelectField label="Event" value={eventKey} onChange={(v) => setEventKey(v as FreqEventKey)} options={FREQ_EVENTS.map((e) => ({ value: e.key, label: e.label }))} />
        <IntegerField label="Seed" value={seed} min={1} max={999999} onChange={setSeed} />
      </ControlGrid>
      <ButtonRow label="Number of trials">
        <span className="text-sm text-ink">Trials n:</span>
        {N_CHOICES.map((c) => (
          <ActionButton key={c} pressed={n === c} onClick={() => setN(c)}>
            {c.toLocaleString('en-US')}
          </ActionButton>
        ))}
      </ButtonRow>
      <ButtonRow label="Run controls">
        <ActionButton onClick={() => setRun({ seed, count: n })}>Run</ActionButton>
        <ActionButton onClick={() => setRun({ seed: run?.seed ?? seed, count: (run?.count ?? 0) + 10 })}>Add 10 more trials</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="Trials so far" value={m > 0 ? m.toLocaleString('en-US') : dash} sub={m === 0 ? 'no trials yet' : run ? `seed ${run.seed}` : undefined} />
          <Stat label="Event count" value={m > 0 ? String(sum.count) : dash} />
          <Stat label="Observed fraction" value={frac === null ? dash : frac.toFixed(4)} emphasis />
          <Stat label="Model probability" value={p.toFixed(4)} sub={`${ev.favourable}/16`} />
          <Stat label="Observed − model" value={diff === null ? dash : `${Math.abs(diff) < 5e-5 ? '' : diff > 0 ? '+' : '−'}${Math.abs(diff).toFixed(4)}`} />
          <Stat label={`Typical wobble √(p(1−p)/n), n = ${(m > 0 ? m : n).toLocaleString('en-US')}`} value={wob.toFixed(4)} />
        </StatGrid>
      </div>
      <div className="mt-5">
        <PanelGrid>
          <Panel title="Observed fraction against trial number">
            <Plane equal={false} aspect={0.62} x={[0, Math.max(1, m)]} y={[0, 1]} tickStep={[xStep, 0.25]} axisLabels={['trial', 'fraction']} label={m === 0 ? `No trials yet; the dashed line marks the model probability ${p.toFixed(4)}` : `Observed fraction of trials in which the event occurred after each of ${m} trials, ending at ${(sum.count / m).toFixed(4)}, around the model probability ${p.toFixed(4)}`}>
              {m > 0 ? <Poly pts={[[0, p - wob], [m, p - wob], [m, p + wob], [0, p + wob]]} series="lib-c1" opacity={0.14} width={0} /> : null}
              <Segment a={[0, p]} b={[Math.max(1, m), p]} dashed className="stroke-ink" width={1.5} />
              {curve.length > 1 ? <PolyLine pts={curve} series="lib-c2" width={1.75} /> : null}
              {curve.length === 1 ? <SeriesDot at={curve[0]} series="lib-c2" r={4} /> : null}
            </Plane>
            {m === 0 ? <p className="mt-2 text-sm text-ink-muted">no trials yet — press Run.</p> : null}
          </Panel>
          <Panel title="Counts of the 16 outcomes" footer={RUN_NOTE}>
            {m > 0 ? (
              <BarChart bars={bars} yDomain={[0, top]} yTicks={yTicks} ghost={bars.map(() => expected)} ghostSeries="lib-ink" height={170} label={`Counts of the 16 outcomes of two four-sided die rolls after ${m} trials; the dashed marks show the expected count ${fmtTrim(expected, 2)} for each outcome`} />
            ) : (
              <p className="text-sm text-ink-muted">no trials yet — the bars appear after a run.</p>
            )}
          </Panel>
        </PanelGrid>
      </div>
      <LegendList>
        <LegendItem series="lib-c2">observed fraction after each trial</LegendItem>
        <LegendItem series="lib-c1">shaded band: model ± typical wobble; green bars: outcomes in the event</LegendItem>
        <li>Dashed marks on the bars: the expected count n/16 = {m > 0 ? fmtTrim(expected, 2) : dash}.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11 />
    case 'f1-2':
      return <F12 />
    case 'f1-3':
      return <F13 />
    case 'f1-4':
      return <F14 />
    case 'i1-1':
      return <I11 />
    case 'i1-2':
      return <I12 />
    default:
      return null
  }
}
