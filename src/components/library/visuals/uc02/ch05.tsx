import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, Toggle, lineSwatch } from '@/components/long-form/chart-kit'
import { ButtonRow, DragPoint, Plane, PlaneText, PolyLine, Segment, fmt, type Vec2 } from '@/components/library/viz-kit'
import { ChartPlot, HaloText, seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { Note, VMark, fracLabel } from './parts-ch04-06'
import { AreaUnder, PlaneArea, sampleFn } from './parts-ch10-12'
import { Panel, PanelGrid, PlaneRect, SeriesDot, Status, Fig } from './shared'
import {
  EXP_CDF_AT_MEAN,
  F51,
  F52_MIXED,
  F52_POINTS,
  F53_RATES,
  F54_MEAN,
  I51_DEFAULT,
  I52_DEFAULT,
  MIXED_LEFT_LIMIT_4,
  area51,
  cdfDiscrete,
  cdfMixed,
  cdfTriangle,
  dens51,
  expCdf,
  expMean,
  expMedian,
  expPdf,
  memoryCompute,
  normalCompute,
  normalDensity,
  pdfTriangle,
  probText,
  stripExact,
  stripRect,
  tail,
  windowSide,
  type Law,
} from './math-ch05'
import { normPdf } from './math-ch10'

const p4 = (v: number) => (Number.isFinite(v) ? v.toFixed(4) : '—')
const SER3 = ['lib-c1', 'lib-c2', 'lib-c3'] as const

/** Dot in <ChartPlot> pixel space: filled, or open (paper-coloured centre). */
function Pt({ c, x, y, series, open, r = 4 }: { c: ChartCtx; x: number; y: number; series: ChartColour; open?: boolean; r?: number }) {
  return <circle cx={c.sx(x)} cy={c.sy(y)} r={r} style={{ fill: open ? 'var(--color-paper)' : seriesColour(series), stroke: seriesColour(series) }} strokeWidth={open ? 2 : 1} />
}
const Seg = ({ c, a, b, series, w = 2.25, dash }: { c: ChartCtx; a: Vec2; b: Vec2; series: ChartColour; w?: number; dash?: string }) => (
  <line x1={c.sx(a[0])} y1={c.sy(a[1])} x2={c.sx(b[0])} y2={c.sy(b[1])} style={{ stroke: seriesColour(series) }} strokeWidth={w} strokeDasharray={dash} />
)
const pathPts = (c: ChartCtx, pts: Vec2[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${c.sx(x).toFixed(1)},${c.sy(y).toFixed(1)}`).join('')
/** An upward arrow (point mass drawn to scale) in <ChartPlot> pixel space. */
function Spike({ c, x, h, series }: { c: ChartCtx; x: number; h: number; series: ChartColour }) {
  const px = c.sx(x)
  const top = c.sy(h)
  return (
    <g style={{ stroke: seriesColour(series) }}>
      <line x1={px} x2={px} y1={c.box.b} y2={top + 6} strokeWidth={2.5} />
      <path d={`M${px - 5},${top + 10}L${px},${top}L${px + 5},${top + 10}Z`} style={{ fill: seriesColour(series) }} strokeWidth={1} />
    </g>
  )
}
const STROKES = ['stroke-[var(--lib-c1)]', 'stroke-[var(--lib-c2)]', 'stroke-[var(--lib-c3)]']

/* ───────────────────────── f5-1 ───────────────────────── */

function F51Fig() {
  const curve = useMemo<Vec2[]>(() => [[-0.5, 0], [0, 0], ...sampleFn(dens51, 0, 3, 120), [3, 0], [3.5, 0]], [])
  const zoomCurve = useMemo(() => sampleFn(dens51, 1.9, 2.3, 40), [])
  const { x: sx0, delta } = F51.strip
  return (
    <Fig
      id="f5-1"
      number="5.1"
      title="Probability as area under a density, and the thin strip whose area is about density times width."
      note="The shaded area on the left is the probability of the event, and the whole curve has area 1. The right panel zooms in on a strip of width 0.1: the curve barely changes across it, so the strip is almost a rectangle."
    >
      <PanelGrid>
        <Panel title="f(x) = x²/9 on [0, 3]" footer="The value of f at a single point does not affect any probability.">
          <Plane x={[-0.5, 3.5]} y={[0, 1.1]} equal={false} aspect={0.75} maxHeight={330} tickStep={[0.5, 0.25]} axisLabels={['x', 'f(x)']} label="Density x squared over 9 on 0 to 3: the area under the curve between 1 and 2, equal to 7/27 or 0.259, is shaded, and a dashed box around x from 1.9 to 2.3 marks the region magnified on the right">
            <AreaUnder f={dens51} a={F51.a} b={F51.b} series="lib-c1" opacity={0.35} />
            <PolyLine pts={curve} series="lib-c1" width={2.25} />
            <PlaneRect x={[1.9, 2.3]} y={[0, 0.7]} series="muted" noFill dash="4 3" strokeWidth={1.25} />
            <SeriesDot at={[0, 0]} series="lib-c1" r={4} />
            <SeriesDot at={[3, 1]} series="lib-c1" r={4} />
            <PlaneText at={[0.1, 0.9]} anchor="start" className="fill-ink-muted text-[12px]">area = probability</PlaneText>
            <PlaneText at={[0.1, 0.7]} anchor="start" className="fill-ink text-[12px]">P(1 ≤ X ≤ 2)</PlaneText>
            <PlaneText at={[0.1, 0.58]} anchor="start" className="fill-ink text-[12px]">= 7/27 = {fmt(area51(1, 2), 3)}</PlaneText>
            <PlaneText at={[3, 1]} anchor="end" offset={[-8, 4]} className="fill-ink-muted text-[11px]">f(3) = 1</PlaneText>
          </Plane>
        </Panel>
        <Panel title={`Zoom on [1.9, 2.3]: strip over [2, 2.1], δ = ${delta}`} footer={<>f(x) is probability per unit length. exact {fmt(stripExact(), 4)} vs height × width {fmt(stripRect(), 4)}.</>}>
          <Plane x={[1.9, 2.3]} y={[0, 0.7]} equal={false} aspect={0.75} maxHeight={330} tickStep={[0.1, 0.1]} label={`Magnified view of the density near x equal 2: the strip over 2 to 2.1 is shaded, with area ${fmt(stripExact(), 4)}, and a dashed rectangle of height f of 2, 4/9, and width 0.1, area ${fmt(stripRect(), 4)}, almost fills it`}>
            <AreaUnder f={dens51} a={sx0} b={sx0 + delta} series="lib-c1" opacity={0.35} />
            <PolyLine pts={zoomCurve} series="lib-c1" width={2.25} />
            <PlaneRect x={[sx0, sx0 + delta]} y={[0, dens51(sx0)]} series="lib-c2" noFill dash="5 4" strokeWidth={2} />
            <PlaneText at={[sx0 + delta / 2, dens51(sx0)]} anchor="middle" offset={[0, -8]} className="fill-ink text-[12px]">f(2) = 4/9 = {fmt(dens51(2), 4)}</PlaneText>
            <PlaneText at={[sx0 + delta / 2, 0]} anchor="middle" offset={[0, -8]} className="fill-ink text-[12px]">δ = 0.1</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f5-2 ───────────────────────── */

const XT = (w: number) => (w < 230 ? [0, 2, 4] : [-1, 0, 1, 2, 3, 4, 5])
const CDF_YT = [0, 0.25, 0.5, 0.75, 1]
const tick2 = (v: number) => String(Number(v.toFixed(2)))

function F52Fig() {
  const tri = useMemo(() => sampleFn(pdfTriangle, 0, 4, 80, [2]), [])
  const triCdf = useMemo(() => sampleFn(cdfTriangle, 0, 4, 80, [2]), [])
  const grid = 'grid grid-cols-1 gap-8 @min-[38rem]:grid-cols-3 @min-[38rem]:gap-3'
  return (
    <Fig
      id="f5-2"
      number="5.2"
      title="PMF or PDF (top) and CDF (bottom) for a discrete, a continuous and a mixed random variable."
      note="Each column shows one random variable. The top panel shows its probability masses or densities and the bottom panel its CDF. Jumps in the CDF line up with point masses, and steep parts line up with tall densities."
    >
      <div className="@container">
        <div className={grid}>
          <div className="min-w-0">
            <Panel title="A (discrete): PMF">
              <ChartPlot x={[-1, 5]} y={[0, 0.6]} xTicks={XT} yTicks={[0, 0.2, 0.4, 0.6]} yFormat={tick2} height={() => 170} label="PMF of a discrete variable: masses 1/4 at 1, 1/2 at 2 and 1/4 at 4">
                {(c) => (
                  <g>
                    {F52_POINTS.map(([x, m]) => (
                      <g key={x}>
                        <Seg c={c} a={[x, 0]} b={[x, m]} series="lib-c1" w={2.5} />
                        <Pt c={c} x={x} y={m} series="lib-c1" />
                        <HaloText x={c.sx(x)} y={c.sy(m) - 8} anchor="middle" size={11}>{fracLabel(m * 4, 4)}</HaloText>
                      </g>
                    ))}
                  </g>
                )}
              </ChartPlot>
            </Panel>
            <div className="mt-5" />
            <Panel title="A: CDF">
              <ChartPlot x={[-1, 5]} y={[0, 1.05]} xTicks={XT} yTicks={CDF_YT} yFormat={tick2} height={() => 190} label="CDF of the discrete variable: a staircase with jumps of 1/4 at 1, 1/2 at 2 and 1/4 at 4, closed dots on the upper value at each jump">
                {(c) => (
                  <g>
                    <Seg c={c} a={[-1, 0]} b={[1, 0]} series="lib-c1" />
                    <Seg c={c} a={[1, 0.25]} b={[2, 0.25]} series="lib-c1" />
                    <Seg c={c} a={[2, 0.75]} b={[4, 0.75]} series="lib-c1" />
                    <Seg c={c} a={[4, 1]} b={[5, 1]} series="lib-c1" />
                    <Pt c={c} x={1} y={0} series="lib-c1" open />
                    <Pt c={c} x={2} y={0.25} series="lib-c1" open />
                    <Pt c={c} x={4} y={0.75} series="lib-c1" open />
                    {F52_POINTS.map(([x]) => (
                      <Pt key={x} c={c} x={x} y={cdfDiscrete(x)} series="lib-c1" />
                    ))}
                    <HaloText x={c.sx(1) - 4} y={c.sy(0.14)} anchor="end" size={11}>1/4</HaloText>
                    <HaloText x={c.sx(2) - 4} y={c.sy(0.5)} anchor="end" size={11}>1/2</HaloText>
                    <HaloText x={c.sx(4) - 4} y={c.sy(0.88)} anchor="end" size={11}>1/4</HaloText>
                  </g>
                )}
              </ChartPlot>
            </Panel>
          </div>
          <div className="min-w-0">
            <Panel title="B (continuous): PDF">
              <ChartPlot x={[-1, 5]} y={[0, 0.6]} xTicks={XT} yTicks={[0, 0.2, 0.4, 0.6]} yFormat={tick2} height={() => 170} label="Triangular density rising from 0 at x equal 0 to a peak of 1/2 at x equal 2 and falling to 0 at x equal 4">
                {(c) => (
                  <g>
                    <path d={pathPts(c, [[-1, 0], [0, 0], ...tri, [4, 0], [5, 0]])} fill="none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.25} />
                    <HaloText x={c.sx(2) + 6} y={c.sy(0.5) + 4} size={11}>peak 1/2</HaloText>
                  </g>
                )}
              </ChartPlot>
            </Panel>
            <div className="mt-5" />
            <Panel title="B: CDF">
              <ChartPlot x={[-1, 5]} y={[0, 1.05]} xTicks={XT} yTicks={CDF_YT} yFormat={tick2} height={() => 190} label="CDF of the triangular density: x squared over 8 up to x equal 2, then 1 minus (4 minus x) squared over 8; it equals 1/8 at 1, 1/2 at 2 and 7/8 at 3 (dotted guide)">
                {(c) => (
                  <g>
                    <path d={pathPts(c, [[-1, 0], [0, 0], ...triCdf, [4, 1], [5, 1]])} fill="none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.25} />
                    <Seg c={c} a={[-1, 7 / 8]} b={[3, 7 / 8]} series="muted" w={1.25} dash="2 3" />
                    <Seg c={c} a={[3, 7 / 8]} b={[3, 0]} series="muted" w={1.25} dash="2 3" />
                    <Pt c={c} x={3} y={7 / 8} series="lib-c2" />
                    <HaloText x={c.sx(3) - 6} y={c.sy(7 / 8) - 8} anchor="end" size={11}>F(3) = 7/8</HaloText>
                  </g>
                )}
              </ChartPlot>
            </Panel>
          </div>
          <div className="min-w-0">
            <Panel title="C (mixed): mass + density">
              <ChartPlot x={[-1, 5]} y={[0, 0.6]} xTicks={XT} yTicks={[0, 0.2, 0.4, 0.6]} yFormat={tick2} height={() => 170} label="A mixed variable: a point mass of 1/2 at 0 and of 1/3 at 4 drawn as arrows to scale, and a flat density of 1/24 on 0 to 4">
                {(c) => (
                  <g>
                    <rect x={c.sx(0)} y={c.sy(1 / 24)} width={c.sx(4) - c.sx(0)} height={c.box.b - c.sy(1 / 24)} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.3, stroke: 'var(--lib-c3)' }} strokeWidth={1.5} />
                    <Spike c={c} x={0} h={0.5} series="lib-c3" />
                    <Spike c={c} x={4} h={1 / 3} series="lib-c3" />
                    <HaloText x={c.sx(0) + 8} y={c.sy(0.5) + 4} size={11}>1/2</HaloText>
                    <HaloText x={c.sx(4) - 8} y={c.sy(1 / 3) + 4} anchor="end" size={11}>1/3</HaloText>
                    <HaloText x={c.sx(2)} y={c.sy(1 / 24) - 6} anchor="middle" size={11}>1/24</HaloText>
                  </g>
                )}
              </ChartPlot>
            </Panel>
            <div className="mt-5" />
            <Panel title="C: CDF">
              <ChartPlot x={[-1, 5]} y={[0, 1.05]} xTicks={XT} yTicks={CDF_YT} yFormat={tick2} height={() => 190} label="CDF of the mixed variable: 0 below 0, a jump of 1/2 at 0, a straight rise to 2/3 just before 4, then a jump of 1/3 to 1 at x equal 4">
                {(c) => (
                  <g>
                    <Seg c={c} a={[-1, 0]} b={[0, 0]} series="lib-c3" />
                    <Seg c={c} a={[0, 0.5]} b={[4, MIXED_LEFT_LIMIT_4]} series="lib-c3" />
                    <Seg c={c} a={[4, 1]} b={[5, 1]} series="lib-c3" />
                    <Seg c={c} a={[-1, MIXED_LEFT_LIMIT_4]} b={[4, MIXED_LEFT_LIMIT_4]} series="muted" w={1.25} dash="2 3" />
                    <Pt c={c} x={0} y={0} series="lib-c3" open />
                    <Pt c={c} x={0} y={cdfMixed(0)} series="lib-c3" />
                    <Pt c={c} x={4} y={MIXED_LEFT_LIMIT_4} series="lib-c3" open />
                    <Pt c={c} x={4} y={1} series="lib-c3" />
                    <HaloText x={c.sx(0) - 5} y={c.sy(0.28)} anchor="end" size={11}>1/2</HaloText>
                    <HaloText x={c.sx(4) - 5} y={c.sy(0.84)} anchor="end" size={11}>1/3</HaloText>
                    <HaloText x={c.sx(0.2)} y={c.sy(MIXED_LEFT_LIMIT_4) + 15} size={11}>2/3 at 4⁻</HaloText>
                  </g>
                )}
              </ChartPlot>
            </Panel>
          </div>
        </div>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-[var(--lib-c1)]'), label: 'A: discrete' },
          { swatch: lineSwatch('stroke-[var(--lib-c2)]'), label: 'B: continuous' },
          { swatch: lineSwatch('stroke-[var(--lib-c3)]'), label: 'C: mixed' },
        ]}
      />
      <Note>closed dot: value of F at the jump; open dot: left limit.</Note>
    </Fig>
  )
}

/* ───────────────────────── f5-3 ───────────────────────── */

function F53Fig() {
  const pdfs = useMemo(() => F53_RATES.map((l) => sampleFn((x) => expPdf(l, x), 0, 6, 160)), [])
  return (
    <Fig
      id="f5-3"
      number="5.3"
      title="Exponential densities and CDFs for three rates, with mean and median marked."
      note="Rates are in events per unit time. The mean of each density is marked by a solid tick and the median by a dashed tick. The long right tail pulls the mean above the median."
    >
      <PanelGrid>
        <Panel title="density (probability per unit time)">
          <Plane x={[-0.4, 6]} y={[0, 2.1]} equal={false} aspect={0.85} maxHeight={360} tickStep={[1, 0.5]} axisLabels={['x', 'f(x)']} label="Exponential densities for rates 0.5, 1 and 2: each starts at its rate at x equal 0 and decays; solid ticks mark the means 2, 1 and 0.5 and dashed ticks the medians 1.386, 0.693 and 0.347">
            <Segment a={[-0.4, 0]} b={[0, 0]} className="stroke-ink-muted" width={1.5} />
            {F53_RATES.map((l, i) => (
              <g key={l}>
                <PolyLine pts={pdfs[i]} series={SER3[i]} width={2.25} />
                <SeriesDot at={[0, 0]} series="muted" ring r={3.5} />
                <SeriesDot at={[0, l]} series={SER3[i]} r={4} />
                <Segment a={[expMean(l), 0]} b={[expMean(l), 0.2 + 0.07 * i]} className={STROKES[i]} width={2.5} />
                <Segment a={[expMedian(l), 0]} b={[expMedian(l), 0.2 + 0.07 * i]} className={STROKES[i]} dashed width={2.5} />
              </g>
            ))}
          </Plane>
        </Panel>
        <Panel title="CDF F(x) = 1 − e^(−λx)">
          <Plane x={[-0.4, 6]} y={[0, 1.05]} equal={false} aspect={0.85} maxHeight={360} tickStep={[1, 0.25]} axisLabels={['x', 'F(x)']} label="Exponential CDFs for rates 0.5, 1 and 2: each curve is 0.632 at its mean and crosses the horizontal line at 0.5 at its median">
            <Segment a={[-0.4, 0.5]} b={[6, 0.5]} className="stroke-ink-muted" dashed width={1.25} />
            <Segment a={[-0.4, 0]} b={[0, 0]} className="stroke-ink-muted" width={1.5} />
            {F53_RATES.map((l, i) => (
              <g key={l}>
                <PolyLine pts={sampleFn((x) => expCdf(l, x), 0, 6, 160)} series={SER3[i]} width={2.25} />
                <SeriesDot at={[expMean(l), EXP_CDF_AT_MEAN]} series={SER3[i]} r={4.5} />
                <SeriesDot at={[expMedian(l), 0.5]} series={SER3[i]} ring r={4} />
              </g>
            ))}
            <PlaneText at={[6, 0.5]} anchor="end" offset={[-4, 15]} className="fill-ink-muted text-[11px]">F = 0.5 (medians)</PlaneText>
            <PlaneText at={[6, EXP_CDF_AT_MEAN]} anchor="end" offset={[-4, -8]} className="fill-ink text-[11px]">filled dots: F(mean) = 0.632</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Legend
        items={F53_RATES.map((l, i) => ({
          swatch: lineSwatch(STROKES[i]),
          label: `λ = ${l}: mean ${fmt(expMean(l), 3)}, median ${fmt(expMedian(l), 3)}`,
        }))}
      />
      <Note>λ = 0.5, 1, 2 per unit time. Solid tick: mean; dashed tick: median. The density is 0 for x &lt; 0 (thin segment, open dot) and jumps to λ at x = 0 (filled dot).</Note>
    </Fig>
  )
}

/* ───────────────────────── i5-1 ───────────────────────── */

function I51() {
  const D = I51_DEFAULT
  const [law, setLaw] = useState<Law>(D.law)
  const [lambda, setLambda] = useState(D.lambda)
  const [b, setB] = useState(D.b)
  const [s, setS] = useState(D.s)
  const [t, setT] = useState(D.t)
  const reset = () => {
    setLaw(D.law)
    setLambda(D.lambda)
    setB(D.b)
    setS(D.s)
    setT(D.t)
  }
  const r = memoryCompute(law, lambda, b, s, t)
  const uncond = (x: number) => tail(law, lambda, b, x)
  const cond = (x: number) => tail(law, lambda, b, s + x) / tail(law, lambda, b, s)
  const extra = law === 'uniform' ? [b, b - s].filter((v) => v > 0 && v < 12) : []
  const pu = useMemo(() => sampleFn(uncond, 0, 12, 240, extra), [law, lambda, b, s]) // eslint-disable-line react-hooks/exhaustive-deps
  const pc = useMemo(() => (r.impossible ? [] : sampleFn(cond, 0, 12, 240, extra)), [law, lambda, b, s, r.impossible]) // eslint-disable-line react-hooks/exhaustive-deps
  const band = !r.impossible ? [...pu, ...[...pc].reverse()] : []
  return (
    <Fig
      id="i5-1"
      number="5.4"
      kind="Interactive"
      title="Does a waiting time forget its past? Compare P(T > s + t | T > s) with P(T > t)."
      note="The blue curve is the probability of lasting more than t from the start; the orange curve is the probability of lasting t more after already surviving s. For the exponential the curves coincide, which is memorylessness. For the uniform the orange curve drops to zero earlier."
    >
      <div className="mb-4">
        <Toggle label="Law of the waiting time" value={law} onChange={(v) => setLaw(v as Law)} options={[{ value: 'exponential', label: 'Exponential' }, { value: 'uniform', label: 'Uniform' }]} />
      </div>
      <ControlGrid>
        {law === 'exponential' ? <SliderField label="Rate λ" value={lambda} min={0.1} max={2} step={0.05} unit="per time unit" onChange={setLambda} format={(v) => v.toFixed(2)} /> : <SliderField label="Upper end b" value={b} min={2} max={20} step={0.5} unit="time units" onChange={setB} format={(v) => v.toFixed(1)} />}
        <SliderField label="Survived time s" value={s} min={0} max={15} step={0.5} unit="time units" onChange={setS} format={(v) => v.toFixed(1)} />
        <SliderField label="Extra time t" value={t} min={0} max={12} step={0.5} unit="time units" onChange={setT} format={(v) => v.toFixed(1)} />
      </ControlGrid>
      <ButtonRow>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <Plane x={[0, 12]} y={[0, 1.05]} equal={false} aspect={0.6} maxHeight={360} tickStep={[1, 0.25]} axisLabels={['t', 'probability']} label={`Tail probabilities against t for the ${law} law: the unconditional tail S of t in blue and, ${r.impossible ? 'not drawn because the survived time is impossible' : 'in orange, the conditional tail S of s plus t over S of s'}; a vertical marker at t equal ${fmt(t, 1)}`}>
          {band.length ? <PlaneArea pts={band} series="lib-c3" opacity={0.18} /> : null}
          <PolyLine pts={pu} series="lib-c1" width={2.5} />
          {pc.length ? <PolyLine pts={pc} series="lib-c2" width={2.5} dashed /> : null}
          <Segment a={[t, 0]} b={[t, 1.05]} className="stroke-ink-muted" dashed width={1.25} />
          <SeriesDot at={[t, r.tailT]} series="lib-c1" r={5} />
          {r.cond !== null ? <SeriesDot at={[t, r.cond]} series="lib-c2" r={4} ring /> : null}
        </Plane>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-[var(--lib-c1)]'), label: 'P(T > t)' },
          { swatch: lineSwatch('stroke-[var(--lib-c2)]', '5 4'), label: 'P(T > s + t | T > s)' },
          { swatch: lineSwatch('stroke-ink-muted', '5 4'), label: `marker at t = ${fmt(t, 1)}` },
        ]}
      />
      {r.impossible ? (
        <Status>P(T &gt; s) = 0: conditioning on an impossible event is not defined</Status>
      ) : null}
      <StatGrid cols={3}>
        <Stat label="P(T > t) = S(t)" value={p4(r.tailT)} />
        <Stat label="P(T > s + t | T > s) = S(s + t)/S(s)" value={r.cond === null ? 'not defined' : p4(r.cond)} />
        <Stat label="Difference" value={r.diff === null ? 'not defined' : fmt(r.diff, 4)} />
      </StatGrid>
      <Note>{law === 'exponential' ? 'The exponential law is memoryless: the two curves coincide for every s.' : 'The uniform law is not memoryless: surviving s shortens the remaining time, so the orange curve reaches zero at t = b − s.'}</Note>
    </Fig>
  )
}

/* ───────────────────────── i5-2 ───────────────────────── */

function I52() {
  const D = I52_DEFAULT
  const [mu, setMu] = useState(D.mu)
  const [sigma, setSigma] = useState(D.sigma)
  const [a, setA] = useState(D.a)
  const [b, setB] = useState(D.b)
  const reset = () => {
    setMu(D.mu)
    setSigma(D.sigma)
    setA(D.a)
    setB(D.b)
  }
  const r = normalCompute(mu, sigma, a, b)
  const w0 = mu - 4 * sigma
  const w1 = mu + 4 * sigma
  const peak = 1 / (sigma * Math.sqrt(2 * Math.PI))
  const top = peak * 1.18
  const f = (x: number) => normalDensity(mu, sigma, x)
  const shadeLo = Math.max(w0, r.lo)
  const shadeHi = Math.min(w1, r.hi)
  const zlo = Math.max(-4, r.za)
  const zhi = Math.min(4, r.zb)
  const sideA = windowSide(a, w0, w1)
  const sideB = windowSide(b, w0, w1)
  const handle = (v: number, side: 'in' | 'left' | 'right', name: string, set: (x: number) => void, series: 'lib-c1' | 'lib-c4') =>
    side === 'in' ? (
      <g>
        <Segment a={[v, 0]} b={[v, f(v)]} className="stroke-ink-muted" dashed width={1.25} />
        <DragPoint at={[v, 0]} onChange={(p) => set(p[0])} label={`${name} (${fmt(v, 0)})`} series={series} snap={1} step={1} shiftFactor={5} />
      </g>
    ) : (
      <PlaneText at={[side === 'left' ? w0 : w1, top * 0.35]} anchor={side === 'left' ? 'start' : 'end'} offset={[side === 'left' ? 6 : -6, 0]} className="fill-ink text-[12px]">
        {side === 'left' ? `◀ ${name} = ${fmt(v, 0)} (off scale)` : `${name} = ${fmt(v, 0)} (off scale) ▶`}
      </PlaneText>
    )
  return (
    <Fig
      id="i5-2"
      number="5.5"
      kind="Interactive"
      title="A normal bell, an interval, and the same interval in standard units."
      note="The top panel is the original variable, the bottom panel the standardized one. The shaded areas have the same size because the transformation (x − μ)/σ only relabels the axis. Changing μ slides the bell, changing σ stretches it, and the area in the bottom panel responds only to the standardized limits."
    >
      <ControlGrid>
        <SliderField label="Mean μ" value={mu} min={-20} max={120} step={1} onChange={setMu} format={(v) => String(v)} />
        <SliderField label="Standard deviation σ" value={sigma} min={0.5} max={30} step={0.5} onChange={setSigma} format={(v) => v.toFixed(1)} />
        <SliderField label="Lower limit a" value={a} min={-50} max={150} step={1} onChange={setA} format={(v) => String(v)} />
        <SliderField label="Upper limit b" value={b} min={-50} max={150} step={1} onChange={setB} format={(v) => String(v)} />
      </ControlGrid>
      <ButtonRow>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <p className="label-mono mt-5 mb-1 text-ink-muted">Original units: N(μ, σ²), x from μ − 4σ to μ + 4σ</p>
      <Plane x={[w0, w1]} y={[0, top]} equal={false} aspect={0.5} maxHeight={260} label={`Normal density with mean ${mu} and standard deviation ${sigma}; the area between a equal ${a} and b equal ${b} is shaded; probability ${probText(r)}`}>
        {shadeHi > shadeLo ? <AreaUnder f={f} a={shadeLo} b={shadeHi} series="lib-c1" opacity={0.35} samples={200} /> : null}
        <PolyLine pts={sampleFn(f, w0, w1, 200)} series="lib-c1" width={2.25} />
        <Segment a={[mu, 0]} b={[mu, peak]} className="stroke-ink-muted" dashed width={1.25} />
        <PlaneText at={[mu, peak]} anchor="middle" offset={[0, -6]} className="fill-ink-muted text-[11px]">μ = {mu}</PlaneText>
        {handle(a, sideA, 'a', setA, 'lib-c1')}
        {handle(b, sideB, 'b', setB, 'lib-c4')}
      </Plane>
      <p className="label-mono mt-4 mb-1 text-ink-muted">Standard units: z = (x − μ)/σ</p>
      <Plane x={[-4, 4]} y={[0, 0.45]} equal={false} aspect={0.45} maxHeight={240} tickStep={[1, 0.1]} label={`Standard normal density with the area between z equal ${fmt(r.za, 2)} and ${fmt(r.zb, 2)} shaded; the same probability ${probText(r)}`}>
        {zhi > zlo ? <AreaUnder f={normPdf} a={zlo} b={zhi} series="lib-c2" opacity={0.35} samples={200} /> : null}
        <PolyLine pts={sampleFn(normPdf, -4, 4, 200)} series="lib-c2" width={2.25} />
        <Segment a={[0, 0]} b={[0, normPdf(0)]} className="stroke-ink-muted" dashed width={1.25} />
        {[r.za, r.zb].map((z, i) =>
          z >= -4 && z <= 4 ? <Segment key={i} a={[z, 0]} b={[z, normPdf(z)]} className="stroke-ink-muted" dashed width={1.25} /> : null,
        )}
        {r.za < -4 ? <PlaneText at={[-4, 0.2]} anchor="start" offset={[6, 0]} className="fill-ink text-[12px]">◀ za = {fmt(r.za, 2)} (off scale)</PlaneText> : null}
        {r.zb > 4 ? <PlaneText at={[4, 0.2]} anchor="end" offset={[-6, 0]} className="fill-ink text-[12px]">zb = {fmt(r.zb, 2)} (off scale) ▶</PlaneText> : null}
      </Plane>
      <StatGrid cols={3}>
        <Stat label="za = (a − μ)/σ" value={fmt(r.za, 2)} />
        <Stat label="zb = (b − μ)/σ" value={fmt(r.zb, 2)} />
        <Stat label="Φ(za)" value={p4(r.phiA)} />
        <Stat label="Φ(zb)" value={p4(r.phiB)} />
        <Stat label="P(a ≤ X ≤ b) = Φ(zb) − Φ(za)" value={probText(r)} emphasis />
      </StatGrid>
      {r.swapped ? <Status>a is larger than b: the limits are swapped in the readouts (a = {fmt(r.lo, 0)}, b = {fmt(r.hi, 0)}).</Status> : null}
      {r.single ? <Status>a single point has probability 0</Status> : null}
      {!r.single && r.far ? <Status>the interval lies more than 6σ from μ: the probability is smaller than 0.0001</Status> : null}
    </Fig>
  )
}

/* ───────────────────────── f5-4 ───────────────────────── */

function F54Fig() {
  const sixth = [0, 1, 2, 3, 4, 5, 6].map((k) => k / 6)
  const mean = F54_MEAN
  return (
    <Fig
      id="f5-4"
      number="5.6"
      title="A mixed random variable: two point masses and a flat density, and the matching CDF."
      note="The arrows are probability sitting on single points; the flat block is probability spread over (0, 4). On the right, each arrow becomes a jump in the CDF and the flat block becomes the straight rise between them. The dashed line marks the mean 5/3."
    >
      <PanelGrid>
        <Panel title="mass picture" footer={<>density 1/24 = {fmt(F52_MIXED.density, 4)} over (0, 4), area 1/6; arrows are drawn to the scale of their weights.</>}>
          <ChartPlot x={[-1, 5]} y={[0, 0.6]} xTicks={[-1, 0, 1, 2, 3, 4, 5]} yTicks={[0, 0.2, 0.4, 0.6]} yFormat={tick2} xLabel="x" height={() => 260} label="Mass picture of the mixed waiting time: an arrow of weight 1/2 at 0, an arrow of weight 1/3 at 4 and a flat block of density 1/24 over 0 to 4; a dashed line marks the mean 5/3">
            {(c) => (
              <g>
                <rect x={c.sx(0)} y={c.sy(1 / 24)} width={c.sx(4) - c.sx(0)} height={c.box.b - c.sy(1 / 24)} style={{ fill: 'var(--lib-c2)', fillOpacity: 0.3, stroke: 'var(--lib-c2)' }} strokeWidth={1.5} />
                <Spike c={c} x={0} h={0.5} series="lib-c1" />
                <Spike c={c} x={4} h={1 / 3} series="lib-c1" />
                <VMark c={c} x={mean} series="lib-c3" label="mean 5/3" labelDy={14} />
                <HaloText x={c.sx(0) + 9} y={c.sy(0.5) + 6} size={12}>1/2</HaloText>
                <HaloText x={c.sx(4) - 9} y={c.sy(1 / 3) + 6} anchor="end" size={12}>1/3</HaloText>
                <HaloText x={c.sx(2.4)} y={c.sy(1 / 24) - 26} anchor="middle" size={12}>density 1/24,</HaloText>
                <HaloText x={c.sx(2.4)} y={c.sy(1 / 24) - 11} anchor="middle" size={12}>area 1/6</HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="CDF F(x)" footer="closed dot: value of F; open dot: left limit; the CDF takes the upper value at a jump.">
          <ChartPlot x={[-1, 5]} y={[0, 1.05]} xTicks={[-1, 0, 1, 2, 3, 4, 5]} yTicks={sixth} yFormat={(v) => fracLabel(Math.round(v * 6), 6)} xLabel="x" height={() => 260} label="CDF of the mixed waiting time: 0 below 0, a jump of 1/2 at 0, a straight rise with slope 1/24 to 2/3 at 4, then a jump of 1/3 to 1; a dashed line marks the mean 5/3">
            {(c) => (
              <g>
                <Seg c={c} a={[-1, 0]} b={[0, 0]} series="lib-c1" />
                <Seg c={c} a={[0, 0.5]} b={[4, MIXED_LEFT_LIMIT_4]} series="lib-c2" />
                <Seg c={c} a={[4, 1]} b={[5, 1]} series="lib-c1" />
                <Seg c={c} a={[0, 0]} b={[0, 0.5]} series="lib-c1" w={1.5} dash="3 3" />
                <Seg c={c} a={[4, MIXED_LEFT_LIMIT_4]} b={[4, 1]} series="lib-c1" w={1.5} dash="3 3" />
                <Pt c={c} x={0} y={0} series="lib-c1" open />
                <Pt c={c} x={0} y={0.5} series="lib-c1" />
                <Pt c={c} x={4} y={MIXED_LEFT_LIMIT_4} series="lib-c2" open />
                <Pt c={c} x={4} y={1} series="lib-c1" />
                <VMark c={c} x={mean} series="lib-c3" label="mean 5/3" labelDy={14} />
                <HaloText x={c.sx(0) - 6} y={c.sy(0.26)} anchor="end" size={12}>jump 1/2</HaloText>
                <HaloText x={c.sx(4) - 6} y={c.sy(0.84)} anchor="end" size={12}>jump 1/3</HaloText>
                <HaloText x={c.sx(2)} y={c.sy(0.5 + 2 / 24) + 20} anchor="middle" size={12}>slope 1/24</HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <p className="mt-3 text-sm text-ink">1/2 + 1/6 + 1/3 = 1</p>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch05Visual({ id }: { id: string }) {
  switch (id) {
    case 'f5-1':
      return <F51Fig />
    case 'f5-2':
      return <F52Fig />
    case 'f5-3':
      return <F53Fig />
    case 'i5-1':
      return <I51 />
    case 'i5-2':
      return <I52 />
    case 'f5-4':
      return <F54Fig />
    default:
      return null
  }
}

