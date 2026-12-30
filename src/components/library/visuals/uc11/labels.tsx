import type { ReactNode } from 'react'
import { seriesColour, type ChartColour } from '@/components/library/prob-kit'

/**
 * Small helpers shared by UC11 chapters 13–15: an HTML legend key for a line style (solid / dashed / dotted, in a
 * series colour), a vertical label spreader that keeps text rows at least `gap` pixels apart, and a colour ramp
 * between two series colours built from the design-token variables.
 */

/** Legend row with a short line sample: `style` is the stroke pattern, `series` the colour (or any CSS colour). */
export function LineKey({ series = 'lib-ink', colour, style = 'solid', children }: { series?: ChartColour; colour?: string; style?: 'solid' | 'dashed' | 'dotted'; children: ReactNode }) {
  const stroke = colour ?? seriesColour(series)
  return (
    <li className="flex items-start gap-2">
      <svg width="28" height="14" viewBox="0 0 28 14" aria-hidden="true" className="mt-[3px] shrink-0">
        <line x1="1" x2="27" y1="7" y2="7" style={{ stroke }} strokeWidth={2.25} strokeDasharray={style === 'dashed' ? '6 4' : style === 'dotted' ? '2 4' : undefined} strokeLinecap={style === 'dotted' ? 'round' : undefined} />
      </svg>
      <span>{children}</span>
    </li>
  )
}

/** Moves desired label rows (pixel y, any order) apart so neighbours are ≥ gap px apart; keeps the input order. */
export function spreadRows(ys: number[], gap = 13, lo = -Infinity, hi = Infinity): number[] {
  const order = ys.map((y, i) => ({ y, i })).sort((a, b) => a.y - b.y)
  const out = order.map((o) => Math.min(hi, Math.max(lo, o.y)))
  for (let k = 1; k < out.length; k++) if (out[k] < out[k - 1] + gap) out[k] = out[k - 1] + gap
  // if the stack ran past `hi`, shift it back up
  for (let k = out.length - 2; k >= 0; k--) if (out[k] > out[k + 1] - gap) out[k] = out[k + 1] - gap
  const res = new Array<number>(ys.length)
  order.forEach((o, k) => {
    res[o.i] = out[k]
  })
  return res
}

/** Colour between series a (p = 0) and b (p = 1). */
export const mix = (a: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4', b: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4', p: number): string => `color-mix(in srgb, var(--${a}) ${Math.round((1 - p) * 100)}%, var(--${b}) ${Math.round(p * 100)}%)`

/** Plot a typed array as [x, y] points, thinned to at most `max` points (always keeping the last one). */
export function thinPoints(a: ArrayLike<number>, x: (k: number) => number, max = 1200): [number, number][] {
  const n = a.length
  const stride = Math.max(1, Math.ceil(n / max))
  const out: [number, number][] = []
  for (let k = 0; k < n; k += stride) out.push([x(k), a[k]])
  if ((n - 1) % stride !== 0) out.push([x(n - 1), a[n - 1]])
  return out
}

/** SVG text with a paper halo in an arbitrary CSS colour (for colour-ramp labels that HaloText's series names cannot express). */
export function ColourText({ x, y, children, colour, anchor = 'start', size = 12, bold = true }: { x: number; y: number; children: ReactNode; colour: string; anchor?: 'start' | 'middle' | 'end'; size?: number; bold?: boolean }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={bold ? 600 : 400} style={{ fill: colour }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
      {children}
    </text>
  )
}
