import { useId, type ReactNode } from 'react'
import { ChartPlot, seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { HatchDef } from '../uc11/draw'
import { Arr, num } from './shared'

/** Drawing helpers shared by UC13 chapters 4–6 (pixel-scale <ChartPlot> children). */

/** Greedy word wrap by character budget. */
export function wrapWords(text: string, maxChars: number): string[] {
  const out: string[] = []
  let line = ''
  for (const w of text.split(' ')) {
    if (line && (line + ' ' + w).length > maxChars) {
      out.push(line)
      line = w
    } else line = line ? line + ' ' + w : w
  }
  if (line) out.push(line)
  return out
}

/**
 * Category labels under the bars of a <ChartPlot> whose x domain puts category i at x = i (draw the plot with
 * `xTicks={[]}` and `padBottom` ≈ 14 × lines). Labels wrap to the slot width so they never collide (≥ 11 px).
 */
export function CatLabels({ c, labels, firstX = 0 }: { c: ChartCtx; labels: string[]; firstX?: number }) {
  const slot = Math.abs(c.sx(firstX + 1) - c.sx(firstX))
  const maxChars = Math.max(4, Math.floor((slot - 4) / 6.2))
  return (
    <g className="fill-ink-muted text-[11px]">
      {labels.map((l, i) => (
        <text key={i} textAnchor="middle" x={c.sx(firstX + i)} y={c.box.b + 15}>
          {wrapWords(l, maxChars).map((ln, k) => (
            <tspan key={k} x={c.sx(firstX + i)} dy={k === 0 ? 0 : 13}>
              {ln}
            </tspan>
          ))}
        </text>
      ))}
    </g>
  )
}

/** Number of text lines `CatLabels` needs for these labels at this slot width (to size `padBottom`). */
export function catLines(labels: string[], slotPx: number): number {
  const maxChars = Math.max(4, Math.floor((slotPx - 4) / 6.2))
  return Math.max(1, ...labels.map((l) => wrapWords(l, maxChars).length))
}

/** Double-headed vertical arrow between two data values at data x. */
export function DoubleArrow({ c, x, y0, y1, series = 'lib-c4', width = 1.75 }: { c: ChartCtx; x: number; y0: number; y1: number; series?: ChartColour; width?: number }) {
  const mid = (y0 + y1) / 2
  return (
    <g>
      <Arr c={c} from={[x, mid]} to={[x, y0]} series={series} width={width} />
      <Arr c={c} from={[x, mid]} to={[x, y1]} series={series} width={width} />
    </g>
  )
}

/** Stacked-bar segment (data x centre, width w) between two data values, optionally hatched, with a centred value label. */
export function Segment({
  c,
  x,
  w,
  from,
  to,
  series,
  hatchId,
  label,
  opacity = 0.85,
  outlineOnly,
  labelInk = true,
}: {
  c: ChartCtx
  x: number
  w: number
  from: number
  to: number
  series: ChartColour
  hatchId?: string
  label?: ReactNode
  opacity?: number
  outlineOnly?: boolean
  labelInk?: boolean
}) {
  const l = c.sx(x - w / 2)
  const r = c.sx(x + w / 2)
  const yTop = Math.min(c.sy(from), c.sy(to))
  const h = Math.abs(c.sy(to) - c.sy(from))
  const col = seriesColour(series)
  return (
    <g>
      <rect
        x={l}
        y={yTop}
        width={Math.max(1, r - l)}
        height={Math.max(0, h)}
        style={{ fill: outlineOnly ? 'none' : hatchId ? `url(#${hatchId})` : col, fillOpacity: hatchId || outlineOnly ? 1 : opacity, stroke: col }}
        strokeWidth={outlineOnly ? 2 : 1.25}
        strokeDasharray={outlineOnly ? '6 4' : undefined}
      />
      {label !== undefined && h >= 15 ? (
        <text x={(l + r) / 2} y={yTop + h / 2 + 4} textAnchor="middle" fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3.5} style={{ fill: labelInk ? 'var(--color-ink)' : col }}>
          {label}
        </text>
      ) : null}
    </g>
  )
}

/** Hook-free helper: a stable id for a hatch pattern plus its <defs> element. */
export function useHatch(series: ChartColour): { id: string; defs: ReactNode } {
  const id = `uc13h${useId().replace(/:/g, '')}`
  return { id, defs: <HatchDef id={id} series={series} /> }
}

/** A tint of a series colour that stays inside the design tokens (for shaded regions and dashed "ghost" lines). */
export const tint = (series: ChartColour, pct = 45): string => `color-mix(in oklab, ${seriesColour(series)} ${pct}%, transparent)`

/** Plain `ul` that lists every labelled mark of a figure in HTML (the SVG keeps only short labels at narrow widths). */
export function MarkList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-2 space-y-0.5 text-sm leading-snug text-ink">
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </ul>
  )
}

/** Wide-enough check used to switch inline SVG labels on (they are always repeated in HTML lists). */
export const isWide = (c: ChartCtx, px = 460): boolean => c.width >= px

/** Small text button in the style of the kit's Reset button (for presets such as "Perfect markets"). */
export function ActionButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="label-mono rounded-sm border border-line-strong px-3 py-1.5 text-ink-muted transition-colors hover:text-ink">
      {children}
    </button>
  )
}

export interface StackBar {
  label: string
  segs: { value: number; series: ChartColour; text?: string; opacity?: number }[]
}

/**
 * Vertical stacked bars on a <ChartPlot>: bar i sits at x = i (domain −0.6 … n − 0.4), segments stack from 0 in order,
 * each printed with `text` (default: its value to 3 decimals). Category labels wrap under the bars; `overlay` draws on
 * top in pixel space.
 */
export function StackedBars({
  bars,
  y,
  yTicks,
  yLabel,
  xLabel,
  label,
  barWidth = 0.6,
  padBottom = 42,
  height = (w) => Math.min(400, Math.max(300, w * 0.75)),
  overlay,
}: {
  bars: StackBar[]
  y: [number, number]
  yTicks: number[]
  yLabel: string
  xLabel?: string
  label: string
  barWidth?: number
  padBottom?: number
  height?: (w: number) => number
  overlay?: (c: ChartCtx) => ReactNode
}) {
  return (
    <ChartPlot x={[-0.6, bars.length - 0.4]} y={y} xTicks={[]} yTicks={yTicks} yLabel={yLabel} xLabel={xLabel} label={label} padBottom={padBottom} height={height}>
      {(c) => (
        <g>
          {bars.map((b, i) => {
            let base = 0
            return (
              <g key={i}>
                {b.segs.map((s, k) => {
                  const from = base
                  base += s.value
                  return <Segment key={k} c={c} x={i} w={barWidth} from={from} to={base} series={s.series} opacity={s.opacity} label={s.text ?? num(s.value, 3)} />
                })}
              </g>
            )
          })}
          <CatLabels c={c} labels={bars.map((b) => b.label)} />
          {overlay?.(c)}
        </g>
      )}
    </ChartPlot>
  )
}
