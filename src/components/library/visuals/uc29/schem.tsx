import { Arr, T, Wire, col, type Pt, type Role } from './shared'

/** Extra schematic symbols for UC29 chapters 4–6 (shared.tsx has resistor, sources, ground, MOSFET). */

/** Dependent source: a diamond. `kind` draws the glyph; `text` is put inside (only short strings fit). */
export function Dia({
  at,
  r = 18,
  role = 'c1',
  kind = 'text',
  dir = [0, 1],
  text,
  plus = 'up',
  w = 1.8,
}: {
  at: Pt
  r?: number
  role?: Role
  kind?: 'v' | 'i' | 'text'
  dir?: Pt
  text?: string
  plus?: 'up' | 'down'
  w?: number
}) {
  const [x, y] = at
  return (
    <g>
      <polygon points={`${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}`} strokeWidth={w} strokeLinejoin="round" style={{ fill: 'var(--color-paper)', stroke: col(role) }} />
      {kind === 'i' ? <Arr from={[x - dir[0] * r * 0.45, y - dir[1] * r * 0.45]} to={[x + dir[0] * r * 0.45, y + dir[1] * r * 0.45]} role={role} w={1.6} head={6} /> : null}
      {kind === 'v' ? (
        <g style={{ fill: col(role) }} fontSize={14} fontWeight={600} textAnchor="middle">
          <text x={x} y={y + (plus === 'up' ? -3 : 13)}>+</text>
          <text x={x} y={y + (plus === 'up' ? 13 : -3)}>−</text>
        </g>
      ) : null}
      {kind === 'text' && text ? <T x={x} y={y + 4} role={role} bold>{text}</T> : null}
    </g>
  )
}

/** Signal source: circle with a tilde. */
export function Sig({ at, r = 12, role = 'c2' }: { at: Pt; r?: number; role?: Role }) {
  const [x, y] = at
  return (
    <g>
      <circle cx={x} cy={y} r={r} strokeWidth={1.8} style={{ fill: 'var(--color-paper)', stroke: col(role) }} />
      <path d={`M${x - 6},${y} q3,-6 6,0 t6,0`} fill="none" strokeWidth={1.5} style={{ stroke: col(role) }} />
    </g>
  )
}

/** Open terminal circle. */
export function Term({ at, role = 'ink' }: { at: Pt; role?: Role }) {
  return <circle cx={at[0]} cy={at[1]} r={3.4} strokeWidth={1.6} style={{ fill: 'var(--color-paper)', stroke: col(role) }} />
}

/** Dashed rounded outline marking a replaced element. */
export function Outline({ x, y, w, h, role = 'c3' }: { x: number; y: number; w: number; h: number; role?: Role }) {
  return <rect x={x} y={y} width={w} height={h} rx={6} fill="none" strokeWidth={1.6} strokeDasharray="4 3" style={{ stroke: col(role) }} />
}

/** Short labelled wire stub, handy for terminals. */
export function Stub({ from, to, role = 'ink' }: { from: Pt; to: Pt; role?: Role }) {
  return <Wire pts={[from, to]} role={role} />
}
