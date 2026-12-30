import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { Area, CheckField, ClipG, Curve, Fig, HaloText, Hint, Panel, PanelGrid, Pt, STROKE, Seg, Status, VLine, boxSw, f, sample, tidy, type ChartCtx } from './shared'
import { DBox, DText, DiagramFrame, Pipe, VPipe, Valve } from './diagram'
import { Cloud } from './cld'
import {
  I71_DEFAULT,
  W72,
  i71,
  netPolys,
  padRange,
  pulseStock,
  sg,
  signedAreas,
  stepStock,
  stockAt,
  swingInflow,
  swingStock,
  trapezoid,
  type I71State,
  type Net3,
} from './math-ch07'

const hh = (w: number) => Math.round(Math.min(230, Math.max(170, w * 0.36)))
const hs = (w: number) => Math.round(Math.min(190, Math.max(150, w * 0.3)))
const ticks5 = (w: number) => (w < 360 ? [0, 10, 20] : [0, 5, 10, 15, 20])

/** Double-headed horizontal arrow between two x values at data height y. */
function SpanArrow({ c, x0, x1, y, series = 'lib-ink' }: { c: ChartCtx; x0: number; x1: number; y: number; series?: 'lib-ink' | 'lib-c4' }) {
  const a = c.sx(x0)
  const b = c.sx(x1)
  const yy = c.sy(y)
  const col = series === 'lib-ink' ? 'var(--color-ink)' : 'var(--lib-c4)'
  return (
    <g style={{ stroke: col, fill: col }}>
      <line x1={a + 5} x2={b - 5} y1={yy} y2={yy} strokeWidth={1.6} />
      <polygon points={`${a},${yy} ${a + 8},${yy - 4} ${a + 8},${yy + 4}`} strokeWidth={0} />
      <polygon points={`${b},${yy} ${b - 8},${yy - 4} ${b - 8},${yy + 4}`} strokeWidth={0} />
    </g>
  )
}

/* ───────────────────────── f7-1 ───────────────────────── */

interface Scenario {
  key: string
  title: string
  inF: number
  outF: number
  net: string
  stock: (t: number) => number
  dot?: [number, number]
  words: string
}

const SCEN: Scenario[] = [
  { key: 'A', title: 'A. Inflow equals outflow', inF: 50, outF: 50, net: 'net flow = 0', stock: () => 500, words: 'Inflow and outflow are both 50 cases per week; the stock stays at 500 cases.' },
  { key: 'B', title: 'B. Inflow above outflow', inF: 60, outF: 40, net: 'net flow = +20', stock: (t) => 500 + 20 * t, words: 'Inflow 60 and outflow 40 cases per week; the stock rises from 500 at week 0 to 700 at week 10.' },
  { key: 'C', title: 'C. Outflow above inflow (the chapter warehouse)', inF: 40, outF: 55, net: 'net flow = −15', stock: (t) => 500 - 15 * t, dot: [8, 380], words: 'Inflow 40 and outflow 55 cases per week; the stock falls from 500 at week 0 to 350 at week 10, and is 380 at week 8.' },
]

function ScenarioPanel({ s }: { s: Scenario }) {
  return (
    <div className="min-w-0">
      <p className="label-mono mb-2 text-ink">{s.title}</p>
      <PanelGrid cols={2}>
        <Panel title="Flows (cases per week)">
          <ChartPlot x={[0, 10]} y={[0, 80]} xTicks={[0, 2, 4, 6, 8, 10]} yTicks={[0, 20, 40, 60, 80]} yLabel="cases / week" height={hs} label={`Scenario ${s.key}: inflow ${s.inF} and outflow ${s.outF} cases per week, constant from week 0 to 10.`}>
            {(c) => (
              <g>
                <Curve c={c} pts={[[0, s.inF], [10, s.inF]]} series="lib-c1" width={2.6} />
                <Curve c={c} pts={[[0, s.outF], [10, s.outF]]} series="lib-c2" dash="6 4" width={2.6} />
                <HaloText x={c.box.r - 4} y={c.sy(Math.max(s.inF, s.outF)) - 7} anchor="end" series="lib-c1">
                  in {s.inF}
                </HaloText>
                <HaloText x={c.box.r - 4} y={c.sy(Math.min(s.inF, s.outF)) + (s.inF === s.outF ? 17 : 16)} anchor="end" series="lib-c2">
                  out {s.outF}
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Stock (cases)">
          <ChartPlot x={[0, 10]} y={[300, 700]} xTicks={[0, 2, 4, 6, 8, 10]} yTicks={[300, 400, 500, 600, 700]} xLabel="Weeks" yLabel="cases" height={(w) => hs(w) + 22} label={`Scenario ${s.key}: stock ${s.stock(0)} cases at week 0 and ${s.stock(10)} at week 10${s.dot ? '; 380 at week 8' : ''}.`}>
            {(c) => (
              <g>
                <Curve c={c} pts={[[0, s.stock(0)], [10, s.stock(10)]]} series="lib-c3" width={2.6} />
                {s.dot ? <Pt c={c} x={s.dot[0]} y={s.dot[1]} series="lib-c3" r={5} /> : null}
                {s.dot ? (
                  <HaloText x={c.sx(s.dot[0]) - 8} y={c.sy(s.dot[1]) + 18} anchor="end" series="lib-c3">
                    380 at week 8
                  </HaloText>
                ) : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <p className="mt-1 text-sm font-semibold text-ink">{s.net}</p>
    </div>
  )
}

function F71Fig() {
  return (
    <Fig id="f7-1" number="7.1" title="A stock-and-flow diagram of the warehouse and the three things its net flow can do." evidence={['SYNTHESIS']} note="Flows are in cases per week and the stock in cases. When the inflow line lies above the outflow line the stock rises, when it lies below the stock falls, and when they coincide it stays constant.">
      <DiagramFrame
        w={600}
        h={150}
        minWidth={460}
        maxWidth={640}
        narrow={{
          w: 288,
          h: 330,
          maxWidth: 360,
          children: (
            <g>
              <Cloud x={90} y={34} scale={1.3} />
              <VPipe x={90} y1={58} y2={130} />
              <Valve x={90} y={94} />
              <DText x={112} y={94} lines={['Receipts', '(cases/week)']} anchor="start" bold size={13} />
              <DBox x={10} y={130} w={160} h={68} lines={['Cases in', 'warehouse']} role="muted" bold size={14} />
              <VPipe x={90} y1={198} y2={270} />
              <Valve x={90} y={234} />
              <DText x={112} y={234} lines={['Shipments', '(cases/week)']} anchor="start" bold size={13} />
              <Cloud x={90} y={296} scale={1.3} />
            </g>
          ),
        }}
        label="Stock-and-flow diagram: a cloud on the left, a pipe with a valve labelled Receipts (cases per week) into a rectangle labelled Cases in warehouse, and a pipe with a valve labelled Shipments (cases per week) from the rectangle to a cloud on the right.">
        <Cloud x={42} y={84} scale={1.6} />
        <Pipe x1={72} x2={200} y={84} />
        <Valve x={136} y={84} />
        <DText x={136} y={48} lines={['Receipts', '(cases/week)']} bold size={13} />
        <DBox x={200} y={50} w={200} h={68} lines={['Cases in', 'warehouse']} role="muted" bold size={14} />
        <Pipe x1={400} x2={530} y={84} />
        <Valve x={465} y={84} />
        <DText x={465} y={48} lines={['Shipments', '(cases/week)']} bold size={13} />
        <Cloud x={558} y={84} scale={1.6} />
      </DiagramFrame>
      <div className="mt-5 space-y-6">
        {SCEN.map((s) => (
          <ScenarioPanel key={s.key} s={s} />
        ))}
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Inflow (receipts)' },
          { swatch: lineSwatch(STROKE[1], '6 4'), label: 'Outflow (shipments)' },
          { swatch: lineSwatch(STROKE[2]), label: 'Stock (cases)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── shared three-panel integrator ───────────────────────── */

function NetShading({ c, net }: { c: ChartCtx; net: Net3 }) {
  return (
    <g>
      {netPolys(net).map((p, i) => (
        <Area key={i} c={c} pts={p.pts} series="lib-c3" opacity={p.sign > 0 ? 0.16 : 0.42} />
      ))}
    </g>
  )
}

const flowPts = (a: Net3): [number, number][] => [[0, a[0]], [10, a[1]], [20, a[2]]]

/* ───────────────────────── f7-2 ───────────────────────── */

const NET72: Net3 = [-30, 30, -10]

function F72Fig() {
  const { inflow, outflow, X0 } = W72
  const net = NET72
  const stock = useMemo(() => sample((t) => stockAt(NET72, X0, t), 0, 20, 200), [X0])
  const areas = signedAreas(net)
  const trap = trapezoid(net, X0, 5)
  const verticals = [5, 10, 17.5]
  const V = ({ c }: { c: ChartCtx }) => (
    <g>
      {verticals.map((x) => (
        <VLine key={x} c={c} x={x} series="muted" dash="2 3" />
      ))}
    </g>
  )
  return (
    <Fig id="f7-2" number="7.2" title="Integrating two ramps: from flows, to net flow, to the stock." note="The inflow is positive throughout, yet the stock falls on the first and the last stretch. Dotted lines mark where the curves cross (top), where the net flow is zero or peaks (middle) and where the stock turns or bends (bottom).">
      <div className="space-y-4">
        <Panel title="Inflow and outflow (units per time)">
          <ChartPlot x={[0, 20]} y={[0, 100]} xTicks={[0, 5, 10, 15, 20]} yTicks={[0, 25, 50, 75, 100]} yLabel="units / time" height={hh} label="Inflow rises linearly from 20 at time 0 to 80 at time 10 and falls to 20 at time 20; outflow is 50 until time 10 and falls to 30 at time 20. The curves cross at time 5 and time 17.5.">
            {(c) => (
              <g>
                <V c={c} />
                <Curve c={c} pts={flowPts(inflow)} series="lib-c1" />
                <Curve c={c} pts={flowPts(outflow)} series="lib-c2" dash="7 5" />
                <HaloText x={c.sx(10) + 8} y={c.sy(80) + 4} series="lib-c1">
                  inflow
                </HaloText>
                <HaloText x={c.sx(10) + 8} y={c.sy(50) + 17} series="lib-c2">
                  outflow
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Net flow = inflow − outflow (units per time)">
          <ChartPlot x={[0, 20]} y={[-40, 40]} xTicks={[0, 5, 10, 15, 20]} yTicks={[-40, -20, 0, 20, 40]} yLabel="units / time" height={hh} label="Net flow rises linearly from −30 at time 0 to +30 at time 10 and falls to −10 at time 20. Signed areas: −75 on 0 to 5, +75 on 5 to 10, +112.5 on 10 to 17.5, −12.5 on 17.5 to 20.">
            {(c) => (
              <g>
                <NetShading c={c} net={net} />
                <V c={c} />
                <Seg c={c} a={[0, 0]} b={[20, 0]} series="muted" width={1.25} />
                <Curve c={c} pts={flowPts([-30, 30, -10])} series="lib-c3" />
                {areas.map((a) => (
                  <HaloText key={a.t0} x={c.sx((a.t0 + a.t1) / 2)} y={a.area > 0 ? c.sy(0) - 7 : c.sy(0) + 16} anchor="middle" size={12}>
                    {a.area > 0 ? `+${f(a.area, a.area % 1 ? 1 : 0)}` : f(a.area, a.area % 1 ? 1 : 0)}
                  </HaloText>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Stock X(t) (units)">
          <ChartPlot x={[0, 20]} y={[-100, 250]} xTicks={[0, 5, 10, 15, 20]} yTicks={[-100, -50, 0, 50, 100, 150, 200, 250]} xLabel="Time" yLabel="units" height={(w) => hh(w) + 60} label="Stock starts at 100, falls with slope −30 to a minimum of 25 at time 5, passes 100 at time 10 (inflection, slope +30), rises to a maximum of 212.5 at time 17.5 and ends at 200 at time 20 with slope −10. Trapezoid values at times 0, 5, 10, 15, 20: 100, 25, 100, 200, 200.">
            {(c) => (
              <g>
                <V c={c} />
                <Seg c={c} a={[0, 0]} b={[20, 0]} series="muted" width={1.25} />
                <Curve c={c} pts={stock} series="lib-c4" />
                {[[0, 100], [5, 25], [10, 100], [17.5, 212.5], [20, 200]].map(([x, y]) => (
                  <Pt key={x} c={c} x={x} y={y} series="lib-c4" r={4.5} />
                ))}
                {trap.t.map((t, i) => (
                  <Pt key={`o${t}`} c={c} x={t} y={trap.trap[i]} series="lib-ink" r={8} open />
                ))}
                <HaloText x={c.sx(0) + 12} y={c.sy(100) - 14}>
                  slope −30 at t = 0
                </HaloText>
                <HaloText x={c.sx(5)} y={c.sy(25) + 28} anchor="middle" series="lib-c4">
                  minimum 25
                </HaloText>
                <HaloText x={c.sx(10) - 14} y={c.sy(100) - 12} anchor="end">
                  inflection, slope +30
                </HaloText>
                <HaloText x={c.sx(17.5) - 12} y={c.sy(212.5) - 10} anchor="end" series="lib-c4">
                  maximum 212.5
                </HaloText>
                <HaloText x={c.sx(20) - 4} y={c.sy(200) + 27} anchor="end">
                  slope −10 at t = 20
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Inflow' },
          { swatch: lineSwatch(STROKE[1], '7 5'), label: 'Outflow' },
          { swatch: lineSwatch(STROKE[2]), label: 'Net flow (light: positive area, dark: negative area)' },
          { swatch: lineSwatch(STROKE[3]), label: 'Stock' },
          { swatch: <span className="block h-3 w-3 rounded-full border-2 border-ink" />, label: 'Trapezoid table values (spacing 5)' },
          { swatch: lineSwatch('stroke-ink-muted', '2 3'), label: 't = 5, 10, 17.5' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f7-3 ───────────────────────── */

function F73Fig() {
  const pulse = useMemo(() => sample(pulseStock, 0, 20, 200), [])
  const stepS = useMemo(() => sample(stepStock, 0, 14, 140), [])
  const swingI = useMemo(() => sample(swingInflow, 0, 24, 240), [])
  const swingS = useMemo(() => sample(swingStock, 0, 24, 240), [])
  const peakStock = swingStock(6)
  const cap = (t: string) => <p className="label-mono mb-2 text-ink">{t}</p>
  return (
    <Fig id="f7-3" number="7.4" title="Memory, delay and lag: a pulse, a step and a swing, each as flow and stock." note="Left: the pulse leaves the stock higher by its area, 120. Middle: a jump in the flow becomes a ramp in the stock. Right: the stock follows the same rhythm as the inflow, a quarter cycle later.">
      <PanelGrid cols={3}>
        <div className="min-w-0 space-y-4">
          {cap('A. Pulse (Worked example 7.3)')}
          <Panel title="Inflow (units per time)">
            <ChartPlot x={[0, 20]} y={[0, 40]} xTicks={[0, 5, 10, 15, 20]} yTicks={[0, 10, 20, 30, 40]} yLabel="units / time" height={hs} label="Pulse inflow: 0 until time 4, rising linearly to 30 at time 8, falling linearly to 0 at time 12, then 0. Outflow is 0.">
              {(c) => (
                <g>
                  <Curve c={c} pts={[[0, 0], [4, 0], [8, 30], [12, 0], [20, 0]]} series="lib-c1" />
                  <Curve c={c} pts={[[0, 0], [20, 0]]} series="lib-c2" dash="6 4" />
                  <Pt c={c} x={8} y={30} series="lib-c1" r={4.5} />
                  <HaloText x={c.sx(8) + 8} y={c.sy(30) + 4} series="lib-c1">
                    30
                  </HaloText>
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Stock (units)">
            <ChartPlot x={[0, 20]} y={[0, 200]} xTicks={[0, 5, 10, 15, 20]} yTicks={[0, 50, 100, 150, 200]} xLabel="Time" yLabel="units" height={(w) => hs(w) + 22} label="Stock starts at 50, is 110 at time 8 and stays at 170 from time 12: the pulse leaves it higher by its area, 120.">
              {(c) => (
                <g>
                  <Seg c={c} a={[0, 170]} b={[20, 170]} series="muted" dash="5 4" />
                  <Curve c={c} pts={pulse} series="lib-c3" />
                  <Pt c={c} x={8} y={110} series="lib-c3" r={4.5} />
                  <Pt c={c} x={12} y={170} series="lib-c3" r={4.5} />
                  <HaloText x={c.sx(8) + 8} y={c.sy(110) + 16} series="lib-c3">
                    X(8) = 110
                  </HaloText>
                  <HaloText x={c.sx(12) + 8} y={c.sy(170) - 8} series="lib-c3">
                    170
                  </HaloText>
                </g>
              )}
            </ChartPlot>
          </Panel>
        </div>
        <div className="min-w-0 space-y-4">
          {cap('B. Step (Worked example 7.4)')}
          <Panel title="Flows (cases per week)">
            <ChartPlot x={[0, 14]} y={[0, 100]} xTicks={[0, 4, 8, 12]} yTicks={[0, 25, 50, 75, 100]} yLabel="cases / week" height={hs} label="Inflow 50 until week 4 and 70 afterwards; outflow constant at 50.">
              {(c) => (
                <g>
                  <Curve c={c} pts={[[0, 50], [4, 50], [4, 70], [14, 70]]} series="lib-c1" />
                  <Curve c={c} pts={[[0, 50], [14, 50]]} series="lib-c2" dash="6 4" />
                  <HaloText x={c.sx(14) - 4} y={c.sy(70) - 7} anchor="end" series="lib-c1">
                    70
                  </HaloText>
                  <HaloText x={c.sx(14) - 4} y={c.sy(50) + 17} anchor="end" series="lib-c2">
                    50
                  </HaloText>
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Stock (cases)">
            <ChartPlot x={[0, 14]} y={[350, 550]} xTicks={[0, 4, 8, 12]} yTicks={[350, 400, 450, 500, 550]} xLabel="Weeks" yLabel="cases" height={(w) => hs(w) + 22} label="Stock 400 until week 4, then rising 20 per week: 440 at week 6 and 500 at week 9, the target.">
              {(c) => (
                <g>
                  <Seg c={c} a={[0, 500]} b={[14, 500]} series="muted" dash="5 4" />
                  <ClipG c={c}>
                    <Curve c={c} pts={stepS} series="lib-c3" />
                  </ClipG>
                  <Pt c={c} x={6} y={440} series="lib-c3" r={4.5} />
                  <Pt c={c} x={9} y={500} series="lib-c3" r={4.5} />
                  <HaloText x={c.sx(6) - 8} y={c.sy(440) - 8} anchor="end" series="lib-c3">
                    440 at week 6
                  </HaloText>
                  <HaloText x={c.sx(9) + 8} y={c.sy(500) + 18} series="lib-c3">
                    500 at week 9
                  </HaloText>
                  <HaloText x={c.sx(0) + 6} y={c.sy(500) - 6}>
                    target 500
                  </HaloText>
                </g>
              )}
            </ChartPlot>
          </Panel>
        </div>
        <div className="min-w-0 space-y-4">
          {cap('C. Swing (Worked example 7.5)')}
          <Panel title="Flows (units per time)">
            <ChartPlot x={[0, 24]} y={[50, 150]} xTicks={[0, 6, 12, 18, 24]} yTicks={[50, 75, 100, 125, 150]} yLabel="units / time" height={hs} label="Inflow 100 plus 40 sin(2 pi t / 12), peaking at 140 at times 3 and 15; outflow constant at 100.">
              {(c) => (
                <g>
                  <VLine c={c} x={3} series="muted" dash="2 3" />
                  <VLine c={c} x={6} series="muted" dash="2 3" />
                  <Curve c={c} pts={swingI} series="lib-c1" />
                  <Curve c={c} pts={[[0, 100], [24, 100]]} series="lib-c2" dash="6 4" />
                  <Pt c={c} x={3} y={140} series="lib-c1" r={4.5} />
                  <Pt c={c} x={15} y={140} series="lib-c1" r={4.5} />
                  <HaloText x={c.sx(3) - 6} y={c.sy(140) + 3} anchor="end" series="lib-c1">
                    140
                  </HaloText>
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Stock (units)">
            <ChartPlot x={[0, 24]} y={[250, 500]} xTicks={[0, 6, 12, 18, 24]} yTicks={[250, 300, 350, 400, 450, 500]} xLabel="Time" yLabel="units" height={(w) => hs(w) + 22} label="Stock 300 + (240 / pi)(1 − cos(2 pi t / 12)): minima of 300 at times 0, 12 and 24, peaks of 452.79 at times 6 and 18. The inflow peak at time 3 comes a quarter period before the stock peak at time 6.">
              {(c) => (
                <g>
                  <VLine c={c} x={3} series="muted" dash="2 3" />
                  <VLine c={c} x={6} series="muted" dash="2 3" />
                  <Curve c={c} pts={swingS} series="lib-c3" />
                  {[6, 18].map((t) => (
                    <Pt key={t} c={c} x={t} y={peakStock} series="lib-c3" r={4.5} />
                  ))}
                  {[0, 12, 24].map((t) => (
                    <Pt key={t} c={c} x={t} y={300} series="lib-c3" r={4.5} open />
                  ))}
                  <HaloText x={c.sx(6) + 8} y={c.sy(peakStock) + 4} series="lib-c3">
                    {f(peakStock, 2)}
                  </HaloText>
                  <SpanArrow c={c} x0={3} x1={6} y={272} />
                  <HaloText x={c.sx(6) + 8} y={c.sy(272) + 4}>
                    lag = 3 = quarter period
                  </HaloText>
                </g>
              )}
            </ChartPlot>
          </Panel>
        </div>
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Inflow' },
          { swatch: lineSwatch(STROKE[1], '6 4'), label: 'Outflow' },
          { swatch: lineSwatch(STROKE[2]), label: 'Stock' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i7-1 ───────────────────────── */

const at = (v: number, t: number) => `${f(v, 1)} at t = ${f(t, 1)}`

function I71Fig() {
  const [s, setS] = useState<I71State>(I71_DEFAULT)
  const set = <K extends keyof I71State>(k: K) => (v: I71State[K]) => setS((cur) => ({ ...cur, [k]: v }))
  const r = useMemo(() => i71(s), [s])
  const stock = useMemo(() => sample((t) => stockAt(r.net, s.X0, t), 0, 20, 200), [r.net, s.X0])
  const fl = [...r.inflow, ...r.outflow]
  const fLo = Math.min(0, ...fl)
  const fHi = Math.max(120, ...fl)
  const fTicks = tidy(fLo, fHi, 6)
  const nMax = Math.max(100, Math.ceil(Math.max(...r.net.map(Math.abs)) / 20) * 20)
  const [sLo, sHi] = padRange([s.X0, r.X10, r.X20, r.max.value, r.min.value], { includeZero: true })
  const sTicks = tidy(sLo, sHi, 6)
  const verticals = Array.from(new Set([10, ...r.crossings.map((t) => Math.round(t * 1e6) / 1e6)]))
  const V = ({ c }: { c: ChartCtx }) => (
    <g>
      {verticals.map((x) => (
        <VLine key={x} c={c} x={x} series="muted" dash="2 3" />
      ))}
    </g>
  )
  const nearEnd = (t: number) => (t > 14 ? 'end' : 'start')
  const crossText = r.crossings.length ? `t = ${r.crossings.map((t) => f(t, 1)).join(' and ')}` : 'no interior turning point'
  const extra = (x: { atEnd: boolean }, name: string) => (x.atEnd ? `${name} at the end of the window` : null)
  return (
    <Fig id="i7-1" number="7.3" kind="Interactive" title="Draw the flows, read the stock: an integrator for straight-line flows." note="Each flow is straight between its values at t = 0, 10 and 20. The stock is the running area between the inflow and outflow curves. Shifting both flows by the same amount leaves the stock unchanged.">
      <p className="label-mono mb-3 text-ink-muted">Inflow (units per time)</p>
      <ControlGrid>
        <SliderField label="Inflow at t = 0" value={s.in0} min={0} max={120} step={1} unit="units/time" onChange={set('in0')} format={(v) => f(v, 0)} />
        <SliderField label="Inflow at t = 10" value={s.in10} min={0} max={120} step={1} unit="units/time" onChange={set('in10')} format={(v) => f(v, 0)} />
        <SliderField label="Inflow at t = 20" value={s.in20} min={0} max={120} step={1} unit="units/time" onChange={set('in20')} format={(v) => f(v, 0)} />
      </ControlGrid>
      <p className="label-mono mb-3 mt-6 text-ink-muted">Outflow (units per time)</p>
      <ControlGrid>
        <SliderField label="Outflow at t = 0" value={s.out0} min={0} max={120} step={1} unit="units/time" onChange={set('out0')} format={(v) => f(v, 0)} />
        <SliderField label="Outflow at t = 10" value={s.out10} min={0} max={120} step={1} unit="units/time" onChange={set('out10')} format={(v) => f(v, 0)} />
        <SliderField label="Outflow at t = 20" value={s.out20} min={0} max={120} step={1} unit="units/time" onChange={set('out20')} format={(v) => f(v, 0)} />
      </ControlGrid>
      <div className="mt-6">
        <SliderField label="Starting stock X0" value={s.X0} min={0} max={300} step={5} unit="units" onChange={set('X0')} format={(v) => f(v, 0)} />
      </div>
      <ButtonRow>
        <CheckField label="show trapezoid table (spacing 5)" checked={s.trap} onChange={set('trap')} />
        <CheckField label="shift both flows by +g" checked={s.shift} onChange={set('shift')} />
        <ResetButton onClick={() => setS(I71_DEFAULT)} />
      </ButtonRow>
      {s.shift ? (
        <div className="mt-4">
          <SliderField label="Shift g (added to all six flow values)" value={s.g} min={-30} max={30} step={1} unit="units/time" onChange={set('g')} format={(v) => f(v, 0)} />
        </div>
      ) : null}
      <div className="mt-4 space-y-4">
        <Panel title="Inflow and outflow (units per time)">
          <ChartPlot x={[0, 20]} y={[fLo, fHi]} xTicks={ticks5} yTicks={fTicks} yLabel="units / time" height={hh} label={`Inflow through ${r.inflow.map((v) => f(v, 0)).join(', ')} and outflow through ${r.outflow.map((v) => f(v, 0)).join(', ')} at times 0, 10 and 20.`}>
            {(c) => (
              <g>
                <V c={c} />
                <Curve c={c} pts={flowPts(r.inflow)} series="lib-c1" />
                <Curve c={c} pts={flowPts(r.outflow)} series="lib-c2" dash="7 5" />
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Net flow = inflow − outflow (units per time)">
          <ChartPlot x={[0, 20]} y={[-nMax, nMax]} xTicks={ticks5} yTicks={tidy(-nMax, nMax, 6)} yLabel="units / time" height={hh} label={`Net flow ${r.net.map((v) => sg(v)).join(', ')} at times 0, 10 and 20. Zero crossings: ${r.crossings.length ? r.crossings.map((t) => f(t, 1)).join(', ') : 'none'}.`}>
            {(c) => (
              <g>
                <NetShading c={c} net={r.net} />
                <V c={c} />
                <Seg c={c} a={[0, 0]} b={[20, 0]} series="muted" width={1.25} />
                <Curve c={c} pts={flowPts(r.net)} series="lib-c3" />
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Stock X(t) (units)">
          <ChartPlot x={[0, 20]} y={[sLo, sHi]} xTicks={ticks5} yTicks={sTicks} xLabel="Time" yLabel="units" height={(w) => hh(w) + 22} label={`Stock: ${f(s.X0, 0)} at time 0, ${f(r.X10, 1)} at time 10 and ${f(r.X20, 1)} at time 20. Maximum ${at(r.max.value, r.max.t)}; minimum ${at(r.min.value, r.min.t)}.`}>
            {(c) => (
              <g>
                <V c={c} />
                <Seg c={c} a={[0, 0]} b={[20, 0]} series="muted" width={1.25} />
                {sLo < 0 ? <rect x={c.box.l} y={c.sy(0)} width={c.box.r - c.box.l} height={Math.max(0, c.box.b - c.sy(0))} style={{ fill: 'var(--color-ink-muted)', fillOpacity: 0.1 }} /> : null}
                <Curve c={c} pts={stock} series="lib-c4" />
                {r.max.value - r.min.value > 1e-9 ? (
                  <g>
                    <Pt c={c} x={r.max.t} y={r.max.value} series="lib-c4" r={6} />
                    <HaloText x={c.sx(r.max.t) + (nearEnd(r.max.t) === 'end' ? -9 : 9)} y={c.sy(r.max.value) - 9} anchor={nearEnd(r.max.t)} series="lib-c4">
                      max {f(r.max.value, 1)}
                    </HaloText>
                    <Pt c={c} x={r.min.t} y={r.min.value} series="lib-c4" r={6} open />
                    <HaloText x={c.sx(r.min.t) + (nearEnd(r.min.t) === 'end' ? -9 : 9)} y={c.sy(r.min.value) + 19} anchor={nearEnd(r.min.t)} series="lib-c4">
                      min {f(r.min.value, 1)}
                    </HaloText>
                  </g>
                ) : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Inflow' },
          { swatch: lineSwatch(STROKE[1], '7 5'), label: 'Outflow' },
          { swatch: lineSwatch(STROKE[2]), label: 'Net flow (light: positive area, dark: negative area)' },
          { swatch: lineSwatch(STROKE[3]), label: 'Stock (filled dot: maximum, ring: minimum)' },
          { swatch: boxSw(2, true), label: 'dotted lines: t = 10 and zero crossings' },
        ]}
      />
      {r.negative ? <Status>Stock below zero: in a real system an outflow would have to slow down. The curve is an accounting identity, not a physical level.</Status> : null}
      {r.noInterior ? <Status>No interior turning point: the net flow never changes sign, so the extremes are at the ends of the window.</Status> : null}
      {r.touches.map((t) => (
        <Status key={t}>Net flow touches zero at t = {f(t, 1)} (no extremum).</Status>
      ))}
      {r.flatPieces.map((p) => (
        <Status key={p}>The net flow is zero on t = {p ? '10 to 20' : '0 to 10'}: the stock is flat there.</Status>
      ))}
      <StatGrid cols={3}>
        <Stat label="X(10)" value={f(r.X10, 1)} />
        <Stat label="X(20)" value={f(r.X20, 1)} />
        <Stat label="Maximum of the stock" value={at(r.max.value, r.max.t)} sub={extra(r.max, 'maximum') ?? undefined} emphasis />
        <Stat label="Minimum of the stock" value={at(r.min.value, r.min.t)} sub={extra(r.min, 'minimum') ?? undefined} emphasis />
        <Stat label="Largest slope (max of n at 0, 10, 20)" value={`${sg(r.largest.value)} at t = ${f(r.largest.t, 0)}`} />
        <Stat label="Smallest slope (min of n at 0, 10, 20)" value={`${sg(r.smallest.value)} at t = ${f(r.smallest.t, 0)}`} />
        <Stat label="Zero crossings of the net flow" value={crossText} />
      </StatGrid>
      {s.trap ? (
        <div className="mt-4 overflow-x-auto" tabIndex={0} role="group" aria-label="Trapezoid table (scrolls sideways on narrow screens)">
          <table className="border-collapse text-sm text-ink">
            <caption className="label-mono pb-1 text-left text-ink-muted">Stock by the trapezoid rule (spacing 5) and the difference from the exact curve</caption>
            <thead>
              <tr className="border-b border-line-strong">
                <th className="px-3 py-1 text-left font-normal text-ink-muted">t</th>
                {r.trap.t.map((t) => (
                  <th key={t} className="px-3 py-1 text-right font-normal text-ink-muted">
                    {t}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th className="px-3 py-1 text-left font-normal text-ink-muted">trapezoid</th>
                {r.trap.trap.map((v, i) => (
                  <td key={i} className="px-3 py-1 text-right font-mono">
                    {f(v, 1)}
                  </td>
                ))}
              </tr>
              <tr>
                <th className="px-3 py-1 text-left font-normal text-ink-muted">exact</th>
                {r.trap.exact.map((v, i) => (
                  <td key={i} className="px-3 py-1 text-right font-mono">
                    {f(v, 1)}
                  </td>
                ))}
              </tr>
              <tr>
                <th className="px-3 py-1 text-left font-normal text-ink-muted">difference</th>
                {r.trap.diff.map((v, i) => (
                  <td key={i} className="px-3 py-1 text-right font-mono">
                    {f(v, 1)}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      ) : null}
      {s.trap ? <Hint>The net flow is straight between its knots, which all lie on multiples of 5, so the trapezoid rule is exact here and the difference is zero.</Hint> : null}
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch07Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f7-1':
      return <F71Fig />
    case 'f7-2':
      return <F72Fig />
    case 'i7-1':
      return <I71Fig />
    case 'f7-3':
      return <F73Fig />
    default:
      return null
  }
}
