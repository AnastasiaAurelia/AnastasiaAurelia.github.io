import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, StrictSliderField } from '@/components/library/viz-kit'
import { ClipBox, DArr, Dot, Fig, HRule, HistBars, Key, Lbl, Lines, Panel, PanelGrid, Reading, SBar, Seg, TextNumberField, Trace, VRule, YBracket, countBars, fixed, narrow, snum, thin, ticks, useReleaseHold } from './shared'
import { histogram, moments } from './math-ch09'
import {
  F101,
  F103_LEFT,
  F103_RIGHT,
  I101_BINS,
  I101_DEFAULT,
  I101_R,
  I101_RANGE,
  I101_SEED,
  I102_DEFAULT,
  I102_MIN_H,
  f101,
  f102,
  f103,
  maimonides,
  maimonidesSegments,
  meExact,
  rdEstimate,
  simulateMe,
  y0,
  type MeParams,
  type RdParams,
} from './math-ch10'

export function Ch10Visual({ id }: { id: string }) {
  switch (id) {
    case 'f10-1':
      return <F101Fig />
    case 'i10-1':
      return <I101Fig />
    case 'f10-2':
      return <F102Fig />
    case 'f10-3':
      return <F103Fig />
    case 'i10-2':
      return <I102Fig />
    case 'f10-4':
      return <F104Fig />
    default:
      return null
  }
}

/* ───────── f10-1 ───────── */

function F101Fig() {
  const f = useMemo(() => f101(), [])
  const line = (slope: number) => [4, 20].map((x) => [x, F101.meanY + slope * (x - F101.meanX)] as [number, number])
  return (
    <Fig
      id="f10-1"
      number="10.1"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Noise stretches the cloud sideways, so the best-fit line through the noisy regressor is flatter than the truth."
      note="Each ellipse encloses 95 percent of a population. The two clouds have the same height; the noisy cloud is wider, so the least-squares line through it is flatter. The reliability ratio 4/5 = 0.8 is the factor by which the slope shrinks."
    >
      <ChartPlot
        x={[4, 20]}
        y={[0.5, 3.9]}
        xTicks={(w) => thin(ticks(4, 20, 2), w, 380)}
        xFormat={(v) => fixed(v, 0)}
        yTicks={ticks(0.5, 3.9, 0.5)}
        yFormat={(v) => fixed(v, 1)}
        xLabel="Schooling (years)"
        yLabel="Log earnings"
        height={(w) => Math.round(Math.min(440, Math.max(320, w * 0.75)))}
        label="Two 95 percent ellipses around the mean point (12 years, 2.2). The solid ellipse is the cloud of true schooling and log earnings; the dashed ellipse, for observed schooling with noise, has the same height but is wider. The true line has slope 0.10; the least-squares line through the noisy cloud has slope 0.08. A double arrow at log earnings 3.5 marks the extra width."
      >
        {(c) => {
          const short = narrow(c, 480)
          return (
            <g>
              <Trace pts={f.trueEllipse} c={c} series="lib-c1" width={2} />
              <Trace pts={f.obsEllipse} c={c} series="lib-c2" width={2} dashed />
              <Trace pts={line(f.trueSlope)} c={c} series="lib-c1" width={2.5} />
              <Trace pts={line(f.olsSlope)} c={c} series="lib-c2" width={2.5} dashed />
              <DArr c={c} a={[f.trueRight, 3.5]} b={[f.obsRight, 3.5]} series="lib-ink" />
              <Lbl c={c} at={[f.obsRight, 3.5]} dx={4} dy={-8} anchor="end" size={11} bold>
                noise adds width
              </Lbl>
              <Dot c={c} at={[F101.meanX, F101.meanY]} r={5} series="lib-ink" />
              <Lbl c={c} at={[20, 3.0]} dy={-8} dx={-2} anchor="end" size={11} series="lib-c1" bold>
                {short ? 'slope 0.10' : 'slope 0.10, truth'}
              </Lbl>
              <Lbl c={c} at={[20, 2.84]} dy={16} dx={-2} anchor="end" size={11} series="lib-c2" bold>
                {short ? 'slope 0.08' : 'slope 0.08 = 0.8 × 0.10'}
              </Lbl>
              <Lbl c={c} at={[F101.meanX, F101.meanY]} dx={-8} dy={-9} anchor="end" size={11}>
                (12, 2.2)
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'true x* (solid ellipse and line)' },
          { series: 'lib-c2', text: 'observed x (dashed ellipse and line)' },
        ]}
      />
      <Reading items={['Var(x*) = 4, Var(e) = 1, so Var(x) = 5 and Cov(x, y) = 0.40 in both clouds: slope 0.40/4 = 0.10 on the true x*, 0.40/5 = 0.08 on the observed x. The dot is the mean point (12, 2.2) both lines pass through.']} />
    </Fig>
  )
}

/* ───────── i10-1 ───────── */

type Live101 = { params: MeParams; seed: number }
const LIVE101: Live101 = { params: I101_DEFAULT, seed: I101_SEED }

function I101Fig() {
  const [live, setLive] = useState<Live101>(LIVE101)
  const [seedText, setSeedText] = useState(String(I101_SEED))
  const { held, settled, handlers } = useReleaseHold(live)
  const p = live.params
  const setP = (patch: Partial<MeParams>) => setLive((cur) => ({ ...cur, params: { ...cur.params, ...patch } }))
  const setSeed = (seed: number) => {
    setSeedText(String(seed))
    setLive((cur) => ({ ...cur, seed }))
  }
  const exact = meExact(p)
  const sim = useMemo(() => simulateMe(held.params, held.seed), [held])
  const [lo, hi] = I101_RANGE
  const hOls = useMemo(() => (sim ? histogram(sim.ols, lo, hi, I101_BINS) : null), [sim, lo, hi])
  const hIv = useMemo(() => (sim && sim.iv.length > 0 ? histogram(sim.iv, lo, hi, I101_BINS) : null), [sim, lo, hi])
  const mOls = sim ? moments(sim.ols) : null
  const mIv = sim && sim.iv.length > 0 ? moments(sim.iv) : null
  const maxCount = Math.max(1, ...(hOls?.counts ?? []), ...(hIv?.counts ?? []))
  const step = maxCount <= 10 ? 2 : (niceTicks(0, maxCount, 5)[1] ?? 1)
  const top = Math.ceil((maxCount * 1.12) / step) * step
  const notIdentified = exact.feasible && exact.plimIv === null
  const seedValid = /^\s*-?\d+\s*$/.test(seedText)
  const outside = (hOls?.outside ?? 0) + (hIv?.outside ?? 0)
  return (
    <Fig
      id="i10-1"
      number="10.2"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Two noisy reports: OLS shrinks toward zero, IV with the second report does not, unless the errors are correlated."
      note="Histograms show 500 repeated samples. OLS on report 1 is centred on λ × β; IV using report 2 is centred on β unless the errors are correlated (c not 0). Noise in report 2 does not bias IV but makes it more spread out."
    >
      <div {...handlers}>
        <ControlGrid max={3}>
          <StrictSliderField name="σT²" label="σT² (variance of true x)" value={p.sT2} min={0.5} max={10} step={0.5} onChange={(v) => setP({ sT2: v })} format={(v) => fixed(v, 1)} />
          <StrictSliderField name="σ1²" label="σ1² (noise variance, report 1)" value={p.s1} min={0} max={10} step={0.25} onChange={(v) => setP({ s1: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="σ2²" label="σ2² (noise variance, report 2)" value={p.s2} min={0} max={10} step={0.25} onChange={(v) => setP({ s2: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="c" label="c (error covariance)" value={p.c} min={-1} max={3} step={0.1} onChange={(v) => setP({ c: v })} format={(v) => fixed(v, 1)} />
          <StrictSliderField name="β" label="β (true slope)" value={p.beta} min={0} max={0.3} step={0.01} onChange={(v) => setP({ beta: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="n" label="n (sample size)" value={p.n} min={100} max={5000} step={100} onChange={(v) => setP({ n: v })} format={(v) => String(v)} />
        </ControlGrid>
      </div>
      <div className="mt-4 grid max-w-xs gap-2">
        <TextNumberField
          label="Seed (integer)"
          text={seedText}
          onText={(t) => {
            setSeedText(t)
            if (/^\s*-?\d+\s*$/.test(t)) setLive((cur) => ({ ...cur, seed: Number(t) }))
          }}
          error={seedValid ? null : 'Enter a whole number for the seed'}
        />
      </div>
      <ButtonRow label="Presets and simulation">
        <ActionButton onClick={() => setSeed(live.seed + 1)}>Draw 500 new samples</ActionButton>
        <ActionButton onClick={() => setP({ c: 0.5 })}>Shared bias</ActionButton>
        <ResetButton
          onClick={() => {
            setLive(LIVE101)
            setSeedText(String(I101_SEED))
          }}
        />
      </ButtonRow>
      <div className="mt-6">
        <ChartPlot
          x={I101_RANGE}
          y={[0, top]}
          xTicks={(w) => thin(ticks(-0.05, 0.3, 0.05), w, 340)}
          xFormat={(v) => fixed(v, 2)}
          yTicks={ticks(0, top, step)}
          yFormat={(v) => fixed(v, 0)}
          xLabel="Estimated slope"
          yLabel="Number of samples"
          height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.7)))}
          label={`Histograms of ${I101_R} OLS estimates (mean ${mOls ? fixed(mOls.mean, 4) : '—'}) and ${hIv ? `${sim?.iv.length} IV estimates (mean ${mIv ? fixed(mIv.mean, 4) : '—'})` : 'no IV estimates'}. True beta ${fixed(p.beta, 2)}, plim OLS ${fixed(exact.plimOls, 4)}${exact.plimIv === null ? '' : `, plim IV ${fixed(exact.plimIv, 4)}`}.`}
        >
          {(c) => (
            <g>
              {hOls ? <HistBars c={c} bars={countBars(hOls.counts, lo, hi)} series="lib-c1" opacity={0.6} gap={0.4} /> : null}
              {hIv ? <HistBars c={c} bars={countBars(hIv.counts, lo, hi)} series="lib-c2" opacity={0.5} gap={0.4} /> : null}
              <ClipBox c={c}>
                <VRule c={c} x={p.beta} series="lib-ink" dashed={false} width={2} />
                <VRule c={c} x={exact.plimOls} series="lib-c1" width={2} />
                {exact.plimIv === null ? null : <VRule c={c} x={exact.plimIv} series="lib-c2" width={2} />}
              </ClipBox>
              <Lbl c={c} at={[p.beta, top]} dx={p.beta > 0.22 ? -5 : 5} dy={14} anchor={p.beta > 0.22 ? 'end' : 'start'} size={11} bold>
                true β
              </Lbl>
            </g>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c1', text: 'OLS estimates (dashed line: plim OLS)' },
            { series: 'lib-c2', text: 'IV estimates (dashed line: plim IV)' },
            { series: 'lib-ink', text: 'true β (solid line)' },
          ]}
        />
      </div>
      <Lines>
        {!exact.feasible ? <p className="text-accent">Infeasible: error covariance cannot exceed √(σ1² × σ2²)</p> : null}
        {notIdentified ? <p className="text-accent">Second report nearly uncorrelated with the first: IV not identified</p> : null}
        {exact.feasible && exact.noError ? <p>No error: OLS = IV</p> : null}
        {exact.feasible && p.c !== 0 && exact.plimIv !== null ? <p>Correlated errors pull IV towards the attenuated OLS value.</p> : null}
        {settled || !sim ? null : <p className="text-ink-muted">Histograms update when you release the slider.</p>}
        {sim && outside > 0 ? <p className="text-ink-muted">Outside the plotted range: {outside} estimates (not shown, not dropped from the means below).</p> : null}
        {sim && sim.undefinedCount > 0 ? <p className="text-ink-muted">{sim.undefinedCount} IV samples skipped (zero denominator).</p> : null}
      </Lines>
      <p className="label-mono mt-4 text-ink-muted">Exact (population) values</p>
      <StatGrid cols={4} className="mt-2">
        <Stat label="λ = σT²/(σT² + σ1²)" value={fixed(exact.lambda, 4)} />
        <Stat label="plim OLS = βλ" value={fixed(exact.plimOls, 4)} />
        <Stat label="plim IV" value={exact.plimIv === null ? 'not identified' : fixed(exact.plimIv, 4)} />
        <Stat label="Corr(x1, x2)" value={fixed(exact.corr, 3)} />
        <Stat label="Slope of x2 on x1" value={fixed(exact.impliedReliability, 4)} />
      </StatGrid>
      {sim ? (
        <>
          <p className="label-mono mt-4 text-ink-muted">
            Simulated ({I101_R} samples of {held.params.n}, seed {held.seed})
          </p>
          <StatGrid cols={4} className="mt-2">
            <Stat label="OLS mean" value={mOls ? fixed(mOls.mean, 4) : '—'} />
            <Stat label="OLS std. dev." value={mOls ? fixed(mOls.sd, 4) : '—'} />
            <Stat label="IV mean" value={mIv ? fixed(mIv.mean, 4) : '—'} />
            <Stat label="IV std. dev." value={mIv ? fixed(mIv.sd, 4) : '—'} />
          </StatGrid>
        </>
      ) : null}
    </Fig>
  )
}

/* ───────── f10-2 ───────── */

function F102Fig() {
  const t = useMemo(() => f102(), [])
  return (
    <Fig
      id="f10-2"
      number="10.3"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Differencing between twins removes the family but makes the noise problem worse; a sibling's report restores the truth."
      note="Left: share of the variance of the schooling variable that is signal. Right: what each estimator converges to. Differencing removes shared family effects but shrinks the true variation within twin pairs while doubling the noise."
    >
      <PanelGrid>
        <Panel title="Reliability of schooling">
          <ChartPlot
            x={[0.3, 2.7]}
            y={[0, 1]}
            xTicks={[1, 2]}
            xFormat={(v) => (v === 1 ? 'Levels' : 'Differences')}
            yTicks={ticks(0, 1, 0.25)}
            yFormat={(v) => fixed(v, 2)}
            height={() => 300}
            label={`Reliability of the schooling variable: levels ${fixed(t.relLevels, 3)}, differences between twins ${fixed(t.relDiff, 3)}.`}
          >
            {(c) => (
              <g>
                <HRule c={c} y={1} series="muted" dotted />
                <SBar c={c} x={1} w={0.8} to={t.relLevels} series="lib-c1" />
                <SBar c={c} x={2} w={0.8} to={t.relDiff} series="lib-c1" />
                <Lbl c={c} at={[1, t.relLevels]} dy={-6} anchor="middle" size={12} bold>
                  {fixed(t.relLevels, 3)}
                </Lbl>
                <Lbl c={c} at={[2, t.relDiff]} dy={-6} anchor="middle" size={12} bold>
                  {fixed(t.relDiff, 3)}
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Estimated return">
          <ChartPlot
            x={[0.3, 3.7]}
            y={[0, 0.1]}
            xTicks={[1, 2, 3]}
            xFormat={(v) => (v === 1 ? 'OLS lev.' : v === 2 ? 'OLS diff.' : 'IV diff.')}
            yTicks={ticks(0, 0.1, 0.02)}
            yFormat={(v) => fixed(v, 2)}
            height={() => 300}
            label={`Estimated return to schooling: OLS in levels ${fixed(t.olsLevels, 4)}, OLS in differences ${fixed(t.olsDiff, 4)}, IV in differences using the sibling's report ${fixed(t.iv, 4)}. The true return is 0.09 (dashed line).`}
          >
            {(c) => (
              <g>
                <SBar c={c} x={1} w={0.7} to={t.olsLevels} series="lib-c2" />
                <SBar c={c} x={2} w={0.7} to={t.olsDiff} series="lib-c3" />
                <SBar c={c} x={3} w={0.7} to={t.iv} series="lib-c4" />
                <HRule c={c} y={0.09} series="lib-ink" />
                <Lbl c={c} at={[1, t.olsLevels]} dy={-6} anchor="middle" size={11} bold>
                  {fixed(t.olsLevels, 4)}
                </Lbl>
                <Lbl c={c} at={[2, t.olsDiff]} dy={-6} anchor="middle" size={11} bold>
                  {fixed(t.olsDiff, 4)}
                </Lbl>
                <Lbl c={c} at={[3, t.iv]} dy={-6} anchor="middle" size={11} bold>
                  {fixed(t.iv, 4)}
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Reliability: levels 4/4.3, differences 0.8/1.4 (dotted line: 1)' },
          { series: 'lib-c2', text: 'OLS, levels' },
          { series: 'lib-c3', text: 'OLS, differences' },
          { series: 'lib-c4', text: "IV, differences (sibling's report)" },
          { series: 'lib-ink', text: 'dashed line: true return 0.09' },
        ]}
      />
    </Fig>
  )
}

/* ───────── f10-3 ───────── */

function F103Fig() {
  const r = useMemo(() => f103(), [])
  const gx = 7
  return (
    <Fig
      id="f10-3"
      number="10.4"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="A regression discontinuity: two fitted lines and the gap between them at the cutoff."
      note="Dots are applicants; open dots missed the cutoff and filled dots received the scholarship. The fitted lines are extended to the cutoff, and their vertical gap there is the estimate."
    >
      <ChartPlot
        x={[-10, 8]}
        y={[16, 29]}
        xTicks={(w) => thin(ticks(-10, 8, 2), w, 380)}
        xFormat={(v) => snum(v, 0)}
        yTicks={ticks(16, 29, 1)}
        yFormat={(v) => fixed(v, 0)}
        xLabel="Score minus cutoff s (points)"
        yLabel="Later outcome y (exam points)"
        height={(w) => Math.round(Math.min(460, Math.max(340, w * 0.8)))}
        label={`Eight applicants: scores minus cutoff against later exam outcome. The left line y = ${fixed(r.leftAlpha, 2)} + ${fixed(r.leftBeta, 2)} s reaches ${fixed(r.leftAlpha, 2)} at the cutoff; the right line y = ${fixed(r.rightAlpha, 2)} + ${fixed(r.rightBeta, 2)} s starts at ${fixed(r.rightAlpha, 2)}. The jump at the cutoff is ${fixed(r.jump, 2)}, smaller than the naive gap between group means, ${fixed(r.naiveGap, 2)}.`}
      >
        {(c) => {
          const short = narrow(c, 420)
          return (
            <g>
              <VRule c={c} x={0} series="muted" />
              <Seg c={c} a={[-8, r.meanLeft]} b={[-2, r.meanLeft]} series="muted" dotted width={1.75} />
              <Seg c={c} a={[0, r.meanRight]} b={[6, r.meanRight]} series="muted" dotted width={1.75} />
              <Trace pts={[[-8, r.leftAlpha + r.leftBeta * -8], [0, r.leftAlpha]]} c={c} series="lib-c1" width={2.5} />
              <Trace pts={[[0, r.rightAlpha], [6, r.rightAlpha + r.rightBeta * 6]]} c={c} series="lib-c2" width={2.5} />
              {F103_LEFT.map(([x, y]) => (
                <Dot key={`l${x}`} c={c} at={[x, y]} r={5} series="lib-c1" hollow />
              ))}
              {F103_RIGHT.map(([x, y]) => (
                <Dot key={`r${x}`} c={c} at={[x, y]} r={5} series="lib-c2" />
              ))}
              <DArr c={c} a={[0, r.leftAlpha]} b={[0, r.rightAlpha]} series="lib-ink" width={2} />
              <Lbl c={c} at={[0, (r.leftAlpha + r.rightAlpha) / 2 - 1.4]} dx={8} size={12} bold>
                jump {fixed(r.jump, 2)}
              </Lbl>
              <YBracket c={c} at={gx} dx={0} y1={r.meanLeft} y2={r.meanRight} series="muted" />
              <Lbl c={c} at={[gx, 23.5]} dx={-8} anchor="end" size={11} bold>
                {short ? 'gap 7.25' : 'naive gap 7.25'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Missed the cutoff (open dots, left line)' },
          { series: 'lib-c2', text: 'Received the scholarship (filled dots, right line)' },
        ]}
      />
      <Reading items={[`Dashed vertical line: the cutoff s = 0. Black double arrow: the estimated jump ${fixed(r.jump, 2)} (right line at 0 minus left line at 0). Dotted grey lines: group means ${fixed(r.meanLeft, 2)} and ${fixed(r.meanRight, 2)}; the bracket at s = 7 marks their gap, ${fixed(r.naiveGap, 2)}.`]} />
    </Fig>
  )
}

/* ───────── i10-2 ───────── */

function I102Fig() {
  const [p, setP] = useState<RdParams>(I102_DEFAULT)
  const r = rdEstimate(p)
  const h = p.h
  const pts = useMemo(() => {
    const left: [number, number][] = []
    const right: [number, number][] = []
    for (let s = -h; s <= -1; s++) left.push([s, y0(s, p.k)])
    for (let s = 0; s <= h; s++) right.push([s, y0(s, p.k) + p.tau])
    return { left, right }
  }, [h, p.k, p.tau])
  const curve = useMemo(() => Array.from({ length: 81 }, (_, i) => -20 + i * 0.5).map((s) => [s, y0(s, p.k)] as [number, number]), [p.k])
  return (
    <Fig
      id="i10-2"
      number="10.5"
      kind="Interactive"
      evidence="FORMAL MODEL"
      title="Bandwidth and curvature: how a straight-line fit biases the estimated jump."
      note="The curve bends, the lines do not. Near the cutoff each fitted line is off by a small amount in opposite directions, so the estimated jump is biased; a narrower bandwidth reduces the bias but uses fewer points."
    >
      <ControlGrid max={3}>
        <StrictSliderField name="h" label="h (bandwidth, points)" value={p.h} min={I102_MIN_H} max={20} step={1} onChange={(v) => setP((cur) => ({ ...cur, h: v }))} format={(v) => String(v)} message="Need at least two points on each side: h must be a whole number from 2 to 20" />
        <StrictSliderField name="k" label="k (curvature)" value={p.k} min={-0.02} max={0.02} step={0.005} onChange={(v) => setP((cur) => ({ ...cur, k: v }))} format={(v) => fixed(v, 3)} />
        <StrictSliderField name="τ" label="τ (true jump)" value={p.tau} min={0} max={10} step={0.5} onChange={(v) => setP((cur) => ({ ...cur, tau: v }))} format={(v) => fixed(v, 1)} />
      </ControlGrid>
      <ButtonRow label="Reset">
        <ResetButton onClick={() => setP(I102_DEFAULT)} />
      </ButtonRow>
      <div className="mt-6">
        <ChartPlot
          x={[-20, 20]}
          y={[5, 45]}
          xTicks={(w) => thin(ticks(-20, 20, 5), w, 340)}
          xFormat={(v) => snum(v, 0)}
          yTicks={ticks(5, 45, 5)}
          yFormat={(v) => fixed(v, 0)}
          xLabel="Score minus cutoff s"
          yLabel="Outcome y"
          height={(w) => Math.round(Math.min(440, Math.max(320, w * 0.75)))}
          label={r ? `Noise-free points at whole-number scores from ${-h} to ${h}, with separate straight-line fits on each side extended to the cutoff. Left intercept ${fixed(r.leftAlpha, 4)}, right intercept ${fixed(r.rightAlpha, 4)}; estimated jump ${fixed(r.estimate, 4)} against a true jump of ${fixed(p.tau, 1)}.` : 'Need at least two points on each side.'}
        >
          {(c) => (
            <g>
              <ClipBox c={c}>
                <VRule c={c} x={0} series="muted" />
                <Trace pts={curve} c={c} series="muted" dotted width={2} />
                {r ? (
                  <>
                    <Trace pts={[[-h, r.leftAlpha - r.leftBeta * h], [0, r.leftAlpha]]} c={c} series="lib-c1" width={2.5} />
                    <Trace pts={[[0, r.rightAlpha], [h, r.rightAlpha + r.rightBeta * h]]} c={c} series="lib-c2" width={2.5} />
                  </>
                ) : null}
                {pts.left.map(([x, y]) => (
                  <Dot key={`l${x}`} c={c} at={[x, y]} r={3.5} series="lib-c1" hollow stroke={1.5} />
                ))}
                {pts.right.map(([x, y]) => (
                  <Dot key={`r${x}`} c={c} at={[x, y]} r={3.5} series="lib-c2" />
                ))}
              </ClipBox>
              {r ? (
                <g>
                  <DArr c={c} a={[0, r.leftAlpha]} b={[0, r.rightAlpha]} series="lib-ink" width={2} />
                  <Lbl c={c} at={[0, r.rightAlpha]} dx={8} dy={-8} size={12} bold>
                    estimate {fixed(r.estimate, 4)}
                  </Lbl>
                </g>
              ) : null}
            </g>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c1', text: 'Untreated side (open dots) and its fitted line' },
            { series: 'lib-c2', text: 'Treated side (filled dots) and its fitted line' },
            { series: 'lib-ink', text: 'True untreated curve y₀(s) (dotted grey line)' },
          ]}
        />
      </div>
      <Lines>{r ? null : <p className="text-accent">Need at least two points on each side</p>}</Lines>
      {r ? (
        <StatGrid cols={4} className="mt-4">
          <Stat label="Estimated jump" value={fixed(r.estimate, 4)} emphasis />
          <Stat label="Bias = estimate − τ" value={fixed(r.bias, 4)} />
          <Stat label="Left intercept" value={fixed(r.leftAlpha, 4)} />
          <Stat label="Left slope" value={fixed(r.leftBeta, 4)} />
          <Stat label="Right intercept" value={fixed(r.rightAlpha, 4)} />
          <Stat label="Right slope" value={fixed(r.rightBeta, 4)} />
        </StatGrid>
      ) : null}
    </Fig>
  )
}

/* ───────── f10-4 ───────── */

function F104Fig() {
  const segs = useMemo(() => maimonidesSegments(), [])
  return (
    <Fig
      id="f10-4"
      number="10.6"
      title="Maimonides' rule: predicted class size falls in a sawtooth as enrolment grows."
      note="Each segment is one more class: the more classes, the smaller the predicted size. Comparing schools just before and just after a drop compares schools with similar enrolments but very different predicted class sizes."
    >
      <ChartPlot
        x={[0, 200]}
        y={[0, 45]}
        xTicks={ticks(0, 200, 40)}
        xFormat={(v) => fixed(v, 0)}
        yTicks={ticks(0, 45, 5)}
        yFormat={(v) => fixed(v, 0)}
        xLabel="Enrolment e"
        yLabel="Predicted class size f(e)"
        height={(w) => Math.round(Math.min(440, Math.max(320, w * 0.7)))}
        label={`Predicted class size f(e) = e/(floor((e − 1)/40) + 1) for enrolment 1 to 200: it rises to 40 at e = 40, drops to ${fixed(maimonides(41), 1)} at e = 41, rises to 40 at e = 80, drops to ${fixed(maimonides(81), 0)} at e = 81, and so on at each multiple of 40.`}
      >
        {(c) => (
          <g>
            <HRule c={c} y={40} series="muted" />
            <Lbl c={c} at={[0, 40]} dx={4} dy={-6} size={11} bold>
              cap 40
            </Lbl>
            {segs.map((s, i) => (
              <Trace key={i} pts={s} c={c} series="lib-c1" width={2.5} />
            ))}
            {segs.map((s, i) => (
              <g key={`m${i}`}>
                <Dot c={c} at={s[s.length - 1]} r={4.5} series="lib-c1" />
                {i > 0 ? <Dot c={c} at={s[0]} r={4.5} series="lib-c1" hollow /> : null}
              </g>
            ))}
            <Lbl c={c} at={[41, maimonides(41)]} dx={9} dy={18} size={11} bold>
              40 → 20.5
            </Lbl>
            <Lbl c={c} at={[81, maimonides(81)]} dx={9} dy={18} size={11} bold>
              40 → 27
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Reading items={['Filled dots: the largest enrolment served by the current number of classes (e = 40, 80, 120, 160, 200). Open dots: the first enrolment that needs one more class (e = 41, 81, 121, 161), where the predicted size drops. Dashed line: the cap of 40.']} />
    </Fig>
  )
}
