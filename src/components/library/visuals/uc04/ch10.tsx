import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { Scene3D, type Scene3DLabel, type Scene3DLine } from '@/components/library/surface-kit'
import type { P3, Quad3 } from '@/components/library/view3d'
import { ActionButton, Arrow, ButtonRow, FnPlot, LegendItem, ParamPlot, Plane, PlaneText, Poly, PolyLine, Ring, Segment, fmt, usePlane, type Vec2 } from '@/components/library/viz-kit'
import { Fig, LabelPick, LegendList, Lines, Panel, PanelGrid, RangeField, SeriesDot } from './shared'
import {
  AXIS_TEXT,
  F101_CENTRES,
  F101_HEIGHTS,
  F101_SUM,
  F101_VOLUME,
  F103_LEFT,
  F103_RIGHT,
  F103_TOTAL,
  F104_CELL,
  F104_INSET,
  F105_COM,
  F105_CENTROID,
  F105_MASS,
  F105_SHIFT,
  F105_TRI,
  I101_DEFAULT,
  I101_N_RANGE,
  I102_DEFAULT,
  I103_DEFAULT,
  I103_D_MAX,
  PRESETS,
  REGION_AREA,
  REGION_LABEL,
  REGION_WINDOW,
  RULES,
  RULE_LABEL,
  axisCase,
  columnHeights,
  f101Height,
  f103Horizontal,
  f103Vertical,
  iCm,
  iParallel,
  iRatio,
  polarArc,
  polarCellPolygon,
  regionPolygon,
  riemannError,
  riemannSeries,
  riemannSum,
  showsSqueeze,
  stripeEnds,
  stripeIsPoint,
  stripeLength,
  stripeSpec,
  sweptPolygon,
  type Order,
  type RegionId,
  type Rule,
} from './math-ch10'

const Tag = ({ at, children, anchor = 'middle', offset = [0, 0], series }: { at: Vec2; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; offset?: Vec2; series?: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4' }) => (
  <PlaneText at={at} anchor={anchor} offset={offset} className="fill-ink-muted text-[11px]" series={series}>
    {children}
  </PlaneText>
)

/** Round step (1, 2 or 5 × 10^k) giving about `target` ticks over `span`. */
function niceStep(span: number, target = 5): number {
  const raw = span / target
  const p = 10 ** Math.floor(Math.log10(raw))
  const f = raw / p
  return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p
}

/* ───────── shared 3-D column scene over the unit square ───────── */

const SQ_BOUNDS_Z: [[number, number], [number, number], [number, number]] = [[0, 1], [0, 1], [-1, 2]]
const SQ_BOUNDS_F101: [[number, number], [number, number], [number, number]] = [[0, 1], [0, 1], [-1, 1]]
const COL_VIEW: [number, number] = [38, 24]

/** The three camera-facing faces (top or cap at z = 0, +x side, −y side) of the column over [x0,x1]×[y0,y1] with height h. */
function columnQuads(x0: number, x1: number, y0: number, y1: number, h: number): Quad3[] {
  if (Math.abs(h) < 1e-12) return []
  const neg = h < 0
  const zTop = neg ? 0 : h
  const base = { series: 'lib-c3' as const, hatch: neg, opacity: neg ? 1 : 0.4 }
  const q = (pts: [P3, P3, P3, P3]): Quad3 => ({ pts, z: h / 2, ...base })
  return [
    q([[x0, y0, zTop], [x1, y0, zTop], [x1, y1, zTop], [x0, y1, zTop]]),
    q([[x1, y0, 0], [x1, y1, 0], [x1, y1, h], [x1, y0, h]]),
    q([[x0, y0, 0], [x1, y0, 0], [x1, y0, h], [x0, y0, h]]),
  ]
}

/** Wire mesh of the surface z = f(x, y) over the unit square (m × m lines in each direction), c1. */
function meshLines(f: (x: number, y: number) => number, m = 10, samples = 24): Scene3DLine[] {
  const out: Scene3DLine[] = []
  for (let k = 0; k <= m; k++) {
    const t = k / m
    out.push({ pts: Array.from({ length: samples + 1 }, (_, i) => { const s = i / samples; return [s, t, f(s, t)] as P3 }), series: 'lib-c1', width: 1, opacity: 0.55 })
    out.push({ pts: Array.from({ length: samples + 1 }, (_, i) => { const s = i / samples; return [t, s, f(t, s)] as P3 }), series: 'lib-c1', width: 1, opacity: 0.55 })
  }
  return out
}

const SQUARE_OUTLINE: Scene3DLine = { pts: [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0], [0, 0, 0]], series: 'lib-c2', width: 2.5 }
const AXIS_LABELS: Scene3DLabel[] = [
  { at: [1, 0, 0], text: 'x', series: 'muted', offset: [8, 14] },
  { at: [0, 1, 0], text: 'y', series: 'muted', offset: [-10, 14] },
]

/* ───────── i10-1 ───────── */

function I101Fig() {
  const [preset, setPreset] = useState<1 | 2 | 3>(I101_DEFAULT.preset)
  const [rule, setRule] = useState<Rule>(I101_DEFAULT.rule)
  const [n, setN] = useState(I101_DEFAULT.n)
  const P = PRESETS[preset - 1]
  const S = useMemo(() => riemannSum(P.f, rule, n), [P, rule, n])
  const series = useMemo(() => riemannSeries(P.f, rule), [P, rule])
  const squeeze = showsSqueeze(preset, rule)
  const upper = useMemo(() => (squeeze ? riemannSeries(P.f, 'ur') : []), [P, squeeze])
  const { err, isExact } = riemannError(P.exact, S)
  const quads = useMemo<Quad3[]>(() => {
    const h = columnHeights(P.f, rule, n)
    const out: Quad3[] = []
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) out.push(...columnQuads(i / n, (i + 1) / n, j / n, (j + 1) / n, h[i][j]))
    return out
  }, [P, rule, n])
  const lines = useMemo<Scene3DLine[]>(() => [SQUARE_OUTLINE, ...meshLines(P.f)], [P])
  const all = [...series, ...upper, P.exact]
  const lo = Math.min(...all)
  const hi = Math.max(...all)
  const pad = Math.max(0.05 * (hi - lo), 0.02)
  const yDom: [number, number] = [lo - pad, hi + pad]
  const step = niceStep(yDom[1] - yDom[0])
  const reset = () => {
    setPreset(I101_DEFAULT.preset)
    setRule(I101_DEFAULT.rule)
    setN(I101_DEFAULT.n)
  }
  const signed = (v: number) => (v > 0 ? `+${fmt(v, 6)}` : fmt(v, 6))
  return (
    <Fig
      id="i10-1"
      number="10.1"
      kind="Interactive"
      title="Adding up thin columns: a Riemann sum for a double integral converges to the exact volume as the grid is refined."
      note="Each column stands on one small square and rises to f at the chosen sample point; S_N is the total volume of the columns. Changing the grid size or the sample rule changes the sum, but the sums converge to the same exact value."
    >
      <PanelGrid cols={2}>
        <Panel title="Columns over the unit square (hatched = below the plane)">
          <Scene3D
            view={COL_VIEW}
            bounds={SQ_BOUNDS_Z}
            label={`${n * n} columns of base 1/${n} by 1/${n} over the unit square, each rising to ${P.label} at its ${RULE_LABEL[rule].toLowerCase()} sample point, with the surface drawn as a wire mesh; the columns total ${fmt(S, 6)}`}
            quads={quads}
            quadOpacity={0.4}
            lines={lines}
            labels={AXIS_LABELS}
            maxHeight={380}
          />
        </Panel>
        <Panel title="S_N against N">
          <Plane x={[0, 41]} y={yDom} equal={false} aspect={0.8} maxHeight={320} tickStep={[10, step]} axisLabels={['N', 'S_N']} label={`Riemann sums S_N for N = 1 to 40 with the ${RULE_LABEL[rule].toLowerCase()} rule for ${P.label}, approaching the exact value ${P.exactText}; the current N = ${n} has S_N = ${fmt(S, 6)}`}>
            <PolyLine pts={[[0, P.exact], [41, P.exact]]} series="lib-c4" width={2} dashed />
            {upper.map((v, k) => (
              <Ring key={`u${k}`} at={[k + 1, v]} series="lib-c4" r={3} width={1.5} />
            ))}
            {series.map((v, k) => (
              <SeriesDot key={`s${k}`} at={[k + 1, v]} series="lib-c3" r={3} />
            ))}
            <Ring at={[n, S]} series="lib-c3" r={8} width={2.5} />
          </Plane>
        </Panel>
      </PanelGrid>
      <ButtonRow label="Function">
        {PRESETS.map((p) => (
          <ActionButton key={p.id} pressed={preset === p.id} onClick={() => setPreset(p.id)}>
            {p.id}: {p.label}
          </ActionButton>
        ))}
      </ButtonRow>
      <ButtonRow label="Sample rule">
        {RULES.map((r) => (
          <ActionButton key={r} pressed={rule === r} onClick={() => setRule(r)}>
            {RULE_LABEL[r]}
          </ActionButton>
        ))}
      </ButtonRow>
      <div className="mt-4">
        <ControlGrid max={1}>
          <RangeField name="N" message="N must be a whole number from 1 to 40" label="Grid size N" value={n} min={I101_N_RANGE[0]} max={I101_N_RANGE[1]} step={1} onChange={setN} format={(v) => fmt(v, 0)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p>Number of squares N² = {n * n}</p>
        <p>Riemann sum S_N = {fmt(S, 6)}</p>
        <p>
          Exact value = {P.exactText} = {fmt(P.exact, 6)}
        </p>
        <p className="font-semibold" style={{ color: 'var(--lib-c4)' }}>
          {isExact ? 'Error: exact for this rule' : `Error = exact − S_N = ${signed(err)}`}
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c3">columns (volume S_N) and the sums S_N in the plot</LegendItem>
        <LegendItem series="lib-c1">the surface z = f(x, y) as a wire mesh</LegendItem>
        <LegendItem series="lib-c2">the unit square R</LegendItem>
        <LegendItem series="lib-c4">{squeeze ? 'the exact value (dashed) and, as hollow dots, the upper-right sums that squeeze it from above' : 'the exact value (dashed)'}</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f10-1 ───────── */

function F101Fig() {
  const quads = useMemo<Quad3[]>(() => {
    const out: Quad3[] = []
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) out.push(...columnQuads(i / 4, (i + 1) / 4, j / 4, (j + 1) / 4, F101_HEIGHTS[i][j]))
    return out
  }, [])
  const lines = useMemo<Scene3DLine[]>(() => [
    SQUARE_OUTLINE,
    ...meshLines(f101Height),
    { pts: Array.from({ length: 49 }, (_, k) => { const t = (k / 48) * (Math.PI / 2); return [Math.cos(t), Math.sin(t), 0] as P3 }), series: 'lib-c4', width: 2.5, dashed: true },
  ], [])
  return (
    <Fig
      id="f10-1"
      number="10.2"
      title="Sixteen columns approximate the volume under z = 1 − x² − y² over the unit square: the sum is 0.34375 against the exact 1/3."
      note="Each column's base is one of sixteen squares of side 1/4 and its height is the surface height above the centre of that square. The columns near (1, 1) lie below the plane and count negatively, which is why the total is close to 1/3 even though most of the surface is above the plane."
    >
      <Scene3D
        view={COL_VIEW}
        bounds={SQ_BOUNDS_F101}
        label="Sixteen columns over the unit square, one per square of side 1/4, with heights 1 − x² − y² at the square centres; columns near the corner (1, 1) are below the xy-plane and hatched; the surface is a wire mesh and crosses the plane along the dashed quarter circle x² + y² = 1"
        quads={quads}
        quadOpacity={0.4}
        lines={lines}
        labels={AXIS_LABELS}
        maxHeight={400}
      />
      <Lines>
        <p className="font-semibold" style={{ color: 'var(--lib-c4)' }}>
          sum of columns = {fmt(F101_VOLUME, 5)}, exact integral = 1/3 = {fmt(1 / 3, 5)}
        </p>
        <p className="text-ink-muted">
          Centres {F101_CENTRES.map((c) => `${Math.round(c * 8)}/8`).join(', ')}; the 16 heights add to {fmt(F101_SUM, 1)}, and {fmt(F101_SUM, 1)} × (1/16) = {fmt(F101_VOLUME, 5)}.
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c3">the 16 columns (hatched where the height is negative: drawn below the plane)</LegendItem>
        <LegendItem series="lib-c1">the surface z = 1 − x² − y² as a wire mesh</LegendItem>
        <LegendItem series="lib-c2">the unit square</LegendItem>
        <LegendItem series="lib-c4">the quarter circle x² + y² = 1 where the surface crosses z = 0</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f10-2 ───────── */

/** Bracket along the outer variable's axis: "x: 0 to 2" (below the plot) or "y: 0 to 4" (left of it). */
function OuterBracket({ outer, range, win }: { outer: 'x' | 'y'; range: Vec2; win: { x: Vec2; y: Vec2 } }) {
  const tick = 0.07
  if (outer === 'x') {
    const y = win.y[0] / 2
    return (
      <g>
        <PolyLine pts={[[range[0], y], [range[1], y]]} series="lib-c4" width={2.5} />
        <PolyLine pts={[[range[0], y - tick], [range[0], y + tick]]} series="lib-c4" width={2.5} />
        <PolyLine pts={[[range[1], y - tick], [range[1], y + tick]]} series="lib-c4" width={2.5} />
        <PlaneText at={[(range[0] + range[1]) / 2, y]} anchor="middle" offset={[0, -8]} series="lib-c4">
          {`x: ${fmt(range[0], 0)} to ${fmt(range[1], 0)}`}
        </PlaneText>
      </g>
    )
  }
  const x = win.x[0] / 2
  return (
    <g>
      <PolyLine pts={[[x, range[0]], [x, range[1]]]} series="lib-c4" width={2.5} />
      <PolyLine pts={[[x - tick, range[0]], [x + tick, range[0]]]} series="lib-c4" width={2.5} />
      <PolyLine pts={[[x - tick, range[1]], [x + tick, range[1]]]} series="lib-c4" width={2.5} />
      <PlaneText at={[x, (range[0] + range[1]) / 2]} anchor="start" offset={[8, 4]} series="lib-c4">
        {`y: ${fmt(range[0], 0)} to ${fmt(range[1], 0)}`}
      </PlaneText>
    </g>
  )
}

function F102Fig() {
  const win = REGION_WINDOW.A
  const poly = useMemo(() => regionPolygon('A'), [])
  const left = [0.5, 1, 1.5]
  const right = [1, 2, 3]
  const dyx = stripeSpec('A', 'dydx')
  const dxy = stripeSpec('A', 'dxdy')
  return (
    <Fig
      id="f10-2"
      number="10.3"
      title="The region between y = x² and y = 2x sliced two ways: vertical stripes run from the parabola up to the line, horizontal stripes run from the line across to the parabola."
      note="Both panels show the same region. In the left panel the stripes are vertical, x is fixed and the inner integral runs in y; in the right panel the stripes are horizontal. The limits of the outer integral are numbers (the first and last stripe); the limits of the inner integral are the boundary curves."
    >
      <PanelGrid cols={2}>
        <Panel
          title="Order dy dx: vertical stripes"
          footer={
            <>
              <InlineMath latex="\int_0^2\!\int_{x^2}^{2x} \cdots\,dy\,dx" />
              <br />
              Stripe lengths 0.75, 1, 0.75 at x = 0.5, 1, 1.5.
            </>
          }
        >
          <Plane x={win.x} y={win.y} tickStep={1} maxHeight={520} axisLabels={['x', 'y']} label="The region between the parabola y = x² and the line y = 2x for x from 0 to 2, cut by vertical stripes at x = 0.5, 1 and 1.5; each runs from the parabola up to the line; the stripe at x = 1 runs from (1, 1) to (1, 2) and is highlighted">
            <Poly pts={poly} series="lib-c2" opacity={0.14} width={2.5} />
            {left.map((x) => (
              <PolyLine key={x} pts={[[x, dyx.lo(x)], [x, dyx.hi(x)]]} series="lib-c3" width={x === 1 ? 5 : 2} />
            ))}
            <Arrow from={[1, 1]} to={[1, 2]} series="lib-c3" width={5} />
            <SeriesDot at={[1, 1]} series="lib-c4" r={4.5} />
            <SeriesDot at={[1, 2]} series="lib-c4" r={4.5} />
            <LabelPick at={[1, 1]} long="enters at y = x²" short="enters" anchor="start" offset={[10, 16]} series="lib-c4" min={420} />
            <LabelPick at={[1, 2]} long="leaves at y = 2x" short="leaves" anchor="end" offset={[-10, -8]} series="lib-c4" min={420} />
            <Tag at={[2, 4]} anchor="end" offset={[-10, 4]}>y = 2x</Tag>
            <Tag at={[1.9, 3.61]} anchor="start" offset={[8, 18]}>y = x²</Tag>
            <OuterBracket outer="x" range={[0, 2]} win={win} />
          </Plane>
        </Panel>
        <Panel
          title="Order dx dy: horizontal stripes"
          footer={
            <>
              <InlineMath latex="\int_0^4\!\int_{y/2}^{y^{1/2}} \cdots\,dx\,dy" />
              <br />
              Stripes at y = 1, 2, 3 run x from y/2 to √y.
            </>
          }
        >
          <Plane x={win.x} y={win.y} tickStep={1} maxHeight={520} axisLabels={['x', 'y']} label="The same region cut by horizontal stripes at y = 1, 2 and 3; each runs from the line x = y/2 across to the parabola x = √y; the stripe at y = 2 runs from x = 1 to x = 1.414 and is highlighted">
            <Poly pts={poly} series="lib-c2" opacity={0.14} width={2.5} />
            {right.map((y) => (
              <PolyLine key={y} pts={[[dxy.lo(y), y], [dxy.hi(y), y]]} series="lib-c3" width={y === 2 ? 5 : 2} />
            ))}
            <Arrow from={[1, 2]} to={[Math.SQRT2, 2]} series="lib-c3" width={5} />
            <SeriesDot at={[1, 2]} series="lib-c4" r={4.5} />
            <SeriesDot at={[Math.SQRT2, 2]} series="lib-c4" r={4.5} />
            <LabelPick at={[1, 2]} long="enters at x = y/2" short="enters" anchor="end" offset={[-10, 4]} series="lib-c4" min={420} />
            <LabelPick at={[Math.SQRT2, 2]} long="leaves at x = √y" short="leaves" anchor="start" offset={[10, 18]} series="lib-c4" min={420} />
            <Tag at={[2, 4]} anchor="end" offset={[-10, 4]}>y = 2x</Tag>
            <Tag at={[1.9, 3.61]} anchor="start" offset={[8, 18]}>y = x²</Tag>
            <OuterBracket outer="y" range={[0, 4]} win={win} />
          </Plane>
        </Panel>
      </PanelGrid>
      <Lines>
        <p>Left: at x = 1 the stripe enters at y = x² = 1 and leaves at y = 2x = 2. Right: at y = 2 it enters at x = y/2 = 1 and leaves at x = √y ≈ 1.4142.</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c2">the region (area 4/3) and its boundary curves y = x², y = 2x</LegendItem>
        <LegendItem series="lib-c3">stripes; the highlighted one is thicker, with an arrow along the direction of integration</LegendItem>
        <LegendItem series="lib-c4">entry and exit points of the highlighted stripe, and the range of the outer variable</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i10-2 ───────── */

const REGION_TAGS: Record<RegionId, { at: Vec2; text: string; anchor: 'start' | 'middle' | 'end'; offset: Vec2 }[]> = {
  A: [
    { at: [2, 4], text: 'y = 2x', anchor: 'end', offset: [-10, 4] },
    { at: [1.9, 3.61], text: 'y = x²', anchor: 'start', offset: [8, 18] },
  ],
  B: [
    { at: [0.4, 0.4], text: 'y = x', anchor: 'end', offset: [-6, -4] },
    { at: [1.6, 0.4], text: 'y = 2 − x', anchor: 'start', offset: [6, -4] },
    { at: [1, 0], text: 'y = 0', anchor: 'middle', offset: [0, -8] },
  ],
  C: [
    { at: [0.75, 0.25], text: 'x + y = 1', anchor: 'start', offset: [8, 14] },
    { at: [0.8, 0.6], text: 'x² + y² = 1', anchor: 'start', offset: [8, -6] },
  ],
}

function I102Fig() {
  const [region, setRegion] = useState<RegionId>(I102_DEFAULT.region)
  const [order, setOrder] = useState<Order>(I102_DEFAULT.order)
  const [s, setS] = useState(I102_DEFAULT.s)
  const sp = useMemo(() => stripeSpec(region, order), [region, order])
  const win = REGION_WINDOW[region]
  const poly = useMemo(() => regionPolygon(region), [region])
  const swept = useMemo(() => sweptPolygon(sp, s), [sp, s])
  const [a, b] = sp.range
  const [p0, p1] = stripeEnds(sp, s)
  const L = stripeLength(sp, s)
  const point = stripeIsPoint(sp, s)
  const lo = sp.lo(s)
  const hi = sp.hi(s)
  const sweptArea = sp.swept(s)
  const pick = (r: RegionId, o: Order) => {
    const next = stripeSpec(r, o)
    setRegion(r)
    setOrder(o)
    setS(next.mid)
  }
  const reset = () => pick(I102_DEFAULT.region, I102_DEFAULT.order) // the default stripe is the midpoint of A, dy dx
  const v = sp.outer
  return (
    <Fig
      id="i10-2"
      number="10.4"
      kind="Interactive"
      title="Drag a stripe across a region and watch the inner limits, the stripe length and the area accumulate, in either order of integration."
      note="The thick segment is one stripe of the region; its end points are the inner limits, and the range over which you can drag it is the outer limit. Switching the order changes which curves are the entry and exit points and, for region B, the number of formulas needed."
    >
      <Plane x={win.x} y={win.y} tickStep={region === 'C' ? 0.2 : 1} maxHeight={480} axisLabels={['x', 'y']} label={`${REGION_LABEL[region]}, sliced by ${order === 'dydx' ? 'vertical' : 'horizontal'} stripes; the current stripe at ${v} = ${fmt(s, 2)} runs from (${fmt(p0[0], 3)}, ${fmt(p0[1], 3)}) to (${fmt(p1[0], 3)}, ${fmt(p1[1], 3)}), length ${fmt(L, 4)}`}>
        <Poly pts={poly} series="lib-c2" opacity={0.08} width={2.5} />
        {swept.length ? <Poly pts={swept} series="lib-c3" opacity={0.3} width={0} /> : null}
        {region === 'B' && order === 'dydx' ? (
          <g>
            <PolyLine pts={[[1, -0.5], [1, 1.5]]} series="lib-c4" width={2} dashed />
            <LabelPick at={[1, 1.35]} long="formula changes: split" short="split" anchor="middle" offset={[0, 0]} series="lib-c4" min={420} />
          </g>
        ) : null}
        {REGION_TAGS[region].map((t) => (
          <Tag key={t.text} at={t.at} anchor={t.anchor} offset={t.offset}>
            {t.text}
          </Tag>
        ))}
        <OuterBracket outer={v} range={[a, b]} win={win} />
        <PolyLine pts={[p0, p1]} series="lib-c3" width={5} />
        <SeriesDot at={p0} series="lib-c4" r={4.5} />
        <SeriesDot at={p1} series="lib-c4" r={4.5} />
      </Plane>
      <ButtonRow label="Region">
        {(['A', 'B', 'C'] as RegionId[]).map((r) => (
          <ActionButton key={r} pressed={region === r} onClick={() => pick(r, order)}>
            Region {r}
          </ActionButton>
        ))}
      </ButtonRow>
      <ButtonRow label="Order of integration">
        <ActionButton pressed={order === 'dydx'} onClick={() => pick(region, 'dydx')}>
          dy dx (vertical stripes)
        </ActionButton>
        <ActionButton pressed={order === 'dxdy'} onClick={() => pick(region, 'dxdy')}>
          dx dy (horizontal stripes)
        </ActionButton>
      </ButtonRow>
      <div className="mt-4">
        <ControlGrid max={1}>
          <RangeField name="stripe position" message={`stripe position must be between ${fmt(a, 0)} and ${fmt(b, 0)}`} label={`Stripe position ${v}`} value={s} min={a} max={b} step={0.01} onChange={setS} format={(x) => fmt(x, 2)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p>{REGION_LABEL[region]}</p>
        <p>
          Outer range: {v} from {fmt(a, 0)} to {fmt(b, 0)}
        </p>
        <p>
          Inner limits: {sp.inner} from {sp.loText(s)} = {fmt(lo, 4)} to {sp.hiText(s)} = {fmt(hi, 4)}
        </p>
        <p>Stripe length L({v}) = {fmt(L, 4)}</p>
        {point ? <p className="font-semibold" style={{ color: 'var(--lib-c4)' }}>length 0: stripe touches the region only at a point</p> : null}
        <p>
          Area swept so far = {fmt(sweptArea, 4)}; total area = {fmt(REGION_AREA[region], 4)}
        </p>
        <p>{sp.pieces === 1 ? '1 piece' : `2 pieces: split at ${v} = ${sp.split}`}</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c2">the region and its boundary curves</LegendItem>
        <LegendItem series="lib-c3">the current stripe (thick) and the part of the region already swept (shaded)</LegendItem>
        <LegendItem series="lib-c4">entry and exit points, the outer range, and (region B, dy dx) the line where the formula changes</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f10-3 ───────── */

const TRI: Vec2[] = [[0, 0], [1, 1], [2, 0]]

function F103Fig() {
  const win = { x: [-0.5, 2.5] as Vec2, y: [-0.5, 1.5] as Vec2 }
  const hs = [0.25, 0.5, 0.75]
  const vs = [0.5, 1, 1.5]
  return (
    <Fig
      id="f10-3"
      number="10.5"
      title="A triangle needs one formula with horizontal stripes and two with vertical stripes, and both give ∬ x dA = 1."
      note="The same triangle with the same integrand f = x. Horizontal stripes run from the left edge to the right edge for every height; vertical stripes have a top that follows the left edge for x < 1 and the right edge for x > 1, so the vertical order is split at x = 1."
    >
      <PanelGrid cols={2}>
        <Panel
          title="Order dx dy: one formula"
          footer={
            <>
              <InlineMath latex="\int_0^1\!\int_y^{2-y} x\,dx\,dy=\int_0^1 (2-2y)\,dy = 1" />
              <br />
              Lengths 1.5, 1, 0.5 at y = 0.25, 0.5, 0.75; value {fmt(F103_TOTAL, 0)}.
            </>
          }
        >
          <Plane x={win.x} y={win.y} tickStep={0.5} maxHeight={360} axisLabels={['x', 'y']} label="The triangle with vertices (0, 0), (1, 1), (2, 0) cut by horizontal stripes at y = 0.25, 0.5 and 0.75, each running from the left edge x = y to the right edge x = 2 − y, so one formula covers the whole triangle">
            <Poly pts={TRI} series="lib-c2" opacity={0.14} width={2.5} />
            {hs.map((y) => {
              const h = f103Horizontal(y)
              return <PolyLine key={y} pts={[[h.from, y], [h.to, y]]} series="lib-c3" width={3.5} />
            })}
            <Tag at={[0.5, 0.5]} anchor="end" offset={[-6, -2]}>x = y</Tag>
            <Tag at={[1.5, 0.5]} anchor="start" offset={[6, -2]}>x = 2 − y</Tag>
          </Plane>
        </Panel>
        <Panel
          title="Order dy dx: two pieces"
          footer={
            <>
              <InlineMath latex="\int_0^1\!\int_0^{x} x\,dy\,dx+\int_1^2\!\int_0^{2-x} x\,dy\,dx = \tfrac13+\tfrac23 = 1" />
              <br />
              1/3 + 2/3 = {fmt(F103_LEFT + F103_RIGHT, 0)}.
            </>
          }
        >
          <Plane x={win.x} y={win.y} tickStep={0.5} maxHeight={360} axisLabels={['x', 'y']} label="The same triangle cut by vertical stripes at x = 0.5, 1 and 1.5 and split by the dashed line x = 1 into a left part with integral 1/3 and a right part with integral 2/3">
            <Poly pts={[[0, 0], [1, 0], [1, 1]]} series="lib-c1" opacity={0.14} width={0} />
            <Poly pts={[[1, 0], [2, 0], [1, 1]]} series="lib-c1" opacity={0.32} width={0} />
            <Poly pts={TRI} series="lib-c2" opacity={0} width={2.5} />
            {vs.map((x) => (
              <PolyLine key={x} pts={[[x, 0], [x, f103Vertical(x).height]]} series="lib-c3" width={3.5} />
            ))}
            <PolyLine pts={[[1, 0], [1, 1.3]]} series="lib-c4" width={2} dashed />
            <LabelPick at={[1, 1.3]} long="split at x = 1" short="split" anchor="middle" offset={[0, -6]} series="lib-c4" min={420} />
            <Tag at={[0.55, 0.12]} anchor="middle">1/3</Tag>
            <Tag at={[1.45, 0.12]} anchor="middle">2/3</Tag>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c2">the triangle with vertices (0, 0), (1, 1), (2, 0)</LegendItem>
        <LegendItem series="lib-c3">stripes: heights 0.5, 1, 0.5 at x = 0.5, 1, 1.5 (right)</LegendItem>
        <LegendItem series="lib-c1">the left part (integral 1/3, light) and the right part (integral 2/3, darker)</LegendItem>
        <LegendItem series="lib-c4">the line x = 1 where the top edge changes formula</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f10-4 ───────── */

const POLAR_RAYS = Array.from({ length: 7 }, (_, k) => 0.25 * k)

function F104Fig() {
  const c = F104_CELL
  const ins = F104_INSET
  const cell = useMemo(() => polarCellPolygon(c), [c])
  const inset = useMemo(() => polarCellPolygon(ins), [ins])
  return (
    <Fig
      id="f10-4"
      number="10.6"
      title="A polar grid cell is not a rectangle: its sides are Δr and an arc of length r Δθ, so its area is about r Δr Δθ."
      note="The shaded cell lies between two circles and two rays. Its area is the difference of two circular sectors, which equals the middle radius times Δr Δθ; as the cell shrinks the middle radius tends to r, giving dA = r dr dθ."
    >
      <Plane x={[-0.5, 3.5]} y={[-0.5, 3.5]} tickStep={0.5} maxHeight={560} axisLabels={['x', 'y']} label="A polar grid of circles r = 0.5 to 3 and rays every 0.25 radian; the highlighted cell 2 ≤ r ≤ 2.5, 0 ≤ θ ≤ 0.5 has radial sides 0.5, inner arc 1.0 and outer arc 1.25; dashed rectangles of area 0.5 and 0.5625 are drawn for comparison, and a smaller cell at r = 1 to 1.5 shows that cells nearer the origin are smaller">
        {[0.5, 1, 1.5, 2, 2.5, 3].map((r) => (
          <ParamPlot key={r} p={(t) => [r * Math.cos(t), r * Math.sin(t)]} t={[0, Math.PI / 2]} muted width={0.9} samples={60} />
        ))}
        {POLAR_RAYS.map((t) => (
          <Segment key={t} a={[0, 0]} b={[3 * Math.cos(t), 3 * Math.sin(t)]} className="stroke-ink-muted" width={0.9} />
        ))}
        <Segment a={[0, 0]} b={[0, 3]} className="stroke-ink-muted" width={0.9} />
        <Poly pts={inset} series="lib-c1" opacity={0.5} width={2} />
        <Poly pts={cell} series="lib-c3" opacity={0.5} width={2.5} />
        <Poly pts={[[2, 0], [2.5, 0], [2.5, 1], [2, 1]]} series="lib-c4" opacity={0} width={1.75} dashed />
        <Poly pts={[[2, 0], [2.5, 0], [2.5, 1.125], [2, 1.125]]} series="lib-c4" opacity={0} width={1.75} dashed />
        <PolyLine pts={polarArc(2, 0, 0.5)} series="lib-c3" width={3.5} />
        <PolyLine pts={polarArc(2.5, 0, 0.5)} series="lib-c3" width={3.5} />
        <LabelPick at={[2.25, 0]} long="Δr = 0.5" short="Δr" anchor="middle" offset={[0, 16]} series="lib-c4" min={420} />
        <LabelPick at={[2, 0.5]} long="r Δθ = 1.0 (inner arc)" short="rΔθ" anchor="end" offset={[-8, -4]} series="lib-c3" min={420} />
        <LabelPick at={[2.5 * Math.cos(0.5), 2.5 * Math.sin(0.5)]} long="(r + Δr)Δθ = 1.25 (outer arc)" short="(r+Δr)Δθ" anchor="start" offset={[8, -6]} series="lib-c3" min={420} />
        <LabelPick at={[1.2, 0.3]} long="area 0.3125 at r = 1" short="0.3125" anchor="middle" offset={[0, 0]} series="lib-c1" min={420} />
      </Plane>
      <Lines>
        <p className="font-semibold" style={{ color: 'var(--lib-c4)' }}>
          exact area {fmt(c.exact, 4)}; r Δr Δθ = {fmt(c.rDrDt, 1)}; r̄ Δr Δθ = {fmt(c.midDrDt, 4)}
        </p>
        <p className="text-ink-muted">
          Cell 2 ≤ r ≤ 2.5, 0 ≤ θ ≤ 0.5: Δr = {fmt(c.dr, 1)}; inner arc r Δθ = {fmt(c.innerArc, 1)}; outer arc (r + Δr)Δθ = {fmt(c.outerArc, 2)}; middle radius r̄ = {fmt(c.midR, 2)}. The same-size cell at r = 1 has area {fmt(ins.exact, 4)}.
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c3">the highlighted cell 2 ≤ r ≤ 2.5, 0 ≤ θ ≤ 0.5 (arcs thick)</LegendItem>
        <LegendItem series="lib-c4">dashed rectangles: Δr × r Δθ = 0.5 × 1.0 (area 0.5) and Δr × r̄ Δθ = 0.5 × 1.125 (area 0.5625)</LegendItem>
        <LegendItem series="lib-c1">the same-size cell at r = 1 (area 0.3125): nearer the origin, smaller</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f10-5 ───────── */

function DensityShade() {
  const strips = 48
  const cells = useMemo(
    () => Array.from({ length: strips }, (_, k) => {
      const x0 = k / strips
      const x1 = (k + 1) / strips
      return { pts: [[x0, 0], [x1, 0], [x1, x1], [x0, x0]] as Vec2[], op: 0.06 + 0.8 * ((x0 + x1) / 2) }
    }),
    [],
  )
  return (
    <g>
      {cells.map((c, k) => (
        <Poly key={k} pts={c.pts} series="lib-c1" opacity={c.op} width={0} />
      ))}
    </g>
  )
}

function Cross({ at, size = 0.035 }: { at: Vec2; size?: number }) {
  return (
    <g>
      <PolyLine pts={[[at[0] - size, at[1] - size], [at[0] + size, at[1] + size]]} series="lib-c4" width={3} />
      <PolyLine pts={[[at[0] - size, at[1] + size], [at[0] + size, at[1] - size]]} series="lib-c4" width={3} />
    </g>
  )
}

function F105Fig() {
  return (
    <Fig
      id="f10-5"
      number="10.7"
      title="With density δ = x the centre of mass of the triangle moves from the centroid (2/3, 1/3) to (3/4, 3/8)."
      note="The plate is the triangle with vertices (0, 0), (1, 0), (1, 1). The cross marks where it would balance if the density were uniform; the dot marks where it balances with density δ = x, which is heavier on the right edge."
    >
      <Plane x={[-0.1, 1.2]} y={[-0.1, 1.1]} tickStep={0.2} maxHeight={520} axisLabels={['x', 'y']} label="The triangle with vertices (0, 0), (1, 0), (1, 1) shaded by the density δ = x, light at the left vertex and dark along the edge x = 1; a cross marks the centroid (2/3, 1/3), a dot the centre of mass (3/4, 3/8), and a short arrow joins them">
        <DensityShade />
        <Poly pts={F105_TRI} series="lib-c2" opacity={0} width={2.5} />
        <Arrow from={F105_CENTROID} to={F105_COM} series="lib-c4" width={2} />
        <Cross at={F105_CENTROID} />
        <SeriesDot at={F105_COM} series="lib-c3" r={5.5} />
        <LabelPick at={F105_CENTROID} long="centroid (2/3, 1/3)" short="centroid" anchor="end" offset={[-10, 20]} series="lib-c4" min={420} />
        <LabelPick at={F105_COM} long="centre of mass (3/4, 3/8)" short="c.o.m." anchor="end" offset={[-10, -12]} series="lib-c3" min={420} />
      </Plane>
      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-ink-muted">
        <span>δ = x:</span>
        <span>0</span>
        <span aria-hidden="true" className="inline-block h-3 w-40 rounded-[2px] border border-line" style={{ background: 'linear-gradient(to right, color-mix(in srgb, var(--lib-c1) 6%, transparent), color-mix(in srgb, var(--lib-c1) 86%, transparent))' }} />
        <span>1</span>
      </div>
      <Lines>
        <p>
          Mass M = {fmt(F105_MASS, 4)} (1/3). Centroid (2/3, 1/3) ≈ ({fmt(F105_CENTROID[0], 4)}, {fmt(F105_CENTROID[1], 4)}); centre of mass (3/4, 3/8) = ({fmt(F105_COM[0], 2)}, {fmt(F105_COM[1], 3)}).
        </p>
        <p>
          Shift (+{fmt(F105_SHIFT[0], 4)}, +{fmt(F105_SHIFT[1], 4)}).
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">density δ = x, light to dark with x (0 to 1)</LegendItem>
        <LegendItem series="lib-c2">the triangle 0 ≤ y ≤ x ≤ 1</LegendItem>
        <LegendItem series="lib-c4">cross: centroid of the uniform plate; the arrow shows the shift</LegendItem>
        <LegendItem series="lib-c3">dot: centre of mass with δ = x</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i10-3 ───────── */

function DiscDisc({ a }: { a: number }) {
  const { sx, sy } = usePlane()
  return <circle cx={sx(0)} cy={sy(0)} r={Math.abs(sx(a) - sx(0))} style={{ fill: 'var(--lib-c2)', fillOpacity: 0.16, stroke: 'var(--lib-c2)' }} strokeWidth={2.5} />
}

function I103Fig() {
  const [a, setA] = useState(I103_DEFAULT.a)
  const [m, setM] = useState(I103_DEFAULT.m)
  const [d, setD] = useState(I103_DEFAULT.d)
  const Icm = iCm(m, a)
  const Md2 = m * d * d
  const I = iParallel(m, a, d)
  const ratio = iRatio(a, d)
  const kind = axisCase(a, d)
  const ymax = iParallel(m, a, I103_D_MAX) * 1.1
  const reset = () => {
    setA(I103_DEFAULT.a)
    setM(I103_DEFAULT.m)
    setD(I103_DEFAULT.d)
  }
  return (
    <Fig
      id="i10-3"
      number="10.8"
      kind="Interactive"
      title="Slide the axis away from the centre of a disc and watch the moment of inertia grow as I = ½Ma² + Md²."
      note="The disc is uniform and the axis is perpendicular to the page through the marked point. Moving the axis does not change the disc's mass or radius; only the distance d from the centre changes, and I increases by Md², the same as for a point mass at the centre of mass."
    >
      <PanelGrid cols={2}>
        <Panel title="Disc and axis (to scale)">
          <Plane x={[-3, 4]} y={[-2.5, 2.5]} tickStep={1} maxHeight={380} axisLabels={['x', 'y']} label={`A uniform disc of radius ${fmt(a, 2)} centred at the origin and an axis perpendicular to the page through the point P = (${fmt(d, 2)}, 0), at distance d = ${fmt(d, 2)}; ${AXIS_TEXT[kind]}`}>
            <DiscDisc a={a} />
            {d > 1e-9 ? <PolyLine pts={[[0, 0], [d, 0]]} series="lib-c3" width={4} /> : null}
            <SeriesDot at={[0, 0]} series="lib-ink" r={3.5} />
            <SeriesDot at={[d, 0]} series="lib-c4" r={6} />
            <LabelPick at={[d, 0]} long="axis through P" short="P" anchor="middle" offset={[0, -14]} series="lib-c4" min={420} />
            {d > 0.3 ? <Tag at={[d / 2, 0]} anchor="middle" offset={[0, 18]} series="lib-c3">d</Tag> : null}
          </Plane>
        </Panel>
        <Panel title="I against d">
          <Plane x={[0, 3]} y={[0, ymax]} equal={false} aspect={0.8} maxHeight={320} tickStep={[0.5, niceStep(ymax)]} axisLabels={['d (m)', 'I']} label={`The moment of inertia I against the distance d from 0 to 3 metres: a parabola with minimum ${fmt(Icm, 4)} at d = 0; the current point d = ${fmt(d, 2)} has I = ${fmt(I, 4)}`}>
            {a <= 3 ? <PolyLine pts={[[a, 0], [a, ymax]]} series="lib-ink" width={1.5} dashed /> : null}
            <PolyLine pts={[[0, Icm], [3, Icm]]} series="lib-c4" width={2} />
            <FnPlot f={(x) => iParallel(m, a, x)} series="lib-c1" width={3} samples={120} />
            <SeriesDot at={[d, I]} series="lib-c3" r={6} />
            {a <= 3 ? <LabelPick at={[a, ymax]} long="rim d = a" short="d = a" anchor="start" offset={[6, 16]} min={420} /> : null}
          </Plane>
          <div className="mt-3">
            <div role="img" aria-label={`Stacked bar: I_cm = ${fmt(Icm, 4)} and M d² = ${fmt(Md2, 4)} make up I = ${fmt(I, 4)}`} className="flex h-5 w-full overflow-hidden rounded-[2px] border border-line">
              <span style={{ width: `${(Icm / I) * 100}%`, background: 'var(--lib-c4)' }} />
              <span style={{ width: `${(Md2 / I) * 100}%`, background: 'var(--lib-c3)' }} />
            </div>
            <p className="mt-1 text-xs text-ink-muted">Bar: I = I_cm (c4) + M d² (c3)</p>
          </div>
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <ControlGrid>
          <RangeField name="a" message="a must be between 0.1 and 2 m" label="Radius a" value={a} min={0.1} max={2} step={0.05} unit="m" onChange={setA} format={(v) => fmt(v, 2)} />
          <RangeField name="M" message="M must be between 0.5 and 10 kg" label="Mass M" value={m} min={0.5} max={10} step={0.5} unit="kg" onChange={setM} format={(v) => fmt(v, 1)} />
          <RangeField name="d" message="d must be between 0 and 3 m" label="Distance d" value={d} min={0} max={I103_D_MAX} step={0.05} unit="m" onChange={setD} format={(v) => fmt(v, 2)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p>I_cm = ½ M a² = {fmt(Icm, 4)} kg·m²</p>
        <p>M d² = {fmt(Md2, 4)} kg·m²</p>
        <p>
          I = I_cm + M d² = {fmt(I, 4)} kg·m²; ratio I / I_cm = {fmt(ratio, 3)}
        </p>
        <p className="font-semibold" style={{ color: 'var(--lib-c4)' }}>{AXIS_TEXT[kind]}</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c2">the uniform disc</LegendItem>
        <LegendItem series="lib-c4">the axis point P and the level I_cm</LegendItem>
        <LegendItem series="lib-c3">the distance d and the current point on the parabola</LegendItem>
        <LegendItem series="lib-c1">I(d) = ½ M a² + M d²</LegendItem>
      </LegendList>
    </Fig>
  )
}

export function Ch10Visual({ id }: { id: string }) {
  switch (id) {
    case 'i10-1':
      return <I101Fig />
    case 'f10-1':
      return <F101Fig />
    case 'f10-2':
      return <F102Fig />
    case 'i10-2':
      return <I102Fig />
    case 'f10-3':
      return <F103Fig />
    case 'f10-4':
      return <F104Fig />
    case 'f10-5':
      return <F105Fig />
    case 'i10-3':
      return <I103Fig />
    default:
      return null
  }
}
