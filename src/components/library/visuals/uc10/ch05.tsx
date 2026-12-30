import { useMemo, useState, type KeyboardEvent } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { BandRect, ClipG, Curve, Fig, HaloText, Hint, Panel, PanelGrid, Pt, STROKE, Seg, Status, VLine, boxSw, decimate, f, sample, tidy } from './shared'
import { DText, DiagramFrame, LoopMark, Pipe, Sign, Valve, roleColour, type Role } from './diagram'
import { CldDiagram, Cloud, NodeView } from './cld'
import { linkGeom, type GNode } from './cld-geom'
import { CHICKENS, CHICKENS_NARROW, DELAY_LOOP, FACEBOOK, FACEBOOK_NARROW, HOUSING_BUBBLE, HOUSING_BUBBLE_NARROW, HOUSING_MARKET, HOUSING_MARKET_NARROW } from './cld-data'
import { DArrow } from './diagram'
import {
  BASS,
  BASS_CROSS_TIME,
  BASS_PEAK_FRACTION,
  BASS_PEAK_TIME,
  FACEBOOK_LOOPS,
  HOUSING_BUBBLE_LOOPS,
  HOUSING_MARKET_LOOPS,
  I51_DEFAULT,
  I51_MAG,
  I52_DEFAULT,
  I52_G,
  bassA,
  bassAdvertising,
  bassRate,
  bassWordOfMouth,
  equilibrium,
  i51,
  i52,
  i52YMax,
  loopType,
  negativeCount,
  runFuture,
  type LoopDef,
  type Sign as SignT,
} from './math-ch05'
import { CREDIT, EXPECTED, FORECLOSURES, INDUSTRY, INVENTORY, PRICE, PRICE_PEAK_YEAR, SKETCH_YEARS, STARTS, valueAt, type KeyPoints } from './sketch-ch05'

const signed = (v: number, d = 3) => (v < 0 && Number(Math.abs(v).toFixed(d)) !== 0 ? '−' : '+') + Math.abs(v).toFixed(d)
const chartH = (min: number, max: number, k = 0.6) => (w: number) => Math.round(Math.min(max, Math.max(min, w * k)))

/** Loop table: loop, name, number of negative links, type by parity. */
function LoopTable({ loops, caption }: { loops: LoopDef[]; caption: string }) {
  return (
    <div className="mt-4 overflow-x-auto" tabIndex={0} role="group" aria-label={`${caption} (scrolls sideways on narrow screens)`}>
      <table className="min-w-[28rem] border-collapse text-sm text-ink [overflow-wrap:normal] [word-break:normal]">
        <caption className="label-mono pb-1 text-left text-ink-muted">{caption}</caption>
        <thead>
          <tr className="border-b border-line-strong text-left text-ink-muted">
            <th className="px-3 py-1 font-normal">Loop</th>
            <th className="px-3 py-1 font-normal">Name</th>
            <th className="px-3 py-1 text-right font-normal">Negative links</th>
            <th className="px-3 py-1 font-normal">Type</th>
          </tr>
        </thead>
        <tbody>
          {loops.map((l) => {
            const n = negativeCount(l.signs)
            const t = loopType(l.signs)
            return (
              <tr key={l.code} className="border-b border-line">
                <td className="px-3 py-1 font-mono font-semibold" style={{ color: t === 'R' ? 'var(--lib-c3)' : 'var(--lib-c4)' }}>
                  {l.code}
                </td>
                <td className="px-3 py-1">{l.name}</td>
                <td className="px-3 py-1 text-right font-mono">{n}</td>
                <td className="px-3 py-1">{n} {n === 1 ? 'negative' : 'negatives'}: {n % 2 === 0 ? 'even: reinforcing' : 'odd: balancing'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/* ───────────────────────── f5-1 ───────────────────────── */

const NAMING: { wrong: string; right: string }[] = [
  { wrong: 'Costs rise → Price rises (+)', right: 'Costs → Price (+)' },
  { wrong: 'Feedback → Mental attitude (+)', right: 'Praise → Morale (+)' },
  { wrong: 'Costs → Losses (+)', right: 'Costs → Profits (−)' },
  { wrong: 'Criticism → Unhappiness (+)', right: 'Criticism → Happiness (−)' },
]

function F51Fig() {
  return (
    <Fig id="f5-1" number="5.1" title="Four ways to name a variable badly, and a small diagram drawn by the course conventions." evidence={['SYNTHESIS']} note="Left, pairs of names from the course recitation notes: the wrong version hides the verb or points the wrong way. Right, a loop is labelled by type (R or B), number and a meaningful name.">
      <PanelGrid>
        <Panel title="Name the quantity, then sign the link">
          <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Four naming corrections (scrolls sideways on narrow screens)">
            <table className="w-full border-collapse text-sm text-ink">
              <thead>
                <tr className="border-b border-line-strong text-left text-ink-muted">
                  <th className="py-1 pr-3 font-normal">Poor</th>
                  <th className="py-1 font-normal">Better</th>
                </tr>
              </thead>
              <tbody>
                {NAMING.map((r) => (
                  <tr key={r.wrong} className="border-b border-line align-top">
                    <td className="py-2 pr-3 text-ink-muted">
                      <span className="line-through decoration-accent decoration-2">{r.wrong}</span>
                    </td>
                    <td className="py-2 font-semibold" style={{ color: 'var(--lib-c1)' }}>
                      {r.right}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel title="Two loops through Chickens">
          <CldDiagram
            layout={CHICKENS}
            minWidth={460}
            maxWidth={520}
            narrow={{
              layout: CHICKENS_NARROW,
              maxWidth: 360,
              over: (
                <g>
                  <LoopMark cx={100} cy={93} r={16} clockwise code="R1" role="c3" />
                  <LoopMark cx={100} cy={207} r={16} clockwise={false} code="B1" role="c4" />
                  <DText x={198} y={93} lines={['R1', 'Reproduction']} role="c3" size={13} bold />
                  <DText x={198} y={207} lines={['B1', 'Road killing']} role="c4" size={13} bold />
                </g>
              ),
            }}
            label="Causal loop diagram with no boxes. Chickens to Eggs is plus and Eggs to Chickens is plus: a clockwise reinforcing loop R1 Reproduction. Chickens to Road Crossings is plus and Road Crossings to Chickens is minus: a counterclockwise balancing loop B1 Road killing."
            over={
              <g>
                <LoopMark cx={352} cy={110} clockwise code="R1" role="c3" />
                <LoopMark cx={168} cy={110} clockwise={false} code="B1" role="c4" />
                <DText x={352} y={196} lines={['R1', 'Reproduction']} role="c3" size={13} bold />
                <DText x={168} y={196} lines={['B1', 'Road killing']} role="c4" size={13} bold />
              </g>
            }
          />
        </Panel>
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[1]), label: 'causal link with its sign' },
          { swatch: boxSw(2), label: 'R: reinforcing loop' },
          { swatch: boxSw(3), label: 'B: balancing loop' },
          { swatch: <span className="font-mono text-xs text-ink-muted">Aa</span>, label: 'no boxes: boxes are for stocks' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i5-1 ───────────────────────── */

const I51_NODES: GNode[] = [
  { id: 'A', x: 54, y: 50, lines: ['A'], bold: true, size: 20, w: 34, h: 30 },
  { id: 'B', x: 234, y: 50, lines: ['B'], bold: true, size: 20, w: 34, h: 30 },
  { id: 'C', x: 234, y: 190, lines: ['C'], bold: true, size: 20, w: 34, h: 30 },
  { id: 'D', x: 54, y: 190, lines: ['D'], bold: true, size: 20, w: 34, h: 30 },
]
const I51_MAP = Object.fromEntries(I51_NODES.map((n) => [n.id, n]))
const I51_PAIRS: [string, string][] = [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']]

function I51Fig() {
  const [signs, setSigns] = useState<SignT[]>([...I51_DEFAULT])
  const r = useMemo(() => i51(signs), [signs])
  const flip = (k: number) => setSigns((cur) => cur.map((s, i) => (i === k ? ((-s) as SignT) : s)))
  const random = () => setSigns(I51_DEFAULT.map(() => (Math.random() < 0.5 ? 1 : -1) as SignT))
  const roleOf = r.type === 'R' ? 'c3' : 'c4'
  const labels = ['push', 'trip 1', 'trip 2']
  return (
    <Fig id="i5-1" number="5.2" kind="Interactive" title="Click the signs of a four-link loop and watch the loop type and the returning push." note="Click a link to flip its sign. The loop type depends only on how many links are negative. The returning push keeps its sign for R and alternates for B.">
      <PanelGrid>
        <Panel title="Four links: click a sign to flip it">
          <DiagramFrame w={288} h={240} minWidth={250} maxWidth={340} label={`Loop of four variables A, B, C, D with links A to B, B to C, C to D, D to A. Link signs: ${signs.map((s, i) => `${I51_PAIRS[i][0]} to ${I51_PAIRS[i][1]} ${s > 0 ? 'plus' : 'minus'}`).join(', ')}. ${r.mneg} negative links: a ${r.type === 'R' ? 'reinforcing' : 'balancing'} loop.`}>
            {I51_PAIRS.map(([a, b], k) => {
              const g = linkGeom(I51_MAP, { from: a, to: b, bend: -30 })
              const col: Role = signs[k] > 0 ? 'c1' : 'c2'
              const m = g.at(0.5)
              const onKey = (e: KeyboardEvent<SVGGElement>) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  flip(k)
                }
              }
              return (
                <g key={a + b}>
                  <DArrow pts={g.pts} role={col} width={2.2} />
                  <g role="button" tabIndex={0} aria-label={`Link ${a} to ${b}: sign ${signs[k] > 0 ? 'plus' : 'minus'}. Press to flip`} onClick={() => flip(k)} onKeyDown={onKey} className="cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-accent">
                    <circle cx={m[0]} cy={m[1]} r={17} style={{ fill: 'var(--color-paper)', stroke: roleColour(col) }} strokeWidth={2} />
                    <text x={m[0]} y={m[1] + 6} textAnchor="middle" fontSize={20} fontWeight={700} style={{ fill: roleColour(col) }}>
                      {signs[k] > 0 ? '+' : '−'}
                    </text>
                  </g>
                </g>
              )
            })}
            {I51_NODES.map((n) => (
              <NodeView key={n.id} n={n} />
            ))}
            <LoopMark cx={144} cy={120} r={26} clockwise code={r.type} role={roleOf} />
          </DiagramFrame>
        </Panel>
        <Panel title="A +1 push at A, after each trip (percent)">
          <ChartPlot x={[-0.6, 2.6]} y={[-2, 2]} xTicks={[0, 1, 2]} xFormat={(v) => labels[v] ?? ''} yTicks={[-2, -1, 0, 1, 2]} yFormat={(v) => signed(v, 0)} height={() => 230} label={`Bars of the change at A: initial push ${signed(r.push[0])}, after one trip ${signed(r.push[1])}, after two trips ${signed(r.push[2])} percent of normal.`}>
            {(c) => (
              <g>
                <Seg c={c} a={[-0.6, 0]} b={[2.6, 0]} />
                {r.push.map((v, i) => (
                  <g key={i}>
                    <rect x={c.sx(i - 0.28)} width={c.sx(i + 0.28) - c.sx(i - 0.28)} y={Math.min(c.sy(v), c.sy(0))} height={Math.max(1.5, Math.abs(c.sy(v) - c.sy(0)))} style={{ fill: v >= 0 ? 'var(--lib-c1)' : 'var(--lib-c2)', fillOpacity: 0.85 }} />
                    <HaloText x={c.sx(i)} y={v >= 0 ? c.sy(v) - 6 : c.sy(v) + 16} anchor="middle" size={12} bold>
                      {signed(v)}
                    </HaloText>
                  </g>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <ButtonRow>
        <button type="button" onClick={random} className="rounded-sm border border-line-strong px-3 py-1.5 text-sm text-ink hover:bg-surface">
          Random loop
        </button>
        <ResetButton onClick={() => setSigns([...I51_DEFAULT])} />
      </ButtonRow>
      <p className="mt-3 text-sm text-ink-muted">
        Sensitivities s<sub>i</sub> m<sub>i</sub>: {r.sens.map((s, i) => `${I51_PAIRS[i][0]}→${I51_PAIRS[i][1]} ${signed(s, 1)}`).join(', ')}. Two minus signs cancel.
      </p>
      <StatGrid cols={4}>
        <Stat label="Negative links" value={String(r.mneg)} />
        <Stat label="Type" value={r.type === 'R' ? 'R (reinforcing)' : 'B (balancing)'} emphasis />
        <Stat label="After one trip" value={signed(r.push[1])} />
        <Stat label="After two trips" value={signed(r.push[2])} />
      </StatGrid>
      <Hint>Loop gain g is the product of the four sensitivities; |g| = {f(Math.abs(r.gain), 3)} (= {I51_MAG.join(' × ')}) for every sign pattern.</Hint>
    </Fig>
  )
}

/* ───────────────────────── i5-2 ───────────────────────── */

function I52Fig() {
  const [tau, setTau] = useState(I52_DEFAULT.tau)
  const [T, setT] = useState(I52_DEFAULT.T)
  const r = useMemo(() => i52(tau, T), [tau, T])
  const tEnd = 60
  const X = useMemo(() => sample(r.x, 0, tEnd, 600), [r])
  const P = useMemo(() => sample(r.P, 0, tEnd, 600), [r])
  const yMax = i52YMax(r.peak?.value ?? null)
  const reset = () => {
    setTau(I52_DEFAULT.tau)
    setT(I52_DEFAULT.T)
  }
  const pk = r.peak
  return (
    <Fig id="i5-2" number="5.3" kind="Interactive" title="The same goal and adjustment time, with a longer perception delay: the stock overshoots." note="x is the true stock and P the perceived stock. Only T and tau change. When the perception delay is more than a quarter of the adjustment time the loop oscillates.">
      <ControlGrid>
        <SliderField label="Adjustment time tau" value={tau} min={0.5} max={10} step={0.1} unit="time units" onChange={setTau} format={(v) => f(v, 1)} />
        <SliderField label="Perception delay T" value={T} min={0.1} max={10} step={0.1} unit="time units" onChange={setT} format={(v) => f(v, 1)} />
      </ControlGrid>
      <ButtonRow>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4 grid gap-6 @container">
        <ChartPlot x={[0, tEnd]} y={[0, yMax]} xTicks={[0, 10, 20, 30, 40, 50, 60]} yTicks={tidy(0, yMax, 6)} xLabel="Time (time units)" yLabel="stock" height={chartH(260, 380)} label={`Stock x and perceived stock P against time 0 to 60, goal G = 100. Zeta = ${f(r.zeta, 3)}, ${r.typeText}. ${pk ? `First peak of x: ${f(pk.value, 2)} at time ${f(pk.t, 2)}, an overshoot of ${f(r.overshootPct, 2)} percent.` : 'No overshoot: x never exceeds 100.'}`}>
          {(c) => (
            <g>
              <Seg c={c} a={[0, I52_G]} b={[tEnd, I52_G]} dash="6 4" />
              <ClipG c={c}>
                <Curve c={c} pts={P} series="lib-c2" />
                <Curve c={c} pts={X} series="lib-c1" />
              </ClipG>
              <HaloText x={c.box.r - 4} y={c.sy(I52_G) - 6} anchor="end" size={12}>
                goal G = 100
              </HaloText>
              {pk && pk.t <= tEnd ? (
                <g>
                  <Pt c={c} x={pk.t} y={pk.value} series="lib-c1" r={5} />
                  <HaloText x={Math.min(c.sx(pk.t) + 10, c.box.r - 130)} y={c.sy(pk.value) - 8} size={12} series="lib-c1">
                    peak {f(pk.value, 2)} at t = {f(pk.t, 2)}
                  </HaloText>
                </g>
              ) : null}
            </g>
          )}
        </ChartPlot>
        <div className="max-w-xs justify-self-center">
          <CldDiagram
            layout={DELAY_LOOP}
            minWidth={260}
            maxWidth={300}
            label="Goal-seeking loop with a perception delay. The true stock x points to the perceived stock P with a plus sign and a delay mark. P points to the gap G minus P with a minus sign. The gap points back to x with a plus sign. One minus sign: a balancing loop B."
            over={<LoopMark cx={145} cy={88} r={20} clockwise code="B" role="c4" />}
          />
        </div>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'x, the true stock' },
          { swatch: lineSwatch(STROKE[1]), label: 'P, the perceived stock (lags x)' },
          { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'goal G = 100' },
        ]}
      />
      {!pk ? <Status>No overshoot: x approaches the goal from below and never exceeds {I52_G}.00.</Status> : null}
      <StatGrid cols={3}>
        <Stat label="zeta = 0.5 sqrt(tau/T)" value={f(r.zeta, 3)} />
        <Stat label="Type" value={r.typeText} emphasis />
        <Stat label="Peak of x" value={pk ? f(pk.value, 2) : 'No overshoot'} sub={pk ? undefined : `stays at or below ${f(I52_G, 2)}, never exceeded`} />
        <Stat label="Time of peak" value={pk ? f(pk.t, 2) : 'No overshoot'} />
        <Stat label="Overshoot above goal" value={pk ? `${f(r.overshootPct, 2)} percent` : 'none'} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f5-2 ───────────────────────── */

function F52Fig() {
  return (
    <Fig id="f5-2" number="5.4" title="Facebook: four reinforcing and four balancing loops acting on the same flow." evidence={['SYNTHESIS']} note="Each loop is a closed chain through Active Users and the Join Rate. R loops have an even number of minus signs, B loops an odd number. The diagram does not say which loop is strongest.">
      <CldDiagram
        layout={FACEBOOK}
        minWidth={600}
        maxWidth={680}
        narrow={{
          layout: FACEBOOK_NARROW,
          maxWidth: 400,
          over: (
            <g>
              <Cloud x={30} y={420} scale={0.9} />
              <Pipe x1={58} x2={80} y={420} role="c1" />
              <Valve x={94} y={420} role="c1" size={11} />
              <Pipe x1={108} x2={212} y={420} role="c1" />
              <Sign x={160} y={420} s="+" role="c1" />
            </g>
          ),
        }}
        label="Causal loop diagram of Facebook growth. Active Users is a stock fed by the Join Rate, which comes from a cloud. Reinforcing loops R1 Word of mouth through Invitations and Tags, R2 Network value through Friends Already on Site and Appeal, R3 Content through Content Shared and Appeal, R4 Reinvested revenue through Advertising Revenue, Spending and Appeal. Balancing loops B1 Market saturation through Potential Users, B2 Ad clutter through Ad Load, B3 Privacy backlash through Privacy Concern, B4 Competitor response through Competitors' Appeal. Every loop closes through the Join Rate."
        over={
          <g>
            <Cloud x={45} y={420} />
            <Pipe x1={70} x2={112} y={420} role="c1" />
            <Valve x={130} y={420} role="c1" size={11} />
            <Pipe x1={150} x2={425} y={420} role="c1" />
            <Sign x={350} y={420} s="+" role="c1" />
          </g>
        }
      />
      <Legend
        items={[
          { swatch: <span className="font-mono text-xs text-ink">||</span>, label: 'delay mark' },
          { swatch: <span className="font-mono text-xs text-ink">+ −</span>, label: 'sign of the link' },
          { swatch: boxSw(2), label: 'R: reinforcing' },
          { swatch: boxSw(3), label: 'B: balancing' },
          { swatch: boxSw(0, true), label: 'thick pipe: the Join Rate flow into the stock' },
        ]}
      />
      <LoopTable loops={FACEBOOK_LOOPS} caption="Loops of the Facebook diagram" />
    </Fig>
  )
}

/* ───────────────────────── f5-3 ───────────────────────── */

const RATE_MAX = 150
const rateY = (v: number) => (v * 1000) / RATE_MAX

function F53Fig() {
  const A = useMemo(() => sample(bassA, 0, 20, 300), [])
  const R = useMemo(() => sample((t) => rateY(bassRate(t)), 0, 20, 300), [])
  const peakRate = bassRate(BASS_PEAK_TIME)
  const adv = bassAdvertising(4)
  const wom = bassWordOfMouth(4)
  const tot = adv + wom
  return (
    <Fig id="f5-3" number="5.5" title="S-shaped growth: the stock of adopters and the adoption rate in the Bass structure." note={`Left axis: adopters (thousands); right axis: adoptions per month. The rate peaks at t = ${f(BASS_PEAK_TIME, 2)} months, when ${f(BASS_PEAK_FRACTION * 100, 0)} percent have adopted.`}>
      <ChartPlot x={[0, 20]} y={[0, 1000]} xTicks={[0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20]} yTicks={[0, 200, 400, 600, 800, 1000]} xLabel="Time (months)" yLabel="adopters A (thousand)" padRight={64} height={chartH(280, 400, 0.65)} label={`Adopters A(t) in thousand on the left axis and the adoption rate in thousand per month on the right axis, months 0 to 20, N = 1000, a = 0.02, q = 0.5. A(2) = ${f(bassA(2))}, A(4) = ${f(bassA(4))}, A(6) = ${f(bassA(6))}, A(8) = ${f(bassA(8))}, A(10) = ${f(bassA(10))}. The rate peaks at ${f(peakRate)} thousand per month at t = ${f(BASS_PEAK_TIME)}, where A = 480. Word of mouth first exceeds advertising at t = ${f(BASS_CROSS_TIME)}, where A = 40.`}>
        {(c) => (
          <g>
            <BandRect c={c} x={[0, BASS_PEAK_TIME]} series="lib-c1" opacity={0.07} />
            <BandRect c={c} x={[BASS_PEAK_TIME, 20]} series="lib-c4" opacity={0.07} />
            <VLine c={c} x={BASS_PEAK_TIME} series="muted" dash="5 4" />
            <VLine c={c} x={BASS_CROSS_TIME} series="muted" dash="2 3" />
            <Curve c={c} pts={A} series="lib-c1" />
            <Curve c={c} pts={R} series="lib-c2" />
            <Pt c={c} x={BASS_PEAK_TIME} y={rateY(peakRate)} series="lib-c2" r={5} />
            <Pt c={c} x={BASS_PEAK_TIME} y={480} series="lib-c1" r={5} />
            <Pt c={c} x={BASS_CROSS_TIME} y={40} series="lib-c1" r={4} open />
            <HaloText x={c.sx(BASS_PEAK_TIME) - 6} y={c.box.t + 14} anchor="end" size={12}>
              reinforcing
            </HaloText>
            <HaloText x={c.sx(BASS_PEAK_TIME) - 6} y={c.box.t + 28} anchor="end" size={12}>
              loop gaining
            </HaloText>
            <HaloText x={c.sx(BASS_PEAK_TIME) + 6} y={c.box.t + 14} size={12}>
              saturation
            </HaloText>
            <HaloText x={c.sx(BASS_PEAK_TIME) + 6} y={c.box.t + 28} size={12}>
              loops gaining
            </HaloText>
            <HaloText x={c.sx(BASS_PEAK_TIME) + 6} y={c.box.t + 48} size={12} bold>
              t = {f(BASS_PEAK_TIME)}
            </HaloText>
            <HaloText x={c.sx(BASS_CROSS_TIME) + 4} y={c.box.b - 8} size={12} bold>
              t = {f(BASS_CROSS_TIME)}
            </HaloText>
            {/* right axis: adoption rate */}
            <g style={{ fill: 'var(--lib-c2)' }} fontSize={11}>
              {[0, 50, 100, 150].map((v) => (
                <text key={v} x={c.box.r + 6} y={c.sy(rateY(v)) + 4}>
                  {v}
                </text>
              ))}
              <text transform={`translate(${c.box.r + 52} ${(c.box.t + c.box.b) / 2}) rotate(-90)`} textAnchor="middle" fontSize={12}>
                adoptions (thousand / month)
              </text>
            </g>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'adopters A(t), left axis' },
          { swatch: lineSwatch(STROKE[1]), label: 'adoption rate, right axis' },
          { swatch: lineSwatch('stroke-ink-muted', '5 4'), label: `t = ${f(BASS_PEAK_TIME)}: peak rate ${f(peakRate)}, A = 480` },
          { swatch: lineSwatch('stroke-ink-muted', '2 3'), label: `t = ${f(BASS_CROSS_TIME)}: A = 40, word of mouth first exceeds advertising` },
          { swatch: boxSw(0, true), label: 'reinforcing loop gaining' },
          { swatch: boxSw(3, true), label: 'saturation loops gaining' },
        ]}
      />
      <div className="mt-4 max-w-md" role="group" aria-label={`Adoption rate at t = 4: advertising ${f(adv)}, word of mouth ${f(wom)}, thousand per month`}>
        <p className="label-mono mb-1 text-ink-muted">Adoption rate at t = 4 (thousand per month)</p>
        <div className="flex h-6 w-full overflow-hidden rounded-sm border border-line-strong">
          <div style={{ width: `${(adv / tot) * 100}%`, background: 'var(--lib-c3)', opacity: 0.85 }} />
          <div style={{ width: `${(wom / tot) * 100}%`, background: 'var(--lib-c1)', opacity: 0.85 }} />
        </div>
        <p className="mt-1 text-sm text-ink">
          advertising {f(adv)} + word of mouth {f(wom)} = {f(tot)} (N = {BASS.N} thousand, a = {BASS.a}, q = {BASS.q} per month)
        </p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f5-4 ───────────────────────── */

const FUTURES: { kind: 'plateau' | 'erosion' | 'reinvention'; name: string; series: 'lib-c1' | 'lib-c2' | 'lib-c3'; text: string }[] = [
  { kind: 'plateau', name: 'Saturation plateau', series: 'lib-c1', text: 'after year 12 the reinforcing loops stay weak against B1 market saturation; U settles at C = 2000' },
  { kind: 'erosion', name: 'Erosion', series: 'lib-c2', text: 'after year 12 balancing loops B2 to B4 add a drain d = 0.25; U settles at C(1 − d/k) = 1444.4' },
  { kind: 'reinvention', name: 'Reinvention', series: 'lib-c3', text: 'after year 12 reinvention raises the capacity C to 3500; the reinforcing loops regain the lead' },
]

function F54Fig() {
  const runs = useMemo(
    () =>
      FUTURES.map((fu) => {
        const r = runFuture(fu.kind)
        return decimate(r.t.map((t, i) => [t, r.U[i]] as [number, number]), 600)
      }),
    [],
  )
  const eq = equilibrium(2000, 0.25)
  return (
    <Fig id="f5-4" number="5.6" title="Three named futures for the user base, with the same first twelve years." evidence={['SYNTHESIS']} note="The numbers are illustrative. Up to year 12 the three futures coincide; afterwards a change in the balancing loops (Erosion) or in the capacity (Reinvention) separates them.">
      <ChartPlot x={[0, 24]} y={[0, 3600]} xTicks={[0, 4, 8, 12, 16, 20, 24]} yTicks={[0, 600, 1200, 1800, 2400, 3000, 3600]} xLabel="Years" yLabel="Active Users (millions)" height={chartH(280, 400, 0.65)} label="Active users in millions against years 0 to 24, illustrative units. All three futures share U(4) = 35.4, U(8) = 789.1 and U(12) = 1920.2. Plateau: capacity 2000 throughout, U(20) = 1999.9. Erosion: from year 12 a drain d = 0.25, U settles near 1444.4. Reinvention: from year 12 capacity 3500, U(24) = 3499.9.">
        {(c) => (
          <g>
            {[2000, eq, 3500].map((v) => (
              <Seg key={v} c={c} a={[0, v]} b={[24, v]} dash="6 4" />
            ))}
            <VLine c={c} x={12} series="muted" dash="2 3" />
            <Curve c={c} pts={runs[0]} series="lib-c1" />
            <Curve c={c} pts={runs[1]} series="lib-c2" />
            <Curve c={c} pts={runs[2]} series="lib-c3" />
            <HaloText x={c.sx(12) - 6} y={c.box.t + 14} anchor="end" size={12}>
              loops change
            </HaloText>
            <HaloText x={c.box.r - 4} y={c.sy(3500) - 4} anchor="end" size={12} series="lib-c3">
              Reinvention (C = 3500)
            </HaloText>
            <HaloText x={c.box.r - 4} y={c.sy(2000) - 6} anchor="end" size={12} series="lib-c1">
              Saturation plateau (C = 2000)
            </HaloText>
            <HaloText x={c.box.r - 4} y={c.sy(eq) + 16} anchor="end" size={12} series="lib-c2">
              Erosion ({f(eq, 1)})
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend items={FUTURES.map((fu, i) => ({ swatch: lineSwatch(STROKE[i]), label: fu.name }))} />
      <ul className="mt-3 space-y-1 text-sm text-ink">
        {FUTURES.map((fu) => (
          <li key={fu.kind}>
            <span className="font-semibold" style={{ color: `var(--${fu.series})` }}>
              {fu.name}:
            </span>{' '}
            {fu.text}.
          </li>
        ))}
      </ul>
      <Hint>dU/dt = k U (1 − U/C) − d U with k = 0.9 per year and U(0) = 1 million; Euler step 0.01 years.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f5-5 ───────────────────────── */

function F55Fig() {
  const map = Object.fromEntries(HOUSING_MARKET.nodes.map((n) => [n.id, n]))
  const g = linkGeom(map, HOUSING_MARKET.links[4])
  const m = g.at(0.5)
  const nm = linkGeom(Object.fromEntries(HOUSING_MARKET_NARROW.nodes.map((n) => [n.id, n])), HOUSING_MARKET_NARROW.links[4]).at(0.5)
  return (
    <Fig id="f5-5" number="5.7" title="The basic feedback structure of a housing market: affordability, clearing and construction." evidence={['SYNTHESIS']} note="B1 acts quickly; B2 acts only after the construction delay and so can overshoot. This is the author's construction of the basic market structure.">
      <CldDiagram
        layout={HOUSING_MARKET}
        minWidth={460}
        maxWidth={560}
        narrow={{
          layout: HOUSING_MARKET_NARROW,
          maxWidth: 400,
          over: (
            <g>
              <LoopMark cx={144} cy={100} r={21} clockwise code="B1" role="c4" />
              <LoopMark cx={118} cy={208} r={21} clockwise={false} code="B2" role="c4" />
              <DText x={nm[0] + 34} y={nm[1] + 42} lines={['construction', 'time']} role="ink" size={12.5} italic />
            </g>
          ),
        }}
        label="Causal loop diagram of a housing market with four variables. Price to Demand for Houses is minus, Demand to Houses for Sale is minus, Houses for Sale to Price is minus: loop B1 Affordability and clearing with three negatives, balancing. Price to Housing Starts is plus and Housing Starts to Houses for Sale is plus with a delay for construction time: loop B2 Construction response with one negative, balancing."
        over={
          <g>
            <LoopMark cx={280} cy={118} r={21} clockwise code="B1" role="c4" />
            <LoopMark cx={280} cy={214} r={21} clockwise={false} code="B2" role="c4" />
            <DText x={m[0] + 6} y={m[1] + 52} lines={['construction time']} anchor="start" role="ink" size={12.5} italic />
          </g>
        }
      />
      <LoopTable loops={HOUSING_MARKET_LOOPS} caption="Loops of the housing market" />
    </Fig>
  )
}

/* ───────────────────────── f5-6 ───────────────────────── */

type SketchPanel = { title: string; unit: string; y: [number, number]; ticks: number[]; series: { name: string; pts: KeyPoints; colour: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4' }[]; fmt?: (v: number) => string }

const SKETCHES: SketchPanel[] = [
  { title: 'Real House Price (index, 1998 = 100)', unit: 'index', y: [60, 200], ticks: [60, 100, 140, 180], series: [{ name: 'Real House Price', pts: PRICE, colour: 'lib-c1' }] },
  { title: 'Expected Appreciation (percent per year, illustrative)', unit: '% / year', y: [-8, 12], ticks: [-5, 0, 5, 10], series: [{ name: 'Expected Appreciation', pts: EXPECTED, colour: 'lib-c2' }] },
  { title: 'Credit Availability (1 = normal, illustrative)', unit: 'index', y: [0.4, 1.8], ticks: [0.5, 1, 1.5], series: [{ name: 'Credit Availability', pts: CREDIT, colour: 'lib-c3' }], fmt: (v) => v.toFixed(1) },
  { title: 'Housing Starts and Foreclosures (million houses per year, illustrative)', unit: 'million / yr', y: [0, 2.4], ticks: [0, 1, 2], series: [{ name: 'Housing Starts', pts: STARTS, colour: 'lib-c1' }, { name: 'Foreclosures', pts: FORECLOSURES, colour: 'lib-c4' }], fmt: (v) => v.toFixed(0) },
  { title: 'Unsold Inventory (illustrative units)', unit: 'units', y: [0, 4.6], ticks: [0, 2, 4], series: [{ name: 'Unsold Inventory', pts: INVENTORY, colour: 'lib-c2' }], fmt: (v) => v.toFixed(0) },
  { title: 'Housing Finance Industry (thousand workers, illustrative)', unit: 'thousand', y: [150, 450], ticks: [200, 300, 400], series: [{ name: 'Housing Finance Industry', pts: INDUSTRY, colour: 'lib-c3' }] },
]

function F56Fig() {
  const years = useMemo(() => Array.from({ length: 49 }, (_, i) => SKETCH_YEARS[0] + i * 0.5), [])
  return (
    <Fig id="f5-6" number="5.8" title="Reference modes for the housing bubble: eight variables over about two decades." evidence={['SYNTHESIS']} note="Sketches follow the assignment's verbal description (80 percent rise 1998 to 2006, then a fall; skyrocketing inventory; plummeting starts). Axis values other than the 80 percent are illustrative.">
      <div className="space-y-2">
        {SKETCHES.map((p, k) => {
          const last = k === SKETCHES.length - 1
          return (
            <Panel key={p.title} title={p.title}>
              <ChartPlot x={SKETCH_YEARS} y={p.y} xTicks={[1992, 1996, 2000, 2004, 2008, 2012, 2016]} yTicks={p.ticks} yFormat={p.fmt} xLabel={last ? 'Year' : undefined} height={() => (last ? 150 : 112)} label={`${p.title}, schematic, years 1992 to 2016. ${p.series.map((s) => s.name).join(' and ')}. ${k === 0 ? 'Rises 80 percent from 100 in 1998 to 180 in 2006, then falls.' : 'Illustrative shape, not data.'}`}>
                {(c) => (
                  <g>
                    <BandRect c={c} x={[PRICE_PEAK_YEAR - 0.25, PRICE_PEAK_YEAR + 0.25]} series="muted" opacity={0.2} />
                    {p.series.map((s) => (
                      <Curve key={s.name} c={c} pts={years.map((yr) => [yr, valueAt(s.pts, yr)] as [number, number])} series={s.colour} />
                    ))}
                    {k === 0 ? (
                      <HaloText x={c.sx(PRICE_PEAK_YEAR) + 8} y={c.box.t + 14} size={12}>
                        price peak 2006
                      </HaloText>
                    ) : null}
                    {k === 3 ? (
                      <g>
                        <HaloText x={c.sx(1997)} y={c.sy(1.5) - 8} size={12} series="lib-c1">
                          starts
                        </HaloText>
                        <HaloText x={c.sx(2010.2)} y={c.sy(1.8) - 8} size={12} series="lib-c4">
                          foreclosures
                        </HaloText>
                      </g>
                    ) : null}
                  </g>
                )}
              </ChartPlot>
            </Panel>
          )
        })}
      </div>
      <Legend items={[{ swatch: boxSw(0, true), label: 'vertical band: the 2006 price peak of the assignment' }, { swatch: <span className="text-xs text-ink-muted">≈</span>, label: 'all shapes illustrative, not data, except the 80 percent price rise' }]} />
    </Fig>
  )
}

/* ───────────────────────── f5-7 ───────────────────────── */

function F57Fig() {
  return (
    <Fig id="f5-7" number="5.9" title="A causal loop diagram of the housing bubble with its seven named loops." evidence={['SYNTHESIS']} note="Each loop's type follows from counting minus signs. The loops that fed the boom feed the bust; R4 and R5 are dormant until prices fall.">
      <CldDiagram
        layout={HOUSING_BUBBLE}
        minWidth={600}
        maxWidth={680}
        narrow={{ layout: HOUSING_BUBBLE_NARROW, maxWidth: 400 }}
        label="Causal loop diagram of the housing bubble with eight variables and seven loops. Reinforcing: R1 Capital-gains expectations (Price, Expected Appreciation, Demand, Unsold Inventory), R2 Easy credit (Price, Credit Availability, Demand, Unsold Inventory), R3 Fee chasing (Demand, Housing Finance Industry, Credit Availability), R4 Foreclosure spiral (Price, Foreclosures, Unsold Inventory) and R5 Credit crunch (Price, Foreclosures, Credit Availability, Demand, Unsold Inventory). Balancing: B1 Affordability and clearing and B2 Construction response."
      />
      <Legend
        items={[
          { swatch: <span className="font-mono text-xs text-ink">||</span>, label: 'delay mark' },
          { swatch: <span className="font-mono text-xs text-ink">+ −</span>, label: 'sign of the link' },
          { swatch: boxSw(2), label: 'R: reinforcing' },
          { swatch: boxSw(3), label: 'B: balancing' },
        ]}
      />
      <LoopTable loops={HOUSING_BUBBLE_LOOPS} caption="Loops of the housing bubble" />
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch05Visual({ id }: { id: string }) {
  switch (id) {
    case 'f5-1':
      return <F51Fig />
    case 'i5-1':
      return <I51Fig />
    case 'i5-2':
      return <I52Fig />
    case 'f5-2':
      return <F52Fig />
    case 'f5-3':
      return <F53Fig />
    case 'f5-4':
      return <F54Fig />
    case 'f5-5':
      return <F55Fig />
    case 'f5-6':
      return <F56Fig />
    case 'f5-7':
      return <F57Fig />
    default:
      return null
  }
}
