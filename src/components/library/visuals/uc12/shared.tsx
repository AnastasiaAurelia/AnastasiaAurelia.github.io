import type { ReactNode } from 'react'
import { Figure, Toggle } from '@/components/long-form/chart-kit'
import { Poly, type Series, type Vec2 } from '@/components/library/viz-kit'
import { HaloText, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'

/** Shared drawing helpers re-used from UC11 (cross-course import): panels, live lines, markers, signed numbers. */
export { Badge, Lines, MarkerSwatch, Panel, PanelGrid, PlaneMarker, money, signed } from '../uc11/shared'
export { ChartMarker } from '../uc11/bars'
export { Area, ClipBox, HRule, Inactive, Trace, VRule } from '../uc11/chart'
export { HatchDef, SBar } from '../uc11/draw'
export { LineKey } from '../uc11/labels'

/** Figure wrapper for UC12 (`idPrefix` uc12-…); `evidence` defaults to FORMAL MODEL. */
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
  evidence?: 'FORMAL MODEL' | 'SYNTHESIS' | ('FORMAL MODEL' | 'SYNTHESIS')[]
  children: ReactNode
}) {
  return (
    <Figure idPrefix={`uc12-${id}`} number={number} kind={kind} title={title} evidence={Array.isArray(evidence) ? evidence : [evidence]} note={note}>
      {children}
    </Figure>
  )
}

/** Two-state switch (button group) for "show …" options. */
export function OnOff({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="text-sm text-ink">{label}</span>
      <Toggle
        label={label}
        value={value ? 'on' : 'off'}
        onChange={(v) => onChange(v === 'on')}
        options={[
          { value: 'on', label: 'On' },
          { value: 'off', label: 'Off' },
        ]}
      />
    </div>
  )
}

/** Filled region (no outline) from data-space vertices inside a viz-kit <Plane>. */
export function Region({ pts, series = 'lib-c4', opacity = 0.2 }: { pts: Vec2[]; series?: Series | 'lib-ink'; opacity?: number }) {
  if (pts.length < 3) return null
  return <Poly pts={pts} series={series} opacity={opacity} width={0} />
}

/* ───────────── <ChartPlot> (pixel-scale) helpers ───────────── */

/**
 * Keeps a <ChartPlot> whose data units must be drawn 1:1 (equal axis scales) from being stretched on wide screens:
 * the chart is centred in a box no wider than `maxWidth` px. Pair it with `equalHeight`.
 */
export function EqualWrap({ maxWidth, children }: { maxWidth: number; children: ReactNode }) {
  return (
    <div className="mx-auto w-full min-w-0" style={{ maxWidth }}>
      {children}
    </div>
  )
}

/** Height function for a <ChartPlot> (no axis titles: pad 46 + 14 horizontally, 12 + 28 vertically) with equal axis scales. */
export const equalHeight =
  (spanX: number, spanY: number, padX = 60, padY = 40) =>
  (w: number): number =>
    Math.round(((w - padX) * spanY) / spanX + padY)

/** Maximum width (px) of an equal-scale <ChartPlot> whose plot area is `maxPlotHeight` px tall. */
export const equalMaxWidth = (spanX: number, spanY: number, maxPlotHeight: number, padX = 60): number => Math.round((maxPlotHeight * spanX) / spanY + padX)

/** Text label at data position (x, y) plus a pixel offset, with a paper halo. */
export function Lbl({ c, at, dx = 0, dy = 0, anchor = 'start', series, size = 12, bold, children }: { c: ChartCtx; at: [number, number]; dx?: number; dy?: number; anchor?: 'start' | 'middle' | 'end'; series?: ChartColour; size?: number; bold?: boolean; children: ReactNode }) {
  return (
    <HaloText x={c.sx(at[0]) + dx} y={c.sy(at[1]) + dy} anchor={anchor} series={series} size={size} bold={bold}>
      {children}
    </HaloText>
  )
}

const stroke = (s: ChartColour): string => (s === 'muted' ? 'var(--color-ink-muted)' : `var(--${s})`)

/** Straight segment between two data points (pixel-scale chart). */
export function Seg({ c, a, b, series = 'muted', width = 1.25, dashed, dotted }: { c: ChartCtx; a: [number, number]; b: [number, number]; series?: ChartColour; width?: number; dashed?: boolean; dotted?: boolean }) {
  return <line x1={c.sx(a[0])} y1={c.sy(a[1])} x2={c.sx(b[0])} y2={c.sy(b[1])} style={{ stroke: stroke(series) }} strokeWidth={width} strokeDasharray={dotted ? '2 4' : dashed ? '6 5' : undefined} strokeLinecap={dotted ? 'round' : undefined} />
}

/** Arrow from one data point to another (pixel-scale chart) with a filled head at `to`. */
export function Arr({ c, from, to, series = 'muted', width = 1.75, dashed }: { c: ChartCtx; from: [number, number]; to: [number, number]; series?: ChartColour; width?: number; dashed?: boolean }) {
  const x1 = c.sx(from[0])
  const y1 = c.sy(from[1])
  const x2 = c.sx(to[0])
  const y2 = c.sy(to[1])
  const len = Math.hypot(x2 - x1, y2 - y1)
  if (len < 2) return null
  const ux = (x2 - x1) / len
  const uy = (y2 - y1) / len
  const h = Math.min(9, len * 0.5)
  const bx = x2 - ux * h
  const by = y2 - uy * h
  const col = stroke(series)
  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} style={{ stroke: col }} strokeWidth={width} strokeDasharray={dashed ? '6 5' : undefined} />
      <polygon points={`${x2},${y2} ${bx - uy * h * 0.42},${by + ux * h * 0.42} ${bx + uy * h * 0.42},${by - ux * h * 0.42}`} style={{ fill: col }} />
    </g>
  )
}

/** Filled axis-aligned rectangle between data corners (pixel-scale chart). */
export function RectArea({ c, x0, y0, x1, y1, series = 'lib-c4', opacity = 0.2 }: { c: ChartCtx; x0: number; y0: number; x1: number; y1: number; series?: ChartColour; opacity?: number }) {
  return <rect x={Math.min(c.sx(x0), c.sx(x1))} y={Math.min(c.sy(y0), c.sy(y1))} width={Math.abs(c.sx(x1) - c.sx(x0))} height={Math.abs(c.sy(y1) - c.sy(y0))} style={{ fill: stroke(series), fillOpacity: opacity }} />
}
