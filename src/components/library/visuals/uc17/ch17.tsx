import { useState } from 'react'
import { niceTicks, ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { ChartPlot, seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { Area, ChartMarker, ClipBox, Fig, InsetTable, Key, Lbl, Panel, PanelGrid, Reading, SBar, Seg, Trace, VRule, narrow, thin, ticks } from './shared'
import { fixed } from './math-ch02'
import { niceTicks0 } from './math-ch11'
import {
  F171,
  F172,
  F173_LEFT,
  F173_RIGHT,
  F174,
  F175,
  I171_DEFAULT,
  I172_DEFAULT,
  chordMid,
  fs,
  insurance,
  lottery,
  riskPremium,
  sig4,
  sqrtU,
  utility,
  type I171Input,
  type I172Input,
  type Pt,
  type UtilKind,
} from './math-ch17'

const fmtN = (v: number) => String(Number(v.toFixed(4)))
const tall = (w: number) => Math.round(Math.min(430, Math.max(280, w * 0.75)))
const sample = (f: (x: number) => number, lo: number, hi: number, n = 100): Pt[] => Array.from({ length: n + 1 }, (_, i) => lo + ((hi - lo) * i) / n).map((x) => [x, f(x)] as Pt).filter(([, y]) => Number.isFinite(y))
const usd = (v: number, d = 2) => {
  const s = fixed(v, d)
  return s.startsWith('−') ? `−$${s.slice(1)}` : `$${s}`
}
const k = (v: number) => (v === 0 ? '0' : `${v / 1000}k`)

/** Horizontal bracket drawn under the x axis between data x1 and x2 on pixel row `dy` below the axis, with a centred label. */
function XBracket({ c, x1, x2, dy, label, series = 'muted' }: { c: ChartCtx; x1: number; x2: number; dy: number; label: string; series?: ChartColour }) {
  const a = c.sx(x1)
  const b = c.sx(x2)
  const y = c.box.b + dy
  const col = seriesColour(series)
  return (
    <g>
      <path d={`M${a},${y - 4}V${y}H${b}V${y - 4}`} fill="none" style={{ stroke: col }} strokeWidth={1.5} />
      <text x={(a + b) / 2} y={y + 13} textAnchor="middle" fontSize={11} fontWeight={600} style={{ fill: col }}>
        {label}
      </text>
    </g>
  )
}

/* ───────────────────────── f17-1 ───────────────────────── */

function F171Fig() {
  const f = F171
  return (
    <Fig
      id="f17-1"
      number="17.1"
      title="With concave utility, the expected utility of the coin bet lies on a chord below the curve, so the bet lowers utility."
      note="The student starts at a with $100 and utility 10. The bet lands at 0 or at b with equal probability, so expected wealth and expected utility sit at c, the midpoint of the chord: wealth 112.5 but utility only 7.5. The sure wealth with utility 7.5 is $56.25, the certainty equivalent."
    >
      <ChartPlot
        x={[0, 240]}
        y={[0, 16]}
        xTicks={[0, 100, 225]}
        yTicks={[0, 7.5, 10, 15]}
        xLabel="Wealth, $"
        yLabel="Utility, U"
        padBottom={36}
        height={(w) => tall(w) + 36}
        label="Utility u(w) = √w for wealth from 0 to 240. The chord from (0, 0) to b = (225, 15) has equation U = w/15. Point a = (100, 10) is no bet. Point c = (112.5, 7.5), the midpoint of the chord, is the expected wealth and expected utility of the bet. Point d = (112.5, 10.61) on the curve above c is the utility of the expected wealth. Point e = (56.25, 7.5) on the curve is the certainty equivalent: the sure wealth 56.25 gives the same utility as the bet. The risk premium is 56.25, the gap between 112.5 and 56.25; the amount paid to avoid the bet is 43.75, the gap between 100 and 56.25."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <ClipBox c={c}>
                <Trace pts={sample(sqrtU, 0, 240, 120)} c={c} series="lib-c1" width={3} />
              </ClipBox>
              <Trace pts={[[0, 0], [225, 15]]} c={c} series="lib-c2" width={2.5} />
              <Seg c={c} a={[0, 7.5]} b={f.c} series="muted" width={1.25} dashed />
              <Seg c={c} a={[112.5, 0]} b={f.d} series="muted" width={1.25} dashed />
              <Seg c={c} a={[56.25, 0]} b={f.e} series="muted" width={1.25} dashed />
              <Seg c={c} a={[0, 10]} b={f.a} series="muted" width={1.25} dashed />
              <Seg c={c} a={[100, 0]} b={f.a} series="muted" width={1.25} dashed />
              <Seg c={c} a={[0, 15]} b={f.b} series="muted" width={1.25} dashed />
              <Seg c={c} a={[225, 0]} b={f.b} series="muted" width={1.25} dashed />
              <ChartMarker c={c} at={[0, 0]} series="lib-ink" size={4.5} />
              <ChartMarker c={c} at={f.a} series="lib-c4" size={5.5} />
              <ChartMarker c={c} at={f.b} series="lib-c1" size={5} />
              <ChartMarker c={c} at={f.c} shape="ring" series="lib-c2" size={5.5} />
              <ChartMarker c={c} at={f.d} series="lib-c1" size={5} />
              <ChartMarker c={c} at={f.e} series="lib-c3" size={5.5} />
              <Lbl c={c} at={f.a} dx={8} dy={-8} series="lib-c4" bold size={11}>
                a
              </Lbl>
              <Lbl c={c} at={f.b} dx={-8} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                b
              </Lbl>
              <Lbl c={c} at={f.c} dx={9} dy={14} series="lib-c2" bold size={11}>
                c
              </Lbl>
              <Lbl c={c} at={f.d} dx={-9} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                {short ? 'd' : 'd: u(E[w]) = 10.61'}
              </Lbl>
              <Lbl c={c} at={f.e} dx={-8} dy={-8} anchor="end" series="lib-c3" bold size={11}>
                {short ? 'e' : 'e: CE = 56.25'}
              </Lbl>
              <Lbl c={c} at={[0, 0]} dx={6} dy={-6} series="lib-ink" bold size={11}>
                O
              </Lbl>
              <Lbl c={c} at={[56.25, 0]} dx={0} dy={-6} anchor="end" series="muted" bold size={11}>
                56.25
              </Lbl>
              <Lbl c={c} at={[112.5, 0]} dx={4} dy={-6} series="muted" bold size={11}>
                112.5
              </Lbl>
              <XBracket c={c} x1={56.25} x2={112.5} dy={26} label={short ? 'RP' : 'risk premium 56.25'} series="lib-c3" />
              <XBracket c={c} x1={56.25} x2={100} dy={52} label={short ? '43.75' : 'pay 43.75 to avoid'} series="lib-c4" />
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'u(w) = √w' },
          { series: 'lib-c2', text: 'chord: possible (E[w], EU) pairs' },
          { series: 'lib-c3', text: 'e: certainty equivalent 56.25; bracket: risk premium 56.25 = 112.5 − 56.25' },
          { series: 'lib-c4', text: 'a: no bet ($100, utility 10); bracket: pay 43.75 = 100 − 56.25 to avoid the bet' },
        ]}
      />
      <Reading items={['b = (225, 15) is the winning outcome, O = (0, 0) the losing one, c = (112.5, 7.5) the chord midpoint, d = (112.5, 10.61) the utility of the expected wealth.']} />
    </Fig>
  )
}

/* ───────────────────────── f17-2 ───────────────────────── */

const F172_TITLES = ['Risk aversion: EU = 7.5 < 10', 'Risk neutrality: EU = 11.25 > 10 (bet is favourable)', 'Risk loving: EU = 25.31 > 10']
const F172_NOTES = ['u\u2033 < 0', 'u\u2033 = 0', 'u\u2033 > 0']
const F172_YT = [[0, 7.5, 10, 15], [0, 10, 11.25, 22.5], [0, 10, 25.31, 50.63]]

function F172Fig() {
  return (
    <Fig
      id="f17-2"
      number="17.2"
      title="The same coin bet seen through concave, linear and convex utility functions."
      note="All three utility functions give utility 10 at the starting wealth of $100. Only the curvature differs. The concave curve bends above its chord, so the bet lowers expected utility; the straight line coincides with its chord, so only expected value matters; the convex curve sags below its chord, so the bet raises expected utility a lot."
    >
      <PanelGrid cols={3}>
        {F172.map((p, i) => (
          <Panel key={p.name} title={F172_TITLES[i]} footer={F172_NOTES[i]}>
            <ChartPlot
              x={[0, 240]}
              y={[0, p.ymax]}
              xTicks={(w) => thin([0, 100, 225], w, 200)}
              yTicks={F172_YT[i]}
              yFormat={(v) => String(Number(v.toFixed(2)))}
              xLabel="Wealth, $"
              yLabel="Utility"
              height={(w) => Math.round(Math.min(360, Math.max(260, w * 0.9)))}
              label={`${p.name}: the bet gives wealth 0 or 225 with probability 1/2, starting at a = (100, 10). The chord runs from (0, 0) to b = (225, ${p.b}); its midpoint c = (112.5, ${p.c}) is the expected wealth and expected utility. ${i === 0 ? 'The curve lies above the chord, so expected utility 7.5 is below 10.' : i === 1 ? 'The curve is the chord, so c lies on the line and 11.25 exceeds 10.' : 'The curve lies below the chord, so expected utility 25.31 is above 10.'}`}
            >
              {(c: ChartCtx) => (
                <g>
                  <ClipBox c={c}>
                    <Trace pts={sample(p.u, 0, 240, 100)} c={c} series="lib-c1" width={3} />
                  </ClipBox>
                  <Trace pts={[[0, 0], [225, p.b]]} c={c} series="lib-c2" width={i === 1 ? 1.5 : 2.25} dashed={i === 1} />
                  <Seg c={c} a={[0, p.a]} b={[100, p.a]} series="muted" width={1.25} dashed />
                  <Seg c={c} a={[100, 0]} b={[100, p.a]} series="muted" width={1.25} dashed />
                  <Seg c={c} a={[0, p.c]} b={[112.5, p.c]} series="muted" width={1.25} dashed />
                  <Seg c={c} a={[112.5, 0]} b={[112.5, p.c]} series="muted" width={1.25} dashed />
                  <ChartMarker c={c} at={[100, p.a]} series="lib-c4" size={5.5} />
                  <ChartMarker c={c} at={[225, p.b]} series="lib-c1" size={4.5} />
                  <ChartMarker c={c} at={[112.5, p.c]} shape="ring" series="lib-c2" size={5.5} />
                  <Lbl c={c} at={[100, p.a]} dx={-8} dy={-8} anchor="end" series="lib-c4" bold size={11}>
                    a
                  </Lbl>
                  <Lbl c={c} at={[225, p.b]} dx={-8} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                    b
                  </Lbl>
                  <Lbl c={c} at={[112.5, p.c]} dx={9} dy={i === 0 ? 16 : -6} series="lib-c2" bold size={11}>
                    c
                  </Lbl>
                </g>
              )}
            </ChartPlot>
          </Panel>
        ))}
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Utility curves: u₁ = √w, u₂ = 0.1w, u₃ = w²/1000' },
          { series: 'lib-c2', text: 'Chord from (0, 0) to b; its midpoint c (hollow) is the bet\u2019s (E[w], EU)' },
          { series: 'lib-c4', text: 'a: no bet, wealth 100 and utility 10' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i17-1 ───────────────────────── */

function I171Fig() {
  const D = I171_DEFAULT
  const [p, setP] = useState<I171Input>({ ...D })
  const [clamped, setClamped] = useState(false)
  const set = (patch: Partial<I171Input>) => setP((q) => ({ ...q, ...patch }))
  const o = lottery(p)
  const { rho, w0, L, G } = p
  const setW0 = (v: number) => {
    setP((q) => ({ ...q, w0: v, L: Math.min(q.L, v) }))
    setClamped(L > v)
  }
  const xMax = Math.max(w0 + G, 240) * 1.05
  const uMax = xMax ** rho
  const yMax = Math.max(uMax * 1.05, 1e-9)
  const xT = niceTicks0(xMax, 6)
  const yT = niceTicks0(yMax, 5)
  const curve = sample((w) => (w <= 0 ? 0 : w ** rho), 0, xMax, 140)
  const rpDigits = Math.abs(o.RP) < 0.1 ? 4 : 2
  const pay = o.payToAvoid
  return (
    <Fig
      id="i17-1"
      number="17.3"
      kind="Interactive"
      title="Certainty equivalent and risk premium explorer: change the curvature of utility and the size of a two-outcome bet."
      note="The chord joins the two possible outcomes; the open circle is the lottery's expected wealth and expected utility. Moving left along the horizontal dashed line to the curve gives the certainty equivalent; the length of the dashed line is the risk premium. Curvature (rho) and the size of the bet relative to wealth determine that length."
    >
      <ControlGrid>
        <StrictSliderField name="rho" label="Curvature rho (u = w^rho)" value={rho} min={0.1} max={2} step={0.05} onChange={(v) => set({ rho: v })} format={fmtN} />
        <StrictSliderField name="Starting wealth" label="Starting wealth w0" value={w0} min={1} max={1000} step={1} unit="$" onChange={setW0} format={fmtN} />
        <StrictSliderField name="Loss" label="Loss L" value={L} min={0} max={w0} step={0.25} unit="$" message="Loss limited to starting wealth (wealth cannot be negative)" onChange={(v) => { set({ L: v }); setClamped(false) }} format={fmtN} />
        <StrictSliderField name="Gain" label="Gain G" value={G} min={0} max={1000} step={0.25} unit="$" onChange={(v) => set({ G: v })} format={fmtN} />
        <StrictSliderField name="Probability of the gain" label="Probability of the gain p" value={p.p} min={0} max={1} step={0.01} onChange={(v) => set({ p: v })} format={(v) => fixed(v, 2)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setP({ ...D })
            setClamped(false)
          }}
        />
      </div>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink">
        <p>
          <span className="label-mono mr-2 text-ink-muted">Attitude</span>
          {o.attitude}
        </p>
        {clamped ? <p>Loss limited to starting wealth (wealth cannot be negative)</p> : null}
        {o.degenerate ? <p>No risk: CE = EV, risk premium 0</p> : null}
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[0, xMax]}
          y={[0, yMax]}
          xTicks={(w) => thin(xT, w, 340)}
          yTicks={yT}
          yFormat={(v) => (v >= 1000 ? `${fixed(v / 1000, 1)}k` : String(Number(v.toPrecision(3))))}
          xLabel="Wealth, $"
          yLabel="Utility (units arbitrary)"
          height={tall}
          label={`Utility u(w) = w^${fmtN(rho)}. Starting wealth ${fixed(w0, 2)} with utility ${sig4(o.u0)}. The bet loses ${fixed(L, 2)} or gains ${fixed(G, 2)}, the gain with probability ${fixed(p.p, 2)}: final wealth ${fixed(o.wL, 2)} or ${fixed(o.wG, 2)}. Expected wealth ${fixed(o.EV, 2)} and expected utility ${sig4(o.EU)} are at the open circle on the chord; the certainty equivalent ${fixed(o.CE, rpDigits)} is on the curve at the same utility; the risk premium is ${fixed(o.RP, rpDigits)}.`}
        >
          {(c: ChartCtx) => {
            const wide = c.sx(o.EV) - c.sx(o.CE) > 90
            return (
              <g>
                <ClipBox c={c}>
                  <Trace pts={curve} c={c} series="lib-c1" width={3} />
                </ClipBox>
                {!o.degenerate ? <Trace pts={[[o.wL, o.wL <= 0 ? 0 : o.wL ** rho], [o.wG, o.wG ** rho]]} c={c} series="lib-c2" width={2.25} /> : null}
                <Seg c={c} a={[0, o.EU]} b={[o.EV, o.EU]} series="lib-c3" width={1.5} dashed />
                <Seg c={c} a={[o.CE, 0]} b={[o.CE, o.EU]} series="muted" width={1} dashed />
                <ChartMarker c={c} at={[w0, o.u0]} series="lib-c4" size={5.5} />
                <ChartMarker c={c} at={[o.EV, o.EU]} shape="ring" series="lib-c3" size={5.5} />
                <ChartMarker c={c} at={[o.CE, o.EU]} series="lib-c3" size={5.5} />
                <Lbl c={c} at={[w0, o.u0]} dx={0} dy={-10} anchor="middle" series="lib-c4" bold size={11}>
                  w0
                </Lbl>
                {wide && !o.degenerate ? (
                  <Lbl c={c} at={[(o.EV + o.CE) / 2, o.EU]} dy={-8} anchor="middle" series="lib-c3" bold size={11}>
                    risk premium
                  </Lbl>
                ) : null}
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Utility curve u(w) = w^ρ' },
          { series: 'lib-c2', text: 'Chord between the two outcomes (hidden when there is no risk)' },
          { series: 'lib-c3', text: 'Open circle: (EV, EU) on the chord; filled: (CE, EU) on the curve; dashed line between them: the risk premium' },
          { series: 'lib-c4', text: 'Starting point (w0, u(w0))' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Expected wealth EV" value={usd(o.EV)} />
        <Stat label="Expected utility EU" value={sig4(o.EU)} />
        <Stat label="Certainty equivalent CE" value={usd(o.CE, rpDigits)} />
        <Stat label="Risk premium RP = EV − CE" value={usd(o.RP, rpDigits)} emphasis />
        <Stat label="Pay to avoid the bet" value={pay >= 0 ? usd(pay, rpDigits) : `would pay to take the bet: ${usd(-pay, rpDigits)}`} />
        <Stat label="Expected gain EV − w0" value={`${o.gain < 0 ? '−' : ''}$${fixed(Math.abs(o.gain), 2)}`} />
        <Stat label="Decision" value={o.decision} emphasis />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f17-3 ───────────────────────── */

function F173Fig() {
  const left = sample((L) => riskPremium(40000, L), 0, 39000, 120)
  const right = sample((w) => riskPremium(w, 30000), 31000, 200000, 160)
  return (
    <Fig
      id="f17-3"
      number="17.4"
      title="The risk premium for full insurance rises steeply with the size of the loss and falls with income."
      note="Each curve shows how much a person with square-root utility would pay, above the actuarially fair premium, for full insurance against a 1% chance of loss. Left: income $40,000, loss varies. Right: loss $30,000, income varies. The lecture's driver is the point (30,000, 99) on the left and (40,000, 99) on the right."
    >
      <PanelGrid>
        <Panel title="Income $40,000; loss varies">
          <ChartPlot
            x={[0, 40000]}
            y={[0, 300]}
            xTicks={(w) => thin(ticks(0, 40000, 10000), w, 340)}
            yTicks={ticks(0, 300, 50)}
            xFormat={k}
            xLabel="Loss L, $"
            yLabel="Risk premium, $"
            height={tall}
            label="Risk premium for full insurance with square-root utility, income $40,000 and a 1% chance of loss, as the loss L grows from 0 to 39,000. Values: 7.11 at L = 10,000; 33.97 at 20,000; 99.00 at 30,000; 165.49 at 35,000; 280.67 at 39,000."
          >
            {(c: ChartCtx) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={left} c={c} series="lib-c1" width={3} />
                </ClipBox>
                {[[10000, 7.11, -10, -8], [20000, 33.97, -10, -8], [30000, 99.0, -10, -8]].map(([x, y, dx, dy]) => (
                  <g key={x}>
                    <ChartMarker c={c} at={[x, y]} series="lib-c4" size={5} />
                    <Lbl c={c} at={[x, y]} dx={dx} dy={dy} anchor="end" series="lib-c4" bold size={11}>
                      {fixed(y, 2)}
                    </Lbl>
                  </g>
                ))}
              </g>
            )}
          </ChartPlot>
          <Reading items={['The fair premium 0.01 L is not included; RP is the extra above it.']} />
        </Panel>
        <Panel title="Loss $30,000; income varies">
          <ChartPlot
            x={[0, 200000]}
            y={[0, 220]}
            xTicks={(w) => thin(ticks(0, 200000, 50000), w, 340)}
            yTicks={ticks(0, 200, 50)}
            xFormat={k}
            xLabel="Income w, $"
            yLabel="Risk premium, $"
            height={tall}
            label="Risk premium for full insurance with square-root utility, loss $30,000 and a 1% chance of loss, as income w grows from 31,000 to 200,000. Values: 206.56 at w = 31,000; 99.00 at 40,000; 50.96 at 60,000; 30.00 at 90,000; 15.40 at 160,000; 12.06 at 200,000."
          >
            {(c: ChartCtx) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={right} c={c} series="lib-c1" width={3} />
                </ClipBox>
                {[[40000, 99.0, 10, -4], [90000, 30.0, 6, -8], [160000, 15.4, 0, -10]].map(([x, y, dx, dy]) => (
                  <g key={x}>
                    <ChartMarker c={c} at={[x, y]} series="lib-c4" size={5} />
                    <Lbl c={c} at={[x, y]} dx={dx} dy={dy} anchor={x === 160000 ? 'middle' : 'start'} series="lib-c4" bold size={11}>
                      {fixed(y, 2)}
                    </Lbl>
                  </g>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Risk premium RP(w, L) = (w − 0.01 L) − (0.01 √(w − L) + 0.99 √w)²' },
          { series: 'lib-c4', text: 'Points from the text table: left (10,000; 7.11), (20,000; 33.97), (30,000; 99.00); right (40,000; 99.00), (90,000; 30.00), (160,000; 15.40)' },
        ]}
      />
      <InsetTable
        caption="Spot values of the risk premium"
        head={['Loss L (income 40,000)', 'RP', 'Income w (loss 30,000)', 'RP']}
        rows={F173_LEFT.slice(1, 7).map(([L, v], i) => [L.toLocaleString('en-US'), fixed(v, 2), F173_RIGHT[i][0].toLocaleString('en-US'), fixed(F173_RIGHT[i][1], 2)])}
      />
    </Fig>
  )
}

/* ───────────────────────── i17-2 ───────────────────────── */

function I172Fig() {
  const D = I172_DEFAULT
  const [p, setP] = useState<I172Input>({ ...D })
  const set = (patch: Partial<I172Input>) => setP((q) => ({ ...q, ...patch }))
  const setW = (v: number) => setP((q) => ({ ...q, w: v, L: Math.min(q.L, v), x: Math.min(q.x, v) }))
  const o = insurance(p)
  const { w, L, x, kind } = p
  const logUnit = kind === 'log'
  const eu = (v: number) => (Number.isFinite(v) ? (logUnit ? Number(v.toPrecision(6)).toString() : fixed(v, 3)) : '—')
  const hasMax = Number.isFinite(o.xmax)
  const xHi = Math.max(10, Math.min(w, hasMax ? 2 * o.xmax + 100 : 2 * o.F + 100))
  const eu1 = (v: number) => utility(kind, w - v)
  const curve = sample(eu1, 0, xHi * (kind === 'log' && xHi >= w ? 0.9999 : 1), 120)
  const ys = [...curve.map(([, y]) => y), ...(Number.isFinite(o.EU0) ? [o.EU0] : [])]
  const lo = Math.min(...ys)
  const hi = Math.max(...ys)
  const pad = Math.max((hi - lo) * 0.08, 1e-6)
  const yT = niceTicks(lo - pad, hi + pad, 5)
  const yLo = Math.min(lo - pad, yT[0] ?? lo)
  const yHi = Math.max(hi + pad, yT[yT.length - 1] ?? hi)
  const xT = niceTicks0(xHi, 6)
  const money = (v: number) => (Number.isFinite(v) ? usd(v) : '—')
  const rows = [
    ['Accident', usd(w - L, 0), x >= w ? '—' : usd(w - x, 0)],
    ['No accident', usd(w, 0), x >= w ? '—' : usd(w - x, 0)],
  ]
  return (
    <Fig
      id="i17-2"
      number="17.5"
      kind="Interactive"
      title="Insurance calculator: when does a risk-averse person buy full insurance?"
      note="The curve shows expected utility with full insurance as the premium rises; the horizontal line is expected utility without insurance. They cross at the maximum premium. The gap between the fair premium and the maximum is the risk premium."
    >
      <ControlGrid>
        <StrictSliderField name="Income w" label="Income w" value={w} min={1000} max={500000} step={500} unit="$" onChange={setW} format={fmtN} />
        <StrictSliderField name="Loss L" label="Loss L" value={L} min={0} max={w} step={100} unit="$" onChange={(v) => set({ L: v })} format={fmtN} />
        <StrictSliderField name="Accident probability p" label="Accident probability p" value={p.p} min={0} max={0.5} step={0.001} onChange={(v) => set({ p: v })} format={(v) => fixed(v, 3)} />
        <StrictSliderField name="Premium x" label="Premium x" value={x} min={0} max={w} step={1} unit="$" onChange={(v) => set({ x: v })} format={fmtN} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <span className="text-sm text-ink">Utility</span>
        <Toggle label="Utility" value={kind} onChange={(v) => set({ kind: v as UtilKind })} options={[{ value: 'sqrt', label: 'sqrt' }, { value: 'log', label: 'log' }, { value: 'linear', label: 'linear' }]} />
        <ResetButton onClick={() => setP({ ...D })} />
      </div>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink">
        {o.logWipeout ? <p>Log utility: a loss of all income is infinitely bad; the person would pay any premium below income</p> : null}
        {o.noRisk ? <p>No risk: fair premium 0, no reason to insure</p> : null}
        {o.premiumTooHigh ? <p>Premium exceeds income</p> : null}
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[0, xHi]}
          y={[yLo, yHi]}
          xTicks={(wd) => thin(xT, wd, 340)}
          yTicks={yT}
          yFormat={(v) => String(Number(v.toPrecision(5)))}
          xLabel="Premium x ($)"
          yLabel="Expected utility"
          height={tall}
          label={`Expected utility with full insurance as the premium rises from 0 to ${fixed(xHi, 0)}, and the expected utility without insurance${Number.isFinite(o.EU0) ? ` (${eu(o.EU0)})` : ' (undefined for log utility when the loss is all income)'}. ${hasMax ? `They cross at the maximum premium ${fixed(o.xmax, 2)}; the fair premium is ${fixed(o.F, 2)}.` : 'There is no crossing: any premium below income is acceptable.'}`}
        >
          {(c: ChartCtx) => {
            const short = narrow(c, 440)
            return (
              <g>
                <ClipBox c={c}>
                  <Trace pts={curve} c={c} series="lib-c1" width={3} />
                  {Number.isFinite(o.EU0) ? <Seg c={c} a={[0, o.EU0]} b={[xHi, o.EU0]} series="lib-c2" width={2.5} /> : null}
                </ClipBox>
                {!o.noRisk ? <VRule c={c} x={o.F} series="lib-c3" width={1.5} /> : null}
                {hasMax && !o.noRisk && o.xmax <= xHi ? <VRule c={c} x={o.xmax} series="lib-c4" width={1.5} /> : null}
                {x <= xHi && Number.isFinite(o.EU1) ? <ChartMarker c={c} at={[x, o.EU1]} series="lib-c1" size={5.5} /> : null}
                {!o.noRisk ? (
                  <Lbl c={c} at={[o.F, yHi]} dx={-4} dy={14} anchor="end" series="lib-c3" bold size={11}>
                    {short ? 'F' : 'fair'}
                  </Lbl>
                ) : null}
                {hasMax && !o.noRisk && o.xmax <= xHi ? (
                  <Lbl c={c} at={[o.xmax, yHi]} dx={4} dy={14} series="lib-c4" bold size={11}>
                    {short ? 'max' : 'maximum'}
                  </Lbl>
                ) : null}
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'EU with full insurance, u(w − x); the dot marks the premium x you chose' },
          { series: 'lib-c2', text: 'EU without insurance (horizontal line)' },
          { series: 'lib-c3', text: 'Fair premium F = pL' },
          { series: 'lib-c4', text: 'Maximum premium x_max where the two cross' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="EU without insurance EU0" value={eu(o.EU0)} />
        <Stat label="EU with insurance EU1" value={eu(o.EU1)} />
        <Stat label="Certainty equivalent CE" value={money(o.CE)} />
        <Stat label="Maximum premium x_max" value={o.logWipeout ? 'any x < w' : money(o.xmax)} emphasis />
        <Stat label="Fair premium F = pL" value={money(o.F)} />
        <Stat label="Risk premium RP = x_max − F" value={money(o.RP)} />
        <Stat label="Risk premium as % of fair premium" value={Number.isFinite(o.rpPct) ? `${fixed(o.rpPct, 1)}%` : 'n/a'} />
        <Stat label="Decision" value={o.decision === 'none' ? '—' : o.decision} emphasis />
      </StatGrid>
      <InsetTable caption="Final income in each state" head={['State', 'Uninsured', 'Insured']} rows={rows} />
    </Fig>
  )
}

/* ───────────────────────── f17-4 ───────────────────────── */

const Y_TICKS: Record<number, number[]> = { 1: ticks(0, 1, 0.25), 10: ticks(0, 1, 0.25), 100: ticks(0, 0.4, 0.1), 1000: ticks(0, 0.14, 0.02) }
const X_TICKS: Record<number, number[]> = { 1: ticks(0, 30000, 10000), 10: ticks(0, 6000, 2000), 100: ticks(0, 1500, 500), 1000: ticks(0, 700, 100) }

function F174Fig() {
  return (
    <Fig
      id="f17-4"
      number="17.6"
      title="Pooling independent policies: the average payout per policy concentrates around its mean as the pool grows."
      note="Each panel shows the possible values of the average payout per policy in a pool of n independent policies, each a 1% chance of a $30,000 claim. The mean is always $300; the spread shrinks as n grows (note the changing horizontal scales)."
    >
      <PanelGrid>
        {F174.map((pn) => {
          const step = 30000 / pn.n
          const bw = Math.min(0.8 * step, 0.06 * pn.xMax)
          return (
            <Panel key={pn.n} title={pn.title}>
              <ChartPlot
                x={[-bw, pn.xMax + bw]}
                y={[0, pn.yMax]}
                xTicks={(w) => thin(X_TICKS[pn.n], w, 300)}
                yTicks={Y_TICKS[pn.n]}
                yFormat={(v) => String(Number(v.toFixed(2)))}
                xLabel="Average payout per policy, $"
                yLabel="Probability"
                height={(w) => Math.round(Math.min(300, Math.max(230, w * 0.7)))}
                label={`Probability of each value of the average payout per policy in a pool of ${pn.n} independent policies, each paying $30,000 with probability 0.01. Standard deviation of the average $${fixed(pn.sd, 2)}; mean $300. ${pn.bars.map(([x, y]) => `$${fixed(x, 0)}: ${fixed(y, 4)}`).join('; ')}.`}
              >
                {(c: ChartCtx) => (
                  <g>
                    {pn.bars.map(([x, y]) => (
                      <SBar key={x} c={c} x={x} w={bw} to={y} series="lib-c1" title={`$${fixed(x, 0)}: probability ${fixed(y, 4)}`} />
                    ))}
                    <VRule c={c} x={300} series="lib-c2" width={1.75} />
                  </g>
                )}
              </ChartPlot>
            </Panel>
          )
        })}
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Probability of each possible average payout' },
          { series: 'lib-c2', text: 'Mean $300 (the same in every panel)' },
        ]}
      />
      <InsetTable caption="Spread of the average payout" head={['Pool size n', 'Standard deviation of the average']} rows={F174.map((pn) => [pn.n, usd(pn.sd)])} />
    </Fig>
  )
}

/* ───────────────────────── f17-5 ───────────────────────── */

const star = (s: string) => (
  <>
    {s}
    <tspan dy={-5}>*</tspan>
  </>
)

function F175Fig() {
  const lowMid = chordMid(F175.low.lo, F175.low.hi)
  const highMid = chordMid(F175.high.lo, F175.high.hi)
  return (
    <Fig
      id="f17-5"
      number="17.7"
      evidence="SYNTHESIS"
      title="A Friedman–Savage utility function: concave at low wealth, convex at high wealth."
      note="Wealth in thousands of dollars. On the left, the chord of a fair gamble lies below the curve, so b (gamble) is below b* (no gamble) and the person refuses; on the right, the chord lies above the curve, so d (gamble) is above d* and the person accepts. The function is author-built to reproduce the shape of the lecture's Figure 20-4."
    >
      <ChartPlot
        x={[0, 40]}
        y={[0, 30]}
        xTicks={(w) => thin(ticks(0, 40, 5), w, 340)}
        yTicks={ticks(0, 30, 5)}
        xLabel="Wealth w ($ thousand)"
        yLabel="Utility"
        height={tall}
        label="Friedman–Savage utility u(w) = w − 0.06w² + (0.004/3)w³ for wealth 0 to 40 thousand dollars: concave and risk averse left of the inflection point w = 15 (u = 6), convex and risk loving to the right. Low gamble from 6 to 2 or 10: the chord midpoint b = (6, 3.552) is below the curve point b* = (6, 4.128), so the person refuses. High gamble from 22 to 18 or 26: the chord midpoint d = (22, 7.605) is above the curve point d* = (22, 7.157), so the person accepts."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 520)
          return (
            <g>
              <Area pts={[[0, 0], [15, 0], [15, 30], [0, 30]]} c={c} series="lib-c3" opacity={0.1} />
              <Area pts={[[15, 0], [40, 0], [40, 30], [15, 30]]} c={c} series="lib-c4" opacity={0.1} />
              <ClipBox c={c}>
                <Trace pts={sample(fs, 0, 40, 160)} c={c} series="lib-c1" width={3} />
              </ClipBox>
              <VRule c={c} x={15} series="muted" width={1.25} />
              <Trace pts={[[F175.low.lo, fs(F175.low.lo)], [F175.low.hi, fs(F175.low.hi)]]} c={c} series="lib-c2" width={2.5} />
              <Trace pts={[[F175.high.lo, fs(F175.high.lo)], [F175.high.hi, fs(F175.high.hi)]]} c={c} series="lib-c2" width={2.5} />
              {[F175.low.lo, F175.low.hi, F175.high.lo, F175.high.hi].map((w) => (
                <ChartMarker key={w} c={c} at={[w, fs(w)]} series="lib-c1" size={4} />
              ))}
              <ChartMarker c={c} at={lowMid} shape="ring" series="lib-c2" size={5} />
              <ChartMarker c={c} at={[6, fs(6)]} series="lib-c1" size={5} />
              <ChartMarker c={c} at={highMid} shape="ring" series="lib-c2" size={5} />
              <ChartMarker c={c} at={[22, fs(22)]} series="lib-c1" size={5} />
              <Lbl c={c} at={lowMid} dx={9} dy={14} series="lib-c2" bold size={11}>
                b
              </Lbl>
              <Lbl c={c} at={[6, fs(6)]} dx={-8} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                {star('b')}
              </Lbl>
              <Lbl c={c} at={highMid} dx={-9} dy={-8} anchor="end" series="lib-c2" bold size={11}>
                d
              </Lbl>
              <Lbl c={c} at={[22, fs(22)]} dx={9} dy={14} series="lib-c1" bold size={11}>
                {star('d')}
              </Lbl>
              <Lbl c={c} at={[0, 30]} dx={6} dy={14} series="lib-c3" bold size={11}>
                {short ? 'concave' : 'concave: risk averse'}
              </Lbl>
              <Lbl c={c} at={[40, 30]} dx={-6} dy={14} anchor="end" series="lib-c4" bold size={11}>
                {short ? 'convex' : 'convex: risk loving'}
              </Lbl>
              <Lbl c={c} at={[15, 0]} dx={5} dy={-8} series="muted" bold size={11}>
                w = 15
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'u(w) = w − 0.06 w² + (0.004/3) w³; filled points: b* and d* (utility of the sure wealth 6 and 22)' },
          { series: 'lib-c2', text: 'Chords of the two fair gambles (6 → 2 or 10; 22 → 18 or 26); hollow points b and d: expected utility of the gamble' },
          { series: 'lib-c3', text: 'Left of w = 15: concave, risk averse' },
          { series: 'lib-c4', text: 'Right of w = 15: convex, risk loving' },
        ]}
      />
      <InsetTable
        caption="Gamble against sure wealth"
        head={['Wealth', 'Gamble (chord midpoint)', 'No gamble', 'Choice']}
        rows={[
          ['6', fixed(lowMid[1], 3), fixed(fs(6), 3), 'refuse'],
          ['22', fixed(highMid[1], 3), fixed(fs(22), 3), 'accept'],
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch17Visual({ id }: { id: string }) {
  switch (id) {
    case 'f17-1':
      return <F171Fig />
    case 'f17-2':
      return <F172Fig />
    case 'i17-1':
      return <I171Fig />
    case 'f17-3':
      return <F173Fig />
    case 'i17-2':
      return <I172Fig />
    case 'f17-4':
      return <F174Fig />
    case 'f17-5':
      return <F175Fig />
    default:
      return null
  }
}
