import type { ReactNode } from 'react'
import { roleColour, type Role } from './shared'
import { tint } from './marks'

/**
 * HTML building blocks for UC64 chapters 10–12: figures that are tables, funnels or card layouts are built in HTML
 * (container-query grids), so their text stays at the page's own size (≥ 14 px) at every width.
 */

/** Horizontal bar whose width is `pct` percent of the row (min 2 %), with the label above and an optional value. */
export function HBarRow({ label, note, pct, role = 'c1', value }: { label: string; note?: string; pct: number; role?: Role; value?: ReactNode }) {
  const w = Math.max(2, Math.min(100, pct))
  return (
    <div className="min-w-0">
      <p className="text-sm leading-snug text-ink">
        <span className="font-semibold">{label}</span>
        {note ? <span className="text-ink-muted"> — {note}</span> : null}
      </p>
      <div className="mt-1 flex items-center gap-2">
        <div role="img" aria-label={`${label}: bar at ${Math.round(Math.max(0, Math.min(100, pct)))} percent of the full width`} className="h-6 rounded-sm border" style={{ width: `${w}%`, background: tint(role, 22), borderColor: roleColour(role) }} />
        {value ? <span className="shrink-0 font-mono text-sm text-ink">{value}</span> : null}
      </div>
    </div>
  )
}

/** Down arrow glyph between stacked stages (decorative). */
export function DownArrow({ children }: { children?: ReactNode }) {
  return (
    <p aria-hidden className="my-1 flex items-center gap-2 pl-2 text-sm text-ink-muted">
      <span>↓</span>
      {children ? <span className="text-xs">{children}</span> : null}
    </p>
  )
}

/** Bordered box in a series colour (HTML counterpart of DBox). */
export function Card({ role = 'c1', title, children, dashed, className }: { role?: Role; title?: ReactNode; children?: ReactNode; dashed?: boolean; className?: string }) {
  return (
    <div className={`min-w-0 rounded-sm border-2 px-3 py-2 text-sm leading-snug text-ink ${className ?? ''}`} style={{ borderColor: roleColour(role), background: tint(role, 10), borderStyle: dashed ? 'dashed' : 'solid' }}>
      {title ? <p className="font-semibold">{title}</p> : null}
      {children}
    </div>
  )
}

/** Small mono tag. */
export function Tag({ role = 'c3', children }: { role?: Role; children: ReactNode }) {
  return (
    <span className="inline-block rounded-sm border px-1.5 py-0.5 font-mono text-xs text-ink" style={{ borderColor: roleColour(role), background: tint(role, 14) }}>
      {children}
    </span>
  )
}

/** Stacked horizontal bar of labelled parts (widths are fractions that add up to 1). */
export function StackBar({ parts, label }: { parts: { frac: number; role: Role; text: string; hatch?: boolean }[]; label: string }) {
  return (
    <div role="img" aria-label={label} className="flex h-8 w-full overflow-hidden rounded-sm border border-line-strong">
      {parts
        .filter((p) => p.frac > 0)
        .map((p, i) => (
          <div key={i} className="flex min-w-0 items-center justify-center overflow-hidden whitespace-nowrap font-mono text-xs text-ink" style={{ width: `${p.frac * 100}%`, background: tint(p.role, 30), borderRight: '1px solid var(--color-paper)' }}>
            {p.frac > 0.12 ? p.text : ''}
          </div>
        ))}
    </div>
  )
}
