import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch, useContainerWidth } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { Area, CheckField, Curve, Fig, HaloText, Hint, Panel, Pt, STROKE, Seg, Status, VLine, boxSw, f, tidy, useSvgId, type ChartCtx } from './shared'
import { LoopMark } from './diagram'
import { CldDiagram, SymbolKey } from './cld'
import { linkGeom } from './cld-geom'
import { CLOSED_LOOPS, CLOSED_LOOPS_NARROW } from './cld-data-b'
import { padRange } from './math-ch07'
import {
  CALIB_FIT,
  CALIB_KEYS,
  CALIB_START,
  CALIB_TRUTH,
  HISTORY,
  HISTORY_YEARS,
  NOISE_FLOOR,
  SENS_LEARN,
  SENS_LIFE,
  SENS_SPEED,
  SSE_FIT,
  SSE_TRUTH,
  VCR_BASE,
  isDeadStart,
  oneAtATime,
  simulateVcr,
  sse,
  tornado,
  vcrMetrics,
  yearly,
  type CalibParams,
  type SensCase,
  type VcrRun,
  type VcrSwitches,
} from './math-ch12'

const hh = (w: number) => Math.round(Math.min(250, Math.max(180, w * 0.38)))
const X20 = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
const X20n = [0, 5, 10, 15, 20]
const usd = (v: number) => `${v < 0 ? '−' : ''}$${Math.abs(Math.round(v)).toLocaleString('en-US')}`

/** Every `every`-th step of a run series as plot points (always keeps the last one). */
function ser(t: number[], y: number[], every = 4): [number, number][] {
  const out: [number, number][] = []
  for (let i = 0; i < t.length; i += every) out.push([t[i], y[i]])
  if ((t.length - 1) % every !== 0) out.push([t[t.length - 1], y[y.length - 1]])
  return out
}

const BASE_RUN = simulateVcr()

/* ───────────────────────── f12-1 ───────────────────────── */

const CLOSED_KEY = [
  { sym: 'A', text: 'Adopters A (stock, boxed)' },
  { sym: 'Bd', text: 'Desired base Bd' },
  { sym: 'Gap', text: 'Gap (Bd − B)' },
  { sym: 'PU', text: 'Purchases' },
  { sym: 'E', text: 'Cumulative experience E (stock, boxed)' },
  { sym: 'UC', text: 'Unit cost' },
  { sym: 'Price', text: 'Price' },
  { sym: 'FWA', text: 'Fraction willing' },
  { sym: 'M', text: 'Willing population M' },
  { sym: 'P', text: 'Potential adopters P' },
  { sym: 'AR', text: 'Adoption rate' },
  { sym: 'B', text: 'Installed base B (stock, boxed)' },
  { sym: 'R', text: 'Retirements R (the delay mark: they arrive after the useful life)' },
  { sym: 'R2', text: 'learning and price: the 11-variable outer loop (thick); the two circled minus signs make it reinforcing' },
  { sym: 'R1', text: 'word of mouth (A, AR)' },
  { sym: 'B1', text: 'saturation (A, P, AR)' },
  { sym: 'B2', text: 'adjustment (B, Gap, PU)' },
  { sym: 'B3', text: 'retirement (B, R)' },
  { sym: 'R3', text: 'echo (R, PU, B)' },
]

function F121Fig() {
  const nodes = useMemo(() => Object.fromEntries(CLOSED_LOOPS.nodes.map((n) => [n.id, n])), [])
  const circled = ['E→UC', 'PRI→FWA'].map((k) => {
    const [from, to] = k.split('→')
    const l = CLOSED_LOOPS.links.find((x) => x.from === from && x.to === to)!
    return linkGeom(nodes, l).at(l.signAt ?? 0.5)
  })
  const nodesN = Object.fromEntries(CLOSED_LOOPS_NARROW.nodes.map((n) => [n.id, n]))
  const circledN = ['E→UC', 'PRI→FWA'].map((k) => {
    const [from, to] = k.split('→')
    const l = CLOSED_LOOPS_NARROW.links.find((x) => x.from === from && x.to === to)!
    return linkGeom(nodesN, l).at(l.signAt ?? 0.5)
  })
  return (
    <Fig id="f12-1" number="12.1" title="The six feedback loops of the closed VCR model, with the learning loop R2 in the centre." note="Plus and minus signs give the direction of influence; a loop with an even number of minus signs reinforces, an odd number balances. R2 has two minus signs, so it reinforces.">
      <CldDiagram
        layout={CLOSED_LOOPS}
        minWidth={800}
        maxWidth={840}
        narrow={{
          layout: CLOSED_LOOPS_NARROW,
          maxWidth: 420,
          over: (
            <g>
              {circledN.map((p, i) => (
                <circle key={i} cx={p[0]} cy={p[1]} r={14} fill="none" style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2.2} />
              ))}
              <LoopMark cx={146} cy={440} r={22} clockwise code="R2" role="c1" width={3.2} />
              <LoopMark cx={98} cy={132} r={15} clockwise code="R1" role="c3" />
              <LoopMark cx={84} cy={222} r={15} clockwise={false} code="B1" role="c2" />
              <LoopMark cx={150} cy={118} r={15} clockwise={false} code="B2" role="c2" />
              <LoopMark cx={90} cy={284} r={14} clockwise={false} code="B3" role="c2" />
              <LoopMark cx={212} cy={162} r={15} clockwise code="R3" role="c3" />
            </g>
          ),
          after: <SymbolKey title="Key to the symbols of the closed-model loop diagram" items={CLOSED_KEY} />,
        }}
        label="Causal loop diagram of the closed VCR model with thirteen variables and six loops. Stocks: Adopters A, Installed base B, Cumulative experience E. R2, learning and price, is the 11-variable reinforcing loop through Adopters, Desired base, Gap, Purchases, Cumulative experience, Unit cost, Price, Fraction willing, Willing population, Potential adopters and Adoption rate; it has two negative links, Experience to Unit cost and Price to Fraction willing. R1 word of mouth (Adopters, Adoption rate) reinforces. B1 saturation (Adopters, Potential adopters, Adoption rate) balances. B2 adjustment (Installed base, Gap, Purchases) balances. B3 retirement (Installed base, Retirements) balances. R3 echo (Purchases, Installed base, Retirements) reinforces. A double bar on the link from Retirements to Purchases marks the delay."
        over={
          <g>
            {circled.map((p, i) => (
              <circle key={i} cx={p[0]} cy={p[1]} r={14} fill="none" style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2.2} />
            ))}
            <LoopMark cx={300} cy={340} r={24} clockwise code="R2" caption="R2 learning and price" role="c1" width={3.2} />
            <LoopMark cx={110} cy={110} r={17} clockwise code="R1" role="c3" />
            <LoopMark cx={190} cy={275} r={17} clockwise={false} code="B1" role="c2" />
            <LoopMark cx={665} cy={312} r={17} clockwise={false} code="B2" role="c2" />
            <LoopMark cx={450} cy={335} r={17} clockwise={false} code="B3" role="c2" />
            <LoopMark cx={520} cy={258} r={17} clockwise code="R3" role="c3" />
          </g>
        }
      />
      <Legend
        items={[
          { swatch: boxSw(0), label: 'R2 learning and price (11 variables, thick)' },
          { swatch: boxSw(2), label: 'R1 word of mouth, R3 echo (reinforcing)' },
          { swatch: boxSw(1), label: 'B1 saturation, B2 adjustment, B3 retirement (balancing)' },
          { swatch: <span className="font-mono text-xs text-ink">||</span>, label: 'delay (retirements arrive after the useful life)' },
          { swatch: <span className="block h-3 w-3 rounded-full border-2" style={{ borderColor: 'var(--lib-c1)' }} />, label: 'the two minus signs of R2' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f12-2 ───────────────────────── */

function F122Fig() {
  const r = BASE_RUN
  const m = useMemo(() => vcrMetrics(r), [r])
  const pk = m.extrema.peak!
  const tr = m.extrema.trough!
  const low = r.sales.map((s, i) => Math.min(s, r.R[i]))
  const zero = r.t.map(() => 0)
  const idx = r.t.map((_, i) => i).filter((i) => i % 4 === 0)
  const band = (lo: number[], hi: number[]) => [...idx.map((i) => [r.t[i], hi[i]] as [number, number]), ...[...idx].reverse().map((i) => [r.t[i], lo[i]] as [number, number])]
  const marks = (c: ChartCtx) => (
    <g>
      <VLine c={c} x={pk.t} series="muted" dash="2 3" />
      <VLine c={c} x={tr.t} series="muted" dash="2 3" />
    </g>
  )
  const shareArr = r.A.map((a, i) => a / r.N[i])
  return (
    <Fig id="f12-2" number="12.2" title="One simulated run: price falls, adoption follows an S, and sales split into first purchases and replacements." note="First purchases (growth of the installed base) dominate the boom, replacements dominate the late years. Price falls fast while experience doubles every year or so and slowly afterwards. All values come from our illustrative parameters, not from VCR data.">
      <div className="space-y-4">
        <Panel title="Sales (million units per year)">
          <ChartPlot x={[0, 20]} y={[0, 14]} xTicks={X20} yTicks={[0, 2, 4, 6, 8, 10, 12, 14]} yLabel="million units / year" height={(w) => hh(w) + 20} label={`Sales over 20 years split into replacements and first purchases. Sales peak at ${f(pk.v, 2)} million units per year at year ${f(pk.t, 2)}, fall to a minimum of ${f(tr.v, 2)} at year ${f(tr.t, 2)} and recover as replacements grow.`}>
            {(c) => (
              <g>
                <Area c={c} pts={band(zero, low)} series="lib-c3" opacity={0.55} />
                <Area c={c} pts={band(low, r.sales)} series="lib-c1" opacity={0.4} />
                <Curve c={c} pts={ser(r.t, r.sales)} series="lib-c1" width={2.2} />
                {marks(c)}
                <HaloText x={c.sx(pk.t) - 6} y={c.box.t + 13} anchor="end">
                  peak
                </HaloText>
                <HaloText x={c.sx(tr.t) + 6} y={c.box.t + 13}>
                  trough
                </HaloText>
                <Pt c={c} x={pk.t} y={pk.v} series="lib-ink" r={4.5} />
                <HaloText x={c.sx(pk.t) - 8} y={c.sy(pk.v) - 6} anchor="end" bold>
                  {f(pk.v, 2)} at {f(pk.t, 2)}
                </HaloText>
                <Pt c={c} x={tr.t} y={tr.v} series="lib-ink" r={4.5} />
                <HaloText x={c.sx(tr.t) + 8} y={c.sy(tr.v) + 18} bold>
                  {f(tr.v, 2)} at {f(tr.t, 2)}
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Price ($ per unit)">
          <ChartPlot x={[0, 20]} y={[0, 2500]} xTicks={X20} yTicks={[0, 500, 1000, 1500, 2000, 2500]} yLabel="$ per unit" height={(w) => hh(w)} label="Price over 20 years falls from 2280 dollars per unit at time 0 to 480 at year 8, 250 at year 16 and 221 at year 20.">
            {(c) => (
              <g>
                {marks(c)}
                <Curve c={c} pts={ser(r.t, r.price)} series="lib-c2" width={2.4} />
                {[[0, 2280], [8, 480], [16, 250], [20, 221]].map(([x, y]) => (
                  <g key={x}>
                    <Pt c={c} x={x} y={y} series="lib-c2" r={4.5} />
                    <HaloText x={c.sx(x) + (x === 20 ? -8 : 8)} y={c.sy(y) - 8} anchor={x === 20 ? 'end' : 'start'} series="lib-c2">
                      {f(y, 0)}
                    </HaloText>
                  </g>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Adoption share A/N and fraction willing FWA">
          <ChartPlot x={[0, 20]} y={[0, 1]} xTicks={X20} yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]} yFormat={(v) => f(v, 1)} xLabel="Years since 1975" yLabel="share of households" padBottom={14} height={(w) => hh(w) + 34} label="Adoption share and fraction willing over 20 years. The fraction willing rises from 0.088 at time 0 to 0.912 at year 20; the adoption share follows it with a lag and reaches 0.878.">
            {(c) => (
              <g>
                {marks(c)}
                <Curve c={c} pts={ser(r.t, r.fwa)} series="lib-c2" dash="7 5" width={2.2} />
                <Curve c={c} pts={ser(r.t, shareArr)} series="lib-c1" width={2.4} />
                <Pt c={c} x={0} y={0.088} series="lib-c2" r={4.5} />
                <HaloText x={c.sx(0) + 8} y={c.sy(0.088) - 8} series="lib-c2">
                  0.088
                </HaloText>
                <Pt c={c} x={20} y={0.912} series="lib-c2" r={4.5} />
                <HaloText x={c.sx(20) - 8} y={c.sy(0.912) - 8} anchor="end" series="lib-c2">
                  0.912
                </HaloText>
                {X20.map((t) => (
                  <text key={t} x={c.sx(t)} y={c.box.b + 29} textAnchor="middle" fontSize={11} style={{ fill: 'var(--color-ink-muted)' }}>
                    {1975 + t}
                  </text>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: boxSw(2, true), label: 'replacement R' },
          { swatch: boxSw(0, true), label: 'first purchases = Sales − R' },
          { swatch: lineSwatch(STROKE[1]), label: 'Price' },
          { swatch: lineSwatch(STROKE[0]), label: 'Adoption share A/N' },
          { swatch: lineSwatch(STROKE[1], '7 5'), label: 'Fraction willing FWA' },
          { swatch: lineSwatch('stroke-ink-muted', '2 3'), label: 'peak (t = 11.72) and trough (t = 15.41)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i12-1 ───────────────────────── */

interface I121State {
  swPrice: boolean
  swPurch: boolean
  swExp: boolean
  testPrice: number
  testPurch: number
  a: number
  q: number
  Pref: number
  life: number
  f: number
  E0: number
  g: number
}
const I121_DEFAULT: I121State = { swPrice: false, swPurch: false, swExp: false, testPrice: 800, testPurch: 5, a: 0.008, q: 0.65, Pref: 2500, life: 8, f: 0.2, E0: 0.1, g: 0.016 }

function I121Fig() {
  const [s, setS] = useState<I121State>(I121_DEFAULT)
  const set = <K extends keyof I121State>(k: K) => (v: I121State[K]) => setS((cur) => ({ ...cur, [k]: v }))
  const r = useMemo(() => {
    const sw: VcrSwitches = { price: s.swPrice, testPrice: s.testPrice, purchases: s.swPurch, testPurchases: s.testPurch, experience: s.swExp }
    return simulateVcr({ a: s.a, q: s.q, Pref: s.Pref, life: s.life, f: s.f, E0: s.E0, g: s.g }, sw)
  }, [s])
  const m = useMemo(() => vcrMetrics(r, s.E0), [r, s.E0])
  const dead = isDeadStart(s.Pref, s.swPrice)
  const share = r.A.map((a, i) => a / r.N[i])
  const baseShare = BASE_RUN.A.map((a, i) => a / BASE_RUN.N[i])
  const low = r.sales.map((x, i) => Math.min(x, r.R[i]))
  const zero = r.t.map(() => 0)
  const idx = r.t.map((_, i) => i).filter((i) => i % 4 === 0)
  const band = (lo: number[], hi: number[]) => [...idx.map((i) => [r.t[i], hi[i]] as [number, number]), ...[...idx].reverse().map((i) => [r.t[i], lo[i]] as [number, number])]
  const sHi = Math.max(14, ...r.sales, ...BASE_RUN.sales) * 1.08
  const [nLo, nHi] = padRange([0, ...r.ni, ...BASE_RUN.ni], { pad: 0.08 })
  const ex = m.extrema
  const peakTxt = ex.peak ? `${f(ex.peak.v, 2)} in ${f(1975 + ex.peak.t, 1)}` : 'no local peak within 20 years'
  const troughTxt = ex.peak ? (ex.trough ? `${f(ex.trough.v, 2)} in ${f(1975 + ex.trough.t, 1)}` : 'none within 20 years') : '—'
  const baseCurve = (c: ChartCtx, y: number[]) => <Curve c={c} pts={ser(BASE_RUN.t, y)} series="muted" opacity={0.55} width={1.6} />
  return (
    <Fig id="i12-1" number="12.3" kind="Interactive" title="Close the loops: the integrated VCR model with switches and sliders." note="Switches at 0 close all loops. Move one slider at a time and compare with the grey base run. Everything shown is from illustrative parameters, not VCR data.">
      <ButtonRow label="Switches (0 = loop closed)">
        <CheckField label="Switch for Exogenous Price (1 = on)" checked={s.swPrice} onChange={set('swPrice')} />
        <CheckField label="Switch for Exogenous Purchase Rate (1 = on)" checked={s.swPurch} onChange={set('swPurch')} />
        <CheckField label="Switch for Exogenous Purchases (1 = on)" checked={s.swExp} onChange={set('swExp')} />
      </ButtonRow>
      <ControlGrid>
        {s.swPrice ? <SliderField label="Test price" value={s.testPrice} min={100} max={2280} step={10} unit="$/unit" onChange={set('testPrice')} format={(v) => f(v, 0)} /> : null}
        {s.swPurch ? <SliderField label="Test purchases" value={s.testPurch} min={0} max={20} step={0.5} unit="million units/year" onChange={set('testPurch')} format={(v) => f(v, 1)} /> : null}
        <SliderField label="Advertising effectiveness a" value={s.a} min={0} max={0.05} step={0.001} unit="1/year" onChange={set('a')} format={(v) => f(v, 3)} />
        <SliderField label="Word-of-mouth strength q = c i" value={s.q} min={0} max={2} step={0.01} unit="1/year" onChange={set('q')} format={(v) => f(v, 2)} />
        <SliderField label="Reference price" value={s.Pref} min={1500} max={4000} step={10} unit="$/unit" onChange={set('Pref')} format={(v) => f(v, 0)} />
        <SliderField label="Useful life" value={s.life} min={1} max={20} step={0.5} unit="years" onChange={set('life')} format={(v) => f(v, 1)} />
        <SliderField label="Cost reduction per doubling f" value={s.f} min={0} max={0.4} step={0.01} onChange={set('f')} format={(v) => f(v, 2)} />
        <SliderField label="Initial experience E0" value={s.E0} min={0.01} max={1} step={0.01} unit="million units" onChange={set('E0')} format={(v) => f(v, 2)} />
        <SliderField label="Population growth g" value={s.g} min={0} max={0.04} step={0.002} unit="1/year" onChange={set('g')} format={(v) => f(v, 3)} />
      </ControlGrid>
      <ButtonRow>
        <ResetButton onClick={() => setS(I121_DEFAULT)} />
      </ButtonRow>
      {dead ? <Status>Dead start: reference price is not above the launch price, so nobody is willing and the model never starts.</Status> : null}
      {!dead && !ex.peak ? <Status>No local peak within 20 years (sales still rising).</Status> : null}
      <div className="mt-4 grid gap-4 @container">
        <Panel title="Sales (million units per year): first purchases and replacements">
          <ChartPlot x={[0, 20]} y={[0, sHi]} xTicks={X20n} yTicks={tidy(0, sHi, 5)} yLabel="million units / year" height={(w) => hh(w)} label={`Sales over 20 years. ${ex.peak ? `First local peak ${f(ex.peak.v, 2)} at year ${f(ex.peak.t, 2)}.` : 'No local peak.'} Sales at year 20 are ${f(m.sales20, 2)} million units per year.`}>
            {(c) => (
              <g>
                {baseCurve(c, BASE_RUN.sales)}
                <Area c={c} pts={band(zero, low)} series="lib-c3" opacity={0.55} />
                <Area c={c} pts={band(low, r.sales)} series="lib-c1" opacity={0.4} />
                <Curve c={c} pts={ser(r.t, r.sales)} series="lib-c1" width={2.2} />
                {ex.peak ? <Pt c={c} x={ex.peak.t} y={ex.peak.v} series="lib-ink" r={4.5} /> : null}
                {ex.trough ? <Pt c={c} x={ex.trough.t} y={ex.trough.v} series="lib-ink" r={4.5} open /> : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Price ($ per unit)">
          <ChartPlot x={[0, 20]} y={[0, 2500]} xTicks={X20n} yTicks={[0, 500, 1000, 1500, 2000, 2500]} yLabel="$ per unit" height={(w) => hh(w)} label={`Price over 20 years; at year 20 it is ${usd(m.price20)} per unit.`}>
            {(c) => (
              <g>
                {baseCurve(c, BASE_RUN.price)}
                <Curve c={c} pts={ser(r.t, r.price)} series="lib-c2" width={2.4} />
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Adoption share A/N">
          <ChartPlot x={[0, 20]} y={[0, 1]} xTicks={X20n} yTicks={[0, 0.25, 0.5, 0.75, 1]} yFormat={(v) => f(v, 2)} yLabel="share" height={(w) => hh(w)} label={`Adoption share over 20 years; at year 20 it is ${f(m.adoptionShare20, 3)}.`}>
            {(c) => (
              <g>
                {baseCurve(c, baseShare)}
                <Curve c={c} pts={ser(r.t, share)} series="lib-c1" width={2.4} />
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Net income ($ million per year)">
          <ChartPlot x={[0, 20]} y={[nLo, nHi]} xTicks={X20n} yTicks={tidy(nLo, nHi, 5)} xLabel="Years since 1975" yLabel="$ million / year" height={(w) => hh(w) + 22} label={`Net income per year over 20 years; cumulative net income is ${usd(m.cumNet)} million dollars.`}>
            {(c) => (
              <g>
                {nLo < 0 ? <Seg c={c} a={[0, 0]} b={[20, 0]} series="muted" width={1.5} /> : null}
                {baseCurve(c, BASE_RUN.ni)}
                <Curve c={c} pts={ser(r.t, r.ni)} series="lib-c4" width={2.4} />
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: boxSw(2, true), label: 'replacements R' },
          { swatch: boxSw(0, true), label: 'first purchases' },
          { swatch: lineSwatch(STROKE[1]), label: 'Price' },
          { swatch: lineSwatch(STROKE[3]), label: 'Net income' },
          { swatch: lineSwatch('stroke-ink-muted'), label: 'BASE run (grey)' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="First local peak of sales (million/yr, year)" value={peakTxt} emphasis />
        <Stat label="Next local minimum (million/yr, year)" value={troughTxt} />
        <Stat label="Fall from peak" value={ex.peak && ex.trough ? `${f(m.fallPct, 1)} percent` : '—'} />
        <Stat label="Sales at year 20 (million/yr)" value={f(m.sales20, 2)} />
        <Stat label="Price at year 20" value={usd(m.price20)} />
        <Stat label="Adoption share at year 20" value={f(m.adoptionShare20, 3)} />
        <Stat label="Cumulative net income, 20 years" value={`${usd(m.cumNet)} million`} />
        <Stat label="Doublings of experience at year 20" value={f(m.doublings20, 2)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f12-3 and i12-2 ───────────────────────── */

const SALES_SCALE = 16
const PRICE_SCALE = 2280

/** Panel-wise SSE contributions (sales, price, share). */
function sseParts(r: VcrRun): [number, number, number] {
  const y = yearly(r)
  let a = 0
  let b = 0
  let c = 0
  for (let i = 0; i < 20; i++) {
    a += ((y.sales[i] - HISTORY.sales[i]) / SALES_SCALE) ** 2
    b += ((y.price[i] - HISTORY.price[i]) / PRICE_SCALE) ** 2
    c += (y.share[i] - HISTORY.share[i]) ** 2
  }
  return [a, b, c]
}

const START_RUN = simulateVcr(CALIB_START)
const FIT_RUN = simulateVcr(CALIB_FIT)
const shareOf = (r: VcrRun) => r.A.map((a, i) => a / r.N[i])
const sig4 = (v: number) => (Number.isFinite(v) ? Number(v.toPrecision(4)).toString() : '—')

type SeriesKey = 'sales' | 'price' | 'share'
const SERIES_INFO: { key: SeriesKey; title: string; y: [number, number]; ticks: number[]; unit: string; fmt?: (v: number) => string }[] = [
  { key: 'sales', title: 'Sales (million units per year)', y: [0, 20], ticks: [0, 5, 10, 15, 20], unit: 'million units / year' },
  { key: 'price', title: 'Price ($ per unit)', y: [0, 2500], ticks: [0, 500, 1000, 1500, 2000, 2500], unit: '$ per unit' },
  { key: 'share', title: 'Adoption share A/N', y: [0, 1], ticks: [0, 0.25, 0.5, 0.75, 1], unit: 'share', fmt: (v) => f(v, 2) },
]
const seriesOf = (r: VcrRun, k: SeriesKey) => (k === 'sales' ? r.sales : k === 'price' ? r.price : shareOf(r))

function HistoryPanel({ info, runs, boxes, h }: { info: (typeof SERIES_INFO)[number]; runs: { run: VcrRun; series: 'lib-c1' | 'lib-c2'; dash?: string }[]; boxes?: string[]; h: number }) {
  const data = HISTORY[info.key]
  return (
    <Panel title={info.title}>
      <ChartPlot x={[1, 20]} y={info.y} xTicks={[1, 5, 10, 15, 20]} yTicks={info.ticks} yFormat={info.fmt} xLabel="Years" yLabel={info.unit} height={() => h} label={`${info.title}: synthetic history (dots) and model runs over years 1 to 20.${boxes ? ` ${boxes.join(' ')}` : ''}`}>
        {(c) => (
          <g>
            {runs.map((x, i) => (
              <Curve key={i} c={c} pts={ser(x.run.t, seriesOf(x.run, info.key)).filter(([t]) => t >= 1)} series={x.series} dash={x.dash} width={2.3} />
            ))}
            {HISTORY_YEARS.map((t, i) => (
              <Pt key={t} c={c} x={t} y={data[i]} series="lib-c4" r={3.2} />
            ))}
            {boxes
              ? boxes.map((line, i) => (
                  <HaloText key={i} x={info.key === 'price' ? c.box.r - 6 : c.box.l + 8} y={c.box.t + 16 + i * 15} anchor={info.key === 'price' ? 'end' : 'start'} size={12}>
                    {line}
                  </HaloText>
                ))
              : null}
          </g>
        )}
      </ChartPlot>
    </Panel>
  )
}

function F123Fig() {
  const parts = useMemo(() => ({ start: sseParts(START_RUN), fit: sseParts(FIT_RUN), tot: [sse(START_RUN), sse(FIT_RUN)] }), [])
  const names: Record<(typeof CALIB_KEYS)[number], string> = { a: 'advertising a', q: 'word of mouth q', Pref: 'reference price', life: 'life (years)', f: 'cost reduction f', E0: 'initial experience E0' }
  return (
    <Fig id="f12-3" number="12.4" title="Calibration against a synthetic history: starting guess versus least-squares fit." evidence={['SYNTHESIS']} note="Dots are the synthetic history (3 percent wobble). The fit is slightly better than the true parameters because it also bends to the wobble; the true parameters have SSE 0.00596.">
      <div className="space-y-4">
        {SERIES_INFO.map((info, i) => (
          <HistoryPanel
            key={info.key}
            info={info}
            h={hh(520) + (i === 2 ? 22 : 0)}
            runs={[
              { run: START_RUN, series: 'lib-c2', dash: '7 5' },
              { run: FIT_RUN, series: 'lib-c1' },
            ]}
            boxes={[`SSE start ${f(parts.tot[0], 3)} · fit ${f(parts.tot[1], 5)}`, `this panel: start ${f(parts.start[i], 4)} · fit ${f(parts.fit[i], 5)}`]}
          />
        ))}
      </div>
      <Legend
        items={[
          { swatch: <span className="block h-2.5 w-2.5 rounded-full" style={{ background: 'var(--lib-c4)' }} />, label: 'synthetic history (yearly)' },
          { swatch: lineSwatch(STROKE[1], '7 5'), label: 'starting guess' },
          { swatch: lineSwatch(STROKE[0]), label: 'least-squares fit' },
        ]}
      />
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="group" aria-label="The six calibrated parameters (scrolls sideways on narrow screens)">
        <table className="border-collapse text-sm text-ink">
          <caption className="label-mono pb-1 text-left text-ink-muted">Parameters: truth, starting guess and fit</caption>
          <thead>
            <tr className="border-b border-line-strong">
              {['parameter', 'truth', 'start', 'fit'].map((h) => (
                <th key={h} className={`px-3 py-1 font-normal text-ink-muted ${h === 'parameter' ? 'text-left' : 'text-right'}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CALIB_KEYS.map((k) => (
              <tr key={k}>
                <th className="px-3 py-1 text-left font-normal text-ink-muted">{names[k]}</th>
                {[CALIB_TRUTH, CALIB_START, CALIB_FIT].map((p, i) => (
                  <td key={i} className="px-3 py-1 text-right font-mono">
                    {String(p[k])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/** Horizontal loss bar on a log axis from 0.001 to 2 with markers for the truth and the best fit. */
function SseBar({ value }: { value: number }) {
  const [ref, width] = useContainerWidth(560)
  const L0 = Math.log10(0.001)
  const L1 = Math.log10(2)
  const padL = 12
  const padR = 14
  const iw = Math.max(120, width - padL - padR)
  // The two marker lines are ~1 px apart (0.00581 vs 0.00596); their labels only fit side by side in a wide container.
  const narrow = width < 420
  const X = (v: number) => padL + ((Math.log10(Math.min(2, Math.max(0.001, v))) - L0) / (L1 - L0)) * iw
  const h = 118
  const ticks = [0.001, 0.01, 0.1, 1]
  return (
    <div ref={ref} className="w-full min-w-0">
      <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} role="img" aria-label={`Loss on a logarithmic axis from 0.001 to 2: current SSE ${sig4(value)}, truth ${SSE_TRUTH}, best fit ${SSE_FIT}.`} className="lib-viz block max-w-full select-none">
        <rect x={padL} y={50} width={iw} height={22} style={{ fill: 'var(--color-ink-muted)', fillOpacity: 0.1 }} />
        <rect x={padL} y={50} width={Math.max(0, X(value) - padL)} height={22} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.5 }} />
        <line x1={X(SSE_TRUTH)} x2={X(SSE_TRUTH)} y1={42} y2={80} style={{ stroke: 'var(--color-ink)' }} strokeWidth={2} />
        <line x1={X(SSE_FIT)} x2={X(SSE_FIT)} y1={42} y2={80} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2} strokeDasharray="4 3" />
        {narrow ? null : (
          <>
            <text x={X(SSE_FIT) - 6} y={36} textAnchor="end" fontSize={12} style={{ fill: 'var(--lib-c3)' }} fontWeight={600}>
              best fit {SSE_FIT}
            </text>
            <text x={X(SSE_TRUTH) + 6} y={36} textAnchor="start" fontSize={12} style={{ fill: 'var(--color-ink)' }} fontWeight={600}>
              truth {SSE_TRUTH}
            </text>
          </>
        )}
        <text x={Math.min(width - 6, Math.max(6, X(value)))} y={20} textAnchor={X(value) > width / 2 ? 'end' : 'start'} fontSize={12} fontWeight={700} style={{ fill: 'var(--lib-c1)' }}>
          you: {sig4(value)}
        </text>
        <g className="fill-ink-muted text-[11px]">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={X(t)} x2={X(t)} y1={72} y2={78} style={{ stroke: 'var(--color-ink-muted)' }} />
              <text x={X(t)} y={94} textAnchor="middle">
                {t}
              </text>
            </g>
          ))}
          <text x={padL + iw} y={94} textAnchor="end">
            2
          </text>
          <text x={padL + iw / 2} y={112} textAnchor="middle">
            SSE (log scale)
          </text>
        </g>
      </svg>
      {narrow ? (
        <p className="mt-1 text-xs leading-snug text-ink-muted">
          Solid line: truth {SSE_TRUTH}. Dashed line: best fit {SSE_FIT}.
        </p>
      ) : null}
    </div>
  )
}

function I122Fig() {
  const [p, setP] = useState<CalibParams>(CALIB_START)
  const set = (k: keyof CalibParams) => (v: number) => setP((cur) => ({ ...cur, [k]: v }))
  const run = useMemo(() => simulateVcr(p), [p])
  const loss = useMemo(() => sse(run), [run])
  const dead = p.Pref <= 2280
  const oneAt = useMemo(() => CALIB_KEYS.map((k) => ({ k, loss: oneAtATime(k, p[k]) })), [p])
  const last = run.t.length - 1
  const names: Record<(typeof CALIB_KEYS)[number], string> = { a: 'advertising a', q: 'word of mouth q', Pref: 'reference price', life: 'useful life', f: 'cost reduction f', E0: 'initial experience E0' }
  const digits: Record<(typeof CALIB_KEYS)[number], number> = { a: 4, q: 3, Pref: 0, life: 2, f: 3, E0: 3 }
  return (
    <Fig id="i12-2" number="12.5" kind="Interactive" title="Calibrate by hand: six sliders against the synthetic history." evidence={['SYNTHESIS']} note="The loss is flat along trade-off directions (f with E0, q with f). Try raising f and lowering E0 together and watch how little the fit changes.">
      <ControlGrid>
        <SliderField label="Advertising effectiveness a" value={p.a} min={0.002} max={0.03} step={0.0005} unit="1/year" onChange={set('a')} format={(v) => f(v, 4)} />
        <SliderField label="Word-of-mouth strength q" value={p.q} min={0.2} max={1.2} step={0.01} unit="1/year" onChange={set('q')} format={(v) => f(v, 2)} />
        <SliderField label="Reference price" value={p.Pref} min={1800} max={4000} step={10} unit="$/unit" onChange={set('Pref')} format={(v) => f(v, 0)} />
        <SliderField label="Useful life" value={p.life} min={2} max={14} step={0.5} unit="years" onChange={set('life')} format={(v) => f(v, 1)} />
        <SliderField label="Cost reduction per doubling f" value={p.f} min={0.05} max={0.35} step={0.005} onChange={set('f')} format={(v) => f(v, 3)} />
        <SliderField label="Initial experience E0" value={p.E0} min={0.02} max={0.6} step={0.01} unit="million units" onChange={set('E0')} format={(v) => f(v, 2)} />
      </ControlGrid>
      <ButtonRow>
        <ActionButton onClick={() => setP(CALIB_FIT)}>Set to best fit</ActionButton>
        <ResetButton onClick={() => setP(CALIB_START)} />
      </ButtonRow>
      {dead ? <Status>Dead start: reference price is not above the launch price (2280), so nobody is willing; the loss is computed from the flat run.</Status> : null}
      {loss < NOISE_FLOOR ? <Status>Below the noise floor: you are fitting the wobble.</Status> : null}
      <div className="mt-4 space-y-4">
        {SERIES_INFO.map((info, i) => (
          <HistoryPanel
            key={info.key}
            info={info}
            h={hh(520) + (i === 2 ? 22 : 0)}
            runs={[
              { run: START_RUN, series: 'lib-c2', dash: '7 5' },
              { run, series: 'lib-c1' },
            ]}
          />
        ))}
      </div>
      <Legend
        items={[
          { swatch: <span className="block h-2.5 w-2.5 rounded-full" style={{ background: 'var(--lib-c4)' }} />, label: 'synthetic history' },
          { swatch: lineSwatch(STROKE[0]), label: 'your run' },
          { swatch: lineSwatch(STROKE[1], '7 5'), label: 'ghost of the starting guess' },
        ]}
      />
      <Panel title="Loss on a log axis">
        <SseBar value={loss} />
      </Panel>
      <StatGrid cols={3}>
        <Stat label="SSE (4 significant figures)" value={sig4(loss)} emphasis />
        <Stat label="SSE of the best fit" value={String(SSE_FIT)} />
        <Stat label="SSE of the truth" value={String(SSE_TRUTH)} />
        <Stat label="Sales at year 20 (million/yr)" value={f(run.sales[last], 1)} />
        <Stat label="Price at year 20" value={usd(run.price[last])} />
      </StatGrid>
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="group" aria-label="Loss of each one-at-a-time change from the best fit (scrolls sideways on narrow screens)">
        <table className="border-collapse text-sm text-ink">
          <caption className="label-mono pb-1 text-left text-ink-muted">Each parameter moved alone from the best fit to your slider value</caption>
          <thead>
            <tr className="border-b border-line-strong">
              {['parameter', 'best fit', 'yours', 'loss'].map((h) => (
                <th key={h} className={`px-3 py-1 font-normal text-ink-muted ${h === 'parameter' ? 'text-left' : 'text-right'}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {oneAt.map(({ k, loss: l }) => (
              <tr key={k}>
                <th className="px-3 py-1 text-left font-normal text-ink-muted">{names[k]}</th>
                <td className="px-3 py-1 text-right font-mono">{f(CALIB_FIT[k], digits[k])}</td>
                <td className="px-3 py-1 text-right font-mono">{f(p[k], digits[k])}</td>
                <td className="px-3 py-1 text-right font-mono">{sig4(l)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f12-4 ───────────────────────── */

const MARK = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const

interface CaseRun {
  label: string
  series: (typeof MARK)[number]
  run: VcrRun
  m: ReturnType<typeof vcrMetrics>
}

function buildCases(cases: SensCase[], series: (typeof MARK)[number][]): CaseRun[] {
  return cases.map((c, i) => {
    const run = simulateVcr(c.over)
    return { label: c.label, series: series[i], run, m: vcrMetrics(run, (c.over.E0 as number | undefined) ?? VCR_BASE.E0) }
  })
}

function SensPanel({ title, cases, baseLabel }: { title: string; cases: CaseRun[]; baseLabel: string }) {
  const lbl = (c: CaseRun) => `${c.label}${c.label === baseLabel ? ' (base)' : ''}${c.m.extrema.peak ? '' : ' (no peak within 20 years)'}`
  return (
    <Panel title={title}>
      <ChartPlot x={[0, 20]} y={[0, 24]} xTicks={X20} yTicks={[0, 4, 8, 12, 16, 20, 24]} xLabel="Years" yLabel="million units / year" height={(w) => hh(w) + 40} label={`${title}. Sales over 20 years for ${cases.map(lbl).join('; ')}. Dots mark each first local peak and the following minimum.`}>
        {(c) => (
          <g>
            {cases.map((k) => (
              <Curve key={k.label} c={c} pts={ser(k.run.t, k.run.sales)} series={k.series} width={k.label === baseLabel ? 2.8 : 2} />
            ))}
            {cases.map((k) =>
              k.m.extrema.peak ? (
                <g key={`p${k.label}`}>
                  <Pt c={c} x={k.m.extrema.peak.t} y={k.m.extrema.peak.v} series={k.series} r={5} />
                  {k.m.extrema.trough ? <Pt c={c} x={k.m.extrema.trough.t} y={k.m.extrema.trough.v} series={k.series} r={5} open /> : null}
                </g>
              ) : null,
            )}
          </g>
        )}
      </ChartPlot>
      <Legend items={cases.map((k) => ({ swatch: lineSwatch(STROKE[MARK.indexOf(k.series)]), label: lbl(k) }))} />
      <div className="mt-2 overflow-x-auto" tabIndex={0} role="group" aria-label={`${title}: table of results (scrolls sideways on narrow screens)`}>
        <table className="border-collapse text-sm text-ink">
          <thead>
            <tr className="border-b border-line-strong">
              {['case', 'sales at year 20', 'cumulative net income', 'first peak', 'next minimum'].map((h) => (
                <th key={h} className={`px-3 py-1 font-normal text-ink-muted ${h === 'case' ? 'text-left' : 'text-right'}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cases.map((k) => (
              <tr key={k.label}>
                <th className="px-3 py-1 text-left font-normal text-ink-muted">{k.label}</th>
                <td className="px-3 py-1 text-right font-mono">{f(k.m.sales20, 2)}</td>
                <td className="px-3 py-1 text-right font-mono">{usd(k.m.cumNet)}</td>
                <td className="px-3 py-1 text-right font-mono">{k.m.extrema.peak ? `${f(k.m.extrema.peak.v, 2)} at ${f(k.m.extrema.peak.t, 2)}` : 'none'}</td>
                <td className="px-3 py-1 text-right font-mono">{k.m.extrema.trough ? `${f(k.m.extrema.trough.v, 2)} at ${f(k.m.extrema.trough.t, 2)}` : 'none'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  )
}

function F124Fig() {
  const speed = useMemo(() => buildCases(SENS_SPEED, ['lib-c3', 'lib-c1', 'lib-c2']), [])
  const learn = useMemo(() => buildCases(SENS_LEARN, ['lib-c4', 'lib-c3', 'lib-c1', 'lib-c2']), [])
  const life = useMemo(() => buildCases(SENS_LIFE, ['lib-c3', 'lib-c1', 'lib-c2', 'lib-c4']), [])
  return (
    <Fig id="f12-4" number="12.6" title="Three sensitivity experiments: adoption speed, learning strength and product life." note="Each panel changes one idea and keeps everything else at the base values of the calibrated model. Dots mark the first local peak (filled) and the following minimum (hollow).">
      <div className="space-y-8">
        <SensPanel title="Adoption speed s (scales both a and q)" cases={speed} baseLabel="s = 1" />
        <SensPanel title="Learning strength: cost reduction per doubling f" cases={learn} baseLabel="f = 0.2" />
        <SensPanel title="Product life τ (years)" cases={life} baseLabel="τ = 8" />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f12-5 ───────────────────────── */

const BASE_NET = 1606
const PARAM_FMT: Record<string, (v: number) => string> = {
  Pref: (v) => f(v, 0),
  f: (v) => f(v, 2),
  life: (v) => f(v, 1),
  q: (v) => f(v, 2),
  E0: (v) => f(v, 2),
  a: (v) => f(v, 4),
}

function F125Fig() {
  const rows = useMemo(() => tornado(), [])
  const [ref, width] = useContainerWidth(560)
  const pid = useSvgId()
  const padL = 12
  const padR = 16
  const iw = Math.max(200, width - padL - padR)
  const lo = -6500
  const hi = 9500
  const X = (v: number) => padL + ((v - lo) / (hi - lo)) * iw
  // Narrow containers: every label gets its own line (name / swing / −20% / +20% / note) so nothing clips or collides.
  const narrow = width < 520
  const rowHs = rows.map((r) => (narrow ? (r.key === 'Pref' ? 144 : 114) : 86))
  const rowTops = rowHs.map((_, i) => rowHs.slice(0, i).reduce((a, b) => a + b, 0))
  const top = 14
  const H = top + rowHs.reduce((a, b) => a + b, 0) + 48
  const ticks = [-6000, -4000, -2000, 0, 2000, 4000, 6000, 8000]
  return (
    <Fig id="f12-5" number="12.7" title="Scorecard: how cumulative net income responds to a 20 percent change in each calibrated parameter." note="Each bar goes from the result with the parameter 20 percent lower to the result with it 20 percent higher, everything else at base. Bars may point either way: more learning (f) lowers profit under a constant markup.">
      <div ref={ref} className="w-full min-w-0">
        {width < 300 ? (
          <ul aria-label="Tornado scorecard as a list" className="space-y-3 text-sm text-ink">
            {rows.map((r) => (
              <li key={r.key}>
                <span className="block font-semibold">{r.name}</span>
                <span className="block text-ink-muted">swing {usd(r.swing)}</span>
                <span className="block" style={{ color: 'var(--lib-c1)' }}>
                  −20%: {PARAM_FMT[r.key](r.loValue)} → {usd(r.lo)}
                </span>
                <span className="block" style={{ color: 'var(--lib-c2)' }}>
                  +20%: {PARAM_FMT[r.key](r.hiValue)} → {usd(r.hi)}
                </span>
                {r.key === 'Pref' ? <span className="block text-ink-muted">dead start: reference price 2000 is below the launch price 2280</span> : null}
              </li>
            ))}
            <li className="text-ink-muted">Base case: 1,606 ($ million, cumulative net income over 20 years).</li>
          </ul>
        ) : (
        <svg width={width} height={H} viewBox={`0 0 ${width} ${H}`} role="img" aria-label={`Tornado chart of cumulative net income over 20 years in million dollars, base value ${BASE_NET}. ${rows.map((r) => `${r.name}: ${usd(r.lo)} at minus 20 percent and ${usd(r.hi)} at plus 20 percent, swing ${usd(r.swing)}`).join('; ')}. The reference price at 2000 gives minus 6000 because 2000 is below the launch price 2280, a dead start.`} className="lib-viz block max-w-full select-none">
          <defs>
            <pattern id={pid} width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width={7} height={7} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.18 }} />
              <line x1={0} y1={0} x2={0} y2={7} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={3} />
            </pattern>
          </defs>
          {ticks.map((t) => (
            <g key={t}>
              <line x1={X(t)} x2={X(t)} y1={top} y2={H - 44} className="stroke-line" strokeWidth={1} />
              <text x={X(t)} y={H - 28} textAnchor="middle" fontSize={11} style={{ fill: 'var(--color-ink-muted)' }}>
                {t.toLocaleString('en-US').replace('-', '−')}
              </text>
            </g>
          ))}
          <text x={padL + iw / 2} y={H - 8} textAnchor="middle" fontSize={12} style={{ fill: 'var(--color-ink-muted)' }}>
            {narrow ? 'net income, 20 years ($ million)' : 'cumulative net income over 20 years ($ million)'}
          </text>
          {rows.map((r, i) => {
            const y0 = top + rowTops[i]
            const by = y0 + (narrow ? 40 : 22)
            const hatched = r.key === 'Pref'
            const p = PARAM_FMT[r.key]
            const seg = (a: number, b: number, series: 'lib-c1' | 'lib-c2', hatch?: boolean) => (
              <rect x={Math.min(X(a), X(b))} y={by} width={Math.abs(X(b) - X(a))} height={22} style={hatch ? { fill: `url(#${pid})`, stroke: `var(--${series})` } : { fill: `var(--${series})`, fillOpacity: 0.55, stroke: `var(--${series})` }} strokeWidth={1.5} />
            )
            return (
              <g key={r.key}>
                <text x={padL} y={y0 + 14} fontSize={12.5} fontWeight={700} style={{ fill: 'var(--color-ink)' }}>
                  {narrow ? r.name : `${r.name} (swing ${usd(r.swing)})`}
                </text>
                {narrow ? (
                  <text x={padL} y={y0 + 30} fontSize={12} style={{ fill: 'var(--color-ink-muted)' }}>
                    swing {usd(r.swing)}
                  </text>
                ) : null}
                {seg(BASE_NET, r.lo, 'lib-c1', hatched)}
                {seg(BASE_NET, r.hi, 'lib-c2')}
                <text x={padL} y={by + 40} fontSize={12} fontWeight={600} style={{ fill: 'var(--lib-c1)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
                  −20%: {p(r.loValue)} → {usd(r.lo)}
                </text>
                <text x={narrow ? padL : padL + iw} y={by + (narrow ? 56 : 40)} textAnchor={narrow ? 'start' : 'end'} fontSize={12} fontWeight={600} style={{ fill: 'var(--lib-c2)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
                  +20%: {p(r.hiValue)} → {usd(r.hi)}
                </text>
                {hatched ? (
                  <text x={padL} y={by + (narrow ? 72 : 57)} fontSize={12} style={{ fill: 'var(--color-ink-muted)' }}>
                    {narrow ? (
                      <>
                        <tspan x={padL}>dead start: reference price 2000</tspan>
                        <tspan x={padL} dy={15}>is below the launch price 2280</tspan>
                      </>
                    ) : (
                      'dead start: reference price 2000 is below the launch price 2280'
                    )}
                  </text>
                ) : null}
              </g>
            )
          })}
          <line x1={X(BASE_NET)} x2={X(BASE_NET)} y1={top - 4} y2={H - 44} style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.75} />
          <text x={X(BASE_NET) + 5} y={top + 4} fontSize={12} fontWeight={700} style={{ fill: 'var(--color-ink)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
            base 1,606
          </text>
        </svg>
        )}
      </div>
      <Legend
        items={[
          { swatch: boxSw(0), label: 'parameter 20 percent lower' },
          { swatch: boxSw(1), label: 'parameter 20 percent higher' },
          { swatch: <span className="block h-3 w-5 rounded-[2px] border-2" style={{ borderColor: 'var(--lib-c1)', background: 'repeating-linear-gradient(45deg, var(--lib-c1) 0 2px, transparent 2px 6px)' }} />, label: 'hatched: dead start (no adoption)' },
        ]}
      />
      <Hint>The largest swing, the reference price, is a cliff: below the launch price of 2280 nothing starts, so the result jumps to −6000 rather than moving smoothly.</Hint>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch12Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f12-1':
      return <F121Fig />
    case 'f12-2':
      return <F122Fig />
    case 'i12-1':
      return <I121Fig />
    case 'f12-3':
      return <F123Fig />
    case 'i12-2':
      return <I122Fig />
    case 'f12-4':
      return <F124Fig />
    case 'f12-5':
      return <F125Fig />
    default:
      return null
  }
}
