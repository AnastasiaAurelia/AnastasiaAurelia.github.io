import { useId } from 'react'
import { HaloText, LINE, colour, type Col } from './shared'

/** Safe SVG id fragment from React's useId (":r1:" → "r1"). */
export const useSvgId = (): string => useId().replace(/[^a-zA-Z0-9]/g, '')

export interface VennCircle {
  name: string
  cx: number
  cy: number
  r: number
  c: Col
}

/** Mask that is white inside (inside = true) or outside (inside = false) the circle and black elsewhere, in pixel space. */
export function CircleMask({ id, circle, inside, W, H }: { id: string; circle: VennCircle; inside: boolean; W: number; H: number }) {
  return (
    <mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
      {inside ? (
        <circle cx={circle.cx} cy={circle.cy} r={circle.r} fill="white" />
      ) : (
        <>
          <rect x={0} y={0} width={W} height={H} fill="white" />
          <circle cx={circle.cx} cy={circle.cy} r={circle.r} fill="black" />
        </>
      )}
    </mask>
  )
}

/**
 * The region of the plane inside the rectangle that is inside (pattern bit 1) or outside (bit 0) each circle,
 * filled with `fill`; nested masks intersect the conditions. `prefix` must be unique per diagram.
 */
export function RegionFill({ prefix, pattern, W, H, fill, opacity = 0.5 }: { prefix: string; pattern: readonly number[]; W: number; H: number; fill: string; opacity?: number }) {
  let node = <rect x={0} y={0} width={W} height={H} style={{ fill }} opacity={opacity} />
  for (let i = pattern.length - 1; i >= 0; i--) node = <g mask={`url(#${prefix}${i}${pattern[i] ? 'in' : 'out'})`}>{node}</g>
  return node
}

/** Outline-only circles with 30 % fills and names, inside a light rectangle (the universe). */
export function VennFrame({ W, H, circles, universeLabel = 'U', nameOffsets }: { W: number; H: number; circles: VennCircle[]; universeLabel?: string; nameOffsets?: [number, number][] }) {
  return (
    <g>
      <rect x={1} y={1} width={W - 2} height={H - 2} fill="none" style={{ stroke: LINE }} strokeWidth={1.5} />
      <HaloText x={8} y={18} bold>
        {universeLabel}
      </HaloText>
      {circles.map((c, i) => (
        <g key={c.name}>
          <circle cx={c.cx} cy={c.cy} r={c.r} style={{ fill: colour(c.c), stroke: colour(c.c) }} fillOpacity={0.14} strokeWidth={2} />
          <HaloText x={c.cx + (nameOffsets?.[i]?.[0] ?? 0)} y={c.cy - c.r - 5 + (nameOffsets?.[i]?.[1] ?? 0)} anchor="middle" series={c.c === 'muted' ? undefined : (c.c as never)} bold size={14}>
            {c.name}
          </HaloText>
        </g>
      ))}
    </g>
  )
}
