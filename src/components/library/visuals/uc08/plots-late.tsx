/**
 * Drawing helpers for UC08 chapters 19–21 (inside a viz-kit <Plane>): stems, filled bars, an auto-scaled tick list,
 * and a step-style (horizontal-then-vertical) series. Pure data → SVG; no figure logic here.
 */
import { Poly, usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'

const col = (s: Series | 'lib-ink') => `var(--${s})`

/** Vertical stems from `base` to each point with a round head; `dx` shifts the stems sideways (data units) to separate two series. */
export function Stems({ pts, series, base = 0, r = 3, width = 1.5, dx = 0 }: { pts: Vec2[]; series: Series; base?: number; r?: number; width?: number; dx?: number }) {
  const { sx, sy } = usePlane()
  return (
    <g style={{ stroke: col(series), fill: col(series) }} strokeWidth={width}>
      {pts.map((p, i) => (
        <g key={i}>
          <line x1={sx(p[0] + dx)} x2={sx(p[0] + dx)} y1={sy(base)} y2={sy(p[1])} />
          <circle cx={sx(p[0] + dx)} cy={sy(p[1])} r={r} stroke="none" />
        </g>
      ))}
    </g>
  )
}

/** Filled bars centred on x_i from `base` to y_i, `halfWidth` in data units. */
export function Bars({ pts, series, base = 0, halfWidth = 0.35, opacity = 0.75 }: { pts: Vec2[]; series: Series | 'lib-ink'; base?: number; halfWidth?: number; opacity?: number }) {
  return (
    <>
      {pts.map((p, i) => (
        <Poly key={i} pts={[[p[0] - halfWidth, base], [p[0] + halfWidth, base], [p[0] + halfWidth, p[1]], [p[0] - halfWidth, p[1]]]} series={series} opacity={opacity} width={0} />
      ))}
    </>
  )
}
