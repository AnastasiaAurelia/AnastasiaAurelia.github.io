import { T, Wire, col, type Pt, type Role } from './shared'

/**
 * Op-amp symbol for UC29 chapters 11–12: a triangle pointing right with the "+" input (v+) on the upper left, the "−"
 * input (v−) on the lower left and the output at the right tip. Supply pins are not drawn (the abstraction hides them).
 * `at` is the centre of the left edge; the symbol is `w` wide and `h` tall.
 */
export function opampPorts(at: Pt, w = 44, h = 56): { plus: Pt; minus: Pt; out: Pt; top: Pt; bottom: Pt } {
  const [x, y] = at
  return {
    plus: [x, y - h / 4],
    minus: [x, y + h / 4],
    out: [x + w, y],
    // points on the slanted edges, halfway along (where supply stubs attach)
    top: [x + w / 2, y - h / 4],
    bottom: [x + w / 2, y + h / 4],
  }
}

export function OpAmp({ at, w = 44, h = 56, role = 'ink', sw = 1.8 }: { at: Pt; w?: number; h?: number; role?: Role; sw?: number }) {
  const [x, y] = at
  return (
    <g>
      <polygon points={`${x},${y - h / 2} ${x + w},${y} ${x},${y + h / 2}`} strokeWidth={sw} strokeLinejoin="round" style={{ fill: 'var(--color-paper)', stroke: col(role) }} />
      <T x={x + 7} y={y - h / 4 + 4} anchor="middle" bold size={14}>+</T>
      <T x={x + 7} y={y + h / 4 + 4} anchor="middle" bold size={14}>−</T>
    </g>
  )
}

/** Wire from a terminal going left by `len` with a label at its far end. */
export function InputLead({ from, len = 30, label, role = 'ink' }: { from: Pt; len?: number; label: string; role?: Role }) {
  return (
    <g>
      <Wire pts={[[from[0] - len, from[1]], from]} role={role} />
      <T x={from[0] - len - 4} y={from[1] + 4} anchor="end">{label}</T>
    </g>
  )
}
