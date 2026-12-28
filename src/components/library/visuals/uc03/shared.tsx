import { useId, useState, type ReactNode } from 'react'
import { Figure } from '@/components/long-form/chart-kit'
import type { EvidenceLabel } from '@/content/articles/parse-article-markdown'
import { ActionButton, ButtonRow, usePlane } from '@/components/library/viz-kit'
import { HaloText, seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'

export { IntegerField, LegendList, Lines, Panel, PanelGrid, SelectField, Status } from '../uc02/shared'
export { Hint, Split } from '../uc02/parts-ch07-09'
export { HaloText, seriesColour }
export type { ChartColour, ChartCtx }

/** Figure wrapper for UC03 (idPrefix uc03-<id>); several evidence labels allowed. */
export function Fig({ id, number, kind = 'Figure', title, note, evidence = ['FORMAL MODEL'], children }: { id: string; number: string; kind?: 'Figure' | 'Interactive'; title: string; note: ReactNode; evidence?: EvidenceLabel[]; children: ReactNode }) {
  return (
    <Figure idPrefix={`uc03-${id}`} number={number} kind={kind} title={title} evidence={evidence} note={note}>
      {children}
    </Figure>
  )
}

/** Probability text: "< 0.0001" below 1e-4, otherwise 4 decimals; never NaN. */
export function fmtProb4(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (v < 0.0001) return v <= 0 ? '0.0000' : '< 0.0001'
  return v.toFixed(4)
}

/** Fixed decimals with a true minus sign, never "−0.0000", never NaN. */
export function fx(v: number, digits = 4): string {
  if (!Number.isFinite(v)) return '—'
  const t = v.toFixed(digits)
  const z = Number(t) === 0
  return (z ? t.replace('-', '') : t).replace('-', '−')
}

export interface BarSpec {
  /** Centre of the bar (data units). */
  x: number
  /** Height (data units). */
  h: number
  /** Width in data units (overrides the layer default). */
  w?: number
  title?: string
}

/**
 * Bars (or outlined bars) in <ChartPlot> pixel space. A bar of positive height is never thinner than `minW` px nor
 * shorter than `minH` px, so tiny but non-zero probabilities remain visible as a thin tick at zero.
 */
export function BarLayer({ c, bars, width, series, opacity = 0.85, outline, minW = 1, minH = 1.5 }: { c: ChartCtx; bars: BarSpec[]; width: number; series: ChartColour; opacity?: number; outline?: boolean; minW?: number; minH?: number }) {
  const colour = seriesColour(series)
  const base = c.sy(0)
  return (
    <g>
      {bars.map((b, i) => {
        if (!(b.h > 0)) return null
        const w = Math.max(minW, Math.abs(c.sx(b.x + (b.w ?? width) / 2) - c.sx(b.x - (b.w ?? width) / 2)))
        const top = Math.min(c.sy(b.h), base - minH)
        return (
          <rect key={i} x={c.sx(b.x) - w / 2} y={top} width={w} height={base - top} style={outline ? { fill: 'none', stroke: colour } : { fill: colour, fillOpacity: opacity }} strokeWidth={outline ? 1.25 : 0}>
            {b.title ? <title>{b.title}</title> : null}
          </rect>
        )
      })}
    </g>
  )
}

/** Vertical line at data x spanning the whole plot box. */
export function VLine({ c, x, series, dash, width = 1.5, muted = true }: { c: ChartCtx; x: number; series?: ChartColour; dash?: string; width?: number; muted?: boolean }) {
  const colour = series ? seriesColour(series) : muted ? 'var(--color-ink-muted)' : 'var(--color-ink)'
  return <line x1={c.sx(x)} x2={c.sx(x)} y1={c.box.t} y2={c.box.b} style={{ stroke: colour }} strokeWidth={width} strokeDasharray={dash} />
}

/** Open polyline through data points in <ChartPlot> pixel space. */
export function Curve({ c, pts, series, width = 2.25, dash, opacity }: { c: ChartCtx; pts: [number, number][]; series: ChartColour; width?: number; dash?: string; opacity?: number }) {
  if (pts.length < 2) return null
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${c.sx(x).toFixed(2)},${c.sy(y).toFixed(2)}`).join('')
  return <path d={d} className="fill-none" style={{ stroke: seriesColour(series), opacity }} strokeWidth={width} strokeDasharray={dash} strokeLinejoin="round" />
}

/** Closed filled polygon through data points in <ChartPlot> pixel space. */
export function Area({ c, pts, series, opacity = 0.25 }: { c: ChartCtx; pts: [number, number][]; series: ChartColour; opacity?: number }) {
  if (pts.length < 3) return null
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${c.sx(x).toFixed(2)},${c.sy(y).toFixed(2)}`).join('') + 'Z'
  return <path d={d} style={{ fill: seriesColour(series), fillOpacity: opacity }} strokeWidth={0} />
}

/** Filled axis-aligned rectangle in data units inside the plot box. */
export function BandRect({ c, x, y, series = 'muted', opacity = 0.15 }: { c: ChartCtx; x: [number, number]; y?: [number, number]; series?: ChartColour; opacity?: number }) {
  const y0 = y ? c.sy(y[1]) : c.box.t
  const y1 = y ? c.sy(y[0]) : c.box.b
  return <rect x={c.sx(x[0])} y={y0} width={Math.max(0, c.sx(x[1]) - c.sx(x[0]))} height={Math.max(0, y1 - y0)} style={{ fill: seriesColour(series), fillOpacity: opacity }} />
}

/** SVG clip path restricted to the plot box; use as `<g clipPath={`url(#${id})`}>`. */
export function BoxClip({ c, id }: { c: ChartCtx; id: string }) {
  return (
    <defs>
      <clipPath id={id}>
        <rect x={c.box.l} y={c.box.t} width={c.box.r - c.box.l} height={c.box.b - c.box.t} />
      </clipPath>
    </defs>
  )
}

export function useSvgId(): string {
  return useId().replace(/:/g, '')
}

/** `n` evenly spaced values of f over [a, b] as data points. */
export function sample(f: (x: number) => number, a: number, b: number, n = 200): [number, number][] {
  const out: [number, number][] = []
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n
    out.push([x, f(x)])
  }
  return out
}

/**
 * Integer slider on a logarithmic scale with a synced editable number field (used where the spec asks for a
 * logarithmic slider). The stored value is always an integer in [min, max]; bad typed input reverts.
 */
export function LogSliderField({ label, value, min, max, onChange, hint, rangeMessage }: { label: string; value: number; min: number; max: number; onChange: (v: number) => void; hint?: string; /** Worded message shown when a typed value is outside [min, max] (the value is then clamped). */ rangeMessage?: string }) {
  const id = useId()
  const [draft, setDraft] = useState<string | null>(null)
  const [outside, setOutside] = useState(false)
  const lo = Math.log(min)
  const hi = Math.log(max)
  const commit = (raw: string) => {
    const parsed = Number(raw.replace(/[,\s]/g, ''))
    if (raw.trim() !== '' && Number.isFinite(parsed)) {
      const r = Math.round(parsed)
      setOutside(r < min || r > max)
      onChange(Math.min(max, Math.max(min, r)))
    }
    setDraft(null)
  }
  const widest = String(max).length
  return (
    <div className="slider-field @container grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-2">
      <label htmlFor={`${id}-range`} className="text-sm leading-snug text-ink [overflow-wrap:anywhere]">
        {label}
      </label>
      <div className="grid grid-cols-1 items-center gap-x-4 gap-y-2 @min-[17rem]:grid-cols-[minmax(0,1fr)_auto]">
        <input
          id={`${id}-range`}
          type="range"
          min={0}
          max={1}
          step={0.001}
          value={(Math.log(value) - lo) / (hi - lo)}
          onChange={(e) => {
            setOutside(false)
            const pos = Number(e.target.value)
            const cur = (Math.log(value) - lo) / (hi - lo)
            let next = Math.round(Math.exp(lo + pos * (hi - lo)))
            // A key press moves the slider by 0.001, less than one integer at larger n: nudge by one so that every
            // press acts. The browser quantises the position to the 0.001 step, so compare with the quantised
            // current position: only a real move nudges (not the quantisation round-off of the controlled value).
            const curQ = Math.round(cur * 1000) / 1000
            if (next === value && Math.abs(pos - curQ) > 0.0005) next = value + (pos > curQ ? 1 : -1)
            onChange(Math.min(max, Math.max(min, next)))
          }}
          aria-valuetext={String(value)}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className="calc-range"
        />
        <span className="calc-field justify-self-start @min-[17rem]:justify-self-auto">
          <input
            type="text"
            inputMode="numeric"
            aria-label={label}
            value={draft ?? String(value)}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={(e) => commit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commit((e.target as HTMLInputElement).value)
              if (e.key === 'Escape') setDraft(null)
            }}
            style={{ minWidth: `${widest + 1}ch`, width: `${widest + 1}ch` }}
            className="calc-field-input"
          />
        </span>
      </div>
      {outside && rangeMessage ? (
        <p role="status" className="text-xs leading-snug text-accent">
          {rangeMessage}
        </p>
      ) : null}
      {hint ? (
        <p id={`${id}-hint`} className="text-xs leading-snug text-ink-faint">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

/** Small in-plot label with a halo, clamped inside the plot box horizontally. */
export function Tag({ c, x, y, children, anchor = 'start', series, size = 12 }: { c: ChartCtx; x: number; y: number; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; series?: ChartColour; size?: number }) {
  return (
    <HaloText x={c.sx(x)} y={c.sy(y)} anchor={anchor} series={series} size={size}>
      {children}
    </HaloText>
  )
}

/** Dot (filled series colour) at data (x, y) in <ChartPlot> pixel space; `open` draws a paper-coloured centre instead. */
export function Pt({ c, x, y, series = 'lib-c1', r = 4.5, open }: { c: ChartCtx; x: number; y: number; series?: ChartColour; r?: number; open?: boolean }) {
  const colour = seriesColour(series)
  return <circle cx={c.sx(x)} cy={c.sy(y)} r={r} style={{ fill: open ? 'var(--color-paper)' : colour, stroke: open ? colour : 'var(--color-paper)' }} strokeWidth={open ? 2 : 1.25} />
}

type PlaneSeries = 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'

/** Filled dot in a series colour at data (x, y) inside a <Plane> (viz-kit's Dot only takes a class name). */
export function PlaneDot({ at, series = 'lib-c4', r = 3.5, opacity }: { at: [number, number]; series?: PlaneSeries; r?: number; opacity?: number }) {
  const { sx, sy } = usePlane()
  return <circle cx={sx(at[0])} cy={sy(at[1])} r={r} style={{ fill: `var(--${series})`, stroke: 'var(--color-paper)', fillOpacity: opacity }} strokeWidth={opacity ? 0 : 1.25} />
}

/** Hollow marker (paper-coloured centre) at data (x, y) inside a <Plane>. */
export function OpenDot({ at, series = 'lib-c4', r = 5 }: { at: [number, number]; series?: PlaneSeries; r?: number }) {
  const { sx, sy } = usePlane()
  return <circle cx={sx(at[0])} cy={sy(at[1])} r={r} style={{ fill: 'var(--color-paper)', stroke: `var(--${series})` }} strokeWidth={2} />
}

/** Straight segment between two data points in <ChartPlot> pixel space. */
export function Seg({ c, a, b, series, dash, width = 1.5, opacity }: { c: ChartCtx; a: [number, number]; b: [number, number]; series?: ChartColour; dash?: string; width?: number; opacity?: number }) {
  return <line x1={c.sx(a[0])} y1={c.sy(a[1])} x2={c.sx(b[0])} y2={c.sy(b[1])} style={{ stroke: series ? seriesColour(series) : 'var(--color-ink-muted)', opacity }} strokeWidth={width} strokeDasharray={dash} />
}

/** Single-choice buttons that wrap on narrow containers (aria-pressed), with a visible label. */
export function ChoiceRow<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="min-w-0">
      <p className="mb-2 text-sm leading-snug text-ink">{label}</p>
      <ButtonRow>
        {options.map((o) => (
          <ActionButton key={o.value} pressed={value === o.value} onClick={() => onChange(o.value)}>
            {o.label}
          </ActionButton>
        ))}
      </ButtonRow>
    </div>
  )
}

/** Labelled checkbox (keyboard operable, visible focus). */
export function CheckField({ label, checked, onChange }: { label: ReactNode; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="inline-flex cursor-pointer items-center gap-2 text-sm leading-snug text-ink">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus" />
      <span>{label}</span>
    </label>
  )
}

/** Static Tailwind class names for legend swatches (Tailwind cannot see dynamically built names). */
export const SW = ['bg-[var(--lib-c1)]', 'bg-[var(--lib-c2)]', 'bg-[var(--lib-c3)]', 'bg-[var(--lib-c4)]']
export const STROKE = ['stroke-[var(--lib-c1)]', 'stroke-[var(--lib-c2)]', 'stroke-[var(--lib-c3)]', 'stroke-[var(--lib-c4)]']
export const STROKE_MUTED = 'stroke-ink-muted'

/**
 * Real-valued slider on a logarithmic scale with a synced editable number field (spec: "slider+number field,
 * logarithmic", e.g. a prior standard deviation 0.1 … 10). The stored value is a multiple of `step` in [min, max];
 * a typed value outside the range is clamped and a worded message is shown; unparseable input reverts.
 */
export function LogRealSliderField({ label, value, min, max, step, onChange, format, hint, rangeMessage }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; format: (v: number) => string; hint?: string; rangeMessage?: string }) {
  const id = useId()
  const [draft, setDraft] = useState<string | null>(null)
  const [outside, setOutside] = useState(false)
  const lo = Math.log(min)
  const hi = Math.log(max)
  const snapTo = (v: number, q: number) => Math.min(max, Math.max(min, Number((Math.round(v / q) * q).toFixed(10))))
  const snap = (v: number) => snapTo(v, step)
  const commit = (raw: string) => {
    const parsed = Number(raw.replace(/[,\s]/g, ''))
    if (raw.trim() !== '' && Number.isFinite(parsed)) {
      setOutside(parsed < min || parsed > max)
      onChange(snap(parsed))
    }
    setDraft(null)
  }
  const widest = Math.max(format(min).length, format(max).length)
  return (
    <div className="slider-field @container grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-2">
      <label htmlFor={`${id}-range`} className="text-sm leading-snug text-ink [overflow-wrap:anywhere]">
        {label}
      </label>
      <div className="grid grid-cols-1 items-center gap-x-4 gap-y-2 @min-[17rem]:grid-cols-[minmax(0,1fr)_auto]">
        <input
          id={`${id}-range`}
          type="range"
          min={0}
          max={1}
          step={0.005}
          value={(Math.log(value) - lo) / (hi - lo)}
          onChange={(e) => {
            setOutside(false)
            // the slider moves on a finer grid than the typed field (step / 10) so that every key press changes the value
            onChange(snapTo(Math.exp(lo + Number(e.target.value) * (hi - lo)), step / 10))
          }}
          aria-valuetext={format(value)}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className="calc-range"
        />
        <span className="calc-field justify-self-start @min-[17rem]:justify-self-auto">
          <input
            type="text"
            inputMode="decimal"
            aria-label={label}
            value={draft ?? format(value)}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={(e) => commit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commit((e.target as HTMLInputElement).value)
              if (e.key === 'Escape') setDraft(null)
            }}
            style={{ minWidth: `${widest + 1}ch`, width: `${widest + 1}ch` }}
            className="calc-field-input"
          />
        </span>
      </div>
      {outside && rangeMessage ? (
        <p role="status" className="text-xs leading-snug text-accent">
          {rangeMessage}
        </p>
      ) : null}
      {hint ? (
        <p id={`${id}-hint`} className="text-xs leading-snug text-ink-faint">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
