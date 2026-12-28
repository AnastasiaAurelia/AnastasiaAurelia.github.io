import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { LegendItem, Plane, PlaneText, Ring, Segment, Arrow, fmt, type Series } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn, type Pt } from '@/components/library/plot-kit'
import { Bars, ClampField, Fig, LegendList, Lines, MutedItem, OnOff, Panel, PanelGrid, SelectField, SeriesDot, ToolRow, WideOnly, piLabel, ticks } from './shared'
import { niceCeil } from './math-ch08'
import { sig4 } from './math-ch10'
import {
  F111_N,
  F113_N,
  F114_N,
  F114_W0,
  FOURIER,
  FOURIER_ORDER,
  GIBBS_LIMIT,
  I111_DEFAULT,
  I111_N_BARS,
  I112_BARS,
  I112_DEFAULT,
  I112_INPUTS,
  TWO_PI,
  amplitude,
  f111Peak,
  f112A,
  f112AS,
  f112B,
  f112BS,
  f112C,
  f112CS,
  f112D,
  f112DS,
  f113Saw10,
  f114Coef,
  f114Gain,
  f114In,
  f114Out,
  f114Xsp,
  i111Info,
  i112GainCurve,
  i112Model,
  i112Response,
  logFrac,
  partialSum,
  piecewise,
  sq,
  type FourierKey,
  type I112Input,
  type I112State,
  type Pieces,
} from './math-ch11'

const PI = Math.PI
const SER = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const
const alert = (text: string) => (
  <p role="status" className="mt-4 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
    {text}
  </p>
)
/** x ticks at multiples of π/2 on [from, to] labelled only at multiples of π (quarter-turn gridlines stay unlabelled). */
const piTicks = (from: number, to: number) => ticks(from, to, PI / 2, 0, (v) => (Math.abs(v / PI - Math.round(v / PI)) < 1e-9 ? piLabel(v) : ''))
const yTicksFor = (lo: number, hi: number, step: number) => {
  const out: { v: number; label: string }[] = []
  for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + 1e-9; v += step) out.push({ v: Number(v.toFixed(10)), label: fmt(v, step < 1 ? 1 : 0) })
  return out
}

/** A piecewise function drawn as smooth pieces plus dashed vertical jump segments (the jumps are not part of the graph). */
function PiecesLayer({ p, series, muted, width = 2, opacity, scale = 1 }: { p: Pieces; series?: Series | 'lib-ink'; muted?: boolean; width?: number; opacity?: number; scale?: number }) {
  return (
    <>
      {p.jumps.map(([x, a, b]) => (
        <Segment key={`j${x}`} a={[x, a * scale]} b={[x, b * scale]} dashed width={1.1} />
      ))}
      {p.pieces.map((pts, i) => (
        <Curve key={i} pts={scale === 1 ? pts : pts.map(([x, y]) => [x, y * scale] as Pt)} series={series} muted={muted} width={width} opacity={opacity} />
      ))}
    </>
  )
}

/* ───────────────────────── f11-1 ───────────────────────── */

function F111Fig() {
  const wave = useMemo(() => piecewise(sq, TWO_PI, [0, PI], -TWO_PI, TWO_PI, 4), [])
  const sums = useMemo(() => F111_N.map((N) => ({ N, pts: sampleFn((t) => partialSum(FOURIER.square, N, t), -TWO_PI, TWO_PI, 2000), peak: f111Peak(N) })), [])
  const xT = piTicks(-TWO_PI, TWO_PI)
  const yT = yTicksFor(-1.4, 1.4, 0.5)
  const peakText = (N: number, v: number) => (N === 1 ? '4/π = 1.273' : fmt(v, 3))
  return (
    <Fig
      id="f11-1"
      number="11.1"
      title="Partial sums of the square-wave Fourier series with highest harmonic N = 1, 3, 9 and 33 close in on the square wave, except for a spike next to each jump."
      note="Partial sums S_N of the Fourier series (11.3) of the square wave (grey). Only odd harmonics occur. More terms flatten the plateaus, but the first peak next to each jump stays near 1.18 while moving towards the jump."
    >
      <div className="space-y-5">
        {sums.map((s, i) => (
          <Panel key={s.N} title={`N = ${s.N}`}>
            <Plane x={[-TWO_PI, TWO_PI]} y={[-1.4, 1.4]} equal={false} bare aspect={0.3} maxHeight={200} label={`Partial sum S_${s.N} of the square-wave series for t from −2π to 2π against the square wave (grey, jumps dashed). Its first maximum right of 0 is ${fmt(s.peak[1], 4)} at t = ${fmt(s.peak[0], 4)}. It equals 0 at the jumps t = 0 and t = π (open circles). A dashed line marks the Gibbs limit 1.179.`}>
              <TickGrid xTicks={xT} yTicks={yT} xLabel="t" />
              <HLine y={GIBBS_LIMIT} dashed series="lib-ink" width={1} />
              <PiecesLayer p={wave} muted width={2.25} />
              <Curve pts={s.pts} series="lib-c1" width={2.25} />
              <Ring at={[0, 0]} series="lib-ink" r={4.5} width={1.75} />
              <Ring at={[PI, 0]} series="lib-ink" r={4.5} width={1.75} />
              <SeriesDot at={s.peak} series="lib-c2" r={5} />
              <WideOnly min={460}>
                <PlaneText at={s.peak} anchor="start" offset={[10, i === 0 ? -6 : -12]} series="lib-c2">{peakText(s.N, s.peak[1])}</PlaneText>
                {i === 0 ? <PlaneText at={[PI, 0]} anchor="start" offset={[8, 18]} className="fill-ink text-[12px]">S_N = 0 at the jumps</PlaneText> : null}
                {i === 3 ? <PlaneText at={[TWO_PI, GIBBS_LIMIT]} anchor="end" offset={[-4, -16]} className="fill-ink-muted text-[12px]">Gibbs limit 1.179</PlaneText> : null}
              </WideOnly>
            </Plane>
          </Panel>
        ))}
      </div>
      <LegendList>
        <MutedItem>square wave sq(t) (grey; the vertical jump segments are dashed and not part of the function)</MutedItem>
        <LegendItem series="lib-c1">partial sum S_N(t) = (4/π) Σ over odd n ≤ N of sin(nt)/n</LegendItem>
        <LegendItem series="lib-c2">first maximum right of 0: (π/2, 1.2732) for N = 1, (0.7854, 1.2004) for N = 3, (0.3142, 1.1823) for N = 9, (0.0924, 1.1793) for N = 33</LegendItem>
        <MutedItem dashed>dashed horizontal line: Gibbs limit 1.179 = (2/π) Si(π); open circles: S_N = 0 at the jumps t = 0 and t = π</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f11-2 ───────────────────────── */

interface Rel {
  title: string
  f: (t: number) => number
  s: (t: number) => number
  period: number
  phases: number[]
  x: [number, number]
  series: string
  mid: number
}
const RELATIVES: Rel[] = [
  { title: 'sq(t)', f: f112A, s: f112AS, period: TWO_PI, phases: [0, PI], x: [-TWO_PI, TWO_PI], series: '(4/π)(sin t + sin 3t/3 + sin 5t/5 + …)', mid: 0 },
  { title: '(1 + sq t)/2', f: f112B, s: f112BS, period: TWO_PI, phases: [0, PI], x: [-TWO_PI, TWO_PI], series: '1/2 + (2/π)(sin t + sin 3t/3 + …)', mid: 0.5 },
  { title: 'sq(πt)', f: f112C, s: f112CS, period: 2, phases: [0, 1], x: [-2, 2], series: '(4/π)(sin πt + sin 3πt/3 + …)', mid: 0 },
  { title: 'sq(t + π/2)', f: f112D, s: f112DS, period: TWO_PI, phases: [PI / 2, (3 * PI) / 2], x: [-TWO_PI, TWO_PI], series: '(4/π)(cos t − cos 3t/3 + cos 5t/5 − …)', mid: 0 },
]

function F112Fig() {
  const data = useMemo(
    () =>
      RELATIVES.map((r) => ({
        ...r,
        p: piecewise(r.f, r.period, r.phases, r.x[0], r.x[1], 4),
        sum: sampleFn(r.s, r.x[0], r.x[1], 1200),
      })),
    [],
  )
  const ghost = useMemo(() => piecewise(sq, TWO_PI, [0, PI], -TWO_PI, TWO_PI, 4), [])
  const yT = yTicksFor(-1.4, 2.4, 1)
  return (
    <Fig
      id="f11-2"
      number="11.2"
      title="Vertical shifts and scalings change only the constant term and the size of the coefficients; time scaling changes the frequencies; a time shift changes sines into cosines."
      note="Four relatives of the square wave and their Fourier series. Vertical changes touch only the constant term or the overall scale; compressing time multiplies every frequency by π; shifting time turns the sine series into a cosine series with the same amplitudes 4/(nπ)."
    >
      <PanelGrid>
        {data.map((r, i) => (
          <Panel key={r.title} title={r.title} footer={<span>{r.series}</span>}>
            <Plane x={r.x} y={[-1.4, 2.4]} equal={false} bare aspect={0.8} maxHeight={300} label={`${r.title} drawn over three periods, vertical range −1.4 to 2.4, with its partial sum through n = 9 (thin). The series is ${r.series}. The partial sum passes through the midpoint ${r.mid} of every jump.${i === 1 ? ' A light dashed copy of sq(t) shows the construction: raise by 1, then halve.' : ''}${i === 3 ? ' A light dashed copy of sq(t) and an arrow of length π/2 show the shift left by π/2.' : ''}`}>
              <TickGrid xTicks={i === 2 ? ticks(-2, 2, 0.5, 1) : piTicks(-TWO_PI, TWO_PI)} yTicks={yT} />
              {i === 1 || i === 3 ? <PiecesLayer p={ghost} muted width={1.5} opacity={0.55} /> : null}
              <PiecesLayer p={r.p} series="lib-c1" width={3} />
              <Curve pts={r.sum} series="lib-c2" width={1.5} />
              {i === 1 ? (
                <>
                  <Arrow from={[PI / 4, 1]} to={[PI / 4, 2]} muted width={1.75} />
                  <Arrow from={[(3 * PI) / 4, 2]} to={[(3 * PI) / 4, 1]} muted width={1.75} />
                  <WideOnly min={300}>
                    <PlaneText at={[PI / 2, 2.4]} anchor="middle" offset={[0, 14]} className="fill-ink text-[12px]">raise by 1, then halve</PlaneText>
                  </WideOnly>
                </>
              ) : null}
              {i === 3 ? (
                <>
                  <Arrow from={[0, 1.8]} to={[-PI / 2, 1.8]} muted width={1.75} />
                  <WideOnly min={300}>
                    <PlaneText at={[-PI / 4, 1.8]} anchor="middle" offset={[0, -8]} className="fill-ink text-[12px]">shift left π/2</PlaneText>
                  </WideOnly>
                </>
              ) : null}
            </Plane>
          </Panel>
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">the function (thick)</LegendItem>
        <LegendItem series="lib-c2">partial sum through n = 9 of the printed series (thin); it passes through the midpoints of the jumps (0, 1/2, 0, 0)</LegendItem>
        <MutedItem dashed>light dashed copy of sq(t) in the second and fourth panels, with arrows for the construction; jumps are dashed vertical segments</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f11-3 ───────────────────────── */

function F113Fig() {
  const saw = useMemo(() => piecewise(FOURIER.sawtooth.profile, TWO_PI, [PI], -3 * PI, 3 * PI, 2), [])
  const s10 = useMemo(() => sampleFn(f113Saw10, -3 * PI, 3 * PI, 1500), [])
  const right = useMemo(() => F113_N.map((N) => ({ N, pts: sampleFn((t) => partialSum(FOURIER.square, N, t), -0.3, 1, 1600), peak: [PI / (N + 1), partialSum(FOURIER.square, N, PI / (N + 1))] as Pt })), [])
  const ends = saw.pieces.flatMap((p) => [p[0], p[p.length - 1]])
  const labels = ['N = 9: 1.182 at 0.314', 'N = 33: 1.179 at 0.092', 'N = 99: 1.179 at 0.031']
  return (
    <Fig
      id="f11-3"
      number="11.3"
      title="A Fourier series converges to the midpoint of each jump, and near a jump its partial sums overshoot by the same amount however many terms are taken."
      note="Left: the sawtooth t on (−π, π), its partial sum S_10, and the limit of the series, which takes the midpoint value 0 at every jump. Right: near the jump of the square wave the peaks of S_9, S_33 and S_99 move towards t = 0 but all stay near 1.179, about 9% of the jump above 1."
    >
      <PanelGrid>
        <Panel title="sawtooth and S_10">
          <Plane x={[-3 * PI, 3 * PI]} y={[-3.6, 3.6]} equal={false} bare aspect={0.85} maxHeight={340} label="Sawtooth f(t) = t on (−π, π) with period 2π, drawn as three segments of slope 1 with open circles at both ends, for t from −3π to 3π. Filled dots at (−3π, 0), (−π, 0), (π, 0) and (3π, 0) show that the series converges to 0, the midpoint, at every jump. The thin partial sum S_10 oscillates around the sawtooth and passes through 0 at the jumps.">
            <TickGrid xTicks={ticks(-3 * PI, 3 * PI, PI, 0, piLabel)} yTicks={yTicksFor(-3.6, 3.6, 1)} xLabel="t" />
            <Curve pts={s10} series="lib-c2" width={1.5} />
            {saw.pieces.map((p, i) => (
              <Curve key={i} pts={p} series="lib-c1" width={3} />
            ))}
            {saw.jumps.map(([x, a, b]) => (
              <Segment key={x} a={[x, a]} b={[x, b]} dashed width={1.1} />
            ))}
            {ends.map(([x, y], i) => (
              <Ring key={i} at={[x, y]} series="lib-c1" r={4.5} width={1.75} />
            ))}
            {[-3 * PI, -PI, PI, 3 * PI].map((x) => (
              <SeriesDot key={x} at={[x, 0]} series="lib-c3" r={5.5} />
            ))}
            <WideOnly min={440}>
              <PlaneText at={[PI, 0]} anchor="start" offset={[8, -12]} series="lib-c3">series converges to 0 = midpoint</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
        <Panel title="Gibbs overshoot of the square wave, near t = 0">
          <Plane x={[-0.3, 1]} y={[0.6, 1.3]} equal={false} bare aspect={0.85} maxHeight={340} label="Partial sums S_9, S_33 and S_99 of the square-wave series for t from −0.3 to 1, vertical range 0.6 to 1.3, clipped at the bottom. Peak dots at (0.3142, 1.1823), (0.0924, 1.1793) and (0.0314, 1.1790). A dashed line at 1.179 = (2/π) Si(π) and the square-wave value 1 (grey, with a dashed jump line at t = 0) are drawn for reference.">
            <TickGrid xTicks={ticks(-0.3, 1, 0.1, 1)} yTicks={ticks(0.6, 1.3, 0.1, 1)} xLabel="t" />
            <Segment a={[0, 0.6]} b={[0, 1]} dashed width={1.25} />
            <Curve pts={[[0, 1], [1, 1]]} muted width={2.25} />
            <HLine y={GIBBS_LIMIT} dashed series="lib-ink" width={1.25} />
            {right.map((r, i) => (
              <Curve key={r.N} pts={r.pts} series={SER[i]} width={2} />
            ))}
            {right.map((r, i) => (
              <SeriesDot key={r.N} at={r.peak} series={SER[i]} r={5} />
            ))}
            <WideOnly min={440}>
              {labels.map((l, i) => (
                <PlaneText key={l} at={[0.4, 1.285 - i * 0.04]} anchor="start" offset={[0, -2]} series={SER[i]}>{l}</PlaneText>
              ))}
              <PlaneText at={[1, GIBBS_LIMIT]} anchor="end" offset={[-2, 16]} className="fill-ink text-[12px]">(2/π) Si(π) = 1.179</PlaneText>
              <PlaneText at={[-0.3, 1]} anchor="start" offset={[4, -6]} className="fill-ink-muted text-[12px]">sq = 1</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">left: sawtooth f(t) = t on (−π, π), open circles at the segment ends</LegendItem>
        <LegendItem series="lib-c2">left: S_10(t) = 2 Σ (−1)^(n+1) sin(nt)/n (thin)</LegendItem>
        <LegendItem series="lib-c3">left: the series converges to 0 = midpoint at every jump (dots); right: S_99</LegendItem>
        <LegendItem series="lib-c1">right: S_9, peak 1.182 at t = 0.314</LegendItem>
        <LegendItem series="lib-c2">right: S_33, peak 1.179 at t = 0.092</LegendItem>
        <MutedItem dashed>right: dashed line y = 1.179 = (2/π) Si(π); grey: the square wave, value 1 for t &gt; 0 (curves are clipped at y = 0.6)</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i11-1 ───────────────────────── */

function I111Fig() {
  const [s, setS] = useState(I111_DEFAULT)
  const fn = FOURIER[s.fn]
  const info = useMemo(() => i111Info(s.fn, s.N), [s.fn, s.N])
  const wave = useMemo(() => piecewise(fn.profile, TWO_PI, fn.phases, -TWO_PI, TWO_PI, 100), [fn])
  const sum = useMemo(() => sampleFn((t) => partialSum(fn, s.N, t), -TWO_PI, TWO_PI, 1600), [fn, s.N])
  const err = useMemo(() => sum.map(([t, v]) => [t, fn.profile(t) - v] as Pt), [sum, fn])
  const errHalf = useMemo(() => {
    let m = 0
    for (const [, v] of err) if (Number.isFinite(v)) m = Math.max(m, Math.abs(v))
    return niceCeil(Math.max(1e-3, m * 1.1))
  }, [err])
  const bars = useMemo(() => Array.from({ length: I111_N_BARS }, (_, i) => ({ n: i + 1, v: amplitude(fn, i + 1) })), [fn])
  const barTop = niceCeil(Math.max(1e-3, Math.max(...bars.map((b) => b.v)) * 1.1))
  const yStep = s.fn === 'sawtooth' ? 1 : s.fn === 'parabola' ? 2 : s.fn === 'triangle' ? 1 : 0.5
  const xT = piTicks(-TWO_PI, TWO_PI)
  const reset = () => setS(I111_DEFAULT)
  const rmsText = info.rms === 0 ? '0.0000' : sig4(info.rms)
  const jumpText = fmt(fn.jump, 4)
  return (
    <Fig
      id="i11-1"
      number="11.4"
      kind="Interactive"
      title="Build a periodic function from its Fourier series one harmonic at a time and watch how fast the partial sum converges."
      note="Choose a function and the number of harmonics N. The partial sum S_N (coloured) approaches the function (grey); the bars show the amplitudes of the harmonics. Jumps make the amplitudes decay like 1/n and leave a Gibbs overshoot of about 9% of the jump."
    >
      <ControlGrid>
        <SelectField label="Function" value={s.fn} onChange={(v) => setS((o) => ({ ...o, fn: v as FourierKey }))} options={FOURIER_ORDER.map((k) => ({ value: k, label: FOURIER[k].name }))} />
        <ClampField label="Highest harmonic N" value={s.N} min={1} max={99} step={1} onChange={(v) => setS((o) => ({ ...o, N: Math.round(v) }))} format={(v) => fmt(v, 0)} />
      </ControlGrid>
      <ToolRow>
        <OnOff label="Show error curve" value={s.error} onChange={(v) => setS((o) => ({ ...o, error: v }))} />
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-5 space-y-5">
        <Panel title="function and partial sum S_N">
          <Plane x={[-TWO_PI, TWO_PI]} y={fn.y} equal={false} bare aspect={0.42} maxHeight={300} label={`${fn.name} (grey) and its partial sum S_${s.N} (coloured) for t from −2π to 2π, vertical range ${fn.y[0]} to ${fn.y[1]}.${info.peak ? ` The highest point of S_${s.N} next to the jump is ${fmt(info.peak[1], 4)} at t = ${fmt(info.peak[0], 4)}.` : ' The function is continuous: no jump, no Gibbs overshoot.'}`}>
            <TickGrid xTicks={xT} yTicks={yTicksFor(fn.y[0], fn.y[1], yStep)} xLabel="t" />
            <PiecesLayer p={wave} muted width={2.5} />
            <Curve pts={sum} series="lib-c1" width={2.25} />
            {info.peak ? <SeriesDot at={info.peak} series="lib-c4" r={5.5} /> : null}
          </Plane>
        </Panel>
        {s.error ? (
          <Panel title="error f − S_N">
            <Plane x={[-TWO_PI, TWO_PI]} y={[-errHalf, errHalf]} equal={false} bare aspect={0.3} maxHeight={200} label={`Error f − S_${s.N} for t from −2π to 2π, vertical range ±${errHalf}.`}>
              <TickGrid xTicks={xT} yTicks={yTicksFor(-errHalf, errHalf, errHalf / 2)} xLabel="t" />
              <HLine y={0} dashed={false} />
              <Curve pts={err} series="lib-c2" width={2} />
            </Plane>
          </Panel>
        ) : null}
        <Panel title="amplitudes √(a_n² + b_n²) of the harmonics n = 1 … 40 (grey bars: not yet included, n > N)">
          <Plane x={[0, I111_N_BARS + 1]} y={[0, barTop]} equal={false} aspect={0.3} maxHeight={200} tickStep={[5, barTop / 2]} axisLabels={['n', '']} label={`Bar chart of the harmonic amplitudes for n = 1 to 40; bars for n up to ${s.N} are coloured, later bars are grey. The first amplitude is ${fmt(bars[0].v, 4)}.`}>
            <Bars items={bars.map((b) => ({ x: b.n, h: b.v, series: 'lib-c3' as const, muted: b.n > s.N, opacity: b.n > s.N ? 0.3 : 0.9 }))} width={0.7} />
          </Plane>
        </Panel>
      </div>
      <LegendList>
        <MutedItem>{fn.name} (grey, jumps dashed)</MutedItem>
        <LegendItem series="lib-c1">partial sum S_N = a₀/2 + Σ (a_n cos nt + b_n sin nt) up to n = N</LegendItem>
        <LegendItem series="lib-c2">error f − S_N (when shown)</LegendItem>
        <LegendItem series="lib-c3">amplitudes of the harmonics</LegendItem>
        {fn.hasJump ? <LegendItem series="lib-c4">dot: the highest point of S_N next to the jump</LegendItem> : null}
      </LegendList>
      {info.evenZero ? alert('even harmonics are zero for this function: S_N equals S_(N−1)') : null}
      {!fn.hasJump ? alert('continuous function: no jump, no Gibbs overshoot') : null}
      <StatGrid cols={3}>
        <Stat label={`rms error rms_N (N = ${s.N})`} value={rmsText} emphasis />
        {info.peak && info.overshoot !== null && info.overshootPct !== null ? (
          <>
            <Stat label={`peak of S_${s.N}`} value={`${fmt(info.peak[1], 4)} at t = ${fmt(info.peak[0], 4)}`} />
            <Stat label="overshoot above the plateau" value={`${fmt(info.overshoot, 4)} (${fmt(info.overshootPct, 1)}% of the jump ${jumpText})`} />
          </>
        ) : null}
      </StatGrid>
      <Lines>
        <p>
          First nonzero coefficients:{' '}
          {info.coefficients.map((c, i) => (
            <span key={c.label}>
              {i > 0 ? ', ' : ''}
              {c.label} = {fmt(c.value, 4)}
            </span>
          ))}
          {fn.c0 !== 0 ? <span>; a₀/2 = {fmt(fn.c0, 4)}</span> : null}
        </p>
        <p className="text-ink-muted">rms_N = √(mean square − (a₀/2)² − ½ Σ_(n ≤ N) (a_n² + b_n²)) from (11.7); the mean square of this function is {fmt(fn.M2, 4)}.</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f11-4 ───────────────────────── */

const LOG_TICKS = [0.01, 0.1, 1, 10, 100]
/** Right-hand logarithmic axis labels drawn inside a plane whose y range is [0, top]. */
function LogAxisLabels({ top, xRight }: { top: number; xRight: number }) {
  return (
    <>
      {LOG_TICKS.map((g) => (
        <PlaneText key={g} at={[xRight, top * logFrac(g)]} anchor="end" offset={[-3, g === 0.01 ? -4 : 4]} className="fill-ink-muted text-[11px]">{String(g)}</PlaneText>
      ))}
    </>
  )
}
/** Gain curve on the log axis: points with gain above 100 are dropped (no line to infinity), below 0.01 they fall off the bottom. */
const logCurve = (gain: (w: number) => number | null, top: number, wMax: number): Pt[] =>
  sampleFn((w) => {
    const g = gain(w)
    return g === null || g > 100 ? Number.NaN : top * logFrac(g)
  }, 0, wMax, 1500)

function F114Fig() {
  const inBars = F114_N.map((n) => ({ n, v: f114In(n) }))
  const outBars = F114_N.map((n) => ({ n, v: f114Out(n), anti: f114Coef(n) < 0 }))
  const top = 0.3
  const gain = useMemo(() => logCurve((w) => f114Gain(w), top, 12), [])
  const wave = useMemo(() => piecewise(sq, TWO_PI, [0, PI], 0, TWO_PI, 4), [])
  const resp = useMemo(() => sampleFn((t) => f114Xsp(t) * 3, 0, TWO_PI, 800), [])
  const xT = ticks(0, 12, 1)
  return (
    <Fig
      id="f11-4"
      number="11.5"
      title="An undamped oscillator with natural frequency √26 picks the fifth harmonic out of a square-wave push."
      note="Left: amplitudes of the harmonics of the square-wave input. Right: amplitudes of the steady periodic response of x″ + 26x = sq(t); the gain curve behind them peaks at the natural frequency √26, so the fifth harmonic, a fifth as large as the fundamental in the input, is five times larger than the fundamental in the output."
    >
      <PanelGrid>
        <Panel title="input amplitudes 4/(nπ)">
          <Plane x={[0, 12]} y={[0, 1.4]} equal={false} bare aspect={0.8} maxHeight={320} label="Bar chart of the amplitudes of the square-wave harmonics at n = 1, 3, 5, 7, 9, 11: 1.273, 0.424, 0.255, 0.182, 0.141 and 0.116. Horizontal axis frequency 0 to 12, vertical axis 0 to 1.4.">
            <TickGrid xTicks={xT} yTicks={ticks(0, 1.4, 0.2, 1)} xLabel="frequency n" />
            <Bars items={inBars.map((b) => ({ x: b.n, h: b.v, series: 'lib-c1' as const }))} width={0.7} />
          </Plane>
        </Panel>
        <Panel title="output amplitudes |4/(π n (26 − n²))| and gain">
          <Plane x={[0, 12]} y={[0, top]} equal={false} bare aspect={0.8} maxHeight={320} label="Bar chart of the amplitudes of the steady periodic response of x″ + 26x = sq(t) at n = 1, 3, 5, 7, 9, 11: 0.0509, 0.0250, 0.2546, 0.0079, 0.0026 and 0.0012, with the bars for n = 7, 9 and 11 in antiphase. Behind the bars, on a logarithmic axis from 0.01 to 100 on the right, the grey gain curve 1/|26 − Ω²| peaks at the natural frequency √26 = 5.099 (dotted line) and is cut at 100.">
            <TickGrid xTicks={xT} yTicks={ticks(0, 0.3, 0.05, 2)} xLabel="frequency n" />
            <VLine x={F114_W0} dotted series="lib-ink" />
            <Curve pts={gain} muted width={1.75} opacity={0.85} />
            <Bars items={outBars.map((b) => ({ x: b.n, h: b.v, series: b.n === 5 ? ('lib-c4' as const) : ('lib-c2' as const), opacity: b.n === 5 ? 1 : 0.85 }))} width={0.7} />
            <LogAxisLabels top={top} xRight={12} />
            <PlaneText at={[F114_W0, top]} anchor="start" offset={[6, 28]} className="fill-ink text-[12px]">natural frequency</PlaneText>
            <WideOnly min={440}>
              <PlaneText at={[5, 0.2546]} anchor="start" offset={[14, -2]} series="lib-c4">n = 5: 0.255</PlaneText>
              {[7, 9, 11].map((n) => (
                <PlaneText key={n} at={[n, f114Out(n)]} anchor="middle" offset={[0, -8]} className="fill-ink text-[11px]">antiphase</PlaneText>
              ))}
            </WideOnly>
          </Plane>
        </Panel>
      </PanelGrid>
      <div className="mt-6">
        <Panel title="one period: input sq(t) (left axis) and response x_sp(t) (right axis, 3× scale)">
          <Plane x={[0, TWO_PI]} y={[-1.2, 1.2]} equal={false} bare aspect={0.34} maxHeight={260} label="One period t from 0 to 2π of the input sq(t), left axis −1.2 to 1.2, and the steady periodic response x_sp(t), right axis −0.4 to 0.4. The response makes five oscillations per period of the push.">
            <TickGrid xTicks={ticks(0, TWO_PI, PI / 2, 0, piLabel)} yTicks={yTicksFor(-1.2, 1.2, 0.6)} xLabel="t" />
            <PiecesLayer p={wave} series="lib-c1" width={1.5} />
            <Curve pts={resp} series="lib-c2" width={2.75} />
            {[-0.4, -0.2, 0, 0.2, 0.4].map((v) => (
              <PlaneText key={v} at={[TWO_PI, v * 3]} anchor="end" offset={[-3, 4]} series="lib-c2">{fmt(v, 1)}</PlaneText>
            ))}
            <WideOnly min={440}>
              <PlaneText at={[PI, 1.2]} anchor="middle" offset={[0, 14]} className="fill-ink text-[12px]">five oscillations per period of the push</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">input: amplitudes 4/(nπ); time panel: sq(t), thin (left axis)</LegendItem>
        <LegendItem series="lib-c2">output: amplitudes |4/(πn(26 − n²))|; time panel: x_sp(t) = (4/π) Σ sin(nt)/(n(26 − n²)), thick (right axis, labels in this colour)</LegendItem>
        <LegendItem series="lib-c4">the n = 5 bar: 0.2546, in phase; the bars n = 7, 9, 11 are in antiphase (negative coefficient)</LegendItem>
        <MutedItem>grey curve: gain 1/|26 − Ω²| on the logarithmic axis 0.01 to 100 (right-hand labels), cut at 100 at Ω = √26 = 5.099 (dotted line)</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i11-2 ───────────────────────── */

function I112Fig() {
  const [s, setS] = useState<I112State>(I112_DEFAULT)
  const model = useMemo(() => i112Model(s), [s])
  const fn = model.fn
  const periodic = model.noPeriodic === null
  const bars = model.harmonics.slice(0, I112_BARS)
  const topOut = niceCeil(Math.max(1e-3, Math.max(...bars.map((h) => h.out)) * 1.1))
  const topIn = niceCeil(Math.max(1e-3, Math.max(...bars.map((h) => h.inAmp)) * 1.15))
  const gain = useMemo(() => logCurve((w) => i112GainCurve(s.w0, s.b, w), topOut, I112_BARS), [s.w0, s.b, topOut])
  const wave = useMemo(() => piecewise(fn.profile, TWO_PI, fn.phases, 0, TWO_PI, 100), [fn])
  const inMax = useMemo(() => Math.max(...wave.pieces.flat().map((p) => Math.abs(p[1]))), [wave])
  const inScale = 1.1 * inMax
  const resp = useMemo(() => (periodic ? sampleFn((t) => i112Response(model, t), 0, TWO_PI, 500) : []), [model, periodic])
  const outScale = useMemo(() => {
    let m = 0
    for (const [, v] of resp) m = Math.max(m, Math.abs(v))
    return Math.max(1e-9, 1.1 * m)
  }, [resp])
  const reset = () => setS(I112_DEFAULT)
  const rows = fn.key === 'sawtooth' ? [1, 2, 3, 4, 5, 7] : [1, 3, 5, 7]
  const xT = ticks(0, 15, 1)
  const dominantIn = model.dominant !== null && model.dominant <= I112_BARS ? model.dominant : null
  return (
    <Fig
      id="i11-2"
      number="11.6"
      kind="Interactive"
      title="Tune the natural frequency and the damping of an oscillator driven by a periodic input, and see which hidden harmonic it picks out."
      note="The coloured bars are the amplitudes of the harmonics in the steady periodic response; the grey curve is the gain of the oscillator. Moving the natural frequency onto a harmonic that the input contains makes that harmonic dominate; with zero damping and an exact match there is no periodic solution."
    >
      <ControlGrid>
        <SelectField label="Input" value={s.input} onChange={(v) => setS((o) => ({ ...o, input: v as I112Input }))} options={I112_INPUTS} />
        <ClampField label="Natural frequency ω0" unit="rad/s" value={s.w0} min={0.5} max={12} step={0.01} onChange={(v) => setS((o) => ({ ...o, w0: v }))} format={(v) => fmt(v, 2)} />
        <ClampField label="Damping b" unit="1/s" value={s.b} min={0} max={2} step={0.01} onChange={(v) => setS((o) => ({ ...o, b: v }))} format={(v) => fmt(v, 2)} />
      </ControlGrid>
      <ToolRow>
        <ResetButton onClick={reset} />
      </ToolRow>
      {model.noPeriodic !== null ? alert(`No periodic solution: the natural frequency equals harmonic ${model.noPeriodic} of the input (pure resonance; the response grows like t)`) : null}
      {model.absent !== null ? alert(`harmonic ${model.absent} is absent from the input: no resonance`) : null}
      <div className="mt-5 space-y-5">
        <Panel title="input amplitudes √(a_n² + b_n²), n = 1 … 15">
          <Plane x={[0, I112_BARS + 1]} y={[0, topIn]} equal={false} bare aspect={0.2} maxHeight={130} label={`Small strip with hollow bars: the input amplitudes of the ${fn.name.toLowerCase()} for n = 1 to 15.`}>
            <TickGrid xTicks={xT} yTicks={[{ v: 0, label: '0' }, { v: topIn, label: fmt(topIn, 2) }]} />
            <Bars items={bars.map((h) => ({ x: h.n, h: h.inAmp, series: 'lib-c1' as const, hollow: true }))} width={0.6} />
          </Plane>
        </Panel>
        <Panel title="output amplitudes in the steady periodic response, and the gain 1/|p(iΩ)| (grey, logarithmic axis on the right)">
          <Plane x={[0, I112_BARS + 1]} y={[0, topOut]} equal={false} bare aspect={0.42} maxHeight={300} label={`Bar chart of the output harmonic amplitudes for n = 1 to 15 with the gain curve of the oscillator behind it on a logarithmic axis from 0.01 to 100. Natural frequency ${fmt(s.w0, 2)}, damping ${fmt(s.b, 2)}. ${periodic ? `The dominant harmonic is n = ${model.dominant}.` : 'There is no periodic solution.'}`}>
            <TickGrid xTicks={xT} yTicks={ticks(0, topOut, topOut / 4, 3)} xLabel="n, Ω" />
            <VLine x={s.w0} dotted series="lib-ink" />
            <Curve pts={gain} muted width={1.75} opacity={0.85} />
            {periodic ? <Bars items={bars.map((h) => ({ x: h.n, h: h.out, series: h.n === dominantIn ? ('lib-c4' as const) : ('lib-c2' as const), opacity: h.n === dominantIn ? 1 : 0.85 }))} width={0.6} /> : null}
            <LogAxisLabels top={topOut} xRight={I112_BARS + 1} />
          </Plane>
        </Panel>
        {periodic ? (
          <Panel title="one period: input (left axis) and steady periodic response x_sp (right axis)">
            <Plane x={[0, TWO_PI]} y={[-1, 1]} equal={false} bare aspect={0.34} maxHeight={260} label={`One period t from 0 to 2π of the input (left axis ±${fmt(inScale, 3)}) and of the steady periodic response (right axis ±${fmt(outScale, 4)}, automatically scaled to 1.1 times its largest absolute value).`}>
              <TickGrid xTicks={ticks(0, TWO_PI, PI / 2, 0, piLabel)} yTicks={[{ v: -1, label: '' }, { v: 0, label: '0' }, { v: 1, label: '' }]} xLabel="t" />
              <PiecesLayer p={wave} series="lib-c1" width={1.75} scale={1 / inScale} />
              <Curve pts={resp.map(([t, v]) => [t, v / outScale] as Pt)} series="lib-c2" width={2.75} />
              {[-1, 1].map((k) => (
                <g key={k}>
                  <PlaneText at={[0, k]} anchor="start" offset={[3, k > 0 ? 12 : -4]} series="lib-c1">{fmt(k * inScale, 2)}</PlaneText>
                  <PlaneText at={[TWO_PI, k]} anchor="end" offset={[-3, k > 0 ? 12 : -4]} series="lib-c2">{sig4(k * outScale, 3)}</PlaneText>
                </g>
              ))}
            </Plane>
          </Panel>
        ) : null}
      </div>
      <LegendList>
        <LegendItem series="lib-c1">input: hollow bars (amplitudes) and the input wave (left axis labels in this colour)</LegendItem>
        <LegendItem series="lib-c2">output bars and the steady periodic response x_sp (right axis labels in this colour)</LegendItem>
        <LegendItem series="lib-c4">the dominant harmonic (largest output amplitude)</LegendItem>
        <MutedItem>grey: gain 1/|p(iΩ)| on the logarithmic axis 0.01 to 100 (right-hand labels), cut at 100; dotted vertical line: Ω = ω0</MutedItem>
      </LegendList>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[26rem] border-collapse text-left text-sm text-ink">
          <caption className="sr-only">Harmonics: input amplitude, gain, phase lag and output amplitude</caption>
          <thead>
            <tr className="border-b border-line text-ink-muted">
              <th scope="col" className="py-1 pr-3 font-normal">n</th>
              <th scope="col" className="py-1 pr-3 font-normal">input amplitude</th>
              <th scope="col" className="py-1 pr-3 font-normal">gain g_n</th>
              <th scope="col" className="py-1 pr-3 font-normal">phase lag φ_n</th>
              <th scope="col" className="py-1 font-normal">output amplitude</th>
            </tr>
          </thead>
          <tbody aria-live="polite">
            {rows.map((n) => {
              const h = model.harmonics[n - 1]
              return (
                <tr key={n} className="border-b border-line/60">
                  <th scope="row" className="py-1 pr-3 font-normal">{n}</th>
                  <td className="py-1 pr-3">{fmt(h.inAmp, 4)}</td>
                  <td className="py-1 pr-3">{h.gain === null ? '—' : sig4(h.gain)}</td>
                  <td className="py-1 pr-3">{h.lagDeg === null ? '—' : s.b === 0 ? `${h.lagDeg}°` : `${fmt(h.lagDeg, 1)}°`}</td>
                  <td className="py-1">{h.gain === null ? '—' : fmt(h.out, 4)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <StatGrid cols={3}>
        <Stat label="constant term of the output (a₀/2)/ω0²" value={periodic ? fmt(model.constant, 4) : '—'} />
        <Stat label="dominant harmonic" value={periodic && model.dominant !== null ? `n = ${model.dominant}` : '—'} emphasis />
        <Stat label="natural frequency and the nearest harmonic present" value={`${fmt(s.w0, 2)}; nearest harmonic present: n = ${model.nearest ?? '—'}`} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch11Visual({ id }: { id: string }) {
  switch (id) {
    case 'f11-1':
      return <F111Fig />
    case 'f11-2':
      return <F112Fig />
    case 'f11-3':
      return <F113Fig />
    case 'i11-1':
      return <I111Fig />
    case 'f11-4':
      return <F114Fig />
    case 'i11-2':
      return <I112Fig />
    default:
      return null
  }
}
