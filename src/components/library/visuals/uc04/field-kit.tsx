/**
 * Helpers shared by UC04 chapters 13–15: vector-field arrows, direction arrowheads on curves, level curves in a muted
 * stroke, colour-mapped heat grids, hatched regions and radio menus. Generic building blocks; the chapter files own the
 * figure-specific layout.
 */
import { useId, useMemo, type ReactNode } from 'react'
import { contourSegments, segmentsPath } from '@/components/library/contour'
import { Arrow, PlaneText, usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'
import { capArrow } from './math-ch12'

/** Small ink-muted annotation inside a <Plane> (11 px, optional series colour). */
export function Tag({ at, children, anchor = 'middle', offset = [0, 0], series }: { at: Vec2; children: ReactNode; anchor?: 'start' | 'middle' | 'end'; offset?: Vec2; series?: Series | 'lib-ink' }) {
  return (
    <PlaneText at={at} anchor={anchor} offset={offset} className="fill-ink-muted text-[11px]" series={series}>
      {children}
    </PlaneText>
  )
}

/**
 * Vector-field arrows with their tails on the lattice xs × ys, drawn at `scale` plane units per unit of |F| and capped at
 * `cap`. `field` may return null (field undefined there: no arrow); zero vectors are skipped.
 */
export function FieldArrows({ field, xs, ys, scale, cap, series = 'lib-c1', muted, width = 1.5, skip }: { field: (x: number, y: number) => Vec2 | null; xs: number[]; ys: number[]; scale: number; cap: number; series?: Series; muted?: boolean; width?: number; skip?: (x: number, y: number) => boolean }) {
  const arrows = useMemo(() => {
    const out: { key: string; from: Vec2; to: Vec2 }[] = []
    for (const x of xs)
      for (const y of ys) {
        if (skip?.(x, y)) continue
        const F = field(x, y)
        if (!F) continue
        const a = capArrow(F, scale, cap)
        if (Math.hypot(a[0], a[1]) < 1e-9) continue
        out.push({ key: `${x},${y}`, from: [x, y], to: [x + a[0], y + a[1]] })
      }
    return out
  }, [field, xs, ys, scale, cap, skip])
  return (
    <g>
      {arrows.map((a) => (
        <Arrow key={a.key} from={a.from} to={a.to} series={series} muted={muted} width={width} />
      ))}
    </g>
  )
}

/** Direction arrowheads on a parametric curve: a short arrow centred on p(t) for each t in `ts` (half-width `dt` in parameter). */
export function Heads({ p, ts, dt = 0.03, series = 'lib-c1', width = 2.5 }: { p: (t: number) => Vec2; ts: number[]; dt?: number; series?: Series | 'lib-ink'; width?: number }) {
  return (
    <g>
      {ts.map((t) => (
        <Arrow key={t} from={p(t - dt)} to={p(t + dt)} series={series} width={width} />
      ))}
    </g>
  )
}

/** Direction arrowhead on the straight segment a → b at fraction t (a short arrow of `len` plane units centred there). */
export function SegHead({ a, b, t = 0.5, len = 0.2, series = 'lib-c1', width = 2.5 }: { a: Vec2; b: Vec2; t?: number; len?: number; series?: Series | 'lib-ink'; width?: number }) {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const n = Math.hypot(dx, dy)
  if (n < 1e-9) return null
  const p: Vec2 = [a[0] + dx * t, a[1] + dy * t]
  const u: Vec2 = [(dx / n) * (len / 2), (dy / n) * (len / 2)]
  return <Arrow from={[p[0] - u[0], p[1] - u[1]]} to={[p[0] + u[0], p[1] + u[1]]} series={series} width={width} />
}

/** Level curves of f in a muted (or series) stroke; `heavy` levels are drawn thicker. Marching squares from contour.ts. */
export function GreyContours({ f, levels, heavy = [], cells = 100, series, width = 1, heavyWidth = 3, opacity = 0.9 }: { f: (x: number, y: number) => number; levels: number[]; heavy?: number[]; cells?: number; series?: Series | 'lib-ink'; width?: number; heavyWidth?: number; opacity?: number }) {
  const { sx, sy, domain } = usePlane()
  const paths = useMemo(() => levels.map((lv) => ({ lv, segs: contourSegments(f, domain.x, domain.y, cells, cells, lv) })), [f, levels, domain.x, domain.y, cells])
  return (
    <g>
      {paths.map(({ lv, segs }) => (
        <path key={lv} d={segmentsPath(segs, (q) => [sx(q[0]), sy(q[1])])} className="fill-none" style={{ stroke: series ? `var(--${series})` : 'var(--color-ink-muted)', opacity }} strokeWidth={heavy.some((h) => Math.abs(h - lv) < 1e-12) ? heavyWidth : width} strokeLinecap="round" />
      ))}
    </g>
  )
}

/**
 * Colour-mapped cells of g over the box x × y (nx × ny cells). `colour(v)` returns a CSS colour (or null to leave the
 * cell empty). Used for heat maps of scalar fields behind arrows and curves.
 */
export function HeatGrid({ g, x, y, nx, ny, colour, opacity = 1 }: { g: (x: number, y: number) => number; x: [number, number]; y: [number, number]; nx: number; ny: number; colour: (v: number) => string | null; opacity?: number }) {
  const { sx, sy } = usePlane()
  const cells = useMemo(() => {
    const out: { i: number; j: number; fill: string }[] = []
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < ny; j++) {
        const fill = colour(g(x[0] + ((i + 0.5) * (x[1] - x[0])) / nx, y[0] + ((j + 0.5) * (y[1] - y[0])) / ny))
        if (fill) out.push({ i, j, fill })
      }
    return out
  }, [g, x, y, nx, ny, colour])
  const w = sx(x[0] + (x[1] - x[0]) / nx) - sx(x[0])
  const h = sy(y[0]) - sy(y[0] + (y[1] - y[0]) / ny)
  return (
    <g opacity={opacity}>
      {cells.map((c) => (
        <rect key={`${c.i}-${c.j}`} x={sx(x[0] + (c.i * (x[1] - x[0])) / nx)} y={sy(y[0] + ((c.j + 1) * (y[1] - y[0])) / ny)} width={w + 0.6} height={h + 0.6} style={{ fill: c.fill }} />
      ))}
    </g>
  )
}

/** Diverging colour: the page colour at 0, `pos` for v > 0 (fraction v/hi) and `neg` for v < 0 (fraction v/lo). Values are clipped to [lo, hi]. */
export function divergingMix(v: number, lo: number, hi: number, pos: Series, neg: Series, strength = 85): string {
  const c = Math.min(hi, Math.max(lo, v))
  const t = c >= 0 ? c / hi : c / lo
  return `color-mix(in srgb, var(--${c >= 0 ? pos : neg}) ${(t * strength).toFixed(1)}%, var(--color-paper))`
}

/** Diagonal hatching over an SVG path `d` given in pixel coordinates (fill-rule evenodd), in a series colour; marks "this part is missing". */
export function HatchPath({ d, series = 'lib-c4' }: { d: string; series?: Series }) {
  const id = useId().replace(/:/g, '')
  return (
    <g>
      <defs>
        <pattern id={`${id}-hatch`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" style={{ stroke: `var(--${series})` }} strokeWidth={1.5} />
        </pattern>
      </defs>
      <path d={d} fillRule="evenodd" fill={`url(#${id}-hatch)`} fillOpacity={0.6} className="stroke-none" />
    </g>
  )
}

/** SVG path `d` (pixel coordinates) of a closed polyline through plane points. */
export function useClosedPath() {
  const { sx, sy } = usePlane()
  return (pts: Vec2[]) => `M${pts.map((p) => `${sx(p[0]).toFixed(2)},${sy(p[1]).toFixed(2)}`).join('L')}Z`
}

/** Points of a circle of radius r about c (n + 1 samples). */
export function circlePts(c: Vec2, r: number, n = 120, t0 = 0, t1 = 2 * Math.PI): Vec2[] {
  return Array.from({ length: n + 1 }, (_, i) => [c[0] + r * Math.cos(t0 + ((t1 - t0) * i) / n), c[1] + r * Math.sin(t0 + ((t1 - t0) * i) / n)] as Vec2)
}

/** Radio-button menu with a visible legend. */
export function RadioMenu<T extends string | number>({ legend, name, options, value, onChange }: { legend: string; name: string; options: { value: T; text: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset className="mt-4 min-w-0">
      <legend className="label-mono mb-2 text-ink-muted">{legend}</legend>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        {options.map((o) => (
          <label key={String(o.value)} className="flex items-center gap-2 text-sm text-ink">
            <input type="radio" name={name} value={String(o.value)} checked={value === o.value} onChange={() => onChange(o.value)} className="size-4 accent-[var(--lib-c1)]" />
            {o.text}
          </label>
        ))}
      </div>
    </fieldset>
  )
}
