import { useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { Figure } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { HatchDef } from '../uc11/draw'
import { WidthBox } from '@/components/library/viz-kit'
import { wrapWords } from '../uc13/draw'
import { ClipBox, Trace } from '../uc11/chart'
import { num, snum } from '../uc13/shared'

/** Drawing helpers shared with UC11–UC17 (cross-course imports): panels, rules, markers, labels, areas, legends. */
export { Panel, PanelGrid, Lines, Badge } from '../uc11/shared'
export { Area, ClipBox, HRule, Trace, VRule, sample } from '../uc11/chart'
export { ChartMarker } from '../uc11/bars'
export { Arr, Lbl, RectArea, Seg } from '../uc12/shared'
export { Key, Reading, narrow, thin, ticks } from '../uc17/shared'
export { num, snum } from '../uc13/shared'

type Evidence = 'FORMAL MODEL' | 'SYNTHESIS'

/** Figure wrapper for UC18 (`idPrefix` uc18-…); `evidence` defaults to FORMAL MODEL. */
export function Fig({
  id,
  number,
  kind = 'Figure',
  title,
  note,
  evidence = 'FORMAL MODEL',
  children,
}: {
  id: string
  number: string
  kind?: 'Figure' | 'Interactive'
  title: string
  note: ReactNode
  evidence?: Evidence | Evidence[]
  children: ReactNode
}) {
  return (
    <Figure idPrefix={`uc18-${id}`} number={number} kind={kind} title={title} evidence={Array.isArray(evidence) ? evidence : [evidence]} note={note}>
      {children}
    </Figure>
  )
}

/** Identity "scale" so pixel-space SVG (diagram) code can reuse the data-space helpers <Arr>, <Seg>, <Lbl>. */
export const PIXELS: ChartCtx = { sx: (v) => v, sy: (v) => v, box: { l: 0, r: 0, t: 0, b: 0 }, width: 0, height: 0 }

/** Text in a CSS colour that is the design accent (warnings, fire sales, failure) — no hard-coded hex. */
export const ACCENT = 'var(--color-accent)'

/** One-line status with a leading ✓ / ✗ (assumption checks, run-proof badges). */
export function Check({ ok, children }: { ok: boolean; children: ReactNode }) {
  return (
    <li className="flex gap-2" style={ok ? undefined : { color: ACCENT }}>
      <span aria-hidden="true">{ok ? '✓' : '✗'}</span>
      <span className="sr-only">{ok ? 'holds: ' : 'fails: '}</span>
      <span>{children}</span>
    </li>
  )
}

/* ───────────── balance-sheet columns ───────────── */

export interface BSeg {
  value: number
  series: ChartColour
  /** Value label (default: the value, trimmed). */
  text?: string
  /** Bold outline (the highlighted capital slice). */
  outline?: boolean
  /** Diagonal hatching (a liquidation value). */
  hatch?: boolean
  /** Where the label of a block too thin for it goes (default: above the stack when it is the top block). */
  thin?: 'above' | 'left' | 'right'
}
export interface BCol {
  title: string
  left: BSeg[]
  right: BSeg[]
  /** Extra bold lines under the title (e.g. leverage). */
  foot?: string[]
  /** Plain lines under the foot. */
  notes?: string[]
}

/** Width of one stack (in column slots) and the offset of its centre from the column centre. */
const HALF = 0.38
export const OFF = 0.21

const trim = (v: number): string => String(Number(v.toFixed(3))).replace('-', '−')

/**
 * Balance-sheet style columns on a <ChartPlot>: each column is a pair of stacks — one on the left half, one on the right
 * half — drawn to a common vertical scale. Columns wrap into rows by measured width (container-aware, never viewport),
 * so labels stay ≥ 11 px. Value labels sit inside blocks tall enough for text, else beside/above (see BSeg.thin).
 * `overlay` receives the row's ChartCtx and `at(g)` = local x of global column g (null when g is in another row).
 */
export function BalanceColumns({
  cols,
  y,
  yTicks,
  yLabel,
  label,
  leftTag = 'A',
  rightTag = 'L',
  xExtra = [0, 0],
  rowHeight = 300,
  maxPerRow,
  overlay,
}: {
  cols: BCol[]
  y: [number, number]
  yTicks: number[]
  yLabel: string
  label: string
  /** Letters printed under the two stacks (assets / liabilities, or "have" / "owe"). */
  leftTag?: string
  rightTag?: string
  /** Extra space (in column slots) to the left and right of the columns for side labels. */
  xExtra?: [number, number]
  rowHeight?: number
  maxPerRow?: number
  overlay?: (c: ChartCtx, at: (g: number) => number | null) => ReactNode
}) {
  return (
    <WidthBox>
      {(width) => {
        const n = cols.length
        const cap = maxPerRow ?? n
        const per = Math.max(1, Math.min(cap, width >= 560 ? n : width >= 380 ? Math.min(3, n) : Math.min(2, n)))
        const rows: number[][] = []
        for (let i = 0; i < n; i += per) rows.push(cols.slice(i, i + per).map((_, k) => i + k))
        return (
          <div className="space-y-2">
            {rows.map((idx, r) => (
              <BalanceRow key={r} all={cols} idx={idx} per={per} y={y} yTicks={yTicks} yLabel={yLabel} label={r === 0 ? label : `${label} (continued)`} leftTag={leftTag} rightTag={rightTag} xExtra={xExtra} height={rowHeight} overlay={overlay} />
            ))}
          </div>
        )
      }}
    </WidthBox>
  )
}

function BalanceRow({
  all,
  idx,
  per,
  y,
  yTicks,
  yLabel,
  label,
  leftTag,
  rightTag,
  xExtra,
  height,
  overlay,
}: {
  all: BCol[]
  idx: number[]
  per: number
  y: [number, number]
  yTicks: number[]
  yLabel: string
  label: string
  leftTag: string
  rightTag: string
  xExtra: [number, number]
  height: number
  overlay?: (c: ChartCtx, at: (g: number) => number | null) => ReactNode
}) {
  const hatchId = `uc18hatch${useId().replace(/:/g, '')}`
  const first = idx[0]
  return (
    <ChartPlot
      x={[-0.5 - xExtra[0], per - 0.5 + xExtra[1]]}
      y={y}
      xTicks={[]}
      yTicks={yTicks}
      yLabel={yLabel}
      label={label}
      padBottom={0}
      height={(w) => {
        const slot = (w - 76) / (per + xExtra[0] + xExtra[1])
        const chars = Math.max(4, Math.floor((slot - 4) / 6.2))
        const lines = Math.max(...idx.map((g) => wrapWords(all[g].title, chars).length + (all[g].foot ?? []).flatMap((l) => wrapWords(l, chars)).length + (all[g].notes ?? []).flatMap((l) => wrapWords(l, chars)).length))
        return height + 28 + 14 * lines
      }}
    >
      {(c) => {
        const slot = Math.abs(c.sx(1) - c.sx(0))
        const chars = Math.max(4, Math.floor((slot - 4) / 6.2))
        const at = (g: number) => (g >= first && g < first + idx.length ? g - first : null)
        const stack = (segs: BSeg[], cx: number) => {
          let base = 0
          return segs.map((s, k) => {
            const from = base
            base += s.value
            if (!(s.value > 0)) return null
            const l = c.sx(cx - HALF / 2)
            const rgt = c.sx(cx + HALF / 2)
            const top = c.sy(base)
            const h = c.sy(from) - top
            const col = seriesColour(s.series)
            const txt = s.text ?? trim(s.value)
            const isTop = k === segs.length - 1 || segs.slice(k + 1).every((q) => !(q.value > 0))
            const inside = h >= 13
            const side = s.thin ?? (isTop ? 'above' : 'right')
            const mid = top + h / 2
            return (
              <g key={k}>
                <rect x={l} y={top} width={Math.max(1, rgt - l)} height={Math.max(0, h)} style={{ fill: s.hatch ? `url(#${hatchId})` : col, fillOpacity: s.hatch ? 1 : s.outline ? 0.55 : 0.85, stroke: s.outline ? 'var(--color-ink)' : col }} strokeWidth={s.outline ? 2.5 : 1.25} />
                {inside ? (
                  <text x={(l + rgt) / 2} y={mid + 4} textAnchor="middle" fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                    {txt}
                  </text>
                ) : side === 'above' ? (
                  <HaloText x={(l + rgt) / 2} y={top - 5} anchor="middle" size={11} bold>
                    {txt}
                  </HaloText>
                ) : (
                  <g>
                    <line x1={side === 'right' ? rgt : l} x2={side === 'right' ? rgt + 4 : l - 4} y1={mid} y2={mid} className="stroke-ink-muted" strokeWidth={1} />
                    <HaloText x={side === 'right' ? rgt + 6 : l - 6} y={mid + 4} anchor={side === 'right' ? 'start' : 'end'} size={11} bold>
                      {txt}
                    </HaloText>
                  </g>
                )}
              </g>
            )
          })
        }
        return (
          <g>
            <HatchDef id={hatchId} series="lib-c2" />
            {idx.map((g, i) => (
              <g key={g}>
                {stack(all[g].left, i - OFF)}
                {stack(all[g].right, i + OFF)}
                <text x={c.sx(i - OFF)} y={c.box.b + 13} textAnchor="middle" className="fill-ink-muted text-[11px]">
                  {leftTag}
                </text>
                <text x={c.sx(i + OFF)} y={c.box.b + 13} textAnchor="middle" className="fill-ink-muted text-[11px]">
                  {rightTag}
                </text>
              </g>
            ))}
            <CatLabelsBlock c={c} cols={idx.map((g) => all[g])} chars={chars} />
            {overlay?.(c, at)}
          </g>
        )
      }}
    </ChartPlot>
  )
}

/** Column titles (muted), bold foot lines and plain notes, wrapped to the slot width, under the axis. */
function CatLabelsBlock({ c, cols, chars }: { c: ChartCtx; cols: BCol[]; chars: number }) {
  return (
    <g className="text-[11px]">
      {cols.map((col, i) => {
        const x = c.sx(i)
        let line = 0
        const out: ReactNode[] = []
        const push = (texts: string[], bold: boolean) => texts.flatMap((t) => wrapWords(t, chars)).forEach((ln) => out.push(<tspan key={out.length} x={x} dy={line++ === 0 ? 0 : 13} fontWeight={bold ? 700 : 400} style={{ fill: bold ? 'var(--color-ink)' : undefined }}>{ln}</tspan>))
        push([col.title], false)
        push(col.foot ?? [], true)
        push(col.notes ?? [], false)
        return (
          <text key={i} x={x} y={c.box.b + 29} textAnchor="middle" className="fill-ink-muted">
            {out}
          </text>
        )
      })}
    </g>
  )
}

/** Dashed outline of a stack segment that no longer exists (the sold asset, the lost capital) at stack centre `x`. */
export function Ghost({ c, x, from, to, label }: { c: ChartCtx; x: number; from: number; to: number; label?: string }) {
  const l = c.sx(x - HALF / 2)
  const r = c.sx(x + HALF / 2)
  const top = c.sy(to)
  const h = c.sy(from) - top
  return (
    <g>
      <rect x={l} y={top} width={r - l} height={h} className="fill-none" style={{ stroke: ACCENT }} strokeWidth={1.75} strokeDasharray="5 3" />
      {label && h >= 13 ? (
        <text x={(l + r) / 2} y={top + h / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3} style={{ fill: ACCENT }}>
          {label}
        </text>
      ) : null}
    </g>
  )
}

/* ───────────── draggable marker on a horizontal axis ───────────── */

/**
 * A marker the reader drags along a horizontal axis of a <ChartPlot> (pointer) or moves with the keyboard
 * (← → one step, Shift = 10 steps, Home/End = domain ends). `y` is the pixel row of the handle.
 */
export function XDrag({
  c,
  domain,
  value,
  step,
  onChange,
  y,
  label,
  series = 'lib-c1',
  format,
}: {
  c: ChartCtx
  domain: [number, number]
  value: number
  step: number
  onChange: (v: number) => void
  y: number
  label: string
  series?: ChartColour
  format?: (v: number) => string
}) {
  const dragging = useRef(false)
  const [focus, setFocus] = useState(false)
  const snap = (v: number) => Number(Math.min(domain[1], Math.max(domain[0], Math.round(v / step) * step)).toFixed(6))
  const fromEvent = (e: PointerEvent<SVGElement>): number => {
    const svg = e.currentTarget.ownerSVGElement!
    const px = e.clientX - svg.getBoundingClientRect().left
    return snap(domain[0] + ((px - c.box.l) / (c.box.r - c.box.l)) * (domain[1] - domain[0]))
  }
  const onKey = (e: KeyboardEvent<SVGGElement>) => {
    const k = e.shiftKey ? 10 * step : step
    let next: number | null = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = value + k
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = value - k
    else if (e.key === 'Home') next = domain[0]
    else if (e.key === 'End') next = domain[1]
    if (next === null) return
    e.preventDefault()
    onChange(snap(next))
  }
  const x = c.sx(value)
  return (
    <g
      tabIndex={0}
      role="slider"
      aria-label={`${label}: drag, or use arrow keys`}
      aria-valuemin={domain[0]}
      aria-valuemax={domain[1]}
      aria-valuenow={value}
      aria-valuetext={format ? format(value) : String(value)}
      onKeyDown={onKey}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      className="cursor-grab outline-none active:cursor-grabbing"
      onPointerDown={(e) => {
        dragging.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
        onChange(fromEvent(e))
      }}
      onPointerMove={(e) => {
        if (dragging.current) onChange(fromEvent(e))
      }}
      onPointerUp={() => {
        dragging.current = false
      }}
    >
      <rect x={c.box.l} y={y - 18} width={c.box.r - c.box.l} height={36} className="fill-transparent" />
      <circle cx={x} cy={y} r={focus ? 10 : 8} style={{ fill: seriesColour(series), stroke: focus ? 'var(--color-focus)' : 'var(--color-paper)' }} strokeWidth={focus ? 3 : 2} />
    </g>
  )
}

export { wrapWords }

/* ───────── macro-model helpers (chapters 7–9) ───────── */

export { DArr } from '../uc17/shared'
export { EqualWrap, equalHeight, equalMaxWidth } from '../uc12/shared'
export { Inactive } from '../uc11/chart'

/** A straight line y = f(x) between two x values on a <ChartPlot>, clipped to the plot box (IS, LM, demand, WS lines). */
export function Ln({ c, f, x0, x1, series = 'lib-c1', width = 2.25, dashed, dotted, opacity }: { c: ChartCtx; f: (x: number) => number; x0: number; x1: number; series?: ChartColour; width?: number; dashed?: boolean; dotted?: boolean; opacity?: number }) {
  return (
    <ClipBox c={c}>
      <Trace
        pts={[
          [x0, f(x0)],
          [x1, f(x1)],
        ]}
        c={c}
        series={series}
        width={width}
        dashed={dashed}
        dotted={dotted}
        opacity={opacity}
      />
    </ClipBox>
  )
}

/** `num` without thousands separators (chapters 7–9 print values as the specs do: 1800.0, 140.625). */
export function pnum(v: number, digits = 2): string {
  return num(v, digits).replace(/,/g, '')
}
/** `snum` without thousands separators. */
export function psnum(v: number, digits = 2): string {
  return snum(v, digits).replace(/,/g, '')
}
