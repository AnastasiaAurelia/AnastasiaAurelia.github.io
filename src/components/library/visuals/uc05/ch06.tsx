import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, LegendItem, Plane, PlaneText, Ring, Segment, fmt, usePlane } from '@/components/library/viz-kit'
import { Curve, HLine, SlopeField, TickGrid, VLine, sampleFn, type Pt } from '@/components/library/plot-kit'
import { ClampField, Fig, LabelPick, LegendList, Lines, MutedItem, OnOff, Panel, PanelGrid, SelectField, SeriesDot, ToolRow, WideOnly } from './shared'
import {
  bifF,
  bifRoots,
  bifurcationPoints,
  classifyRoots,
  criticalPoints,
  EQ61,
  F61_EXTREMA,
  f61,
  f61InflectionTime,
  F61_ROOTS,
  F61_STARTS,
  F61_T_END,
  F61_X,
  F62,
  F62_SHIFT,
  F62_Y0,
  F63_MARKS,
  F64_Y0,
  I62_B,
  I62_DEFAULT,
  I62_S_END,
  linInfo,
  logistic,
  logisticInflectionTime,
  logisticTimeAt,
  noCriticalText,
  rising,
  solutionThrough,
  solutionTypes,
  squareSol,
  squareTimeAt,
  T_WINDOW,
  traceAuto,
  uExact,
  uLinear,
  type Critical,
  type Stability,
} from './math-ch06'

/* ───────────────────────── shared drawing pieces ───────────────────────── */

const STAB_SERIES = { stable: 'lib-c3', unstable: 'lib-c1', semistable: 'lib-c2' } as const
const STAB_WORD: Record<Stability, string> = { stable: 'stable', unstable: 'unstable', semistable: 'semistable' }

/**
 * A critical point drawn so that its type does not rest on colour alone: stable = filled dot (green, c3), unstable =
 * open ring (red-orange, c1), semistable = filled dot inside a ring (blue, c2, standing in for the spec's cyan).
 */
function StabilityMark({ at, type, r = 5.5 }: { at: Pt; type: Stability; r?: number }) {
  const s = STAB_SERIES[type]
  if (type === 'unstable') return <Ring at={at} series={s} r={r} width={2.5} />
  if (type === 'semistable')
    return (
      <>
        <Ring at={at} series={s} r={r + 3} width={2} />
        <SeriesDot at={at} series={s} r={r - 1.5} />
      </>
    )
  return <SeriesDot at={at} series={s} r={r} />
}

/**
 * A vertical phase line inside a plane: the axis at horizontal position `x` from `lo` to `hi`, the critical points
 * `crit`, and in every interval between them an arrow along the sign of f (up where f > 0, down where f < 0).
 */
function PhaseGlyph({ x, f, crit, lo, hi, arrowMax }: { x: number; f: (y: number) => number; crit: Critical[]; lo: number; hi: number; arrowMax?: number }) {
  const bounds = [lo, ...crit.map((c) => c.y), hi]
  const cap = arrowMax ?? 0.1 * (hi - lo)
  return (
    <g>
      <Segment a={[x, lo]} b={[x, hi]} className="stroke-ink-muted" width={1.5} />
      {bounds.slice(0, -1).map((b0, i) => {
        const b1 = bounds[i + 1]
        const mid = (b0 + b1) / 2
        const len = Math.min(cap, 0.6 * (b1 - b0))
        if (len <= 1e-9) return null
        const up = f(mid) > 0
        return <Arrow key={`${b0}-${b1}`} from={[x, mid - (up ? len : -len) / 2]} to={[x, mid + (up ? len : -len) / 2]} series="lib-ink" width={2.5} />
      })}
      {crit.map((c) => (
        <StabilityMark key={c.y} at={[x, c.y]} type={c.type} />
      ))}
    </g>
  )
}

/** Legend row with a dot swatch in the stability colour (shape repeats the type). */
function StabItem({ type, children }: { type: Stability; children: React.ReactNode }) {
  const s = STAB_SERIES[type]
  const filled = type !== 'unstable'
  return (
    <li className="flex items-baseline gap-2">
      <span
        aria-hidden="true"
        className="inline-block h-3 w-3 shrink-0 rounded-full align-middle"
        style={{ background: filled ? `var(--${s})` : 'var(--color-paper)', border: `2.5px solid var(--${s})`, boxShadow: type === 'semistable' ? `0 0 0 2px var(--color-paper), 0 0 0 4px var(--${s})` : undefined }}
      />
      <span>{children}</span>
    </li>
  )
}

const intTicks = (from: number, to: number, step = 1, digits = 0) => {
  const out: { v: number; label: string }[] = []
  const n = Math.round((to - from) / step)
  for (let i = 0; i <= n; i++) {
    const v = Number((from + i * step).toFixed(10))
    out.push({ v, label: fmt(v, digits) })
  }
  return out
}

/* ───────────────────────── f6-1 ───────────────────────── */

const F61_CRIT: Critical[] = [
  { y: -1, type: 'unstable' },
  { y: 2, type: 'stable' },
  { y: 4, type: 'unstable' },
]

function F61Fig() {
  const graph = useMemo(() => {
    const xs = [...Array.from({ length: 801 }, (_, i) => F61_X[0] + ((F61_X[1] - F61_X[0]) * i) / 800), ...F61_ROOTS].sort((a, b) => a - b)
    const pos: Pt[] = []
    const neg: Pt[] = []
    for (const x of xs) {
      const v = f61(x)
      pos.push(v >= -1e-9 ? [x, v] : [NaN, NaN])
      neg.push(v <= 1e-9 ? [x, v] : [NaN, NaN])
    }
    return { pos, neg }
  }, [])
  const sols = useMemo(() => F61_STARTS.map((x0) => ({ x0, pts: traceAuto(f61, 0, x0, F61_T_END, F61_X[0], F61_X[1], 0.001, 1, 10).pts })), [])
  const infl = useMemo(
    () => [
      { x0: -0.5, level: F61_EXTREMA[0] },
      { x0: 3.5, level: F61_EXTREMA[1] },
    ].map((c) => ({ ...c, t: f61InflectionTime(c.x0, c.level) })),
    [],
  )
  const T0 = -1.1
  const xPhase = -0.6
  return (
    <Fig
      id="f6-1"
      number="6.1"
      title="One equation, three views: the graph of f, the phase line it produces, and the solution curves that follow."
      note="Left: where f is positive solutions rise, where it is negative they fall. Middle: the phase line, with green for stable and red for unstable critical points. Right: solution curves in the (t, x) plane; they stay between the horizontal equilibrium lines, and the open circles are inflection points, always at the heights where f′ = 0."
    >
      <PanelGrid>
        <Panel title="graph of f(x) = (x + 1)(x − 2)(x − 4)">
          <Plane x={F61_X} y={[-30, 30]} equal={false} bare aspect={1} maxHeight={440} label="Graph of f(x) = (x + 1)(x − 2)(x − 4) for x from −2.5 to 5.5. It is negative below x = −1, positive on (−1, 2), negative on (2, 4) and positive above 4. Zeros at x = −1 (unstable), 2 (stable) and 4 (unstable). Open circles mark the local maximum at x = 0.2137, f = 8.2088 and the local minimum at x = 3.1196, f = −4.0607.">
            <TickGrid xTicks={intTicks(-2, 5)} yTicks={intTicks(-30, 30, 10)} xLabel="x" yLabel="f" />
            <HLine y={0} dashed={false} />
            <VLine x={0} dashed={false} />
            <Curve pts={graph.pos} series="lib-c1" width={3} />
            <Curve pts={graph.neg} series="lib-c2" width={3} />
            {F61_EXTREMA.map((x) => (
              <Ring key={x} at={[x, f61(x)]} series="lib-ink" r={5} width={2} />
            ))}
            <PlaneText at={[F61_EXTREMA[0], f61(F61_EXTREMA[0])]} anchor="start" offset={[10, -8]}>f′ = 0</PlaneText>
            <PlaneText at={[F61_EXTREMA[1], f61(F61_EXTREMA[1])]} anchor="start" offset={[-8, 22]}>f′ = 0</PlaneText>
            {F61_CRIT.map((c) => (
              <StabilityMark key={c.y} at={[c.y, 0]} type={c.type} r={6.5} />
            ))}
          </Plane>
        </Panel>
        <Panel title="phase line (left) and solutions x(t) (right)">
          <Plane x={[T0, F61_T_END]} y={F61_X} equal={false} bare aspect={1} maxHeight={440} label="Phase line and solution curves with the same vertical scale, x from −2.5 to 5.5. On the left, the phase line with unstable critical points at −1 and 4 and a stable one at 2; arrows point down below −1, up on (−1, 2), down on (2, 4) and up above 4. On the right, solution curves for t from 0 to 3 starting at −0.5, 0.5 and 1.5 (rising to 2), 3 and 3.5 (falling to 2), 4.3 (rising away from 4, leaving the top at x = 5.5) and −1.3 (falling away from −1, leaving the bottom at x = −2.5). Horizontal equilibrium lines at −1, 2 and 4 are drawn on top. Open circles mark the inflection points where the curves cross the levels 0.2137 and 3.1196.">
            <TickGrid xTicks={intTicks(0, 3, 0.5, 1)} yTicks={intTicks(-2, 5)} xLabel="t" yLabel="x" />
            <PhaseGlyph x={xPhase} f={f61} crit={F61_CRIT} lo={F61_X[0]} hi={F61_X[1]} arrowMax={0.9} />
            <VLine x={-0.15} dashed={false} />
            {F61_EXTREMA.map((lv) => (
              <HLine key={lv} y={lv} from={0} to={F61_T_END} />
            ))}
            {sols.map((s) => (
              <Curve key={s.x0} pts={s.pts} series={rising(s.x0) ? 'lib-c1' : 'lib-c2'} width={2.25} />
            ))}
            {F61_ROOTS.map((r) => (
              <HLine key={r} y={r} from={0} to={F61_T_END} series="lib-ink" dashed={false} width={2} />
            ))}
            {infl.map((c) => (c.t === null ? null : <Ring key={c.level} at={[c.t, c.level]} series="lib-ink" r={4.5} width={2} />))}
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <StabItem type="stable">stable critical point (x = 2)</StabItem>
        <StabItem type="unstable">unstable critical points (x = −1 and x = 4)</StabItem>
        <LegendItem series="lib-c1">graph where f &gt; 0, and the solutions that rise (from −0.5, 0.5, 1.5 and 4.3)</LegendItem>
        <LegendItem series="lib-c2">graph where f &lt; 0, and the solutions that fall (from 3, 3.5 and −1.3)</LegendItem>
        <MutedItem dashed>f′ = 0 at x = 0.2137 (f = 8.2088, local maximum) and x = 3.1196 (f = −4.0607, local minimum): the inflection levels of the solutions</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f6-2 ───────────────────────── */

function F62Fig() {
  const X_END = 23.5
  const T_PHASE = 22.2
  const curves = useMemo(() => F62_Y0.map((y0) => ({ y0, pts: sampleFn((t) => logistic(y0, t), 0, 20, 300) })), [])
  const infl = useMemo(() => [100, 50, 300].map((y0) => ({ y0, t: logisticInflectionTime(y0) as number })), [])
  const crit: Critical[] = [
    { y: 0, type: 'unstable' },
    { y: F62.M, type: 'stable' },
  ]
  const half = F62.M / 2
  const t100 = logisticTimeAt(50, 100) as number
  return (
    <Fig
      id="f6-2"
      number="6.2"
      title="Logistic solutions fill the strip between 0 and the carrying capacity with identical S-curves shifted in time."
      note="Each curve is a solution of the same logistic equation with a different starting population. The black horizontal lines are the equilibria 0 and 1000. The curves between them are shifted copies of each other and bend at height 500; the curve above 1000 falls back toward it."
    >
      <Plane x={[0, X_END]} y={[0, 1600]} equal={false} bare aspect={0.7} maxHeight={460} label="Logistic solutions of y′ = 0.4(1 − y/1000)y for t from 0 to 20 and y from 0 to 1600, with the phase line at the right. Curves start at 50, 100, 300, 700 and 1500; all approach the equilibrium y = 1000 from below, except the one from 1500, which falls toward it from above, and none touches it. The dashed line y = 500 is the inflection level; open circles mark where the curves from 100, 50 and 300 cross it, at t = 5.493, 7.361 and 2.118. A double arrow at height 100 marks the shift 1.868 between the curves from 50 and 100. Phase line: 0 is unstable, 1000 is stable.">
        <TickGrid xTicks={intTicks(0, 20, 2)} yTicks={intTicks(0, 1600, 200)} xLabel="t" yLabel="y" />
        <VLine x={20.7} dashed={false} />
        <HLine y={half} from={0} to={20} />
        <PlaneText at={[0, half]} anchor="start" offset={[6, -6]} className="fill-ink-muted text-[12px]">inflection level M/2 = 500</PlaneText>
        {curves.map((c) => (
          <Curve key={c.y0} pts={c.pts} series={c.y0 === 1500 ? 'lib-c2' : 'lib-c1'} width={c.y0 === 100 ? 3.5 : 1.75} />
        ))}
        <HLine y={0} from={0} to={20} series="lib-ink" dashed={false} width={2} />
        <HLine y={F62.M} from={0} to={20} series="lib-ink" dashed={false} width={2} />
        {infl.map((c) => (
          <Ring key={c.y0} at={[c.t, half]} series="lib-ink" r={4.5} width={2} />
        ))}
        <Arrow from={[F62_SHIFT / 2, 100]} to={[0, 100]} series="lib-ink" width={2} />
        <Arrow from={[F62_SHIFT / 2, 100]} to={[F62_SHIFT, 100]} series="lib-ink" width={2} />
        <PlaneText at={[F62_SHIFT / 2, 100]} anchor="middle" offset={[0, 30]}>{`shift ${fmt(t100, 3)}`}</PlaneText>
        <PhaseGlyph x={T_PHASE} f={(y) => 0.4 * (1 - y / 1000) * y} crit={crit} lo={0} hi={1600} arrowMax={220} />
        <WideOnly min={420}>
          <PlaneText at={[T_PHASE, 1600]} anchor="middle" offset={[0, 14]} className="fill-ink-muted text-[12px]">phase line</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        {F62_Y0.map((y0) => (
          <LegendItem key={y0} series={y0 === 1500 ? 'lib-c2' : 'lib-c1'}>
            y₀ = {y0}: y = 1000/(1 + C e^(−0.4t)), C = {y0 === 1500 ? '−1/3' : y0 === 50 ? '19' : y0 === 100 ? '9' : y0 === 300 ? '7/3' : '3/7'}
            {y0 === 100 ? ' (thick curve)' : ''}
          </LegendItem>
        ))}
        <StabItem type="stable">y = 1000 is stable (never reached)</StabItem>
        <StabItem type="unstable">y = 0 is unstable</StabItem>
        <MutedItem dashed>y = 500: the inflection level; the curves from 100, 50 and 300 cross it at t = {fmt(infl[0].t, 3)}, {fmt(infl[1].t, 3)} and {fmt(infl[2].t, 3)}</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f6-3 ───────────────────────── */

function F63Fig() {
  const upper = useMemo(() => sampleFn((y) => y, 0.5, 1, 200).map(([y]) => [y - y * y, y] as Pt), [])
  const lower = useMemo(() => sampleFn((y) => y, 0, 0.5, 200).map(([y]) => [y - y * y, y] as Pt), [])
  const marks: { a: number; y: number }[] = [
    { a: 0, y: 0 },
    { a: 0, y: 1 },
    { a: 0.21, y: 0.3 },
    { a: 0.21, y: 0.7 },
  ]
  return (
    <Fig
      id="f6-3"
      number="6.3"
      title="The bifurcation diagram of y′ = (1 − y) y − a: the critical points appear, move and vanish as the harvest a grows."
      note="The horizontal axis is the parameter a (harvest rate), the vertical axis the critical points of the equation for that a. A vertical line through the diagram shows the phase line for that a. Green: stable; red: unstable; cyan (drawn blue here): semistable."
    >
      <PanelGrid cols={4}>
        {F63_MARKS.map((a) => {
          const crit = classifyRoots((y) => bifF(y, a), bifRoots(a))
          return (
            <Panel key={a} title={`phase line at a = ${fmt(a, 2)}`}>
              <Plane x={[-1, 1]} y={[-0.3, 1.3]} equal={false} bare aspect={1.5} maxHeight={260} label={`Phase line of y′ = (1 − y)y − ${fmt(a, 2)} for y from −0.3 to 1.3: ${crit.length === 0 ? 'no critical points, the arrow points down' : crit.map((c) => `${STAB_WORD[c.type]} critical point at ${fmt(c.y, 1)}`).join(', ')}.`}>
                <PhaseGlyph x={0} f={(y) => bifF(y, a)} crit={crit} lo={-0.3} hi={1.3} arrowMax={0.3} />
              </Plane>
            </Panel>
          )
        })}
      </PanelGrid>
      <div className="mt-6">
        <Plane x={[0, 0.35]} y={[0, 1]} equal={false} bare aspect={0.8} maxHeight={460} label="Bifurcation diagram: critical points y against the harvest parameter a from 0 to 0.35. The curve a = y − y² is a parabola lying on its side: the upper branch (stable) and the lower branch (unstable) meet at the vertex (0.25, 0.5), a semistable point with a vertical tangent. No branch exists for a above 0.25. Points are marked at a = 0 (y = 0 and 1), a = 0.21 (y = 0.3 and 0.7) and a = 0.25 (y = 0.5), with dotted vertical lines at a = 0, 0.21, 0.25 and 0.30.">
          <TickGrid xTicks={intTicks(0, 0.35, 0.05, 2)} yTicks={intTicks(0, 1, 0.1, 1)} xLabel="a" yLabel="y" />
          {F63_MARKS.map((a) => (
            <VLine key={a} x={a} dotted />
          ))}
          <Curve pts={upper} series="lib-c3" width={3} />
          <Curve pts={lower} series="lib-c1" width={3} />
          {marks.map((m) => (
            <g key={`${m.a}-${m.y}`}>
              <StabilityMark at={[m.a, m.y]} type={m.y > 0.5 ? 'stable' : 'unstable'} r={5} />
              <PlaneText at={[m.a, m.y]} anchor={m.a === 0 ? 'start' : 'end'} offset={m.a === 0 ? [12, m.y > 0.5 ? 14 : -8] : [-12, m.y > 0.5 ? -8 : 16]}>{fmt(m.y, 1)}</PlaneText>
            </g>
          ))}
          <StabilityMark at={[0.25, 0.5]} type="semistable" r={5.5} />
          <LabelPick at={[0.25, 0.5]} long="a = 1/4: semistable" short="semistable" min={480} anchor="start" offset={[12, 4]} />
        </Plane>
      </div>
      <LegendList>
        <StabItem type="stable">stable (upper branch, y ≥ 1/2)</StabItem>
        <StabItem type="unstable">unstable (lower branch, y ≤ 1/2)</StabItem>
        <StabItem type="semistable">semistable (a = 1/4, y = 1/2; shown blue)</StabItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i6-1 ───────────────────────── */

const MAX_SOLS = 12

function ClickLayer({ onPick }: { onPick: (t: number, y: number) => void }) {
  const { sx, sy, inv, domain } = usePlane()
  return (
    <rect
      x={sx(domain.x[0])}
      y={sy(domain.y[1])}
      width={sx(domain.x[1]) - sx(domain.x[0])}
      height={sy(domain.y[0]) - sy(domain.y[1])}
      fill="transparent"
      className="cursor-crosshair"
      onClick={(e) => {
        const svg = (e.currentTarget as SVGElement).ownerSVGElement!
        const r = svg.getBoundingClientRect()
        const [t, y] = inv(e.clientX - r.left, e.clientY - r.top)
        onPick(Number(t.toFixed(3)), Number(y.toFixed(3)))
      }}
    />
  )
}

const critText = (c: Critical[]): string => c.map((p) => `${fmt(p.y, 3)} (${STAB_WORD[p.type]})`).join(', ')

function I61Fig() {
  const [eqId, setEqId] = useState('1')
  const eq = EQ61.find((e) => e.id === eqId) ?? EQ61[0]
  const [a, setA] = useState(eq.param?.def ?? 0)
  const [starts, setStarts] = useState<Pt[]>([])
  const [y0, setY0] = useState(0.5)
  const [phase, setPhase] = useState(true)
  const [bif, setBif] = useState(false)
  const crit = useMemo(() => criticalPoints(eq, a), [eq, a])
  const sols = useMemo(() => starts.map((s) => solutionThrough(eq, a, s[0], s[1])), [starts, eq, a])
  const [ylo, yhi] = eq.y
  const graph = useMemo(() => sampleFn((y) => eq.f(y, a), ylo, yhi, 240), [eq, a, ylo, yhi])
  const fr = useMemo(() => {
    const v = graph.map((p) => p[1])
    const lo = Math.min(...v, 0)
    const hi = Math.max(...v, 0)
    const pad = Math.max(0.2, (hi - lo) * 0.1)
    return [lo - pad, hi + pad] as [number, number]
  }, [graph])
  const bifPts = useMemo(() => (bif ? bifurcationPoints(eq) : []), [bif, eq])
  const leaves = sols.some((s) => s.exits.length > 0)
  const changeEq = (id: string) => {
    const e = EQ61.find((q) => q.id === id) ?? EQ61[0]
    setEqId(id)
    setA(e.param?.def ?? 0)
    setStarts([])
    setY0((v) => Math.min(e.y[1], Math.max(e.y[0], v)))
    if (!e.param) setBif(false)
  }
  const add = (t0: number, y: number) => setStarts((s) => [...s.slice(-(MAX_SOLS - 1)), [Math.min(T_WINDOW[1], Math.max(T_WINDOW[0], t0)), Math.min(yhi, Math.max(ylo, y))]])
  const reset = () => {
    changeEq('1')
    setPhase(true)
    setBif(false)
    setY0(0.5)
  }
  const p = eq.param
  const aLabel = p?.name ?? 'a'
  const showBif = bif && p !== null
  return (
    <Fig
      id="i6-1"
      number="6.4"
      kind="Interactive"
      title="Phase line laboratory: change the equation or its parameter and watch the critical points, arrows and solution curves respond."
      note="Top: the slope field and solutions in the (t, y) plane (click to start a solution). Below: the graph of f, the phase line (green filled: stable; red open: unstable; blue double ring: semistable) and, optionally, the bifurcation diagram. Changing the parameter changes the graph of f and with it the phase line. Time-translates of a solution are also solutions."
    >
      <ControlGrid>
        <SelectField label="Equation" value={eqId} onChange={changeEq} options={EQ61.map((e) => ({ value: e.id, label: `(${e.id}) ${e.label}` }))} />
        {p ? (
          <ClampField label={`Parameter ${aLabel}`} value={a} min={p.min} max={p.max} step={p.step} onChange={setA} format={(v) => fmt(v, 2)} />
        ) : (
          <p className="text-sm leading-snug text-ink-muted">This equation has no parameter (a is disabled).</p>
        )}
        <SliderField label="Start value y(0) for a new solution" value={y0} min={ylo} max={yhi} step={0.05} onChange={setY0} format={(v) => fmt(v, 2)} />
      </ControlGrid>
      <ToolRow>
        <ActionButton onClick={() => add(0, y0)}>Add solution at t = 0</ActionButton>
        <ActionButton onClick={() => setStarts([])} disabled={starts.length === 0}>Clear</ActionButton>
        <OnOff label="Phase line" value={phase} onChange={setPhase} />
        {p ? <OnOff label="Bifurcation diagram" value={bif} onChange={setBif} /> : null}
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-5">
        <Plane x={T_WINDOW} y={eq.y} equal={false} aspect={0.55} maxHeight={380} axisLabels={['t', 'y']} tickStep={[1, 0.5]} label={`Slope field of ${eq.label}${p ? ` with ${aLabel} = ${fmt(a, 2)}` : ''} for t from 0 to 10 and y from ${fmt(ylo, 1)} to ${fmt(yhi, 1)}. ${crit.length === 0 ? 'There are no critical points.' : `Critical points: ${critText(crit)}.`} ${sols.length} solution curves drawn. Click to start a solution.`}>
          <SlopeField f={(_t, y) => eq.f(y, a)} step={0.5} stepY={0.25} len={0.28} opacity={0.45} />
          {crit.map((c) => (
            <HLine key={c.y} y={c.y} series={STAB_SERIES[c.type]} dashed={c.type !== 'stable'} width={1.75} />
          ))}
          {sols.map((s, i) => (
            <g key={`${starts[i][0]}-${starts[i][1]}-${i}`}>
              <Curve pts={s.pts} series="lib-c4" width={2.5} />
              <SeriesDot at={starts[i]} series="lib-c4" r={4} />
              {s.exits.map((e) => (
                <Arrow key={`${e.at[0]}-${e.at[1]}`} from={[e.at[0] + (e.from[0] - e.at[0]) * 3, e.at[1] + (e.from[1] - e.at[1]) * 3]} to={e.at} series="lib-c4" width={2.5} />
              ))}
            </g>
          ))}
          <Ring at={[0, y0]} series="lib-c4" r={6} width={1.5} />
          <ClickLayer onPick={add} />
        </Plane>
        <p className="mt-1 text-xs leading-snug text-ink-muted">Click the plot to start a solution at that point (it is followed forward to t = 10 and backward to t = 0), or use the start-value slider and the button.</p>
      </div>
      <div className="mt-5">
        <PanelGrid cols={3}>
          <Panel title="graph of f(y)">
            <Plane x={eq.y} y={fr} equal={false} aspect={0.8} maxHeight={300} axisLabels={['y', 'f']} label={`Graph of f(y) for ${eq.label}${p ? ` with ${aLabel} = ${fmt(a, 2)}` : ''}, y from ${fmt(ylo, 1)} to ${fmt(yhi, 1)}. ${crit.length === 0 ? 'The graph does not meet the axis.' : `It meets the axis at ${crit.map((c) => fmt(c.y, 3)).join(', ')}.`}`}>
              <Curve pts={graph} series="lib-c4" width={2.5} />
              {crit.map((c) => (
                <StabilityMark key={c.y} at={[c.y, 0]} type={c.type} r={5} />
              ))}
            </Plane>
          </Panel>
          {phase ? (
            <Panel title="phase line">
              <Plane x={[-1, 1]} y={eq.y} equal={false} bare aspect={1.6} maxHeight={300} label={`Phase line for ${eq.label}: ${crit.length === 0 ? 'no critical points; the arrow shows the direction of every solution' : crit.map((c) => `${STAB_WORD[c.type]} critical point at ${fmt(c.y, 3)}`).join(', ')}.`}>
                <PhaseGlyph x={0} f={(y) => eq.f(y, a)} crit={crit} lo={ylo} hi={yhi} arrowMax={0.3} />
              </Plane>
            </Panel>
          ) : null}
          {showBif && p ? (
            <Panel title={`bifurcation diagram (${aLabel} on the horizontal axis)`}>
              <Plane x={[p.min, p.max]} y={eq.y} equal={false} aspect={0.8} maxHeight={300} axisLabels={[aLabel, 'y']} label={`Bifurcation diagram: critical points y against ${aLabel} from ${fmt(p.min, 2)} to ${fmt(p.max, 2)}; the vertical line marks the current ${aLabel} = ${fmt(a, 2)}.`}>
                <BifDots pts={bifPts} />
                <VLine x={a} series="lib-c4" dashed={false} width={1.5} />
              </Plane>
            </Panel>
          ) : null}
        </PanelGrid>
      </div>
      <LegendList>
        <StabItem type="stable">stable critical point</StabItem>
        <StabItem type="unstable">unstable critical point</StabItem>
        <StabItem type="semistable">semistable critical point (shown blue, double ring)</StabItem>
        <LegendItem series="lib-c4">solution curves; an arrow at the edge shows a solution leaving the window</LegendItem>
      </LegendList>
      <StatGrid cols={2}>
        <Stat label="Critical points" value={crit.length ? critText(crit) : '—'} sub={crit.length === 0 ? noCriticalText(eq, a) : undefined} emphasis />
        <Stat label="Basic solution types (2n + 1)" value={String(solutionTypes(crit.length))} sub={`n = ${crit.length} critical point${crit.length === 1 ? '' : 's'}`} />
        <Stat label="Next solution starts at (t, y)" value={`(0, ${fmt(y0, 2)})`} sub="open ring on the plot" />
      </StatGrid>
      <Lines>
        {crit.length === 0 ? <p>{noCriticalText(eq, a)}</p> : null}
        {eq.bifurcation ? (
          <p>
            bifurcation value: {eq.bifurcation.text}
            {Math.abs(a - eq.bifurcation.value) < 1e-9 ? ' (the critical points merge into one semistable point here)' : ''}
          </p>
        ) : null}
        {leaves ? <p>solution leaves the window (it may blow up in finite time)</p> : null}
      </Lines>
    </Fig>
  )
}

/** Small dots of the bifurcation diagram, coloured by the type of the critical point. */
function BifDots({ pts }: { pts: { a: number; y: number; type: Stability }[] }) {
  const { sx, sy } = usePlane()
  return (
    <g>
      {pts.map((q, i) => (
        <circle key={i} cx={sx(q.a)} cy={sy(q.y)} r={q.type === 'semistable' ? 3.5 : 1.8} style={{ fill: `var(--${STAB_SERIES[q.type]})` }} />
      ))}
    </g>
  )
}

/* ───────────────────────── f6-4 ───────────────────────── */

function F64Fig() {
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const T_AXIS = 2.5
  const left = useMemo(
    () => F64_Y0.map((y0) => ({ y0, T: 1 / y0, pts: sampleFn((t) => squareSol(y0, t), 0, squareTimeAt(y0, 10), 200) })),
    [],
  )
  const tanPts = useMemo(() => sampleFn(Math.tan, 0, Math.atan(10), 200), [])
  const right = useMemo(() => F64_Y0.map((y0) => ({ y0, pts: sampleFn((t) => y0 * Math.exp(t), 0, T_AXIS, 200) })), [])
  const xT = intTicks(0, 2.5, 0.5, 1)
  const yT = intTicks(0, 10, 2)
  return (
    <Fig
      id="f6-4"
      number="6.5"
      title="Solutions of y′ = y² end in finite time, while solutions of the linear equation y′ = y stay finite for every t."
      note="Left: solutions of y′ = y² starting at 0.5, 1 and 2 become infinite at t = 2, 1 and 0.5. Right: solutions of the linear equation y′ = y grow quickly but are finite at every t."
    >
      <PanelGrid>
        <Panel title="y′ = y²">
          <Plane x={[0, T_AXIS]} y={[0, 10]} equal={false} bare aspect={1} maxHeight={400} label="Solutions of y′ = y² from y₀ = 0.5, 1 and 2, for t from 0 to 2.5 and y from 0 to 10. Each rises ever more steeply and runs off the top of the window just before its vertical asymptote at t = 1/y₀ = 2, 1 and 0.5. A dotted curve y = tan t, the solution of y′ = y² + 1 with y(0) = 0, has its asymptote at t = π/2 = 1.571.">
            <TickGrid xTicks={xT} yTicks={yT} xLabel="t" yLabel="y" />
            {left.map((c) => (
              <VLine key={c.y0} x={c.T} />
            ))}
            <VLine x={Math.PI / 2} />
            <Curve pts={tanPts} series="lib-ink" dotted width={2.5} />
            {left.map((c, i) => (
              <g key={c.y0}>
                <Curve pts={c.pts} series={series[i]} width={2.75} />
                <Arrow from={[squareTimeAt(c.y0, 8.8), 8.8]} to={[squareTimeAt(c.y0, 9.9), 9.9]} series={series[i]} width={2.75} />
              </g>
            ))}
            <Arrow from={[Math.atan(8.8), 8.8]} to={[Math.atan(9.9), 9.9]} series="lib-ink" width={2} />
            <PlaneText at={[2, 0]} anchor="end" offset={[-4, -6]} className="fill-ink-muted text-[12px]">T = 2</PlaneText>
            <PlaneText at={[1, 0]} anchor="end" offset={[-4, -22]} className="fill-ink-muted text-[12px]">T = 1</PlaneText>
            <PlaneText at={[0.5, 0]} anchor="end" offset={[-4, -38]} className="fill-ink-muted text-[12px]">T = 0.5</PlaneText>
            <PlaneText at={[Math.PI / 2, 0]} anchor="start" offset={[4, -54]} className="fill-ink-muted text-[12px]">π/2</PlaneText>
          </Plane>
        </Panel>
        <Panel title="y′ = y">
          <Plane x={[0, T_AXIS]} y={[0, 10]} equal={false} bare aspect={1} maxHeight={400} label="Solutions of y′ = y from y₀ = 0.5, 1 and 2, y = y₀e^t, for t from 0 to 2.5 and y from 0 to 10. They grow quickly but are finite at every t; the one from 2 leaves the top of the window at t = ln 5 = 1.609.">
            <TickGrid xTicks={xT} yTicks={yT} xLabel="t" yLabel="y" />
            {right.map((c, i) => (
              <Curve key={c.y0} pts={c.pts} series={series[i]} width={2.75} />
            ))}
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        {F64_Y0.map((y0, i) => (
          <LegendItem key={y0} series={series[i]}>
            y₀ = {y0}: y′ = y² gives y = y₀/(1 − y₀t), infinite at T = 1/y₀ = {fmt(1 / y0, 1)}; y′ = y gives y = y₀eᵗ
          </LegendItem>
        ))}
        <LegendItem series="lib-ink">y = tan t (dotted): solution of y′ = y² + 1 with y(0) = 0, infinite at t = π/2 = 1.571</LegendItem>
        <MutedItem dashed>vertical asymptotes; the continued branch beyond them is not drawn</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i6-2 ───────────────────────── */

function I62Fig() {
  const [b, setB] = useState(I62_DEFAULT.b)
  const [sr, setSr] = useState(I62_DEFAULT.sr)
  const [showErr, setShowErr] = useState(false)
  const info = useMemo(() => linInfo(b, sr), [b, sr])
  const exact = useMemo(() => sampleFn((s) => uExact(b, s) ?? NaN, 0, I62_S_END, 300), [b])
  const linear = useMemo(() => sampleFn((s) => uLinear(b, s), 0, I62_S_END, 300), [b])
  const err = useMemo(
    () =>
      sampleFn((s) => {
        const i = linInfo(b, s)
        return i.errPct ?? NaN
      }, 0, I62_S_END, 300),
    [b],
  )
  const errTop = Math.max(1, ...err.map((p) => (Number.isFinite(p[1]) ? p[1] : 0))) * 1.15
  const errBot = Math.min(0, ...err.map((p) => (Number.isFinite(p[1]) ? p[1] : 0))) * 1.15 - 0.5
  const reset = () => {
    setB(I62_DEFAULT.b)
    setSr(I62_DEFAULT.sr)
    setShowErr(false)
  }
  const exactV = info.exact
  return (
    <Fig
      id="i6-2"
      number="6.6"
      kind="Interactive"
      title="How good is linearization? Compare the exact relaxation to equilibrium with the exponential predicted by the linear equation."
      note="Horizontal axis: time s since the deviation was b; vertical: the deviation u from the stable equilibrium. Solid: exact solution of u′ = −u/2 − u²; dashed: its linearization b e^(−s/2). The two agree for small b and drift apart for larger b."
    >
      <ControlGrid>
        <ClampField label="Initial deviation b = u(0)" value={b} min={I62_B[0]} max={I62_B[1]} step={0.01} onChange={setB} format={(v) => fmt(v, 2)} />
        <SliderField label="Reading time sᵣ" value={sr} min={0} max={I62_S_END} step={0.5} onChange={setSr} format={(v) => fmt(v, 1)} />
      </ControlGrid>
      <ToolRow>
        <OnOff label="Show relative error" value={showErr} onChange={setShowErr} />
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-5">
        <Plane x={[0, I62_S_END]} y={[-0.5, 0.5]} equal={false} aspect={0.6} maxHeight={380} axisLabels={['s', 'u']} tickStep={[1, 0.1]} label={`Exact solution u(s) of u′ = −u/2 − u² and its linearization ${fmt(b, 2)} e^(−s/2) for s from 0 to 6, with dashed levels u = 0 and u = −1/2. At s = ${fmt(sr, 1)} the exact value is ${exactV === null ? 'undefined' : fmt(exactV, 4)} and the linear value is ${fmt(info.linear, 4)}.`}>
          <HLine y={0} />
          <HLine y={-0.5} />
          <PlaneText at={[I62_S_END, -0.5]} anchor="end" offset={[-4, -6]} className="fill-ink-muted text-[12px]">u = −1/2 (the other critical point)</PlaneText>
          <VLine x={sr} dotted />
          <Curve pts={linear} series="lib-c2" dashed width={2.5} />
          <Curve pts={exact} series="lib-c1" width={3} />
          {exactV === null ? null : <SeriesDot at={[sr, exactV]} series="lib-c1" r={5} />}
          <SeriesDot at={[sr, info.linear]} series="lib-c2" r={4} />
        </Plane>
      </div>
      {showErr && !info.atEquilibrium ? (
        <div className="mt-4">
          <p className="label-mono mb-1 text-ink-muted">Relative error (linear − exact)/exact, percent</p>
          <Plane x={[0, I62_S_END]} y={[errBot, errTop]} equal={false} aspect={0.4} maxHeight={240} axisLabels={['s', '%']} tickStep={[1, errTop > 20 ? 10 : 5]} label={`Relative error of the linearization in percent against s from 0 to 6, rising from 0 to ${fmt(err[err.length - 1][1], 1)} percent at s = 6.`}>
            <Curve pts={err} series="lib-c3" width={2.5} />
            <VLine x={sr} dotted />
            {info.errPct === null ? null : <SeriesDot at={[sr, info.errPct]} series="lib-c3" r={5} />}
          </Plane>
        </div>
      ) : null}
      <LegendList>
        <LegendItem series="lib-c1">exact u(s) = 1/(−2 + (1/b + 2)e^(s/2))</LegendItem>
        <LegendItem series="lib-c2">linearization u(s) = b e^(−s/2) (dashed)</LegendItem>
        {showErr ? <LegendItem series="lib-c3">relative error (linear − exact)/exact, in percent</LegendItem> : null}
        <MutedItem dashed>u = 0 (the stable equilibrium) and u = −1/2 (the other critical point, y = 1/4)</MutedItem>
      </LegendList>
      <StatGrid cols={3}>
        <Stat label={`Exact u(${fmt(sr, 1)})`} value={exactV === null ? 'undefined' : fmt(exactV, 4)} emphasis />
        <Stat label="Linear b e^(−s/2)" value={fmt(info.linear, 4)} />
        <Stat label="Relative error (linear − exact)/exact" value={info.errPct === null ? '—' : `${fmt(info.errPct, 1)}%`} />
      </StatGrid>
      <Lines>
        {info.atEquilibrium ? <p>u = 0 is the equilibrium itself; the two curves coincide</p> : null}
        {exactV === null ? <p>undefined: the denominator is zero</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch06Visual({ id }: { id: string }) {
  switch (id) {
    case 'f6-1':
      return <F61Fig />
    case 'f6-2':
      return <F62Fig />
    case 'f6-3':
      return <F63Fig />
    case 'i6-1':
      return <I61Fig />
    case 'f6-4':
      return <F64Fig />
    case 'i6-2':
      return <I62Fig />
    default:
      return null
  }
}
