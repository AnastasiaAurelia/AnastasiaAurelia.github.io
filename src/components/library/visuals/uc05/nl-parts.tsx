import { useEffect, useRef, useState, type ReactNode } from 'react'
import { usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'
import { Head } from './phase'
import type { Pt } from './lin2'

type Ser = Series | 'lib-ink'

/** Circle of radius `r` (plane units) around `c` inside a <Plane>, drawn with the plane's horizontal scale (equal-aspect planes only). */
export function PlaneCircle({ c = [0, 0], r, series, muted, width = 1.5, dashed, fill, fillOpacity = 0.15 }: { c?: Vec2; r: number; series?: Ser; muted?: boolean; width?: number; dashed?: boolean; fill?: Ser; fillOpacity?: number }) {
  const { sx, sy } = usePlane()
  const px = Math.abs(sx(c[0] + r) - sx(c[0]))
  const py = Math.abs(sy(c[1] + r) - sy(c[1]))
  const stroke = muted || !series ? 'var(--color-ink-muted)' : `var(--${series})`
  return (
    <ellipse
      cx={sx(c[0])}
      cy={sy(c[1])}
      rx={px}
      ry={py}
      style={{ stroke, fill: fill ? `var(--${fill})` : 'none', fillOpacity: fill ? fillOpacity : undefined }}
      strokeWidth={width}
      strokeDasharray={dashed ? '6 5' : undefined}
    />
  )
}

/** Filled region bounded by one or more closed rings (even-odd rule, so a second ring cuts a hole) in plane coordinates. */
export function PlaneFill({ rings, series, opacity = 0.2 }: { rings: Pt[][]; series: Ser; opacity?: number }) {
  const { sx, sy } = usePlane()
  const d = rings.map((ring) => ring.map((p, i) => `${i ? 'L' : 'M'}${sx(p[0]).toFixed(2)},${sy(p[1]).toFixed(2)}`).join('') + 'Z').join('')
  return <path d={d} fillRule="evenodd" style={{ fill: `var(--${series})`, fillOpacity: opacity }} stroke="none" />
}

/** A polyline stroked with a colour that is `pct` percent of the way from series `from` to series `to` (fading trajectories). */
export function FadePath({ pts, pct, from = 'lib-c1', to = 'lib-c2', width = 1 }: { pts: Pt[]; pct: number; from?: Series; to?: Series; width?: number }) {
  const { sx, sy } = usePlane()
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join('')
  return <path d={d} className="fill-none" style={{ stroke: `color-mix(in oklab, var(--${to}) ${pct.toFixed(0)}%, var(--${from}))` }} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" />
}

/** Filled square marker (saddles) at a plane position. */
export function SquareMark({ at, series = 'lib-c2', size = 11 }: { at: Vec2; series?: Ser; size?: number }) {
  const { sx, sy } = usePlane()
  return <rect x={sx(at[0]) - size / 2} y={sy(at[1]) - size / 2} width={size} height={size} style={{ fill: `var(--${series})`, stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
}

/** Dot that is half filled (semi-stable point): outline circle with the right half filled. */
export function HalfDot({ at, series = 'lib-ink', r = 6 }: { at: Vec2; series?: Ser; r?: number }) {
  const { sx, sy } = usePlane()
  const x = sx(at[0])
  const y = sy(at[1])
  return (
    <g>
      <circle cx={x} cy={y} r={r} style={{ fill: 'var(--color-paper)', stroke: `var(--${series})` }} strokeWidth={2} />
      <path d={`M${x},${y - r} A${r},${r} 0 0 1 ${x},${y + r} Z`} style={{ fill: `var(--${series})` }} />
    </g>
  )
}

/** Small arrowheads along a path of (x, y) points at each given index, pointing along the local direction of travel. */
export function HeadsAt({ pts, at, series = 'lib-c1', size = 8 }: { pts: Pt[]; at: number[]; series?: Ser; size?: number }) {
  return (
    <g>
      {at.map((i) => {
        if (i < 0 || i + 1 >= pts.length) return null
        const a = pts[i]
        const b = pts[i + 1]
        const d: Pt = [b[0] - a[0], b[1] - a[1]]
        if (!(Math.hypot(d[0], d[1]) > 0)) return null
        return <Head key={i} at={a} dir={d} series={series} size={size} />
      })}
    </g>
  )
}

/**
 * A canvas drawn inside a <Plane> over the rectangle [x0, x1] × [y0, y1] of the plane (an <svg> cannot hold 2.4 million
 * points). `draw` receives the 2-D context and the canvas size in pixels (fixed internal resolution, scaled by CSS); it runs
 * again whenever the theme (class / data attributes on <html>) changes so colours taken from CSS variables stay right.
 * Where no 2-D context exists (tests) nothing is drawn.
 */
export function PlaneCanvas({ x, y, pixels, draw }: { x: [number, number]; y: [number, number]; pixels: [number, number]; draw: (ctx: CanvasRenderingContext2D, w: number, h: number, css: (name: string) => string) => void }) {
  const { sx, sy } = usePlane()
  const ref = useRef<HTMLCanvasElement>(null)
  const [theme, setTheme] = useState(0)
  useEffect(() => {
    const mo = new MutationObserver(() => setTheme((v) => v + 1))
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme', 'style'] })
    return () => mo.disconnect()
  }, [])
  useEffect(() => {
    const c = ref.current
    let ctx: CanvasRenderingContext2D | null = null
    try {
      ctx = c?.getContext('2d') ?? null
    } catch {
      ctx = null
    }
    if (!c || !ctx) return
    ctx.clearRect(0, 0, pixels[0], pixels[1])
    draw(ctx, pixels[0], pixels[1], (name) => getComputedStyle(c).getPropertyValue(name).trim() || 'currentColor')
  }, [draw, pixels, theme])
  const x0 = sx(x[0])
  const y0 = sy(y[1])
  return (
    <foreignObject x={x0} y={y0} width={Math.max(1, sx(x[1]) - x0)} height={Math.max(1, sy(y[0]) - y0)}>
      <canvas ref={ref} width={pixels[0]} height={pixels[1]} aria-hidden="true" style={{ width: '100%', height: '100%', display: 'block' }} />
    </foreignObject>
  )
}

/** Wrapper for text lines that sit under a panel (HTML, so they wrap and scale with the container). */
export function Under({ children }: { children: ReactNode }) {
  return <div className="mt-2 text-sm leading-relaxed text-ink">{children}</div>
}
