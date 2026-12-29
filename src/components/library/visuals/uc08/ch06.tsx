import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, ButtonRow, DragPoint, LegendItem, Plane, PlaneText, Poly, PolyLine, StrictSliderField, fmtTrim, type Vec2 } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn } from '@/components/library/plot-kit'
import { LogRealSliderField } from '../uc03/shared'
import { CLine, DiamondMark, Fig, LegendList, Lines, LogPlot, Panel, PanelGrid, SDot, SegToggle, SquareMark, StarMark, ticks } from './shared'
import { EllipseOutline, Hatch, TriangleMark, logPts } from './plots'
import { F65_AC_AREA, F65_AC_GAP, F65_CG_AREA, F65_CG_GAP, F65_CHEB_AREA, F65_CHEB_GAP, F65_MVE_AREA, F65_MVE_GAP } from './data-ch06'
import {
  F6_XSTAR,
  METHOD_NAMES,
  P0_BOX,
  POLYGONS,
  RUN_MAX,
  TRAP,
  cgBound,
  centroid,
  clampInside,
  clipPoly,
  coneFraction,
  cuttingRun,
  extremes,
  f62Panels,
  kelley,
  kelleyGap,
  kelleyL,
  kelleyU,
  levelPolygon,
  lineInWindow,
  mveFactor,
  polyArea,
  polyCuts,
  polygonCenters,
  rhoAt,
  rhoCurve,
  triRho,
  chebyshev,
  mveCenter,
  analyticCenter,
  P0_CUTS,
  type Method,
  type P2,
  type PolygonSpec,
} from './math-ch06'
import { dec, sig } from './math-shared'
import type { Pt } from './math-shared'

const box = (x: [number, number], y: [number, number]): P2[] => [[x[0], y[0]], [x[1], y[0]], [x[1], y[1]], [x[0], y[1]]]
const pct = (v: number) => `${Math.round(v * 100)}%`
const powTick = (e: number) => (e === 0 ? '1' : e === 1 ? '10' : `10${e < 0 ? '⁻' : ''}${String(Math.abs(e)).split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(c)]).join('')}`)
const expTicks = (lo: number, hi: number, step = 1) => {
  const out: { v: number; label: string }[] = []
  for (let e = lo; e <= hi; e += step) out.push({ v: e, label: powTick(e) })
  return out
}

/* ───────────────────────── f6-1 ───────────────────────── */

const W61 = box([-2, 3], [-2, 3])

function CutPanel({ title, b, ghostB }: { title: string; b: number; ghostB?: number }) {
  const q: P2 = [2, 1]
  const g: P2 = [1, 1]
  const gn = Math.hypot(g[0], g[1])
  const removed = clipPoly(W61, [-1, -1], -b)
  const extra = ghostB !== undefined ? clipPoly(clipPoly(W61, [-1, -1], -b), [1, 1], ghostB) : []
  const line = lineInWindow(g, b, [-2, 3], [-2, 3])
  const ghost = ghostB !== undefined ? lineInWindow(g, ghostB, [-2, 3], [-2, 3]) : null
  const lab = (c: number) => levelPolygon(c, W61)
  return (
    <Panel title={title}>
      <Plane x={[-2, 3]} y={[-2, 3]} tickStep={1} axisLabels={['z1', 'z2']} maxHeight={380} label={`${title}. Contours of f at levels 1.5, 2, 3, 4 and 5, the minimizer x⋆ = (1/3, 2/3), the query point x = (2, 1) with subgradient g = (1, 1), and the cut line z1 + z2 = ${b}. The half-plane z1 + z2 > ${b} is cut away${ghostB !== undefined ? '; the neutral line z1 + z2 = 3 is also drawn, and the strip between the two lines is the extra region removed by the deep cut' : ''}.`}>
        {[1.5, 2, 3, 4, 5].map((c) => (
          <Poly key={c} pts={lab(c)} series="lib-ink" opacity={0} width={1} />
        ))}
        <Hatch pts={removed} />
        {ghostB !== undefined && ghost ? <PolyLine pts={ghost} series="lib-c2" width={2} dashed opacity={0.45} /> : null}
        {line ? <PolyLine pts={line} series="lib-c2" width={3} /> : null}
        <StarMark at={F6_XSTAR} series="lib-c3" r={9} />
        <PlaneText at={F6_XSTAR} anchor="end" offset={[-10, 14]} className="fill-ink text-[12px]">X = {'{x⋆}'}</PlaneText>
        <Arrow from={q} to={[q[0] + (0.7 * g[0]) / gn, q[1] + (0.7 * g[1]) / gn]} series="lib-c2" width={2.5} label="g" labelOffset={[6, -4]} />
        <SDot at={q} series="lib-c1" r={5.5} />
        <PlaneText at={q} anchor="start" offset={[-4, 20]} className="fill-ink text-[12px]">x</PlaneText>
        <PlaneText at={[2.55, 2.45]} anchor="middle" className="fill-ink text-[11px]">cut away</PlaneText>
        {extra.length > 2 ? <PlaneText at={[0.1, 2.15]} anchor="middle" className="fill-ink text-[11px]">extra region removed</PlaneText> : null}
      </Plane>
    </Panel>
  )
}

function F61() {
  return (
    <Fig
      id="f6-1"
      number="6.1"
      title="A neutral cut passes through the query point; a deep cut with the same normal is pushed past it."
      note="Contours of the running example's f, with the query point x = (2, 1) and the minimizer x⋆. Left: the neutral cut from the subgradient passes through x. Right: knowing a value f̄ = 1.5 ≥ f⋆ moves the cut past x, removing the strip between the two lines as well."
    >
      <PanelGrid cols={2}>
        <CutPanel title="neutral cut: z1 + z2 ≤ 3" b={3} />
        <CutPanel title="deep cut (f̄ = 1.5): z1 + z2 ≤ 1.5" b={1.5} ghostB={3} />
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c2">cut line (solid); on the right the neutral line is dashed and faint; hatched area: removed; the contours f = 1.5, 2, 3, 4, 5 are the thin grey triangles</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f6-2 ───────────────────────── */

const TRI = POLYGONS.triangle.verts
const W62: [number, number] = [-0.05, 1.05]

function KeptPanel({ q, a, kept, title }: { q: P2; a: P2; kept: number; title: string }) {
  const b = a[0] * q[0] + a[1] * q[1]
  const keptPoly = clipPoly(TRI, a, b)
  const removed = clipPoly(TRI, [-a[0], -a[1]], -b)
  const line = lineInWindow(a, b, W62, W62)
  return (
    <Panel title={title}>
      <Plane x={W62} y={W62} tickStep={0.5} maxHeight={300} label={`${title}. The triangle with vertices (0, 0), (1, 0), (0, 1), the query point (${dec(q[0], 3)}, ${dec(q[1], 3)}) and the cut with normal (${a[0]}, ${a[1]}); the kept part has ${pct(kept)} of the area.`}>
        <Poly pts={keptPoly} series="lib-c1" opacity={0.35} width={0} />
        <Hatch pts={removed} gap={6} />
        <Poly pts={TRI} series="lib-ink" opacity={0} width={2} />
        {line ? <PolyLine pts={line} series="lib-c2" width={2.5} /> : null}
        <SDot at={q} series="lib-c2" r={5.5} />
        <PlaneText at={[0.62, 0.62]} anchor="start" offset={[8, -4]} className="fill-ink text-[12px]">kept: {pct(kept)}</PlaneText>
      </Plane>
    </Panel>
  )
}

function F62() {
  const p = useMemo(() => f62Panels(), [])
  const names = ['normal (−1, −1): keeps z1 + z2 ≥ 0.2', 'normal (1, 1): keeps z1 + z2 ≤ 0.2', 'normal (0, 1): keeps z2 ≤ 1/3', 'normal (0, −1): keeps z2 ≥ 1/3']
  return (
    <Fig
      id="f6-2"
      number="6.2"
      title="From a central query point every cut removes a good share; from an off-center point an unlucky cut removes almost nothing."
      note="The same triangle cut through two different query points by two opposite cuts. From the corner point the worse of the two cuts keeps 96% of the area; from the centroid no cut keeps more than 5/9. The oracle, not the algorithm, picks the cut."
    >
      <p className="label-mono mb-3 text-ink">off-center query (0.1, 0.1): worst case 0.96</p>
      <PanelGrid cols={2}>
        <KeptPanel q={p[0].q} a={p[0].a} kept={p[0].kept} title={names[0]} />
        <KeptPanel q={p[1].q} a={p[1].a} kept={p[1].kept} title={names[1]} />
      </PanelGrid>
      <p className="label-mono mb-3 mt-8 text-ink">centroid query: worst case 0.556</p>
      <PanelGrid cols={2}>
        <KeptPanel q={p[2].q} a={p[2].a} kept={p[2].kept} title={names[2]} />
        <KeptPanel q={p[3].q} a={p[3].a} kept={p[3].kept} title={names[3]} />
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">shaded: kept region P(k+1); hatched: removed; line: the cut through the query point (dot)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i6-2 ───────────────────────── */

type PolyId = PolygonSpec['id']
const WIN62: Record<PolyId, { x: [number, number]; y: [number, number] }> = {
  triangle: { x: [-0.1, 1.1], y: [-0.1, 1.1] },
  square: { x: [-0.1, 1.1], y: [-0.1, 1.1] },
  trapezoid: { x: [-2.3, 2.3], y: [-1.4, 2.3] },
}

function I62() {
  const [pid, setPid] = useState<PolyId>('triangle')
  const [q, setQ] = useState<P2>([1 / 3, 1 / 3])
  const [theta, setTheta] = useState(90)
  const [notice, setNotice] = useState(false)
  const spec = POLYGONS[pid]
  const verts = spec.verts
  const edgeCuts = useMemo(() => polyCuts(verts), [verts])
  const centers = useMemo(() => polygonCenters(spec), [spec])
  const curve = useMemo(() => rhoCurve(verts, q), [verts, q])
  const ex = useMemo(() => extremes(verts, q, curve), [verts, q, curve])
  const area = polyArea(verts)
  const place = (p: P2) => {
    const r = clampInside(edgeCuts, p, 0.001)
    setNotice(r.clamped)
    setQ(r.q)
  }
  const choosePolygon = (id: PolyId) => {
    setPid(id)
    setQ(centroid(POLYGONS[id].verts) as P2)
    setNotice(false)
  }
  const reset = () => {
    setPid('triangle')
    setQ([1 / 3, 1 / 3])
    setTheta(90)
    setNotice(false)
  }
  const t = (theta * Math.PI) / 180
  const a: P2 = [Math.abs(Math.cos(t)) < 1e-15 ? 0 : Math.cos(t), Math.abs(Math.sin(t)) < 1e-15 ? 0 : Math.sin(t)]
  const b = a[0] * q[0] + a[1] * q[1]
  const kept = clipPoly(verts, a, b)
  const removed = clipPoly(verts, [-a[0], -a[1]], -b)
  const win = WIN62[pid]
  const line = lineInWindow(a, b, win.x, win.y)
  const scale = (win.x[1] - win.x[0]) * 0.13
  const rho = rhoAt(verts, q, theta)
  const rhoOpp = rhoAt(verts, q, theta + 180)
  const curvePts = useMemo(() => curve.map((v, i): Pt => [i / 10, v]), [curve])
  const symmetric = Math.abs(ex.worst - 0.5) < 1e-9 && Math.abs(ex.best - 0.5) < 1e-9
  const presets: { label: string; p: P2 }[] = [
    { label: 'Centroid', p: centers.cg },
    { label: 'Chebyshev center', p: centers.cheb },
    { label: 'Analytic center', p: centers.ac },
    { label: 'MVE center', p: centers.mve },
  ]
  return (
    <Fig
      id="i6-2"
      number="6.3"
      kind="Interactive"
      title="Drag the query point and rotate the cut: how much of the polygon can the worst cut keep?"
      note="Left: the polygon, the query point and a neutral cut through it; the shaded part is kept. Right: the kept fraction for every cut direction; its maximum is the worst case the oracle could force. The polygon stays fixed while the query point and cut direction change; ρ(θ) + ρ(θ + 180°) = 1 always."
    >
      <PanelGrid cols={2}>
        <Panel title="polygon, query point and cut">
          <Plane x={win.x} y={win.y} tickStep={pid === 'trapezoid' ? 1 : 0.5} maxHeight={420} label={`${spec.name}, query point (${dec(q[0], 4)}, ${dec(q[1], 4)}), cut direction ${dec(theta, 1)} degrees. The kept part holds ${dec(rho, 4)} of the area.`}>
            <Poly pts={kept} series="lib-c1" opacity={0.4} width={0} />
            <Hatch pts={removed} gap={6} />
            <Poly pts={verts} series="lib-ink" opacity={0} width={2} />
            {line ? <PolyLine pts={line} series="lib-c2" width={2.5} /> : null}
            <Arrow from={q} to={[q[0] + scale * a[0], q[1] + scale * a[1]]} series="lib-c2" width={2.5} />
            <DragPoint at={q} onChange={place} label="Query point" series="lib-c4" snap={0.001} step={0.01} shiftFactor={10} />
          </Plane>
        </Panel>
        <Panel title="kept fraction ρ(θ)">
          <Plane x={[0, 360]} y={[0, 1]} equal={false} bare aspect={0.8} maxHeight={420} label={`The kept fraction against the cut angle from 0 to 360 degrees. Worst case ${dec(ex.worst, 4)}, best case ${dec(ex.best, 4)}; at ${dec(theta, 1)} degrees it is ${dec(rho, 4)}.`}>
            <TickGrid xTicks={ticks(0, 360, 90, 0)} yTicks={ticks(0, 1, 0.25, 2)} xLabel="θ (degrees)" yLabel="ρ" />
            <HLine y={0.5} dashed width={1.25} />
            <HLine y={1 - 1 / Math.E} dashed width={1} />
            <PlaneText at={[360, 1 - 1 / Math.E]} anchor="end" offset={[-4, -5]} className="fill-ink-muted text-[11px]">CG guarantee 0.632</PlaneText>
            <HLine y={ex.worst} series="lib-c3" dotted dashed={false} width={1.75} />
            <Curve pts={curvePts} series="lib-c1" width={2.25} />
            <VLine x={theta} series="lib-c2" dashed={false} width={1.5} />
            <SDot at={[theta, rho]} series="lib-c2" r={5} />
          </Plane>
          <LegendList>
            <LegendItem series="lib-c1">ρ(θ) = area(kept)/area(P)</LegendItem>
            <LegendItem series="lib-c3">dotted: worst case max ρ; dashed grey: ρ = 1/2 and the CG guarantee 1 − 1/e</LegendItem>
          </LegendList>
        </Panel>
      </PanelGrid>
      <div className="mt-6 space-y-6">
        <SegToggle label="Polygon" value={pid} onChange={(v) => choosePolygon(v as PolyId)} options={[{ value: 'triangle', label: 'Triangle' }, { value: 'square', label: 'Square' }, { value: 'trapezoid', label: 'Trapezoid' }]} />
        <ControlGrid max={2}>
          <StrictSliderField name="Angle θ" label="Angle θ" unit="degrees" value={theta} min={0} max={359.9} step={0.1} onChange={setTheta} format={(v) => fmtTrim(v, 1)} />
        </ControlGrid>
        <ButtonRow label="Query point presets and reset">
          {presets.map((p) => (
            <ActionButton key={p.label} onClick={() => place(p.p)}>
              {p.label}
            </ActionButton>
          ))}
          {pid === 'triangle' ? <ActionButton onClick={() => place([0.1, 0.1])}>Corner (0.1, 0.1)</ActionButton> : null}
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>q = ({dec(q[0], 4)}, {dec(q[1], 4)}); polygon area {dec(area, 4)}</p>
        <p>ρ(θ) = {dec(rho, 4)}; ρ(θ + 180°) = 1 − ρ(θ) = {dec(rhoOpp, 4)}</p>
        <p>worst case max ρ = {dec(ex.worst, 4)}, first maximizer at θ = {dec(ex.worstAt, 1)}°; best case min ρ = {dec(ex.best, 4)} at θ = {dec(ex.bestAt, 1)}°</p>
        <p>bits guaranteed per query −log₂(max ρ) = {dec(-Math.log2(ex.worst), 3)}</p>
        {notice ? <p className="font-semibold">query point must be interior (on the boundary a cut can keep 100%)</p> : null}
        {symmetric ? <p className="font-semibold">centrally symmetric: every cut keeps exactly 1/2</p> : null}
        {rho === 0 ? <p>the kept region is a segment or a point: ρ = 0.0000</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f6-3 ───────────────────────── */

function F63() {
  const left = useMemo(() => Array.from({ length: 721 }, (_, i): Pt => [i / 2, triRho(i / 2)]), [])
  const ns = Array.from({ length: 30 }, (_, i) => i + 1)
  const asym = 1 - 1 / Math.E
  return (
    <Fig
      id="f6-3"
      number="6.4"
      title="Cuts through the center of gravity keep at most 1 − 1/e of the volume, and the cone shows this cannot be improved."
      note="Left: every line through the triangle's centroid keeps between 4/9 and 5/9 of its area. Right: the kept fraction for a cone cut parallel to its base through its centroid increases with the dimension towards 1 − 1/e, so no smaller dimension-free constant is possible; for n = 1, 2 the stated MVE factor 1 − 1/n lies below these values, which is the inconsistency discussed in Section 6.7."
    >
      <PanelGrid cols={2}>
        <Panel title="triangle, cuts through the centroid">
          <Plane x={[0, 360]} y={[0.4, 0.6]} equal={false} bare aspect={0.85} maxHeight={380} label="Kept fraction of the triangle for a cut through its centroid against the angle from 0 to 360 degrees. It oscillates between 4/9 = 0.444 and 5/9 = 0.556, reaching 5/9 at 0, 90 and 225 degrees and 4/9 at 45, 180 and 270 degrees.">
            <TickGrid xTicks={ticks(0, 360, 90, 0)} yTicks={ticks(0.4, 0.6, 0.05, 2)} xLabel="θ (degrees)" yLabel="ρ" />
            {[4 / 9, 1 / 2, 5 / 9].map((v, i) => (
              <g key={i}>
                <HLine y={v} dashed width={1.25} />
                <PlaneText at={[360, v]} anchor="end" offset={[-4, -5]} className="fill-ink-muted text-[11px]">{['4/9', '1/2', '5/9'][i]}</PlaneText>
              </g>
            ))}
            <Curve pts={left} series="lib-c1" width={2.5} />
          </Plane>
        </Panel>
        <Panel title="cones: kept fraction against dimension">
          <Plane x={[0, 31]} y={[0, 1]} equal={false} bare aspect={0.85} maxHeight={380} label={`Kept fraction of a cone cut through its centroid, 1 − (n/(n+1))ⁿ, for n from 1 to 30: 0.5 at n = 1, 0.5556 at n = 2, 0.6145 at n = 10 and 0.6261 at n = 30, rising towards 1 − 1/e = ${dec(asym, 4)}; the stated MVE factor 1 − 1/n is shown for comparison.`}>
            <TickGrid xTicks={[1, 5, 10, 15, 20, 25, 30].map((v) => ({ v, label: String(v) }))} yTicks={ticks(0, 1, 0.2, 1)} xLabel="n" yLabel="fraction" />
            <HLine y={asym} series="lib-c3" dashed width={1.75} />
            <PlaneText at={[31, asym]} anchor="end" offset={[-4, -6]} className="fill-ink text-[11px]">1 − 1/e = 0.632</PlaneText>
            {ns.map((n) => (
              <g key={n}>
                <SDot at={[n, mveFactor(n)]} series="lib-c4" r={3.75} ring />
                <SDot at={[n, coneFraction(n)]} series="lib-c1" r={3.5} />
              </g>
            ))}
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">cone through centroid: 1 − (n/(n+1))ⁿ (left: ρ(θ) of the triangle)</LegendItem>
        <LegendItem series="lib-c4">stated MVE factor 1 − 1/n (hollow)</LegendItem>
        <LegendItem series="lib-c3">1 − 1/e (dashed)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f6-4 ───────────────────────── */

function F64() {
  const c = useMemo(() => {
    const cuts = [...P0_CUTS, { a: [1, -2] as P2, b: 0 }]
    const poly = clipPoly(P0_BOX, [1, -2], 0)
    const ch = chebyshev(cuts, poly)!
    return { cg: centroid(poly) as P2, ch, ac: analyticCenter(cuts, ch.center, ch.r) as P2, mve: mveCenter(cuts, ch.center, ch.r)! }
  }, [])
  const detB = c.mve.B[0] * c.mve.B[2] - c.mve.B[1] ** 2
  return (
    <Fig
      id="f6-4"
      number="6.5"
      title="Four centers of the same localization polygon."
      note="The localization polygon after the first cut of every method on the running example, with its center of gravity, maximum-volume inscribed ellipse and center, largest inscribed disk and center, and analytic center. All four are interior and “central”, but they are different points, so the methods diverge from the second query on."
    >
      <Plane x={[-2.2, 2.2]} y={[-1.2, 2.2]} tickStep={1} axisLabels={['z1', 'z2']} maxHeight={470} label={`The polygon with vertices (−2, −1), (2, 1), (2, 2), (−2, 2) of area 8. Center of gravity (${dec(c.cg[0], 4)}, ${dec(c.cg[1], 4)}), MVE center (${dec(c.mve.center[0], 4)}, ${dec(c.mve.center[1], 4)}) with its inscribed ellipse of area ${dec(Math.PI * detB, 3)}, Chebyshev center (${dec(c.ch.center[0], 4)}, ${dec(c.ch.center[1], 4)}) with its largest disk of radius ${dec(c.ch.r, 4)}, analytic center (${dec(c.ac[0], 4)}, ${dec(c.ac[1], 4)}).`}>
        <Poly pts={TRAP} series="lib-ink" opacity={0.06} width={2} />
        <CLine p={[-2, 0.5]} d={[4, 1]} width={1.5} dash="2 4" />
        <EllipseOutline c={c.mve.center} B={c.mve.B} series="lib-c4" width={2} />
        <EllipseOutline c={c.ch.center} B={[c.ch.r, 0, c.ch.r]} series="lib-c2" width={2} />
        <StarMark at={F6_XSTAR} series="lib-c3" r={7} />
        <PlaneText at={F6_XSTAR} anchor="start" offset={[8, 16]} className="fill-ink text-[11px]">x⋆</PlaneText>
        <SDot at={c.cg} series="lib-c1" r={6} />
        <SquareMark at={c.mve.center} series="lib-c4" s={5.5} />
        <TriangleMark at={c.ch.center} series="lib-c2" r={8} />
        <DiamondMark at={c.ac} series="lib-c3" r={7} />
        <PlaneText at={c.cg} anchor="start" offset={[10, 22]} className="fill-ink text-[12px]">CG</PlaneText>
        <PlaneText at={c.mve.center} anchor="start" offset={[12, -10]} className="fill-ink text-[12px]">MVE</PlaneText>
        <PlaneText at={c.ac} anchor="end" offset={[-12, -10]} className="fill-ink text-[12px]">AC</PlaneText>
        <PlaneText at={c.ch.center} anchor="end" offset={[-12, 22]} className="fill-ink text-[12px]">Cheb</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">center of gravity CG ({dec(c.cg[0], 4)}, {dec(c.cg[1], 4)}) — filled circle</LegendItem>
        <LegendItem series="lib-c4">MVE center ({dec(c.mve.center[0], 4)}, {dec(c.mve.center[1], 4)}) — filled square, with the inscribed ellipse of area {dec(Math.PI * detB, 3)}</LegendItem>
        <LegendItem series="lib-c2">Chebyshev center ({dec(c.ch.center[0], 4)}, {dec(c.ch.center[1], 4)}) — filled triangle, with the largest disk of radius {dec(c.ch.r, 4)}</LegendItem>
        <LegendItem series="lib-c3">analytic center AC ({dec(c.ac[0], 4)}, {dec(c.ac[1], 4)}) — filled diamond; the small star is the minimizer x⋆. Dotted: the midline z2 = 1 + z1/4</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f6-5 ───────────────────────── */

const SERIES65: { name: string; s: 'lib-c1' | 'lib-c4' | 'lib-c2' | 'lib-c3'; gap: number[]; area: number[] }[] = [
  { name: 'CG', s: 'lib-c1', gap: F65_CG_GAP, area: F65_CG_AREA },
  { name: 'MVE', s: 'lib-c4', gap: F65_MVE_GAP, area: F65_MVE_AREA },
  { name: 'Chebyshev', s: 'lib-c2', gap: F65_CHEB_GAP, area: F65_CHEB_AREA },
  { name: 'analytic center', s: 'lib-c3', gap: F65_AC_GAP, area: F65_AC_AREA },
]

function F65() {
  const gaps = useMemo(() => SERIES65.map((s) => logPts(s.gap.map((v, i) => [i + 1, v] as const), -5)), [])
  const areas = useMemo(() => SERIES65.map((s) => logPts([[0, 16] as const, ...s.area.map((v, i) => [i + 1, v] as const)], -8)), [])
  const bound = useMemo(() => Array.from({ length: 26 }, (_, k): Pt => [k, Math.log10(cgBound(k))]), [])
  const xT = ticks(0, 25, 5, 0)
  return (
    <Fig
      id="f6-5"
      number="6.6"
      evidence={['SYNTHESIS', 'FORMAL MODEL']}
      title="All four center methods shrink the localization polygon geometrically on the running example."
      note="Left: best objective gap; right: area of the localization polygon, both on log scales, for 25 queries of each method on the running example. The dashed line is the worst-case guarantee of the center-of-gravity method; all methods do much better on this problem."
    >
      <PanelGrid cols={2}>
        <Panel title="best gap f_best − f⋆">
          <Plane x={[0, 25.5]} y={[-5, 1]} equal={false} bare aspect={0.9} maxHeight={380} label="Log-scale best gap against the number of queries k from 1 to 25 for the four methods. After 6 queries: CG 0.1693, MVE 0.0540, Chebyshev 0.1621, analytic 0.2985; after 25 queries all are below 2×10⁻⁴.">
            <TickGrid xTicks={xT} yTicks={expTicks(-5, 1)} xLabel="k" yLabel="gap" />
            {SERIES65.map((s, i) => (
              <g key={s.name}>
                <Curve pts={gaps[i]} series={s.s} width={2} />
                {gaps[i].map((p, j) => (
                  <SDot key={j} at={p} series={s.s} r={2.25} />
                ))}
              </g>
            ))}
          </Plane>
        </Panel>
        <Panel title="area of the localization polygon">
          <Plane x={[0, 25.5]} y={[-8, 2]} equal={false} bare aspect={0.9} maxHeight={380} label="Log-scale area of the localization polygon after k cuts, k from 0 to 25, for the four methods and the center-of-gravity guarantee 16(1 − 1/e)ᵏ. After 25 cuts the areas are about 3×10⁻⁸ to 2×10⁻⁷, far below the guarantee 1.7×10⁻⁴.">
            <TickGrid xTicks={xT} yTicks={expTicks(-8, 2, 2)} xLabel="k" yLabel="area" />
            <Curve pts={bound} series="lib-ink" width={2} dashed />
            <PlaneText at={[25.5, Math.log10(cgBound(25))]} anchor="end" offset={[-4, -8]} className="fill-ink text-[11px]">CG guarantee 16(1 − 1/e)ᵏ</PlaneText>
            {SERIES65.map((s, i) => (
              <g key={s.name}>
                <Curve pts={areas[i]} series={s.s} width={2} />
                {areas[i].map((p, j) => (
                  <SDot key={j} at={p} series={s.s} r={2.25} />
                ))}
              </g>
            ))}
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        {SERIES65.map((s) => (
          <LegendItem key={s.name} series={s.s}>
            {s.name}
          </LegendItem>
        ))}
        <li>Black dashed: the CG guarantee 16(1 − 1/e)ᵏ.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i6-1 ───────────────────────── */

const WIN61: [number, number] = [-2.1, 2.1]
const WINBOX = box(WIN61, WIN61)
const LEVELS61 = [1.25, 1.5, 2, 3, 4, 5]
const D61 = { method: 'cg' as Method, deep: false, s: 1 }
const METHOD_OPTIONS = [
  { value: 'cg', label: 'Center of gravity' },
  { value: 'mve', label: 'MVE' },
  { value: 'cheb', label: 'Chebyshev' },
  { value: 'ac', label: 'Analytic center' },
]

function I61() {
  const [method, setMethod] = useState<Method>(D61.method)
  const [deep, setDeep] = useState(D61.deep)
  const [s, setS] = useState(D61.s)
  const [k, setK] = useState(0)
  const states = useMemo(() => cuttingRun({ method, deep, s }), [method, deep, s])
  const last = states.length - 1
  const kk = Math.min(k, last)
  const st = states[kk]
  const prev = kk > 0 ? states[kk - 1] : null
  const reset = () => {
    setMethod(D61.method)
    setDeep(D61.deep)
    setS(D61.s)
    setK(0)
  }
  const restart = (fn: () => void) => {
    fn()
    setK(0)
  }
  const zmap = (p: Vec2): Vec2 => [p[0], p[1] / s]
  const lines = useMemo(() => st.cuts.map((c) => lineInWindow(c.a, c.b, WIN61, WIN61)), [st])
  const contours = useMemo(() => LEVELS61.map((c) => levelPolygon(c, WINBOX)), [])
  const areaPts = states.slice(0, kk + 1).map((x): readonly [number, number] => [x.k, x.area])
  const gapPts = states.slice(1, kk + 1).map((x): readonly [number, number] => [x.k, Math.max((x.fbest as number) - 1, 0)])
  const areaCurve = logPts(areaPts, -9)
  const gapCurve = logPts(gapPts, -5)
  const boundCurve = useMemo(() => Array.from({ length: 26 }, (_, i): Pt => [i, Math.log10(cgBound(i))]), [])
  const info = st.next?.info
  const ratio = prev && prev.area > 0 ? st.area / prev.area : null
  const bits = st.area > 0 ? Math.log2(16 / st.area) : null
  const canStep = !st.stop && kk < RUN_MAX
  const next = st.next
  return (
    <Fig
      id="i6-1"
      number="6.7"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Cutting-plane lab: localize the minimizer of a piecewise-linear function with four different centers."
      note="The polygon is everything not yet ruled out about the location of the minimizer (star). Each query evaluates one subgradient and adds one cut. The function and starting box stay fixed; the method, cut type and coordinate stretch change. The volume plot shows steady geometric shrinkage below the center-of-gravity guarantee."
    >
      <PanelGrid cols={2}>
        <Panel title={`${METHOD_NAMES[method]}, ${deep ? 'deep' : 'neutral'} cuts`}>
          <Plane x={WIN61} y={WIN61} tickStep={1} axisLabels={['z1', 'z2']} maxHeight={470} label={`Localization polygon after ${kk} queries of the ${METHOD_NAMES[method]} method on the box [−2, 2]², area ${sig(st.area, 4)}, with ${st.cuts.length} inequalities. The next query point is (${next ? dec(next.center[0], 4) : '—'}, ${next ? dec(next.center[1], 4) : '—'}). The star marks the minimizer (1/3, 2/3).`}>
            {contours.map((p, i) => (
              <Poly key={i} pts={p} series="lib-ink" opacity={0} width={1} />
            ))}
            <Poly pts={st.poly} series="lib-c1" opacity={0.3} width={2} />
            {lines.map((l, i) => (l && i >= 4 && i !== st.newest ? <PolyLine key={i} pts={l} series="lib-ink" width={1} opacity={0.5} /> : null))}
            {st.newest >= 4 && lines[st.newest] ? <PolyLine pts={lines[st.newest] as Vec2[]} series="lib-c2" width={3} /> : null}
            {info?.ellipse && method === 'mve' ? <EllipseOutline c={info.ellipse.center} B={info.ellipse.B} series="lib-c4" width={1.5} map={zmap} /> : null}
            {info?.disk ? <EllipseOutline c={info.disk.c} B={[info.disk.r, 0, info.disk.r]} series="lib-c4" width={1.5} map={zmap} /> : null}
            <StarMark at={F6_XSTAR} series="lib-c3" r={8} />
            {st.queries.map((p, i) => (
              <g key={i}>
                <SDot at={p} series="lib-c4" r={3.5} />
                <PlaneText at={p} anchor="start" offset={[6, -6]} className="fill-ink text-[11px]">{String(i + 1)}</PlaneText>
              </g>
            ))}
            {next ? <SDot at={next.center} series="lib-c4" r={6.5} ring /> : null}
          </Plane>
          <LegendList>
            <LegendItem series="lib-c1">shaded: the polygon P_k; thin grey lines: past cuts; the newest cut is the heavy blue-green line</LegendItem>
            <LegendItem series="lib-c4">small numbered dots: past queries; ring: the next query{method === 'cheb' ? '; thin outline: the largest inscribed disk' : method === 'mve' ? '; thin outline: the maximum-volume inscribed ellipse' : ''}</LegendItem>
          </LegendList>
        </Panel>
        <div className="min-w-0 space-y-6">
          <Panel title="area of P_k (log scale)">
            <LogPlot x={[0, 25]} yExp={[-9, 2]} xTicks={ticks(0, 25, 5, 0)} yStep={3} xLabel="k" yLabel="area" aspect={0.55} maxHeight={230} label={`Log-scale area of the localization polygon after ${kk} queries, with the center-of-gravity guarantee 16(1 − 1/e)ᵏ. Current area ${sig(st.area, 4)}.`}>
              <Curve pts={boundCurve} series="lib-ink" width={1.75} dashed />
              <Curve pts={areaCurve} series="lib-c1" width={2.25} />
              {areaCurve.map((p, i) => (
                <SDot key={i} at={p} series="lib-c1" r={2.5} />
              ))}
            </LogPlot>
          </Panel>
          <Panel title="best gap f_best − f⋆ (log scale)">
            <LogPlot x={[0, 25]} yExp={[-5, 1]} xTicks={ticks(0, 25, 5, 0)} xLabel="k" yLabel="gap" aspect={0.55} maxHeight={230} label={`Log-scale best gap against the number of queries ${kk}${st.fbest === null ? ': no query yet' : `: ${sig((st.fbest as number) - 1, 4)}`}.`}>
              <Curve pts={gapCurve} series="lib-c2" width={2.25} />
              {gapCurve.map((p, i) => (
                <SDot key={i} at={p} series="lib-c2" r={2.5} />
              ))}
            </LogPlot>
          </Panel>
          <p className="text-xs text-ink-muted">Dashed black line: the guarantee 16(1 − 1/e)ᵏ.</p>
        </div>
      </PanelGrid>
      <div className="mt-6 space-y-6">
        <SegToggle label="Method" value={method} onChange={(v) => restart(() => setMethod(v as Method))} options={METHOD_OPTIONS} />
        <SegToggle label="Cut type" value={deep ? 'deep' : 'neutral'} onChange={(v) => restart(() => setDeep(v === 'deep'))} options={[{ value: 'neutral', label: 'Neutral' }, { value: 'deep', label: 'Deep' }]} />
        <ControlGrid max={2}>
          <LogRealSliderField label="Stretch s (the method runs in y = (z1, s·z2))" value={s} min={0.25} max={4} step={0.001} onChange={(v) => restart(() => setS(v))} format={(v) => fmtTrim(v, 3)} />
        </ControlGrid>
        <ButtonRow label="Run controls">
          <ActionButton onClick={() => setK(Math.min(last, kk + 1))} disabled={!canStep}>Query once</ActionButton>
          <ActionButton onClick={() => setK(Math.min(last, kk + 10))} disabled={!canStep}>Run 10</ActionButton>
          <ActionButton onClick={() => setK(last)} disabled={!canStep}>Run to 25</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>k = {kk} queries; area of P_k = {sig(st.area, 4)}; inequalities: {st.cuts.length}</p>
        {next ? (
          <p>next query ({dec(next.center[0], 4)}, {dec(next.center[1], 4)}); f there = {dec(next.f, 4)} on piece {next.piece}</p>
        ) : (
          <p>next query: none</p>
        )}
        <p>f_best − f⋆ = {st.fbest === null ? '—' : sig((st.fbest as number) - 1, 4)}</p>
        <p>last volume ratio area(P_k)/area(P_(k−1)) = {ratio === null ? '—' : dec(ratio, 3)}; bits so far log₂(16/area) = {bits === null ? '—' : dec(bits, 2)}</p>
        <p className="font-semibold">{method === 'cheb' ? 'not affine invariant' : 'affine invariant: iterates unchanged under stretching'}</p>
        {info?.tie ? <p className="font-semibold">tie: midpoint of the Chebyshev centers</p> : null}
        {st.stop ? <p className="font-semibold">{st.stop}</p> : null}
        {kk >= RUN_MAX && !st.stop ? <p>25 queries made: the run ends here</p> : null}
        <p>stretch s = {fmtTrim(s, 3)} (applied exactly)</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f6-6 ───────────────────────── */

const tangents = [2, -1, 0.5, -0.25]

function F66() {
  const kel = useMemo(() => kelley(8), [])
  const xs = kel.x.slice(0, 5)

  const labelAt: [number, number][] = [[1.8, 3.2], [0.2, -1.4], [1.6, 1.35], [1.0, -0.56]]
  const model = useMemo(() => sampleFn((v) => Math.max(...tangents.map((a) => 2 * a * v - a * a)), -1, 2, 300), [])
  const parab = useMemo(() => sampleFn((v) => v * v, -1, 2, 200), [])
  const ks = Array.from({ length: 8 }, (_, i) => i + 1)
  const gapCurve = logPts(ks.map((k) => [k, kelleyGap(k)] as const), -4)
  const uPts: Pt[] = ks.map((k) => [k, kelleyU(k)])
  const lPts: Pt[] = ks.map((k) => [k, kelleyL(k)])
  return (
    <Fig
      id="f6-6"
      number="6.8"
      title="Kelley's method builds a piecewise-linear under-estimator from tangents and queries its minimizer."
      note="Left: tangent lines of x² collected at the query points and their maximum, the piecewise-linear model; Kelley's method queries the model's minimizer next. Right: the certified bounds L(k) ≤ p⋆ ≤ U(k) closing in on p⋆ = 0; the gap falls by a factor 4 each step and reaches 10⁻³ at k = 8."
    >
      <PanelGrid cols={2}>
        <Panel title="tangents and the model, k = 4">
          <Plane x={[-1, 2]} y={[-8.5, 4.5]} equal={false} aspect={1.05} maxHeight={470} tickStep={[0.5, 2]} axisLabels={['x', 'value']} label="The parabola x² on −1 to 2, the four tangent lines at the query points 2, −1, 1/2 and −1/4, their maximum (the model), and the model's minimizer at x = 1/8 with value −1/8. The query points x(1) to x(5) are 2, −1, 0.5, −0.25 and 0.125.">
            <Curve pts={parab} series="lib-ink" width={2} />
            {tangents.map((a) => (
              <CLine key={a} p={[a, a * a]} d={[1, 2 * a]} series="lib-c2" width={1.25} />
            ))}
            <Curve pts={model} series="lib-c1" width={3.25} />
            {tangents.map((a, i) => (
              <PlaneText key={`t${a}`} at={labelAt[i]} anchor="start" offset={[6, i === 1 ? 14 : -6]} series="lib-c2">k = {i + 1}</PlaneText>
            ))}
            {xs.map((x, i) => (
              <g key={x}>
                <PolyLine pts={[[x, x * x], [x, 0]]} series="lib-ink" width={1} opacity={0.35} dashed />
                <SDot at={[x, x * x]} series="lib-c4" r={4.5} />
                <PlaneText at={[x, x * x]} anchor={x < 0 ? 'end' : 'start'} offset={[x < 0 ? -7 : 7, i === 4 ? -10 : 14]} className="fill-ink text-[11px]">{String(i + 1)}</PlaneText>
              </g>
            ))}
            <SDot at={[0.125, -0.125]} series="lib-c1" r={5.5} ring />
            <PlaneText at={[0.125, -0.125]} anchor="start" offset={[10, 20]} className="fill-ink text-[11px]">L(4) = −1/8</PlaneText>
          </Plane>
          <LegendList>
            <LegendItem series="lib-c2">tangents of x² at x(1) = 2, x(2) = −1, x(3) = 1/2, x(4) = −1/4, labelled with k</LegendItem>
            <LegendItem series="lib-c1">the model max of the four tangents; its minimizer x(5) = 1/8 (hollow ring) has value L(4) = −1/8</LegendItem>
            <LegendItem series="lib-c4">numbered dots: the query points x(1) … x(5) on the parabola (dashed drops to the axis)</LegendItem>
          </LegendList>
        </Panel>
        <Panel title="certified bounds and the gap">
          <Plane x={[0.5, 8.5]} y={[-8.5, 4.5]} equal={false} bare aspect={0.7} maxHeight={300} label="Upper bounds U(k) = 4^(2−k) and lower bounds L(k) = −2·4^(2−k) for k from 1 to 8 on a linear scale, closing in on the optimal value 0.">
            <TickGrid xTicks={ticks(1, 8, 1, 0).map((t) => t)} yTicks={ticks(-8, 4, 4, 0)} xLabel="k" yLabel="bound" />
            <HLine y={0} dashed width={1.25} />
            <PlaneText at={[8.5, 0]} anchor="end" offset={[-4, -6]} className="fill-ink-muted text-[11px]">p⋆ = 0</PlaneText>
            <Curve pts={uPts} series="lib-c3" width={1.25} />
            <Curve pts={lPts} series="lib-c1" width={1.25} />
            {ks.map((k) => (
              <g key={k}>
                <SDot at={[k, kelleyU(k)]} series="lib-c3" r={4} />
                <SDot at={[k, kelleyL(k)]} series="lib-c1" r={4} />
              </g>
            ))}
          </Plane>
          <div className="mt-4">
            <Plane x={[0.5, 8.5]} y={[-4, 2]} equal={false} bare aspect={0.5} maxHeight={230} label="Gap U(k) − L(k) = 3·4^(2−k) on a log scale from 10⁻⁴ to 100, with the tolerance ε = 10⁻³ crossed at k = 8.">
              <TickGrid xTicks={ticks(1, 8, 1, 0)} yTicks={expTicks(-4, 2, 2)} xLabel="k" yLabel="gap" />
              <HLine y={-3} dashed width={1.25} />
              <PlaneText at={[0.5, -3]} anchor="start" offset={[6, -6]} className="fill-ink-muted text-[11px]">ε = 10⁻³</PlaneText>
              <Curve pts={gapCurve} series="lib-c2" width={2} />
              {gapCurve.map((p, i) => (
                <SDot key={i} at={p} series="lib-c2" r={3.5} />
              ))}
            </Plane>
          </div>
          <LegendList>
            <LegendItem series="lib-c3">U(k) = 4^(2−k): best value found: 4, 1, 1/4, 1/16, …</LegendItem>
            <LegendItem series="lib-c1">L(k) = −2·4^(2−k): model minimum: −8, −2, −1/2, −1/8, …</LegendItem>
            <LegendItem series="lib-c2">gap U − L = 3·4^(2−k), first below 10⁻³ at k = 8 ({dec(kelleyGap(8), 5)})</LegendItem>
          </LegendList>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch06Visual({ id }: { id: string }) {
  switch (id) {
    case 'f6-1':
      return <F61 />
    case 'f6-2':
      return <F62 />
    case 'i6-2':
      return <I62 />
    case 'f6-3':
      return <F63 />
    case 'f6-4':
      return <F64 />
    case 'f6-5':
      return <F65 />
    case 'i6-1':
      return <I61 />
    case 'f6-6':
      return <F66 />
    default:
      return null
  }
}

