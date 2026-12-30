import { useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { Arr, Area, ChartMarker, ClipBox, DArr, Fig, HRule, HatchArea, InsetTable, Key, Lbl, Panel, PanelGrid, SBar, Seg, Trace, narrow, thin, ticks } from './shared'
import { fixed } from './math-ch02'
import { niceTicks0 } from './math-ch11'
import {
  BASE_MARKET,
  CO_AUTARKY,
  F162,
  F163,
  F164,
  F165,
  I161_DEFAULT,
  I162_DEFAULT,
  JOINT,
  US_AUTARKY,
  market162,
  qd,
  qs,
  trade161,
  type I162Input,
  type Market,
  type Pt,
} from './math-ch16'

const fmtN = (v: number) => String(Number(v.toFixed(4)))
const tall = (w: number) => Math.round(Math.min(430, Math.max(280, w * 0.75)))
const sq = (w: number) => Math.round(Math.min(380, Math.max(240, w * 0.8)))
const T3000 = ticks(0, 3000, 1000)
const half = ticks(0, 4.5, 0.5)

/** Demand P = (a − Q)/b and supply P = (Q − s0)/s of a market, clipped to the plot. */
function Curves({ c, m, pMax }: { c: ChartCtx; m: Market; pMax: number }) {
  return (
    <ClipBox c={c}>
      <Trace pts={[[0, m.a / m.b], [m.a, 0]]} c={c} series="lib-c1" width={3} />
      <Trace pts={[[m.s0, 0], [m.s0 + m.s * pMax, pMax]]} c={c} series="lib-c2" width={3} />
    </ClipBox>
  )
}

/* ───────────────────────── f16-1 ───────────────────────── */

function F161Fig() {
  return (
    <Fig
      id="f16-1"
      number="16.1"
      title="Two straight-line frontiers with different slopes, and the bent joint frontier they make together."
      note="Each frontier shows what a country can make with all its resources. The slope is the number of computers given up per extra box of roses. Colombia gives up less, so it should make roses; the joint frontier uses the cheapest producer first."
    >
      <PanelGrid cols={3}>
        <Panel title="(a) United States">
          <ChartPlot
            x={[0, 3000]}
            y={[0, 3000]}
            xTicks={(w) => thin(T3000, w, 300)}
            yTicks={T3000}
            xLabel="Roses R (boxes)"
            yLabel="Computers C"
            height={sq}
            label="United States frontier C = 2000 − 2R from (0, 2000) to (1000, 0), slope −2: one box of roses costs 2 computers. The autarky point is (500, 1000)."
          >
            {(c: ChartCtx) => (
              <g>
                <Trace pts={[[0, 2000], [1000, 0]]} c={c} series="lib-c1" width={3} />
                <ChartMarker c={c} at={US_AUTARKY} series="lib-c4" size={5.5} />
                <Lbl c={c} at={US_AUTARKY} dx={9} dy={-4} series="lib-c4" bold size={11}>
                  C_US
                </Lbl>
                <Lbl c={c} at={[500, 1500]} dx={10} dy={-4} series="lib-c1" bold size={11}>
                  slope −2
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="(b) Colombia">
          <ChartPlot
            x={[0, 3000]}
            y={[0, 3000]}
            xTicks={(w) => thin(T3000, w, 300)}
            yTicks={T3000}
            xLabel="Roses R (boxes)"
            yLabel="Computers C"
            height={sq}
            label="Colombia frontier C = 1000 − R/2 from (0, 1000) to (2000, 0), slope −1/2. The autarky point is (1000, 500)."
          >
            {(c: ChartCtx) => (
              <g>
                <Trace pts={[[0, 1000], [2000, 0]]} c={c} series="lib-c2" width={3} />
                <ChartMarker c={c} at={CO_AUTARKY} series="lib-c4" size={5.5} />
                <Lbl c={c} at={CO_AUTARKY} dx={9} dy={-8} series="lib-c4" bold size={11}>
                  C_CO
                </Lbl>
                <Lbl c={c} at={[1000, 1000]} dx={0} dy={-8} anchor="middle" series="lib-c2" bold size={11}>
                  slope −1/2
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="(c) Joint frontier">
          <ChartPlot
            x={[0, 3000]}
            y={[0, 3000]}
            xTicks={(w) => thin(T3000, w, 300)}
            yTicks={T3000}
            xLabel="Roses R (boxes)"
            yLabel="Computers C"
            height={sq}
            label="Joint frontier: from (0, 3000) to the corner (2000, 2000) with slope −1/2, then to (3000, 0) with slope −2. The corner is pure specialization: the United States makes only computers, Colombia only roses. The sum R + C is 4000 at the corner against 3000 on the straight line from (0, 3000) to (3000, 0). The two single-country frontiers are drawn faintly as dashed lines."
          >
            {(c: ChartCtx) => (
              <g>
                <Area pts={[...JOINT]} c={c} series="lib-c3" opacity={0.18} />
                <Trace pts={[[0, 2000], [1000, 0]]} c={c} series="lib-c1" width={1.5} dashed opacity={0.6} />
                <Trace pts={[[0, 1000], [2000, 0]]} c={c} series="lib-c2" width={1.5} dashed opacity={0.6} />
                <Seg c={c} a={[0, 3000]} b={[3000, 0]} series="muted" width={1} dotted />
                <Trace pts={JOINT} c={c} series="lib-c3" width={3.25} />
                <Seg c={c} a={[0, 2000]} b={[2000, 2000]} series="muted" width={1.25} dashed />
                <Seg c={c} a={[2000, 0]} b={[2000, 2000]} series="muted" width={1.25} dashed />
                <ChartMarker c={c} at={[2000, 2000]} series="lib-c3" size={5.5} />
                <Lbl c={c} at={[2000, 2000]} dx={8} dy={-8} series="lib-c3" bold size={11}>
                  corner
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'United States: C = 2000 − 2R, slope −2 (one box of roses costs 2 computers); filled point (500, 1000) is its autarky choice' },
          { series: 'lib-c2', text: 'Colombia: C = 1000 − R/2, slope −1/2; filled point (1000, 500) is its autarky choice' },
          { series: 'lib-c3', text: 'Joint frontier (0, 3000) → (2000, 2000) → (3000, 0); shaded: how far it bows out beyond the straight line R + C = 3000 (dotted)' },
        ]}
      />
      <p className="mt-3 text-sm leading-snug text-ink-muted">
        The corner (2000, 2000) is pure specialization: the United States makes only computers, Colombia only roses. There R + C = 4000, against 3000 on the straight line.
      </p>
    </Fig>
  )
}

/* ───────────────────────── i16-1 ───────────────────────── */

function CountryPanel({ title, series, line, autarky, prod, cons, better, name }: { title: string; series: 'lib-c1' | 'lib-c2'; line: Pt[]; autarky: Pt; prod: Pt; cons: Pt | null; better: boolean; name: string }) {
  return (
    <Panel title={title}>
      <ChartPlot
        x={[0, 2200]}
        y={[0, 2200]}
        xTicks={(w) => thin(ticks(0, 2000, 500), w, 300)}
        yTicks={ticks(0, 2000, 500)}
        xLabel="Roses R (boxes)"
        yLabel="Computers C"
        height={sq}
        label={`${name}: frontier from (${line[0][0]}, ${line[0][1]}) to (${line[1][0]}, ${line[1][1]}); autarky point (${autarky[0]}, ${autarky[1]}); production point after specialization (${prod[0]}, ${prod[1]})${cons ? `; consumption point with trade (${fixed(cons[0], 1)}, ${fixed(cons[1], 1)}) on the trade line` : '; no consumption point is drawn because the trade is not feasible'}.`}
      >
        {(c: ChartCtx) => (
          <g>
            {cons ? <Area pts={[autarky, [Math.max(cons[0], autarky[0]), autarky[1]], [Math.max(cons[0], autarky[0]), Math.max(cons[1], autarky[1])], [autarky[0], Math.max(cons[1], autarky[1])]]} c={c} series="lib-c3" opacity={0.1} /> : null}
            <Trace pts={line} c={c} series={series} width={3} />
            {cons ? <Seg c={c} a={prod} b={cons} series="lib-c4" width={1.5} dashed /> : null}
            {cons ? <Arr c={c} from={autarky} to={cons} series={better ? 'lib-c4' : 'muted'} width={1.5} /> : null}
            <ChartMarker c={c} at={prod} shape="square" series="muted" size={5} />
            <ChartMarker c={c} at={autarky} series="lib-c3" size={5.5} />
            {cons ? <ChartMarker c={c} at={cons} series="lib-c4" size={6} /> : null}
            <Lbl c={c} at={autarky} dx={-8} dy={16} anchor="end" series="lib-c3" bold size={11}>
              autarky
            </Lbl>
            {cons ? (
              <Lbl c={c} at={cons} dx={9} dy={-8} series="lib-c4" bold size={11}>
                trade
              </Lbl>
            ) : null}
          </g>
        )}
      </ChartPlot>
    </Panel>
  )
}

function I161Fig() {
  const D = I161_DEFAULT
  const [p, setP] = useState<number>(D.p)
  const [r, setR] = useState<number>(D.r)
  const t = trade161(p, r)
  const ok = t.feasible
  const d1 = (v: number) => fixed(v, 1)
  const sgn = (v: number) => fixed(v, 1, true)
  const row = (name: string, o: { R: number; C: number; dR: number; dC: number; verdict: string }) => [name, ok ? `(${d1(o.R)} boxes, ${d1(o.C)} computers)` : '—', ok ? `(${sgn(o.dR)}, ${sgn(o.dC)})` : '—', ok ? o.verdict : '—']
  return (
    <Fig
      id="i16-1"
      number="16.2"
      kind="Interactive"
      title="Choose the terms of trade and the amount traded, and see whether both countries end up better off."
      note="Each country specializes completely, then trades r boxes at p computers per box. Moving p toward 2 shifts the gain to Colombia; toward 0.5 shifts it to the United States. The consumption points can lie outside the frontier even though production cannot."
    >
      <ControlGrid>
        <StrictSliderField name="Terms of trade p" label="Terms of trade p (computers per box)" value={p} min={0.25} max={3} step={0.05} unit="" onChange={setP} format={fmtN} />
        <StrictSliderField name="Boxes traded r" label="Boxes traded r" value={r} min={0} max={2000} step={10} unit="boxes" onChange={setR} format={fmtN} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setP(D.p)
            setR(D.r)
          }}
        />
      </div>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink">
        {t.outside ? <p>Outside the range (0.5, 2): at least one country cannot gain in both goods</p> : null}
        {!ok ? <p>The US cannot pay that many computers: reduce r or p</p> : null}
      </div>
      <div className="mt-4">
        <PanelGrid>
          <CountryPanel title="United States" name="United States" series="lib-c1" line={[[0, 2000], [1000, 0]]} autarky={US_AUTARKY} prod={[0, 2000]} cons={ok ? [t.us.R, t.us.C] : null} better={t.us.verdict === 'better off in both goods'} />
          <CountryPanel title="Colombia" name="Colombia" series="lib-c2" line={[[0, 1000], [2000, 0]]} autarky={CO_AUTARKY} prod={[2000, 0]} cons={ok ? [t.co.R, t.co.C] : null} better={t.co.verdict === 'better off in both goods'} />
        </PanelGrid>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'US frontier C = 2000 − 2R' },
          { series: 'lib-c2', text: 'Colombia frontier C = 1000 − R/2' },
          { series: 'lib-c3', text: 'Autarky point; the lightly shaded rectangle is everything north-east of it (better in both goods)' },
          { series: 'lib-c4', text: 'Consumption with trade; dashed: the trade line of slope −p from the production point (square); arrow: change from autarky' },
        ]}
      />
      <StatGrid cols={2}>
        <Stat label="US consumption (R, C)" value={ok ? `(${d1(t.us.R)}, ${d1(t.us.C)})` : '—'} />
        <Stat label="Colombia consumption (R, C)" value={ok ? `(${d1(t.co.R)}, ${d1(t.co.C)})` : '—'} />
        <Stat label="US change from autarky (roses, computers)" value={ok ? `(${sgn(t.us.dR)}, ${sgn(t.us.dC)})` : '—'} />
        <Stat label="Colombia change from autarky (roses, computers)" value={ok ? `(${sgn(t.co.dR)}, ${sgn(t.co.dC)})` : '—'} />
        <Stat label="US verdict" value={ok ? t.us.verdict : '—'} emphasis />
        <Stat label="Colombia verdict" value={ok ? t.co.verdict : '—'} emphasis />
      </StatGrid>
      <InsetTable caption="Result by country" head={['Country', 'Consumption', 'Change', 'Verdict']} rows={[row('United States', t.us), row('Colombia', t.co)]} />
    </Fig>
  )
}

/* ───────────────────────── shared market drawing for f16-2 … f16-5 ───────────────────────── */

const mkt = BASE_MARKET

function MarketFig({
  id,
  number,
  title,
  note,
  label,
  x = [0, 4.5],
  y = [0, 4.5],
  xt = half,
  yt = half,
  children,
  below,
}: {
  id: string
  number: string
  title: string
  note: string
  label: string
  x?: [number, number]
  y?: [number, number]
  xt?: number[]
  yt?: number[]
  children: (c: ChartCtx) => ReactNode
  below: ReactNode
}) {
  return (
    <Fig id={id} number={number} title={title} note={note}>
      <ChartPlot x={x} y={y} xTicks={(w) => thin(xt, w, 340)} yTicks={yt} xLabel="Quantity Q (bushels)" yLabel="Price P ($ per bushel)" height={tall} label={label}>
        {children}
      </ChartPlot>
      {below}
    </Fig>
  )
}

/* ───────────────────────── f16-2 ───────────────────────── */

function F162Fig() {
  return (
    <MarketFig
      id="f16-2"
      number="16.3"
      title="Moldavia opens to imports of barley: consumers gain a trapezoid and a triangle, producers lose a trapezoid."
      note="The country is small, so it can buy any amount at the world price 1. Consumers gain the area between the two prices to the left of demand; producers lose the area to the left of supply. The triangle Z is the net gain."
      label="Demand P = 4 − Q and domestic supply P = Q cross at the autarky point (2, 2). The world price is 1. At that price domestic producers supply 1 at (1, 1) and consumers demand 3 at (3, 1), so imports are 2. The trapezoid X with vertices (0, 1), (1, 1), (2, 2), (0, 2) has area 1.5 and is a transfer from producers to consumers. The triangle Z with vertices (1, 1), (3, 1), (2, 2) has area 1, split at Q = 2 into two triangles of 0.5. Consumers gain X + Z = 2.5, producers lose X = 1.5, net +1.0."
      below={
        <>
          <Key
            items={[
              { series: 'lib-c1', text: 'Demand P = 4 − Q' },
              { series: 'lib-c2', text: 'Domestic supply P = Q; hatched trapezoid X = 1.5: transfer from producers to consumers' },
              { series: 'lib-c3', text: 'Triangle Z = 1 (two halves of 0.5 split at Q = 2): new surplus' },
              { series: 'lib-c4', text: 'World price 1 (solid); autarky price 2 (dashed); imports = 2 between (1, 1) and (3, 1)' },
            ]}
          />
          <InsetTable caption="Gains and losses from imports" head={['Group', 'Change']} rows={[['Consumers (X + Z)', fixed(F162.dCS, 1, true)], ['Producers (−X)', fixed(F162.dPS, 1, true)], ['Net (Z)', fixed(F162.net, 1, true)]]} />
        </>
      }
    >
      {(c: ChartCtx) => {
        const short = narrow(c, 430)
        return (
          <g>
            <HatchArea c={c} series="lib-c2" pts={[[0, 1], [1, 1], [2, 2], [0, 2]]} />
            <Area pts={[[1, 1], [3, 1], [2, 2]]} c={c} series="lib-c3" opacity={0.4} />
            <Curves c={c} m={mkt} pMax={4.5} />
            <HRule c={c} y={1} series="lib-c4" dashed={false} width={2} />
            <Seg c={c} a={[0, 2]} b={[2, 2]} series="muted" width={1.25} dashed />
            <Seg c={c} a={[2, 1]} b={[2, 2]} series="muted" width={1} />
            <DArr c={c} a={[1, 0.55]} b={[3, 0.55]} series="lib-c4" width={1.75} />
            <ChartMarker c={c} at={[2, 2]} shape="ring" series="lib-ink" size={5} />
            <ChartMarker c={c} at={[1, 1]} series="lib-c2" size={5} />
            <ChartMarker c={c} at={[3, 1]} series="lib-c1" size={5} />
            <Lbl c={c} at={[2, 0.55]} dy={-6} anchor="middle" series="lib-c4" bold size={11}>
              {short ? 'M = 2' : 'imports = 2'}
            </Lbl>
            <Lbl c={c} at={[4.5, 1]} dx={-4} dy={-6} anchor="end" series="lib-c4" bold size={11}>
              {short ? 'world 1' : 'world price 1'}
            </Lbl>
            <Lbl c={c} at={[0, 2]} dx={4} dy={-6} series="muted" bold size={11}>
              2
            </Lbl>
            <Lbl c={c} at={[0.45, 1.5]} anchor="middle" dy={4} series="lib-c2" bold size={11}>
              X
            </Lbl>
            <Lbl c={c} at={[2, 1.3]} anchor="middle" dy={4} series="lib-c3" bold size={11}>
              Z
            </Lbl>
            <Lbl c={c} at={[0, 4]} dx={8} dy={14} series="lib-c1" bold size={11}>
              D
            </Lbl>
            <Lbl c={c} at={[4, 4]} dx={-8} dy={14} anchor="end" series="lib-c2" bold size={11}>
              S
            </Lbl>
          </g>
        )
      }}
    </MarketFig>
  )
}

/* ───────────────────────── f16-3 ───────────────────────── */

function F163Fig() {
  return (
    <MarketFig
      id="f16-3"
      number="16.4"
      title="If the world price is above the autarky price, Moldavia exports barley: producers gain and consumers lose."
      note="Above the autarky price, supply exceeds demand. The price rise moves surplus from buyers to sellers, and the sellers gain more than the buyers lose."
      label="Demand P = 4 − Q and supply P = Q, world price 3. Consumers demand 1 at (1, 3); producers supply 3 at (3, 3); exports are 2. Producers gain the trapezoid (0, 2), (0, 3), (3, 3), (2, 2) of area 2.5. Consumers lose the hatched trapezoid (0, 2), (0, 3), (1, 3), (2, 2) of area 1.5. The net gain is the triangle (1, 3), (3, 3), (2, 2) of area 1."
      below={
        <>
          <Key
            items={[
              { series: 'lib-c1', text: 'Demand P = 4 − Q; hatched trapezoid 1.5: consumers\u2019 loss' },
              { series: 'lib-c2', text: 'Supply P = Q; shaded trapezoid 2.5: producers\u2019 gain' },
              { series: 'lib-c3', text: 'Triangle 1: net gain' },
              { series: 'lib-c4', text: 'World price 3 (solid); autarky price 2 (dashed); exports = 2 between (1, 3) and (3, 3)' },
            ]}
          />
          <InsetTable caption="Gains and losses from exports" head={['Group', 'Change']} rows={[['Producers', fixed(F163.dPS, 1, true)], ['Consumers', fixed(F163.dCS, 1, true)], ['Net', fixed(F163.net, 1, true)]]} />
        </>
      }
    >
      {(c: ChartCtx) => {
        const short = narrow(c, 430)
        return (
          <g>
            <Area pts={[[0, 2], [0, 3], [3, 3], [2, 2]]} c={c} series="lib-c2" opacity={0.3} />
            <HatchArea c={c} series="lib-c1" pts={[[0, 2], [0, 3], [1, 3], [2, 2]]} />
            <Area pts={[[1, 3], [3, 3], [2, 2]]} c={c} series="lib-c3" opacity={0.45} />
            <Curves c={c} m={mkt} pMax={4.5} />
            <HRule c={c} y={3} series="lib-c4" dashed={false} width={2} />
            <Seg c={c} a={[0, 2]} b={[2, 2]} series="muted" width={1.25} dashed />
            <DArr c={c} a={[1, 3.45]} b={[3, 3.45]} series="lib-c4" width={1.75} />
            <ChartMarker c={c} at={[2, 2]} shape="ring" series="lib-ink" size={5} />
            <ChartMarker c={c} at={[1, 3]} series="lib-c1" size={5} />
            <ChartMarker c={c} at={[3, 3]} series="lib-c2" size={5} />
            <Lbl c={c} at={[2, 3.45]} dy={-6} anchor="middle" series="lib-c4" bold size={11}>
              {short ? 'X = 2' : 'exports = 2'}
            </Lbl>
            <Lbl c={c} at={[4.5, 3]} dx={-4} dy={14} anchor="end" series="lib-c4" bold size={11}>
              {short ? 'world 3' : 'world price 3'}
            </Lbl>
            <Lbl c={c} at={[0, 2]} dx={4} dy={14} series="muted" bold size={11}>
              2
            </Lbl>
            <Lbl c={c} at={[1.9, 2.75]} anchor="middle" dy={4} series="lib-c3" bold size={11}>
              1
            </Lbl>
            <Lbl c={c} at={[0, 4]} dx={8} dy={14} series="lib-c1" bold size={11}>
              D
            </Lbl>
            <Lbl c={c} at={[4, 4]} dx={-8} dy={14} anchor="end" series="lib-c2" bold size={11}>
              S
            </Lbl>
          </g>
        )
      }}
    </MarketFig>
  )
}

/* ───────────────────────── f16-4 ───────────────────────── */

const Q35 = ticks(0, 3.5, 0.5)
const P2 = ticks(0, 2, 0.5)

function F164Fig() {
  const a = F164
  return (
    <MarketFig
      id="f16-4"
      number="16.5"
      title="A tariff of 0.50 on imported barley: the four areas A, B, C and D."
      note="The tariff raises the domestic price by t = 0.5. Domestic output rises from 1 to 1.5, consumption falls from 3 to 2.5, and imports fall from 2 to 1. The shaded triangles are the deadweight loss. (The plot is zoomed to prices 0 to 2 and quantities 0 to 3.5 so the small areas stay legible.)"
      x={[0, 3.5]}
      y={[0, 2]}
      xt={Q35}
      yt={P2}
      label="Demand P = 4 − Q and supply P = Q, world price 1 and price with tariff 1.5. Supply is 1 at (1, 1) and 1.5 at (1.5, 1.5); demand is 3 at (3, 1) and 2.5 at (2.5, 1.5). Area A, the trapezoid (0, 1), (0, 1.5), (1.5, 1.5), (1, 1), is 0.625 and goes to producers. Triangle B, (1, 1), (1.5, 1.5), (1.5, 1), is 0.125. Rectangle C, from (1.5, 1) to (2.5, 1.5), is 0.5 and goes to the government. Triangle D, (2.5, 1.5), (2.5, 1), (3, 1), is 0.125. B and D are lost to everyone. Imports fall from 2 to 1."
      below={
        <>
          <Key
            items={[
              { series: 'lib-c1', text: 'Demand P = 4 − Q' },
              { series: 'lib-c2', text: 'Supply P = Q; A = 0.625: gain of producers' },
              { series: 'lib-c3', text: 'B = 0.125 and D = 0.125: deadweight loss' },
              { series: 'lib-c4', text: 'World price 1 and price with tariff 1.5; C = 0.5: tariff revenue of the government; brackets: imports after (1) and before (2)' },
            ]}
          />
          <InsetTable
            caption="Effects of a tariff of 0.50"
            head={['Group', 'Change']}
            rows={[
              ['Consumers (−A − B − C − D)', fixed(a.dCS, 3, true)],
              ['Producers (+A)', fixed(a.A, 3, true)],
              ['Government (+C)', fixed(a.C, 3, true)],
              ['Net = −(B + D)', fixed(a.A + a.C + a.dCS, 3, true)],
            ]}
          />
        </>
      }
    >
      {(c: ChartCtx) => {
        const short = narrow(c, 430)
        return (
          <g>
            <Area pts={[[0, 1], [0, 1.5], [1.5, 1.5], [1, 1]]} c={c} series="lib-c2" opacity={0.35} />
            <Area pts={[[1, 1], [1.5, 1.5], [1.5, 1]]} c={c} series="lib-c3" opacity={0.55} />
            <Area pts={[[1.5, 1], [2.5, 1], [2.5, 1.5], [1.5, 1.5]]} c={c} series="lib-c4" opacity={0.3} />
            <Area pts={[[2.5, 1.5], [2.5, 1], [3, 1]]} c={c} series="lib-c3" opacity={0.55} />
            <Curves c={c} m={mkt} pMax={4.5} />
            <HRule c={c} y={1} x0={0} x1={3.5} series="lib-c4" dashed={false} width={1.75} />
            <HRule c={c} y={1.5} x0={0} x1={3.5} series="lib-c4" dashed width={1.5} />
            <DArr c={c} a={[1.5, 0.7]} b={[2.5, 0.7]} series="lib-c4" width={1.5} />
            <DArr c={c} a={[1, 0.3]} b={[3, 0.3]} series="muted" width={1.5} />
            <Lbl c={c} at={[2, 0.7]} dy={-5} anchor="middle" series="lib-c4" bold size={11}>
              {short ? '1' : 'after: 1'}
            </Lbl>
            <Lbl c={c} at={[2, 0.3]} dy={-5} anchor="middle" series="muted" bold size={11}>
              {short ? '2' : 'before: 2'}
            </Lbl>
            <Lbl c={c} at={[0.55, 1.25]} anchor="middle" dy={4} series="lib-c2" bold size={11}>
              A
            </Lbl>
            <Lbl c={c} at={[1.38, 1.17]} anchor="middle" dy={4} series="lib-c3" bold size={11}>
              B
            </Lbl>
            <Lbl c={c} at={[2, 1.25]} anchor="middle" dy={4} series="lib-c4" bold size={11}>
              C
            </Lbl>
            <Lbl c={c} at={[2.67, 1.17]} anchor="middle" dy={4} series="lib-c3" bold size={11}>
              D
            </Lbl>
            <Lbl c={c} at={[3.5, 1]} dx={-4} dy={14} anchor="end" series="lib-c4" bold size={11}>
              1
            </Lbl>
            <Lbl c={c} at={[3.5, 1.5]} dx={-4} dy={-6} anchor="end" series="lib-c4" bold size={11}>
              1.5
            </Lbl>
          </g>
        )
      }}
    </MarketFig>
  )
}

/* ───────────────────────── f16-5 ───────────────────────── */

function F165Fig() {
  const t = F165
  return (
    <MarketFig
      id="f16-5"
      number="16.7"
      title="Taxing consumers and rebating producers: the equilibrium, the revenue and the remaining loss."
      note="The tax equals the gap between the autarky price 2 and the world price 1. Consumers pay 2 again and buy 2 bushels. The rebate lifts producers above their autarky surplus; the triangle is the third bushel no one buys."
      x={[0, 4]}
      y={[0, 4]}
      xt={ticks(0, 4, 0.5)}
      yt={ticks(0, 4, 0.5)}
      label="Original demand P = 4 − Q (thin) and after-tax demand P = 3 − Q (bold, shifted down by the tax 1), supply P = Q, world price 1. After-tax consumption is 2 at (2, 1); the consumers' price including tax is 2 at (2, 2), which is the autarky point. Supply is 1 at (1, 1), so imports are 1. Government revenue, the rectangle from (0, 1) to (2, 2), is 2 and is rebated to producers. The deadweight-loss triangle (2, 1), (2, 2), (3, 1) is 0.5. Producer surplus, the triangle (0, 0), (0, 1), (1, 1), is 0.5. Consumer surplus, the triangle (0, 2), (0, 4), (2, 2), is 2."
      below={
        <>
          <Key
            items={[
              { series: 'lib-c1', text: 'Original demand (thin) and after-tax demand P = 3 − Q (bold); consumer surplus triangle = 2' },
              { series: 'lib-c2', text: 'Supply P = Q; producer surplus triangle = 0.5' },
              { series: 'lib-c3', text: 'Deadweight loss triangle = 0.5 (a prohibitive tariff loses 1)' },
              { series: 'lib-c4', text: 'World price 1; revenue rectangle = 2, rebated to producers; hollow point (2, 2): autarky' },
            ]}
          />
          <InsetTable
            caption="Surplus with tax and rebate"
            head={['Group', 'Now', 'Autarky']}
            rows={[
              ['Consumers', t.CS, t.autarkyCS],
              ['Producers (0.5 + rebate 2)', t.PSplusRebate, t.autarkyPS],
              ['Deadweight loss', t.DWL, `prohibitive tariff: ${t.prohibitiveDWL}`],
            ]}
          />
        </>
      }
    >
      {(c: ChartCtx) => {
        const short = narrow(c, 430)
        return (
          <g>
            <Area pts={[[0, 2], [0, 4], [2, 2]]} c={c} series="lib-c1" opacity={0.18} />
            <Area pts={[[0, 0], [0, 1], [1, 1]]} c={c} series="lib-c2" opacity={0.3} />
            <Area pts={[[0, 1], [2, 1], [2, 2], [0, 2]]} c={c} series="lib-c4" opacity={0.3} />
            <Area pts={[[2, 1], [2, 2], [3, 1]]} c={c} series="lib-c3" opacity={0.55} />
            <ClipBox c={c}>
              <Trace pts={[[0, 4], [4, 0]]} c={c} series="lib-c1" width={1.5} />
              <Trace pts={[[0, 3], [3, 0]]} c={c} series="lib-c1" width={3.25} />
              <Trace pts={[[0, 0], [4, 4]]} c={c} series="lib-c2" width={3} />
            </ClipBox>
            <HRule c={c} y={1} series="lib-c4" dashed={false} width={2} />
            <DArr c={c} a={[1, 0.5]} b={[2, 0.5]} series="lib-c4" width={1.5} />
            <ChartMarker c={c} at={[2, 2]} shape="ring" series="lib-ink" size={5.5} />
            <ChartMarker c={c} at={[2, 1]} series="lib-c1" size={5} />
            <ChartMarker c={c} at={[1, 1]} series="lib-c2" size={5} />
            <Lbl c={c} at={[1.5, 0.5]} dy={-5} anchor="middle" series="lib-c4" bold size={11}>
              {short ? 'M = 1' : 'imports = 1'}
            </Lbl>
            <Lbl c={c} at={[0.55, 2.55]} anchor="middle" dy={4} series="lib-c1" bold size={11}>
              CS 2
            </Lbl>
            <Lbl c={c} at={[1, 1.5]} anchor="middle" dy={4} series="lib-c4" bold size={11}>
              {short ? 'R 2' : 'revenue 2'}
            </Lbl>
            <Lbl c={c} at={[2.25, 1.2]} anchor="middle" dy={4} series="lib-c3" bold size={11}>
              0.5
            </Lbl>
            <Lbl c={c} at={[0.2, 0.6]} anchor="start" dy={4} series="lib-c2" bold size={11}>
              0.5
            </Lbl>
            <Lbl c={c} at={[4, 1]} dx={-4} dy={14} anchor="end" series="lib-c4" bold size={11}>
              1
            </Lbl>
          </g>
        )
      }}
    </MarketFig>
  )
}

/* ───────────────────────── i16-2 ───────────────────────── */

function I162Fig() {
  const D = I162_DEFAULT
  const [i, setI] = useState<I162Input>({ ...D })
  const set = (patch: Partial<I162Input>) => setI((q) => ({ ...q, ...patch }))
  const o = market162(i)
  const m = o.m
  const f3 = (v: number) => fixed(v, 3)
  const pHi = Math.max(o.PA, o.PW, o.P)
  const yMax = Math.max(0.5, pHi * 1.35)
  const xMax = Math.max(0.5, Math.max(qd(m, Math.min(o.PW, o.P)), qs(m, pHi)) * 1.25)
  const showAreas = !o.noImport && o.imports >= 0 && o.P > o.PW + 1e-9
  const qsW = qs(m, o.PW)
  const qsP = qs(m, o.P)
  const qdP = qd(m, o.P)
  const qdW = qd(m, o.PW)
  const yTicks = niceTicks0(yMax, 5)
  const xTicks = niceTicks0(xMax, 6)
  const groups = ['CS', 'PS', 'Gov.', 'W']
  const free = [o.free.CS, o.free.PS, 0, o.W0]
  const pol = [o.CS, o.PS, o.gov, o.W]
  const barMax = Math.max(1, ...free, ...pol) * 1.1
  const tariff = i.policy === 'tariff'
  return (
    <Fig
      id="i16-2"
      number="16.6"
      kind="Interactive"
      title="Set a tariff or an import quota in a small open market and see who gains, who loses and what is lost."
      note="Imports are what remains after the policy; the gap between the domestic and world price on each imported unit is revenue or rent, and the two triangles are lost whoever gets it. Fixed: demand Q = a − P, supply Q = sP. Welfare W counts the revenue or rent only when it stays at home."
    >
      <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <span className="text-sm text-ink">Policy</span>
        <Toggle label="Policy" value={i.policy} onChange={(v) => set({ policy: v as I162Input['policy'] })} options={[{ value: 'tariff', label: 'Tariff' }, { value: 'quota', label: 'Quota' }]} />
        {!tariff ? (
          <>
            <span className="text-sm text-ink">Quota rent goes to</span>
            <Toggle label="Quota rent goes to" value={i.rentHome ? 'home' : 'foreign'} onChange={(v) => set({ rentHome: v === 'home' })} options={[{ value: 'home', label: 'Home government' }, { value: 'foreign', label: 'Foreign exporters' }]} />
          </>
        ) : null}
      </div>
      <ControlGrid>
        {tariff ? (
          <StrictSliderField name="Tariff t" label="Tariff t" value={i.t} min={0} max={3} step={0.05} unit="$ per bushel" onChange={(v) => set({ t: v })} format={fmtN} />
        ) : (
          <StrictSliderField name="Quota limit" label="Quota limit Mbar" value={i.Mbar} min={0} max={5} step={0.1} unit="bushels" onChange={(v) => set({ Mbar: v })} format={fmtN} />
        )}
        <StrictSliderField name="World price" label="World price P_W" value={i.PW} min={0.25} max={4} step={0.05} unit="$ per bushel" onChange={(v) => set({ PW: v })} format={fmtN} />
        <StrictSliderField name="Demand intercept a" label="Demand intercept a" value={i.a} min={2} max={8} step={0.5} unit="bushels" onChange={(v) => set({ a: v })} format={fmtN} />
        <StrictSliderField name="Supply slope s" label="Supply slope s" value={i.s} min={0.25} max={3} step={0.05} unit="bushels per $" onChange={(v) => set({ s: v })} format={fmtN} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={() => setI({ ...D })} />
      </div>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink">
        {o.noImport ? <p>At this world price the country does not import: a tariff or quota has no effect</p> : null}
        {!o.noImport && tariff && o.prohibitive ? <p>Prohibitive tariff: imports are zero and all gains from trade are lost</p> : null}
        {!o.noImport && !tariff && o.quotaNotBinding ? <p>Quota not binding</p> : null}
        {!o.noImport && !tariff && o.quotaZero ? <p>Quota of zero is the same as a prohibitive tariff</p> : null}
      </div>
      <div className="mt-5">
        <PanelGrid>
          <Panel title="Market">
            <ChartPlot
              x={[0, xMax]}
              y={[0, yMax]}
              xTicks={(w) => thin(xTicks, w, 340)}
              yTicks={yTicks}
              xLabel="Quantity Q (bushels)"
              yLabel="Price P ($ per bushel)"
              height={tall}
              label={`Demand Q = ${fmtN(m.a)} − P and supply Q = ${fmtN(m.s)}P. Autarky price ${f3(o.PA)}, world price ${f3(o.PW)}, domestic price with the policy ${f3(o.P)}. Domestic output ${f3(o.QS)}, consumption ${f3(o.QD)}, imports ${f3(o.imports)}. Areas: A ${f3(o.A)}, B ${f3(o.B)}, C ${f3(o.C)}, D ${f3(o.D)}.`}
            >
              {(c: ChartCtx) => (
                <g>
                  {showAreas ? (
                    <g>
                      <Area pts={[[0, o.PW], [0, o.P], [qsP, o.P], [qsW, o.PW]]} c={c} series="lib-c2" opacity={0.35} />
                      <Area pts={[[qsW, o.PW], [qsP, o.P], [qsP, o.PW]]} c={c} series="lib-c3" opacity={0.55} />
                      <Area pts={[[qsP, o.PW], [qdP, o.PW], [qdP, o.P], [qsP, o.P]]} c={c} series="lib-c4" opacity={0.3} />
                      <Area pts={[[qdP, o.P], [qdP, o.PW], [qdW, o.PW]]} c={c} series="lib-c3" opacity={0.55} />
                    </g>
                  ) : null}
                  <Curves c={c} m={m} pMax={yMax} />
                  <HRule c={c} y={o.PW} series="lib-c4" dashed={false} width={1.75} />
                  {showAreas ? <HRule c={c} y={o.P} series="lib-c4" dashed width={1.5} /> : null}
                  <Seg c={c} a={[0, o.PA]} b={[Math.min(qs(m, o.PA), xMax), o.PA]} series="muted" width={1} dotted />
                  <ChartMarker c={c} at={[qsP, o.P]} series="lib-c2" size={4.5} />
                  <ChartMarker c={c} at={[qdP, o.P]} series="lib-c1" size={4.5} />
                  <Lbl c={c} at={[xMax, o.PW]} dx={-4} dy={14} anchor="end" series="lib-c4" bold size={11}>
                    P_W
                  </Lbl>
                  {showAreas ? (
                    <Lbl c={c} at={[xMax, o.P]} dx={-4} dy={-6} anchor="end" series="lib-c4" bold size={11}>
                      P
                    </Lbl>
                  ) : null}
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Surplus: free trade against the policy">
            <ChartPlot
              x={[0, 4]}
              y={[0, barMax]}
              xTicks={[0.5, 1.5, 2.5, 3.5]}
              yTicks={niceTicks0(barMax, 5)}
              xFormat={(v) => groups[Math.floor(v)] ?? ''}
              yLabel="Surplus ($)"
              height={tall}
              label={`Bars for consumer surplus, producer surplus, government revenue or rent kept at home, and total domestic welfare W. Free trade: ${f3(o.free.CS)}, ${f3(o.free.PS)}, 0.000, ${f3(o.W0)}. With the policy: ${f3(o.CS)}, ${f3(o.PS)}, ${f3(o.gov)}, ${f3(o.W)}. Deadweight loss ${f3(o.DWL)}.`}
            >
              {(c: ChartCtx) => (
                <g>
                  {groups.map((g, k) => (
                    <g key={g}>
                      <SBar c={c} x={k + 0.32} w={0.32} to={free[k]} series="lib-c1" title={`${g} free trade: ${f3(free[k])}`} />
                      <SBar c={c} x={k + 0.68} w={0.32} to={pol[k]} series="lib-c2" title={`${g} with the policy: ${f3(pol[k])}`} />
                    </g>
                  ))}
                </g>
              )}
            </ChartPlot>
          </Panel>
        </PanelGrid>
      </div>
      <Key
        items={[
          { series: 'lib-c2', text: 'Supply; A (producer gain); right: the policy bars' },
          { series: 'lib-c1', text: 'Demand; right: the free-trade bars' },
          { series: 'lib-c3', text: 'B and D: deadweight-loss triangles' },
          { series: 'lib-c4', text: 'World price (solid) and domestic price with the policy (dashed); C: tariff revenue or quota rent' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Domestic price" value={f3(o.P)} />
        <Stat label="Consumption Q_D" value={f3(o.QD)} />
        <Stat label="Domestic output Q_S" value={f3(o.QS)} />
        <Stat label="Imports" value={f3(o.imports)} />
        <Stat label="Consumer surplus CS" value={f3(o.CS)} />
        <Stat label="Producer surplus PS" value={f3(o.PS)} />
        <Stat label={tariff ? 'Government revenue' : 'Quota rent'} value={f3(o.C)} sub={!tariff && !i.rentHome ? 'goes abroad: not counted in W' : undefined} />
        <Stat label="Welfare W (rent counted only if kept at home)" value={f3(o.W)} />
        <Stat label="Deadweight loss" value={f3(o.DWL)} emphasis />
        <Stat label="A (producers' gain)" value={f3(o.A)} />
        <Stat label="B" value={f3(o.B)} />
        <Stat label="C (revenue or rent)" value={f3(o.C)} />
        <Stat label="D" value={f3(o.D)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch16Visual({ id }: { id: string }) {
  switch (id) {
    case 'f16-1':
      return <F161Fig />
    case 'i16-1':
      return <I161Fig />
    case 'f16-2':
      return <F162Fig />
    case 'f16-3':
      return <F163Fig />
    case 'f16-4':
      return <F164Fig />
    case 'i16-2':
      return <I162Fig />
    case 'f16-5':
      return <F165Fig />
    default:
      return null
  }
}
