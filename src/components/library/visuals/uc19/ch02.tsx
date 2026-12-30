import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, seriesColour } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, StrictSliderField } from '@/components/library/viz-kit'
import { ClipBox, Dot, Fig, HistBars, Key, Lbl, Lines, Panel, PanelGrid, Reading, SelectField, Seg, Trace, VRule, fixed, sample, ticks } from './shared'
import { F21_NS, F22_MU, I21_DEFAULT, I22_DEFAULT, POP_LABEL, bernoulliMeanBars, densityBars, design, f21Bars, f21Range, f21Se, f21Top, f22Covering, f22Intervals, labWindow, normPdf, optimalShare, population, simulateStat, summarise, theory, varBudget, varFixedN, type PopKind, type Statistic } from './math-ch02'

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'f2-1':
      return <F21Fig />
    case 'i2-1':
      return <I21Fig />
    case 'f2-2':
      return <F22Fig />
    case 'f2-3':
      return <F23Fig />
    case 'i2-2':
      return <I22Fig />
    default:
      return null
  }
}

/** Compact tick text for small positive numbers (variances): three significant digits. */
const small = (v: number): string => (v === 0 ? '0' : String(Number(v.toPrecision(3))))

/* ───────────────────────── f2-1 ───────────────────────── */

function F21Fig() {
  return (
    <Fig
      id="f2-1"
      number="2.1"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Histograms of sample means from a skewed population at four sample sizes, with the normal curve predicted by the central limit theorem."
      note="Each histogram shows 5000 sample means from an exponential population with mean 1; the curve is the normal distribution with mean 1 and variance 1/n. The bars hug the curve more closely as n grows, and the right skew present at n = 1 fades."
    >
      <PanelGrid>
        {F21_NS.map((n) => {
          const [lo, hi] = f21Range(n)
          const se = f21Se(n)
          const top = f21Top(n)
          return (
            <Panel key={n} title={`n = ${n} · SE = ${fixed(se, 3)}`}>
              <ChartPlot
                x={[lo, hi]}
                y={[0, top]}
                xTicks={ticks(lo, hi, 1)}
                yTicks={niceTicks(0, top, 4)}
                xLabel="Sample mean"
                yLabel="Density"
                height={(w) => Math.round(Math.min(300, Math.max(230, w * 0.7)))}
                label={`Histogram of 5000 simulated sample means of size n = ${n} from an exponential population with mean 1, with the normal curve of mean 1 and standard deviation ${fixed(se, 4)} (standard error ${fixed(se, 3)}) and a dashed line at 1.`}
              >
                {(c) => (
                  <ClipBox c={c}>
                    <HistBars c={c} bars={f21Bars(n)} series="lib-c1" opacity={0.7} gap={0.25} />
                    <Trace pts={sample((x) => normPdf(x, 1, se), lo, hi, 240)} c={c} series="lib-c2" width={2.25} />
                    <VRule c={c} x={1} series="lib-c3" dashed width={1.5} />
                  </ClipBox>
                )}
              </ChartPlot>
            </Panel>
          )
        })}
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Histogram of 5000 sample means' },
          { series: 'lib-c2', text: 'Normal(1, 1/n)' },
          { series: 'lib-c3', text: 'Population mean 1 (dashed)' },
        ]}
      />
      <Reading items={[`Standard errors 1/√n: ${F21_NS.map((n) => `n = ${n}: ${fixed(f21Se(n), 3)}`).join(', ')}.`, 'The n = 1 panel covers 0 to 4; the other panels cover 0 to 3. Each panel has its own density scale.']} />
    </Fig>
  )
}

/* ───────────────────────── i2-1 ───────────────────────── */

const POP_OPTIONS = (['normal', 'uniform', 'exponential', 'bernoulli'] as PopKind[]).map((k) => ({ value: k, label: POP_LABEL[k] }))

function PopulationPanel({ kind, q }: { kind: PopKind; q: number }) {
  const pop = population(kind, q)
  const range: [number, number] = kind === 'normal' ? [-4, 4] : kind === 'uniform' ? [-0.25, 1.25] : kind === 'exponential' ? [0, 5] : [-0.5, 1.5]
  const top = kind === 'normal' ? 0.45 : kind === 'uniform' ? 1.2 : kind === 'exponential' ? 1.1 : 1.05
  const desc = `Population: ${POP_LABEL[kind]}${kind === 'bernoulli' ? `, success probability ${fixed(q, 2)}` : ''}; mean ${fixed(pop.mu, 4)}, variance ${fixed(pop.variance, 4)}.`
  return (
    <ChartPlot
      x={range}
      y={[0, top]}
      xTicks={kind === 'bernoulli' ? [0, 1] : kind === 'normal' ? [-4, -2, 0, 2, 4] : kind === 'uniform' ? [0, 0.5, 1] : [0, 1, 2, 3, 4, 5]}
      yTicks={kind === 'normal' ? [0, 0.2, 0.4] : kind === 'uniform' ? [0, 0.5, 1] : [0, 0.5, 1]}
      yFormat={(v) => fixed(v, 1)}
      xLabel="Value y"
      yLabel={kind === 'bernoulli' ? 'Probability' : 'Density'}
      height={(w) => Math.round(Math.min(280, Math.max(220, w * 0.6)))}
      label={`${desc} Small panel showing the ${kind === 'bernoulli' ? 'probability mass function' : 'density'} of the population.`}
    >
      {(c) => (
        <g>
          {kind === 'normal' ? <Trace pts={sample((x) => normPdf(x, 0, 1), -4, 4, 160)} c={c} series="lib-c4" width={2.25} /> : null}
          {kind === 'uniform' ? (
            <Trace
              pts={[
                [0, 0],
                [0, 1],
                [1, 1],
                [1, 0],
              ]}
              c={c}
              series="lib-c4"
              width={2.25}
            />
          ) : null}
          {kind === 'exponential' ? <Trace pts={sample((x) => Math.exp(-x), 0, 5, 160)} c={c} series="lib-c4" width={2.25} /> : null}
          {kind === 'bernoulli'
            ? [
                [0, 1 - q],
                [1, q],
              ].map(([x, y]) => (
                <g key={x}>
                  <Seg c={c} a={[x, 0]} b={[x, y]} series="lib-c4" width={3} />
                  <Dot c={c} at={[x, y]} r={5} series="lib-c4" />
                </g>
              ))
            : null}
        </g>
      )}
    </ChartPlot>
  )
}

function I21Fig() {
  const D = I21_DEFAULT
  const [kind, setKind] = useState<PopKind>(D.kind)
  const [q, setQ] = useState(D.q)
  const [n, setN] = useState(D.n)
  const [r, setR] = useState(D.r)
  const [stat, setStat] = useState<Statistic>(D.stat)
  const [seed, setSeed] = useState(D.seed)
  const pop = population(kind, q)
  const th = theory(kind, q, n, stat)
  const values = useMemo(() => simulateStat(kind, q, n, r, stat, seed), [kind, q, n, r, stat, seed])
  const sum = summarise(values)
  const [lo, hi] = labWindow(kind, q, n, stat)
  const undefinedVar = stat === 'variance' && n < 2
  const discrete = kind === 'bernoulli' && stat === 'mean'
  const hist = useMemo(() => (undefinedVar ? { bars: [], outside: 0 } : discrete ? { bars: bernoulliMeanBars(values, n), outside: 0 } : densityBars(values, lo, hi)), [values, undefinedVar, discrete, n, lo, hi])
  const normalPeak = stat === 'mean' && th.se ? 1 / (Math.sqrt(2 * Math.PI) * th.se) : 0
  const top = Math.max(normalPeak, ...hist.bars.map((b) => b.d), 0.1) * 1.12
  const ratio = sum && th.variance ? sum.variance / th.variance : null
  const bern = kind === 'bernoulli'
  const reset = () => {
    setKind(D.kind)
    setQ(D.q)
    setN(D.n)
    setR(D.r)
    setStat(D.stat)
    setSeed(D.seed)
  }
  return (
    <Fig
      id="i2-1"
      number="2.2"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Sampling-distribution laboratory: draw many samples and watch the sample mean (or variance) settle into a shape."
      note="Each replication draws n observations from the chosen population and records one statistic. The histogram shows the statistic across replications; the curve is the normal approximation. Increase n and the histogram of the mean narrows (variance σ²/n) and becomes more bell-shaped."
    >
      <ControlGrid>
        <SelectField label="Population" value={kind} onChange={(v) => setKind(v as PopKind)} options={POP_OPTIONS} />
        <StrictSliderField
          name="Bernoulli probability q"
          label="Bernoulli probability q"
          value={q}
          min={0.05}
          max={0.95}
          step={0.05}
          onChange={(v) => {
            setQ(v)
            setKind('bernoulli')
          }}
          format={(v) => fixed(v, 2)}
          hint={bern ? 'success probability' : 'changing q switches the population to Bernoulli'}
        />
        <StrictSliderField name="Sample size n" label="Sample size n" value={n} min={1} max={200} step={1} onChange={setN} format={(v) => String(v)} />
        <StrictSliderField name="Replications r" label="Number of replications r" value={r} min={100} max={5000} step={100} onChange={setR} format={(v) => String(v)} />
        <div className="grid min-w-0 content-start gap-2">
          <span className="text-sm leading-snug text-ink">Statistic</span>
          <Toggle
            label="Statistic"
            value={stat}
            onChange={(v) => setStat(v as Statistic)}
            options={[
              { value: 'mean', label: 'Sample mean' },
              { value: 'variance', label: 'Sample variance' },
            ]}
          />
        </div>
      </ControlGrid>
      <ButtonRow label="Simulation">
        <ActionButton onClick={() => setSeed((s) => s + 1)}>Draw again (new seed)</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-6">
        <PanelGrid>
          <Panel title={stat === 'mean' ? `Sample mean across ${r} replications` : `Sample variance across ${r} replications`}>
            <ChartPlot
              x={[lo, hi]}
              y={[0, top]}
              xTicks={(w) => niceTicks(lo, hi, w < 400 ? 4 : 6)}
              yTicks={niceTicks(0, top, 4)}
              yFormat={(v) => String(Number(v.toPrecision(3)))}
              xFormat={(v) => String(Number(v.toPrecision(3)))}
              xLabel={stat === 'mean' ? 'Sample mean' : 'Sample variance s²'}
              yLabel="Density"
              height={(w) => Math.round(Math.min(320, Math.max(240, w * 0.7)))}
              label={
                undefinedVar
                  ? 'The sample variance needs n of at least 2, so the histogram is empty.'
                  : `Histogram of ${r} simulated ${stat === 'mean' ? 'sample means' : 'sample variances'} of size n = ${n} from the ${POP_LABEL[kind]} population${stat === 'mean' ? `, with the normal curve of mean ${fixed(pop.mu, 3)} and variance ${fixed(th.variance ?? 0, 5)}` : ''}. A dashed line marks the true mean of the statistic, ${fixed(th.centre, 4)}.`
              }
            >
              {(c) => (
                <ClipBox c={c}>
                  <HistBars c={c} bars={hist.bars} series="lib-c1" opacity={0.7} gap={discrete ? 1 : 0.5} />
                  {stat === 'mean' && th.se ? <Trace pts={sample((x) => normPdf(x, pop.mu, th.se as number), lo, hi, 240)} c={c} series="lib-c2" width={2.25} /> : null}
                  <VRule c={c} x={th.centre} series="lib-c3" dashed width={1.75} />
                  {undefinedVar ? (
                    <HaloText x={(c.box.l + c.box.r) / 2} y={(c.box.t + c.box.b) / 2} anchor="middle" size={12} bold>
                      No histogram: n = 1
                    </HaloText>
                  ) : null}
                </ClipBox>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="The population">
            <PopulationPanel kind={kind} q={q} />
          </Panel>
        </PanelGrid>
        <Key
          items={[
            {
              series: 'lib-c1',
              text: discrete ? 'Share of replications at each k/n' : 'Histogram of the statistic',
            },
            ...(stat === 'mean' ? [{ series: 'lib-c2' as const, text: 'Normal(μ, σ²/n)' }] : []),
            {
              series: 'lib-c3',
              text: `True mean of the statistic, ${stat === 'mean' ? 'μ' : 'σ²'} (dashed)`,
            },
            { series: 'lib-c4', text: 'Population' },
          ]}
        />
      </div>
      <Lines>
        {undefinedVar ? <p>Sample variance needs n of at least 2.</p> : null}
        {hist.outside > 0 ? (
          <p>
            {hist.outside} of {r} replications fall outside the plotted window and are not drawn.
          </p>
        ) : null}
        {discrete ? <p>With the Bernoulli population the sample mean can only take the values k/n, so the bars sit at those values.</p> : null}
      </Lines>
      <StatGrid cols={3} className="mt-4">
        <Stat label="Average of the statistic" value={sum ? fixed(sum.avg, 4) : '—'} sub={`theory ${stat === 'mean' ? 'μ' : 'σ²'} = ${fixed(th.centre, 4)}`} />
        <Stat label="Variance of the statistic" value={sum ? fixed(sum.variance, 5) : '—'} sub="over replications" />
        <Stat label={stat === 'mean' ? 'Theoretical variance σ²/n' : 'Theoretical variance'} value={th.variance === null ? (undefinedVar ? '—' : 'not shown for this population') : fixed(th.variance, 5)} sub={stat === 'variance' && th.variance !== null ? '2σ⁴/(n − 1), normal population' : undefined} />
        <Stat label="Standard error σ/√n" value={th.se === null ? '—' : fixed(th.se, 5)} sub={stat === 'mean' ? undefined : 'defined for the mean'} />
        <Stat label="Simulated / theoretical variance" value={ratio === null ? '—' : fixed(ratio, 3)} emphasis />
        <Stat label="Population" value={`μ = ${fixed(pop.mu, 4)}, σ² = ${fixed(pop.variance, 4)}`} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

function F22Fig() {
  const studies = f22Intervals()
  const covering = f22Covering()
  const yOf = (study: number) => 41 - study
  return (
    <Fig
      id="f2-2"
      number="2.3"
      evidence="SYNTHESIS"
      title="Forty simulated studies, forty 95 percent confidence intervals, and the true mean."
      note="Every segment is one study's 95 percent interval and its dot is that study's sample mean; the line is the true mean, which never moves. The intervals change from study to study, and about 1 in 20 misses the line."
    >
      <p className="mb-2 text-sm font-medium text-ink" aria-live="polite">
        {covering} of {studies.length} intervals contain the true mean
      </p>
      <ChartPlot
        x={[6, 14]}
        y={[0, 42]}
        xTicks={ticks(6, 14, 2)}
        yTicks={[40, 31, 21, 11, 1]}
        yFormat={(v) => String(41 - v)}
        xLabel="Value of the mean"
        yLabel="Study (1 at the top)"
        height={(w) => Math.round(Math.min(560, Math.max(420, w * 0.95)))}
        label={`Forty simulated studies, each drawing 25 observations from a normal population with mean ${F22_MU} and standard deviation 4. Each horizontal segment is that study's 95 percent confidence interval around its sample mean. ${covering} of 40 intervals contain the true mean ${F22_MU}; ${studies
          .filter((s) => !s.covers)
          .map((s) => `study ${s.study}`)
          .join(', ')} miss it.`}
      >
        {(c) => (
          <g>
            <VRule c={c} x={F22_MU} series="lib-c3" dashed={false} width={2} />
            <HaloText x={c.sx(F22_MU)} y={c.box.t + 11} anchor="middle" size={11} series="lib-c3">
              true mean
            </HaloText>
            <ClipBox c={c}>
              {studies.map((s) => (
                <g key={s.study}>
                  <Seg c={c} a={[s.lo, yOf(s.study)]} b={[s.hi, yOf(s.study)]} series={s.covers ? 'lib-c1' : 'lib-c2'} width={s.covers ? 1.75 : 3.25} />
                  <Dot c={c} at={[s.mean, yOf(s.study)]} r={s.covers ? 2.75 : 3.5} series={s.covers ? 'lib-c1' : 'lib-c2'} />
                </g>
              ))}
            </ClipBox>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Contains true mean' },
          { series: 'lib-c2', text: 'Misses true mean' },
          { series: 'lib-c3', text: 'True mean 10' },
        ]}
      />
      <Reading
        items={[
          `Expected number covering: 0.95 × 40 = 38; this run has ${covering}. Studies that miss: ${studies
            .filter((s) => !s.covers)
            .map((s) => s.study)
            .join(', ')}.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f2-3 ───────────────────────── */

function F23Fig() {
  const PI = 0.4
  const pA = 0.5
  const pB = optimalShare(40, 60)
  const vA = varFixedN(pA, 1000, PI)
  const vB = varBudget(pB, 40, 60, 60000, PI)
  return (
    <Fig
      id="f2-3"
      number="2.4"
      title="The variance of the treatment-control contrast as a function of the treated share, for a fixed sample size and for a fixed budget."
      note="The curves show how the variance of the treated-minus-control employment rate changes with the share treated, assuming no effect and a control employment rate of 0.4. With a fixed sample the minimum is at one half; when treated subjects cost more, fewer should be treated."
    >
      <ChartPlot
        x={[0.05, 0.95]}
        y={[0, 0.004]}
        xTicks={[0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]}
        yTicks={[0, 0.001, 0.002, 0.003, 0.004]}
        xFormat={(v) => fixed(v, 1)}
        yFormat={(v) => fixed(v, 3)}
        xLabel="Treated share p"
        yLabel="Variance of the contrast"
        height={(w) => Math.round(Math.min(400, Math.max(290, w * 0.65)))}
        label={`Variance of the treated-minus-control contrast against the treated share p from 0.05 to 0.95. Fixed sample size N = 1000: minimum at p = 0.500 with variance ${fixed(vA, 5)}. Fixed budget R = 60000 with a = 40 and b = 60: minimum at p = ${fixed(pB, 3)} with variance ${fixed(vB, 5)}.`}
      >
        {(c) => (
          <g>
            <VRule c={c} x={pA} series="lib-c1" dashed width={1.25} />
            <VRule c={c} x={pB} series="lib-c2" dashed width={1.25} />
            <ClipBox c={c}>
              <Trace pts={sample((p) => varFixedN(p, 1000, PI), 0.05, 0.95, 200)} c={c} series="lib-c1" width={2.5} />
              <Trace pts={sample((p) => varBudget(p, 40, 60, 60000, PI), 0.05, 0.95, 200)} c={c} series="lib-c2" width={2.5} />
            </ClipBox>
            <Dot c={c} at={[pA, vA]} r={5.5} series="lib-c1" />
            <Dot c={c} at={[pB, vB]} r={5.5} series="lib-c2" />
            <Lbl c={c} at={[pA, 0.0004]} anchor="middle" size={11} series="lib-c1" bold>
              p = 0.500, V = {fixed(vA, 5)}
            </Lbl>
            <Lbl c={c} at={[(pA + pB) / 2, 0.0029]} anchor="middle" size={11} series="lib-c2" bold>
              p = {fixed(pB, 3)}, V = {fixed(vB, 5)}
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Fixed sample size N = 1000' },
          { series: 'lib-c2', text: 'Fixed budget R = 60000 (a = 40, b = 60)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i2-2 ───────────────────────── */

function I22Fig() {
  const D = I22_DEFAULT
  const [a, setA] = useState(D.a)
  const [b, setB] = useState(D.b)
  const [R, setR] = useState(D.R)
  const [pi, setPi] = useState(D.pi)
  const [p, setP] = useState(D.p)
  const d = useMemo(() => design(a, b, R, pi, p), [a, b, R, pi, p])
  const top = Math.max(4 * d.vStar, 1.12 * d.V)
  const tooSmall = d.N < 2
  const pStarClamped = Math.min(0.95, Math.max(0.05, d.pStar))
  return (
    <Fig
      id="i2-2"
      number="2.5"
      kind="Interactive"
      title="Budgeted experiment designer: choose the treated share and see the variance."
      note="The curve shows the variance of the treatment-control contrast at the chosen budget as the treated share changes. The dashed line marks the share that minimizes it; when treatment is costly it lies below one half."
    >
      <ControlGrid>
        <StrictSliderField name="a" label="a: cost per surveyed subject" value={a} min={1} max={200} step={1} onChange={setA} format={(v) => String(v)} unit="dollars" />
        <StrictSliderField name="b" label="b: extra cost per treated subject" value={b} min={0} max={400} step={1} onChange={setB} format={(v) => String(v)} unit="dollars" />
        <StrictSliderField name="R" label="R: budget" value={R} min={10000} max={200000} step={1000} onChange={setR} format={(v) => v.toLocaleString('en-US')} unit="dollars" />
        <StrictSliderField name="π" label="π: employment rate under no effect" value={pi} min={0.05} max={0.95} step={0.01} onChange={setPi} format={(v) => fixed(v, 2)} />
        <StrictSliderField name="Share p" label="p: treated share" value={p} min={0.05} max={0.95} step={0.01} onChange={setP} format={(v) => fixed(v, 2)} message="Share must be between 0.05 and 0.95" />
      </ControlGrid>
      <ButtonRow label="Design actions">
        <ActionButton onClick={() => setP(pStarClamped)}>Jump to optimal p</ActionButton>
        <ResetButton
          onClick={() => {
            setA(D.a)
            setB(D.b)
            setR(D.R)
            setPi(D.pi)
            setP(D.p)
          }}
        />
      </ButtonRow>
      <div className="mt-6">
        <ChartPlot
          x={[0.02, 0.98]}
          y={[0, top]}
          xTicks={[0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]}
          yTicks={niceTicks(0, top, 4)}
          xFormat={(v) => fixed(v, 1)}
          yFormat={small}
          xLabel="Treated share p"
          yLabel="Variance V(p)"
          height={(w) => Math.round(Math.min(360, Math.max(270, w * 0.6)))}
          label={`Variance of the treatment-control contrast against the treated share p at budget ${R}. Chosen share p = ${fixed(p, 2)} gives variance ${fixed(d.V, 5)}. The variance-minimising share is p* = ${fixed(d.pStar, 4)}.`}
        >
          {(c) => (
            <g>
              <ClipBox c={c}>
                <Trace pts={sample((x) => varBudget(x, a, b, R, pi), 0.02, 0.98, 240)} c={c} series="lib-c1" width={2.5} />
              </ClipBox>
              <VRule c={c} x={d.pStar} series="lib-c3" dashed width={1.5} />
              <HaloText x={c.sx(d.pStar) + (d.pStar < 0.7 ? 5 : -5)} y={c.box.t + 12} anchor={d.pStar < 0.7 ? 'start' : 'end'} size={11} series="lib-c3">
                p* = {fixed(d.pStar, 3)}
              </HaloText>
              <Dot c={c} at={[p, Math.min(d.V, top)]} r={6} series="lib-c2" />
            </g>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c1', text: 'V(p) at the chosen budget' },
            { series: 'lib-c2', text: 'Chosen share p' },
            { series: 'lib-c3', text: 'Optimal share p* (dashed)' },
          ]}
        />
        <div className="mt-3" role="img" aria-label={`Split of the sample: ${fixed(d.n1, 1)} treated and ${fixed(d.n0, 1)} control subjects.`}>
          <div className="flex h-7 w-full overflow-hidden rounded-sm border border-line-strong text-xs">
            <div
              className="flex min-w-0 items-center justify-center overflow-hidden whitespace-nowrap"
              style={{
                width: `${100 * p}%`,
                background: seriesColour('lib-c2'),
              }}
            >
              <span className="px-1" style={{ color: 'var(--color-paper)' }}>
                {p >= 0.2 ? `treated ${fixed(d.n1, 1)}` : ''}
              </span>
            </div>
            <div className="flex min-w-0 flex-1 items-center justify-center overflow-hidden whitespace-nowrap" style={{ background: seriesColour('lib-c1') }}>
              <span className="px-1" style={{ color: 'var(--color-paper)' }}>
                {1 - p >= 0.2 ? `control ${fixed(d.n0, 1)}` : ''}
              </span>
            </div>
          </div>
          <p className="mt-1 text-sm text-ink-muted">
            Sample split: treated {fixed(d.n1, 1)} (c2), control {fixed(d.n0, 1)} (c1).
          </p>
        </div>
      </div>
      <Lines>
        {b === 0 ? <p>Treatment costs nothing extra, so balance is best.</p> : null}
        {tooSmall ? <p>Cannot fund a sample: increase the budget.</p> : null}
        {d.pStar < 0.05 || d.pStar > 0.95 ? <p>The optimal share p* lies outside the range of the p slider; the jump button goes to the nearest allowed share, {fixed(pStarClamped, 2)}.</p> : null}
      </Lines>
      <StatGrid cols={3} className="mt-4">
        <Stat label="Sample size N = R/(a + bp)" value={fixed(d.N, 1)} />
        <Stat label="Treated n₁ and control n₀" value={`${fixed(d.n1, 1)} and ${fixed(d.n0, 1)}`} />
        <Stat label="Variance V" value={fixed(d.V, 5)} />
        <Stat label="Standard error" value={fixed(d.se, 4)} />
        <Stat label="Optimal share p*" value={fixed(d.pStar, 4)} emphasis />
        <Stat label="Reduction in se, p* instead of 0.5" value={`${fixed(d.reduction, 1)} %`} />
      </StatGrid>
    </Fig>
  )
}
