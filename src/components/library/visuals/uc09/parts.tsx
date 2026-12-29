import { useState, type ReactNode } from 'react'
import { seriesColour, type ChartColour, type ChartCtx } from './shared'

/**
 * Small drawing/layout helpers shared by UC09 chapters 4–6 (the chapter files stay free of copy-pasted variants).
 */

/** Five-point star marker at data (x, y) in <ChartPlot> pixel space. */
export function Star({ c, x, y, series = 'lib-c4', r = 8 }: { c: ChartCtx; x: number; y: number; series?: ChartColour; r?: number }) {
  const cx = c.sx(x)
  const cy = c.sy(y)
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const rr = i % 2 === 0 ? r : r * 0.45
    return `${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`
  }).join(' ')
  return <polygon points={pts} style={{ fill: seriesColour(series), stroke: 'var(--color-paper)' }} strokeWidth={1.25} strokeLinejoin="round" />
}

/** Filled square marker at data (x, y). */
export function Square({ c, x, y, series = 'lib-c1', r = 5 }: { c: ChartCtx; x: number; y: number; series?: ChartColour; r?: number }) {
  return <rect x={c.sx(x) - r} y={c.sy(y) - r} width={2 * r} height={2 * r} style={{ fill: seriesColour(series), stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
}

/**
 * Height function for a <ChartPlot> (with both axis titles) whose x and y axes have equal unit length in pixels,
 * so squares look square and the 45-degree line is at 45 degrees.
 */
export const equalHeight = (xSpan: number, ySpan: number) => (w: number) => Math.round(((w - 62 - 14) * ySpan) / xSpan + 12 + 48)

/** Runs of consecutive curve points sharing the same `inside` flag; neighbouring runs share their joint point. */
export function runsOf<T>(pts: T[], inside: (p: T) => boolean): { inside: boolean; pts: T[] }[] {
  const out: { inside: boolean; pts: T[] }[] = []
  pts.forEach((p, i) => {
    const flag = inside(p)
    const last = out[out.length - 1]
    if (!last || last.inside !== flag) {
      out.push({ inside: flag, pts: last && i > 0 ? [pts[i - 1], p] : [p] })
    } else last.pts.push(p)
  })
  return out
}

/**
 * Wraps a SliderField-like control: when a typed value outside [min, max] is committed (the field itself clamps to the
 * nearest allowed value) a worded message is shown instead of clamping silently.
 */
export function ClampNotice({ min, max, message = 'Value out of range; using nearest allowed value', children }: { min: number; max: number; message?: string; children: ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null)
  const judge = (t: HTMLInputElement) => {
    if (t.type !== 'text') return
    const v = Number(t.value.replace(/[,$\s]/g, '').replace('−', '-'))
    setMsg(t.value.trim() !== '' && Number.isFinite(v) && (v < min - 1e-9 || v > max + 1e-9) ? message : null)
  }
  return (
    <div
      onBlurCapture={(e) => judge(e.target as HTMLInputElement)}
      onKeyDownCapture={(e) => {
        if (e.key === 'Enter') judge(e.target as HTMLInputElement)
      }}
      onChangeCapture={(e) => {
        if ((e.target as HTMLInputElement).type === 'range') setMsg(null)
      }}
    >
      {children}
      <p role="status" aria-live="polite" className={`mt-1 text-xs text-accent ${msg ? '' : 'sr-only'}`}>
        {msg ?? ''}
      </p>
    </div>
  )
}

/** A thin band under a slider marking the part of [min, max] covered by the data (e.g. "observed range"). */
export function RangeBand({ min, max, lo, hi, text }: { min: number; max: number; lo: number; hi: number; text: string }) {
  const pct = (v: number) => `${(Math.min(max, Math.max(min, v)) - min) / (max - min) * 100}%`
  return (
    <div className="mt-1">
      <div className="relative h-1.5 rounded-full bg-line" aria-hidden="true">
        <div className="absolute top-0 h-1.5 rounded-full" style={{ left: pct(lo), width: `calc(${pct(hi)} - ${pct(lo)})`, background: 'var(--lib-c1)', opacity: 0.55 }} />
      </div>
      <p className="mt-1 text-xs leading-snug text-ink-faint">{text}</p>
    </div>
  )
}

/** Grid for small multiples: 1 / 2 / 3 columns by the container's own width. */
export function SmallMultiples({ children }: { children: ReactNode }) {
  return (
    <div className="@container">
      <div className="grid grid-cols-1 gap-6 @min-[22rem]:grid-cols-2 @min-[40rem]:grid-cols-3">{children}</div>
    </div>
  )
}

/** Plain table wrapper that scrolls inside itself on narrow containers instead of overflowing the page. */
export function TableBox({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="max-w-full overflow-x-auto" role="region" aria-label={label} tabIndex={0}>
      {children}
    </div>
  )
}
