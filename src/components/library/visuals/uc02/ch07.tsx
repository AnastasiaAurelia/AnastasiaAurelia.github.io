import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, Toggle, boxSwatch, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { Arrow, FnPlot, LegendItem, Plane, PlaneText, Ring, Segment, SeriesLine, fmt, usePlane } from '@/components/library/viz-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { InlineMath } from '@/components/portable-text/math'
import { Fig2, Hint, Split } from './parts-ch07-09'
import { LegendList, Panel, PanelGrid, SeriesDot, PlaneRect, Status } from './shared'
import {
  corrModel,
  decompose,
  F71_LEFT,
  F71_RIGHT,
  F74_MEAN,
  F74_SD,
  f74Part,
  f74Total,
  i71YRange,
  knownBiasVar,
  mixtureDensity,
  mixtureMax,
  normalPdf,
  pointStats,
  randomBiasVar,
  sampleCorr,
  samplePairs,
  sections,
  stickBand,
  stickMean,
  varDiff,
  varSum,
  type CorrMode,
  type P2,
} from './math-ch07'

const C = (n: 1 | 2 | 3 | 4) => `var(--lib-c${n})`

/* ───────────────────────── f7-1 ───────────────────────── */

function F71() {
  const panels = [
    { pts: F71_LEFT, title: 'large with large: positive covariance', sr: 'cov = 13/12 = 1.08, rho = 0.46' },
    { pts: F71_RIGHT, title: 'large with small: negative covariance', sr: 'cov = −13/12 = −1.08, rho = −0.46' },
  ]
  return (
    <Fig2
      id="f7-1"
      number="7.1"
      title="The sign of the covariance is decided by which quadrants, around the mean point, hold most of the probability."
      note="Each dot is one equally likely outcome. The dashed lines through the mean point split the plane into quadrants where the product of deviations is positive (shaded +) or negative (shaded −); the covariance is the average of these products. The right panel is the left one turned upside down, which flips the sign of the covariance and leaves its size unchanged."
    >
      <PanelGrid>
        {panels.map((p) => {
          const s = pointStats(p.pts)
          return (
            <Panel key={p.title} title={p.title} footer={<span className="font-mono text-ink">{p.sr}</span>}>
              <Plane x={[0, 7]} y={[0, 7]} tickStep={1} maxHeight={340} label={`Twelve equally likely points; dashed lines at x = 3.5 and y = 3.5 cross at the mean point. ${s.positive} points have a positive deviation product and ${s.negative} a negative one. ${p.sr}.`}>
                <PlaneRect x={[3.5, 7]} y={[3.5, 7]} series="lib-c1" fillOpacity={0.14} strokeWidth={0} />
                <PlaneRect x={[0, 3.5]} y={[0, 3.5]} series="lib-c1" fillOpacity={0.14} strokeWidth={0} />
                <PlaneRect x={[0, 3.5]} y={[3.5, 7]} series="lib-c2" fillOpacity={0.14} strokeWidth={0} />
                <PlaneRect x={[3.5, 7]} y={[0, 3.5]} series="lib-c2" fillOpacity={0.14} strokeWidth={0} />
                <Segment a={[3.5, 0]} b={[3.5, 7]} dashed className="stroke-ink-muted" width={1.25} />
                <Segment a={[0, 3.5]} b={[7, 3.5]} dashed className="stroke-ink-muted" width={1.25} />
                <Segment a={[3.36, 3.5]} b={[3.64, 3.5]} className="stroke-ink" width={2} />
                <Segment a={[3.5, 3.36]} b={[3.5, 3.64]} className="stroke-ink" width={2} />
                {[[6.6, 6.6, '+', 'lib-c1'], [0.4, 0.4, '+', 'lib-c1'], [0.4, 6.6, '−', 'lib-c2'], [6.6, 0.4, '−', 'lib-c2']].map(([x, y, t, s2]) => (
                  <PlaneText key={`${x}${y}`} at={[x as number, y as number]} series={s2 as 'lib-c1'} anchor="middle" offset={[0, 6]}>
                    {t as string}
                  </PlaneText>
                ))}
                {p.pts.map(([x, y], i) => (
                  <SeriesDot key={i} at={[x, y]} series="lib-c3" r={5} />
                ))}
              </Plane>
            </Panel>
          )
        })}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">+ quadrants: top-right and bottom-left, deviation product positive</LegendItem>
        <LegendItem series="lib-c2">− quadrants: top-left and bottom-right, deviation product negative</LegendItem>
        <li>
          <span aria-hidden="true" className="mr-2 inline-block w-5 text-center font-semibold text-ink">+</span>
          cross at the mean point (E[X], E[Y]) = (3.5, 3.5); dashed lines x = 3.5 and y = 3.5
        </li>
      </LegendList>
    </Fig2>
  )
}

/* ───────────────────────── i7-1 ───────────────────────── */

function Scatter({ pts }: { pts: P2[] }) {
  const { sx, sy } = usePlane()
  return (
    <g>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={sx(x)} cy={sy(y)} r={2.5} style={{ fill: C(1), fillOpacity: 0.6 }} />
      ))}
    </g>
  )
}

function I71() {
  const [beta, setBeta] = useState(1)
  const [s, setS] = useState(1)
  const [mode, setMode] = useState<CorrMode>('linear')
  const reset = () => {
    setBeta(1)
    setS(1)
    setMode('linear')
  }
  const model = corrModel(beta, s, mode)
  const pts = useMemo(() => samplePairs(beta, s, mode), [beta, s, mode])
  const r = useMemo(() => sampleCorr(pts), [pts])
  const yr = i71YRange(beta, s, mode)
  const span = yr[1] - yr[0]
  const yStep = span <= 10 ? 1 : span <= 20 ? 2 : 5
  const undef = 'rho not defined: Y is constant (sd 0)'
  return (
    <Fig2
      id="i7-1"
      number="7.2"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Correlation measures how tightly the points cluster around a straight line, not how steep the line is."
      note="Each dot is one of 400 simulated pairs; the slider beta sets the slope of the systematic part and s sets the size of the independent noise. The theoretical rho depends only on the ratio of signal to noise, |beta|/s. In nonlinear mode the dependence is obvious to the eye but the correlation is zero, because covariance only sees straight-line trends."
    >
      <ControlGrid max={2}>
        <SliderField label="beta (slope of the systematic part)" value={beta} min={-3} max={3} step={0.1} onChange={setBeta} format={(v) => fmt(v, 1)} />
        <SliderField label="s (noise standard deviation)" value={s} min={0} max={3} step={0.1} onChange={setS} format={(v) => fmt(v, 1)} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Toggle
          label="Model"
          value={mode}
          onChange={(v) => setMode(v as CorrMode)}
          options={[
            { value: 'linear', label: 'linear Y = βX + W' },
            { value: 'nonlinear', label: 'nonlinear Y = βX² + W' },
          ]}
        />
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <Plane
          x={[-3.5, 3.5]}
          y={yr}
          equal={false}
          aspect={0.7}
          maxHeight={420}
          tickStep={[1, yStep]}
          axisLabels={['x', 'y']}
          label={`Scatter of 400 simulated pairs (x, y) with ${mode === 'linear' ? `the line y = ${fmt(beta, 1)} x` : `the curve y = ${fmt(beta, 1)} x²`}; theoretical correlation ${model.rho === null ? 'not defined' : fmt(model.rho, 3)}`}
        >
          <SeriesLine p={[0, 0]} d={[0, 1]} muted dashed width={1.25} />
          <SeriesLine p={[0, model.meanY]} d={[1, 0]} muted dashed width={1.25} />
          <Scatter pts={pts} />
          {mode === 'linear' ? <SeriesLine p={[0, 0]} d={[1, beta]} series="lib-c2" width={2.5} /> : <FnPlot f={(x) => beta * x * x} series="lib-c2" width={2.5} />}
        </Plane>
      </div>
      <Legend
        items={[
          { swatch: boxSwatch('bg-[var(--lib-c1)]'), label: '400 simulated pairs' },
          { swatch: lineSwatch('stroke-[var(--lib-c2)]'), label: mode === 'linear' ? 'y = βx (line through the means)' : 'y = βx² (curve)' },
          { swatch: lineSwatch('stroke-ink-muted', '4 3'), label: '(E[X], E[Y]) cross-hairs' },
        ]}
      />
      <StatGrid cols={4}>
        <Stat label="cov(X, Y)" value={fmt(model.cov, 3)} />
        <Stat label="var(Y)" value={fmt(model.varY, 3)} />
        <Stat label="rho (theory)" value={model.rho === null ? 'not defined' : fmt(model.rho, 3)} sub={model.rho === null ? undef : undefined} emphasis />
        <Stat label="r (sample of 400)" value={r === null ? 'not defined' : fmt(r, 3)} sub={r === null ? undef : undefined} />
      </StatGrid>
      {model.constant ? <Status>Y is the constant 0, so its standard deviation is 0 and the points lie on the line y = 0.</Status> : null}
      {!model.constant && mode === 'linear' && s === 0 ? <Status>No noise: the points lie exactly on the line and rho = {model.rho === 1 ? '+1.000' : '−1.000'}.</Status> : null}
      {!model.constant && mode === 'linear' && beta === 0 ? <Status>beta = 0: Y is pure noise, independent of X, so rho = 0.000.</Status> : null}
      <Hint>sample r fluctuates around rho: typically within about ±0.05 at the linear defaults, and within about ±0.2 in nonlinear mode, where the heavy tails of X³ make the sample covariance noisier.</Hint>
    </Fig2>
  )
}

/* ───────────────────────── f7-2 ───────────────────────── */

function F72() {
  return (
    <Fig2
      id="f7-2"
      number="7.3"
      title="The variance of a sum and of a difference both depend linearly on the correlation."
      note="With standard deviations 3 and 4 fixed, the variance of the sum rises from 1 to 49 as the correlation goes from −1 to 1, and the variance of the difference falls from 49 to 1. They are equal, at 25, only when the variables are uncorrelated."
    >
      <Plane
        x={[-1, 1]}
        y={[0, 50]}
        equal={false}
        aspect={0.62}
        maxHeight={420}
        tickStep={[0.25, 5]}
        axisLabels={['rho', 'variance']}
        label="Two lines against the correlation rho from −1 to 1: var(X + Y) = 25 + 24 rho rises from 1 to 49 and var(X − Y) = 25 − 24 rho falls from 49 to 1; they cross at (0, 25)"
      >
        <Segment a={[-1, 25]} b={[1, 25]} dashed className="stroke-ink-muted" width={1} />
        <Segment a={[-1, varSum(-1)]} b={[1, varSum(1)]} className="stroke-[var(--lib-c1)]" width={2.5} />
        <Segment a={[-1, varDiff(-1)]} b={[1, varDiff(1)]} className="stroke-[var(--lib-c2)]" width={2.5} />
        <PlaneText at={[0.62, varSum(0.62)]} series="lib-c1" anchor="middle" offset={[-14, -12]}>var(X + Y)</PlaneText>
        <PlaneText at={[0.62, varDiff(0.62)]} series="lib-c2" anchor="middle" offset={[-6, 20]}>var(X − Y)</PlaneText>
        <SeriesDot at={[-1, 1]} series="lib-c1" r={5} />
        <SeriesDot at={[1, 49]} series="lib-c1" r={5} />
        <SeriesDot at={[-1, 49]} series="lib-c2" r={5} />
        <SeriesDot at={[1, 1]} series="lib-c2" r={5} />
        <SeriesDot at={[0, 25]} series="lib-ink" r={5} />
        <Ring at={[-0.5, varSum(-0.5)]} series="lib-c1" r={5} />
        <Ring at={[-0.5, varDiff(-0.5)]} series="lib-c2" r={5} />
        <PlaneText at={[-0.5, 13]} series="lib-c1" offset={[9, 16]}>13</PlaneText>
        <PlaneText at={[-0.5, 37]} series="lib-c2" offset={[9, -8]}>37</PlaneText>
        <PlaneText at={[-0.42, 4]} anchor="start">(4 − 3)² = 1</PlaneText>
        <PlaneText at={[1, 49]} anchor="end" offset={[-9, 5]}>(3 + 4)² = 49</PlaneText>
        <PlaneText at={[0, 25]} anchor="middle" offset={[0, -16]}>9 + 16 = 25</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">var(X + Y) = 25 + 24 rho</LegendItem>
        <LegendItem series="lib-c2">var(X − Y) = 25 − 24 rho</LegendItem>
        <li>The lines cross at rho = 0 (uncorrelated), where both variances equal 9 + 16 = 25.</li>
        <li>Standard deviations at the marked values: variance 1 → sd 1; variance 25 → sd 5; variance 49 → sd 7. The open circles mark rho = −0.5 (variances 13 and 37).</li>
      </LegendList>
    </Fig2>
  )
}

/* ───────────────────────── f7-3 ───────────────────────── */

const STRIPS = Array.from({ length: 100 }, (_, i) => (i + 0.5) / 100)

function F73() {
  const shade = (y: number) => Math.min(1 / y, 10) / 10
  return (
    <Fig2
      id="f7-3"
      number="7.4"
      title="In the stick-breaking example, E[X | Y = y] is the midpoint of each vertical slice, and these midpoints lie on the line x = y/2."
      note="Each point of the triangle is a possible pair (first break y, second break x). Given the first break y, the second break is uniform on the vertical slice from 0 to y, so its conditional mean is the slice midpoint and its conditional standard deviation is y/√12. Averaging the midpoints over the uniform first break gives E[X] = 1/4."
    >
      <Plane x={[0, 1.05]} y={[0, 1.05]} tickStep={0.25} maxHeight={460} axisLabels={['y (first break)', 'x (second break)']} label="The triangle 0 ≤ x ≤ y ≤ 1 shaded darker near the origin, four vertical slices at y = 0.25, 0.5, 0.75, 1 with midpoints on the line x = y/2, a band of plus or minus one conditional standard deviation, and a dashed line at x = 1/4">
        {STRIPS.map((y) => (
          <PlaneRect key={y} x={[y - 0.005, y + 0.005]} y={[0, y]} series="lib-c1" fillOpacity={0.55 * shade(y)} strokeWidth={0} />
        ))}
        <TriBand />
        <Segment a={[0, 0.25]} b={[1.05, 0.25]} dashed className="stroke-ink-muted" width={1.25} />
        <Segment a={[0, 0]} b={[1, 0.5]} className="stroke-[var(--lib-c3)]" width={2.5} />
        {[0.25, 0.5, 0.75, 1].map((y) => (
          <g key={y}>
            <Segment a={[y, 0]} b={[y, y]} className="stroke-[var(--lib-c2)]" width={2} />
            <Segment a={[y - 0.012, 0]} b={[y + 0.012, 0]} className="stroke-[var(--lib-c2)]" width={2} />
            <Segment a={[y - 0.012, y]} b={[y + 0.012, y]} className="stroke-[var(--lib-c2)]" width={2} />
            <SeriesDot at={[y, stickMean(y)]} series="lib-c3" r={5} />
          </g>
        ))}
        <PlaneText at={[1.05, 0.25]} anchor="end" offset={[-4, -6]}>E[X] = E[Y/2] = 1/4</PlaneText>
      </Plane>
      <LegendList>
        <li>
          <span className="mr-2 inline-block h-2.5 w-5 rounded-[2px] align-middle" style={{ background: C(1), opacity: 0.4 }} aria-hidden="true" />
          joint density 1/y (darker where it is larger; shading capped at the value for y = 0.1)
        </li>
        <LegendItem series="lib-c2">vertical slice at y = 0.25, 0.5, 0.75, 1: the second break is uniform from 0 to y</LegendItem>
        <LegendItem series="lib-c3">midpoints E[X | Y = y] = y/2 (dots), on the line g(y) = y/2</LegendItem>
        <LegendItem series="lib-c4">band ± √var(X | Y = y) = ± y/√12, from 0.2113 y to 0.7887 y</LegendItem>
        <li>Density grows without bound as y → 0 but each slice still has total probability 1.</li>
      </LegendList>
    </Fig2>
  )
}

function TriBand() {
  const { sx, sy } = usePlane()
  const pts = [...[0, 0.25, 0.5, 0.75, 1].map((y) => [y, stickBand(y)[1]] as P2), ...[1, 0.75, 0.5, 0.25, 0].map((y) => [y, stickBand(y)[0]] as P2)]
  return <polygon points={pts.map(([y, x]) => `${sx(y)},${sy(x)}`).join(' ')} style={{ fill: C(4), fillOpacity: 0.2, stroke: C(4) }} strokeWidth={1} strokeDasharray="4 3" />
}

/* ───────────────────────── i7-2 ───────────────────────── */

function VarianceBar({ within, between, total }: { within: number; between: number; total: number }) {
  const W = 190
  const H = 300
  const top = 16
  const bot = 270
  const y = (v: number) => bot - (Math.min(v, 400) / 400) * (bot - top)
  const over = total > 400
  const wTop = y(within)
  const tTop = y(total)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Stacked bar of the total variance ${fmt(total, 2)}: within sections ${fmt(within, 2)}, between sections ${fmt(between, 2)}; vertical scale 0 to 400`} className="lib-viz mx-auto block h-auto w-full select-none" style={{ maxWidth: 220 }}>
      {[0, 100, 200, 300, 400].map((t) => (
        <g key={t}>
          <line x1={46} x2={W - 6} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
          <text x={40} y={y(t) + 4} textAnchor="end" className="fill-ink-muted text-[11px]">{t}</text>
        </g>
      ))}
      <line x1={46} x2={46} y1={top} y2={bot} className="stroke-ink-muted" strokeWidth={1.25} />
      <rect x={70} y={wTop} width={60} height={Math.max(0, bot - wTop)} style={{ fill: C(4), fillOpacity: 0.85 }} />
      <rect x={70} y={tTop} width={60} height={Math.max(0, wTop - tTop)} style={{ fill: C(3), fillOpacity: 0.85 }} />
      {over ? (
        <g>
          <path d={`M64 ${top + 14} l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5 l8 -5 l8 5`} className="fill-none stroke-ink" strokeWidth={2} />
          <text x={100} y={top - 3} textAnchor="middle" className="fill-ink text-[12px] font-semibold">total {fmt(total, 2)}</text>
        </g>
      ) : total > 0 ? (
        <text x={100} y={Math.max(11, tTop - 5)} textAnchor="middle" className="fill-ink text-[12px] font-semibold">{fmt(total, 2)}</text>
      ) : (
        <text x={100} y={bot - 6} textAnchor="middle" className="fill-ink text-[12px] font-semibold">0.00</text>
      )}
      <text x={100} y={H - 8} textAnchor="middle" className="fill-ink-muted text-[11px]">total variance</text>
    </svg>
  )
}

function I72() {
  const D = { p: 0.375, mu1: 84, s1: 5, mu2: 68, s2: 7 }
  const [p, setP] = useState(D.p)
  const [mu1, setMu1] = useState(D.mu1)
  const [s1, setS1] = useState(D.s1)
  const [mu2, setMu2] = useState(D.mu2)
  const [s2, setS2] = useState(D.s2)
  const reset = () => {
    setP(D.p)
    setMu1(D.mu1)
    setS1(D.s1)
    setMu2(D.mu2)
    setS2(D.s2)
  }
  const d = decompose(p, mu1, s1, mu2, s2)
  const cs = sections(p, mu1, s1, mu2, s2)
  const mx = mixtureMax(cs)
  const top = mx > 0 ? 1.1 * mx : 0.1
  const ticks = niceTicks(0, top, 5)
  const yStep = ticks.length > 1 ? ticks[1] - ticks[0] : top
  const oneSection = !cs[0].present || !cs[1].present
  const anyPoint = cs.some((c) => c.present && c.pointMass)
  const fn = (c: (typeof cs)[0]) => (x: number) => (c.weight * normalPdf(x, c.mu, c.sd))
  return (
    <Fig2
      id="i7-2"
      number="7.5"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="The variance of a class splits into the average variance within sections plus the variance between section means."
      note="Each curve shows how scores are spread within one section, scaled by the section's share of the students; the thick curve is the whole class. The bar splits the class variance into the average spread within sections and the spread of the section means. The decomposition holds for any score distributions with these means and variances; the bell shapes are only illustrative."
    >
      <ControlGrid>
        <SliderField label="p (share of section 1)" value={p} min={0} max={1} step={0.025} onChange={setP} format={(v) => fmt(v, 3)} />
        <SliderField label="μ₁ (mean of section 1)" value={mu1} min={40} max={100} step={1} onChange={setMu1} format={(v) => fmt(v, 0)} />
        <SliderField label="σ₁ (sd of section 1)" value={s1} min={0} max={15} step={0.5} onChange={setS1} format={(v) => fmt(v, 1)} />
        <SliderField label="μ₂ (mean of section 2)" value={mu2} min={40} max={100} step={1} onChange={setMu2} format={(v) => fmt(v, 0)} />
        <SliderField label="σ₂ (sd of section 2)" value={s2} min={0} max={15} step={0.5} onChange={setS2} format={(v) => fmt(v, 1)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <Split side={<VarianceBar within={d.within} between={d.between} total={d.total} />}>
          <Plane x={[30, 110]} y={[0, top]} equal={false} aspect={0.62} maxHeight={380} tickStep={[10, yStep]} axisLabels={['score', 'weighted density']} label={`Weighted score densities of the two sections and of the whole class for scores 30 to 110; overall mean ${fmt(d.mu, 2)}`}>
            {cs[0].present && !cs[0].pointMass ? <FnPlot f={fn(cs[0])} series="lib-c1" samples={320} width={2} /> : null}
            {cs[1].present && !cs[1].pointMass ? <FnPlot f={fn(cs[1])} series="lib-c2" samples={320} width={2} /> : null}
            {mx > 0 ? <FnPlot f={(x) => mixtureDensity(cs, x)} series="lib-c3" samples={400} width={3.5} /> : null}
            {cs[0].present ? <SeriesLine p={[mu1, 0]} d={[0, 1]} series="lib-c1" dashed width={1.5} /> : null}
            {cs[1].present ? <SeriesLine p={[mu2, 0]} d={[0, 1]} series="lib-c2" dashed width={1.5} /> : null}
            <SeriesLine p={[d.mu, 0]} d={[0, 1]} series="lib-c3" dashed width={1.5} label="overall mean" labelAt={0.96} labelOffset={[6, 4]} />
            {cs.map((c, i) =>
              c.present && c.pointMass ? <Arrow key={i} from={[c.mu, 0]} to={[c.mu, 0.85 * top]} series={i === 0 ? 'lib-c1' : 'lib-c2'} label={fmt(c.weight, 3)} labelOffset={[7, 10]} /> : null,
            )}
          </Plane>
        </Split>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-[var(--lib-c1)]'), label: 'section 1 (weighted)' },
          { swatch: lineSwatch('stroke-[var(--lib-c2)]'), label: 'section 2 (weighted)' },
          { swatch: lineSwatch('stroke-[var(--lib-c3)]'), label: 'whole class (sum)' },
          { swatch: boxSwatch('bg-[var(--lib-c4)]'), label: 'within sections' },
          { swatch: boxSwatch('bg-[var(--lib-c3)]'), label: 'between sections' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="E[X]" value={fmt(d.mu, 2)} />
        <Stat label="within = E[var(X | Y)]" value={fmt(d.within, 2)} />
        <Stat label="between = var(E[X | Y])" value={fmt(d.between, 2)} />
        <Stat label="total var(X)" value={fmt(d.total, 2)} emphasis />
        <Stat label="sd(X)" value={fmt(d.sd, 2)} />
        <Stat label="share between" value={d.share === null ? 'not defined' : `${fmt(d.share * 100, 1)}%`} sub={d.share === null ? 'share between: not defined (no variability)' : undefined} />
      </StatGrid>
      {oneSection ? <Status>only one section: all variance is within</Status> : null}
      {anyPoint ? <Status>a section with sd 0 is a point mass (drawn as an arrow whose label is its weight; it is left out of the thick curve)</Status> : null}
      {d.total > 400 ? <Status>total variance {fmt(d.total, 2)} is above the bar scale (0 to 400); the bar is cut at the break mark</Status> : null}
    </Fig2>
  )
}

/* ───────────────────────── f7-4 ───────────────────────── */

function F74() {
  const ks = [0, 1, 2, 3, 4]
  const SERIES_N = [1, 2, 3, 4] as const
  const SWATCH = ['bg-[var(--lib-c1)]', 'bg-[var(--lib-c2)]', 'bg-[var(--lib-c3)]', 'bg-[var(--lib-c4)]']
  return (
    <Fig2
      id="f7-4"
      number="7.6"
      title="The number of heads when a die decides how many times to toss is a mixture of binomial distributions."
      note="Each bar is the probability of k heads, split by which face of the four-sided die was rolled. Because the die is fair, the PMF of H is an equal-weight mixture of four binomial PMFs. The formulas of Section 7.8 give its mean and variance without building this table."
    >
      <ChartPlot x={[-0.6, 4.6]} y={[0, 0.55]} xTicks={ks} yTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5]} xLabel="number of heads k" yLabel="probability" label="Stacked bars of the probability of k = 0 to 4 heads, split by the die face n = 1 to 4; totals 0.4012, 0.4043, 0.1574, 0.0340, 0.0031; mean 5/6 marked with a one standard deviation arrow">
        {({ sx, sy }) => {
          const half = (sx(1) - sx(0)) * 0.32
          return (
            <g>
              {ks.map((k) => {
                let acc = 0
                return (
                  <g key={k}>
                    {SERIES_N.map((n) => {
                      const v = f74Part(n, k)
                      const y0 = sy(acc)
                      acc += v
                      return v > 0 ? <rect key={n} x={sx(k) - half} width={2 * half} y={sy(acc)} height={Math.max(0, y0 - sy(acc))} style={{ fill: C(n), fillOpacity: 0.88, stroke: 'var(--color-paper)' }} strokeWidth={0.75} /> : null
                    })}
                    <HaloText x={sx(k)} y={sy(f74Total(k)) - 6} anchor="middle" size={12} bold>
                      {f74Total(k).toFixed(4)}
                    </HaloText>
                  </g>
                )
              })}
              <line x1={sx(F74_MEAN)} x2={sx(F74_MEAN)} y1={sy(0)} y2={sy(0.52)} className="stroke-ink" strokeWidth={1.5} strokeDasharray="5 4" />
              <line x1={sx(F74_MEAN - F74_SD)} x2={sx(F74_MEAN + F74_SD)} y1={sy(0.47)} y2={sy(0.47)} className="stroke-ink" strokeWidth={1.75} markerStart="url(#f74-arrow)" markerEnd="url(#f74-arrow)" />
              <defs>
                <marker id="f74-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                  <path d="M0,0 L10,5 L0,10 z" style={{ fill: 'var(--color-ink)' }} />
                </marker>
              </defs>
              <HaloText x={sx(F74_MEAN) + 6} y={sy(0.52) + 4} bold>E[H] = 5/6</HaloText>
              <HaloText x={sx(F74_MEAN + F74_SD) + 8} y={sy(0.47) + 4}>mean ± 1 sd</HaloText>
            </g>
          )
        }}
      </ChartPlot>
      <Legend
        items={SERIES_N.map((n) => ({ swatch: boxSwatch(SWATCH[n - 1]), label: `die shows ${n}` }))}
      />
      <p className="mt-4 rounded-sm border border-line-strong px-4 py-3 text-sm leading-relaxed text-ink">
        <InlineMath latex="\operatorname{var}(H) = E[N]\,\operatorname{var}(X) + (E[X])^2\operatorname{var}(N) = \tfrac{5}{9} + \tfrac{5}{36} = \tfrac{25}{36}" />
      </p>
    </Fig2>
  )
}

/* ───────────────────────── f7-5 ───────────────────────── */

function F75() {
  const ns = Array.from({ length: 50 }, (_, i) => i + 1)
  return (
    <Fig2
      id="f7-5"
      number="7.7"
      title="With a known bias the fraction of heads settles down; with a random bias it does not."
      note="The vertical axis is the variance of the fraction of heads in n tosses. For a coin of known bias it falls like 1/n; for a coin whose bias is uniformly random it levels off at the variance of the bias, 1/12, because the tosses are positively correlated through the shared unknown bias."
    >
      <ChartPlot x={[0, 51]} y={[0, 0.27]} xTicks={(w) => (w < 420 ? [1, 10, 20, 30, 40, 50] : [1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50])} yTicks={[0, 0.05, 0.1, 0.15, 0.2, 0.25]} yFormat={(v) => v.toFixed(2)} xLabel="number of tosses n" yLabel="var(X/n)" label="Variance of the fraction of heads against n from 1 to 50: a known fair coin falls as 1/(4n); a uniformly random bias levels off at 1/12; at n = 10 the values are 0.025 and 0.100">
        {({ sx, sy }) => {
          const path = (f: (n: number) => number) => ns.map((n, i) => `${i ? 'L' : 'M'}${sx(n).toFixed(1)},${sy(f(n)).toFixed(1)}`).join('')
          return (
            <g>
              <line x1={sx(0)} x2={sx(51)} y1={sy(1 / 12)} y2={sy(1 / 12)} style={{ stroke: C(2) }} strokeWidth={1.5} strokeDasharray="6 5" />
              <path d={path(knownBiasVar)} className="fill-none" style={{ stroke: C(1) }} strokeWidth={1.25} />
              <path d={path(randomBiasVar)} className="fill-none" style={{ stroke: C(2) }} strokeWidth={1.25} />
              {ns.map((n) => (
                <g key={n}>
                  <circle cx={sx(n)} cy={sy(knownBiasVar(n))} r={2.4} style={{ fill: C(1) }} />
                  {n > 1 ? <circle cx={sx(n)} cy={sy(randomBiasVar(n))} r={2.4} style={{ fill: C(2) }} /> : null}
                </g>
              ))}
              {[knownBiasVar(10), randomBiasVar(10)].map((v, i) => (
                <g key={i}>
                  <circle cx={sx(10)} cy={sy(v)} r={5.5} style={{ fill: 'none', stroke: i === 0 ? C(1) : C(2) }} strokeWidth={2} />
                  <HaloText x={sx(10) + 10} y={sy(v) + (i === 0 ? -8 : -8)} series={i === 0 ? 'lib-c1' : 'lib-c2'}>{v.toFixed(3)}</HaloText>
                </g>
              ))}
              <HaloText x={sx(51) - 4} y={sy(1 / 12) + 16} anchor="end" series="lib-c2">var(Q) = 1/12</HaloText>
              <HaloText x={sx(20)} y={sy(0.07)} series="lib-c1">known bias 1/2: 1/(4n)</HaloText>
              <HaloText x={sx(20)} y={sy(0.14)} series="lib-c2">uniform random bias: 1/(6n) + 1/12</HaloText>
            </g>
          )
        }}
      </ChartPlot>
      <Hint>At n = 1 both models give 0.25 (a single toss is Bernoulli(1/2) either way), so the two dots coincide.</Hint>
    </Fig2>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch07Visual({ id }: { id: string }) {
  switch (id) {
    case 'f7-1':
      return <F71 />
    case 'i7-1':
      return <I71 />
    case 'f7-2':
      return <F72 />
    case 'f7-3':
      return <F73 />
    case 'i7-2':
      return <I72 />
    case 'f7-4':
      return <F74 />
    case 'f7-5':
      return <F75 />
    default:
      return null
  }
}
