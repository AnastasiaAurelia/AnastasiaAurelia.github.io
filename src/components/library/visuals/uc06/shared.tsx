import { useId, useState, type ReactNode } from 'react'
import { Figure } from '@/components/long-form/chart-kit'
import type { Series } from '@/components/library/viz-kit'
import { HaloText } from '@/components/library/prob-kit'

export { LegendList, Lines, Panel, PanelGrid } from '@/components/library/visuals/uc04/shared'
export { SelectField } from '@/components/library/visuals/uc02/shared'
export { HaloText }

/** Figure wrapper for UC06 (idPrefix uc06-<id>); a formal model unless `evidence` says otherwise. */
export function Fig({ id, number, kind = 'Figure', title, note, evidence = ['FORMAL MODEL'], children }: { id: string; number: string; kind?: 'Figure' | 'Interactive'; title: string; note: ReactNode; evidence?: ('FORMAL MODEL' | 'SYNTHESIS')[]; children: ReactNode }) {
  return (
    <Figure idPrefix={`uc06-${id}`} number={number} kind={kind} title={title} evidence={evidence} note={note}>
      {children}
    </Figure>
  )
}

export type Col = Series | 'lib-ink' | 'muted'
export const colour = (c: Col): string => (c === 'muted' ? 'var(--color-ink-muted)' : `var(--${c})`)
export const INK = 'var(--color-ink)'
export const INK_MUTED = 'var(--color-ink-muted)'
export const PAPER = 'var(--color-paper)'
export const LINE = 'var(--color-line-strong)'
export const RED = 'var(--color-accent)'

/** Legend row with a colour swatch (a short line, or a filled box). */
export function Key({ c, box, dashed, children }: { c: Col; box?: boolean; dashed?: boolean; children: ReactNode }) {
  return (
    <li className="flex items-baseline gap-2">
      <span
        aria-hidden="true"
        className="inline-block shrink-0 align-middle"
        style={box ? { width: 14, height: 10, background: colour(c), opacity: 0.45, border: `1px solid ${colour(c)}` } : { width: 20, height: 0, borderTop: `3px ${dashed ? 'dashed' : 'solid'} ${colour(c)}` }}
      />
      <span>{children}</span>
    </li>
  )
}

/** Straight arrow in pixel space with a filled head at (x2, y2). */
export function PxArrow({ x1, y1, x2, y2, c = 'lib-c1', width = 1.6, dashed, head = 7 }: { x1: number; y1: number; x2: number; y2: number; c?: Col; width?: number; dashed?: boolean; head?: number }) {
  const dx = x2 - x1
  const dy = y2 - y1
  const n = Math.hypot(dx, dy) || 1
  const ux = dx / n
  const uy = dy / n
  const bx = x2 - head * ux
  const by = y2 - head * uy
  const pts = `${x2},${y2} ${bx - 0.45 * head * uy},${by + 0.45 * head * ux} ${bx + 0.45 * head * uy},${by - 0.45 * head * ux}`
  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} style={{ stroke: colour(c) }} strokeWidth={width} strokeDasharray={dashed ? '5 4' : undefined} />
      <polygon points={pts} style={{ fill: colour(c) }} />
    </g>
  )
}

/** Quadratic arc from (x1, y) to (x2, y) bulging upward by `lift` px, with an arrowhead at the end. */
export function Hop({ x1, x2, y, lift, c = 'lib-c1', width = 1.6, label, labelSize = 12 }: { x1: number; x2: number; y: number; lift: number; c?: Col; width?: number; label?: ReactNode; labelSize?: number }) {
  const cx = (x1 + x2) / 2
  const cy = y - 2 * lift
  const tx = x2 - cx
  const ty = y - cy
  const tn = Math.hypot(tx, ty) || 1
  const ux = tx / tn
  const uy = ty / tn
  const S = 7
  const head = `${x2},${y} ${x2 - S * ux + 0.45 * S * uy},${y - S * uy - 0.45 * S * ux} ${x2 - S * ux - 0.45 * S * uy},${y - S * uy + 0.45 * S * ux}`
  return (
    <g>
      <path d={`M${x1},${y} Q${cx},${cy} ${x2},${y}`} fill="none" style={{ stroke: colour(c) }} strokeWidth={width} />
      <polygon points={head} style={{ fill: colour(c) }} />
      {label ? (
        <HaloText x={cx} y={y - lift - 4} anchor="middle" series={c === 'muted' ? undefined : (c as Series)} size={labelSize}>
          {label}
        </HaloText>
      ) : null}
    </g>
  )
}

/** Horizontal number-line axis: baseline plus ticks at `ticks` (labels for those listed in `labelled`). */
export function HAxis({ sx, y, from, to, ticks, labelled, fmtLabel = (v) => String(v).replace('-', '−'), tickLen = 5 }: { sx: (v: number) => number; y: number; from: number; to: number; ticks: number[]; labelled: number[]; fmtLabel?: (v: number) => string; tickLen?: number }) {
  return (
    <g>
      <line x1={sx(from)} y1={y} x2={sx(to)} y2={y} style={{ stroke: INK_MUTED }} strokeWidth={1.5} />
      {ticks.map((t) => (
        <line key={t} x1={sx(t)} y1={y - tickLen} x2={sx(t)} y2={y + tickLen} style={{ stroke: INK_MUTED }} strokeWidth={1} />
      ))}
      {labelled.map((t) => (
        <text key={`l${t}`} x={sx(t)} y={y + tickLen + 14} textAnchor="middle" className="fill-ink-muted text-[12px]">
          {fmtLabel(t)}
        </text>
      ))}
    </g>
  )
}

/** A text-typed number field (commit on blur / Enter, Escape reverts) that hands the raw text to the maths, so bad input gets the spec's wording instead of being clamped. */
export function NumberField({ label, value, onChange }: { label: string; value: string; onChange: (raw: string) => void }) {
  const id = useId()
  const [draft, setDraft] = useState<string | null>(null)
  const commit = (raw: string) => {
    onChange(raw.trim())
    setDraft(null)
  }
  return (
    <div className="grid min-w-0 content-start gap-2">
      <label htmlFor={id} className="text-sm leading-snug text-ink [overflow-wrap:anywhere]">
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        aria-label={label}
        value={draft ?? value}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={(e) => commit(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit((e.target as HTMLInputElement).value)
          if (e.key === 'Escape') setDraft(null)
        }}
        className="w-full min-w-0 rounded-sm border border-line-strong bg-paper px-2 py-1.5 font-mono text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      />
    </div>
  )
}

/** Parse the text of a whole-number field: NaN for anything that is not a plain number (empty, letters, decimals handled by the maths). */
export const parseNum = (raw: string): number => (raw.trim() === '' ? Number.NaN : Number(raw.replace(/[,\s]/g, '').replace('−', '-')))

/** Small bordered chip used for per-row status text; never relies on colour alone (text carries the meaning). */
export function Chip({ children, tone = 'plain' }: { children: ReactNode; tone?: 'plain' | 'warn' | 'c1' | 'c2' | 'c3' }) {
  const border = tone === 'warn' ? RED : tone === 'plain' ? LINE : `var(--lib-${tone})`
  return (
    <span className="inline-block rounded-sm px-1.5 py-0.5 text-xs leading-snug text-ink" style={{ border: `1px solid ${border}` }}>
      {children}
    </span>
  )
}

/**
 * A grid of cells (rows × cols) with a thick outline on the diagonal and one extra "result" row under the grid joined by
 * flip arrows from each diagonal cell to the result cell in the same column (Cantor's diagonal in HTML, container-aware).
 */
export function DiagGrid({
  rows,
  cols,
  renderCell,
  rowLabel,
  rowSuffix,
  rowPrefix,
  colHeader,
  resultLabel,
  resultCell,
  resultSuffix,
  arrowLabel,
  cell = 40,
  diagColour = 'lib-c1',
  resultTint,
  resultCols = cols,
  labelW = 48,
  prefixW = 20,
  ariaLabel,
}: {
  /** Pixel widths of the row-label and prefix columns (smaller for the 8-digit grid in a 320 px viewport). */
  labelW?: number
  prefixW?: number
  /** Number of bordered result cells (the rest show `resultCell` as plain text, e.g. "…"). */
  resultCols?: number
  /** Tint the result row (the cells where every row disagrees with it). */
  resultTint?: boolean
  rows: number
  cols: number
  renderCell: (r: number, c: number, diag: boolean) => ReactNode
  rowLabel: (r: number) => ReactNode
  rowSuffix?: (r: number) => ReactNode
  rowPrefix?: ReactNode
  colHeader: (c: number) => ReactNode
  resultLabel: ReactNode
  resultCell: (c: number) => ReactNode
  resultSuffix?: ReactNode
  arrowLabel?: string
  cell?: number
  diagColour?: Col
  ariaLabel: string
}) {
  const diagCols = Math.min(rows, cols)
  return (
    <div role="group" aria-label={ariaLabel} className="@container min-w-0">
      <div className="flex min-w-0 flex-col gap-1">
        <div className="flex items-center gap-1">
          <span style={{ width: labelW }} className="shrink-0" />
          {rowPrefix ? <span style={{ width: prefixW }} className="shrink-0" /> : null}
          {Array.from({ length: cols }, (_, c) => (
            <span key={c} className="text-center font-mono text-xs text-ink-muted" style={{ width: cell }}>
              {colHeader(c)}
            </span>
          ))}
        </div>
        {Array.from({ length: rows }, (_, r) => (
          <div key={r} className="flex flex-wrap items-center gap-x-1 gap-y-1">
            <span style={{ width: labelW }} className="shrink-0 font-mono text-sm text-ink">{rowLabel(r)}</span>
            {rowPrefix ? <span style={{ width: prefixW }} className="shrink-0 font-mono text-sm text-ink-muted">{rowPrefix}</span> : null}
            {Array.from({ length: cols }, (_, c) => (
              <span
                key={c}
                className="flex items-center justify-center font-mono text-base text-ink"
                style={{ width: cell, height: cell - 6, border: r === c ? `3px solid ${colour(diagColour)}` : `1px solid ${LINE}`, borderRadius: 2 }}
              >
                {renderCell(r, c, r === c)}
              </span>
            ))}
            {rowSuffix ? <span className="ml-1 min-w-0 text-sm text-ink">{rowSuffix(r)}</span> : null}
          </div>
        ))}
        <div className="flex items-center gap-1" aria-hidden="true">
          <span style={{ width: labelW }} className="shrink-0" />
          {rowPrefix ? <span style={{ width: prefixW }} className="shrink-0" /> : null}
          {Array.from({ length: cols }, (_, c) => (
            <span key={c} className="flex flex-col items-center text-center text-xs leading-tight text-ink-muted" style={{ width: cell }}>
              {c < diagCols ? (
                <>
                  <span style={{ color: colour(diagColour) }}>↓</span>
                  {arrowLabel ? <span>{arrowLabel}</span> : null}
                </>
              ) : null}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-1 gap-y-1">
          <span style={{ width: labelW }} className="shrink-0 font-mono text-sm font-semibold text-ink">{resultLabel}</span>
          {rowPrefix ? <span style={{ width: prefixW }} className="shrink-0 font-mono text-sm text-ink-muted">{rowPrefix}</span> : null}
          {Array.from({ length: cols }, (_, c) => c >= resultCols ? (
            <span key={c} className="flex items-center justify-center font-mono text-base text-ink-muted" style={{ width: cell, height: cell - 6 }}>
              {resultCell(c)}
            </span>
          ) : (
            <span key={c} className="flex items-center justify-center font-mono text-base font-semibold" style={{ width: cell, height: cell - 6, border: `2px solid var(--lib-c2)`, borderRadius: 2, color: INK, background: resultTint ? 'color-mix(in srgb, var(--lib-c3) 28%, transparent)' : undefined }}>
              {resultCell(c)}
            </span>
          ))}
          {resultSuffix ? <span className="ml-1 min-w-0 text-sm text-ink">{resultSuffix}</span> : null}
        </div>
      </div>
    </div>
  )
}
