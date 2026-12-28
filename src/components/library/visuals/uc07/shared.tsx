import { useId, type ComponentProps, type ReactNode } from 'react'
import { Figure } from '@/components/long-form/chart-kit'
import { StrictSliderField, usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'
import { clipLine } from '@/components/library/geometry'

export { LegendList, Lines, Panel, PanelGrid } from '../uc01/shared'
export { SelectField } from '../uc02/shared'

/** Figure wrapper for UC07: formal models unless `synthesis` is set (spreadsheet layouts). */
export function Fig({
  id,
  number,
  kind = 'Figure',
  title,
  note,
  synthesis,
  children,
}: {
  id: string
  number: string
  kind?: 'Figure' | 'Interactive'
  title: string
  note: ReactNode
  synthesis?: boolean
  children: ReactNode
}) {
  return (
    <Figure idPrefix={`uc07-${id}`} number={number} kind={kind} title={title} evidence={[synthesis ? 'SYNTHESIS' : 'FORMAL MODEL']} note={note}>
      {children}
    </Figure>
  )
}

/** Diagonal hatching over a polygon given in data coordinates, inside a <Plane> (the pattern is unique per instance). */
export function HatchPoly({ pts, series = 'lib-c4', gap = 7, opacity = 0.55 }: { pts: Vec2[]; series?: Series | 'lib-ink'; gap?: number; opacity?: number }) {
  const { sx, sy } = usePlane()
  const pid = useId().replace(/:/g, '')
  return (
    <g>
      <defs>
        <pattern id={`${pid}-h`} width={gap} height={gap} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={gap} style={{ stroke: `var(--${series})`, opacity }} strokeWidth={1.5} />
        </pattern>
      </defs>
      <polygon points={pts.map((p) => `${sx(p[0])},${sy(p[1])}`).join(' ')} fill={`url(#${pid}-h)`} stroke="none" />
    </g>
  )
}

/** Open-ended filled polygon with a fading edge (regions that continue beyond the plotting window). */
export function FadePoly({ pts, series = 'lib-c1', opacity = 0.16 }: { pts: Vec2[]; series?: Series; opacity?: number }) {
  const { sx, sy } = usePlane()
  return <polygon points={pts.map((p) => `${sx(p[0])},${sy(p[1])}`).join(' ')} style={{ fill: `var(--${series})`, fillOpacity: opacity, stroke: 'none' }} />
}

/** Filled dot in a series colour (the kit's Dot only takes a class name). */
export function SDot({ at, series, r = 4, ring }: { at: Vec2; series: Series; r?: number; ring?: boolean }) {
  const { sx, sy } = usePlane()
  return (
    <circle
      cx={sx(at[0])}
      cy={sy(at[1])}
      r={r}
      style={ring ? { fill: 'var(--color-paper)', stroke: `var(--${series})` } : { fill: `var(--${series})`, stroke: 'var(--color-paper)' }}
      strokeWidth={ring ? 2 : 1.5}
    />
  )
}

/**
 * Infinite line p + t·d clipped to the plane with a custom dash pattern, colour (series or neutral ink) and an
 * optional label on the visible part at fraction `labelAt` of the clipped segment.
 */
export function CLine({
  p,
  d,
  series,
  width = 1.75,
  dash,
  opacity,
  label,
  labelAt = 0.5,
  labelOffset = [6, -6],
  labelAnchor = 'start',
}: {
  p: Vec2
  d: Vec2
  /** Series colour; omitted = neutral dark ink. */
  series?: Series
  width?: number
  dash?: string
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
  const colour = series ? `var(--${series})` : 'var(--color-ink)'
  const at: Vec2 = [a[0] + (b[0] - a[0]) * labelAt, a[1] + (b[1] - a[1]) * labelAt]
  return (
    <g>
      <line x1={sx(a[0])} y1={sy(a[1])} x2={sx(b[0])} y2={sy(b[1])} style={{ stroke: colour, opacity }} strokeWidth={width} strokeDasharray={dash} />
      {label ? (
        <text x={sx(at[0]) + labelOffset[0]} y={sy(at[1]) + labelOffset[1]} textAnchor={labelAnchor} className="text-[12px] font-semibold" style={{ fill: colour }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
          {label}
        </text>
      ) : null}
    </g>
  )
}

/** A small × marker (infeasible plan) in a series colour. */
export function CrossMark({ at, series = 'lib-c3', size = 7 }: { at: Vec2; series?: Series; size?: number }) {
  const { sx, sy } = usePlane()
  const x = sx(at[0])
  const y = sy(at[1])
  return (
    <g style={{ stroke: `var(--${series})` }} strokeWidth={2.5} strokeLinecap="round">
      <line x1={x - size} y1={y - size} x2={x + size} y2={y + size} />
      <line x1={x - size} y1={y + size} x2={x + size} y2={y - size} />
    </g>
  )
}


/**
 * SliderField that rejects typed values outside [min, max] with a worded message (never a silent clamp); `name` is
 * the label. Used by the chapter 10–12 interactives.
 */
export function NumField(props: Omit<ComponentProps<typeof StrictSliderField>, "name">) {
  return <StrictSliderField name={props.label} {...props} />
}
