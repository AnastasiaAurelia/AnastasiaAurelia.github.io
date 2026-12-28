import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField } from '@/components/long-form/chart-kit'
import { BarChart } from '@/components/library/raster-kit'
import { ContourLines, Scene3D, type Scene3DDot, type Scene3DLabel, type Scene3DLine } from '@/components/library/surface-kit'
import { surfaceQuads, type Quad3 } from '@/components/library/view3d'
import { ActionButton, Arrow, ButtonRow, DragPoint, FnPlot, LegendItem, ParamPlot, Plane, PlaneText, Poly, PolyLine, fmt, type Series, type Vec2 } from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, OnOff, Panel, PanelGrid, SeriesDot, ToolRow } from './shared'
import { axes3, type P3 } from './vec3'
import {
  APPROX_FNS,
  approx,
  bowl,
  clampDomain,
  cone,
  curve3,
  dome,
  domeCap,
  domeEllipse,
  domeLevelPoint,
  errorCurve,
  F51_SAMPLES,
  F53_LEVELS,
  F54_A_LEVELS,
  F54_B_LEVELS,
  F54_C_LEVELS,
  F54_D_LEVELS,
  F55_P,
  F55_SLOPES,
  F56_LINE_X,
  F56_LINE_Y,
  F56_NORMAL_TIP,
  F56_P,
  F56_PLANE,
  F56_SURFACE,
  F57_PLANE,
  F57_Q,
  F57_RAY_END,
  f53Gaps,
  f53XIntercepts,
  f55TangentX,
  f55TangentY,
  f55TraceX,
  f55TraceY,
  f57Trace,
  hyperSaddle,
  I51_DEFAULT,
  I51_DOMAIN,
  I52_DEFAULT,
  integerLevels,
  levelPoints,
  partialsAt,
  planeNegY,
  productXY,
  saddle,
  SURFACES,
  type Fn2,
} from './math-ch05'

const PI = Math.PI
type Box = [[number, number], [number, number], [number, number]]
const line = (pts: P3[], series: Scene3DLine['series'], width = 2.5, extra: Partial<Scene3DLine> = {}): Scene3DLine => ({ pts, series, width, ...extra })
const withSeries = (qs: Quad3[], series: Series): Quad3[] => qs.map((q) => ({ ...q, series }))
const dotAt = (at: P3, series: Scene3DDot['series'] = 'lib-c3', r = 4): Scene3DDot => ({ at, series, r })
const txt = (p: P3) => `(${p.map((v) => fmt(v, 0).replace('−', '−')).join(', ')})`
/** Small ink-muted label for level values on contour plots. */
const LevelTag = ({ at, children, anchor = 'start', offset = [0, 0] }: { at: Vec2; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; offset?: Vec2 }) => (
  <PlaneText at={at} anchor={anchor} offset={offset} className="fill-ink-muted text-[11px]">
    {children}
  </PlaneText>
)
const lv = (c: number) => (c < 0 ? `−${Math.abs(c)}` : `${c}`)

/* ───────────────────────── f5-1 ───────────────────────── */

const F51_BOUNDS: Box = [[-2.8, 2.8], [-2, 2], [-2, 6]]
const F51_VIEW: [number, number] = [-38, 24]

function F51Fig() {
  const ax = useMemo(() => axes3(F51_BOUNDS), [])
  const quads = useMemo(() => surfaceQuads(dome, [-2.8, 2.8], [-2, 2], 30, [-2, 6]), [])
  const lines: Scene3DLine[] = useMemo(
    () => [
      ...ax.lines,
      line(curve3((y) => [0, y, dome(0, y)], -2, 2, 60), 'lib-c2', 3.5),
      line(curve3((x) => [x, 0, dome(x, 0)], -2.8, 2.8, 60), 'lib-c1', 4),
      line(curve3((s) => domeLevelPoint(4, s), 0, 2 * PI, 72), 'lib-c4', 2.5),
      line(curve3((s) => domeLevelPoint(0, s), 0, 2 * PI, 72), 'lib-c4', 2.5),
    ],
    [ax],
  )
  return (
    <Fig
      id="f5-1"
      number="5.1"
      title="Slicing the dome z = 6 − x² − 2y² with vertical and horizontal planes builds up its shape."
      note="The surface z = 6 − x² − 2y² with its traces in the planes x = 0 and y = 0 and its horizontal slices at heights 4 and 0. The y trace is narrower than the x trace because y is multiplied by 2 in the formula."
    >
      <Scene3D
        view={F51_VIEW}
        bounds={F51_BOUNDS}
        label="The dome z = 6 − x² − 2y² clipped at z = −2, with its trace in the plane x = 0 (z = 6 − 2y², zeros at y = ±1.732), its trace in the plane y = 0 (z = 6 − x², zeros at x = ±2.449), the horizontal ellipses at z = 4 and z = 0, the peak (0, 0, 6) and the points (1, 1, 3), (2, 0, 2), (0, 2, −2)"
        quads={quads}
        quadSeries="lib-c1"
        quadOpacity={[0.05, 0.32]}
        lines={lines}
        dots={[dotAt(F51_SAMPLES[0], 'lib-c3', 6), ...F51_SAMPLES.slice(1).map((p) => dotAt(p, 'lib-c3', 3.5))]}
        labels={[
          ...ax.labels,
          { at: F51_SAMPLES[0], text: 'peak, z = 6', series: 'lib-c3', offset: [10, -8] },
          ...F51_SAMPLES.slice(1).map((p): Scene3DLabel => ({ at: p, text: txt(p), series: 'lib-c3', offset: [8, -7] })),
        ]}
        maxHeight={420}
        aspectPad={30}
      />
      <LegendList>
        <LegendItem series="lib-c1">the surface (light shading) and its trace in the plane y = 0: z = 6 − x²</LegendItem>
        <LegendItem series="lib-c2">the trace in the plane x = 0: z = 6 − 2y²</LegendItem>
        <LegendItem series="lib-c4">horizontal slices: x² + 2y² = 2 at z = 4 and x² + 2y² = 6 at z = 0</LegendItem>
        <LegendItem series="lib-c3">the peak and the sample points (1, 1, 3), (2, 0, 2), (0, 2, −2)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f5-2 ───────────────────────── */

const F52_BOX = (lo: number, hi: number): Box => [[-2, 2], [-2, 2], [lo, hi]]
const F52_VIEW: [number, number] = [-38, 24]

function SurfacePanel({ title, f, zRange, centreZ, saddleLabels, label }: { title: string; f: Fn2; zRange: [number, number]; centreZ: number; saddleLabels?: boolean; label: string }) {
  const box = useMemo(() => F52_BOX(zRange[0], zRange[1]), [zRange])
  const quads = useMemo(() => surfaceQuads(f, [-2, 2], [-2, 2], 24, zRange), [f, zRange])
  const lines = useMemo<Scene3DLine[]>(
    () => [
      line(curve3((y) => [0, y, f(0, y)], -2, 2, 48), 'lib-c2', 3.75),
      line(curve3((x) => [x, 0, f(x, 0)], -2, 2, 48), 'lib-c1', 4),
      ...(saddleLabels ? [line([[-2, -2, 0], [2, 2, 0]], 'lib-c4', 2.5, { dashed: true })] : []),
    ],
    [f, saddleLabels],
  )
  const labels: Scene3DLabel[] = saddleLabels
    ? [
        { at: [0, 2, f(0, 2)], text: 'z = y² (up)', series: 'lib-c2', offset: [6, -6] },
        { at: [2, 0, f(2, 0)], text: 'z = −x² (down)', series: 'lib-c1', offset: [8, 14] },
        { at: [2, 2, 0], text: 'z = 0 over y = x', series: 'lib-c4', offset: [8, -2] },
      ]
    : []
  return (
    <Panel title={title}>
      <Scene3D view={F52_VIEW} bounds={box} label={label} quads={quads} quadSeries="lib-c1" quadOpacity={[0.05, 0.32]} lines={lines} dots={[dotAt([0, 0, centreZ], 'lib-c3', 5.5)]} labels={labels} maxHeight={280} aspectPad={saddleLabels ? 44 : 14} />
    </Panel>
  )
}

const F52_RANGES = { bowl: [0, 8] as [number, number], dome: [-4, 4] as [number, number], saddle: [-4, 4] as [number, number] }

function F52Fig() {
  return (
    <Fig
      id="f5-2"
      number="5.2"
      title="A bowl, a dome and a saddle are told apart by the directions in which their traces bend."
      note="Each panel shows a surface with its two main traces through the centre point. For the saddle the trace in the plane x = 0 opens upward, the one in y = 0 opens downward, and the trace over y = x is flat."
    >
      <PanelGrid cols={3}>
        <SurfacePanel title="bowl: z = x² + y²" f={bowl} zRange={F52_RANGES.bowl} centreZ={0} label="The bowl z = x² + y² over −2 ≤ x, y ≤ 2 with both traces through the origin opening upward" />
        <SurfacePanel title="dome: z = 4 − x² − y²" f={domeCap} zRange={F52_RANGES.dome} centreZ={4} label="The dome z = 4 − x² − y² with both traces through (0, 0, 4) opening downward" />
        <SurfacePanel title="saddle: z = y² − x²" f={saddle} zRange={F52_RANGES.saddle} centreZ={0} saddleLabels label="The saddle z = y² − x²: the trace in x = 0 opens upward, the trace in y = 0 opens downward, and the trace over the line y = x is flat at z = 0" />
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c2">trace in the plane x = 0</LegendItem>
        <LegendItem series="lib-c1">trace in the plane y = 0</LegendItem>
        <LegendItem series="lib-c3">the centre point: (0, 0, 0), (0, 0, 4), (0, 0, 0)</LegendItem>
        <LegendItem series="lib-c4">saddle only: the flat trace over y = x (dashed)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f5-3 ───────────────────────── */

const F53_SHADE = (c: number) => 0.4 + (0.6 * (c + 2)) / 7

function F53Fig() {
  const xs = f53XIntercepts()
  const gaps = f53Gaps()
  const ax = useMemo(() => axes3(F51_BOUNDS), [])
  const quads = useMemo(() => surfaceQuads(dome, [-2.8, 2.8], [-2, 2], 30, [-2, 6]), [])
  const lines = useMemo<Scene3DLine[]>(
    () => [...ax.lines, ...F53_LEVELS.map((c) => line(curve3((s) => domeLevelPoint(c, s), 0, 2 * PI, 72), 'lib-c1', 3, { opacity: F53_SHADE(c) }))],
    [ax],
  )
  const brackets = [0, ...xs.slice(0, 3)].map((x0, i) => ({ a: x0, b: xs[i], y: -0.16 - 0.17 * (i % 2) }))
  return (
    <Fig
      id="f5-3"
      number="5.3"
      title="Close level curves mean a steep surface: the contour plot of the dome next to its graph."
      note="The same levels are drawn on the surface (left) and as a contour plot (right). Equal height steps give shrinking horizontal spacing as you move outward, showing the surface is getting steeper."
    >
      <PanelGrid cols={2}>
        <Panel title="Slices at z = 5, 4, 3, 2, 0, −2">
          <Scene3D view={F51_VIEW} bounds={F51_BOUNDS} label="The dome z = 6 − x² − 2y² with horizontal slices drawn on it at z = 5, 4, 3, 2, 0 and −2, darker for higher levels" quads={quads} quadSeries="lib-c1" quadOpacity={[0.04, 0.22]} lines={lines} dots={[dotAt([0, 0, 6], 'lib-c3', 5)]} labels={[...ax.labels, { at: [0, 0, 6], text: 'c = 6', series: 'lib-c3', offset: [8, -8] }]} maxHeight={340} aspectPad={20} />
        </Panel>
        <Panel title="The same levels as a contour plot">
          <Plane x={[-3, 3]} y={[-2.2, 2.2]} tickStep={1} maxHeight={340} label="Contour plot of f = 6 − x² − 2y²: ellipses for c = 5, 4, 3, 2, 0, −2 with x-intercepts 1.000, 1.414, 1.732, 2.000, 2.449, 2.828 and y-intercepts 0.707, 1.000, 1.225, 1.414, 1.732, 2.000, closer together towards the peak at the origin">
            {F53_LEVELS.map((c) => {
              const e = domeEllipse(c)!
              return (
                <g key={c} style={{ opacity: F53_SHADE(c) }}>
                  <ParamPlot p={(s) => [e.a * Math.cos(s), e.b * Math.sin(s)]} t={[0, 2 * PI]} series="lib-c1" width={2} />
                </g>
              )
            })}
            {brackets.map((b, i) => (
              <g key={i}>
                <PolyLine pts={[[b.a, b.y], [b.b, b.y]]} series="lib-c4" width={2.25} />
                <PolyLine pts={[[b.a, b.y + 0.07], [b.a, b.y - 0.07]]} series="lib-c4" width={1.5} />
                <PolyLine pts={[[b.b, b.y + 0.07], [b.b, b.y - 0.07]]} series="lib-c4" width={1.5} />
              </g>
            ))}
            {F53_LEVELS.map((c, i) => (
              <LevelTag key={c} at={[(i % 2 === 0 ? 1 : -1) * xs[i], 0]} anchor={i % 2 === 0 ? 'start' : 'end'} offset={[i % 2 === 0 ? 3 : -3, -5]}>
                {`c = ${lv(c)}`}
              </LevelTag>
            ))}
            <SeriesDot at={[0, 0]} series="lib-c3" r={4.5} label="c = 6" labelOffset={[6, -8]} />
          </Plane>
        </Panel>
      </PanelGrid>
      <Lines>
        <p>
          x-intercepts of the levels c = 5, 4, 3, 2, 0, −2: {xs.map((x) => fmt(x, 3)).join(', ')}. Gaps along the positive x-axis (6 → 5, 5 → 4, 4 → 3, 3 → 2): {gaps.map((g) => fmt(g, 3)).join(', ')}.
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">level curves, one shade per level (darker = higher c), on the surface and in the plane</LegendItem>
        <LegendItem series="lib-c3">the peak, c = 6</LegendItem>
        <LegendItem series="lib-c4">brackets under the positive x-axis: the four gaps listed above, from the peak outward</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f5-4 ───────────────────────── */

function Contours({ f, levels, zero = 0, series = 'lib-c1' }: { f: Fn2; levels: number[]; zero?: number; series?: Series }) {
  const rest = useMemo(() => levels.filter((c) => c !== zero), [levels, zero])
  const z = useMemo(() => (levels.includes(zero) ? [zero] : []), [levels, zero])
  return (
    <>
      <ContourLines f={f} levels={rest} series={series} width={1.75} cells={140} />
      {z.length ? <ContourLines f={f} levels={z} series="lib-c4" width={3} cells={140} /> : null}
    </>
  )
}

/** Arrow of length `len` from p in the direction of increasing f (the gradient direction). */
function Rising({ f, p, len = 0.85, label }: { f: Fn2; p: Vec2; len?: number; label?: string }) {
  const h = 1e-5
  const g: Vec2 = [(f(p[0] + h, p[1]) - f(p[0] - h, p[1])) / (2 * h), (f(p[0], p[1] + h) - f(p[0], p[1] - h)) / (2 * h)]
  const n = Math.hypot(g[0], g[1])
  if (n < 1e-9) return null
  return <Arrow from={p} to={[p[0] + (len * g[0]) / n, p[1] + (len * g[1]) / n]} series="lib-c2" width={2.25} label={label} labelOffset={[6, -8]} />
}

function F54Fig() {
  const lab = (f: Fn2, levels: number[], angle: (c: number) => number, origin: Vec2 = [0, 0]) => levelPoints(f, [-3, 3], [-3, 3], levels, origin, angle)
  const cLabels = useMemo(() => lab(hyperSaddle, F54_C_LEVELS.filter((c) => c !== 0), (c) => (c > 0 ? 80 : 12)), [])
  const dLabels = useMemo(() => lab(productXY, F54_D_LEVELS.filter((c) => c !== 0), (c) => (c > 0 ? 55 : 125)), [])
  const bPoints = F54_B_LEVELS.map((c) => ({ c, x: domeEllipse(c)!.a }))
  return (
    <Fig
      id="f5-4"
      number="5.4"
      title="Four contour-plot signatures: parallel lines, concentric ellipses, crossing lines with hyperbolas, and hyperbola branches."
      note="Each panel shows several level curves of one function. In (c) and (d) the single zero level is a pair of crossing lines; the sign of f alternates between the four regions that those lines bound."
    >
      <PanelGrid cols={4}>
        <Panel title="(a) f = −y">
          <Plane x={[-3, 3]} y={[-3, 3]} tickStep={1} maxHeight={260} label="Level curves of f = −y: horizontal lines y = −c for c = −2, −1, 0, 1, 2, with arrows pointing down towards increasing f">
            <Contours f={planeNegY} levels={F54_A_LEVELS} />
            {F54_A_LEVELS.map((c) => (
              <LevelTag key={c} at={[2.95, -c]} anchor="end" offset={[0, -4]}>
                {lv(c)}
              </LevelTag>
            ))}
            <Rising f={planeNegY} p={[-2.3, 2.2]} />
            <Rising f={planeNegY} p={[-0.6, 2.2]} label="f increases" />
            <Rising f={planeNegY} p={[1.4, 2.2]} />
          </Plane>
        </Panel>
        <Panel title="(b) f = 6 − x² − 2y²">
          <Plane x={[-3, 3]} y={[-3, 3]} tickStep={1} maxHeight={260} label="Level curves of f = 6 − x² − 2y²: concentric ellipses for c = 5, 4, 3, 2, 0, −2, with arrows pointing towards the centre where f increases">
            <Contours f={dome} levels={F54_B_LEVELS} />
            {bPoints.map(({ c, x }, i) => (
              <LevelTag key={c} at={[(i % 2 === 0 ? 1 : -1) * x, 0]} anchor={i % 2 === 0 ? 'start' : 'end'} offset={[i % 2 === 0 ? 2 : -2, -4]}>
                {lv(c)}
              </LevelTag>
            ))}
            <Rising f={dome} p={[-2.5, 2]} label="f increases" />
            <Rising f={dome} p={[2.4, -1.9]} />
            <Rising f={dome} p={[0.6, 2.4]} />
          </Plane>
        </Panel>
        <Panel title="(c) f = y² − x²">
          <Plane x={[-3, 3]} y={[-3, 3]} tickStep={1} maxHeight={260} label="Level curves of f = y² − x²: the zero level is the pair of lines y = x and y = −x, with hyperbolas opening along the y-axis for c = 2, 4 and along the x-axis for c = −2, −4">
            <Contours f={hyperSaddle} levels={F54_C_LEVELS} />
            {cLabels.map(({ level, at }) => (
              <LevelTag key={level} at={at} anchor="middle" offset={[level > 0 ? 12 : 0, level > 0 ? 3 : -6]}>
                {lv(level)}
              </LevelTag>
            ))}
            <LevelTag at={[2.35, 2.35]} offset={[4, -5]}>
              0
            </LevelTag>
          </Plane>
        </Panel>
        <Panel title="(d) f = xy">
          <Plane x={[-3, 3]} y={[-3, 3]} tickStep={1} maxHeight={260} label="Level curves of f = xy: the axes for c = 0 and hyperbolas in quadrants I and III for c = 1, 3, 6 and in quadrants II and IV for c = −1, −3, −6; the point (2, −3) has f = −6">
            <Contours f={productXY} levels={F54_D_LEVELS} />
            {dLabels.map(({ level, at }) => (
              <LevelTag key={level} at={at} anchor="middle" offset={[level > 0 ? 9 : -9, level > 0 ? -5 : -5]}>
                {lv(level)}
              </LevelTag>
            ))}
            <LevelTag at={[2.95, 0]} anchor="end" offset={[0, -5]}>
              0
            </LevelTag>
            <Rising f={productXY} p={[1.2, 0.4]} len={0.7} />
            <Rising f={productXY} p={[-2.3, -0.5]} len={0.7} label="f increases" />
            <Rising f={productXY} p={[0.4, -1.6]} len={0.7} />
            <SeriesDot at={[2, -3]} series="lib-c3" r={4.5} label="f = −6" labelOffset={[-8, -8]} />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">level curves, each labelled with its value c</LegendItem>
        <LegendItem series="lib-c4">the zero level (thicker)</LegendItem>
        <LegendItem series="lib-c2">arrows point in the direction in which f increases</LegendItem>
        <LegendItem series="lib-c3">the point (2, −3) in (d), where f = −6</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f5-5 ───────────────────────── */

function SlicePanel({ title, trace, tangent, series, slope, leg, varName, label }: { title: string; trace: (v: number) => number; tangent: (v: number) => number; series: 'lib-c1' | 'lib-c2'; slope: number; leg: number; varName: string; label: string }) {
  const top = tangent(2)
  return (
    <Panel title={title}>
      <Plane x={[-0.5, 2.5]} y={[-3, 5]} equal={false} aspect={0.8} maxHeight={320} tickStep={1} axisLabels={[varName, 'z']} label={label}>
        <FnPlot f={trace} series={series} width={3} />
        <FnPlot f={tangent} series="lib-c4" width={2} />
        <Poly pts={[[1, F55_P[2]], [2, F55_P[2]], [2, top]]} series="lib-c4" opacity={0.14} width={1.5} />
        <PlaneText at={[1.5, F55_P[2]]} anchor="middle" offset={[0, -6]} series="lib-c4">
          1
        </PlaneText>
        <PlaneText at={[2, (F55_P[2] + top) / 2]} anchor="start" offset={[-26, 4]} series="lib-c4">
          {leg < 0 ? `−${Math.abs(leg)}` : `${leg}`}
        </PlaneText>
        <SeriesDot at={[1, F55_P[2]]} series="lib-c3" r={5} label="P" labelOffset={[-14, -8]} />
      </Plane>
      <p className="mt-2 text-sm text-ink-muted">slope = {fmt(slope, 0)}</p>
    </Panel>
  )
}

function F55Fig() {
  return (
    <Fig
      id="f5-5"
      number="5.5"
      title="Two slices through the point (1, 1, 3) of the dome, each with its tangent line and slope triangle."
      note="The surface is cut by the vertical plane y = 1 (left) and x = 1 (right). The slope of each cut curve at P is a partial derivative. The right curve is steeper because the formula has 2y² against x²."
    >
      <PanelGrid cols={2}>
        <SlicePanel title="y = 1 fixed: slope fₓ = −2" trace={f55TraceX} tangent={f55TangentX} series="lib-c1" slope={F55_SLOPES.fx} leg={-2} varName="x" label="The trace z = 4 − x² in the plane y = 1 with the tangent line z = 3 − 2(x − 1) at P = (1, 1, 3) and a slope triangle with horizontal leg 1 and vertical leg −2" />
        <SlicePanel title="x = 1 fixed: slope f_y = −4" trace={f55TraceY} tangent={f55TangentY} series="lib-c2" slope={F55_SLOPES.fy} leg={-4} varName="y" label="The trace z = 5 − 2y² in the plane x = 1 with the tangent line z = 3 − 4(y − 1) at P = (1, 1, 3) and a slope triangle with horizontal leg 1 and vertical leg −4" />
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">trace in y = 1: z = 4 − x²</LegendItem>
        <LegendItem series="lib-c2">trace in x = 1: z = 5 − 2y²</LegendItem>
        <LegendItem series="lib-c4">tangent lines and slope triangles (horizontal leg 1; vertical legs −2 and −4)</LegendItem>
        <LegendItem series="lib-c3">the point P = (1, 1, 3)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i5-1 ───────────────────────── */

function I51Fig() {
  const [sid, setSid] = useState<number>(I51_DEFAULT.surface)
  const [x0, setX0] = useState(I51_DEFAULT.x0)
  const [y0, setY0] = useState(I51_DEFAULT.y0)
  const [showN, setShowN] = useState(false)
  const s = SURFACES[sid - 1]
  const p = useMemo(() => partialsAt(s, x0, y0), [s, x0, y0])
  const levels = useMemo(() => integerLevels(Math.ceil(s.zRange[0]), Math.floor(s.zRange[1])), [s])
  const zLo = s.zRange[0] - 1
  const zHi = s.zRange[1] + 1
  const D = I51_DOMAIN
  const reset = () => {
    setSid(I51_DEFAULT.surface)
    setX0(I51_DEFAULT.x0)
    setY0(I51_DEFAULT.y0)
    setShowN(false)
  }
  return (
    <Fig
      id="i5-1"
      number="5.6"
      kind="Interactive"
      title="Choose a surface and a point and watch the two partial derivatives as slopes of slices."
      note="Move the point and watch the two tangent lines. Each partial derivative is the slope of the trace in the plane through the point parallel to one axis; the other variable is frozen."
    >
      <PanelGrid cols={2}>
        <Panel title="Contour plot: drag the point P">
          <Plane x={[-D, D]} y={[-D, D]} tickStep={1} maxHeight={380} label={`Contour plot of f = ${s.name} with integer levels, the point P = (${fmt(x0, 1)}, ${fmt(y0, 1)}) and the horizontal and vertical lines through it`}>
            <ContourLines f={s.f} levels={levels} series="lib-c1" width={1.25} cells={110} />
            <PolyLine pts={[[-D, y0], [D, y0]]} series="lib-c4" width={2} />
            <PolyLine pts={[[x0, -D], [x0, D]]} series="lib-c4" width={2} />
            <DragPoint at={[x0, y0]} onChange={([a, b]) => { setX0(clampDomain(a)); setY0(clampDomain(b)) }} label="Base point P in the contour plot" series="lib-c3" />
          </Plane>
        </Panel>
        <div className="min-w-0 space-y-5">
          <Panel title="Trace z = f(x, y₀) and its tangent line">
            <Plane x={[-D, D]} y={[zLo, zHi]} equal={false} aspect={0.5} maxHeight={190} axisLabels={['x', 'z']} label={`The trace z = f(x, ${fmt(y0, 1)}) with its tangent line of slope fₓ = ${fmt(p.fx, 3)} at x = ${fmt(x0, 1)}`}>
              <FnPlot f={(x) => s.f(x, y0)} series="lib-c1" width={2.5} />
              <FnPlot f={(x) => p.f + p.fx * (x - x0)} series="lib-c4" width={2} />
              <SeriesDot at={[x0, p.f]} series="lib-c3" r={5} />
            </Plane>
          </Panel>
          <Panel title="Trace z = f(x₀, y) and its tangent line">
            <Plane x={[-D, D]} y={[zLo, zHi]} equal={false} aspect={0.5} maxHeight={190} axisLabels={['y', 'z']} label={`The trace z = f(${fmt(x0, 1)}, y) with its tangent line of slope f_y = ${fmt(p.fy, 3)} at y = ${fmt(y0, 1)}`}>
              <FnPlot f={(y) => s.f(x0, y)} series="lib-c2" width={2.5} />
              <FnPlot f={(y) => p.f + p.fy * (y - y0)} series="lib-c4" width={2} />
              <SeriesDot at={[y0, p.f]} series="lib-c3" r={5} />
            </Plane>
          </Panel>
        </div>
      </PanelGrid>
      <ButtonRow label="Function">
        {SURFACES.map((q) => (
          <ActionButton key={q.id} pressed={q.id === sid} onClick={() => setSid(q.id)}>
            {`${q.id}: f = ${q.name}`}
          </ActionButton>
        ))}
      </ButtonRow>
      <div className="mt-4">
        <ControlGrid max={2}>
          <SliderField label="x₀" value={x0} min={-D} max={D} step={0.1} onChange={(v) => setX0(clampDomain(v))} format={(v) => fmt(v, 1)} />
          <SliderField label="y₀" value={y0} min={-D} max={D} step={0.1} onChange={(v) => setY0(clampDomain(v))} format={(v) => fmt(v, 1)} />
        </ControlGrid>
      </div>
      <ToolRow>
        <OnOff label="Show tangent plane normal" value={showN} onChange={setShowN} />
        <ResetButton onClick={reset} />
      </ToolRow>
      <Lines>
        <p>
          f(x₀, y₀) = {fmt(p.f, 3)}, fₓ(x₀, y₀) = {fmt(p.fx, 3)}, f_y(x₀, y₀) = {fmt(p.fy, 3)}
        </p>
        <p>tangent plane: {p.text}</p>
        {showN ? (
          <p>
            normal vector (fₓ, f_y, −1) = ({fmt(p.normal[0], 3)}, {fmt(p.normal[1], 3)}, −1)
          </p>
        ) : null}
        {p.critical ? <p className="font-semibold">Both slopes are 0: the tangent plane is horizontal, a critical point</p> : null}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">level curves (integer levels) and the trace z = f(x, y₀)</LegendItem>
        <LegendItem series="lib-c2">the trace z = f(x₀, y)</LegendItem>
        <LegendItem series="lib-c3">the point P and its height f(x₀, y₀)</LegendItem>
        <LegendItem series="lib-c4">the lines through P parallel to the axes, and the two tangent lines</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f5-6 ───────────────────────── */

const ZS = 1 / 5
const squash = (p: P3): P3 => [p[0], p[1], p[2] * ZS]
const F56_BOX: Box = [[2, 6], [1, 3], [0, 36 * ZS]]
const F56_VIEW: [number, number] = [-55, 24]
const squashQuads = (qs: Quad3[], series: Series): Quad3[] => qs.map((q) => ({ pts: q.pts.map(squash) as Quad3['pts'], z: q.z * ZS, series }))

function F56Fig() {
  const surf = useMemo(() => squashQuads(surfaceQuads(F56_SURFACE, [2, 6], [1, 3], 24, [1, 36]), 'lib-c1'), [])
  const plane = useMemo(() => squashQuads(surfaceQuads(F56_PLANE, [2, 6], [1, 3], 12, [-5, 40]), 'lib-c4'), [])
  const P = squash(F56_P)
  const floor: P3[] = [[2, 1, 0], [6, 1, 0], [6, 3, 0], [2, 3, 0], [2, 1, 0]]
  const lines: Scene3DLine[] = [
    line(floor, 'muted', 1, { under: true }),
    line(F56_LINE_X.map(squash), 'lib-c3', 3.5),
    line(F56_LINE_Y.map(squash), 'lib-c3', 3.5),
    line([P, squash(F56_NORMAL_TIP)], 'lib-c3', 3, { arrow: 'end' }),
  ]
  return (
    <Fig
      id="f5-6"
      number="5.7"
      title="The tangent plane to z = x²/y at (4, 2, 8) with its normal vector."
      note="The plane z = 4x − 4y touches the surface z = x²/y at (4, 2, 8). The two lines are the tangent lines to the slices y = 2 and x = 4; the arrow is perpendicular to the plane."
    >
      <Scene3D
        view={F56_VIEW}
        bounds={F56_BOX}
        label="The surface z = x²/y over 2 ≤ x ≤ 6, 1 ≤ y ≤ 3 and the tangent plane z = 4x − 4y at P = (4, 2, 8), both translucent, with the tangent lines to the slices y = 2 (direction (1, 0, 4)) and x = 4 (direction (0, 1, −4)) and the normal arrow (4, −4, −1) from P. The vertical axis is drawn at one fifth scale"
        quads={[...surf, ...plane]}
        quadOpacity={0.3}
        quadStroke="none"
        lines={lines}
        dots={[dotAt(P, 'lib-c3', 5.5)]}
        labels={[
          { at: P, text: '(4, 2, 8)', series: 'lib-c3', offset: [-10, -10], anchor: 'end' },
          { at: squash(F56_NORMAL_TIP), text: '(4, −4, −1)', series: 'lib-c3', offset: [10, 12] },
          { at: [2, 1, 0], text: 'x = 2, y = 1', series: 'muted', offset: [-6, 16], anchor: 'end' },
          { at: [6, 1, 0], text: 'x = 6', series: 'muted', offset: [6, 16] },
          { at: [6, 3, 0], text: 'y = 3', series: 'muted', offset: [8, 4] },
        ]}
        maxHeight={420}
        aspectPad={46}
      />
      <Lines>
        <p className="text-ink-muted">The vertical (z) direction is drawn at one fifth of its true length so the window fits on the page (z runs from 1.33 to 36); for the same reason the normal arrow, computed from the true vector P + ¼(4, −4, −1), is not drawn at a right angle on screen.</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the surface z = x²/y (translucent)</LegendItem>
        <LegendItem series="lib-c4">the tangent plane z = 4x − 4y (translucent)</LegendItem>
        <LegendItem series="lib-c3">the point P, the two tangent lines of the traces, and the normal arrow to (5, 1, 7.75)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i5-2 ───────────────────────── */

function I52Fig() {
  const [fid, setFid] = useState(I52_DEFAULT.fn)
  const [x0, setX0] = useState(I52_DEFAULT.x0)
  const [y0, setY0] = useState(I52_DEFAULT.y0)
  const [t, setT] = useState(I52_DEFAULT.t)
  const [dx, setDx] = useState(I52_DEFAULT.dx)
  const [dy, setDy] = useState(I52_DEFAULT.dy)
  const fn = APPROX_FNS[fid - 1]
  const a = useMemo(() => approx(fn, x0, y0, t, dx, dy), [fn, x0, y0, t, dx, dy])
  const curve = useMemo(() => errorCurve(fn, x0, y0, dx, dy), [fn, x0, y0, dx, dy])
  const reset = () => {
    setFid(I52_DEFAULT.fn)
    setX0(I52_DEFAULT.x0)
    setY0(I52_DEFAULT.y0)
    setT(I52_DEFAULT.t)
    setDx(I52_DEFAULT.dx)
    setDy(I52_DEFAULT.dy)
  }
  const pick = (id: number) => {
    setFid(id)
    setX0(APPROX_FNS[id - 1].base[0])
    setY0(APPROX_FNS[id - 1].base[1])
  }
  const showEst = a.estimate !== null && a.error !== null && !a.noStep
  // Bars are scaled so the largest of the three is 1 (their true values are in the tooltips and the readouts below).
  const vals = [a.trueChange, showEst ? a.estimate! : 0, showEst ? a.error! : 0]
  const m = Math.max(...vals.map(Math.abs), 1e-300)
  const bars = [
    { value: vals[0] / m, series: 'lib-c1' as const, title: `true Δf = ${fmt(a.trueChange, 6)}` },
    ...(showEst
      ? [
          { value: vals[1] / m, series: 'lib-c3' as const, title: `estimate ΔL = ${fmt(a.estimate!, 6)}` },
          { value: vals[2] / m, series: 'lib-c4' as const, title: `error = ${fmt(a.error!, 6)}` },
        ]
      : []),
  ]
  const errNow = showEst && Math.abs(a.error!) > 1e-12 ? Math.log10(Math.abs(a.error!)) : null
  const tNow = Math.log10(Math.max(t, 1e-3))
  const ys = curve.map((q) => q[1])
  const yLo = ys.length ? Math.floor(Math.min(...ys)) - 1 : -1
  const yHi = ys.length ? Math.ceil(Math.max(...ys)) + 1 : 1
  const base: Vec2 = [x0, y0]
  const step: Vec2 = [x0 + a.dx, y0 + a.dy]
  const dirLen = Math.hypot(dx, dy)
  return (
    <Fig
      id="i5-2"
      number="5.8"
      kind="Interactive"
      title="Compare the true change in f with the tangent-plane estimate as the step shrinks."
      note="The base point is fixed; the step moves along a chosen direction. The estimate uses only the two partial derivatives at the base point. Halving t roughly quarters the error for smooth functions."
    >
      <Panel title="Base point and step (the dashed line shows the direction)">
        <Plane x={[-6, 6]} y={[-6, 6]} tickStep={1} maxHeight={300} label={`The base point (${fmt(x0, 1)}, ${fmt(y0, 1)}) and the step (${fmt(a.dx, 3)}, ${fmt(a.dy, 3)}) of size t = ${fmt(t, 2)} in the chosen direction`}>
          {dirLen > 1e-12 ? <PolyLine pts={[[x0 - 12 * dx / dirLen, y0 - 12 * dy / dirLen], [x0 + 12 * dx / dirLen, y0 + 12 * dy / dirLen]]} series="lib-c4" width={1.25} dashed /> : null}
          {a.noStep ? null : <Arrow from={base} to={step} series="lib-c1" width={3} />}
          <SeriesDot at={base} series="lib-c3" r={5} />
        </Plane>
      </Panel>
      <div className="mt-5">
        <PanelGrid cols={2}>
          <Panel title="True change, estimate and error (largest bar = 1)">
            <BarChart bars={bars} yDomain={[-1.1, 1.1]} yTicks={[-1, -0.5, 0, 0.5, 1]} xLabels={['true Δf', 'estimate ΔL', 'error'].slice(0, bars.length)} height={190} label={a.vertex ? 'Only the true change is shown: the cone has no tangent plane at its vertex' : `Bars for the true change ${fmt(a.trueChange, 6)}, the estimate ${a.estimate === null ? 'none' : fmt(a.estimate, 6)} and the error ${a.error === null ? 'none' : fmt(a.error, 6)}, scaled so the largest is 1`} />
          </Panel>
          <Panel title="Error against t (log–log), dashed: slope 2">
            <Plane x={[-2, 0]} y={[yLo, yHi]} equal={false} aspect={0.6} maxHeight={200} tickStep={[0.5, 1]} axisLabels={['log₁₀ t', 'log₁₀ |error|']} label="Log-log plot of the absolute error against t from 0.01 to 1 for the chosen direction, with a reference line of slope 2 through the current t">
              {curve.length > 1 ? <PolyLine pts={curve} series="lib-c4" width={2.5} /> : null}
              {errNow !== null ? <PolyLine pts={[[-2, errNow + 2 * (-2 - tNow)], [0, errNow + 2 * (0 - tNow)]]} series="lib-c3" width={1.5} dashed /> : null}
              {errNow !== null ? <SeriesDot at={[tNow, errNow]} series="lib-c3" r={5} /> : null}
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <ButtonRow label="Function">
        {APPROX_FNS.map((q) => (
          <ActionButton key={q.id} pressed={q.id === fid} onClick={() => pick(q.id)}>
            {`${q.id}: f = ${q.name}`}
          </ActionButton>
        ))}
      </ButtonRow>
      <div className="mt-4">
        <ControlGrid max={2}>
          <SliderField label="x₀" value={x0} min={-5} max={5} step={0.1} onChange={setX0} format={(v) => fmt(v, 1)} />
          <SliderField label="y₀" value={y0} min={-5} max={5} step={0.1} onChange={setY0} format={(v) => fmt(v, 1)} />
          <SliderField label="Step size t" value={t} min={0.01} max={1} step={0.01} onChange={setT} format={(v) => fmt(v, 2)} />
          <SliderField label="Direction dₓ" value={dx} min={-3} max={3} step={0.5} onChange={setDx} format={(v) => fmt(v, 1)} />
          <SliderField label="Direction d_y" value={dy} min={-3} max={3} step={0.5} onChange={setDy} format={(v) => fmt(v, 1)} />
        </ControlGrid>
      </div>
      <ToolRow>
        <ResetButton onClick={reset} />
      </ToolRow>
      <Lines>
        {a.vertex ? (
          <>
            <p className="font-semibold">The cone has a sharp point here: fₓ and f_y do not exist, so there is no tangent plane and no estimate</p>
            <p>true Δf = {fmt(a.trueChange, 6)}</p>
          </>
        ) : (
          <>
            <p>
              fₓ = {fmt(a.fx ?? NaN, 4)}, f_y = {fmt(a.fy ?? NaN, 4)}
            </p>
            {a.noStep ? (
              <p className="font-semibold">Choose a nonzero step</p>
            ) : (
              <>
                <p>
                  Δx = t·dₓ = {fmt(a.dx, 3)}, Δy = t·d_y = {fmt(a.dy, 3)}
                </p>
                <p>true Δf = {fmt(a.trueChange, 6)}</p>
                <p>estimate ΔL = fₓΔx + f_yΔy = {fmt(a.estimate ?? NaN, 6)}</p>
                <p>error Δf − ΔL = {fmt(a.error ?? NaN, 6)}</p>
                <p>error / t² = {a.errOverT2 === null ? 'n/a' : fmt(a.errOverT2, 4)}</p>
                {curve.length === 0 ? <p className="text-ink-muted">The error is exactly 0 for this direction, so there is nothing to plot on a log axis.</p> : null}
              </>
            )}
          </>
        )}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the true change Δf and the step arrow</LegendItem>
        <LegendItem series="lib-c3">the tangent-plane estimate ΔL, the base point, and the slope-2 reference</LegendItem>
        <LegendItem series="lib-c4">the error Δf − ΔL and its log–log curve</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f5-7 ───────────────────────── */

const F57_BOX: Box = [[-2, 2], [-2, 2], [-0.5, 3]]
const F57_VIEW: [number, number] = [-35, 24]

function F57Fig() {
  const ax = useMemo(() => axes3(F57_BOX), [])
  const coneQ = useMemo(() => withSeries(surfaceQuads(cone, [-2, 2], [-2, 2], 30, [0, 3]), 'lib-c1'), [])
  const planeQ = useMemo(() => withSeries(surfaceQuads(F57_PLANE, [-2, 2], [-2, 2], 12, [-3, 3]), 'lib-c4'), [])
  const lines: Scene3DLine[] = [...ax.lines, line([[0, 0, 0], F57_RAY_END], 'lib-c3', 4)]
  return (
    <Fig
      id="f5-7"
      number="5.9"
      title="The cone z = √(x² + y²) has a sharp vertex and no tangent plane there."
      note="The tangent plane at Q touches the cone along the whole straight ray through the vertex, but at the vertex itself the slope on the trace y = 0 jumps from −1 to +1."
    >
      <PanelGrid cols={2}>
        <Panel title="The cone and its tangent plane at Q = (1.2, 1.6, 2)">
          <Scene3D
            view={F57_VIEW}
            bounds={F57_BOX}
            label="The cone z = √(x² + y²) over −2 ≤ x, y ≤ 2 with its tangent plane z = 0.6x + 0.8y at Q = (1.2, 1.6, 2), which touches the cone along the ray from the vertex through Q; the vertex is marked as having no tangent plane"
            quads={[...coneQ, ...planeQ]}
            quadOpacity={0.28}
            quadStroke="none"
            lines={lines}
            dots={[dotAt([0, 0, 0], 'lib-c3', 5.5), dotAt(F57_Q, 'lib-c3', 4)]}
            labels={[...ax.labels, { at: [0, 0, 0], text: 'no tangent plane', series: 'lib-c3', offset: [-10, 20], anchor: 'end' }, { at: F57_Q, text: 'Q', series: 'lib-c3', offset: [8, -6] }]}
            maxHeight={380}
            aspectPad={46}
          />
        </Panel>
        <Panel title="Trace y = 0: z = |x|">
          <Plane x={[-2, 2]} y={[-0.4, 2.4]} tickStep={1} maxHeight={260} axisLabels={['x', 'z']} label="The trace of the cone in the plane y = 0 is the V-shaped graph z = |x|, with slope −1 for x < 0 and +1 for x > 0 and a corner at the origin">
            <FnPlot f={f57Trace} series="lib-c2" width={3} />
            <PlaneText at={[-1.4, 1.0]} anchor="end" series="lib-c2">
              slope −1
            </PlaneText>
            <PlaneText at={[1.4, 1.0]} anchor="start" series="lib-c2">
              slope +1
            </PlaneText>
            <SeriesDot at={[0, 0]} series="lib-c3" r={5} label="corner" labelOffset={[8, -10]} />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">the cone z = √(x² + y²)</LegendItem>
        <LegendItem series="lib-c4">the tangent plane z = 0.6x + 0.8y at Q (fₓ = 0.6, f_y = 0.8)</LegendItem>
        <LegendItem series="lib-c3">the contact ray from the vertex through Q, and the vertex</LegendItem>
        <LegendItem series="lib-c2">the V-shaped trace z = |x| (right)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch05Visual({ id }: { id: string }) {
  switch (id) {
    case 'f5-1':
      return <F51Fig />
    case 'f5-2':
      return <F52Fig />
    case 'f5-3':
      return <F53Fig />
    case 'f5-4':
      return <F54Fig />
    case 'f5-5':
      return <F55Fig />
    case 'i5-1':
      return <I51Fig />
    case 'f5-6':
      return <F56Fig />
    case 'i5-2':
      return <I52Fig />
    case 'f5-7':
      return <F57Fig />
    default:
      return null
  }
}
