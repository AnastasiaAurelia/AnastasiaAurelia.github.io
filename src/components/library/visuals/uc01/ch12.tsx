import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Toggle } from '@/components/long-form/chart-kit'
import {
  ActionButton,
  Arrow,
  ButtonRow,
  DragPoint,
  Dot,
  FnPlot,
  LegendItem,
  MatrixInput,
  ParamPlot,
  Plane,
  PlaneText,
  Poly,
  PolyLine,
  Ring,
  Segment,
  SeriesLine,
  StrictSliderField,
  WidthBox,
  fmt,
  usePlane,
  type Vec2,
} from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import {
  arrowMarks,
  classifyFlow,
  COMPARTMENT_A,
  compartment1,
  compartment2,
  diskWhere,
  directionField,
  halfPlaneWhere,
  I121_DEFAULT,
  I121_LIMIT,
  I121_PRESETS,
  I122_DEFAULT,
  LEFT_POINTS,
  markovRatio,
  markovSeries,
  markovState,
  markovStatus,
  MARKOV_STEPS,
  applyExpm,
  overshoot,
  partialSumSamples,
  realEigenLines,
  RIGHT_POINTS,
  squareWavePartialSum,
  SQUARE_WAVE_TERMS,
  TD_PARABOLA,
  TD_POINTS,
  tdCategory,
  TOTAL,
  trajectory,
  type EigPoint,
  type Where,
} from './math-ch12'
import type { Mat2 } from './math-ch11'

const onOff = [
  { value: 'on', label: 'On' },
  { value: 'off', label: 'Off' },
]
const TAU = 2 * Math.PI
const pair = (v: number[], d = 3): string => `(${v.map((x) => fmt(x, d)).join(', ')})`
/** Static class names (Tailwind cannot see dynamically built ones). */
const FILL = { c1: 'fill-[var(--lib-c1)]', c2: 'fill-[var(--lib-c2)]', c3: 'fill-[var(--lib-c3)]' } as const
const WHERE_FILL: Record<Where, string> = { inside: FILL.c1, boundary: FILL.c2, outside: FILL.c3 }

/* ───────────────────────── f12-1 ───────────────────────── */

function F121() {
  const t0 = 0.25
  const top = compartment1(t0)
  return (
    <Fig
      id="f12-1"
      number="12.1"
      title="Two compartments settle into a steady state while the total stays fixed."
      note="The two curves are the amounts in the two compartments of Worked example 12.1. The difference from the steady state shrinks by the factor e^{−4t}, set by the eigenvalue −4, and the curves level off at 1 and 3, the eigenvector for the eigenvalue 0 scaled to the conserved total 4."
    >
      <Plane
        equal={false}
        aspect={0.6}
        maxHeight={400}
        x={[0, 1.5]}
        y={[0, 4.5]}
        tickStep={[0.25, 1]}
        label="Plot of the two compartment amounts against time for t from 0 to 1.5: compartment 1 falls from 4 to the steady level 1 as 1 + 3e^(−4t), compartment 2 rises from 0 to 3 as 3 − 3e^(−4t), and their sum stays 4. At t = 0.25 compartment 1 is 2.10, which is 3e^(−1) ≈ 1.10 above its level 1."
      >
        <SeriesLine p={[0, 1]} d={[1, 0]} series="lib-c4" dashed width={1.5} />
        <SeriesLine p={[0, 3]} d={[1, 0]} series="lib-c4" dashed width={1.5} />
        <Segment a={[0, 4]} b={[1.5, 4]} dashed className="stroke-ink-muted" width={1.5} />
        <FnPlot f={compartment1} series="lib-c1" width={2.5} />
        <FnPlot f={compartment2} series="lib-c2" width={2.5} />
        <Segment a={[t0, 1]} b={[t0, top]} className="stroke-ink" width={1.5} />
        <Segment a={[t0 - 0.02, 1]} b={[t0 + 0.02, 1]} className="stroke-ink" width={1.5} />
        <Segment a={[t0 - 0.02, top]} b={[t0 + 0.02, top]} className="stroke-ink" width={1.5} />
        <Dot at={[t0, top]} className="fill-[var(--lib-c1)]" r={4} />
        <PlaneText at={[t0, 1]} anchor="start" offset={[10, -26]} className="fill-ink text-[12px]">gap ≈ 1.10</PlaneText>
        <PlaneText at={[1.48, 3]} anchor="end" offset={[0, -8]} className="fill-ink text-[12px]" series="lib-c4">steady state (1, 3)</PlaneText>
        <PlaneText at={[1.48, 4]} anchor="end" offset={[0, -8]} className="fill-ink-muted text-[12px]">total u1 + u2 = 4</PlaneText>
        <PlaneText at={[0.55, compartment1(0.55)]} series="lib-c1" anchor="start" offset={[10, -8]}>compartment 1</PlaneText>
        <PlaneText at={[0.55, compartment2(0.55)]} series="lib-c2" anchor="start" offset={[10, 18]}>compartment 2</PlaneText>
        <PlaneText at={[1.48, 0]} anchor="end" offset={[0, -8]} className="fill-ink-muted text-[12px] italic">time t</PlaneText>
        <PlaneText at={[0.04, 4.5]} anchor="start" offset={[0, 14]} className="fill-ink-muted text-[12px] italic">amount (mg)</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">compartment 1: 1 + 3e^{'{−4t}'}</LegendItem>
        <LegendItem series="lib-c2">compartment 2: 3 − 3e^{'{−4t}'}</LegendItem>
        <LegendItem series="lib-c4">steady state (1, 3), dotted level lines</LegendItem>
      </LegendList>
      <Lines mono>
        <p>t = 0.25: ({fmt(compartment1(0.25), 4)}, {fmt(compartment2(0.25), 4)}); gap 3e⁻¹ = {fmt(3 * Math.exp(-1))}</p>
        <p>t = 1: ({fmt(compartment1(1), 4)}, {fmt(compartment2(1), 4)}); sum = {fmt(compartment1(1) + compartment2(1), 0)} for every t</p>
        <p className="font-sans text-xs text-ink-muted">A = [[{COMPARTMENT_A[0].join(', ')}], [{COMPARTMENT_A[1].join(', ')}]]: each column adds to zero, so u1 + u2 is conserved.</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f12-2 ───────────────────────── */

function disk(n = 160): Vec2[] {
  return Array.from({ length: n }, (_, i) => [Math.cos((TAU * i) / n), Math.sin((TAU * i) / n)] as Vec2)
}

function EigDots({ points, where }: { points: EigPoint[]; where: (p: EigPoint) => Where }) {
  return (
    <>
      {points.map((p, i) => (
        <Dot key={i} at={[p.re, p.im]} r={5} className={WHERE_FILL[where(p)]} />
      ))}
      {points.map((p, i) =>
        p.label ? (
          <PlaneText key={`l${i}`} at={[p.re, p.im]} anchor={p.anchor} offset={[p.anchor === 'start' ? 6 : p.anchor === 'end' ? -6 : 0, p.side === 'up' ? -12 : 20]} className="fill-ink text-[12px]">
            {p.label}
          </PlaneText>
        ) : null,
      )}
    </>
  )
}

const uniq = (pts: EigPoint[]) => [...new Set(pts.map((p) => p.legend))]

function F122() {
  const dots = disk()
  return (
    <Fig
      id="f12-2"
      number="12.2"
      title="Stability regions: the left half-plane for du/dt = Au, the unit disk for powers."
      note="Each dot is an eigenvalue from Chapters 11 and 12. On the left, decay requires every eigenvalue in the shaded half-plane; the eigenvalue 0 on its boundary produces a steady state. On the right, decay of powers requires every eigenvalue inside the unit circle; the Markov eigenvalue 1 on the circle produces a steady state, and Fibonacci's 1.618 outside it produces growth."
    >
      <PanelGrid cols={2}>
        <Panel title="du/dt = Au" footer={<ul className="space-y-0.5">{uniq(LEFT_POINTS).map((s) => <li key={s}>{s}</li>)}</ul>}>
          <Plane x={[-4.5, 1.5]} y={[-3.5, 3.5]} tickStep={1} maxHeight={360} axisLabels={['Re λ', 'Im λ']} label="Complex plane of eigenvalues for du/dt = Au with the open left half-plane Re λ < 0 shaded. Points: 0 and −4 (Worked example 12.1), −1 ± 2i (spiral and spring), ±3i on the boundary (center), and −2 and 1 (saddle, with 1 outside the stable region).">
            <Poly pts={[[-4.5, -3.5], [0, -3.5], [0, 3.5], [-4.5, 3.5]]} series="lib-c4" opacity={0.15} width={0} />
            <Segment a={[0, -3.5]} b={[0, 3.5]} className="stroke-ink" width={2} />
            <EigDots points={LEFT_POINTS} where={(p) => halfPlaneWhere(p.re)} />
          </Plane>
        </Panel>
        <Panel title="u_{k+1} = Au_k" footer={<ul className="space-y-0.5">{uniq(RIGHT_POINTS).map((s) => <li key={s}>{s}</li>)}</ul>}>
          <Plane x={[-2, 2]} y={[-1.5, 1.5]} tickStep={0.5} maxHeight={360} axisLabels={['Re λ', 'Im λ']} label="Complex plane of eigenvalues for u_{k+1} = Au_k with the open unit disk shaded. Points: 1 and 0.75 (Markov), 1.618 (Fibonacci, outside) and −0.618 (inside), 0.5 ± 0.866i (leapfrog, on the circle), and −0.3 (Exercise 12c).">
            <Poly pts={dots} series="lib-c4" opacity={0.15} width={0} />
            <ParamPlot p={(t) => [Math.cos(t), Math.sin(t)]} t={[0, TAU]} series="lib-ink" width={2} />
            <EigDots points={RIGHT_POINTS} where={(p) => diskWhere(p.re, p.im)} />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">inside the stable region: solutions or powers decay</LegendItem>
        <LegendItem series="lib-c2">on the boundary: steady state or oscillation</LegendItem>
        <LegendItem series="lib-c3">outside: growth</LegendItem>
        <LegendItem series="lib-c4">the stable region (shaded)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f12-3 ───────────────────────── */

const CAT_FILL = { stable: FILL.c1, boundary: FILL.c2, unstable: FILL.c3 } as const
const CAT_SERIES = { stable: 'lib-c1', boundary: 'lib-c2', unstable: 'lib-c3' } as const

function F123() {
  return (
    <Fig
      id="f12-3"
      number="12.3"
      title="The trace-determinant map of all 2 by 2 systems du/dt = Au."
      note="Every 2 by 2 matrix is a point (trace, determinant). Its position decides the eigenvalues and so the shape of the solutions: saddles below the horizontal axis, nodes between the axis and the parabola, spirals above it, centers on the vertical axis. The shaded quarter is the stable region of Theorem 12.2."
    >
      <WidthBox>
        {(w) => {
          const compact = w < 480
          const tag = (i: number, short: string) => (compact ? String.fromCharCode(65 + i) : short)
          return (
            <>
              <Plane
                equal={false}
                aspect={compact ? 1.5 : 0.7}
                maxHeight={compact ? 560 : 480}
                x={[-6, 6]}
                y={[-3, 10]}
                tickStep={1}
                axisLabels={['T (trace)', 'D (det)']}
                label="Trace-determinant plane with the parabola D = T²/4. Below the T axis: saddles. Between the axis and the parabola: nodes. Above the parabola: spirals. On the positive D axis: centers. On D = 0: a line of steady states. The stable quarter T < 0, D > 0 is shaded. Marked matrices: (−2, 5), (−1, −2), (−4, 0), (0, 9), (−3, 2) and (−4, 4)."
              >
                <Poly pts={[[-6, 0], [0, 0], [0, 10], [-6, 10]]} series="lib-c4" opacity={0.12} width={0} />
                <FnPlot f={TD_PARABOLA} series="lib-ink" width={2} samples={240} />
                {compact ? (
                  <>
                    <PlaneText at={[-3, 8.6]} anchor="middle" className="fill-ink-muted text-[12px]">spiral</PlaneText>
                    <PlaneText at={[3, 8.6]} anchor="middle" className="fill-ink-muted text-[12px]">spiral</PlaneText>
                    <PlaneText at={[-4.6, 1]} anchor="middle" className="fill-ink-muted text-[12px]">node</PlaneText>
                    <PlaneText at={[4.6, 1]} anchor="middle" className="fill-ink-muted text-[12px]">node</PlaneText>
                    <PlaneText at={[3, -1.8]} anchor="middle" className="fill-ink-muted text-[12px]">saddle</PlaneText>
                    <PlaneText at={[2.2, 6.2]} anchor="middle" className="fill-ink text-[12px]">D = T²/4</PlaneText>
                  </>
                ) : (
                  <>
                    <PlaneText at={[-5.9, 10]} anchor="start" offset={[0, 14]} className="fill-ink-muted text-[12px]">stable: T &lt; 0, D &gt; 0</PlaneText>
                    <PlaneText at={[-4.7, 8]} anchor="middle" className="fill-ink-muted text-[12px]">stable spiral</PlaneText>
                    <PlaneText at={[4.6, 8.6]} anchor="middle" className="fill-ink-muted text-[12px]">unstable spiral</PlaneText>
                    <PlaneText at={[-5, 1]} anchor="middle" className="fill-ink-muted text-[12px]">stable node</PlaneText>
                    <PlaneText at={[4.9, 1]} anchor="middle" className="fill-ink-muted text-[12px]">unstable node</PlaneText>
                    <PlaneText at={[0.15, 3.2]} anchor="start" className="fill-ink-muted text-[12px]">center</PlaneText>
                    <PlaneText at={[3.2, -2.1]} anchor="middle" className="fill-ink-muted text-[12px]">saddle (D &lt; 0)</PlaneText>
                    <PlaneText at={[0.5, -0.6]} anchor="start" className="fill-ink-muted text-[12px]">steady-state line (D = 0)</PlaneText>
                    <PlaneText at={[5.9, 6.9]} anchor="end" className="fill-ink text-[12px]">D = T²/4 (repeated eigenvalue)</PlaneText>
                  </>
                )}
                {TD_POINTS.map((p) => (
                  <Dot key={p.short} at={[p.T, p.D]} r={5} className={CAT_FILL[tdCategory(p.T, p.D)]} />
                ))}
                {TD_POINTS.map((p, i) => (
                  <PlaneText key={`l${p.short}`} at={[p.T, p.D]} anchor={compact ? 'start' : p.anchor} offset={compact ? [8, -6] : p.offset} className="fill-ink text-[12px]">
                    {tag(i, p.short)}
                  </PlaneText>
                ))}
              </Plane>
              <LegendList>
                {compact ? (
                  <li className="text-xs text-ink-muted">
                    Regions: the shaded quarter T &lt; 0, D &gt; 0 is stable; the T axis (D = 0) is the line of steady states; the positive D axis holds the centers; the parabola D = T²/4 is the repeated-eigenvalue curve; spirals lie above it, nodes between it and the T axis, saddles below.
                  </li>
                ) : null}
                {TD_POINTS.map((p, i) => (
                  <LegendItem key={p.short} series={CAT_SERIES[tdCategory(p.T, p.D)]}>
                    {compact ? `${tag(i, p.short)} = ` : ''}({p.T}, {p.D}) {p.short}: {p.text}
                  </LegendItem>
                ))}
              </LegendList>
            </>
          )
        }}
      </WidthBox>
      <p className="mt-2 text-xs text-ink-muted">Colours: c1 stable, c2 boundary cases (D = 0, T = 0 or on the parabola), c3 unstable.</p>
    </Fig>
  )
}

/* ───────────────────────── i12-1 ───────────────────────── */

/** Small arrowhead triangles along a trajectory, pointing in the direction of motion. */
function Heads({ marks }: { marks: { at: Vec2; dir: Vec2 }[] }) {
  const { sx, sy } = usePlane()
  return (
    <g style={{ fill: 'var(--lib-c3)' }}>
      {marks.map((m, i) => {
        const x = sx(m.at[0])
        const y = sy(m.at[1])
        const dx = m.dir[0]
        const dy = -m.dir[1]
        const tip = `${x + dx * 5},${y + dy * 5}`
        const l = `${x - dx * 4 - dy * 3.5},${y - dy * 4 + dx * 3.5}`
        const r = `${x - dx * 4 + dy * 3.5},${y - dy * 4 - dx * 3.5}`
        return <polygon key={i} points={`${tip} ${l} ${r}`} />
      })}
    </g>
  )
}

function I121() {
  const [A, setA] = useState<number[][]>(I121_DEFAULT.A.map((r) => r.slice()))
  const [tEnd, setTEnd] = useState(I121_DEFAULT.tEnd)
  const [starts, setStarts] = useState<Vec2[]>(I121_DEFAULT.starts.map((s) => [...s] as Vec2))
  const [field, setField] = useState(false)
  const [lines, setLines] = useState(true)
  const M = A as Mat2
  const cls = useMemo(() => classifyFlow(M, fmt), [M])
  const trs = useMemo(() => starts.map((s) => trajectory(M, s, tEnd)), [M, starts, tEnd])
  const marks = useMemo(() => starts.map((s) => arrowMarks(M, s, tEnd)), [M, starts, tEnd])
  const eig = useMemo(() => realEigenLines(M), [M])
  const vf = useMemo(() => (field ? directionField(M) : []), [M, field])
  const reset = () => {
    setA(I121_DEFAULT.A.map((r) => r.slice()))
    setTEnd(I121_DEFAULT.tEnd)
    setStarts(I121_DEFAULT.starts.map((s) => [...s] as Vec2))
    setField(false)
    setLines(true)
  }
  const moveStart = (i: number) => (p: Vec2) => setStarts((s) => s.map((q, j) => (j === i ? p : q)))
  const end0 = applyExpm(M, tEnd, starts[0])
  const MSG = 'enter a number between −5 and 5'
  return (
    <Fig
      id="i12-1"
      number="12.4"
      kind="Interactive"
      title="Phase-portrait explorer for du/dt = Au."
      note="Each curve starts at a draggable point and follows du/dt = Au; arrowheads show the direction of time. Dashed lines are the real eigenvector directions, where the motion is a straight line. The readouts predict what you see: the signs of T and D and of T² − 4D decide between saddle, node and spiral, and stability needs T < 0 and D > 0."
    >
      <ButtonRow label="Presets">
        {I121_PRESETS.map((p) => (
          <ActionButton key={p.id} onClick={() => setA(p.A.map((r) => r.slice()))}>
            {p.label}
          </ActionButton>
        ))}
      </ButtonRow>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <MatrixInput label="A" value={A} onChange={setA} min={I121_LIMIT.min} max={I121_LIMIT.max} message={MSG} invalidMessage={MSG} />
      </div>
      <div className="mt-4">
        <Plane
          x={[-4, 4]}
          y={[-4, 4]}
          tickStep={1}
          maxHeight={480}
          label={`Phase plane for du/dt = Au with A = [[${A[0].map((v) => fmt(v, 1)).join(', ')}], [${A[1].map((v) => fmt(v, 1)).join(', ')}]]: ${cls.text}. Four solution curves start at ${starts.map((s) => pair(s, 1)).join(', ')}.`}
        >
          {vf.map((v, i) => (
            <Arrow key={i} from={[v.at[0] - 0.17 * v.dir[0], v.at[1] - 0.17 * v.dir[1]]} to={[v.at[0] + 0.17 * v.dir[0], v.at[1] + 0.17 * v.dir[1]]} muted width={1} />
          ))}
          {lines
            ? eig.map((l) => <SeriesLine key={l.index} p={[0, 0]} d={l.dir} series={l.index === 0 ? 'lib-c1' : 'lib-c2'} dashed width={1.75} />)
            : null}
          {trs.map((t, i) => (t.pts.length > 1 ? <PolyLine key={i} pts={t.pts} series="lib-c3" width={2} /> : null))}
          {marks.map((m, i) => (
            <Heads key={i} marks={m} />
          ))}
          <Dot at={[0, 0]} className="fill-ink" r={3.5} />
          {starts.map((s, i) => (
            <DragPoint key={i} at={s} onChange={moveStart(i)} label={`Starting point ${i + 1}`} series="lib-c4" snap={0.1} step={0.1} shiftFactor={10} />
          ))}
        </Plane>
      </div>
      <div className="mt-4">
        <StrictSliderField name="t_end" message="t_end must be between 1 and 20" label="End time t_end" value={tEnd} min={1} max={20} step={0.5} unit="time" onChange={setTEnd} format={(v) => `${fmt(v, 1)} time units`} />
      </div>
      <ButtonRow label="Display">
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Show direction field
          <Toggle label="Show direction field" options={onOff} value={field ? 'on' : 'off'} onChange={(x) => setField(x === 'on')} />
        </span>
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Show eigenvector lines
          <Toggle label="Show eigenvector lines" options={onOff} value={lines ? 'on' : 'off'} onChange={(x) => setLines(x === 'on')} />
        </span>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p className="font-mono">T = {fmt(cls.T)}, D = {fmt(cls.D)}, T² − 4D = {fmt(cls.delta)}</p>
        <p className="font-mono">eigenvalues: {cls.eigenvalues}</p>
        <p className="font-semibold">{cls.text}</p>
        <p className={cls.stable ? 'font-semibold' : 'font-semibold text-accent'}>{cls.stability}</p>
        <p className="font-mono">u(t_end) from the first starting point = {trs[0].leftWindow ? 'left the window' : pair(end0)}</p>
        {trs.some((t) => t.blewUp) ? <p className="text-xs text-ink-muted">A curve grew past |u| = 1000 and is drawn only up to that point.</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── i12-2 ───────────────────────── */

function Node({ at, radius, series, label }: { at: Vec2; radius: number; series: 'lib-c1' | 'lib-c2'; label: string }) {
  const { sx, sy, unit } = usePlane()
  return (
    <g>
      <circle cx={sx(at[0])} cy={sy(at[1])} r={unit * 1.7} className="fill-none stroke-line" strokeWidth={1} strokeDasharray="3 3" />
      <circle cx={sx(at[0])} cy={sy(at[1])} r={Math.max(unit * radius, 1)} style={{ fill: `var(--${series})`, fillOpacity: 0.85 }} />
      <PlaneText at={[at[0], 0.5]} anchor="middle" className="fill-ink text-[12px]">{label}</PlaneText>
    </g>
  )
}

function Loop({ at, label }: { at: Vec2; label: string }) {
  const { sx, sy, markerId } = usePlane()
  const x = sx(at[0])
  const y = sy(at[1] + 1.75)
  const path = `M${x - 14},${y} C${x - 40},${y - 52} ${x + 40},${y - 52} ${x + 14},${y}`
  return (
    <g>
      <path d={path} className="fill-none stroke-ink" strokeWidth={1.5} markerEnd={`url(#${markerId}-lib-ink)`} />
      <text x={x} y={y - 40} textAnchor="middle" className="fill-ink text-[12px]" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
        {label}
      </text>
    </g>
  )
}

function MarkovDiagram({ p, q, u }: { p: number; q: number; u: Vec2 }) {
  const r = (v: number) => Math.sqrt(Math.max(0, v) / TOTAL) * 1.7
  return (
    <Plane
      bare
      x={[0, 12]}
      y={[0, 6.2]}
      maxHeight={260}
      label={`Two-state diagram: state 1 holds ${fmt(u[0], 1)} and state 2 holds ${fmt(u[1], 1)}. An arrow labelled p = ${fmt(p, 2)} goes from state 1 to state 2, an arrow labelled q = ${fmt(q, 2)} goes back, and each state loops to itself with 1 − p = ${fmt(1 - p, 2)} and 1 − q = ${fmt(1 - q, 2)}.`}
    >
      <Node at={[3, 3]} radius={r(u[0])} series="lib-c1" label={`state 1: ${fmt(u[0], 1)}`} />
      <Node at={[9, 3]} radius={r(u[1])} series="lib-c2" label={`state 2: ${fmt(u[1], 1)}`} />
      <Arrow from={[4.9, 3.55]} to={[7.1, 3.55]} series="lib-ink" width={1.75} />
      <Arrow from={[7.1, 2.45]} to={[4.9, 2.45]} series="lib-ink" width={1.75} />
      <MarkovLabels p={p} q={q} />
    </Plane>
  )
}

/** Transition labels; in a very narrow plane the loop labels shrink to the bare number (their meaning is the aria-label and the arrows). */
function MarkovLabels({ p, q }: { p: number; q: number }) {
  const narrow = usePlane().width < 360
  return (
    <>
      <PlaneText at={[6, 3.55]} anchor="middle" offset={[0, -8]}>{`p = ${fmt(p, 2)}`}</PlaneText>
      <PlaneText at={[6, 2.45]} anchor="middle" offset={[0, 20]}>{`q = ${fmt(q, 2)}`}</PlaneText>
      <Loop at={[3, 3]} label={narrow ? fmt(1 - p, 2) : `1 − p = ${fmt(1 - p, 2)}`} />
      <Loop at={[9, 3]} label={narrow ? fmt(1 - q, 2) : `1 − q = ${fmt(1 - q, 2)}`} />
    </>
  )
}

function I122() {
  const [p, setP] = useState(I122_DEFAULT.p)
  const [q, setQ] = useState(I122_DEFAULT.q)
  const [s, setS] = useState(I122_DEFAULT.s)
  const [k, setK] = useState(I122_DEFAULT.k)
  const [running, setRunning] = useState(false)
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      setK((x) => {
        if (x >= MARKOV_STEPS) {
          setRunning(false)
          return x
        }
        return x + 1
      })
    }, 250)
    return () => clearInterval(id)
  }, [running])
  const change = (set: (v: number) => void) => (v: number) => {
    set(v)
    setK(0)
    setRunning(false)
  }
  const reset = () => {
    setP(I122_DEFAULT.p)
    setQ(I122_DEFAULT.q)
    setS(I122_DEFAULT.s)
    setK(0)
    setRunning(false)
  }
  const series = useMemo(() => markovSeries(p, q, s, k), [p, q, s, k])
  const st = markovState(p, q, s, k)
  const ratio = markovRatio(p, q, s, k)
  const status = markovStatus(p, q)
  const s1: Vec2[] = series.map((u, i) => [i, u[0]])
  const s2: Vec2[] = series.map((u, i) => [i, u[1]])
  const done = k >= MARKOV_STEPS
  const slider = (label: string, v: number, on: (x: number) => void, hint: string) => (
    <StrictSliderField name={label} message={`${label} must be between 0 and 1`} label={hint} value={v} min={0} max={1} step={0.01} onChange={change(on)} format={(x) => fmt(x, 2)} />
  )
  return (
    <Fig
      id="i12-2"
      number="12.5"
      kind="Interactive"
      title="Markov explorer: a population moving between two states settles to the steady state."
      note="The two curves are the populations of the two states, step by step; the dashed lines are the steady state, the eigenvector for λ = 1 scaled to the total of 1000. The second eigenvalue 1 − p − q sets how fast, and from which side, the curves approach the dashed lines."
    >
      <ControlGrid>
        {slider('p', p, setP, 'p (fraction leaving state 1 per step)')}
        {slider('q', q, setQ, 'q (fraction leaving state 2 per step)')}
        {slider('s', s, setS, 's (starting share in state 1)')}
      </ControlGrid>
      <ButtonRow label="Steps">
        <ActionButton disabled={k <= 0} onClick={() => { setRunning(false); setK((x) => Math.max(0, x - 1)) }}>Back</ActionButton>
        <ActionButton disabled={done} onClick={() => { setRunning(false); setK((x) => Math.min(MARKOV_STEPS, x + 1)) }}>Step</ActionButton>
        <ActionButton disabled={done && !running} pressed={running} onClick={() => setRunning((r) => !r)}>{running ? 'Pause' : 'Run'}</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <WidthBox>
        {(width) => {
          const wide = width >= 640
          return (
            <div className={wide ? 'mt-4 grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] items-center gap-6' : 'mt-4 space-y-4'}>
              <Plane
                equal={false}
                aspect={0.6}
                maxHeight={360}
                x={[-1, 41]}
                y={[-50, 1050]}
                tickStep={[5, 200]}
                axisLabels={['k', 'population']}
                label={`Plot of the two populations for steps 0 to ${k}: at step ${k} state 1 holds ${fmt(st.u[0], 1)} and state 2 holds ${fmt(st.u[1], 1)}${st.steady ? `; the dashed steady-state levels are ${fmt(st.steady[0], 1)} and ${fmt(st.steady[1], 1)}` : ''}.`}
              >
                {st.steady ? (
                  <>
                    <SeriesLine p={[0, st.steady[0]]} d={[1, 0]} series="lib-c4" dashed width={1.5} />
                    <SeriesLine p={[0, st.steady[1]]} d={[1, 0]} series="lib-c4" dashed width={1.5} />
                  </>
                ) : null}
                <PolyLine pts={s1} series="lib-c1" width={1.5} />
                <PolyLine pts={s2} series="lib-c2" width={1.5} />
                {s1.map((pt) => (
                  <Dot key={`a${pt[0]}`} at={pt} r={3} className="fill-[var(--lib-c1)]" />
                ))}
                {s2.map((pt) => (
                  <Dot key={`b${pt[0]}`} at={pt} r={3} className="fill-[var(--lib-c2)]" />
                ))}
                <Ring at={[k, st.u[0]]} series="lib-c3" r={7} />
                <Ring at={[k, st.u[1]]} series="lib-c3" r={7} />
              </Plane>
              <MarkovDiagram p={p} q={q} u={st.u} />
            </div>
          )
        }}
      </WidthBox>
      <LegendList>
        <LegendItem series="lib-c1">state 1</LegendItem>
        <LegendItem series="lib-c2">state 2</LegendItem>
        <LegendItem series="lib-c4">steady state (dashed)</LegendItem>
        <LegendItem series="lib-c3">current step k (rings)</LegendItem>
      </LegendList>
      <Lines mono>
        <p>k = {k}</p>
        <p>u_k = ({fmt(st.u[0], 1)}, {fmt(st.u[1], 1)}), total = {fmt(st.u[0] + st.u[1], 1)}</p>
        <p>λ2 = 1 − p − q = {fmt(st.lambda2)}</p>
        {st.steady ? <p>steady state = ({fmt(st.steady[0], 1)}, {fmt(st.steady[1], 1)})</p> : null}
        <p>distance from steady state (state 1) = {st.dev === null ? '—' : fmt(Math.abs(st.dev), 1)}</p>
        {k >= 1 ? <p>ratio to previous step = {ratio === null ? '—' : fmt(ratio)}</p> : null}
        {status ? <p className="font-sans font-semibold">{status}</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f12-4 ───────────────────────── */

const X_TICKS: [number, string][] = [[0, '0'], [Math.PI / 2, 'π/2'], [Math.PI, 'π'], [(3 * Math.PI) / 2, '3π/2'], [TAU, '2π']]
const Y_TICKS = [-1.5, -1, -0.5, 0, 0.5, 1, 1.5]

function F124() {
  const curves = useMemo(() => SQUARE_WAVE_TERMS.map((t) => ({ ...t, pts: partialSumSamples(t.N) })), [])
  const peak = useMemo(() => overshoot(19), [])
  return (
    <Fig
      id="f12-4"
      number="12.6"
      title="Partial sums of the Fourier series of the square wave."
      note="The black step is the square wave; the coloured curves add 1, 3 and 10 of its sine terms. More terms hug the flat parts more closely and steepen the jumps, but all partial sums cross the jump at its midpoint 0 and overshoot near it by about 0.18."
    >
      <Plane
        bare
        equal={false}
        aspect={0.5}
        maxHeight={380}
        x={[-0.2, 6.5]}
        y={[-1.5, 1.5]}
        label="Square wave equal to 1 on 0 to π and −1 on π to 2π with the Fourier partial sums of 1, 3 and 10 sine terms. The sums approach the wave, pass through 0 at the jumps, and overshoot to about 1.18 next to a jump."
      >
        {Y_TICKS.map((t) => (
          <Segment key={`y${t}`} a={[-0.2, t]} b={[6.5, t]} className={t === 0 ? 'stroke-ink-muted' : 'stroke-line'} width={1} />
        ))}
        {X_TICKS.map(([t]) => (
          <Segment key={`x${t}`} a={[t, -1.5]} b={[t, 1.5]} className="stroke-line" width={1} />
        ))}
        {X_TICKS.map(([t, l]) => (
          <PlaneText key={`xl${t}`} at={[t, -1.5]} anchor="middle" offset={[0, -6]} className="fill-ink-muted text-[11px]">{l}</PlaneText>
        ))}
        {Y_TICKS.filter((t) => t !== 0 && Math.abs(t) < 1.5).map((t) => (
          <PlaneText key={`yl${t}`} at={[-0.2, t]} anchor="start" offset={[4, -4]} className="fill-ink-muted text-[11px]">{fmt(t, 1)}</PlaneText>
        ))}
        {[0, Math.PI, TAU].map((x, i) => (
          <Segment key={`j${i}`} a={[x, -1]} b={[x, 1]} dashed className="stroke-ink-muted" width={1.25} />
        ))}
        {curves.map((c) => (
          <PolyLine key={c.N} pts={c.pts} series={c.series} width={c.N === 19 ? 2 : 2} />
        ))}
        <Segment a={[0, 1]} b={[Math.PI, 1]} className="stroke-ink" width={2.5} />
        <Segment a={[Math.PI, -1]} b={[TAU, -1]} className="stroke-ink" width={2.5} />
        <Arrow from={[1.2, 1.4]} to={[peak.x + 0.03, peak.value + 0.01]} series="lib-ink" width={1.5} />
        <PlaneText at={[1.2, 1.4]} anchor="start" offset={[6, 4]} className="fill-ink text-[12px]">overshoot ≈ {fmt(peak.value, 2)}</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-ink">f, the square wave</LegendItem>
        {curves.map((c) => (
          <LegendItem key={c.N} series={c.series}>
            {c.label} (S_{c.N})
          </LegendItem>
        ))}
      </LegendList>
      <p className="mt-2 text-xs text-ink-muted">
        S₁(π/2) ≈ {fmt(squareWavePartialSum(1, Math.PI / 2), 4)}, S₅(π/2) ≈ {fmt(squareWavePartialSum(5, Math.PI / 2), 4)}, S₁₉(π/2) ≈ {fmt(squareWavePartialSum(19, Math.PI / 2), 4)}; the maximum of S₁₉ on (0, π) is ≈ {fmt(peak.value, 4)} at x ≈ {fmt(peak.x, 4)} (= π/20).
      </p>
    </Fig>
  )
}

export function Ch12Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f12-1':
      return <F121 />
    case 'f12-2':
      return <F122 />
    case 'f12-3':
      return <F123 />
    case 'i12-1':
      return <I121 />
    case 'i12-2':
      return <I122 />
    case 'f12-4':
      return <F124 />
    default:
      return null
  }
}
