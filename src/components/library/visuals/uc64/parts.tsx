import type { ReactNode } from 'react'
import { DArrow, DText, roleColour, type Pnt, type Role } from './shared'

/** Greedy word wrap to at most `max` characters per line (a character is about 0.56 em wide in the figure font). */
export function wrap(text: string, max: number): string[] {
  const out: string[] = []
  let line = ''
  for (const w of text.split(' ')) {
    if (line && (line + ' ' + w).length > max) {
      out.push(line)
      line = w
    } else line = line ? `${line} ${w}` : w
  }
  if (line) out.push(line)
  return out
}

/** Double-headed arrow: two parallel arrows, one each way, offset by `gap` px so both heads show. */
export function Bi({ a, b, role = 'ink', width = 1.3, gap = 3 }: { a: Pnt; b: Pnt; role?: Role; width?: number; gap?: number }) {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const len = Math.hypot(dx, dy) || 1
  const nx = (-dy / len) * gap
  const ny = (dx / len) * gap
  return (
    <g>
      <DArrow pts={[[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny]]} role={role} width={width} head={7} />
      <DArrow pts={[[b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]} role={role} width={width} head={7} />
    </g>
  )
}

/** Rounded rectangle outline (no fill) for frames and groups. */
export function Frame({ x, y, w, h, role = 'muted', dashed = true, width = 1.5 }: { x: number; y: number; w: number; h: number; role?: Role; dashed?: boolean; width?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={8} fill="none" style={{ stroke: roleColour(role) }} strokeWidth={width} strokeDasharray={dashed ? '6 4' : undefined} />
}

/** Diamond decision node with centred lines. */
export function Diamond({ cx, cy, w, h, lines, role = 'c3' }: { cx: number; cy: number; w: number; h: number; lines: string[]; role?: Role }) {
  const c = roleColour(role)
  return (
    <g>
      <polygon points={`${cx},${cy - h / 2} ${cx + w / 2},${cy} ${cx},${cy + h / 2} ${cx - w / 2},${cy}`} style={{ fill: c, fillOpacity: 0.14, stroke: c }} strokeWidth={2} />
      <DText x={cx} y={cy} lines={lines} halo={false} />
    </g>
  )
}

/** Small tag (rounded rectangle with short text) — used for failure markers. */
export function TagBox({ x, y, w, lines, role = 'c4' }: { x: number; y: number; w: number; lines: string[]; role?: Role }) {
  const c = roleColour(role)
  const h = lines.length * 15 + 8
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={4} style={{ fill: 'var(--color-paper)', stroke: c }} strokeWidth={1.5} />
      <DText x={x + w / 2} y={y + h / 2} lines={lines} halo={false} />
    </g>
  )
}

/** Plain text block for the HTML side of a figure. */
export function Cap({ children }: { children: ReactNode }) {
  return <p className="mt-2 text-sm leading-snug text-ink-muted">{children}</p>
}
