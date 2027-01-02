import { usePlane } from '@/components/library/viz-kit'
import { Arr, col, type AxisTick, type Pt, type Role } from './shared'

/** Small plane helpers shared by UC31 chapters 10–12 (double arrows, pole markers, run splitting, time ticks). */

/** Double-headed arrow between two plane points (pixel-space arrowheads of fixed size). */
export function DoubleArrow({ a, b, role = 'muted', head = 7, w = 1.6 }: { a: Pt; b: Pt; role?: Role; head?: number; w?: number }) {
  const { sx, sy } = usePlane()
  const p: Pt = [sx(a[0]), sy(a[1])]
  const q: Pt = [sx(b[0]), sy(b[1])]
  const mid: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
  return (
    <g>
      <Arr from={mid} to={p} role={role} head={head} w={w} />
      <Arr from={mid} to={q} role={role} head={head} w={w} />
    </g>
  )
}

/** Single-headed arrow between two plane points (head at b). */
export function PlaneArrow({ a, b, role = 'ink', head = 8, w = 1.8 }: { a: Pt; b: Pt; role?: Role; head?: number; w?: number }) {
  const { sx, sy } = usePlane()
  return <Arr from={[sx(a[0]), sy(a[1])]} to={[sx(b[0]), sy(b[1])]} role={role} head={head} w={w} />
}

/** Upward-pointing triangle marker at a plane point (pole marks on the frequency axis). */
export function TriMark({ at, role = 'c1', size = 6 }: { at: Pt; role?: Role; size?: number }) {
  const { sx, sy } = usePlane()
  const x = sx(at[0])
  const y = sy(at[1])
  return <polygon points={`${x},${y - size * 1.4} ${x - size},${y} ${x + size},${y}`} style={{ fill: col(role), stroke: 'var(--color-paper)' }} strokeWidth={1} />
}

/** Split a sampled curve into runs of consecutive points where `flag[k]` is true. */
export function flagRuns(pts: Pt[], flag: boolean[]): Pt[][] {
  const out: Pt[][] = []
  let cur: Pt[] = []
  for (let k = 0; k < pts.length; k++) {
    if (flag[k]) cur.push(pts[k])
    else if (cur.length) {
      out.push(cur)
      cur = []
    }
  }
  if (cur.length) out.push(cur)
  return out.filter((r) => r.length > 1)
}

/** Round-number ticks for an axis in display units (`step` apart from 0 to `max`). */
export function stepTicks(max: number, step: number, fmt: (v: number) => string = (v) => String(Number(v.toFixed(6)))): AxisTick[] {
  const out: AxisTick[] = []
  for (let v = 0; v <= max + step * 1e-6; v += step) out.push({ v: Number(v.toFixed(9)), label: fmt(v) })
  return out
}

/** A "nice" step (1, 2, 5 × 10ⁿ) giving about `target` ticks over [0, max]. */
export function niceStepFor(max: number, target = 5): number {
  const raw = max / target
  const mag = 10 ** Math.floor(Math.log10(raw))
  const f = raw / mag
  return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * mag
}
