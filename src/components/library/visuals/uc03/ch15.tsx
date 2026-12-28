import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { Area, BoxClip, ChoiceRow, CheckField, Curve, Fig, Panel, PanelGrid, Pt, SelectField, STROKE, Seg, Status, SW, Tag, VLine, fx, sample, useSvgId } from './shared'
import {
  CANONICAL,
  F151_BIN_X,
  F151_BIN_Y,
  F151_COUNTS,
  F151_PREY_X,
  F151_PREY_Y,
  F153_SLOPES,
  F151_T,
  F152_FAMILIES,
  I151_DEFAULT,
  I151_X,
  I152_DEFAULT,
  LINKS,
  LINK_NAME,
  binaryMean,
  cloglogInv,
  cloglogLink,
  epidemicMean,
  f151Fits,
  latentProb,
  lineAbove,
  lineBelow,
  logistic,
  logitLink,
  meanRuns,
  noisePdf,
  noiseSd,
  normCdf,
  pointAt,
  preyMean,
  probitLink,
  simulateResponses,
  type FamilyId,
  type LineFit,
  type LinkId,
  type Noise,
  type V2,
} from './math-ch15'

const trim = (v: number) => String(Number(v.toFixed(2))).replace('-', '−')
const boxSw = (i: number) => <span className={`block h-3 w-5 rounded-[2px] ${SW[i]}`} />
const dotSw = (i: number) => <span className={`block h-2.5 w-2.5 rounded-full ${SW[i]}`} />
const ticksFor = (lo: number, hi: number, n = 5) => niceTicks(lo, hi, n).filter((t) => t >= lo - 1e-9 && t <= hi + 1e-9)

/* ───────────────────────── f15-1 ───────────────────────── */

type Fit = LineFit
const lineAt = (f: Fit, x: number) => f.intercept + f.slope * x

function F151Panel({ title, x, y, xTicks, yTicks, xs, ys, mean, fit, label, xLabel, yLabel, clip, hardLines, outside }: {
  title: string
  x: V2
  y: V2
  xTicks: number[]
  yTicks: number[]
  xs: number[]
  ys: number[]
  mean: (x: number) => number
  fit: Fit
  label: string
  xLabel: string
  yLabel: string
  clip: string
  hardLines?: number[]
  /** Intervals of x on which the straight line leaves the allowed range (small accent ticks on the axis). */
  outside?: V2[]
}) {
  const curve = useMemo(() => sample(mean, x[0], x[1], 160), [mean, x])
  const neg = lineBelow(fit, 0, x[0], x[1])
  return (
    <Panel title={title}>
      <ChartPlot x={x} y={y} xTicks={xTicks} yTicks={yTicks} xFormat={trim} yFormat={trim} xLabel={xLabel} yLabel={yLabel} height={(w) => Math.min(300, Math.max(230, w * 0.8))} label={label}>
        {(c) => (
          <g>
            <BoxClip c={c} id={clip} />
            <g clipPath={`url(#${clip})`}>
              {neg && y[0] < 0 ? (
                <rect x={c.sx(neg[0])} y={c.sy(0)} width={Math.max(0, c.sx(neg[1]) - c.sx(neg[0]))} height={Math.max(0, c.box.b - c.sy(0))} style={{ fill: 'var(--color-accent)', fillOpacity: 0.14 }} />
              ) : null}
              {(hardLines ?? [0]).map((h) => (
                <Seg key={h} c={c} a={[x[0], h]} b={[x[1], h]} width={1} dash={hardLines ? undefined : '3 3'} opacity={hardLines ? 0.7 : 0.9} />
              ))}
              <Curve c={c} pts={curve} series="lib-c2" width={2.5} />
              <Seg c={c} a={[x[0], lineAt(fit, x[0])]} b={[x[1], lineAt(fit, x[1])]} series="lib-c3" dash="6 4" width={2} />
            </g>
            {xs.map((px, i) => (
              <Pt key={i} c={c} x={px} y={ys[i]} series="lib-c1" r={3.5} />
            ))}
            {(outside ?? []).map((iv, i) => (
              <line key={i} x1={c.sx(iv[0])} x2={c.sx(iv[1])} y1={c.box.b - 2} y2={c.box.b - 2} style={{ stroke: 'var(--color-accent)' }} strokeWidth={5} />
            ))}
          </g>
        )}
      </ChartPlot>
    </Panel>
  )
}

function F151Fig() {
  const clipA = useSvgId()
  const clipB = useSvgId()
  const clipC = useSvgId()
  const fits = useMemo(f151Fits, [])
  const minA = Math.min(lineAt(fits.counts, 0), lineAt(fits.counts, 10))
  const yMinA = minA < 0 ? Math.floor(minA / 5) * 5 : 0
  const bin = fits.binary
  const outC = [lineAbove(bin, 1, 0, 10), lineBelow(bin, 0, 0, 10)].filter((v): v is V2 => v !== null)
  return (
    <Fig
      id="f15-1"
      number="15.1"
      title="Three responses that a straight line cannot describe: counts, a saturating rate and a 0/1 outcome."
      evidence={['SYNTHESIS']}
      note="Points are illustrative, not measured data. Each panel shows the true mean (solid) and the least-squares straight line (dashed); the straight line is the linear model of Chapter 11."
    >
      <PanelGrid cols={3}>
        <F151Panel
          title="(a) Epidemic counts"
          x={[0, 10]}
          y={[yMinA, 45]}
          xTicks={[0, 2, 4, 6, 8, 10]}
          yTicks={ticksFor(yMinA, 45, 5)}
          xs={F151_T}
          ys={F151_COUNTS}
          mean={epidemicMean}
          fit={fits.counts}
          xLabel="day t"
          yLabel="cases"
          clip={clipA}
          label={`Panel (a), epidemic counts over days 0 to 10: eleven illustrative counts, the true mean 5 exp(0.2 t) rising from 5 to 36.95, and the least-squares straight line with slope ${fx(fits.counts.slope, 2)} and intercept ${fx(fits.counts.intercept, 2)}, which ${minA < 0 ? 'goes below zero at the start and ' : ''}is straight where the data curve upward.`}
        />
        <F151Panel
          title="(b) Prey capture"
          x={[0, 1]}
          y={[0, 0.6]}
          xTicks={[0, 0.25, 0.5, 0.75, 1]}
          yTicks={[0, 0.2, 0.4, 0.6]}
          xs={F151_PREY_X}
          ys={F151_PREY_Y}
          mean={preyMean}
          fit={fits.prey}
          xLabel="prey density"
          yLabel="capture rate"
          clip={clipB}
          label={`Panel (b), prey capture against prey density from 0 to 1: ten illustrative points, the saturating true mean 0.8 x / (0.5 + x) that levels off towards 0.53 at density 1, and the least-squares straight line with slope ${fx(fits.prey.slope, 3)}, which never levels off.`}
        />
        <F151Panel
          title="(c) Binary outcome"
          x={[0, 10]}
          y={[-0.3, 1.3]}
          xTicks={[0, 2, 4, 6, 8, 10]}
          yTicks={[0, 0.5, 1]}
          xs={F151_BIN_X}
          ys={F151_BIN_Y}
          mean={binaryMean}
          fit={bin}
          xLabel="score"
          yLabel="outcome"
          clip={clipC}
          hardLines={[0, 1]}
          outside={outC}
          label={`Panel (c), a 0/1 outcome against a score from 0 to 10: ten illustrative points, the logistic true mean through 0.5 at score 5, grey lines at 0 and 1, and the least-squares straight line with slope ${fx(bin.slope, 3)}, which leaves the interval [0, 1] at the ends (marked by short ticks on the axis).`}
        />
      </PanelGrid>
      <Legend
        items={[
          { swatch: dotSw(0), label: 'data' },
          { swatch: lineSwatch(STROKE[1]), label: 'true mean' },
          { swatch: lineSwatch(STROKE[2], '6 4'), label: 'straight-line fit' },
          { swatch: <span className="block h-1 w-5 rounded-[2px] bg-accent" />, label: 'panel (c): where the line leaves [0, 1]' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        <li>
          (a) line {fx(fits.counts.intercept, 2)} + {fx(fits.counts.slope, 3)} t{minA < 0 ? ` (negative for t < ${fx(-fits.counts.intercept / fits.counts.slope, 2)}; shaded)` : ''}
        </li>
        <li>
          (b) line {fx(fits.prey.intercept, 3)} + {fx(fits.prey.slope, 3)} x (no ceiling)
        </li>
        <li>
          (c) line {fx(bin.intercept, 3)} + {fx(bin.slope, 3)} x: above 1 for x &gt; {fx((1 - bin.intercept) / bin.slope, 2)}, below 0 for x &lt; {fx(-bin.intercept / bin.slope, 2)}
        </li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f15-2 ───────────────────────── */

const ROWS = [
  { key: 'b', yLabel: 'b(θ)', title: 'b(θ)' },
  { key: 'b1', yLabel: 'μ = b′(θ)', title: 'μ = b′(θ)' },
  { key: 'b2', yLabel: 'b″(θ) = Var(Y)/φ', title: 'b″(θ) = Var(Y)/φ' },
] as const
const X_TICKS: Record<string, [number[], number[]]> = {
  Bernoulli: [[-5, 0, 5], [-5, -2.5, 0, 2.5, 5]],
  Poisson: [[-3, -1, 1], [-3, -2, -1, 0, 1, 2]],
  Gamma: [[-2, -1], [-2, -1.5, -1, -0.5]],
}

function F152Cell({ fam, row }: { fam: (typeof F152_FAMILIES)[number]; row: 0 | 1 | 2 }) {
  const clip = useSvgId()
  const fn = [fam.b, fam.b1, fam.b2][row]
  const yr = [fam.yb, fam.yb1, fam.yb2][row]
  const mark = fam.mark
  const pts = useMemo(() => sample(fn, fam.theta[0], fam.theta[1], 200), [fn, fam.theta])
  const yv = fn(mark)
  const slope = fam.b1(mark)
  const tangent = (t: number) => fam.b(mark) + slope * (t - mark)
  return (
    <Panel title={`${fam.name}: ${ROWS[row].title}`}>
      <ChartPlot
        x={fam.theta}
        y={yr}
        xTicks={(w) => X_TICKS[fam.name][w > 400 ? 1 : 0]}
        yTicks={ticksFor(yr[0], yr[1], 4)}
        xFormat={trim}
        yFormat={trim}
        xLabel="θ (canonical parameter)"
        yLabel={ROWS[row].yLabel}
        height={(w) => Math.min(250, Math.max(200, w * 0.8))}
        label={`${fam.name} family, ${ROWS[row].title} against θ from ${fam.theta[0]} to ${fam.theta[1]}. At the marked θ = ${mark.toFixed(4)} the value is ${yv.toFixed(3)}.${row === 0 ? ` The tangent line there has slope b′ = ${slope.toFixed(3)}.` : ''}`}
      >
        {(c) => (
          <g>
            <BoxClip c={c} id={clip} />
            <g clipPath={`url(#${clip})`}>
              <VLine c={c} x={mark} series="lib-c2" dash="4 3" width={1.25} />
              {row === 0 ? <Seg c={c} a={[fam.theta[0], tangent(fam.theta[0])]} b={[fam.theta[1], tangent(fam.theta[1])]} series="lib-c3" width={1.5} /> : null}
              <Curve c={c} pts={pts} series="lib-c1" width={2.5} />
            </g>
            <Pt c={c} x={mark} y={yv} series="lib-c2" r={4} />
            <Tag c={c} x={mark + (fam.theta[1] - fam.theta[0]) * 0.03} y={yv - (yr[1] - yr[0]) * 0.08} anchor="start" series="lib-c2" size={11}>
              {yv.toFixed(3)}
            </Tag>
          </g>
        )}
      </ChartPlot>
    </Panel>
  )
}

function F152Fig() {
  return (
    <Fig
      id="f15-2"
      number="15.2"
      title="The function b determines the mean and the variance: b, b′ and b″ for the Bernoulli, Poisson and Gamma families."
      note="Slope of the top row at a marked θ equals the height of the middle row; slope of the middle row equals the height of the bottom row. The bottom row is Var(Y) when φ = 1."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-x-3 gap-y-6 @min-[36rem]:grid-cols-3">
          {([0, 1, 2] as const).map((row) => F152_FAMILIES.map((fam) => <F152Cell key={`${fam.name}${row}`} fam={fam} row={row} />))}
        </div>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'b, b′, b″ as functions of θ' },
          { swatch: lineSwatch(STROKE[1], '4 3'), label: 'marked θ and the value there' },
          { swatch: lineSwatch(STROKE[2]), label: 'tangent to b at the marked θ (slope b′)' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        <li>Bernoulli: θ = ln(0.3/0.7) = −0.8473 (p = 0.3): b′ = 0.300, b″ = 0.210</li>
        <li>Poisson: θ = ln 3 = 1.0986: b′ = 3.000, b″ = 3.000</li>
        <li>Gamma: θ = −0.5 (μ = 2): b′ = 2.000, b″ = 4.000. The Gamma family needs θ &lt; 0; the axis stops at −0.2, so the region θ ≥ 0, where b does not exist, is not drawn.</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f15-3 ───────────────────────── */

function F153Fig() {
  const clipL = useSvgId()
  const clipR = useSvgId()
  const left = useMemo(() => ({ l: sample(logistic, -5, 5, 240), p: sample(normCdf, -5, 5, 240), g: sample(cloglogInv, -5, 5, 240) }), [])
  const right = useMemo(() => ({ l: sample(logitLink, 0.01, 0.99, 240), p: sample(probitLink, 0.01, 0.99, 240), g: sample(cloglogLink, 0.01, 0.99, 240) }), [])
  const sl = F153_SLOPES
  return (
    <Fig
      id="f15-3"
      number="15.3"
      title="Logit and probit: the inverse links (left) and the links (right)."
      note="Left: inverse links map the linear predictor to a probability. Right: links map a probability to the linear predictor. Slopes at the centre are reciprocal between the two panels. The right panel is clipped to μ between 0.01 and 0.99."
    >
      <PanelGrid cols={2}>
        <Panel title="Inverse links: η ↦ μ">
          <ChartPlot x={[-5, 5]} y={[0, 1]} xTicks={[-5, -2.5, 0, 2.5, 5]} yTicks={[0, 0.25, 0.5, 0.75, 1]} xFormat={trim} yFormat={trim} xLabel="η (linear predictor)" yLabel="μ" height={(w) => Math.min(340, Math.max(240, w * 0.85))} label="Inverse links on η from −5 to 5: the logistic function and the normal cdf, two similar S-shaped curves from 0 to 1 that both pass through 0.5 at η = 0, with slopes 0.25 and 0.3989 there, and the complementary log-log inverse link, which is not symmetric. A dotted line marks 0.5.">
            {(c) => (
              <g>
                <BoxClip c={c} id={clipL} />
                <g clipPath={`url(#${clipL})`}>
                  <Seg c={c} a={[-5, 0.5]} b={[5, 0.5]} dash="2 3" width={1} />
                  <Curve c={c} pts={left.g} series="lib-c3" dash="6 4" width={1.75} opacity={0.8} />
                  <Curve c={c} pts={left.l} series="lib-c1" />
                  <Curve c={c} pts={left.p} series="lib-c2" />
                </g>
                <Pt c={c} x={0} y={0.5} series="lib-c1" r={4} />
                <Tag c={c} x={0.4} y={0.4} series="lib-c1" size={11}>
                  logistic slope {sl.logistic0}
                </Tag>
                <Tag c={c} x={0.4} y={0.3} series="lib-c2" size={11}>
                  normal slope {sl.normal0.toFixed(4)}
                </Tag>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Links: μ ↦ η">
          <ChartPlot x={[0.01, 0.99]} y={[-5, 5]} xTicks={[0.01, 0.25, 0.5, 0.75, 0.99]} yTicks={[-4, -2, 0, 2, 4]} xFormat={trim} yFormat={trim} xLabel="μ (clipped to 0.01 … 0.99)" yLabel="η = g(μ)" height={(w) => Math.min(340, Math.max(240, w * 0.85))} label="Links on μ from 0.01 to 0.99: the logit and the probit (inverse normal cdf), two similar curves through 0 at μ = 0.5, with dotted tangent lines of slope 4 for the logit and 2.5066 for the probit at that point, and the complementary log-log link ln(−ln(1−μ)).">
            {(c) => (
              <g>
                <BoxClip c={c} id={clipR} />
                <g clipPath={`url(#${clipR})`}>
                  <Seg c={c} a={[0.01, 0]} b={[0.99, 0]} width={1} dash="2 3" />
                  <Curve c={c} pts={right.g} series="lib-c3" dash="6 4" width={1.75} opacity={0.8} />
                  <Seg c={c} a={[0.01, sl.logitLink * -0.49]} b={[0.99, sl.logitLink * 0.49]} series="lib-c1" dash="2 3" width={1.25} />
                  <Seg c={c} a={[0.01, sl.probitLink * -0.49]} b={[0.99, sl.probitLink * 0.49]} series="lib-c2" dash="2 3" width={1.25} />
                  <Curve c={c} pts={right.l} series="lib-c1" />
                  <Curve c={c} pts={right.p} series="lib-c2" />
                </g>
                <Pt c={c} x={0.5} y={0} series="lib-c1" r={4} />
                <Tag c={c} x={0.98} y={-2.2} anchor="end" series="lib-c1" size={11}>
                  logit tangent slope 4
                </Tag>
                <Tag c={c} x={0.98} y={-3.2} anchor="end" series="lib-c2" size={11}>
                  probit tangent slope {sl.probitLink.toFixed(4)}
                </Tag>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'logit / logistic' },
          { swatch: lineSwatch(STROKE[1]), label: 'probit / normal cdf' },
          { swatch: lineSwatch(STROKE[2], '6 4'), label: 'complementary log-log' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i15-1 ───────────────────────── */

const FAMILY_OPTIONS: { value: FamilyId; label: string }[] = [
  { value: 'bernoulli', label: 'Bernoulli' },
  { value: 'poisson', label: 'Poisson' },
  { value: 'gamma', label: 'Gamma' },
]
const kfmt = (v: number) => (Math.abs(v) >= 1e4 ? v.toExponential(0).replace('e+', '×10^') : trim(v))

function I151Fig() {
  const clip = useSvgId()
  const [family, setFamily] = useState<FamilyId>(I151_DEFAULT.family)
  const [link, setLink] = useState<LinkId>(I151_DEFAULT.link)
  const [beta0, setBeta0] = useState<number>(I151_DEFAULT.beta0)
  const [beta1, setBeta1] = useState<number>(I151_DEFAULT.beta1)
  const [shape, setShape] = useState<number>(I151_DEFAULT.shape)
  const [x0, setX0] = useState<number>(I151_DEFAULT.x0)
  const reset = () => {
    setFamily(I151_DEFAULT.family)
    setLink(I151_DEFAULT.link)
    setBeta0(I151_DEFAULT.beta0)
    setBeta1(I151_DEFAULT.beta1)
    setShape(I151_DEFAULT.shape)
    setX0(I151_DEFAULT.x0)
  }
  const runs = useMemo(() => meanRuns(family, link, beta0, beta1, shape), [family, link, beta0, beta1, shape])
  const sim = useMemo(() => simulateResponses(family, link, beta0, beta1, shape), [family, link, beta0, beta1, shape])
  const pt = pointAt(family, link, beta0, beta1, shape, x0)
  const bern = family === 'bernoulli'
  const upper = (p: { mu: number; sd: number }) => (bern ? Math.min(1, p.mu + p.sd) : p.mu + p.sd)
  const lower = (p: { mu: number; sd: number }) => Math.max(0, p.mu - p.sd)
  let top = 0
  for (const r of runs) for (const p of r) top = Math.max(top, upper(p))
  for (const s of sim) top = Math.max(top, s.mu)
  const yMax = bern ? 1.1 : Math.max(top * 1.08, 1)
  const yTicks = ticksFor(0, yMax, 5)
  const bands = runs.map((r) => [...r.map((p) => [p.x, upper(p)] as [number, number]), ...[...r].reverse().map((p) => [p.x, lower(p)] as [number, number])])
  const curves = runs.map((r) => r.map((p) => [p.x, p.mu] as [number, number]))
  const sdWord = family === 'bernoulli' ? 'μ(1 − μ)' : family === 'poisson' ? 'μ' : 'φμ² with φ = 1/shape'
  const status =
    pt.state === 'undefined'
      ? 'Mean not defined: the linear predictor must be positive for this link.'
      : pt.state === 'large'
        ? 'Mean too large to display.'
        : null
  return (
    <Fig
      id="i15-1"
      number="15.4"
      kind="Interactive"
      title="One linear predictor, three families: how the family and the link shape the mean curve and the spread of the response."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Left axis: x, the covariate. The curve is the mean μ(x) = g⁻¹(β₀ + β₁x); the band is one standard deviation of the response around it. Changing the link changes the curve; changing the family changes the band."
    >
      <ChoiceRow
        label="Family"
        value={family}
        options={FAMILY_OPTIONS}
        onChange={(v) => {
          setFamily(v)
          setLink(CANONICAL[v])
        }}
      />
      <div className="mt-3">
        <ControlGrid max={2}>
          <SelectField label="Link function" value={link} onChange={(v) => setLink(v as LinkId)} options={LINKS[family].map((l) => ({ value: l, label: LINK_NAME[l] }))} />
          <SliderField label="Intercept β₀" value={beta0} min={-6} max={6} step={0.1} onChange={setBeta0} format={(v) => v.toFixed(1)} />
          <SliderField label="Slope β₁" value={beta1} min={-1} max={1} step={0.05} onChange={setBeta1} format={(v) => v.toFixed(2)} />
          {family === 'gamma' ? <SliderField label="Gamma shape a" value={shape} min={0.5} max={50} step={0.5} onChange={setShape} format={(v) => v.toFixed(1)} /> : null}
          <SliderField label="Point x₀" value={x0} min={0} max={20} step={0.5} onChange={setX0} format={(v) => v.toFixed(1)} />
        </ControlGrid>
      </div>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ChartPlot
          x={I151_X}
          y={[0, yMax]}
          xTicks={[0, 5, 10, 15, 20]}
          yTicks={yTicks}
          xFormat={trim}
          yFormat={kfmt}
          xLabel="covariate x"
          yLabel="response"
          label={`${FAMILY_OPTIONS.find((f) => f.value === family)?.label} family with the ${LINK_NAME[link]} link: the mean curve μ(x) for x from 0 to 20 with a band of one standard deviation (variance ${sdWord}) and 60 simulated responses (seed 15). ${pt.state === 'ok' ? `At x₀ = ${x0} the linear predictor is ${fx(pt.eta, 3)} and the mean is ${fx(pt.mu ?? 0, 4)}.` : 'At the chosen point the mean is not defined or not displayable.'}${runs.length === 0 ? ' The mean is not defined anywhere on [0, 20].' : ''}`}
        >
          {(c) => (
            <g>
              <BoxClip c={c} id={clip} />
              <g clipPath={`url(#${clip})`}>
                {bands.map((b, i) => (
                  <Area key={`b${i}`} c={c} pts={b} series="lib-c2" opacity={0.22} />
                ))}
                <VLine c={c} x={x0} dash="4 3" width={1.25} />
                {sim.map((s, i) => (
                  <circle key={i} cx={c.sx(s.x)} cy={c.sy(s.mu)} r={2.5} style={{ fill: 'var(--lib-c4)', fillOpacity: 0.7 }} />
                ))}
                {curves.map((cv, i) => (
                  <Curve key={`c${i}`} c={c} pts={cv} series="lib-c1" width={2.75} />
                ))}
              </g>
              {pt.state === 'ok' && pt.mu !== null && pt.mu <= yMax ? <Pt c={c} x={x0} y={pt.mu} series="lib-c1" r={5} /> : null}
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: `mean μ(x), ${FAMILY_OPTIONS.find((f) => f.value === family)?.label}, ${LINK_NAME[link]} link` },
          { swatch: boxSw(1), label: `band μ ± sd (variance ${sdWord})` },
          { swatch: dotSw(3), label: '60 simulated responses (seed 15)' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Linear predictor η(x₀)" value={fx(pt.eta, 3)} />
        <Stat label="Mean μ(x₀)" value={pt.state === 'ok' && pt.mu !== null ? fx(pt.mu, 4) : '—'} emphasis />
        <Stat label="Variance at x₀" value={pt.variance !== null ? fx(pt.variance, 4) : '—'} />
        <Stat label="Standard deviation at x₀" value={pt.sd !== null ? fx(pt.sd, 4) : '—'} />
        {bern && link === 'logit' ? <Stat label="Odds μ/(1 − μ)" value={pt.odds !== null ? fx(pt.odds, 4) : '—'} /> : null}
        {bern && link === 'logit' ? <Stat label="Odds multiplier per unit of x, e^β₁" value={pt.oddsMultiplier !== null ? fx(pt.oddsMultiplier, 4) : '—'} /> : null}
      </StatGrid>
      {status ? <Status>{status}</Status> : null}
      {runs.length > 0 && runs.length !== 1 && pt.state === 'ok' ? <Status>The curve is drawn only where the mean is defined.</Status> : null}
      {pt.state === 'ok' && runs.length === 1 && (runs[0][0].x > 0 || runs[0][runs[0].length - 1].x < 20) ? <Status>The curve is drawn only where the mean is defined and below 10⁶.</Status> : null}
      {runs.length === 0 ? <Status>The mean is not defined (or exceeds 10⁶) anywhere on x from 0 to 20 for these values.</Status> : null}
    </Fig>
  )
}

/* ───────────────────────── i15-2 ───────────────────────── */

const NOISE_OPTIONS: { value: Noise; label: string }[] = [
  { value: 'gaussian', label: 'Gaussian' },
  { value: 'logistic', label: 'Logistic' },
]
const NOISE_NAME: Record<Noise, string> = { gaussian: 'Gaussian N(0, 1)', logistic: 'logistic' }

function I152Fig() {
  const clip = useSvgId()
  const clip2 = useSvgId()
  const [eta, setEta] = useState<number>(I152_DEFAULT.eta)
  const [noise, setNoise] = useState<Noise>(I152_DEFAULT.noise)
  const [scale, setScale] = useState<number>(I152_DEFAULT.scale)
  const [both, setBoth] = useState<boolean>(I152_DEFAULT.both)
  const reset = () => {
    setEta(I152_DEFAULT.eta)
    setNoise(I152_DEFAULT.noise)
    setScale(I152_DEFAULT.scale)
    setBoth(I152_DEFAULT.both)
  }
  const other: Noise = noise === 'gaussian' ? 'logistic' : 'gaussian'
  const s = noise === 'logistic' ? scale : 1
  const so = other === 'logistic' ? scale : 1
  const dens = useMemo(() => sample((y) => noisePdf(noise, y - eta, s), -8, 8, 320), [noise, eta, s])
  const densO = useMemo(() => sample((y) => noisePdf(other, y - eta, so), -8, 8, 320), [other, eta, so])
  const shade = useMemo(() => dens.filter(([y]) => y >= 0), [dens])
  const shadeO = useMemo(() => densO.filter(([y]) => y >= 0), [densO])
  const lp = latentProb(noise, eta, s)
  const lo = latentProb(other, eta, so)
  const curveF = useMemo(() => sample((e) => latentProb(noise, e, s).p, -6, 6, 240), [noise, s])
  const curveO = useMemo(() => sample((e) => latentProb(other, e, so).p, -6, 6, 240), [other, so])
  const peak = Math.max(...dens.map((d) => d[1]), both ? Math.max(...densO.map((d) => d[1])) : 0)
  const yMax = Math.max(0.5, Math.ceil(peak * 10 * 1.1) / 10)
  const shadeArea = (pts: [number, number][]): [number, number][] => (pts.length > 2 ? [[0, 0], ...pts, [8, 0]] : pts)
  const logitText = Number.isFinite(lp.logit) ? fx(lp.logit, 4) : lp.logit > 0 ? '> 36 (probability is 1 to machine precision)' : '< −36 (probability is 0 to machine precision)'
  return (
    <Fig
      id="i15-2"
      number="15.5"
      kind="Interactive"
      title="Logit and probit as a threshold on a hidden linear model."
      note="The curve is the density of the hidden response Y = η + noise; the shaded part is the probability that Y is above the threshold 0. Moving η slides the density; the change in the shaded area traces the inverse link."
    >
      <ControlGrid max={2}>
        <SliderField label="Linear predictor η (log-odds / latent scale)" value={eta} min={-6} max={6} step={0.1} onChange={setEta} format={(v) => v.toFixed(1)} />
        {noise === 'logistic' || both ? <SliderField label="Logistic noise scale s" value={scale} min={0.5} max={3} step={0.1} onChange={setScale} format={(v) => v.toFixed(1)} /> : null}
      </ControlGrid>
      <div className="mt-3 grid gap-3">
        <ChoiceRow label="Noise" value={noise} options={NOISE_OPTIONS} onChange={setNoise} />
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <CheckField label="Show both noise distributions" checked={both} onChange={setBoth} />
          <ResetButton onClick={reset} />
        </div>
      </div>
      <PanelGrid cols={2}>
        <Panel title="Density of the hidden response Y">
          <ChartPlot
            x={[-8, 8]}
            y={[0, yMax]}
            xTicks={[-8, -4, 0, 4, 8]}
            yTicks={ticksFor(0, yMax, 4)}
            xFormat={trim}
            yFormat={trim}
            xLabel="latent response y"
            yLabel="density"
            height={(w) => Math.min(340, Math.max(240, w * 0.85))}
            label={`Density of Y = η + ${NOISE_NAME[noise]} noise centred at η = ${eta.toFixed(1)}. The vertical line at y = 0 is the threshold; the area to its right, ${lp.p.toFixed(4)}, is P(Z = 1).${both ? ` The other noise, ${NOISE_NAME[other]}, is drawn for comparison with area ${lo.p.toFixed(4)}.` : ''}`}
          >
            {(c) => (
              <g>
                <BoxClip c={c} id={clip} />
                <g clipPath={`url(#${clip})`}>
                  <Area c={c} pts={shadeArea(shade)} series="lib-c2" opacity={0.3} />
                  {both ? <Area c={c} pts={shadeArea(shadeO)} series="lib-c3" opacity={0.14} /> : null}
                  <VLine c={c} x={0} width={1.75} muted={false} />
                  <VLine c={c} x={Math.max(-8, Math.min(8, eta))} series="lib-c1" dash="5 4" width={1.25} />
                  {both ? <Curve c={c} pts={densO} series="lib-c3" width={2} /> : null}
                  <Curve c={c} pts={dens} series="lib-c1" width={2.75} />
                </g>
                <Tag c={c} x={0.25} y={yMax * 0.93} series="lib-c2" size={11}>
                  P(Z = 1) = {lp.p.toFixed(4)}
                </Tag>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="The inverse link: P(Z = 1) against η">
          <ChartPlot
            x={[-6, 6]}
            y={[0, 1]}
            xTicks={[-6, -3, 0, 3, 6]}
            yTicks={[0, 0.25, 0.5, 0.75, 1]}
            xFormat={trim}
            yFormat={trim}
            xLabel="η"
            yLabel="P(Z = 1) = F(η)"
            height={(w) => Math.min(340, Math.max(240, w * 0.85))}
            label={`The inverse link F(η) = P(Z = 1) for ${NOISE_NAME[noise]} noise on η from −6 to 6, with a marker at the current η = ${eta.toFixed(1)} where F = ${lp.p.toFixed(4)}.`}
          >
            {(c) => (
              <g>
                <BoxClip c={c} id={clip2} />
                <g clipPath={`url(#${clip2})`}>
                  <Seg c={c} a={[-6, 0.5]} b={[6, 0.5]} dash="2 3" width={1} />
                  {both ? <Curve c={c} pts={curveO} series="lib-c3" width={2} /> : null}
                  <Curve c={c} pts={curveF} series="lib-c1" width={2.75} />
                </g>
                <Pt c={c} x={eta} y={lp.p} series="lib-c2" r={5} />
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: `${NOISE_NAME[noise]} noise${noise === 'logistic' ? `, scale ${scale.toFixed(1)}` : ''}` },
          { swatch: boxSw(1), label: 'P(Z = 1): area above the threshold 0' },
          ...(both ? [{ swatch: lineSwatch(STROKE[2]), label: `${NOISE_NAME[other]} noise${other === 'logistic' ? `, scale ${scale.toFixed(1)}` : ''}` }] : []),
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="P(Z = 1)" value={lp.p.toFixed(4)} emphasis />
        <Stat label={`Noise standard deviation (${noise})`} value={noiseSd(noise, s).toFixed(4)} />
        <Stat label="Logit of P(Z = 1)" value={logitText} />
        {both ? <Stat label={`P(Z = 1) with ${other} noise`} value={lo.p.toFixed(4)} /> : null}
        {both ? <Stat label={`Noise standard deviation (${other})`} value={noiseSd(other, so).toFixed(4)} /> : null}
      </StatGrid>
      {lp.rounded ? <Status>The probability is {lp.p.toFixed(4)} to four decimals: rounded; not exactly {lp.p.toFixed(4) === '1.0000' ? '1' : '0'}.</Status> : null}
      {noise === 'logistic' ? <Status>The logistic noise has standard deviation s·π/√3 = {noiseSd('logistic', scale).toFixed(4)}; with s = 1 this is larger than the Gaussian value 1.</Status> : null}
    </Fig>
  )
}

export function Ch15Visual({ id }: { id: string }) {
  switch (id) {
    case 'f15-1':
      return <F151Fig />
    case 'f15-2':
      return <F152Fig />
    case 'f15-3':
      return <F153Fig />
    case 'i15-1':
      return <I151Fig />
    case 'i15-2':
      return <I152Fig />
    default:
      return null
  }
}
