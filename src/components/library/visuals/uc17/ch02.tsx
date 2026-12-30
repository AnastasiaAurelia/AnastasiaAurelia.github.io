import { useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { fmtTrim } from '@/components/library/format'
import { Inactive } from '../uc11/chart'
import { Area, Arr, ChartMarker, ClipBox, DArr, Fig, HRule, Key, Lbl, Panel, PanelGrid, Reading, Seg, Trace, VRule, narrow, thin, ticks } from './shared'
import { EQ_P, EQ_Q, I21_DEFAULT, PORK, control, demandP, fixed, market21, porkDemand1A, porkDemand2A, porkDemandB, porkSupply1B, porkSupply2B, porkSupplyA, shiftText, supplyP, tax, type Mode22 } from './math-ch02'

type Pt = [number, number]

const DEMAND: Pt[] = [[0, 10], [150, 0]]
/** Supply P = 0.5 + Q/10, drawn past the top of the axes and clipped there. */
const SUPPLY: Pt[] = [[0, 0.5], [160, 16.5]]

const tall = (w: number) => Math.round(Math.min(400, Math.max(280, w * 0.7)))
const half = (w: number) => Math.round(Math.min(340, Math.max(250, w * 0.8)))

/** Demand and supply of the apple juice market with the equilibrium E, clipped to the plot box. */
function AppleCurves({ c, showE = true }: { c: ChartCtx; showE?: boolean }) {
  return (
    <g>
      <ClipBox c={c}>
        <Trace pts={DEMAND} c={c} series="lib-c1" width={2.5} />
        <Trace pts={SUPPLY} c={c} series="lib-c2" width={2.5} />
      </ClipBox>
      <Lbl c={c} at={[2, 9.5]} dx={8} dy={4} series="lib-c1" bold size={12}>
        D
      </Lbl>
      <Lbl c={c} at={[92, 9.5]} dx={-8} dy={4} anchor="end" series="lib-c2" bold size={12}>
        S
      </Lbl>
      {showE ? <ChartMarker c={c} at={[EQ_Q, EQ_P]} series="lib-ink" size={5} /> : null}
    </g>
  )
}

const KEY_DS = [
  { series: 'lib-c1' as const, text: 'Demand' },
  { series: 'lib-c2' as const, text: 'Supply' },
]

/* ───────────────────────── f2-1 ───────────────────────── */

function F21Fig() {
  return (
    <Fig
      id="f2-1"
      number="2.1"
      title="At the equilibrium price of 6.2 the apple juice market clears, and at any other price one side of the market is left short."
      note="Price is on the vertical axis and quantity on the horizontal axis. At a price below 6.2 buyers want more than sellers offer; above 6.2 sellers offer more than buyers want. The curves are Problem Set 1 apple juice with apples at 1 and tea at 5."
    >
      <ChartPlot
        x={[0, 160]}
        y={[0, 10.5]}
        xTicks={(w) => thin(ticks(0, 160, 20), w, 420)}
        yTicks={ticks(0, 10, 1)}
        xLabel="Quantity Q of apple juice (units)"
        yLabel="Price P_J ($ per unit)"
        label="Apple juice market. Demand Q = 150 − 15P falls from (0, 10) to (150, 0). Supply Q = 10P − 5 rises from (0, 0.5) and leaves the top of the chart at (100, 10.5). They cross at the equilibrium E, price 6.2 and quantity 57. At price 5, supply offers 45 and demand asks for 75: excess demand 30. At price 7, demand asks for 45 and supply offers 65: excess supply 20."
        height={tall}
      >
        {(c: ChartCtx) => {
          const short = narrow(c)
          return (
            <g>
              <AppleCurves c={c} />
              <VRule c={c} x={EQ_Q} y0={0} y1={EQ_P} series="muted" />
              <HRule c={c} y={EQ_P} x0={0} x1={EQ_Q} series="muted" />
              <DArr c={c} a={[45, 5]} b={[75, 5]} series="lib-c3" width={2} />
              <DArr c={c} a={[45, 7]} b={[65, 7]} series="lib-c4" width={2} />
              <Lbl c={c} at={[60, 5]} dy={18} anchor="middle" series="lib-c3" bold size={11}>
                {short ? 'excess demand 30' : 'excess demand = 30 (45 supplied, 75 demanded)'}
              </Lbl>
              <Lbl c={c} at={[55, 7]} dy={-8} anchor="middle" series="lib-c4" bold size={11}>
                {short ? 'excess supply 20' : 'excess supply = 20 (65 supplied, 45 demanded)'}
              </Lbl>
              <Lbl c={c} at={[EQ_Q, EQ_P]} dx={10} dy={-8} bold size={12}>
                {short ? 'E' : 'E: P* = 6.2, Q* = 57'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key items={KEY_DS} />
      <Reading
        items={[
          'E: P* = 6.2, Q* = 57, with dashed guides to both axes.',
          'At P = 5: excess demand = 30 (45 supplied, 75 demanded).',
          'At P = 7: excess supply = 20 (65 supplied, 45 demanded).',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

const porkAxes = {
  x: [200, 240] as [number, number],
  y: [2.5, 4] as [number, number],
  xTicks: (w: number) => thin(ticks(200, 240, 5), w, 300),
  yTicks: ticks(2.5, 4, 0.25),
  yFormat: (v: number) => v.toFixed(2),
}

const line = (f: (q: number) => number): Pt[] => [[200, f(200)], [240, f(240)]]

function PorkPanel({ kind }: { kind: 'a' | 'b' }) {
  const a = kind === 'a'
  const e2 = a ? PORK.a.e2 : PORK.b.e2
  return (
    <ChartPlot
      {...porkAxes}
      xLabel="Q (million kg per year)"
      yLabel="P ($ per kg)"
      height={half}
      label={
        a
          ? 'Panel a, demand shift. Supply S rises through e1 (220, 3.00) and e2 (228, 3.50). Old demand D1 passes through e1; new demand D2 is parallel and passes through e2 and (232, 3.00). Excess demand of 12 at price 3.00 between quantities 220 and 232. Price and quantity both rise from e1 to e2.'
          : 'Panel b, supply shift. Demand D falls through e1 (220, 3.00) and e2 (215, 3.55). Old supply S1 passes through e1; new supply S2 is parallel and passes through (205, 3.00) and e2. Excess demand of 15 at price 3.00 between quantities 205 and 220. Price rises and quantity falls from e1 to e2.'
      }
    >
      {(c: ChartCtx) => {
        const short = narrow(c, 360)
        return (
          <g>
            <ClipBox c={c}>
              {a ? (
                <g>
                  <Trace pts={line(porkDemand1A)} c={c} series="muted" width={2} />
                  <Trace pts={line(porkDemand2A)} c={c} series="lib-c1" width={2.5} />
                  <Trace pts={line(porkSupplyA)} c={c} series="lib-c2" width={2.5} />
                </g>
              ) : (
                <g>
                  <Trace pts={line(porkSupply1B)} c={c} series="muted" width={2} />
                  <Trace pts={line(porkSupply2B)} c={c} series="lib-c2" width={2.5} />
                  <Trace pts={line(porkDemandB)} c={c} series="lib-c1" width={2.5} />
                </g>
              )}
            </ClipBox>
            <DArr c={c} a={a ? [220, 3] : [205, 3]} b={a ? [232, 3] : [220, 3]} series="lib-c3" width={2} />
            <Lbl c={c} at={a ? [226, 3] : [212.5, 3]} dy={17} anchor="middle" series="lib-c3" bold size={11}>
              {a ? 'excess demand 12' : 'excess demand 15'}
            </Lbl>
            <Arr c={c} from={PORK.e1} to={e2} series="lib-ink" width={2.5} />
            <ChartMarker c={c} at={PORK.e1} series="lib-ink" size={4.5} />
            <ChartMarker c={c} at={e2} series="lib-ink" size={4.5} />
            <Lbl c={c} at={PORK.e1} dx={a ? -8 : 8} dy={a ? 16 : 18} anchor={a ? 'end' : 'start'} bold size={11}>
              {short ? 'e1' : 'e1 (220, 3.00)'}
            </Lbl>
            <Lbl c={c} at={e2} dx={a ? -8 : -8} dy={a ? -8 : -8} anchor="end" bold size={11}>
              {short ? 'e2' : a ? 'e2 (228, 3.50)' : 'e2 (215, 3.55)'}
            </Lbl>
            {a ? (
              <g>
                <Lbl c={c} at={[213.5, 3.93]} dx={0} anchor="start" size={11}>
                  D1
                </Lbl>
                <Lbl c={c} at={[225.2, 3.93]} dx={4} anchor="start" series="lib-c1" bold size={11}>
                  D2
                </Lbl>
                <Lbl c={c} at={[234.5, 3.9]} dx={0} dy={-6} anchor="middle" series="lib-c2" bold size={11}>
                  S
                </Lbl>
              </g>
            ) : (
              <g>
                <Lbl c={c} at={[211.5, 3.93]} dx={-6} anchor="end" series="lib-c1" bold size={11}>
                  D
                </Lbl>
                <Lbl c={c} at={[236, 3.88]} dy={-6} anchor="middle" size={11}>
                  S1
                </Lbl>
                <Lbl c={c} at={[222.5, 3.95]} dx={6} anchor="start" series="lib-c2" bold size={11}>
                  S2
                </Lbl>
              </g>
            )}
          </g>
        )
      }}
    </ChartPlot>
  )
}

function F22Fig() {
  return (
    <Fig
      id="f2-2"
      number="2.2"
      title="A rise in the price of beef and a pork disease both raise the price of pork, but they move the quantity in opposite directions."
      note="Both shocks raise the price of pork from about 3.00 to about 3.50; the quantity rises from 220 to 228 in (a) and falls from 220 to 215 in (b). Numbers are illustrative, as in the lecture."
      evidence="SYNTHESIS"
    >
      <PanelGrid>
        <Panel title="(a) Beef gets dearer: demand shifts right" footer={<span className="font-medium text-ink">price up, quantity up</span>}>
          <PorkPanel kind="a" />
        </Panel>
        <Panel title="(b) Pig disease: supply shifts left" footer={<span className="font-medium text-ink">price up, quantity down</span>}>
          <PorkPanel kind="b" />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-ink', text: 'Old curve (grey)' },
          { series: 'lib-c1', text: 'Demand (new)' },
          { series: 'lib-c2', text: 'Supply (new)' },
          { series: 'lib-c3', text: 'Excess demand at the old price 3.00' },
        ]}
      />
      <p className="mt-2 text-sm text-ink-muted">The lines are drawn through the lecture’s stated points; they are not a calibrated model.</p>
    </Fig>
  )
}

/* ───────────────────────── i2-1 ───────────────────────── */

function I21Fig() {
  const [pa, setPa] = useState<number>(I21_DEFAULT.pa)
  const [pt, setPt] = useState<number>(I21_DEFAULT.pt)
  const m = market21(pa, pt)
  const base = market21(I21_DEFAULT.pa, I21_DEFAULT.pt)
  const dP = m.pStar - base.pStar
  const dQ = m.qStar - base.qStar
  const none = fixed(dP, 2) === '0.00' && fixed(dQ, 1) === '0.0'
  return (
    <Fig
      id="i2-1"
      number="2.3"
      kind="Interactive"
      title="Move the prices of apples and tea and watch the apple juice equilibrium shift."
      note="Grey curves are the baseline with apples at 1 and tea at 5. Raising the price of apples (an input) shifts supply left; raising the price of tea (a substitute) shifts demand right."
    >
      <ControlGrid max={2}>
        <StrictSliderField name="Price of apples P_A" label="P_A, price of apples ($)" value={pa} min={0} max={4} step={0.25} unit="$" onChange={setPa} format={(v) => v.toFixed(2)} />
        <StrictSliderField name="Price of tea P_T" label="P_T, price of tea ($)" value={pt} min={0} max={10} step={0.25} unit="$" onChange={setPt} format={(v) => v.toFixed(2)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setPa(I21_DEFAULT.pa)
            setPt(I21_DEFAULT.pt)
          }}
        />
      </div>
      <div className="mt-6">
        <ChartPlot
          x={[0, 160]}
          y={[0, 10.5]}
          xTicks={(w) => thin(ticks(0, 160, 20), w, 420)}
          yTicks={ticks(0, 10, 1)}
          xLabel="Quantity Q of apple juice (units)"
          yLabel="Price P_J ($ per unit)"
          label={`Apple juice market with apples at ${pa} and tea at ${pt}. Baseline equilibrium (57, 6.2) in grey. Current demand Q = ${m.a} − 15P and supply Q = ${m.c} + 10P cross at price ${fixed(m.pStar, 2)}, quantity ${fixed(m.qStar, 1)}. ${shiftText(pa, pt)}.`}
          height={tall}
        >
          {(c: ChartCtx) => (
            <g>
              <ClipBox c={c}>
                <Trace pts={DEMAND} c={c} series="muted" width={1.25} />
                <Trace pts={SUPPLY} c={c} series="muted" width={1.25} />
                <Trace pts={[[m.a, 0], [m.a - 157.5, 10.5]]} c={c} series="lib-c1" width={2.75} />
                <Trace pts={[[m.c, 0], [m.c + 105, 10.5]]} c={c} series="lib-c2" width={2.75} />
              </ClipBox>
              <ChartMarker c={c} at={[EQ_Q, EQ_P]} series="muted" size={4} />
              <ChartMarker c={c} at={[m.qStar, m.pStar]} series="lib-ink" size={5.5} />
              <Lbl c={c} at={[m.qStar, m.pStar]} dx={10} dy={-8} bold size={12}>
                E
              </Lbl>
              <Lbl c={c} at={[EQ_Q, EQ_P]} dx={-8} dy={16} anchor="end" size={11}>
                baseline
              </Lbl>
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand' },
          { series: 'lib-c2', text: 'Supply' },
          { series: 'lib-ink', text: 'Baseline (grey): apples 1, tea 5' },
        ]}
      />
      <StatGrid cols={4}>
        <Stat label="Price P*" value={fixed(m.pStar, 2)} emphasis />
        <Stat label="Quantity Q*" value={fixed(m.qStar, 1)} emphasis />
        <Stat label="Change in P*" value={fixed(dP, 2, true)} sub="versus baseline" />
        <Stat label="Change in Q*" value={fixed(dQ, 1, true)} sub="versus baseline" />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        <p className="font-medium text-ink">{shiftText(pa, pt)}</p>
        {none ? <p>No change in the equilibrium</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f2-3 / f2-4 shared chart ───────────────────────── */

const mktAxes = {
  x: [0, 100] as [number, number],
  y: [0, 10] as [number, number],
  xTicks: (w: number) => thin(ticks(0, 100, 10), w, 300),
  yTicks: ticks(0, 10, 1),
}
const mktDemand: Pt[] = [[0, 10], [100, demandP(100)]]
const mktSupply: Pt[] = [[0, 0.5], [100, 10.5]]

function MarketBase({ c }: { c: ChartCtx }) {
  return (
    <g>
      <ClipBox c={c}>
        <Trace pts={mktDemand} c={c} series="lib-c1" width={2.5} />
        <Trace pts={mktSupply} c={c} series="lib-c2" width={2.5} />
      </ClipBox>
      <Lbl c={c} at={[2, 9.5]} dx={8} dy={4} series="lib-c1" bold size={12}>
        D
      </Lbl>
      <Lbl c={c} at={[90, 9.5]} dx={-8} dy={4} anchor="end" series="lib-c2" bold size={12}>
        S
      </Lbl>
    </g>
  )
}

/** The lost-trades triangle between the curves at quantity q, out to the equilibrium. */
function LossTriangle({ c, q, label }: { c: ChartCtx; q: number; label?: string }) {
  return (
    <g>
      <Area pts={[[q, supplyP(q)], [q, demandP(q)], [EQ_Q, EQ_P]]} c={c} series="muted" opacity={0.3} />
      {label ? (
        <Lbl c={c} at={[EQ_Q, EQ_P]} dx={10} dy={-4} bold size={11}>
          {label}
        </Lbl>
      ) : null}
    </g>
  )
}

/** A bracket under/over a horizontal control line: end ticks and a label. */
function GapBracket({ c, y, x0, x1, dy, series, label }: { c: ChartCtx; y: number; x0: number; x1: number; dy: number; series: 'lib-c4'; label: string }) {
  const yy = y + dy
  return (
    <g>
      <Seg c={c} a={[x0, yy]} b={[x1, yy]} series={series} width={2.5} />
      <Seg c={c} a={[x0, y]} b={[x0, yy]} series={series} width={1.5} />
      <Seg c={c} a={[x1, y]} b={[x1, yy]} series={series} width={1.5} />
      <Lbl c={c} at={[(x0 + x1) / 2, yy]} dy={dy < 0 ? -6 : 16} anchor="middle" series={series} bold size={11}>
        {label}
      </Lbl>
    </g>
  )
}

/* ───────────────────────── f2-3 ───────────────────────── */

function ControlPanel({ kind }: { kind: 'ceiling' | 'floor' }) {
  const ceil = kind === 'ceiling'
  const k = ceil ? 5 : 7
  return (
    <ChartPlot
      {...mktAxes}
      xLabel="Quantity Q"
      yLabel="Price P ($ per unit)"
      height={half}
      label={
        ceil
          ? 'Panel a, a price ceiling at 5. At price 5 supply gives 45 and demand gives 75, a shortage of 30; only 45 units trade. The marginal buyer at 45 would pay 7. The triangle with corners (45, 5), (45, 7) and (57, 6.2) has area 12: lost trades.'
          : 'Panel b, a price floor at 7. At price 7 demand gives 45 and supply gives 65, a surplus of 20; only 45 units trade. The triangle with corners (45, 5), (45, 7) and (57, 6.2) has area 12: lost trades.'
      }
    >
      {(c: ChartCtx) => {
        const short = narrow(c, 380)
        return (
          <g>
            <MarketBase c={c} />
            <LossTriangle c={c} q={45} label={short ? 'lost 12' : 'lost trades: area 12'} />
            <Seg c={c} a={[0, k]} b={[100, k]} series="lib-c3" width={2.5} />
            <Lbl c={c} at={[98, k]} dy={ceil ? 16 : -7} anchor="end" series="lib-c3" bold size={11}>
              {ceil ? 'Ceiling: 5' : 'Floor: 7'}
            </Lbl>
            {ceil ? <GapBracket c={c} y={5} x0={45} x1={75} dy={-0.55} series="lib-c4" label={short ? 'short 30' : 'shortage 30'} /> : <GapBracket c={c} y={7} x0={45} x1={65} dy={0.55} series="lib-c4" label={short ? 'surplus 20' : 'surplus 20'} />}
            <DArr c={c} a={[45, 5]} b={[45, 7]} series="lib-ink" width={1.5} />
            <ChartMarker c={c} at={[45, 5]} series="lib-c2" size={4} />
            <ChartMarker c={c} at={[45, 7]} series="lib-c1" size={4} />
            <ChartMarker c={c} at={[EQ_Q, EQ_P]} series="lib-ink" size={4.5} />
            <Lbl c={c} at={[EQ_Q, EQ_P]} dx={8} dy={16} size={11} bold>
              E
            </Lbl>
            <Lbl c={c} at={[45, 6]} dx={-6} anchor="end" size={11}>
              {ceil ? (short ? 'pays 7' : 'marginal buyer would pay 7') : 'traded 45'}
            </Lbl>
          </g>
        )
      }}
    </ChartPlot>
  )
}

function F23Fig() {
  return (
    <Fig
      id="f2-3"
      number="2.4"
      title="A ceiling below the equilibrium price creates a shortage, a floor above it creates a surplus, and either one destroys trades."
      note="Price is vertical and quantity horizontal. The control is legal and binding in both panels; in (a) buyers could be willing to pay up to 7 for the last unit sold, which is why side payments appear. The shaded triangle is the efficiency loss if the 45 units go to the highest-value buyers."
    >
      <PanelGrid>
        <Panel title="(a) Price ceiling at 5" footer="Supply 45, demand 75: shortage 30, traded quantity 45.">
          <ControlPanel kind="ceiling" />
        </Panel>
        <Panel title="(b) Price floor at 7" footer="Demand 45, supply 65: surplus 20, traded quantity 45.">
          <ControlPanel kind="floor" />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          ...KEY_DS,
          { series: 'lib-c3', text: 'Control price' },
          { series: 'lib-c4', text: 'Shortage / surplus' },
        ]}
      />
      <Reading items={['Shaded triangle (grey): lost trades, area 12 — vertices (45, 5), (45, 7) and (57, 6.2).', 'Panel (a): the marginal buyer would pay 7 for the 45th unit.']} />
    </Fig>
  )
}

/* ───────────────────────── f2-4 ───────────────────────── */

function TaxScene({ c, t, short }: { c: ChartCtx; t: number; short: boolean }) {
  const r = tax(t)
  return (
    <g>
      <MarketBase c={c} />
      <Area pts={[[0, r.pSeller], [r.q, r.pSeller], [r.q, r.pBuyer], [0, r.pBuyer]]} c={c} series="lib-c3" opacity={0.25} />
      <LossTriangle c={c} q={r.q} />
      <HRule c={c} y={EQ_P} x0={0} x1={100} series="muted" />
      <HRule c={c} y={r.pBuyer} x0={0} x1={100} series="muted" />
      <HRule c={c} y={r.pSeller} x0={0} x1={100} series="muted" />
      <DArr c={c} a={[r.q, r.pSeller]} b={[r.q, r.pBuyer]} series="lib-ink" width={1.75} />
      <ChartMarker c={c} at={[EQ_Q, EQ_P]} series="lib-ink" size={4.5} />
      <ChartMarker c={c} at={[r.q, r.pBuyer]} series="lib-c1" size={4} />
      <ChartMarker c={c} at={[r.q, r.pSeller]} series="lib-c2" size={4} />
      <Lbl c={c} at={[EQ_Q, EQ_P]} dx={10} dy={4} bold size={11}>
        E
      </Lbl>
      <Lbl c={c} at={[100, r.pBuyer]} dx={-4} dy={-6} anchor="end" series="lib-c1" bold size={11}>
        {short ? `pay ${fmtTrim(r.pBuyer, 2)}` : `buyers pay ${fmtTrim(r.pBuyer, 2)}`}
      </Lbl>
      <Lbl c={c} at={[100, r.pSeller]} dx={-4} dy={15} anchor="end" series="lib-c2" bold size={11}>
        {short ? `get ${fmtTrim(r.pSeller, 2)}` : `sellers receive ${fmtTrim(r.pSeller, 2)}`}
      </Lbl>
      <Lbl c={c} at={[100, EQ_P]} dx={-4} dy={4} anchor="end" size={11}>
        {short ? 'pre 6.2' : 'pre-tax price 6.2'}
      </Lbl>
    </g>
  )
}

function F24Fig() {
  return (
    <Fig
      id="f2-4"
      number="2.5"
      title="A tax of 1 per unit drives a wedge between the price buyers pay and the price sellers receive."
      note="The vertical distance between the curves at the new quantity equals the tax. Buyers' price rises by 0.4 and sellers' price falls by 0.6, which add to the tax of 1. The result is the same whether the tax is collected from buyers or from sellers."
    >
      <ChartPlot
        {...mktAxes}
        xLabel="Quantity Q"
        yLabel="Price P ($ per unit)"
        height={tall}
        label="Tax of 1 per unit on the apple juice market. The quantity falls from 57 to 51. Buyers pay 6.6, found from demand at 51; sellers receive 5.6, found from supply at 51; the pre-tax price was 6.2. The rectangle from quantity 0 to 51 between 5.6 and 6.6 is tax revenue, 51. The triangle with corners (51, 5.6), (51, 6.6) and (57, 6.2) is lost trades, area 3. Buyers bear 0.4 of the tax and sellers 0.6."
      >
        {(c: ChartCtx) => (
          <g>
            <TaxScene c={c} t={1} short={narrow(c)} />
            <Lbl c={c} at={[2, 6.1]} dx={6} dy={4} series="lib-c3" bold size={11}>
              {narrow(c) ? 'revenue 51' : 'tax revenue 51'}
            </Lbl>
            <Lbl c={c} at={[57, 5.6]} dx={6} dy={18} size={11} bold>
              {narrow(c) ? 'lost 3' : 'lost trades 3'}
            </Lbl>
            <DArr c={c} a={[4, EQ_P]} b={[4, 6.6]} series="lib-c1" width={1.5} />
            <DArr c={c} a={[4, 5.6]} b={[4, EQ_P]} series="lib-c2" width={1.5} />
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          ...KEY_DS,
          { series: 'lib-c3', text: 'Tax revenue (shaded)' },
          { series: 'lib-ink', text: 'Lost trades (grey triangle) and wedge' },
        ]}
      />
      <Reading items={['Brace by the axis: +0.4 above 6.2 (buyers) and −0.6 below 6.2 (sellers).', 'Tax revenue = 1 × 51 = 51; lost trades = area 3.']} />
    </Fig>
  )
}

/* ───────────────────────── i2-2 ───────────────────────── */

function I22Fig() {
  const [mode, setMode] = useState<Mode22>('ceiling')
  const [k, setK] = useState(5)
  const [t, setT] = useState(0)
  const [from, setFrom] = useState<'sellers' | 'buyers'>('sellers')
  const cf = mode === 'ceiling' || mode === 'floor' ? control(mode, k) : null
  const tx = mode === 'tax' ? tax(t) : null
  const reset = () => {
    setMode('ceiling')
    setK(5)
    setT(0)
    setFrom('sellers')
  }
  const desc =
    mode === 'none'
      ? 'No control: the market clears at price 6.2, quantity 57.'
      : cf
        ? cf.binds
          ? `${mode === 'ceiling' ? 'Ceiling' : 'Floor'} at ${fixed(k, 1)}: demand ${fmtTrim(cf.qd, 2)}, supply ${fmtTrim(cf.qs, 2)}, ${mode === 'ceiling' ? 'shortage' : 'surplus'} ${fmtTrim(cf.gap, 2)}, traded ${fmtTrim(cf.traded, 2)}, efficiency loss ${fixed(cf.loss, 2)}.`
          : `The ${mode} at ${fixed(k, 1)} does not bind; the market stays at price 6.2, quantity 57.`
        : tx
          ? `Tax of ${fixed(t, 2)} per unit: quantity ${fixed(tx.q, 1)}, buyers pay ${fixed(tx.pBuyer, 2)}, sellers receive ${fixed(tx.pSeller, 2)}, revenue ${fixed(tx.revenue, 2)}, efficiency loss ${fixed(tx.loss, 2)}.`
          : ''
  return (
    <Fig
      id="i2-2"
      number="2.6"
      kind="Interactive"
      title="Impose a ceiling, a floor or a tax on the apple juice market and read the consequences."
      note="Move the control price through 6.2 and watch it switch from binding to not binding. With a tax, switch the collection side: the numbers do not change."
    >
      <div className="flex flex-col gap-2">
        <span className="label-mono text-ink-muted">Mode</span>
        <Toggle
          label="Mode"
          value={mode}
          onChange={(v) => setMode(v as Mode22)}
          options={[
            { value: 'none', label: 'None' },
            { value: 'ceiling', label: 'Ceiling' },
            { value: 'floor', label: 'Floor' },
            { value: 'tax', label: 'Tax' },
          ]}
        />
      </div>
      <div className="mt-5">
        <ControlGrid max={2}>
          <Inactive off={mode !== 'ceiling' && mode !== 'floor'} onUse={() => setMode('ceiling')}>
            <StrictSliderField name="Control price K" label="Control price K ($)" value={k} min={0.5} max={10} step={0.1} unit="$" onChange={setK} format={(v) => v.toFixed(2)} />
          </Inactive>
          <Inactive off={mode !== 'tax'} onUse={() => setMode('tax')}>
            <StrictSliderField name="Tax t" label="Tax t ($ per unit)" value={t} min={0} max={5} step={0.05} unit="$" onChange={setT} format={(v) => v.toFixed(2)} />
          </Inactive>
        </ControlGrid>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <div className="flex flex-col gap-2">
          <span className="label-mono text-ink-muted">Tax collected from</span>
          <Toggle
            label="Tax collected from"
            value={from}
            onChange={(v) => setFrom(v as 'sellers' | 'buyers')}
            options={[
              { value: 'sellers', label: 'Sellers' },
              { value: 'buyers', label: 'Buyers' },
            ]}
          />
        </div>
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-6">
        <ChartPlot {...mktAxes} xLabel="Quantity Q" yLabel="Price P ($ per unit)" height={tall} label={`Apple juice market, equilibrium (57, 6.2). ${desc}`}>
          {(c: ChartCtx) => {
            const short = narrow(c)
            if (tx) return <TaxScene c={c} t={t} short={short} />
            return (
              <g>
                <MarketBase c={c} />
                {cf && cf.binds ? (
                  <g>
                    <LossTriangle c={c} q={cf.traded} />
                    <GapBracket c={c} y={k} x0={Math.min(cf.qd, cf.qs)} x1={Math.max(cf.qd, cf.qs)} dy={mode === 'ceiling' ? -0.55 : 0.55} series="lib-c4" label={mode === 'ceiling' ? 'shortage' : 'surplus'} />
                    <DArr c={c} a={[cf.traded, supplyP(cf.traded)]} b={[cf.traded, demandP(cf.traded)]} series="lib-ink" width={1.5} />
                    <ChartMarker c={c} at={[cf.traded, mode === 'ceiling' ? supplyP(cf.traded) : demandP(cf.traded)]} series="lib-c3" size={5} />
                  </g>
                ) : null}
                {cf ? <Seg c={c} a={[0, k]} b={[100, k]} series="lib-c3" width={2.5} /> : null}
                {cf ? (
                  <Lbl c={c} at={[98, k]} dy={mode === 'ceiling' ? 16 : -7} anchor="end" series="lib-c3" bold size={11}>
                    {mode === 'ceiling' ? 'Ceiling' : 'Floor'}
                  </Lbl>
                ) : null}
                <ChartMarker c={c} at={[EQ_Q, EQ_P]} series="lib-ink" size={4.5} />
                <Lbl c={c} at={[EQ_Q, EQ_P]} dx={8} dy={16} bold size={11}>
                  E
                </Lbl>
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Key
        items={[
          ...KEY_DS,
          ...(cf ? [{ series: 'lib-c3' as const, text: 'Control price' }] : []),
          ...(tx ? [{ series: 'lib-c3' as const, text: 'Tax revenue' }] : []),
          { series: 'lib-ink', text: 'Lost trades (grey)' },
        ]}
      />
      {cf ? (
        <StatGrid cols={3}>
          <Stat label="Q_D at K" value={fmtTrim(cf.qd, 2)} />
          <Stat label="Q_S at K" value={fmtTrim(cf.qs, 2)} />
          <Stat label={mode === 'ceiling' ? 'Shortage' : 'Surplus'} value={cf.binds ? fmtTrim(cf.gap, 2) : '0'} />
          <Stat label="Traded quantity" value={fmtTrim(cf.traded, 2)} emphasis />
          <Stat label="Marginal-buyer price" value={fixed(cf.marginalBuyerPrice, 2)} />
          <Stat label="Efficiency loss" value={fixed(cf.loss, 2)} emphasis />
        </StatGrid>
      ) : null}
      {tx ? (
        <StatGrid cols={3}>
          <Stat label="Buyers pay P_B" value={fixed(tx.pBuyer, 2)} />
          <Stat label="Sellers receive P_S" value={fixed(tx.pSeller, 2)} />
          <Stat label="Quantity Q" value={fixed(tx.q, 1)} emphasis />
          <Stat label="Tax revenue" value={fixed(tx.revenue, 2)} />
          <Stat label="Buyers' share of the tax" value={tx.buyerShare === null ? '—' : `${tx.buyerShare} percent`} />
          <Stat label="Efficiency loss" value={fixed(tx.loss, 2)} emphasis />
        </StatGrid>
      ) : null}
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {mode === 'none' ? <p>No control: the market clears at P = 6.20, Q = 57.0.</p> : null}
        {cf && !cf.binds ? <p className="font-medium text-ink">The control does not bind; the market stays at P = 6.20, Q = 57.0</p> : null}
        {cf && cf.binds && mode === 'ceiling' ? <p>The ceiling is below 6.2, so it binds: the short side (supply) sets the traded quantity.</p> : null}
        {cf && cf.binds && mode === 'floor' ? <p>The floor is above 6.2, so it binds: the short side (demand) sets the traded quantity.</p> : null}
        {tx && t === 0 ? <p className="font-medium text-ink">No tax</p> : null}
        {tx && t > 0 ? <p>{from === 'sellers' ? 'Sellers write the cheque to the government' : 'Buyers write the cheque to the government'}; the numbers are the same either way.</p> : null}
      </div>
    </Fig>
  )
}

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'f2-1':
      return <F21Fig />
    case 'f2-2':
      return <F22Fig />
    case 'i2-1':
      return <I21Fig />
    case 'f2-3':
      return <F23Fig />
    case 'f2-4':
      return <F24Fig />
    case 'i2-2':
      return <I22Fig />
    default:
      return null
  }
}
