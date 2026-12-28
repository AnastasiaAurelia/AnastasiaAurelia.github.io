import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { InlineMath } from '@/components/portable-text/math'
import { Area, BarLayer, BoxClip, Curve, Fig, LogRealSliderField, Panel, PanelGrid, Pt, STROKE, SW, Seg, Status, Tag, VLine, fx, sample, useSvgId } from './shared'
import {
  F131,
  F131_MLE,
  F131_PRIOR_MEAN,
  F133_BARS,
  F133_PAIRS,
  F134,
  I131_CLIP,
  I131_DEFAULT,
  I132_DEFAULT,
  I132_SIGMA2,
  I132_TAU,
  I132_WINDOW,
  beta22Eta,
  beta22P,
  betaCurve,
  betaMean,
  betaPdf,
  betaSd,
  betaUpdate,
  i131YMax,
  i132YMax,
  jeffreysEta,
  jeffreysP,
  normalPdf,
  ridgeBestLambda,
  ridgeBias2,
  ridgeCrossLambda,
  ridgePosterior,
  ridgeRisk,
  ridgeVar,
  uniformEta,
  uniformP,
  type V2,
} from './math-ch13'

const boxSw = (i: number) => <span className={`block h-3 w-5 rounded-[2px] ${SW[i]}`} />
const M = (latex: string): ReactNode => <InlineMath latex={latex} />
const t4 = (v: number) => (Number.isFinite(v) ? v.toFixed(4) : '—')
const trim = (v: number) => String(Number(v.toFixed(2)))

/* ───────────────────────── f13-1 ───────────────────────── */

function F131Fig() {
  const clip = useSvgId()
  const [pa, pb] = [F131.a, F131.b]
  const prior = useMemo(() => betaCurve(pa, pb), [pa, pb])
  const like = useMemo(() => betaCurve(F131.like[0], F131.like[1]), [])
  const post = useMemo(() => betaCurve(F131.post[0], F131.post[1]), [])
  const pm = betaMean(...F131.post)
  return (
    <Fig
      id="f13-1"
      number="13.1"
      title="The posterior lies between the prior and the likelihood, and is narrower than both."
      note="The horizontal axis is the unknown probability p; the vertical axis is probability density. The likelihood has been rescaled to have area 1 so that the three curves are comparable. The posterior is proportional to the product of the prior and the likelihood."
    >
      <ChartPlot
        x={[0, 1]}
        y={[0, 3.5]}
        xTicks={[0, 0.25, 0.5, 0.75, 1]}
        yTicks={[0, 1, 2, 3]}
        xFormat={trim}
        xLabel="p (probability of success)"
        yLabel="density"
        label={`Three densities of p on [0, 1] for 7 successes in 10 Bernoulli trials: the Beta(2,2) prior (dashed, peak 1.5 at p = 0.5), the likelihood rescaled to area 1, which is the Beta(8,4) density (thin, peak 2.9351 at p = 0.7), and the Beta(9,5) posterior (thick, peak 3.0998 at p = 0.6667). Vertical marks at the prior mean 0.5, the maximum likelihood estimate 0.7 and the posterior mean 0.643, which lies between them; posterior standard deviation 0.1237.`}
      >
        {(c) => (
          <g>
            <BoxClip c={c} id={clip} />
            <g clipPath={`url(#${clip})`}>
              <VLine c={c} x={F131_PRIOR_MEAN} series="lib-c1" width={1} />
              <VLine c={c} x={F131_MLE} series="lib-c2" width={1} />
              <VLine c={c} x={pm} series="lib-c3" dash="2 3" width={1.75} />
              <Curve c={c} pts={prior} series="lib-c1" dash="7 4" width={2} />
              <Curve c={c} pts={like} series="lib-c2" width={1.5} />
              <Curve c={c} pts={post} series="lib-c3" width={3.25} />
            </g>
            <Tag c={c} x={F131_PRIOR_MEAN - 0.01} y={0.9} anchor="end" series="lib-c1" size={11}>
              prior mean 0.5
            </Tag>
            <Tag c={c} x={F131_MLE + 0.01} y={0.9} anchor="start" series="lib-c2" size={11}>
              MLE 0.7
            </Tag>
            <Tag c={c} x={pm} y={0.25} anchor="middle" series="lib-c3" size={11}>
              posterior mean 0.643
            </Tag>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0], '6 4'), label: 'prior Beta(2,2)' },
          { swatch: lineSwatch(STROKE[1]), label: 'likelihood (rescaled to area 1)' },
          { swatch: lineSwatch(STROKE[2]), label: 'posterior Beta(9,5)' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        <li>
          posterior mean 9/14 = {betaMean(...F131.post).toFixed(4)}; sd = {betaSd(...F131.post).toFixed(4)}; peak {betaPdf(8 / 12, 9, 5).toFixed(4)} at p = 0.6667
        </li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f13-2 ───────────────────────── */

function F132Fig() {
  const clipL = useSvgId()
  const clipR = useSvgId()
  const left = useMemo(
    () => ({
      u: sample(uniformP, 0.01, 0.99, 200),
      b: sample(beta22P, 0.01, 0.99, 200),
      j: sample(jeffreysP, 0.01, 0.99, 200),
    }),
    [],
  )
  const right = useMemo(() => ({ u: sample(uniformEta, -6, 6, 240), b: sample(beta22Eta, -6, 6, 240), j: sample(jeffreysEta, -6, 6, 240) }), [])
  return (
    <Fig
      id="f13-2"
      number="13.2"
      title="The Jeffreys prior changes consistently when the parameter is relabelled; the uniform prior does not."
      note="The same three priors are shown for the probability p (left) and for the log-odds η (right). The Jeffreys curve on the right is what one obtains by applying the Fisher-information rule directly to η, so nothing depends on which of the two parameters is used. The uniform curve, flat on the left, is not flat on the right."
    >
      <PanelGrid cols={2}>
        <Panel title="Densities of p">
          <ChartPlot
            x={[0.01, 0.99]}
            y={[0, 3.5]}
            xTicks={[0.01, 0.25, 0.5, 0.75, 0.99]}
            yTicks={[0, 1, 2, 3]}
            xFormat={trim}
            xLabel="p"
            yLabel="density"
            height={(w) => Math.min(340, Math.max(240, w * 0.8))}
            label="Densities of the probability p on [0.01, 0.99], clipped at height 3.5: the uniform density 1, the Beta(2,2) density 6p(1−p) with value 1.5 at p = 0.5, and the Jeffreys density 1/(π√(p(1−p))) with value 0.6366 at p = 0.5 and 3.1991 at p = 0.01 and p = 0.99."
          >
            {(c) => (
              <g>
                <BoxClip c={c} id={clipL} />
                <g clipPath={`url(#${clipL})`}>
                  <Curve c={c} pts={left.u} series="lib-c1" />
                  <Curve c={c} pts={left.b} series="lib-c2" />
                  <Curve c={c} pts={left.j} series="lib-c3" width={3} />
                </g>
                <Pt c={c} x={0.5} y={1} series="lib-c1" />
                <Pt c={c} x={0.5} y={1.5} series="lib-c2" />
                <Pt c={c} x={0.5} y={jeffreysP(0.5)} series="lib-c3" />
                <Tag c={c} x={0.5} y={1.78} anchor="middle" series="lib-c2" size={11}>
                  1.5
                </Tag>
                <Tag c={c} x={0.5} y={1.17} anchor="middle" series="lib-c1" size={11}>
                  1
                </Tag>
                <Tag c={c} x={0.5} y={0.4} anchor="middle" series="lib-c3" size={11}>
                  0.637
                </Tag>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Densities of the log-odds η">
          <ChartPlot
            x={[-6, 6]}
            y={[0, 0.45]}
            xTicks={[-6, -3, 0, 3, 6]}
            yTicks={[0, 0.1, 0.2, 0.3, 0.4]}
            xFormat={(v) => String(v).replace('-', '−')}
            yFormat={(v) => String(Number(v.toFixed(2)))}
            xLabel="η = ln(p/(1−p))"
            yLabel="density"
            height={(w) => Math.min(340, Math.max(240, w * 0.8))}
            label="Densities of the log-odds η on [−6, 6] obtained by the change of variables dp/dη = p(1−p): the uniform prior becomes p(1−p) with value 0.25 at η = 0, the Beta(2,2) prior becomes 6(p(1−p))² with value 0.375 at η = 0, and the Jeffreys prior becomes √(p(1−p))/π with value 0.1592 at η = 0 and 0.1031 at η = ±2, which is exactly the Jeffreys prior of the η model."
          >
            {(c) => (
              <g>
                <BoxClip c={c} id={clipR} />
                <g clipPath={`url(#${clipR})`}>
                  <Curve c={c} pts={right.u} series="lib-c1" />
                  <Curve c={c} pts={right.b} series="lib-c2" />
                  <Curve c={c} pts={right.j} series="lib-c3" width={3} />
                </g>
                <Pt c={c} x={0} y={0.25} series="lib-c1" />
                <Pt c={c} x={0} y={0.375} series="lib-c2" />
                <Pt c={c} x={0} y={jeffreysEta(0)} series="lib-c3" />
                <Tag c={c} x={0.35} y={0.375} anchor="start" series="lib-c2" size={11}>
                  0.375
                </Tag>
                <Tag c={c} x={0.35} y={0.25} anchor="start" series="lib-c1" size={11}>
                  0.25
                </Tag>
                <Tag c={c} x={0.35} y={jeffreysEta(0) - 0.03} anchor="start" series="lib-c3" size={11}>
                  0.159
                </Tag>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'uniform prior (Beta(1,1) on p)' },
          { swatch: lineSwatch(STROKE[1]), label: 'Beta(2,2) prior' },
          { swatch: lineSwatch(STROKE[2]), label: 'Jeffreys prior' },
        ]}
      />
      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
        Right panel, green curve: Jeffreys on η is {M('\\sqrt{I(\\eta)}/\\pi')} with {M('I(\\eta) = p(1-p)')}. Left panel: the Jeffreys density is unbounded at p = 0 and p = 1, so it is clipped at height 3.5 (value 3.1991 at p = 0.01).
      </p>
    </Fig>
  )
}

/* ───────────────────────── i13-1 ───────────────────────── */

function I131Fig() {
  const clip = useSvgId()
  const [a, setA] = useState<number>(I131_DEFAULT.a)
  const [b, setB] = useState<number>(I131_DEFAULT.b)
  const [n, setN] = useState<number>(I131_DEFAULT.n)
  const [S, setS] = useState<number>(I131_DEFAULT.S)
  const Sv = Math.min(S, n)
  const u = useMemo(() => betaUpdate(a, b, n, Sv), [a, b, n, Sv])
  const prior = useMemo(() => betaCurve(a, b), [a, b])
  const like = useMemo(() => betaCurve(Sv + 1, n - Sv + 1), [n, Sv])
  const post = useMemo(() => betaCurve(u.alpha, u.beta), [u.alpha, u.beta])
  const yMax = i131YMax([[a, b], [Sv + 1, n - Sv + 1], [u.alpha, u.beta]])
  const shade: V2 | null = u.hpd.kind === 'interval' ? [u.hpd.lo, u.hpd.hi] : u.equalTailed
  const shadePts = useMemo(() => {
    const inside = post.filter(([x]) => x >= shade[0] && x <= shade[1])
    const edge = (x: number): [number, number] => [x, Math.min(1e6, betaPdf(x, u.alpha, u.beta))]
    return [[shade[0], 0], edge(shade[0]), ...inside, edge(shade[1]), [shade[1], 0]] as [number, number][]
  }, [post, shade, u.alpha, u.beta])
  const yTicks = niceTicks(0, yMax, 5).filter((t) => t <= yMax)
  const reset = () => {
    setA(I131_DEFAULT.a)
    setB(I131_DEFAULT.b)
    setN(I131_DEFAULT.n)
    setS(I131_DEFAULT.S)
  }
  const canX100 = n > 0 && n * 100 <= 1000
  const modeText = u.mode.kind === 'interior' ? t4(u.mode.value) : u.mode.kind === 'flat' ? 'none: flat density' : u.mode.text
  const hpdText = u.hpd.kind === 'interval' ? `(${t4(u.hpd.lo)}, ${t4(u.hpd.hi)})` : u.hpd.kind === 'flat' ? 'not unique: flat density' : 'two pieces: not shown'
  return (
    <Fig
      id="i13-1"
      number="13.3"
      kind="Interactive"
      title="Update a Beta prior with Bernoulli data and watch the prior wash out."
      note="The three curves are the prior, the likelihood rescaled to area 1, and the posterior. The prior parameters a, b and the data n, S change; the model is always Bernoulli. With more data the posterior moves to the sample proportion and narrows."
    >
      <ControlGrid max={2}>
        <SliderField label="Prior a" value={a} min={0.5} max={20} step={0.5} onChange={setA} format={(v) => v.toFixed(1)} />
        <SliderField label="Prior b" value={b} min={0.5} max={20} step={0.5} onChange={setB} format={(v) => v.toFixed(1)} />
        <SliderField
          label="Number of trials n"
          value={n}
          min={0}
          max={1000}
          step={1}
          onChange={(v) => {
            setN(v)
            setS((s) => Math.min(s, v))
          }}
          format={(v) => String(Math.round(v))}
        />
        {n > 0 ? (
          <SliderField label="Successes S" value={Sv} min={0} max={n} step={1} onChange={setS} format={(v) => String(Math.round(v))} />
        ) : (
          <p className="text-sm leading-snug text-ink-muted">No data (n = 0): S = 0 and the posterior equals the prior.</p>
        )}
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <ButtonRow>
          <ActionButton
            onClick={() => {
              setA(0.5)
              setB(0.5)
            }}
            pressed={a === 0.5 && b === 0.5}
          >
            Jeffreys prior
          </ActionButton>
          <ActionButton
            onClick={() => {
              setA(1)
              setB(1)
            }}
            pressed={a === 1 && b === 1}
          >
            Uniform prior
          </ActionButton>
          <ActionButton
            onClick={() => {
              setN(n * 100)
              setS(Sv * 100)
            }}
            disabled={!canX100}
          >
            ×100 data
          </ActionButton>
        </ButtonRow>
        <ResetButton onClick={reset} />
      </div>
      {n > 0 && n * 100 > 1000 ? <p className="mt-2 text-xs leading-snug text-ink-faint">×100 data is disabled: n would exceed 1000.</p> : null}
      <div className="mt-4">
        <ChartPlot
          x={[0, 1]}
          y={[0, yMax]}
          xTicks={[0, 0.25, 0.5, 0.75, 1]}
          yTicks={yTicks}
          xFormat={trim}
          xLabel="p (probability of success)"
          yLabel="density"
          label={`Prior Beta(${a}, ${b}), the likelihood rescaled to area 1, which is Beta(${Sv + 1}, ${n - Sv + 1}), and the posterior Beta(${u.alpha}, ${u.beta}) with posterior mean ${t4(u.mean)}${u.mle === null ? '; no data so no maximum likelihood estimate' : ` and maximum likelihood estimate ${t4(u.mle)}`}. The shaded part under the posterior is the ${u.hpd.kind === 'interval' ? '95 percent HPD interval' : '95 percent equal-tailed interval'} ${u.hpd.kind === 'interval' ? `(${t4(u.hpd.lo)}, ${t4(u.hpd.hi)})` : `(${t4(u.equalTailed[0])}, ${t4(u.equalTailed[1])})`}.${u.unbounded ? ' A density is unbounded at an end of the interval and the curves are clipped at height 8.' : ''}`}
        >
          {(c) => (
            <g>
              <BoxClip c={c} id={clip} />
              <g clipPath={`url(#${clip})`}>
                <Area c={c} pts={shadePts} series="lib-c3" opacity={0.25} />
                {u.mle !== null ? <VLine c={c} x={u.mle} series="lib-c2" dash="5 4" width={1.5} /> : null}
                <VLine c={c} x={u.mean} series="lib-c3" dash="2 3" width={1.75} />
                <Curve c={c} pts={prior} series="lib-c1" dash="7 4" width={2} />
                <Curve c={c} pts={like} series="lib-c2" width={1.5} />
                <Curve c={c} pts={post} series="lib-c3" width={3} />
              </g>
              {u.unbounded ? (
                <HaloText x={c.box.r - 6} y={c.box.t + 14} anchor="end" size={11}>
                  {`clipped at ${I131_CLIP}`}
                </HaloText>
              ) : null}
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0], '6 4'), label: M(`\\text{prior Beta}(${a}, ${b})`) },
          { swatch: lineSwatch(STROKE[1]), label: M(`\\text{likelihood, rescaled to area 1: Beta}(${Sv + 1}, ${n - Sv + 1})`) },
          { swatch: lineSwatch(STROKE[2]), label: M(`\\text{posterior Beta}(${u.alpha}, ${u.beta})`) },
          { swatch: boxSw(2), label: u.hpd.kind === 'interval' ? '95% HPD interval' : '95% equal-tailed interval' },
          { swatch: lineSwatch(STROKE[1], '5 4'), label: 'MLE S/n' },
          { swatch: lineSwatch(STROKE[2], '2 3'), label: 'posterior mean' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Posterior Beta(a+S, b+n−S)" value={`Beta(${u.alpha.toFixed(1)}, ${u.beta.toFixed(1)})`} emphasis />
        <Stat label="Posterior mean (a+S)/(a+b+n)" value={t4(u.mean)} />
        <Stat label="Posterior mode" value={modeText} />
        <Stat label="MLE S/n" value={u.mle === null ? 'n/a: no data' : t4(u.mle)} />
        <Stat label="Prior weight (a+b)/(a+b+n)" value={t4(u.priorWeight)} />
        <Stat label="Posterior standard deviation" value={t4(u.sd)} />
        <Stat label="Equal-tailed 95% interval" value={`(${t4(u.equalTailed[0])}, ${t4(u.equalTailed[1])})`} />
        <Stat label="HPD 95% interval" value={hpdText} />
      </StatGrid>
      {u.unbounded ? (
        <Status>
          Density unbounded at {u.alpha < 1 && u.beta < 1 ? '0 and 1' : u.alpha < 1 ? '0' : '1'}: the curves are drawn clipped at y = {I131_CLIP}.
        </Status>
      ) : null}
      {u.hpd.kind === 'two-pieces' ? <Status>HPD region is two pieces: not shown. The equal-tailed interval is shaded instead.</Status> : null}
      {u.hpd.kind === 'flat' ? <Status>The posterior is flat (uniform): every 95% interval of equal length is highest-density, so the equal-tailed interval is shaded.</Status> : null}
      {n === 0 ? <Status>n/a: no data. The likelihood is flat and the posterior equals the prior.</Status> : null}
    </Fig>
  )
}

/* ───────────────────────── f13-3 ───────────────────────── */

const F133_TICKS: Record<number, string> = { 1: 'all samples', 2: 'X₁ ≠ X₂', 3: 'X₁ = X₂' }

function F133Fig() {
  const bars = [
    { x: 1, h: F133_BARS.overall, series: 'lib-c1' as const, label: '0.75' },
    { x: 2, h: F133_BARS.different, series: 'lib-c2' as const, label: '1' },
    { x: 3, h: F133_BARS.equal, series: 'lib-c3' as const, label: '0.5' },
  ]
  return (
    <Fig
      id="f13-3"
      number="13.4"
      title="A 75% confidence region that is right every time or half the time, depending on what you saw."
      note="Each bar is a probability that the region contains θ: over all samples, over samples with unequal observations, and over samples with equal observations. The guarantee 0.75 is an average over those two kinds of sample; the posterior probability, which is conditional on the observed data, is 1 for unequal observations whatever the prior."
    >
      <ChartPlot
        x={[0.4, 3.6]}
        y={[0, 1.1]}
        xTicks={[1, 2, 3]}
        yTicks={[0, 0.25, 0.5, 0.75, 1]}
        xFormat={(v) => F133_TICKS[v] ?? ''}
        yFormat={(v) => String(Number(v.toFixed(2)))}
        yLabel="coverage probability"
        height={(w) => Math.min(320, Math.max(240, w * 0.6))}
        label="Three bars: coverage of the plus-or-minus-one region is 0.75 over all samples, 1 given that the two observations differ (an event of probability 0.5), and 0.5 given that they are equal (probability 0.5). Check: 0.5 times 1 plus 0.5 times 0.5 equals 0.75. A dashed line marks 0.75."
      >
        {(c) => (
          <g>
            <Seg c={c} a={[0.4, 0.75]} b={[3.6, 0.75]} series="lib-c4" dash="6 4" width={1.75} />
            {bars.map((b) => (
              <g key={b.x}>
                <BarLayer c={c} bars={[{ x: b.x, h: b.h }]} width={0.6} series={b.series} />
                <Tag c={c} x={b.x} y={b.h + 0.05} anchor="middle" size={13}>
                  {b.label}
                </Tag>
              </g>
            ))}
            <Tag c={c} x={3.55} y={0.8} anchor="end" series="lib-c4" size={11}>
              0.75
            </Tag>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: boxSw(0), label: 'overall coverage' },
          { swatch: boxSw(1), label: 'given X₁ ≠ X₂ (probability 0.5)' },
          { swatch: boxSw(2), label: 'given X₁ = X₂ (probability 0.5)' },
          { swatch: lineSwatch(STROKE[3], '6 4'), label: 'nominal 0.75' },
        ]}
      />
      <div className="mt-4 grid grid-cols-2 gap-2" role="list" aria-label="The four equally likely sign pairs and whether the region contains θ">
        {F133_PAIRS.map((p) => (
          <div key={p.pair} role="listitem" className="rounded-sm border border-line px-3 py-2 text-sm leading-snug text-ink">
            <p className="font-mono">{p.pair}</p>
            <p className="text-ink-muted">probability 1/4</p>
            <p className="font-semibold" style={{ color: p.covers ? 'var(--lib-c3)' : 'var(--lib-c2)' }}>
              {p.covers ? '✓ contains θ' : '✗ misses θ'}
            </p>
          </div>
        ))}
      </div>
      <p className="mt-3 font-mono text-xs text-ink-muted">0.5 × 1 + 0.5 × 0.5 = {(0.5 * 1 + 0.5 * 0.5).toFixed(2)}</p>
    </Fig>
  )
}

/* ───────────────────────── f13-4 ───────────────────────── */

function F134Fig() {
  const clipA = useSvgId()
  const clipB = useSvgId()
  const lamBest = ridgeBestLambda()
  const lamCross = ridgeCrossLambda()
  const ls = F134.sigma2 / F134.a
  const total = useMemo(() => sample((l) => ridgeRisk(l), 0, 3, 300), [])
  const bias = useMemo(() => sample((l) => ridgeBias2(l), 0, 3, 300), [])
  const variance = useMemo(() => sample((l) => ridgeVar(l), 0, 3, 300), [])
  const fmtRisk = (v: number) => v.toFixed(3)
  return (
    <Fig
      id="f13-4"
      number="13.5"
      title="Ridge can beat least squares, but only for small enough penalties, and the best penalty depends on the unknown coefficient."
      note="The curves show, as functions of the penalty λ, the quadratic risk of the ridge estimator and its two components. The prior variance corresponding to λ is τ² = σ²/λ. Increasing λ trades variance for bias."
    >
      <PanelGrid cols={2}>
        <Panel title="Total risk (zoomed to 0.030 – 0.050)">
          <ChartPlot
            x={[0, 3]}
            y={[0.03, 0.05]}
            xTicks={[0, 0.5, 1, 1.5, 2, 2.5, 3]}
            yTicks={[0.03, 0.035, 0.04, 0.045, 0.05]}
            xFormat={trim}
            yFormat={fmtRisk}
            xLabel="penalty λ"
            yLabel="risk r(λ)"
            height={(w) => Math.min(360, Math.max(260, w * 0.85))}
            label={`Ridge risk r(λ) against the penalty λ for a = 30, σ² = 1, true β = 1.5, on the vertical range 0.030 to 0.050. It starts at the least squares level 1/30 = 0.033333, dips to its minimum 0.032847 at λ = ${lamBest.toFixed(4)}, returns to 1/30 at λ = ${lamCross.toFixed(4)}, and reaches 0.046143 at λ = 3. A dashed line marks the least squares risk.`}
          >
            {(c) => (
              <g>
                <BoxClip c={c} id={clipA} />
                <g clipPath={`url(#${clipA})`}>
                  <VLine c={c} x={lamBest} series="lib-c3" dash="2 3" width={1.5} />
                  <VLine c={c} x={lamCross} series="lib-c2" dash="2 3" width={1.5} />
                  <Seg c={c} a={[0, ls]} b={[3, ls]} series="lib-c4" dash="7 4" width={1.75} />
                  <Curve c={c} pts={total} series="lib-c1" width={2.75} />
                </g>
                <Pt c={c} x={lamBest} y={ridgeRisk(lamBest)} series="lib-c3" r={4.5} />
                <Pt c={c} x={lamCross} y={ls} series="lib-c2" r={4.5} open />
                <Tag c={c} x={2.95} y={ls + 0.0009} anchor="end" series="lib-c4" size={11}>
                  least squares 1/30
                </Tag>
                <Tag c={c} x={lamBest - 0.04} y={0.0425} anchor="end" series="lib-c3" size={11}>
                  min at λ = 0.4444
                </Tag>
                <Tag c={c} x={lamCross + 0.04} y={0.0405} anchor="start" series="lib-c2" size={11}>
                  crossing λ = 0.9023
                </Tag>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Decomposition: squared bias and variance">
          <ChartPlot
            x={[0, 3]}
            y={[0, 0.036]}
            xTicks={[0, 0.5, 1, 1.5, 2, 2.5, 3]}
            yTicks={[0, 0.01, 0.02, 0.03]}
            xFormat={trim}
            yFormat={(v) => v.toFixed(2)}
            xLabel="penalty λ"
            yLabel="risk components"
            height={(w) => Math.min(360, Math.max(260, w * 0.85))}
            label="Squared bias λ²β²/(a+λ)² (dotted, 0 at λ = 0 and 0.0023413 at λ = 1) and variance σ²a/(a+λ)² (dotted, 0.033333 at λ = 0 and 0.031217 at λ = 1) as functions of the penalty, with their sum, the risk, as a solid curve (0.033559 at λ = 1). The variance falls and the squared bias rises as λ grows."
          >
            {(c) => (
              <g>
                <BoxClip c={c} id={clipB} />
                <g clipPath={`url(#${clipB})`}>
                  <Seg c={c} a={[0, ls]} b={[3, ls]} series="lib-c4" dash="7 4" width={1.25} />
                  <Curve c={c} pts={variance} series="lib-c3" dash="2 3" width={2.5} />
                  <Curve c={c} pts={bias} series="lib-c2" dash="2 3" width={2.5} />
                  <Curve c={c} pts={total} series="lib-c1" width={1.5} />
                </g>
                <Tag c={c} x={1.5} y={0.0285} anchor="middle" series="lib-c3" size={11}>
                  variance
                </Tag>
                <Tag c={c} x={1.5} y={0.0045} anchor="middle" series="lib-c2" size={11}>
                  squared bias
                </Tag>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'risk r(λ) = bias² + variance' },
          { swatch: lineSwatch(STROKE[1], '2 3'), label: 'squared bias' },
          { swatch: lineSwatch(STROKE[2], '2 3'), label: 'variance' },
          { swatch: lineSwatch(STROKE[3], '6 4'), label: 'least squares risk 1/30' },
        ]}
      />
      <ul className="mt-3 space-y-1 font-mono text-xs text-ink-muted">
        <li>r(0) = {ridgeRisk(0).toFixed(6)}; r({lamBest.toFixed(4)}) = {ridgeRisk(lamBest).toFixed(6)} (minimum); r({lamCross.toFixed(4)}) = {ridgeRisk(lamCross).toFixed(6)}; r(3) = {ridgeRisk(3).toFixed(6)}</li>
        <li>r(1) = {ridgeBias2(1).toFixed(7)} + {ridgeVar(1).toFixed(6)} = {ridgeRisk(1).toFixed(6)}</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i13-2 ───────────────────────── */

function I132Fig() {
  const clip = useSvgId()
  const [tau, setTau] = useState<number>(I132_DEFAULT.tau)
  const [sigma2, setSigma2] = useState<number>(I132_DEFAULT.sigma2)
  const r = useMemo(() => ridgePosterior(tau, sigma2), [tau, sigma2])
  const [x0, x1] = I132_WINDOW
  const prior = useMemo(() => sample((b) => normalPdf(b, 0, tau), x0, x1, 400), [tau, x0, x1])
  const like = useMemo(() => sample((b) => normalPdf(b, r.ls, r.lsSd), x0, x1, 400), [r.ls, r.lsSd, x0, x1])
  const post = useMemo(() => sample((b) => normalPdf(b, r.mean, r.sd), x0, x1, 400), [r.mean, r.sd, x0, x1])
  const ciPts = useMemo(() => {
    const lo = Math.max(x0, r.ci[0])
    const hi = Math.min(x1, r.ci[1])
    if (!(hi > lo)) return [] as [number, number][]
    const inner = sample((b) => normalPdf(b, r.mean, r.sd), lo, hi, 80)
    return [[lo, 0], ...inner, [hi, 0]] as [number, number][]
  }, [r, x0, x1])
  const yMax = i132YMax(r)
  const reset = () => {
    setTau(I132_DEFAULT.tau)
    setSigma2(I132_DEFAULT.sigma2)
  }
  return (
    <Fig
      id="i13-2"
      number="13.6"
      kind="Interactive"
      title="Prior strength in a regression with one coefficient: posterior mean, spread and the ridge penalty."
      note="The data are fixed; the prior standard deviation τ and the noise variance σ² change. A larger τ means a weaker prior and a smaller ridge penalty λ = σ²/τ². The posterior mean, the ridge estimate, is always between 0 and the least squares slope."
    >
      <ControlGrid max={2}>
        <LogRealSliderField
          label="Prior standard deviation τ (logarithmic scale)"
          value={tau}
          min={I132_TAU[0]}
          max={I132_TAU[1]}
          step={0.1}
          onChange={setTau}
          format={(v) => String(Number(v.toFixed(2)))}
          rangeMessage="τ must be between 0.1 and 10; the nearest allowed value was used."
        />
        <SliderField label="Noise variance σ²" value={sigma2} min={I132_SIGMA2[0]} max={I132_SIGMA2[1]} step={0.25} onChange={setSigma2} format={(v) => v.toFixed(2)} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[x0, x1]}
          y={[0, yMax]}
          xTicks={[-1, 0, 1, 2, 3]}
          yTicks={niceTicks(0, yMax, 5).filter((t) => t <= yMax)}
          xFormat={(v) => String(v).replace('-', '−')}
          yFormat={(v) => String(Number(v.toFixed(1)))}
          xLabel="β (regression coefficient)"
          yLabel="density"
          label={`Densities of the coefficient β on [−1, 3] for the fixed data x = (1,2,3,4), y = (2.1, 3.4, 4.2, 6.3): the prior N(0, ${tau.toFixed(2)}²), the normalised likelihood N(${fx(r.ls)}, ${fx(r.lsSd)}²) centred on the least squares slope, and the posterior N(${fx(r.mean)}, ${fx(r.sd)}²) with its 95 percent credible interval (${fx(r.ci[0])}, ${fx(r.ci[1])}) shaded. The penalty is λ = ${fx(r.lambda, 3)}.`}
        >
          {(c) => (
            <g>
              <BoxClip c={c} id={clip} />
              <g clipPath={`url(#${clip})`}>
                <Area c={c} pts={ciPts} series="lib-c3" opacity={0.25} />
                <VLine c={c} x={r.ls} series="lib-c2" dash="5 4" width={1.5} />
                <VLine c={c} x={r.mean} series="lib-c3" dash="2 3" width={1.75} />
                <Curve c={c} pts={prior} series="lib-c1" dash="7 4" width={2} />
                <Curve c={c} pts={like} series="lib-c2" width={2} />
                <Curve c={c} pts={post} series="lib-c3" width={3} />
              </g>
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0], '6 4'), label: M('\\text{prior } N(0, \\tau^2)') },
          { swatch: lineSwatch(STROKE[1]), label: 'normalised likelihood' },
          { swatch: lineSwatch(STROKE[2]), label: 'posterior' },
          { swatch: boxSw(2), label: '95% credible interval' },
          { swatch: lineSwatch(STROKE[1], '5 4'), label: 'least squares slope' },
          { swatch: lineSwatch(STROKE[2], '2 3'), label: 'ridge estimate = posterior mean' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="λ = σ²/τ²" value={r.lambda.toFixed(3)} />
        <Stat label="Ridge estimate = posterior mean 46.7/(30+λ)" value={r.mean.toFixed(4)} emphasis />
        <Stat label="Posterior sd √(σ²/(30+λ))" value={r.sd.toFixed(4)} />
        <Stat label="95% credible interval" value={`(${fx(r.ci[0])}, ${fx(r.ci[1])})`} />
        <Stat label="Least squares slope 46.7/30" value={r.ls.toFixed(4)} />
        <Stat label="Shrinkage factor 30/(30+λ)" value={r.shrinkage.toFixed(4)} />
      </StatGrid>
    </Fig>
  )
}

export function Ch13Visual({ id }: { id: string }) {
  switch (id) {
    case 'f13-1':
      return <F131Fig />
    case 'f13-2':
      return <F132Fig />
    case 'i13-1':
      return <I131Fig />
    case 'f13-3':
      return <F133Fig />
    case 'f13-4':
      return <F134Fig />
    case 'i13-2':
      return <I132Fig />
    default:
      return null
  }
}
