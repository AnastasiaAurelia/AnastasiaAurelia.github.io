import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { DragPoint, LegendItem, Plane, PlaneText, Poly, PolyLine, Segment, StrictSliderField, fmt, type Vec2 } from '@/components/library/viz-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { BandRect, Pt, Seg } from '../uc03/shared'
import { Fig, Lines, Panel, PanelGrid, signed } from './shared'
import { Area, ClipBox, HRule, PixelArrow, Trace, VRule, areaUnder, sample } from './chart'
import { NoteBox, SBar, VBracket } from './draw'
import {
  F92_AB,
  F93,
  F94_EDGES,
  F95_POINTS,
  I91_DEFAULT,
  I91_ES,
  I91_LOSSES,
  I91_VAR,
  I92_DEFAULT,
  I92_START_TOTAL,
  Z_95,
  f94Gross,
  f94Nets,
  f92Numbers,
  normalPdf,
  normalVarEs,
  partiesFor,
  ruF,
  ruState,
  saving,
  triangle,
  triangleTotal,
} from './math-ch09'

const minus = (s: string) => s.replace('-', '−')
const range = (a: number, b: number) => `Allowed range: ${a} to ${b}`

/* ───────────── f9-1 ───────────── */

function F91Fig() {
  const { var: v, es } = useMemo(() => normalVarEs(), [])
  const curve = useMemo(() => sample(normalPdf, -4, 4, 320), [])
  const tail = useMemo(() => areaUnder(sample(normalPdf, Z_95, 4, 120)), [])
  return (
    <Fig
      id="f9-1"
      number="9.1"
      title="Value at Risk marks where the worst 5 percent of outcomes begins; Expected Shortfall is the average inside that tail."
      note="The horizontal axis measures loss in standard deviations; a larger value is a worse outcome. The shaded region is the worst 5 percent of outcomes. VaR is where it starts; ES is its centre of mass."
    >
      <ChartPlot
        x={[-4, 4]}
        y={[0, 0.45]}
        xTicks={[-4, -3, -2, -1, 0, 1, 2, 3, 4]}
        yTicks={[0, 0.1, 0.2, 0.3, 0.4]}
        xFormat={(t) => minus(String(t))}
        yFormat={(t) => fmt(t, 1)}
        xLabel="loss x (in units of σ)"
        yLabel="probability density"
        label={`Standard normal loss density with peak 0.3989. A dashed line at the mean 0, a solid line at VaR 0.95 = ${fmt(v, 4)} and a solid line at ES 0.95 = ${fmt(es, 4)}; the area to the right of the VaR, the worst 5 percent of outcomes, is shaded, and an arrow from the VaR line to the ES line marks the average loss inside the tail.`}
        height={(w) => Math.min(400, Math.max(290, w * 0.6))}
      >
        {(c) => (
          <g>
            <Area pts={tail} c={c} series="lib-c2" opacity={0.4} />
            <VRule c={c} x={0} series="muted" width={1.5} />
            <Trace pts={curve} c={c} series="lib-c1" width={2.5} />
            <VRule c={c} x={v} series="lib-c2" dashed={false} width={2} />
            <VRule c={c} x={es} series="lib-c3" dashed={false} width={2} />
            <PixelArrow x1={c.sx(v)} x2={c.sx(es)} y={c.sy(0.2)} series="lib-ink" />
            <HaloText x={c.sx(v) - 6} y={c.sy(0.32)} anchor="end" size={11} series="lib-c2" bold>VaR {fmt(v, 4)}</HaloText>
            <HaloText x={c.sx(es) + 6} y={c.sy(0.27)} size={11} series="lib-c3" bold>ES {fmt(es, 4)}</HaloText>
            <HaloText x={c.sx(0) + 5} y={c.sy(0.43)} size={11} series="muted">mean 0</HaloText>
            <HaloText x={c.sx(3.95)} y={c.sy(0.06)} anchor="end" size={11} series="lib-c2" bold>tail 0.05</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Standard normal loss density (μ = 0, σ = 1, β = 0.95; peak φ(0) = 0.3989)</LegendItem>
        <LegendItem series="lib-c2">VaR₀.₉₅ = {fmt(v, 4)}; shaded: tail probability 1 − β = 0.05</LegendItem>
        <LegendItem series="lib-c3">ES₀.₉₅ = {fmt(es, 4)}; the arrow from VaR to ES marks the average loss inside the tail</LegendItem>
        <li>Grey dashed: the mean, x = 0.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── i9-1 ───────────── */

const KINKS = [0, ...I91_LOSSES, 22]

function I91Fig() {
  const [alpha, setAlpha] = useState<number>(I91_DEFAULT)
  const s = useMemo(() => ruState(alpha), [alpha])
  const curve = useMemo(() => KINKS.map((a) => [a, ruF(a)] as Vec2), [])
  const f = s.f
  const sl = s.kink ? s.kink.left : s.slope
  const sr = s.slope
  const seg = (slope: number, dir: -1 | 1): Vec2[] => [[alpha, f], [alpha + dir * 1.4, f + dir * 1.4 * slope]]
  const nearestHint = alpha >= 0 && alpha <= 22
  return (
    <Fig
      id="i9-1"
      number="9.2"
      kind="Interactive"
      title="Slide the threshold α along the Rockafellar–Uryasev curve and watch its minimum equal ES, with the minimiser at VaR."
      note="Each loss above the threshold adds half a unit of penalty per unit of excess, so the curve falls while more than two losses lie above α and rises once fewer than two do. The lowest value is the ES and the left end of the flat stretch is the VaR."
    >
      <Plane x={[0, 22]} y={[0, 40]} equal={false} aspect={0.64} maxHeight={440} tickStep={[2, 10]} axisLabels={['α (millions)', 'F(α)']} label={`Rockafellar–Uryasev curve F(α) = α + ½ Σ [lᵢ − α]₊ for ten losses, falling from 36.5 at α = 0 to its minimum 17 on the flat interval from 10 to 14 and rising afterwards. A movable point at α = ${fmt(alpha, 1)} has F = ${fmt(f, 2)}.`}>
        <Poly pts={[[10, 0], [14, 0], [14, 40], [10, 40]]} series="lib-c4" opacity={0.16} width={0} />
        <Segment a={[0, I91_ES]} b={[22, I91_ES]} dashed />
        <Segment a={[I91_VAR, 0]} b={[I91_VAR, 40]} dashed />
        {I91_LOSSES.map((l) => (
          <Segment key={l} a={[l, 0]} b={[l, 1.1]} className="stroke-ink" width={2} />
        ))}
        <PolyLine pts={curve} series="lib-c1" width={2.75} />
        <PolyLine pts={[[10, 17], [14, 17]]} series="lib-c4" width={6} opacity={0.55} />
        <PlaneText at={[0.3, I91_ES]} offset={[0, -6]} className="fill-ink text-[12px] font-semibold">ES = 17</PlaneText>
        <PlaneText at={[I91_VAR, 39]} offset={[6, 0]} className="fill-ink text-[12px] font-semibold">VaR = 10</PlaneText>
        <PolyLine pts={seg(sl, -1)} series="lib-c3" width={3} />
        <PolyLine pts={seg(sr, 1)} series="lib-c3" width={3} />
        {nearestHint ? <DragPoint at={[alpha, f]} onChange={(p) => setAlpha(Math.min(22, Math.max(0, Number(p[0].toFixed(1)))))} label="Threshold α on the curve" series="lib-c2" snap={0.1} step={0.1} shiftFactor={10} /> : null}
      </Plane>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">F(α) = α + ½ Σᵢ [lᵢ − α]₊ for the ten losses 1, 2, 3, 4, 5, 6, 8, 10, 14, 20</LegendItem>
        <LegendItem series="lib-c2">The point α (drag it, or use the slider or arrow keys)</LegendItem>
        <LegendItem series="lib-c3">Tangent (one segment each side of α; they differ at a kink)</LegendItem>
        <LegendItem series="lib-c4">Flat stretch [10, 14], where F is at its minimum 17</LegendItem>
        <li>Ticks on the α axis mark the ten losses; dashed lines: ES = 17 and VaR = 10.</li>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="α" message={range(0, 22)} label="Threshold α" value={alpha} min={0} max={22} step={0.1} unit="millions" format={(v) => fmt(v, 1)} onChange={setAlpha} />
        </ControlGrid>
        <div className="mt-4">
          <ResetButton onClick={() => setAlpha(I91_DEFAULT)} />
        </div>
      </div>
      <Lines>
        {s.kink ? <p role="status">Kink: slope jumps from {minus(fmt(s.kink.left, 1))} to {minus(fmt(s.kink.right, 1))}.</p> : null}
        {s.flat ? <p role="status">Flat: every α here gives the minimum.</p> : null}
        {s.kink && (alpha === 10 || alpha === 14) ? <p>At the ends of the flat stretch the minimum is also attained (F = 17).</p> : null}
      </Lines>
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="F(α)" value={fmt(s.f, 2)} emphasis />
          <Stat label="Losses above α" value={String(s.above)} />
          <Stat label="Slope 1 − (losses above)/2" value={minus(fmt(s.slope, 1))} sub={s.kink ? 'right-hand slope at a kink' : undefined} />
          <Stat label="VaR₀.₈" value="10" />
          <Stat label="ES₀.₈" value="17" />
          <Stat label="Gap F(α) − 17" value={fmt(s.gap, 2)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── f9-2 ───────────── */

function RiskPanel({ title, values, sum, label }: { title: string; values: [number, number, number]; sum: number; label: string }) {
  const names = ['A', 'B', 'A+B']
  return (
    <ChartPlot
      x={[0.4, 3.6]}
      y={[0, 80]}
      xTicks={[1, 2, 3]}
      yTicks={[0, 20, 40, 60, 80]}
      xFormat={(v) => names[v - 1]}
      yLabel="risk number (loss units)"
      label={`${title}: bars A = ${fmt(values[0], 2)}, B = ${fmt(values[1], 2)}, A+B = ${fmt(values[2], 2)}; dashed marker for the sum of parts at ${fmt(sum, 0)}. ${label}`}
      height={(w) => Math.min(380, Math.max(280, w * 0.7))}
    >
      {(c) => (
        <g>
          {values.map((v, i) => (
            <SBar key={i} c={c} x={i + 1} w={0.6} to={v} series={i < 2 ? 'lib-c1' : 'lib-c2'} title={`${names[i]}: ${fmt(v, 2)}`} minH={0} />
          ))}
          <line x1={c.sx(0.4)} x2={c.sx(3.6)} y1={c.sy(sum) - (sum === 0 ? 3 : 0)} y2={c.sy(sum) - (sum === 0 ? 3 : 0)} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={2} strokeDasharray="6 4" />
          <HaloText x={c.sx(0.45)} y={c.sy(sum) - (sum === 0 ? 9 : 6)} size={11} series="muted">sum of parts = {fmt(sum, 0)}</HaloText>
          {values.map((v, i) => (
            <HaloText key={i} x={c.sx(i + 1)} y={c.sy(v) - (v === 0 ? 24 : 5)} anchor="middle" size={12} bold>{fmt(v, Number.isInteger(v) ? 0 : 2)}</HaloText>
          ))}
        </g>
      )}
    </ChartPlot>
  )
}

function F92Fig() {
  const n = useMemo(() => f92Numbers(), [])
  const ES_A = n.esA
  return (
    <Fig
      id="f9-2"
      number="9.3"
      title="Combining two risks raises VaR above the sum of the parts, but not ES."
      note="Bars are the risk numbers of the three portfolios at the 95 percent level. The dashed marker is what subadditivity says the combined bar must not exceed. VaR breaks the rule; ES respects it."
    >
      <PanelGrid>
        <Panel
          title="VaR₀.₉₅"
          footer={
            <>
              <span className="font-semibold" style={{ color: 'var(--lib-c3)' }}>A+B exceeds the sum of parts: {fmt(n.varAB, 0)} &gt; {fmt(n.varA + n.varA, 0)}.</span>
              <table className="mt-2 w-full max-w-xs border-collapse text-sm tabular-nums text-ink">
                <caption className="sr-only">Loss distribution of A+B</caption>
                <thead>
                  <tr className="border-b border-line text-left text-ink-muted"><th className="py-0.5 pr-3 font-normal">A+B loss</th><th className="py-0.5 font-normal">probability</th></tr>
                </thead>
                <tbody>
                  {F92_AB.map((a) => (
                    <tr key={a.loss} className="border-b border-line/60"><td className="py-0.5 pr-3">{a.loss}</td><td className="py-0.5">{fmt(a.prob, 4)}</td></tr>
                  ))}
                </tbody>
              </table>
            </>
          }
        >
          <RiskPanel title="VaR at the 95 percent level" values={[n.varA, n.varA, n.varAB]} sum={n.varA + n.varA} label="A+B exceeds the sum of parts." />
        </Panel>
        <Panel title="ES₀.₉₅" footer={<span className="font-semibold" style={{ color: 'var(--lib-c3)' }}>A+B below the sum of parts: {fmt(n.esAB, 2)} ≤ {fmt(ES_A * 2, 0)}.</span>}>
          <RiskPanel title="ES at the 95 percent level" values={[n.esA, n.esA, n.esAB]} sum={ES_A * 2} label="A+B is below the sum of parts." />
        </Panel>
      </PanelGrid>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <LegendItem series="lib-c1">A, B (each loses 60 with probability 0.03)</LegendItem>
        <LegendItem series="lib-c2">A+B (independent copies added)</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────── f9-3 ───────────── */

const mporPath = (t: number) => {
  const u = t / F93.mpor
  return F93.vm + (F93.endValue - F93.vm) * (0.55 * u + 0.45 * u * u)
}

function F93Fig() {
  const before = useMemo<[number, number][]>(() => [[-5, F93.vm], [0, F93.vm]], [])
  const after = useMemo(() => sample(mporPath, 0, F93.mpor, 60), [])
  const top = F93.vm + F93.im
  return (
    <Fig
      id="f9-3"
      number="9.4"
      evidence="SYNTHESIS"
      title="Variation margin covers the value at default; initial margin covers the move during the Margin Period of Risk."
      note="Before the default the parties settle changes in value every day, so the exposure stays near zero. After the default no more variation margin arrives, and the position can drift for the whole Margin Period of Risk. The drift is purely illustrative."
    >
      <ChartPlot
        x={[-5, 10]}
        y={[15, 30]}
        xTicks={[-5, 0, 5, 10]}
        yTicks={[15, 20, 25, 30]}
        xFormat={(t) => minus(String(t))}
        xLabel="time (days)"
        yLabel="position value (millions)"
        padRight={84}
        label="Schematic position value against time. Before the default at day 0 the value is 20 and the variation margin held is 20. After the default the value drifts up to 26.5 at the close-out on day 10, the Margin Period of Risk of ten business days. The initial margin of 4 covers 20 to 24; the uncovered loss is 2.5 and the total move during the period is 6.5. The drift is illustrative."
        height={(w) => Math.min(420, Math.max(320, w * 0.68))}
      >
        {(c) => (
          <g>
            <BandRect c={c} x={[0, F93.mpor]} series="muted" opacity={0.08} />
            <BandRect c={c} x={[-5, 10]} y={[F93.vm, top]} series="lib-c2" opacity={0.3} />
            <HRule c={c} y={F93.vm} series="lib-c2" dashed={false} width={2.25} />
            <VRule c={c} x={0} series="muted" dotted dashed={false} width={1.5} />
            <VRule c={c} x={F93.mpor} series="muted" dotted dashed={false} width={1.5} />
            <ClipBox c={c}>
              <Trace pts={before} c={c} series="lib-c1" width={2.75} />
              <Trace pts={after} c={c} series="lib-c1" width={2.75} dashed />
            </ClipBox>
            <Pt c={c} x={F93.mpor} y={F93.endValue} series="lib-c1" r={4.5} />
            <VBracket x={c.sx(10) + 8} y1={c.sy(top)} y2={c.sy(F93.endValue)} series="lib-c3" width={2} />
            <HaloText x={c.sx(10) + 18} y={c.sy((top + F93.endValue) / 2) - 2} size={11} series="lib-c3" bold>uncovered</HaloText>
            <HaloText x={c.sx(10) + 18} y={c.sy((top + F93.endValue) / 2) + 11} size={11} series="lib-c3" bold>loss 2.5</HaloText>
            <VBracket x={c.sx(10) - 10} y1={c.sy(F93.vm)} y2={c.sy(F93.endValue)} dir={-1} series="lib-ink" width={1.5} />
            <HaloText x={c.sx(10) - 20} y={c.sy(21.6)} anchor="end" size={11}>move during MPOR = 6.5</HaloText>
            <HaloText x={c.sx(-4.8)} y={c.sy(F93.vm) - 5} size={11} series="lib-c2" bold>VM = 20</HaloText>
            <HaloText x={c.sx(-4.8)} y={c.sy(22.3)} size={11} series="lib-c2" bold>IM = 4</HaloText>
            <HaloText x={c.sx(0) - 5} y={c.box.t + 13} anchor="end" size={11} series="muted">default</HaloText>
            <HaloText x={c.sx(10) - 5} y={c.box.t + 13} anchor="end" size={11} series="muted">close-out</HaloText>
            <HaloText x={c.sx(5)} y={c.sy(16.6)} anchor="middle" size={11} series="muted">Margin Period of Risk</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Value path: solid before the default, dashed after (schematic, from 20 at day 0 to 26.5 at day 10)</LegendItem>
        <LegendItem series="lib-c2">Variation margin VM = 20 (line) and initial margin IM = 4 (band from 20 to 24)</LegendItem>
        <LegendItem series="lib-c3">Uncovered loss 24 → 26.5 = 2.5, left over after IM</LegendItem>
        <li>Shaded interval [0, 10]: Margin Period of Risk, ten business days. Numbers are those of Worked example 9.9.</li>
      </ul>
    </Fig>
  )
}

/* ───────────── f9-4 ───────────── */

const NODE_POS: Record<string, [number, number]> = { A: [50, 60], B: [210, 60], C: [210, 190], D: [50, 190] }
const R = 16

function arrowPath(a: [number, number], b: [number, number], ra: number, rb: number, colour: string, width: number) {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const len = Math.hypot(dx, dy)
  const ux = dx / len
  const uy = dy / len
  const s: [number, number] = [a[0] + ux * ra, a[1] + uy * ra]
  const e: [number, number] = [b[0] - ux * rb, b[1] - uy * rb]
  const h = 9
  const bx = e[0] - ux * h
  const by = e[1] - uy * h
  return (
    <g>
      <line x1={s[0]} y1={s[1]} x2={bx} y2={by} style={{ stroke: colour }} strokeWidth={width} />
      <polygon points={`${e[0]},${e[1]} ${bx - uy * 4.5},${by + ux * 4.5} ${bx + uy * 4.5},${by - ux * 4.5}`} style={{ fill: colour }} />
    </g>
  )
}

function NetworkSvg({ cleared, label }: { cleared: boolean; label: string }) {
  const nets = f94Nets()
  const gross = f94Gross()
  const ccp: [number, number] = [130, 125]
  return (
    <svg viewBox="0 0 260 250" role="img" aria-label={label} className="block h-auto w-full max-w-full select-none">
      {cleared ? (
        <>
          {Object.entries(NODE_POS).map(([k, p]) => {
            const v = nets[k] === 0 ? 0 : -nets[k]
            const long = v > 0
            const col = 'var(--lib-c2)'
            const w = 1.5 + (Math.abs(v) / 30) * 3
            const [from, to] = long ? [p, ccp] : [ccp, p]
            const mid: [number, number] = [(p[0] + ccp[0]) / 2, (p[1] + ccp[1]) / 2]
            const side = p[0] < 130 ? -1 : 1
            return (
              <g key={k}>
                {arrowPath(from, to, from === p ? R : 22, to === p ? R : 22, col, w)}
                <text x={mid[0] + side * 14} y={mid[1] + (p[1] < 125 ? -6 : 14)} textAnchor="middle" fontSize={12} fontWeight={700} style={{ fill: col }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>{signed(v, 0)}</text>
              </g>
            )
          })}
          <rect x={ccp[0] - 22} y={ccp[1] - 22} width={44} height={44} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.25, stroke: 'var(--lib-c3)' }} strokeWidth={2} />
          <text x={ccp[0]} y={ccp[1] + 4} textAnchor="middle" fontSize={12} fontWeight={700} className="fill-ink">CCP</text>
        </>
      ) : (
        <>
          {F94_EDGES.map(([a, b, v]) => {
            const pa = NODE_POS[a]
            const pb = NODE_POS[b]
            const mid: [number, number] = [(pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2]
            const horizontal = pa[1] === pb[1]
            const lx = horizontal ? mid[0] : mid[0] + (pa[0] > 130 ? 16 : -16)
            const ly = horizontal ? mid[1] + (pa[1] < 125 ? -9 : 17) : mid[1] + 4
            return (
              <g key={`${a}${b}`}>
                {arrowPath(pa, pb, R, R, 'var(--lib-c1)', 1.5 + (v / 50) * 3)}
                <text x={lx} y={ly} textAnchor="middle" fontSize={12} fontWeight={700} style={{ fill: 'var(--lib-c1)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>{v}</text>
              </g>
            )
          })}
        </>
      )}
      {Object.entries(NODE_POS).map(([k, p]) => (
        <g key={k}>
          <circle cx={p[0]} cy={p[1]} r={R} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} strokeWidth={1.75} />
          <text x={p[0]} y={p[1] + 4.5} textAnchor="middle" fontSize={13} fontWeight={700} className="fill-ink">{k}</text>
          {!cleared ? (
            <text x={p[0] + (p[0] < 130 ? 22 : -22)} y={p[1] + (p[1] < 125 ? 30 : -22)} textAnchor={p[0] < 130 ? 'start' : 'end'} fontSize={12} className="fill-ink-muted">{gross.per[k]}</text>
          ) : null}
        </g>
      ))}
    </svg>
  )
}

function F94Fig() {
  const nets = f94Nets()
  const gross = f94Gross()
  const net = Object.values(nets).reduce((s, v) => s + Math.abs(v), 0)
  return (
    <Fig
      id="f9-4"
      number="9.5"
      title="Novation to a central counterparty collapses each bank's bilateral positions into one net position."
      note="Edge labels are the sizes of positions in a single risk factor. The cleared panel shows each bank's net position; offsetting trades with different counterparties have cancelled."
    >
      <PanelGrid>
        <Panel title="Bilateral" footer={<>Total bilateral exposure per bank (small numbers by the nodes): A {gross.per.A}, B {gross.per.B}, C {gross.per.C}, D {gross.per.D}; total {gross.total}.</>}>
          <NetworkSvg cleared={false} label="Four banks at the corners of a square with directed bilateral positions A to B 30, B to C 50, C to D 20 and D to A 40, in millions of one risk factor; total bilateral exposure per bank A 70, B 80, C 70, D 60, total 280." />
        </Panel>
        <Panel title="Cleared" footer={<>Net positions: A −10 (short, arrow away from the CCP), B +20 (long, arrow towards it), C −30 (short), D +20 (long); total absolute {net}.</>}>
          <NetworkSvg cleared label="The same four banks each connected only to a central counterparty box: A short 10, B long 20, C short 30, D long 20; long positions are arrows towards the CCP and short positions arrows away from it; total absolute position 80." />
        </Panel>
      </PanelGrid>
      <NoteBox>exposure: {gross.total} → {net} ({fmt((net / gross.total) * 100, 0)} percent)</NoteBox>
    </Fig>
  )
}

/* ───────────── i9-2 ───────────── */

const TRI: Record<string, [number, number]> = { A: [130, 42], B: [225, 180], C: [35, 180] }
const TRI_EDGES: [string, string][] = [['A', 'B'], ['B', 'C'], ['C', 'A']]
const G_KINKS = [0, 3, 7, 12, 15]

function TriangleSvg({ pos, nets }: { pos: [number, number, number]; nets: [number, number, number] }) {
  const names = ['A', 'B', 'C']
  const lab = (i: number): [number, number] => {
    const [a, b] = TRI_EDGES[i]
    const pa = TRI[a]
    const pb = TRI[b]
    const mx = (pa[0] + pb[0]) / 2
    const my = (pa[1] + pb[1]) / 2
    return i === 0 ? [mx + 22, my - 6] : i === 1 ? [mx, my + 22] : [mx - 22, my - 6]
  }
  return (
    <svg viewBox="0 0 260 230" role="img" aria-label={`Triangle of three banks with positions A to B ${pos[0]}, B to C ${pos[1]}, C to A ${pos[2]}; net positions A ${nets[0]}, B ${nets[1]}, C ${nets[2]}`} className="mx-auto block h-auto w-full max-w-sm select-none">
      {TRI_EDGES.map(([a, b], i) => {
        const v = pos[i]
        const col = v > 0 ? 'var(--lib-c1)' : 'var(--lib-c2)'
        const [lx, ly] = lab(i)
        const w = 1.5 + Math.abs(v) * 0.5
        return (
          <g key={a + b}>
            {v === 0 ? (
              <line x1={TRI[a][0]} y1={TRI[a][1]} x2={TRI[b][0]} y2={TRI[b][1]} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1} strokeDasharray="2 4" strokeLinecap="round" />
            ) : v > 0 ? (
              arrowPath(TRI[a], TRI[b], R, R, col, w)
            ) : (
              arrowPath(TRI[b], TRI[a], R, R, col, w)
            )}
            <text x={lx} y={ly} textAnchor="middle" fontSize={12} fontWeight={700} style={{ fill: v === 0 ? 'var(--color-ink-muted)' : col }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>{v === 0 ? 'no trade' : minus(String(v))}</text>
          </g>
        )
      })}
      {names.map((k, i) => (
        <g key={k}>
          <circle cx={TRI[k][0]} cy={TRI[k][1]} r={R} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} strokeWidth={1.75} />
          <text x={TRI[k][0]} y={TRI[k][1] + 4.5} textAnchor="middle" fontSize={13} fontWeight={700} className="fill-ink">{k}</text>
          <text x={TRI[k][0] + (k === 'A' ? 0 : k === 'B' ? 0 : 0)} y={TRI[k][1] + (k === 'A' ? -24 : 34)} textAnchor="middle" fontSize={12} className="fill-ink">{`net ${minus(String(nets[i]))}`}</text>
        </g>
      ))}
    </svg>
  )
}

function I92Fig() {
  const [t, setT] = useState<number>(I92_DEFAULT)
  const s = useMemo(() => triangle(t), [t])
  const curve = useMemo(() => G_KINKS.map((k) => [k, triangleTotal(k)] as [number, number]), [])
  const reset = () => setT(I92_DEFAULT)
  return (
    <Fig
      id="i9-2"
      number="9.6"
      kind="Interactive"
      title="Move a trade around the triangle and find the size that minimises the total position."
      note="Each edge shows the position one bank holds against another, in millions of one risk factor. Moving a trade around the whole triangle changes all three positions equally and leaves each bank's net exposure alone. The total is smallest at the median."
    >
      <TriangleSvg pos={s.pos} nets={s.nets} />
      <ul className="mt-2 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Position positive along the arrow A→B→C→A (thickness ∝ size)</LegendItem>
        <LegendItem series="lib-c2">Position negative: the arrow is drawn in the direction the position actually runs</LegendItem>
        <li>Dotted thin line: the position is exactly 0 (no trade).</li>
      </ul>
      <div className="mt-4">
        <p className="label-mono mb-1 text-ink-muted">Total absolute position g(t)</p>
        <ChartPlot
          x={[0, 15]}
          y={[0, 25]}
          xTicks={[0, 3, 5, 7, 10, 12, 15]}
          yTicks={[0, 5, 10, 15, 20, 25]}
          xLabel="t (units moved around the cycle)"
          yLabel="g(t)"
          label={`Piecewise linear total position g(t) = |3 − t| + |12 − t| + |7 − t| on 0 to 15 with kinks at 3, 7 and 12 and minimum 9 at t = 7; current point t = ${fmt(t, 1)}, g = ${fmt(s.total, 1)}`}
          height={(w) => Math.min(340, Math.max(250, w * 0.55))}
        >
          {(c) => (
            <g>
              <HRule c={c} y={9} series="muted" width={1.25} />
              {[3, 7, 12].map((k) => (
                <VRule key={k} c={c} x={k} series="muted" dotted dashed={false} width={1.25} />
              ))}
              <Trace pts={curve} c={c} series="lib-c1" width={2.75} />
              <Seg c={c} a={[t, 0]} b={[t, s.total]} series="lib-c3" dash="2 4" width={1.5} />
              <Pt c={c} x={t} y={s.total} series="lib-c3" r={s.atKink ? 7 : 6} />
              <HaloText x={c.sx(15) - 3} y={c.sy(9) - 6} anchor="end" size={11} series="muted">minimum 9</HaloText>
            </g>
          )}
        </ChartPlot>
      </div>
      <div className="mt-4">
        <ControlGrid max={2}>
          <StrictSliderField name="t" message={range(0, 15)} label="Trade moved around the cycle t" value={t} min={0} max={15} step={0.5} unit="units" format={(v) => fmt(v, 1)} onChange={setT} />
        </ControlGrid>
        <div className="mt-4">
          <ResetButton onClick={reset} />
        </div>
      </div>
      <Lines>
        {s.atOptimum ? <p role="status" className="font-semibold">Optimum reached: total equals the sum of positive net positions (9).</p> : null}
        {s.pos.some((v) => v === 0) ? <p role="status">A position is exactly 0: no trade between that pair.</p> : null}
      </Lines>
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="Positions (AB, BC, CA)" value={`(${s.pos.map((v) => minus(fmt(v, 1))).join(', ')})`} />
          <Stat label="Total g(t)" value={fmt(s.total, 1)} emphasis />
          <Stat label={`Reduction from start (${I92_START_TOTAL})`} value={`${fmt(s.reduction, 1)} (${fmt(s.reductionPct, 1)} percent)`} />
          <Stat label="Net positions (A, B, C)" value={`(${s.nets.map((v) => minus(String(v))).join(', ')})`} />
          <Stat label="Lower bound Σ n⁺" value={String(s.lowerBound)} />
        </StatGrid>
      </div>
      <p className="mt-2 text-xs text-ink-muted">Starting positions (3, 12, 7); after moving t units the positions are 3 − t, 12 − t, 7 − t.</p>
    </Fig>
  )
}

/* ───────────── f9-5 ───────────── */

function F95Fig() {
  const curve = useMemo(() => sample(saving, 2, 50, 240), [])
  return (
    <Fig
      id="f9-5"
      number="9.7"
      evidence="SYNTHESIS"
      title="In an idealised random network the fraction of margin that can be saved is 1 − 1/√(N − 1)."
      note="The curve is the ratio of the expected optimised total position to the expected initial total for a network whose pairwise positions are independent and symmetric about zero. It illustrates the direction of the network effect, not any bank's actual savings."
    >
      <ChartPlot
        x={[2, 50]}
        y={[0, 1]}
        xTicks={[2, 5, 10, 20, 30, 40, 50]}
        yTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]}
        yFormat={(v) => fmt(v, 1)}
        xLabel="number of parties N"
        yLabel="expected fractional saving"
        label={`Expected fractional saving 1 − 1/√(N − 1) against the number of parties N from 2 to 50, rising with diminishing returns: ${F95_POINTS.map((n) => `N = ${n}: ${fmt(saving(n), 4)}`).join(', ')}. A dashed line at 0.9 notes that 90 percent needs N = ${partiesFor(0.9)}, off the axis.`}
        height={(w) => Math.min(420, Math.max(300, w * 0.66))}
      >
        {(c) => (
          <g>
            <HRule c={c} y={0.9} series="muted" width={1.5} />
            <HaloText x={c.sx(50) - 4} y={c.sy(0.9) - 6} anchor="end" size={11} series="muted">needs N = {partiesFor(0.9)} (off the axis)</HaloText>
            <Trace pts={curve} c={c} series="lib-c1" width={2.75} />
            {F95_POINTS.map((n) => (
              <g key={n}>
                <Pt c={c} x={n} y={saving(n)} series="lib-c2" r={4.5} />
                <HaloText x={c.sx(n) + (n === 2 ? 6 : 8)} y={c.sy(saving(n)) + (n === 2 ? -8 : 15)} size={11} series="lib-c2" bold>{fmt(saving(n), 4)}</HaloText>
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Expected saving 1 − 1/√(N − 1)</LegendItem>
        <LegendItem series="lib-c2">N = 2: {fmt(saving(2), 4)}; N = 3: {fmt(saving(3), 4)}; N = 5: {fmt(saving(5), 4)}; N = 10: {fmt(saving(10), 4)}; N = 20: {fmt(saving(20), 4)}; N = 25: {fmt(saving(25), 4)}</LegendItem>
      </ul>
      <NoteBox>Model: independent pairwise positions, one risk factor, margin proportional to total absolute position (author's illustration, not from the lecture).</NoteBox>
    </Fig>
  )
}

export function Ch09Visual({ id }: { id: string }) {
  switch (id) {
    case 'f9-1':
      return <F91Fig />
    case 'i9-1':
      return <I91Fig />
    case 'f9-2':
      return <F92Fig />
    case 'f9-3':
      return <F93Fig />
    case 'f9-4':
      return <F94Fig />
    case 'i9-2':
      return <I92Fig />
    case 'f9-5':
      return <F95Fig />
    default:
      return null
  }
}
