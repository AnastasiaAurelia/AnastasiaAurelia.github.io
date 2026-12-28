import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, LegendItem, Plane, PlaneText, Poly, Ring, Segment, fmt, fmtTrim } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, joinPieces, sampleFn, type Pt } from '@/components/library/plot-kit'
import { Bars, ClampField, Fig, LegendList, Lines, MutedItem, Panel, PlayButton, SelectField, SeriesDot, ToolRow, WideOnly, piLabel, ticks, usePlayer } from './shared'
import { niceCeil } from './math-ch08'
import {
  C3,
  F122_H,
  F123_JUMPS,
  F124_EQ,
  F124_OVERSHOOT_PCT,
  F124_PEAK,
  F124_PEAK_T,
  F124_ZEROS,
  F125_W,
  I121_DEFAULT,
  I121_T,
  I122_DEFAULT,
  I122_DELTAS,
  I122_DELTA_LABELS,
  I122_DRAW_LIMIT,
  I122_T_MAX,
  boxResponse,
  contributionCurve,
  f121F,
  f122Ramp,
  f123F,
  f123R,
  f124V,
  f124W,
  f125Delayed,
  f125V,
  f125Y,
  i121Info,
  i121Top,
  i122F,
  i122Info,
  i122X,
  impulseResponse,
  riemannCurve,
  snapT,
  type I121State,
  type I122State,
} from './math-ch12'

const PI = Math.PI
const SER = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const
const alert = (text: string) => (
  <p role="status" className="mt-4 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
    {text}
  </p>
)

/** Marks a jump: open circle at the left limit, filled circle at the right limit. */
function JumpMark({ x, left, right, series = 'lib-c1' }: { x: number; left: number; right: number; series?: (typeof SER)[number] | 'lib-ink' }) {
  return (
    <>
      <Ring at={[x, left]} series={series} r={4.5} width={1.75} />
      <SeriesDot at={[x, right]} series={series} r={4.5} />
    </>
  )
}
/** Very light dotted guide (not part of any graph). */
function Guide({ x, from, to }: { x: number; from: number; to: number }) {
  return <Segment a={[x, from]} b={[x, to]} className="stroke-line" dashed width={1.25} />
}
const pieces = (f: (t: number) => number, a: number, b: number, n = 200): Pt[] => sampleFn(f, a, b, n)

/* ───────────────────────── f12-1 ───────────────────────── */

function F121Fig() {
  const xT = ticks(-1, 6, 1)
  const ref = useMemo(() => sampleFn(f121F, -1, 6, 400), [])
  const sub = [
    { title: 'u(t − 1) f(t)', series: 'lib-c1' as const, parts: [pieces(() => 0, -1, 1, 2), pieces(f121F, 1, 6)], marks: [{ x: 1, left: 0, right: f121F(1) }], text: 'zero for t < 1, then f; starts at f(1) = 1.4546' },
    { title: '(u(t − 1) − u(t − 3)) f(t)', series: 'lib-c2' as const, parts: [pieces(() => 0, -1, 1, 2), pieces(f121F, 1, 3), pieces(() => 0, 3, 6, 2)], marks: [{ x: 1, left: 0, right: f121F(1) }, { x: 3, left: f121F(3), right: 0 }], text: 'equals f on (1, 3), ends at f(3) = 0.8603, zero after' },
    { title: 'u(t − 1) f(t − 1)', series: 'lib-c3' as const, parts: [pieces(() => 0, -1, 1, 2), pieces((t) => f121F(t - 1), 1, 6)], marks: [{ x: 1, left: 0, right: f121F(0) }], text: 'zero for t < 1, then the delayed graph; starts at f(0) = 1' },
  ]
  const frame = (yT: { v: number; label: string }[]) => <TickGrid xTicks={xT} yTicks={yT} xLabel="t" />
  return (
    <Fig
      id="f12-1"
      number="12.1"
      title="A unit step, a box, and three ways of using them as switches on the same function."
      note="The step and the box (top) act as switches when multiplied by a function (bottom). Only the shifted version u(t − 1) f(t − 1) starts at the value f(0); the other two start wherever f happens to be at t = 1."
    >
      <div className="space-y-5">
        <Panel title="(a) the unit step u(t − 1)">
          <Plane x={[-1, 6]} y={[-0.2, 1.4]} equal={false} bare aspect={0.3} maxHeight={170} label="Unit step u(t − 1) for t from −1 to 6: 0 for t < 1 and 1 for t > 1, with an open circle at (1, 0) and a filled circle at (1, 1). Very light dotted guide lines at t = 1 and t = 3 are not part of the graph.">
            {frame(ticks(0, 1, 0.5, 1))}
            <Guide x={1} from={-0.2} to={1.4} />
            <Guide x={3} from={-0.2} to={1.4} />
            <Curve pts={[[-1, 0], [1, 0]]} series="lib-c1" width={3} />
            <Curve pts={[[1, 1], [6, 1]]} series="lib-c1" width={3} />
            <JumpMark x={1} left={0} right={1} />
            <WideOnly min={420}>
              <PlaneText at={[3, 1.4]} anchor="start" offset={[6, 16]} className="fill-ink-muted text-[12px]">guides: not part of the graph</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
        <Panel title="(b) the box u(t − 1) − u(t − 3)">
          <Plane x={[-1, 6]} y={[-0.2, 1.4]} equal={false} bare aspect={0.3} maxHeight={170} label="Box u(t − 1) − u(t − 3) for t from −1 to 6: 1 on 1 < t < 3 and 0 elsewhere. Open circles at (1, 0) and (3, 1), filled circles at (1, 1) and (3, 0).">
            {frame(ticks(0, 1, 0.5, 1))}
            <Guide x={1} from={-0.2} to={1.4} />
            <Guide x={3} from={-0.2} to={1.4} />
            <Curve pts={[[-1, 0], [1, 0]]} series="lib-c1" width={3} />
            <Curve pts={[[1, 1], [3, 1]]} series="lib-c1" width={3} />
            <Curve pts={[[3, 0], [6, 0]]} series="lib-c1" width={3} />
            <JumpMark x={1} left={0} right={1} />
            <JumpMark x={3} left={1} right={0} />
          </Plane>
        </Panel>
        {sub.map((s, i) => (
          <Panel key={s.title} title={`(c${i + 1}) ${s.title}`} footer={s.text}>
            <Plane x={[-1, 6]} y={[-0.2, 1.8]} equal={false} bare aspect={0.3} maxHeight={190} label={`Switch ${s.title} for t from −1 to 6 (coloured) against the grey reference f(t) = 1 + 0.5 sin 2t: ${s.text}.`}>
              {frame(ticks(0, 1.5, 0.5, 1))}
              <Guide x={1} from={-0.2} to={1.8} />
              <Guide x={3} from={-0.2} to={1.8} />
              <Curve pts={ref} muted width={1.25} opacity={0.8} />
              {s.parts.map((p, j) => (
                <Curve key={j} pts={p} series={s.series} width={3} />
              ))}
              {s.marks.map((m) => (
                <JumpMark key={m.x} x={m.x} left={m.left} right={m.right} series={s.series} />
              ))}
            </Plane>
          </Panel>
        ))}
      </div>
      <LegendList>
        <LegendItem series="lib-c1">u(t − 1) f(t): switches f on at t = 1, starting at f(1) = 1.4546</LegendItem>
        <LegendItem series="lib-c2">(u(t − 1) − u(t − 3)) f(t): keeps f only on 1 &lt; t &lt; 3, ending at f(3) = 0.8603</LegendItem>
        <LegendItem series="lib-c3">u(t − 1) f(t − 1): the whole graph of f delayed by 1, starting at f(0) = 1</LegendItem>
        <MutedItem>thin grey: f(t) = 1 + 0.5 sin 2t; open circle: left limit, filled circle: right limit; very light dotted lines at t = 1 and t = 3 are not part of the graph</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f12-2 ───────────────────────── */

function F122Fig() {
  const ramps = useMemo(() => F122_H.map((h) => ({ h, pts: joinPieces([[[-0.5, 0], [0, 0]], sampleFn((t) => f122Ramp(h, t), 0, h, 40), [[h, 1], [1.5, 1]]]) })), [])
  const names = ['h = 1', 'h = 1/2', 'h = 1/4']
  const xT = ticks(-0.5, 1.5, 0.5, 1)
  return (
    <Fig
      id="f12-2"
      number="12.2"
      title="Unit-area boxes q_h become a spike while their running totals Q_h become the unit step."
      note="Top: dumping rates of the same total amount, 1, delivered over shorter and shorter times h. Bottom: the total dumped so far. The areas stay equal to 1 while the ramps steepen towards the unit step."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-8 @min-[32rem]:grid-cols-3 @min-[32rem]:gap-3">
          {ramps.map((r, i) => (
            <Panel key={r.h} title={names[i]}>
              <div className="space-y-4">
                <Plane x={[-0.5, 1.5]} y={[0, 4.5]} equal={false} bare aspect={0.9} maxHeight={240} label={`Box q_h for h = ${names[i].slice(4)}: height ${1 / r.h} on 0 < t < ${r.h}, zero elsewhere, with the region under it shaded and labelled area = 1. Horizontal axis t from −0.5 to 1.5, vertical axis 0 to 4.5 (the same in all three columns).`}>
                  <TickGrid xTicks={xT} yTicks={ticks(0, 4, 1)} />
                  <Poly pts={[[0, 0], [r.h, 0], [r.h, 1 / r.h], [0, 1 / r.h]]} series="lib-c1" opacity={0.2} width={2.5} />
                  <HLine y={0} dashed={false} width={1.5} />
                  <PlaneText at={i === 0 ? [r.h / 2, 0.5] : [r.h, 1 / r.h / 2]} anchor={i === 0 ? 'middle' : 'start'} offset={i === 0 ? [0, 4] : [6, 4]} className="fill-ink text-[12px]">area = 1</PlaneText>
                </Plane>
                <Plane x={[-0.5, 1.5]} y={[-0.1, 1.2]} equal={false} bare aspect={0.7} maxHeight={200} label={`Running total Q_h for h = ${names[i].slice(4)}: 0 for t < 0, the ramp t/h up to 1 at t = ${r.h}, then 1; the unit step u(t) is dashed grey.`}>
                  <TickGrid xTicks={xT} yTicks={ticks(0, 1, 0.5, 1)} xLabel="t" />
                  <Curve pts={joinPieces([[[-0.5, 0], [0, 0]], [[0, 1], [1.5, 1]]])} muted dashed width={1.5} />
                  <Curve pts={r.pts} series="lib-c2" width={3} />
                </Plane>
              </div>
            </Panel>
          ))}
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">q_h(t) = (1/h)(u(t) − u(t − h)): heights 1, 2, 4, area 1 each (top row, the same vertical scale)</LegendItem>
        <LegendItem series="lib-c2">Q_h(t) = t/h on 0 &lt; t &lt; h, 1 afterwards: the ramps steepen towards the unit step (bottom row)</LegendItem>
        <MutedItem dashed>dashed grey: the unit step u(t); as h → 0 the box tends to the delta function δ(t) and the ramp to u(t)</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f12-3 ───────────────────────── */

function F123Fig() {
  const xT = ticks(-2, 3, 1)
  const top = useMemo(() => [pieces(f123F, -2, 0, 100), pieces(f123F, 0, 2, 4), pieces(f123F, 2, 3.2, 100)], [])
  const bot = useMemo(() => [pieces(f123R, -2, 0, 100), pieces(f123R, 0, 2, 4), pieces(f123R, 2, 3.2, 100)], [])
  const lim = (j: (typeof F123_JUMPS)[number]) => ({ x: j.t, left: j.from, right: j.to })
  return (
    <Fig
      id="f12-3"
      number="12.3"
      title="The generalized derivative of a function with two jumps: ordinary slopes plus a delta spike at each jump."
      note="Top: f, with jumps of +2 at t = 0 and −2 at t = 2. Bottom: its generalized derivative; arrow heights are jump sizes, not function values."
    >
      <div className="space-y-5">
        <Panel title="f(t) = eᵗ for t < 0, 3 − t for 0 < t < 2, t² − 5 for t > 2">
          <Plane x={[-2, 3.2]} y={[-1.5, 5.5]} equal={false} bare aspect={0.6} maxHeight={320} label="The function f for t from −2 to 3.2, vertical range −1.5 to 5.5. It rises as e^t from 0.1353 at t = −2 to 1 at t = 0, jumps up by 2 to 3, falls linearly to 1 at t = 2, jumps down by 2 to −1, then rises as t² − 5 through 4 at t = 3. Open circles mark left limits, filled circles right limits; dotted lines at t = 0 and t = 2 link the jumps to the panel below.">
            <TickGrid xTicks={xT} yTicks={ticks(-1, 5, 1)} xLabel="t" />
            {F123_JUMPS.map((j) => (
              <Guide key={j.t} x={j.t} from={-1.5} to={5.5} />
            ))}
            {top.map((p, i) => (
              <Curve key={i} pts={p} series="lib-c1" width={3} />
            ))}
            {F123_JUMPS.map((j) => (
              <JumpMark key={j.t} {...lim(j)} series="lib-c1" />
            ))}
            <WideOnly min={420}>
              <PlaneText at={[0, 3]} anchor="start" offset={[10, -6]} className="fill-ink text-[12px]">jump +2 at t = 0</PlaneText>
              <PlaneText at={[2, -1]} anchor="start" offset={[10, 16]} className="fill-ink text-[12px]">jump −2 at t = 2</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
        <Panel title="f′(t) = regular part + 2δ(t) − 2δ(t − 2)">
          <Plane x={[-2, 3.2]} y={[-2.5, 6.5]} equal={false} bare aspect={0.6} maxHeight={320} label="The generalized derivative of f for t from −2 to 3.2, vertical range −2.5 to 6.5. Regular part: e^t on t < 0 (from 0.1353 to 1), the constant −1 on (0, 2) and 2t on (2, 3.2) (from 4 to 6.4). An upward arrow at t = 0 of height 2 is labelled 2δ(t); a downward arrow at t = 2 reaching −2 is labelled −2δ(t − 2). Arrow heights are the jump sizes.">
            <TickGrid xTicks={xT} yTicks={ticks(-2, 6, 1)} xLabel="t" />
            {F123_JUMPS.map((j) => (
              <Guide key={j.t} x={j.t} from={-2.5} to={6.5} />
            ))}
            {bot.map((p, i) => (
              <Curve key={i} pts={p} series="lib-c2" width={3} />
            ))}
            <Arrow from={[0, 0]} to={[0, 2]} series="lib-c3" width={3.25} />
            <Arrow from={[2, 0]} to={[2, -2]} series="lib-c3" width={3.25} />
            <PlaneText at={[0, 2]} anchor="start" offset={[10, 4]} series="lib-c3">2δ(t)</PlaneText>
            <PlaneText at={[2, -2]} anchor="start" offset={[10, 4]} series="lib-c3">−2δ(t − 2)</PlaneText>
          </Plane>
        </Panel>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">f(t) with jumps +2 at t = 0 (from 1 to 3) and −2 at t = 2 (from 1 to −1); open circle: left limit, filled circle: right limit</LegendItem>
        <LegendItem series="lib-c2">regular part of f′: eᵗ on t &lt; 0, −1 on (0, 2), 2t on (2, 3.2)</LegendItem>
        <LegendItem series="lib-c3">delta spikes 2δ(t) and −2δ(t − 2): arrow heights are the jump sizes</LegendItem>
        <MutedItem dashed>very light dotted lines link each jump to its arrow</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i12-1 ───────────────────────── */

function I121Fig() {
  const [s, setS] = useState<I121State>(I121_DEFAULT)
  const info = useMemo(() => i121Info(s), [s])
  const top = i121Top(s.h)
  const resp = useMemo(() => sampleFn((t) => boxResponse(s.h, s.k, t), 0, I121_T[1], 700), [s.h, s.k])
  const imp = useMemo(() => joinPieces([[[I121_T[0], 0], [0, 0]], sampleFn((t) => impulseResponse(s.k, t), 0, I121_T[1], 300)]), [s.k])
  const reset = () => setS(I121_DEFAULT)
  const xT = ticks(0, 5, 1)
  return (
    <Fig
      id="i12-1"
      number="12.4"
      kind="Interactive"
      title="Shrink the input box and watch the box response of x′ + kx turn into the impulse response e^(−kt)."
      note="Left: a unit-area dumping pulse of width h. Right: the amount present, compared with the response to an ideal instantaneous dump (dashed). The curves merge as kh becomes small."
    >
      <ControlGrid>
        <ClampField label="Box width h" unit="time" value={s.h} min={0.05} max={2} step={0.01} onChange={(v) => setS((o) => ({ ...o, h: v }))} format={(v) => fmt(v, 2)} />
        <ClampField label="Decay rate k" unit="1/time" value={s.k} min={0.1} max={3} step={0.1} onChange={(v) => setS((o) => ({ ...o, k: v }))} format={(v) => fmt(v, 1)} />
      </ControlGrid>
      <ToolRow>
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="@container mt-5">
        <div className="grid grid-cols-1 gap-6 @min-[40rem]:grid-cols-2">
          <Panel title="input q_h(t): a unit-area box">
            <Plane x={I121_T} y={[0, top]} equal={false} bare aspect={0.8} maxHeight={320} label={`Input box of width ${fmt(s.h, 2)} and height ${fmt(1 / s.h, 2)}, area 1, for t from −0.5 to 5; vertical range 0 to ${fmt(top, 1)}.`}>
              <TickGrid xTicks={ticks(0, 5, 1)} yTicks={ticks(0, Math.floor(top), top > 10 ? 5 : top > 4 ? 2 : 1)} xLabel="t" />
              <Poly pts={[[0, 0], [s.h, 0], [s.h, 1 / s.h], [0, 1 / s.h]]} series="lib-c1" opacity={0.25} width={2.5} />
              <PlaneText at={[s.h, 1 / s.h / 2]} anchor="start" offset={[8, 4]} className="fill-ink text-[12px]">area = 1</PlaneText>
            </Plane>
          </Panel>
          <Panel title="response x_h(t) and impulse response w(t)">
            <Plane x={I121_T} y={[-0.05, 1.1]} equal={false} bare aspect={0.8} maxHeight={320} label={`Box response x_h (solid) and impulse response e^(−kt) (dashed) for k = ${fmt(s.k, 1)}, h = ${fmt(s.h, 2)}, t from −0.5 to 5. The box response peaks at ${fmt(info.peak, 4)} at t = h; the gap to the impulse response at t = h is ${fmt(info.gap, 4)}.`}>
              <TickGrid xTicks={xT} yTicks={ticks(0, 1, 0.25, 2)} xLabel="t" />
              <Curve pts={imp} series="lib-c3" dashed width={2.25} />
              <Curve pts={[[I121_T[0], 0], ...resp]} series="lib-c2" width={3} />
              <SeriesDot at={[s.h, info.peak]} series="lib-c2" r={5.5} />
            </Plane>
          </Panel>
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">box q_h = 1/h on 0 &lt; t &lt; h (shaded, area 1)</LegendItem>
        <LegendItem series="lib-c2">box response x_h; the dot is (h, x_h(h))</LegendItem>
        <LegendItem series="lib-c3">impulse response w(t) = e^(−kt), dashed</LegendItem>
      </LegendList>
      {info.status ? alert(info.status) : null}
      <StatGrid cols={4}>
        <Stat label="peak x_h(h) = (1 − e^(−kh))/(kh)" value={fmt(info.peak, 4)} emphasis />
        <Stat label="tail coefficient C3 = (e^(kh) − 1)/(kh)" value={fmt(info.c3, 4)} />
        <Stat label="gap at t = h: (C3 − 1) e^(−kh)" value={fmt(info.gap, 4)} />
        <Stat label="product kh" value={fmt(info.kh, 2)} />
      </StatGrid>
      <Lines>
        <p className="text-ink-muted">For t &gt; h the response is C3 e^(−kt), so it is the impulse response times the constant C3 (C3 = {fmt(C3(s.h, s.k), 4)} here).</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f12-4 ───────────────────────── */

function F124Fig() {
  const xT = ticks(0, 3, 0.5, 1)
  const xTicks = [{ v: -0.3, label: '' }, ...xT]
  const v = useMemo(() => joinPieces([[[-0.3, 0], [0, 0]], sampleFn(f124V, 0, 3, 600)]), [])
  const w = useMemo(() => joinPieces([[[-0.3, 0], [0, 0]], sampleFn(f124W, 0, 3, 600)]), [])
  const envUp = useMemo(() => sampleFn((t) => 0.1 * Math.exp(-2 * t), 0, 3, 200), [])
  const envDn = useMemo(() => envUp.map(([t, y]) => [t, -y] as Pt), [envUp])
  return (
    <Fig
      id="f12-4"
      number="12.5"
      title="Step response and impulse response of 2x″ + 8x′ + 58x: the step response overshoots and settles, the impulse response starts with a corner and rings down."
      note="Top: response to a unit force switched on at t = 0. Bottom: response to a unit hammer blow at t = 0. Each turning point of the step response sits above a zero of the impulse response, because v′ = w."
    >
      <div className="space-y-5">
        <Panel title="step response v(t) = (1/58)(1 − e^(−2t)(cos 5t + 0.4 sin 5t))">
          <Plane x={[-0.3, 3]} y={[0, 0.025]} equal={false} bare aspect={0.5} maxHeight={300} label="Step response v(t) for t from −0.3 to 3, vertical range 0 to 0.025. It is 0 for t < 0, starts with zero slope, rises to a first maximum 0.022148 at t = π/5 = 0.6283 (overshoot 28.5%), and settles to the dashed line 1/58 = 0.017241. Dotted vertical lines mark the zeros of the impulse response, t = π/5, 2π/5, 3π/5 and 4π/5, where v has its turning points.">
            <TickGrid xTicks={xTicks} yTicks={ticks(0, 0.025, 0.005, 3)} xLabel="t" />
            {F124_ZEROS.map((z) => (
              <VLine key={z} x={z} dotted series="lib-ink" width={1} />
            ))}
            <HLine y={F124_EQ} dashed series="lib-ink" width={1.25} />
            <Curve pts={v} series="lib-c1" width={3} />
            <SeriesDot at={[F124_PEAK_T, F124_PEAK]} series="lib-c1" r={5.5} />
            <WideOnly min={420}>
              <PlaneText at={[F124_PEAK_T, F124_PEAK]} anchor="start" offset={[10, -8]} className="fill-ink text-[12px]">{`overshoot ${fmt(F124_OVERSHOOT_PCT, 1)}%`}</PlaneText>
              <PlaneText at={[3, F124_EQ]} anchor="end" offset={[-4, 16]} className="fill-ink-muted text-[12px]">1/58 = 0.0172</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
        <Panel title="impulse response w(t) = (1/10) e^(−2t) sin 5t">
          <Plane x={[-0.3, 3]} y={[-0.04, 0.07]} equal={false} bare aspect={0.5} maxHeight={300} label="Impulse response w(t) for t from −0.3 to 3, vertical range −0.04 to 0.07. It is 0 for t < 0 and continuous at 0, leaves the origin with slope 1/2 (a short tangent segment) and rings down inside the dashed envelope ±0.1 e^(−2t). Dotted vertical lines at its zeros t = π/5, 2π/5, 3π/5 and 4π/5 continue into the panel above.">
            <TickGrid xTicks={xTicks} yTicks={ticks(-0.04, 0.06, 0.02, 2)} xLabel="t" />
            {F124_ZEROS.map((z) => (
              <VLine key={z} x={z} dotted series="lib-ink" width={1} />
            ))}
            <Curve pts={envUp} muted dashed width={1.25} />
            <Curve pts={envDn} muted dashed width={1.25} />
            <HLine y={0} dashed={false} />
            <Curve pts={w} series="lib-c2" width={3} />
            <Segment a={[0, 0]} b={[0.08, 0.04]} className="stroke-ink" width={2} />
            <WideOnly min={420}>
              <PlaneText at={[0.08, 0.04]} anchor="start" offset={[8, -8]} className="fill-ink text-[12px]">slope jumps 0 → 1/2</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">step response v(t); first maximum (1 + e^(−2π/5))/58 = 0.022148 at t = π/5, overshoot 28.5% above the dashed equilibrium 1/58 = 0.017241</LegendItem>
        <LegendItem series="lib-c2">impulse response w(t) = v′(t); starts with slope 1/m = 1/2; the short black segment is its tangent at the origin</LegendItem>
        <MutedItem dashed>dashed: equilibrium (top) and envelope ±0.1 e^(−2t) (bottom); dotted verticals: zeros of w at t = π/5, 2π/5, 3π/5, 4π/5 = 0.628, 1.257, 1.885, 2.513</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f12-5 ───────────────────────── */

function F125Fig() {
  const t1 = 3 * PI
  const y = useMemo(() => joinPieces([[[-0.3, 0], [0, 0]], sampleFn(f125Y, 0, t1, 900)]), [t1])
  const v = useMemo(() => joinPieces([[[-0.3, 0], [0, 0]], sampleFn(f125V, 0, t1, 900)]), [t1])
  const d = useMemo(() => joinPieces([[[-0.3, 0], [F125_W, 0]], sampleFn(f125Delayed, F125_W, t1, 900)]), [t1])
  return (
    <Fig
      id="f12-5"
      number="12.6"
      title="A unit push lasting half a period leaves the undamped oscillator y″ + 4y swinging with amplitude 1/2, and the response is the difference of two step responses."
      note="Solid: response to a unit force acting for 0 < t < π/2. Dashed: the step response and the negated, delayed step response; their sum is the solid curve. After the push the mass oscillates with amplitude 1/2."
    >
      <Plane x={[-0.3, t1]} y={[-0.6, 0.6]} equal={false} bare aspect={0.5} maxHeight={380} label="Response of y″ + 4y to a unit force acting for 0 < t < π/2, for t from −0.3 to 3π, vertical range −0.6 to 0.6. The solid curve y is (1 − cos 2t)/4 during the push, reaching 1/2 with zero slope at t = π/2, and −(1/2) cos 2t afterwards, an oscillation of amplitude 1/2 with extremes −1/2 at π and 1/2 at 3π/2. Dashed: the step response v(t) = (1 − cos 2t)/4 oscillating between 0 and 0.5, and the negated delayed step response −v(t − π/2) oscillating between −0.5 and 0. The shaded strip marks the push.">
        <TickGrid xTicks={ticks(0, t1, PI / 2, 0, piLabel)} yTicks={ticks(-0.5, 0.5, 0.25, 2)} xLabel="t" />
        <Poly pts={[[0, -0.6], [F125_W, -0.6], [F125_W, 0.6], [0, 0.6]]} series="lib-ink" opacity={0.08} width={0} />
        <HLine y={0} dashed={false} />
        <Curve pts={v} series="lib-c2" dashed width={1.75} />
        <Curve pts={d} series="lib-c3" dashed width={1.75} />
        <Curve pts={y} series="lib-c1" width={3.25} />
        <SeriesDot at={[F125_W, 0.5]} series="lib-c1" r={5.5} />
        <SeriesDot at={[PI, -0.5]} series="lib-c1" r={5.5} />
        <SeriesDot at={[(3 * PI) / 2, 0.5]} series="lib-c1" r={5.5} />
        <WideOnly min={420}>
          <PlaneText at={[F125_W / 2, 0.6]} anchor="middle" offset={[0, 32]} className="fill-ink text-[12px]">push on</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">y(t) = (1/4)(1 − cos 2t) on [0, π/2], −(1/2) cos 2t afterwards (thick); dots at (π/2, 1/2), (π, −1/2), (3π/2, 1/2)</LegendItem>
        <LegendItem series="lib-c2">step response v(t) = (1/4)(1 − cos 2t) u(t), dashed</LegendItem>
        <LegendItem series="lib-c3">−v(t − π/2) = −(1/4)(1 + cos 2t) for t &gt; π/2, dashed</LegendItem>
        <MutedItem>shaded strip 0 &lt; t &lt; π/2: the push is on</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i12-2 ───────────────────────── */

function I122Fig() {
  const [s, setS] = useState<I122State>(I122_DEFAULT)
  const Te = snapT(s.T, s.delta)
  const model = useMemo(() => ({ ...s, T: Te }), [s, Te])
  const info = useMemo(() => i122Info(model), [model])
  const setT = (v: number) => setS((o) => ({ ...o, T: v }))
  const player = usePlayer(s.T, I122_T_MAX, 1.5, setT)
  const set = (k: 'a' | 'b') => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const exact = useMemo(() => sampleFn((t) => i122X(s.a, s.b, t), 0, I122_T_MAX, 400), [s.a, s.b])
  const steps = useMemo(() => (info.n > 0 ? riemannCurve(s.a, s.b, s.delta, info.n, Te) : []), [s.a, s.b, s.delta, info.n, Te])
  const contribs = useMemo(() => {
    const out: Pt[][] = []
    for (let k = 0; k < info.n; k++) out.push(contributionCurve(s.a, s.b, s.delta, k, I122_T_MAX, 8))
    return out
  }, [s.a, s.b, s.delta, info.n])
  const older = Math.max(0, info.n - I122_DRAW_LIMIT)
  const faded = joinPieces(contribs.slice(0, older))
  const recent = joinPieces(contribs.slice(older, Math.max(older, info.n - 1)))
  const newest = info.n > 0 ? contribs[info.n - 1] : []
  const fCurve = useMemo(() => sampleFn((t) => i122F(s.b, t), 0, I122_T_MAX, 400), [s.b])
  const topY = useMemo(() => {
    let m = 0.1
    for (const [, v] of exact) m = Math.max(m, v)
    for (const [, v] of steps) m = Math.max(m, v)
    return niceCeil(m * 1.08)
  }, [exact, steps])
  const bars = useMemo(() => Array.from({ length: info.n }, (_, k) => ({ x: (k + 0.5) * s.delta, h: i122F(s.b, k * s.delta), series: 'lib-c3' as const, opacity: 0.3 })), [info.n, s.b, s.delta])
  const cTop = 2 * s.delta * 1.1
  const reset = () => {
    player.stop()
    setS(I122_DEFAULT)
  }
  const xT = ticks(0, 12, 1)
  const stepForward = () => setS((o) => ({ ...o, T: Math.min(I122_T_MAX, snapT(o.T, o.delta) + o.delta) }))
  return (
    <Fig
      id="i12-2"
      number="12.7"
      kind="Interactive"
      title="Build the convolution integral slice by slice: each slice of input lays down a scaled, delayed copy of the weight function, and the copies add up to the response."
      note="Bottom: the input rate and its slices. Middle: what each slice contributes as it decays. Top: the running total (steps) and the exact convolution integral (dashed). Shrinking the step size makes the sum approach the integral."
    >
      <ControlGrid>
        <ClampField label="Decay rate a" unit="1/time" value={s.a} min={0.1} max={3} step={0.1} onChange={set('a')} format={(v) => fmt(v, 1)} />
        <ClampField label="Seasonal frequency b" unit="rad/time" value={s.b} min={0} max={4} step={0.1} onChange={set('b')} format={(v) => fmt(v, 1)} />
        <SelectField
          label="Step size Δ"
          value={String(I122_DELTAS.indexOf(s.delta as (typeof I122_DELTAS)[number]))}
          onChange={(v) => setS((o) => ({ ...o, delta: I122_DELTAS[Number(v)] }))}
          options={I122_DELTA_LABELS.map((l, i) => ({ value: String(i), label: l }))}
        />
        <ClampField label="Time T" value={Te} min={0} max={I122_T_MAX} step={s.delta} onChange={setT} format={(v) => fmtTrim(v, 5)} />
      </ControlGrid>
      <ToolRow>
        <ActionButton onClick={stepForward} disabled={Te >= I122_T_MAX - 1e-9}>
          Step forward (one more slice)
        </ActionButton>
        <PlayButton playing={player.playing} onClick={player.toggle} />
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-5 space-y-5">
        <Panel title="running total S(t) (steps) and the exact convolution x(t) (dashed)">
          <Plane x={[0, I122_T_MAX]} y={[0, topY]} equal={false} bare aspect={0.4} maxHeight={280} label={`Top panel, t from 0 to 12. Running total of the slices up to T = ${fmtTrim(Te, 5)} (steps) and the exact convolution x(t) (dashed). At T: S = ${fmt(info.S, 4)}, x = ${fmt(info.x, 4)}.`}>
            <TickGrid xTicks={xT} yTicks={ticks(0, topY, topY / 4, topY < 4 ? 2 : 1)} xLabel="t" />
            <Curve pts={exact} series="lib-c2" dashed width={2.25} />
            <Curve pts={steps} series="lib-c1" width={2.75} />
            <VLine x={Te} dotted series="lib-ink" />
          </Plane>
        </Panel>
        <Panel title="contribution of each slice: f(τ_k) Δ e^(−a(t − τ_k)), newest highlighted">
          <Plane x={[0, I122_T_MAX]} y={[0, cTop]} equal={false} bare aspect={0.3} maxHeight={200} label={`Middle panel, t from 0 to 12: the ${info.n} scaled and delayed copies of the weight function, one per slice; the newest is highlighted.`}>
            <TickGrid xTicks={xT} yTicks={ticks(0, cTop, cTop / 2, 2)} />
            {faded.length ? <Curve pts={faded} muted width={0.75} opacity={0.35} /> : null}
            {recent.length ? <Curve pts={recent} muted width={1} opacity={0.85} /> : null}
            {newest.length ? <Curve pts={newest} series="lib-c4" width={2.5} /> : null}
            <VLine x={Te} dotted series="lib-ink" />
          </Plane>
        </Panel>
        <Panel title="input f(t) = 1 + cos(bt) and its sampled slices">
          <Plane x={[0, I122_T_MAX]} y={[0, 2.2]} equal={false} bare aspect={0.3} maxHeight={200} label={`Bottom panel, t from 0 to 12: the input f(t) = 1 + cos(${fmt(s.b, 1)}t) with bars of width ${fmtTrim(s.delta, 5)} at the ${info.n} sampled slices up to T.`}>
            <TickGrid xTicks={xT} yTicks={ticks(0, 2, 1)} xLabel="t" />
            <Bars items={bars} width={s.delta} />
            <Curve pts={fCurve} series="lib-c3" width={2.25} />
            <VLine x={Te} dotted series="lib-ink" />
          </Plane>
        </Panel>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">S(t): the sum of the slice contributions (steps)</LegendItem>
        <LegendItem series="lib-c2">exact convolution x(t) = (1 − e^(−at))/a + (a cos bt + b sin bt − a e^(−at))/(a² + b²), dashed</LegendItem>
        <LegendItem series="lib-c3">input f(t) with the sampled slices as bars</LegendItem>
        <LegendItem series="lib-c4">the newest slice&apos;s contribution; older ones thin grey</LegendItem>
        <MutedItem dashed>dotted vertical line: the time T</MutedItem>
      </LegendList>
      {info.n === 0 ? alert('no input delivered yet') : null}
      {older > 0 ? alert(`older slices drawn faded (the ${older} oldest of ${info.n} are faint; the sum S always uses all ${info.n} slices)`) : null}
      <StatGrid cols={3}>
        <Stat label="number of slices n" value={String(info.n)} />
        <Stat label="first deposit f(0) Δ" value={fmt(info.first, 4)} />
        <Stat label="Riemann sum S(T)" value={fmt(info.S, 4)} emphasis />
        <Stat label="exact convolution x(T)" value={fmt(info.x, 4)} />
        <Stat label="error S(T) − x(T)" value={fmt(info.error, 4)} />
        <Stat label={s.b === 0 ? 'steady-state phase lag arctan(b/a)/b (limit 1/a at b = 0)' : 'steady-state phase lag arctan(b/a)/b'} value={fmt(info.lag, 4)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch12Visual({ id }: { id: string }) {
  switch (id) {
    case 'f12-1':
      return <F121Fig />
    case 'f12-2':
      return <F122Fig />
    case 'f12-3':
      return <F123Fig />
    case 'i12-1':
      return <I121Fig />
    case 'f12-4':
      return <F124Fig />
    case 'f12-5':
      return <F125Fig />
    case 'i12-2':
      return <I122Fig />
    default:
      return null
  }
}
