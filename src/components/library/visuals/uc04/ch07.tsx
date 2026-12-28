import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { ContourLines } from '@/components/library/surface-kit'
import { ActionButton, AngleArc, Arrow, ButtonRow, FnPlot, LegendItem, ParamPlot, Plane, PlaneText, Poly, PolyLine, Segment, fmt, type Vec2 } from '@/components/library/viz-kit'
import { DependencyTree, Fig, LabelPick, LegendList, Lines, OnOff, Panel, PanelGrid, RangeField, SeriesDot, ToolRow, type TreeEdge } from './shared'
import {
  bugPath,
  bugRate,
  bugStep,
  F71_BASE,
  F71_K_MAX,
  F71_TABLE_K,
  f71Diff,
  f71Err,
  f71Exact,
  F72_TIMES,
  F74,
  I71_DEFAULT,
  I71_MAX,
  I71_MIN,
  I71_PRESETS,
  I72_DEFAULT,
  I72_LIMIT,
  i71Valid,
  plateRadius,
  plateT,
  PLATE_LEVELS,
  polarPartials,
  polarVelocities,
  routes,
} from './math-ch07'

const Tag = ({ at, children, anchor = 'middle', offset = [0, 0] }: { at: Vec2; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; offset?: Vec2 }) => (
  <PlaneText at={at} anchor={anchor} offset={offset} className="fill-ink-muted text-[11px]">
    {children}
  </PlaneText>
)
/** Value labels on the level circles of the plate temperature, placed along a ray at `deg` degrees. */
const CircleLabels = ({ deg, offset = [0, -3] }: { deg: number; offset?: Vec2 }) => (
  <>
    {PLATE_LEVELS.map((c) => {
      const r = plateRadius(c)
      const a = (deg * Math.PI) / 180
      return (
        <Tag key={c} at={[r * Math.cos(a), r * Math.sin(a)]} offset={offset}>
          {c}
        </Tag>
      )
    })}
  </>
)
const u4 = (v: number) => (Number.isFinite(v) ? fmt(v, 4) : 'undefined')
const u3 = (v: number) => (Number.isFinite(v) ? fmt(v, 3) : 'undefined')

/* ───────── f7-1 ───────── */

function F71Fig() {
  const rows = F71_TABLE_K.map((k) => ({ k, df: f71Diff(k), d: f71Exact(k), e: f71Err(k) }))
  return (
    <Fig
      id="f7-1"
      number="7.1"
      title="The differential df and the exact change Δf leave the origin together; the gap between them grows only like k²."
      note="Horizontal axis: scale factor k of the step (0.1k, −0.2k) from (3, 2) for f = x²y. The dashed line is the differential estimate; the solid curve is the exact change. The curves share the slope at the origin; their gap is 0.1k² + 0.002k³."
    >
      <PanelGrid cols={2}>
        <Panel title="Exact change Δf and estimate df">
          <Plane x={[0, F71_K_MAX]} y={[-1.8, 0.2]} equal={false} aspect={0.75} maxHeight={380} tickStep={[0.5, 0.2]} axisLabels={['k', 'change']} label="Exact change Δf(k) = −0.6k − 0.1k² − 0.002k³ (solid) and the differential estimate df = −0.6k (dashed) for 0 ≤ k ≤ 2; at k = 1 they are −0.702 and −0.600, an error of −0.102">
            <FnPlot f={f71Exact} series="lib-c1" width={3} />
            <FnPlot f={f71Diff} series="lib-c4" width={2.5} dashed />
            {rows.map((r) => (
              <SeriesDot key={r.k} at={[r.k, r.d]} series="lib-c3" r={4.5} />
            ))}
            <Segment a={[1, f71Exact(1)]} b={[1, f71Diff(1)]} className="stroke-ink" width={1.5} />
            <Segment a={[0.96, f71Exact(1)]} b={[1.04, f71Exact(1)]} className="stroke-ink" width={1.5} />
            <Segment a={[0.96, f71Diff(1)]} b={[1.04, f71Diff(1)]} className="stroke-ink" width={1.5} />
            <PlaneText at={[1.04, -0.56]} anchor="start" offset={[0, 0]} className="fill-ink text-[12px]">
              error −0.102
            </PlaneText>
            <LabelPick at={[1, f71Exact(1)]} long="k = 1: df = −0.600, Δf = −0.702" short="k = 1" anchor="end" offset={[-10, 22]} series="lib-c3" min={420} />
            <LabelPick at={[0.5, f71Exact(0.5)]} long="k = 0.5" short="" anchor="start" offset={[8, 22]} series="lib-c3" min={420} />
          </Plane>
        </Panel>
        <Panel title="The error Δf − df, 0 ≤ k ≤ 1">
          <Plane x={[0, 1]} y={[-0.11, 0]} equal={false} aspect={0.75} maxHeight={380} tickStep={[0.25, 0.02]} axisLabels={['k', 'error']} label="The error Δf − df = −0.1k² − 0.002k³ for 0 ≤ k ≤ 1; it is −0.02525 at k = 0.5 and −0.102 at k = 1">
            <FnPlot f={f71Err} series="lib-c1" width={3} />
            <SeriesDot at={[0.5, f71Err(0.5)]} series="lib-c3" r={4.5} />
            <SeriesDot at={[1, f71Err(1)]} series="lib-c3" r={4.5} />
            <PlaneText at={[0.5, f71Err(0.5)]} anchor="start" offset={[9, 4]} series="lib-c3">
              −0.02525
            </PlaneText>
            <PlaneText at={[1, f71Err(1)]} anchor="end" offset={[-9, 18]} series="lib-c3">
              −0.102
            </PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Lines>
        {rows.map((r) => (
          <p key={r.k}>
            k = {r.k}: df = {fmt(r.df, 3)}, Δf = {fmt(r.d, r.k < 0.1 ? 5 : 3)}, error {fmt(r.e, r.k < 0.1 ? 6 : 5)}
          </p>
        ))}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">exact Δf (solid) and its error (right panel)</LegendItem>
        <LegendItem series="lib-c4">estimate df (dashed)</LegendItem>
        <LegendItem series="lib-c3">the table values k = 0.01, 0.1, 0.5, 1 on the exact curve</LegendItem>
      </LegendList>
      <p className="sr-only">Base point ({F71_BASE.x}, {F71_BASE.y}), f = {F71_BASE.f}, f_x = {F71_BASE.fx}, f_y = {F71_BASE.fy}.</p>
    </Fig>
  )
}

/* ───────── i7-1 ───────── */

const LOG = (dt: number) => Math.log10(dt)

function I71Fig() {
  const [dt, setDt] = useState(I71_DEFAULT)
  const s = useMemo(() => bugStep(dt), [dt])
  const chain = bugRate(1)
  const end: Vec2 = bugPath(1 + dt)
  const reset = () => setDt(I71_DEFAULT)
  const q = (x: number) => bugStep(10 ** x).quotient
  const sf = (x: number) => bugStep(10 ** x).S
  return (
    <Fig
      id="i7-1"
      number="7.2"
      kind="Interactive"
      title="Divide the approximation by Δt and let Δt shrink: the bug's temperature quotient approaches the chain-rule value."
      note="The bug moves along y = x² from t = 1 to t = 1 + Δt. The quotient ΔT/Δt is the true average rate; S is what the tangent approximation predicts for it; the line is the chain-rule rate at t = 1. As Δt shrinks all three agree."
    >
      <PanelGrid cols={2}>
        <Panel title="The plate: level curves of T, the path y = x² and the step">
          <Plane x={[-1, 3]} y={[-1, 4]} tickStep={1} maxHeight={400} axisLabels={['x', 'y']} label={`Level curves of the plate temperature T = 90e^(−(x²+y²)/4) at T = 80, 60, 40, 20, 10, 5, the bug's path y = x², the point (1, 1) and the point (${fmt(end[0], 3)}, ${fmt(end[1], 3)}) reached after Δt = ${fmt(dt, 3)}`}>
            <ContourLines f={plateT} levels={PLATE_LEVELS} series="lib-c1" width={1.25} cells={160} />
            <CircleLabels deg={35} />
            <FnPlot f={(x) => x * x} series="lib-c4" width={2.5} />
            <Arrow from={[1, 1]} to={end} series="lib-c2" width={2.5} />
            <SeriesDot at={[1, 1]} series="lib-c3" r={5} label="t = 1" labelOffset={[-10, 18]} />
            <SeriesDot at={end} series="lib-c3" r={4.5} />
          </Plane>
        </Panel>
        <Panel title="Rates against Δt (log scale)">
          <Plane x={[-3, 0]} y={[-120, -40]} equal={false} aspect={0.8} maxHeight={400} tickStep={[1, 20]} axisLabels={['log₁₀ Δt', 'rate']} label={`The true quotient ΔT/Δt, the divided approximation S and the chain-rule value dT/dt = ${fmt(chain, 4)} against log₁₀ Δt from −3 to 0; at Δt = ${fmt(dt, 3)} they are ${u4(s.quotient)}, ${u4(s.S)} and ${u4(chain)}`}>
            <FnPlot f={q} series="lib-c1" width={2.75} samples={240} />
            <FnPlot f={sf} series="lib-c2" width={2.75} samples={240} />
            <PolyLine pts={[[-3, chain], [0, chain]]} series="lib-c3" width={2.5} dashed />
            <SeriesDot at={[LOG(dt), s.quotient]} series="lib-c1" r={5} />
            <SeriesDot at={[LOG(dt), s.S]} series="lib-c2" r={5} />
          </Plane>
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <ControlGrid max={1}>
          <RangeField name="Δt" message="Enter a step between 0.001 and 1" label="Δt" value={dt} min={I71_MIN} max={I71_MAX} step={0.001} unit="time units" onChange={(v) => i71Valid(v) && setDt(v)} format={(v) => fmt(v, 3)} />
        </ControlGrid>
      </div>
      <ButtonRow label="Step presets">
        {I71_PRESETS.map((p) => (
          <ActionButton key={p} onClick={() => setDt(p)} pressed={dt === p}>
            Δt = {p}
          </ActionButton>
        ))}
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines>
        <p>
          Δx = Δt = {u3(s.dx)}, Δy = (1 + Δt)² − 1 = {u3(s.dy)}
        </p>
        <p>
          Δx/Δt = {u3(s.dxRate)}, Δy/Δt = {u3(s.dyRate)}
        </p>
        <p>
          T(1, 1) = {u4(s.T0)}, T(1 + Δt, (1 + Δt)²) = {u4(s.T1)}
        </p>
        <p>
          <span style={{ color: 'var(--lib-c1)' }}>ΔT/Δt = {u4(s.quotient)}</span>
        </p>
        <p>
          <span style={{ color: 'var(--lib-c2)' }}>S = Tₓ Δx/Δt + T_y Δy/Δt = {u4(s.S)}</span>
        </p>
        <p>
          <span style={{ color: 'var(--lib-c3)' }}>dT/dt = {u4(chain)}</span>
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">true quotient ΔT/Δt (level curves on the left)</LegendItem>
        <LegendItem series="lib-c2">divided tangent approximation S, and the displacement arrow</LegendItem>
        <LegendItem series="lib-c3">chain-rule value dT/dt (dashed line) and the base point</LegendItem>
        <LegendItem series="lib-c4">the path y = x²</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f7-2 ───────── */

const F72_LABELS: Record<number, { long: string; short: string; anchor: 'start' | 'end'; offset: Vec2 }> = {
  0: { long: 't = 0, T = 90, dT/dt = 0', short: 't = 0', anchor: 'end', offset: [-10, 20] },
  1: { long: 't = 1, T = 54.59, dT/dt = −81.88', short: 't = 1', anchor: 'start', offset: [12, 26] },
  2: { long: 't = 2, T = 0.61, dT/dt = −5.46', short: 't = 2', anchor: 'end', offset: [-10, 16] },
}

function F72Fig() {
  return (
    <Fig
      id="f7-2"
      number="7.3"
      title="The bug's path across the circular level curves of the plate temperature."
      note="Circles are the level curves of T (values in degrees); the curve is the bug's path (t, t²), with values of T and of dT/dt at three times. The rate is the chain-rule sum Tₓ x′ + T_y y′."
    >
      <Plane x={[-3, 3]} y={[-1, 4.5]} tickStep={1} maxHeight={520} axisLabels={['x', 'y']} label="Circular level curves of T = 90e^(−(x²+y²)/4) for T = 80, 60, 40, 20, 10, 5 about the origin, and the bug's path y = x² with the points t = 0 at (0, 0), t = 1 at (1, 1) and t = 2 at (2, 4) and the velocity (1, 2) at t = 1">
        <ContourLines f={plateT} levels={PLATE_LEVELS} series="lib-c4" width={1.25} cells={180} />
        <CircleLabels deg={-30} offset={[0, 12]} />
        <ParamPlot p={bugPath} t={[-2.1, 2.1]} series="lib-c1" width={3.5} samples={200} />
        <Arrow from={[1, 1]} to={[1.5, 2]} series="lib-c2" width={2.5} />
        {F72_TIMES.map((t) => {
          const [x, y] = bugPath(t)
          const l = F72_LABELS[t]
          return (
            <g key={t}>
              <SeriesDot at={[x, y]} series="lib-c3" r={5} />
              <LabelPick at={[x, y]} long={l.long} short={l.short} anchor={l.anchor} offset={l.offset} series="lib-c3" min={500} />
            </g>
          )
        })}
      </Plane>
      <Lines>
        {F72_TIMES.map((t) => {
          const [x, y] = bugPath(t)
          return (
            <p key={t}>
              t = {t}: point ({x}, {y}), T = {fmt(plateT(x, y), 2)}, dT/dt = {fmt(bugRate(t), 2)}
            </p>
          )
        })}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c4">level curves T = 80, 60, 40, 20, 10, 5 (labelled with their values)</LegendItem>
        <LegendItem series="lib-c1">the path (t, t²)</LegendItem>
        <LegendItem series="lib-c3">the bug at t = 0, 1, 2</LegendItem>
        <LegendItem series="lib-c2">velocity (x′, y′) = (1, 2) at t = 1, drawn at half length</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── i7-2 ───────── */

const SYMBOLIC: TreeEdge[] = [
  { from: 'w', to: 'x', label: '∂w/∂x' },
  { from: 'w', to: 'y', label: '∂w/∂y' },
  { from: 'x', to: 'u', label: '∂x/∂u' },
  { from: 'x', to: 'v', label: '∂x/∂v' },
  { from: 'y', to: 'u', label: '∂y/∂u' },
  { from: 'y', to: 'v', label: '∂y/∂v' },
]

/** Signed stacked bar: positive pieces stack to the right of 0, negative pieces to the left. */
function StackedBar({ y, a, b, total }: { y: number; a: number; b: number; total: number }) {
  return (
    <>
      {[
        { v: a, s: 'lib-c1' as const },
        { v: b, s: 'lib-c2' as const },
      ].reduce<{ pos: number; neg: number; nodes: ReactNode[] }>(
        (acc, { v, s }) => {
          const from = v >= 0 ? acc.pos : acc.neg
          const to = from + v
          const pts: Vec2[] = [[from, y - 0.3], [to, y - 0.3], [to, y + 0.3], [from, y + 0.3]]
          acc.nodes.push(<Poly key={s} pts={pts} series={s} opacity={0.45} width={2} />)
          return v >= 0 ? { ...acc, pos: to } : { ...acc, neg: to }
        },
        { pos: 0, neg: 0, nodes: [] },
      ).nodes}
      <PolyLine pts={[[total, y - 0.5], [total, y + 0.5]]} series="lib-c3" width={3} />
    </>
  )
}
function I72Fig() {
  const [u, setU] = useState<number>(I72_DEFAULT.u)
  const [v, setV] = useState<number>(I72_DEFAULT.v)
  const [showV, setShowV] = useState(true)
  const r = useMemo(() => routes(u, v), [u, v])
  const reset = () => {
    setU(I72_DEFAULT.u)
    setV(I72_DEFAULT.v)
    setShowV(true)
  }
  const edges: TreeEdge[] = [
    { from: 'w', to: 'x', label: `∂w/∂x = ${fmt(r.wx, 3)}`, series: 'lib-c1', width: 4 },
    { from: 'w', to: 'y', label: `∂w/∂y = ${fmt(r.wy, 3)}`, series: 'lib-c2', width: 4 },
    { from: 'x', to: 'u', label: `∂x/∂u = ${fmt(r.xu, 3)}`, series: 'lib-c1', width: 4 },
    { from: 'x', to: 'v', label: `${fmt(r.xv, 3)}`, muted: true },
    { from: 'y', to: 'u', label: `∂y/∂u = ${fmt(r.yu, 3)}`, series: 'lib-c2', width: 4 },
    { from: 'y', to: 'v', label: `${fmt(r.yv, 3)}`, muted: true },
  ]
  const R = useMemo(() => {
    const m = Math.max(1, Math.abs(r.Au) + Math.abs(r.Bu), showV ? Math.abs(r.Av) + Math.abs(r.Bv) : 0, Math.abs(r.wu), Math.abs(r.wv))
    return m * 1.15
  }, [r, showV])
  const gap = (a: number, b: number) => fmt(a - b, 3)
  return (
    <Fig
      id="i7-2"
      number="7.4"
      kind="Interactive"
      title="Every route from w to u contributes a term; add them to get ∂w/∂u."
      note="The tree shows how w reaches u through x and through y. Each bar is one route's contribution (partial of w times partial of the intermediate); their signed sum is the partial derivative ∂w/∂u (top) or ∂w/∂v (bottom)."
    >
      <p className="mb-3 text-sm text-ink-muted">w = x²y − y², x = u² − v, y = uv</p>
      <PanelGrid cols={2}>
        <Panel title="Dependency tree with current partial derivatives">
          <DependencyTree edges={edges} hideV={!showV} label={`Dependency tree of w(x, y) with x(u, v) and y(u, v) at (u, v) = (${fmt(u, 1)}, ${fmt(v, 1)}): w_x = ${fmt(r.wx, 3)}, w_y = ${fmt(r.wy, 3)}, x_u = ${fmt(r.xu, 3)}, x_v = ${fmt(r.xv, 3)}, y_u = ${fmt(r.yu, 3)}, y_v = ${fmt(r.yv, 3)}; the two routes from w to u are highlighted`} />
        </Panel>
        <Panel title="Route contributions (bars extend left when negative)">
          <Plane x={[-R, R]} y={[0, showV ? 4 : 2]} equal={false} aspect={showV ? 0.5 : 0.3} maxHeight={260} bare label={`Stacked route contributions: ∂w/∂u = ${fmt(r.Au, 3)} + ${fmt(r.Bu, 3)} = ${fmt(r.wu, 3)}${showV ? `; ∂w/∂v = ${fmt(r.Av, 3)} + ${fmt(r.Bv, 3)} = ${fmt(r.wv, 3)}` : ''}`}>
            <Segment a={[0, 0]} b={[0, showV ? 4 : 2]} className="stroke-ink-muted" width={1.5} />
            <StackedBar y={showV ? 3 : 1} a={r.Au} b={r.Bu} total={r.wu} />
            <PlaneText at={[0, showV ? 3.6 : 1.6]} anchor="middle" offset={[0, -6]} className="fill-ink text-[12px]">
              {`∂w/∂u = ${fmt(r.wu, 3)}`}
            </PlaneText>
            {showV ? (
              <>
                <StackedBar y={1} a={r.Av} b={r.Bv} total={r.wv} />
                <PlaneText at={[0, 1.6]} anchor="middle" offset={[0, -6]} className="fill-ink text-[12px]">
                  {`∂w/∂v = ${fmt(r.wv, 3)}`}
                </PlaneText>
              </>
            ) : null}
          </Plane>
          <p className="mt-1 text-xs text-ink-muted">
            Horizontal scale: from {fmt(-R, 0)} to {fmt(R, 0)}; the zero line is the vertical axis.
          </p>
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <ControlGrid max={2}>
          <RangeField name="u" message="Enter a number between -3 and 3" label="u" value={u} min={-I72_LIMIT} max={I72_LIMIT} step={0.1} onChange={setU} format={(x) => fmt(x, 1)} />
          <RangeField name="v" message="Enter a number between -3 and 3" label="v" value={v} min={-I72_LIMIT} max={I72_LIMIT} step={0.1} onChange={setV} format={(x) => fmt(x, 1)} />
        </ControlGrid>
      </div>
      <ToolRow>
        <OnOff label="Show v routes" value={showV} onChange={setShowV} />
        <ResetButton onClick={reset} />
      </ToolRow>
      <Lines>
        <p>
          x = {fmt(r.x, 3)}, y = {fmt(r.y, 3)}, w = {fmt(r.w, 3)}
        </p>
        <p>
          w_x = {fmt(r.wx, 3)}, w_y = {fmt(r.wy, 3)}, x_u = {fmt(r.xu, 3)}, y_u = {fmt(r.yu, 3)}
          {showV ? `, x_v = ${fmt(r.xv, 3)}, y_v = ${fmt(r.yv, 3)}` : ''}
        </p>
        <p>
          <span style={{ color: 'var(--lib-c1)' }}>A_u = w_x x_u = {fmt(r.Au, 3)}</span>, <span style={{ color: 'var(--lib-c2)' }}>B_u = w_y y_u = {fmt(r.Bu, 3)}</span>,{' '}
          <span style={{ color: 'var(--lib-c3)' }}>w_u = {fmt(r.wu, 3)}</span>
        </p>
        <p className="text-ink-muted">
          central difference (h = 0.001): {fmt(r.cdU, 3)} (gap from chain rule {gap(r.cdU, r.wu)})
        </p>
        {showV ? (
          <>
            <p>
              <span style={{ color: 'var(--lib-c1)' }}>A_v = w_x x_v = {fmt(r.Av, 3)}</span>, <span style={{ color: 'var(--lib-c2)' }}>B_v = w_y y_v = {fmt(r.Bv, 3)}</span>,{' '}
              <span style={{ color: 'var(--lib-c3)' }}>w_v = {fmt(r.wv, 3)}</span>
            </p>
            <p className="text-ink-muted">
              central difference (h = 0.001): {fmt(r.cdV, 3)} (gap from chain rule {gap(r.cdV, r.wv)})
            </p>
          </>
        ) : null}
        {r.y === 0 ? <p className="text-ink-muted">y = 0, so y_u = 0 and the route term B_u = 0.</p> : null}
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">route through x (thick path in the tree, first bar piece)</LegendItem>
        <LegendItem series="lib-c2">route through y (thick path in the tree, second bar piece)</LegendItem>
        <LegendItem series="lib-c3">the sum of the routes (marker on each bar)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f7-3 ───────── */

function F73Fig() {
  const edges: TreeEdge[] = SYMBOLIC.map((e) => (e.to === 'u' && e.from === 'x' ? { ...e, series: 'lib-c1' as const, width: 4 } : e.to === 'u' && e.from === 'y' ? { ...e, series: 'lib-c2' as const, width: 4 } : e.from === 'w' ? { ...e, series: e.to === 'x' ? ('lib-c1' as const) : ('lib-c2' as const), width: 4 } : e))
  return (
    <Fig
      id="f7-3"
      number="7.5"
      title="The dependency tree for w(x, y) with x(u, v) and y(u, v): trace each path from w to u."
      note="Each edge carries the partial derivative of the upper variable with respect to the lower. The two thick paths from w to u give the two terms of ∂w/∂u."
    >
      <DependencyTree edges={edges} label="Dependency tree: w at the top, x and y below it, u and v at the bottom, each of x and y joined to both u and v; the two paths from w to u, through x and through y, are drawn thick" />
      <Lines>
        <p>
          <span style={{ color: 'var(--lib-c1)' }}>w → x → u</span> and <span style={{ color: 'var(--lib-c2)' }}>w → y → u</span>: ∂w/∂u = (∂w/∂x)(∂x/∂u) + (∂w/∂y)(∂y/∂u)
        </p>
        <p>∂w/∂v = (∂w/∂x)(∂x/∂v) + (∂w/∂y)(∂y/∂v)</p>
        <p className="text-ink-muted">At (u, v) = (2, 1) (Worked example 7.5): upper edges 12 and 5; lower edges 4, −1, 1, 2.</p>
        <p>
          ∂w/∂u = 12 · 4 + 5 · 1 = <strong>53</strong>
        </p>
        <p>
          ∂w/∂v = 12 · (−1) + 5 · 2 = <strong>−2</strong>
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">w</LegendItem>
        <LegendItem series="lib-c4">x and y (intermediate variables)</LegendItem>
        <LegendItem series="lib-c3">u and v (independent variables)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── f7-4 ───────── */

function F74Fig() {
  const { r, theta } = F74
  const { point, dr, dtheta } = polarVelocities(r, theta)
  const a1: Vec2 = [point[0] + 0.8 * dr[0], point[1] + 0.8 * dr[1]]
  const a2: Vec2 = [point[0] + 0.4 * dtheta[0], point[1] + 0.4 * dtheta[1]]
  const ray: Vec2 = [2.65 * Math.cos(theta), 2.65 * Math.sin(theta)]
  const pp = polarPartials(1, 1, r, theta)
  return (
    <Fig
      id="f7-4"
      number="7.6"
      title="Polar coordinates: how a small change of r or θ moves the point (x, y)."
      note="At the point with r = 2, θ = π/4 the two arrows show the velocities of the point when r increases (along the ray) or θ increases (along the circle, with speed r). Their components are the numbers multiplying f_x and f_y in the chain-rule formulas."
    >
      <PanelGrid cols={2}>
        <Panel title="The point P = (r cos θ, r sin θ)">
          <Plane x={[-0.5, 3]} y={[-0.5, 3]} tickStep={0.5} maxHeight={440} axisLabels={['x', 'y']} label="The point P at r = 2, θ = 45 degrees on the circle of radius 2, the ray from the origin through P, the arrow for ∂(x, y)/∂r along the ray and the arrow for ∂(x, y)/∂θ tangent to the circle">
            <ParamPlot p={(a) => [r * Math.cos(a), r * Math.sin(a)]} t={[0, Math.PI / 2]} series="lib-c4" width={1.75} />
            <PolyLine pts={[[0, 0], ray]} series="lib-c4" width={1.75} />
            <AngleArc from={0} sweep={theta} r={0.7} series="lib-c4" width={2} arrow={false} />
            <Tag at={[0.9, 0.2]} anchor="start" offset={[0, 0]}>
              θ = 45°
            </Tag>
            <PlaneText at={[1.0, 1.0]} anchor="end" offset={[-8, 18]} className="fill-ink text-[12px]">
              r = 2
            </PlaneText>
            <Arrow from={point} to={a1} series="lib-c1" width={3} />
            <Arrow from={point} to={a2} series="lib-c2" width={3} />
            <PlaneText at={a1} anchor="start" offset={[8, 6]} series="lib-c1">
              ∂/∂r
            </PlaneText>
            <PlaneText at={a2} anchor="end" offset={[-6, -8]} series="lib-c2">
              ∂/∂θ
            </PlaneText>
            <SeriesDot at={point} series="lib-c3" r={5} label="P" labelOffset={[8, 18]} />
          </Plane>
        </Panel>
        <div className="min-w-0 space-y-3 text-sm leading-relaxed text-ink">
          <p>
            <span style={{ color: 'var(--lib-c1)' }}>∂(x, y)/∂r = (cos θ, sin θ)</span> = ({fmt(dr[0], 4)}, {fmt(dr[1], 4)}): unit speed along the ray (arrow drawn at length 0.8).
          </p>
          <p>
            <span style={{ color: 'var(--lib-c2)' }}>∂(x, y)/∂θ = r(−sin θ, cos θ)</span> = ({fmt(dtheta[0], 4)}, {fmt(dtheta[1], 4)}): speed r = 2 around the circle (arrow drawn at scale 0.4).
          </p>
          <p>
            <InlineMath latex="f_r = f_x\cos\theta + f_y\sin\theta" />
          </p>
          <p>
            <InlineMath latex="f_\theta = -r\sin\theta\,f_x + r\cos\theta\,f_y" />
          </p>
          <p className="text-ink-muted">
            For example, with f_x = f_y = 1 at this point: f_r = {fmt(pp.fr, 4)}, f_θ = {fmt(pp.ftheta, 4)}.
          </p>
        </div>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c4">circle r = 2, the ray through P and the angle θ</LegendItem>
        <LegendItem series="lib-c1">velocity when r increases</LegendItem>
        <LegendItem series="lib-c2">velocity when θ increases</LegendItem>
        <LegendItem series="lib-c3">P = (√2, √2) ≈ (1.414, 1.414)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────── dispatcher ───────── */

export function Ch07Visual({ id }: { id: string }) {
  switch (id) {
    case 'f7-1':
      return <F71Fig />
    case 'i7-1':
      return <I71Fig />
    case 'f7-2':
      return <F72Fig />
    case 'i7-2':
      return <I72Fig />
    case 'f7-3':
      return <F73Fig />
    case 'f7-4':
      return <F74Fig />
    default:
      return null
  }
}
