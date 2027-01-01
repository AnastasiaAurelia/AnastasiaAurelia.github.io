import { usePlane } from '@/components/library/viz-kit'

export interface AxisTick {
  v: number
  label: string
}

/**
 * Grid, frame and custom tick labels for a viz-kit <Plane bare clip={false}> over the data rectangle x × y (the
 * Plane domain may be larger to leave room for right-hand labels). Used where tick labels are not plain numbers
 * (multiples of π, a logarithmic axis, a scope graticule) or where a second label row / right-hand axis is needed.
 * Labels carry `data-tick`, so the kit's label declutter treats them as fixed obstacles.
 */
export function Axes({
  x,
  y,
  xTicks,
  yTicks,
  xTicks2,
  yTicksR,
  xLabel,
  yLabel,
  xGrid,
  yGrid,
  yAt,
  zeroAxes,
}: {
  x: [number, number]
  y: [number, number]
  xTicks: AxisTick[]
  yTicks: AxisTick[]
  /** Second label row under the x axis (e.g. the same positions in μs). */
  xTicks2?: AxisTick[]
  /** Labels for a right-hand axis, in the left axis's coordinates. */
  yTicksR?: AxisTick[]
  xLabel?: string
  yLabel?: string
  /** Extra grid positions without labels (minor graticule). */
  xGrid?: number[]
  yGrid?: number[]
  /** x coordinate at which the left-hand y labels are anchored (default: the left edge). */
  yAt?: number
  /** Draw the lines x = 0 and y = 0 (complex plane). */
  zeroAxes?: boolean
}) {
  const { sx, sy } = usePlane()
  const [x0, x1] = x
  const [y0, y1] = y
  // Thin the label rows so neighbouring labels never touch (grid lines keep every tick).
  const thin = (ts: AxisTick[], gap: number) => {
    const out: AxisTick[] = []
    let last = -Infinity
    for (const t of [...ts].sort((a, b) => a.v - b.v)) {
      if (sx(t.v) - last >= gap) {
        out.push(t)
        last = sx(t.v)
      }
    }
    return out
  }
  return (
    <g>
      <g className="stroke-line" strokeWidth={1}>
        {(xGrid ?? []).map((v) => (
          <line key={`mx${v}`} x1={sx(v)} x2={sx(v)} y1={sy(y0)} y2={sy(y1)} opacity={0.5} />
        ))}
        {(yGrid ?? []).map((v) => (
          <line key={`my${v}`} y1={sy(v)} y2={sy(v)} x1={sx(x0)} x2={sx(x1)} opacity={0.5} />
        ))}
        {xTicks.map((t) => (
          <line key={`gx${t.v}`} x1={sx(t.v)} x2={sx(t.v)} y1={sy(y0)} y2={sy(y1)} />
        ))}
        {yTicks.map((t) => (
          <line key={`gy${t.v}`} y1={sy(t.v)} y2={sy(t.v)} x1={sx(x0)} x2={sx(x1)} />
        ))}
      </g>
      {zeroAxes ? (
        <g className="stroke-ink-muted" strokeWidth={1.25}>
          <line x1={sx(x0)} x2={sx(x1)} y1={sy(0)} y2={sy(0)} />
          <line x1={sx(0)} x2={sx(0)} y1={sy(y0)} y2={sy(y1)} />
        </g>
      ) : null}
      <rect x={sx(x0)} y={sy(y1)} width={sx(x1) - sx(x0)} height={sy(y0) - sy(y1)} className="fill-none stroke-ink-muted" strokeWidth={1.25} />
      <g className="fill-ink-muted text-[11px]">
        {thin(xTicks, 34).map((t) => (
          <text key={`tx${t.v}`} data-tick x={sx(t.v)} y={sy(y0) + 14} textAnchor="middle">
            {t.label}
          </text>
        ))}
        {thin(xTicks2 ?? [], 44).map((t) => (
          <text key={`t2${t.v}`} data-tick x={sx(t.v)} y={sy(y0) + 27} textAnchor="middle">
            {t.label}
          </text>
        ))}
        {yTicks.map((t) => (
          <text key={`ty${t.v}`} data-tick x={sx(yAt ?? x0) - 5} y={sy(t.v) + 4} textAnchor="end">
            {t.label}
          </text>
        ))}
        {(yTicksR ?? []).map((t) => (
          <text key={`tr${t.v}`} data-tick x={sx(x1) + 5} y={sy(t.v) + 4} textAnchor="start">
            {t.label}
          </text>
        ))}
      </g>
      <g className="fill-ink-muted text-[12px] italic">
        {xLabel ? (
          <text data-tick x={sx(x1) - 2} y={sy(y0) - 6} textAnchor="end">
            {xLabel}
          </text>
        ) : null}
        {yLabel ? (
          <text data-tick x={sx(x0) + 6} y={sy(y1) + 13} textAnchor="start">
            {yLabel}
          </text>
        ) : null}
      </g>
    </g>
  )
}
