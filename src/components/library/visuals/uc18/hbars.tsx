import { ChartPlot, HaloText, seriesColour, type ChartColour } from '@/components/library/prob-kit'
import { wrapWords } from '../uc13/draw'

/**
 * Horizontal grouped bars with a zero line, for signed values (growth rates). Group g occupies one band of the y axis:
 * a label row (the category, printed above its bars so it never collides with a negative bar), then one bar per series.
 * Value labels sit at the bar end when they fit in the plot, otherwise inside the bar end or beside the zero line.
 * A value of exactly 0 is drawn as a short tick so it stays visible. `separatorAfter` draws a thin rule between blocks.
 */
export interface HGroup {
  label: string
  values: number[]
}

const txtW = (s: string): number => s.length * 6.4

export function HGroupedBars({
  groups,
  series,
  domain,
  xTicks,
  xLabel,
  label,
  format,
  separatorAfter,
  rowH = 17,
}: {
  groups: HGroup[]
  series: ChartColour[]
  domain: [number, number]
  xTicks: number[]
  xLabel: string
  label: string
  format: (v: number) => string
  separatorAfter?: number
  rowH?: number
}) {
  const n = series.length
  const band = 20 + n * rowH + 10
  const top = 6
  return (
    <ChartPlot
      x={domain}
      y={[0, 1]}
      xTicks={xTicks}
      yTicks={[]}
      xFormat={(v) => String(v).replace('-', '−')}
      xLabel={xLabel}
      label={label}
      height={() => top + groups.length * band + 54}
    >
      {(c) => {
        const chars = Math.max(10, Math.floor((c.box.r - c.box.l - 8) / 6.4))
        const x0 = c.sx(0)
        return (
          <g>
            <line x1={x0} x2={x0} y1={c.box.t} y2={c.box.b} className="stroke-ink" strokeWidth={1.5} />
            {groups.map((g, gi) => {
              const y = c.box.t + top + gi * band
              return (
                <g key={gi}>
                  <HaloText x={c.box.l + 4} y={y + 13} size={11} bold>
                    {wrapWords(g.label, chars)[0]}
                  </HaloText>
                  {g.values.map((v, k) => {
                    const ry = y + 20 + k * rowH
                    const bx = c.sx(v)
                    const l = Math.min(x0, bx)
                    const w = Math.abs(bx - x0)
                    const text = format(v)
                    const tw = txtW(text)
                    let tx: number
                    let anchor: 'start' | 'end'
                    if (v >= 0) {
                      const fits = bx + 5 + tw <= c.box.r
                      tx = fits ? bx + 5 : Math.max(bx - 5, x0 + tw + 8)
                      anchor = fits ? 'start' : 'end'
                    } else {
                      const fits = bx - 5 - tw >= c.box.l
                      tx = fits ? bx - 5 : x0 + 6
                      anchor = fits ? 'end' : 'start'
                    }
                    return (
                      <g key={k}>
                        <rect x={l} y={ry} width={Math.max(3, w)} height={rowH - 4} style={{ fill: seriesColour(series[k]), fillOpacity: 0.85, stroke: seriesColour(series[k]) }} strokeWidth={1} />
                        <HaloText x={tx} y={ry + rowH - 6} anchor={anchor} size={11} bold>
                          {text}
                        </HaloText>
                      </g>
                    )
                  })}
                  {separatorAfter !== undefined && gi === separatorAfter ? <line x1={c.box.l} x2={c.box.r} y1={y + band - 3} y2={y + band - 3} className="stroke-ink-muted" strokeWidth={1} strokeDasharray="4 3" /> : null}
                </g>
              )
            })}
          </g>
        )
      }}
    </ChartPlot>
  )
}
