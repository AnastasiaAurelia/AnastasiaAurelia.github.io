import { Arr, Dt, Frame, Gnd, ISrc, Res, T, VSrc, Wire, along, type Pt, type Role } from './shared'

/**
 * Chapter 2 circuit drawings.
 * Ladder: the bridge of f2-1 / f2-2 (nodes A top-left, B middle-left, D middle-right, C bottom/ground).
 * StdCircuit: the standard one-node circuit of f2-3, f2-4, i2-1 and i2-2 (V and R1 into node e, R2 to ground, I into e).
 */

const A: Pt = [96, 40]
const B: Pt = [96, 140]
const C: Pt = [96, 240]
const D: Pt = [214, 140]
const subs = ['₁', '₂', '₃', '₄', '₅']

const EL: { from: Pt; to: Pt; side: 1 | -1 }[] = [
  { from: A, to: B, side: 1 },
  { from: B, to: C, side: 1 },
  { from: B, to: D, side: -1 },
  { from: A, to: D, side: -1 },
  { from: D, to: C, side: -1 },
]

export function Ladder({ mode, label }: { mode: 'labels' | 'node'; label: string }) {
  const node = mode === 'node'
  return (
    <Frame w={280} h={282} label={label} maxWidth={460}>
      {/* source and rails */}
      <Wire pts={[[26, 40], A, [214, 40]]} />
      <Wire pts={[[26, 40], [26, 129]]} />
      <Wire pts={[[26, 151], [26, 240], C, [214, 240]]} />
      <VSrc at={[26, 140]} r={11} plus="up" role="c2" />
      <T x={26} y={174} role="c2" bold>
        {node ? 'V₀ = 12 V' : 'v₀'}
      </T>
      {!node ? (
        <g>
          <Arr from={[26, 62]} to={[26, 96]} role="c2" w={1.8} />
          <T x={34} y={84} anchor="start" role="c2">
            i₀
          </T>
        </g>
      ) : null}
      {EL.map((e, k) => {
        const il = along(e.from, e.to, 0.4, e.side * 27)
        const vl = along(e.from, e.to, 0.8, e.side * 27)
        const pl = along(e.from, e.to, 0.1, e.side * 13)
        const ml = along(e.from, e.to, 0.9, e.side * 13)
        const a1 = along(e.from, e.to, 0.3, e.side * 11)
        const a2 = along(e.from, e.to, 0.62, e.side * 11)
        return (
          <g key={k}>
            <Res a={e.from} b={e.to} role="c1" />
            {!node ? (
              <g>
                <Arr from={a1} to={a2} role="c2" w={1.8} />
                <T x={il[0]} y={il[1] + 4} role="c2">
                  {`i${subs[k]}`}
                </T>
                <T x={vl[0]} y={vl[1] + 4} role="c1">
                  {`v${subs[k]}`}
                </T>
                <T x={pl[0]} y={pl[1] + 4} role="c1" bold>
                  +
                </T>
                <T x={ml[0]} y={ml[1] + 4} role="c1" bold>
                  −
                </T>
              </g>
            ) : null}
          </g>
        )
      })}
      {/* resistor names */}
      {EL.map((e, k) => {
        const p = along(e.from, e.to, k === 2 ? 0.64 : 0.5, e.side * -17)
        return (
          <T key={`n${k}`} x={p[0]} y={p[1] + 4} role="muted" anchor={k === 2 ? 'middle' : e.side === 1 ? 'start' : 'end'}>
            {`R${subs[k]}`}
          </T>
        )
      })}
      <Dt at={A} />
      <Dt at={B} r={node ? 5 : 3.2} role={node ? 'c3' : 'ink'} />
      <Dt at={D} r={node ? 5 : 3.2} role={node ? 'c3' : 'ink'} />
      <Dt at={C} />
      <Gnd at={C} />
      <T x={A[0]} y={29} bold>
        {node ? 'A  12 V' : 'A'}
      </T>
      <T x={108} y={158} bold anchor="start" role={node ? 'c3' : 'ink'}>
        {node ? 'B  e₁' : 'B'}
      </T>
      <T x={204} y={158} bold anchor="end" role={node ? 'c3' : 'ink'}>
        {node ? 'D  e₂' : 'D'}
      </T>
      <T x={110} y={236} bold anchor="start">
        C
      </T>
      {node ? (
        <g>
          {/* branch currents leaving B and D (c2), and the 2 mA source into D */}
          <Arr from={[86, 132]} to={[86, 112]} role="c2" w={1.8} />
          <Arr from={[86, 148]} to={[86, 168]} role="c2" w={1.8} />
          <Arr from={[106, 130]} to={[134, 130]} role="c2" w={1.8} />
          <Arr from={[224, 132]} to={[224, 112]} role="c2" w={1.8} />
          <Arr from={[224, 148]} to={[224, 168]} role="c2" w={1.8} />
          <Arr from={[202, 150]} to={[174, 150]} role="c2" w={1.8} />
          <Wire pts={[D, [258, 140], [258, 178]]} />
          <ISrc at={[258, 190]} r={11} dir={[0, -1]} role="c2" />
          <Wire pts={[[258, 202], [258, 240], [214, 240]]} />
          <T x={244} y={196} anchor="end" role="c2" bold>
            I₁ = 2 mA
          </T>
        </g>
      ) : null}
    </Frame>
  )
}

export interface StdTexts {
  v: string
  r1: string
  r2: string
  i: string
  e?: string
}

/** mode: full circuit, V alone (current source open), or I alone (voltage source shorted). */
export function StdCircuit({ mode, t, label, eRole = 'c3' }: { mode: 'full' | 'v' | 'i'; t: StdTexts; label: string; eRole?: Role }) {
  const E: Pt = [140, 44]
  return (
    <Frame w={270} h={176} label={label} maxWidth={440}>
      {/* left branch: source or short */}
      {mode === 'i' ? (
        <g>
          <Wire pts={[[30, 44], [30, 150]]} role="c4" dashed />
          <T x={40} y={100} anchor="start" role="c4" bold>
            short
          </T>
        </g>
      ) : (
        <g>
          <Wire pts={[[30, 44], [30, 89]]} />
          <Wire pts={[[30, 111], [30, 150]]} />
          <VSrc at={[30, 100]} r={11} plus="up" role="c2" />
          <T x={46} y={104} anchor="start" role="c2" bold>
            {t.v}
          </T>
        </g>
      )}
      <Wire pts={[[30, 44], [52, 44]]} />
      <Res a={[52, 44]} b={[112, 44]} role="c1" />
      <T x={82} y={30} role="c1">
        {t.r1}
      </T>
      <Wire pts={[[112, 44], E]} />
      <Wire pts={[E, [140, 70]]} />
      <Res a={[140, 70]} b={[140, 124]} role="c1" />
      <Wire pts={[[140, 124], [140, 150]]} />
      <T x={130} y={92} anchor="end" role="c1">
        {t.r2.split('|')[0]}
      </T>
      <T x={130} y={106} anchor="end" role="c1">
        {t.r2.split('|')[1] ?? ''}
      </T>
      {/* right branch: current source or open */}
      {mode === 'v' ? (
        <g>
          <Wire pts={[E, [215, 44], [215, 66]]} role="c4" dashed />
          <Wire pts={[[215, 134], [215, 150]]} role="c4" dashed />
          <T x={215} y={104} role="c4" bold>
            open
          </T>
        </g>
      ) : (
        <g>
          <Wire pts={[E, [215, 44], [215, 89]]} />
          <ISrc at={[215, 100]} r={11} dir={[0, -1]} role="c2" />
          <Wire pts={[[215, 111], [215, 150]]} />
          <T x={199} y={104} anchor="end" role="c2" bold>
            {t.i}
          </T>
        </g>
      )}
      <Wire pts={[[30, 150], [215, 150]]} />
      <Dt at={E} r={4.5} role={eRole} />
      <Dt at={[140, 150]} />
      <Gnd at={[140, 150]} />
      <T x={146} y={36} anchor="start" role={eRole} bold>
        {t.e ?? 'e'}
      </T>
    </Frame>
  )
}
