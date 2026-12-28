import { useId, useMemo, type ReactNode } from 'react'
import { useContainerWidth } from '@/components/long-form/chart-kit'
import { useDeclutter } from './declutter'
import { contourSegments, segmentsPath, type P2 } from './contour'
import { usePlane, type Series, type Vec2 } from './viz-kit'
import { makeView, type P3, type Quad3 } from './view3d'

/**
 * Painter's-algorithm 3-D scene (orthographic camera, see view3d.ts) rendered as one SVG: shaded surface quads,
 * curves and arrows lying on or in them, dots and text labels. Quads and line segments are depth-sorted together
 * (lines get a small bias so curves on a surface stay visible); dots and labels are drawn last. Colours come from
 * the series variables and design tokens only.
 */

export type ColourKey = Series | 'lib-ink' | 'muted'
const colourOf = (s: ColourKey): string => (s === 'muted' ? 'var(--color-ink-muted)' : `var(--${s})`)

export interface Scene3DLine {
  pts: P3[]
  series?: ColourKey
  width?: number
  dashed?: boolean
  opacity?: number
  /** Arrowhead at the end, or at both ends. */
  arrow?: 'end' | 'both'
  /** Draw before (under) every surface quad: floors and reference grids. */
  under?: boolean
}
export interface Scene3DDot {
  at: P3
  series?: Series | 'lib-ink'
  r?: number
  /** Hollow marker (paper-coloured centre, series-coloured ring). */
  open?: boolean
}
export interface Scene3DLabel {
  at: P3
  text: ReactNode
  series?: ColourKey
  anchor?: 'start' | 'middle' | 'end'
  /** Pixel offset from the projected point. */
  offset?: Vec2
  /** Only draw this label when the container is at least this wide (px); narrow figures keep the info in the legend. */
  minWidth?: number
}

interface Item {
  depth: number
  node: (key: string) => ReactNode
}

export function Scene3D({
  view,
  bounds,
  label,
  quads = [],
  quadSeries = 'lib-c3',
  /** Fill opacity [low, high] mapped over `shade` (heights) — or a single constant opacity. */
  quadOpacity = [0.12, 0.7],
  shade,
  quadStroke = 'line',
  lines = [],
  dots = [],
  labels = [],
  maxHeight = 360,
  aspectPad = 0,
}: {
  view: [number, number]
  /** Box that must stay on screen: [[x0, x1], [y0, y1], [z0, z1]]. */
  bounds: [[number, number], [number, number], [number, number]]
  label: string
  quads?: Quad3[]
  quadSeries?: Series
  quadOpacity?: number | [number, number]
  shade?: [number, number]
  quadStroke?: 'line' | 'muted' | 'none'
  lines?: Scene3DLine[]
  dots?: Scene3DDot[]
  labels?: Scene3DLabel[]
  maxHeight?: number
  /** Extra horizontal padding in px for wide labels. */
  aspectPad?: number
}) {
  const [ref, width] = useContainerWidth(520)
  useDeclutter(ref)
  const hatchId = `h${useId().replace(/:/g, '')}`
  const cam = useMemo(() => makeView(view[0], view[1]), [view])
  const geo = useMemo(() => {
    let x0 = Infinity
    let x1 = -Infinity
    let y0 = Infinity
    let y1 = -Infinity
    for (const x of bounds[0]) for (const y of bounds[1]) for (const z of bounds[2]) {
      const p = cam.project([x, y, z])
      x0 = Math.min(x0, p.x)
      x1 = Math.max(x1, p.x)
      y0 = Math.min(y0, p.y)
      y1 = Math.max(y1, p.y)
    }
    return { x0, x1, y0, y1 }
  }, [cam, bounds])
  // The label padding must never eat the drawing area: in a very narrow container (e.g. a half-width panel at a
  // 320 px viewport) cap it so the scale stays positive (a negative scale gave a negative SVG height).
  const padX = Math.min(18 + aspectPad, width * 0.22)
  const padY = 16
  const spanX = geo.x1 - geo.x0
  const spanY = geo.y1 - geo.y0
  let scale = (width - 2 * padX) / spanX
  if (spanY * scale + 2 * padY > maxHeight) scale = (maxHeight - 2 * padY) / spanY
  const height = Math.round(spanY * scale + 2 * padY)
  const offX = (width - spanX * scale) / 2
  const sx = (p: P3): P2 => {
    const q = cam.project(p)
    return [offX + (q.x - geo.x0) * scale, padY + (geo.y1 - q.y) * scale]
  }
  const diag = Math.hypot(spanX, spanY)
  const shadeRange = shade ?? bounds[2]

  const body = useMemo(() => {
    const items: Item[] = []
    const strokeClass = quadStroke === 'none' ? undefined : quadStroke === 'muted' ? 'var(--color-ink-muted)' : 'var(--color-line)'
    quads.forEach((q) => {
      const pts = q.pts.map((p) => sx(p))
      const depth = q.pts.reduce((s, p) => s + cam.project(p).depth, 0) / 4
      let op: number
      if (q.opacity !== undefined) op = q.opacity
      else if (typeof quadOpacity === 'number') op = quadOpacity
      else {
        const t = shadeRange[1] > shadeRange[0] ? Math.min(1, Math.max(0, (q.z - shadeRange[0]) / (shadeRange[1] - shadeRange[0]))) : 0.5
        op = quadOpacity[0] + (quadOpacity[1] - quadOpacity[0]) * t
      }
      items.push({
        depth,
        node: (key) => (
          <polygon key={key} points={pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')} style={{ fill: q.hatch ? `url(#${hatchId}-${q.series ?? quadSeries})` : `var(--${q.series ?? quadSeries})`, fillOpacity: q.hatch ? 1 : op, stroke: strokeClass }} strokeWidth={strokeClass ? 0.5 : 0} strokeOpacity={quadStroke === 'muted' ? 0.4 : 1} />
        ),
      })
    })
    lines.forEach((ln) => {
      const colour = colourOf(ln.series ?? 'muted')
      for (let k = 0; k + 1 < ln.pts.length; k++) {
        const a = sx(ln.pts[k])
        const b = sx(ln.pts[k + 1])
        const depth = ln.under ? -Infinity : (cam.project(ln.pts[k]).depth + cam.project(ln.pts[k + 1]).depth) / 2 + 0.03 * diag
        items.push({
          depth,
          node: (key) => <line key={key} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} style={{ stroke: colour, opacity: ln.opacity }} strokeWidth={ln.width ?? 2} strokeDasharray={ln.dashed ? '6 5' : undefined} strokeLinecap="round" />,
        })
      }
      if (ln.arrow && ln.pts.length >= 2) {
        const heads: [P2, P2][] = [[sx(ln.pts[ln.pts.length - 2]), sx(ln.pts[ln.pts.length - 1])]]
        if (ln.arrow === 'both') heads.push([sx(ln.pts[1]), sx(ln.pts[0])])
        heads.forEach(([from, tip], hi) => {
          const dx = tip[0] - from[0]
          const dy = tip[1] - from[1]
          const n = Math.hypot(dx, dy)
          if (n < 1e-6) return
          const ux = dx / n
          const uy = dy / n
          const s = 9
          const pts = `${tip[0]},${tip[1]} ${tip[0] - s * ux + 0.4 * s * uy},${tip[1] - s * uy - 0.4 * s * ux} ${tip[0] - s * ux - 0.4 * s * uy},${tip[1] - s * uy + 0.4 * s * ux}`
          items.push({ depth: Infinity, node: (key) => <polygon key={`${key}-h${hi}`} points={pts} style={{ fill: colour, opacity: ln.opacity }} /> })
        })
      }
    })
    items.sort((p, q) => p.depth - q.depth)
    return items.map((it, i) => it.node(`i${i}`))
    // sx depends on width/height/scale/offset which are derived from the inputs below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quads, lines, cam, scale, offX, geo, quadSeries, quadOpacity, quadStroke, hatchId, shadeRange[0], shadeRange[1]])

  return (
    <div ref={ref} className="lib-viz w-full">
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} className="block max-w-full select-none">
        {quads.some((q) => q.hatch) ? (
          <defs>
            {(['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const).map((s) => (
              <pattern key={s} id={`${hatchId}-${s}`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="6" height="6" style={{ fill: 'var(--color-paper)' }} />
                <line x1="0" y1="0" x2="0" y2="6" style={{ stroke: `var(--${s})` }} strokeWidth="2" />
              </pattern>
            ))}
          </defs>
        ) : null}
        {body}
        {dots.map((d, i) => {
          const p = sx(d.at)
          const col = `var(--${d.series ?? 'lib-c4'})`
          return <circle key={`d${i}`} cx={p[0]} cy={p[1]} r={d.r ?? 5} style={{ fill: d.open ? 'var(--color-paper)' : col, stroke: d.open ? col : 'var(--color-paper)' }} strokeWidth={d.open ? 2 : 1.5} />
        })}
        {labels.map((l, i) => {
          if (l.minWidth !== undefined && width < l.minWidth) return null
          const p = sx(l.at)
          return (
            <text key={`l${i}`} x={p[0] + (l.offset?.[0] ?? 0)} y={p[1] + (l.offset?.[1] ?? 0)} textAnchor={l.anchor ?? 'start'} className="text-[12px] font-semibold" style={{ fill: colourOf(l.series ?? 'muted') }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
              {l.text}
            </text>
          )
        })}
      </svg>
    </div>
  )
}

/**
 * Level curves of f inside a <Plane>: one SVG path per level (marching squares, see contour.ts).
 * `heavy` levels are drawn thicker. Colours: `series` or ink-muted.
 */
export function ContourLines({
  f,
  levels,
  heavy = [],
  cells = 120,
  series = 'lib-c3',
  width = 1.5,
  heavyWidth = 3,
  dashedLevels = [],
}: {
  f: (x: number, y: number) => number
  levels: number[]
  heavy?: number[]
  cells?: number
  series?: Series
  width?: number
  heavyWidth?: number
  dashedLevels?: number[]
}) {
  const { sx, sy, domain } = usePlane()
  const paths = useMemo(
    () => levels.map((lv) => ({ lv, segs: contourSegments(f, domain.x, domain.y, cells, cells, lv) })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [f, levels, domain.x[0], domain.x[1], domain.y[0], domain.y[1], cells],
  )
  return (
    <g>
      {paths.map(({ lv, segs }) => (
        <path
          key={lv}
          d={segmentsPath(segs, (p) => [sx(p[0]), sy(p[1])])}
          className="fill-none"
          style={{ stroke: `var(--${series})` }}
          strokeWidth={heavy.some((h) => Math.abs(h - lv) < 1e-12) ? heavyWidth : width}
          strokeDasharray={dashedLevels.some((h) => Math.abs(h - lv) < 1e-12) ? '5 4' : undefined}
          strokeLinecap="round"
        />
      ))}
    </g>
  )
}
