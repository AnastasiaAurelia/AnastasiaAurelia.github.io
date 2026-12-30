import type { ReactNode } from 'react'
import { useContainerWidth } from '@/components/long-form/chart-kit'
import { seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { useDeclutter } from '@/components/library/declutter'
import { fmtTick } from '@/components/library/viz-kit'

/**
 * Stacked panels with ONE shared horizontal axis in a single <svg>, so that guides can run from one panel into the
 * next (the drop lines of the demand-derivation figures). Each panel has its own vertical scale; the contexts handed
 * to `children` use absolute pixel positions inside the shared svg, so <Lbl>, <Trace>, <ChartMarker> etc. work as in
 * <ChartPlot>. Use <Link> for a segment between two different panels.
 */
export interface StackPanel {
  y: [number, number]
  yTicks: number[]
  yLabel?: string
}

const PAD = { l: 62, r: 14, t: 12, gap: 34, bottom: 48 }

export function StackedPlot({
  x,
  xTicks,
  xLabel,
  panels,
  heights,
  label,
  children,
}: {
  x: [number, number]
  xTicks: number[] | ((width: number) => number[])
  xLabel: string
  panels: StackPanel[]
  /** Plot-area height (px) of each panel as a function of the measured width. */
  heights: (width: number) => number[]
  label: string
  children: (cs: ChartCtx[]) => ReactNode
}) {
  const [ref, width] = useContainerWidth(560)
  useDeclutter(ref)
  const hs = heights(width)
  const total = PAD.t + hs.reduce((s, h) => s + h, 0) + PAD.gap * (panels.length - 1) + PAD.bottom
  const iw = Math.max(100, width - PAD.l - PAD.r)
  const sx = (v: number) => PAD.l + ((v - x[0]) / (x[1] - x[0])) * iw
  const xt = typeof xTicks === 'function' ? xTicks(width) : xTicks
  let top = PAD.t
  const ctxs: ChartCtx[] = panels.map((p, i) => {
    const t = top
    const b = t + hs[i]
    top = b + PAD.gap
    return { sx, sy: (v: number) => t + (1 - (v - p.y[0]) / (p.y[1] - p.y[0])) * hs[i], box: { l: PAD.l, r: PAD.l + iw, t, b }, width, height: total }
  })
  return (
    <div ref={ref} className="lib-viz w-full min-w-0">
      <svg width={width} height={total} viewBox={`0 0 ${width} ${total}`} role="img" aria-label={label} className="block max-w-full select-none">
        {panels.map((p, i) => {
          const c = ctxs[i]
          return (
            <g key={i}>
              <g className="stroke-line" strokeWidth={1}>
                {p.yTicks.map((t) => (
                  <line key={`gy${t}`} x1={c.box.l} x2={c.box.r} y1={c.sy(t)} y2={c.sy(t)} />
                ))}
              </g>
              <g className="stroke-ink-muted" strokeWidth={1.25}>
                <line x1={c.box.l} x2={c.box.r} y1={c.box.b} y2={c.box.b} />
                <line x1={c.box.l} x2={c.box.l} y1={c.box.t} y2={c.box.b} />
              </g>
              <g className="fill-ink-muted text-[11px]">
                {xt.map((t) => (
                  <text key={`tx${t}`} x={sx(t)} y={c.box.b + 15} textAnchor="middle">
                    {fmtTick(t)}
                  </text>
                ))}
                {p.yTicks.map((t) => (
                  <text key={`ty${t}`} x={c.box.l - 6} y={c.sy(t) + 4} textAnchor="end">
                    {fmtTick(t)}
                  </text>
                ))}
              </g>
              {p.yLabel ? (
                <text className="fill-ink-muted text-[12px]" transform={`translate(13 ${(c.box.t + c.box.b) / 2}) rotate(-90)`} textAnchor="middle">
                  {p.yLabel}
                </text>
              ) : null}
            </g>
          )
        })}
        <text className="fill-ink-muted text-[12px]" x={(PAD.l + PAD.l + iw) / 2} y={total - 6} textAnchor="middle">
          {xLabel}
        </text>
        {children(ctxs)}
      </svg>
    </div>
  )
}

/** Straight segment between a data point of one panel and a data point of another (or the same) panel. */
export function Link({ a, ca, b, cb, series = 'muted', width = 1.25, dashed = true, dotted }: { a: [number, number]; ca: ChartCtx; b: [number, number]; cb: ChartCtx; series?: ChartColour; width?: number; dashed?: boolean; dotted?: boolean }) {
  return <line x1={ca.sx(a[0])} y1={ca.sy(a[1])} x2={cb.sx(b[0])} y2={cb.sy(b[1])} style={{ stroke: seriesColour(series) }} strokeWidth={width} strokeDasharray={dotted ? '2 4' : dashed ? '6 5' : undefined} strokeLinecap={dotted ? 'round' : undefined} />
}
