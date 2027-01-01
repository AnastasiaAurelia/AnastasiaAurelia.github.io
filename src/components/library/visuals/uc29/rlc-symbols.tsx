import type { ReactNode } from 'react'
import { Wire, col, type Pt, type Role } from './shared'

/**
 * Two-terminal circuit symbols for chapters 7–9 (capacitor, inductor, switch). Each is drawn between points a and b
 * in any direction by drawing along +x in a local frame and rotating, with straight leads at both ends.
 */

function Local({ a, b, children }: { a: Pt; b: Pt; children: (len: number) => ReactNode }) {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const len = Math.hypot(dx, dy) || 1
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI
  return <g transform={`translate(${a[0]} ${a[1]}) rotate(${ang})`}>{children(len)}</g>
}

/** Capacitor: two parallel plates across the line a→b. `dashed` draws the parasitic (not a real component) style. */
export function Cap({ a, b, role = 'c1', w = 1.8, dashed, size = 9 }: { a: Pt; b: Pt; role?: Role; w?: number; dashed?: boolean; size?: number }) {
  return (
    <Local a={a} b={b}>
      {(L) => {
        const m = L / 2
        const g = 3.5
        const dash = dashed ? '4 3' : undefined
        const st = { stroke: col(role) }
        return (
          <g fill="none" strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} style={st}>
            <line x1={0} y1={0} x2={m - g} y2={0} />
            <line x1={m + g} y1={0} x2={L} y2={0} />
            <line x1={m - g} y1={-size} x2={m - g} y2={size} />
            <line x1={m + g} y1={-size} x2={m + g} y2={size} />
          </g>
        )
      }}
    </Local>
  )
}

/** Inductor: four coil bumps between leads. */
export function Ind({ a, b, role = 'c1', w = 1.8, bumps = 4 }: { a: Pt; b: Pt; role?: Role; w?: number; bumps?: number }) {
  return (
    <Local a={a} b={b}>
      {(L) => {
        const lead = Math.min(10, L * 0.2)
        const span = L - 2 * lead
        const r = span / bumps / 2
        let d = `M0,0 L${lead},0`
        for (let k = 0; k < bumps; k++) d += ` a${r},${r} 0 0 1 ${2 * r},0`
        d += ` L${L},0`
        return <path d={d} fill="none" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" style={{ stroke: col(role) }} />
      }}
    </Local>
  )
}

/** Switch between a and b: a lever from a that is closed (touches b) or open (lifted). */
export function Sw({ a, b, closed, role = 'ink', w = 1.8 }: { a: Pt; b: Pt; closed?: boolean; role?: Role; w?: number }) {
  return (
    <Local a={a} b={b}>
      {(L) => {
        const p = 8
        const q = L - 8
        const tip: Pt = closed ? [q, 0] : [q - 4, -Math.min(14, L * 0.35)]
        return (
          <g fill="none" strokeWidth={w} strokeLinecap="round" style={{ stroke: col(role) }}>
            <line x1={0} y1={0} x2={p} y2={0} />
            <line x1={q} y1={0} x2={L} y2={0} />
            <line x1={p} y1={0} x2={tip[0]} y2={tip[1]} />
            <circle cx={p} cy={0} r={2.2} style={{ fill: 'var(--color-paper)' }} />
            <circle cx={q} cy={0} r={2.2} style={{ fill: 'var(--color-paper)' }} />
          </g>
        )
      }}
    </Local>
  )
}

/** Plain wire helper re-exported for schematic code in the chapter files. */
export { Wire }
