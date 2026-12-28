import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { Scene3D, type Scene3DLabel, type Scene3DLine } from '@/components/library/surface-kit'
import { paramQuads } from '@/components/library/view3d'
import { ButtonRow, FnPlot, LegendItem, Plane, PolyLine, Poly, Segment, fmt, type Vec2 } from '@/components/library/viz-kit'
import { RadioMenu, Tag } from './field-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid, RangeField, SeriesDot } from './shared'
import { axes3, add3, scale3 } from './vec3'
import { TEXT_VIEW, arrow3, boxEdges, boxFaceQuad, boxQuads, curve, cyl, cylinderPatch, discPatch, lineOf, revolvedGraph, sphereGrid, spherePatch, steps, tint, FACE_ORDER, type BoxFace, type P3, type Quad3 } from './solid3'
import {
  F182,
  F185,
  I181_DEFAULT,
  I181_LIMITS,
  I182_DEFAULT,
  I182_LIMITS,
  PRESETS,
  amountSeries,
  boxFlux,
  cleanZero,
  cloudFacts,
  concentration,
  f182Fluxes,
  maxFn,
  ratioSeries,
  spherePoints,
  uOnSphere,
  type PresetId,
} from './math-ch18'

const PI = Math.PI
const O3: P3 = [0, 0, 0]
type Box = [[number, number], [number, number], [number, number]]
const f1 = (v: number) => fmt(v, 1)
const f3 = (v: number) => fmt(v, 3)
const f4 = (v: number) => fmt(v, 4)
const f4c = (v: number) => fmt(cleanZero(v), 4)
/** Arrow of the outward normal n (length k) from the point p. */
const normal = (p: P3, n: P3, series: Scene3DLine['series'] = 'lib-ink', k = 0.5, width = 2.5): Scene3DLine => arrow3(p, add3(p, scale3(n, k)), series, width)

/* ───────── f18-1 ───────── */

const B181: Box = [[-1.7, 1.7], [-1.7, 1.7], [-1.7, 1.7]]

function ClosedPanel({ label, bounds = B181, quads, lines = [], labels = [], max = 280 }: { label: string; bounds?: Box; quads: Quad3[]; lines?: Scene3DLine[]; labels?: Scene3DLabel[]; max?: number }) {
  return <Scene3D view={TEXT_VIEW} bounds={bounds} label={label} quads={quads} quadStroke="none" lines={lines} labels={labels} maxHeight={max} aspectPad={30} />
}

function F181Fig() {
  const sphereQ = useMemo(() => tint(spherePatch(1, [0, PI], [0, 2 * PI], 10, 24), 'lib-c1', 0.4), [])
  const boxB: Box = [[-0.5, 1.7], [-0.5, 1.7], [-0.7, 1.7]]
  const boxQ = useMemo(() => tint(boxQuads(O3, [1, 1, 1]), 'lib-c1', 0.4), [])
  const cylB: Box = [[-1.5, 1.5], [-1.5, 1.5], [-0.7, 2.7]]
  const cylQ = useMemo(() => [...tint(cylinderPatch(1, [0, 2 * PI], [0, 2], 24, 4), 'lib-c1', 0.4), ...tint(discPatch(1, 2, 3, 24), 'lib-c1', 0.4), ...tint(discPatch(1, 0, 3, 24), 'lib-c1', 0.4)], [])
  const hemiQ = useMemo(() => tint(spherePatch(1, [0, PI / 2], [0, 2 * PI], 6, 24), 'lib-c3', 0.4), [])
  const paraQ = useMemo(() => tint(revolvedGraph((r) => 1 - r * r, 1, 8, 24), 'lib-c3', 0.4), [])
  const ring = useMemo(() => lineOf(curve((t) => cyl(1, t, 0), 0, 2 * PI, 60), 'lib-c4', 4.5), [])
  const boxLines = useMemo<Scene3DLine[]>(
    () => [
      ...boxEdges(O3, [1, 1, 1]).map((e) => lineOf(e, 'muted', 1)),
      normal([0.5, 0.5, 1], [0, 0, 1]),
      normal([0.5, 0.5, 0], [0, 0, -1], 'lib-c2', 0.5, 3.5),
      normal([1, 0.5, 0.5], [1, 0, 0]),
      normal([0, 0.5, 0.5], [-1, 0, 0]),
      normal([0.5, 1, 0.5], [0, 1, 0]),
    ],
    [],
  )
  const cylLines = useMemo<Scene3DLine[]>(() => [normal([1, 0, 1], [1, 0, 0]), normal([0, 0, 2], [0, 0, 1]), normal([0, 0, 0], [0, 0, -1], 'lib-c2', 0.5, 3.5)], [])
  return (
    <Fig
      id="f18-1"
      number="18.1"
      title="Closed surfaces carry a natural outward normal; surfaces with an edge are not closed."
      note="Each arrow is the outward unit normal at its base point (drawn at length 0.5). On closed surfaces it points away from the enclosed solid, so on bottoms and back faces it points toward negative coordinates. The hemisphere and the cap have an edge (thick curve) and enclose nothing on their own."
    >
      <PanelGrid cols={3}>
        <Panel title="(a) sphere: closed">
          <ClosedPanel label="Panel (a): the unit sphere with outward normals of length 0.5 at (0, 0, 1) pointing up, (1, 0, 0) pointing along x and (0, 0, −1) pointing down. The surface is closed." quads={sphereQ} lines={[normal([0, 0, 1], [0, 0, 1]), normal([1, 0, 0], [1, 0, 0]), normal([0, 0, -1], [0, 0, -1])]} />
        </Panel>
        <Panel title="(b) box: closed">
          <ClosedPanel label="Panel (b): the unit box with outward normals at the face centres: up on the top, along +x, −x and +y on the sides, and down on the bottom, where the arrow is highlighted 'outward = down here'. The surface is closed." bounds={boxB} quads={boxQ} lines={boxLines} labels={[{ at: [0.5, 0.5, -0.5], text: 'outward = down here', series: 'lib-c2', anchor: 'middle', offset: [0, 16] }]} />
        </Panel>
        <Panel title="(c) solid cylinder: closed">
          <ClosedPanel label="Panel (c): the surface of the solid cylinder x² + y² = 1, 0 ≤ z ≤ 2 with its top and bottom disks. Outward normals: along +x on the side at (1, 0, 1), up on the top at (0, 0, 2), and down on the bottom at (0, 0, 0), highlighted 'outward = down here'. The surface is closed." bounds={cylB} quads={cylQ} lines={cylLines} labels={[{ at: [0, 0, -0.5], text: 'outward = down here', series: 'lib-c2', anchor: 'middle', offset: [0, 16] }]} />
        </Panel>
        <Panel title="(d) hemisphere: not closed, has an edge">
          <ClosedPanel label="Panel (d): the upper unit hemisphere z ≥ 0 alone, with its boundary circle z = 0 drawn thick. It has an edge, so it does not enclose a solid: not closed." quads={hemiQ} lines={[ring]} />
        </Panel>
        <Panel title="(e) paraboloid cap: not closed, has an edge">
          <ClosedPanel label="Panel (e): the paraboloid cap z = 1 − x² − y² with z ≥ 0 alone, with its boundary circle drawn thick. It has an edge, so it does not enclose a solid: not closed." quads={paraQ} lines={[ring]} />
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">(a)–(c) closed surfaces: they enclose a solid</LegendItem>
        <LegendItem series="lib-c3">(d)–(e) surfaces with an edge: not closed</LegendItem>
        <LegendItem series="lib-ink">outward unit normals (length 0.5)</LegendItem>
        <LegendItem series="lib-c2">the normal on a bottom face points down: outward = down here</LegendItem>
        <LegendItem series="lib-c4">the boundary circle (the edge) of (d) and (e)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f18-2 ───────── */

const B182: Box = [[-0.4, 1.5], [-0.4, 1.5], [-0.2, 1.9]]

function F182Fig() {
  const k = f182Fluxes()
  const ax = useMemo(() => axes3([[0, 1.3], [0, 1.3], [0, 1.9]]), [])
  const lines = useMemo<Scene3DLine[]>(() => {
    const L: Scene3DLine[] = [...ax.lines, ...boxEdges(O3, [1, 1, 1]).map((e) => lineOf(e, 'muted', 1.25))]
    for (const x of F182.grid)
      for (const y of F182.grid) {
        L.push(arrow3([x, y, 0], [x, y, F182.scale * F182.R(0)], 'lib-c1', 2))
        L.push(arrow3([x, y, 1], [x, y, 1 + F182.scale * F182.R(1)], 'lib-c1', 2))
      }
    L.push(normal([0.95, 0.05, 1], [0, 0, 1], 'lib-ink', 0.4, 3))
    L.push(normal([0.95, 0.05, 0], [0, 0, -1], 'lib-ink', 0.4, 3))
    return L
  }, [ax])
  const labels: Scene3DLabel[] = [
    { at: [1.3, 0, 0], text: 'x', series: 'muted', offset: [6, 14] },
    { at: [0, 1.3, 0], text: 'y', series: 'muted', offset: [6, 4] },
    { at: [0, 0, 1.9], text: 'z', series: 'muted', offset: [8, 4] },
    { at: O3, text: 'P₀', series: 'lib-ink', anchor: 'end', offset: [-6, 14] },
    { at: [0.5, 0, 0], text: 'Δx', series: 'muted', anchor: 'middle', offset: [0, 18] },
    { at: [1, 0.5, 0], text: 'Δy', series: 'muted', offset: [10, 14] },
    { at: [0, 0, 0.5], text: 'Δz', series: 'muted', anchor: 'end', offset: [-8, 4] },
    { at: [0.95, 0.05, 1.4], text: 'k', series: 'lib-ink', offset: [8, 0] },
    { at: [0.95, 0.05, -0.4], text: '−k', series: 'lib-ink', offset: [8, 12] },
  ]
  return (
    <Fig
      id="f18-2"
      number="18.2"
      title="The net flux out of a small box through its top and bottom is the change in R times the area."
      note="The field points straight up and grows with height. What enters through the bottom (1 unit per second) leaves through the top together with an extra unit, so the net outflow is R_z times the volume. The vertical sides carry no flux because the field is tangent to them."
    >
      <Scene3D
        view={TEXT_VIEW}
        bounds={B182}
        label="The unit box with corner P0 at the origin and the field F = (0, 0, 1 + z). Nine arrows of length 0.3 point up from the bottom face z = 0, and nine arrows of length 0.6 point up from the top face z = 1. The outward normal is −k on the bottom and k on the top. Flux in through the bottom 1, flux out through the top 2, net out 1 = (∂R/∂z) ΔV; the vertical sides carry no flux."
        lines={lines}
        labels={labels}
        maxHeight={460}
        aspectPad={30}
      />
      <Lines>
        <p>Bottom: F · n = −1, area 1, flux = {fmt(k.bottom, 0)} (flux in through bottom: 1). Top: F · n = 2, flux = {fmt(k.top, 0)} (flux out through top: 2). Sides: F tangent, flux 0.</p>
        <p className="font-semibold">Net out: {fmt(k.net, 0)} = (∂R/∂z) ΔV = {fmt(k.rz, 0)} × {fmt(k.volume, 0)}</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">F = (0, 0, R) with R = 1 + z: arrows 0.3 long on the bottom, 0.6 on the top (0.3 per unit of |F|)</LegendItem>
        <LegendItem series="lib-ink">outward unit normals k (top) and −k (bottom)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i18-1 ───────── */

const FACE_LABEL: Record<BoxFace, string> = { 'x+': 'x+', 'x-': 'x−', 'y+': 'y+', 'y-': 'y−', 'z+': 'z+', 'z-': 'z−' }

function I181Fig() {
  const D = I181_DEFAULT
  const L = I181_LIMITS
  const [presetId, setPresetId] = useState<PresetId>(D.preset)
  const [x0, setX0] = useState(D.x0)
  const [y0, setY0] = useState(D.y0)
  const [z0, setZ0] = useState(D.z0)
  const [h, setH] = useState(D.h)
  const preset = PRESETS[presetId - 1]
  const r = useMemo(() => boxFlux(preset, x0, y0, z0, h), [preset, x0, y0, z0, h])
  const series = useMemo(() => ratioSeries(preset, x0, y0, z0), [preset, x0, y0, z0])
  const reset = () => {
    setPresetId(D.preset)
    setX0(D.x0)
    setY0(D.y0)
    setZ0(D.z0)
    setH(D.h)
  }
  const lo: P3 = [x0, y0, z0]
  const hi: P3 = [x0 + h, y0 + h, z0 + h]
  const centre: P3 = [x0 + h / 2, y0 + h / 2, z0 + h / 2]
  const w = h * 1.05
  const bounds: Box = [[centre[0] - w, centre[0] + w], [centre[1] - w, centre[1] + w], [centre[2] - w, centre[2] + w]]
  const quads = useMemo<Quad3[]>(() => {
    const out: Quad3[] = []
    for (const f of FACE_ORDER) {
      const flux = r.faces[f]
      if (Math.abs(flux) < 5e-5) continue
      out.push({ ...boxFaceQuad(lo, hi, f), series: flux > 0 ? 'lib-c1' : 'lib-c2', opacity: 0.35 })
    }
    return out
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [r, x0, y0, z0, h])
  const lines = useMemo<Scene3DLine[]>(() => {
    const L2: Scene3DLine[] = boxEdges(lo, hi).map((e) => lineOf(e, 'muted', 1.5))
    // 3 × 3 sample arrows on each face, scaled so that the longest is 0.35 h
    const samples: { p: P3; F: P3 }[] = []
    const c = [1 / 6, 0.5, 5 / 6]
    for (const a of c)
      for (const b of c) {
        const pts: P3[] = [
          [hi[0], y0 + a * h, z0 + b * h],
          [lo[0], y0 + a * h, z0 + b * h],
          [x0 + a * h, hi[1], z0 + b * h],
          [x0 + a * h, lo[1], z0 + b * h],
          [x0 + a * h, y0 + b * h, hi[2]],
          [x0 + a * h, y0 + b * h, lo[2]],
        ]
        for (const p of pts) samples.push({ p, F: preset.F(p[0], p[1], p[2]) })
      }
    const maxLen = Math.max(...samples.map((s) => Math.hypot(s.F[0], s.F[1], s.F[2])), 1e-12)
    if (maxLen > 1e-9)
      for (const s of samples) {
        if (Math.hypot(s.F[0], s.F[1], s.F[2]) < 1e-9) continue
        L2.push(arrow3(s.p, add3(s.p, scale3(s.F, (0.35 * h) / maxLen)), 'lib-c3', 1.5))
      }
    return L2
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset, x0, y0, z0, h])
  const ys = series.map((s) => s.ratio).concat(r.div)
  const yLo = Math.min(...ys)
  const yHi = Math.max(...ys)
  const pad = Math.max(0.5, (yHi - yLo) * 0.12)
  const rotation = presetId === 2
  const totalText = rotation && Math.abs(r.total) < 5e-5 ? '0.0000 (rotation: inflow = outflow)' : f4c(r.total)
  return (
    <Fig
      id="i18-1"
      number="18.3"
      kind="Interactive"
      title="Shrink a box and watch flux per unit volume become the divergence."
      note="The box has its corner at P₀ and side h. The six numbers are the outward fluxes through its faces; their sum divided by the volume approaches the divergence at P₀ as the box shrinks. The field and the point stay fixed while h changes. The view is zoomed to the box."
    >
      <RadioMenu<PresetId>
        legend="Field"
        name="uc04-i18-1-preset"
        options={PRESETS.map((p) => ({ value: p.id, text: `${p.id}: ${p.text}` }))}
        value={presetId}
        onChange={setPresetId}
      />
      <PanelGrid cols={2}>
        <Panel title="The box, with each face tinted by the sign of its flux">
          <Scene3D
            view={TEXT_VIEW}
            bounds={bounds}
            label={`The box with corner P0 = (${f1(x0)}, ${f1(y0)}, ${f1(z0)}) and side ${fmt(h, 2)} in the field ${preset.text}, zoomed to the box. Face fluxes x+ ${f4c(r.faces['x+'])}, x− ${f4c(r.faces['x-'])}, y+ ${f4c(r.faces['y+'])}, y− ${f4c(r.faces['y-'])}, z+ ${f4c(r.faces['z+'])}, z− ${f4c(r.faces['z-'])}. Total ${totalText}.`}
            quads={quads}
            quadStroke="none"
            lines={lines}
            dots={[{ at: lo, series: 'lib-ink', r: 4 }]}
            labels={[{ at: lo, text: 'P₀', series: 'lib-ink', anchor: 'end', offset: [-8, 14] }]}
            maxHeight={400}
            aspectPad={20}
          />
        </Panel>
        <Panel title="Flux ÷ volume against the side h">
          <Plane x={[0, 1]} y={[yLo - pad, yHi + pad]} equal={false} aspect={0.8} maxHeight={400} axisLabels={['h', 'flux ÷ volume']} label={`Total flux divided by volume for box sides h from 0.01 to 1 (curve), against the horizontal line div F(P0) = ${f4(r.div)}. At the current h = ${fmt(h, 2)} the ratio is ${f4(r.ratio)}.`}>
            <Segment a={[0, r.div]} b={[1, r.div]} className="stroke-[var(--lib-c4)]" dashed width={2} />
            <PolyLine pts={series.map((s) => [s.h, s.ratio] as Vec2)} series="lib-c1" width={2.5} />
            <Segment a={[h, yLo - pad]} b={[h, yHi + pad]} className="stroke-ink-muted" dashed width={1.25} />
            <SeriesDot at={[h, r.ratio]} series="lib-c1" r={6} />
            <Tag at={[1, r.div]} anchor="end" offset={[-4, -8]} series="lib-c4">div F(P₀) = {f4(r.div)}</Tag>
          </Plane>
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <ControlGrid max={3}>
          <RangeField name="x₀" label="x₀" value={x0} min={L.corner.min} max={L.corner.max} step={L.corner.step} onChange={setX0} format={f1} />
          <RangeField name="y₀" label="y₀" value={y0} min={L.corner.min} max={L.corner.max} step={L.corner.step} onChange={setY0} format={f1} />
          <RangeField name="z₀" label="z₀" value={z0} min={L.corner.min} max={L.corner.max} step={L.corner.step} onChange={setZ0} format={f1} />
          <RangeField name="h" label="h" value={h} min={L.h.min} max={L.h.max} step={L.h.step} onChange={setH} format={(v) => fmt(v, 2)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        <p>
          {(['x+', 'x-', 'y+', 'y-', 'z+', 'z-'] as BoxFace[]).map((f) => `${FACE_LABEL[f]} ${f4c(r.faces[f])}`).join(' · ')}
        </p>
        <p className="font-semibold">Total flux = {totalText}</p>
        <p>Volume h³ = {f4c(r.volume)}</p>
        <p>Ratio total / h³ = {f4(r.ratio)}</p>
        <p>div F(P₀) = {preset.divText} = {f4(r.div)}</p>
        <p>Difference ratio − div F(P₀) = {f4c(r.difference)}</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">face tinted: outward flux positive</LegendItem>
        <LegendItem series="lib-c2">face tinted: outward flux negative (untinted: zero)</LegendItem>
        <LegendItem series="lib-c3">the field F at 3 × 3 points per face (the longest arrow is 0.35 h)</LegendItem>
        <LegendItem series="lib-c4">div F at P₀, the limit of the ratio as h → 0</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f18-3 ───────── */

const B183A: Box = [[-2.4, 2.4], [-2.4, 2.4], [-0.6, 4.4]]
const B183B: Box = [[-2.4, 2.4], [-2.4, 2.4], [-2.4, 2.4]]

function F183Fig() {
  const sqrt5 = Math.sqrt(5)
  const quadsA = useMemo<Quad3[]>(() => [...tint(revolvedGraph((r) => 4 - r * r, 2, 8, 36), 'lib-c1', 0.4), ...tint(discPatch(2, 0, 4, 36), 'lib-c3', 0.5)], [])
  const linesA = useMemo<Scene3DLine[]>(() => {
    const L: Scene3DLine[] = [lineOf(curve((t) => cyl(2, t, 0), 0, 2 * PI, 72), 'lib-c3', 2)]
    for (let k = 0; k < 8; k++) {
      const t = (k * PI) / 4
      L.push(lineOf([cyl(1.2, t, 0), cyl(1.2, t, 4 - 1.44)], 'muted', 1, { dashed: true, opacity: 0.5 }))
    }
    L.push(normal([1, 0, 3], [2 / sqrt5, 0, 1 / sqrt5], 'lib-ink', 0.9, 3))
    L.push(normal([0, 0, 4], [0, 0, 1], 'lib-ink', 0.9, 3))
    L.push(normal([-1, 0, 3], [-2 / sqrt5, 0, 1 / sqrt5], 'lib-ink', 0.9, 3))
    for (const x of [0, 1, -1]) L.push(normal([x, 0, 0], [0, 0, -1], 'lib-c2', 0.9, 3.5))
    return L
  }, [sqrt5])
  const labelsA: Scene3DLabel[] = [
    { at: [0, 0, 4], text: 'S', series: 'lib-c1', anchor: 'middle', offset: [-14, -18] },
    { at: [1.6, 0, 0], text: "S′ (lid)", series: 'lib-c3', offset: [10, 16] },
    { at: [0, 0, -0.9], text: 'outward from D = down', series: 'lib-c2', anchor: 'middle', offset: [0, 18] },
    { at: [1, 0, 3], text: 'n', series: 'lib-ink', offset: [10, -4] },
  ]
  const quadsB = useMemo<Quad3[]>(() => [...tint(boxQuads([-2, -2, -2], [2, 2, 2]), 'lib-c1', 0.05), ...tint(spherePatch(1, [0, PI], [0, 2 * PI], 10, 24), 'lib-c3', 0.4)], [])
  const linesB = useMemo<Scene3DLine[]>(
    () => [
      ...boxEdges([-2, -2, -2], [2, 2, 2]).map((e) => lineOf(e, 'lib-c1', 1.5)),
      normal([1, 0, 0], [-1, 0, 0], 'lib-c2', 0.7, 3),
      normal([0, 0, 1], [0, 0, -1], 'lib-c2', 0.7, 3),
      normal([2, 0, 0], [1, 0, 0], 'lib-ink', 0.8, 3),
      normal([0, 0, 2], [0, 0, 1], 'lib-ink', 0.8, 3),
    ],
    [],
  )
  const labelsB: Scene3DLabel[] = [
    { at: O3, text: '×', series: 'lib-ink', anchor: 'middle', offset: [0, 5] },
    { at: O3, text: 'F not defined here', series: 'lib-ink', anchor: 'middle', offset: [0, 34] },
    { at: [2, 0, 0], text: 'i', series: 'lib-ink', offset: [10, -2] },
    { at: [0, 0, 2.8], text: 'k', series: 'lib-ink', offset: [8, 0] },
  ]
  return (
    <Fig
      id="f18-3"
      number="18.4"
      title="Closing off an open surface, and cutting out a singular point."
      note="(a) The cap and the downward-oriented disk together enclose the solid under the paraboloid. (b) The region between the cube and the small sphere avoids the origin; its outward normal points into the hole on the inner sphere. In both panels every normal points out of the shaded solid."
    >
      <PanelGrid cols={2}>
        <Panel title="(a) close the cap with a lid" footer="flux through S = 3 × vol(D) − flux through S′ = 24π − 0">
          <Scene3D view={TEXT_VIEW} bounds={B183A} label="Panel (a): the paraboloid cap S, z = 4 − x² − y² with z ≥ 0, and the lid S′, the disk x² + y² ≤ 4 in the plane z = 0, which together enclose the solid D. Normals on S point up and outward: (0.894, 0, 0.447) at (1, 0, 3), (0, 0, 1) at (0, 0, 4) and (−0.894, 0, 0.447) at (−1, 0, 3). Normals on the lid, highlighted, point down (0, 0, −1) because outward from D is down. Flux through S = 3 × vol(D) − flux through S′ = 24π − 0." quads={quadsA} quadStroke="none" lines={linesA} labels={labelsA} maxHeight={380} aspectPad={30} />
        </Panel>
        <Panel title="(b) cut out the singular point" footer="flux through the cube = flux through the sphere = 4π">
          <Scene3D view={TEXT_VIEW} bounds={B183B} label="Panel (b): the cube −2 ≤ x, y, z ≤ 2 as a wireframe and the inner sphere of radius 1 centred at the origin, with the solid between them shaded. On the inner sphere the region's normal points toward the origin: (−1, 0, 0) at (1, 0, 0) and (0, 0, −1) at (0, 0, 1). On the cube the outward normals are i at (2, 0, 0) and k at (0, 0, 2). The origin is marked with a cross: F is not defined there. Flux through the cube = flux through the sphere = 4π." quads={quadsB} quadStroke="none" lines={linesB} labels={labelsB} maxHeight={380} aspectPad={30} />
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">the cap S with its solid D (a); the cube (b)</LegendItem>
        <LegendItem series="lib-c3">the lid S′ (a); the inner sphere removed around the singular point (b)</LegendItem>
        <LegendItem series="lib-ink">outward normals of the solid on S and on the cube</LegendItem>
        <LegendItem series="lib-c2">normals pointing out of the solid but down on the lid, and toward the origin on the inner sphere</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f18-4 ───────── */

const B184A: Box = [[-1.4, 1.4], [-1.4, 1.4], [0, 2.4]]
const B184B: Box = [[-3.2, 3.2], [-1.2, 1.2], [-3.2, 3.2]]

function torusPoint(u: number, v: number): P3 {
  const R = 2 + 0.8 * Math.cos(v)
  return [R * Math.cos(u), 0.8 * Math.sin(v), R * Math.sin(u)]
}

function F184Fig() {
  const z1 = (r: number) => 0.3 * r * r
  const z2 = (r: number) => 2 - 0.3 * r * r
  const quadsA = useMemo<Quad3[]>(
    () => [
      ...tint(revolvedGraph(z2, 1, 6, 36), 'lib-c1', 0.4),
      ...tint(revolvedGraph(z1, 1, 6, 36), 'lib-c2', 0.4),
      ...tint(paramQuads((t, z) => cyl(1, t, z), [0, 2 * PI], [z1(1), z2(1)], 36, 4), 'lib-c3', 0.4),
    ],
    [],
  )
  const linesA = useMemo<Scene3DLine[]>(() => {
    const L: Scene3DLine[] = []
    for (const r of [0.25, 0.5, 0.75, 1]) L.push(lineOf(curve((t) => cyl(r, t, 0), 0, 2 * PI, 48), 'muted', 1, { under: true, opacity: 0.6 }))
    for (let k = 0; k < 12; k++) L.push(lineOf([cyl(0, 0, 0), cyl(1, (k * PI) / 6, 0)], 'muted', 1, { under: true, opacity: 0.6 }))
    L.push(arrow3([0.5, 0, z1(0.5)], [0.5, 0, z2(0.5)], 'lib-ink', 2.5, { dashed: false }))
    L.push(normal([0, 0, 2], [0, 0, 1], 'lib-ink', 0.5, 3))
    L.push(normal([0, 0, 0], [0, 0, -1], 'lib-ink', 0.5, 3))
    L.push(normal([1, 0, 1], [1, 0, 0], 'lib-ink', 0.5, 3))
    L.push(arrow3(cyl(1, 0.5, 1), [Math.cos(0.5), Math.sin(0.5), 1.7], 'lib-c4', 2.5))
    return L
  }, [])
  const labelsA: Scene3DLabel[] = [
    { at: [0.5, 0, 1], text: '∫ dz', series: 'lib-ink', anchor: 'end', offset: [-12, 0] },
    { at: [0, 0, 2.5], text: 'top: k', series: 'lib-c1', anchor: 'middle', offset: [0, -6] },
    { at: [0, 0, 0], text: 'bottom: −k', series: 'lib-c2', anchor: 'middle', offset: [0, 18] },
    { at: [1, 0, 1], text: 'side: i', series: 'lib-c3', offset: [12, 16] },
    { at: cyl(1, 0.5, 1.7), text: 'R k', series: 'lib-c4', offset: [8, -4] },
    { at: [-1, -1, 0], text: 'U', series: 'muted', offset: [-4, 16] },
  ]
  const { quadsB, normalsB } = useMemo(() => {
    const raw = paramQuads(torusPoint, [0, 2 * PI], [0, 2 * PI], 48, 16)
    const out: Quad3[] = raw.map((q) => {
      const cx = (q.pts[0][0] + q.pts[1][0] + q.pts[2][0] + q.pts[3][0]) / 4
      const cz = (q.pts[0][2] + q.pts[1][2] + q.pts[2][2] + q.pts[3][2]) / 4
      const series = cx <= -1.2 ? 'lib-c1' : cx >= 1.2 ? 'lib-c2' : cz > 0 ? 'lib-c3' : 'lib-c4'
      return { ...q, series, opacity: 0.4 }
    })
    return { quadsB: out, normalsB: [normal([1.2, -0.3, 1.5], [1, 0, 0], 'lib-ink', 0.9, 3.5), normal([1.2, 0.3, 1.5], [-1, 0, 0], 'lib-ink', 0.9, 3.5)] }
  }, [])
  const linesB = useMemo<Scene3DLine[]>(() => {
    const L: Scene3DLine[] = []
    for (const x of [-1.2, 1.2]) L.push(lineOf([[x, -1.1, -3], [x, 1.1, -3], [x, 1.1, 3], [x, -1.1, 3], [x, -1.1, -3]], 'muted', 1.25, { dashed: true }))
    return [...L, ...normalsB]
  }, [normalsB])
  const labelsB: Scene3DLabel[] = [
    { at: [1.2, 0, 1.5], text: 'cancel', series: 'lib-ink', anchor: 'start', offset: [34, -10] },
    { at: [-2.4, 0, 0], text: 'left', series: 'lib-c1', anchor: 'end', offset: [-6, 4] },
    { at: [2.4, 0, 0], text: 'right', series: 'lib-c2', offset: [6, 4] },
    { at: [0, 0, 2.2], text: 'upper arch', series: 'lib-c3', anchor: 'middle', offset: [0, -8] },
    { at: [0, 0, -2.2], text: 'lower arch', series: 'lib-c4', anchor: 'middle', offset: [0, 16] },
  ]
  return (
    <Fig
      id="f18-4"
      number="18.5"
      title="The proof: a vertically simple region, and a doughnut cut into vertically simple pieces."
      note="(a) A vertically simple region lies between two graphs over its shadow U, possibly with vertical walls. (b) A doughnut standing on edge is not vertically simple, but two vertical cuts at the sides of the hole make four pieces that are; each cut face appears twice with opposite normals, so its flux cancels."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <PanelGrid cols={2}>
        <Panel title="(a) between two graphs over the unit disk U" footer="top z₂ = 2 − 0.3(x² + y²), bottom z₁ = 0.3(x² + y²); the vertical wall at x² + y² = 1 runs from z = 0.3 to z = 1.7, and R k is tangent to it. Labels: ∫ dz integrates from z₁ to z₂ along the vertical segment; the outward normal is k on the top, −k on the bottom and i on the side.">
          <Scene3D view={TEXT_VIEW} bounds={B184A} label="Panel (a): the region over the unit disk U in the plane z = 0 between the bottom surface z₁ = 0.3(x² + y²) and the top surface z₂ = 2 − 0.3(x² + y²), with a vertical side wall x² + y² = 1 from z = 0.3 to z = 1.7. A vertical segment over (0.5, 0) runs from z = 0.075 to z = 1.925, labelled integrate dz from z₁ to z₂. Outward normals: k on the top at (0, 0, 2), −k on the bottom, i on the wall at (1, 0, 1), where the vertical field arrow R k is tangent to the wall." quads={quadsA} quadStroke="none" lines={linesA} labels={labelsA} maxHeight={400} aspectPad={60} />
        </Panel>
        <Panel title="(b) a doughnut standing on edge, cut into four" footer="cuts at x = −1.2 and x = 1.2, the sides of the hole (outer radius 2.8, hole radius 1.2)">
          <Scene3D view={[25, 20]} bounds={B184B} label="Panel (b): a solid torus standing on edge, with centre circle of radius 2 in the xz-plane and tube radius 0.8, cut by the vertical planes x = −1.2 and x = 1.2 (dashed) into four pieces: left, right, upper arch and lower arch. On the cut x = 1.2 two black normals are drawn, (1, 0, 0) for the arch and (−1, 0, 0) for the right piece; they are opposite, so the flux through the cut cancels." quads={quadsB} quadStroke="none" lines={linesB} labels={labelsB} maxHeight={400} aspectPad={40} />
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">(a) top surface; (b) the left piece</LegendItem>
        <LegendItem series="lib-c2">(a) bottom surface; (b) the right piece</LegendItem>
        <LegendItem series="lib-c3">(a) the vertical side wall; (b) the upper arch</LegendItem>
        <LegendItem series="lib-c4">(a) the field R k beside the wall; (b) the lower arch</LegendItem>
        <LegendItem series="lib-ink">outward normals; in (b) the two opposite normals on the cut x = 1.2</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i18-2 ───────── */

function I182Fig() {
  const D = I182_DEFAULT
  const L = I182_LIMITS
  const [t, setT] = useState(D.t)
  const [r0, setR0] = useState(D.r0)
  const [k, setK] = useState(D.k)
  const c = useMemo(() => cloudFacts(k, t, r0), [k, t, r0])
  const reset = () => {
    setT(D.t)
    setR0(D.r0)
    setK(D.k)
  }
  const uMax = c.uCentre
  const curveU = (rho: number) => concentration(rho, t, k)
  const shaded = useMemo<Vec2[]>(() => {
    const pts: Vec2[] = [[0, 0]]
    const n = 60
    for (let i = 0; i <= n; i++) {
      const rho = (r0 * i) / n
      pts.push([rho, concentration(rho, t, k)])
    }
    pts.push([r0, 0])
    return pts
  }, [t, k, r0])
  const mSeries = useMemo(() => amountSeries(k, r0), [k, r0])
  const fnRef = useMemo(() => maxFn(k, r0), [k, r0])
  const pts = useMemo(() => spherePoints(14, r0), [r0])
  const lines = useMemo<Scene3DLine[]>(() => {
    const L2: Scene3DLine[] = [...sphereGrid(r0, [PI / 4, PI / 2, (3 * PI) / 4], steps(0, (7 * PI) / 4, PI / 4), [0, PI], [0, 2 * PI], 'muted', 0.8, 0.5)]
    const scale = fnRef > 0 ? (0.6 * r0) / fnRef : 0
    for (const q of pts) L2.push(arrow3(q.p, add3(q.p, scale3(q.n, scale * c.fn)), 'lib-c2', 2))
    return L2
  }, [r0, pts, fnRef, c.fn])
  const e = (v: number) => (v === 0 ? '0' : v.toExponential(1).replace('-', '−'))
  const sig4 = (v: number) => (v === 0 ? '0' : Number(v.toPrecision(4)).toString().includes('e') ? v.toExponential(3) : Number(v.toPrecision(4)).toString())
  const reached = c.notReached ? '0.0000 (cloud has not reached the sphere)' : null
  const bound = 1.7 * r0
  return (
    <Fig
      id="i18-2"
      number="18.6"
      kind="Interactive"
      title="A spreading cloud: the amount inside a ball falls exactly as fast as the flux leaves through its surface."
      note="The curve is the concentration at distance ρ from the origin; the shaded part is the substance inside the ball of radius r₀. As time increases the cloud spreads; the amount inside the ball decreases at exactly the rate at which the flux carries substance out through its surface."
    >
      <PanelGrid cols={3}>
        <Panel title="Concentration u(ρ, t)">
          <Plane x={[0, 6]} y={[0, 1.1 * uMax]} equal={false} aspect={0.85} maxHeight={320} axisLabels={['ρ', 'u']} label={`Concentration u(ρ, t) against distance ρ from 0 to 6 at time t = ${fmt(t, 2)} with k = ${f1(k)}. The part under the curve for ρ up to r₀ = ${f1(r0)} is shaded: the amount inside the ball, M = ${f4(c.M)}. A vertical line marks ρ = r₀.`}>
            <Poly pts={shaded} series="lib-c1" opacity={0.3} width={0} />
            <FnPlot f={curveU} series="lib-c1" samples={240} width={2.5} />
            <Segment a={[r0, 0]} b={[r0, 1.1 * uMax]} className="stroke-[var(--lib-c4)]" width={2} />
            <Tag at={[r0, 1.1 * uMax]} anchor={r0 > 4.5 ? 'end' : 'start'} offset={[r0 > 4.5 ? -6 : 6, 16]} series="lib-c4">ρ = r₀</Tag>
          </Plane>
        </Panel>
        <Panel title="Amount inside, M(t)">
          <Plane x={[0, 10]} y={[0, 1.05]} equal={false} aspect={0.85} maxHeight={320} axisLabels={['t', 'M']} label={`The amount M(t) of substance inside the ball of radius ${f1(r0)} for t from 0.05 to 10, falling from near 1 towards 0. The marker is at t = ${fmt(t, 2)}, M = ${f4(c.M)}.`}>
            <PolyLine pts={mSeries.map((s) => [s.t, s.M] as Vec2)} series="lib-c2" width={2.5} />
            <Segment a={[t, 0]} b={[t, c.M]} className="stroke-ink-muted" dashed width={1.25} />
            <SeriesDot at={[t, c.M]} series="lib-c2" r={6} />
          </Plane>
        </Panel>
        <Panel title="The ball and its outward flux">
          <Scene3D view={TEXT_VIEW} bounds={[[-bound, bound], [-bound, bound], [-bound, bound]]} label={`The ball of radius ${f1(r0)} with outward arrows on its surface whose length is proportional to F · n = r₀ u(r₀, t) / (2t) = ${sig4(c.fn)}.`} lines={lines} maxHeight={320} aspectPad={10} />
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <ControlGrid max={3}>
          <RangeField name="t" label="t" value={t} min={L.t.min} max={L.t.max} step={L.t.step} onChange={setT} format={(v) => fmt(v, 2)} unit="time" />
          <RangeField name="r₀" label="r₀" value={r0} min={L.r0.min} max={L.r0.max} step={L.r0.step} onChange={setR0} format={f1} />
          <RangeField name="k" label="k" value={k} min={L.k.min} max={L.k.max} step={L.k.step} onChange={setK} format={f1} />
        </ControlGrid>
      </div>
      <ButtonRow label="Actions">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        <p>M = erf(s) − (2s/√π) e^(−s²) = {f4(c.M)}</p>
        <p>Φ = (2π r₀³/t) u(r₀, t) = {reached ?? f4(c.phi)}</p>
        <p>dM/dt = −(2s³/(√π t)) e^(−s²) = {reached ?? f4(c.dMdt)}</p>
        <p>Φ + dM/dt = {e(c.balance)}</p>
        <p>u(r₀, t) = {sig4(c.uSphere)}</p>
        <p>s = r₀ / (2√(kt)) = {f3(c.s)}</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">the concentration u, and the shaded amount inside the ball (ρ ≤ r₀)</LegendItem>
        <LegendItem series="lib-c4">the sphere ρ = r₀</LegendItem>
        <LegendItem series="lib-c2">the amount inside M(t); the arrows on the ball are drawn with length proportional to F · n (the longest over all t is 0.6 r₀)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f18-5 ───────── */

function F185Fig() {
  const ax = useMemo(() => axes3([[-1.3, 1.3], [-1.3, 1.3], [-1.3, 1.3]]), [])
  const quads = useMemo<Quad3[]>(() => {
    const raw = spherePatch(1, [0, PI], [0, 2 * PI], 28, 56)
    return raw.map((q) => {
      const zc = (q.pts[0][2] + q.pts[1][2] + q.pts[2][2] + q.pts[3][2]) / 4
      const u = uOnSphere(zc)
      const t = (u - F185.lo) / (F185.hi - F185.lo)
      return { ...q, series: 'lib-c1' as const, opacity: 0.1 + 0.85 * Math.min(1, Math.max(0, t)) }
    })
  }, [])
  const lines = useMemo<Scene3DLine[]>(() => {
    const L: Scene3DLine[] = [...ax.lines]
    const r = Math.sqrt(1 - F185.levelZ ** 2)
    for (const s of [1, -1]) L.push(lineOf(curve((t) => cyl(r, t, s * F185.levelZ), 0, 2 * PI, 72), 'lib-ink', 1.25))
    return L
  }, [ax])
  const labels: Scene3DLabel[] = [
    ...ax.labels,
    { at: [1, 0, 0], text: 'u = 4', series: 'lib-ink', offset: [10, 14] },
    { at: [0, 0, 1], text: 'u = 1', series: 'lib-ink', anchor: 'middle', offset: [0, -14] },
    { at: cyl(Math.sqrt(1 - F185.levelZ ** 2), PI, F185.levelZ), text: 'u = 3', series: 'lib-ink', anchor: 'end', offset: [-8, -2] },
  ]
  const grad = 'linear-gradient(to right, color-mix(in srgb, var(--lib-c1) 10%, var(--color-paper)), var(--lib-c1))'
  return (
    <Fig
      id="f18-5"
      number="18.7"
      title="A harmonic function on a sphere: its values vary, but their average is the value at the centre."
      note="Colour shows the value of the harmonic function u = x² + y² − 2z² + 3 on the unit sphere. It is largest on the equator and smallest at the poles; weighted by area, the values average to 3, its value at the centre."
    >
      <PanelGrid cols={2}>
        <Panel title="u on the unit sphere" footer={
          <div className="max-w-xs">
            <div role="img" aria-label="Colour scale from u = 1 (pale) to u = 4 (deep orange)" className="h-3 w-full rounded-[2px] border border-line" style={{ background: grad }} />
            <div className="mt-1 flex justify-between text-xs"><span>u = 1</span><span>u = 3</span><span>u = 4</span></div>
          </div>
        }>
          <Scene3D view={TEXT_VIEW} bounds={[[-1.4, 1.4], [-1.4, 1.4], [-1.4, 1.4]]} label="The unit sphere coloured by u = x² + y² − 2z² + 3 = 4 − 3z² from pale (u = 1, at the poles) to deep (u = 4, on the equator). Two thin black circles at z = ±0.577 mark where u = 3." quads={quads} quadStroke="none" lines={lines} labels={labels} maxHeight={380} aspectPad={30} />
        </Panel>
        <Panel title="u against z on the sphere">
          <Plane x={[-1, 1]} y={[0, 4.6]} equal={false} aspect={0.9} maxHeight={380} tickStep={[0.5, 1]} axisLabels={['z', 'u']} label="The values 4 − 3z² of u on the unit sphere plotted against the height z from −1 to 1: a downward parabola from 1 at z = −1 up to 4 at z = 0 and back to 1 at z = 1. A horizontal dashed line at the average 3 meets it at z = ±0.577.">
            <Segment a={[-1, F185.mean]} b={[1, F185.mean]} className="stroke-[var(--lib-c4)]" dashed width={2} />
            <FnPlot f={uOnSphere} series="lib-c1" samples={120} width={2.5} />
            <SeriesDot at={[F185.levelZ, 3]} series="lib-ink" r={4} />
            <SeriesDot at={[-F185.levelZ, 3]} series="lib-ink" r={4} />
            <Tag at={[-1, 3]} anchor="start" offset={[6, -8]} series="lib-c4">average over the sphere = 3</Tag>
            <Tag at={[-1, 3]} anchor="start" offset={[6, 16]} series="lib-c4">u(centre) = 3</Tag>
          </Plane>
        </Panel>
      </PanelGrid>
      <Lines>
        <p>On the sphere u = 4 − 3z²: 4 on the equator, 1 at the poles, 3 at z = ±1/√3 ≈ ±0.577. Average over the sphere = (1/2)∫ (4 − 3z²) dz from −1 to 1 = 3 = u(0, 0, 0).</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">u, shaded from pale (1) to deep (4)</LegendItem>
        <LegendItem series="lib-ink">the circles z = ±1/√3 where u = 3</LegendItem>
        <LegendItem series="lib-c4">the average of u over the sphere, equal to u at the centre</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── dispatcher ───────── */

export function Ch18Visual({ id }: { id: string }) {
  switch (id) {
    case 'f18-1':
      return <F181Fig />
    case 'f18-2':
      return <F182Fig />
    case 'i18-1':
      return <I181Fig />
    case 'f18-3':
      return <F183Fig />
    case 'f18-4':
      return <F184Fig />
    case 'i18-2':
      return <I182Fig />
    case 'f18-5':
      return <F185Fig />
    default:
      return null
  }
}

