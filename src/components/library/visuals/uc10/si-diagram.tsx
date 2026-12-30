import { DArrow, DBox, DText, DiagramFrame, LoopMark, Pipe, Sign, Valve, arrowMid, roleColour, type Pnt, type Role } from './diagram'

/**
 * The SARS / SI / SIR stock-and-flow diagram with causal polarities and loop markers.
 *  - 'sars' (f2-1): stocks and links in the generic roles, loops R / B.
 *  - 'si'   (f3-1): stocks c1 (S) and c2 (I), valve c3, loops R1 (c2) and B1 (c4) highlighted.
 *  - 'sir'  (f3-2): the SI diagram plus the Recovered stock, the Recovery Rate and loop B2 (c3), inside a dashed "SI model" box.
 */
export type SiVariant = 'sars' | 'si' | 'sir'

const ARIA: Record<SiVariant, string> = {
  sars: 'Stock-and-flow diagram of the SARS model: Susceptible and Infected stocks joined by the Infection Rate flow; Infectivity (+) and Contacts Between Infected and Uninfected People (+) feed the Infection Rate; Susceptible (+) and Contact Frequency (+) feed Susceptible Contacts, which feeds Contacts Between (+); Infected (+) and Total Population (−) feed the Probability of Contact, which feeds Contacts Between (+). Loop R Contagion runs clockwise through Infected; loop B Depletion runs counter-clockwise through Susceptible.',
  si: 'Stock-and-flow diagram of the SI model with the reinforcing loop R1 Contagion (clockwise, through the Infected stock, no negative links) and the balancing loop B1 Depletion (counter-clockwise, through the Susceptible stock, one negative link). Contact Frequency, Infectivity and Total Population are exogenous.',
  sir: 'Stock-and-flow diagram of the SIR model: the SI model of Figure 3.1 inside a dashed box, plus a Recovered stock, a Recovery Rate flow from Infected to Recovered, and the exogenous Average Duration of Infectivity. Infected raises the Recovery Rate (+), the Recovery Rate drains Infected (−), forming the balancing loop B2 clockwise around the Infected stock.',
}

export function SiDiagram({ variant }: { variant: SiVariant }) {
  const sir = variant === 'sir'
  const sars = variant === 'sars'
  const W = sir ? 620 : 440
  const H = 472
  const sw = sir ? 110 : 120
  const cxS = sir ? 63 : 68
  const cxV = sir ? 185 : 220
  const cxI = sir ? 305 : 372
  const sy = 128
  const sh = 60
  const pipeY = sy + sh / 2
  const bend = sars ? 12 : 0
  // roles
  const rRole: Role = sars ? 'c2' : 'c2'
  const bRole: Role = sars ? 'c2' : 'c4'
  const rW = sars ? 1.7 : 3
  const bW = sars ? 1.7 : 3
  const exo: Role = sars ? 'c2' : 'muted'
  const exoW = sars ? 1.7 : 1.5
  const sharedRole: Role = sars ? 'c2' : 'ink'
  const sharedW = sars ? 1.7 : 3

  const curve = (a: Pnt, b: Pnt, k = bend): Pnt[] => {
    if (!k) return [a, b]
    const mx = (a[0] + b[0]) / 2
    const my = (a[1] + b[1]) / 2
    const dx = b[0] - a[0]
    const dy = b[1] - a[1]
    const len = Math.hypot(dx, dy) || 1
    return [a, [mx - (dy / len) * k, my + (dx / len) * k], b]
  }
  const Link = ({ pts, role, width, sign }: { pts: Pnt[]; role: Role; width: number; sign: '+' | '−' }) => {
    const m = arrowMid(pts)
    return (
      <g>
        <DArrow pts={pts} role={role} width={width} />
        <Sign x={m[0]} y={m[1]} s={sign} role={role} />
      </g>
    )
  }

  const ringY = 222
  const rx = (cxV + cxI) / 2
  const bx = (cxS + cxV) / 2
  const sRight = cxS + sw / 2
  const iLeft = cxI - sw / 2
  const iRight = cxI + sw / 2

  return (
    <DiagramFrame w={W} h={H} label={ARIA[variant]} minWidth={sir ? 575 : 420} maxWidth={sir ? 700 : 520} narrow={{ w: 288, h: sir ? 650 : 496, maxWidth: 420, children: <SiNarrow variant={variant} />, after: sir ? <p className="mt-2 text-sm text-ink">B1 acts on the inflow to I, B2 on the outflow.</p> : undefined }}>
      {sir ? (
        <g>
          <rect x={2} y={24} width={iRight + 16} height={H - 28} rx={10} className="fill-none" style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} strokeDasharray="7 5" />
          <DText x={10} y={40} lines={['SI model']} anchor="start" role="muted" bold size={12.5} />
        </g>
      ) : null}

      {/* stocks and the infection flow */}
      <DBox x={cxS - sw / 2} y={sy} w={sw} h={sh} lines={['Population', 'Susceptible', 'to SARS']} role="c1" />
      <DBox x={cxI - sw / 2} y={sy} w={sw} h={sh} lines={['Population', 'Infected', 'with SARS']} role={sars ? 'c1' : 'c2'} />
      <Pipe x1={sRight} x2={iLeft} y={pipeY} />
      <Valve x={cxV} y={pipeY} role={sars ? 'muted' : 'c3'} />
      <DText x={cxV} y={118} lines={['Infection Rate']} bold size={12.5} role={sars ? 'ink' : 'c3'} />
      <Sign x={sRight + 17} y={pipeY - 20} s="−" role={sars ? 'c2' : bRole} />
      <Sign x={iLeft - 17} y={pipeY - 20} s="+" role={sars ? 'c2' : rRole} />

      {/* exogenous: infectivity */}
      <DText x={cxV} y={50} lines={['Infectivity']} role={sars ? 'ink' : 'muted'} />
      <Link pts={curve([cxV, 64], [cxV, 103], sars ? -8 : 0)} role={exo} width={exoW} sign="+" />

      {/* contacts between */}
      <DText x={cxV} y={272} lines={['Contacts Between', 'Infected and', 'Uninfected People']} />
      <Link pts={curve([cxV, 252], [cxV, 171], sars ? -10 : 0)} role={sharedRole} width={sharedW} sign="+" />

      {/* susceptible side */}
      <Link pts={curve([cxS, 191], [cxS, 314])} role={bRole} width={bW} sign="+" />
      <DText x={cxS} y={335} lines={['Susceptible', 'Contacts']} />
      <Link pts={curve([cxS + 40, 324], [cxV - 62, 288])} role={bRole} width={bW} sign="+" />
      <DText x={cxS} y={440} lines={['Contact', 'Frequency']} role={sars ? 'ink' : 'muted'} />
      <Link pts={curve([cxS, 424], [cxS, 352], sars ? -8 : 0)} role={exo} width={exoW} sign="+" />

      {/* infected side */}
      <Link pts={curve([cxI, 191], [cxI, 312])} role={rRole} width={rW} sign="+" />
      <DText x={cxI} y={335} lines={['Probability of', 'Contact with', 'Infected Person']} />
      <Link pts={curve([cxI - 40, 322], [cxV + 62, 288])} role={rRole} width={rW} sign="+" />
      <DText x={cxI} y={440} lines={['Total', 'Population']} role={sars ? 'ink' : 'muted'} />
      <Link pts={curve([cxI, 424], [cxI, 358], sars ? 8 : 0)} role={exo} width={exoW} sign="−" />

      {/* loop markers */}
      <LoopMark cx={rx} cy={ringY} clockwise code={sars ? 'R' : 'R1'} caption={sars ? 'R Contagion' : 'R1 Contagion'} role={sars ? 'c3' : 'c2'} />
      <LoopMark cx={bx} cy={ringY} clockwise={false} code={sars ? 'B' : 'B1'} caption={sars ? 'B Depletion' : 'B1 Depletion'} role="c4" />

      {sir ? (
        <g>
          {/* Recovered stock and the recovery flow */}
          <DBox x={490} y={sy} w={110} h={sh} lines={['Population', 'Recovered', 'from SARS']} role="c3" />
          <Pipe x1={iRight} x2={490} y={pipeY} role="c3" />
          <Valve x={430} y={pipeY} role="c3" />
          <DText x={430} y={118} lines={['Recovery Rate']} bold role="c3" />
          <Sign x={472} y={pipeY - 20} s="+" role="c3" />
          <DText x={430} y={29} lines={['Average Duration', 'of Infectivity']} role="muted" />
          <DText x={430} y={52} lines={['(base 14 days)']} role="muted" size={12} />
          <Link pts={[[430, 72], [430, 105]]} role="muted" width={1.5} sign="−" />
          <Link pts={[[iRight - 22, sy], [366, 98], [386, 119]]} role="c3" width={3} sign="+" />
          <Link pts={[[430, 172], [382, 218], [iRight - 22, sy + sh + 2]]} role="c3" width={3} sign="−" />
          <LoopMark cx={392} cy={250} clockwise code="B2" caption="B2 Recovery" role="c3" />
          <DText x={512} y={338} lines={['B1 acts on the inflow to I,', 'B2 on the outflow']} role="ink" size={12.5} />
        </g>
      ) : null}
    </DiagramFrame>
  )
}

/**
 * Narrow drawing of the same diagram (container under the wide drawing's minimum width): the stocks form a column on
 * the right (S, then I, then for SIR also R, joined by vertical pipes) and every information variable sits in a column
 * on the left, so the drawing is 288 units wide and its text stays at 11 px or more.
 */
function SiNarrow({ variant }: { variant: SiVariant }) {
  const sir = variant === 'sir'
  const sars = variant === 'sars'
  // Mirror image of a left-to-right reading (stocks right, variables left): turning the wide drawing on its side the
  // other way would reverse every loop's direction of travel and contradict the loop markers.
  const cx = 236
  const sw = 92
  const sh = 56
  const col = 62
  const mid = 154
  const yS = 92
  const yV = 225
  const yI = 360
  const yRR = 512
  const yR = 602
  const rRole: Role = 'c2'
  const bRole: Role = sars ? 'c2' : 'c4'
  const exo: Role = sars ? 'c2' : 'muted'
  const exoW = sars ? 1.7 : 1.5
  const rW = sars ? 1.7 : 3
  const sharedRole: Role = sars ? 'c2' : 'ink'
  const Link = ({ pts, role, width, sign }: { pts: Pnt[]; role: Role; width: number; sign: '+' | '−' }) => {
    const m = arrowMid(pts)
    return (
      <g>
        <DArrow pts={pts} role={role} width={width} />
        <Sign x={m[0]} y={m[1]} s={sign} role={role} />
      </g>
    )
  }
  const pipeV = (y1: number, y2: number, role: Role) => (
    <g>
      <line x1={cx} y1={y1} x2={cx} y2={y2 - 10} style={{ stroke: roleColour(role) }} strokeWidth={7} strokeOpacity={0.55} />
      <polygon points={`${cx},${y2} ${cx - 7},${y2 - 15} ${cx + 7},${y2 - 15}`} style={{ fill: roleColour(role), fillOpacity: 0.7 }} />
    </g>
  )
  const loopCaption = (x: number, y: number, code: string, name: string, role: Role) => <DText x={x} y={y} lines={[code, name]} size={12} role={role} bold />
  return (
    <g>
      {sir ? (
        <g>
          <rect x={2} y={4} width={284} height={490} rx={10} className="fill-none" style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} strokeDasharray="7 5" />
          <DText x={278} y={20} lines={['SI model']} anchor="end" role="muted" bold size={12} />
        </g>
      ) : null}
      {/* stocks and the infection flow */}
      <DBox x={cx - sw / 2} y={yS - sh / 2} w={sw} h={sh} lines={['Population', 'Susceptible', 'to SARS']} role="c1" size={12} />
      {pipeV(yS + sh / 2, yI - sh / 2, 'muted')}
      <Valve x={cx} y={yV} role={sars ? 'muted' : 'c3'} />
      <DBox x={cx - sw / 2} y={yI - sh / 2} w={sw} h={sh} lines={['Population', 'Infected', 'with SARS']} role={sars ? 'c1' : 'c2'} size={12} />
      <Sign x={cx - 20} y={yS + sh / 2 + 16} s="−" role={sars ? 'c2' : bRole} />
      <Sign x={cx - 20} y={yI - sh / 2 - 16} s="+" role={sars ? 'c2' : rRole} />
      <DText x={cx - 20} y={yV - 20} lines={['Infection Rate']} anchor="end" bold size={12} role={sars ? 'ink' : 'c3'} />

      {/* information column, top to bottom */}
      <DText x={col} y={22} lines={['Contact', 'Frequency']} size={12} role={sars ? 'ink' : 'muted'} />
      <Link pts={[[col, 38], [col, 73]]} role={exo} width={exoW} sign="+" />
      <DText x={col} y={yS} lines={['Susceptible', 'Contacts']} size={12} />
      <Link pts={[[cx - sw / 2 - 4, yS], [col + 48, yS]]} role={bRole} width={rW} sign="+" />
      <Link pts={[[col, yS + 20], [col, yV - 30]]} role={bRole} width={rW} sign="+" />
      <DText x={col} y={yV} lines={['Contacts Between', 'Infected and', 'Uninfected People']} size={12} />
      <Link pts={[[col + 62, yV], [cx - 10, yV]]} role={sharedRole} width={sars ? 1.7 : 3} sign="+" />
      <Link pts={[[col, yI - 28], [col, yV + 30]]} role={rRole} width={rW} sign="+" />
      <DText x={col} y={yI} lines={['Probability of', 'Contact with', 'Infected Person']} size={12} />
      <Link pts={[[cx - sw / 2 - 4, yI], [col + 58, yI]]} role={rRole} width={rW} sign="+" />
      <DText x={col} y={yI + 108} lines={['Total', 'Population']} size={12} role={sars ? 'ink' : 'muted'} />
      <Link pts={[[col, yI + 91], [col, yI + 32]]} role={exo} width={exoW} sign="−" />

      {/* infectivity into the infection rate */}
      <DText x={mid} y={yV + 38} lines={['Infectivity']} size={12} role={sars ? 'ink' : 'muted'} />
      <Link pts={[[mid + 28, yV + 30], [cx - 8, yV + 10]]} role={exo} width={exoW} sign="+" />

      {/* loop markers */}
      <LoopMark cx={mid} cy={yS + 46} r={16} clockwise={false} code={sars ? 'B' : 'B1'} role="c4" />
      {loopCaption(mid, yS + 82, sars ? 'B' : 'B1', 'Depletion', 'c4')}
      <LoopMark cx={mid} cy={yI - 62} r={16} clockwise code={sars ? 'R' : 'R1'} role={sars ? 'c3' : 'c2'} />
      {loopCaption(mid, yI - 28, sars ? 'R' : 'R1', 'Contagion', sars ? 'c3' : 'c2')}

      {sir ? (
        <g>
          <Valve x={cx} y={yRR} role="c3" />
          {pipeV(yI + sh / 2, yR - sh / 2, 'c3')}
          <DText x={cx - 18} y={yRR + 26} lines={['Recovery Rate']} anchor="end" bold size={12} role="c3" />
          <DBox x={cx - sw / 2} y={yR - sh / 2} w={sw} h={sh} lines={['Population', 'Recovered', 'from SARS']} role="c3" size={12} />
          <Sign x={cx - 20} y={yR - sh / 2 - 16} s="+" role="c3" />
          <DText x={col} y={yRR + 12} lines={['Average Duration', 'of Infectivity', '(base 14 days)']} size={12} role="muted" />
          <Link pts={[[col + 58, yRR + 12], [cx - 14, yRR + 4]]} role="muted" width={1.5} sign="−" />
          <Link pts={[[cx - 10, yI + sh / 2 + 4], [cx + 4, yRR - 12]]} role="c3" width={3} sign="+" />
          <Link pts={[[cx - 14, yRR - 4], [118, yI + 90], [cx - sw / 2 - 2, yI + 18]]} role="c3" width={3} sign="−" />
          <LoopMark cx={182} cy={yI + 66} r={16} clockwise code="B2" role="c3" />
          {loopCaption(120, yI + 50, 'B2', 'Recovery', 'c3')}
        </g>
      ) : null}
    </g>
  )
}
