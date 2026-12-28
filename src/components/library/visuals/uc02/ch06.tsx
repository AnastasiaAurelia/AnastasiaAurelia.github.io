import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { Arrow, ButtonRow, DragPoint, Plane, PlaneText, PolyLine, Segment, fmt, usePlane, type Series, type Vec2 } from '@/components/library/viz-kit'
import { Note } from './parts-ch04-06'
import { AreaUnder, PlaneArea, sampleFn } from './parts-ch10-12'
import { LegendList, Panel, PanelGrid, PlaneRect, ScaledSvg, SelectField, SeriesDot, Status, UnitFrame, useSvgId, Fig } from './shared'
import { LegendItem } from '@/components/library/viz-kit'
import {
  DIST_OPTIONS,
  F61_BAND,
  F61_T1,
  F61_T2,
  F62_A,
  F62_B,
  F62_P,
  F62_Q,
  F63_AT_MEAN,
  F63_MEAN,
  F63_MODE,
  F63_PEAK,
  F63_POSTERIOR,
  F63_PRIOR,
  F64_AXIS_MAX,
  F64_INTERVALS,
  F61_AXIS_MAX,
  I61_DEFAULT,
  I61_MIN,
  I62_DEFAULT,
  I63_DEFAULT,
  bitA0,
  bitA1,
  bitCompute,
  bitPosterior,
  condArea61,
  condMean61,
  condPeak61,
  density64,
  densityPolyline,
  densityY64,
  dens63,
  formsTriangle,
  g64,
  marginal61,
  meetProbability,
  numericConvolution,
  overlap,
  posteriorText,
  stickPieces,
  sumDensity,
  supportEnd,
  type DistId,
} from './math-ch06'

const p4 = (v: number) => (Number.isFinite(v) ? v.toFixed(4) : '—')
const f3 = (v: number) => (Number.isFinite(v) ? v.toFixed(3) : '—')

/** Polygon filled with diagonal hatching in a series colour (data coordinates), inside a <Plane>. */
function HatchPoly({ pts, series = 'lib-c2' }: { pts: Vec2[]; series?: Series }) {
  const { sx, sy } = usePlane()
  const id = useSvgId()
  const col = `var(--${series})`
  return (
    <g>
      <defs>
        <pattern id={`hatch-${id}`} width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={7} style={{ stroke: col }} strokeWidth={1.25} opacity={0.55} />
        </pattern>
      </defs>
      <polygon points={pts.map((p) => `${sx(p[0])},${sy(p[1])}`).join(' ')} fill={`url(#hatch-${id})`} style={{ stroke: col }} strokeWidth={1} />
    </g>
  )
}

const HM = 22
/** Heat map of 8xy over the triangle 0 ≤ x ≤ y ≤ 1 (opacity ∝ height), clipped to the triangle. */
function HeatTriangle() {
  const { sx, sy } = usePlane()
  const id = useSvgId()
  const tri = [[0, 0], [0, 1], [1, 1]] as Vec2[]
  return (
    <g>
      <defs>
        <clipPath id={`tri-${id}`}>
          <polygon points={tri.map((p) => `${sx(p[0])},${sy(p[1])}`).join(' ')} />
        </clipPath>
      </defs>
      <g clipPath={`url(#tri-${id})`}>
        {Array.from({ length: HM * HM }, (_, k) => {
          const i = k % HM
          const j = Math.floor(k / HM)
          const x0 = i / HM
          const y0 = j / HM
          const v = 8 * (x0 + 0.5 / HM) * (y0 + 0.5 / HM)
          return <rect key={k} x={sx(x0)} y={sy(y0 + 1 / HM)} width={sx(x0 + 1 / HM) - sx(x0) + 0.5} height={sy(y0) - sy(y0 + 1 / HM) + 0.5} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.06 + (0.8 * v) / 8 }} />
        })}
      </g>
      <polygon points={tri.map((p) => `${sx(p[0])},${sy(p[1])}`).join(' ')} fill="none" className="stroke-ink-muted" strokeWidth={1.25} />
    </g>
  )
}

const STROKE: Record<string, string> = { 'lib-c1': 'stroke-[var(--lib-c1)]', 'lib-c2': 'stroke-[var(--lib-c2)]', 'lib-c3': 'stroke-[var(--lib-c3)]', 'lib-c4': 'stroke-[var(--lib-c4)]' }

/* ───────────────────────── f6-1 ───────────────────────── */

function F61() {
  const ticks: [number, string][] = [[0, '12:00'], [1 / 3, '12:20'], [2 / 3, '12:40'], [1, '1:00']]
  return (
    <Fig
      id="f6-1"
      number="6.1"
      title="The meeting problem: under a uniform joint density, probability is the shaded fraction of the square."
      note="Each point of the square is a pair of arrival times, and the joint density is flat, so probability equals area. The friends meet when the point lies within 1/3 hour of the diagonal; the two white corners are the pairs of times that miss."
    >
      <Plane x={[-0.22, 1.08]} y={[-0.2, 1.14]} bare maxHeight={420} label="The unit square of arrival times, first friend horizontal and second vertical, from noon to one o'clock. The diagonal band where the arrival times differ by at most 20 minutes is shaded and has area 5/9; the two white corner triangles, hatched, each have area 2/9">
        <UnitFrame ticks={ticks} xName="first friend's arrival" yName="second friend's arrival" />
        <PlaneArea pts={F61_BAND} series="lib-c1" opacity={0.3} />
        <HatchPoly pts={F61_T1} />
        <HatchPoly pts={F61_T2} />
        <Segment a={[0, 0]} b={[1, 1]} className="stroke-ink-muted" dashed width={1} />
        <Segment a={[0, 1 / 3]} b={[2 / 3, 1]} className={STROKE['lib-c1']} dashed width={2} />
        <Segment a={[1 / 3, 0]} b={[1, 2 / 3]} className={STROKE['lib-c1']} dashed width={2} />
        <PlaneText at={[0.5, 0.5]} anchor="middle" offset={[0, -8]} className="fill-ink text-[12px]">meet: area 5/9</PlaneText>
        <PlaneText at={[2 / 9, 7 / 9]} anchor="middle" offset={[0, 4]} className="fill-ink text-[12px]">2/9</PlaneText>
        <PlaneText at={[7 / 9, 2 / 9]} anchor="middle" offset={[0, 4]} className="fill-ink text-[12px]">2/9</PlaneText>
        <Arrow from={[1 / 3, 1.045]} to={[0, 1.045]} series="lib-c2" width={1.5} />
        <Arrow from={[1 / 3, 1.045]} to={[2 / 3, 1.045]} series="lib-c2" width={1.5} />
        <PlaneText at={[1 / 3, 1.045]} anchor="middle" offset={[0, -6]} className="fill-ink text-[12px]">2/3</PlaneText>
        <Arrow from={[0.05, 2 / 3]} to={[0.05, 1 / 3 + 0.02]} series="lib-c2" width={1.5} />
        <Arrow from={[0.05, 2 / 3]} to={[0.05, 1 - 0.02]} series="lib-c2" width={1.5} />
        <PlaneText at={[0.07, 2 / 3]} anchor="start" offset={[0, 4]} className="fill-ink text-[12px]">2/3</PlaneText>
      </Plane>
      <p className="mt-3 text-sm text-ink">P(meet) = 1 − 2(2/9) = 5/9 ≈ {fmt(meetProbability(1 / 3), 3)}</p>
      <LegendList>
        <LegendItem series="lib-c1">band |x − y| ≤ 1/3 (the friends meet), area 5/9</LegendItem>
        <LegendItem series="lib-c2">hatched corners: the pairs of times that miss, area 2/9 each</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f6-2 ───────────────────────── */

function StickRow({ label, point, y }: { label: string; point: [number, number]; y: number }) {
  const [a, b, c] = stickPieces(point[0], point[1])
  const ok = formsTriangle(point[0], point[1])
  const X0 = 26
  const W = 190
  const segs = [a, b, c]
  const cols = ['var(--lib-c1)', 'var(--lib-c3)', 'var(--lib-c1)']
  let acc = 0
  return (
    <g>
      <text x={0} y={y + 14} fontSize={13} fontWeight={700} className="fill-ink">{label}</text>
      {segs.map((len, i) => {
        const x = X0 + acc * W
        acc += len
        const long = len >= 0.5
        return (
          <g key={i}>
            <rect x={x} y={y} width={len * W - 1} height={20} style={{ fill: long ? 'var(--lib-c4)' : cols[i], fillOpacity: 0.55 }} />
            <text x={x + (len * W) / 2} y={y + 15} textAnchor="middle" fontSize={11} className="fill-ink">{len.toFixed(1)}</text>
          </g>
        )
      })}
      <text x={X0 + W + 8} y={y + 15} fontSize={12} className="fill-ink">{ok ? '✓ triangle' : '✗ too long'}</text>
    </g>
  )
}

function F62() {
  const ticks: [number, string][] = [[0, '0'], [0.5, '1/2'], [1, '1']]
  return (
    <Fig
      id="f6-2"
      number="6.2"
      title="Breaking a stick at two uniform points: the three pieces form a triangle on two small triangles of total area 1/4."
      note="Each point is a pair of break positions; the density is flat, so probability is area. The shaded triangles are the break pairs for which all three pieces are shorter than half the stick, the condition for forming a triangle."
    >
      <Plane x={[-0.22, 1.08]} y={[-0.2, 1.08]} bare maxHeight={420} label="The unit square of two break points, first break horizontal and second vertical. The diagonal splits the cases x less than y and x greater than y. Two shaded triangles of area 1/8 each, with corners (0, 1/2), (1/2, 1/2), (1/2, 1) and (1/2, 0), (1, 1/2), (1/2, 1/2), are the pairs that give a triangle. Point P at (0.3, 0.7) is inside, point Q at (0.2, 0.9) is outside">
        <UnitFrame ticks={ticks} xName="first break x" yName="second break y" />
        <PlaneArea pts={F62_A} series="lib-c1" opacity={0.35} />
        <PlaneArea pts={F62_B} series="lib-c1" opacity={0.35} />
        <Segment a={[0, 0]} b={[1, 1]} className="stroke-ink-muted" width={1.5} />
        <Segment a={[0.5, 0]} b={[0.5, 1]} className={STROKE['lib-c3']} dashed width={1.5} />
        <Segment a={[0, 0.5]} b={[1, 0.5]} className={STROKE['lib-c3']} dashed width={1.5} />
        <Segment a={[0, 0.5]} b={[0.5, 1]} className={STROKE['lib-c3']} dashed width={1.5} />
        <Segment a={[0.5, 0]} b={[1, 0.5]} className={STROKE['lib-c3']} dashed width={1.5} />
        <PlaneText at={[1 / 3, 2 / 3]} anchor="middle" offset={[0, 4]} className="fill-ink text-[12px]">1/8</PlaneText>
        <PlaneText at={[2 / 3, 1 / 3]} anchor="middle" offset={[0, 4]} className="fill-ink text-[12px]">1/8</PlaneText>
        <PlaneText at={[0.06, 0.96]} anchor="start" className="fill-ink-muted text-[12px]">x &lt; y</PlaneText>
        <PlaneText at={[0.94, 0.06]} anchor="end" className="fill-ink-muted text-[12px]">x &gt; y</PlaneText>
        <SeriesDot at={F62_P} series="lib-c2" r={5} />
        <PlaneText at={F62_P} anchor="start" offset={[8, 14]} className="fill-ink text-[12px]">P</PlaneText>
        <SeriesDot at={F62_Q} series="lib-c4" r={5} ring />
        <PlaneText at={F62_Q} anchor="start" offset={[8, -6]} className="fill-ink text-[12px]">Q</PlaneText>
        <SeriesDot at={[0.5, 0.5]} series="muted" r={3} />
      </Plane>
      <p className="label-mono mt-4 mb-1 text-ink-muted">Pieces at the two sample points, drawn to scale</p>
      <ScaledSvg w={300} h={70} maxWidth={340} label="Two sticks to scale. P gives pieces 0.3, 0.4, 0.3, all shorter than one half, so a triangle is possible. Q gives pieces 0.2, 0.7, 0.1, and the 0.7 piece is too long">
        <StickRow label="P" point={F62_P} y={4} />
        <StickRow label="Q" point={F62_Q} y={38} />
      </ScaledSvg>
      <p className="mt-3 text-sm text-ink">P(triangle) = 1/8 + 1/8 = 1/4</p>
      <Note>The diagonal y = x has probability zero and is drawn only as a boundary. The grey dot at (1/2, 1/2) is degenerate: the pieces would be 1/2, 0, 1/2.</Note>
    </Fig>
  )
}

/* ───────────────────────── i6-1 ───────────────────────── */

function I61() {
  const [y0, setY0] = useState(I61_DEFAULT)
  const [msg, setMsg] = useState<string | null>(null)
  const check = (raw: string) => {
    const v = Number(raw.replace(/[,\s]/g, '').replace('−', '-'))
    if (raw.trim() !== '' && Number.isFinite(v) && v < I61_MIN) setMsg('conditional density not defined at y0 = 0')
    else setMsg(null)
  }
  const reset = () => {
    setY0(I61_DEFAULT)
    setMsg(null)
  }
  const fY = marginal61(y0)
  const peak = condPeak61(y0)
  const off = peak > F61_AXIS_MAX
  const area = condArea61(y0)
  const rawPts: Vec2[] = [[0, 0], [y0, 8 * y0 * y0], [y0, 0]]
  const condPts: Vec2[] = [[0, 0], [y0, peak], [y0, 0]]
  return (
    <Fig
      id="i6-1"
      number="6.3"
      kind="Interactive"
      title="A conditional density is a slice of the joint density, rescaled to have area 1."
      note="The horizontal line picks the value y0 that we are told Y has taken. The dashed curve is the joint density along that line; the solid curve is the same shape rescaled to area 1, which is the conditional density of X. As y0 decreases the slice shrinks but the conditional density narrows and rises."
    >
      <div
        onBlurCapture={(e) => {
          const t = e.target as HTMLInputElement
          if (t.type === 'text') check(t.value)
        }}
        onKeyDownCapture={(e) => {
          const t = e.target as HTMLInputElement
          if (t.type === 'text' && e.key === 'Enter') check(t.value)
        }}
        onChangeCapture={(e) => {
          if ((e.target as HTMLInputElement).type === 'range') setMsg(null)
        }}
      >
        <ControlGrid max={1}>
          <SliderField label="y0 (the observed value of Y)" value={y0} min={I61_MIN} max={1} step={0.01} onChange={setY0} format={(v) => v.toFixed(2)} />
        </ControlGrid>
      </div>
      <ButtonRow>
        <ResetButton onClick={reset} />
      </ButtonRow>
      {msg ? <Status>{msg}: y0 was set to 0.05</Status> : null}
      <div className="mt-4">
        <PanelGrid>
          <div className="min-w-0">
            <Panel title="Joint density 8xy on the triangle 0 ≤ x ≤ y ≤ 1">
              <Plane x={[0, 1]} y={[0, 1]} maxHeight={320} tickStep={0.2} axisLabels={['x', 'y']} label={`Heat map of the joint density 8xy on the triangle with x at most y, darkest near (1, 1) where it reaches 8; a horizontal line at y equal ${fmt(y0, 2)} is drawn with its segment inside the triangle thickened`}>
                <HeatTriangle />
                <Segment a={[0, y0]} b={[1, y0]} className={STROKE['lib-c1']} dashed width={1.25} />
                <Segment a={[0, y0]} b={[y0, y0]} className={STROKE['lib-c1']} width={5} />
                <PlaneText at={[1, y0]} anchor="end" offset={[-4, -6]} className="fill-ink text-[12px]">y = y0</PlaneText>
              </Plane>
              <p className="mt-1 text-xs text-ink-muted">Darker = taller density; the maximum is 8 at (1, 1).</p>
            </Panel>
            <div className="mt-4">
              <Panel title="Marginal f_Y(y) = 4y³">
                <Plane x={[0, 1]} y={[0, 4.4]} equal={false} aspect={0.45} maxHeight={200} tickStep={[0.2, 1]} label={`Marginal density of Y, 4 y cubed on 0 to 1, with a dot at y0 equal ${fmt(y0, 2)} and height ${f3(fY)}`}>
                  <PolyLine pts={sampleFn(marginal61, 0, 1, 80)} series="lib-c1" width={2.25} />
                  <SeriesDot at={[y0, fY]} series="lib-c1" r={5} />
                </Plane>
              </Panel>
            </div>
          </div>
          <Panel title="Slice and conditional density of X given Y = y0">
            <Plane x={[0, 1]} y={[0, F61_AXIS_MAX]} equal={false} aspect={0.95} maxHeight={420} tickStep={[0.2, 2]} axisLabels={['x', 'density']} label={`Dashed: the joint density along the line y equal ${fmt(y0, 2)}, with area f of Y of y0 equal ${f3(fY)}. Solid: the conditional density of X, 2x over y0 squared on 0 to y0, with area 1 and peak ${f3(peak)}${off ? ', which is off the scale and clipped at the top' : ''}. A marker shows the conditional mean ${f3(condMean61(y0))}`}>
              <PlaneArea pts={rawPts} series="lib-c2" opacity={0.15} />
              <PlaneArea pts={condPts} series="lib-c1" opacity={0.2} />
              <PolyLine pts={rawPts} series="lib-c2" width={2} dashed />
              <PolyLine pts={condPts} series="lib-c1" width={2.5} />
              <Segment a={[condMean61(y0), 0]} b={[condMean61(y0), F61_AXIS_MAX]} className={STROKE['lib-c3']} dashed width={2} />
              <PlaneText at={[condMean61(y0), F61_AXIS_MAX]} anchor="start" offset={[5, 14]} series="lib-c3">mean</PlaneText>
              <PlaneText at={[0.02, 9.3]} anchor="start" className="fill-ink text-[12px]">solid: area = 1</PlaneText>
              <PlaneText at={[0.02, 8.5]} anchor="start" className="fill-ink-muted text-[12px]">dashed: area = f_Y(y0) = {f3(fY)}</PlaneText>
            </Plane>
            {off ? <Status>peak 2/y0 = {f3(peak)} (off scale)</Status> : null}
          </Panel>
        </PanelGrid>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-[var(--lib-c2)]', '5 4'), label: 'raw slice 8·x·y0' },
          { swatch: lineSwatch('stroke-[var(--lib-c1)]'), label: 'conditional density 2x/y0²' },
          { swatch: lineSwatch('stroke-[var(--lib-c3)]', '5 4'), label: 'conditional mean 2y0/3' },
        ]}
      />
      <StatGrid cols={4}>
        <Stat label="f_Y(y0) = 4y0³" value={f3(fY)} />
        <Stat label="E[X | Y = y0] = 2y0/3" value={f3(condMean61(y0))} />
        <Stat label="peak 2/y0" value={f3(peak)} />
        <Stat label="area under conditional (trapezoid)" value={f3(area)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── i6-2 ───────────────────────── */

function I62() {
  const D = I62_DEFAULT
  const [p, setP] = useState(D.p)
  const [sigma, setSigma] = useState(D.sigma)
  const [y, setY] = useState(D.y)
  const reset = () => {
    setP(D.p)
    setSigma(D.sigma)
    setY(D.y)
  }
  const r = bitCompute(p, sigma, y)
  const a1 = (v: number) => bitA1(p, sigma, v)
  const a0 = (v: number) => bitA0(p, sigma, v)
  const mix = (v: number) => a1(v) + a0(v)
  const post = (v: number) => bitPosterior(p, sigma, v)
  const tOff = r.threshold < -4 || r.threshold > 4
  const barX = y > 2.6 ? y - 0.4 : y + 0.15
  const extreme = p <= 0.01 + 1e-9 || p >= 0.99 - 1e-9
  return (
    <Fig
      id="i6-2"
      number="6.4"
      kind="Interactive"
      title="Inferring a bit from a noisy voltage: the posterior is the share of the observed height that comes from each weighted noise curve."
      note="The two curves are the noise densities for each transmitted level, each multiplied by its prior probability. At the observed voltage, the posterior probability of a 1 is the fraction of the total height contributed by the blue curve. Moving the prior slides the threshold; widening the noise merges the curves and pulls the posterior towards the prior."
    >
      <ControlGrid>
        <SliderField label="p (prior probability of a 1)" value={p} min={0.01} max={0.99} step={0.01} onChange={setP} format={(v) => v.toFixed(2)} />
        <SliderField label="σ (noise standard deviation)" value={sigma} min={0.2} max={3} step={0.05} onChange={setSigma} format={(v) => v.toFixed(2)} />
        <SliderField label="y (observed voltage)" value={y} min={-4} max={4} step={0.01} onChange={setY} format={(v) => v.toFixed(2)} />
      </ControlGrid>
      <ButtonRow>
        <ResetButton onClick={reset} />
      </ButtonRow>
      {extreme ? <Status>prior nearly certain: data barely matter</Status> : null}
      <p className="label-mono mt-5 mb-1 text-ink-muted">Weighted likelihoods A1(y) = p·f(y | 1) and A0(y) = (1 − p)·f(y | 0)</p>
      <Plane x={[-4, 4]} y={[0, 0.8]} equal={false} aspect={0.5} maxHeight={300} tickStep={[1, 0.2]} axisLabels={['y', 'height']} label={`Weighted noise densities for a transmitted 1 (blue) and 0 (orange), their sum in grey, and a vertical line at the observed voltage ${fmt(y, 2)} where the heights are ${p4(r.a1)} and ${p4(r.a0)}; dashed line at the threshold ${tOff ? 'off scale' : fmt(r.threshold, 3)}`}>
        <PolyLine pts={sampleFn(mix, -4, 4, 200)} series="lib-ink" width={1} opacity={0.6} />
        <PolyLine pts={sampleFn(a1, -4, 4, 200)} series="lib-c1" width={2.5} />
        <PolyLine pts={sampleFn(a0, -4, 4, 200)} series="lib-c2" width={2.5} />
        {!tOff ? (
          <g>
            <Segment a={[r.threshold, 0]} b={[r.threshold, 0.8]} className="stroke-ink-muted" dashed width={1.5} />
            <PlaneText at={[r.threshold, 0.8]} anchor="start" offset={[5, 14]} className="fill-ink-muted text-[12px]">threshold</PlaneText>
          </g>
        ) : (
          <PlaneText at={[r.threshold < 0 ? -4 : 4, 0.7]} anchor={r.threshold < 0 ? 'start' : 'end'} offset={[r.threshold < 0 ? 6 : -6, 0]} className="fill-ink text-[12px]">
            {r.threshold < 0 ? `◀ threshold off scale (y* = ${fmt(r.threshold, 2)})` : `threshold off scale (y* = ${fmt(r.threshold, 2)}) ▶`}
          </PlaneText>
        )}
        <Segment a={[y, 0]} b={[y, 0.8]} className={STROKE['lib-c4']} width={2} />
        <SeriesDot at={[y, r.a1]} series="lib-c1" r={5} />
        <SeriesDot at={[y, r.a0]} series="lib-c2" r={5} />
        <PlaneRect x={[barX, barX + 0.25]} y={[0, r.a1]} series="lib-c1" fillOpacity={0.7} strokeWidth={1} />
        <PlaneRect x={[barX, barX + 0.25]} y={[r.a1, r.a1 + r.a0]} series="lib-c2" fillOpacity={0.7} strokeWidth={1} />
        <DragPoint at={[y, 0]} onChange={(pt) => setY(Math.min(4, Math.max(-4, pt[0])))} label="observed voltage y" series="lib-c4" snap={0.01} step={0.05} shiftFactor={10} />
      </Plane>
      <p className="label-mono mt-5 mb-1 text-ink-muted">Posterior P(X = 1 | Y = y)</p>
      <Plane x={[-4, 4]} y={[0, 1.05]} equal={false} aspect={0.42} maxHeight={260} tickStep={[1, 0.25]} axisLabels={['y', 'posterior']} label={`Posterior probability of a 1 against the observed voltage, rising from 0 to 1; at y equal ${fmt(y, 2)} it is ${posteriorText(r.posterior)}; a dotted line shows the prior ${fmt(p, 2)}`}>
        <Segment a={[-4, 0.5]} b={[4, 0.5]} className="stroke-line" width={1.25} />
        <Segment a={[-4, p]} b={[4, p]} className="stroke-ink-muted" dashed width={1.5} />
        <PlaneText at={[-4, p]} anchor="start" offset={[6, -6]} className="fill-ink-muted text-[12px]">prior {fmt(p, 2)}</PlaneText>
        <PolyLine pts={sampleFn(post, -4, 4, 200)} series="lib-c1" width={2.5} />
        {!tOff ? <Segment a={[r.threshold, 0]} b={[r.threshold, 1.05]} className="stroke-ink-muted" dashed width={1.25} /> : null}
        <Segment a={[y, 0]} b={[y, r.posterior]} className={STROKE['lib-c4']} width={1.5} dashed />
        <SeriesDot at={[y, r.posterior]} series="lib-c1" r={5.5} />
      </Plane>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-[var(--lib-c1)]'), label: 'A1: a 1 was sent (level +1)' },
          { swatch: lineSwatch('stroke-[var(--lib-c2)]'), label: 'A0: a 0 was sent (level −1)' },
          { swatch: lineSwatch('stroke-ink-muted'), label: 'f_Y = A1 + A0' },
          { swatch: lineSwatch('stroke-[var(--lib-c4)]'), label: 'observed y' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="A1(y)" value={p4(r.a1)} />
        <Stat label="A0(y)" value={p4(r.a0)} />
        <Stat label="P(X = 1 | Y = y)" value={posteriorText(r.posterior)} emphasis />
        <Stat label="threshold y*" value={fmt(r.threshold, 3)} />
        <Stat label="error probability Pe" value={p4(r.pe)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f6-3 ───────────────────────── */

function F63() {
  const post = useMemo(() => sampleFn(F63_POSTERIOR, 0, 1, 200), [])
  return (
    <Fig
      id="f6-3"
      number="6.5"
      title="A flat prior for a machine's reliability, and the posterior after it worked on 4 of 5 days."
      note="The dashed line is the prior belief that every reliability q between 0 and 1 is equally likely. After four working days out of five the posterior concentrates near high reliabilities; its peak is at the observed frequency 0.8, while its mean 5/7, the probability that the machine works tomorrow, is pulled slightly towards 1/2 by the prior."
    >
      <Plane x={[0, 1]} y={[0, 2.6]} equal={false} aspect={0.62} maxHeight={400} tickStep={[0.1, 0.5]} axisLabels={['q', 'density']} label="Prior density equal to 1 on 0 to 1 as a dashed horizontal line, and the posterior density 30 q to the fourth times 1 minus q, peaking at 2.458 at q equal 0.8; dotted lines mark the mode 0.8 and the mean 5/7, 0.714">
        <AreaUnder f={F63_PRIOR} a={0} b={1} series="lib-c2" opacity={0.1} />
        <AreaUnder f={F63_POSTERIOR} a={0} b={1} series="lib-c1" opacity={0.2} />
        <PolyLine pts={[[0, 1], [1, 1]]} series="lib-c2" width={2.25} dashed />
        <PolyLine pts={post} series="lib-c1" width={2.5} />
        <Segment a={[F63_MODE, 0]} b={[F63_MODE, F63_PEAK]} className={STROKE['lib-c3']} dashed width={2} />
        <Segment a={[F63_MEAN, 0]} b={[F63_MEAN, F63_AT_MEAN]} className={STROKE['lib-c3']} dashed width={2} />
        <SeriesDot at={[F63_MODE, F63_PEAK]} series="lib-c1" r={4.5} />
        <PlaneText at={[0.02, 1]} anchor="start" offset={[0, -7]} series="lib-c2">prior</PlaneText>
        <PlaneText at={[0.02, 2.45]} anchor="start" series="lib-c1">posterior after 4 of 5</PlaneText>
        <PlaneText at={[F63_MODE, 0.25]} anchor="end" offset={[-6, 0]} className="fill-ink text-[12px]">mode = 4/5</PlaneText>
        <PlaneText at={[F63_MEAN, 0.75]} anchor="end" offset={[-6, 0]} className="fill-ink text-[12px]">mean = 5/7</PlaneText>
        <PlaneText at={[F63_MEAN, 0.6]} anchor="end" offset={[-6, 0]} className="fill-ink text-[12px]">= P(works tomorrow)</PlaneText>
      </Plane>
      <Note>Each area = 1. Posterior: 30q⁴(1 − q), P(B) = 1/6; peak 1536/625 = 2.458 at q = 0.8; value 2.231 at the mean 5/7 = 0.714.</Note>
    </Fig>
  )
}

/* ───────────────────────── f6-4 ───────────────────────── */

function F64() {
  const [i1, i2] = F64_INTERVALS
  const imgs = F64_INTERVALS.map(([a, b]) => [g64(a), g64(b)] as [number, number])
  const lens = imgs.map(([a, b]) => b - a)
  const paramPts = useMemo(() => Array.from({ length: 481 }, (_, i) => 0.02 + (0.96 * i) / 480).map((x) => [g64(x), density64(x)] as Vec2), [])
  const cols = ['lib-c2', 'lib-c3'] as const
  const gPts = useMemo(() => sampleFn(g64, 0, 1, 120), [])
  return (
    <Fig
      id="f6-4"
      number="6.6"
      title="Where a monotonic function is flat, the derived density is high."
      note="The left panel shows the function g and two input intervals of equal probability. Where g is flat the interval is squeezed into a short range of y, so the density of Y there is tall; where g is steep it is stretched, so the density is low. Both shaded regions on the right have area 0.05."
    >
      <PanelGrid>
        <Panel title="y = g(x) = x − sin(2πx)/(2π)">
          <Plane x={[-0.06, 1.04]} y={[-0.06, 1.04]} maxHeight={380} tickStep={0.25} axisLabels={['x', 'y']} label={`Graph of g on 0 to 1, flat at both ends. Input interval ${i1[0]} to ${i1[1]} maps to ${fmt(imgs[0][0], 4)} to ${fmt(imgs[0][1], 4)}; input interval ${i2[0]} to ${i2[1]} maps to ${fmt(imgs[1][0], 3)} to ${fmt(imgs[1][1], 3)}; each input interval has probability 0.05`}>
            <PolyLine pts={gPts} series="lib-c1" width={2.5} />
            {F64_INTERVALS.map(([a, b], k) => (
              <g key={k}>
                <Segment a={[a, g64(a)]} b={[a, 0]} className="stroke-ink-muted" dashed width={1} />
                <Segment a={[b, g64(b)]} b={[b, 0]} className="stroke-ink-muted" dashed width={1} />
                <Segment a={[a, g64(a)]} b={[0, g64(a)]} className="stroke-ink-muted" dashed width={1} />
                <Segment a={[b, g64(b)]} b={[0, g64(b)]} className="stroke-ink-muted" dashed width={1} />
                <Segment a={[a, 0]} b={[b, 0]} className={STROKE[cols[k]]} width={5} />
                <Segment a={[0, g64(a)]} b={[0, g64(b)]} className={STROKE[cols[k]]} width={5} />
              </g>
            ))}
            <PlaneText at={[0.16, 0.22]} anchor="start" series="lib-c2">prob 0.05</PlaneText>
            <PlaneText at={[0.6, 0.12]} anchor="start" series="lib-c3">prob 0.05</PlaneText>
          </Plane>
        </Panel>
        <Panel title="density of Y = g(X)">
          <Plane x={[0, 1]} y={[0, F64_AXIS_MAX]} equal={false} aspect={0.95} maxHeight={380} tickStep={[0.25, 1]} axisLabels={['y', 'f_Y(y)']} label="Density of Y equal g of X, tall near y equal 0 and y equal 1 and lowest, 0.5, at y equal 0.5; the curve is clipped at height 5. The image intervals are shaded, each with area 0.05; marked points are (0.5, 0.5) and (0.091, 1.0)">
            <AreaUnder f={densityY64} a={imgs[0][0]} b={imgs[0][1]} series="lib-c2" opacity={0.4} samples={60} />
            <AreaUnder f={densityY64} a={imgs[1][0]} b={imgs[1][1]} series="lib-c3" opacity={0.4} samples={60} />
            <PolyLine pts={paramPts} series="lib-c1" width={2.5} />
            <SeriesDot at={[0.5, 0.5]} series="lib-c1" r={4.5} />
            <PlaneText at={[0.5, 0.5]} anchor="middle" offset={[0, 20]} className="fill-ink text-[12px]">(0.5, 0.5)</PlaneText>
            <SeriesDot at={[g64(0.25), 1]} series="lib-c1" r={4.5} />
            <PlaneText at={[g64(0.25), 1]} anchor="start" offset={[8, -2]} className="fill-ink text-[12px]">(0.091, 1.0)</PlaneText>
            <PlaneText at={[0.7, 0.5]} anchor="start" offset={[-6, -34]} series="lib-c3">area 0.05</PlaneText>
            <PlaneText at={[0.14, 3.2]} anchor="start" series="lib-c2">area 0.05</PlaneText>
            <Arrow from={[0.04, 3.9]} to={[0.04, 4.9]} series="lib-c4" width={2} />
            <Arrow from={[0.96, 3.9]} to={[0.96, 4.9]} series="lib-c4" width={2} />
            <PlaneText at={[0.5, 4.6]} anchor="middle" className="fill-ink-muted text-[11px]">density grows without bound</PlaneText>
            <PlaneText at={[0.5, 4.25]} anchor="middle" className="fill-ink-muted text-[11px]">where g is flat</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        {F64_INTERVALS.map(([a, b], k) => (
          <LegendItem key={k} series={cols[k]}>
            input [{fmt(a, 2)}, {fmt(b, 2)}] (probability 0.05) → image [{fmt(imgs[k][0], k ? 3 : 4)}, {fmt(imgs[k][1], k ? 3 : 4)}], length {fmt(lens[k], 4)}
          </LegendItem>
        ))}
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i6-3 ───────────────────────── */

function I63() {
  const D = I63_DEFAULT
  const [fx, setFx] = useState<DistId>(D.fx)
  const [fy, setFy] = useState<DistId>(D.fy)
  const [w, setW] = useState(D.w)
  const reset = () => {
    setFx(D.fx)
    setFy(D.fy)
    setW(D.w)
  }
  const ov = overlap(fx, fy, w)
  const closed = ov ? sumDensity(fx, fy, w) : 0
  const numeric = numericConvolution(fx, fy, w)
  const ex = supportEnd(fx)
  const ey = supportEnd(fy)
  const curveX = useMemo(() => densityPolyline((x) => dens63(fx, x), -1, 6, [0, ex]), [fx, ex])
  const flipped = useMemo(() => densityPolyline((x) => dens63(fy, w - x), -1, 6, [w, w - ey]), [fy, w, ey])
  const product = useMemo<Vec2[]>(() => {
    if (!ov) return []
    const n = 200
    const pts: Vec2[] = Array.from({ length: n + 1 }, (_, i) => {
      const x = ov[0] + ((ov[1] - ov[0]) * i) / n
      return [x, dens63(fx, x) * dens63(fy, w - x)] as Vec2
    })
    return [[ov[0], 0], ...pts, [ov[1], 0]]
  }, [ov, fx, fy, w])
  const kinks = useMemo(() => {
    const out: number[] = []
    if (Number.isFinite(ex)) out.push(ex)
    if (Number.isFinite(ey)) out.push(ey)
    if (Number.isFinite(ex) && Number.isFinite(ey)) out.push(ex + ey)
    return out
  }, [ex, ey])
  const full = useMemo(() => sampleFn((v) => sumDensity(fx, fy, v), -1, 6, 240, [0, ...kinks]), [fx, fy, kinks])
  const hasExp = fx === 'exp' || fy === 'exp'
  const name = (d: DistId) => DIST_OPTIONS.find((o) => o.value === d)!.label
  const range = ov ? `[${fmt(ov[0], 2)}, ${fmt(ov[1], 2)}]` : 'empty'
  return (
    <Fig
      id="i6-3"
      number="6.7"
      kind="Interactive"
      title="Convolution by flip and shift: the density of X + Y at w is the area under f_X(x) f_Y(w − x)."
      note="The blue curve is the density of X; the orange curve is the density of Y flipped and slid so that its origin sits at w. Their product, shaded, has area equal to the density of X + Y at w, plotted as the moving dot below. Sliding w traces the whole density of the sum."
    >
      <ControlGrid>
        <SelectField label="f_X" value={fx} onChange={(v) => setFx(v as DistId)} options={DIST_OPTIONS} />
        <SelectField label="f_Y" value={fy} onChange={(v) => setFy(v as DistId)} options={DIST_OPTIONS} />
        <SliderField label="w" value={w} min={-1} max={6} step={0.01} onChange={setW} format={(v) => v.toFixed(2)} />
      </ControlGrid>
      <ButtonRow>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <p className="label-mono mt-5 mb-1 text-ink-muted">Product f_X(x) f_Y(w − x) over x</p>
      <Plane x={[-1, 6]} y={[0, 1.2]} equal={false} aspect={0.42} maxHeight={280} tickStep={[1, 0.2]} axisLabels={['x', 'density']} label={`Density of X (blue), the density of Y flipped and shifted to w equal ${fmt(w, 2)} (orange), and their shaded product whose area is ${f3(closed)}`}>
        {product.length ? <PlaneArea pts={product} series="lib-c3" opacity={0.4} /> : null}
        <PolyLine pts={curveX} series="lib-c1" width={2.5} />
        <PolyLine pts={flipped} series="lib-c2" width={2.5} />
        <Segment a={[w, 0]} b={[w, 1.2]} className="stroke-ink-muted" dashed width={1.25} />
        <PlaneText at={[-1, 1.2]} anchor="start" offset={[6, 14]} series="lib-c3">shaded area = f_W(w)</PlaneText>
        {hasExp ? <PlaneText at={[6, 1.2]} anchor="end" offset={[-6, 28]} className="fill-ink-muted text-[11px]">tail continues</PlaneText> : null}
        <DragPoint at={[w, 0]} onChange={(pt) => setW(Math.min(6, Math.max(-1, pt[0])))} label="shift w" series="lib-c3" snap={0.01} step={0.05} shiftFactor={10} />
      </Plane>
      <p className="label-mono mt-4 mb-1 text-ink-muted">Density of the sum W = X + Y</p>
      <Plane x={[-1, 6]} y={[0, 1.2]} equal={false} aspect={0.34} maxHeight={220} tickStep={[1, 0.2]} axisLabels={['w', 'f_W']} label={`Density of the sum ${name(fx)} plus ${name(fy)} drawn faintly, with a dot at w equal ${fmt(w, 2)} and height ${f3(closed)}`}>
        <PolyLine pts={full} series="lib-ink" width={1.5} opacity={0.45} />
        <Segment a={[w, 0]} b={[w, closed]} className="stroke-ink-muted" dashed width={1.25} />
        <SeriesDot at={[w, closed]} series="lib-c3" r={5.5} />
      </Plane>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-[var(--lib-c1)]'), label: `f_X: ${name(fx)}` },
          { swatch: lineSwatch('stroke-[var(--lib-c2)]'), label: `f_Y(w − x): ${name(fy)}, flipped and shifted` },
          { swatch: lineSwatch('stroke-[var(--lib-c3)]'), label: 'product (shaded) and f_W(w) (dot)' },
        ]}
      />
      {!ov ? <Status>no overlap: this sum is impossible</Status> : null}
      <StatGrid cols={3}>
        <Stat label="f_W(w), closed form" value={f3(closed)} />
        <Stat label="area of the product (trapezoid)" value={f3(numeric)} />
        <Stat label="overlap of the supports" value={range} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch06Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f6-1':
      return <F61 />
    case 'f6-2':
      return <F62 />
    case 'i6-1':
      return <I61 />
    case 'i6-2':
      return <I62 />
    case 'f6-3':
      return <F63 />
    case 'f6-4':
      return <F64 />
    case 'i6-3':
      return <I63 />
    default:
      return null
  }
}
