import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField } from '@/components/long-form/chart-kit'
import { ContourLines, Scene3D, type Scene3DLabel, type Scene3DLine } from '@/components/library/surface-kit'
import { surfaceQuads } from '@/components/library/view3d'
import { ActionButton, Arrow, ButtonRow, DragPoint, FnPlot, LegendItem, Plane, PlaneText, PolyLine, Ring, Segment, fmt, usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, OnOff, Panel, PanelGrid, SeriesDot, ToolRow, WideOnly } from './shared'
import { faceQuad, type P3 } from './vec3'
import { levelPoints, levelPointsRotating } from './math-ch05'
import {
  analyzeForm,
  bowl6,
  dome6,
  directionValue,
  evalPoly,
  F61_BOWL_LEVELS,
  F61_DOME_LEVELS,
  F61_PLANE_Z,
  F61_SADDLE_LEVELS,
  F62_CRITICAL,
  F62_LEVELS,
  F63,
  F63_LEVELS,
  F64_CANDIDATES,
  F64_LEVELS,
  F64_RECT,
  F65_DATA,
  fitPoly,
  folium,
  I61_DEFAULT,
  I61_NEG_LEVELS,
  I61_POS_LEVELS,
  I61_PRESETS,
  LS_A_RANGE,
  LS_B_RANGE,
  LS_DEFAULT,
  LS_OUTLIER_Y4,
  LS_X,
  lsBest,
  lsD,
  lsOutOfRange,
  lsResiduals,
  lsSums,
  polyD,
  quadForm,
  rect6,
  residualSquare,
  saddle6,
  type Fn2,
} from './math-ch06'

const lv = (c: number) => (c < 0 ? `−${Math.abs(c)}` : `${c}`)
const Tag = ({ at, children, anchor = 'middle', offset = [0, 0] }: { at: Vec2; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; offset?: Vec2 }) => (
  <PlaneText at={at} anchor={anchor} offset={offset} className="fill-ink-muted text-[11px]">
    {children}
  </PlaneText>
)
const labelsOf = (pts: { level: number; at: Vec2 }[], offset: Vec2 = [0, -3]) =>
  pts.map(({ level, at }) => (
    <Tag key={level} at={at} offset={offset}>
      {lv(level)}
    </Tag>
  ))
const line3 = (pts: P3[], series: Scene3DLine['series'], width = 2.5, extra: Partial<Scene3DLine> = {}): Scene3DLine => ({ pts, series, width, ...extra })

/* ───────────────────────── f6-1 ───────────────────────── */

const F61_VIEW: [number, number] = [-38, 24]
const F61_COLS: { key: 'bowl' | 'dome' | 'saddle'; title: string; f: Fn2; levels: number[]; zRange: [number, number]; word: string; zText: string; hint?: string }[] = [
  { key: 'bowl', title: 'z = x² + y²', f: bowl6, levels: F61_BOWL_LEVELS, zRange: [0, 8], word: 'minimum', zText: 'z = 0', hint: 'values decrease' },
  { key: 'dome', title: 'z = 4 − x² − y²', f: dome6, levels: F61_DOME_LEVELS, zRange: [-4, 4], word: 'maximum', zText: 'z = 4', hint: 'values increase' },
  { key: 'saddle', title: 'z = x² − y²', f: saddle6, levels: F61_SADDLE_LEVELS, zRange: [-4, 4], word: 'saddle', zText: 'z = 0' },
]

function F61Column({ col }: { col: (typeof F61_COLS)[number] }) {
  const z0 = F61_PLANE_Z[col.key]
  const box = useMemo<[[number, number], [number, number], [number, number]]>(() => [[-2, 2], [-2, 2], col.zRange], [col.zRange])
  const surf = useMemo(() => surfaceQuads(col.f, [-2, 2], [-2, 2], 24, col.zRange), [col])
  const sq: P3[] = [[-1, -1, z0], [1, -1, z0], [1, 1, z0], [-1, 1, z0]]
  const quads = useMemo(() => [...surf.map((q) => ({ ...q, series: 'lib-c1' as const })), { ...faceQuad(sq[0], sq[1], sq[2], sq[3]), series: 'lib-c4' as const }], [surf]) // eslint-disable-line react-hooks/exhaustive-deps
  const lines: Scene3DLine[] = [line3([...sq, sq[0]], 'lib-c4', 2.5)]
  const labels: Scene3DLabel[] = [{ at: [0, 0, z0], text: `${col.word}, ${col.zText}`, series: 'lib-c3', offset: [10, col.key === 'dome' ? -10 : 18] }]
  const zeroLevel = useMemo(() => col.levels.filter((c) => (col.key === 'saddle' ? c === 0 : false)), [col])
  const rest = useMemo(() => col.levels.filter((c) => (col.key === 'saddle' ? c !== 0 : true)), [col])
  const pts = useMemo(
    () => (col.key === 'saddle' ? levelPoints(col.f, [-2, 2], [-2, 2], rest, [0, 0], (c) => (c > 0 ? 12 : 78)) : levelPointsRotating(col.f, [-2, 2], [-2, 2], rest, [0, 0], [28, 62])),
    [col, rest],
  )
  return (
    <Panel title={col.title}>
      <Scene3D
        view={F61_VIEW}
        bounds={box}
        label={`Graph of ${col.title} over −2 ≤ x, y ≤ 2 with the horizontal tangent plane z = ${z0} drawn as the square [−1, 1]² at its critical point (0, 0): a ${col.word}`}
        quads={quads}
        quadOpacity={0.26}
        quadStroke="none"
        lines={lines}
        dots={[{ at: [0, 0, z0], series: 'lib-c3', r: 5.5 }]}
        labels={labels}
        maxHeight={260}
        aspectPad={20}
      />
      <Plane x={[-2, 2]} y={[-2, 2]} tickStep={1} maxHeight={240} label={`Level curves of ${col.title}${col.key === 'saddle' ? '; the level 0 is the pair of lines y = x and y = −x crossing at the critical point' : '; circles around the critical point'}`}>
        <ContourLines f={col.f} levels={rest} series="lib-c1" width={1.75} cells={120} />
        {zeroLevel.length ? <ContourLines f={col.f} levels={zeroLevel} series="lib-c4" width={3.5} cells={120} /> : null}
        {labelsOf(pts)}
        {col.key === 'saddle' ? (
          <Tag at={[1.5, -1.5]} anchor="start" offset={[6, 14]}>
            f = 0
          </Tag>
        ) : null}
        {col.hint ? (
          <>
            <Arrow from={[-1.95, 0.45]} to={[-1.0, 0.45]} series="lib-c2" width={2} />
            <PlaneText at={[-1.95, 0.8]} anchor="start" series="lib-c2">
              {col.hint}
            </PlaneText>
          </>
        ) : null}
        <SeriesDot at={[0, 0]} series="lib-c3" r={4.5} />
        <PlaneText at={[0, 0]} anchor="middle" offset={[0, 24]} series="lib-c3">
          {`${col.word}, ${col.zText}`}
        </PlaneText>
      </Plane>
    </Panel>
  )
}

function F61Fig() {
  return (
    <Fig
      id="f6-1"
      number="6.1"
      title="A bowl, a dome and a saddle all have a horizontal tangent plane at the origin."
      note="Top row: the graphs of x² + y², 4 − x² − y² and x² − y² with the horizontal tangent plane at the origin. Bottom row: their level curves. Only the labels distinguish the bowl from the dome; the saddle is recognized by the crossing level lines through the critical point."
    >
      <PanelGrid cols={3}>
        {F61_COLS.map((c) => (
          <F61Column key={c.key} col={c} />
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">surfaces and level curves (each labelled with its value)</LegendItem>
        <LegendItem series="lib-c4">the horizontal tangent plane at the critical point (the square [−1, 1]²), and the zero level of the saddle</LegendItem>
        <LegendItem series="lib-c3">the critical point (0, 0): minimum z = 0, maximum z = 4, saddle z = 0</LegendItem>
        <LegendItem series="lib-c2">arrows towards the centre: values decrease (bowl) and increase (dome)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f6-2 ───────────────────────── */

function F62Fig() {
  const [lo, hi] = [-3, 4.5]
  const rest = useMemo(() => F62_LEVELS.filter((c) => c !== 0), [])
  const pts = useMemo(() => levelPointsRotating(folium, [-3, 4.5], [-3, 4.5], rest, [2, 2], [25, 145, 265, 85]), [rest])
  return (
    <Fig
      id="f6-2"
      number="6.2"
      title="The level curve through a saddle crosses itself; level curves around a minimum are small loops."
      note="Level curves of x³ + y³ − 6xy. The curve f = 0 crosses itself at the origin, the signature of a saddle, and the level curves near (2, 2) are closed loops shrinking to the minimum value −8."
    >
      <Plane x={[lo, hi]} y={[lo, hi]} tickStep={1} maxHeight={520} label="Level curves of f = x³ + y³ − 6xy on −3 ≤ x, y ≤ 4.5: the level f = 0 is a loop in the first quadrant from the origin to its tip at (3, 3) plus two branches along the axes approaching the asymptote x + y = −2, crossing itself at the saddle (0, 0); closed loops around the minimum (2, 2) where f = −8">
        <PolyLine pts={[[lo, 1], [hi, -6.5]]} series="lib-c4" width={1.25} dashed />
        <ContourLines f={folium} levels={rest} series="lib-c1" width={1.75} cells={260} />
        <ContourLines f={folium} levels={[0]} series="lib-c4" width={3.5} cells={260} />
        {labelsOf(pts)}
        <PlaneText at={[3, 3]} anchor="start" offset={[8, -6]} series="lib-c4">
          f = 0
        </PlaneText>
        <WideOnly min={460}>
          <PlaneText at={[-1.2, -0.9]} anchor="start" offset={[0, 0]} className="fill-ink-muted text-[12px]">
            level curve crosses itself
          </PlaneText>
        </WideOnly>
        {F62_CRITICAL.map(({ at, kind }) => (
          <SeriesDot key={kind} at={at} series="lib-c3" r={5.5} />
        ))}
        <WideOnly min={460}>
          <PlaneText at={[0, 0]} anchor="start" offset={[10, 26]} series="lib-c3">
            (0, 0): saddle, f = 0
          </PlaneText>
          <PlaneText at={[2, 2]} anchor="start" offset={[10, 30]} series="lib-c3">
            (2, 2): minimum, f = −8
          </PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">level curves for f = −7.9, −7.5, −7, −6, −4, −2, 2, 4, 8, 16 (labelled with their values)</LegendItem>
        <LegendItem series="lib-c4">the zero level f = 0 (thick) and the asymptote x + y = −2 (dashed)</LegendItem>
        <LegendItem series="lib-c3">critical points (0, 0): saddle, f = 0, and (2, 2): minimum, f = −8</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i6-1 ───────────────────────── */

const SIDE = 2

function I61Fig() {
  const [a, setA] = useState(I61_DEFAULT.a)
  const [b, setB] = useState(I61_DEFAULT.b)
  const [c, setC] = useState(I61_DEFAULT.c)
  const [theta, setTheta] = useState(I61_DEFAULT.theta)
  const an = useMemo(() => analyzeForm(a, b, c), [a, b, c])
  const w = useMemo(() => quadForm(a, b, c), [a, b, c])
  const levels = useMemo(() => [...I61_POS_LEVELS, ...I61_NEG_LEVELS], [])
  const wTheta = directionValue(a, b, c, theta)
  const t = (theta * Math.PI) / 180
  const identicallyZero = an.kind === 'zero'
  const reset = () => {
    setA(I61_DEFAULT.a)
    setB(I61_DEFAULT.b)
    setC(I61_DEFAULT.c)
    setTheta(I61_DEFAULT.theta)
  }
  const preset = (p: { a: number; b: number; c: number }) => {
    setA(p.a)
    setB(p.b)
    setC(p.c)
  }
  return (
    <Fig
      id="i6-1"
      number="6.3"
      kind="Interactive"
      title="Explore the quadratic form w = ax² + bxy + cy² and its classification."
      note="Left: level curves of w = ax² + bxy + cy², with the zero set thick. Right: the value of w on the unit circle as a function of direction. The direction graph never crosses zero for a minimum or maximum and crosses it four times for a saddle; at 4ac − b² = 0 it just touches zero."
    >
      <PanelGrid cols={2}>
        <Panel title="Level curves (solid: positive, dashed: negative)">
          <Plane x={[-SIDE, SIDE]} y={[-SIDE, SIDE]} tickStep={1} maxHeight={340} label={`Level curves of w = ${fmt(a, 1)}x² + ${fmt(b, 1)}xy + ${fmt(c, 1)}y² on −2 ≤ x, y ≤ 2, classified as ${an.label}; the ray at ${fmt(theta, 0)} degrees is marked`}>
            {identicallyZero ? null : (
              <>
                <ContourLines f={w} levels={levels} dashedLevels={I61_NEG_LEVELS} series="lib-c1" width={1.75} cells={110} />
                {an.zeroLines.map((l) => {
                  const n = Math.hypot(...l.dir)
                  const u: Vec2 = [(3 * l.dir[0]) / n, (3 * l.dir[1]) / n]
                  return <PolyLine key={l.eq} pts={[[-u[0], -u[1]], u]} series="lib-c4" width={3.5} />
                })}
              </>
            )}
            <Arrow from={[0, 0]} to={[1.85 * Math.cos(t), 1.85 * Math.sin(t)]} series="lib-c3" width={2.5} />
            <SeriesDot at={[0, 0]} series="lib-c3" r={4.5} />
          </Plane>
        </Panel>
        <Panel title="w on the unit circle against the direction θ">
          {identicallyZero ? (
            <p className="text-sm text-ink-muted">w is identically 0, so there is no graph to draw.</p>
          ) : (
            <Plane x={[0, 360]} y={[-an.graphRange, an.graphRange]} equal={false} aspect={0.75} maxHeight={340} tickStep={[60, Math.max(1, Math.round(an.graphRange / 3))]} axisLabels={['θ (degrees)', 'w']} label={`The value of w(cos θ, sin θ) for θ from 0 to 360 degrees; at θ = ${fmt(theta, 0)} it is ${fmt(wTheta, 3)}`}>
              <Segment a={[0, 0]} b={[360, 0]} dashed />
              <FnPlot f={(d) => directionValue(a, b, c, d)} series="lib-c2" samples={360} width={2.75} />
              <SeriesDot at={[theta, wTheta]} series="lib-c3" r={5} />
            </Plane>
          )}
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <ControlGrid max={2}>
          <SliderField label="a" value={a} min={-5} max={5} step={0.1} onChange={setA} format={(v) => fmt(v, 1)} />
          <SliderField label="b" value={b} min={-5} max={5} step={0.1} onChange={setB} format={(v) => fmt(v, 1)} />
          <SliderField label="c" value={c} min={-5} max={5} step={0.1} onChange={setC} format={(v) => fmt(v, 1)} />
          <SliderField label="θ" value={theta} min={0} max={360} step={1} unit="degrees" onChange={setTheta} format={(v) => fmt(v, 0)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Presets">
        <ActionButton onClick={() => preset(I61_PRESETS.minimum)}>minimum (2, 6, 5)</ActionButton>
        <ActionButton onClick={() => preset(I61_PRESETS.saddle)}>saddle (1, 4, 3)</ActionButton>
        <ActionButton onClick={() => preset(I61_PRESETS.degenerate)}>degenerate (1, 2, 1)</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p>
          A = 2a = {fmt(an.A, 2)}, B = b = {fmt(an.B, 2)}, C = 2c = {fmt(an.C, 2)}
        </p>
        <p>
          AC − B² = 4ac − b² = {fmt(an.disc, 2)}
        </p>
        <p className="font-semibold" style={{ color: 'var(--lib-c3)' }}>
          classification: {an.label}
        </p>
        {an.note ? <p>{an.note}</p> : null}
        {an.completed ? <p>{an.completed}</p> : null}
        {an.zeroLines.length ? (
          <p>
            zero lines: {an.zeroLines.map((l) => `${l.eq} (directions ${fmt(l.angles[0], 2)}° and ${fmt(l.angles[1], 2)}°)`).join(' and ')}
          </p>
        ) : identicallyZero ? null : (
          <p className="text-ink-muted">no zero lines: w has one sign everywhere except at the origin</p>
        )}
        <p>
          w(cos θ, sin θ) = {fmt(wTheta, 3)} at θ = {fmt(theta, 0)}°
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">level curves w = ±0.5, ±1, ±2, ±4</LegendItem>
        <LegendItem series="lib-c4">the zero set (thick), where w vanishes</LegendItem>
        <LegendItem series="lib-c2">w(cos θ, sin θ) against θ</LegendItem>
        <LegendItem series="lib-c3">the current direction θ: the ray from the origin and the marker on the curve</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f6-3 ───────────────────────── */

const F63_NEG = F63_LEVELS.filter((c) => c < 0)

function F63Fig() {
  return (
    <Fig
      id="f6-3"
      number="6.4"
      title="Three functions with the same second derivatives at the origin and three different behaviours."
      note="Each panel shows level curves near a degenerate critical point at the origin. The quadratic part x² is the same in all three, so the second derivative test cannot distinguish them; the behaviour along the y-axis (insets) is decided by the fourth- or third-order term."
    >
      <p className="mb-3 text-sm font-semibold text-ink">A = 2, B = 0, C = 0, AC − B² = 0 for all three</p>
      <PanelGrid cols={3}>
        {F63.map((p) => (
          <Panel key={p.title} title={p.title}>
            <Plane x={[-1.5, 1.5]} y={[-1.5, 1.5]} tickStep={0.5} maxHeight={260} label={`Level curves of ${p.title.split(':')[0]} on −1.5 ≤ x, y ≤ 1.5 at the levels −0.5, −0.2, −0.05, 0, 0.05, 0.2, 0.5, 1; the origin is marked`}>
              <ContourLines f={p.f} levels={F63_LEVELS.filter((c) => c !== 0)} dashedLevels={F63_NEG} series="lib-c1" width={1.75} cells={160} />
              <ContourLines f={p.f} levels={[0]} series="lib-c4" width={3.5} cells={160} />
              <SeriesDot at={[0, 0]} series="lib-c3" r={4.5} />
            </Plane>
            <div className="mt-3">
              <p className="label-mono mb-1 text-ink-muted">Along the y-axis: {p.insetLabel}</p>
              <Plane x={[-1.5, 1.5]} y={p.yRange} equal={false} aspect={0.45} maxHeight={150} tickStep={[0.5, 2]} axisLabels={['y', `z`]} label={`The restriction to the y-axis of ${p.title.split(':')[0]}: z = ${p.insetLabel} for −1.5 ≤ y ≤ 1.5`}>
                <FnPlot f={p.inset} series="lib-c2" width={2.5} />
                <SeriesDot at={[0, 0]} series="lib-c3" r={4} />
              </Plane>
            </div>
          </Panel>
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">level curves at −0.5, −0.2, −0.05 (dashed), 0.05, 0.2, 0.5, 1 (solid)</LegendItem>
        <LegendItem series="lib-c4">the zero level (thick): empty except the origin for x² + y⁴, the parabolas x = ±y² for x² − y⁴, the cusp curve for x² + y³</LegendItem>
        <LegendItem series="lib-c2">the inset curves y⁴, −y⁴ and y³ along the y-axis</LegendItem>
        <LegendItem series="lib-c3">the origin</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f6-4 ───────────────────────── */

function OutsideShade() {
  const { sx, sy, domain } = usePlane()
  const [x0, x1] = F64_RECT.x
  const [y0, y1] = F64_RECT.y
  const outer = `M${sx(domain.x[0])},${sy(domain.y[0])}H${sx(domain.x[1])}V${sy(domain.y[1])}H${sx(domain.x[0])}Z`
  const inner = `M${sx(x0)},${sy(y0)}H${sx(x1)}V${sy(y1)}H${sx(x0)}Z`
  return <path d={`${outer}${inner}`} fillRule="evenodd" className="fill-ink" fillOpacity={0.1} stroke="none" />
}

function F64Fig() {
  const pts = useMemo(() => levelPointsRotating(rect6, [-0.3, 3.3], [-0.3, 2.3], F64_LEVELS, [1, 1], [20, 200, 110, 290, 340, 160, 70, 250]), [])
  const [x0, x1] = F64_RECT.x
  const [y0, y1] = F64_RECT.y
  const off: Record<string, { anchor: 'start' | 'middle' | 'end'; offset: Vec2 }> = {
    '1,1': { anchor: 'middle', offset: [0, 22] },
    '0,0.5': { anchor: 'start', offset: [9, 4] },
    '2,2': { anchor: 'middle', offset: [0, -10] },
    '0,0': { anchor: 'start', offset: [8, -8] },
    '3,0': { anchor: 'end', offset: [-8, -8] },
    '0,2': { anchor: 'start', offset: [8, 16] },
    '3,2': { anchor: 'end', offset: [-8, 16] },
  }
  return (
    <Fig
      id="f6-4"
      number="6.5"
      title="The global extremes on a rectangle are found among interior critical points, edge extremes and corners."
      note="Level curves of x² − 2xy + 2y² − 2y on the rectangle. Dots mark every candidate: the interior critical point, the extremes of f along each edge, and the four corners. Comparing their values gives the global maximum at the corner (3, 0) and the global minimum at (1, 1)."
    >
      <Plane x={[-0.3, 3.3]} y={[-0.3, 2.3]} tickStep={1} maxHeight={460} label="Level curves of f = x² − 2xy + 2y² − 2y on the rectangle 0 ≤ x ≤ 3, 0 ≤ y ≤ 2 (the outside is greyed) with seven candidate points: (1, 1) value −1, (0, 1/2) value −0.5, (2, 2) value 0, and the corners (0, 0) value 0, (3, 0) value 9, (0, 2) value 4, (3, 2) value 1; the global maximum 9 is at (3, 0) and the global minimum −1 at (1, 1)">
        <ContourLines f={rect6} levels={F64_LEVELS} series="lib-c1" width={1.75} cells={180} />
        {labelsOf(pts)}
        <OutsideShade />
        <PolyLine pts={[[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]]} series="lib-c4" width={3.5} />
        {F64_CANDIDATES.map((cd) => {
          const k = `${cd.at[0]},${cd.at[1]}`
          return (
            <g key={k}>
              <SeriesDot at={cd.at} series="lib-c3" r={5} />
              <PlaneText at={cd.at} anchor={off[k].anchor} offset={off[k].offset} series="lib-c3">
                {lv(cd.f)}
              </PlaneText>
            </g>
          )
        })}
        <Ring at={[3, 0]} series="lib-c3" r={11} width={2.5} />
        <PlaneText at={[3, 0]} anchor="end" offset={[-14, -24]} series="lib-c3">
          global max 9
        </PlaneText>
        <Ring at={[1, 1]} series="lib-c3" r={11} width={2.5} />
        <PlaneText at={[1, 1]} anchor="middle" offset={[0, 40]} series="lib-c3">
          global min −1
        </PlaneText>
      </Plane>
      <Lines>
        <p className="text-ink-muted">
          Candidates: (1, 1) → −1 interior critical point; (0, ½) → −0.5 minimum on the left edge, where the level −0.5 touches the edge (f_y = 0); (2, 2) → 0 minimum on the top edge, where the level 0 touches it (fₓ = 0); corners (0, 0) → 0, (3, 0) → 9, (0, 2) → 4, (3, 2) → 1.
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">level curves −0.9, −0.5, 0, 1, 2, 4, 6, 8 (labelled), drawn also outside the rectangle (greyed)</LegendItem>
        <LegendItem series="lib-c4">the rectangle 0 ≤ x ≤ 3, 0 ≤ y ≤ 2</LegendItem>
        <LegendItem series="lib-c3">the seven candidate points with their values; rings mark the global maximum and minimum</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i6-2 ───────────────────────── */

const outOfRangeNote = 'best-fit slope/intercept outside slider range'

function I62Fig() {
  const [a, setA] = useState(LS_DEFAULT.a)
  const [b, setB] = useState(LS_DEFAULT.b)
  const [ys, setYs] = useState<number[]>([...LS_DEFAULT.y])
  const [squares, setSquares] = useState(true)
  const [showBest, setShowBest] = useState(false)
  const best = useMemo(() => lsBest(ys), [ys])
  const sums = useMemo(() => lsSums(ys), [ys])
  const res = useMemo(() => lsResiduals(a, b, ys), [a, b, ys])
  const D = useMemo(() => lsD(a, b, ys), [a, b, ys])
  const ybar = sums.sy / 4
  const reset = () => {
    setA(LS_DEFAULT.a)
    setB(LS_DEFAULT.b)
    setYs([...LS_DEFAULT.y])
    setSquares(true)
    setShowBest(false)
  }
  const setY = (i: number, v: number) => setYs((cur) => cur.map((y, k) => (k === i ? Math.round(Math.min(12, Math.max(-2, v)) * 10) / 10 : y)))
  const bestOut = lsOutOfRange(best.a, best.b)
  const x0 = 0
  const x1 = 5
  return (
    <Fig
      id="i6-2"
      number="6.6"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Be the least-squares algorithm: move the line and watch the total area of the residual squares."
      note="Four measurements with a trial line y = ax + b. Each shaded square has side equal to a vertical deviation, so D(a, b) is the total shaded area. The least-squares line minimizes that area; dragging one point shows how strongly a single large deviation influences the fit."
    >
      <PanelGrid cols={2}>
        <Panel title="Drag the four points up and down">
          <Plane x={[0, 5]} y={[-2, 12]} tickStep={1} maxHeight={440} axisLabels={['x', 'y']} label={`Four data points at x = 1, 2, 3, 4 with heights ${ys.map((v) => fmt(v, 1)).join(', ')}, the trial line y = ${fmt(a, 2)}x + ${fmt(b, 2)} and the squares on the vertical deviations; the total area D is ${fmt(D, 3)}`}>
            {squares
              ? LS_X.map((_, i) => <PolyLine key={`sq${i}`} pts={[...residualSquare(i, a, b, ys), residualSquare(i, a, b, ys)[0]]} series="lib-c4" width={1.25} />)
              : null}
            {squares ? LS_X.map((_, i) => <SquareFill key={`f${i}`} i={i} a={a} b={b} ys={ys} />) : null}
            {showBest ? <PolyLine pts={[[x0, best.b], [x1, best.a * x1 + best.b]]} series="lib-c3" width={2.5} dashed /> : null}
            <PolyLine pts={[[x0, b], [x1, a * x1 + b]]} series="lib-c2" width={3} />
            {LS_X.map((x, i) => (
              <PolyLine key={`r${i}`} pts={[[x, a * x + b], [x, ys[i]]]} series="lib-c4" width={2} />
            ))}
            <PolyLine pts={[[2.5 - 0.12, ybar], [2.5 + 0.12, ybar]]} series="lib-c3" width={2} />
            <PolyLine pts={[[2.5, ybar - 0.35], [2.5, ybar + 0.35]]} series="lib-c3" width={2} />
            {LS_X.map((x, i) => (
              <DragPoint key={`p${i}`} at={[x, ys[i]]} onChange={(p) => setY(i, p[1])} label={`Data point ${i + 1} (x = ${x}), vertical only`} series="lib-c1" snap={0.1} step={0.1} />
            ))}
          </Plane>
        </Panel>
        <div className="min-w-0">
          <ControlGrid max={1}>
            <SliderField label="Slope a" value={a} min={LS_A_RANGE[0]} max={LS_A_RANGE[1]} step={0.05} onChange={setA} format={(v) => fmt(v, 2)} />
            <SliderField label="Intercept b" value={b} min={LS_B_RANGE[0]} max={LS_B_RANGE[1]} step={0.05} onChange={setB} format={(v) => fmt(v, 2)} />
          </ControlGrid>
          <ToolRow>
            <OnOff label="Show squares" value={squares} onChange={setSquares} />
            <OnOff label="Show best-fit line" value={showBest} onChange={setShowBest} />
          </ToolRow>
          <ButtonRow label="Actions">
            <ActionButton onClick={() => { setA(best.a); setB(best.b) }}>Best fit</ActionButton>
            <ActionButton onClick={() => setY(3, LS_OUTLIER_Y4)}>Outlier</ActionButton>
            <ResetButton onClick={reset} />
          </ButtonRow>
          <Lines>
            <p>D(a, b) = {fmt(D, 3)}</p>
            <p>residuals: {res.map((r) => fmt(r, 3)).join(', ')}</p>
            <p>
              best fit: a* = {fmt(best.a, 3)}, b* = {fmt(best.b, 3)}, D_min = {fmt(best.dMin, 3)}
            </p>
            <p>
              Σx = {sums.sx}, Σx² = {sums.sxx}, Σy = {fmt(sums.sy, 3)}, Σxy = {fmt(sums.sxy, 3)}
            </p>
            <p>centroid (2.5, {fmt(ybar, 3)})</p>
            {best.collinear ? (
              <>
                <p>D_min = 0 (the data are collinear)</p>
                <p className="text-ink-muted">ratio undefined: the best line fits exactly</p>
              </>
            ) : (
              <p>your D is {fmt(D / best.dMin, 2)} times the minimum</p>
            )}
            {bestOut ? <p className="text-ink-muted">{outOfRangeNote}</p> : null}
          </Lines>
        </div>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">the data points (draggable vertically)</LegendItem>
        <LegendItem series="lib-c2">your line y = ax + b</LegendItem>
        <LegendItem series="lib-c4">vertical deviations and the squares built on them</LegendItem>
        <LegendItem series="lib-c3">the best-fit line (dashed, when shown) and the centroid (cross)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/** Translucent fill of a residual square (the outline is drawn separately as a polyline). */
function SquareFill({ i, a, b, ys }: { i: number; a: number; b: number; ys: number[] }) {
  const { sx, sy } = usePlane()
  const pts = residualSquare(i, a, b, ys)
  return <polygon points={pts.map((p) => `${sx(p[0])},${sy(p[1])}`).join(' ')} style={{ fill: 'var(--lib-c4)', fillOpacity: 0.18 }} stroke="none" />
}

/* ───────────────────────── f6-5 ───────────────────────── */

function VSeg({ x, y0, y1, series, dash }: { x: number; y0: number; y1: number; series: Series; dash: string }) {
  const { sx, sy } = usePlane()
  return <line x1={sx(x)} x2={sx(x)} y1={sy(y0)} y2={sy(y1)} style={{ stroke: `var(--${series})` }} strokeWidth={2} strokeDasharray={dash} strokeLinecap="round" />
}

function F65Fig() {
  const line = fitPoly(F65_DATA, 1)!
  const par = fitPoly(F65_DATA, 2)!
  const dLine = polyD(line, F65_DATA)
  const dPar = polyD(par, F65_DATA)
  return (
    <Fig
      id="f6-5"
      number="6.7"
      title="The best line cannot follow a dip; the least-squares parabola can."
      note="The same four points fitted by the least-squares line and by the least-squares parabola. Vertical segments show the deviations. Both are least-squares fits, but the parabola's family can bend, and its total squared deviation is 46 times smaller."
    >
      <Plane x={[-1.5, 2.5]} y={[0, 6.5]} tickStep={1} maxHeight={440} axisLabels={['x', 'y']} label={`Four data points (−1, 5), (0, 2), (1, 1), (2, 4) with the least-squares line y = −0.4x + 3.2 (total squared deviation ${fmt(dLine, 1)}) and the least-squares parabola y = 1.7 − 1.9x + 1.5x² (total squared deviation ${fmt(dPar, 1)})`}>
        <FnPlot f={(x) => evalPoly(line, x)} series="lib-c2" width={3} />
        <FnPlot f={(x) => evalPoly(par, x)} series="lib-c3" width={3} />
        {F65_DATA.map(([x, y]) => (
          <g key={x}>
            <VSeg x={x} y0={y} y1={evalPoly(line, x)} series="lib-c2" dash="6 4" />
            <VSeg x={x + 0.04} y0={y} y1={evalPoly(par, x)} series="lib-c3" dash="2 4" />
          </g>
        ))}
        {F65_DATA.map(([x, y]) => (
          <SeriesDot key={`d${x}`} at={[x, y]} series="lib-c1" r={5.5} />
        ))}
      </Plane>
      <Lines>
        <p>
          best line y = {fmt(line[1], 1)}x + {fmt(line[0], 1)}: D = {fmt(dLine, 1)}. Best parabola y = {fmt(par[0], 1)} − {fmt(Math.abs(par[1]), 1)}x + {fmt(par[2], 1)}x²: D = {fmt(dPar, 1)}.
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the data (−1, 5), (0, 2), (1, 1), (2, 4)</LegendItem>
        <LegendItem series="lib-c2">best line, D = 9.2, deviations dashed</LegendItem>
        <LegendItem series="lib-c3">best parabola, D = 0.2, deviations dotted</LegendItem>
      </LegendList>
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
    case 'i6-1':
      return <I61Fig />
    case 'f6-3':
      return <F63Fig />
    case 'f6-4':
      return <F64Fig />
    case 'i6-2':
      return <I62Fig />
    case 'f6-5':
      return <F65Fig />
    default:
      return null
  }
}
