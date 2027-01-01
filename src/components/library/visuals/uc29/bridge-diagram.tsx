import { Arr, Dt, Frame, Gnd, Res, T, VSrc, Wire, along, col, type Pt, type Role } from './shared'

/**
 * The five-resistor bridge of UC29 Figure 1.5 and Interactive 1.6 (nodes a top, b left, d right, c bottom/reference,
 * source V on the far left). The viewBox is 270 wide so 12-unit text stays >= 11 px in a 260 px column.
 */
const A: Pt = [130, 44]
const B: Pt = [70, 150]
const D: Pt = [190, 150]
const C: Pt = [130, 256]
const SRC: Pt = [22, 150]

const subs = ['₁', '₂', '₃', '₄', '₅']

interface Elem {
  from: Pt
  to: Pt
  /** +1 puts the labels on the right of the direction from→to (screen), −1 on the left. */
  side: 1 | -1
}

const ELEMS: Elem[] = [
  { from: A, to: B, side: 1 },
  { from: B, to: C, side: 1 },
  { from: B, to: D, side: -1 },
  { from: A, to: D, side: -1 },
  { from: D, to: C, side: -1 },
]

function LoopArc({ c, r, role, ccw, dashed, label }: { c: Pt; r: number; role: Role; ccw?: boolean; dashed?: boolean; label: string }) {
  const a0 = (-60 * Math.PI) / 180
  const sweep = (ccw ? -1 : 1) * ((300 * Math.PI) / 180)
  const a1 = a0 + sweep
  const p0: Pt = [c[0] + r * Math.cos(a0), c[1] + r * Math.sin(a0)]
  const p1: Pt = [c[0] + r * Math.cos(a1), c[1] + r * Math.sin(a1)]
  const dir = ccw ? -1 : 1
  const tan: Pt = [-Math.sin(a1) * dir, Math.cos(a1) * dir]
  return (
    <g>
      <path d={`M${p0[0]},${p0[1]} A${r},${r} 0 1 ${ccw ? 0 : 1} ${p1[0]},${p1[1]}`} fill="none" strokeWidth={1.8} strokeDasharray={dashed ? '4 3' : undefined} style={{ stroke: col(role) }} />
      <Arr from={[p1[0] - tan[0] * 3, p1[1] - tan[1] * 3]} to={[p1[0] + tan[0] * 3, p1[1] + tan[1] * 3]} role={role} w={1.8} head={7} />
      <T x={c[0]} y={c[1] + 4} role={role} bold>
        {label}
      </T>
    </g>
  )
}

export interface BridgeDiagramProps {
  /** Current text next to each resistor's arrow (default i₁ … i₅). */
  iText?: string[]
  /** Voltage text per resistor (default v₁ … v₅). */
  vText?: string[]
  /** Stroke widths per resistor (default 1.8). */
  widths?: number[]
  /** Draw the arrow on R3 reversed. */
  flipR3?: boolean
  hideR3Arrow?: boolean
  sourceText?: string
  isText?: string
  loops?: boolean
  label: string
}

export function BridgeDiagram({ iText, vText, widths, flipR3, hideR3Arrow, sourceText = 'V', isText = 'iₛ', loops, label }: BridgeDiagramProps) {
  const H = loops ? 296 : 286
  return (
    <Frame w={270} h={H} label={label} maxWidth={440}>
      <Wire pts={[A, [22, 44], [22, 139]]} />
      <Wire pts={[[22, 161], [22, 256], C]} />
      <VSrc at={SRC} r={11} plus="up" role="c2" />
      <T x={22} y={178} role="c2" bold>
        {sourceText}
      </T>
      <Arr from={[22, 112]} to={[22, 84]} role="c2" w={1.8} />
      <T x={30} y={102} anchor="start" role="c2">
        {isText}
      </T>
      {ELEMS.map((e, k) => {
        const w = widths?.[k] ?? 1.8
        const isR3 = k === 2
        const flip = isR3 && flipR3
        const a1 = along(e.from, e.to, 0.3, e.side * 11)
        const a2 = along(e.from, e.to, 0.62, e.side * 11)
        const showArrow = !(isR3 && hideR3Arrow)
        const il = along(e.from, e.to, 0.4, e.side * 27)
        const vl = along(e.from, e.to, 0.8, e.side * 27)
        const pl = along(e.from, e.to, 0.1, e.side * 13)
        const ml = along(e.from, e.to, 0.9, e.side * 13)
        return (
          <g key={k}>
            <Res a={e.from} b={e.to} role="c1" w={w} />
            {showArrow ? <Arr from={flip ? a2 : a1} to={flip ? a1 : a2} role="c2" w={1.8} /> : null}
            <T x={il[0]} y={il[1] + 4} role="c2">
              {iText?.[k] ?? `i${subs[k]}`}
            </T>
            <T x={vl[0]} y={vl[1] + 4} role="c1">
              {vText?.[k] ?? `v${subs[k]}`}
            </T>
            <T x={pl[0]} y={pl[1] + 4} role="c1" bold>
              +
            </T>
            <T x={ml[0]} y={ml[1] + 4} role="c1" bold>
              −
            </T>
          </g>
        )
      })}
      <Dt at={A} />
      <Dt at={B} />
      <Dt at={D} />
      <Dt at={C} />
      <Gnd at={C} />
      <T x={130} y={33} bold>
        a
      </T>
      <T x={60} y={172} bold anchor="end">
        b
      </T>
      <T x={204} y={146} bold anchor="start">
        d
      </T>
      <T x={146} y={254} bold anchor="start">
        c
      </T>
      {loops ? (
        <g>
          <LoopArc c={[47, 150]} r={10} role="c3" label="1" />
          <LoopArc c={[130, 96]} r={13} role="c1" dashed ccw label="3" />
          <Wire pts={[[6, 288], [6, 17], [179, 17], [239, 123], [239, 177], [179, 288], [6, 288]]} role="c4" w={1.8} />
          <Arr from={[60, 17]} to={[76, 17]} role="c4" w={1.8} />
          <T x={92} y={12} role="c4" bold>
            2
          </T>
        </g>
      ) : null}
    </Frame>
  )
}
