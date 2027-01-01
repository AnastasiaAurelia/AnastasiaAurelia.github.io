import { createContext, useContext, useId, useRef, useState, type ReactNode, type KeyboardEvent, type PointerEvent, type CSSProperties, type ComponentProps } from 'react'
import { useContainerWidth, niceTicks, SliderField } from '@/components/long-form/chart-kit'
import { cn } from '@/lib/utils'
import { fmtTrim } from './format'
import { clipLine } from './geometry'
import { useDeclutter } from './declutter'

/**
 * University Library visualization kit: exact, theme-aware SVG geometry for
 * mathematics and engineering figures. Built on the article chart-kit
 * (container-measured width, design-token colours, HTML captions) and adds a
 * coordinate plane with true 1:1 aspect when geometry needs it, arrows,
 * draggable points with keyboard control, function plots and a matrix editor.
 * Series colours come from `--lib-c1…c4` (index.css), tuned for both themes.
 */

export type Vec2 = [number, number]

interface PlaneCtx {
  sx: (x: number) => number
  sy: (y: number) => number
  /** Inverse map from SVG pixels to data coordinates. */
  inv: (px: number, py: number) => Vec2
  unit: number
  width: number
  height: number
  domain: { x: [number, number]; y: [number, number] }
  markerId: string
}

const Ctx = createContext<PlaneCtx | null>(null)
export function usePlane(): PlaneCtx {
  const c = useContext(Ctx)
  if (!c) throw new Error('usePlane outside <Plane>')
  return c
}

export const SERIES = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const
export type Series = (typeof SERIES)[number]

/**
 * A Cartesian plane. With `equal` (default) one unit has the same length on
 * both axes, so angles, lengths and areas are drawn truthfully; the height is
 * derived from the width. `maxHeight` caps tall planes on wide screens.
 */
export function Plane({
  x,
  y,
  label,
  equal = true,
  aspect = 0.62,
  maxHeight = 520,
  grid = true,
  axisLabels,
  tickStep,
  bare = false,
  clip = true,
  children,
}: {
  x: [number, number]
  y: [number, number]
  label: string
  equal?: boolean
  aspect?: number
  maxHeight?: number
  grid?: boolean
  axisLabels?: [string, string]
  /** Tick spacing: one number for both axes, or [x, y] when the axes differ. */
  tickStep?: number | [number, number]
  /** Hide grid, axes, ticks and axis labels: a plain drawing surface for schematics (matrices, bar charts). */
  bare?: boolean
  /** Clip children to the plot rectangle (default). Pass false when a figure draws its own tick labels in the margins (use with `bare`). */
  clip?: boolean
  children: ReactNode
}) {
  const [ref, width] = useContainerWidth(560)
  const markerId = useId().replace(/:/g, '')
  const pad = { l: 34, r: 14, t: 14, b: 30 }
  const innerW = Math.max(120, width - pad.l - pad.r)
  const spanX = x[1] - x[0]
  const spanY = y[1] - y[0]
  // Free-aspect planes keep at least 150 px of height so annotations have room in a very narrow container.
  let innerH = equal ? (innerW * spanY) / spanX : Math.max(innerW * aspect, 150)
  let usedW = innerW
  if (innerH > maxHeight) {
    innerH = maxHeight
    if (equal) usedW = (innerH * spanX) / spanY
  }
  const offX = pad.l + (innerW - usedW) / 2
  const h = Math.round(innerH + pad.t + pad.b)
  const sx = (v: number) => offX + ((v - x[0]) / spanX) * usedW
  const sy = (v: number) => pad.t + (1 - (v - y[0]) / spanY) * innerH
  const inv = (px: number, py: number): Vec2 => [x[0] + ((px - offX) / usedW) * spanX, y[0] + (1 - (py - pad.t) / innerH) * spanY]
  const unit = usedW / spanX
  const stepX = Array.isArray(tickStep) ? tickStep[0] : tickStep
  const stepY = Array.isArray(tickStep) ? tickStep[1] : tickStep
  const xt = stepX ? range(x[0], x[1], stepX) : niceTicks(x[0], x[1], Math.max(4, Math.round(usedW / 70)))
  const yt = stepY ? range(y[0], y[1], stepY) : niceTicks(y[0], y[1], Math.max(4, Math.round(innerH / 60)))
  const ctx: PlaneCtx = { sx, sy, inv, unit, width, height: h, domain: { x, y }, markerId }
  const x0 = Math.min(Math.max(0, x[0]), x[1])
  const y0 = Math.min(Math.max(0, y[0]), y[1])
  useDeclutter(ref)
  return (
    <div ref={ref} className="lib-viz w-full">
      <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} role="img" aria-label={label} className="block max-w-full touch-none select-none">
        <defs>
          {SERIES.concat(['lib-ink'] as never).map((s) => (
            <marker key={s} id={`${markerId}-${s}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" style={{ fill: `var(--${s})` }} />
            </marker>
          ))}
          <marker id={`${markerId}-muted`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" style={{ fill: 'var(--color-ink-muted)' }} />
          </marker>
          <clipPath id={`${markerId}-clip`}>
            <rect x={sx(x[0])} y={sy(y[1])} width={sx(x[1]) - sx(x[0])} height={sy(y[0]) - sy(y[1])} />
          </clipPath>
        </defs>
        {grid && !bare
          ? (
            <g className="stroke-line" strokeWidth={1}>
              {xt.map((t) => (
                <line key={`gx${t}`} x1={sx(t)} x2={sx(t)} y1={sy(y[0])} y2={sy(y[1])} />
              ))}
              {yt.map((t) => (
                <line key={`gy${t}`} y1={sy(t)} y2={sy(t)} x1={sx(x[0])} x2={sx(x[1])} />
              ))}
            </g>
          )
          : null}
        {bare ? null : <g className="stroke-ink-muted" strokeWidth={1.25}>
          <line x1={sx(x[0])} x2={sx(x[1])} y1={sy(y0)} y2={sy(y0)} />
          <line y1={sy(y[0])} y2={sy(y[1])} x1={sx(x0)} x2={sx(x0)} />
        </g>}
        {bare ? null : <g className="fill-ink-muted text-[11px]">
          {xt.filter((t) => Math.abs(t) > 1e-9 || y0 !== 0).map((t) => (
            <text key={`tx${t}`} data-tick x={sx(t)} y={Math.min(h - 4, sy(y0) + 15)} textAnchor="middle">
              {fmtTick(t)}
            </text>
          ))}
          {yt.filter((t) => Math.abs(t) > 1e-9 || x0 !== 0).map((t) => (
            <text key={`ty${t}`} data-tick x={Math.max(4, sx(x0) - 6)} y={sy(t) + 4} textAnchor={sx(x0) - 6 < 20 ? 'start' : 'end'}>
              {fmtTick(t)}
            </text>
          ))}
        </g>}
        {axisLabels && !bare ? (
          <g className="fill-ink-muted text-[12px] italic">
            <text data-tick x={sx(x[1]) - 2} y={sy(y0) - 6} textAnchor="end">{axisLabels[0]}</text>
            <text data-tick x={sx(x0) + 6} y={sy(y[1]) + 12}>{axisLabels[1]}</text>
          </g>
        ) : null}
        <Ctx.Provider value={ctx}>
          <g clipPath={clip ? `url(#${markerId}-clip)` : undefined}>{children}</g>
        </Ctx.Provider>
      </svg>
    </div>
  )
}

function range(a: number, b: number, step: number): number[] {
  const out: number[] = []
  for (let v = Math.ceil(a / step) * step; v <= b + 1e-9; v += step) out.push(Number(v.toFixed(10)))
  return out
}

export function fmtTick(v: number): string {
  if (Math.abs(v) < 1e-12) return '0'
  const s = Math.abs(v) >= 1000 ? v.toLocaleString('en-US') : String(Number(v.toFixed(4)))
  return s.replace('-', '−')
}

/** Format a number for display in figures: fixed decimals, true minus sign, never "NaN". */
export function fmt(v: number, digits = 2): string {
  if (!Number.isFinite(v)) return '—'
  const r = Number(v.toFixed(digits))
  const s = (Object.is(r, -0) ? 0 : r).toFixed(digits)
  return s.replace('-', '−')
}

export function Arrow({
  from = [0, 0],
  to,
  series = 'lib-c1',
  label,
  labelOffset = [8, -8],
  width = 2.5,
  dashed,
  dotted,
  muted,
}: {
  from?: Vec2
  to: Vec2
  series?: Series | 'lib-ink'
  label?: ReactNode
  labelOffset?: Vec2
  width?: number
  dashed?: boolean
  /** Dotted instead of solid (ghost copies of earlier positions). */
  dotted?: boolean
  /** Draw in ink-muted instead of a series colour (reference / ghost arrows). */
  muted?: boolean
}) {
  const { sx, sy, markerId } = usePlane()
  const len = Math.hypot(sx(to[0]) - sx(from[0]), sy(to[1]) - sy(from[1]))
  const colour = muted ? 'var(--color-ink-muted)' : `var(--${series})`
  return (
    <g>
      {len > 3 ? (
        <line
          x1={sx(from[0])}
          y1={sy(from[1])}
          x2={sx(to[0])}
          y2={sy(to[1])}
          style={{ stroke: colour }}
          strokeWidth={width}
          strokeDasharray={dotted ? '2 4' : dashed ? '6 5' : undefined}
          markerEnd={`url(#${markerId}-${muted ? 'muted' : series})`}
        />
      ) : (
        <circle cx={sx(to[0])} cy={sy(to[1])} r={3.5} style={{ fill: colour }} />
      )}
      {label ? (
        <text x={sx(to[0]) + labelOffset[0]} y={sy(to[1]) + labelOffset[1]} className="text-[14px] font-semibold" style={{ fill: colour }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
          {label}
        </text>
      ) : null}
    </g>
  )
}

export function Segment({ a, b, className = 'stroke-ink-muted', dashed, width = 1.5 }: { a: Vec2; b: Vec2; className?: string; dashed?: boolean; width?: number }) {
  const { sx, sy } = usePlane()
  return <line x1={sx(a[0])} y1={sy(a[1])} x2={sx(b[0])} y2={sy(b[1])} className={className} strokeWidth={width} strokeDasharray={dashed ? '5 4' : undefined} />
}

/** An infinite line through `p` with direction `d`, clipped to the plane. */
export function Line({ p, d, className = 'stroke-ink-muted', dashed, width = 1.5 }: { p: Vec2; d: Vec2; className?: string; dashed?: boolean; width?: number }) {
  const { domain } = usePlane()
  const n = Math.hypot(d[0], d[1])
  if (n < 1e-12) return null
  const L = 4 * Math.max(domain.x[1] - domain.x[0], domain.y[1] - domain.y[0])
  const u: Vec2 = [d[0] / n, d[1] / n]
  return <Segment a={[p[0] - L * u[0], p[1] - L * u[1]]} b={[p[0] + L * u[0], p[1] + L * u[1]]} className={className} dashed={dashed} width={width} />
}

export function Poly({ pts, series = 'lib-c1', opacity = 0.16, width = 1.5, dashed }: { pts: Vec2[]; series?: Series | 'lib-ink'; opacity?: number; width?: number; dashed?: boolean }) {
  const { sx, sy } = usePlane()
  return (
    <polygon
      points={pts.map((p) => `${sx(p[0])},${sy(p[1])}`).join(' ')}
      style={{ fill: `var(--${series})`, fillOpacity: opacity, stroke: `var(--${series})` }}
      strokeWidth={width}
      strokeDasharray={dashed ? '5 4' : undefined}
    />
  )
}

export function Dot({ at, className = 'fill-ink', r = 4, label, labelOffset = [7, -7] }: { at: Vec2; className?: string; r?: number; label?: ReactNode; labelOffset?: Vec2 }) {
  const { sx, sy } = usePlane()
  return (
    <g>
      <circle cx={sx(at[0])} cy={sy(at[1])} r={r} className={className} />
      {label ? (
        <text x={sx(at[0]) + labelOffset[0]} y={sy(at[1]) + labelOffset[1]} className="fill-ink text-[13px]" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
          {label}
        </text>
      ) : null}
    </g>
  )
}

export function PlaneText({
  at,
  children,
  className = 'fill-ink text-[13px]',
  anchor = 'start',
  offset = [0, 0],
  series,
}: {
  at: Vec2
  children: ReactNode
  className?: string
  anchor?: 'start' | 'middle' | 'end'
  offset?: Vec2
  /** Fill the text in a series colour instead of ink. */
  series?: Series | 'lib-ink'
}) {
  const { sx, sy } = usePlane()
  return (
    <text
      x={sx(at[0]) + offset[0]}
      y={sy(at[1]) + offset[1]}
      textAnchor={anchor}
      className={series ? 'text-[13px] font-semibold' : className}
      style={series ? { fill: `var(--${series})` } : undefined}
      paintOrder="stroke"
      stroke="var(--color-paper)"
      strokeWidth={4}
    >
      {children}
    </text>
  )
}

/** Plot y = f(x), splitting the path wherever f is non-finite or jumps off-scale. */
export function FnPlot({ f, series = 'lib-c1', samples = 400, width = 2.25, dashed }: { f: (x: number) => number; series?: Series | 'lib-ink'; samples?: number; width?: number; dashed?: boolean }) {
  const { sx, sy, domain } = usePlane()
  const [a, b] = domain.x
  const span = domain.y[1] - domain.y[0]
  let d = ''
  let pen = false
  for (let i = 0; i <= samples; i++) {
    const xv = a + ((b - a) * i) / samples
    const yv = f(xv)
    if (!Number.isFinite(yv) || yv > domain.y[1] + 4 * span || yv < domain.y[0] - 4 * span) {
      pen = false
      continue
    }
    d += `${pen ? 'L' : 'M'}${sx(xv).toFixed(2)},${sy(yv).toFixed(2)}`
    pen = true
  }
  return <path d={d} className="fill-none" style={{ stroke: `var(--${series})` }} strokeWidth={width} strokeDasharray={dashed ? '6 5' : undefined} />
}

/** Parametric curve t ↦ (x(t), y(t)). */
export function ParamPlot({ p, t, series = 'lib-c1', samples = 300, width = 2, dashed, muted }: { p: (t: number) => Vec2; t: [number, number]; series?: Series | 'lib-ink'; samples?: number; width?: number; dashed?: boolean; /** ink-muted instead of a series colour */ muted?: boolean }) {
  const { sx, sy } = usePlane()
  let d = ''
  for (let i = 0; i <= samples; i++) {
    const [xv, yv] = p(t[0] + ((t[1] - t[0]) * i) / samples)
    if (!Number.isFinite(xv) || !Number.isFinite(yv)) continue
    d += `${d ? 'L' : 'M'}${sx(xv).toFixed(2)},${sy(yv).toFixed(2)}`
  }
  return <path d={d} className="fill-none" style={{ stroke: muted ? 'var(--color-ink-muted)' : `var(--${series})` }} strokeWidth={width} strokeDasharray={dashed ? '6 5' : undefined} />
}

/**
 * A point the reader can drag (pointer) or move with the arrow keys (step
 * `step`; Shift = 5×). Values snap to `snap` and are clamped to the plane.
 */
export function DragPoint({
  at,
  onChange,
  label,
  series = 'lib-c1',
  snap = 0.1,
  step = 0.1,
  shiftFactor = 5,
}: {
  at: Vec2
  onChange: (p: Vec2) => void
  label: string
  series?: Series
  snap?: number
  step?: number
  /** Shift+arrow moves `shiftFactor` × `step` (default 5; use 10 for 0.1 / 1.0). */
  shiftFactor?: number
}) {
  const { sx, sy, inv, domain } = usePlane()
  const dragging = useRef(false)
  const [focus, setFocus] = useState(false)
  // announced value needs enough decimals to show one key step (else a 0.001 step looks like "no change")
  const decimalsOf = (q: number) => {
    const s = String(Number(q.toFixed(6)))
    return s.includes('.') ? s.split('.')[1].length : 0
  }
  const digits = Math.max(2, decimalsOf(step), decimalsOf(snap))
  const clampSnap = (p: Vec2): Vec2 => [
    Math.min(domain.x[1], Math.max(domain.x[0], Math.round(p[0] / snap) * snap)),
    Math.min(domain.y[1], Math.max(domain.y[0], Math.round(p[1] / snap) * snap)),
  ].map((v) => Number(v.toFixed(6))) as Vec2
  const toLocal = (e: PointerEvent<SVGElement>): Vec2 => {
    const svg = (e.currentTarget as SVGElement).ownerSVGElement!
    const r = svg.getBoundingClientRect()
    return inv(e.clientX - r.left, e.clientY - r.top)
  }
  const onKey = (e: KeyboardEvent<SVGGElement>) => {
    const k = e.shiftKey ? shiftFactor * step : step
    const moves: Record<string, Vec2> = { ArrowRight: [k, 0], ArrowLeft: [-k, 0], ArrowUp: [0, k], ArrowDown: [0, -k] }
    const m = moves[e.key]
    if (!m) return
    e.preventDefault()
    onChange(clampSnap([at[0] + m[0], at[1] + m[1]]))
  }
  return (
    <g
      tabIndex={0}
      role="slider"
      aria-label={`${label}: drag, or use arrow keys`}
      aria-valuetext={`(${fmt(at[0], digits)}, ${fmt(at[1], digits)})`}
      onKeyDown={onKey}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      className="cursor-grab outline-none active:cursor-grabbing"
      onPointerDown={(e) => {
        dragging.current = true
        ;(e.currentTarget as SVGGElement).setPointerCapture(e.pointerId)
        onChange(clampSnap(toLocal(e)))
      }}
      onPointerMove={(e) => {
        if (dragging.current) onChange(clampSnap(toLocal(e)))
      }}
      onPointerUp={() => {
        dragging.current = false
      }}
    >
      <circle cx={sx(at[0])} cy={sy(at[1])} r={16} className="fill-transparent" />
      <circle cx={sx(at[0])} cy={sy(at[1])} r={focus ? 9 : 7} style={{ fill: `var(--${series})`, stroke: focus ? 'var(--color-focus)' : 'var(--color-paper)' }} strokeWidth={focus ? 3 : 2} />
    </g>
  )
}

/** Editable matrix (or vector) of numbers. Invalid entries are kept as drafts and not committed. */
export function MatrixInput({
  label,
  value,
  onChange,
  min = -10,
  max = 10,
  message,
  invalidMessage,
}: {
  label: string
  value: number[][]
  onChange: (m: number[][]) => void
  min?: number
  max?: number
  /** Rejection text for out-of-range entries (default "Entries must be between min and max."). */
  message?: string
  /** When set, non-numeric entries are also reported with this text (the last valid value is kept either way). */
  invalidMessage?: string
}) {
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const [error, setError] = useState<string | null>(null)
  const commit = (i: number, j: number, raw: string) => {
    const v = Number(raw.replace('−', '-').trim())
    const key = `${i},${j}`
    if (raw.trim() === '' || !Number.isFinite(v)) {
      // Not a number: revert to the last valid value (and say why when a message was supplied).
      setError(invalidMessage ?? null)
    } else if (v < min || v > max) {
      // Out of range: reject, say why (alert stays until the next valid entry) and show the last valid value again; never clamp silently.
      setError(message ?? `Entries must be between ${fmtTick(min)} and ${fmtTick(max)}.`)
    } else {
      setError(null)
      const next = value.map((r) => r.slice())
      next[i][j] = v
      onChange(next)
    }
    setDrafts((d) => {
      const n = { ...d }
      delete n[key]
      return n
    })
  }
  const cols = value[0]?.length ?? 1
  return (
    <div role="group" aria-label={label} className="inline-flex flex-wrap items-center gap-2">
      <span className="label-mono text-ink-muted">{label}</span>
      <span className="lib-matrix" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 4.25rem))` }}>
        {value.map((row, i) =>
          row.map((cell, j) => {
            const key = `${i},${j}`
            return (
              <input
                key={key}
                type="text"
                inputMode="decimal"
                aria-label={`${label} row ${i + 1}, column ${j + 1}`}
                value={drafts[key] ?? fmtTick(Number(cell.toFixed(4)))}
                aria-invalid={drafts[key] !== undefined && error ? true : undefined}
                onChange={(e) => setDrafts((d) => ({ ...d, [key]: e.target.value }))}
                onBlur={(e) => commit(i, j, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') commit(i, j, (e.target as HTMLInputElement).value)
                  if (e.key === 'Escape') setDrafts((d) => ({ ...d, [key]: String(cell) }))
                }}
                className="calc-field-input lib-matrix-cell"
              />
            )
          }),
        )}
      </span>
      {error ? (
        <span role="alert" className="basis-full text-xs text-accent">
          {error}
        </span>
      ) : null}
    </div>
  )
}

/** Small read-only matrix display (monospace, bracketed) for results inside figures. */
export function MatrixView({ m, digits = 2, label }: { m: number[][]; digits?: number; label?: string }) {
  const cols = m[0]?.length ?? 1
  return (
    <span className="inline-flex items-center gap-2" aria-label={label}>
      {label ? <span className="label-mono text-ink-muted">{label}</span> : null}
      <span className="lib-matrix lib-matrix--view" style={{ gridTemplateColumns: `repeat(${cols}, auto)` }}>
        {m.flat().map((v, k) => (
          <span key={k} className="px-1.5 text-right font-mono text-sm tabular-nums text-ink">
            {fmt(v, digits)}
          </span>
        ))}
      </span>
    </span>
  )
}

export function Readout({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('mt-3 text-sm leading-relaxed text-ink-muted', className)} aria-live="polite">
      {children}
    </p>
  )
}

export function Controls({ children }: { children: ReactNode }) {
  return <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">{children}</div>
}

/** Mini legend chip for a series colour. */
export function Swatch({ series }: { series: Series | 'lib-ink' }) {
  return <span aria-hidden="true" className="inline-block h-2.5 w-5 rounded-[2px] align-middle" style={{ background: `var(--${series})` }} />
}

export { fmtTrim }

/** Measures the figure's own width and hands it to a render function, so figures can pick short/long labels (container-aware, never viewport-based). */
export function WidthBox({ children, initial = 560 }: { children: (width: number) => ReactNode; initial?: number }) {
  const [ref, width] = useContainerWidth(initial)
  return (
    <div ref={ref} className="w-full min-w-0">
      {children(width)}
    </div>
  )
}

/** Small secondary action button (Next step, presets …). */
export function ActionButton({ children, onClick, disabled, pressed }: { children: ReactNode; onClick: () => void; disabled?: boolean; pressed?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={pressed}
      className={cn(
        'label-mono rounded-sm border border-line-strong px-3 py-1.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
        pressed ? 'bg-ink text-paper' : 'text-ink-muted hover:text-ink',
        disabled && 'cursor-not-allowed opacity-40 hover:text-ink-muted',
      )}
    >
      {children}
    </button>
  )
}

/** Wrapping row of buttons / controls with consistent gaps. */
export function ButtonRow({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div role="group" aria-label={label} className="mt-4 flex flex-wrap items-center gap-2">
      {children}
    </div>
  )
}

/**
 * A SliderField that REJECTS typed values outside [min, max] with a worded message instead of silently
 * clamping (the slider itself can never leave the range). On rejection the field reverts to the current value.
 */
export function StrictSliderField({
  name,
  message,
  invalidMessage,
  ...props
}: {
  name: string
  /** Full rejection text, overriding the default "<name> must be between …". */
  message?: string
  /** When set, empty or non-numeric typed text is also reported with this text (the previous value is kept either way). */
  invalidMessage?: string
} & ComponentProps<typeof SliderField>) {
  const [error, setError] = useState<string | null>(null)
  const [nonce, setNonce] = useState(0)
  const { min, max, onChange } = props
  const judge = (raw: string): boolean => {
    // Typed text is in field units (percent when inputScale = 100); min/max are stored units.
    const v = Number(raw.replace(/[,$\s%]/g, '').replace('−', '-')) / (props.inputScale ?? 1)
    if (invalidMessage && (raw.trim() === '' || !Number.isFinite(v))) {
      setError(invalidMessage)
      setNonce((n) => n + 1)
      return true
    }
    if (raw.trim() !== '' && Number.isFinite(v) && (v < min - 1e-9 || v > max + 1e-9)) {
      setError(message ?? `${name} must be between ${fmtTrim(min * (props.inputScale ?? 1))} and ${fmtTrim(max * (props.inputScale ?? 1))}`)
      setNonce((n) => n + 1)
      return true
    }
    return false
  }
  return (
    <div
      onBlurCapture={(e) => {
        const t = e.target as HTMLInputElement
        if (t.type === 'text' && judge(t.value)) e.stopPropagation()
      }}
      onKeyDownCapture={(e) => {
        const t = e.target as HTMLInputElement
        if (t.type === 'text' && e.key === 'Enter' && judge(t.value)) e.stopPropagation()
      }}
    >
      <SliderField
        key={nonce}
        {...props}
        onChange={(v) => {
          setError(null)
          onChange(v)
        }}
      />
      <p role="status" aria-live="polite" className={cn('mt-1 text-xs text-accent', !error && 'sr-only')}>
        {error ?? ''}
      </p>
    </div>
  )
}

export interface CellTint {
  series: Series | 'lib-ink'
  opacity?: number
}

/**
 * A matrix drawn inside a <Plane> as unit squares with centred numbers (schematic for products and
 * factorizations). Entry (i, j) (0-based) occupies [x0 + j, x0 + j + 1] × [yTop − i − 1, yTop − i].
 * `tints` colours cells; `muted` draws a cell's number in ink-muted (e.g. structural zeros).
 */
export function MatrixCells({
  values,
  x0,
  yTop,
  tints,
  muted,
  digits = 3,
}: {
  values: number[][]
  x0: number
  yTop: number
  tints?: (CellTint | null)[][]
  muted?: boolean[][]
  digits?: number
}) {
  const { sx, sy, unit } = usePlane()
  const font = Math.max(11, Math.min(14, unit * 0.6))
  return (
    <g>
      {values.map((row, i) =>
        row.map((v, j) => {
          const left = sx(x0 + j)
          const right = sx(x0 + j + 1)
          const top = sy(yTop - i)
          const bottom = sy(yTop - i - 1)
          const tint = tints?.[i]?.[j]
          return (
            <g key={`${i},${j}`}>
              <rect
                x={left}
                y={top}
                width={right - left}
                height={bottom - top}
                className="stroke-ink-muted"
                strokeWidth={1}
                style={tint ? { fill: `var(--${tint.series})`, fillOpacity: tint.opacity ?? 0.25 } : { fill: 'none' }}
              />
              <text data-fixed x={(left + right) / 2} y={(top + bottom) / 2 + font * 0.35} textAnchor="middle" style={{ fontSize: font }} className={muted?.[i]?.[j] ? 'fill-ink-muted' : 'fill-ink'}>
                {fmtTrim(v, digits)}
              </text>
            </g>
          )
        }),
      )}
    </g>
  )
}

export interface CellStyle {
  /** Background tint. */
  tint?: Series | 'lib-ink'
  opacity?: number
  /** Outline in a series colour (e.g. a fixed pivot). */
  outline?: Series | 'lib-ink'
  muted?: boolean
  italic?: boolean
}

/**
 * Read-only matrix as an HTML grid with per-cell styling and an optional vertical divider before
 * column `divider` (augmented matrices). Numbers use up to `digits` decimals, trailing zeros trimmed.
 */
export function CellMatrix({
  m,
  label,
  cellStyle,
  divider,
  digits = 3,
  caption,
}: {
  m: number[][]
  label: string
  cellStyle?: (i: number, j: number) => CellStyle | undefined
  divider?: number
  digits?: number
  caption?: ReactNode
}) {
  const cols = m[0]?.length ?? 1
  return (
    <div className="min-w-0">
      {caption ? <p className="label-mono mb-1 text-ink-muted">{caption}</p> : null}
      <span
        role="group"
        aria-label={label}
        className="lib-matrix lib-matrix--view"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(2.25rem, auto))` }}
      >
        {m.flat().map((v, idx) => {
          const i = Math.floor(idx / cols)
          const j = idx % cols
          const st = cellStyle?.(i, j)
          const style: CSSProperties = {}
          if (st?.tint) style.background = `color-mix(in srgb, var(--${st.tint}) ${Math.round((st.opacity ?? 0.25) * 100)}%, transparent)`
          if (st?.outline) style.boxShadow = `inset 0 0 0 2px var(--${st.outline})`
          if (divider !== undefined && j === divider) {
            style.borderLeft = '2px solid var(--color-ink-muted)'
          }
          return (
            <span key={idx} style={style} className={cn('rounded-[2px] px-1.5 py-0.5 text-right font-mono text-sm tabular-nums', st?.muted ? 'text-ink-muted' : 'text-ink', st?.italic && 'italic')}>
              {fmtTrim(v, digits)}
            </span>
          )
        })}
      </span>
    </div>
  )
}

/** Swatch + text legend row for HTML legends under a plane. */
export function LegendItem({ series, children }: { series: Series | 'lib-ink'; children: ReactNode }) {
  return (
    <li className="flex items-baseline gap-2">
      <Swatch series={series} />
      <span>{children}</span>
    </li>
  )
}

/**
 * An infinite line through `p` with direction `d` in a series colour, clipped to the plane, with an optional
 * label placed on the visible part (at fraction `labelAt` along it) so it is never clipped away.
 */
export function SeriesLine({
  p,
  d,
  series = 'lib-c1',
  width = 2,
  dashed,
  muted,
  opacity,
  label,
  labelAt = 0.85,
  labelOffset = [6, -8],
  labelAnchor = 'start',
}: {
  p: Vec2
  d: Vec2
  series?: Series | 'lib-ink'
  width?: number
  dashed?: boolean
  /** Draw in ink-muted instead of a series colour. */
  muted?: boolean
  opacity?: number
  label?: ReactNode
  labelAt?: number
  labelOffset?: Vec2
  labelAnchor?: 'start' | 'middle' | 'end'
}) {
  const { sx, sy, domain } = usePlane()
  const seg = clipLine(p, d, domain.x, domain.y)
  if (!seg) return null
  const [a, b] = seg
  const colour = muted ? 'var(--color-ink-muted)' : `var(--${series})`
  const at: Vec2 = [a[0] + (b[0] - a[0]) * labelAt, a[1] + (b[1] - a[1]) * labelAt]
  return (
    <g>
      <line x1={sx(a[0])} y1={sy(a[1])} x2={sx(b[0])} y2={sy(b[1])} style={{ stroke: colour, opacity }} strokeWidth={width} strokeDasharray={dashed ? '6 5' : undefined} />
      {label ? (
        <text
          x={sx(at[0]) + labelOffset[0]}
          y={sy(at[1]) + labelOffset[1]}
          textAnchor={labelAnchor}
          className="text-[12px] font-semibold"
          style={{ fill: muted ? 'var(--color-ink-muted)' : colour }}
          paintOrder="stroke"
          stroke="var(--color-paper)"
          strokeWidth={4}
        >
          {label}
        </text>
      ) : null}
    </g>
  )
}

/** A hollow ring (open dot) at `at`: "outside the set" / "not reachable" marker. Radius and stroke in pixels. */
export function Ring({ at, series = 'lib-c3', r = 6, width = 2, label, labelOffset = [9, -9] }: { at: Vec2; series?: Series | 'lib-ink'; r?: number; width?: number; label?: ReactNode; labelOffset?: Vec2 }) {
  const { sx, sy } = usePlane()
  return (
    <g>
      <circle cx={sx(at[0])} cy={sy(at[1])} r={r} style={{ stroke: `var(--${series})`, fill: 'var(--color-paper)' }} strokeWidth={width} />
      {label ? (
        <text x={sx(at[0]) + labelOffset[0]} y={sy(at[1]) + labelOffset[1]} className="text-[12px] font-semibold" style={{ fill: `var(--${series})` }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
          {label}
        </text>
      ) : null}
    </g>
  )
}

/** Small right-angle marker at `at` between directions `a` and `b` (unit-length independent; `size` in plane units). */
export function RightAngle({ at = [0, 0], a, b, size = 0.4 }: { at?: Vec2; a: Vec2; b: Vec2; size?: number }) {
  const { sx, sy } = usePlane()
  const na = Math.hypot(a[0], a[1])
  const nb = Math.hypot(b[0], b[1])
  if (na < 1e-12 || nb < 1e-12) return null
  const ua: Vec2 = [(a[0] / na) * size, (a[1] / na) * size]
  const ub: Vec2 = [(b[0] / nb) * size, (b[1] / nb) * size]
  const p = (q: Vec2) => `${sx(at[0] + q[0])},${sy(at[1] + q[1])}`
  return <polyline points={`${p(ua)} ${p([ua[0] + ub[0], ua[1] + ub[1]])} ${p(ub)}`} className="fill-none stroke-ink" strokeWidth={1.25} />
}

export interface TextCell {
  text: string
  tint?: Series | 'lib-ink'
  opacity?: number
  /** Outline colour (stroke 2.5), e.g. a pivot cell. */
  outline?: Series | 'lib-ink'
  muted?: boolean
  /** Colour of the text in a series colour. */
  color?: Series | 'lib-ink'
  bold?: boolean
}

/**
 * Schematic grid of unit squares with arbitrary text (fractions, letters, symbols) inside a <Plane bare>.
 * Entry (i, j) (0-based) occupies [x0 + j, x0 + j + 1] × [yTop − i − 1, yTop − i], as in `MatrixCells`.
 */
export function CellGrid({ cells, x0, yTop, font }: { cells: TextCell[][]; x0: number; yTop: number; font?: number }) {
  const { sx, sy, unit } = usePlane()
  const size = font ?? Math.max(11, Math.min(14, unit * 0.5))
  return (
    <g>
      {cells.map((row, i) =>
        row.map((c, j) => {
          const left = sx(x0 + j)
          const right = sx(x0 + j + 1)
          const top = sy(yTop - i)
          const bottom = sy(yTop - i - 1)
          return (
            <g key={`${i},${j}`}>
              <rect
                x={left}
                y={top}
                width={right - left}
                height={bottom - top}
                className="stroke-ink-muted"
                strokeWidth={1}
                style={c.tint ? { fill: `var(--${c.tint})`, fillOpacity: c.opacity ?? 0.25 } : { fill: 'none' }}
              />
              {c.outline ? <rect x={left + 1} y={top + 1} width={right - left - 2} height={bottom - top - 2} style={{ stroke: `var(--${c.outline})`, fill: 'none' }} strokeWidth={2.5} /> : null}
              <text
                data-fixed
                x={(left + right) / 2}
                y={(top + bottom) / 2 + size * 0.35}
                textAnchor="middle"
                style={{ fontSize: size, ...(c.color ? { fill: `var(--${c.color})` } : {}) }}
                className={c.color ? (c.bold ? 'font-semibold' : '') : c.muted ? 'fill-ink-muted' : 'fill-ink'}
              >
                {c.text}
              </text>
            </g>
          )
        }),
      )}
    </g>
  )
}

/** Polyline through plane points (open path, no fill) in a series colour; for schematic outlines such as echelon staircases. */
export function PolyLine({ pts, series = 'lib-c3', width = 2, dashed, opacity }: { pts: Vec2[]; series?: Series | 'lib-ink'; width?: number; dashed?: boolean; opacity?: number }) {
  const { sx, sy } = usePlane()
  return <polyline points={pts.map((p) => `${sx(p[0])},${sy(p[1])}`).join(' ')} className="fill-none" style={{ stroke: `var(--${series})`, opacity }} strokeWidth={width} strokeDasharray={dashed ? '6 5' : undefined} strokeLinejoin="round" />
}

/**
 * Read-only matrix of arbitrary text (exact fractions, letters) as an HTML grid, with the same per-cell styling
 * as `CellMatrix` and an optional vertical divider before column `divider` (augmented matrices).
 */
export function TextMatrix({
  m,
  label,
  cellStyle,
  divider,
  caption,
}: {
  m: string[][]
  label: string
  cellStyle?: (i: number, j: number) => CellStyle | undefined
  divider?: number
  caption?: ReactNode
}) {
  const cols = m[0]?.length ?? 1
  return (
    <div className="min-w-0">
      {caption ? <p className="label-mono mb-1 text-ink-muted">{caption}</p> : null}
      <span role="group" aria-label={label} className="lib-matrix lib-matrix--view" style={{ gridTemplateColumns: `repeat(${cols}, minmax(2.25rem, auto))` }}>
        {m.flat().map((text, idx) => {
          const i = Math.floor(idx / cols)
          const j = idx % cols
          const st = cellStyle?.(i, j)
          const style: CSSProperties = {}
          if (st?.tint) style.background = `color-mix(in srgb, var(--${st.tint}) ${Math.round((st.opacity ?? 0.25) * 100)}%, transparent)`
          if (st?.outline) style.boxShadow = `inset 0 0 0 2px var(--${st.outline})`
          if (divider !== undefined && j === divider) style.borderLeft = '2px solid var(--color-ink)'
          return (
            <span key={idx} style={style} className={cn('rounded-[2px] px-1.5 py-0.5 text-right font-mono text-sm tabular-nums', st?.muted ? 'text-ink-muted' : 'text-ink', st?.italic && 'italic')}>
              {text}
            </span>
          )
        })}
      </span>
    </div>
  )
}

/**
 * A circular arc about `at` (default the origin) from direction `from` (radians) sweeping by `sweep` radians
 * (counterclockwise when positive), radius `r` in plane units, with an optional arrowhead at its end: the
 * "turn from a to b" marker. A sweep with |sweep| < 1e-6 draws nothing.
 */
export function AngleArc({ at = [0, 0], from, sweep, r = 0.8, series = 'lib-c1', width = 2, arrow = true }: { at?: Vec2; from: number; sweep: number; r?: number; series?: Series | 'lib-ink'; width?: number; arrow?: boolean }) {
  const { sx, sy, markerId } = usePlane()
  if (!Number.isFinite(from) || !Number.isFinite(sweep) || Math.abs(sweep) < 1e-6) return null
  const n = Math.max(4, Math.ceil(Math.abs(sweep) / 0.1))
  let d = ''
  for (let i = 0; i <= n; i++) {
    const a = from + (sweep * i) / n
    d += `${i ? 'L' : 'M'}${sx(at[0] + r * Math.cos(a)).toFixed(2)},${sy(at[1] + r * Math.sin(a)).toFixed(2)}`
  }
  return <path d={d} className="fill-none" style={{ stroke: `var(--${series})` }} strokeWidth={width} markerEnd={arrow ? `url(#${markerId}-${series})` : undefined} />
}

/**
 * A handle the reader moves around a circle of radius `radius` centred on the origin (pointer drag, or arrow keys:
 * Left/Down = −`step`°, Right/Up = +`step`°, Shift = `shiftStep`°). The angle is in degrees, kept in [0, 360).
 * Pointer positions are rounded to `snap` degrees.
 */
export function CircleHandle({
  angle,
  onChange,
  label,
  radius = 1,
  series = 'lib-c1',
  step = 1,
  shiftStep = 15,
  snap = 1,
}: {
  angle: number
  onChange: (deg: number) => void
  label: string
  radius?: number
  series?: Series | 'lib-ink'
  step?: number
  shiftStep?: number
  snap?: number
}) {
  const { sx, sy, inv } = usePlane()
  const dragging = useRef(false)
  const [focus, setFocus] = useState(false)
  const wrap = (deg: number) => Number((((deg % 360) + 360) % 360).toFixed(6))
  const rad = (angle * Math.PI) / 180
  const cx = sx(radius * Math.cos(rad))
  const cy = sy(radius * Math.sin(rad))
  const fromPointer = (e: PointerEvent<SVGElement>): number => {
    const svg = (e.currentTarget as SVGElement).ownerSVGElement!
    const r = svg.getBoundingClientRect()
    const [px, py] = inv(e.clientX - r.left, e.clientY - r.top)
    return wrap(Math.round(((Math.atan2(py, px) * 180) / Math.PI) / snap) * snap)
  }
  const onKey = (e: KeyboardEvent<SVGGElement>) => {
    const k = e.shiftKey ? shiftStep : step
    const delta = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? k : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -k : 0
    if (!delta) return
    e.preventDefault()
    onChange(wrap(angle + delta))
  }
  return (
    <g
      tabIndex={0}
      role="slider"
      aria-label={`${label}: drag around the circle, or use arrow keys`}
      aria-valuemin={0}
      aria-valuemax={360}
      aria-valuenow={Number(angle.toFixed(1))}
      aria-valuetext={`${fmt(angle, 1)} degrees`}
      onKeyDown={onKey}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      className="cursor-grab outline-none active:cursor-grabbing"
      onPointerDown={(e) => {
        dragging.current = true
        ;(e.currentTarget as SVGGElement).setPointerCapture(e.pointerId)
        onChange(fromPointer(e))
      }}
      onPointerMove={(e) => {
        if (dragging.current) onChange(fromPointer(e))
      }}
      onPointerUp={() => {
        dragging.current = false
      }}
    >
      <circle cx={cx} cy={cy} r={16} className="fill-transparent" />
      <circle cx={cx} cy={cy} r={focus ? 9 : 7} style={{ fill: `var(--${series})`, stroke: focus ? 'var(--color-focus)' : 'var(--color-paper)' }} strokeWidth={focus ? 3 : 2} />
    </g>
  )
}
