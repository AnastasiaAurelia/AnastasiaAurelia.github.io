import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ContourLines, Scene3D, type Scene3DLine } from '@/components/library/surface-kit'
import {
  ActionButton,
  AngleArc,
  Arrow,
  ButtonRow,
  DragPoint,
  LegendItem,
  MatrixInput,
  MatrixView,
  ParamPlot,
  Plane,
  PlaneText,
  Poly,
  RightAngle,
  Segment,
  SeriesLine,
  StrictSliderField,
  fmt,
  usePlane,
  type Vec2,
} from '@/components/library/viz-kit'
import { contourSegments, rayHit } from '@/components/library/contour'
import { clippedCurve, paramQuads, surfaceQuads, type P3 } from '@/components/library/view3d'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import {
  A131,
  B131,
  contourLevels131,
  critical133,
  ellipsoidAxes,
  ellipsoidPoint,
  energy,
  explorer131,
  F132_CLIP,
  F132_DOMAIN,
  F132_GRID,
  F132_PANELS,
  F132_VIEW,
  F133_LABEL_RAYS,
  F133_LEVELS,
  F133_SADDLE_LEVEL,
  F133_WINDOW,
  f133,
  I131_DEFAULT,
  I131_PRESETS,
  I131_RANGE,
  I132_PRESETS,
  I132_S_RANGE,
  imageEllipse,
  mirrorEdit,
  panel131,
  shift132,
  signParts,
  sym2,
  type Explorer131,
} from './math-ch13'

const useCompact = (): boolean => usePlane().width < 460
const polar = (deg: number, r = 1): Vec2 => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)]
const mult = (v: Vec2, s: number): Vec2 => [v[0] * s, v[1] * s]

/* ───────────────────────── f13-1 ───────────────────────── */

function Panel131Drawing({ symmetric }: { symmetric: boolean }) {
  const m = symmetric ? A131 : B131
  const p = useMemo(() => panel131(m), [m])
  const ell = useMemo(() => imageEllipse(m, 240), [m])
  const [q1, q2] = p.vectors
  const [u1, u2] = p.axisUnit
  return (
    <>
      <ParamPlot p={(t) => [Math.cos(t), Math.sin(t)]} t={[0, 2 * Math.PI]} muted width={1.25} />
      <Poly pts={ell} series="lib-c3" opacity={0.08} width={2} />
      <SeriesLine p={[0, 0]} d={q1} series="lib-c1" dashed width={1.75} label={`λ = ${p.values[0]}`} labelAt={0.93} labelAnchor="end" labelOffset={[-6, -8]} />
      <SeriesLine p={[0, 0]} d={q2} series="lib-c2" dashed width={1.75} label={`λ = ${p.values[1]}`} labelAt={0.93} labelAnchor="end" labelOffset={[-6, 14]} />
      {symmetric ? (
        <>
          <Arrow to={mult(q1, p.values[0])} series="lib-c1" width={3} label="length 6" labelOffset={[8, 16]} />
          <Arrow to={mult(q2, p.values[1])} series="lib-c2" width={3} label="length 1" labelOffset={[8, 14]} />
          <RightAngle a={q1} b={q2} size={0.45} />
        </>
      ) : (
        <>
          <Segment a={mult(u1, -p.sigma[0])} b={mult(u1, p.sigma[0])} className="stroke-ink-muted" width={1.25} />
          <Segment a={mult(u2, -p.sigma[1])} b={mult(u2, p.sigma[1])} className="stroke-ink-muted" width={1.25} />
          <PlaneText at={mult(u2, p.sigma[1])} anchor="end" offset={[-8, -6]} className="fill-ink-muted text-[12px]">ellipse axes</PlaneText>
          <AngleArc from={(45 * Math.PI) / 180} sweep={(-p.between * Math.PI) / 180} r={1.3} series="lib-ink" width={1.5} arrow={false} />
          <PlaneText at={polar(45 - p.between / 2, 1.9)} anchor="start" offset={[4, 4]}>{fmt(p.between, 1)}°</PlaneText>
        </>
      )}
    </>
  )
}

function F131() {
  const a = useMemo(() => panel131(A131), [])
  const b = useMemo(() => panel131(B131), [])
  return (
    <Fig
      id="f13-1"
      number="13.1"
      title="A symmetric matrix stretches along perpendicular axes; a non-symmetric one does not."
      note="Each panel shows the unit circle and its image under a matrix. For the symmetric A (left) the image ellipse has its axes exactly along the perpendicular eigenvectors, with half-lengths 6 and 1, the eigenvalues. For the non-symmetric B (right) the eigenvectors are not perpendicular and do not point along the axes of the image ellipse."
    >
      <PanelGrid>
        <Panel title="symmetric A = [[5, 2], [2, 2]]" footer={<p>Eigenvectors (2, 1) at {fmt(a.deg[0])}° and (1, −2) at {fmt(a.deg[1])}°, perpendicular. Semi-axes {fmt(a.sigma[0], 3)} and {fmt(a.sigma[1], 3)}.</p>}>
          <Plane x={[-6.5, 6.5]} y={[-6.5, 6.5]} tickStep={1} maxHeight={420} label="Unit circle and its image ellipse under A = [[5, 2], [2, 2]]. The ellipse axes lie along the perpendicular eigenvector lines for eigenvalues 6 and 1, with half-lengths 6 and 1">
            <Panel131Drawing symmetric />
          </Plane>
        </Panel>
        <Panel title="non-symmetric B = [[4, 1], [2, 3]]" footer={<p>Eigenvectors (1, 1) at {fmt(b.deg[0])}° and (1, −2) at {fmt(b.deg[1])}°, {fmt(b.between, 1)}° apart. The ellipse axes ({fmt(b.sigma[0], 3)} at {fmt(b.axisDeg[0])}°, {fmt(b.sigma[1], 3)} at {fmt(b.axisDeg[1])}°) point elsewhere.</p>}>
          <Plane x={[-6.5, 6.5]} y={[-6.5, 6.5]} tickStep={1} maxHeight={420} label="Unit circle and its image ellipse under B = [[4, 1], [2, 3]]. The dashed eigenvector lines for eigenvalues 5 and 2 are 108.4 degrees apart and are not the axes of the ellipse">
            <Panel131Drawing symmetric={false} />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">dashed line / arrow: eigenvector for the larger eigenvalue</LegendItem>
        <LegendItem series="lib-c2">dashed line / arrow: eigenvector for the smaller eigenvalue</LegendItem>
        <LegendItem series="lib-c3">image of the unit circle (the thin grey circle)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f13-2 ───────────────────────── */

function F132Panel({ c, title, marker }: { c: number; title: string; marker: string }) {
  const data = useMemo(() => {
    const f = energy(2, 6, c)
    const s = sym2(2, 6, c)
    const quads = surfaceQuads(f, F132_DOMAIN, F132_DOMAIN, F132_GRID, F132_CLIP)
    const lines: Scene3DLine[] = []
    // Floor z = 0: faint grid every 0.5 plus the border.
    for (let t = -1.5; t <= 1.5001; t += 0.5) {
      lines.push({ pts: [[t, -1.5, 0], [t, 1.5, 0]], series: 'muted', width: 1, opacity: 0.35, under: true })
      lines.push({ pts: [[-1.5, t, 0], [1.5, t, 0]], series: 'muted', width: 1, opacity: 0.35, under: true })
    }
    const eig = [
      { v: s.v1!, series: 'lib-c1' as const },
      { v: s.v2!, series: 'lib-c2' as const },
    ]
    for (const { v, series } of eig) {
      const n = Math.hypot(v[0], v[1])
      const d: [number, number] = [v[0] / n, v[1] / n]
      const tm = 1.5 / Math.max(Math.abs(d[0]), Math.abs(d[1]))
      for (const run of clippedCurve(f, d, [-tm, tm], 120, F132_CLIP)) lines.push({ pts: run, series, width: 3 })
    }
    return { quads, lines, s }
  }, [c])
  return (
    <Panel
      title={title}
      footer={
        <p className="font-mono">
          λ = {fmt(data.s.l1, 3)}, {fmt(data.s.l2, 3)}; directions {fmt(data.s.deg1!)}° and {fmt(data.s.deg2!)}°
        </p>
      }
    >
      <Scene3D
        view={F132_VIEW}
        bounds={[F132_DOMAIN, F132_DOMAIN, F132_CLIP]}
        quads={data.quads}
        lines={data.lines}
        dots={[{ at: [0, 0, 0], series: 'lib-c4', r: 5.5 }]}
        labels={[{ at: [0, 0, 0], text: marker, series: 'lib-ink', anchor: 'middle', offset: [0, c === 18 ? 22 : -12] }]}
        maxHeight={300}
        label={`Surface z = 2x² + 12xy + ${c}y² over the square |x|, |y| ≤ 1.5, ${title.slice(title.indexOf(':') + 2)}. Heights are clipped to −10 ≤ z ≤ 30. The curves above the two eigenvector directions are drawn on it; the origin is marked as ${marker}`}
      />
    </Panel>
  )
}

function F132() {
  return (
    <Fig
      id="f13-2"
      number="13.3"
      title="Bowl, trough and saddle: the graph of 2x² + 12xy + cy² for c = 20, 18 and 7."
      note="Each panel graphs the energy f = 2x² + 12xy + cy² over the square |x|, |y| ≤ 1.5 (heights clipped to −10 ≤ z ≤ 30; clipped parts are not drawn). The coloured curves run along the eigenvector directions, where the surface is the parabola λ·(distance)². Positive definite gives a bowl, semidefinite a trough with a flat line, and indefinite a saddle that rises along one eigenvector and falls along the other."
    >
      <PanelGrid cols={3}>
        {F132_PANELS.map((p) => (
          <F132Panel key={p.c} c={p.c} title={p.title} marker={p.marker} />
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">curve above the eigenvector of the larger eigenvalue</LegendItem>
        <LegendItem series="lib-c2">curve above the eigenvector of the smaller eigenvalue (for c = 18 this is also the zero line x = −3y, where f = 0)</LegendItem>
        <LegendItem series="lib-c4">the origin; the faint grid is the base plane z = 0</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f13-3 ───────────────────────── */

function F133Drawing() {
  const compact = useCompact()
  const [mn, sd] = useMemo(() => critical133(), [])
  const labels = useMemo(
    () =>
      F133_LEVELS.map((lv) => {
        const key = String(lv)
        const ray = F133_LABEL_RAYS[key]
        if (ray === undefined) return null
        const segs = contourSegments(f133, F133_WINDOW.x, F133_WINDOW.y, 160, 160, lv)
        const at = rayHit(segs, [1, 1], ray)
        return at ? { lv, at } : null
      }).filter((v): v is { lv: number; at: [number, number] } => v !== null),
    [],
  )
  const dash = (c: typeof mn, d1: number, d2: number) => (
    <>
      <Segment a={[c.at[0] - 0.2 * polar(d1)[0], c.at[1] - 0.2 * polar(d1)[1]]} b={[c.at[0] + 0.2 * polar(d1)[0], c.at[1] + 0.2 * polar(d1)[1]]} dashed className="stroke-[var(--lib-c1)]" width={3} />
      <Segment a={[c.at[0] - 0.2 * polar(d2)[0], c.at[1] - 0.2 * polar(d2)[1]]} b={[c.at[0] + 0.2 * polar(d2)[0], c.at[1] + 0.2 * polar(d2)[1]]} dashed className="stroke-[var(--lib-c2)]" width={3} />
    </>
  )
  return (
    <>
      <ContourLines f={f133} levels={F133_LEVELS} heavy={[F133_SADDLE_LEVEL]} cells={160} heavyWidth={3.25} />
      {compact
        ? null
        : labels.map(({ lv, at }) => (
            <PlaneText key={lv} at={at} anchor="middle" offset={[0, 4]} className="fill-ink text-[11px]">
              {fmt(lv, 2).replace(/0$/, '')}
            </PlaneText>
          ))}
      {dash(mn, mn.s.deg1!, mn.s.deg2!)}
      {dash(sd, sd.s.deg1!, sd.s.deg2!)}
      <DotAt at={mn.at} label={compact ? '' : 'minimum'} labelOffset={[10, 18]} />
      <DotAt at={sd.at} label={compact ? '' : 'saddle'} labelOffset={[-10, -10]} anchor="end" />
    </>
  )
}

function DotAt({ at, label, labelOffset, anchor = 'start' }: { at: Vec2; label: string; labelOffset: Vec2; anchor?: 'start' | 'end' }) {
  const { sx, sy } = usePlane()
  return (
    <g>
      <circle cx={sx(at[0])} cy={sy(at[1])} r={5.5} style={{ fill: 'var(--lib-c4)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
      {label ? (
        <text x={sx(at[0]) + labelOffset[0]} y={sy(at[1]) + labelOffset[1]} textAnchor={anchor} className="fill-ink text-[12px] font-semibold" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
          {label}
        </text>
      ) : null}
    </g>
  )
}

function F133() {
  const [mn, sd] = useMemo(() => critical133(), [])
  return (
    <Fig
      id="f13-3"
      number="13.5"
      title="Level curves of f(x, y) = x³ + y² − 2xy − x: a minimum at (1, 1) and a saddle at (−1/3, −1/3)."
      note="Contours of f = x³ + y² − 2xy − x. Around the local minimum (1, 1) the contours are closed ovals, longest in the direction of the smaller Hessian eigenvalue; through the saddle (−1/3, −1/3) the contour at height 5/27 crosses itself. The local minimum is not a global one: f → −∞ as x → −∞."
    >
      <Plane x={F133_WINDOW.x} y={F133_WINDOW.y} tickStep={0.5} maxHeight={560} axisLabels={['x', 'y']} label="Level curves of f = x³ + y² − 2xy − x. Closed ovals surround the local minimum at (1, 1) where f = −1; the heavier contour at level 5/27 crosses itself at the saddle (−1/3, −1/3). Short dashed segments show the Hessian eigen-directions at both points">
        <F133Drawing />
      </Plane>
      <Lines>
        <p>Contour levels: {F133_LEVELS.map((v) => (Math.abs(v - F133_SADDLE_LEVEL) < 1e-12 ? '5/27 ≈ 0.185 (heavy)' : fmt(v, 2).replace(/0$/, ''))).join(', ')}.</p>
        <LegendList>
          <li>(1, 1): minimum, f = {fmt(mn.f, 0)}, H = [[6, −2], [−2, 2]] positive definite (eigenvalues {fmt(mn.s.l1, 2)}, {fmt(mn.s.l2, 2)})</li>
          <li>(−1/3, −1/3): saddle, f = 5/27, H = [[−2, −2], [−2, 2]] indefinite (eigenvalues ±{fmt(sd.s.l1, 2)})</li>
          <LegendItem series="lib-c1">dashed segment along the Hessian eigenvector of the larger eigenvalue (steep at the minimum; f rises at the saddle, direction {fmt(sd.s.deg1!, 1)}°)</LegendItem>
          <LegendItem series="lib-c2">dashed segment along the eigenvector of the smaller eigenvalue (shallow at the minimum; f falls at the saddle, direction {fmt(sd.s.deg2!, 1)}°)</LegendItem>
        </LegendList>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f13-4 ───────────────────────── */

function F134() {
  const data = useMemo(() => {
    const axes = ellipsoidAxes()
    const quads = paramQuads((th, ph) => ellipsoidPoint(axes, th, ph), [0, 2 * Math.PI], [0, Math.PI], 48, 24)
    const colour = ['lib-c1', 'lib-c4', 'lib-c2'] as const
    const lines: Scene3DLine[] = [
      { pts: [[-1.5, 0, 0], [1.5, 0, 0]], series: 'muted', width: 1.25, arrow: 'end' },
      { pts: [[0, -1.5, 0], [0, 1.5, 0]], series: 'muted', width: 1.25, arrow: 'end' },
      { pts: [[0, 0, -1.5], [0, 0, 1.5]], series: 'muted', width: 1.25, arrow: 'end' },
      ...axes.map((ax, k) => ({ pts: [ax.end.map((v) => -v) as P3, ax.end], series: colour[k], width: 3, arrow: 'both' as const })),
    ]
    return { axes, quads, lines }
  }, [])
  const names = ['λ = 2 − √2', 'λ = 2', 'λ = 2 + √2']
  return (
    <Fig
      id="f13-4"
      number="13.6"
      title="The ellipsoid 2x₁² + 2x₂² + 2x₃² − 2x₁x₂ − 2x₂x₃ = 1 and its principal axes."
      note="The surface xᵀKx = 1 for Lecture 27's matrix K. Its axes are the eigenvectors of K and its half-lengths are 1/√λ: the smallest eigenvalue 2 − √2 gives the longest axis, tilted toward x₂. A matrix with all eigenvalues equal would give a sphere."
    >
      <Scene3D
        view={[35, 20]}
        bounds={[[-1.5, 1.5], [-1.5, 1.5], [-1.5, 1.5]]}
        quads={data.quads}
        quadOpacity={0.35}
        quadStroke="muted"
        lines={data.lines}
        labels={[
          { at: [1.5, 0, 0], text: 'x₁', anchor: 'start', offset: [6, 4] },
          { at: [0, 1.5, 0], text: 'x₂', anchor: 'start', offset: [6, 4] },
          { at: [0, 0, 1.5], text: 'x₃', anchor: 'middle', offset: [0, -6] },
          { at: data.axes[0].end, text: 'major', series: 'lib-c1', anchor: 'start', offset: [6, -4] },
          { at: data.axes[1].end, text: 'middle', series: 'lib-c4', anchor: 'start', offset: [6, 4] },
          { at: data.axes[2].end, text: 'minor', series: 'lib-c2', anchor: 'start', offset: [6, 12] },
        ]}
        maxHeight={460}
        label="Perspective view of the ellipsoid xᵀKx = 1 for K = [[2, −1, 0], [−1, 2, −1], [0, −1, 2]], drawn semi-transparent, with its three perpendicular principal axes: the major axis of half-length 1.307, the middle axis 0.707 and the minor axis 0.541"
      />
      <LegendList>
        <li className="text-ink-muted">Each axis is drawn through the centre in both directions; the half-length is 1/√λ.</li>
        {data.axes.map((ax, k) => (
          <LegendItem key={k} series={(['lib-c1', 'lib-c4', 'lib-c2'] as const)[k]}>
            {['major', 'middle', 'minor'][k]} axis: {names[k]} ≈ {fmt(ax.lambda, 3)}, half-length {fmt(ax.halfLength, 3)}, direction ({ax.q.map((v) => fmt(v, 3)).join(', ')})
          </LegendItem>
        ))}
        <li className="text-ink-muted">Grey arrows: the coordinate axes x₁, x₂, x₃.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i13-1 ───────────────────────── */

function completedSquare(e: Explorer131): string {
  if (!e.pivots) return 'cannot complete the square on x when a = 0'
  const [sl, l] = signParts(e.pivots.multiplier)
  const [s2, d2] = signParts(e.pivots.d2)
  return `f = ${fmt(e.pivots.d1, 3)}(x ${sl} ${fmt(l, 3)}y)² ${s2} ${fmt(d2, 3)}y²`
}

function levelSetText(e: Explorer131): string {
  const L = e.levelSet
  switch (L.kind) {
    case 'ellipse':
      return `ellipse, semi-axes ${fmt(L.semi1, 3)} and ${fmt(L.semi2, 3)}, area ${fmt(L.area, 3)}`
    case 'circle':
      return `circle of radius ${fmt(L.radius, 3)}`
    case 'hyperbola':
      return `hyperbola, vertices at distance ${fmt(L.vertex, 3)} along ${L.vertexDeg === null ? '—' : fmt(L.vertexDeg)}°`
    case 'lines':
      return `two parallel lines at distance ${fmt(L.distance, 3)} from the origin`
    default:
      return 'empty: f is never 1'
  }
}

function I131() {
  const [a, setA] = useState(I131_DEFAULT.a)
  const [b, setB] = useState(I131_DEFAULT.b)
  const [c, setC] = useState(I131_DEFAULT.c)
  const [P, setP] = useState<Vec2>(I131_DEFAULT.P)
  const [showSquare, setShowSquare] = useState(true)
  const e = useMemo(() => explorer131(a, b, c, P), [a, b, c, P])
  const s = e.s
  const f = useMemo(() => energy(a, b, c), [a, b, c])
  const indefinite = e.verdict === 'indefinite'
  const levels = useMemo(() => contourLevels131(indefinite), [indefinite])
  const surf = useMemo(() => {
    const clip: [number, number] = [-20, 40]
    const dom: [number, number] = [-2, 2]
    const quads = surfaceQuads(f, dom, dom, 44, clip)
    const lines: Scene3DLine[] = []
    for (let t = -2; t <= 2.0001; t += 1) {
      lines.push({ pts: [[t, -2, 0], [t, 2, 0]], series: 'muted', width: 1, opacity: 0.3, under: true })
      lines.push({ pts: [[-2, t, 0], [2, t, 0]], series: 'muted', width: 1, opacity: 0.3, under: true })
    }
    for (const [v, series] of [[s.v1, 'lib-c1'], [s.v2, 'lib-c2']] as const) {
      if (!v) continue
      const n = Math.hypot(v[0], v[1])
      const d: [number, number] = [v[0] / n, v[1] / n]
      const tm = 2 / Math.max(Math.abs(d[0]), Math.abs(d[1]))
      for (const run of clippedCurve(f, d, [-tm, tm], 100, clip)) lines.push({ pts: run, series, width: 3 })
    }
    return { quads, lines, clip, dom }
  }, [f, s.v1, s.v2])
  const reset = () => {
    setA(I131_DEFAULT.a)
    setB(I131_DEFAULT.b)
    setC(I131_DEFAULT.c)
    setP(I131_DEFAULT.P)
    setShowSquare(true)
  }
  const MSG = 'entries must lie between −10 and 25'
  const field = (name: string, label: string, v: number, on: (x: number) => void) => (
    <StrictSliderField key={name} name="entries" message={MSG} label={label} value={v} min={I131_RANGE[0]} max={I131_RANGE[1]} step={0.5} onChange={on} format={(x) => fmt(x, 1)} />
  )
  const L = e.levelSet
  const mark = (p: boolean | null) => (p === null ? '— not available' : p ? '✓ passes' : '✗ fails')
  return (
    <Fig
      id="i13-1"
      number="13.4"
      kind="Interactive"
      title="Quadratic-form explorer: one symmetric 2 by 2 matrix, four tests, one picture."
      note="Choose the entries of a symmetric 2 by 2 matrix. Left: contours of f = ax² + 2bxy + cy² with the level f = 1 drawn heavy and the eigenvector axes dashed; right: the graph of f. The four tests in the table always agree, and the level-1 curve is an ellipse with half-lengths 1/√λ exactly when they pass."
    >
      <ControlGrid max={3}>
        {field('a', 'a', a, setA)}
        {field('b', 'b', b, setB)}
        {field('c', 'c', c, setC)}
      </ControlGrid>
      <ButtonRow label="Presets">
        {I131_PRESETS.map((p) => (
          <ActionButton
            key={p.id}
            pressed={a === p.a && b === p.b && c === p.c}
            onClick={() => {
              setA(p.a)
              setB(p.b)
              setC(p.c)
            }}
          >
            {p.label}
          </ActionButton>
        ))}
      </ButtonRow>
      <ButtonRow label="Options">
        <ActionButton pressed={showSquare} onClick={() => setShowSquare((v) => !v)}>show completed square</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-5">
        <PanelGrid>
          <Panel title="contours of f, level 1 heavy" footer={<p>Drag P (or focus it and use the arrow keys; Shift moves faster).</p>}>
            <Plane x={[-3, 3]} y={[-3, 3]} tickStep={1} maxHeight={440} label={`Contour plot of f = ${fmt(a, 1)}x² + ${fmt(2 * b, 1)}xy + ${fmt(c, 1)}y² for x and y between −3 and 3, verdict ${e.verdict}. Test point P = (${fmt(P[0])}, ${fmt(P[1])}) with f(P) = ${fmt(e.fP, 3)}`}>
              <ContourLines f={f} levels={levels} heavy={[1]} cells={90} />
              {indefinite && L.kind === 'hyperbola' && L.asymptoteDeg ? L.asymptoteDeg.map((d, i) => <SeriesLine key={i} p={[0, 0]} d={polar(d)} muted dashed width={1.25} />) : null}
              {!s.scalar && s.v1 ? <SeriesLine p={[0, 0]} d={s.v1} series="lib-c1" dashed width={1.75} label={`λ1 = ${fmt(s.l1, 3)}`} labelAt={0.9} labelAnchor="end" labelOffset={[-6, -8]} /> : null}
              {!s.scalar && s.v2 ? <SeriesLine p={[0, 0]} d={s.v2} series="lib-c2" dashed width={1.75} label={`λ2 = ${fmt(s.l2, 3)}`} labelAt={0.9} labelAnchor="end" labelOffset={[-6, 14]} /> : null}
              {L.kind === 'ellipse' && s.v1 && s.v2 ? (
                <>
                  <Arrow to={mult(unit(s.v1), L.semi1)} series="lib-c1" width={3} />
                  <Arrow to={mult(unit(s.v2), L.semi2)} series="lib-c2" width={3} />
                </>
              ) : null}
              <PlaneText at={P} anchor={P[0] > 1 ? 'end' : 'start'} offset={[P[0] > 1 ? -12 : 12, P[1] > 2 ? 18 : -12]}>{`f(P) = ${fmt(e.fP, 3)}`}</PlaneText>
              <DragPoint at={P} onChange={setP} label="Test point P" series="lib-c4" snap={0.05} step={0.05} shiftFactor={10} />
            </Plane>
          </Panel>
          <Panel title="graph of f" footer={<p>Heights clipped to −20 ≤ z ≤ 40; the faint grid is z = 0.</p>}>
            <Scene3D
              view={[-60, 30]}
              bounds={[surf.dom, surf.dom, surf.clip]}
              quads={surf.quads}
              lines={surf.lines}
              dots={[{ at: [0, 0, 0], series: 'lib-c4', r: 5 }]}
              maxHeight={440}
              label={`Graph of f = ${fmt(a, 1)}x² + ${fmt(2 * b, 1)}xy + ${fmt(c, 1)}y² over |x|, |y| ≤ 2, ${e.verdict}; heights outside −20 to 40 are not drawn. Curves above the eigenvector directions are coloured; the origin is a dot`}
            />
          </Panel>
        </PanelGrid>
      </div>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[20rem] border-collapse text-sm">
          <caption className="label-mono mb-2 text-left text-ink-muted">Four tests for positive definiteness</caption>
          <thead>
            <tr className="border-b border-line-strong text-left text-ink-muted">
              <th className="py-1 pr-3 font-normal">test</th>
              <th className="py-1 pr-3 font-normal">values</th>
              <th className="py-1 font-normal">result</th>
            </tr>
          </thead>
          <tbody aria-live="polite">
            <tr className="border-b border-line">
              <td className="py-1 pr-3">eigenvalues</td>
              <td className="py-1 pr-3 font-mono">{fmt(s.l1, 3)}, {fmt(s.l2, 3)}</td>
              <td className="py-1">{mark(e.tests[0].pass)}</td>
            </tr>
            <tr className="border-b border-line">
              <td className="py-1 pr-3">leading determinants</td>
              <td className="py-1 pr-3 font-mono">D1 = {fmt(e.D1, 3)}, D2 = {fmt(e.D2, 3)}</td>
              <td className="py-1">{mark(e.tests[1].pass)}</td>
            </tr>
            <tr className="border-b border-line">
              <td className="py-1 pr-3">pivots</td>
              <td className="py-1 pr-3 font-mono">{e.pivots ? `${fmt(e.pivots.d1, 3)}, ${fmt(e.pivots.d2, 3)}` : 'none (a = 0)'}</td>
              <td className="py-1">{mark(e.tests[2].pass)}</td>
            </tr>
            <tr>
              <td className="py-1 pr-3">energy at P</td>
              <td className="py-1 pr-3 font-mono">f(P) = {fmt(e.fP, 3)}</td>
              <td className="py-1">{mark(e.tests[3].pass)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 rounded-sm border border-line-strong px-4 py-2 text-base font-semibold text-ink" aria-live="polite">
        Verdict: {e.verdict}
        {e.detNotEnough ? <span className="block text-sm font-normal text-accent">det &gt; 0 is not enough: D2 = {fmt(e.D2, 3)} is positive but D1 = {fmt(e.D1, 3)} is not.</span> : null}
        {a === 0 && b !== 0 ? <span className="block text-sm font-normal text-ink-muted">With a = 0, D2 = −b² &lt; 0, so the matrix is indefinite.</span> : null}
      </p>
      <Lines mono>
        <p>λ1 = {fmt(s.l1, 3)}, λ2 = {fmt(s.l2, 3)}{s.scalar ? ' — every direction is an eigenvector' : `; directions ${fmt(s.deg1 ?? NaN)}° and ${fmt(s.deg2 ?? NaN)}°`}</p>
        <p>D1 = a = {fmt(e.D1, 3)}, D2 = ac − b² = {fmt(e.D2, 3)}</p>
        {e.pivots ? (
          <>
            <p>pivots: {fmt(e.pivots.d1, 3)}, {fmt(e.pivots.d2, 3)}{e.pivots.secondIsZero ? ' (no second pivot: singular)' : ''}</p>
            <p>multiplier b/a = {fmt(e.pivots.multiplier, 3)}</p>
          </>
        ) : (
          <p className="font-sans">no first pivot (a = 0): a row exchange would be needed; use eigenvalues</p>
        )}
        {showSquare ? <p>{completedSquare(e)}</p> : null}
        <p>f(P) = {fmt(e.fP, 3)} at P = ({fmt(P[0], 2)}, {fmt(P[1], 2)})</p>
        <p>level set f = 1: {levelSetText(e)}</p>
        {e.verdict.startsWith('zero') ? <p className="font-sans">zero matrix: f is 0 everywhere</p> : null}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">eigenvector for λ1 (larger) and its semi-axis</LegendItem>
        <LegendItem series="lib-c2">eigenvector for λ2 (smaller) and its semi-axis</LegendItem>
        <LegendItem series="lib-c4">test point P and the origin on the surface</LegendItem>
      </LegendList>
    </Fig>
  )
}

const unit = (v: Vec2): Vec2 => {
  const n = Math.hypot(v[0], v[1])
  return [v[0] / n, v[1] / n]
}

/* ───────────────────────── i13-2 ───────────────────────── */

function I132() {
  const [A, setA] = useState<number[][]>(I132_PRESETS[0].A)
  const [s, setS] = useState(0)
  const r = useMemo(() => shift132(A, s), [A, s])
  const reset = () => {
    setA(I132_PRESETS[0].A)
    setS(0)
  }
  const outside = r.eigenvalues.filter((l) => l < I132_S_RANGE[0] || l > I132_S_RANGE[1])
  const scale = r.pivots ? Math.min(20, Math.max(1, ...r.pivots.map((p) => Math.abs(p)))) * 1.25 : 1
  const MSG = 'the shift must lie between −4 and 6'
  const agree = r.positive !== null && r.positive === r.above
  const lineLabel = `Number line from −4 to 6 with the eigenvalues of A at ${r.eigenvalues.map((l) => fmt(l, 3)).join(', ')} and the shift s = ${fmt(s, 2)}`
  return (
    <Fig
      id="i13-2"
      number="13.2"
      kind="Interactive"
      title="Counting eigenvalues with pivots: slide the shift s and count the positive pivots of A − sI."
      note="The dots on the number line are the eigenvalues of A; the marker is the shift s. The bars are the pivots of A − sI. Whatever s you choose, the number of positive pivots equals the number of eigenvalues to the right of s, so sliding s and watching the count locates every eigenvalue with elimination alone."
    >
      <div className="mt-1">
        <Plane x={[-4.5, 6.5]} y={[-1, 1]} equal={false} aspect={0.12} maxHeight={96} tickStep={[1, 10]} label={lineLabel}>
          <Segment a={[-4.5, 0]} b={[6.5, 0]} className="stroke-ink" width={1.5} />
          <Segment a={[s, -1]} b={[s, 1]} className="stroke-[var(--lib-c4)]" width={2} />
          {r.eigenvalues.map((l, i) => {
            const on = l >= I132_S_RANGE[0] && l <= I132_S_RANGE[1]
            return on ? (
              <g key={i}>
                <EigDot at={l} series={l > s + 1e-9 ? 'lib-c1' : 'lib-c2'} />
                <PlaneText at={[l, 0]} anchor="middle" offset={[0, i % 2 === 0 ? -12 : 24]} className="fill-ink text-[11px]">{fmt(l, 2)}</PlaneText>
              </g>
            ) : null
          })}
          <DragPoint at={[s, 0]} onChange={(p) => setS(Math.min(I132_S_RANGE[1], Math.max(I132_S_RANGE[0], p[0])))} label="Shift s" series="lib-c4" snap={0.01} step={0.01} shiftFactor={10} />
        </Plane>
      </div>
      <div className="mt-4">
        <ControlGrid max={1}>
          <StrictSliderField name="the shift" message={MSG} label="Shift s" value={s} min={I132_S_RANGE[0]} max={I132_S_RANGE[1]} step={0.01} onChange={setS} format={(x) => fmt(x, 2)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Matrix presets">
        {I132_PRESETS.map((p) => (
          <ActionButton key={p.id} pressed={JSON.stringify(A) === JSON.stringify(p.A)} onClick={() => setA(p.A)}>{p.label}</ActionButton>
        ))}
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3">
        <MatrixInput label="A (symmetric)" value={A} onChange={(n) => setA((prev) => mirrorEdit(prev, n))} min={-5} max={5} message="Entries must be between −5 and 5." invalidMessage="Enter a number between −5 and 5." />
        <MatrixView m={r.M} digits={3} label="M = A − sI" />
      </div>
      <div className="mt-5">
        <Plane x={[0, 4]} y={[-scale, scale]} equal={false} aspect={0.4} maxHeight={220} bare label={r.pivots ? `Signed bars of the pivots d1 = ${fmt(r.pivots[0], 3)}, d2 = ${fmt(r.pivots[1], 3)}, d3 = ${fmt(r.pivots[2], 3)} of A − sI` : 'Pivot bars hidden: a zero appears in a pivot position'}>
          <Segment a={[0, 0]} b={[4, 0]} className="stroke-ink-muted" width={1.25} />
          {r.pivots
            ? r.pivots.map((p, i) => {
                const x0 = 0.55 + i * 1.15
                const top = Math.max(-scale, Math.min(scale, p))
                return (
                  <g key={i}>
                    <Poly pts={[[x0, 0], [x0 + 0.7, 0], [x0 + 0.7, top], [x0, top]]} series={p > 1e-9 ? 'lib-c1' : 'lib-c2'} opacity={0.55} width={1.5} />
                    <PlaneText at={[x0 + 0.35, top]} anchor="middle" offset={[0, p >= 0 ? -6 : 14]} className="fill-ink text-[12px]">{`d${i + 1} = ${fmt(p, 3)}${Math.abs(p) > scale ? ' (off scale)' : ''}`}</PlaneText>
                  </g>
                )
              })
            : null}
        </Plane>
      </div>
      <StatGrid cols={2}>
        <Stat label="positive pivots of A − sI" value={r.positive === null ? '—' : r.positive} sub={r.negative === null ? 'hidden: zero in a pivot position' : `negative pivots: ${r.negative}`} />
        <Stat label="eigenvalues of A above s" value={r.above} sub={r.positive === null ? 'count shown even without pivots' : agree ? '✓ the two counts agree' : '✗ the counts differ'} emphasis={agree} />
      </StatGrid>
      <Lines mono>
        <p>M = A − sI, s = {fmt(s, 2)}</p>
        {r.pivots ? (
          <p>pivots: d1 = {fmt(r.pivots[0], 3)}, d2 = {fmt(r.pivots[1], 3)}, d3 = {fmt(r.pivots[2], 3)}</p>
        ) : (
          <p className="font-sans text-accent">zero in pivot position: elimination needs a row exchange, which would break symmetry; move s slightly</p>
        )}
        {r.positive !== null ? <p>positive pivots: {r.positive}, negative pivots: {r.negative}</p> : null}
        <p>eigenvalues greater than s: {r.above}</p>
        {r.sIsEigenvalue ? <p className="font-sans text-accent">s is an eigenvalue of A: the last pivot is 0</p> : null}
        <p>det(A − sI) = {fmt(r.detM, 3)}{r.pivots ? ` = d1·d2·d3 = ${fmt(r.pivots[0] * r.pivots[1] * r.pivots[2], 3)}` : ''}</p>
        <p>eigenvalues of A: {r.eigenvalues.map((l) => fmt(l, 3)).join(', ')}{outside.length ? ` (${outside.length} off the number line)` : ''}</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">eigenvalue above s; positive pivot</LegendItem>
        <LegendItem series="lib-c2">eigenvalue below s; negative pivot</LegendItem>
        <LegendItem series="lib-c4">the shift s (drag it, or use the arrow keys)</LegendItem>
      </LegendList>
    </Fig>
  )
}

function EigDot({ at, series }: { at: number; series: 'lib-c1' | 'lib-c2' }) {
  const { sx, sy } = usePlane()
  return <circle cx={sx(at)} cy={sy(0)} r={6} style={{ fill: `var(--${series})`, stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch13Visual({ id }: { id: string }) {
  switch (id) {
    case 'f13-1':
      return <F131 />
    case 'i13-2':
      return <I132 />
    case 'f13-2':
      return <F132 />
    case 'i13-1':
      return <I131 />
    case 'f13-3':
      return <F133 />
    case 'f13-4':
      return <F134 />
    default:
      return null
  }
}
