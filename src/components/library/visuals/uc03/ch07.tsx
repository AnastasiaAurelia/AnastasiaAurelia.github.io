import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, Dot, Plane, PlaneText, Poly } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { BandRect, BarLayer, BoxClip, ChoiceRow, Curve, Fig, Hint, LogSliderField, Panel, Pt, STROKE, SW, Seg, Status, Tag, VLine, fx, sample, useSvgId } from './shared'
import {
  ESTIMATORS7,
  F71_BANDS,
  F71_LAMBDA_MAX,
  F71_M_RANGE,
  F72_CENTRE,
  F72_MLE_COV,
  F72_MOMENT_COV,
  F73_RANGE,
  I71_DEFAULT,
  MODEL7_NAMES,
  N7_DEFAULT,
  PARAM7,
  R7,
  corr2,
  ellipsePoints,
  fmtRatio7,
  fmtRisk7,
  gammaMean,
  gammaRatio,
  gammaSecond,
  halfExtents,
  mse,
  pairedHistogram,
  predicted7,
  psiInv,
  simulate7,
  type Model7,
} from './math-ch07'

const tidy = (lo: number, hi: number, target = 5) => niceTicks(lo, hi, target).filter((t) => t >= lo - 1e-9 && t <= hi + 1e-9)
const boxSw = (i: number) => <span className={`block h-3 w-5 rounded-[2px] ${SW[i]}`} />
const BAND_SERIES = ['lib-c2', 'lib-c3'] as const

/* ───────────────────────── f7-1 ───────────────────────── */

function F71Fig() {
  const clip = useSvgId()
  const [m0, m1] = F71_M_RANGE
  const curve = useMemo(() => sample(psiInv, m0, m1, 300), [m0, m1])
  const left = m0
  const right = m1
  return (
    <Fig
      id="f7-1"
      number="7.1"
      title="The inverse moment map converts moment noise into parameter noise, steeply or gently depending on where you stand."
      note="The curve is the inverse moment map for the exponential model. A band of sample means of width one standard deviation around the true mean is mapped to a band of estimated rates; the dashed bands use the tangent slope, as the delta method does. The widths differ a lot, but in both cases the band is about 20% of the true rate, which is 1/√n for n = 25."
    >
      <ChartPlot x={[0, m1]} y={[0, F71_LAMBDA_MAX]} xTicks={[0, 0.5, 1, 1.5, 2, 2.5]} yTicks={[0, 1, 2, 3, 4]} xFormat={(v) => String(v)} yFormat={(v) => String(v)} xLabel="mean m (moment)" yLabel="rate λ = 1/m" height={(w) => Math.min(420, Math.max(300, w * 0.7))} label="The curve λ = 1/m for m from 0.25 to 2.5, with a vertical band of sample means around m = 0.5 and another around m = 2 (n = 25), their exact images on the rate axis, and the delta-method images from the tangent lines of slope −4 and −1/4">
        {(c) => (
          <g>
            <BoxClip c={c} id={clip} />
            <g clipPath={`url(#${clip})`}>
              {F71_BANDS.map((b, i) => (
                <g key={b.lambdaStar}>
                  <BandRect c={c} x={b.mBand} series={BAND_SERIES[i]} opacity={0.16} />
                  <BandRect c={c} x={[0, m1]} y={b.exact} series={BAND_SERIES[i]} opacity={0.1} />
                  {b.exact.map((y) => (
                    <Seg key={`e${y}`} c={c} a={[0, y]} b={[m1, y]} series={BAND_SERIES[i]} width={1.75} />
                  ))}
                  {b.tangent.map((y) => (
                    <Seg key={`t${y}`} c={c} a={[0, y]} b={[m1, y]} series={BAND_SERIES[i]} width={1.5} dash="6 4" />
                  ))}
                  <Seg c={c} a={[left, b.lambdaStar + b.slope * (left - b.mStar)]} b={[right, b.lambdaStar + b.slope * (right - b.mStar)]} series={BAND_SERIES[i]} width={1} />
                </g>
              ))}
              <Curve c={c} pts={curve} series="lib-c1" />
            </g>
            {F71_BANDS.map((b, i) => (
              <Pt key={b.lambdaStar} c={c} x={b.mStar} y={b.lambdaStar} series={BAND_SERIES[i]} r={5} />
            ))}
            <Tag c={c} x={0.62} y={1.0} series="lib-c2" size={12}>slope −4</Tag>
            <Tag c={c} x={1.55} y={1.05} series="lib-c3" size={12}>slope −1/4</Tag>
            <Tag c={c} x={0.5} y={3.65} anchor="middle" series="lib-c2" size={12}>λ* = 2</Tag>
            <Tag c={c} x={2.15} y={0.18} anchor="middle" series="lib-c3" size={12}>λ* = 1/2</Tag>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'λ = ψ⁻¹(m) = 1/m' },
          { swatch: boxSw(1), label: 'band of X̄, m* = 0.5 (λ* = 2)' },
          { swatch: boxSw(2), label: 'band of X̄, m* = 2 (λ* = 0.5)' },
          { swatch: lineSwatch('stroke-ink-muted'), label: 'exact image of the band' },
          { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'delta method' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        {F71_BANDS.map((b) => (
          <li key={b.lambdaStar}>
            λ* = {b.lambdaStar}: m ∈ [{fx(b.mBand[0], 2)}, {fx(b.mBand[1], 2)}] → exact [{fx(b.exact[0], 4)}, {fx(b.exact[1], 4)}], delta [{fx(b.tangent[0], 2)}, {fx(b.tangent[1], 2)}], slope {fx(b.slope, 2)}
          </li>
        ))}
      </ul>
      <Hint>The curve is clipped at λ = 4.2 rather than rescaled.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f7-2 ───────────────────────── */

function F72Fig() {
  const mom = useMemo(() => ellipsePoints(F72_CENTRE, F72_MOMENT_COV), [])
  const mle = useMemo(() => ellipsePoints(F72_CENTRE, F72_MLE_COV), [])
  const rm = corr2(F72_MOMENT_COV)
  const rl = corr2(F72_MLE_COV)
  const hm = halfExtents(F72_MOMENT_COV)
  const hl = halfExtents(F72_MLE_COV)
  return (
    <Fig
      id="f7-2"
      number="7.2"
      title="Asymptotic 95% confidence ellipses for the gamma shape and rate: method of moments against maximum likelihood."
      note="Each ellipse contains the pairs (α̂, β̂) that fall within the 95% region of the limiting Gaussian for a sample of 100 gamma observations with true shape 3 and rate 2. The tilted, narrow shape means that the two estimates err in the same direction together. The MLE region is smaller."
    >
      <Plane x={[1.5, 4.5]} y={[0.9, 3.1]} tickStep={[0.5, 0.5]} axisLabels={['shape α̂', 'rate β̂']} label={`Two nested 95 percent confidence ellipses centred at the true value (3, 2) for the gamma shape and rate with n = 100: the moment estimator reaches ±${hm[0].toFixed(3)} in shape and ±${hm[1].toFixed(3)} in rate, the maximum likelihood estimator reaches ±${hl[0].toFixed(3)} and ±${hl[1].toFixed(3)} and lies inside it; both are tilted upward with correlations ${rm.toFixed(3)} and ${rl.toFixed(3)}`}>
        <Poly pts={mom} series="lib-c1" opacity={0.08} width={2.25} />
        <Poly pts={mle} series="lib-c2" opacity={0.1} width={2.25} dashed />
        <Dot at={F72_CENTRE} className="fill-[var(--lib-c4)]" r={5} label="true (3, 2)" labelOffset={[8, 16]} />
        <PlaneText at={[1.55, 3.0]} series="lib-c1">moments: ρ = {rm.toFixed(3)}</PlaneText>
        <PlaneText at={[1.55, 2.82]} series="lib-c2">MLE: ρ = {rl.toFixed(3)}</PlaneText>
      </Plane>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'moment estimator, Γ/n' },
          { swatch: lineSwatch(STROKE[1], '6 4'), label: 'maximum likelihood, I⁻¹/n' },
          { swatch: <span className="block h-2.5 w-2.5 rounded-full bg-[var(--lib-c4)]" />, label: 'true value (3, 2)' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        <li>moments: α̂ ∈ 3 ± {hm[0].toFixed(4)}, β̂ ∈ 2 ± {hm[1].toFixed(4)}, correlation {rm.toFixed(4)}</li>
        <li>maximum likelihood: α̂ ∈ 3 ± {hl[0].toFixed(4)}, β̂ ∈ 2 ± {hl[1].toFixed(4)}, correlation {rl.toFixed(4)}</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f7-3 ───────────────────────── */

function F73Fig() {
  const [a, b] = F73_RANGE
  const c1 = useMemo(() => sample(gammaMean, a, b, 200), [a, b])
  const c2 = useMemo(() => sample(gammaSecond, a, b, 300), [a, b])
  const cr = useMemo(() => sample(gammaRatio, a, b, 300), [a, b])
  const xTicks = [0, 1, 2, 3, 4, 5, 6]
  return (
    <Fig
      id="f7-3"
      number="7.3"
      title="For the Poisson model the second-moment estimator is never better than the sample mean."
      note="Asymptotic variances of √n times the error, as functions of the true Poisson rate. The sample mean (top, c1) is the moment estimator from the first moment; the other estimator solves λ + λ² = (average of X²). The lower panel shows their ratio."
    >
      <Panel title="Asymptotic variance Γ(λ)">
        <ChartPlot x={[0, 6]} y={[0, 7]} xTicks={xTicks} yTicks={[0, 1, 2, 3, 4, 5, 6, 7]} xFormat={(v) => String(v)} yFormat={(v) => String(v)} xLabel="true rate λ" yLabel="Γ(λ)" height={(w) => Math.min(340, Math.max(240, w * 0.5))} label="Asymptotic variances of the sample mean, equal to λ, and of the second-moment estimator, equal to (λ + 6λ² + 4λ³)/(1 + 2λ)², for the Poisson rate λ from 0.05 to 6; at λ = 2 they are 2 and 2.32">
          {(cx) => (
            <g>
              <Curve c={cx} pts={c1} series="lib-c1" />
              <Curve c={cx} pts={c2} series="lib-c2" />
              <Pt c={cx} x={2} y={2} series="lib-c1" />
              <Pt c={cx} x={2} y={gammaSecond(2)} series="lib-c2" />
              <Tag c={cx} x={2.12} y={1.75} series="lib-c1" size={12}>2</Tag>
              <Tag c={cx} x={1.88} y={gammaSecond(2) + 0.5} anchor="end" series="lib-c2" size={12}>2.32</Tag>
            </g>
          )}
        </ChartPlot>
      </Panel>
      <div className="mt-6">
        <Panel title="Ratio Γ₂/Γ₁">
          <ChartPlot x={[0, 6]} y={[0.95, 1.3]} xTicks={xTicks} yTicks={[0.95, 1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3]} xFormat={(v) => String(v)} yFormat={(v) => v.toFixed(2)} xLabel="true rate λ" yLabel="Γ₂ / Γ₁" height={(w) => Math.min(300, Math.max(220, w * 0.42))} label="The ratio of the two asymptotic variances, 1 + 2λ/(1 + 2λ)², for λ from 0.05 to 6: it is never below 1, reaches its maximum 1.25 at λ = 1/2, equals 1.16 at λ = 2 and tends to 1 for large λ">
            {(cx) => (
              <g>
                <Seg c={cx} a={[0, 1]} b={[6, 1]} series="lib-c4" dash="5 4" width={1.5} />
                <Curve c={cx} pts={cr} series="lib-c3" />
                <Pt c={cx} x={0.5} y={gammaRatio(0.5)} series="lib-c3" />
                <Pt c={cx} x={2} y={gammaRatio(2)} series="lib-c3" />
                <Tag c={cx} x={0.62} y={1.262} series="lib-c3" size={12}>1.25</Tag>
                <Tag c={cx} x={2.12} y={gammaRatio(2) + 0.02} series="lib-c3" size={12}>1.16</Tag>
                <Tag c={cx} x={5.9} y={1.015} anchor="end" series="lib-c4" size={12}>reference 1</Tag>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'sample mean, Γ₁ = λ' },
          { swatch: lineSwatch(STROKE[1]), label: 'second-moment estimator, Γ₂' },
          { swatch: lineSwatch(STROKE[2]), label: 'ratio Γ₂/Γ₁' },
          { swatch: lineSwatch(STROKE[3], '5 4'), label: 'ratio 1' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        {[0.5, 2, 6].map((l) => (
          <li key={l}>
            λ = {l}: Γ₁ = {fx(l, 4)}, Γ₂ = {fx(gammaSecond(l), 4)}, ratio {fx(gammaRatio(l), 4)}
          </li>
        ))}
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i7-1 ───────────────────────── */

const MODELS7: Model7[] = ['uniform', 'poisson', 'gamma']

function I71Fig() {
  const [model, setModel] = useState<Model7>(I71_DEFAULT.model)
  const [params, setParams] = useState<Record<Model7, number>>({ uniform: PARAM7.uniform.def, poisson: PARAM7.poisson.def, gamma: PARAM7.gamma.def })
  const [ns, setNs] = useState<Record<Model7, number>>({ ...N7_DEFAULT })
  const [seed, setSeed] = useState<number>(I71_DEFAULT.seed)
  const param = params[model]
  const n = ns[model]
  const spec = PARAM7[model]
  const sim = useMemo(() => simulate7(model, param, n, seed), [model, param, n, seed])
  const hist = useMemo(() => pairedHistogram(sim.A, sim.B, param, model === 'poisson' ? 1 / n : undefined), [sim, param, model, n])
  const pred = predicted7(model, param, n)
  const mseA = mse(sim.A, param)
  const mseB = mse(sim.B, param)
  const top = Math.max(...hist.a, ...hist.b, 1e-9) * 1.1
  const [lo, hi] = hist.range
  const kind = pred.kind === 'risk' ? 'quadratic risk' : 'asymptotic variance Γ/n'
  const names = ESTIMATORS7[model]
  const reset = () => {
    setModel(I71_DEFAULT.model)
    setParams({ uniform: PARAM7.uniform.def, poisson: PARAM7.poisson.def, gamma: PARAM7.gamma.def })
    setNs({ ...N7_DEFAULT })
    setSeed(I71_DEFAULT.seed)
  }
  const truthName = model === 'uniform' ? 'θ' : model === 'poisson' ? 'λ' : 'α'
  const valid = sim.A.length
  return (
    <Fig
      id="i7-1"
      number="7.4"
      kind="Interactive"
      title="Sampling distributions of a moment estimator and its competitor."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note={`Each bar chart shows ${R7} simulated values of the two estimators for the same samples; the dashed line is the true parameter. The model, the true parameter and n are fixed while the samples change. The readouts compare the theoretical risks and the simulated mean squared errors.`}
    >
      <ChoiceRow<Model7> label="Model" value={model} options={MODELS7.map((m) => ({ value: m, label: MODEL7_NAMES[m] }))} onChange={setModel} />
      <div className="mt-4">
        <ControlGrid>
          <SliderField label={spec.label} value={param} min={spec.min} max={spec.max} step={spec.step} onChange={(v) => setParams((p) => ({ ...p, [model]: v }))} format={(v) => v.toFixed(1)} />
          <LogSliderField label="Sample size n" value={n} min={5} max={1000} onChange={(v) => setNs((s) => ({ ...s, [model]: v }))} />
        </ControlGrid>
      </div>
      <ButtonRow>
        <ActionButton onClick={() => setSeed((s) => s + 1)}>Resample</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <ChartPlot x={[lo, hi]} y={[0, top]} xTicks={(w) => tidy(lo, hi, w < 420 ? 4 : 7)} yTicks={tidy(0, top, 4)} xFormat={(v) => String(Number(v.toPrecision(3)))} yFormat={(v) => String(Number(v.toPrecision(2)))} xLabel={`estimate of ${truthName}`} yLabel="density" height={(w) => Math.min(400, Math.max(260, w * 0.58))} label={`Two overlaid histograms of ${valid} simulated estimates of ${truthName} for the ${MODEL7_NAMES[model]} model with parameter ${param} and n = ${n}: estimator A in the first series colour and estimator B in the second, with a dashed line at the true value`}>
          {(c) => (
            <g>
              <BarLayer c={c} bars={hist.x.map((x, i) => ({ x, h: hist.a[i] }))} width={hist.width} series="lib-c1" opacity={0.5} />
              <BarLayer c={c} bars={hist.x.map((x, i) => ({ x, h: hist.b[i] }))} width={hist.width} series="lib-c2" opacity={0.5} />
              <VLine c={c} x={param} series="lib-c4" dash="6 4" width={2} />
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: boxSw(0), label: names[0] },
          { swatch: boxSw(1), label: names[1] },
          { swatch: lineSwatch(STROKE[3], '6 4'), label: `true ${truthName} = ${param}` },
        ]}
      />
      <StatGrid cols={2}>
        <Stat label={`Predicted ${kind}, A`} value={fmtRisk7(pred.a, model)} />
        <Stat label={`Predicted ${kind}, B`} value={fmtRisk7(pred.b, model)} />
        <Stat label="Predicted ratio B/A" value={fmtRatio7(pred.b / pred.a)} emphasis />
        <Stat label="Empirical ratio B/A" value={mseA && mseB !== null ? fmtRatio7(mseB / mseA) : '—'} emphasis />
        <Stat label="Empirical mean squared error, A" value={fmtRisk7(mseA, model)} sub={`over ${valid} samples`} />
        <Stat label="Empirical mean squared error, B" value={fmtRisk7(mseB, model)} sub={`over ${valid} samples`} />
      </StatGrid>
      {model === 'poisson' ? (
        <Status>
          samples with estimate 0: {sim.zeros}
          {sim.zeros > 0 ? ' — all counts were 0, so both estimates are 0, outside the parameter space (λ > 0); they are kept and counted in the mean squared errors.' : ''}
        </Status>
      ) : null}
      {model === 'gamma' ? (
        <Status>
          failed: {sim.failed}
          {sim.failed > 0 ? ' — samples without a valid moment estimate are excluded from the histograms and the mean squared errors.' : ''} · Newton did not converge: {sim.notConverged}
        </Status>
      ) : null}
      <Hint>
        {model === 'uniform'
          ? 'Exact risks: θ²/(3n) for A and 2θ²/((n + 1)(n + 2)) for B. The maximum is wrong by an amount of order 1/n, the doubled mean by 1/√n.'
          : model === 'poisson'
            ? 'Asymptotic variances: λ/n for A and (λ + 6λ² + 4λ³)/((1 + 2λ)² n) for B. Bins hold whole numbers of lattice steps 1/n of the sample mean.'
            : 'Asymptotic variances: 2α(α + 1)/n for A and I⁻¹_αα/n for B (ψ₁ the trigamma function); B is the Newton solution of ln a − ψ(a) = ln X̄ − mean(ln Xᵢ) started at A.'}
      </Hint>
    </Fig>
  )
}

export function Ch07Visual({ id }: { id: string }) {
  switch (id) {
    case 'f7-1':
      return <F71Fig />
    case 'f7-2':
      return <F72Fig />
    case 'f7-3':
      return <F73Fig />
    case 'i7-1':
      return <I71Fig />
    default:
      return null
  }
}
