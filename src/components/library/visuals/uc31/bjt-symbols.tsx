import { Arr, Wire, type Pt, type Role } from './shared'

/**
 * Transistor schematic symbols for UC31 chapters 4–6 (bipolar and n-channel JFET), drawn in viewBox units around the
 * centre of the base bar / channel bar. `bjtPorts` / `jfetPorts` return the terminal positions so wires can be laid
 * without guessing coordinates. `flip` mirrors a BJT top-to-bottom (emitter up: the usual way to draw a PNP).
 */

export function bjtPorts(at: Pt, lead = 30, flip = false): { b: Pt; c: Pt; e: Pt } {
  const s = flip ? -1 : 1
  return { b: [at[0] - lead, at[1]], c: [at[0] + 28, at[1] - 30 * s], e: [at[0] + 28, at[1] + 30 * s] }
}

/** NPN (arrow out of the emitter) or PNP (arrow into the emitter). */
export function Bjt({ at, kind = 'npn', lead = 30, role = 'ink', w = 1.8, flip = false }: { at: Pt; kind?: 'npn' | 'pnp'; lead?: number; role?: Role; w?: number; flip?: boolean }) {
  const [x, y] = at
  const p = bjtPorts([x, y], lead, false)
  return (
    <g transform={flip ? `translate(0 ${2 * y}) scale(1 -1)` : undefined}>
      <Wire pts={[p.b, [x, y]]} role={role} w={w} />
      <Wire pts={[[x, y - 16], [x, y + 16]]} role={role} w={w + 1.2} />
      <Wire pts={[[x, y - 7], [x + 28, y - 21], p.c]} role={role} w={w} />
      <Wire pts={[[x, y + 7], [x + 28, y + 21], p.e]} role={role} w={w} />
      {kind === 'npn' ? <Arr from={[x + 14, y + 14]} to={[x + 25, y + 19.5]} role={role} head={8} w={w} /> : <Arr from={[x + 28, y + 21]} to={[x + 6, y + 10]} role={role} head={8} w={w} />}
    </g>
  )
}

/** `<defs>` pattern of thin diagonal lines (depletion regions). Use `fill={`url(#${id})`}` on a shape; the id must be unique per figure. */
export function HatchDef({ id }: { id: string }) {
  return (
    <defs>
      <pattern id={id} width={4} height={4} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1={0} y1={0} x2={0} y2={4} strokeWidth={1.4} style={{ stroke: 'var(--color-ink-muted)' }} />
      </pattern>
    </defs>
  )
}

export function jfetPorts(at: Pt, lead = 30): { g: Pt; d: Pt; s: Pt } {
  return { g: [at[0] - lead, at[1]], d: [at[0] + 26, at[1] - 32], s: [at[0] + 26, at[1] + 32] }
}

/** N-channel JFET: the gate arrow points at the channel bar. */
export function Jfet({ at, lead = 30, role = 'ink', w = 1.8 }: { at: Pt; lead?: number; role?: Role; w?: number }) {
  const [x, y] = at
  const p = jfetPorts(at, lead)
  return (
    <g>
      <Wire pts={[p.g, [x - 10, y]]} role={role} w={w} />
      <Arr from={[x - 18, y]} to={[x - 1.5, y]} role={role} head={8} w={w} />
      <Wire pts={[[x, y - 24], [x, y + 24]]} role={role} w={w + 1.2} />
      <Wire pts={[[x, y - 17], [x + 26, y - 17], p.d]} role={role} w={w} />
      <Wire pts={[[x, y + 17], [x + 26, y + 17], p.s]} role={role} w={w} />
    </g>
  )
}
