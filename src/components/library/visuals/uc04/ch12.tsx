import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { Arrow, ButtonRow, LegendItem, ParamPlot, Plane, PlaneText, PolyLine, Ring, fmt, type Vec2 } from '@/components/library/viz-kit'
import { Fig, LabelPick, LegendList, Lines, Panel, PanelGrid, RangeField, SeriesDot } from './shared'
import {
  F121_LATTICE,
  F121_PANELS,
  F121_TITLE,
  F122_ARROW_CAP,
  F122_ARROW_SCALE,
  F122_EXACT,
  F122_REFINEMENT,
  F123_ARROW_CAP,
  F123_ARROW_SCALE,
  F124_ARC,
  F124_CONTRIB,
  F124_FT,
  F124_LAP,
  F124_LENGTH,
  F124_R,
  F124_SECTOR_TOTAL,
  FIELD_IDS,
  FIELD_TEXT,
  I121_DEFAULT,
  I121_LATTICE_X,
  I121_LATTICE_Y,
  I121_P_RANGE,
  ROUTES,
  capArrow,
  f121Arrow,
  f121Magnitude,
  f124Circle,
  f124Leg,
  fieldVec,
  i121Scale,
  parabolaPieces,
  parabolaSum,
  routePoint,
  work,
  workLimits,
  workPartsA,
  type FieldId,
  type PanelId,
} from './math-ch12'

const Tag = ({ at, children, anchor = 'middle', offset = [0, 0], series }: { at: Vec2; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; offset?: Vec2; series?: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4' }) => (
  <PlaneText at={at} anchor={anchor} offset={offset} className="fill-ink-muted text-[11px]" series={series}>
    {children}
  </PlaneText>
)
const unitCircle = (t: number): Vec2 => [Math.cos(t), Math.sin(t)]
const num = (v: number, d = 4) => fmt(v, d)

/* ───────── f12-1 ───────── */

const F121_LABEL: Record<PanelId, string> = {
  a: 'The constant field ⟨0, −1⟩: every arrow points straight down with the same length',
  b: 'The radial field ⟨x, y⟩: arrows point away from the origin and grow with the distance; the arrow at (1, 0) is ⟨1, 0⟩',
  c: 'The swirl field ⟨−y, x⟩: arrows circle the origin counterclockwise and grow with the distance; the arrow at (1, 0) is ⟨0, 1⟩',
  d: 'The shrinking radial field ⟨x, y⟩/r²: arrows point away from the origin and shrink with the distance; not defined at the origin, marked by an open circle labelled not defined',
}

function F121Panel({ p }: { p: PanelId }) {
  const arrows = useMemo(() => {
    const out: { key: string; a: [Vec2, Vec2] }[] = []
    for (const x of F121_LATTICE) for (const y of F121_LATTICE) {
      const a = f121Arrow(p, x, y)
      if (a) out.push({ key: `${x},${y}`, a })
    }
    return out
  }, [p])
  const mag = f121Magnitude(p, 1, 0)
  const unit = f121Arrow(p, 1, 0)
  return (
    <Panel title={F121_TITLE[p]} footer={<span>|F| at (1, 0): {mag === null ? '—' : fmt(mag, 0)}</span>}>
      <Plane x={[-2.5, 2.5]} y={[-2.5, 2.5]} tickStep={1} maxHeight={340} axisLabels={['x', 'y']} label={`${F121_TITLE[p]}: ${F121_LABEL[p]}`}>
        {p === 'b' || p === 'c' ? <ParamPlot p={unitCircle} t={[0, 2 * Math.PI]} series="lib-c3" width={1.5} dashed samples={90} /> : null}
        {arrows.map((o) => (
          <Arrow key={o.key} from={o.a[0]} to={o.a[1]} series="lib-c1" width={1.5} />
        ))}
        {(p === 'b' || p === 'c') && unit ? <Arrow from={unit[0]} to={unit[1]} series="lib-c2" width={3} /> : null}
        {p === 'd' ? <Ring at={[0, 0]} series="lib-ink" r={4.5} width={1.75} label="not defined" labelOffset={[8, 16]} /> : <SeriesDot at={[0, 0]} series="lib-ink" r={3} />}
      </Plane>
    </Panel>
  )
}

function F121Fig() {
  return (
    <Fig
      id="f12-1"
      number="12.1"
      title="Four standard vector fields on the square from −2 to 2."
      note="Each arrow starts at its grid point; lengths show relative size of the field, not distances in the plane. The swirl (c) is the radial field (b) turned a quarter turn counterclockwise at every point."
    >
      <PanelGrid cols={2}>
        {F121_PANELS.map((p) => (
          <F121Panel key={p} p={p} />
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">field arrows on the lattice x, y ∈ {'{'}−2, −1.5, …, 2{'}'} (0.2 grid units per unit of |F|; (a) all of length 0.2)</LegendItem>
        <LegendItem series="lib-c3">the circle r = 1 (dashed) in (b) and (c)</LegendItem>
        <LegendItem series="lib-c2">the arrow at (1, 0): ⟨1, 0⟩ in (b), ⟨0, 1⟩ in (c), a quarter turn apart</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f12-2 ───────── */

const f4 = (v: number) => fmt(v, 4)

function F122Fig() {
  const pieces = useMemo(() => parabolaPieces(8), [])
  const total = pieces.reduce((s, p) => s + p.contribution, 0)
  return (
    <Fig
      id="f12-2"
      number="12.2"
      title="Eight small displacements along the parabola, each paired with the field at its starting point."
      note="Field arrows are drawn at reduced scale because |F| grows quickly along the curve. Each contribution is F at the start of a piece dotted with the displacement across the piece; refining the partition drives the sum to the line integral 176/15."
    >
      <PanelGrid cols={2}>
        <Panel title="The curve y = x², its eight pieces and F = ⟨y², x⟩ at each start">
          <Plane x={[0, 2.5]} y={[0, 4.5]} tickStep={0.5} maxHeight={520} axisLabels={['x', 'y']} label="The parabola y = x² from (0, 0) to (2, 4) divided into eight pieces at x = 0.25 i; each piece is a thick chord with the field F = ⟨y², x⟩ drawn as an arrow at its starting point, at reduced scale">
            <ParamPlot p={(t) => [t, t * t]} t={[0, 2]} series="lib-c1" width={2} samples={80} />
            {pieces.map((q) => (
              <PolyLine key={`c${q.i}`} pts={[q.start, q.end]} series="lib-c2" width={4.5} />
            ))}
            {pieces.map((q) => {
              const a = capArrow(q.F, F122_ARROW_SCALE, F122_ARROW_CAP)
              return <Arrow key={`f${q.i}`} from={q.start} to={[q.start[0] + a[0], q.start[1] + a[1]]} series="lib-c3" width={2} />
            })}
            {[...pieces.map((q) => q.start), pieces[7].end].map((p, k) => (
              <SeriesDot key={`p${k}`} at={p} series="lib-ink" r={3.5} />
            ))}
            <Tag at={[0, 0]} anchor="start" offset={[8, -8]}>(0, 0)</Tag>
            <Tag at={[2, 4]} anchor="end" offset={[-8, 14]}>(2, 4)</Tag>
          </Plane>
        </Panel>
        <Panel title="Contributions F(Pᵢ) · Δrᵢ">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse font-mono text-xs tabular-nums text-ink">
              <thead>
                <tr className="border-b border-line text-left text-ink-muted">
                  <th className="pr-2 font-normal">i</th>
                  <th className="pr-2 font-normal">F(Pᵢ)</th>
                  <th className="pr-2 font-normal">Δrᵢ</th>
                  <th className="text-right font-normal">F·Δr</th>
                </tr>
              </thead>
              <tbody>
                {pieces.map((q) => (
                  <tr key={q.i}>
                    <td className="pr-2">{q.i}</td>
                    <td className="pr-2">⟨{num(q.F[0], 3)}, {num(q.F[1], 3)}⟩</td>
                    <td className="pr-2">⟨{num(q.dr[0], 2)}, {num(q.dr[1], 4)}⟩</td>
                    <td className="text-right">{f4(q.contribution)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-line font-semibold">
                  <td colSpan={3}>total (n = 8)</td>
                  <td className="text-right">{f4(total)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <p className="mt-2 text-sm text-ink-muted">exact value 176/15 = {fmt(F122_EXACT, 4)}</p>
        </Panel>
      </PanelGrid>
      <Lines>
        <p className="font-semibold" style={{ color: 'var(--lib-c3)' }}>
          Sum for n = 8: {f4(parabolaSum(8))}
        </p>
        <p className="text-ink-muted">
          Refinement: {F122_REFINEMENT.map((n) => `n = ${n}: ${f4(parabolaSum(n))}`).join('; ')}.
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the curve C: y = x², 0 ≤ x ≤ 2</LegendItem>
        <LegendItem series="lib-c2">the displacements Δrᵢ = Pᵢ₊₁ − Pᵢ (thick chords)</LegendItem>
        <LegendItem series="lib-c3">F at Pᵢ, drawn at 0.04 grid units per unit of |F| (largest arrow ≈ 0.38, below the 0.9 cap)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f12-3 ───────── */

const ROUTE_LABEL_POS: Record<string, { at: Vec2; anchor: 'start' | 'middle' | 'end'; offset: Vec2 }> = {
  parabola: { at: [1.45, 2.1], anchor: 'start', offset: [8, 14] },
  line: { at: [0.85, 1.7], anchor: 'end', offset: [-8, -2] },
  'right-up': { at: [1, 0], anchor: 'middle', offset: [0, -8] },
  'up-right': { at: [1, 4], anchor: 'middle', offset: [0, -8] },
}

function BackgroundField({ scale, cap, field = 'A' }: { scale: number; cap: number; field?: FieldId }) {
  const arrows = useMemo(() => {
    const out: { key: string; from: Vec2; to: Vec2 }[] = []
    for (const x of I121_LATTICE_X) for (const y of I121_LATTICE_Y) {
      const a = capArrow(fieldVec(field, x, y), scale, cap)
      if (Math.hypot(a[0], a[1]) < 1e-9) continue
      out.push({ key: `${x},${y}`, from: [x, y], to: [x + a[0], y + a[1]] })
    }
    return out
  }, [scale, cap, field])
  return (
    <g>
      {arrows.map((a) => (
        <Arrow key={a.key} from={a.from} to={a.to} muted width={1} />
      ))}
    </g>
  )
}

function F123Fig() {
  return (
    <Fig
      id="f12-3"
      number="12.4"
      title="Four routes from (0, 0) to (2, 4) through the same field give four different amounts of work."
      note="The same field and the same two endpoints; only the route changes. Values come from the integrand y² dx + x dy."
    >
      <Plane x={[-0.2, 2.6]} y={[-0.2, 4.6]} tickStep={0.5} maxHeight={560} axisLabels={['x', 'y']} label="Four routes from (0, 0) to (2, 4) over light grey arrows of the field F = ⟨y², x⟩: the parabola y = x² with work 11.733, the straight line y = 2x with work 14.667, right along the x-axis then up with work 8.000, and up the y-axis then right with work 32.000">
        <BackgroundField scale={F123_ARROW_SCALE} cap={F123_ARROW_CAP} />
        {ROUTES.map((r) =>
          r.pts ? <PolyLine key={r.id} pts={r.pts} series={r.series} width={3.5} /> : <ParamPlot key={r.id} p={(t) => [t, t * t]} t={[0, 2]} series={r.series} width={3.5} samples={80} />,
        )}
        {ROUTES.flatMap((r) =>
          (r.pts && r.pts.length > 2 ? [0.25, 0.75] : [0.5]).map((t) => <Arrow key={`${r.id}${t}`} from={r.at(t - 0.02)} to={r.at(t + 0.02)} series={r.series} width={3.5} />),
        )}
        {ROUTES.map((r) => {
          const pos = ROUTE_LABEL_POS[r.id]
          return (
            <Tag key={`l${r.id}`} at={pos.at} anchor={pos.anchor} offset={pos.offset} series={r.series}>
              {fmt(r.work, 3)}
            </Tag>
          )
        })}
        <SeriesDot at={[0, 0]} series="lib-ink" r={4.5} label="(0, 0)" labelOffset={[8, -8]} />
        <SeriesDot at={[2, 4]} series="lib-ink" r={4.5} label="(2, 4)" labelOffset={[-52, 4]} />
      </Plane>
      <LegendList>
        {ROUTES.map((r) => (
          <LegendItem key={r.id} series={r.series}>
            {r.name}: {fmt(r.work, 3)}
          </LegendItem>
        ))}
      </LegendList>
    </Fig>
  )
}

/* ───────── f12-4 ───────── */

function F124Fig() {
  const circle = useMemo(() => f124Circle(), [])
  const leg1 = useMemo(() => f124Leg(1), [])
  const arc = useMemo(() => f124Leg(2), [])
  const leg3 = useMemo(() => f124Leg(3), [])
  const a60 = Math.PI / 3
  const tip = (t: number): Vec2 => [F124_R * Math.cos(t), F124_R * Math.sin(t)]
  return (
    <Fig
      id="f12-4"
      number="12.3"
      title="Reading line integrals from geometry: field along the path, field across the path, and a sector."
      note="Arrows are the swirl field. On the circle and arc it is tangent to the path; along the straight legs it is perpendicular, so those legs contribute nothing."
    >
      <PanelGrid cols={2}>
        <Panel title="(a) swirl on the circle of radius 2" footer={<span>F · T = {fmt(F124_FT, 0)} everywhere; length 4π = {fmt(F124_LENGTH, 3)}; work per lap 8π = {fmt(F124_LAP, 3)}</span>}>
          <Plane x={[-2.5, 2.5]} y={[-2.5, 2.5]} tickStep={1} maxHeight={380} axisLabels={['x', 'y']} label="The swirl field ⟨−y, x⟩ on the circle of radius 2: 24 arrows of length 0.4 at every 15 degrees, each tangent to the circle, which is traversed counterclockwise; F · T = 2 everywhere, the length is 4π and the work per lap is 8π">
            <ParamPlot p={(t) => [F124_R * Math.cos(t), F124_R * Math.sin(t)]} t={[0, 2 * Math.PI]} muted width={1.75} samples={120} />
            <Arrow from={tip(1.25)} to={tip(1.35)} muted width={2} />
            {circle.map((a, k) => (
              <Arrow key={k} from={a[0]} to={a[1]} series="lib-c1" width={2} />
            ))}
            <LabelPick at={[0, 0]} long="F · T = 2" short="F·T = 2" anchor="middle" offset={[0, 4]} min={0} />
          </Plane>
        </Panel>
        <Panel title="(b) the sector of radius 2 and angle 60°" footer={<span>contributions 0, {fmt(F124_CONTRIB[1], 3)}, 0; total {fmt(F124_SECTOR_TOTAL, 3)}</span>}>
          <Plane x={[-0.4, 2.6]} y={[-0.4, 2.4]} tickStep={0.5} maxHeight={380} axisLabels={['x', 'y']} label="The sector of radius 2 between angles 0 and 60 degrees, boundary traversed counterclockwise: along the x-axis the swirl arrows are perpendicular to the leg (contribution 0), along the arc they are tangent (contribution 4π/3 = 4.189), along the ray at 60 degrees they are perpendicular (contribution 0); total 4π/3">
            <Arrow from={[0, 0]} to={[2, 0]} series="lib-ink" width={2} />
            <ParamPlot p={(t) => tip(t)} t={[0, a60]} series="lib-ink" width={2} samples={60} />
            <Arrow from={tip(a60 - 0.04)} to={tip(a60)} series="lib-ink" width={2} />
            <Arrow from={tip(a60)} to={[0, 0]} series="lib-ink" width={2} />
            {leg1.map((a, k) => (
              <Arrow key={`l1${k}`} from={a[0]} to={a[1]} series="lib-c3" width={2} />
            ))}
            {arc.map((a, k) => (
              <Arrow key={`ar${k}`} from={a[0]} to={a[1]} series="lib-c1" width={2} />
            ))}
            {leg3.map((a, k) => (
              <Arrow key={`l3${k}`} from={a[0]} to={a[1]} series="lib-c3" width={2} />
            ))}
            <Tag at={[1, 0]} anchor="middle" offset={[0, 20]} series="lib-c3">0</Tag>
            <Tag at={[1.2 * Math.cos(a60), 1.2 * Math.sin(a60)]} anchor="end" offset={[-8, -4]} series="lib-c3">0</Tag>
            <Tag at={tip(a60 / 2)} anchor="start" offset={[10, 0]} series="lib-c1">4.189</Tag>
          </Plane>
        </Panel>
      </PanelGrid>
      <Lines>
        <p>Panel (a): F · T = {fmt(F124_FT, 0)}, work per lap {fmt(F124_LAP, 3)} (= 8π).</p>
        <p>
          Panel (b): leg 1 (along the x-axis) 0, arc 4π/3 = {fmt(F124_ARC, 3)}, leg 3 (along the ray at 60°) 0; total {fmt(F124_SECTOR_TOTAL, 3)}.
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">swirl arrows tangent to the path (circle in (a), arc in (b)), length 0.2 per unit |F|</LegendItem>
        <LegendItem series="lib-c3">swirl arrows perpendicular to the straight legs, at s = 0.4, 0.8, 1.2, 1.6, 2.0 along each leg</LegendItem>
        <LegendItem series="lib-ink">the path, with its counterclockwise direction</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i12-1 ───────── */

function WorkBar({ field, w }: { field: FieldId; w: number }) {
  const [lo, hi] = workLimits(field)
  const pct = hi - lo < 1e-9 ? 50 : ((w - lo) / (hi - lo)) * 100
  return (
    <div className="mt-4">
      <p className="label-mono mb-2 text-ink-muted">Work W between its limiting values</p>
      <div role="img" aria-label={`Number line from ${fmt(lo, 0)} to ${fmt(hi, 0)} with the current work W = ${fmt(w, 3)} marked`} className="relative mx-2 h-6">
        <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-line" />
        <span aria-hidden="true" className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2" style={{ left: `${Math.min(100, Math.max(0, pct))}%`, background: 'var(--lib-c1)', borderColor: 'var(--color-paper)' }} />
      </div>
      <div className="mx-2 flex justify-between text-xs text-ink-muted tabular-nums">
        <span>{fmt(lo, 0)}</span>
        <span>{hi - lo < 1e-9 ? 'every route gives the same value' : 'W'}</span>
        <span>{fmt(hi, 0)}</span>
      </div>
    </div>
  )
}

function I121Fig() {
  const [field, setField] = useState<FieldId>(I121_DEFAULT.field)
  const [p, setP] = useState(I121_DEFAULT.p)
  const W = work(field, p)
  const W1 = work(field, 1)
  const scale = i121Scale(field)
  const reset = () => {
    setField(I121_DEFAULT.field)
    setP(I121_DEFAULT.p)
  }
  const straight = Math.abs(p - 1) < 1e-9
  const parts = workPartsA(p)
  const formula =
    field === 'A'
      ? `32/(2p+1) + 8p/(p+1) = ${fmt(parts[0], 3)} + ${fmt(parts[1], 3)}`
      : field === 'B'
        ? 'W = 8 for every p'
        : `8(p − 1)/(p + 1) = 8·${fmt(p - 1, 2)}/${fmt(p + 1, 2)}`
  return (
    <Fig
      id="i12-1"
      number="12.5"
      kind="Interactive"
      title="Bend the route between two fixed points and watch the work."
      note="The endpoints are fixed. Moving the slider bends the route; for fields A and C the work changes, for field B it does not."
    >
      <Plane x={[-0.2, 2.6]} y={[-0.2, 4.6]} tickStep={0.5} maxHeight={520} axisLabels={['x', 'y']} label={`Field ${field} (${FIELD_TEXT[field]}) as light grey arrows, the route y = 4(x/2)^p from (0, 0) to (2, 4) for p = ${fmt(p, 2)} with its direction arrowhead, and the straight route p = 1 as a dashed reference; the work along the current route is ${fmt(W, 3)}`}>
        <BackgroundField scale={scale} cap={0.35} field={field} />
        <PolyLine pts={[[0, 0], [2, 4]]} series="lib-c2" width={2} dashed opacity={0.8} />
        <ParamPlot p={(s) => routePoint(p, s)} t={[0, 1]} series="lib-c1" width={3.5} samples={120} />
        <Arrow from={routePoint(p, 0.48)} to={routePoint(p, 0.53)} series="lib-c1" width={3.5} />
        <SeriesDot at={[0, 0]} series="lib-ink" r={4.5} label="(0, 0)" labelOffset={[8, -8]} />
        <SeriesDot at={[2, 4]} series="lib-ink" r={4.5} label="(2, 4)" labelOffset={[-52, 4]} />
      </Plane>
      <fieldset className="mt-4 min-w-0">
        <legend className="label-mono mb-2 text-ink-muted">Field</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {FIELD_IDS.map((f) => (
            <label key={f} className="flex items-center gap-2 text-sm text-ink">
              <input type="radio" name="i12-1-field" value={f} checked={field === f} onChange={() => setField(f)} className="size-4 accent-[var(--lib-c1)]" />
              {FIELD_TEXT[f]}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-4">
        <ControlGrid max={1}>
          <RangeField name="p" message="p must be between 0.25 and 4" label="Shape parameter p" value={p} min={I121_P_RANGE[0]} max={I121_P_RANGE[1]} step={0.05} onChange={setP} format={(v) => fmt(v, 2)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p>p = {fmt(p, 2)}</p>
        <p className="font-semibold" style={{ color: 'var(--lib-c1)' }}>
          W = {fmt(W, 3)}
        </p>
        <p>
          W(p = 1, straight line) = {fmt(W1, 3)}
        </p>
        <p>{formula}</p>
        {field === 'C' && straight ? <p>straight line: work is exactly 0</p> : null}
        {field === 'B' ? <p>same value on every route: this field is a gradient (Chapter 13)</p> : null}
      </Lines>
      <WorkBar field={field} w={W} />
      <LegendList>
        <LegendItem series="lib-c1">the route y = 4(x/2)^p and its work W (marker on the number line)</LegendItem>
        <LegendItem series="lib-c2">the straight line p = 1 for reference (dashed)</LegendItem>
      </LegendList>
    </Fig>
  )
}

export function Ch12Visual({ id }: { id: string }) {
  switch (id) {
    case 'f12-1':
      return <F121Fig />
    case 'f12-2':
      return <F122Fig />
    case 'f12-4':
      return <F124Fig />
    case 'f12-3':
      return <F123Fig />
    case 'i12-1':
      return <I121Fig />
    default:
      return null
  }
}
