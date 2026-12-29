import type { ReactNode } from 'react'
import { Figure } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, Plane, StrictSliderField, fmtTrim, usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'
import { TickGrid, type Tick } from '@/components/library/plot-kit'
import { logTicks } from './math-shared'

export { LegendList, Lines, Panel, PanelGrid } from '../uc01/shared'
export { CLine, CrossMark, NumField, SDot } from '../uc07/shared'
export { ticks } from '../uc05/shared'
export { SelectField } from '../uc02/shared'

/** Figure wrapper for UC08 (idPrefix uc08-<id>): a formal model unless `evidence` says otherwise. */
export function Fig({
  id,
  number,
  kind = 'Figure',
  title,
  note,
  evidence = ['FORMAL MODEL'],
  children,
}: {
  id: string
  number: string
  kind?: 'Figure' | 'Interactive'
  title: string
  note: ReactNode
  evidence?: ('FORMAL MODEL' | 'SYNTHESIS')[]
  children: ReactNode
}) {
  return (
    <Figure idPrefix={`uc08-${id}`} number={number} kind={kind} title={title} evidence={evidence} note={note}>
      {children}
    </Figure>
  )
}

/**
 * A plane with a logarithmic vertical axis (and optionally a logarithmic horizontal one). The caller plots
 * log10 of the quantity: `yExp` is the [low, high] exponent range, ticks are drawn at integer exponents and labelled
 * 10ᵉ. Anything drawn inside uses plot coordinates (x or log10 x, log10 y).
 */
export function LogPlot({
  x,
  yExp,
  xTicks,
  xLogTicks,
  yStep = 1,
  xLabel,
  yLabel,
  label,
  aspect = 0.62,
  maxHeight = 420,
  children,
}: {
  x: [number, number]
  yExp: [number, number]
  /** Ticks of a linear horizontal axis. */
  xTicks?: Tick[]
  /** Set for a logarithmic horizontal axis (x is then [low, high] exponents). */
  xLogTicks?: boolean
  yStep?: number
  xLabel?: string
  yLabel?: string
  label: string
  aspect?: number
  maxHeight?: number
  children?: ReactNode
}) {
  const xt = xLogTicks ? logTicks(x[0], x[1]) : xTicks ?? []
  return (
    <Plane x={x} y={yExp} equal={false} bare aspect={aspect} maxHeight={maxHeight} label={label}>
      <TickGrid xTicks={xt} yTicks={logTicks(yExp[0], yExp[1], yStep)} xLabel={xLabel} yLabel={yLabel} />
      {children}
    </Plane>
  )
}

/** Five-pointed star marker in a series colour (the optimum). */
export function StarMark({ at, series = 'lib-c4', r = 8 }: { at: Vec2; series?: Series; r?: number }) {
  const { sx, sy } = usePlane()
  const cx = sx(at[0])
  const cy = sy(at[1])
  const pts = Array.from({ length: 10 }, (_, i) => {
    const rad = i % 2 === 0 ? r : r * 0.42
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    return `${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`
  }).join(' ')
  return <polygon points={pts} style={{ fill: `var(--${series})`, stroke: 'var(--color-paper)' }} strokeWidth={1.25} strokeLinejoin="round" />
}

/** Filled diamond marker (projection results), pixel radius r. */
export function DiamondMark({ at, series = 'lib-c3', r = 7 }: { at: Vec2; series?: Series; r?: number }) {
  const { sx, sy } = usePlane()
  const x = sx(at[0])
  const y = sy(at[1])
  return <polygon points={`${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}`} style={{ fill: `var(--${series})`, stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
}

/** Small filled square marker, pixel half-size s. */
export function SquareMark({ at, series = 'lib-c4', s = 5 }: { at: Vec2; series?: Series; s?: number }) {
  const { sx, sy } = usePlane()
  return <rect x={sx(at[0]) - s} y={sy(at[1]) - s} width={2 * s} height={2 * s} style={{ fill: `var(--${series})`, stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
}

/** Open polyline given as separate segments (used for contours), in a series colour or muted ink. */
export function Segments({ segs, series, muted, width = 1.25, dashed, opacity }: { segs: [Vec2, Vec2][]; series?: Series; muted?: boolean; width?: number; dashed?: boolean; opacity?: number }) {
  const { sx, sy } = usePlane()
  if (!segs.length) return null
  const d = segs.map(([a, b]) => `M${sx(a[0]).toFixed(2)},${sy(a[1]).toFixed(2)}L${sx(b[0]).toFixed(2)},${sy(b[1]).toFixed(2)}`).join('')
  return <path d={d} className="fill-none" style={{ stroke: muted || !series ? 'var(--color-ink-muted)' : `var(--${series})`, opacity }} strokeWidth={width} strokeDasharray={dashed ? '6 5' : undefined} />
}

/** Dotted/dashed neutral line from a to b (kinks, guides). */
export function Guide({ a, b, dashed = false, width = 1.25 }: { a: Vec2; b: Vec2; dashed?: boolean; width?: number }) {
  const { sx, sy } = usePlane()
  return <line x1={sx(a[0])} y1={sy(a[1])} x2={sx(b[0])} y2={sy(b[1])} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={width} strokeDasharray={dashed ? '6 5' : '2 4'} strokeLinecap="round" />
}

/** Wrapping segmented toggle (buttons with aria-pressed): several long options never overflow a narrow figure. */
export function SegToggle({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <ButtonRow label={label}>
      <span className="label-mono text-ink-muted">{label}</span>
      {options.map((o) => (
        <ActionButton key={o.value} pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </ActionButton>
      ))}
    </ButtonRow>
  )
}

/** Two number fields (with sliders) for a point; typed values outside the range are rejected with a worded message. */
export function PointFields({
  name,
  value,
  onChange,
  x,
  y,
  step = 0.01,
  labels = ['first coordinate', 'second coordinate'],
}: {
  name: string
  value: Vec2
  onChange: (p: Vec2) => void
  x: [number, number]
  y: [number, number]
  step?: number
  labels?: [string, string]
}) {
  return (
    <>
      <StrictSliderField name={`${name} ${labels[0]}`} label={`${name} ${labels[0]}`} value={value[0]} min={x[0]} max={x[1]} step={step} onChange={(v) => onChange([v, value[1]])} format={(v) => fmtTrim(v, 2)} />
      <StrictSliderField name={`${name} ${labels[1]}`} label={`${name} ${labels[1]}`} value={value[1]} min={y[0]} max={y[1]} step={step} onChange={(v) => onChange([value[0], v])} format={(v) => fmtTrim(v, 2)} />
    </>
  )
}
