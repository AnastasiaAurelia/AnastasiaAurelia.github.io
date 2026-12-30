import { useEffect, useId, useState, type PointerEvent, type ReactNode } from 'react'
import { Figure } from '@/components/long-form/chart-kit'
import { seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import type { HistBar } from './math-ch02'

/** Drawing helpers shared with UC11–UC18 (cross-course imports): panels, rules, labels, legends, number formatting. */
export { Panel, PanelGrid, Lines } from '../uc11/shared'
export { Area, ClipBox, HRule, Trace, VRule, sample } from '../uc11/chart'
export { Arr, EqualWrap, Lbl, OnOff, RectArea, Seg, equalHeight, equalMaxWidth } from '../uc12/shared'
export { DArr, InsetTable, YBracket } from '../uc17/shared'
export { SBar, VArrow } from '../uc11/draw'
export { Key, Reading, narrow, thin, ticks } from '../uc17/shared'
export { num, snum } from '../uc13/shared'
export { SelectField } from '../uc02/shared'
export { ACCENT, Check } from '../uc18/shared'

type Evidence = 'FORMAL MODEL' | 'SYNTHESIS'

/** Figure wrapper for UC19 (`idPrefix` uc19-…); `evidence` defaults to FORMAL MODEL. */
export function Fig({ id, number, kind = 'Figure', title, note, evidence = 'FORMAL MODEL', children }: { id: string; number: string; kind?: 'Figure' | 'Interactive'; title: string; note: ReactNode; evidence?: Evidence | Evidence[]; children: ReactNode }) {
  return (
    <Figure idPrefix={`uc19-${id}`} number={number} kind={kind} title={title} evidence={Array.isArray(evidence) ? evidence : [evidence]} note={note}>
      {children}
    </Figure>
  )
}

/**
 * Histogram bars (density scale) on a <ChartPlot>: one rectangle per bin from x0 to x1 with height `d`.
 * `gap` = pixels trimmed from each side so neighbouring bars stay distinguishable at small widths.
 */
export function HistBars({ c, bars, series = 'lib-c1', opacity = 0.7, gap = 0.5 }: { c: ChartCtx; bars: HistBar[]; series?: ChartColour; opacity?: number; gap?: number }) {
  return (
    <g style={{ fill: seriesColour(series), fillOpacity: opacity }}>
      {bars.map((b, i) => {
        const l = c.sx(b.x0) + gap
        const r = c.sx(b.x1) - gap
        const top = Math.max(c.box.t, c.sy(b.d))
        return b.d > 0 ? <rect key={i} x={l} y={top} width={Math.max(0.5, r - l)} height={Math.max(0, c.box.b - top)} /> : null
      })}
    </g>
  )
}

/** Filled (or hollow) circle at a data point; `r` in pixels. */
export function Dot({ c, at, r = 4, series = 'lib-c1', hollow, stroke = 2 }: { c: ChartCtx; at: [number, number]; r?: number; series?: ChartColour; hollow?: boolean; stroke?: number }) {
  return <circle cx={c.sx(at[0])} cy={c.sy(at[1])} r={r} style={hollow ? { fill: 'var(--color-paper)', stroke: seriesColour(series) } : { fill: seriesColour(series), stroke: 'var(--color-paper)' }} strokeWidth={hollow ? stroke : 1} />
}

/** Short formatting of small probabilities / variances without trailing zeros dropped (fixed decimals). */
export const fixed = (v: number, digits: number): string => (Number.isFinite(v) ? v.toFixed(digits).replace('-', '−') : '—')

/**
 * Slider + editable number field whose slider step (coarse) differs from the field's precision (fine): the slider moves in
 * `sliderStep`, the field accepts any value with up to `decimals` decimals. Typed values outside [min, max] (or not numbers)
 * are rejected with "Enter a value between … and …"; the previous value stays.
 */
export function FineSliderField({ label, value, min, max, sliderStep, decimals, onChange }: { label: string; value: number; min: number; max: number; sliderStep: number; decimals: number; onChange: (v: number) => void }) {
  const id = useId()
  const [draft, setDraft] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const shown = String(Number(value.toFixed(decimals)))
  const commit = (raw: string) => {
    const t = raw.replace(/[,\s]/g, '').replace('−', '-')
    const v = Number(t)
    if (t === '' || !Number.isFinite(v) || v < min - 1e-9 || v > max + 1e-9) setError(`Enter a value between ${min} and ${max}`)
    else {
      setError(null)
      onChange(Number(v.toFixed(decimals)))
    }
    setDraft(null)
  }
  return (
    <div className="min-w-0">
      <div className="slider-field @container grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-2">
        <label htmlFor={`${id}-range`} className="text-sm leading-snug text-ink [overflow-wrap:anywhere]">
          {label}
        </label>
        <div className="grid grid-cols-1 items-center gap-x-4 gap-y-2 @min-[17rem]:grid-cols-[minmax(0,1fr)_auto]">
          <input
            id={`${id}-range`}
            type="range"
            min={min}
            max={max}
            step={sliderStep}
            value={value}
            onChange={(e) => {
              setError(null)
              onChange(Number(Number(e.target.value).toFixed(decimals)))
            }}
            aria-valuetext={shown}
            className="calc-range"
          />
          <span className="calc-field justify-self-start @min-[17rem]:justify-self-auto">
            <input
              type="text"
              inputMode="decimal"
              aria-label={label}
              value={draft ?? shown}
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
              style={{ minWidth: '8ch', width: '8ch' }}
              className="calc-field-input"
            />
          </span>
        </div>
      </div>
      {/* status line sits outside .slider-field so its visually-hidden (absolute) state never counts as a stray field element */}
      <p role="status" aria-live="polite" className={`mt-1 text-xs text-accent ${error ? '' : 'sr-only'}`}>
        {error ?? ''}
      </p>
    </div>
  )
}

/**
 * Plain number field (no slider) keeping its own text. `error` is shown next to the field (and the field is flagged invalid);
 * the parent decides validity from the text, so the last valid result can stay on screen.
 */
export function TextNumberField({
  label,
  text,
  onText,
  error,
  onCommit,
}: {
  label: string
  text: string
  onText: (t: string) => void
  error: string | null
  /** Optional: called with the typed text on Enter or blur, so the parent can revert invalid / reject out-of-range text. */
  onCommit?: (t: string) => void
}) {
  const id = useId()
  return (
    <div className="grid min-w-0 content-start gap-2">
      <label htmlFor={id} className="text-sm leading-snug text-ink">
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        value={text}
        onChange={(e) => onText(e.target.value)}
        onBlur={onCommit ? (e) => onCommit(e.target.value) : undefined}
        onKeyDown={onCommit ? (e) => (e.key === 'Enter' ? onCommit(e.currentTarget.value) : undefined) : undefined}
        aria-invalid={error ? true : undefined}
        className="w-full max-w-40 rounded-sm border border-line-strong bg-paper px-2 py-1.5 font-mono text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      />
      <p role="status" aria-live="polite" className={`text-xs text-accent ${error ? '' : 'sr-only'}`}>
        {error ?? ''}
      </p>
    </div>
  )
}

/**
 * Horizontal bar chart built from HTML (so labels wrap and stay ≥ 14 px at any width): one row per item with the label above
 * a bar whose length is `value / max` of the container, and the value text at the bar's end. `value` must be finite and ≥ 0.
 */
export function HBars({
  label,
  max,
  items,
}: {
  label: string
  max: number
  items: {
    label: string
    value: number
    text: string
    series: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'
    hatched?: boolean
  }[]
}) {
  return (
    <div role="img" aria-label={label} className="grid gap-3">
      {items.map((it) => {
        const pct = max > 0 && Number.isFinite(it.value) ? Math.min(100, Math.max(0.5, (it.value / max) * 100)) : 0
        return (
          <div key={it.label} className="min-w-0">
            <p className="text-sm leading-snug text-ink [overflow-wrap:anywhere]">{it.label}</p>
            <div className="mt-1 flex items-center gap-2">
              <div className="min-w-0 flex-1">
                <div
                  className="h-4 rounded-[2px]"
                  style={{
                    width: `${pct}%`,
                    background: it.hatched ? `repeating-linear-gradient(45deg, var(--${it.series}) 0 3px, var(--color-paper) 3px 6px)` : `var(--${it.series})`,
                    outline: it.hatched ? `1px solid var(--${it.series})` : undefined,
                  }}
                />
              </div>
              <span className="shrink-0 font-mono text-sm text-ink">{it.text}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/** Histogram bars from COUNTS (not densities): `counts` over `bins` equal bins on [lo, hi]; the bar height is the count. */
export function countBars(counts: number[], lo: number, hi: number): HistBar[] {
  const w = (hi - lo) / counts.length
  return counts.map((d, i) => ({ x0: lo + i * w, x1: lo + (i + 1) * w, d }))
}

/** Diamond marker at a data point (pixel half-diagonal `r`), filled in `series` (or hollow) with an ink outline. */
export function Diamond({ c, at, series = 'lib-c4', r = 8, hollow }: { c: ChartCtx; at: [number, number]; series?: ChartColour; r?: number; hollow?: boolean }) {
  const x = c.sx(at[0])
  const y = c.sy(at[1])
  return (
    <polygon
      points={`${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}`}
      style={{
        fill: hollow ? 'var(--color-paper)' : seriesColour(series),
        stroke: hollow ? seriesColour(series) : 'var(--color-ink)',
      }}
      strokeWidth={hollow ? 2 : 1.5}
    />
  )
}

/**
 * Re-simulation on release: returns `held`, which follows `live` immediately except while a range slider inside the element
 * carrying `handlers` is being dragged (pointer down on a slider … pointer up anywhere). Keyboard and typed changes apply at once.
 */
export function useReleaseHold<T>(live: T): {
  held: T
  settled: boolean
  handlers: { onPointerDown: (e: PointerEvent<HTMLElement>) => void }
} {
  const [dragging, setDragging] = useState(false)
  const [held, setHeld] = useState<T>(live)
  if (!dragging && held !== live) setHeld(live)
  useEffect(() => {
    if (!dragging) return
    const stop = () => setDragging(false)
    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)
    return () => {
      window.removeEventListener('pointerup', stop)
      window.removeEventListener('pointercancel', stop)
    }
  }, [dragging])
  return {
    held,
    settled: held === live,
    handlers: {
      onPointerDown: (e) => {
        const t = e.target as HTMLInputElement
        if (t.tagName === 'INPUT' && t.type === 'range') setDragging(true)
      },
    },
  }
}
