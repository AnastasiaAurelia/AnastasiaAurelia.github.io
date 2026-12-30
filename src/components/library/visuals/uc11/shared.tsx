import type { ReactNode } from 'react'
import { Figure } from '@/components/long-form/chart-kit'
import { usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'

/** Figure wrapper for UC11: `evidence` defaults to FORMAL MODEL, a spec may ask for SYNTHESIS. */
export function Fig({
  id,
  number,
  kind = 'Figure',
  title,
  note,
  evidence = 'FORMAL MODEL',
  children,
}: {
  id: string
  number: string
  kind?: 'Figure' | 'Interactive'
  title: string
  note: ReactNode
  evidence?: 'FORMAL MODEL' | 'SYNTHESIS' | ('FORMAL MODEL' | 'SYNTHESIS')[]
  children: ReactNode
}) {
  return (
    <Figure idPrefix={`uc11-${id}`} number={number} kind={kind} title={title} evidence={Array.isArray(evidence) ? evidence : [evidence]} note={note}>
      {children}
    </Figure>
  )
}

/** Panels side by side once the figure itself is wide enough (container query), stacked otherwise. */
export function PanelGrid({ cols = 2, children }: { cols?: 2 | 3; children: ReactNode }) {
  return (
    <div className="@container">
      <div className={cols === 3 ? 'grid grid-cols-1 gap-8 @min-[56rem]:grid-cols-3 @min-[56rem]:gap-4' : 'grid grid-cols-1 gap-8 @min-[40rem]:grid-cols-2 @min-[40rem]:gap-6'}>{children}</div>
    </div>
  )
}

export function Panel({ title, children, footer }: { title: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="label-mono mb-2 text-ink-muted">{title}</p>
      {children}
      {footer ? <div className="mt-2 text-sm leading-relaxed text-ink-muted">{footer}</div> : null}
    </div>
  )
}

/** Live readout block: several lines announced politely together. */
export function Lines({ children }: { children: ReactNode }) {
  return (
    <div aria-live="polite" className="mt-4 space-y-1 text-sm leading-relaxed text-ink">
      {children}
    </div>
  )
}

export type MarkerShape = 'circle' | 'square' | 'triangle' | 'diamond' | 'cross' | 'star' | 'ring'

/**
 * A point marker with one of several shapes (so series stay distinguishable without colour), drawn at plane
 * coordinates inside a viz-kit <Plane>. `size` is the half-extent in pixels. 'ring' is hollow.
 */
export function PlaneMarker({ at, shape = 'circle', series = 'lib-c1', size = 5, title }: { at: Vec2; shape?: MarkerShape; series?: Series | 'lib-ink'; size?: number; title?: string }) {
  const { sx, sy } = usePlane()
  const x = sx(at[0])
  const y = sy(at[1])
  const colour = `var(--${series})`
  const s = size
  const filled = { fill: colour, stroke: 'var(--color-paper)' }
  const common = { strokeWidth: 1.25, strokeLinejoin: 'round' as const }
  let body: ReactNode
  switch (shape) {
    case 'square':
      body = <rect x={x - s} y={y - s} width={2 * s} height={2 * s} style={filled} {...common} />
      break
    case 'triangle':
      body = <polygon points={`${x},${y - s * 1.2} ${x + s * 1.1},${y + s * 0.8} ${x - s * 1.1},${y + s * 0.8}`} style={filled} {...common} />
      break
    case 'diamond':
      body = <polygon points={`${x},${y - s * 1.3} ${x + s * 1.3},${y} ${x},${y + s * 1.3} ${x - s * 1.3},${y}`} style={filled} {...common} />
      break
    case 'cross':
      body = <path d={`M${x - s},${y - s}L${x + s},${y + s}M${x - s},${y + s}L${x + s},${y - s}`} style={{ stroke: colour, fill: 'none' }} strokeWidth={2.5} strokeLinecap="round" />
      break
    case 'star': {
      const pts = Array.from({ length: 10 }, (_, i) => {
        const r = i % 2 === 0 ? s * 1.5 : s * 0.65
        const a = -Math.PI / 2 + (i * Math.PI) / 5
        return `${x + r * Math.cos(a)},${y + r * Math.sin(a)}`
      }).join(' ')
      body = <polygon points={pts} style={filled} {...common} />
      break
    }
    case 'ring':
      body = <circle cx={x} cy={y} r={s} style={{ stroke: colour, fill: 'var(--color-paper)' }} strokeWidth={2} />
      break
    default:
      body = <circle cx={x} cy={y} r={s} style={filled} {...common} />
  }
  return (
    <g>
      {title ? <title>{title}</title> : null}
      {body}
    </g>
  )
}

/** HTML legend glyph for a marker shape (same shapes as PlaneMarker), 14 px square. */
export function MarkerSwatch({ shape, series }: { shape: MarkerShape; series: Series | 'lib-ink' }) {
  return (
    <svg width="16" height="16" viewBox="-8 -8 16 16" aria-hidden="true" className="inline-block shrink-0 align-middle">
      <MarkerGlyph shape={shape} series={series} />
    </svg>
  )
}

function MarkerGlyph({ shape, series }: { shape: MarkerShape; series: Series | 'lib-ink' }) {
  const c = `var(--${series})`
  switch (shape) {
    case 'square':
      return <rect x={-5} y={-5} width={10} height={10} style={{ fill: c }} />
    case 'triangle':
      return <polygon points="0,-6 5.5,4 -5.5,4" style={{ fill: c }} />
    case 'diamond':
      return <polygon points="0,-6.5 6.5,0 0,6.5 -6.5,0" style={{ fill: c }} />
    case 'cross':
      return <path d="M-5,-5L5,5M-5,5L5,-5" style={{ stroke: c }} strokeWidth={2.5} strokeLinecap="round" />
    case 'star':
      return <polygon points="0,-7.5 2,-2.6 7,-2.3 3.1,0.9 4.4,5.9 0,3.2 -4.4,5.9 -3.1,0.9 -7,-2.3 -2,-2.6" style={{ fill: c }} />
    case 'ring':
      return <circle r={5} style={{ stroke: c, fill: 'none' }} strokeWidth={2} />
    default:
      return <circle r={5} style={{ fill: c }} />
  }
}

/** A line segment in an arbitrary CSS colour with a small arrow head (for colour-scale encoded arrows). */
export function ColourArrow({ from = [0, 0], to, colour, width = 1.25, head = 7 }: { from?: Vec2; to: Vec2; colour: string; width?: number; head?: number }) {
  const { sx, sy } = usePlane()
  const x1 = sx(from[0])
  const y1 = sy(from[1])
  const x2 = sx(to[0])
  const y2 = sy(to[1])
  const len = Math.hypot(x2 - x1, y2 - y1)
  if (len < 1) return null
  const ux = (x2 - x1) / len
  const uy = (y2 - y1) / len
  const h = Math.min(head, len * 0.6)
  const bx = x2 - ux * h
  const by = y2 - uy * h
  const hw = h * 0.45
  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} style={{ stroke: colour }} strokeWidth={width} />
      <polygon points={`${x2},${y2} ${bx - uy * hw},${by + ux * hw} ${bx + uy * hw},${by - ux * hw}`} style={{ fill: colour }} />
    </g>
  )
}

/** Thousands-separated fixed-decimal number with a true minus (display only). */
export function money(v: number, digits = 2): string {
  if (!Number.isFinite(v)) return '—'
  const r = Number(v.toFixed(digits))
  const s = (Object.is(r, -0) ? 0 : r).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })
  return s.replace('-', '−')
}

/** Signed fixed-decimal number ("+0.0134", "−0.3616"). */
export function signed(v: number, digits = 4): string {
  if (!Number.isFinite(v)) return '—'
  const r = Number(v.toFixed(digits))
  const s = (Object.is(r, -0) ? 0 : r).toFixed(digits)
  return r > 0 ? `+${s}` : s.replace('-', '−')
}

/** Small status badge (text in a bordered chip); `strong` inverts it for the key state. */
export function Badge({ children, strong }: { children: ReactNode; strong?: boolean }) {
  return <span className={`inline-block rounded-sm border border-line-strong px-2 py-0.5 text-sm leading-snug ${strong ? 'bg-ink text-paper' : 'text-ink'}`}>{children}</span>
}
