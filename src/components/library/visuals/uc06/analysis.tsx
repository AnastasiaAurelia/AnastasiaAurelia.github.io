import { usePlane } from '@/components/library/viz-kit'
import type { Pt } from '@/components/library/plot-kit'
import { stroke, type Ink } from './graph'

/** Axis-aligned rectangle in data coordinates: translucent fill and/or outline (inside a viz-kit <Plane>). */
export function Rect({ x0, x1, y0, y1, fill, fillOpacity = 0.3, line, width = 1.5, dashed }: { x0: number; x1: number; y0: number; y1: number; fill?: Ink; fillOpacity?: number; line?: Ink; width?: number; dashed?: boolean }) {
  const { sx, sy } = usePlane()
  return (
    <rect
      x={Math.min(sx(x0), sx(x1))}
      y={Math.min(sy(y0), sy(y1))}
      width={Math.abs(sx(x1) - sx(x0))}
      height={Math.abs(sy(y1) - sy(y0))}
      style={{ fill: fill ? stroke(fill) : 'none', stroke: line ? stroke(line) : 'none' }}
      fillOpacity={fill ? fillOpacity : 0}
      strokeWidth={line ? width : 0}
      strokeDasharray={dashed ? '5 3' : undefined}
    />
  )
}

/** A closed polygon through data points with a translucent fill and optional outline. */
export function Poly2({ pts, fill, fillOpacity = 0.25, line, width = 1 }: { pts: Pt[]; fill: Ink; fillOpacity?: number; line?: Ink; width?: number }) {
  const { sx, sy } = usePlane()
  return <polygon points={pts.map((p) => `${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(' ')} style={{ fill: stroke(fill), stroke: line ? stroke(line) : 'none' }} fillOpacity={fillOpacity} strokeWidth={line ? width : 0} />
}
