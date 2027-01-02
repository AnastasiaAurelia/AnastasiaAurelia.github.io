import type { ReactNode } from 'react'
import { Plane, usePlane } from '@/components/library/viz-kit'
import { Axes, decadeTicks, minorDecades, type AxisTick } from './shared'

/** Frequency tick label for the decade 10^n Hz: 1, 10, 100, 1k, 10k, 100k, 1M, 10M. */
export function hzLabel(n: number): string {
  const v = Math.round(10 ** n)
  if (v >= 1e6) return `${v / 1e6}M`
  if (v >= 1e3) return `${v / 1e3}k`
  return String(v)
}
export const hzTicks = (lo: number, hi: number): AxisTick[] => decadeTicks(lo, hi, hzLabel)

/** Filled rectangle over plane coordinates x × y (warning or region shading). `color` is any CSS colour, by default the site accent. */
export function Shade({ x, y, color = 'var(--color-accent)', opacity = 0.14 }: { x: [number, number]; y: [number, number]; color?: string; opacity?: number }) {
  const { sx, sy } = usePlane()
  const x0 = Math.min(sx(x[0]), sx(x[1]))
  const y0 = Math.min(sy(y[0]), sy(y[1]))
  return <rect x={x0} y={y0} width={Math.abs(sx(x[1]) - sx(x[0]))} height={Math.abs(sy(y[1]) - sy(y[0]))} style={{ fill: color, fillOpacity: opacity }} />
}

/** Minus sign for labels. */
export const mn = (v: number): string => String(v).replace('-', '−')

/**
 * Plane for a magnitude/phase/level plot against log10(frequency) (x in decades), with decade ticks labelled in Hz,
 * a minor log grid and caller-supplied y ticks. Children draw on top; wrap data in <Clipped> to clip to the box.
 */
export function LogPlot({
  x,
  y,
  yTicks,
  yLabel,
  xLabel = 'f (Hz)',
  label,
  aspect = 0.72,
  maxHeight = 300,
  xTicks,
  children,
}: {
  x: [number, number]
  y: [number, number]
  yTicks: AxisTick[]
  yLabel?: string
  xLabel?: string
  label: string
  aspect?: number
  maxHeight?: number
  xTicks?: AxisTick[]
  children: ReactNode
}) {
  return (
    <Plane bare clip={false} equal={false} x={x} y={y} aspect={aspect} maxHeight={maxHeight} label={label}>
      <Axes x={x} y={y} xTicks={xTicks ?? hzTicks(x[0], x[1])} yTicks={yTicks} xGrid={minorDecades(x[0], x[1])} xLabel={xLabel} yLabel={yLabel} />
      {children}
    </Plane>
  )
}
