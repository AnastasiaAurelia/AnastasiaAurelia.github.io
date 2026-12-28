import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { contourSegments, segmentsPath, type Seg2 } from '@/components/library/contour'
import { ActionButton, Arrow, ButtonRow, Dot, LegendItem, Plane, PlaneText, Ring, Segment, SeriesLine, fmt, fmtTrim, usePlane } from '@/components/library/viz-kit'
import { Curve, SlopeField, SlopeTicks, TickGrid, VLine, sampleFn, type Pt } from '@/components/library/plot-kit'
import { Fig, LegendList, Lines, MutedItem, OnOff, Panel, PanelGrid, SelectField, TintItem, ToolRow } from './shared'
import { EQUATIONS, METHODS, METHOD_NAME, niceStep, polygon, reference, separatrix, stepCount, trace, type Method, type Rhs } from './ode'
import {
  errorInfo,
  F21_M,
  F21_MIN,
  F22_B_C,
  F22_B_NEG,
  F22_C,
  F22_C_SLOPES,
  F23_SEPARATRIX_Y0,
  F23_STARTS,
  F23_TANGENT,
  F24_EXACT,
  F25_REF,
  F25_ROUNDOFF,
  f23Solution,
  f24Polygon,
  fenceLower,
  fenceUpper,
  forbiddenA,
  forbiddenB,
  funnelPolygon,
  fXmY,
  I22_DEFAULT,
  isoclineTickPoints,
  orderStudy,
  PROBLEMS,
  solSquare,
  solXmY,
  tableRows,
  targetRange,
} from './math-ch02'

/* ───────────────────────── small markers ───────────────────────── */

function RoundMark({ at, size = 4, series }: { at: Pt; size?: number; series: 'lib-c1' | 'lib-c2' | 'lib-c3' }) {
  const { sx, sy } = usePlane()
  return <circle cx={sx(at[0])} cy={sy(at[1])} r={size} style={{ fill: `var(--${series})` }} />
}

function SquareMark({ at, size = 8, series }: { at: Pt; size?: number; series: 'lib-c1' | 'lib-c2' | 'lib-c3' }) {
  const { sx, sy } = usePlane()
  return <rect x={sx(at[0]) - size / 2} y={sy(at[1]) - size / 2} width={size} height={size} style={{ fill: `var(--${series})` }} />
}

function DiamondMark({ at, size = 6, series }: { at: Pt; size?: number; series: 'lib-c1' | 'lib-c2' | 'lib-c3' }) {
  const { sx, sy } = usePlane()
  const x = sx(at[0])
  const y = sy(at[1])
  return <polygon points={`${x},${y - size} ${x + size},${y} ${x},${y + size} ${x - size},${y}`} style={{ fill: `var(--${series})` }} />
}

/* ───────────────────────── f2-1 ───────────────────────── */

function F21Fig() {
  const labelPos: Record<number, { at: Pt; text: string }> = {
    [-1]: { at: [2.7, 3.7], text: 'm = −1' },
    0: { at: [3.7, 3.7], text: 'm = 0 (nullcline)' },
    1: { at: [3.9, 2.9], text: 'm = 1' },
    2: { at: [3.9, 1.9], text: 'm = 2' },
  }
  return (
    <Fig
      id="f2-1"
      number="2.1"
      title="The direction field of y′ = x − y, its isoclines, and two integral curves."
      note="Each short segment shows the slope of the field at its point; dashed lines are isoclines, on which the slope is constant. Solid curves are solutions. The line y = x − 1 is both an isocline and a solution; all other solutions approach it from above or below."
    >
      <Plane x={[-1, 4]} y={[-1, 4]} tickStep={1} maxHeight={520} axisLabels={['x', 'y']} label="Direction field of y′ = x − y on x and y from −1 to 4 with the dashed isoclines y = x + 1, y = x, y = x − 1 and y = x − 2 for slopes m = −1, 0, 1, 2, bold segments of slope m along each, the solid integral curve y = x − 1 + 3e^(−x) with its minimum at (1.0986, 1.0986) on the nullcline y = x, and the straight solution y = x − 1 which is also the isocline m = 1.">
        <SlopeField f={fXmY} step={0.25} len={0.2} />
        {F21_M.map((m) => (
          <SeriesLine key={m} p={[0, -m]} d={[1, 1]} series="lib-c2" dashed width={1.75} />
        ))}
        {F21_M.map((m) => (
          <SlopeTicks key={`t${m}`} at={isoclineTickPoints(m)} slope={m} len={0.3} series="lib-c2" width={3} />
        ))}
        <SeriesLine p={[1, 0]} d={[1, 1]} series="lib-c3" width={3} label="y = x − 1: isocline and integral curve" labelAt={0.93} labelAnchor="end" labelOffset={[-4, 26]} />
        <Curve pts={sampleFn((x) => solXmY(3, x), -1, 4, 200)} series="lib-c1" width={3} />
        {F21_M.map((m) => (
          <PlaneText key={`l${m}`} at={labelPos[m].at} series="lib-c2" anchor="end" offset={[-4, -9]}>
            {labelPos[m].text}
          </PlaneText>
        ))}
        <Dot at={F21_MIN} r={5} className="fill-ink" />
        <Dot at={[0, 2]} r={3.5} className="fill-[var(--lib-c1)]" label="(0, 2)" labelOffset={[7, -6]} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">isocline (dashed): x − y = m, every segment on it has slope m (bold)</LegendItem>
        <LegendItem series="lib-c1">integral curve (solid): C = 3, y = x − 1 + 3e^(−x), through (0, 2)</LegendItem>
        <LegendItem series="lib-c3">integral curve (solid): C = 0, the straight line y = x − 1 (isocline m = 1 as well)</LegendItem>
        <li className="text-ink-muted">black dot: the minimum of the C = 3 curve, at (1.0986, 1.0986) on the nullcline m = 0</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i2-1 ───────────────────────── */

interface View {
  cx: number
  cy: number
  half: number
}
const VIEW0: View = { cx: 0, cy: 0, half: 4 }
const HALF_MIN = 0.5
const HALF_MAX = 20
const MAX_ISO = 9

function zoomView(v: View, factor: number, around?: Pt | null): View {
  const half = Math.min(HALF_MAX, Math.max(HALF_MIN, v.half * factor))
  const k = half / v.half
  const p = around ?? [v.cx, v.cy]
  return { half, cx: p[0] + (v.cx - p[0]) * k, cy: p[1] + (v.cy - p[1]) * k }
}

/** Points along contour segments at least `spacing` apart (greedy, by grid cell), at most `max` of them. */
function isoSpots(segs: Seg2[], spacing: number, max = 40): Pt[] {
  const seen = new Set<string>()
  const out: Pt[] = []
  for (const [a, b] of segs) {
    const p: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    const key = `${Math.round(p[0] / spacing)},${Math.round(p[1] / spacing)}`
    if (seen.has(key)) continue
    seen.add(key)
    out.push(p)
    if (out.length >= max) break
  }
  return out
}

interface Cross {
  at: Pt
  dir: Pt
  up: boolean
}

function findCrossings(f: Rhs, solutions: Pt[][], levels: number[], max = 300): Cross[] {
  const out: Cross[] = []
  for (const pts of solutions) {
    for (const m of levels) {
      for (let i = 0; i + 1 < pts.length && out.length < max; i++) {
        const g0 = f(pts[i][0], pts[i][1]) - m
        const g1 = f(pts[i + 1][0], pts[i + 1][1]) - m
        if (!(g0 * g1 < 0) || !Number.isFinite(g0 + g1)) continue
        const t = g0 / (g0 - g1)
        const at: Pt = [pts[i][0] + t * (pts[i + 1][0] - pts[i][0]), pts[i][1] + t * (pts[i + 1][1] - pts[i][1])]
        out.push({ at, dir: [pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]], up: g1 > g0 })
      }
    }
  }
  return out
}

interface LayerProps {
  f: Rhs
  view: View
  field: boolean
  levels: { m: number; segs: Seg2[] }[]
  current: number
  solutions: Pt[][]
  preview: Pt[] | null
  crossings: Cross[] | null
  hover: Pt | null
  onHover: (p: Pt | null) => void
  onAdd: (p: Pt) => void
  onPan: (dx: number, dy: number) => void
  onDragging: (d: boolean) => void
}

function IsoLayers({ f, view, field, levels, current, solutions, preview, crossings, hover, onHover, onAdd, onPan, onDragging }: LayerProps) {
  const { sx, sy, inv, unit, domain } = usePlane()
  const drag = useRef<{ lx: number; ly: number; x0: number; y0: number; moved: boolean } | null>(null)
  const step = niceStep(2 * view.half)
  const spacing = (2 * view.half) / 9
  const at = (e: PointerEvent<SVGRectElement>): Pt => {
    const r = (e.currentTarget.ownerSVGElement as SVGSVGElement).getBoundingClientRect()
    return inv(e.clientX - r.left, e.clientY - r.top)
  }
  return (
    <g>
      {field ? <SlopeField f={f} step={step} len={step * 0.6} opacity={0.5} /> : null}
      {levels.map(({ m, segs }) => (
        <g key={m}>
          <path d={segmentsPath(segs, (p) => [sx(p[0]), sy(p[1])])} className="fill-none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={m === 0 ? 3 : m === current ? 2.25 : 1.75} strokeDasharray="6 4" />
          <SlopeTicks at={isoSpots(segs, spacing)} slope={m} len={Math.min(0.5, view.half * 0.07)} series="lib-c2" width={3} />
        </g>
      ))}
      {solutions.map((pts, i) => (
        <path key={i} d={pts.map((p, j) => `${j ? 'L' : 'M'}${sx(p[0]).toFixed(2)},${sy(Math.max(-60, Math.min(60, p[1]))).toFixed(2)}`).join('')} className="fill-none" style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2.5} strokeLinejoin="round" />
      ))}
      {preview ? <path d={preview.map((p, j) => `${j ? 'L' : 'M'}${sx(p[0]).toFixed(2)},${sy(Math.max(-60, Math.min(60, p[1]))).toFixed(2)}`).join('')} className="fill-none" style={{ stroke: 'var(--lib-c1)', opacity: 0.4 }} strokeWidth={2} strokeLinejoin="round" /> : null}
      {crossings
        ? crossings.map((c, i) => {
            const n = Math.hypot(c.dir[0] * unit, c.dir[1] * unit) || 1
            const half = 8 / unit
            const u: Pt = [(c.dir[0] * unit) / n, (c.dir[1] * unit) / n]
            // direction in data coordinates of length 2·half pixels (equal axes)
            const d: Pt = [(u[0] * half), (u[1] * half)]
            return <Arrow key={i} from={[c.at[0] - d[0], c.at[1] - d[1]]} to={[c.at[0] + d[0], c.at[1] + d[1]]} series={c.up ? 'lib-c3' : 'lib-c4'} width={2} />
          })
        : null}
      {hover ? <Ring at={hover} series="lib-ink" r={4} width={1.5} /> : null}
      <rect
        x={sx(domain.x[0])}
        y={sy(domain.y[1])}
        width={sx(domain.x[1]) - sx(domain.x[0])}
        height={sy(domain.y[0]) - sy(domain.y[1])}
        fill="transparent"
        style={{ cursor: 'crosshair' }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture?.(e.pointerId)
          drag.current = { lx: e.clientX, ly: e.clientY, x0: e.clientX, y0: e.clientY, moved: false }
        }}
        onPointerMove={(e) => {
          const d = drag.current
          if (d) {
            if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 5) {
              d.moved = true
              onDragging(true)
            }
            if (d.moved) {
              onPan(-(e.clientX - d.lx) / unit, (e.clientY - d.ly) / unit)
              d.lx = e.clientX
              d.ly = e.clientY
            }
          } else {
            onHover(at(e))
          }
        }}
        onPointerUp={(e) => {
          const d = drag.current
          drag.current = null
          if (d && !d.moved) onAdd(at(e))
          onDragging(false)
        }}
        onPointerCancel={() => {
          drag.current = null
          onDragging(false)
        }}
        onPointerLeave={() => {
          if (!drag.current) onHover(null)
        }}
      />
    </g>
  )
}

const q2 = (v: number): number => Math.round(v * 20) / 20

function I21Fig() {
  const [eqId, setEqId] = useState('1')
  const [m, setM] = useState(0)
  const [added, setAdded] = useState<number[]>([])
  const [field, setField] = useState(true)
  const [crossOn, setCrossOn] = useState(false)
  const [sols, setSols] = useState<Pt[]>([])
  const [view, setView] = useState<View>(VIEW0)
  const [hover, setHover] = useState<Pt | null>(null)
  const [dragging, setDragging] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const hoverRef = useRef<Pt | null>(null)
  hoverRef.current = hover
  const eq = EQUATIONS.find((e) => e.id === eqId) ?? EQUATIONS[0]
  const f = eq.f
  const xr: [number, number] = [view.cx - view.half, view.cx + view.half]
  const yr: [number, number] = [view.cy - view.half, view.cy + view.half]
  const res = dragging ? 100 : 400

  const addedSegs = useMemo(
    () => added.map((mm) => ({ m: mm, segs: contourSegments(f, xr, yr, res, res, mm) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [eqId, view.cx, view.cy, view.half, added, res],
  )
  const currentSegs = useMemo(
    () => (added.includes(m) ? null : { m, segs: contourSegments(f, xr, yr, res, res, m) }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [eqId, view.cx, view.cy, view.half, added, m, res],
  )
  const levels = currentSegs ? [...addedSegs, currentSegs] : addedSegs
  const traces = useMemo(
    () => sols.map((s) => trace(f, s[0], s[1], xr[0], xr[1])),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [eqId, sols, view.cx, view.half],
  )
  const hoverQ: Pt | null = hover ? [q2(hover[0]), q2(hover[1])] : null
  const previewTrace = useMemo(
    () => (hoverQ && !dragging ? trace(f, hoverQ[0], hoverQ[1], xr[0], xr[1]).pts : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [eqId, hoverQ?.[0], hoverQ?.[1], view.cx, view.half, dragging],
  )
  const crossings = useMemo(
    () => (crossOn ? findCrossings(f, traces.map((t) => t.pts), [...added, ...(added.includes(m) ? [] : [m])]) : null),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [crossOn, traces, added, m, eqId],
  )

  // Wheel zoom only with Ctrl/⌘ or while the plot has keyboard focus, so ordinary page scrolling is never hijacked.
  useEffect(() => {
    const el = box.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      if (!(e.ctrlKey || e.metaKey || document.activeElement === el)) return
      e.preventDefault()
      setView((v) => zoomView(v, e.deltaY > 0 ? 1.15 : 1 / 1.15, hoverRef.current))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [])

  const addSolution = (p: Pt) => setSols((s) => [...s, [Number(p[0].toFixed(3)), Number(p[1].toFixed(3))]])
  const pan = (dx: number, dy: number) => setView((v) => ({ ...v, cx: v.cx + dx, cy: v.cy + dy }))
  const reset = () => {
    setEqId('1')
    setM(0)
    setAdded([])
    setField(true)
    setCrossOn(false)
    setSols([])
    setView(VIEW0)
    setHover(null)
  }
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const arrows: Record<string, Pt> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }
    const dir = arrows[e.key]
    if (dir) {
      e.preventDefault()
      const s = (view.half / 16) * (e.shiftKey ? 4 : 1)
      if (e.altKey) pan(dir[0] * view.half * 0.25, dir[1] * view.half * 0.25)
      else {
        const h0 = hover ?? [view.cx, view.cy]
        setHover([Math.max(xr[0], Math.min(xr[1], h0[0] + dir[0] * s)), Math.max(yr[0], Math.min(yr[1], h0[1] + dir[1] * s))])
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      addSolution(hover ?? [view.cx, view.cy])
    } else if (e.key === '+' || e.key === '=') {
      e.preventDefault()
      setView((v) => zoomView(v, 1 / 1.25))
    } else if (e.key === '-') {
      e.preventDefault()
      setView((v) => zoomView(v, 1.25))
    }
  }

  const last = traces[traces.length - 1]
  const lastStart = sols[sols.length - 1]
  const lastText = !last || !lastStart ? null : last.blowRight !== null ? `blows up near x = ${fmt(last.blowRight, 2)}` : last.blowLeft !== null ? `blows up near x = ${fmt(last.blowLeft, 2)} (going left)` : 'exists for all x in the window'
  const empties = levels.filter((l) => l.segs.length === 0).map((l) => l.m)
  const shownLevels = levels.map((l) => l.m).sort((a, b) => a - b)
  return (
    <Fig
      id="i2-1"
      number="2.2"
      kind="Interactive"
      title="Isocline explorer: draw isoclines, click to draw solutions, and see where solutions turn and where they are trapped."
      note="Dashed/yellow curves are isoclines f(x, y) = m: every solution crosses them with slope m. Click anywhere to draw the solution through that point; by the existence and uniqueness theorem exactly one solution passes through each point, so two solutions never cross."
    >
      <ControlGrid>
        <SelectField label="Equation" value={eqId} onChange={(v) => { setEqId(v); setSols([]); setAdded([]) }} options={EQUATIONS.map((e) => ({ value: e.id, label: e.label }))} />
        <SliderField label="Slope m of the isocline" value={m} min={-4} max={4} step={0.25} onChange={setM} format={(v) => fmt(v, 2)} />
      </ControlGrid>
      <ToolRow>
        <ActionButton onClick={() => setAdded((a) => (a.includes(m) || a.length >= MAX_ISO ? a : [...a, m]))} disabled={added.includes(m) || added.length >= MAX_ISO}>Add isocline</ActionButton>
        <ActionButton onClick={() => setAdded([])} disabled={added.length === 0}>Clear isoclines</ActionButton>
        <ActionButton onClick={() => setSols([])} disabled={sols.length === 0}>Clear solutions</ActionButton>
        <ActionButton onClick={() => setView(VIEW0)}>Reset view</ActionButton>
      </ToolRow>
      <ToolRow>
        <OnOff label="Slope field" value={field} onChange={setField} />
        <OnOff label="Show crossing arrows" value={crossOn} onChange={setCrossOn} />
      </ToolRow>
      <div
        ref={box}
        tabIndex={0}
        role="group"
        aria-label="Isocline plot. Arrow keys move the pointer, Enter draws the solution through it, plus and minus zoom, Alt with an arrow key pans."
        onKeyDown={onKey}
        className="mt-5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      >
        <Plane x={xr} y={yr} maxHeight={520} axisLabels={['x', 'y']} label={`Slope field and isoclines of ${eq.label} in the window x from ${fmt(xr[0], 1)} to ${fmt(xr[1], 1)}, y from ${fmt(yr[0], 1)} to ${fmt(yr[1], 1)}. ${sols.length} solution curves drawn. Isoclines shown for slopes ${shownLevels.map((s) => fmtTrim(s, 2)).join(', ')}.`}>
          <IsoLayers
            f={f}
            view={view}
            field={field}
            levels={levels}
            current={m}
            solutions={traces.map((t) => t.pts)}
            preview={previewTrace}
            crossings={crossings}
            hover={hover}
            onHover={setHover}
            onAdd={addSolution}
            onPan={pan}
            onDragging={setDragging}
          />
        </Plane>
      </div>
      <p className="mt-2 text-sm leading-snug text-ink-muted">Click or press Enter to draw a solution; drag to pan; Ctrl + wheel (or the wheel while the plot is focused), or + and −, to zoom.</p>
      <StatGrid cols={3}>
        <Stat label="Pointer (x, y)" value={hover ? `(x, y) = (${fmt(hover[0], 2)}, ${fmt(hover[1], 2)})` : '(x, y) = —'} />
        <Stat label={`Slope at the pointer, ${eq.label}`} value={hover ? `f = ${fmt(f(hover[0], hover[1]), 2)}` : 'f = —'} />
        <Stat label="Last solution" value={lastStart ? `starts at (${fmt(lastStart[0], 2)}, ${fmt(lastStart[1], 2)})` : 'none yet'} sub={lastText ?? 'click the plane'} emphasis />
      </StatGrid>
      <Lines>
        <p>Isoclines shown (slope m): {shownLevels.length ? shownLevels.map((s) => (s === 0 ? '0 (nullcline)' : fmtTrim(s, 2))).join(', ') : 'none'}.</p>
        {empties.map((e) => (
          <p key={e}>m = {fmtTrim(e, 2)}: no points of this isocline in the window</p>
        ))}
      </Lines>
      {crossOn ? (
        <LegendList>
          <LegendItem series="lib-c3">the solution passes from the side f &lt; m to the side f &gt; m (moving right)</LegendItem>
          <LegendItem series="lib-c4">the solution passes from the side f &gt; m to the side f &lt; m (moving right)</LegendItem>
        </LegendList>
      ) : null}
      <div className="mt-5">
        <ResetButton onClick={reset} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

function F22Fig() {
  const tints = [0.5, 0.75, 1]
  const xOfY = (c: number, y: number) => 1 / c - 1 / y
  return (
    <Fig
      id="f2-2"
      number="2.3"
      title="What the existence and uniqueness theorem allows: integral curves never meet, some end early, and uniqueness can fail where f is not continuous."
      note="Panel A: solutions of a smooth equation never meet. Panel B: the solution through (0, c) of y′ = y² exists only for x < 1/c when c > 0. Panel C: the slope y/x does not exist at x = 0, so infinitely many lines pass through (0, 0) and none through (0, 1)."
    >
      <PanelGrid cols={3}>
        <Panel title="A · Allowed: y′ = x − y">
          <Plane x={[-1, 3]} y={[-1, 3]} tickStep={1} maxHeight={340} label="Panel A: the solutions y = x − 1 + C e^(−x) of y′ = x − y for C = −1, 0, 1, 3, which never touch, and, dashed with a cross through it, a forbidden pair of two curves crossing at (1, 1.5)">
            {F22_C.map((C) => (
              <Curve key={C} pts={sampleFn((x) => solXmY(C, x), -1, 3, 160)} series="lib-c1" width={2} />
            ))}
            <Curve pts={sampleFn(forbiddenA, 0.2, 1.8, 40)} series="lib-c2" dashed width={2.25} />
            <Curve pts={sampleFn(forbiddenB, 0.2, 1.8, 40)} series="lib-c2" dashed width={2.25} />
            <Segment a={[0.78, 1.28]} b={[1.22, 1.72]} className="stroke-[var(--lib-c2)]" width={3.5} />
            <Segment a={[0.78, 1.72]} b={[1.22, 1.28]} className="stroke-[var(--lib-c2)]" width={3.5} />
          </Plane>
        </Panel>
        <Panel title="B · Ends early: y′ = y²">
          <Plane x={[-3, 3]} y={[-4, 4]} equal={false} aspect={0.95} tickStep={[1, 1]} maxHeight={340} label="Panel B: solutions y = c/(1 − c x) of y′ = y² for c = 0.5, 1, 2 rising to infinity at the dashed asymptotes x = 2, 1 and 0.5, and for c = −1, equal to −1/(1 + x), falling to minus infinity at x = −1. No curve is drawn across an asymptote.">
            {[...F22_B_C, F22_B_NEG].map((c) => (
              <VLine key={`a${c}`} x={1 / c} series="lib-c2" />
            ))}
            {F22_B_C.map((c, i) => (
              <Curve key={c} pts={sampleFn((x) => solSquare(c, x), -3, 1 / c - 0.005, 300)} series="lib-c1" opacity={tints[i]} width={2.25} />
            ))}
            <Curve pts={sampleFn((x) => solSquare(F22_B_NEG, x), -0.995, 3, 300)} series="lib-c1" width={2.25} />
            {F22_B_C.map((c) => (
              <Arrow key={`r${c}`} from={[xOfY(c, 3), 3]} to={[xOfY(c, 3.9), 3.9]} series="lib-c1" width={2.25} />
            ))}
            <Arrow from={[xOfY(F22_B_NEG, -3), -3]} to={[xOfY(F22_B_NEG, -3.9), -3.9]} series="lib-c1" width={2.25} />
          </Plane>
        </Panel>
        <Panel title="C · Uniqueness fails: x y′ = y">
          <Plane x={[-2, 2]} y={[-2, 2]} tickStep={1} maxHeight={340} label="Panel C: the lines y = c x for c = −2, −1, 0, 1, 2 all pass through the origin, a solid dot, while no solution passes through the point (0, 1), marked with an open circle.">
            {F22_C_SLOPES.map((c) => (
              <SeriesLine key={c} p={[0, 0]} d={[1, c]} series="lib-c1" width={2} />
            ))}
            <Dot at={[0, 0]} r={5} className="fill-ink" />
            <Ring at={[0, 1]} series="lib-c2" r={5.5} width={2.25} />
            <PlaneText at={[0, 1]} series="lib-c2" offset={[12, -2]}>no solution</PlaneText>
            <PlaneText at={[0, 1]} series="lib-c2" offset={[12, 14]}>through (0, 1)</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">solutions (A: C = −1, 0, 1, 3; B: c = 0.5, 1, 2 with asymptotes x = 2, 1, 0.5, and c = −1 with asymptote x = −1; C: y = c x)</LegendItem>
        <TintItem series="lib-c2" dashed>A: a forbidden pair crossing at (1, 1.5), crossed out; B: asymptotes (dashed); C: the open circle at (0, 1)</TintItem>
        <li className="text-ink-muted">Arrowheads in panel B mark curves that continue to infinity along the asymptote; no curve is drawn across it.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f2-3 ───────────────────────── */

function F23Fig() {
  const sep = useMemo(() => separatrix(0, 10), [])
  const sols = useMemo(() => F23_STARTS.map((s) => f23Solution(s[1])), [])
  const funnel = useMemo(() => funnelPolygon(), [])
  const nullcline: Pt[] = useMemo(() => sampleFn((y) => y, -Math.sqrt(11), Math.sqrt(11), 120).map(([y]) => [y * y, y] as Pt), [])
  const nullcline0: Pt[] = nullcline.filter((p) => p[0] >= 0)
  const isoM1: Pt[] = useMemo(() => sampleFn((y) => y, -3, 0, 100).map(([y]) => [y * y + 1, y] as Pt), [])
  return (
    <Fig
      id="f2-3"
      number="2.4"
      title="Fences, a funnel and the separatrix of y′ = y² − x."
      note="The two dashed curves are the isoclines m = 0 and m = −1. Between their lower branches solutions are trapped and approach y = −√x. The thick curve is the separatrix: solutions starting below it fall into the funnel, those above it blow up."
    >
      <Plane x={[-1, 10]} y={[-5, 4]} tickStep={1} maxHeight={520} axisLabels={['x', 'y']} label="Solutions of y′ = y² − x. Dashed: the nullcline x = y² with both branches, and the isocline m = −1, x = y² + 1, lower branch. The funnel between y = −√x and y = −√(x − 1) for x ≥ 5/4 is shaded. Thin solution curves start at x = 0 with y = −3, −1, 0.5, 0.8 and 1.5; the thick separatrix through (0, 0.729) hugs y = √x. Solutions starting below it fall into the funnel and those above it blow up.">
        <FunnelFill pts={funnel} />
        <Curve pts={nullcline0} series="lib-c2" dashed width={2} />
        <Curve pts={isoM1} series="lib-c4" dashed width={2} />
        {sols.map((s, i) => (
          <Curve key={i} pts={s} series="lib-c1" width={1.75} />
        ))}
        <Curve pts={sep} series="lib-c3" width={4} />
        <Dot at={F23_TANGENT} r={4.5} className="fill-ink" label="(5/4, −1/2)" labelOffset={[8, 22]} />
        <Dot at={[6, -2.3]} r={3.5} className="fill-ink" />
        <PlaneText at={[6, -2.3]} offset={[10, 18]} className="fill-ink text-[12px]">inside the funnel</PlaneText>
        <PlaneText at={[6, Math.sqrt(6)]} anchor="middle" offset={[-10, -12]} series="lib-c3">separatrix: y(0) = {fmt(F23_SEPARATRIX_Y0, 3)}</PlaneText>
        <PlaneText at={[8.6, fenceLower(8.6)]} anchor="middle" offset={[0, 20]} className="fill-ink text-[12px]">lower fence (L = −√x)</PlaneText>
        <PlaneText at={[3.2, fenceUpper(3.2)]} anchor="middle" offset={[10, -14]} className="fill-ink text-[12px]">upper fence (U = −√(x − 1), x &gt; 5/4)</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">nullcline m = 0: x = y² (dashed); solutions turn on it</LegendItem>
        <LegendItem series="lib-c4">isocline m = −1: x = y² + 1, lower branch (dashed); tangent to a solution at (5/4, −1/2)</LegendItem>
        <LegendItem series="lib-c3">separatrix through (0, 0.72901113), drawn to x = 10</LegendItem>
        <LegendItem series="lib-c1">solutions from (0, −3), (0, −1), (0, 0.5), (0, 0.8), (0, 1.5); the shaded funnel is light blue</LegendItem>
      </LegendList>
    </Fig>
  )
}

function FunnelFill({ pts }: { pts: Pt[] }) {
  const { sx, sy } = usePlane()
  return <polygon points={pts.map((p) => `${sx(p[0]).toFixed(2)},${sy(p[1]).toFixed(2)}`).join(' ')} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.16 }} />
}

/* ───────────────────────── f2-4 ───────────────────────── */

function F24Fig() {
  const p5 = useMemo(() => f24Polygon(0.5), [])
  const p2 = useMemo(() => f24Polygon(0.2), [])
  const ex1 = F24_EXACT(1)
  const bracket = (x: number, lo: number, hi: number, series: 'lib-c1' | 'lib-c2') => (
    <g>
      <Segment a={[x, lo]} b={[x, hi]} className={series === 'lib-c1' ? 'stroke-[var(--lib-c1)]' : 'stroke-[var(--lib-c2)]'} width={2.5} />
      <Segment a={[x - 0.012, lo]} b={[x + 0.012, lo]} className={series === 'lib-c1' ? 'stroke-[var(--lib-c1)]' : 'stroke-[var(--lib-c2)]'} width={2.5} />
      <Segment a={[x - 0.012, hi]} b={[x + 0.012, hi]} className={series === 'lib-c1' ? 'stroke-[var(--lib-c1)]' : 'stroke-[var(--lib-c2)]'} width={2.5} />
    </g>
  )
  return (
    <Fig
      id="f2-4"
      number="2.5"
      title="Euler polygons for y′ = x − y, y(0) = 1, with h = 0.5 and h = 0.2, against the exact solution."
      note="Markers are the points (x_n, y_n). The vertical segments at x = 1 show the error y(1) − y_N: 0.2358 for h = 0.5 and 0.0804 for h = 0.2. Both polygons lie below the exact curve because it is convex."
    >
      <Plane x={[0, 1.2]} y={[0.4, 1.1]} equal={false} aspect={0.75} tickStep={[0.2, 0.1]} maxHeight={440} axisLabels={['x', 'y']} label="Euler polygons for y′ = x − y with y(0) = 1: with h = 0.5 through (0, 1), (0.5, 0.5), (1, 0.5), and with h = 0.2 through (0, 1), (0.2, 0.8), (0.4, 0.68), (0.6, 0.624), (0.8, 0.6192), (1, 0.65536), under the exact curve y = x − 1 + 2e^(−x) which has y(1) = 0.7358. At x = 1 the errors are 0.2358 and 0.0804.">
        <VLine x={1} />
        <Curve pts={sampleFn(F24_EXACT, 0, 1.2, 120)} series="lib-ink" width={2.5} />
        <Curve pts={p5.pts} series="lib-c2" width={2} />
        <Curve pts={p2.pts} series="lib-c1" width={2} />
        {p5.pts.map((q, i) => (
          <SquareMark key={`s${i}`} at={q} series="lib-c2" size={9} />
        ))}
        {p2.pts.map((q, i) => (
          <Dot key={`c${i}`} at={q} r={4.5} className="fill-[var(--lib-c1)]" />
        ))}
        {bracket(1.11, p5.pts[p5.pts.length - 1][1], ex1, 'lib-c2')}
        {bracket(1.04, p2.pts[p2.pts.length - 1][1], ex1, 'lib-c1')}
        <PlaneText at={[1.04, ex1]} anchor="middle" series="lib-c1" offset={[0, -10]}>{fmt(p2.err, 4)}</PlaneText>
        <PlaneText at={[1.11, p5.pts[p5.pts.length - 1][1]]} anchor="middle" series="lib-c2" offset={[0, 20]}>{fmt(p5.err, 4)}</PlaneText>
      </Plane>
      <LegendList>
        <MutedItem>exact solution y = x − 1 + 2e^(−x), y(1) = {fmt(ex1, 4)}</MutedItem>
        <LegendItem series="lib-c2">Euler, h = 0.5 (square markers): y(1) − y_N = {fmt(p5.err, 4)}</LegendItem>
        <LegendItem series="lib-c1">Euler, h = 0.2 (round markers): y(1) − y_N = {fmt(p2.err, 4)}</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i2-2 ───────────────────────── */

const fmt6 = (v: number): string => fmt(v, 6)

function I22Fig() {
  const [pid, setPid] = useState(I22_DEFAULT.problem)
  const [methods, setMethods] = useState<Method[]>(I22_DEFAULT.methods)
  const [h, setH] = useState(I22_DEFAULT.h)
  const [X, setX] = useState(1)
  const [reveal, setReveal] = useState<number | null>(null)
  const [tableFor, setTableFor] = useState<Method | null>(null)
  const [prev, setPrev] = useState<{ key: string; err: Partial<Record<Method, number>> } | null>(null)
  const p = PROBLEMS.find((q) => q.id === pid) ?? PROBLEMS[0]
  const range = targetRange(p)
  const N = stepCount(p.x0, X, h)
  const xN = p.x0 + N * h
  const ref = useMemo(() => reference(p.f, p.x0, p.y0, xN), [p, xN])
  const polys = useMemo(() => {
    const out: Partial<Record<Method, ReturnType<typeof polygon>>> = {}
    for (const m of methods) out[m] = polygon(p.f, m, p.x0, p.y0, h, N)
    return out
  }, [p, methods, h, N])
  const shown = (m: Method): Pt[] => {
    const pts = polys[m]?.pts ?? []
    return reveal === null ? pts : pts.slice(0, reveal + 1)
  }
  const keyOf = `${pid}|${fmt(X, 4)}`
  const infos = METHODS.filter((m) => methods.includes(m)).map((m) => {
    const poly = polys[m]
    const ok = poly && poly.runOffX === null && ref.yAtX !== null
    const est = ok ? poly.pts[poly.pts.length - 1][1] : null
    const err = ok && est !== null && ref.yAtX !== null ? errorInfo(ref.yAtX, est) : null
    const ratio = err && prev && prev.key === keyOf && prev.err[m] !== undefined && err.error !== 0 ? (prev.err[m] as number) / err.error : null
    return { m, poly, est, err, ratio }
  })
  // vertical range from the reference and the polygons, ignoring off-scale points
  const ys: number[] = []
  for (const q of ref.pts) if (Math.abs(q[1]) <= 30) ys.push(q[1])
  for (const m of methods) for (const q of polys[m]?.pts ?? []) if (Math.abs(q[1]) <= 30) ys.push(q[1])
  let lo = Math.min(...ys, p.y0)
  let hi = Math.max(...ys, p.y0)
  if (hi - lo < 0.5) {
    const c = (hi + lo) / 2
    lo = c - 0.25
    hi = c + 0.25
  }
  const pad = 0.1 * (hi - lo)
  const yr: [number, number] = [lo - pad, hi + pad]
  const xPad = 0.04 * (xN - p.x0)
  const xr: [number, number] = [p.x0 - xPad, xN + xPad]
  const tMethod: Method | null = tableFor && methods.includes(tableFor) ? tableFor : (METHODS.find((m) => methods.includes(m)) ?? null)
  const tPts = tMethod ? shown(tMethod) : []
  const rows = tMethod ? tableRows(p.f, tPts, tMethod, h) : []
  const rowsShown = rows.slice(0, 12)
  const toggleMethod = (m: Method) => setMethods((cur) => (cur.includes(m) ? cur.filter((x) => x !== m) : [...cur, m]))
  const changeProblem = (id: string) => {
    const q = PROBLEMS.find((r) => r.id === id) ?? PROBLEMS[0]
    setPid(id)
    setX(Number(targetRange(q).def.toFixed(10)))
    setReveal(null)
    setPrev(null)
  }
  const reset = () => {
    setPid(I22_DEFAULT.problem)
    setMethods(I22_DEFAULT.methods)
    setH(I22_DEFAULT.h)
    setX(1)
    setReveal(null)
    setTableFor(null)
    setPrev(null)
  }
  const canHalve = h / 2 >= 0.01 - 1e-12
  const step = niceStep(xr[1] - xr[0], 14)
  const stepY = niceStep(yr[1] - yr[0], 9)
  const colour: Record<Method, 'lib-c1' | 'lib-c2' | 'lib-c3'> = { euler: 'lib-c2', heun: 'lib-c1', rk4: 'lib-c3' }
  const plan = `Initial value problem ${p.label}. Black reference curve${ref.blowX !== null ? ' that blows up before the target' : ''}; polygons for ${methods.map((m) => METHOD_NAME[m]).join(', ') || 'no method'} with step ${fmtTrim(h, 4)} and ${N} steps ending at x = ${fmtTrim(xN, 4)}.`
  return (
    <Fig
      id="i2-2"
      number="2.6"
      kind="Interactive"
      title="Euler explorer: change the step size and the method and watch the polygon, the error and the sign of the error."
      note="Points are (x_n, y_n); lines are the polygon of the chosen method; the black curve is a very accurate reference solution. The error is reference minus estimate. Try problem (3) with h = 0.5 and h = 0.25 to see the polygon cross the separatrix."
    >
      <ControlGrid max={2}>
        <SelectField label="Problem" value={pid} onChange={changeProblem} options={PROBLEMS.map((q) => ({ value: q.id, label: q.label }))} />
        <fieldset className="min-w-0">
          <legend className="mb-2 text-sm leading-snug text-ink">Method</legend>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {METHODS.map((m) => (
              <label key={m} className="flex items-center gap-2 text-sm text-ink">
                <input type="checkbox" checked={methods.includes(m)} onChange={() => toggleMethod(m)} className="h-4 w-4 accent-[var(--lib-c1)]" />
                {METHOD_NAME[m]}
              </label>
            ))}
          </div>
        </fieldset>
        <SliderField label="Step size h" value={h} min={0.01} max={1} step={0.0025} onChange={(v) => { setH(v); setReveal(null); setPrev(null) }} format={(v) => fmtTrim(v, 4)} unit="x-units" />
        <SliderField label="Target X" value={X} min={Number(range.min.toFixed(10))} max={Number(range.max.toFixed(10))} step={0.1} onChange={(v) => { setX(v); setReveal(null); setPrev(null) }} format={(v) => fmt(v, 2)} unit="x-units" />
      </ControlGrid>
      <ButtonRow label="Step controls">
        <ActionButton
          disabled={!canHalve}
          onClick={() => {
            setPrev({ key: keyOf, err: Object.fromEntries(infos.filter((i) => i.err).map((i) => [i.m, i.err?.error ?? 0])) })
            setH((v) => v / 2)
            setReveal(null)
          }}
        >
          Halve h
        </ActionButton>
        <ActionButton disabled={reveal !== null && reveal >= N} onClick={() => setReveal((r) => (r === null ? 1 : Math.min(r + 1, N)))}>Step</ActionButton>
        <ActionButton disabled={reveal === null} onClick={() => setReveal(null)}>Show all steps</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-5">
        <Plane x={xr} y={yr} equal={false} aspect={0.7} maxHeight={440} axisLabels={['x', 'y']} label={plan}>
          <SlopeField f={p.f} step={step} stepY={stepY} len={step * 0.55} opacity={0.3} width={1} />
          <Curve pts={ref.pts} series="lib-ink" width={2.5} />
          {METHODS.filter((m) => methods.includes(m)).map((m) => (
            <g key={m}>
              <Curve pts={shown(m)} series={colour[m]} width={2} />
              {N <= 80 ? shown(m).map((q, i) => <RoundMark key={i} at={q} series={colour[m]} size={3.5} />) : null}
            </g>
          ))}
        </Plane>
      </div>
      <LegendList>
        <LegendItem series="lib-ink">reference solution (RK4, h = 0.001)</LegendItem>
        {methods.includes('euler') ? <LegendItem series="lib-c2">Euler polygon</LegendItem> : null}
        {methods.includes('heun') ? <LegendItem series="lib-c1">Heun polygon</LegendItem> : null}
        {methods.includes('rk4') ? <LegendItem series="lib-c3">RK4 polygon</LegendItem> : null}
      </LegendList>
      {methods.length === 0 ? <Lines><p>Select at least one method to draw a polygon.</p></Lines> : null}
      <StatGrid cols={3}>
        {infos.map(({ m, poly, est, err, ratio }) => (
          <Stat
            key={m}
            label={`${METHOD_NAME[m]}: estimate y_N at x = ${fmt(xN, 3)}`}
            value={est === null ? '—' : fmt6(est)}
            sub={
              err && ref.yAtX !== null ? (
                <>
                  reference {fmt6(ref.yAtX)}; error {fmt6(err.error)} ({err.side})
                  {ratio !== null ? <> · error ratio {fmt(ratio, 2)} (about {m === 'euler' ? 2 : m === 'heun' ? 4 : 16})</> : null}
                </>
              ) : poly?.runOffX != null ? (
                `polygon has run off to infinity at x = ${fmt(poly.runOffX, 3)}`
              ) : (
                'no reference value'
              )
            }
            emphasis={m === tMethod}
          />
        ))}
      </StatGrid>
      <Lines>
        {infos.map(({ m, poly }) => (poly?.runOffX != null ? <p key={m}>{METHOD_NAME[m]}: polygon has run off to infinity at x = {fmt(poly.runOffX, 3)}; drawing stopped there.</p> : null))}
        {ref.yAtX === null ? <p>exact solution does not exist at x = {fmtTrim(xN, 3)}: it blows up at x = {fmt(ref.blowX ?? 0, 2)}</p> : null}
        {Math.abs(xN - X) > 1e-9 ? <p>h does not divide X − x0 exactly: N = {N} steps end at x_N = {fmtTrim(xN, 4)}, not at X = {fmt(X, 2)}.</p> : null}
        {prev ? <p>error ratio (about 2 for Euler, 4 for Heun, 16 for RK4) = previous error ÷ current error after halving h.</p> : null}
      </Lines>
      {tMethod ? (
        <div className="mt-4">
          {methods.length > 1 ? (
            <ToolRow>
              <span className="text-sm text-ink-muted">Table for</span>
              {METHODS.filter((m) => methods.includes(m)).map((m) => (
                <ActionButton key={m} pressed={m === tMethod} onClick={() => setTableFor(m)}>{METHOD_NAME[m]}</ActionButton>
              ))}
            </ToolRow>
          ) : null}
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[20rem] border-collapse font-mono text-sm text-ink">
              <caption className="mb-1 text-left text-sm text-ink-muted">
                {METHOD_NAME[tMethod]} steps for y′ = {p.rhs}{rows.length > rowsShown.length ? ` (first ${rowsShown.length} of ${rows.length} rows)` : ''}
              </caption>
              <thead>
                <tr className="border-b border-line-strong text-left text-ink-muted">
                  <th className="py-1 pr-3 font-normal">n</th>
                  <th className="py-1 pr-3 font-normal">x_n</th>
                  <th className="py-1 pr-3 font-normal">y_n</th>
                  <th className="py-1 pr-3 font-normal">f(x_n, y_n)</th>
                  <th className="py-1 font-normal">{tMethod === 'euler' ? 'h f(x_n, y_n)' : 'step Δy'}</th>
                </tr>
              </thead>
              <tbody>
                {rowsShown.map((r) => (
                  <tr key={r.n} className="border-b border-line">
                    <td className="py-1 pr-3">{r.n}</td>
                    <td className="py-1 pr-3">{fmt(r.x, 4)}</td>
                    <td className="py-1 pr-3">{fmt(r.y, 6)}</td>
                    <td className="py-1 pr-3">{fmt(r.f, 6)}</td>
                    <td className="py-1">{fmt(r.hf, 6)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </Fig>
  )
}

/* ───────────────────────── f2-5 ───────────────────────── */

function F25Fig() {
  const pts = useMemo(() => orderStudy(), [])
  const lg = Math.log10
  const xTicks = [0.005, 0.01, 0.02, 0.05, 0.1, 0.2].map((h) => ({ v: lg(h), label: String(h) }))
  const yTicks = [-12, -10, -8, -6, -4, -2, 0].map((e) => ({ v: e, label: e === 0 ? '1' : `1e−${-e}` }))
  const series: { m: Method; s: 'lib-c1' | 'lib-c2' | 'lib-c3' }[] = [
    { m: 'euler', s: 'lib-c2' },
    { m: 'heun', s: 'lib-c1' },
    { m: 'rk4', s: 'lib-c3' },
  ]
  const hLo = 0.005
  const hHi = 0.25
  const line = (A: number, slope: number): Pt[] => [hLo, hHi].map((h) => [lg(h), lg(A * h ** slope)] as Pt)
  const roundoff = pts.filter((q) => q.err.rk4 < F25_ROUNDOFF)
  return (
    <Fig
      id="f2-5"
      number="2.7"
      title="Error against step size for Euler, Heun and RK4 on y′ = y, y(0) = 1, target y(1) = e."
      note="Each point is the error of one run with step size h = 1/n. Halving h roughly halves the Euler error, quarters the Heun error and divides the RK4 error by sixteen."
    >
      <Plane x={[lg(hLo) - 0.08, lg(hHi) + 0.06]} y={[-12.4, 0.4]} equal={false} bare aspect={0.85} maxHeight={460} label="Log-log plot of the absolute error at x = 1 against the step size h = 1/n for n = 5, 10, 20, 40, 80 and 160. Euler errors fall along a line of slope 1, Heun errors along slope 2 and RK4 errors along slope 4. Light dashed reference lines show slopes 1, 2 and 4.">
        <TickGrid xTicks={xTicks} yTicks={yTicks} xLabel="step size h" yLabel="error |e − y_n|" />
        {F25_REF.map(({ slope, A }) => (
          <g key={slope}>
            <Curve pts={line(A, slope)} muted dashed opacity={0.8} width={1.5} />
            <PlaneText at={line(A, slope)[0]} offset={[8, -8]} className="fill-ink-muted text-[12px]">slope {slope}</PlaneText>
          </g>
        ))}
        {series.map(({ m, s }) => (
          <Curve key={m} pts={pts.filter((q) => q.err[m] >= F25_ROUNDOFF).map((q) => [lg(q.h), lg(q.err[m])] as Pt)} series={s} width={2} />
        ))}
        {pts.map((q) => (
          <g key={q.n}>
            {q.err.euler >= F25_ROUNDOFF ? <Dot at={[lg(q.h), lg(q.err.euler)]} r={4.5} className="fill-[var(--lib-c2)]" /> : null}
            {q.err.heun >= F25_ROUNDOFF ? <SquareMark at={[lg(q.h), lg(q.err.heun)]} series="lib-c1" size={9} /> : null}
            {q.err.rk4 >= F25_ROUNDOFF ? <DiamondMark at={[lg(q.h), lg(q.err.rk4)]} series="lib-c3" size={6} /> : null}
          </g>
        ))}
        {roundoff.map((q) => (
          <PlaneText key={q.n} at={[lg(q.h), -12]} anchor="middle" offset={[0, -6]} className="fill-ink-muted text-[12px]">round-off</PlaneText>
        ))}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c2">Euler (round markers), slope 1</LegendItem>
        <LegendItem series="lib-c1">Heun (square markers), slope 2</LegendItem>
        <LegendItem series="lib-c3">RK4 (diamond markers), slope 4</LegendItem>
        <MutedItem dashed>reference lines of slope 1, 2 and 4</MutedItem>
        <li className="text-ink-muted">Errors below 1e−14 would be round-off and are marked, not plotted; none occurs for n ≤ 160.</li>
      </LegendList>
    </Fig>
  )
}

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'f2-1':
      return <F21Fig />
    case 'i2-1':
      return <I21Fig />
    case 'f2-2':
      return <F22Fig />
    case 'f2-3':
      return <F23Fig />
    case 'f2-4':
      return <F24Fig />
    case 'i2-2':
      return <I22Fig />
    case 'f2-5':
      return <F25Fig />
    default:
      return null
  }
}
