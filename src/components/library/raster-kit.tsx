import { useMemo, type ReactNode } from 'react'
import { useContainerWidth } from '@/components/long-form/chart-kit'
import { usePlane, type Series, type Vec2 } from './viz-kit'
import { useDeclutter } from './declutter'

/**
 * Generic drawing primitives for sampled data:
 *  - `BarChart`: bars over positions 1…n (signed or not, linear or log axis, optional outline / ghost / error gaps);
 *  - `Raster`: a grid of coloured cells (images, heat maps) with optional outlined and labelled cells;
 *  - `grey` / `diverging`: value → colour helpers for `Raster`;
 *  - `CurveArrow`: a curved arrow between two points inside a <Plane> (mapping arrows in schematics).
 * Colours come from the series variables and design tokens; pure greys are used only to encode pixel intensity.
 */

export type BarColour = Series | 'lib-ink' | 'muted'
const colourOf = (s: BarColour): string => (s === 'muted' ? 'var(--color-ink-muted)' : `var(--${s})`)

export interface Bar {
  value: number
  series: BarColour
  /** Fill opacity (default 0.85). */
  opacity?: number
  /** Tooltip text; also gives the bar a full-height hover target (so values too small to draw stay inspectable). */
  title?: string
}

/**
 * Bar chart over positions `first … first + n − 1`. `yDomain` and `yTicks` are explicit (nothing is guessed).
 * With `log`, `yDomain` must be positive; bars with value ≤ 0 are omitted. `outline` draws a hollow bar behind each
 * bar (the original signal), `ghost` a dashed marker (a second approximation), `gaps` short vertical segments between
 * `outline` and the bar (the error).
 */
export function BarChart({
  bars,
  yDomain,
  yTicks,
  label,
  height = 150,
  first = 1,
  log = false,
  outline,
  outlineSeries = 'lib-c1',
  ghost,
  ghostSeries = 'lib-c3',
  gaps,
  xTickEvery = 1,
  title,
  xLabels,
  vlines,
}: {
  bars: Bar[]
  yDomain: [number, number]
  yTicks: number[]
  label: string
  height?: number
  first?: number
  log?: boolean
  outline?: number[]
  outlineSeries?: BarColour
  ghost?: number[]
  ghostSeries?: BarColour
  gaps?: boolean
  xTickEvery?: number
  title?: string
  /** Text label under each bar (empty string = no label), replacing the numeric position labels. */
  xLabels?: string[]
  /** Dashed vertical reference lines at positions in bar units (same scale as `first`; fractional allowed). */
  vlines?: { at: number; label: string }[]
}) {
  const [ref, width] = useContainerWidth(320)
  const pad = { l: 40, r: 8, t: title ? 20 : 8, b: 22 }
  const innerW = Math.max(120, width - pad.l - pad.r)
  const innerH = height - pad.t - pad.b
  const n = bars.length
  const tr = (v: number) => (log ? Math.log10(v) : v)
  const lo = tr(yDomain[0])
  const hi = tr(yDomain[1])
  const y = (v: number) => pad.t + (1 - (tr(Math.max(v, log ? yDomain[0] : -Infinity)) - lo) / (hi - lo)) * innerH
  const slot = innerW / n
  const barW = Math.max(2, slot * 0.7)
  const cx = (i: number) => pad.l + slot * (i + 0.5)
  const zeroY = y(Math.max(yDomain[0], Math.min(yDomain[1], 0)))
  const fmtT = (v: number) => (Math.abs(v) >= 1000 ? v.toLocaleString('en-US') : String(Number(v.toFixed(4)))).replace('-', '−')
  // Numeric position labels are thinned so neighbours never touch (about 7 px per digit plus a gap).
  const digits = String(first + n - 1).length
  const every = xLabels ? xTickEvery : Math.max(xTickEvery, Math.ceil((digits * 7 + 8) / slot))
  const ticksX = useMemo(
    () => bars.map((_, i) => i).filter((i) => (xLabels ? (xLabels[i] ?? '') !== '' : (first + i - 1) % every === 0 || i === 0)),
    [bars, first, every, xLabels],
  )
  useDeclutter(ref)
  return (
    <div ref={ref} className="lib-viz w-full min-w-0">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="block max-w-full select-none">
        {title ? (
          <text x={pad.l} y={12} className="fill-ink text-[12px] font-semibold">
            {title}
          </text>
        ) : null}
        <g className="stroke-line" strokeWidth={1}>
          {yTicks.map((t) => (
            <line key={t} x1={pad.l} x2={pad.l + innerW} y1={y(t)} y2={y(t)} />
          ))}
        </g>
        <g className="fill-ink-muted text-[11px]">
          {yTicks.map((t) => (
            <text key={t} data-tick x={pad.l - 5} y={y(t) + 4} textAnchor="end">
              {fmtT(t)}
            </text>
          ))}
          {ticksX.map((i) => (
            <text key={i} data-tick x={cx(i)} y={height - 6} textAnchor="middle">
              {xLabels ? xLabels[i] : first + i}
            </text>
          ))}
        </g>
        {bars.map((b, i) => {
          const hit = b.title ? (
            <rect key={`h${i}`} x={cx(i) - slot / 2} y={pad.t} width={slot} height={innerH} fill="transparent">
              <title>{b.title}</title>
            </rect>
          ) : null
          if ((log && !(b.value > 0)) || b.value === 0) return hit
          const top = y(b.value)
          return <rect key={i} x={cx(i) - barW / 2} y={Math.min(top, zeroY)} width={barW} height={Math.max(0.5, Math.abs(zeroY - top))} style={{ fill: colourOf(b.series), fillOpacity: b.opacity ?? 0.85 }} />
        })}
        {outline
          ? outline.map((v, i) => (
              <rect key={`o${i}`} x={cx(i) - barW / 2} y={Math.min(y(v), zeroY)} width={barW} height={Math.max(0.5, Math.abs(zeroY - y(v)))} style={{ fill: 'none', stroke: colourOf(outlineSeries) }} strokeWidth={1.5} />
            ))
          : null}
        {ghost
          ? ghost.map((v, i) => <line key={`g${i}`} x1={cx(i) - barW / 2} x2={cx(i) + barW / 2} y1={y(v)} y2={y(v)} style={{ stroke: colourOf(ghostSeries) }} strokeWidth={2.5} strokeDasharray="4 2" />)
          : null}
        {gaps && outline
          ? outline.map((v, i) => (Math.abs(v - bars[i].value) > 1e-9 ? <line key={`e${i}`} x1={cx(i)} x2={cx(i)} y1={y(v)} y2={y(bars[i].value)} style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2} /> : null))
          : null}
        {vlines?.map((v) => {
          const x = pad.l + slot * (v.at - first + 0.5)
          return (
            <g key={v.label}>
              <line x1={x} x2={x} y1={pad.t} y2={pad.t + innerH} className="stroke-ink-muted" strokeWidth={1.5} strokeDasharray="5 4" />
              <text x={x + 4 > pad.l + innerW - 30 ? x - 4 : x + 4} y={pad.t + 11} textAnchor={x + 4 > pad.l + innerW - 30 ? 'end' : 'start'} className="fill-ink text-[11px]" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
                {v.label}
              </text>
            </g>
          )
        })}
        <line x1={pad.l} x2={pad.l + innerW} y1={zeroY} y2={zeroY} className="stroke-ink-muted" strokeWidth={1.25} />
      </svg>
    </div>
  )
}

export interface RasterCell {
  fill: string
  text?: string
  /** Outline colour (stroke 2.5) drawn inside the cell. */
  outline?: BarColour
  /** Draw the text in ink on a dark fill, etc. */
  textClass?: string
}

/**
 * A rows × cols grid of coloured cells rendered as one SVG that fills its container (square cells).
 * `border` draws thin cell borders (pixel boundaries / heat-map cells). Text inside cells needs cells ≥ ~26 px.
 */
export function Raster({ cells, label, maxWidth = 360, border = false, caption }: { cells: RasterCell[][]; label: string; maxWidth?: number; border?: boolean; caption?: ReactNode }) {
  const [ref, width] = useContainerWidth(maxWidth)
  const rows = cells.length
  const cols = cells[0]?.length ?? 1
  const w = Math.max(60, Math.min(width, maxWidth))
  const s = w / cols
  return (
    <div ref={ref} className="lib-viz w-full min-w-0">
      <svg width={w} height={Math.round(s * rows)} viewBox={`0 0 ${w} ${s * rows}`} role="img" aria-label={label} className="block max-w-full select-none" shapeRendering={border ? undefined : 'crispEdges'}>
        {cells.map((row, i) =>
          row.map((c, j) => (
            <g key={`${i},${j}`}>
              <rect x={j * s} y={i * s} width={s + (border ? 0 : 0.4)} height={s + (border ? 0 : 0.4)} style={{ fill: c.fill }} className={border ? 'stroke-line' : undefined} strokeWidth={border ? 1 : 0} />
              {c.outline ? <rect x={j * s + 1.5} y={i * s + 1.5} width={s - 3} height={s - 3} style={{ fill: 'none', stroke: colourOf(c.outline) }} strokeWidth={2.5} /> : null}
              {c.text ? <title>{c.text}</title> : null}
              {c.text && c.text.length * 6.4 + 4 <= s ? (
                <text x={j * s + s / 2} y={i * s + s / 2 + 4} textAnchor="middle" className={c.textClass ?? 'fill-ink text-[11px]'}>
                  {c.text}
                </text>
              ) : null}
            </g>
          )),
        )}
      </svg>
      {caption ? <div className="mt-1">{caption}</div> : null}
    </div>
  )
}

/** Greyscale for pixel intensity v in [0, 1] (0 black, 1 white); values outside are clipped (display only). */
export function grey(v: number, lo = 0, hi = 1): string {
  const t = Number.isFinite(v) ? Math.min(1, Math.max(0, (v - lo) / (hi - lo))) : 0
  return `hsl(0 0% ${(t * 100).toFixed(1)}%)`
}

/**
 * Diverging colour: 0 → `neutral`, +range → series c1, −range → series c2 (mixed in sRGB). `power` < 1 lifts small
 * magnitudes (e.g. 0.5 for a square-root scale). Non-finite → neutral.
 */
export function diverging(v: number, range: number, neutral = 'hsl(0 0% 50%)', power = 1): string {
  if (!Number.isFinite(v) || !(range > 0)) return neutral
  const t = Math.min(1, Math.abs(v) / range) ** power
  const colour = v >= 0 ? 'var(--lib-c1)' : 'var(--lib-c2)'
  return `color-mix(in srgb, ${colour} ${(t * 100).toFixed(1)}%, ${neutral})`
}

/**
 * A curved arrow from `from` to `to` inside a <Plane>: a quadratic Bézier bowed to the left of the direction of travel
 * by `bend` plane units (negative = right), with an arrowhead at `to` and an optional label at the middle of the curve
 * (pixel `labelOffset`). Colours: ink-muted unless `series`.
 */
export function CurveArrow({ from, to, bend = 1, series, label, labelOffset = [0, -6], width = 1.5, dashed }: { from: Vec2; to: Vec2; bend?: number; series?: Series | 'lib-ink'; label?: ReactNode; labelOffset?: Vec2; width?: number; dashed?: boolean }) {
  const { sx, sy } = usePlane()
  const dx = to[0] - from[0]
  const dy = to[1] - from[1]
  const n = Math.hypot(dx, dy)
  if (n < 1e-9) return null
  const mid: Vec2 = [(from[0] + to[0]) / 2 - (dy / n) * bend, (from[1] + to[1]) / 2 + (dx / n) * bend]
  const ctrl: Vec2 = [2 * mid[0] - (from[0] + to[0]) / 2, 2 * mid[1] - (from[1] + to[1]) / 2]
  const colour = series ? `var(--${series})` : 'var(--color-ink-muted)'
  const p = (q: Vec2) => `${sx(q[0]).toFixed(2)},${sy(q[1]).toFixed(2)}`
  // Arrowhead from the tangent at the end (to − ctrl).
  const tx = sx(to[0]) - sx(ctrl[0])
  const ty = sy(to[1]) - sy(ctrl[1])
  const tn = Math.hypot(tx, ty) || 1
  const ux = tx / tn
  const uy = ty / tn
  const S = 9
  const head = `${sx(to[0])},${sy(to[1])} ${sx(to[0]) - S * ux + 0.42 * S * uy},${sy(to[1]) - S * uy - 0.42 * S * ux} ${sx(to[0]) - S * ux - 0.42 * S * uy},${sy(to[1]) - S * uy + 0.42 * S * ux}`
  return (
    <g>
      <path d={`M${p(from)} Q${p(ctrl)} ${p(to)}`} className="fill-none" style={{ stroke: colour }} strokeWidth={width} strokeDasharray={dashed ? '5 4' : undefined} />
      <polygon points={head} style={{ fill: colour }} />
      {label ? (
        <text x={sx(mid[0]) + labelOffset[0]} y={sy(mid[1]) + labelOffset[1]} textAnchor="middle" className="fill-ink text-[12px]" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
          {label}
        </text>
      ) : null}
    </g>
  )
}
