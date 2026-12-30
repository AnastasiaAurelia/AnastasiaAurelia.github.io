import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, useContainerWidth } from '@/components/long-form/chart-kit'
import { LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { ChartPlot, HaloText, seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { Badge, Fig, Lines, Panel, PanelGrid } from './shared'
import { ClipBox, HRule, Trace, VRule, sample } from './chart'
import { ChartMarker } from './bars'
import { SBar } from './draw'
import { LineKey } from './labels'
import {
  EPS_DECAY,
  F193_NET,
  F193_X,
  F193_Y,
  F194,
  HALF_LIFE,
  I191_DEFAULT,
  PEOPLE,
  QUAD_MIN,
  analyzeGd,
  bigText,
  epsilonAt,
  fitDegree,
  fitTable,
  gdIterates,
  mseText,
  netPass,
  netStep,
  nimTable,
  polyAt,
  quad,
  type FitResult,
  type Person,
} from './math-ch19'

const range = (a: number, b: number) => `Allowed range: ${a} to ${b}`
const p4 = (v: number) => fmt(v, 4)

/* ───────────── shared pieces ───────────── */

const AGE_X: [number, number] = [20, 60]
const SAL_Y: [number, number] = [110, 180]

/** A hollow square marker for <ChartPlot> children. */
function HollowSquare({ c, at, series, size = 5, title }: { c: ChartCtx; at: [number, number]; series: ChartColour; size?: number; title?: string }) {
  return (
    <rect x={c.sx(at[0]) - size} y={c.sy(at[1]) - size} width={2 * size} height={2 * size} style={{ stroke: seriesColour(series), fill: 'var(--color-paper)' }} strokeWidth={2}>
      {title ? <title>{title}</title> : null}
    </rect>
  )
}

/** The ten people: training filled circles (c1), validation hollow circles (c2), test hollow squares (c3). */
function People({ c, people, showTest = true }: { c: ChartCtx; people: Person[]; showTest?: boolean }) {
  return (
    <g>
      {people.map((p) => {
        const title = `age ${p.age}, salary ${p.salary} thousand dollars (${p.split === 'train' ? 'training' : p.split === 'val' ? 'validation' : 'test'})`
        if (p.split === 'train') return <ChartMarker key={p.age} c={c} at={[p.age, p.salary]} series="lib-c1" size={5} title={title} />
        if (p.split === 'val') return <ChartMarker key={p.age} c={c} at={[p.age, p.salary]} shape="ring" series="lib-c2" size={5} title={title} />
        return showTest ? <HollowSquare key={p.age} c={c} at={[p.age, p.salary]} series="lib-c3" size={5} title={title} /> : null
      })}
    </g>
  )
}

/** Small arrows on the plot edge where a curve leaves the visible range (never plots off-scale values). */
function OffMarks({ c, pts, lo, hi }: { c: ChartCtx; pts: [number, number][]; lo: number; hi: number }) {
  const marks: { x: number; up: boolean }[] = []
  let state = 0
  for (const [x, y] of pts) {
    const s = !Number.isFinite(y) ? 0 : y > hi ? 1 : y < lo ? -1 : 0
    if (s !== 0 && s !== state) marks.push({ x, up: s > 0 })
    state = s
  }
  return (
    <g>
      {marks.map((m, i) => {
        const px = c.sx(m.x)
        const y = m.up ? c.box.t + 1 : c.box.b - 1
        const d = m.up ? -1 : 1
        return (
          <polygon key={i} points={`${px},${y} ${px - 5},${y - d * 9} ${px + 5},${y - d * 9}`} style={{ fill: seriesColour('lib-c4'), stroke: 'var(--color-paper)' }} strokeWidth={1}>
            <title>{m.up ? 'curve continues above the plot' : 'curve continues below the plot'}</title>
          </polygon>
        )
      })}
    </g>
  )
}

function curvePoints(coeffs: number[]): [number, number][] {
  return sample((a) => polyAt(coeffs, a), AGE_X[0], AGE_X[1], 240)
}

function PointKey() {
  return (
    <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
      <li className="flex items-baseline gap-2">
        <svg width="16" height="16" viewBox="-8 -8 16 16" aria-hidden="true" className="inline-block shrink-0 self-center">
          <circle r={5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} />
        </svg>
        <span>training person (used for fitting)</span>
      </li>
      <li className="flex items-baseline gap-2">
        <svg width="16" height="16" viewBox="-8 -8 16 16" aria-hidden="true" className="inline-block shrink-0 self-center">
          <circle r={5} style={{ stroke: 'var(--lib-c2)', fill: 'var(--color-paper)' }} strokeWidth={2} />
        </svg>
        <span>validation person (held out, used to choose the degree)</span>
      </li>
      <li className="flex items-baseline gap-2">
        <svg width="16" height="16" viewBox="-8 -8 16 16" aria-hidden="true" className="inline-block shrink-0 self-center">
          <rect x={-5} y={-5} width={10} height={10} style={{ stroke: 'var(--lib-c3)', fill: 'var(--color-paper)' }} strokeWidth={2} />
        </svg>
        <span>test person (held out, reported once at the end)</span>
      </li>
      <LegendItem series="lib-c4">fitted polynomial</LegendItem>
    </ul>
  )
}

/** log10 axis helpers for MSE plots: floor 0.1, top 300. */
const LOG_LO = -1
const LOG_HI = Math.log10(300)
const logMse = (v: number): number => (v <= 0.1 ? LOG_LO : Math.log10(v))
const LOG_TICKS = [-1, 0, 1, 2]
const logTickText = (v: number): string => (v === -1 ? '0.1' : String(10 ** v))

/* ───────────── f19-1 ───────────── */

const F191_PANELS = [
  { degree: 1, name: 'Underfitting' },
  { degree: 2, name: 'Good fit' },
  { degree: 5, name: 'Overfitting' },
] as const

function F191Fig() {
  const fits = useMemo(() => F191_PANELS.map((p) => fitDegree(p.degree)), [])
  const curves = useMemo(() => fits.map((f) => curvePoints(f.coeffs)), [fits])
  return (
    <Fig
      id="f19-1"
      number="19.1"
      evidence="SYNTHESIS"
      title="The same ten people fitted by a line, a quadratic and a degree-5 polynomial."
      note="Dots are people (age on the horizontal axis, salary in thousand dollars on the vertical axis). The curve is fitted on the filled dots only; hollow markers were never used for fitting. Only the held-out points reveal which curve generalises."
    >
      <PanelGrid cols={3}>
        {F191_PANELS.map((p, i) => {
          const f = fits[i]
          return (
            <Panel key={p.degree} title={`${p.name} (degree ${p.degree})`} footer={<span>Train / Val / Test MSE: {mseText(f.train)} / {mseText(f.val)} / {mseText(f.test)}</span>}>
              <ChartPlot
                x={AGE_X}
                y={SAL_Y}
                xTicks={[20, 30, 40, 50, 60]}
                yTicks={[110, 130, 150, 170]}
                xLabel="age"
                yLabel="salary (k$)"
                height={(w) => Math.min(300, Math.max(220, w * 0.85))}
                label={`${p.name}: a degree ${p.degree} polynomial fitted to the six training people, with the validation and test people shown as hollow markers. Train, validation and test MSE ${mseText(f.train)}, ${mseText(f.val)}, ${mseText(f.test)}.${p.degree === 5 ? ' The curve passes through every training point and swings far outside the plotted range between them.' : ''}`}
              >
                {(c: ChartCtx) => (
                  <g>
                    <ClipBox c={c}>
                      <Trace pts={curves[i]} c={c} series="lib-c4" width={2.25} />
                    </ClipBox>
                    <OffMarks c={c} pts={curves[i]} lo={SAL_Y[0]} hi={SAL_Y[1]} />
                    <People c={c} people={PEOPLE} />
                  </g>
                )}
              </ChartPlot>
            </Panel>
          )
        })}
      </PanelGrid>
      <PointKey />
      <p className="mt-2 text-sm leading-snug text-ink-muted">Small triangles on the frame mark where a curve leaves the plotted range (110 to 180).</p>
    </Fig>
  )
}

/* ───────────── f19-2 ───────────── */

function F192Fig() {
  const table = useMemo(() => fitTable(), [])
  const series = (key: 'train' | 'val' | 'test'): [number, number][] => table.map((r) => [r.degree, logMse(r[key])])
  return (
    <Fig
      id="f19-2"
      number="19.3"
      evidence="SYNTHESIS"
      title="Training error keeps falling with complexity; validation error turns upward."
      note="Each point is the MSE of the best-fitting polynomial of that degree, fitted on the six training people. The same shape appears if the horizontal axis is instead training epochs of a neural network."
    >
      <ChartPlot
        x={[-0.25, 5.4]}
        y={[LOG_LO, LOG_HI]}
        xTicks={[0, 1, 2, 3, 4, 5]}
        xFormat={(v) => String(v)}
        yTicks={LOG_TICKS}
        yFormat={logTickText}
        xLabel="polynomial degree"
        yLabel="MSE (log scale)"
        height={(w) => Math.min(400, Math.max(290, w * 0.68))}
        label={`MSE against polynomial degree 0 to 5 on a log scale from 0.1 to 300. Training: ${table.map((r) => mseText(r.train)).join(', ')}. Validation: ${table.map((r) => mseText(r.val)).join(', ')}. Test: ${table.map((r) => mseText(r.test)).join(', ')}. The validation error is lowest at degree 2. The training error at degree 5 is exactly 0 and is drawn on the axis floor.`}
      >
        {(c: ChartCtx) => (
          <g>
            <VRule c={c} x={2} series="lib-ink" />
            <Trace pts={series('train')} c={c} series="lib-c1" width={2.25} />
            <Trace pts={series('val')} c={c} series="lib-c2" width={2.25} />
            <Trace pts={series('test')} c={c} series="lib-c3" width={2.25} />
            {table.map((r) => (
              <g key={r.degree}>
                <ChartMarker c={c} at={[r.degree, logMse(r.train)]} shape="circle" series="lib-c1" size={5} title={`degree ${r.degree}: training MSE ${mseText(r.train)}`} />
                <ChartMarker c={c} at={[r.degree, logMse(r.val)]} shape="ring" series="lib-c2" size={5} title={`degree ${r.degree}: validation MSE ${mseText(r.val)}`} />
                <HollowSquare c={c} at={[r.degree, logMse(r.test)]} series="lib-c3" size={4.5} title={`degree ${r.degree}: test MSE ${mseText(r.test)}`} />
              </g>
            ))}
            <HaloText x={c.sx(2) + 7} y={c.box.t + 14} size={11.5}>lowest validation MSE</HaloText>
            <HaloText x={c.sx(5) + 6} y={c.sy(LOG_LO) - 8} size={11} series="lib-c1" anchor="end">0 (exact interpolation)</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <li className="flex items-baseline gap-2">
          <span className="inline-block h-0 w-4 shrink-0 self-center border-t-2" style={{ borderColor: 'var(--lib-c1)' }} />
          <span>training MSE (filled circles)</span>
        </li>
        <li className="flex items-baseline gap-2">
          <span className="inline-block h-0 w-4 shrink-0 self-center border-t-2" style={{ borderColor: 'var(--lib-c2)' }} />
          <span>validation MSE (hollow circles)</span>
        </li>
        <li className="flex items-baseline gap-2">
          <span className="inline-block h-0 w-4 shrink-0 self-center border-t-2" style={{ borderColor: 'var(--lib-c3)' }} />
          <span>test MSE (hollow squares)</span>
        </li>
        <li>Dashed vertical line: degree 2, the lowest validation MSE ({mseText(table[2].val)}).</li>
        <li>At degree 5: training MSE = 0: six points, six coefficients. It is drawn on the axis floor (0.1) because a log axis has no zero.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── f19-3 ───────────── */

function F193Fig() {
  const pass = useMemo(() => netPass(F193_NET, F193_X, F193_Y), [])
  const after = useMemo(() => netPass(netStep(F193_NET, pass, 0.5), F193_X, F193_Y), [pass])
  return (
    <Fig
      id="f19-3"
      number="19.6"
      evidence="FORMAL MODEL"
      title="A two-neuron network: forward values and backward gradients."
      note="Left to right (c1/c2) shows the forward pass; the gradient labels (c3) come from the backward pass starting at dL/dŷ = −1.3099. The sigmoid derivative h(1 − h) is the only extra factor at each hidden neuron."
    >
      <NetDiagram pass={pass} />
      <div className="mt-3" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label="Hidden z = Wx + b" value={`${p4(pass.z[0])}, ${p4(pass.z[1])}`} sub="z₁ = 0.5·1 − 0.25·2 + 0.1; z₂ = −0.4·1 + 0.3·2" />
          <Stat label="Hidden h = σ(z)" value={`${p4(pass.h[0])}, ${p4(pass.h[1])}`} />
          <Stat label="Output ŷ and loss L = (ŷ − 1)²" value={`${p4(pass.yhat)}, ${p4(pass.loss)}`} />
          <Stat label="∂L/∂v = (h₁, h₂)·∂L/∂ŷ" value={`${p4(pass.dv[0])}, ${p4(pass.dv[1])}`} />
          <Stat label="∂L/∂c = ∂L/∂ŷ" value={p4(pass.dc)} />
          <Stat label="∂L/∂z" value={`${p4(pass.dz[0])}, ${p4(pass.dz[1])}`} />
          <Stat label="∂L/∂W (row 1; row 2)" value={`${p4(pass.dW[0][0])}, ${p4(pass.dW[0][1])}; ${p4(pass.dW[1][0])}, ${p4(pass.dW[1][1])}`} />
          <Stat label="Loss after one step, rate 0.5" value={p4(after.loss)} sub={`from ${p4(pass.loss)}`} />
        </StatGrid>
      </div>
    </Fig>
  )
}

function NetDiagram({ pass }: { pass: ReturnType<typeof netPass> }) {
  return (
    <WidthSvg>
      {(w) => {
        const H = 360
        const xIn = 30
        const xHid = Math.round(w * 0.5)
        const xOut = w - 34
        const yIn = [105, 265]
        const yHid = [80, 290]
        const yOut = 185
        const r = 17
        const W = F193_NET.W
        // compact labelling in a narrow column: weights and h/ŷ stay on the diagram, the gradients and z values are in the results grid below
        const narrow = w < 340
        const edgeLabel = (x1: number, y1: number, x2: number, y2: number, t: number, top: string, bottom: string, key: string) => {
          const lx = x1 + (x2 - x1) * t
          const ly = y1 + (y2 - y1) * t
          return (
            <g key={key}>
              <HaloText x={lx} y={ly - 5} anchor="middle" series="lib-c1" size={11} bold>{top}</HaloText>
              {narrow ? null : <HaloText x={lx} y={ly + 11} anchor="middle" series="lib-c3" size={11}>{bottom}</HaloText>}
            </g>
          )
        }
        const line = (x1: number, y1: number, x2: number, y2: number, key: string) => <line key={key} x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={1.5} opacity={0.55} />
        const node = (x: number, y: number, name: string, key: string) => (
          <g key={key}>
            <circle cx={x} cy={y} r={r} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink-muted)' }} strokeWidth={1.75} />
            <text x={x} y={y + 4} textAnchor="middle" fontSize={12} className="fill-ink">{name}</text>
          </g>
        )
        return (
          <>
          <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} role="img" aria-label={`Network with inputs x₁ = 1 and x₂ = 2, two sigmoid hidden neurons with z = ${p4(pass.z[0])} and ${p4(pass.z[1])} and h = ${p4(pass.h[0])} and ${p4(pass.h[1])}, and a linear output ŷ = ${p4(pass.yhat)} against the target 1, loss ${p4(pass.loss)}. Weights are on the edges; below each edge is its back-propagated gradient: ∂L/∂W = ${pass.dW.map((row) => `[${row.map(p4).join(', ')}]`).join(', ')}, ∂L/∂v = ${pass.dv.map(p4).join(', ')}.`} className="block max-w-full select-none">
            {[0, 1].flatMap((i) => [0, 1].map((j) => line(xIn, yIn[j], xHid, yHid[i], `e${i}${j}`)))}
            {[0, 1].map((i) => line(xHid, yHid[i], xOut, yOut, `o${i}`))}
            {/* input → hidden edges: weight above, gradient below; crossing edges are labelled near their source */}
            {edgeLabel(xIn, yIn[0], xHid, yHid[0], 0.5, fmt(W[0][0], 2), fmt(pass.dW[0][0], 4), 'l00')}
            {edgeLabel(xIn, yIn[1], xHid, yHid[1], 0.5, fmt(W[1][1], 2), fmt(pass.dW[1][1], 4), 'l11')}
            {edgeLabel(xIn, yIn[0], xHid, yHid[1], 0.3, fmt(W[1][0], 2), fmt(pass.dW[1][0], 4), 'l10')}
            {edgeLabel(xIn, yIn[1], xHid, yHid[0], 0.3, fmt(W[0][1], 2), fmt(pass.dW[0][1], 4), 'l01')}
            {edgeLabel(xHid, yHid[0], xOut, yOut, 0.5, fmt(F193_NET.v[0], 2), fmt(pass.dv[0], 4), 'v0')}
            {edgeLabel(xHid, yHid[1], xOut, yOut, 0.5, fmt(F193_NET.v[1], 2), fmt(pass.dv[1], 4), 'v1')}
            {node(xIn, yIn[0], 'x₁', 'x1')}
            {node(xIn, yIn[1], 'x₂', 'x2')}
            {node(xHid, yHid[0], 'h₁', 'h1')}
            {node(xHid, yHid[1], 'h₂', 'h2')}
            {node(xOut, yOut, 'ŷ', 'y')}
            <HaloText x={xIn} y={yIn[0] - r - 6} anchor="middle" series="lib-c2" size={11}>= 1</HaloText>
            <HaloText x={xIn} y={yIn[1] + r + 15} anchor="middle" series="lib-c2" size={11}>= 2</HaloText>
            {[0, 1].map((i) => (
              <g key={i}>
                {narrow ? null : <HaloText x={xHid} y={yHid[i] - r - 22} anchor="middle" series="lib-c2" size={11}>{`z = ${p4(pass.z[i])}`}</HaloText>}
                <HaloText x={xHid} y={yHid[i] - r - 8} anchor="middle" series="lib-c2" size={11} bold>{`h = ${p4(pass.h[i])}`}</HaloText>
                {narrow ? null : <HaloText x={xHid} y={yHid[i] + r + 16} anchor="middle" series="lib-c3" size={11}>{`∂L/∂z = ${p4(pass.dz[i])}`}</HaloText>}
              </g>
            ))}
            <HaloText x={xOut + r} y={yOut - r - (narrow ? 6 : 38)} anchor="end" series="lib-c2" size={11} bold>{`ŷ = ${p4(pass.yhat)}`}</HaloText>
            {narrow ? null : <HaloText x={xOut + r} y={yOut - r - 22} anchor="end" size={11}>{`target y = ${F193_Y}`}</HaloText>}
            {narrow ? null : <HaloText x={xOut + r} y={yOut - r - 6} anchor="end" size={11}>{`loss L = ${p4(pass.loss)}`}</HaloText>}
            {narrow ? null : <HaloText x={xOut + r} y={yOut + r + 16} anchor="end" series="lib-c3" size={11}>{`∂L/∂ŷ = ${p4(pass.dYhat)}`}</HaloText>}
          </svg>
          {narrow ? (
            <ul className="mt-2 space-y-1 text-sm leading-snug text-ink-muted">
              <li>Target y = {F193_Y}, loss L = {p4(pass.loss)}, ∂L/∂ŷ = {p4(pass.dYhat)}</li>
              {[0, 1].map((i) => (
                <li key={i}>
                  Neuron h{i ? '₂' : '₁'}: z = {p4(pass.z[i])}, ∂L/∂z = {p4(pass.dz[i])}
                </li>
              ))}
              <li>
                Edge gradients ∂L/∂(weight): x₁→h₁ {fmt(pass.dW[0][0], 4)}, x₂→h₁ {fmt(pass.dW[0][1], 4)}, x₁→h₂ {fmt(pass.dW[1][0], 4)}, x₂→h₂ {fmt(pass.dW[1][1], 4)}, h₁→ŷ {fmt(pass.dv[0], 4)}, h₂→ŷ {fmt(pass.dv[1], 4)}
              </li>
            </ul>
          ) : null}
          </>
        )
      }}
    </WidthSvg>
  )
}

/** Measures its container and gives the render prop the pixel width (min 150: below ~340 the diagram switches to its compact labelling, so text never scales below 11 px). */
function WidthSvg({ children }: { children: (w: number) => ReactNode }) {
  const [ref, width] = useContainerWidth(560)
  return (
    <div ref={ref} className="lib-viz w-full min-w-0">
      {children(Math.max(150, Math.floor(width)))}
    </div>
  )
}

/* ───────────── f19-4 ───────────── */

function F194Fig() {
  const xs = useMemo(() => gdIterates(F194.x0, F194.eta, F194.steps), [])
  const curve = useMemo(() => sample(quad, 0, 9, 240), [])
  const labels = ['start x=1', 'after first step x=2.2', 'after second step x=2.92', 'x=3.352']
  return (
    <Fig
      id="f19-4"
      number="19.4"
      evidence="FORMAL MODEL"
      title="Gradient descent stepping down the valley y = x² − 8x + 20."
      note="Each step is 0.2 times the slope 2x − 8 at the current point, so it is 0.6 times as long as the previous step. The minimum is at x = 4."
    >
      <ChartPlot
        x={[0, 9]}
        y={[0, 25]}
        xTicks={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9]}
        xFormat={(v) => String(v)}
        yTicks={[0, 5, 10, 15, 20, 25]}
        xLabel="x"
        yLabel="y = x² − 8x + 20"
        height={(w) => Math.min(420, Math.max(300, w * 0.72))}
        label={`The parabola y = x² − 8x + 20 with its minimum at (4, 4). Gradient descent with learning rate 0.2 from x = 1 visits x = ${xs.map((v) => fmt(v, 3)).join(', ')} with y = ${xs.map((v) => fmt(quad(v), 4)).join(', ')}; the horizontal step lengths on the x-axis are 1.2, 0.72 and 0.432.`}
      >
        {(c: ChartCtx) => (
          <g>
            <VRule c={c} x={4} series="lib-c3" />
            <HaloText x={c.sx(4) + 6} y={c.box.t + 14} series="lib-c3" size={11.5}>minimum x = 4</HaloText>
            <Trace pts={curve} c={c} series="lib-c1" width={2.5} />
            {xs.slice(0, -1).map((x, k) => {
              const x2 = xs[k + 1]
              const ya = c.sy(0.9)
              const a = c.sx(x)
              const b = c.sx(x2)
              return (
                <g key={k}>
                  <line x1={a} x2={b - 6} y1={ya} y2={ya} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2} />
                  <polygon points={`${b},${ya} ${b - 8},${ya - 4} ${b - 8},${ya + 4}`} style={{ fill: 'var(--lib-c2)' }} />
                  <line x1={a} x2={a} y1={ya} y2={c.sy(quad(x))} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={1} strokeDasharray="2 3" opacity={0.6} />
                  <HaloText x={(a + b) / 2} y={c.sy(1.75)} anchor="middle" size={11} series="lib-c2">{fmt(Math.abs(x2 - x), 3)}</HaloText>
                </g>
              )
            })}
            {xs.map((x, k) => (
              <ChartMarker key={k} c={c} at={[x, quad(x)]} series="lib-c2" size={5.5} title={`x = ${fmt(x, 3)}, y = ${fmt(quad(x), 4)}`} />
            ))}
            <HaloText x={c.sx(xs[0]) + 10} y={c.sy(quad(xs[0])) + 4} series="lib-c2" size={11.5}>{labels[0]}</HaloText>
            <HaloText x={c.sx(xs[1]) + 10} y={c.sy(quad(xs[1])) + 4} series="lib-c2" size={11.5}>{labels[1]}</HaloText>
            {[2, 3].map((k) => (
              <g key={k}>
                <line x1={c.sx(xs[k])} x2={c.sx(xs[k])} y1={c.sy(quad(xs[k])) + 7} y2={c.sy(3.5) - 12} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={1} opacity={0.7} />
                <HaloText x={c.sx(xs[k]) + (k === 2 ? -3 : 3)} y={c.sy(3.5)} anchor={k === 2 ? 'end' : 'start'} series="lib-c2" size={11.5}>{labels[k]}</HaloText>
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">y = x² − 8x + 20</LegendItem>
        <LegendItem series="lib-c2">iterates (y = {xs.map((v) => fmt(quad(v), 4)).join(', ')}) and the horizontal steps 1.2, 0.72, 0.432 on the x-axis</LegendItem>
        <LineKey series="lib-c3" style="dashed">minimum at x = 4 (y = 4)</LineKey>
      </ul>
    </Fig>
  )
}

/* ───────────── f19-5 ───────────── */

function F195Fig() {
  const eps = useMemo(() => sample((n) => epsilonAt(n), 0, 10000, 200), [])
  const table = useMemo(() => nimTable(), [])
  const marks: [number, number][] = [[1000, epsilonAt(1000)], [5000, epsilonAt(5000)], [10000, epsilonAt(10000)]]
  const SERIES_A: ChartColour[] = ['lib-c1', 'lib-c2', 'lib-c4']
  return (
    <Fig
      id="f19-5"
      number="19.7"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Exploration probability decay and the exact Q values of Nim."
      note="Left: probability of a random move after n trials with decay factor 0.9995. Right: expected reward of each action against a random opponent when n matches remain; the bar to look for at n = 5 is that no action beats 1/3, because 5 = 4·1 + 1."
    >
      <PanelGrid cols={2}>
        <Panel title="Exploration probability εₙ = 0.9995ⁿ">
          <ChartPlot
            x={[0, 10000]}
            y={[0, 1]}
            xTicks={(w) => (w < 380 ? [0, 5000, 10000] : [0, 2000, 4000, 6000, 8000, 10000])}
            xFormat={(v) => (v === 0 ? '0' : `${v / 1000}k`)}
            yTicks={[0, 0.25, 0.5, 0.75, 1]}
            xLabel="trials n"
            yLabel="εₙ"
            height={(w) => Math.min(340, Math.max(250, w * 0.72))}
            label={`Exploration probability 0.9995 to the power n against trials n from 0 to 10000. It is 0.6065 at 1000, 0.0820 at 5000 and 0.0067 at 10000, and crosses one half at the half-life n = ${Math.round(HALF_LIFE)}.`}
          >
            {(c: ChartCtx) => (
              <g>
                <VRule c={c} x={HALF_LIFE} y1={0.5} series="lib-c3" />
                <HRule c={c} y={0.5} x1={HALF_LIFE} series="lib-c3" />
                <Trace pts={eps} c={c} series="lib-c1" width={2.5} />
                {marks.map(([n, e]) => (
                  <ChartMarker key={n} c={c} at={[n, e]} series="lib-c1" size={5} title={`n = ${n}: ε = ${fmt(e, 4)}`} />
                ))}
                <ChartMarker c={c} at={[HALF_LIFE, 0.5]} shape="ring" series="lib-c3" size={5} title="half-life" />
                <HaloText x={c.sx(HALF_LIFE) + 9} y={c.sy(0.5) - 8} series="lib-c3" size={11}>{`half-life n = ${Math.round(HALF_LIFE)}`}</HaloText>
                <HaloText x={c.sx(1000) + 9} y={c.sy(marks[0][1]) - 8} size={11}>{`0.6065`}</HaloText>
                <HaloText x={c.sx(5000) + 8} y={c.sy(marks[1][1]) - 8} size={11}>{`0.0820`}</HaloText>
                <HaloText x={c.sx(10000) - 6} y={c.sy(marks[2][1]) - 10} size={11} anchor="end">{`0.0067`}</HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Exact Q(n, a): n matches left, take a">
          <ChartPlot
            x={[0.4, 8.6]}
            y={[-1, 1]}
            xTicks={[1, 2, 3, 4, 5, 6, 7, 8]}
            xFormat={(v) => String(v)}
            yTicks={[-1, -0.5, 0, 0.5, 1]}
            xLabel="matches left n"
            yLabel="Q(n, a)"
            height={(w) => Math.min(340, Math.max(250, w * 0.72))}
            label={`Grouped bars of the exact expected reward Q(n, a) for n = 1 to 8 matches left and actions a = 1, 2, 3 (take that many); illegal actions have no bar. ${table.map((row, i) => `n = ${i + 1}: ${row.map((v, j) => (v === null ? null : `a = ${j + 1}: ${fmt(v, 3)}`)).filter(Boolean).join(', ')}`).join('; ')}.`}
          >
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                {table.map((row, i) =>
                  row.map((v, j) => (v === null ? null : <SBar key={`${i}-${j}`} c={c} x={i + 1 + (j - 1) * 0.27} w={0.25} to={v} series={SERIES_A[j]} opacity={0.9} title={`n = ${i + 1}, a = ${j + 1}: Q = ${fmt(v, 4)}`} minH={2} />)),
                )}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LineKey series="lib-c3" style="dashed">half-life: ε = 0.5 at n = {Math.round(HALF_LIFE)} (0.9995 ⁿ = ½)</LineKey>
        <LegendItem series="lib-c1">a = 1 (take one match)</LegendItem>
        <LegendItem series="lib-c2">a = 2</LegendItem>
        <LegendItem series="lib-c4">a = 3</LegendItem>
        <li>Illegal actions (taking more matches than remain) have no bar. Decay factor {EPS_DECAY}.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── i19-1 ───────────── */

function I191Fig() {
  const [eta, setEta] = useState<number>(I191_DEFAULT.eta)
  const [x0, setX0] = useState<number>(I191_DEFAULT.x0)
  const [steps, setSteps] = useState<number>(I191_DEFAULT.steps)
  const res = useMemo(() => analyzeGd(eta, x0, steps), [eta, x0, steps])
  const parabola = useMemo(() => sample(quad, -2, 10, 240), [])
  const X: [number, number] = [-2, 10]
  const Y: [number, number] = [0, 60]
  const inside = (x: number, y: number) => x >= X[0] && x <= X[1] && y >= Y[0] && y <= Y[1]
  const logY: [number, number] = useMemo(() => {
    const finite = res.errors.filter((e) => e > 0 && Number.isFinite(e)).map((e) => Math.log10(e))
    const top = finite.length ? Math.min(6, Math.max(1, Math.ceil(Math.max(...finite)))) : 1
    return [-6, top]
  }, [res.errors])
  const errPts = res.errors.map((e, k): [number, number] => [k, e <= 1e-6 ? -6 : Math.min(logY[1], Math.log10(e))])
  const regimeText: Record<string, string> = {
    'at-minimum': 'already at the minimum',
    'one-step': 'lands on the minimum in one step',
    smooth: 'converges smoothly (0 < η < ½)',
    oscillating: 'converges while oscillating around the minimum (½ < η < 1)',
    stuck: 'oscillates forever, no convergence',
    diverging: `diverges: error grows by factor |r| = ${fmt(Math.abs(res.r), 3)} per step`,
  }
  const reset = () => {
    setEta(I191_DEFAULT.eta)
    setX0(I191_DEFAULT.x0)
    setSteps(I191_DEFAULT.steps)
  }
  const offIdx = res.iterates.map((x, k) => ({ x, y: quad(x), k })).filter((p) => !inside(p.x, p.y))
  return (
    <Fig
      id="i19-1"
      number="19.5"
      kind="Interactive"
      evidence="FORMAL MODEL"
      title="Gradient descent on a one-dimensional quadratic: choose the learning rate."
      note="Each step moves x by η times the slope. The error is multiplied by 1 − 2η every step, so what matters is how far η is from ½ and whether |1 − 2η| is below 1."
    >
      <PanelGrid cols={2}>
        <Panel title="Loss L(x) = x² − 8x + 20 and the iterates">
          <ChartPlot
            x={X}
            y={Y}
            xTicks={[-2, 0, 2, 4, 6, 8, 10]}
            xFormat={(v) => String(v)}
            yTicks={[0, 10, 20, 30, 40, 50, 60]}
            xLabel="x"
            yLabel="L(x)"
            height={(w) => Math.min(380, Math.max(260, w * 0.78))}
            label={`The parabola L(x) = x² − 8x + 20 with its minimum at (4, 4) and ${steps + 1} gradient-descent iterates for learning rate ${fmt(eta, 2)} from x₀ = ${fmt(x0, 1)}. Current x_${steps} = ${bigText(res.xk)}, L = ${bigText(res.Lk)}. ${offIdx.length > 0 ? `${offIdx.length} iterate${offIdx.length === 1 ? ' is' : 's are'} off the plot and marked by arrows at its edge.` : ''}`}
          >
            {(c: ChartCtx) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={parabola} c={c} series="lib-c1" width={2.5} />
                  {res.iterates.slice(0, -1).map((x, k) => {
                    const x2 = res.iterates[k + 1]
                    const a: [number, number] = [c.sx(x), c.sy(quad(x))]
                    const b: [number, number] = [c.sx(x2), c.sy(quad(x2))]
                    if (![...a, ...b].every(Number.isFinite) || Math.hypot(b[0] - a[0], b[1] - a[1]) < 1) return null
                    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
                    const ux = (b[0] - a[0]) / L
                    const uy = (b[1] - a[1]) / L
                    const mx = a[0] + (b[0] - a[0]) * 0.55
                    const my = a[1] + (b[1] - a[1]) * 0.55
                    return (
                      <g key={k}>
                        <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={1.5} opacity={0.8} />
                        <polygon points={`${mx + ux * 6},${my + uy * 6} ${mx - ux * 4 - uy * 4},${my - uy * 4 + ux * 4} ${mx - ux * 4 + uy * 4},${my - uy * 4 - ux * 4}`} style={{ fill: 'var(--lib-c2)' }} />
                      </g>
                    )
                  })}
                </ClipBox>
                <ChartMarker c={c} at={[QUAD_MIN.x, QUAD_MIN.y]} shape="diamond" series="lib-c3" size={5} title="minimum (4, 4)" />
                {res.iterates.map((x, k) => (inside(x, quad(x)) ? <ChartMarker key={k} c={c} at={[x, quad(x)]} series="lib-c2" size={k === steps ? 6 : 4} title={`x_${k} = ${fmt(x, 4)}, L = ${fmt(quad(x), 4)}`} /> : null))}
                {offIdx.slice(0, 3).map((p) => {
                  const px = c.sx(Math.min(X[1], Math.max(X[0], p.x)))
                  const up = p.y > Y[1]
                  const py = up ? c.box.t + 10 : c.sy(Math.min(Y[1], Math.max(Y[0], p.y)))
                  return <polygon key={p.k} points={up ? `${px},${py - 8} ${px - 6},${py + 3} ${px + 6},${py + 3}` : `${px},${py} ${px + (p.x > X[1] ? -9 : 9)},${py - 5} ${px + (p.x > X[1] ? -9 : 9)},${py + 5}`} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1}><title>{`x_${p.k} is off the plot`}</title></polygon>
                })}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Error |xₖ − 4| against k (log scale)">
          <ChartPlot
            x={[0, 30]}
            y={logY}
            xTicks={[0, 5, 10, 15, 20, 25, 30]}
            xFormat={(v) => String(v)}
            yTicks={Array.from({ length: Math.floor((logY[1] - logY[0]) / 2) + 1 }, (_, i) => logY[0] + 2 * i)}
            yFormat={(v) => (v === -6 ? '≤1e−6' : `1e${v < 0 ? '−' : ''}${Math.abs(v)}`)}
            xLabel="step k"
            yLabel="|xₖ − 4|"
            height={(w) => Math.min(380, Math.max(260, w * 0.78))}
            label={`Error |x_k − 4| for k = 0 to 30 on a log scale for the factor r = ${fmt(res.r, 3)}. The current step k = ${steps} is circled. Values below 1e−6 sit on the axis floor and values above 1e${logY[1]} are capped at the top.`}
          >
            {(c: ChartCtx) => (
              <g>
                <Trace pts={errPts} c={c} series="lib-c4" width={2} />
                {errPts.map((p, k) => (
                  <ChartMarker key={k} c={c} at={p} series="lib-c4" size={2.5} />
                ))}
                <ChartMarker c={c} at={errPts[steps]} shape="ring" series="lib-c3" size={6} title={`step ${steps}`} />
                {res.errors.some((e) => Math.log10(Math.max(e, 1e-300)) > logY[1]) ? <HaloText x={c.box.r - 4} y={c.box.t + 14} anchor="end" size={11}>▲ capped at the top: error keeps growing</HaloText> : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">loss parabola</LegendItem>
        <LegendItem series="lib-c2">iterates x₀ … x_{steps} with arrows between them (larger dot = current)</LegendItem>
        <LegendItem series="lib-c3">minimum (4, 4) and the current step on the error plot</LegendItem>
        <LegendItem series="lib-c4">error |xₖ − 4|</LegendItem>
        {offIdx.length > 0 ? <li>Arrows on the plot edge: iterates that fall outside x ∈ [−2, 10], L ∈ [0, 60] are marked at the edge, never drawn off-screen.</li> : null}
      </ul>
      <div className="mt-5">
        <ControlGrid max={3}>
          <StrictSliderField name="Learning rate η" message={range(0.01, 1.25)} label="Learning rate η" value={eta} min={0.01} max={1.25} step={0.01} format={(v) => fmt(v, 2)} onChange={setEta} />
          <StrictSliderField name="Start x₀" message={range(-2, 10)} label="Start x₀" value={x0} min={-2} max={10} step={0.1} format={(v) => fmt(v, 1)} onChange={setX0} />
          <StrictSliderField name="Number of steps" message={range(0, 30)} label="Number of steps k" value={steps} min={0} max={30} step={1} format={(v) => String(v)} onChange={setSteps} />
        </ControlGrid>
        <div className="mt-4">
          <ResetButton onClick={reset} />
        </div>
      </div>
      <Lines>
        <p role="status">
          <Badge strong>{regimeText[res.regime]}</Badge>
        </p>
        <p>stable if 0 &lt; η &lt; 1 (here η = {fmt(eta, 2)}, r = 1 − 2η = {fmt(res.r, 3)})</p>
      </Lines>
      <div className="mt-3" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label={`Current x_${steps} = 4 + (1 − 2η)^${steps} (x₀ − 4)`} value={bigText(res.xk)} />
          <Stat label={`Loss L(x_${steps})`} value={bigText(res.Lk)} />
          <Stat label="Factor r = 1 − 2η" value={fmt(res.r, 3)} />
          <Stat label="Steps until |error| < 1% of the initial error" value={res.stepsFor1pct === null ? '—' : String(res.stepsFor1pct)} sub={res.stepsFor1pct === null ? (res.regime === 'at-minimum' ? 'already at the minimum' : res.regime === 'one-step' ? 'one step' : 'the error never falls below 1% (|r| ≥ 1)') : 'ceil(ln 0.01 / ln |r|)'} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── i19-2 ───────────── */

function I192Fig() {
  const [degree, setDegree] = useState(2)
  const [showTest, setShowTest] = useState(true)
  const [moved, setMoved] = useState(false)
  const fit: FitResult = useMemo(() => fitDegree(degree, moved), [degree, moved])
  const lowest = useMemo(() => {
    const all = [0, 1, 2, 3, 4, 5].map((d) => fitDegree(d, moved))
    return all.reduce((b, r) => (r.val < all[b].val ? r.degree : b), 0)
  }, [moved])
  const curve = useMemo(() => curvePoints(fit.coeffs), [fit])
  const people = useMemo(() => PEOPLE.map((p) => (moved && p.split === 'val' ? { ...p, split: 'train' as const } : p)), [moved])
  const exact = degree === 5 && !moved
  const bars = [
    { name: moved ? 'Training (8 people)' : 'Training', v: fit.train, s: 'lib-c1' as ChartColour, shown: true },
    { name: moved ? 'Validation (now training)' : 'Validation', v: fit.val, s: 'lib-c2' as ChartColour, shown: true },
    { name: 'Test', v: fit.test, s: 'lib-c3' as ChartColour, shown: showTest },
  ]
  const reset = () => {
    setDegree(2)
    setShowTest(true)
    setMoved(false)
  }
  return (
    <Fig
      id="i19-2"
      number="19.2"
      kind="Interactive"
      evidence="SYNTHESIS"
      title="Choose the polynomial degree: training, validation and test error."
      note="The curve is fitted on filled dots only. Moving the validation people into the training set removes the held-out check, which shows why they must be kept separate."
    >
      <ChartPlot
        x={AGE_X}
        y={SAL_Y}
        xTicks={[20, 30, 40, 50, 60]}
        yTicks={[110, 120, 130, 140, 150, 160, 170, 180]}
        xLabel="age"
        yLabel="salary (thousand $)"
        height={(w) => Math.min(380, Math.max(260, w * 0.68))}
        label={`Ten people by age and salary with a degree ${degree} polynomial fitted to the ${moved ? 'eight' : 'six'} training people. Train MSE ${mseText(fit.train)}, validation MSE ${mseText(fit.val)}${showTest ? `, test MSE ${mseText(fit.test)}` : ', test set hidden'}.`}
      >
        {(c: ChartCtx) => (
          <g>
            <ClipBox c={c}>
              <Trace pts={curve} c={c} series="lib-c4" width={2.5} />
            </ClipBox>
            <OffMarks c={c} pts={curve} lo={SAL_Y[0]} hi={SAL_Y[1]} />
            <People c={c} people={people} showTest={showTest} />
          </g>
        )}
      </ChartPlot>
      <PointKey />
      <div className="mt-4">
        <p className="label-mono mb-1 text-ink-muted">Mean squared error (log scale)</p>
        <ChartPlot
          x={[0, 3]}
          y={[LOG_LO, LOG_HI]}
          xTicks={[0.5, 1.5, 2.5]}
          xFormat={(v) => bars[Math.floor(v)].name}
          yTicks={LOG_TICKS}
          yFormat={logTickText}
          yLabel="MSE"
          height={(w) => Math.min(280, Math.max(200, w * 0.45))}
          label={`Bars of the training MSE ${mseText(fit.train)}, validation MSE ${mseText(fit.val)} and ${showTest ? `test MSE ${mseText(fit.test)}` : 'hidden test MSE'} on a log scale from 0.1 to 300.`}
        >
          {(c: ChartCtx) => (
            <g>
              {bars.map((b, i) =>
                b.shown ? (
                  <g key={b.name}>
                    <SBar c={c} x={i + 0.5} w={0.55} from={LOG_LO} to={logMse(b.v)} series={b.s} opacity={0.85} title={`${b.name} MSE ${mseText(b.v)}`} />
                    <HaloText x={c.sx(i + 0.5)} y={c.sy(Math.min(logMse(b.v), LOG_HI - 0.15)) - 6} anchor="middle" size={11.5} bold>{mseText(b.v)}</HaloText>
                  </g>
                ) : (
                  <HaloText key={b.name} x={c.sx(i + 0.5)} y={c.sy(0.3)} anchor="middle" size={11}>hidden</HaloText>
                ),
              )}
            </g>
          )}
        </ChartPlot>
      </div>
      <div className="mt-5">
        <ControlGrid max={3}>
          <StrictSliderField name="Degree" message={range(0, 5)} label="Polynomial degree" value={degree} min={0} max={5} step={1} format={(v) => String(v)} onChange={setDegree} />
        </ControlGrid>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Toggle label="Show test set" options={[{ value: 'on', label: 'Test set shown' }, { value: 'off', label: 'Test set hidden' }]} value={showTest ? 'on' : 'off'} onChange={(v) => setShowTest(v === 'on')} />
          <Toggle label="Move validation people to training" options={[{ value: 'off', label: 'Six training people' }, { value: 'on', label: 'Move validation people to training' }]} value={moved ? 'on' : 'off'} onChange={(v) => setMoved(v === 'on')} />
          <ResetButton onClick={reset} />
        </div>
      </div>
      <Lines>
        {exact ? <p role="status">exact fit: training MSE = 0 (six points, six coefficients)</p> : null}
        {degree === 5 && moved ? <p role="status">Eight training points, six coefficients: no longer an exact interpolation.</p> : null}
        {moved ? <p role="status">The validation people are now in the training set; their error is no longer a held-out check.</p> : null}
        {degree === lowest ? (
          <p>
            <Badge strong>lowest validation MSE</Badge> {moved ? '(in-sample now)' : ''}
          </p>
        ) : (
          <p className="text-ink-muted">The lowest validation MSE is at degree {lowest}{moved ? ' (in-sample, not a held-out check)' : ''}.</p>
        )}
      </Lines>
      <div className="mt-3" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label={moved ? 'Train MSE (8 people)' : 'Train MSE'} value={mseText(fit.train)} />
          <Stat label={moved ? 'Validation MSE (in-sample)' : 'Validation MSE'} value={mseText(fit.val)} />
          <Stat label="Test MSE" value={showTest ? mseText(fit.test) : 'hidden'} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── dispatcher ───────────── */

export function Ch19Visual({ id }: { id: string }) {
  switch (id) {
    case 'f19-1':
      return <F191Fig />
    case 'i19-2':
      return <I192Fig />
    case 'f19-2':
      return <F192Fig />
    case 'f19-4':
      return <F194Fig />
    case 'i19-1':
      return <I191Fig />
    case 'f19-3':
      return <F193Fig />
    case 'f19-5':
      return <F195Fig />
    default:
      return null
  }
}
