import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import {
  Arrow,
  LegendItem,
  Plane,
  PlaneText,
  Poly,
  PolyLine,
  RightAngle,
  Segment,
  SeriesLine,
  StrictSliderField,
  WidthBox,
  fmt,
  usePlane,
  type Vec2,
} from '@/components/library/viz-kit'
import { Curve } from '@/components/library/plot-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { Fig, Lines, MarkerSwatch, Panel, PanelGrid, PlaneMarker, ColourArrow, money, signed } from './shared'
import {
  MARKET,
  PUT_T,
  REBAL,
  THREE,
  TRIANGLE,
  TWO_STATE_DEFAULT,
  analyzeTwoState,
  callReplication,
  claimPayoff,
  panelA,
  panelB,
  panelC,
  payoff,
  payoffWindow,
  pricingMeasure,
  priceRange,
  rebalancing,
  replicate,
  stateCall,
  statePrices,
  triPoint,
  zeroCostDirection,
  zeroCostPoints,
  type ClaimType,
  type PortfolioPoint,
  type TwoStateInput,
} from './math-ch03'

/** Cloud of coloured dots (one per portfolio) inside a viz-kit <Plane>. */
function Scatter({ pts, r = 2.6 }: { pts: { at: Vec2; fill: string; stroke?: boolean; title?: string }[]; r?: number }) {
  const { sx, sy } = usePlane()
  return (
    <g>
      {pts.map((p, i) => (
        <circle key={i} cx={sx(p.at[0])} cy={sy(p.at[1])} r={r} style={{ fill: p.fill }} className={p.stroke ? 'stroke-ink' : undefined} strokeWidth={p.stroke ? 1.25 : 0}>
          {p.title ? <title>{p.title}</title> : null}
        </circle>
      ))}
    </g>
  )
}

/** Sequential colour (low = series 2, high = series 1) and diverging colour (negative series 1, zero paper, positive series 2). */
export const seq = (t: number): string => `color-mix(in srgb, var(--lib-c1) ${(Math.min(1, Math.max(0, t)) * 100).toFixed(1)}%, var(--lib-c2))`
const div = (v: number, range: number): string => {
  const t = Math.min(1, Math.abs(v) / range)
  return `color-mix(in srgb, var(${v < 0 ? '--lib-c1' : '--lib-c2'}) ${(t * 100).toFixed(1)}%, var(--color-paper))`
}

export function ColourBar({ label, lo, hi, mid, from, via, to, ariaLabel }: { label: string; lo: string; hi: string; mid?: string; from: string; via?: string; to: string; ariaLabel: string }) {
  return (
    <div className="mt-2" role="img" aria-label={ariaLabel}>
      <p className="text-xs text-ink-muted">{label}</p>
      <div className="h-2.5 w-full rounded-[2px] border border-line" style={{ background: `linear-gradient(to right, ${from}${via ? `, ${via}` : ''}, ${to})` }} />
      <div className="flex justify-between text-xs text-ink-muted">
        <span>{lo}</span>
        {mid ? <span>{mid}</span> : null}
        <span>{hi}</span>
      </div>
    </div>
  )
}

/* ───────────────────────── f3-1 ───────────────────────── */

function F31() {
  const rep = useMemo(() => callReplication(), [])
  const bond: Vec2 = [MARKET.BT, MARKET.BT]
  const stock: Vec2 = [MARKET.Sd, MARKET.Su]
  const call: Vec2 = [0, 15]
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="In the payoff plane a contract is a combination of the bond and stock arrows."
      note="Each arrow is the pair of payoffs (down, up) of one position at time T. The call's arrow is half the stock arrow plus −0.3365 times the bond arrow: buy half a share and borrow. Because the two asset arrows point in different directions, every point of the plane can be reached this way."
    >
      <WidthBox>
        {(width) => {
          const narrow = width < 300
          return (
      <Plane x={[-60, 130]} y={[-60, 130]} tickStep={20} maxHeight={560} axisLabels={narrow ? ['down', 'up'] : ['Payoff at T if down', 'Payoff at T if up']} label="Payoff plane with the bond arrow to (104, 104), the stock arrow to (70, 100), the call arrow to (0, 15), the scaled arrows −0.3365 times bond to (−35, −35) and 0.5 times stock to (35, 50), and the dashed parallelogram whose far corner is the call">
        <Curve pts={[[-60, -60], [130, 130]]} dotted muted width={1.5} />
        <Segment a={rep.bondScaled} b={call} className="stroke-ink-muted" dashed width={1} />
        <Segment a={rep.stockScaled} b={call} className="stroke-ink-muted" dashed width={1} />
        <Arrow to={rep.bondScaled} series="lib-c1" dashed width={2} />
        <Arrow to={rep.stockScaled} series="lib-c2" dashed width={2} />
        <Arrow to={bond} series="lib-c1" width={2.5} />
        <Arrow to={stock} series="lib-c2" width={2.5} />
        <Arrow to={call} series="lib-c3" width={4.5} />
        <PlaneText at={bond} series="lib-c1" offset={[6, -2]}>Bond</PlaneText>
        {narrow ? null : <PlaneText at={bond} series="lib-c1" offset={[6, 13]}>(104, 104)</PlaneText>}
        <PlaneText at={stock} series="lib-c2" anchor="end" offset={[-8, -6]}>{narrow ? 'Stock' : 'Stock (70, 100)'}</PlaneText>
        <PlaneText at={call} series="lib-c3" anchor="end" offset={[-10, -4]}>{narrow ? 'Call' : 'Call (0, 15)'}</PlaneText>
        <PlaneText at={rep.bondScaled} series="lib-c1" offset={[8, 18]}>{narrow ? '−0.34 bond' : '−0.3365 × bond'}</PlaneText>
        <PlaneText at={rep.stockScaled} series="lib-c2" anchor="end" offset={[-10, -10]}>{narrow ? '½ stock' : '0.5 × stock'}</PlaneText>
        {narrow ? null : <PlaneText at={[50, 50]} offset={[6, 22]} className="fill-ink-muted text-[12px] italic">same payoff in both states</PlaneText>}
      </Plane>
          )
        }}
      </WidthBox>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Bond arrow (104, 104) and −0.3365 × bond = (−35, −35) (dashed)</LegendItem>
        <LegendItem series="lib-c2">Stock arrow (70, 100) and 0.5 × stock = (35, 50) (dashed)</LegendItem>
        <LegendItem series="lib-c3">Call arrow (0, 15), strike 85 (thick)</LegendItem>
        <li>The dotted diagonal holds the riskless payoffs: the same in both states.</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

function F32() {
  const a = useMemo(() => panelA(), [])
  const b = useMemo(() => panelB(), [])
  const c = useMemo(() => panelC(), [])
  const zero = useMemo(() => zeroCostPoints(c), [c])
  const scatterB = useMemo(() => b.map((p: PortfolioPoint) => ({ at: p.pay, fill: seq(p.cost / 180), title: `πB ${fmt(p.piB, 1)}, πS ${fmt(p.piS, 1)}, cost ${fmt(p.cost, 1)}` })), [b])
  const scatterC = useMemo(
    () => c.map((p: PortfolioPoint) => ({ at: p.pay, fill: div(p.cost, 360), stroke: Math.abs(p.cost) < 1e-9, title: `πB ${fmt(p.piB, 1)}, πS ${fmt(p.piS, 1)}, cost ${fmt(p.cost, 1)}` })),
    [c],
  )
  const slope = zeroCostDirection(MARKET.S0, MARKET.rho, MARKET.Sd, MARKET.Su)
  const quadrant = (m: number): Vec2[] => [[0, 0], [m, 0], [m, m], [0, m]]
  return (
    <Fig
      id="f3-2"
      number="3.2"
      title="Which payoffs portfolios can reach depends on the constraints, and no zero-cost portfolio wins in both states."
      note="Each dot is one portfolio, placed at its two possible payoffs. Allowing more freedom (box, then shorting) enlarges the reachable set, and with unlimited shorting it would be the whole plane. The white zero-cost points lie on a line that avoids the shaded quadrant, which is what “no arbitrage” means here."
    >
      <p className="mb-3 text-sm text-ink-muted">In every panel the horizontal axis is the payoff at T if down and the vertical axis the payoff at T if up.</p>
      <PanelGrid cols={3}>
        <Panel title="(a) Fully invested, long only" footer={<>Eleven portfolios with π<sub>S</sub> from 0 to 1.25 and π<sub>B</sub> = 1 − 0.8π<sub>S</sub>, all costing 100.</>}>
          <Plane x={[-20, 140]} y={[-20, 140]} tickStep={20} maxHeight={360} axisLabels={['down', 'up']} label="Payoffs of eleven fully invested long-only portfolios as arrows from the origin, from all bond at (104, 104) to all stock at (87.5, 125), coloured by the number of shares">
            {a.map((p) => (
              <ColourArrow key={p.piS} to={p.pay} colour={seq(p.piS / 1.25)} width={1.25} head={6} />
            ))}
            <Scatter pts={a.map((p) => ({ at: p.pay, fill: seq(p.piS / 1.25), title: `πS ${fmt(p.piS, 3)}, payoff (${fmt(p.pay[0], 2)}, ${fmt(p.pay[1], 2)})` }))} r={3.2} />
            <PlaneText at={[104, 104]} anchor="end" offset={[-8, 16]}>all bond (104, 104)</PlaneText>
            <PlaneText at={[87.5, 125]} anchor="end" offset={[-8, -8]}>all stock (87.5, 125)</PlaneText>
          </Plane>
          <ColourBar label="π_S (shares held)" lo="0" hi="1.25" from="var(--lib-c2)" to="var(--lib-c1)" ariaLabel="Colour scale from 0 shares to 1.25 shares" />
        </Panel>
        <Panel title="(b) Box: 0 ≤ πB, πS ≤ 1" footer="A 11 by 11 grid with step 0.1 (121 portfolios); the corners are (0, 0), (104, 104), (70, 100) and (174, 204).">
          <Plane x={[-20, 220]} y={[-20, 220]} tickStep={40} maxHeight={360} axisLabels={['down', 'up']} label="Payoffs of 121 box-constrained portfolios filling a parallelogram with corners (0, 0), (104, 104), (70, 100) and (174, 204), coloured by cost">
            <Poly pts={[[0, 0], [104, 104], [174, 204], [70, 100]]} series="lib-ink" opacity={0.04} width={1} />
            <Scatter pts={scatterB} r={2.6} />
          </Plane>
          <ColourBar label="Cost V₀" lo="0" hi="180" from="var(--lib-c2)" to="var(--lib-c1)" ariaLabel="Colour scale for the cost from 0 to 180" />
        </Panel>
        <Panel title="(c) Shorting: −2 ≤ πB, πS ≤ 2" footer="Zero-cost portfolios: never positive in both states. A 41 by 41 grid with step 0.1 (1,681 portfolios); exactly 9 of them cost nothing (outlined).">
          <Plane x={[-420, 420]} y={[-420, 420]} tickStep={200} maxHeight={360} axisLabels={['down', 'up']} label="Payoffs of 1681 portfolios with shorting allowed, coloured by cost from negative through zero to positive; the nine zero-cost portfolios lie on a line through the second and fourth quadrants that never enters the shaded positive quadrant">
            <Poly pts={quadrant(420)} series="lib-c4" opacity={0.1} width={0.5} />
            <Scatter pts={scatterC} r={2} />
            <SeriesLine p={[0, 0]} d={slope} muted width={1.25} />
            <Scatter pts={zero.map((p) => ({ at: p.pay, fill: 'var(--color-paper)', stroke: true }))} r={3.4} />
            <PlaneMarker at={payoff(-0.8, 1)} shape="ring" series="lib-ink" size={6} title="πB = −0.8, πS = 1: payoff (−13.2, 16.8)" />
            <PlaneText at={payoff(-0.8, 1)} anchor="end" offset={[-10, 4]}>(−13.2, 16.8)</PlaneText>
          </Plane>
          <ColourBar label="Cost V₀" lo="−360" mid="0" hi="360" from="var(--lib-c1)" via="var(--color-paper)" to="var(--lib-c2)" ariaLabel="Diverging colour scale for the cost from minus 360 through 0 to 360" />
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f3-3 ───────────────────────── */

function F33() {
  const sp = useMemo(() => statePrices(), [])
  const z = zeroCostDirection(MARKET.S0, MARKET.rho, MARKET.Sd, MARKET.Su)
  const psi40: Vec2 = [sp.psi[0] * 40, sp.psi[1] * 40]
  const zb = zeroCostDirection(100, MARKET.rho, MARKET.Sd, MARKET.Su)
  const quad: Vec2[] = [[0, 0], [40, 0], [40, 40], [0, 40]]
  const dot = sp.psi[0] * z[0] + sp.psi[1] * z[1]
  return (
    <Fig
      id="f3-3"
      number="3.3"
      title="No arbitrage means the zero-cost line has a normal vector with positive entries."
      note="The black line holds the payoffs of all portfolios that cost nothing today. On the left it crosses only the second and fourth quadrants, and the positive vector ψ is perpendicular to it. On the right the stock is overpriced, the line enters the positive quadrant, and a zero-cost portfolio pays off in both states."
    >
      <p className="mb-3 text-sm text-ink-muted">Horizontal axis: payoff at T if down. Vertical axis: payoff at T if up.</p>
      <PanelGrid>
        <Panel title="(a) Arbitrage-free, S₀ = 80" footer={<>Direction z = (−13.2, 16.8); ψ = (0.56, 0.44)/1.04 ≈ ({fmt(sp.psi[0], 4)}, {fmt(sp.psi[1], 4)}), drawn ×40; ψ·z = {fmt(dot, 6)}.</>}>
          <Plane x={[-40, 40]} y={[-40, 40]} tickStep={20} maxHeight={420} axisLabels={['down', 'up']} label="Payoff plane for S0 = 80: the zero-cost line through the second and fourth quadrants and the positive state-price vector psi drawn to (21.54, 16.92), perpendicular to the line, with the positive quadrant shaded">
            <Poly pts={quad} series="lib-c4" opacity={0.15} width={0.5} />
            <SeriesLine p={[0, 0]} d={z} series="lib-c1" width={3.5} />
            <RightAngle a={psi40} b={[-z[0], -z[1]]} size={4} />
            <Arrow to={psi40} series="lib-c2" width={2.5} />
            <PlaneText at={psi40} series="lib-c2" anchor="end" offset={[-8, -8]}>ψ ×40</PlaneText>
          </Plane>
        </Panel>
        <Panel title="(b) Above the band, S₀ = 100" footer="Short 1 share, buy 1 bond: profit (34, 4) at zero cost, positive in both states.">
          <Plane x={[-40, 40]} y={[-40, 40]} tickStep={20} maxHeight={420} axisLabels={['down', 'up']} label="Payoff plane for S0 = 100: the zero-cost line through the third and first quadrants enters the shaded positive quadrant; the point (34, 4) is the payoff of shorting one share and buying one bond at zero cost">
            <Poly pts={quad} series="lib-c4" opacity={0.15} width={0.5} />
            <SeriesLine p={[0, 0]} d={zb} series="lib-c1" width={3.5} />
            <Curve pts={[[0, 0], [40, (4 / 34) * 40]]} series="lib-c3" width={5} />
            <PlaneMarker at={[34, 4]} shape="circle" series="lib-c3" size={7.5} title="short 1 share, buy 1 bond: profit (34, 4) at zero cost" />
            <PlaneText at={[34, 4]} series="lib-c3" anchor="end" offset={[-10, -12]}>(34, 4)</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Zero-cost line: payoffs πS (S_T − S₀ρ) of portfolios that cost nothing</LegendItem>
        <LegendItem series="lib-c2">State-price vector ψ (left)</LegendItem>
        <LegendItem series="lib-c3">Ray π_S &lt; 0 and the arbitrage point (right)</LegendItem>
        <LegendItem series="lib-c4">Closed positive quadrant (shaded)</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i3-1 ───────────────────────── */

function BandBars({ input, res }: { input: TwoStateInput; res: ReturnType<typeof analyzeTwoState> }) {
  return (
    <WidthBox>
      {(width) => {
        const w = Math.max(140, width)
        const l = 14
        const r = w - 14
        const sx = (v: number) => l + (Math.min(150, Math.max(0, v)) / 150) * (r - l)
        const ok = res.qu !== null && res.qd !== null && res.qu >= 0 && res.qu <= 1
        const qx = (v: number) => l + v * (r - l)
        const bandLo = Math.max(0, Math.min(150, res.band[0]))
        const bandHi = Math.max(0, Math.min(150, res.band[1]))
        const showBand = res.band[1] > res.band[0]
        return (
          <svg width={w} height={150} viewBox={`0 0 ${w} 150`} role="img" aria-label={`Today's stock price ${fmt(input.S0, 2)} on a bar from 0 to 150 with the no-arbitrage band from ${fmt(res.band[0], 2)} to ${fmt(res.band[1], 2)}, and a bar of the risk-neutral probabilities`} className="block max-w-full select-none">
            <text x={l} y={14} className="fill-ink-muted text-[12px]">{w < 260 ? "S₀ against the band" : "Stock price S₀ against the no-arbitrage band"}</text>
            <rect x={l} y={26} width={r - l} height={18} className="fill-none stroke-ink-muted" strokeWidth={1.25} />
            {showBand ? <rect x={sx(bandLo)} y={26} width={Math.max(0, sx(bandHi) - sx(bandLo))} height={18} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.35 }} /> : null}
            <line x1={sx(input.S0)} x2={sx(input.S0)} y1={20} y2={50} className="stroke-ink" strokeWidth={2.5} />
            {[0, 50, 100, 150].map((t) => (
              <text key={t} x={sx(t)} y={64} textAnchor={t === 0 ? 'start' : t === 150 ? 'end' : 'middle'} className="fill-ink-muted text-[11px]">{t}</text>
            ))}
            <text x={sx(input.S0)} y={78} textAnchor={input.S0 > 110 ? 'end' : input.S0 < 40 ? 'start' : 'middle'} className="fill-ink text-[12px] font-semibold">{`S₀ = ${fmt(input.S0, 2)}`}</text>
            <text x={l} y={104} className="fill-ink-muted text-[12px]">{w < 260 ? "Probabilities q" : "Risk-neutral probabilities"}</text>
            {ok ? (
              <g>
                <rect x={l} y={112} width={qx(res.qd!) - l} height={20} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.85 }} />
                <rect x={qx(res.qd!)} y={112} width={r - qx(res.qd!)} height={20} style={{ fill: 'var(--lib-c2)', fillOpacity: 0.85 }} />
                <text x={l + 4} y={147} className="text-[11px]" style={{ fill: 'var(--lib-c1)' }}>{`q_d ${w < 260 ? "" : "= "}${fmt(res.qd!, 4)}`}</text>
                <text x={r - 4} y={147} textAnchor="end" className="text-[11px]" style={{ fill: 'var(--lib-c2)' }}>{`q_u ${w < 260 ? "" : "= "}${fmt(res.qu!, 4)}`}</text>
              </g>
            ) : (
              <text x={l} y={126} className="fill-ink-muted text-[12px]">{res.qu === null ? 'not defined' : w < 260 ? 'q_u outside [0, 1]' : `q_u = ${fmt(res.qu, 4)} is outside [0, 1]: no probabilities`}</text>
            )}
            {!ok && res.qu !== null && w < 260 ? <text x={l} y={144} className="fill-ink-muted text-[12px]">no probabilities</text> : null}
          </svg>
        )
      }}
    </WidthBox>
  )
}

const I31_TYPES = [
  { value: 'call', label: 'Call' },
  { value: 'put', label: 'Put' },
  { value: 'custom', label: 'Custom' },
]

function I31() {
  const [inp, setInp] = useState<TwoStateInput>(TWO_STATE_DEFAULT)
  const set = (patch: Partial<TwoStateInput>) => setInp((p) => ({ ...p, ...patch }))
  const res = useMemo(() => analyzeTwoState(inp), [inp])
  const claim = claimPayoff(inp)
  const rep = useMemo(() => (res.status === 'badOrder' ? null : replicate(claim, res.BT, 100, inp.S0, inp.Sd, inp.Su)), [res, claim, inp.S0, inp.Sd, inp.Su])
  const bond: Vec2 = [res.BT, res.BT]
  const stock: Vec2 = [inp.Sd, inp.Su]
  const bondScaled: Vec2 | null = rep ? [rep.piB * res.BT, rep.piB * res.BT] : null
  const stockScaled: Vec2 | null = rep ? [rep.piS * inp.Sd, rep.piS * inp.Su] : null
  const win = payoffWindow([bond, stock, claim as Vec2, ...(bondScaled ? [bondScaled] : []), ...(stockScaled ? [stockScaled] : [])])
  const tickStep = (() => {
    const span = Math.max(win.x[1] - win.x[0], win.y[1] - win.y[0])
    const raw = span / 6
    const mag = 10 ** Math.floor(Math.log10(raw))
    const f = raw / mag
    return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * mag
  })()
  const usePctFmt = res.status === 'ok'
  const statusLine = (): ReactNode => {
    if (res.status === 'badOrder') return <>The up-state price must exceed the down-state price{res.riskless ? ': the stock is then riskless; see Exercise 4' : ''}.</>
    if (res.arbitrage && res.status === 'arbHigh')
      return `Arbitrage: short 1 share, buy ${fmt(res.arbitrage.bonds, 2)} bonds. Cost 0. Profit: up ${fmt(res.arbitrage.up, 2)}, down ${fmt(res.arbitrage.down, 2)}.`
    if (res.arbitrage && res.status === 'arbLow')
      return `Arbitrage: borrow ${fmt(inp.S0, 2)} (sell ${fmt(res.arbitrage.bonds, 2)} bonds), buy 1 share. Cost 0. Profit: up ${fmt(res.arbitrage.up, 2)}, down ${fmt(res.arbitrage.down, 2)}.`
    return 'No arbitrage: the claim has exactly one price.'
  }
  const bandText = `${fmt(res.band[0], 2)} < ${fmt(inp.S0, 2)} < ${fmt(res.band[1], 2)}`
  return (
    <Fig
      id="i3-1"
      number="3.4"
      kind="Interactive"
      title="Price a claim in the two-state market, or find the arbitrage."
      note="The arrows are payoffs (down, up) at time T; the bar shows where today's stock price sits relative to the no-arbitrage band. Inside the band the two price readouts always agree; move S₀ to an edge and one risk-neutral probability goes to zero."
    >
      <PanelGrid>
        <Panel title="Payoff plane (down, up)">
          <Plane x={win.x} y={win.y} maxHeight={420} axisLabels={['down', 'up']} label={`Payoff plane with the bond arrow to (${fmt(bond[0], 2)}, ${fmt(bond[1], 2)}), the stock arrow to (${fmt(stock[0], 2)}, ${fmt(stock[1], 2)}) and the claim arrow to (${fmt(claim[0], 2)}, ${fmt(claim[1], 2)})${rep ? ' with the replication parallelogram' : ''}`} tickStep={tickStep}>
            {rep && bondScaled && stockScaled ? (
              <>
                <Segment a={bondScaled} b={[claim[0], claim[1]]} className="stroke-ink-muted" dashed width={1} />
                <Segment a={stockScaled} b={[claim[0], claim[1]]} className="stroke-ink-muted" dashed width={1} />
                <Arrow to={bondScaled} series="lib-c1" dashed width={1.75} />
                <Arrow to={stockScaled} series="lib-c2" dashed width={1.75} />
              </>
            ) : null}
            <Arrow to={bond} series="lib-c1" width={2.5} />
            <Arrow to={stock} series="lib-c2" width={2.5} />
            <Arrow to={claim as Vec2} series="lib-c3" width={4} />
            <PlaneText at={bond} series="lib-c1" offset={[6, 16]}>bond</PlaneText>
            <PlaneText at={stock} series="lib-c2" anchor="end" offset={[-6, -6]}>stock</PlaneText>
            <PlaneText at={claim as Vec2} series="lib-c3" anchor="end" offset={[-8, -6]}>claim</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Today's price and risk-neutral probabilities">
          <BandBars input={inp} res={res} />
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Bond (B_T, B_T), B_T = 100ρ; dashed: π_B × bond</LegendItem>
        <LegendItem series="lib-c2">Stock (S_T^d, S_T^u); dashed: π_S × stock</LegendItem>
        <LegendItem series="lib-c3">Claim payoff; its parallelogram is dashed grey</LegendItem>
        <LegendItem series="lib-c3">Shaded green on the bar: the band (S_T^d/ρ, S_T^u/ρ); the black tick is S₀</LegendItem>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="ρ" label="Growth factor ρ" value={inp.rho} min={1} max={1.2} step={0.005} onChange={(v) => set({ rho: v })} format={(v) => fmt(v, 3)} />
          <StrictSliderField name="S₀" label="Stock price S₀" value={inp.S0} min={10} max={150} step={0.5} onChange={(v) => set({ S0: v })} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="S_T^u" label="Up-state stock price S_T^u" value={inp.Su} min={10} max={200} step={0.5} onChange={(v) => set({ Su: v })} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="S_T^d" label="Down-state stock price S_T^d" value={inp.Sd} min={0} max={200} step={0.5} onChange={(v) => set({ Sd: v })} format={(v) => fmt(v, 2)} />
        </ControlGrid>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="flex items-center gap-2 text-sm text-ink-muted">
            Claim
            <Toggle label="Claim type" options={I31_TYPES} value={inp.type} onChange={(v) => set({ type: v as ClaimType })} />
          </span>
          <ResetButton onClick={() => setInp(TWO_STATE_DEFAULT)} />
        </div>
        <div className="mt-5">
          <ControlGrid max={2}>
            {inp.type !== 'custom' ? (
              <StrictSliderField name="K" label="Strike K" value={inp.K} min={0} max={200} step={0.5} onChange={(v) => set({ K: v })} format={(v) => fmt(v, 2)} />
            ) : (
              <>
                <StrictSliderField name="C_T^d" label="Claim payoff if down C_T^d" value={inp.Cd} min={-200} max={200} step={0.5} onChange={(v) => set({ Cd: v })} format={(v) => fmt(v, 2)} />
                <StrictSliderField name="C_T^u" label="Claim payoff if up C_T^u" value={inp.Cu} min={-200} max={200} step={0.5} onChange={(v) => set({ Cu: v })} format={(v) => fmt(v, 2)} />
              </>
            )}
          </ControlGrid>
        </div>
      </div>
      <Lines>
        {res.status !== 'badOrder' ? (
          <p>
            <InlineMath latex="S_T^d/\rho < S_0 < S_T^u/\rho" />: {bandText}
          </p>
        ) : null}
        <p className={res.status === 'ok' ? '' : 'font-semibold'} role="status">{statusLine()}</p>
        <p>
          Claim payoffs (down, up): ({fmt(claim[0], 2)}, {fmt(claim[1], 2)})
        </p>
      </Lines>
      {res.status !== 'badOrder' && res.qu !== null && res.qd !== null && res.piB !== null && res.piS !== null ? (
        <div className="mt-4">
          <StatGrid cols={4}>
            <Stat label="qᵘ" value={fmt(res.qu, 4)} />
            <Stat label="qᵈ" value={fmt(res.qd, 4)} />
            <Stat label="π_B (bonds)" value={fmt(res.piB, 5)} />
            <Stat label="π_S (shares)" value={fmt(res.piS, 5)} />
            {usePctFmt && res.replicationCost !== null && res.riskNeutral !== null ? (
              <>
                <Stat label="Price: replication cost π_B B₀ + π_S S₀" value={fmt(res.replicationCost, 4)} emphasis />
                <Stat label="Price: risk-neutral value (qᵘCᵘ + qᵈCᵈ)/ρ" value={fmt(res.riskNeutral, 4)} emphasis />
              </>
            ) : null}
          </StatGrid>
        </div>
      ) : null}
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

const BAR_MAX = 3.5

function RangeBars({ callOn, c, callRange, putRange, putPrice, ok }: { callOn: boolean; c: number; callRange: [number, number]; putRange: [number, number]; putPrice: number; ok: boolean }) {
  return (
    <WidthBox>
      {(width) => {
        const w = Math.max(220, width)
        const l = 14
        const r = w - 14
        const sx = (v: number) => l + (Math.min(BAR_MAX, Math.max(0, v)) / BAR_MAX) * (r - l)
        const row = (y: number, label: string, rng: [number, number], marker: number | null, markerOk: boolean) => (
          <g>
            <text x={l} y={y - 6} className="fill-ink-muted text-[12px]">{label}</text>
            <rect x={l} y={y} width={r - l} height={14} className="fill-none stroke-ink-muted" strokeWidth={1.25} />
            <rect x={sx(rng[0])} y={y} width={sx(rng[1]) - sx(rng[0])} height={14} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.35 }} />
            <circle cx={sx(rng[0])} cy={y + 7} r={4} className="fill-paper" style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2} />
            <circle cx={sx(rng[1])} cy={y + 7} r={4} className="fill-paper" style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2} />
            {marker !== null ? (
              markerOk ? <circle cx={sx(marker)} cy={y + 7} r={5.5} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} /> : <path d={`M${sx(marker) - 5},${y + 2}L${sx(marker) + 5},${y + 12}M${sx(marker) - 5},${y + 12}L${sx(marker) + 5},${y + 2}`} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.5} />
            ) : null}
          </g>
        )
        return (
          <svg width={w} height={130} viewBox={`0 0 ${w} 130`} role="img" aria-label={`Arbitrage-free price ranges: call from ${fmt(callRange[0], 4)} to ${fmt(callRange[1], 4)}, put from ${fmt(putRange[0], 4)} to ${fmt(putRange[1], 4)}${callOn ? `; call price ${fmt(c, 2)}` : ''}`} className="block max-w-full select-none">
            {row(24, 'call price range (open interval)', callRange, callOn ? c : null, ok)}
            {row(70, 'put price range (open interval)', putRange, callOn && ok ? putPrice : null, true)}
            {[0, 1, 2, 3].map((t) => (
              <text key={t} x={sx(t)} y={116} textAnchor="middle" className="fill-ink-muted text-[11px]">{t}</text>
            ))}
          </svg>
        )
      }}
    </WidthBox>
  )
}

function I32() {
  const [on, setOn] = useState(true)
  const [c, setC] = useState(1.4)
  const res = useMemo(() => stateCall(c), [c])
  const callRange = useMemo(() => priceRange(THREE.callT), [])
  const putRange = useMemo(() => priceRange(PUT_T), [])
  const seg = useMemo(() => {
    const e0 = triPoint(pricingMeasure(0))
    const e1 = triPoint(pricingMeasure(THREE.tMax))
    return { e0, e1 }
  }, [])
  const sel = on && res.status === 'ok' ? triPoint(res.q) : null
  const tri: Vec2[] = [TRIANGLE.up, TRIANGLE.mid, TRIANGLE.down]
  const reset = () => {
    setOn(true)
    setC(1.4)
  }
  const portfolioText = (): string => {
    const p = res.portfolio
    if (!p) return ''
    const body = `${signed(p.bonds, 6)} bonds, ${signed(p.shares, 6)} shares, ${signed(p.calls, 6)} calls`
    if (res.status === 'middle') return `ψ₂ = ${fmt(res.psi[1], 6)} ≤ 0: arbitrage. Replicate the middle-state Arrow–Debreu security: ${body}; cost = ψ₂ (${fmt(p.cost, 6)} at c = ${fmt(c, 2)}), payoff (0, 1, 0).`
    return `ψ₃ = ${fmt(res.psi[2], 6)} ≤ 0: arbitrage. Replicate the down-state Arrow–Debreu security: ${body}; cost = 5c/24 (${fmt(p.cost, 6)} at c = ${fmt(c, 2)}), payoff (0, 0, 1).`
  }
  return (
    <Fig
      id="i3-2"
      number="3.5"
      kind="Interactive"
      title="Pricing measures of an incomplete market, and what a new option's price does to them."
      note="Each point of the triangle is a probability distribution over the three states; the thick segment holds every pricing measure of the bond-and-stock market. Adding a traded call at a price picks one point of the segment, so the market becomes complete; an out-of-range price picks no point and yields an arbitrage."
    >
      <PanelGrid>
        <Panel title="Probability triangle">
          <Plane bare equal x={[-1.4, 1.4]} y={[-0.25, 2.0]} maxHeight={380} label={`Probability triangle with vertices up, middle and down; the open segment of pricing measures from the middle vertex to the point (6/11, 0, 5/11) on the up-down edge${sel ? `; the selected measure q = (${fmt(res.q[0], 5)}, ${fmt(res.q[1], 5)}, ${fmt(res.q[2], 5)})` : ''}`}>
            <Poly pts={tri} series="lib-ink" opacity={0.04} width={1.5} />
            <PolyLine pts={[seg.e0, seg.e1]} series="lib-c1" width={5} />
            <PlaneMarker at={seg.e0} shape="ring" series="lib-c1" size={6} title="excluded endpoint (0, 1, 0)" />
            <PlaneMarker at={seg.e1} shape="ring" series="lib-c1" size={6} title="excluded endpoint (6/11, 0, 5/11)" />
            {sel ? <PlaneMarker at={sel} shape="circle" series="lib-c2" size={7} title="selected pricing measure" /> : null}
            <PlaneText at={TRIANGLE.up} anchor="middle" offset={[0, 18]}>up</PlaneText>
            <PlaneText at={TRIANGLE.mid} anchor="middle" offset={[0, -10]}>middle</PlaneText>
            <PlaneText at={TRIANGLE.down} anchor="middle" offset={[0, 18]}>down</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Arbitrage-free price ranges">
          <RangeBars callOn={on} c={c} callRange={callRange} putRange={putRange} putPrice={res.putPrice} ok={res.status === 'ok'} />
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Pricing measures of the bond-and-stock market (thick segment, hollow endpoints excluded)</LegendItem>
        <li className="flex items-baseline gap-2">
          <MarkerSwatch shape="circle" series="lib-c2" />
          <span>Measure selected by the call price (a cross on the range bar means the price is out of range)</span>
        </li>
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Add call (strike 22)
          <Toggle label="Add call (strike 22)" options={[{ value: 'on', label: 'On' }, { value: 'off', label: 'Off' }]} value={on ? 'on' : 'off'} onChange={(v) => setOn(v === 'on')} />
        </span>
        <ResetButton onClick={reset} />
      </div>
      <fieldset disabled={!on} className={`m-0 mt-5 min-w-0 border-0 p-0 ${on ? '' : 'opacity-50'}`}>
        <ControlGrid max={2}>
          <StrictSliderField name="Call price" label="Call price c" value={c} min={0} max={3} step={0.01} onChange={setC} format={(v) => fmt(v, 2)} />
        </ControlGrid>
      </fieldset>
      <Lines>
        <p>
          Incomplete market: rank 2 &lt; 3 states; pricing measures q = (t, 1 − 11t/6, 5t/6), 0 &lt; t &lt; {fmt(THREE.tMax, 4)}.
        </p>
        <p>
          Arbitrage-free price range of the call: ({fmt(callRange[0], 4)}, {fmt(callRange[1], 4)}); of the put with strike 22: ({fmt(putRange[0], 4)}, {fmt(putRange[1], 4)}).
        </p>
        {on && res.status === 'ok' ? (
          <>
            <p>ψ = ({fmt(res.psi[0], 6)}, {fmt(res.psi[1], 6)}, {fmt(res.psi[2], 6)})</p>
            <p>q = ({fmt(res.q[0], 5)}, {fmt(res.q[1], 5)}, {fmt(res.q[2], 5)}), t = {fmt(res.t, 4)}</p>
            <p>Unique put price ψ·(0, 1, 7) = {fmt(res.putPrice, 6)}</p>
            <p className="font-semibold">Complete and arbitrage-free: unique pricing measure.</p>
          </>
        ) : null}
        {on && res.status !== 'ok' ? <p className="font-semibold" role="status">{portfolioText()}</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f3-4 ───────────────────────── */

function F34() {
  const d = useMemo(() => rebalancing(), [])
  const bh: Vec2[] = d.buyHold.map((v, i) => [i, v])
  const rb: Vec2[] = d.rebalanced.map((v, i) => [i, v])
  const labels = ['date 0', 'date 1', 'date 2', 'rebalanced']
  const sub = ['', '', '', 'start of period 2']
  const stocks = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const
  return (
    <Fig
      id="f3-4"
      number="3.6"
      evidence="SYNTHESIS"
      title="Buy-and-hold weights drift towards winners; rebalancing resets them."
      note="Hypothetical growth factors, invented for the illustration. The rebalanced portfolio sells part of stock 1 after its 50% rise and buys the laggards, which pays off here because stock 1 falls in period 2."
    >
      <PanelGrid>
        <Panel title="Portfolio value">
          <Plane x={[-0.35, 2.45]} y={[950, 1200]} equal={false} aspect={0.8} tickStep={[1, 50]} axisLabels={['date', 'portfolio value ($)']} label="Portfolio value at dates 0, 1 and 2: buy and hold 1000, 1100, 1125 and rebalanced 1000, 1100, 1168.75">
            <PolyLine pts={bh} series="lib-c1" width={2} />
            <PolyLine pts={rb} series="lib-c2" width={2} />
            {bh.map((p) => (
              <PlaneMarker key={`b${p[0]}`} at={p} shape="circle" series="lib-c1" size={5} />
            ))}
            {rb.map((p) => (
              <PlaneMarker key={`r${p[0]}`} at={p} shape="square" series="lib-c2" size={4.5} />
            ))}
            <PlaneText at={bh[0]} anchor="start" offset={[8, -12]}>{money(d.buyHold[0], 0)}</PlaneText>
            <PlaneText at={bh[1]} anchor="end" offset={[-8, -12]}>{money(d.buyHold[1], 0)}</PlaneText>
            <PlaneText at={rb[2]} anchor="end" series="lib-c2" offset={[-8, -12]}>{money(d.rebalanced[2], 2)}</PlaneText>
            <PlaneText at={bh[2]} anchor="end" series="lib-c1" offset={[-8, 20]}>{money(d.buyHold[2], 0)}</PlaneText>
          </Plane>
          <p className="mt-2 text-sm text-ink-muted">Dates 0 and 1 are identical for both strategies (1,000 and 1,100).</p>
        </Panel>
        <Panel title="Weights">
          <ChartPlot
            x={[-0.6, 3.6]}
            y={[0, 1]}
            xTicks={[]}
            yTicks={[0, 0.25, 0.5, 0.75, 1]}
            yFormat={(v) => String(v)}
            yLabel="weight"
            padBottom={16}
            height={() => 300}
            label="Stacked weight bars of four stocks: buy and hold at dates 0, 1 and 2, and the rebalanced portfolio at the start of period 2"
          >
            {({ sx, sy, box }) => (
              <g>
                {d.weights.map((ws, i) => {
                  let acc = 0
                  const x0 = sx(i - 0.34)
                  const x1 = sx(i + 0.34)
                  return (
                    <g key={i}>
                      {ws.map((w, j) => {
                        const top = sy(acc + w)
                        const bottom = sy(acc)
                        acc += w
                        return (
                          <g key={j}>
                            <rect x={x0} y={top} width={x1 - x0} height={bottom - top} style={{ fill: `var(--${stocks[j]})`, fillOpacity: 0.85, stroke: 'var(--color-paper)' }} strokeWidth={1.25}>
                              <title>{`stock ${j + 1}: weight ${fmt(w, 3)}`}</title>
                            </rect>
                            {bottom - top >= 16 ? <HaloText x={(x0 + x1) / 2} y={(top + bottom) / 2 + 4} anchor="middle" size={11}>{fmt(w, 2)}</HaloText> : null}
                          </g>
                        )
                      })}
                      <text x={(x0 + x1) / 2} y={box.b + 15} textAnchor="middle" className="fill-ink-muted text-[11px]">{labels[i]}</text>
                      {sub[i] ? <text x={(x0 + x1) / 2} y={box.b + 28} textAnchor="middle" className="fill-ink-muted text-[11px]">{sub[i]}</text> : null}
                    </g>
                  )
                })}
              </g>
            )}
          </ChartPlot>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
            {stocks.map((s, j) => (
              <LegendItem key={s} series={s}>{`stock ${j + 1}`}</LegendItem>
            ))}
          </ul>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <li className="flex items-baseline gap-2">
          <MarkerSwatch shape="circle" series="lib-c1" />
          <span>Buy and hold: 1,000, 1,100, 1,125</span>
        </li>
        <li className="flex items-baseline gap-2">
          <MarkerSwatch shape="square" series="lib-c2" />
          <span>Rebalanced to equal weights at the end of period 1: 1,000, 1,100, 1,168.75</span>
        </li>
        <li>Growth factors: period 1 ({REBAL.g1.join(', ')}); period 2 ({REBAL.g2.join(', ')}). The fourth weight bar is the rebalanced portfolio at the start of period 2.</li>
      </ul>
    </Fig>
  )
}

export function Ch03Visual({ id }: { id: string }) {
  switch (id) {
    case 'f3-1':
      return <F31 />
    case 'f3-2':
      return <F32 />
    case 'f3-3':
      return <F33 />
    case 'i3-1':
      return <I31 />
    case 'i3-2':
      return <I32 />
    case 'f3-4':
      return <F34 />
    default:
      return null
  }
}
