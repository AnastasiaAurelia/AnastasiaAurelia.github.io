import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, StrictSliderField } from '@/components/library/viz-kit'
import { Area, areaUnder } from '../uc11/chart'
import { Arr, ClipBox, Diamond, Dot, Fig, HRule, InsetTable, Key, Lbl, Lines, OnOff, Panel, PanelGrid, RectArea, Reading, Seg, TextNumberField, Trace, VRule, fixed, narrow, sample, snum, thin, ticks, useReleaseHold } from './shared'
import { F111_FACTS, F112_DEMAND, F112_SUPPLY, F113_DAYS, I111_DEFAULT, I111_SEED, I112_DEFAULT, MIN_PRICE, demand60, demandCurve, demandSlope, f111, f112, f113, f114, marketExact, percentileWindow, simulateMarket, weightAt, weightModel, type MarketParams, type WeightParams } from './math-ch11'

export function Ch11Visual({ id }: { id: string }) {
  switch (id) {
    case 'f11-1':
      return <F111Fig />
    case 'f11-2':
      return <F112Fig />
    case 'i11-1':
      return <I111Fig />
    case 'f11-3':
      return <F113Fig />
    case 'f11-4':
      return <F114Fig />
    case 'i11-2':
      return <I112Fig />
    default:
      return null
  }
}

const MUTED_LIGHT = 'color-mix(in srgb, var(--color-ink-muted) 45%, transparent)'

/** Line q = a + b p across the plot window, as two data points. */
const lineAcross = (a: number, b: number, lo: number, hi: number): [number, number][] => [
  [lo, a + b * lo],
  [hi, a + b * hi],
]
/** Line through (x0, y0) with the given slope across [lo, hi]. */
const throughPoint = (x0: number, y0: number, slope: number, lo: number, hi: number): [number, number][] => [
  [lo, y0 + slope * (lo - x0)],
  [hi, y0 + slope * (hi - x0)],
]

/* ───────── f11-1 ───────── */

function F111Fig() {
  const sim = useMemo(() => f111(), [])
  return (
    <Fig
      id="f11-1"
      number="11.1"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Simultaneity bias: a cloud of market equilibria, the true demand and supply curves, and the OLS line that matches neither."
      note="Each dot is one day's equilibrium price and quantity in a market where demand shocks have variance 1 and supply shocks variance 4. The solid lines are the average demand and supply curves; the dashed line is where the regression of quantity on price converges, a weighted average 0.8 × (−4) + 0.2 × 6 = −2 of the two slopes."
    >
      <ChartPlot
        x={[1, 2.6]}
        y={[9, 16.5]}
        xTicks={(w) => thin(ticks(1, 2.6, 0.2), w, 380)}
        xFormat={(v) => fixed(v, 1)}
        yTicks={ticks(9, 16, 1)}
        yFormat={(v) => fixed(v, 0)}
        xLabel="Price p (dollars per pound)"
        yLabel="Quantity q (thousand pounds)"
        height={(w) => Math.round(Math.min(460, Math.max(340, w * 0.8)))}
        label={`${sim.pts.length} simulated market days: equilibrium price against quantity. Demand q = 20 − 4p (slope −4), supply q = 2 + 6p (slope 6) and the regression limit q = 16.4 − 2p (slope −2) all pass through the average equilibrium (1.8, 12.8). ${sim.clipped} points fall outside the axes.`}
      >
        {(c) => {
          const short = narrow(c, 480)
          return (
            <g>
              <ClipBox c={c}>
                {sim.pts.map(([p, q], i) => (
                  <circle key={i} cx={c.sx(p)} cy={c.sy(q)} r={2.6} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.4 }} />
                ))}
                <Trace
                  pts={[
                    [1.0, 16.0],
                    [2.6, 9.6],
                  ]}
                  c={c}
                  series="lib-c2"
                  width={2.5}
                />
                <Trace
                  pts={[
                    [1.1667, 9.0],
                    [2.4167, 16.5],
                  ]}
                  c={c}
                  series="lib-c3"
                  width={2.5}
                />
                <Trace
                  pts={[
                    [1.0, 14.4],
                    [2.6, 11.2],
                  ]}
                  c={c}
                  series="lib-c4"
                  width={2.5}
                  dashed
                />
              </ClipBox>
              <Seg c={c} a={[1.8 - 0.03, 12.8]} b={[1.8 + 0.03, 12.8]} series="lib-ink" width={2.5} />
              <Seg c={c} a={[1.8, 12.8 - 0.14]} b={[1.8, 12.8 + 0.14]} series="lib-ink" width={2.5} />
              <Lbl c={c} at={[1.8, 12.8]} dy={26} anchor="middle" size={11} bold>
                {short ? 'mean' : 'average equilibrium'}
              </Lbl>
              <Lbl c={c} at={[1.0, 16.0]} dx={6} dy={-8} size={11} series="lib-c2" bold>
                {short ? 'demand −4' : 'demand, slope −4'}
              </Lbl>
              <Lbl c={c} at={[2.4167, 16.5]} dx={-8} dy={6} anchor="end" size={11} series="lib-c3" bold>
                {short ? 'supply 6' : 'supply, slope 6'}
              </Lbl>
              <Lbl c={c} at={[2.6, 11.2]} dx={-4} dy={-10} anchor="end" size={11} series="lib-c4" bold>
                {short ? 'OLS −2' : 'OLS limit, slope −2'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'equilibrium on one day' },
          { series: 'lib-c2', text: 'demand' },
          { series: 'lib-c3', text: 'supply' },
          { series: 'lib-c4', text: 'OLS line (dashed)' },
        ]}
      />
      <Reading
        items={[
          `Population facts: Var(p) = ${F111_FACTS.varP}, Var(q) = ${F111_FACTS.varQ}, Cov(p, q) = ${snum(F111_FACTS.covPQ, 1)}; the OLS slope is Cov/Var = −2. Seed 1101, 200 days; ${sim.clipped === 0 ? 'no points' : `${sim.clipped} ${sim.clipped === 1 ? 'point' : 'points'}`} fell outside the axes and ${sim.clipped === 0 ? 'was' : 'were'} not drawn.`,
        ]}
      />
    </Fig>
  )
}

/* ───────── f11-2 ───────── */

type PanelSpec = {
  title: string
  demand: { a: number; dashed?: boolean }[]
  supply: { a: number; dashed?: boolean }[]
  pts: {
    key: 'e00' | 'e01' | 'e10' | 'e11'
    text: string
    dx: number
    dy: number
    anchor: 'start' | 'end' | 'middle'
  }[]
}

const PANELS: PanelSpec[] = [
  {
    title: 'Only supply shifts (storm)',
    demand: [{ a: F112_DEMAND.calm }],
    supply: [{ a: F112_SUPPLY.calm }, { a: F112_SUPPLY.storm, dashed: true }],
    pts: [
      { key: 'e00', text: 'calm, ordinary', dx: -8, dy: 18, anchor: 'end' },
      { key: 'e01', text: 'storm', dx: 8, dy: 18, anchor: 'start' },
    ],
  },
  {
    title: 'Only demand shifts (holiday)',
    demand: [{ a: F112_DEMAND.calm }, { a: F112_DEMAND.holiday, dashed: true }],
    supply: [{ a: F112_SUPPLY.calm }],
    pts: [
      { key: 'e00', text: 'calm, ordinary', dx: 10, dy: 18, anchor: 'start' },
      { key: 'e10', text: 'holiday', dx: -8, dy: -8, anchor: 'end' },
    ],
  },
  {
    title: 'Both shift',
    demand: [{ a: F112_DEMAND.calm }, { a: F112_DEMAND.holiday, dashed: true }],
    supply: [{ a: F112_SUPPLY.calm }, { a: F112_SUPPLY.storm, dashed: true }],
    pts: [
      { key: 'e00', text: 'calm, ordinary', dx: -8, dy: 18, anchor: 'end' },
      { key: 'e01', text: 'storm', dx: 8, dy: 18, anchor: 'start' },
      { key: 'e10', text: 'holiday', dx: -8, dy: -8, anchor: 'end' },
      { key: 'e11', text: 'storm + holiday', dx: -6, dy: -10, anchor: 'end' },
    ],
  },
]

function F112Fig() {
  const e = useMemo(() => f112(), [])
  const P: [number, number] = [1.5, 2.9]
  return (
    <Fig
      id="f11-2"
      number="11.2"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Shifting one curve traces out the other: supply shifts reveal demand, demand shifts reveal supply."
      note="Each point is an equilibrium where a demand line crosses a supply line. A storm moves only the supply curve, so the two calm-versus-storm equilibria lie on the same demand curve and reveal its slope; a holiday moves only demand and reveals the supply slope. With both shifters, each comparison holds the other shifter fixed."
    >
      <PanelGrid cols={3}>
        {PANELS.map((panel, pi) => (
          <Panel key={panel.title} title={panel.title}>
            <ChartPlot
              x={P}
              y={[9.5, 15.5]}
              xTicks={(w) => thin(ticks(1.5, 2.9, 0.2), w, 400)}
              xFormat={(v) => fixed(v, 1)}
              yTicks={ticks(10, 15, 1)}
              yFormat={(v) => fixed(v, 0)}
              xLabel="Price p"
              yLabel="Quantity q"
              height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.72)))}
              label={`${panel.title}. ${pi === 0 ? 'Calm and storm equilibria lie on the same demand line q = 20 − 4p, which has slope −2.0/0.5 = −4.' : pi === 1 ? 'Calm and holiday equilibria lie on the same supply line q = 2 + 6p, with slope 1.8/0.3 = 6.' : 'Four equilibria: storm comparisons (dashed) have slope −4, holiday comparisons (dotted) have slope 6.'}`}
            >
              {(c) => {
                const short = narrow(c, 430)
                return (
                  <g>
                    <ClipBox c={c}>
                      {panel.demand.map((d) => (
                        <Trace key={`d${d.a}`} pts={lineAcross(d.a, -4, P[0], P[1])} c={c} series="lib-c2" width={2.25} dashed={d.dashed} />
                      ))}
                      {panel.supply.map((s) => (
                        <Trace key={`s${s.a}`} pts={lineAcross(s.a, 6, P[0], P[1])} c={c} series="lib-c3" width={2.25} dashed={s.dashed} />
                      ))}
                    </ClipBox>
                    {pi === 0 ? (
                      <g>
                        <Arr c={c} from={e.e00} to={e.e01} series="lib-ink" />
                        <Lbl c={c} at={[(e.e00[0] + e.e01[0]) / 2, (e.e00[1] + e.e01[1]) / 2]} dx={12} dy={-8} size={11} bold>
                          {short ? 'slope −4' : 'slope −2.0 / 0.5 = −4'}
                        </Lbl>
                      </g>
                    ) : null}
                    {pi === 1 ? (
                      <g>
                        <Arr c={c} from={e.e00} to={e.e10} series="lib-ink" />
                        <Lbl c={c} at={[(e.e00[0] + e.e10[0]) / 2, (e.e00[1] + e.e10[1]) / 2]} dx={14} dy={12} size={11} bold>
                          {short ? 'slope 6' : 'slope 1.8 / 0.3 = 6'}
                        </Lbl>
                      </g>
                    ) : null}
                    {pi === 2 ? (
                      <g>
                        <Seg c={c} a={e.e00} b={e.e01} series="lib-ink" dashed width={2} />
                        <Seg c={c} a={e.e10} b={e.e11} series="lib-ink" dashed width={2} />
                        <Seg c={c} a={e.e00} b={e.e10} series="lib-ink" dotted width={2.25} />
                        <Seg c={c} a={e.e01} b={e.e11} series="lib-ink" dotted width={2.25} />
                      </g>
                    ) : null}
                    {panel.pts.map((pt) => (
                      <g key={pt.key}>
                        <Dot c={c} at={e[pt.key]} r={5.5} series="lib-c1" />
                        <Lbl c={c} at={e[pt.key]} dx={pt.dx} dy={pt.dy} anchor={pt.anchor} size={11} bold>
                          {short && pt.text === 'calm, ordinary' ? 'calm' : short && pt.text === 'storm + holiday' ? 'both' : pt.text}
                        </Lbl>
                      </g>
                    ))}
                  </g>
                )
              }}
            </ChartPlot>
          </Panel>
        ))}
      </PanelGrid>
      <Key
        items={[
          {
            series: 'lib-c2',
            text: 'demand q = 20 − 4p (dashed: holiday demand q = 23 − 4p)',
          },
          {
            series: 'lib-c3',
            text: 'supply q = 2 + 6p (dashed: storm supply q = −3 + 6p)',
          },
          { series: 'lib-c1', text: 'equilibrium' },
        ]}
      />
      <Reading
        items={[
          `Equilibria: calm (${fixed(e.e00[0], 1)}, ${fixed(e.e00[1], 1)}); storm (${fixed(e.e01[0], 1)}, ${fixed(e.e01[1], 1)}); holiday (${fixed(e.e10[0], 1)}, ${fixed(e.e10[1], 1)}); storm and holiday (${fixed(e.e11[0], 1)}, ${fixed(e.e11[1], 1)}).`,
          'Right panel: dashed segments (calm-versus-storm comparisons, with or without the holiday) both have slope −4, the demand slope; dotted segments (calm-versus-holiday comparisons) both have slope 6, the supply slope.',
        ]}
      />
    </Fig>
  )
}

/* ───────── i11-1 ───────── */

type Live111 = { params: MarketParams; seed: number }
const LIVE111: Live111 = { params: I111_DEFAULT, seed: I111_SEED }
const PRESETS111: { label: string; patch: Partial<MarketParams> }[] = [
  { label: 'Defaults', patch: {} },
  {
    label: 'Worked example 11.3 (no shifters)',
    patch: { alpha2: 0, beta2: 0, sigmaE: 1, sigmaN: 2 },
  },
  { label: 'Only supply shocks', patch: { sigmaE: 0, alpha2: 0 } },
  { label: 'Only demand shocks', patch: { sigmaN: 0, beta2: 0 } },
  { label: 'Weak storm', patch: { beta2: -0.5 } },
]
const CELL_NAMES = ['no holiday, no storm', 'storm only', 'holiday only', 'holiday and storm']
const CELL_SERIES = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const

/** Number with `digits` decimals, or `none` for null; values that round to zero print as 0 (never a negative zero). */
const orNone = (v: number | null, none: string, digits = 4): string => (v === null ? none : fixed(Math.abs(v) < 0.5 * 10 ** -digits ? 0 : v, digits))

function I111Fig() {
  const [live, setLive] = useState<Live111>(LIVE111)
  const [seedText, setSeedText] = useState(String(I111_SEED))
  const [show, setShow] = useState({
    demand: true,
    supply: true,
    ols: true,
    ilsD: true,
    ilsS: true,
  })
  const { held, settled, handlers } = useReleaseHold(live)
  const p = live.params
  const setP = (patch: Partial<MarketParams>) => setLive((cur) => ({ ...cur, params: { ...cur.params, ...patch } }))
  const setSeed = (seed: number) => {
    setSeedText(String(seed))
    setLive((cur) => ({ ...cur, seed }))
  }
  const exact = marketExact(p)
  const sim = useMemo(() => simulateMarket(held.params, held.seed), [held])
  const xw = useMemo(() => percentileWindow(sim.p), [sim])
  const yw = useMemo(() => percentileWindow(sim.q), [sim])
  const hp = held.params
  const demandIdentified = p.beta2 !== 0
  const supplyIdentified = p.alpha2 !== 0
  const weakStorm = p.beta2 !== 0 && Math.abs(p.beta2) < 1
  const weakHoliday = p.alpha2 !== 0 && Math.abs(p.alpha2) < 1
  const simDemand = sim.ilsDemand
  const simSupply = sim.ilsSupply
  const noVariation = exact.plimOls === null
  const seedValid = /^\s*-?\d+\s*$/.test(seedText)
  const heldDemandId = hp.beta2 !== 0
  const heldSupplyId = hp.alpha2 !== 0
  const ilsText = (v: number | null, identified: boolean): string => (v === null ? 'not defined (division by zero)' : identified ? fixed(v, 4) : 'not identified')
  return (
    <Fig
      id="i11-1"
      number="11.3"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Market simulator: OLS on equilibrium data versus indirect least squares with demand and supply shifters."
      note="Each dot is a simulated market day, coloured by whether it was a holiday and whether there was a storm. Change the shock sizes to watch the OLS slope slide between the demand and supply slopes; the ILS estimates use only the movements caused by the storm (for demand) and the holiday (for supply), and stay near the true slopes as long as those shifters matter."
    >
      <div {...handlers}>
        <ControlGrid max={3}>
          <StrictSliderField name="α1" label="α1 (demand slope)" value={p.alpha1} min={-8} max={-0.5} step={0.1} onChange={(v) => setP({ alpha1: v })} format={(v) => fixed(v, 1)} />
          <StrictSliderField name="β1" label="β1 (supply slope)" value={p.beta1} min={0.5} max={10} step={0.1} onChange={(v) => setP({ beta1: v })} format={(v) => fixed(v, 1)} />
          <StrictSliderField name="α2" label="α2 (holiday effect on demand)" value={p.alpha2} min={0} max={6} step={0.1} onChange={(v) => setP({ alpha2: v })} format={(v) => fixed(v, 1)} />
          <StrictSliderField name="β2" label="β2 (storm effect on supply)" value={p.beta2} min={-8} max={0} step={0.1} onChange={(v) => setP({ beta2: v })} format={(v) => fixed(v, 1)} />
          <StrictSliderField name="σe" label="σe (demand shock SD)" value={p.sigmaE} min={0} max={3} step={0.05} onChange={(v) => setP({ sigmaE: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="σn" label="σn (supply shock SD)" value={p.sigmaN} min={0} max={3} step={0.05} onChange={(v) => setP({ sigmaN: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="r" label="r (shock correlation)" value={p.r} min={-0.9} max={0.9} step={0.05} onChange={(v) => setP({ r: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="n" label="n (days)" value={p.n} min={20} max={2000} step={10} onChange={(v) => setP({ n: v })} format={(v) => String(v)} />
        </ControlGrid>
      </div>
      <div className="mt-4 grid max-w-xs gap-2">
        <TextNumberField
          label="Seed (integer)"
          text={seedText}
          onText={(t) => {
            setSeedText(t)
            if (/^\s*-?\d+\s*$/.test(t)) setLive((cur) => ({ ...cur, seed: Number(t) }))
          }}
          error={seedValid ? null : 'Enter a whole number for the seed'}
        />
      </div>
      <ButtonRow label="Presets and simulation">
        <ActionButton onClick={() => setSeed(live.seed + 1)}>New sample</ActionButton>
        {PRESETS111.map((pr) => (
          <ActionButton
            key={pr.label}
            onClick={() =>
              setLive((cur) => ({
                ...cur,
                params: { ...I111_DEFAULT, ...pr.patch },
              }))
            }
          >
            {pr.label}
          </ActionButton>
        ))}
        <ResetButton
          onClick={() => {
            setLive(LIVE111)
            setSeedText(String(I111_SEED))
          }}
        />
      </ButtonRow>
      <div className="mt-4 grid gap-2">
        <OnOff label="True demand line (no holiday)" value={show.demand} onChange={(v) => setShow((s) => ({ ...s, demand: v }))} />
        <OnOff label="True supply line (no storm)" value={show.supply} onChange={(v) => setShow((s) => ({ ...s, supply: v }))} />
        <OnOff label="Sample OLS line" value={show.ols} onChange={(v) => setShow((s) => ({ ...s, ols: v }))} />
        <OnOff label="ILS demand line" value={show.ilsD} onChange={(v) => setShow((s) => ({ ...s, ilsD: v }))} />
        <OnOff label="ILS supply line" value={show.ilsS} onChange={(v) => setShow((s) => ({ ...s, ilsS: v }))} />
      </div>
      <div className="mt-6">
        <ChartPlot
          x={xw}
          y={yw}
          xTicks={(w) =>
            thin(
              niceTicks(xw[0], xw[1], 6).filter((v) => v >= xw[0] && v <= xw[1]),
              w,
              380,
            )
          }
          xFormat={(v) => fixed(Number(v.toPrecision(4)), 2)}
          yTicks={niceTicks(yw[0], yw[1], 6).filter((v) => v >= yw[0] && v <= yw[1])}
          yFormat={(v) => fixed(Number(v.toPrecision(4)), 1)}
          xLabel="Price p"
          yLabel="Quantity q"
          height={(w) => Math.round(Math.min(480, Math.max(340, w * 0.8)))}
          label={`${hp.n} simulated market days: price against quantity, coloured by holiday and storm. ${sim.olsSlope === null ? 'Prices do not vary: the OLS slope is not defined.' : `Sample OLS slope ${fixed(sim.olsSlope, 4)}`}${simDemand !== null && heldDemandId ? `; ILS demand slope ${fixed(simDemand, 4)}` : ''}${simSupply !== null && heldSupplyId ? `; ILS supply slope ${fixed(simSupply, 4)}` : ''}.`}
        >
          {(c) => (
            <g>
              <ClipBox c={c}>
                {Array.from(sim.cell, (cell, i) => (
                  <circle
                    key={i}
                    cx={c.sx(sim.p[i])}
                    cy={c.sy(sim.q[i])}
                    r={2.4}
                    style={{
                      fill: seriesColour(CELL_SERIES[cell]),
                      fillOpacity: 0.5,
                    }}
                  />
                ))}
                {show.demand ? <Trace pts={lineAcross(20, hp.alpha1, xw[0], xw[1])} c={c} colour="var(--color-ink-muted)" width={2.25} /> : null}
                {show.supply ? <Trace pts={lineAcross(2, hp.beta1, xw[0], xw[1])} c={c} colour={MUTED_LIGHT} width={2.25} /> : null}
                {show.ols && sim.olsSlope !== null ? <Trace pts={throughPoint(sim.meanP, sim.meanQ, sim.olsSlope, xw[0], xw[1])} c={c} series="lib-ink" dashed width={2} /> : null}
                {show.ilsD && simDemand !== null && heldDemandId ? <Trace pts={throughPoint(sim.meanP, sim.meanQ, simDemand, xw[0], xw[1])} c={c} series="lib-c2" dashed width={2.25} /> : null}
                {show.ilsS && simSupply !== null && heldSupplyId ? <Trace pts={throughPoint(sim.meanP, sim.meanQ, simSupply, xw[0], xw[1])} c={c} series="lib-c3" dashed width={2.25} /> : null}
              </ClipBox>
              {sim.cellMeans.map((m, i) => (m ? <Diamond key={i} c={c} at={[m.p, m.q]} series={CELL_SERIES[i]} r={7} /> : null))}
            </g>
          )}
        </ChartPlot>
        <Key
          items={[
            ...CELL_NAMES.map((t, i) => ({
              series: CELL_SERIES[i],
              text: `${t} (diamond: cell mean)`,
            })),
            {
              series: 'lib-ink',
              text: 'dashed black line: sample OLS; dashed coloured lines: ILS demand and ILS supply (through the sample means)',
            },
          ]}
        />
      </div>
      <Lines>
        <p className={demandIdentified ? '' : 'text-accent'}>{demandIdentified ? 'Demand identified (storm moves price)' : 'Demand NOT identified: β2 = 0, the supply shifter does not move price'}</p>
        <p className={supplyIdentified ? '' : 'text-accent'}>{supplyIdentified ? 'Supply identified (holiday moves price)' : 'Supply NOT identified: α2 = 0, the demand shifter does not move price'}</p>
        {weakStorm ? <p className="text-accent">Weak storm (|β2| &lt; 1): weak shifter: ILS demand estimate unreliable in small samples</p> : null}
        {weakHoliday ? <p className="text-accent">Weak holiday (|α2| &lt; 1): weak shifter: ILS supply estimate unreliable in small samples</p> : null}
        {noVariation ? <p className="text-accent">No variation in price: OLS slope not defined</p> : <p>{`OLS = w × α1 + (1 − w) × β1 with w = (Vs − C)/(Vd + Vs − 2C) = ${fixed(exact.weight as number, 4)}`}</p>}
        {settled ? null : <p className="text-ink-muted">The simulation updates when you release the slider.</p>}
      </Lines>
      <p className="label-mono mt-4 text-ink-muted">Exact (population) values</p>
      <StatGrid cols={4} className="mt-2">
        <Stat label="Δ = β1 − α1" value={orNone(exact.delta, '—')} />
        <Stat label="π_px = α2/Δ" value={orNone(exact.piPx, '—')} />
        <Stat label="π_pz = −β2/Δ" value={orNone(exact.piPz, '—')} />
        <Stat label="π_qx = α2β1/Δ" value={orNone(exact.piQx, '—')} />
        <Stat label="π_qz = −α1β2/Δ" value={orNone(exact.piQz, '—')} />
        <Stat label="plim OLS" value={orNone(exact.plimOls, 'not defined (no variation in price)')} emphasis />
        <Stat label="plim ILS demand" value={orNone(exact.plimIlsDemand, 'not identified')} />
        <Stat label="plim ILS supply" value={orNone(exact.plimIlsSupply, 'not identified')} />
      </StatGrid>
      <p className="label-mono mt-4 text-ink-muted">
        Simulated ({hp.n} days, seed {held.seed})
      </p>
      <StatGrid cols={4} className="mt-2">
        <Stat label="OLS slope" value={orNone(sim.olsSlope, 'not defined (no variation in price)')} emphasis />
        <Stat label="π̂_px" value={orNone(sim.piPx, 'not defined')} />
        <Stat label="π̂_pz" value={orNone(sim.piPz, 'not defined')} />
        <Stat label="π̂_qx" value={orNone(sim.piQx, 'not defined')} />
        <Stat label="π̂_qz" value={orNone(sim.piQz, 'not defined')} />
        <Stat label="ILS demand slope" value={ilsText(simDemand, heldDemandId)} />
        <Stat label="ILS supply slope" value={ilsText(simSupply, heldSupplyId)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────── f11-3 ───────── */

function F113Fig() {
  const f = useMemo(() => f113(), [])
  const lineAt = (x: number) => f.intercept + f.slope * x
  return (
    <Fig
      id="f11-3"
      number="11.4"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Day-of-the-week means and the fitted supply curve: 2SLS with day dummies is the line through the day means."
      note="Each point is the average log price and log quantity on one weekday (invented data). If weekdays shift only demand, the points lie on the supply curve up to noise; the line through them is the 2SLS estimate of the supply elasticity, and the small vertical gaps are what the test of overidentifying restrictions measures."
    >
      <ChartPlot
        x={[-0.25, 0.1]}
        y={[8.5, 8.92]}
        xTicks={(w) => thin(ticks(-0.25, 0.1, 0.05), w, 400)}
        xFormat={(v) => fixed(v, 2)}
        yTicks={ticks(8.5, 8.9, 0.05)}
        yFormat={(v) => fixed(v, 2)}
        xLabel="Mean log price"
        yLabel="Mean log quantity"
        height={(w) => Math.round(Math.min(460, Math.max(340, w * 0.8)))}
        label={`Mean log price against mean log quantity for five weekdays, 22 days each. The 2SLS line ln q = ${fixed(f.intercept, 5)} + ${fixed(f.slope, 5)} ln p, slope ${fixed(f.slope, 2)}, passes through the day means; vertical gaps are ${f.deviations.map((d, i) => `${F113_DAYS[i].day} ${snum(d, 4)}`).join(', ')}.`}
      >
        {(c) => {
          const short = narrow(c, 430)
          return (
            <g>
              <Trace
                pts={[
                  [-0.24, lineAt(-0.24)],
                  [0.08, lineAt(0.08)],
                ]}
                c={c}
                series="lib-c3"
                width={2.75}
              />
              {F113_DAYS.map((d) => (
                <Seg key={d.day} c={c} a={[d.lnP, d.lnQ]} b={[d.lnP, lineAt(d.lnP)]} series="lib-c4" width={3.5} />
              ))}
              {F113_DAYS.map((d) => (
                <g key={d.day}>
                  <Dot c={c} at={[d.lnP, d.lnQ]} r={5.5} series="lib-c1" />
                  <Lbl c={c} at={[d.lnP, d.lnQ]} dx={-8} dy={-8} anchor="end" size={11} bold>
                    {d.day}
                  </Lbl>
                </g>
              ))}
              <path d={`M${c.sx(f.grandMean[0]) - 5},${c.sy(f.grandMean[1])}H${c.sx(f.grandMean[0]) + 5}M${c.sx(f.grandMean[0])},${c.sy(f.grandMean[1]) - 5}V${c.sy(f.grandMean[1]) + 5}`} style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.75} className="fill-none" />
              <Lbl c={c} at={[-0.03, 8.6]} size={11} series="lib-c3" bold>
                {short ? '2SLS slope 1.30' : '2SLS supply line, slope 1.30'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'weekday mean (22 days each)' },
          { series: 'lib-c3', text: '2SLS supply line, slope 1.30' },
          {
            series: 'lib-c4',
            text: 'vertical gap from point to line (true scale)',
          },
        ]}
      />
      <InsetTable
        caption="Weekday means, vertical gaps from the 2SLS line, and Wald estimates relative to Monday"
        head={['Day', 'Mean ln p', 'Mean ln q', 'Gap from line', 'Wald vs Monday']}
        rows={F113_DAYS.map((d, i) => [d.day, fixed(d.lnP, 2), fixed(d.lnQ, 2), snum(f.deviations[i], 4), i === 0 ? '—' : fixed(f.wald[i - 1].est, 1)])}
      />
      <Reading items={[`Grand mean (${fixed(f.grandMean[0], 2)}, ${fixed(f.grandMean[1], 3)}) is the small cross. Slope = 0.0558/0.043 = ${fixed(f.slope, 5)}; intercept ${fixed(f.intercept, 5)}.`]} />
    </Fig>
  )
}

/* ───────── f11-4 ───────── */

function F114Fig() {
  const f = useMemo(() => f114(), [])
  const curve = useMemo(() => sample(demand60, 1.5, 3.5, 160), [])
  return (
    <Fig
      id="f11-4"
      number="11.5"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="With a curved demand curve, IV estimates the chord between the equilibria, not the slope at either price."
      note="The curve is demand q = 60/p. A storm moves the price from 2 to 3 and the quantity from 30 to 20, so IV estimates the slope of the dashed chord, −10, which is the average of the curve's slope between the two prices; the tangents at the two prices are much steeper and much flatter."
    >
      <ChartPlot
        x={[1.5, 3.5]}
        y={[15, 42]}
        xTicks={ticks(1.5, 3.5, 0.5)}
        xFormat={(v) => fixed(v, 1)}
        yTicks={ticks(15, 40, 5)}
        yFormat={(v) => fixed(v, 0)}
        xLabel="Price p (dollars per pound)"
        yLabel="Quantity q (thousand pounds)"
        height={(w) => Math.round(Math.min(460, Math.max(340, w * 0.8)))}
        label="Demand curve q = 60/p between prices 1.5 and 3.5. Calm-day equilibrium (2, 30) and stormy-day equilibrium (3, 20). The dashed chord joining them has slope −10; the tangents at the two prices have slopes −15 and −6.67; the tangent is parallel to the chord at p = 2.45."
      >
        {(c) => {
          const short = narrow(c, 430)
          return (
            <g>
              <ClipBox c={c}>
                <Trace pts={curve} c={c} series="lib-c2" width={2.75} />
                <Trace
                  pts={[
                    [1.8, 32],
                    [3.2, 18],
                  ]}
                  c={c}
                  series="lib-c4"
                  dashed
                  width={2.5}
                />
                <Trace
                  pts={[
                    [1.6, 36],
                    [2.6, 21],
                  ]}
                  c={c}
                  series="lib-c1"
                  dotted
                  width={2.5}
                />
                <Trace
                  pts={[
                    [2.4, 24],
                    [3.5, 16.667],
                  ]}
                  c={c}
                  series="lib-c1"
                  dotted
                  width={2.5}
                />
              </ClipBox>
              <Dot c={c} at={[2, 30]} r={5.5} series="lib-c2" />
              <Dot c={c} at={[3, 20]} r={5.5} series="lib-c2" />
              <Dot c={c} at={[f.meanValueP, f.meanValueQ]} r={5} series="lib-ink" hollow />
              <Lbl c={c} at={[2, 30]} dx={9} dy={-8} size={11} bold>
                calm
              </Lbl>
              <Lbl c={c} at={[3, 20]} dx={9} dy={-8} size={11} bold>
                storm
              </Lbl>
              <Lbl c={c} at={[f.meanValueP, f.meanValueQ]} dx={10} dy={-10} size={11} bold>
                {short ? '−10 here' : 'slope −10 here'}
              </Lbl>
              <Lbl c={c} at={[3.2, 18]} dx={-6} dy={16} anchor="end" size={11} series="lib-c4" bold>
                {short ? 'IV −10' : 'IV/Wald: slope −10'}
              </Lbl>
              <Lbl c={c} at={[2.6, 21]} dx={6} dy={4} size={11} series="lib-c1" bold>
                −15
              </Lbl>
              <Lbl c={c} at={[2.4, 24]} dx={-6} dy={5} anchor="end" size={11} series="lib-c1" bold>
                −6.67
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          {
            series: 'lib-c2',
            text: 'demand q = 60/p (dots: calm day at p = 2, stormy day at p = 3)',
          },
          { series: 'lib-c4', text: 'IV/Wald chord, slope −10 (dashed)' },
          {
            series: 'lib-c1',
            text: 'tangents (dotted): slope −15 at p = 2 and slope −6.67 at p = 3',
          },
        ]}
      />
      <Reading items={[`Open circle: the price √6 = ${fixed(f.meanValueP, 4)} where the curve's own slope equals the chord slope, −10.`]} />
    </Fig>
  )
}

/* ───────── i11-2 ───────── */

function I112Fig() {
  const [p, setP] = useState<WeightParams>(I112_DEFAULT)
  const set = (patch: Partial<WeightParams>) => setP((cur) => ({ ...cur, ...patch }))
  const m = useMemo(() => weightModel(p), [p])
  const [lo, hi] = m.range
  const topPts = useMemo(() => sample((t) => demandCurve(t, p.eta), lo, hi, 200), [p.eta, lo, hi])
  const dOfRange = [demandCurve(lo, p.eta), demandCurve(hi, p.eta)]
  const yTop = Math.max(...dOfRange) * 1.05
  const yBottom = Math.min(...dOfRange) * 0.9
  const weights = useMemo(() => {
    if (m.wald === null) return null
    const cuts = [p.c - m.h, p.c + m.h, p.c - m.h + p.s, p.c + m.h + p.s, p.c - m.h - p.s / 2, p.c + m.h - p.s / 2, p.c - m.h + p.s / 2, p.c + m.h + p.s / 2].filter((v) => v > lo && v < hi)
    const xs = [...Array.from({ length: 401 }, (_, i) => lo + ((hi - lo) * i) / 400), ...cuts].sort((a, b) => a - b)
    return xs.map((t) => [t, weightAt(t, { c: p.c, h: m.h, s: p.s, f: p.f }, m.denominator)] as [number, number])
  }, [m, p, lo, hi])
  const wMax = weights ? Math.max(0.001, ...weights.map((w) => w[1])) : 1
  const wMin = weights ? Math.min(0, ...weights.map((w) => w[1])) : 0
  const wTop = wMax * 1.12
  const wBot = wMin < 0 ? wMin * 1.12 : 0
  const slopes = [m.slopeMin, m.slopeMax, ...(m.wald === null ? [] : [m.wald])]
  const sLo = Math.min(...slopes)
  const sHi = Math.max(...slopes)
  const sPad = (sHi - sLo) * 0.08 || 1
  const s2 = [sLo - sPad, sHi + sPad] as const
  const stormLo = p.c - m.h + p.s
  const stormHi = p.c + m.h + p.s
  const xTicks = (w: number) =>
    thin(
      niceTicks(lo, hi, 7).filter((v) => v >= lo && v <= hi),
      w,
      380,
    )
  return (
    <Fig
      id="i11-2"
      number="11.6"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="What IV averages: the weights of Theorem 11.4 over the prices a storm pushes the market through."
      note="Top: the demand curve and the ranges of calm-day and stormy-day prices. Bottom: the weights with which IV averages the curve's slopes (shaded) and the slopes themselves (dashed). With a storm that always raises the price, IV is the weighted average shown by the horizontal line; let the storm lower prices on some days and negative weights appear."
    >
      <ControlGrid max={3}>
        <StrictSliderField name="η" label="η (demand curvature)" value={p.eta} min={0.2} max={3} step={0.1} onChange={(v) => set({ eta: v })} format={(v) => fixed(v, 1)} />
        <StrictSliderField name="c" label="c (centre of calm-day prices)" value={p.c} min={1} max={3} step={0.05} onChange={(v) => set({ c: v })} format={(v) => fixed(v, 2)} />
        <StrictSliderField name="h" label="h (half-width of calm-day prices)" value={p.h} min={0.001} max={1} step={0.01} onChange={(v) => set({ h: v })} format={(v) => fixed(v, 3)} />
        <StrictSliderField name="s" label="s (storm price effect)" value={p.s} min={0.1} max={2} step={0.05} onChange={(v) => set({ s: v })} format={(v) => fixed(v, 2)} />
        <StrictSliderField name="f" label="f (share of days where the storm lowers price)" value={p.f} min={0} max={0.6} step={0.05} onChange={(v) => set({ f: v })} format={(v) => fixed(v, 2)} />
      </ControlGrid>
      <ButtonRow label="Presets">
        <ActionButton onClick={() => setP({ ...I112_DEFAULT, h: 0.001, c: 2, s: 1 })}>Worked example 11.9</ActionButton>
        <ResetButton onClick={() => setP(I112_DEFAULT)} />
      </ButtonRow>
      <div className="mt-6 grid gap-6">
        <Panel title="Demand curve D(p) and the price ranges">
          <ChartPlot
            x={[lo, hi]}
            y={[yBottom, yTop]}
            xTicks={xTicks}
            xFormat={(v) => fixed(v, 1)}
            yTicks={niceTicks(yBottom, yTop, 5).filter((v) => v >= yBottom && v <= yTop)}
            yFormat={(v) => fixed(Number(v.toPrecision(3)), Math.abs(v) < 10 ? 1 : 0)}
            xLabel="Price p"
            yLabel="Quantity D(p)"
            height={(w) => Math.round(Math.min(300, Math.max(220, w * 0.5)))}
            label={`Demand curve D(p) = K p^(−${fixed(p.eta, 1)}) with D(2) = 30, for prices ${fixed(lo, 2)} to ${fixed(hi, 2)}. Calm-day prices lie in [${fixed(p.c - m.h, 3)}, ${fixed(p.c + m.h, 3)}]; storm-day prices in [${fixed(stormLo, 3)}, ${fixed(stormHi, 3)}]${p.f > 0 ? ` and, on the ${fixed(p.f * 100, 0)} percent of days when the storm lowers prices, [${fixed(Math.max(p.c - m.h - p.s / 2, MIN_PRICE), 3)}, ${fixed(Math.max(p.c + m.h - p.s / 2, MIN_PRICE), 3)}]` : ''}.`}
          >
            {(c) => (
              <g>
                <ClipBox c={c}>
                  <RectArea c={c} x0={p.c - m.h} x1={p.c + m.h} y0={yBottom} y1={yTop} series="lib-c1" opacity={0.2} />
                  <RectArea c={c} x0={stormLo} x1={stormHi} y0={yBottom} y1={yTop} series="lib-c3" opacity={0.2} />
                  {p.f > 0 ? <RectArea c={c} x0={Math.max(p.c - m.h - p.s / 2, MIN_PRICE)} x1={Math.max(p.c + m.h - p.s / 2, MIN_PRICE)} y0={yBottom} y1={yTop} series="lib-c3" opacity={0.12} /> : null}
                  <VRule c={c} x={p.c} series="lib-c1" dashed={false} width={1.5} />
                  <VRule c={c} x={p.c + p.s} series="lib-c3" dashed={false} width={1.5} />
                  <Trace pts={topPts} c={c} series="lib-c2" width={2.75} />
                </ClipBox>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Weights ω(t) (shaded) and slopes D′(t) (dashed, right axis)">
          {weights ? (
            <ChartPlot
              x={[lo, hi]}
              y={[wBot, wTop]}
              xTicks={xTicks}
              xFormat={(v) => fixed(v, 1)}
              yTicks={niceTicks(wBot, wTop, 4).filter((v) => v >= wBot - 1e-9 && v <= wTop)}
              yFormat={(v) => fixed(Number(v.toPrecision(3)), Math.abs(v) < 10 ? 2 : 0)}
              xLabel="Price t"
              yLabel="Weight ω(t)"
              padRight={58}
              height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.55)))}
              label={`Weight function ω(t) over prices ${fixed(lo, 2)} to ${fixed(hi, 2)} and the demand slope D′(t) on a right-hand axis from ${fixed(sLo, 2)} to ${fixed(sHi, 2)}. The Wald (IV) estimand is ${fixed(m.wald as number, 4)}${p.f > 0 ? '; some weights are negative' : ''}.`}
            >
              {(c) => <WeightsLayer c={c} weights={weights} p={p} m={m} s2={s2} />}
            </ChartPlot>
          ) : (
            <p className="text-sm text-accent">No first stage: the storm does not change the average price; IV undefined</p>
          )}
        </Panel>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'calm-day price range [c − h, c + h]' },
          {
            series: 'lib-c3',
            text: 'stormy-day price range (raised by s' + (p.f > 0 ? '; lighter band: lowered by s/2' : '') + ')',
          },
          {
            series: 'lib-c2',
            text: 'demand curve D(p) and its slope D′ (dashed)',
          },
          { series: 'lib-c4', text: 'weights ω(t) (negative parts in red)' },
        ]}
      />
      <Lines>
        {m.hShortened ? <p className="text-accent">calm-price range shortened so that all prices stay above 0.05 (h used: {fixed(m.h, 3)})</p> : null}
        {m.loweredTruncated ? <p className="text-accent">some storm-lowered prices truncated at 0.05</p> : null}
        {m.wald === null ? <p className="text-accent">No first stage: the storm does not change the average price; IV undefined</p> : null}
        {m.wald !== null ? <p>{m.monotone ? 'Monotone: IV is a weighted average of slopes' : 'Monotonicity fails: some weights are negative'}</p> : null}
        {m.wald !== null && !m.monotone && m.outsideRange ? <p className="text-accent">IV lies outside the range of the curve's slopes</p> : null}
      </Lines>
      <StatGrid cols={4} className="mt-4">
        <Stat label="E[p₁ − p₀]" value={fixed(m.denominator, 4)} />
        <Stat label="Numerator E[D(p₁) − D(p₀)]" value={fixed(m.numerator, 4)} />
        <Stat label="Wald estimand" value={m.wald === null ? 'undefined' : fixed(m.wald, 4)} emphasis />
        <Stat label="Check: ∫ D′ω dt" value={m.check === null ? 'undefined' : fixed(m.check, 4)} />
        <Stat label="D′ at c" value={fixed(m.slopeAtC, 4)} />
        <Stat label="D′ at c + s/2" value={fixed(m.slopeAtMid, 4)} />
        <Stat label="D′ at c + s" value={fixed(m.slopeAtHigh, 4)} />
        <Stat label="Min D′ (plotted range)" value={fixed(m.slopeMin, 4)} />
        <Stat label="Max D′ (plotted range)" value={fixed(m.slopeMax, 4)} />
      </StatGrid>
    </Fig>
  )
}

function WeightsLayer({ c, weights, p, m, s2 }: { c: ChartCtx; weights: [number, number][]; p: WeightParams; m: ReturnType<typeof weightModel>; s2: readonly [number, number] }) {
  const pos = weights.map(([t, w]) => [t, Math.max(0, w)] as [number, number])
  const neg = weights.map(([t, w]) => [t, Math.min(0, w)] as [number, number])
  const sy2 = (v: number) => c.box.t + (1 - (v - s2[0]) / (s2[1] - s2[0])) * (c.box.b - c.box.t)
  const slopePts = weights.map(([t]) => [t, demandSlope(t, p.eta)] as [number, number])
  const slopePath = slopePts.map(([t, v], i) => `${i === 0 ? 'M' : 'L'}${c.sx(t).toFixed(2)},${sy2(v).toFixed(2)}`).join('')
  const rightTicks = niceTicks(s2[0], s2[1], 4).filter((v) => v >= s2[0] && v <= s2[1])
  return (
    <g>
      <ClipBox c={c}>
        <Area pts={areaUnder(pos, 0)} c={c} series="lib-c4" opacity={0.45} />
        <Area pts={areaUnder(neg, 0)} c={c} fill="var(--color-accent)" opacity={0.55} />
        <HRule c={c} y={0} series="muted" dashed={false} width={1} />
        <path d={slopePath} className="fill-none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.25} strokeDasharray="6 5" />
        {m.wald === null ? null : <line x1={c.box.l} x2={c.box.r} y1={sy2(m.wald)} y2={sy2(m.wald)} style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.75} />}
      </ClipBox>
      <line x1={c.box.r} x2={c.box.r} y1={c.box.t} y2={c.box.b} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.25} />
      <g className="fill-ink-muted text-[11px]">
        {rightTicks.map((v) => (
          <text key={v} x={c.box.r + 6} y={sy2(v) + 4}>
            {fixed(Number(v.toPrecision(3)), 1)}
          </text>
        ))}
      </g>
      <text transform={`translate(${c.box.r + 50} ${(c.box.t + c.box.b) / 2}) rotate(-90)`} textAnchor="middle" className="fill-ink-muted text-[11px]">
        Slope D′(t)
      </text>
      {m.wald === null ? null : (
        <HaloText x={c.box.l + 6} y={sy2(m.wald) - 6} size={11} bold>
          {(() => {
            // pick the longest wording that fits the plot box (bold 11 px ≈ 6.6 px per character)
            const room = c.box.r - c.box.l - 12
            const val = ` (${fixed(m.wald, 2)})`
            const opts = ['IV = weighted average slope', 'IV = weighted avg slope', 'IV = avg slope', 'IV']
            return (opts.find((t) => (t.length + val.length) * 6.6 <= room) ?? 'IV') + val
          })()}
        </HaloText>
      )}
    </g>
  )
}
