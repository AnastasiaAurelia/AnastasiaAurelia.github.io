import type { ReactNode } from 'react'
import { Figure } from '@/components/long-form/chart-kit'
import { fmt, usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'

export { LabelPick, LegendList, Lines, OnOff, Panel, PanelGrid, PlayButton, SeriesDot, ToolRow, usePlayer, WideOnly } from '@/components/library/visuals/uc04/shared'
export { ClampField, LogField } from './fields'
export { SelectField } from '@/components/library/visuals/uc02/shared'

/** Figure wrapper for UC05 (idPrefix uc05-<id>); a formal model unless `evidence` says otherwise (e.g. a SYNTHESIS schematic). */
export function Fig({ id, number, kind = 'Figure', title, note, evidence = ['FORMAL MODEL'], children }: { id: string; number: string; kind?: 'Figure' | 'Interactive'; title: string; note: ReactNode; evidence?: ('FORMAL MODEL' | 'SYNTHESIS')[]; children: ReactNode }) {
  return (
    <Figure idPrefix={`uc05-${id}`} number={number} kind={kind} title={title} evidence={evidence} note={note}>
      {children}
    </Figure>
  )
}

/** Evenly spaced axis ticks from `from` to `to` (inclusive) every `step`, labelled with `digits` decimals (or by `label`). */
export function ticks(from: number, to: number, step: number, digits = 0, label?: (v: number) => string | undefined): { v: number; label: string }[] {
  const out: { v: number; label: string }[] = []
  const n = Math.round((to - from) / step)
  for (let i = 0; i <= n; i++) {
    const v = Number((from + i * step).toFixed(10))
    out.push({ v, label: label?.(v) ?? fmt(v, digits) })
  }
  return out
}

/** Tick labels for multiples of π/2 as "0", "π/2", "π", "3π/2", "2π", … (negatives with a true minus). */
export function piLabel(v: number): string {
  const k = Math.round((v * 2) / Math.PI)
  if (Math.abs(v - (k * Math.PI) / 2) > 1e-9) return fmt(v, 2)
  if (k === 0) return '0'
  const s = k < 0 ? '−' : ''
  const a = Math.abs(k)
  if (a % 2 === 0) return `${s}${a / 2 === 1 ? '' : a / 2}π`
  return `${s}${a === 1 ? '' : a}π/2`
}

/** Diamond marker (peaks of a curve) at a plane position, in a series colour. */
export function Diamond({ at, series = 'lib-c3', r = 6.5 }: { at: Vec2; series?: Series | 'lib-ink'; r?: number }) {
  const { sx, sy } = usePlane()
  const x = sx(at[0])
  const y = sy(at[1])
  return <polygon points={`${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}`} style={{ fill: `var(--${series})`, stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
}

export interface BarItem {
  x: number
  /** Bar height in plane units (from y = base). */
  h: number
  series?: Series | 'lib-ink'
  /** Greyed (ink-muted) instead of a series colour. */
  muted?: boolean
  /** Outline only (no fill). */
  hollow?: boolean
  opacity?: number
}

/** Vertical bars centred at x with the given width (plane units) inside a <Plane>; bars rest on y = base. */
export function Bars({ items, width = 0.6, base = 0 }: { items: BarItem[]; width?: number; base?: number }) {
  const { sx, sy } = usePlane()
  return (
    <g>
      {items.map((b, i) => {
        const x0 = sx(b.x - width / 2)
        const x1 = sx(b.x + width / 2)
        const y0 = sy(base)
        const y1 = sy(base + b.h)
        const colour = b.muted ? 'var(--color-ink-muted)' : `var(--${b.series ?? 'lib-c1'})`
        return (
          <rect
            key={`${b.x}-${i}`}
            x={x0}
            y={Math.min(y0, y1)}
            width={Math.max(1, x1 - x0)}
            height={Math.max(b.h === 0 ? 0 : 1, Math.abs(y0 - y1))}
            style={{ fill: b.hollow ? 'none' : colour, fillOpacity: b.hollow ? undefined : (b.opacity ?? 0.85), stroke: colour, opacity: b.hollow ? b.opacity : undefined }}
            strokeWidth={b.hollow ? 1.75 : 1}
          />
        )
      })}
    </g>
  )
}

/** Open circle (left limit of a jump) in a series colour. */
export { Ring as OpenDot } from '@/components/library/viz-kit'

/** Legend row whose swatch is a series colour at a given opacity (the tints of a family of curves). */
export function TintItem({ series, opacity = 1, dashed, children }: { series: Series | 'lib-ink'; opacity?: number; dashed?: boolean; children: ReactNode }) {
  return (
    <li className="flex items-baseline gap-2">
      <span
        aria-hidden="true"
        className="inline-block h-0 w-5 align-middle"
        style={{ borderTop: `3px ${dashed ? 'dashed' : 'solid'} var(--${series})`, opacity }}
      />
      <span>{children}</span>
    </li>
  )
}

/** Legend row with a neutral (ink-muted) line swatch. */
export function MutedItem({ dashed, children }: { dashed?: boolean; children: ReactNode }) {
  return (
    <li className="flex items-baseline gap-2">
      <span aria-hidden="true" className="inline-block h-0 w-5 align-middle" style={{ borderTop: `3px ${dashed ? 'dashed' : 'solid'} var(--color-ink-muted)` }} />
      <span>{children}</span>
    </li>
  )
}

/**
 * Pole marker (×) at a plane position, in ink (black) or a series colour, with an optional label and a small
 * multiplicity number beside a repeated pole (`mult` > 1).
 */
export function PoleX({ at, series = 'lib-ink', size = 6, width = 2.25, label, labelOffset = [9, -9], mult }: { at: Vec2; series?: Series | 'lib-ink'; size?: number; width?: number; label?: ReactNode; labelOffset?: Vec2; mult?: number }) {
  const { sx, sy } = usePlane()
  const x = sx(at[0])
  const y = sy(at[1])
  return (
    <g>
      <path d={`M${x - size},${y - size}L${x + size},${y + size}M${x - size},${y + size}L${x + size},${y - size}`} style={{ stroke: `var(--${series})` }} strokeWidth={width} fill="none" strokeLinecap="round" />
      {mult && mult > 1 ? (
        <text x={x + size + 3} y={y - size} className="fill-ink text-[12px] font-semibold" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
          {mult}
        </text>
      ) : null}
      {label ? (
        <text x={x + labelOffset[0]} y={y + labelOffset[1]} className="fill-ink text-[12px]" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
          {label}
        </text>
      ) : null}
    </g>
  )
}
