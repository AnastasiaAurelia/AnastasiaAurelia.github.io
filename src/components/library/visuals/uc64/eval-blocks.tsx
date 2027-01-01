import type { ReactNode } from 'react'
import { roleColour, type Role } from './shared'
import { HATCH_BG, tint } from './marks'

/**
 * HTML building blocks for UC64 chapters 13–15: flow diagrams that turn from a row (container ≥ 44rem) into a column,
 * and horizontal stacked bars with a shared reference line. All text is page-sized (≥ 14 px, never SVG text).
 */

/** Connector between two cards: "→" in wide containers and "↓" in narrow ones, with a short label underneath. */
export function Link({ label, role = 'ink', thick }: { label?: ReactNode; role?: Role; thick?: boolean }) {
  const colour = roleColour(role)
  return (
    <div className="flex min-w-0 flex-col items-center justify-center px-1 py-1 text-center">
      <span aria-hidden className={`leading-none ${thick ? 'text-3xl font-black' : 'text-2xl'}`} style={{ color: colour }}>
        <span className="@min-[44rem]:hidden">↓</span>
        <span className="hidden @min-[44rem]:inline">→</span>
      </span>
      {label ? <span className="mt-1 text-xs leading-tight text-ink-muted">{label}</span> : null}
    </div>
  )
}

/** Small circled marker (numbers, STRIDE letters, scissors). */
export function Badge({ role = 'c3', children, label }: { role?: Role; children: ReactNode; label?: string }) {
  return (
    <span aria-label={label} className="inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full border px-1 font-mono text-xs font-semibold text-ink" style={{ borderColor: roleColour(role), background: tint(role, 20) }}>
      {children}
    </span>
  )
}

export interface BarSeg {
  n: number
  role: Role
  hatch?: boolean
  /** Short label shown inside the segment when it is wide enough. */
  text?: string
}
export interface BarRow {
  label: string
  segs: BarSeg[]
  /** Text at the right end of the bar (a percentage or a score). */
  end?: string
}

/**
 * Horizontal stacked bars of equal length `total`, one per row, with an optional dashed reference line at fraction
 * `marker.at` of the length drawn across all of them.
 */
export function ShareBars({ rows, total, marker, ticks, ariaLabel }: { rows: BarRow[]; total: number; marker?: { at: number; label: string }; /** Axis labels as fractions of the length (0 to 1), drawn under the bars. */ ticks?: number[]; ariaLabel: string }) {
  return (
    <div role="img" aria-label={ariaLabel} className="min-w-0">
      {rows.map((r) => (
        <div key={r.label} className="mb-3 min-w-0">
          <p className="text-sm leading-snug text-ink">{r.label}</p>
          <div className="mt-1 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <div className="relative">
              <div className="flex h-9 w-full overflow-hidden rounded-sm border border-line-strong">
                {r.segs
                  .filter((s) => s.n > 0)
                  .map((s, i) => (
                    <div
                      key={i}
                      className="flex min-w-0 items-center justify-center overflow-hidden whitespace-nowrap font-mono text-xs text-ink"
                      style={{ width: `${(s.n / total) * 100}%`, background: s.hatch ? `${HATCH_BG}, ${tint(s.role, 12)}` : tint(s.role, 34), borderRight: '1px solid var(--color-paper)' }}
                    >
                      {s.text && s.n / total > 0.12 ? s.text : ''}
                    </div>
                  ))}
              </div>
              {marker ? <div aria-hidden className="absolute -top-2 -bottom-2 border-l-2 border-dashed" style={{ left: `${marker.at * 100}%`, borderColor: 'var(--color-ink)' }} /> : null}
            </div>
            <span className="w-24 whitespace-pre-line font-mono text-sm font-semibold text-ink">{r.end ?? ''}</span>
          </div>
        </div>
      ))}
      {ticks ? (
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3" aria-hidden>
          <p className="relative mb-1 h-5 font-mono text-xs text-ink-muted">
            {ticks.map((t) => (
              <span key={t} className="absolute" style={{ left: `${t * 100}%`, transform: t === 0 ? undefined : t === 1 ? 'translateX(-100%)' : 'translateX(-50%)' }}>
                {t}
              </span>
            ))}
          </p>
          <span className="w-24" />
        </div>
      ) : null}
      {marker ? (
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
          <p className="relative h-5 text-xs text-ink-muted" aria-hidden>
            <span className="absolute whitespace-nowrap" style={{ left: `${marker.at * 100}%`, transform: marker.at > 0.5 ? 'translateX(-100%)' : undefined }}>
              ┆ {marker.label}
            </span>
          </p>
          <span className="w-24" />
        </div>
      ) : null}
    </div>
  )
}

/** Colour legend for stacked bars (swatches; hatched swatch for ties). */
export function BarKey({ items }: { items: { role: Role; text: string; hatch?: boolean }[] }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
      {items.map((it) => (
        <li key={it.text} className="inline-flex items-center gap-1.5">
          <span aria-hidden className="inline-block h-3 w-4 shrink-0 rounded-sm border border-line-strong" style={{ background: it.hatch ? `${HATCH_BG}, ${tint(it.role, 12)}` : tint(it.role, 34) }} />
          {it.text}
        </li>
      ))}
    </ul>
  )
}
