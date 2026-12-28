import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { Arrow, Dot, LegendItem, Plane, PlaneText, Poly, Ring, Segment, fmt } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn, type Pt } from '@/components/library/plot-kit'
import { ClampField, Fig, LegendList, Lines, MutedItem, Panel, SeriesDot, ToolRow, WideOnly, ticks } from './shared'
import { CascadeSvg, FeedbackSvg, ParallelSvg } from './blocks'
import {
  F144_MARKS,
  F144_P,
  I142_CLIP,
  I142_DEFAULT,
  I142_T_MAX,
  LAKE_DEFAULT,
  LAKE_T_MAX,
  SCENARIOS,
  f141W,
  f141X,
  i142Behaviour,
  i142RootText,
  i142Roots,
  i142Range,
  i142W,
  lakeBounds,
  lakeInfo,
  lakeOnIntervals,
  lakePieces,
  lakeTop,
  snapG,
  xImpulse,
  xImpulseLeft,
  xOf,
  type LakeParams,
  type Scenario,
} from './math-ch14'
import { niceRange } from './math-ch13'

const alert = (text: string) => (
  <p role="status" className="mt-4 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
    {text}
  </p>
)
const yTicks = (lo: number, hi: number, step: number) => ticks(lo, Math.floor(hi / step + 1e-9) * step, step, step < 1 ? (step < 0.1 ? 2 : 1) : 0)

/* ───────────────────────── f14-1 ───────────────────────── */

function F141Fig() {
  const xT = ticks(-1, 6, 1)
  const yT = ticks(0, 1.2, 0.2, 1)
  const w = useMemo(() => sampleFn(f141W, 0, 6, 200), [])
  const x = useMemo(() => sampleFn(f141X, 2, 6, 200), [])
  const panel = (kind: 'top' | 'bottom') => {
    const top = kind === 'top'
    const t0 = top ? 0 : 2
    const series = top ? 'lib-c1' : 'lib-c2'
    return (
      <Panel
        title={top ? 'impulse at 0' : 'impulse at 2'}
        footer={top ? 'W(s) = 1/(s + 3)' : 'X(s) = e^(−2s) W(s) = e^(−2s)/(s + 3)'}
      >
        <Plane x={[-1, 6]} y={[-0.12, 1.3]} equal={false} bare aspect={0.42} maxHeight={260} label={top ? 'Top panel, t from −1 to 6: the unit impulse response w(t), zero for t < 0 and e^(−3t) for t > 0. Open circle at (0, 0), filled circle at (0, 1); marked point (1, 0.0498). An upward arrow of height 1 at t = 0 stands for δ(t).' : 'Bottom panel, t from −1 to 6: the response x(t) = w(t − 2) to δ(t − 2), zero for t < 2 and e^(−3(t − 2)) for t > 2. Open circle at (2, 0), filled circle at (2, 1); marked point (3, 0.0498). A double arrow at height 1.1 from t = 0 to t = 2 is labelled delay 2.'}>
          <TickGrid xTicks={xT} yTicks={yT} xLabel="t" />
          <VLine x={0} dotted series="lib-ink" />
          <VLine x={2} dotted series="lib-ink" />
          <HLine y={0} dashed={false} width={1.5} />
          <Curve pts={[[-1, 0], [t0, 0]]} series={series} width={3} />
          <Curve pts={top ? w : x} series={series} width={3} />
          <Segment a={[t0, 0]} b={[t0, 1]} className="stroke-line" dashed width={1} />
          <Ring at={[t0, 0]} series={series} r={4.5} width={1.75} />
          <SeriesDot at={[t0, 1]} series={series} r={4.5} />
          <Arrow from={[t0, 0]} to={[t0, 1.0]} series="lib-c4" width={2.5} />
          <PlaneText at={[t0, 1]} anchor="start" offset={[10, -2]} series="lib-c4">{top ? 'δ(t)' : 'δ(t − 2)'}</PlaneText>
          <SeriesDot at={[top ? 1 : 3, 0.0498]} series={series} r={4.5} />
          <WideOnly min={380}>
            <PlaneText at={[top ? 1 : 3, 0.0498]} anchor="start" offset={[8, -10]} className="fill-ink text-[12px]">{top ? '(1, 0.0498)' : '(3, 0.0498)'}</PlaneText>
          </WideOnly>
          {top ? null : (
            <>
              <Arrow from={[1, 1.12]} to={[0.02, 1.12]} series="lib-ink" width={1.75} />
              <Arrow from={[1, 1.12]} to={[1.98, 1.12]} series="lib-ink" width={1.75} />
              <PlaneText at={[1, 1.12]} anchor="middle" offset={[0, -6]} className="fill-ink text-[12px] font-semibold">delay 2</PlaneText>
            </>
          )}
        </Plane>
      </Panel>
    )
  }
  return (
    <Fig
      id="f14-1"
      number="14.1"
      title="Delaying the impulse by 2 delays the whole response by 2: x(t) = w(t − 2)."
      note="Top: the unit impulse response of x′ + 3x = f. Bottom: the same curve slid 2 units to the right, the response to an impulse at t = 2. On the s side the slide is multiplication by e^(−2s) (the t-translation rule)."
    >
      <div className="space-y-5">
        {panel('top')}
        {panel('bottom')}
      </div>
      <LegendList>
        <LegendItem series="lib-c1">w(t) = e^(−3t) for t &gt; 0, exactly zero before the kick; w(1) = e^(−3) = 0.0498</LegendItem>
        <LegendItem series="lib-c2">x(t) = w(t − 2): zero for t &lt; 2, then e^(−3(t − 2)); x(3) = 0.0498</LegendItem>
        <LegendItem series="lib-c4">the input spikes δ(t) and δ(t − 2), drawn as arrows of height 1</LegendItem>
        <MutedItem dashed>thin dotted vertical lines at t = 0 and t = 2; open circle: left limit 0, filled circle: right limit 1</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f14-2 ───────────────────────── */

function Step({ label, children, className = '' }: { label?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={`min-w-0 ${className}`}>
      {label ? (
        <p className="mb-1 text-sm font-semibold leading-snug" style={{ color: 'var(--lib-c4)' }}>
          {label}
        </p>
      ) : null}
      {children}
    </div>
  )
}
function Box({ side, title, example, note }: { side: 'time' | 'freq'; title: ReactNode; example: ReactNode; note?: ReactNode }) {
  const c = side === 'time' ? 'var(--lib-c1)' : 'var(--lib-c2)'
  return (
    <div className="rounded-md border-2 px-3 py-2" style={{ borderColor: c, background: `color-mix(in srgb, ${c} 12%, transparent)` }}>
      <p className="text-sm font-semibold leading-snug text-ink">{title}</p>
      <p className="mt-1 text-[12px] leading-snug text-ink-muted">{example}</p>
      {note ? <p className="mt-1 text-[12px] leading-snug text-ink-muted">{note}</p> : null}
    </div>
  )
}

function F142Fig() {
  return (
    <Fig
      id="f14-2"
      number="14.2"
      title="Two routes to the solution of an initial value problem: solve in time, or transform, divide, and invert."
      note="Follow the numbered arrows. The initial value x(0−) = 3 appears as the constant 3 in the transformed equation, so no constants have to be fitted at the end."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-3 @min-[36rem]:grid-cols-2 @min-[36rem]:gap-x-6 @min-[36rem]:gap-y-4">
          <p className="label-mono hidden text-ink-muted @min-[36rem]:col-start-1 @min-[36rem]:row-start-1 @min-[36rem]:block">time side (t)</p>
          <p className="label-mono hidden text-ink-muted @min-[36rem]:col-start-2 @min-[36rem]:row-start-1 @min-[36rem]:block">frequency side (s)</p>
          <Step className="@min-[36rem]:col-start-1 @min-[36rem]:row-start-2">
            <Box side="time" title="IVP: p(D)x = f(t), x(0−), x′(0−), …" example="x′ + 5x = e^(−2t), x(0−) = 3" />
          </Step>
          <Step label="1. transform (t-derivative rule, table) →" className="@min-[36rem]:col-start-2 @min-[36rem]:row-start-2">
            <Box side="freq" title="algebra: p(s)X(s) = F(s) + initial-data polynomial" example="(s + 5)X = 3 + 1/(s + 2)" />
          </Step>
          <div className="min-w-0 rounded-md border-2 border-dashed border-line-strong px-3 py-2 text-sm leading-snug text-ink-muted @min-[36rem]:col-start-1 @min-[36rem]:row-span-3 @min-[36rem]:row-start-3 @min-[36rem]:flex @min-[36rem]:items-center">
            <svg role="img" aria-label="Dashed arrow: the direct route leads from the initial value problem straight down to the solution." viewBox="0 0 16 48" className="mx-auto mb-1 h-12 w-4 shrink-0 @min-[36rem]:mr-2 @min-[36rem]:mb-0 @min-[36rem]:h-32">
              <path d="M8 2V42" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" />
              <path d="M3 39L8 46L13 39" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span>direct route: homogeneous + particular solutions, match initial values at each switch</span>
          </div>
          <Step label="↓ 2. solve for X" className="@min-[36rem]:col-start-2 @min-[36rem]:row-start-3">
            <Box side="freq" title="X(s) = [F(s) + initial-data polynomial]/p(s)" example="X = 3/(s + 5) + 1/((s + 2)(s + 5))" />
          </Step>
          <Step label="↓ 3. decompose (cover-up, complete the square)" className="@min-[36rem]:col-start-2 @min-[36rem]:row-start-4">
            <Box side="freq" title="X = sum of table entries" example="X = (8/3)/(s + 5) + (1/3)/(s + 2)" />
          </Step>
          <Step label="← 4. invert (s-shift, t-translation, table)" className="@min-[36rem]:col-start-2 @min-[36rem]:row-start-5">
            <p className="text-sm leading-snug text-ink-muted @min-[36rem]:hidden">on the time side:</p>
            <p className="hidden text-sm leading-snug text-ink-muted @min-[36rem]:block">arrives on the time side below</p>
          </Step>
          <Step label="result" className="@min-[36rem]:col-start-1 @min-[36rem]:row-start-6">
            <Box side="time" title="x(t) for t > 0" example="x = (1/3)e^(−2t) + (8/3)e^(−5t)" note="valid for t > 0 only; for t < 0 use the problem's data / rest IC" />
          </Step>
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">time-side boxes (the problem and its solution)</LegendItem>
        <LegendItem series="lib-c2">frequency-side boxes (algebra, partial fractions)</LegendItem>
        <LegendItem series="lib-c4">numbered steps: transform, solve, decompose, invert</LegendItem>
        <MutedItem dashed>dashed grey: the direct route, which has to fit constants to the initial values at the end</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f14-3 ───────────────────────── */

function F143Fig() {
  return (
    <Fig
      id="f14-3"
      number="14.5"
      title="Three ways to combine systems: cascade multiplies transfer functions, parallel adds them, feedback divides."
      note="Each box multiplies its input transform by its transfer function. Cascade: the output of the first is the input of the second. Parallel: both boxes see the same input and their outputs are added. Feedback: a fraction g of the output is subtracted from the input."
    >
      <div className="space-y-8">
        <Panel
          title="(1) cascade"
          footer={
            <>
              <p className="text-base font-bold text-ink">W = W₁ W₂</p>
              <p>W₁ = 1/(s + 1), W₂ = 1/(s + 2) gives W = 1/((s + 1)(s + 2)), weight function e^(−t) − e^(−2t)</p>
            </>
          }
        >
          <CascadeSvg />
        </Panel>
        <Panel
          title="(2) parallel"
          footer={
            <>
              <p className="text-base font-bold text-ink">W = W₁ + W₂</p>
              <p>Same W₁, W₂: W = (2s + 3)/((s + 1)(s + 2)), weight function e^(−t) + e^(−2t)</p>
            </>
          }
        >
          <ParallelSvg />
        </Panel>
        <Panel
          title="(3) feedback"
          footer={
            <>
              <p className="text-base font-bold text-ink">W_closed = W/(1 + gW)</p>
              <p>W = 1/(s + 1), g = 3 gives 1/(s + 4)</p>
            </>
          }
        >
          <FeedbackSvg />
        </Panel>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">boxes: transfer functions W(s)</LegendItem>
        <LegendItem series="lib-c2">summing circles and the gain box g</LegendItem>
        <LegendItem series="lib-c4">signal labels on every arrow</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f14-4 ───────────────────────── */

const F144_PANELS: { scenario: Scenario; series: 'lib-c1' | 'lib-c2' | 'lib-c3'; title: string }[] = [
  { scenario: 'single', series: 'lib-c1', title: '(a) one half-year of stocking' },
  { scenario: 'periodic', series: 'lib-c2', title: '(b) stocking every half-year (on/off)' },
  { scenario: 'impulse', series: 'lib-c3', title: '(c) one dump per year' },
]
const BAND0 = -1.3

/** Input strip drawn inside the lower band of a lake plane: rate boxes (scenarios 1, 2) or arrows (3). */
function InputBand({ scenario, tMax, height = 1 }: { scenario: Scenario; tMax: number; height?: number }) {
  if (scenario === 'impulse') {
    const n = Math.floor(tMax)
    return (
      <>
        {Array.from({ length: n + 1 }, (_, j) => (j <= tMax ? <Arrow key={j} from={[j, BAND0]} to={[j, BAND0 + height]} muted width={2.25} /> : null))}
      </>
    )
  }
  return (
    <>
      {lakeOnIntervals(scenario, tMax).map(([a, b]) => (
        <Poly key={a} pts={[[a, BAND0], [b, BAND0], [b, BAND0 + height], [a, BAND0 + height]]} series="lib-ink" opacity={0.14} width={0} />
      ))}
    </>
  )
}

function F144Fig() {
  const xT = ticks(0, 5, 0.5, 1)
  return (
    <Fig
      id="f14-4"
      number="14.3"
      title="The same decaying fish population under three stocking schedules: one half-year of stocking, stocking every half-year, and one dump per year."
      note="Population x(t) in thousands of fish, time in years, decay rate k = 2 per year, initial population 1. Panels differ only in the input. Dashed lines show the long-run cycle; the dotted line is the average level r/(2k) = 1.5."
    >
      <div className="space-y-5">
        {F144_PANELS.map((p) => {
          const pieces = lakePieces(p.scenario, F144_P, 5, 60)
          const b = lakeBounds(p.scenario, F144_P)
          const marks = F144_MARKS[p.scenario]
          return (
            <Panel key={p.scenario} title={p.title}>
              <Plane x={[0, 5]} y={[-1.5, 4.6]} equal={false} bare aspect={0.5} maxHeight={300} label={`${p.title}. Population x(t) for t from 0 to 5 years, vertical axis 0 to 4 thousand fish, with the input drawn in a strip underneath. ${p.scenario === 'single' ? 'It rises to 2.2642 at t = 0.5 and decays: x(1) = 0.8330.' : p.scenario === 'periodic' ? 'It zigzags and settles into a cycle between 0.8068 and 2.1932 (dashed), around the average 1.5 (dotted).' : 'It jumps by 3 at every integer time and decays in between, settling into a cycle between 0.4696 and 3.4696 (dashed), around the average 1.5 (dotted).'}`}>
                <TickGrid xTicks={xT} yTicks={ticks(0, 4, 1)} xLabel="t" />
                <HLine y={0} dashed={false} />
                <HLine y={BAND0} dashed={false} width={1} />
                <InputBand scenario={p.scenario} tMax={5} />
                {p.scenario === 'single' ? null : <HLine y={1.5} dotted series="lib-ink" />}
                {b ? (
                  <>
                    <HLine y={b.max} dashed series="lib-c4" width={1.75} />
                    <HLine y={b.min} dashed series="lib-c4" width={1.75} />
                  </>
                ) : null}
                {pieces.map((pc, i) => (
                  <Curve key={i} pts={pc} series={p.series} width={3} />
                ))}
                {p.scenario === 'impulse'
                  ? [0, 1, 2, 3, 4, 5].map((j) => (
                      <g key={j}>
                        <Segment a={[j, xImpulseLeft(F144_P, j)]} b={[j, xImpulse(F144_P, j)]} className="stroke-ink-muted" width={1} />
                        <Ring at={[j, xImpulseLeft(F144_P, j)]} series={p.series} r={4} width={1.5} />
                        <SeriesDot at={[j, xImpulse(F144_P, j)]} series={p.series} r={4} />
                      </g>
                    ))
                  : marks.map((t) => <SeriesDot key={t} at={[t, xOf(p.scenario, F144_P, t)]} series={p.series} r={4.5} />)}
                <WideOnly min={420}>
                  <PlaneText at={[5, BAND0 + 0.5]} anchor="end" offset={[-4, 4]} className="fill-ink-muted text-[12px]">{p.scenario === 'impulse' ? 'input: dumps of 3' : 'input: rate 6'}</PlaneText>
                </WideOnly>
              </Plane>
              <p className="mt-1 text-sm text-ink-muted">
                {p.scenario === 'single' ? 'marked: x(0.5) = 2.2642, x(1) = 0.8330' : p.scenario === 'periodic' ? 'marked: x(0.5) = 2.2642, x(1) = 0.8330, x(1.5) = 2.2028, x(2) = 0.8104, x(2.5) = 2.1945; long-run maximum 2.1932, minimum 0.8068' : 'marked: x(1−) = 0.5413 → x(1+) = 3.5413, x(2−) = 0.4793 → x(2+) = 3.4793; long-run 3.4696 after a dump, 0.4696 before'}
              </p>
            </Panel>
          )
        })}
      </div>
      <LegendList>
        <LegendItem series="lib-c1">panel (a): x(t) for one half-year of stocking at rate 6</LegendItem>
        <LegendItem series="lib-c2">panel (b): x(t) for stocking on every other half-year</LegendItem>
        <LegendItem series="lib-c3">panel (c): x(t) for dumps of 3 at t = 0, 1, 2, …; open circle: value just before, filled: just after</LegendItem>
        <LegendItem series="lib-c4" ><span>dashed: long-run maximum and minimum of the cycle</span></LegendItem>
        <MutedItem>dotted grey: average level r/(2k) = 1.5 (panels b and c); grey strip at the bottom: the input (not to the vertical scale of x)</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i14-1 ───────────────────────── */

function I141Fig() {
  const [sc, setSc] = useState<Scenario>('periodic')
  const [p, setP] = useState<LakeParams>(LAKE_DEFAULT)
  const info = useMemo(() => lakeInfo(sc, p), [sc, p])
  const top = useMemo(() => lakeTop(sc, p), [sc, p])
  const pieces = useMemo(() => lakePieces(sc, p, LAKE_T_MAX, 60), [sc, p])
  const bounds = p.r > 0 ? lakeBounds(sc, p) : null
  const set = (k: keyof LakeParams) => (v: number) => setP((o) => ({ ...o, [k]: v }))
  const reset = () => {
    setSc('periodic')
    setP(LAKE_DEFAULT)
  }
  const yStep = niceRange(0, top).step
  const inTop = sc === 'impulse' ? p.r / 2 : p.r
  const above = bounds !== null && bounds.max > top
  const dumps = Array.from({ length: LAKE_T_MAX + 1 }, (_, j) => j)
  const xT = ticks(0, 6, 1)
  return (
    <Fig
      id="i14-1"
      number="14.4"
      kind="Interactive"
      title="Stock the lake: choose the input schedule, the decay rate and the stocking strength, and watch the population settle."
      note="Population x (thousand fish) against time (years). The input is drawn below the curve. Dashed lines mark the long-run cycle; the dotted line marks the average level r/(2k), which is the same for the periodic and impulse schedules."
    >
      <ControlGrid>
        <div className="min-w-0">
          <p className="mb-2 text-sm leading-snug text-ink">Input schedule</p>
          <Toggle label="Input schedule" options={SCENARIOS} value={sc} onChange={(v) => setSc(v as Scenario)} />
        </div>
        <ClampField label="Decay rate k" unit="1/year" value={p.k} min={0.2} max={4} step={0.1} onChange={set('k')} format={(v) => fmt(v, 1)} />
        <ClampField label="Stocking rate r (thousand fish per year)" value={p.r} min={0} max={10} step={0.5} onChange={set('r')} format={(v) => fmt(v, 1)} />
        <ClampField label="Initial population A (thousand fish)" value={p.A} min={0} max={5} step={0.1} onChange={set('A')} format={(v) => fmt(v, 1)} />
      </ControlGrid>
      <ToolRow>
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-5 space-y-3">
        <Plane x={[0, LAKE_T_MAX]} y={[-0.02 * top, top]} equal={false} bare aspect={0.5} maxHeight={340} label={`Population x(t) for t from 0 to 6 years, vertical axis 0 to ${top} thousand fish, scenario ${SCENARIOS.find((s) => s.value === sc)?.label}. At t = 3 the population is ${fmt(info.x3, 4)}.${info.zero ? ' The population is identically zero.' : ''}`}>
          <TickGrid xTicks={xT} yTicks={yTicks(0, top, yStep)} xLabel="t" />
          <HLine y={0} dashed={false} />
          {info.average !== null && !info.noStocking ? <HLine y={info.average} dotted series="lib-ink" /> : null}
          {bounds ? (
            <>
              <HLine y={bounds.max} dashed series="lib-c4" width={1.75} />
              <HLine y={bounds.min} dashed series="lib-c4" width={1.75} />
            </>
          ) : null}
          {pieces.map((pc, i) => (
            <Curve key={i} pts={pc} series="lib-c1" width={3} />
          ))}
          {sc === 'impulse' && p.r > 0
            ? dumps.map((j) => (
                <g key={j}>
                  <Segment a={[j, xImpulseLeft(p, j)]} b={[j, xImpulse(p, j)]} className="stroke-ink-muted" width={1} />
                  <Ring at={[j, xImpulseLeft(p, j)]} series="lib-c1" r={4} width={1.5} />
                  <SeriesDot at={[j, xImpulse(p, j)]} series="lib-c1" r={4} />
                </g>
              ))
            : null}
        </Plane>
        <Plane x={[0, LAKE_T_MAX]} y={[0, Math.max(inTop, 1e-6) * 1.2]} equal={false} bare aspect={0.2} maxHeight={110} label={`Input schedule below the curve, t from 0 to 6: ${sc === 'impulse' ? `dumps of ${fmt(p.r / 2, 2)} thousand fish at each integer time` : `stocking at rate ${fmt(p.r, 1)} thousand fish per year during the on-intervals`}${p.r === 0 ? ' (no stocking)' : ''}.`}>
          <TickGrid xTicks={xT} yTicks={[{ v: 0, label: '0' }]} xLabel="t" />
          {p.r > 0 && sc !== 'impulse'
            ? lakeOnIntervals(sc, LAKE_T_MAX).map(([a, b]) => <Poly key={a} pts={[[a, 0], [b, 0], [b, p.r], [a, p.r]]} series="lib-ink" opacity={0.18} width={0} />)
            : null}
          {p.r > 0 && sc === 'impulse' ? dumps.map((j) => <Arrow key={j} from={[j, 0]} to={[j, p.r / 2]} muted width={2.25} />) : null}
        </Plane>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">population x(t) (exact solution, x(0−) = A)</LegendItem>
        <LegendItem series="lib-c4">dashed: long-run cycle bounds (periodic and impulse schedules)</LegendItem>
        <MutedItem>dotted: average level r/(2k); grey strip: the input (rate boxes, or dumps of r/2)</MutedItem>
      </LegendList>
      {info.zero ? alert('population is identically zero') : info.noStocking ? alert('no stocking: only the decay A e^(−kt) remains') : null}
      {above ? alert(`the long-run maximum ${fmt(bounds.max, 2)} lies above the plot, which only reaches 1.1 times the largest population in the window`) : null}
      <StatGrid cols={4}>
        <Stat label="x(3)" value={fmt(info.x3, 4)} emphasis />
        <Stat label="average level r/(2k)" value={info.average === null ? 'not periodic' : fmt(info.average, 4)} />
        <Stat label={sc === 'impulse' ? 'long-run maximum (just after a dump)' : 'long-run maximum'} value={info.max === null ? '—' : fmt(info.max, 4)} />
        <Stat label={sc === 'impulse' ? 'long-run minimum (just before a dump)' : 'long-run minimum'} value={info.min === null ? '—' : fmt(info.min, 4)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── i14-2 ───────────────────────── */

const coef = (v: number): string => (Math.abs(v) < 5e-10 ? '' : v < 0 ? ` − ${fmt(-v, 1)} s` : ` + ${fmt(v, 1)} s`)

function I142Fig() {
  const [g, setGRaw] = useState(I142_DEFAULT.g)
  const [trail, setTrail] = useState<Pt[]>([])
  const setG = (v: number) => {
    const nv = snapG(v)
    setTrail((tr) => {
      const R = i142Roots(g)
      const add: Pt[] = R.complex ? [[R.re, R.im], [R.re, -R.im]] : [[R.r1, 0], [R.r2, 0]]
      return [...tr, ...add].slice(-120)
    })
    setGRaw(nv)
  }
  const R = i142Roots(g)
  const beh = i142Behaviour(g)
  const range = useMemo(() => i142Range(g), [g])
  const w = useMemo(() => sampleFn((t) => i142W(g, t), 0, I142_T_MAX, 500), [g])
  const p = 1 + g
  const reset = () => {
    setGRaw(I142_DEFAULT.g)
    setTrail([])
  }
  const exceeds = range.clipped
  const roots: Pt[] = R.complex ? [[R.re, R.im], [R.re, -R.im]] : [[R.r1, 0], [R.r2, 0]]
  return (
    <Fig
      id="i14-2"
      number="14.6"
      kind="Interactive"
      title="Feedback changes the roots: close a loop with gain g around W(s) = s/(s² + s + 4) and watch the poles move."
      note="Left, the roots of the closed-loop denominator in the s-plane. Right, the closed-loop weight function (response to a unit impulse). Moving g changes the damping term b + g; feedback changes the denominator and so the system's character."
    >
      <ControlGrid>
        <ClampField label="Feedback gain g" value={g} min={-3} max={8} step={0.1} onChange={setG} format={(v) => fmt(v, 1)} />
      </ControlGrid>
      <ToolRow>
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-4">
        <FeedbackSvg gLabel={`× ${fmt(g, 1)}`} wLabel="W(s)" />
      </div>
      <div className="@container mt-5">
        <div className="grid grid-cols-1 gap-6 @min-[40rem]:grid-cols-2">
          <Panel title="roots of s² + (1 + g)s + 4">
            <Plane x={[-8, 2]} y={[-4, 4]} maxHeight={330} label={`s-plane, real part from −8 to 2 and imaginary part from −4 to 4. The closed-loop roots for g = ${fmt(g, 1)} are ${i142RootText(g, fmt)}. Faint dots show earlier positions.`}>
              <TickGrid xTicks={ticks(-8, 2, 1)} yTicks={ticks(-4, 4, 1)} xLabel="Re" yLabel="Im" />
              <Poly pts={[[-8, -4], [0, -4], [0, 4], [-8, 4]]} series="lib-ink" opacity={0.05} width={0} />
              <VLine x={0} dashed={false} width={1.5} />
              <HLine y={0} dashed={false} />
              {trail.map((q, i) => (
                <Dot key={i} at={q} r={2.5} className="fill-ink-muted opacity-35" />
              ))}
              <SeriesDot at={roots[0]} series="lib-c1" r={6} />
              <SeriesDot at={roots[1]} series="lib-c2" r={6} />
            </Plane>
          </Panel>
          <Panel title="weight function w_g(t)" footer={exceeds ? 'growth exceeds the axis' : undefined}>
            <Plane x={[0, I142_T_MAX]} y={[range.lo, range.hi]} equal={false} bare aspect={0.8} maxHeight={330} label={`Closed-loop weight function for g = ${fmt(g, 1)}, t from 0 to 8, vertical range ${fmt(range.lo, 0)} to ${fmt(range.hi, 0)}. Behaviour: ${beh}.${exceeds ? ` Growth exceeds the axis, clipped at ${I142_CLIP}.` : ''}`}>
              <TickGrid xTicks={ticks(0, 8, 1)} yTicks={yTicks(range.lo, range.hi, range.step)} xLabel="t" />
              <HLine y={0} dashed={false} />
              <Curve pts={w} series="lib-c3" width={3} />
            </Plane>
          </Panel>
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">root with the larger imaginary part (or the larger real root)</LegendItem>
        <LegendItem series="lib-c2">its partner (conjugate or the smaller real root)</LegendItem>
        <LegendItem series="lib-c3">closed-loop weight function w_g(t)</LegendItem>
        <MutedItem>faint grey dots: earlier positions of the roots as g was moved</MutedItem>
      </LegendList>
      <Lines>
        <p>
          closed-loop W(s) = s / (s²{coef(p)} + 4)
        </p>
        <p>roots: {i142RootText(g, fmt)}</p>
        <p>
          behaviour: {beh}
          {beh === 'undamped oscillation' ? ' (no decay)' : ''}
        </p>
      </Lines>
      <StatGrid cols={3}>
        <Stat label="damping coefficient 1 + g" value={fmt(p, 1)} />
        <Stat label="roots" value={i142RootText(g, fmt)} emphasis />
        <Stat label="behaviour" value={beh === 'undamped oscillation' ? 'undamped oscillation (no decay)' : beh} />
      </StatGrid>
      {R.double ? <p className="mt-2 text-sm text-ink-muted">double root: w(t) = (1 − (1 + g)t/2) e^(−(1 + g)t/2)</p> : null}
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch14Visual({ id }: { id: string }) {
  switch (id) {
    case 'f14-1':
      return <F141Fig />
    case 'f14-2':
      return <F142Fig />
    case 'f14-4':
      return <F144Fig />
    case 'i14-1':
      return <I141Fig />
    case 'f14-3':
      return <F143Fig />
    case 'i14-2':
      return <I142Fig />
    default:
      return null
  }
}
