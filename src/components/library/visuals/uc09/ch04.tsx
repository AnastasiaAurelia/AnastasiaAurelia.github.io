import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { BandRect, Curve, Fig, HaloText, Hint, Panel, STROKE, Seg, Status, boxSw, fx, sample, seriesColour } from './shared'
import { Square, Star, SmallMultiples, runsOf } from './parts'
import {
  ASSETS,
  CLICKS,
  F41_POINTS,
  F43_PAIRS,
  F44_RHO_BELOW_B,
  I41_COURSE_B,
  I41_DEFAULT,
  I42_DEFAULT,
  I42_PRESETS,
  f41,
  f42Panels,
  f43Curve,
  f44Risk,
  i41,
  i42,
  i42Mu,
  i42Sigma,
  minVarWeight,
  portfolio,
  type I42Inputs,
} from './math-ch04'

const d2 = (v: number) => fx(v, 2)
const d3 = (v: number) => fx(v, 3)

/* ───────────────────────── f4-1 ───────────────────────── */

function F41Fig() {
  const m = useMemo(() => f41(), [])
  const R = 10
  const pMax = 0.19
  return (
    <Fig
      id="f4-1"
      number="4.1"
      title="JoAnne's eight scenarios: most of the probability lies where both returns are on the same side of their means."
      note="Each dot is a scenario; its area is its probability. The dashed lines are the two means. Dots in the shaded c1 quadrants add to the covariance, dots in the c2 quadrants subtract from it; here the positive side dominates, giving Cov = 1.777 and correlation 0.763."
    >
      <ChartPlot
        x={[4.5, 12]}
        y={[5.5, 12]}
        xTicks={(w) => (w < 420 ? [6, 8, 10, 12] : [5, 6, 7, 8, 9, 10, 11, 12])}
        yTicks={[6, 7, 8, 9, 10, 11, 12]}
        xLabel="Return of A (%)"
        yLabel="Return of B (%)"
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.65)))}
        label={`Scatter of eight scenarios of the returns of A and B, marker area proportional to probability. Dashed lines at the means ${m.mx.toFixed(3)} and ${m.my.toFixed(3)} split the plot into four quadrants; the upper-right and lower-left quadrants hold most of the probability. Cov(A, B) = ${m.cov.toFixed(4)}, correlation ${m.corr.toFixed(3)}.`}
      >
        {(c: ChartCtx) => (
          <g>
            <BandRect c={c} x={[m.mx, 12]} y={[m.my, 12]} series="lib-c1" opacity={0.12} />
            <BandRect c={c} x={[4.5, m.mx]} y={[5.5, m.my]} series="lib-c1" opacity={0.12} />
            <BandRect c={c} x={[4.5, m.mx]} y={[m.my, 12]} series="lib-c2" opacity={0.12} />
            <BandRect c={c} x={[m.mx, 12]} y={[5.5, m.my]} series="lib-c2" opacity={0.12} />
            <Seg c={c} a={[m.mx, 5.5]} b={[m.mx, 12]} dash="6 4" width={1.5} />
            <Seg c={c} a={[4.5, m.my]} b={[12, m.my]} dash="6 4" width={1.5} />
            <HaloText x={c.sx(m.mx) + 6} y={c.sy(11.55)} series="lib-c1" size={11}>
              product of deviations &gt; 0
            </HaloText>
            <HaloText x={c.sx(4.55)} y={c.sy(5.7)} series="lib-c1" size={11}>
              product of deviations &gt; 0
            </HaloText>
            <HaloText x={c.sx(4.55)} y={c.sy(10.2)} series="lib-c2" size={11}>
              product &lt; 0
            </HaloText>
            <HaloText x={c.sx(11.95)} y={c.sy(5.7)} anchor="end" series="lib-c2" size={11}>
              product &lt; 0
            </HaloText>
            <HaloText x={c.sx(4.55)} y={c.sy(11.7)} size={12} bold>
              {`Cov(A, B) = ${m.cov.toFixed(4)}, Corr = ${m.corr.toFixed(3)}`}
            </HaloText>
            {F41_POINTS.map((p, i) => {
              const r = R * Math.sqrt(p.p / pMax)
              const neg = m.weighted[i] < 0
              return (
                <g key={i}>
                  {neg ? <circle cx={c.sx(p.x)} cy={c.sy(p.y)} r={r + 3} style={{ fill: 'none', stroke: seriesColour('lib-c2') }} strokeWidth={2} /> : null}
                  <circle cx={c.sx(p.x)} cy={c.sy(p.y)} r={r} style={{ fill: seriesColour('lib-c3'), stroke: 'var(--color-paper)' }} strokeWidth={1.25}>
                    <title>{`Scenario ${i + 1}: A ${p.x}%, B ${p.y}%, probability ${p.p}`}</title>
                  </circle>
                  <HaloText x={c.sx(p.x) + r + 4} y={c.sy(p.y) + 4} size={11} bold>
                    {i + 1}
                  </HaloText>
                </g>
              )
            })}
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: boxSw(0, true), label: 'product of deviations > 0' },
          { swatch: boxSw(1, true), label: 'product of deviations < 0' },
          { swatch: <span className="block h-3 w-3 rounded-full border-2" style={{ borderColor: 'var(--lib-c2)' }} />, label: 'scenarios 4 and 6: negative contributions (−0.0197, −0.1293)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f4-2 ───────────────────────── */

function F42Fig() {
  const panels = useMemo(() => f42Panels(), [])
  return (
    <Fig
      id="f4-2"
      number="4.2"
      title="What different correlations look like."
      evidence={['SYNTHESIS']}
      note="Each panel has the same spread in both directions; only the way the values are paired changes. Correlation near plus or minus 1 means points near a line. The last panel shows a perfect relationship with zero correlation, because correlation sees only straight-line patterns."
    >
      <SmallMultiples>
        {panels.map((p, i) => {
          const series = i === 5 ? 'lib-c4' : p.target === 0 ? 'muted' : (p.target as number) > 0 ? 'lib-c1' : 'lib-c2'
          const title = i === 5 ? 'Y = X² (corr = 0.00)' : `${p.title} (${fx(p.corr, 2)})`
          return (
            <Panel key={i} title={title}>
              <ChartPlot
                x={[-3.5, 3.5]}
                y={[-3.5, 3.5]}
                xTicks={[-3, 0, 3]}
                yTicks={[-3, 0, 3]}
                xFormat={(v) => String(v).replace('-', '−')}
                yFormat={(v) => String(v).replace('-', '−')}
                height={(w) => Math.round(Math.max(150, w * 0.85))}
                label={`Scatter of 200 points, ${i === 5 ? 'Y equals X squared, shifted to be centred; the points lie on a parabola' : `target correlation ${p.title}`}; sample correlation ${fx(p.corr, 2)}.`}
              >
                {(c: ChartCtx) => (
                  <g>
                    <Seg c={c} a={[-3.5, 0]} b={[3.5, 0]} width={1} opacity={0.5} />
                    <Seg c={c} a={[0, -3.5]} b={[0, 3.5]} width={1} opacity={0.5} />
                    {p.x.map((x, k) => (
                      <circle key={k} cx={c.sx(x)} cy={c.sy(p.y[k])} r={2.4} style={{ fill: seriesColour(series), fillOpacity: 0.7 }} />
                    ))}
                  </g>
                )}
              </ChartPlot>
            </Panel>
          )
        })}
      </SmallMultiples>
      <Hint>Panel titles show the target correlation with the sample correlation of the 200 points in brackets.</Hint>
    </Fig>
  )
}

/* ───────────────────────── i4-1 ───────────────────────── */

const cv3 = (v: number | null) => (v === null ? '—' : v.toFixed(3))

function I41Fig() {
  const [a, setA] = useState(I41_DEFAULT.a)
  const [b, setB] = useState(I41_DEFAULT.b)
  const [rho, setRho] = useState(I41_DEFAULT.rho)
  const r = i41(a, b, rho)
  const reset = () => {
    setA(I41_DEFAULT.a)
    setB(I41_DEFAULT.b)
    setRho(I41_DEFAULT.rho)
  }
  const rows: { name: string; v: number | null; series: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'muted'; outline?: boolean }[] = [
    { name: 'CV service', v: r.cvX, series: 'lib-c1' },
    { name: 'CV product', v: r.cvY, series: 'lib-c2' },
    { name: 'CV total', v: r.cvR, series: 'lib-c3' },
    { name: 'weighted-average CV', v: r.cvAvg, series: 'muted', outline: true },
  ]
  const sdText = r.cancels ? '0 (risks cancel exactly)' : d3(r.sdR)
  return (
    <Fig
      id="i4-1"
      number="4.3"
      kind="Interactive"
      title="Mix two correlated revenue streams and watch the relative risk of the total."
      note="Click statistics are fixed at the course's values; you choose the prices and the correlation. The mean depends only on the prices; the total's standard deviation also depends on the correlation. The c3 bar never exceeds the grey bar, and touches it only at rho = 1."
    >
      <ControlGrid>
        <SliderField label="Price per service click a" value={a} min={0} max={0.1} step={0.005} onChange={setA} format={(v) => v.toFixed(3)} unit="$" />
        <SliderField label="Price per product click b" value={b} min={0} max={0.1} step={0.005} onChange={setB} format={(v) => v.toFixed(3)} unit="$" />
        <SliderField label="Correlation ρ" value={rho} min={-1} max={1} step={0.01} onChange={setRho} format={(v) => fx(v, 2)} />
      </ControlGrid>
      <ButtonRow>
        <ActionButton onClick={() => { setA(I41_COURSE_B.a); setB(I41_COURSE_B.b) }}>Course case (b): 0.03 / 0.07</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      {r.noRevenue ? <Status>No revenue: relative risk not defined</Status> : null}
      {r.oneStream ? <Status>Only one stream: no diversification</Status> : null}
      <div className="mt-4">
        <Panel title="Relative risk (standard deviation ÷ mean)">
          <ChartPlot
            x={[0, 0.6]}
            y={[0, 4]}
            xTicks={(w) => (w < 420 ? [0, 0.2, 0.4, 0.6] : [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6])}
            yTicks={[]}
            xFormat={(v) => v.toFixed(1)}
            xLabel="coefficient of variation"
            height={() => 270}
            label={`Horizontal bars of relative risk: service ${cv3(r.cvX)}, product ${cv3(r.cvY)}, total ${cv3(r.cvR)}, weighted average ${cv3(r.cvAvg)}.`}
          >
            {(c: ChartCtx) => (
              <g>
                {rows.map((row, i) => {
                  const mid = 3.5 - i
                  const top = c.sy(mid + 0.2)
                  const h = c.sy(mid - 0.2) - top
                  return (
                    <g key={row.name}>
                      <HaloText x={c.box.l + 4} y={top - 5} size={12}>
                        {`${row.name}${row.v === null ? ': not defined' : `  ${row.v.toFixed(3)}`}`}
                      </HaloText>
                      {row.v === null ? null : (
                        <rect x={c.box.l} y={top} width={Math.max(1, c.sx(row.v) - c.box.l)} height={h} style={row.outline ? { fill: 'none', stroke: 'var(--color-ink-muted)' } : { fill: seriesColour(row.series) }} strokeWidth={row.outline ? 2 : 0} />
                      )}
                    </g>
                  )
                })}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <div className="mt-4">
        <Panel title="Mean revenue by stream, with ± σ of the total">
          <ChartPlot
            x={[0, 65]}
            y={[0, 1]}
            xTicks={[0, 10, 20, 30, 40, 50, 60]}
            yTicks={[]}
            xLabel="revenue ($)"
            height={() => 150}
            label={`Stacked bar of mean revenue: service ${d2(r.svcMean)} dollars and product ${d2(r.prodMean)} dollars, total ${d3(r.meanR)}, with an error bar of plus or minus ${d3(r.sdR)} dollars.`}
          >
            {(c: ChartCtx) => (
              <g>
                <rect x={c.sx(0)} y={c.sy(0.8)} width={Math.max(0, c.sx(r.svcMean) - c.sx(0))} height={c.sy(0.4) - c.sy(0.8)} style={{ fill: seriesColour('lib-c1') }} />
                <rect x={c.sx(r.svcMean)} y={c.sy(0.8)} width={Math.max(0, c.sx(r.meanR) - c.sx(r.svcMean))} height={c.sy(0.4) - c.sy(0.8)} style={{ fill: seriesColour('lib-c2') }} />
                {r.noRevenue ? null : (
                  <g style={{ stroke: 'var(--color-ink)' }} strokeWidth={2}>
                    <line x1={c.sx(Math.max(0, r.meanR - r.sdR))} x2={c.sx(r.meanR + r.sdR)} y1={c.sy(0.6)} y2={c.sy(0.6)} />
                    <line x1={c.sx(Math.max(0, r.meanR - r.sdR))} x2={c.sx(Math.max(0, r.meanR - r.sdR))} y1={c.sy(0.6) - 7} y2={c.sy(0.6) + 7} />
                    <line x1={c.sx(r.meanR + r.sdR)} x2={c.sx(r.meanR + r.sdR)} y1={c.sy(0.6) - 7} y2={c.sy(0.6) + 7} />
                  </g>
                )}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend items={[{ swatch: boxSw(0), label: 'service clicks' }, { swatch: boxSw(1), label: 'product clicks' }, { swatch: boxSw(2), label: 'total' }, { swatch: <span className="block h-3 w-5 rounded-[2px] border-2 border-ink-muted" />, label: 'weighted average' }, { swatch: lineSwatch('stroke-ink'), label: '± σ of the total' }]} />
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="Service revenue mean · sd" value={`${d2(r.svcMean)} · ${d2(r.svcSd)}`} sub={`a·${CLICKS.muX}, a·${CLICKS.sdX} (dollars)`} />
          <Stat label="Product revenue mean · sd" value={`${d2(r.prodMean)} · ${d2(r.prodSd)}`} sub={`b·${CLICKS.muY}, b·${CLICKS.sdY} (dollars)`} />
          <Stat label="Total mean μ_R" value={d3(r.meanR)} emphasis />
          <Stat label="Total sd σ_R" value={sdText} emphasis />
          <Stat label="CV service · CV product" value={`${d3(r.cvX)} · ${d3(r.cvY)}`} />
          <Stat label="CV total · weighted-average CV" value={r.noRevenue ? 'not defined' : `${d3(r.cvR as number)} · ${d3(r.cvAvg as number)}`} sub={r.noRevenue ? <>No revenue: relative risk not defined</> : undefined} />
          <Stat label="Sum of sds" value={d3(r.sumSds)} />
          <Stat label="Sd if independent" value={d3(r.sdIndep)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f4-3 ───────────────────────── */

function F43Fig() {
  const curves = useMemo(() => F43_PAIRS.map((p) => f43Curve(p.first, p.second, p.rho)), [])
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const halves = F43_PAIRS.map((p) => portfolio(p.first, p.second, p.rho, 0.5))
  const wMin = minVarWeight(ASSETS.A, ASSETS.B, -0.2)
  const minAB = portfolio(ASSETS.A, ASSETS.B, -0.2, wMin)
  return (
    <Fig
      id="f4-3"
      number="4.4"
      title="Risk and expected return of every two-asset portfolio from the course's three assets."
      note="Each curve shows all splits between two assets, from one asset to the other. The more negative the correlation, the further the curve bends left of the straight line that perfect correlation would give. B-C never reaches the 10% line; A-B reaches it exactly at its 50/50 point."
    >
      <ChartPlot
        x={[0, 16]}
        y={[6, 14]}
        xTicks={(w) => (w < 420 ? [0, 4, 8, 12, 16] : [0, 2, 4, 6, 8, 10, 12, 14, 16])}
        yTicks={[6, 8, 10, 12, 14]}
        xLabel="Risk = standard deviation of return (%)"
        yLabel="Expected return (%)"
        height={(w) => Math.round(Math.min(460, Math.max(320, w * 0.72)))}
        label={`Risk and expected return of all two-asset portfolios: curves A-B, A-C and B-C with dashed straight lines for correlation 1. The 50/50 portfolios are at risk ${halves[0].risk.toFixed(3)} and return 10 for A-B, ${halves[1].risk.toFixed(3)} and 11 for A-C, ${halves[2].risk.toFixed(3)} and 8 for B-C. The region above the 10 percent floor is shaded.`}
      >
        {(c: ChartCtx) => (
          <g>
            <BandRect c={c} x={[0, 16]} y={[10, 14]} series="lib-c4" opacity={0.1} />
            <Seg c={c} a={[0, 10]} b={[16, 10]} dash="6 4" width={1.5} />
            <HaloText x={c.sx(15.9)} y={c.sy(13.65)} anchor="end" size={11}>
              meets 10% floor
            </HaloText>
            {F43_PAIRS.map((p, i) => (
              <g key={p.key}>
                <Seg c={c} a={[p.first.risk, p.first.mu]} b={[p.second.risk, p.second.mu]} series={series[i]} dash="5 4" width={1.5} opacity={0.4} />
                <Curve c={c} pts={curves[i]} series={series[i]} width={2.5} />
              </g>
            ))}
            <circle cx={c.sx(minAB.risk)} cy={c.sy(minAB.mu)} r={6} style={{ fill: 'var(--color-paper)', stroke: seriesColour('lib-c1') }} strokeWidth={2}>
              <title>{`Minimum-variance A-B portfolio: w = ${wMin.toFixed(4)}, risk ${minAB.risk.toFixed(3)}, return ${minAB.mu.toFixed(3)}`}</title>
            </circle>
            {halves.map((h, i) => (
              <Square key={i} c={c} x={h.risk} y={h.mu} series={series[i]} r={i === 0 ? 6 : 5} />
            ))}
            <HaloText x={c.sx(halves[0].risk) - 11} y={c.sy(10.25)} anchor="end" series="lib-c1" size={11}>
              best 50/50: risk 7.92%
            </HaloText>
            <HaloText x={c.sx(halves[1].risk) + 9} y={c.sy(11) + 4} series="lib-c2" size={11}>
              50/50
            </HaloText>
            <HaloText x={c.sx(halves[2].risk) + 9} y={c.sy(8) + 4} series="lib-c3" size={11}>
              50/50
            </HaloText>
            {(['A', 'B', 'C'] as const).map((k) => {
              const a = ASSETS[k]
              return (
                <g key={k}>
                  <circle cx={c.sx(a.risk)} cy={c.sy(a.mu)} r={7} style={{ fill: 'var(--color-ink)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
                  <HaloText x={c.sx(a.risk) + 11} y={c.sy(a.mu) + 4} size={13} bold>
                    {k}
                  </HaloText>
                </g>
              )
            })}
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'A-B (ρ = −0.20)' },
          { swatch: lineSwatch(STROKE[1]), label: 'A-C (ρ = −0.15)' },
          { swatch: lineSwatch(STROKE[2]), label: 'B-C (ρ = 0.30)' },
          { swatch: lineSwatch('stroke-ink-muted', '5 4'), label: 'straight line for ρ = 1' },
          { swatch: <span className="block h-2.5 w-2.5 bg-ink-muted" />, label: '50/50 mix' },
          { swatch: <span className="block h-2.5 w-2.5 rounded-full border-2" style={{ borderColor: 'var(--lib-c1)' }} />, label: `A-B minimum risk: w = ${wMin.toFixed(4)}, (${minAB.risk.toFixed(3)}, ${minAB.mu.toFixed(3)})` },
        ]}
      />
      <Hint>Assets (risk %, expected return %): A (13, 13), B (12, 7), C (15, 9). 50/50 points: A-B (7.915, 10.0), A-C (9.158, 11.0), B-C (10.920, 8.0).</Hint>
    </Fig>
  )
}

/* ───────────────────────── f4-4 ───────────────────────── */

function F44Fig() {
  const curve = useMemo(() => sample(f44Risk, -1, 1, 200), [])
  const marks: { rho: number; label: string; anchor: 'start' | 'end'; dy: number }[] = [
    { rho: -1, label: '0.5', anchor: 'start', dy: -9 },
    { rho: -0.2, label: 'course value 7.915', anchor: 'start', dy: 18 },
    { rho: 0, label: '8.846', anchor: 'start', dy: 18 },
    { rho: 1, label: '12.5', anchor: 'end', dy: 20 },
  ]
  return (
    <Fig
      id="f4-4"
      number="4.5"
      title="The risk of the 50/50 A-B portfolio as the correlation varies."
      note={`The weights and the two assets' risks are fixed; only their correlation changes. Below the dotted lines the 50/50 portfolio is safer than either asset alone, which happens for every rho below about ${fx(F44_RHO_BELOW_B, 2)} (where sqrt(78.25 + 78 rho) = 12).`}
    >
      <ChartPlot
        x={[-1, 1]}
        y={[0, 14]}
        xTicks={(w) => (w < 420 ? [-1, -0.5, 0, 0.5, 1] : [-1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1])}
        yTicks={[0, 2, 4, 6, 8, 10, 12, 14]}
        xFormat={(v) => String(Number(v.toFixed(2))).replace('-', '−')}
        xLabel="Correlation ρ_AB"
        yLabel="Portfolio risk (%)"
        height={(w) => Math.round(Math.min(400, Math.max(280, w * 0.6)))}
        label="Risk of the 50/50 A-B portfolio against the correlation: rising from 0.5 percent at correlation minus 1 through 7.915 at minus 0.2 and 8.846 at 0 to 12.5 at plus 1. Dotted lines at 12 (B alone) and 13 (A alone)."
      >
        {(c: ChartCtx) => (
          <g>
            <Seg c={c} a={[-1, 12]} b={[1, 12]} dash="2 4" width={1.5} />
            <Seg c={c} a={[-1, 13]} b={[1, 13]} dash="2 4" width={1.5} />
            <HaloText x={c.sx(-0.98)} y={c.sy(13) - 5} size={11}>
              A alone 13%
            </HaloText>
            <HaloText x={c.sx(-0.98)} y={c.sy(12) + 14} size={11}>
              B alone 12%
            </HaloText>
            <Curve c={c} pts={curve} series="lib-c1" width={2.5} />
            {marks.map((m) => {
              const y = f44Risk(m.rho)
              return (
                <g key={m.rho}>
                  <circle cx={c.sx(m.rho)} cy={c.sy(y)} r={5} style={{ fill: seriesColour('lib-c3'), stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
                  <HaloText x={c.sx(m.rho) + (m.anchor === 'start' ? 8 : -8)} y={c.sy(y) + m.dy} anchor={m.anchor} size={11} bold>
                    {m.label}
                  </HaloText>
                </g>
              )
            })}
          </g>
        )}
      </ChartPlot>
      <Hint>Expected return = 10% everywhere. Course values: ρ = −1 gives 0.5, ρ = −0.2 gives 7.915, ρ = 0 gives 8.846, ρ = 1 gives 12.5.</Hint>
    </Fig>
  )
}

/* ───────────────────────── i4-2 ───────────────────────── */

const pct3 = (v: number | null) => (v === null ? '—' : `${d3(v)}%`)

function I42Fig() {
  const [p, setP] = useState<I42Inputs>(I42_DEFAULT)
  const set = (k: keyof I42Inputs) => (v: number) => setP((q) => ({ ...q, [k]: v }))
  const r = i42(p)
  const preset = (k: keyof typeof I42_PRESETS) => setP((q) => ({ ...q, ...I42_PRESETS[k] }))
  const curve = useMemo(() => Array.from({ length: 201 }, (_, k) => k / 200), [])
  const pts1 = curve.map((w) => ({ w, pt: [i42Sigma(p, w), i42Mu(p, w)] as [number, number] }))
  const pts2 = curve.map((w) => ({ w, pt: [w, i42Sigma(p, w)] as [number, number] }))
  const inAllowed = (q: { w: number }) => (r.allowed ? q.w >= r.allowed[0] - 1e-12 && q.w <= r.allowed[1] + 1e-12 : false)
  const edge = r.wStar !== null && !r.wStarInside ? (r.wStar < 0 ? 0 : 1) : null
  return (
    <Fig
      id="i4-2"
      number="4.6"
      kind="Interactive"
      title="Two-asset portfolio explorer: minimum risk with and without a return floor."
      note="The weight w is the share invested in A; the rest goes into B. The hollow dot is the unconstrained minimum-risk portfolio, the star the least risky portfolio that meets the floor. When the hollow dot lies below the floor line, the star sits exactly on it."
    >
      <ControlGrid>
        <SliderField label="Expected return of A, μ_A" value={p.muA} min={0} max={20} step={0.5} onChange={set('muA')} format={(v) => v.toFixed(1)} unit="%" />
        <SliderField label="Risk of A, σ_A" value={p.sA} min={0.5} max={30} step={0.5} onChange={set('sA')} format={(v) => v.toFixed(1)} unit="%" />
        <SliderField label="Expected return of B, μ_B" value={p.muB} min={0} max={20} step={0.5} onChange={set('muB')} format={(v) => v.toFixed(1)} unit="%" />
        <SliderField label="Risk of B, σ_B" value={p.sB} min={0.5} max={30} step={0.5} onChange={set('sB')} format={(v) => v.toFixed(1)} unit="%" />
        <SliderField label="Correlation ρ" value={p.rho} min={-1} max={1} step={0.01} onChange={set('rho')} format={(v) => fx(v, 2)} />
        <SliderField label="Weight in A, w" value={p.w} min={0} max={1} step={0.01} onChange={set('w')} format={(v) => v.toFixed(2)} />
        <SliderField label="Return floor" value={p.floor} min={0} max={20} step={0.1} onChange={set('floor')} format={(v) => v.toFixed(1)} unit="%" />
      </ControlGrid>
      <ButtonRow>
        {(Object.keys(I42_PRESETS) as (keyof typeof I42_PRESETS)[]).map((k) => (
          <ActionButton key={k} onClick={() => preset(k)}>
            {k}
          </ActionButton>
        ))}
        <ResetButton onClick={() => setP(I42_DEFAULT)} />
      </ButtonRow>
      <Status>{r.status}</Status>
      {r.note ? <Hint>{r.note}</Hint> : null}
      {r.riskless !== null && r.riskless >= 0 && r.riskless <= 1 ? <Hint>Riskless portfolio at w = sB/(sA + sB) = {r.riskless.toFixed(4)}</Hint> : null}
      <div className="mt-4">
        <Panel title="Risk and expected return">
          <ChartPlot
            x={[0, 30]}
            y={[0, 20]}
            xTicks={(w) => (w < 420 ? [0, 10, 20, 30] : [0, 5, 10, 15, 20, 25, 30])}
            yTicks={[0, 5, 10, 15, 20]}
            xLabel="Risk σ_P (%)"
            yLabel="Expected return μ_P (%)"
            height={(w) => Math.round(Math.min(380, Math.max(260, w * 0.58)))}
            label={`Risk-return curve for weights 0 to 1 with the floor ${p.floor} percent. Current weight ${p.w.toFixed(2)} gives return ${r.muP.toFixed(3)} and risk ${r.sigmaP.toFixed(3)}. ${r.status}.`}
          >
            {(c: ChartCtx) => (
              <g>
                <Seg c={c} a={[0, p.floor]} b={[30, p.floor]} dash="6 4" width={1.5} />
                {runsOf(pts1, inAllowed).map((run, i) => (
                  <Curve key={i} c={c} pts={run.pts.map((q) => q.pt)} series="lib-c1" width={2.5} dash={run.inside ? undefined : '5 4'} opacity={run.inside ? 1 : 0.7} />
                ))}
                {r.wStarInside && r.sigmaStar !== null && r.muStar !== null ? <circle cx={c.sx(r.sigmaStar)} cy={c.sy(r.muStar)} r={6} style={{ fill: 'var(--color-paper)', stroke: seriesColour('lib-c2') }} strokeWidth={2} /> : null}
                <circle cx={c.sx(r.sigmaP)} cy={c.sy(r.muP)} r={5} style={{ fill: seriesColour('lib-c3'), stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
                {r.best !== null && r.sigmaBest !== null && r.muBest !== null ? (
                  <g>
                    <Star c={c} x={r.sigmaBest} y={r.muBest} />
                    <HaloText x={c.sx(r.sigmaBest) + 10} y={c.sy(r.muBest) - 8} size={11} series="lib-c4">
                      best
                    </HaloText>
                  </g>
                ) : null}
                {r.wStar !== null && !r.wStarInside ? (
                  <HaloText x={c.box.r - 4} y={c.box.t + 14} anchor="end" series="lib-c2" size={11}>
                    {`w-star = ${fx(r.wStar, 4)} outside [0, 1]`}
                  </HaloText>
                ) : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <div className="mt-4">
        <Panel title="Risk against the weight in A">
          <ChartPlot
            x={[0, 1]}
            y={[0, 30]}
            xTicks={[0, 0.25, 0.5, 0.75, 1]}
            yTicks={[0, 10, 20, 30]}
            xFormat={(v) => v.toFixed(2)}
            xLabel="Weight in A, w"
            yLabel="Risk σ_P (%)"
            height={(w) => Math.round(Math.min(340, Math.max(240, w * 0.5)))}
            label={`Portfolio risk against the weight in A. Current weight ${p.w.toFixed(2)} has risk ${r.sigmaP.toFixed(3)}.${r.wStar !== null ? ` The minimum-risk weight is ${r.wStar.toFixed(4)}.` : ''}`}
          >
            {(c: ChartCtx) => (
              <g>
                {r.allowed && r.floorWeight !== null && r.floorWeight > 0 && r.floorWeight < 1 ? <Seg c={c} a={[r.floorWeight, 0]} b={[r.floorWeight, 30]} dash="6 4" width={1.5} /> : null}
                {runsOf(pts2, inAllowed).map((run, i) => (
                  <Curve key={i} c={c} pts={run.pts.map((q) => q.pt)} series="lib-c1" width={2.5} dash={run.inside ? undefined : '5 4'} opacity={run.inside ? 1 : 0.7} />
                ))}
                {r.wStar !== null && r.sigmaStar !== null && r.wStarInside ? <circle cx={c.sx(r.wStar)} cy={c.sy(r.sigmaStar)} r={6} style={{ fill: 'var(--color-paper)', stroke: seriesColour('lib-c2') }} strokeWidth={2} /> : null}
                {r.wStar !== null && edge !== null ? (
                  <g>
                    <circle cx={c.sx(edge)} cy={c.box.t + 8} r={6} style={{ fill: 'var(--color-paper)', stroke: seriesColour('lib-c2') }} strokeWidth={2} />
                    <HaloText x={c.sx(edge) + (edge === 0 ? 10 : -10)} y={c.box.t + 12} anchor={edge === 0 ? 'start' : 'end'} series="lib-c2" size={11}>
                      {`w-star = ${fx(r.wStar, 4)} outside [0, 1]`}
                    </HaloText>
                  </g>
                ) : null}
                <circle cx={c.sx(p.w)} cy={c.sy(r.sigmaP)} r={5} style={{ fill: seriesColour('lib-c3'), stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
                {r.best !== null && r.sigmaBest !== null ? <Star c={c} x={r.best} y={r.sigmaBest} /> : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'allowed weights (meet the floor)' },
          { swatch: lineSwatch(STROKE[0], '5 4'), label: 'weights below the floor' },
          { swatch: <span className="block h-2.5 w-2.5 rounded-full" style={{ background: 'var(--lib-c3)' }} />, label: 'current w' },
          { swatch: <span className="block h-2.5 w-2.5 rounded-full border-2" style={{ borderColor: 'var(--lib-c2)' }} />, label: 'w-star (minimum risk)' },
          { swatch: <span className="text-[var(--lib-c4)]">★</span>, label: 'best allowed weight' },
        ]}
      />
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="Expected return μ_P(w)" value={pct3(r.muP)} />
          <Stat label="Risk σ_P(w)" value={pct3(r.sigmaP)} />
          <Stat label="D = σ_A² + σ_B² − 2ρσ_Aσ_B" value={fx(r.D, 2)} />
          <Stat label="w-star" value={r.wStar === null ? '—' : fx(r.wStar, 4)} />
          <Stat label="μ and σ at w-star" value={r.muStar === null || r.sigmaStar === null ? '—' : `${d3(r.muStar)}% · ${d3(r.sigmaStar)}%`} />
          <Stat label="Floor weight" value={r.floorText} />
          <Stat label="Best allowed w" value={r.best === null ? 'none' : fx(r.best, 4)} emphasis />
          <Stat label="σ at best" value={pct3(r.sigmaBest)} emphasis />
        </StatGrid>
      </div>
    </Fig>
  )
}

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'f4-1':
      return <F41Fig />
    case 'f4-2':
      return <F42Fig />
    case 'i4-1':
      return <I41Fig />
    case 'f4-3':
      return <F43Fig />
    case 'f4-4':
      return <F44Fig />
    case 'i4-2':
      return <I42Fig />
    default:
      return null
  }
}
