import { useId, useState, type ReactNode } from 'react'
import { Figure } from '@/components/long-form/chart-kit'
import { PlaneText, Segment, usePlane, type Series } from '@/components/library/viz-kit'

type Evidence = 'FORMAL MODEL' | 'SYNTHESIS'

/** Figure wrapper for UC02 (idPrefix uc02-<id>); formal model unless stated. */
export function Fig({ id, number, kind = 'Figure', title, note, evidence = 'FORMAL MODEL', children }: { id: string; number: string; kind?: 'Figure' | 'Interactive'; title: string; note: ReactNode; evidence?: Evidence; children: ReactNode }) {
  return (
    <Figure idPrefix={`uc02-${id}`} number={number} kind={kind} title={title} evidence={[evidence]} note={note}>
      {children}
    </Figure>
  )
}

/** Panels side by side once the figure itself is wide enough (container query), stacked otherwise. */
export function PanelGrid({ cols = 2, children }: { cols?: 2 | 3 | 4; children: ReactNode }) {
  const cls =
    cols === 4
      ? 'grid grid-cols-1 gap-8 @min-[34rem]:grid-cols-2 @min-[34rem]:gap-6'
      : cols === 3
        ? 'grid grid-cols-1 gap-8 @min-[56rem]:grid-cols-3 @min-[56rem]:gap-4'
        : 'grid grid-cols-1 gap-8 @min-[40rem]:grid-cols-2 @min-[40rem]:gap-6'
  return (
    <div className="@container">
      <div className={cls}>{children}</div>
    </div>
  )
}

export function Panel({ title, children, footer }: { title: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="label-mono mb-2 text-ink-muted">{title}</p>
      {children}
      {footer ? <div className="mt-2 text-sm leading-relaxed text-ink-muted">{footer}</div> : null}
    </div>
  )
}

/** Live readout block: several lines announced politely together. */
export function Lines({ children, mono }: { children: ReactNode; mono?: boolean }) {
  return (
    <div aria-live="polite" className={`mt-4 space-y-1 text-sm leading-relaxed text-ink ${mono ? 'font-mono' : ''}`}>
      {children}
    </div>
  )
}

export function LegendList({ children }: { children: ReactNode }) {
  return <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">{children}</ul>
}

/** Worded status line (edge cases): visible, polite live region, accent colour. */
export function Status({ children }: { children: ReactNode }) {
  return (
    <p role="status" aria-live="polite" className="mt-3 text-sm leading-relaxed text-accent">
      {children}
    </p>
  )
}

/**
 * A fixed-coordinate SVG drawing that scales with its container up to `maxWidth` px. Drawings are authored so
 * that their text is ≥ 11 px at the smallest container (≈ 280 px) — keep fonts in viewBox units accordingly.
 */
export function ScaledSvg({ w, h, label, maxWidth = 360, children }: { w: number; h: number; label: string; maxWidth?: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="lib-viz mx-auto block h-auto w-full select-none" style={{ maxWidth }}>
      {children}
    </svg>
  )
}

/** Unique-id helper for SVG defs (clip paths, patterns). */
export function useSvgId(): string {
  return useId().replace(/:/g, '')
}

/** A filled dot in a series colour inside a <Plane> (data coordinates). */
export function SeriesDot({ at, series = 'lib-c1', r = 4, ring }: { at: [number, number]; series?: Series | 'lib-ink' | 'muted'; r?: number; ring?: boolean }) {
  const { sx, sy } = usePlane()
  const colour = series === 'muted' ? 'var(--color-ink-muted)' : `var(--${series})`
  return <circle cx={sx(at[0])} cy={sy(at[1])} r={r} style={ring ? { fill: 'var(--color-paper)', stroke: colour } : { fill: colour }} strokeWidth={ring ? 2 : 0} />
}

/** Axis-aligned rectangle in data coordinates (filled and/or outlined) inside a <Plane>. */
export function PlaneRect({ x, y, series = 'lib-c1', fillOpacity = 0.3, strokeWidth = 1.5, dash, noFill }: { x: [number, number]; y: [number, number]; series?: Series | 'lib-ink' | 'muted'; fillOpacity?: number; strokeWidth?: number; dash?: string; noFill?: boolean }) {
  const { sx, sy } = usePlane()
  const colour = series === 'muted' ? 'var(--color-ink-muted)' : `var(--${series})`
  return <rect x={sx(x[0])} y={sy(y[1])} width={sx(x[1]) - sx(x[0])} height={sy(y[0]) - sy(y[1])} style={{ fill: noFill ? 'none' : colour, fillOpacity, stroke: colour }} strokeWidth={strokeWidth} strokeDasharray={dash} />
}

/**
 * Frame, faint grid and labelled ticks of the unit square [0, 1]² inside a bare <Plane> whose domain extends
 * slightly below 0 (room for tick labels) — ticks may carry fraction labels such as "1/3".
 */
export function UnitFrame({ ticks, xName, yName }: { ticks: [number, string][]; xName: string; yName: string }) {
  return (
    <g>
      {ticks.map(([v]) => (
        <g key={v}>
          <Segment a={[v, 0]} b={[v, 1]} className="stroke-line" width={1} />
          <Segment a={[0, v]} b={[1, v]} className="stroke-line" width={1} />
        </g>
      ))}
      <Segment a={[0, 0]} b={[1, 0]} className="stroke-ink-muted" width={1.25} />
      <Segment a={[0, 1]} b={[1, 1]} className="stroke-ink-muted" width={1.25} />
      <Segment a={[0, 0]} b={[0, 1]} className="stroke-ink-muted" width={1.25} />
      <Segment a={[1, 0]} b={[1, 1]} className="stroke-ink-muted" width={1.25} />
      {ticks.map(([v, l]) => (
        <g key={`t${v}`}>
          <PlaneText at={[v, 0]} anchor="middle" offset={[0, 16]} className="fill-ink-muted text-[11px]">{l}</PlaneText>
          <PlaneText at={[0, v]} anchor="end" offset={[-6, 4]} className="fill-ink-muted text-[11px]">{l}</PlaneText>
        </g>
      ))}
      <PlaneText at={[0.5, 0]} anchor="middle" offset={[0, 32]} className="fill-ink-muted text-[11px] italic">{xName}</PlaneText>
      <PlaneText at={[0, 1]} anchor="start" offset={[-34, -4]} className="fill-ink-muted text-[11px] italic">{yName}</PlaneText>
    </g>
  )
}

/** Native dropdown with a visible label. */
export function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  const id = useId()
  return (
    <div className="grid min-w-0 content-start gap-2">
      <label htmlFor={id} className="text-sm leading-snug text-ink">
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className="min-w-0 rounded-sm border border-line-strong bg-paper px-2 py-1.5 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  )
}

/**
 * A plain integer field (no slider) that rejects bad input with a worded message instead of clamping:
 * commit on blur / Enter, Escape reverts.
 */
export function IntegerField({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  const id = useId()
  const [draft, setDraft] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const commit = (raw: string) => {
    const t = raw.replace(/[,\s]/g, '')
    const v = Number(t)
    if (t === '' || !Number.isInteger(v) || v < min || v > max) setError(`${label} must be a whole number from ${min} to ${max}`)
    else {
      setError(null)
      onChange(v)
    }
    setDraft(null)
  }
  return (
    <div className="grid min-w-0 content-start gap-2">
      <label htmlFor={id} className="text-sm leading-snug text-ink">
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        value={draft ?? String(value)}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={(e) => commit(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit((e.target as HTMLInputElement).value)
          if (e.key === 'Escape') {
            setDraft(null)
            setError(null)
          }
        }}
        aria-invalid={error ? true : undefined}
        className="w-32 rounded-sm border border-line-strong bg-paper px-2 py-1.5 font-mono text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      />
      <p role="status" aria-live="polite" className={`text-xs text-accent ${error ? '' : 'sr-only'}`}>
        {error ?? ''}
      </p>
    </div>
  )
}

/** Superscript "c" (complement) for SVG text: Aᶜ without relying on a Unicode glyph. */
export function Comp({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <tspan dy={-4} fontSize={11}>
        c
      </tspan>
      <tspan dy={4}>{'\u200b'}</tspan>
    </>
  )
}
