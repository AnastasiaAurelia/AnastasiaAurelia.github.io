import type { ReactNode } from 'react'
import { Figure } from '@/components/long-form/chart-kit'
import type { EvidenceLabel } from '@/content/articles/parse-article-markdown'
import { cn } from '@/lib/utils'
import { usePlane } from '@/components/library/viz-kit'

/**
 * UC29 shared drawing kit: a figure wrapper, a fixed-viewBox schematic frame (text is 12 units in a viewBox of at
 * most ~280 units, so it renders at >= 11 px even in a 260 px column) and circuit-symbol primitives.
 * All colours are design tokens or the `--lib-c1…c4` series variables.
 */

export type Role = 'c1' | 'c2' | 'c3' | 'c4' | 'ink' | 'muted'
export type Pt = [number, number]

export const col = (r: Role): string =>
  r === 'ink' ? 'var(--color-ink)' : r === 'muted' ? 'var(--color-ink-muted)' : `var(--lib-${r})`

export function Fig({
  id,
  number,
  kind = 'Figure',
  title,
  evidence = ['FORMAL MODEL'],
  note,
  children,
}: {
  id: string
  number: string
  kind?: 'Figure' | 'Interactive'
  title: string
  evidence?: EvidenceLabel[]
  note: ReactNode
  children: ReactNode
}) {
  return (
    <Figure idPrefix={`uc29-${id}`} number={number} kind={kind} title={title} evidence={evidence} note={note}>
      {children}
    </Figure>
  )
}

/** Container-aware grid of panels: one column in a narrow figure, two from 36 rem. */
export function PanelGrid({ children, cols = 2 }: { children: ReactNode; cols?: 1 | 2 }) {
  return (
    <div className="@container">
      <div className={cn('grid grid-cols-1 gap-x-6 gap-y-8', cols === 2 && '@min-[36rem]:grid-cols-2')}>{children}</div>
    </div>
  )
}

export function Panel({ title, children }: { title?: ReactNode; children: ReactNode }) {
  return (
    <div className="min-w-0">
      {title ? <p className="label-mono mb-1 text-ink-muted">{title}</p> : null}
      {children}
    </div>
  )
}

/** A schematic canvas. Scales to the container (never wider than `maxWidth` px); `w` should stay <= ~280. */
export function Frame({ w, h, label, maxWidth = 460, children }: { w: number; h: number; label: string; maxWidth?: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="mx-auto block h-auto w-full select-none" style={{ maxWidth, fontSize: 12 }}>
      {children}
    </svg>
  )
}

/** Reading list under a figure. */
export function Reading({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-muted">
      {items.map((it, k) => (
        <li key={k}>{it}</li>
      ))}
    </ul>
  )
}

/** Small HTML legend row of coloured swatches (HTML, so it can wrap). */
export function Key({ items }: { items: { role: Role; text: ReactNode; dashed?: boolean }[] }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-muted" aria-label="Legend">
      {items.map((it, k) => (
        <li key={k} className="flex items-center gap-1.5">
          <svg width="22" height="10" aria-hidden="true">
            <line x1="1" x2="21" y1="5" y2="5" strokeWidth="3" strokeDasharray={it.dashed ? '5 3' : undefined} style={{ stroke: col(it.role) }} />
          </svg>
          <span>{it.text}</span>
        </li>
      ))}
    </ul>
  )
}

/** Plain compact HTML table; wraps text instead of overflowing. */
export function Table({ head, rows, caption }: { head: ReactNode[]; rows: ReactNode[][]; caption?: string }) {
  return (
    <table className="w-full table-fixed border-collapse text-sm text-ink">
      {caption ? <caption className="sr-only">{caption}</caption> : null}
      <thead>
        <tr>
          {head.map((h, k) => (
            <th key={k} scope="col" className="border-b border-line-strong px-1.5 py-1 text-left font-semibold text-ink-muted">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, k) => (
              <td key={k} className="break-words border-b border-line px-1.5 py-1 tabular-nums">
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/* ─────────────────────────── SVG primitives (user-space = viewBox units) ─────────────────────────── */

const HALO = { paintOrder: 'stroke', stroke: 'var(--color-paper)', strokeWidth: 3, strokeLinejoin: 'round' } as const

/** Text with a paper-coloured halo; `lines` stack downward (or upward when `up`). */
export function T({
  x,
  y,
  children,
  anchor = 'middle',
  role = 'ink',
  bold,
  size = 12,
  lh = 14,
  italic,
}: {
  x: number
  y: number
  children: ReactNode | string[]
  anchor?: 'start' | 'middle' | 'end'
  role?: Role
  bold?: boolean
  size?: number
  lh?: number
  italic?: boolean
}) {
  const lines = Array.isArray(children) ? (children as string[]) : null
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={bold ? 600 : 400} fontStyle={italic ? 'italic' : undefined} style={{ fill: col(role) }} {...HALO}>
      {lines ? lines.map((l, k) => (
        <tspan key={k} x={x} dy={k === 0 ? 0 : lh}>
          {l}
        </tspan>
      )) : children}
    </text>
  )
}

export function Wire({ pts, role = 'ink', w = 1.6, dashed }: { pts: Pt[]; role?: Role; w?: number; dashed?: boolean }) {
  return <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={dashed ? '5 4' : undefined} style={{ stroke: col(role) }} />
}

export function Dt({ at, r = 3.2, role = 'ink', open }: { at: Pt; r?: number; role?: Role; open?: boolean }) {
  return <circle cx={at[0]} cy={at[1]} r={r} strokeWidth={1.6} style={{ fill: open ? 'var(--color-paper)' : col(role), stroke: col(role) }} />
}

/** Straight arrow with a filled head at `to`. */
export function Arr({ from, to, role = 'ink', w = 1.8, dashed, head = 7 }: { from: Pt; to: Pt; role?: Role; w?: number; dashed?: boolean; head?: number }) {
  const dx = to[0] - from[0]
  const dy = to[1] - from[1]
  const L = Math.hypot(dx, dy) || 1
  const ux = dx / L
  const uy = dy / L
  const b: Pt = [to[0] - ux * head, to[1] - uy * head]
  const hw = head * 0.5
  return (
    <g>
      <line x1={from[0]} y1={from[1]} x2={b[0] + ux * 1} y2={b[1] + uy * 1} strokeWidth={w} strokeDasharray={dashed ? '5 4' : undefined} style={{ stroke: col(role) }} />
      <polygon points={`${to[0]},${to[1]} ${b[0] - uy * hw},${b[1] + ux * hw} ${b[0] + uy * hw},${b[1] - ux * hw}`} style={{ fill: col(role) }} />
    </g>
  )
}

/** Zig-zag resistor between a and b (any direction), straight leads at both ends. */
export function Res({ a, b, role = 'c1', w = 1.8, amp = 5, zigs = 6 }: { a: Pt; b: Pt; role?: Role; w?: number; amp?: number; zigs?: number }) {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const L = Math.hypot(dx, dy) || 1
  const ux = dx / L
  const uy = dy / L
  const nx = -uy
  const ny = ux
  const lead = Math.min(10, L * 0.2)
  const span = L - 2 * lead
  const pts: Pt[] = [a, [a[0] + ux * lead, a[1] + uy * lead]]
  for (let k = 0; k < zigs; k++) {
    const t = lead + (span * (k + 0.5)) / zigs
    const s = k % 2 === 0 ? 1 : -1
    pts.push([a[0] + ux * t + nx * amp * s, a[1] + uy * t + ny * amp * s])
  }
  pts.push([b[0] - ux * lead, b[1] - uy * lead], b)
  return <Wire pts={pts} role={role} w={w} />
}

/** Ideal voltage source: circle with + and − marks; `plus` says which side the + sits on. */
export function VSrc({ at, r = 12, plus = 'up', role = 'c2' }: { at: Pt; r?: number; plus?: 'up' | 'down' | 'left' | 'right'; role?: Role }) {
  const d: Record<string, Pt> = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }
  const [ux, uy] = d[plus]
  // 11 px glyphs at a fixed >=15 px separation so the +/− text boxes never overlap, even for small sources.
  const k = Math.max(r * 0.5, 8)
  return (
    <g>
      <circle cx={at[0]} cy={at[1]} r={r} strokeWidth={1.8} style={{ fill: 'var(--color-paper)', stroke: col(role) }} />
      <text x={at[0] + ux * k} y={at[1] + uy * k + 5} textAnchor="middle" fontSize={14} fontWeight={600} style={{ fill: col(role) }}>
        +
      </text>
      <text x={at[0] - ux * k} y={at[1] - uy * k + 5} textAnchor="middle" fontSize={14} fontWeight={600} style={{ fill: col(role) }}>
        −
      </text>
    </g>
  )
}

/** Ideal current source: circle with an arrow along `dir` (unit direction). */
export function ISrc({ at, r = 12, dir = [0, -1], role = 'c2' }: { at: Pt; r?: number; dir?: Pt; role?: Role }) {
  const k = r * 0.6
  return (
    <g>
      <circle cx={at[0]} cy={at[1]} r={r} strokeWidth={1.8} style={{ fill: 'var(--color-paper)', stroke: col(role) }} />
      <Arr from={[at[0] - dir[0] * k, at[1] - dir[1] * k]} to={[at[0] + dir[0] * k, at[1] + dir[1] * k]} role={role} w={1.6} head={6} />
    </g>
  )
}

/** Ground symbol hanging below `at`. */
export function Gnd({ at }: { at: Pt }) {
  const [x, y] = at
  return (
    <g strokeWidth={1.6} strokeLinecap="round" style={{ stroke: col('ink') }}>
      <line x1={x} x2={x} y1={y} y2={y + 6} />
      <line x1={x - 9} x2={x + 9} y1={y + 6} y2={y + 6} />
      <line x1={x - 6} x2={x + 6} y1={y + 10} y2={y + 10} />
      <line x1={x - 3} x2={x + 3} y1={y + 14} y2={y + 14} />
    </g>
  )
}

/** n-channel MOSFET symbol centred on (x, y): gate on the left, drain up, source down. */
export function mosPorts(x: number, y: number): { g: Pt; d: Pt; s: Pt } {
  return { g: [x - 26, y], d: [x + 12, y - 26], s: [x + 12, y + 26] }
}

export function Mos({ at, role = 'ink', w = 1.8, on }: { at: Pt; role?: Role; w?: number; on?: boolean }) {
  const [x, y] = at
  const p = mosPorts(x, y)
  return (
    <g>
      <Wire pts={[p.g, [x - 9, y]]} role={role} w={w} />
      <Wire pts={[[x - 9, y - 12], [x - 9, y + 12]]} role={role} w={w} />
      <Wire pts={[[x - 4, y - 15], [x - 4, y - 6]]} role={role} w={w} />
      <Wire pts={[[x - 4, y - 3], [x - 4, y + 3]]} role={role} w={w} />
      <Wire pts={[[x - 4, y + 6], [x - 4, y + 15]]} role={role} w={w} />
      <Wire pts={[p.d, [x + 12, y - 11], [x - 4, y - 11]]} role={role} w={w} />
      <Wire pts={[p.s, [x + 12, y + 11], [x - 4, y + 11]]} role={role} w={w} />
      {on === undefined ? null : <circle cx={x - 9} cy={y} r={0} />}
    </g>
  )
}

/** Greedy word wrap to at most `max` characters per line. */
export function wrapText(s: string, max: number): string[] {
  const out: string[] = []
  let cur = ''
  for (const w of s.split(' ')) {
    if (cur && (cur + ' ' + w).length > max) {
      out.push(cur)
      cur = w
    } else cur = cur ? cur + ' ' + w : w
  }
  if (cur) out.push(cur)
  return out
}

/** Point `t` (0…1) along a→b, pushed `off` units to the right of the direction a→b on screen (y points down). */
export function along(a: Pt, b: Pt, t: number, off = 0): Pt {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const L = Math.hypot(dx, dy) || 1
  return [a[0] + dx * t - (dy / L) * off, a[1] + dy * t + (dx / L) * off]
}

/** Warning text colour class (the site accent: amber in dark, rust in light). */
export const WARN = 'text-accent'

/** Filled dot in a series colour inside a viz-kit <Plane>, with an optional text label (plane coordinates for `at`). */
export function PDot({ at, series = 'lib-c1', r = 5, label, offset = [9, -8], anchor = 'start' }: { at: Pt; series?: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'; r?: number; label?: ReactNode; offset?: Pt; anchor?: 'start' | 'middle' | 'end' }) {
  const { sx, sy } = usePlane()
  return (
    <g>
      <circle cx={sx(at[0])} cy={sy(at[1])} r={r} strokeWidth={2} style={{ fill: `var(--${series})`, stroke: 'var(--color-paper)' }} />
      {label ? (
        <text x={sx(at[0]) + offset[0]} y={sy(at[1]) + offset[1]} textAnchor={anchor} fontSize={12} fontWeight={600} style={{ fill: `var(--${series})` }} {...HALO}>
          {label}
        </text>
      ) : null}
    </g>
  )
}
