import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, DragPoint, FnPlot, Plane, PlaneText, Segment } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { BarLayer, BoxClip, ChoiceRow, Curve, Fig, HaloText, Hint, LogSliderField, Panel, STROKE, STROKE_MUTED, SW, Status, Tag, VLine, fx, sample, useSvgId } from './shared'
import {
  E_STAR,
  F61_CHECKS,
  F62_BOUNDARY_MEAN,
  F62_BOUNDARY_VAR,
  F62_CUBIC_PEAK_AT,
  F63,
  I61_DEFAULT,
  I62_DEFAULT,
  MODEL_NAMES,
  PARAM_SPEC,
  R_SAMPLES,
  U_RANGE,
  U_STAR,
  efficiency,
  errRange,
  f62Boundary,
  f62Cubic,
  f62Regular,
  f62Support,
  f63Intervals,
  fisher,
  fmtEff,
  histogram,
  info,
  klBer,
  logit,
  normPdf,
  quadBer,
  simulate,
  summarise,
  varianceRatio,
  type Model,
} from './math-ch06'

const tidy = (lo: number, hi: number, target = 5) => niceTicks(lo, hi, target).filter((t) => t >= lo - 1e-9 && t <= hi + 1e-9)
const boxSw = (i: number) => <span className={`block h-3 w-5 rounded-[2px] ${SW[i]}`} />
const f4 = (v: number | null) => (v === null || !Number.isFinite(v) ? 'not defined' : v.toFixed(4))

/* ───────────────────────── f6-1 ───────────────────────── */

function F61Fig() {
  const clip = useSvgId()
  const top = 0.08
  const klCurve = (ps: number) => sample((p) => klBer(ps, p), 0.005, 0.8, 400)
  const quadCurve = (ps: number) => sample((p) => quadBer(ps, p), 0, 0.8, 400)
  const pts = useMemo(() => ({ k5: klCurve(0.5), k1: klCurve(0.1), q5: quadCurve(0.5), q1: quadCurve(0.1) }), [])
  return (
    <Fig
      id="f6-1"
      number="6.1"
      title="Fisher information is the curvature of the KL divergence at its minimum."
      note="Each solid curve is the Kullback-Leibler divergence from the true Bernoulli distribution to the candidate Ber(p); each dashed parabola has the Fisher information as its curvature. Near the bottom the two coincide, and the sharper valley at p* = 0.1 means a more precise maximum likelihood estimate there."
    >
      <ChartPlot x={[0, 0.8]} y={[0, top]} xTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]} yTicks={[0, 0.02, 0.04, 0.06, 0.08]} yFormat={(v) => v.toFixed(2)} xFormat={(v) => v.toFixed(1)} xLabel="candidate p" yLabel="divergence" height={(w) => Math.min(400, Math.max(280, w * 0.62))} label="KL divergence from Ber(0.5) and from Ber(0.1) to Ber(p) for p from 0 to 0.8, each with its quadratic approximation having curvature equal to the Fisher information 4 and 11.1; curves are clipped at 0.08, and the four check points are marked">
        {(c) => (
          <g>
            <BoxClip c={c} id={clip} />
            <VLine c={c} x={0.1} dash="2 3" />
            <VLine c={c} x={0.5} dash="2 3" />
            <g clipPath={`url(#${clip})`}>
              <Curve c={c} pts={pts.q5} series="lib-c1" dash="6 4" width={2} />
              <Curve c={c} pts={pts.q1} series="lib-c2" dash="6 4" width={2} />
              <Curve c={c} pts={pts.k5} series="lib-c1" />
              <Curve c={c} pts={pts.k1} series="lib-c2" />
            </g>
            {F61_CHECKS.map((k) => {
              const s = k.ps === 0.5 ? 'var(--lib-c1)' : 'var(--lib-c2)'
              return (
                <g key={`${k.ps}-${k.p}`}>
                  <circle cx={c.sx(k.p)} cy={c.sy(klBer(k.ps, k.p))} r={4.5} style={{ fill: s, stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
                  <circle cx={c.sx(k.p)} cy={c.sy(quadBer(k.ps, k.p))} r={4} style={{ fill: 'var(--color-paper)', stroke: s }} strokeWidth={2} />
                </g>
              )
            })}
            <HaloText x={c.sx(0.1) + 6} y={c.box.t + 14} size={11} series="lib-c2">p* = 0.1, I = 11.1</HaloText>
            <HaloText x={c.sx(0.5) + 6} y={c.box.t + 14} size={11} series="lib-c1">p* = 0.5, I = 4</HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'KL divergence, p* = 0.5' },
          { swatch: lineSwatch(STROKE[0], '6 4'), label: 'quadratic approximation I(p*)(p − p*)²/2, p* = 0.5' },
          { swatch: lineSwatch(STROKE[1]), label: 'KL divergence, p* = 0.1' },
          { swatch: lineSwatch(STROKE[1], '6 4'), label: 'quadratic approximation, p* = 0.1' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        {F61_CHECKS.map((k) => (
          <li key={`${k.ps}-${k.p}`}>
            p* = {k.ps}, p = {k.p}: KL = {klBer(k.ps, k.p).toFixed(6)} (dot), approximation = {quadBer(k.ps, k.p).toFixed(6)} (ring)
          </li>
        ))}
      </ul>
      <Hint>Curves are clipped at 0.08 rather than rescaled; both KL curves have value 0 and slope 0 at their own p*.</Hint>
    </Fig>
  )
}

/* ───────────────────────── i6-1 ───────────────────────── */

function I61Fig() {
  const [model, setModel] = useState<Model>(I61_DEFAULT.model)
  const [params, setParams] = useState<Record<Model, number>>({ bernoulli: 0.3, poisson: 4, exponential: 0.4, uniform: 1 })
  const [n, setN] = useState<number>(I61_DEFAULT.n)
  const [seed, setSeed] = useState<number>(I61_DEFAULT.seed)
  const theta = params[model]
  const sim = useMemo(() => simulate(model, theta, n, seed), [model, theta, n, seed])
  const sum = useMemo(() => summarise(sim), [sim])
  const hist = useMemo(() => histogram(sim), [sim])
  const I = fisher(model, theta)
  const [lo, hi] = errRange(model, theta, n)
  const sd = I === null ? null : Math.sqrt(1 / I)
  const peak = sd === null ? 0 : normPdf(0) / sd
  const top = Math.max(peak, ...hist.h, 1e-9) * 1.1
  const curve = useMemo(() => (sd === null ? [] : sample((x) => normPdf(x / sd) / sd, lo, hi, 300)), [sd, lo, hi])
  const spec = PARAM_SPEC[model]
  const reset = () => {
    setModel('bernoulli')
    setParams({ bernoulli: 0.3, poisson: 4, exponential: 0.4, uniform: 1 })
    setN(I61_DEFAULT.n)
    setSeed(I61_DEFAULT.seed)
  }
  return (
    <Fig
      id="i6-1"
      number="6.2"
      kind="Interactive"
      title="The sampling distribution of the MLE against the Gaussian that the theorem predicts."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note={`Each bar shows how often the rescaled error √n(θ̂ − θ*) fell in that bin over ${R_SAMPLES} simulated samples; the smooth curve is the Gaussian N(0, 1/I(θ*)) predicted by the asymptotic normality theorem. The true parameter and n are fixed while samples vary; in the uniform model the theorem's conditions fail and the histogram does not follow any Gaussian.`}
    >
      <ChoiceRow<Model> label="Model" value={model} options={(['bernoulli', 'poisson', 'exponential', 'uniform'] as Model[]).map((m) => ({ value: m, label: MODEL_NAMES[m] }))} onChange={setModel} />
      <div className="mt-4">
        <ControlGrid>
          <SliderField label={spec.label} value={theta} min={spec.min} max={spec.max} step={spec.step} onChange={(v) => setParams((p) => ({ ...p, [model]: v }))} format={(v) => (spec.step < 0.1 ? v.toFixed(2) : v.toFixed(1))} />
          <LogSliderField label="Sample size n" value={n} min={5} max={2000} onChange={setN} />
        </ControlGrid>
      </div>
      <ButtonRow>
        <ActionButton onClick={() => setSeed((s) => s + 1)}>Resample</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      {model === 'uniform' ? <p className="mt-3 text-sm font-semibold" style={{ color: 'var(--lib-c3)' }}>Theorem 6.9 does not apply: the support depends on θ</p> : null}
      <div className="mt-4">
        <ChartPlot x={[lo, hi]} y={[0, top]} xTicks={(w) => tidy(lo, hi, w < 420 ? 4 : 7)} yTicks={tidy(0, top, 4)} xFormat={(v) => String(Number(v.toPrecision(3)))} yFormat={(v) => String(Number(v.toPrecision(2)))} xLabel="√n (θ̂ − θ*)" yLabel="density" height={(w) => Math.min(400, Math.max(260, w * 0.58))} label={`Histogram of the rescaled error sqrt(n)(estimate minus truth) of the ${MODEL_NAMES[model]} maximum likelihood estimate over ${R_SAMPLES} simulated samples with n = ${n} and parameter ${theta}${I === null ? '; no Gaussian overlay because the theorem does not apply' : ' with the predicted Gaussian curve overlaid'}`}>
          {(c) => (
            <g>
              <BarLayer c={c} bars={hist.x.map((x, i) => ({ x, h: hist.h[i] }))} width={hist.width * 0.96} series="lib-c1" opacity={0.6} minW={1} />
              {curve.length ? <Curve c={c} pts={curve} series="lib-c2" /> : null}
              <VLine c={c} x={0} series="lib-c4" dash="5 4" width={1.75} />
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: boxSw(0), label: 'histogram of √n(θ̂ − θ*)' },
          ...(I === null ? [] : [{ swatch: lineSwatch(STROKE[1]), label: 'Gaussian N(0, 1/I(θ*))' }]),
          { swatch: lineSwatch(STROKE[3], '5 4'), label: 'zero error' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Predicted asymptotic variance 1/I(θ*)" value={f4(sum.predictedVar)} />
        <Stat label="Predicted sd of θ̂, √(1/(nI))" value={f4(sum.predictedSd)} />
        <Stat label="Empirical variance of the errors" value={f4(sum.empiricalVar)} sub="n times the variance of θ̂" emphasis />
        <Stat label="Ratio empirical / predicted" value={sum.ratio === null ? 'not defined' : sum.ratio.toFixed(2)} />
        <Stat label="Coverage of θ̂ ± 1.96/√(nI(θ̂))" value={sum.coverage === null ? '-' : sum.coverage.toFixed(3)} sub={sum.coverage === null ? undefined : `degenerate intervals: ${sum.degenerate}`} />
        {model === 'uniform' && sum.nVarExact !== null ? <Stat label="n times empirical variance (exact value)" value={sum.nVarEmpirical.toFixed(4)} sub={`exact θ²n²/((n+1)²(n+2)) = ${sum.nVarExact.toFixed(4)}`} /> : null}
      </StatGrid>
      {sum.degenerate > 0 && model !== 'uniform' ? <Status>{sum.degenerate} of the {R_SAMPLES} samples gave an estimate for which I(θ̂) is infinite (the plug-in interval is a single point); they count as misses.</Status> : null}
      <Hint>{R_SAMPLES} seeded samples per draw: Binomial(n, p)/n, Poisson(nλ)/n, n/Gamma(n, λ) and θ·U^(1/n). Bernoulli and Poisson bins hold whole numbers of lattice points (spacing 1/√n).</Hint>
    </Fig>
  )
}

/* ───────────────────────── f6-2 ───────────────────────── */

function F62Fig() {
  const pa = useMemo(() => sample(f62Regular, -1.6, 1.6, 300), [])
  const pb = useMemo(() => [...sample(f62Support, -0.5, -1e-9, 2), ...sample(f62Support, 0, 5, 300)], [])
  const pc = useMemo(() => sample(f62Boundary, 0, 3.5, 300), [])
  const pd = useMemo(() => sample(f62Cubic, -1.6, 1.6, 400), [])
  const yTicks = [0, 0.25, 0.5, 0.75, 1]
  const hi = (s: string) => <span style={{ color: 'var(--lib-c3)' }} className="font-semibold">{s}</span>
  const common = { y: [0, 1.05] as [number, number], yTicks, yFormat: (v: number) => v.toFixed(2), height: () => 200 }
  return (
    <Fig
      id="f6-2"
      number="6.3"
      title="Four limits of the rescaled MLE error: only the regular one is Gaussian."
      note="Each panel shows the exact large-sample law of the MLE error after the rescaling written on its axis. Only in the regular model (top left) is it the Gaussian predicted by Theorem 6.9; removing the fixed-support, interior-point or invertible-information condition changes the rate, the shape, or both."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-8 @min-[40rem]:grid-cols-2 @min-[40rem]:gap-6">
          <Panel title="Regular (Theorem 6.9)" footer={<>horizontal axis: √n(p̂ − p*) · N(0, 0.21), peak {f62Regular(0).toFixed(4)}</>}>
            <ChartPlot x={[-1.6, 1.6]} xTicks={[-1.5, -1, -0.5, 0, 0.5, 1, 1.5]} {...common} xFormat={(v) => String(v)} label="Density of N(0, 0.21) on minus 1.6 to 1.6 with peak 0.8706 at 0">
              {(c) => <Curve c={c} pts={pa} series="lib-c1" />}
            </ChartPlot>
          </Panel>
          <Panel title="Support depends on θ" footer={<>horizontal axis: {hi('n(1 − Mₙ/θ*)')} · density e⁻ᵗ for t ≥ 0 (rate n, not √n)</>}>
            <ChartPlot x={[-0.5, 5]} xTicks={[0, 1, 2, 3, 4, 5]} {...common} xFormat={(v) => String(v)} label="Density e to the minus t for t at least 0 and 0 below, on minus 0.5 to 5, with value 1 at t = 0">
              {(c) => (
                <g>
                  <line x1={c.sx(-0.5)} x2={c.sx(0)} y1={c.sy(0)} y2={c.sy(0)} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2.25} />
                  <line x1={c.sx(0)} x2={c.sx(0)} y1={c.sy(0)} y2={c.sy(1)} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2.25} />
                  <Curve c={c} pts={pb.filter(([x]) => x >= 0)} series="lib-c1" />
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="θ* on the boundary" footer={<>horizontal axis: √n θ̂ · law of max(Z, 0): {hi('mass 1/2 at 0')}, mean {F62_BOUNDARY_MEAN.toFixed(4)}, variance {F62_BOUNDARY_VAR.toFixed(4)}</>}>
            <ChartPlot x={[-1, 3.5]} xTicks={[-1, 0, 1, 2, 3]} {...common} xFormat={(v) => String(v)} label="Law of the maximum of a standard Gaussian and 0: a vertical spike of height 0.5 at 0 marking mass one half, and the half-normal density for x above 0 starting at 0.3989">
              {(c) => (
                <g>
                  <Curve c={c} pts={pc} series="lib-c1" />
                  <line x1={c.sx(0)} x2={c.sx(0)} y1={c.sy(0)} y2={c.sy(0.5)} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={3} />
                  <circle cx={c.sx(0)} cy={c.sy(0.5)} r={5} style={{ fill: 'var(--lib-c3)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
                  <HaloText x={c.sx(0) - 9} y={c.sy(0.5) + 4} anchor="end" size={11} series="lib-c3">mass 1/2</HaloText>
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="I(θ*) = 0" footer={<>horizontal axis: {hi('n^(1/6) θ̂')} · law of Z^(1/3), maxima ±{F62_CUBIC_PEAK_AT.toFixed(4)} of height {f62Cubic(F62_CUBIC_PEAK_AT).toFixed(4)}</>}>
            <ChartPlot x={[-1.6, 1.6]} xTicks={[-1.5, -1, -0.5, 0, 0.5, 1, 1.5]} {...common} xFormat={(v) => String(v)} label="Density 3 w squared times phi of w cubed of the cube root of a standard Gaussian on minus 1.6 to 1.6: zero at 0 and two maxima of about 0.749 at plus and minus 0.9347">
              {(c) => <Curve c={c} pts={pd} series="lib-c1" />}
            </ChartPlot>
          </Panel>
        </div>
      </div>
      <Hint>All four panels share the vertical range 0 to 1.05; in panels (b) and (d) the highlighted scale shows the rate is not √n. In panel (c) the rate is √n but the limit is not Gaussian, so the spike is highlighted instead.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f6-3 ───────────────────────── */

function F63Fig() {
  const f = f63Intervals()
  const curve = useMemo(() => sample((p) => logit(p), 0.15, 0.5, 200), [])
  const xr: [number, number] = [0.15, 0.5]
  const ticks = [0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5]
  const ends = [f.aLo, f.aHi]
  const pEnds = [f.pLo, f.pHi]
  return (
    <Fig
      id="f6-3"
      number="6.4"
      title="A symmetric interval for the log-odds becomes an asymmetric interval for p."
      note="The curve converts a probability p into log-odds. The 95% interval computed on the log-odds scale is symmetric there; carried back through the curve it becomes slightly longer on the side of 1/2. Both intervals have nearly the same length; only the transformed one is guaranteed to stay within (0, 1)."
    >
      <p className="mb-2 text-sm text-ink-muted">Data: n = {F63.n}, p̂ = {F63.phat}, â = ln(p̂/(1 − p̂)) = {fx(f.a, 4)}, standard error {f.se.toFixed(4)}.</p>
      <ChartPlot x={xr} y={[-1.8, 0.1]} xTicks={ticks} yTicks={[-1.6, -1.2, -0.8, -0.4, 0]} xFormat={(v) => v.toFixed(2)} yFormat={(v) => fx(v, 1)} yLabel="log-odds a" height={(w) => Math.min(380, Math.max(260, w * 0.6))} label={`The log-odds curve a = ln(p/(1−p)) for p from 0.15 to 0.5; the symmetric interval [${f.aLo.toFixed(4)}, ${f.aHi.toFixed(4)}] on the a-axis is carried through the curve down to the interval [${f.pLo.toFixed(4)}, ${f.pHi.toFixed(4)}] for p; the point (0.3, ${f.a.toFixed(4)}) is marked`}>
        {(c) => (
          <g>
            <Curve c={c} pts={curve} series="lib-c1" />
            <VLine c={c} x={F63.phat} dash="5 4" />
            {ends.map((a, i) => (
              <g key={a}>
                <line x1={c.sx(0.15)} x2={c.sx(pEnds[i])} y1={c.sy(a)} y2={c.sy(a)} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={1.5} strokeDasharray="5 4" />
                <line x1={c.sx(pEnds[i])} x2={c.sx(pEnds[i])} y1={c.sy(a)} y2={c.sy(-1.8)} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={1.5} strokeDasharray="5 4" />
              </g>
            ))}
            <line x1={c.sx(0.15) + 2} x2={c.sx(0.15) + 2} y1={c.sy(f.aLo)} y2={c.sy(f.aHi)} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={6} strokeLinecap="butt" />
            <circle cx={c.sx(F63.phat)} cy={c.sy(f.a)} r={5.5} style={{ fill: 'var(--lib-c4)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            <HaloText x={c.sx(F63.phat) + 10} y={c.sy(f.a) + 16} size={11}>(0.3, {fx(f.a, 4)})</HaloText>
            <HaloText x={c.sx(0.15) + 12} y={c.sy(f.aHi) - 8} size={11} series="lib-c2">[{fx(f.aLo, 4)}, {fx(f.aHi, 4)}]</HaloText>
          </g>
        )}
      </ChartPlot>
      <ChartPlot x={xr} y={[0.4, 3.4]} xTicks={ticks} yTicks={[]} xFormat={(v) => v.toFixed(2)} xLabel="p" yLabel=" " height={() => 150} label={`Two intervals for p: from the log-odds ${f.pLo.toFixed(4)} to ${f.pHi.toFixed(4)} and the direct plug-in interval ${f.directLo.toFixed(4)} to ${f.directHi.toFixed(4)}; the dashed line marks p-hat = 0.3 with distances ${(0.3 - f.pLo).toFixed(4)} to the left and ${(f.pHi - 0.3).toFixed(4)} to the right of the transformed interval`}>
        {(c) => (
          <g>
            <VLine c={c} x={F63.phat} dash="5 4" />
            <line x1={c.sx(f.pLo)} x2={c.sx(f.pHi)} y1={c.sy(2.3)} y2={c.sy(2.3)} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={7} />
            <line x1={c.sx(f.directLo)} x2={c.sx(f.directHi)} y1={c.sy(1.2)} y2={c.sy(1.2)} style={{ stroke: 'var(--lib-c3)' }} strokeWidth={7} />
            <HaloText x={c.sx(0.152)} y={c.sy(2.3) - 12} size={11} series="lib-c2">from log-odds</HaloText>
            <HaloText x={c.sx(0.152)} y={c.sy(1.2) - 12} size={11} series="lib-c3">direct (Chapter 4 plug-in)</HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'log-odds curve' },
          { swatch: boxSw(1), label: `from log-odds [${f.pLo.toFixed(4)}, ${f.pHi.toFixed(4)}]` },
          { swatch: boxSw(2), label: `direct [${f.directLo.toFixed(4)}, ${f.directHi.toFixed(4)}]` },
          { swatch: lineSwatch(STROKE_MUTED, '5 4'), label: 'p̂ = 0.3' },
        ]}
      />
      <p className="mt-2 text-sm text-ink-muted">Distances of the transformed interval from p̂: {(0.3 - f.pLo).toFixed(4)} on the left, {(f.pHi - 0.3).toFixed(4)} on the right.</p>
    </Fig>
  )
}

/* ───────────────────────── i6-2 ───────────────────────── */

function I62Fig() {
  const [lambda, setLambda] = useState<number>(I62_DEFAULT.lambda)
  const [u, setU] = useState<number>(I62_DEFAULT.u)
  const [second, setSecond] = useState(true)
  const clipId = useSvgId()
  const d = info(lambda, u)
  const z = u / lambda
  const zMax = 8 / lambda
  const clampU = (v: number) => Math.min(U_RANGE[1], Math.max(U_RANGE[0], Math.round(v * 100) / 100))
  const vCurve = useMemo(() => sample((x) => Math.log10(varianceRatio(Math.max(U_RANGE[0], x * lambda))), U_RANGE[0] / lambda, zMax, 300), [lambda, zMax])
  const reset = () => {
    setLambda(I62_DEFAULT.lambda)
    setU(I62_DEFAULT.u)
    setSecond(true)
  }
  const lowNote = u < 0.1
  const highNote = u > 6
  return (
    <Fig
      id="i6-2"
      number="6.5"
      kind="Interactive"
      title="How much information does a yes-or-no answer keep, and where should the threshold go?"
      note="The curve shows the fraction of the full-data Fisher information that survives when each salary is replaced by the answer to “is it above z?”. Changing λ stretches the curve horizontally but never changes its height: the best threshold is always about 1.59 mean salaries, and it keeps at most about 65% of the information."
    >
      <ControlGrid>
        <SliderField label="Rate λ (per unit of salary)" value={lambda} min={0.1} max={5} step={0.05} onChange={setLambda} format={(v) => v.toFixed(2)} />
        <SliderField label="Threshold z" value={z} min={0.01 / lambda} max={8 / lambda} step={0.01 / lambda} onChange={(v) => setU(clampU(v * lambda))} format={(v) => v.toFixed(4)} />
      </ControlGrid>
      <ButtonRow>
        <ActionButton pressed={second} onClick={() => setSecond((s) => !s)}>Show the second plot</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4 space-y-6">
        <Panel title="Efficiency I_X / I_Y against the threshold z (drag the dot)">
          <Plane x={[0, zMax]} y={[0, 1.15]} equal={false} aspect={0.55} maxHeight={380} tickStep={[1 / lambda, 0.25]} axisLabels={['z', 'efficiency']} label={`Efficiency u squared over e to the u minus 1 against the threshold z from 0 to ${zMax.toFixed(2)}; the current threshold z = ${z.toFixed(4)} (u = ${u.toFixed(2)}) has efficiency ${d.eff.toFixed(4)}; the best threshold is ${d.zStar.toFixed(4)} with efficiency ${E_STAR.toFixed(4)}`}>
            <Segment a={[0, 1]} b={[zMax, 1]} className={STROKE[2]} width={1.5} />
            <Segment a={[0, E_STAR]} b={[zMax, E_STAR]} className={STROKE[3]} dashed width={1.25} />
            <Segment a={[d.zStar, 0]} b={[d.zStar, 1.15]} className={STROKE[3]} dashed width={1.5} />
            <FnPlot f={(x) => efficiency(Math.max(U_RANGE[0], x * lambda))} series="lib-c1" samples={400} />
            {Array.from({ length: 9 }, (_, k) => (
              <PlaneText key={k} at={[k / lambda, 1.15]} anchor="middle" offset={[0, 13]} className="fill-ink-muted text-[11px]">{String(k)}</PlaneText>
            ))}
            <PlaneText at={[zMax, 1]} anchor="end" offset={[-4, -6]} series="lib-c3">full data</PlaneText>
            <PlaneText at={[d.zStar, 0]} anchor="start" offset={[6, -8]} series="lib-c4">best threshold</PlaneText>
            <DragPoint at={[z, d.eff]} label="Threshold z" series="lib-c2" snap={0.01 / lambda} step={0.01 / lambda} shiftFactor={10} onChange={([x]) => setU(clampU(x * lambda))} />
          </Plane>
          <p className="mt-1 text-xs text-ink-faint">Row of numbers at the top: the threshold in units of the mean salary 1/λ (u = λz). Horizontal axis: z.</p>
        </Panel>
        {second ? (
          <Panel title="Asymptotic variance v(z)/λ² on a logarithmic axis">
            <ChartPlot x={[0, zMax]} y={[0, 2]} xTicks={Array.from({ length: 9 }, (_, k) => k / lambda)} yTicks={[0, 1, 2]} xFormat={(v) => String(Number(v.toPrecision(3)))} yFormat={(v) => String(Math.round(10 ** v))} xLabel="threshold z" yLabel="v(z)/λ²" height={() => 200} label={`Asymptotic variance of the censored estimator in units of lambda squared on a logarithmic axis from 1 to 100; the minimum ${(info(1, U_STAR).v).toFixed(4)} is at the best threshold; the current point is ${(d.v * lambda * lambda).toFixed(4)}`}>
              {(c) => (
                <g>
                  <BoxClip c={c} id={clipId} />
                  <g clipPath={`url(#${clipId})`}>
                    <Curve c={c} pts={vCurve} series="lib-c1" />
                  </g>
                  <VLine c={c} x={d.zStar} series="lib-c4" dash="5 4" />
                  <circle cx={c.sx(z)} cy={c.sy(Math.log10(d.v * lambda * lambda))} r={5.5} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
                  <Tag c={c} x={zMax * 0.98} y={1.85} anchor="end" size={11}>current v/λ² = {(d.v * lambda * lambda).toFixed(4)}</Tag>
                </g>
              )}
            </ChartPlot>
          </Panel>
        ) : null}
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'efficiency / variance curve' },
          { swatch: <span className="block h-3 w-3 rounded-full bg-[var(--lib-c2)]" />, label: 'current threshold' },
          { swatch: lineSwatch(STROKE[3], '5 4'), label: 'best threshold z*' },
          { swatch: lineSwatch(STROKE[2]), label: 'full data (efficiency 1)' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="u = λz" value={d.u.toFixed(4)} />
        <Stat label="p = e^(−λz), share of yes answers" value={d.p.toFixed(4)} />
        <Stat label="I_Y = 1/λ²" value={d.iY.toFixed(4)} />
        <Stat label="I_X" value={Number.isFinite(d.iX) ? d.iX.toFixed(4) : '—'} />
        <Stat label="Efficiency I_X / I_Y" value={fmtEff(d.eff)} emphasis />
        <Stat label="Asymptotic variance v(z)" value={Number.isFinite(d.v) ? d.v.toFixed(4) : '—'} />
        <Stat label="Best threshold z* = 1.5936/λ" value={d.zStar.toFixed(4)} />
        <Stat label="Efficiency at z*" value={d.effStar.toFixed(4)} />
        <Stat label="Exact salaries per 100 yes/no answers" value={d.per100.toFixed(1)} />
      </StatGrid>
      {lowNote ? <Status>almost everyone answers yes: almost no information</Status> : null}
      {highNote ? <Status>almost everyone answers no: very little information</Status> : null}
      <Hint>The threshold slider keeps u = λz fixed when λ changes (u from 0.01 to 8); e^u − 1 is computed with expm1.</Hint>
    </Fig>
  )
}

export function Ch06Visual({ id }: { id: string }) {
  switch (id) {
    case 'f6-1':
      return <F61Fig />
    case 'i6-1':
      return <I61Fig />
    case 'f6-2':
      return <F62Fig />
    case 'f6-3':
      return <F63Fig />
    case 'i6-2':
      return <I62Fig />
    default:
      return null
  }
}
