import type { ReactNode } from 'react'
import { DText, roleColour, type Role } from './shared'

/** Helpers shared by the UC64 chapter 7–9 figures: numbered marks, tints, action buttons, status lines. */

/** Pale tint of a series colour over the paper (CSS only; no hard-coded colours). */
export const tint = (role: Role, pct = 14): string => `color-mix(in srgb, ${roleColour(role)} ${pct}%, var(--color-paper))`

/** Diagonal hatching used for "empty" or "idle" HTML cells. */
export const HATCH_BG = 'repeating-linear-gradient(135deg, transparent 0 5px, color-mix(in srgb, var(--color-ink-muted) 40%, transparent) 5px 6px)'

/** Circled number placed on an arrow in an SVG; the matching text sits in an HTML list under the drawing. */
export function NumMark({ x, y, n, role = 'ink' }: { x: number; y: number; n: number | string; role?: Role }) {
  return (
    <g>
      <circle cx={x} cy={y} r={10} style={{ fill: 'var(--color-paper)', stroke: roleColour(role) }} strokeWidth={1.6} />
      <DText x={x} y={y} lines={[String(n)]} bold halo={false} size={12} />
    </g>
  )
}

/** Numbered list that explains the marks of a drawing. */
export function MarkList({ items }: { items: ReactNode[] }) {
  return (
    <ol className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
      {items.map((t, i) => (
        <li key={i} className="flex gap-2">
          <span aria-hidden className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line-strong text-xs text-ink">
            {i + 1}
          </span>
          <span className="min-w-0">{t}</span>
        </li>
      ))}
    </ol>
  )
}

/** Button in the style of ResetButton, with a disabled state. */
export function ActionButton({ onClick, disabled, children, pressed }: { onClick: () => void; disabled?: boolean; children: ReactNode; pressed?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={pressed}
      className="label-mono rounded-sm border border-line-strong px-3 py-1.5 text-ink-muted transition-colors hover:text-ink disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:text-ink-muted"
    >
      {children}
    </button>
  )
}

/** Boxed status message (announced politely). */
export function StatusLine({ children, tone = 'info' }: { children: ReactNode; tone?: 'info' | 'warn' }) {
  return (
    <p role="status" className="mt-3 rounded-sm border px-3 py-2 text-sm leading-snug text-ink" style={{ borderColor: tone === 'warn' ? 'var(--lib-c4)' : 'var(--color-line-strong, currentColor)' }}>
      {children}
    </p>
  )
}

/** Small series swatch + text, wrapping (HTML legends). */
export function Swatch({ role, children }: { role: Role; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span aria-hidden className="inline-block h-3 w-3 shrink-0 rounded-sm" style={{ background: roleColour(role) }} />
      <span>{children}</span>
    </span>
  )
}
