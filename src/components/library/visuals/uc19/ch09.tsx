import { useEffect, useId, useMemo, useState, type PointerEvent } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, StrictSliderField } from '@/components/library/viz-kit'
import { HBracket, HatchDef, VBracket } from '../uc11/draw'
import { ClipBox, Dot, Fig, HBars, HistBars, HRule, Key, Lbl, Lines, Panel, PanelGrid, Reading, Seg, TextNumberField, Trace, VRule, fixed, narrow, snum, thin, ticks } from './shared'
import { IvDiagram } from './iv-diagram'
import { F92_Z0, F92_Z1, F93, I91_BINS, I91_DEFAULT, I91_R, I91_RANGE, I91_SEED, SCHOOL_ENTRY, WALD_PRESETS, birthRows, histogram, impliedReducedForm, interval95, ivExact, ivVerdict, moments, paddedRange, simulateIv, waldEight, waldEstimate, type IvParams, type WaldPreset } from './math-ch09'
import type { HistBar } from './math-ch02'

export function Ch09Visual({ id }: { id: string }) {
  switch (id) {
    case 'f9-1':
      return <F91Fig />
    case 'f9-2':
      return <F92Fig />
    case 'i9-1':
      return <I91Fig />
    case 'f9-3':
      return <F93Fig />
    case 'i9-2':
      return <I92Fig />
    case 'f9-4':
      return <F94Fig />
    default:
      return null
  }
}

const SYMBOL_KEY = ['z: instrument (for example a lottery, birth quarter, or living near a college)', 'S: schooling (endogenous)', 'y: log earnings', 'A: ability (unobserved)']

/* ───────── f9-1 ───────── */

function F91Fig() {
  return (
    <Fig
      id="f9-1"
      number="9.1"
      title="The instrumental variables diagram: the instrument moves schooling, and reaches earnings only through schooling."
      note="Arrows are causal effects. Ability affects both schooling and earnings, so comparing people by schooling mixes the two. The instrument shifts schooling but has no path to earnings except through schooling (no direct arrow, no link to ability); this is what makes the ratio Cov(y, z)/Cov(S, z) equal to ρ."
    >
      <IvDiagram
        labels={{ pi: 'π', rho: 'ρ', delta: 'δ', gamma: 'γ' }}
        label="Instrumental variables diagram. The instrument z points to schooling S (first stage π); S points to log earnings y (causal return ρ); unobserved ability A points to S (δ) and to y (γ). Two dashed links are crossed out: no direct effect of z on y, and no link between z and A."
      />
      <Reading
        items={[
          ...SYMBOL_KEY,
          'π: first stage. ρ: causal return to schooling. δ: ability raises schooling. γ: ability raises earnings. The thick pair of arrows from A is what causes ability bias in OLS.',
          'Solid arrow = causal effect; crossed dashed line = ruled out by the exclusion restriction ("no direct effect" of z on y, "no link" between z and ability).',
        ]}
      />
    </Fig>
  )
}

/* ───────── f9-2 ───────── */

function Diamond({ c, at, series }: { c: { sx: (v: number) => number; sy: (v: number) => number }; at: [number, number]; series: 'lib-c1' | 'lib-c2' }) {
  const x = c.sx(at[0])
  const y = c.sy(at[1])
  const r = 8
  return <polygon points={`${x},${y - r} ${x + r},${y} ${x},${y + r} ${x - r},${y}`} style={{ fill: `var(--${series})`, stroke: 'var(--color-ink)' }} strokeWidth={1.5} />
}

function F92Fig() {
  const w = useMemo(() => waldEight(), [])
  const xs = [9.5, 15.5]
  return (
    <Fig
      id="f9-2"
      number="9.2"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="The Wald estimator on eight people: IV is the slope between the two group means; OLS is the slope through all the points."
      note="Each dot is a person; open dots had z = 0, filled dots z = 1. The diamonds are the group means. The IV estimate is the slope joining the diamonds (0.12 log points for 1.5 extra years, 0.08 per year); the dashed OLS line fits all eight dots and is steeper because, within each group, the people with more schooling also earn more for other reasons."
    >
      <ChartPlot
        x={[9, 16]}
        y={[2, 2.9]}
        xTicks={(width) => thin(ticks(9, 16, 1), width, 340)}
        xFormat={(v) => fixed(v, 0)}
        yTicks={ticks(2, 2.9, 0.1)}
        yFormat={(v) => fixed(v, 1)}
        xLabel="Years of schooling S"
        yLabel="Log hourly wage y"
        padBottom={0}
        height={(width) => Math.round(Math.min(460, Math.max(340, width * 0.85)))}
        label={`Eight people, schooling against log wage. Group z = 0 mean (12, 2.40); group z = 1 mean (13.5, 2.52). IV line through the group means has slope ${fixed(w.ivSlope, 2)}; OLS line through all eight points has slope ${fixed(w.olsSlope, 3)}. Both lines pass through the overall mean (12.75, 2.46).`}
      >
        {(c) => {
          const short = narrow(c, 480)
          const bx1 = c.sx(w.m0.x)
          const bx2 = c.sx(w.m1.x)
          const by = c.sy(2.09)
          return (
            <g>
              <Trace pts={xs.map((x) => [x, w.olsIntercept + w.olsSlope * x] as [number, number])} c={c} series="lib-c4" dashed width={2.25} />
              <Trace pts={xs.map((x) => [x, w.ivIntercept + w.ivSlope * x] as [number, number])} c={c} series="lib-c3" width={2.75} />
              {F92_Z0.map((p, i) => (
                <Dot key={`a${i}`} c={c} at={[p.x, p.y]} r={4.5} series="lib-c1" hollow />
              ))}
              {F92_Z1.map((p, i) => (
                <Dot key={`b${i}`} c={c} at={[p.x, p.y]} r={4.5} series="lib-c2" />
              ))}
              <Diamond c={c} at={[w.m0.x, w.m0.y]} series="lib-c1" />
              <Diamond c={c} at={[w.m1.x, w.m1.y]} series="lib-c2" />
              <Seg c={c} a={[w.m0.x, 2.09]} b={[w.m0.x, w.m0.y]} series="muted" dotted />
              <Seg c={c} a={[w.m1.x, 2.09]} b={[w.m1.x, w.m1.y]} series="muted" dotted />
              <HBracket x1={bx1} x2={bx2} y={by} dir={-1} series="muted" />
              <HaloText x={(bx1 + bx2) / 2} y={by + 15} anchor="middle" size={11} bold>
                {short ? 'FS 1.5 yrs' : 'first stage 1.5 years'}
              </HaloText>
              <VBracket x={bx2 + 14} y1={c.sy(w.m0.y)} y2={c.sy(w.m1.y)} dir={1} series="muted" />
              <HaloText x={bx2 + 22} y={c.sy((w.m0.y + w.m1.y) / 2) + 4} size={11} bold>
                {short ? 'RF 0.12' : 'reduced form 0.12'}
              </HaloText>
              <Seg c={c} a={[w.overall.x - 0.12, w.overall.y]} b={[w.overall.x + 0.12, w.overall.y]} series="lib-ink" width={2} />
              <Seg c={c} a={[w.overall.x, w.overall.y - 0.012]} b={[w.overall.x, w.overall.y + 0.012]} series="lib-ink" width={2} />
              <Lbl c={c} at={[w.overall.x, w.overall.y]} dx={-9} dy={-10} anchor="end" size={11}>
                (12.75, 2.46)
              </Lbl>
              <Lbl c={c} at={[9, 2.9]} dx={6} dy={15} size={11} bold>
                Wald = 0.12/1.5 = 0.08
              </Lbl>
              <Lbl c={c} at={[xs[0], w.ivIntercept + w.ivSlope * xs[0]]} dx={4} dy={-9} size={11} series="lib-c3" bold>
                IV 0.08
              </Lbl>
              <Lbl c={c} at={[xs[1], w.olsIntercept + w.olsSlope * xs[1]]} dx={-4} dy={-9} anchor="end" size={11} series="lib-c4" bold>
                OLS 0.136
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'z = 0 (open circles)' },
          { series: 'lib-c2', text: 'z = 1 (filled circles)' },
          {
            series: 'lib-c3',
            text: 'IV (Wald) slope 0.08, through the two group means',
          },
          {
            series: 'lib-c4',
            text: 'OLS slope 0.136 (dashed), through all eight points',
          },
        ]}
      />
      <Reading items={['Diamonds = group means (12, 2.40) and (13.5, 2.52). FS = first stage: 1.5 years. RF = reduced form: 0.12 log points. The cross marks the overall mean (12.75, 2.46), which both lines pass through.']} />
    </Fig>
  )
}

/* ───────── i9-1 ───────── */

type Live = { params: IvParams; seed: number }
const LIVE_DEFAULT: Live = { params: I91_DEFAULT, seed: I91_SEED }
const PRESETS: { label: string; patch: Partial<IvParams> }[] = [
  { label: 'Defaults (valid instrument)', patch: {} },
  { label: 'Weak first stage', patch: { pi: 0.2 } },
  { label: 'Worked example 9.6 violation', patch: { theta: 0.01 } },
  { label: 'No ability bias', patch: { gamma: 0 } },
]

function countsToBars(counts: number[]): HistBar[] {
  const [lo, hi] = I91_RANGE
  const w = (hi - lo) / I91_BINS
  return counts.map((d, i) => ({ x0: lo + i * w, x1: lo + (i + 1) * w, d }))
}

function I91Fig() {
  const [live, setLive] = useState<Live>(LIVE_DEFAULT)
  const [seedText, setSeedText] = useState(String(I91_SEED))
  const [dragging, setDragging] = useState(false)
  const [held, setHeld] = useState<Live>(LIVE_DEFAULT)
  // Re-simulate on release of a slider, not while it is being dragged.
  if (!dragging && held !== live) setHeld(live)
  useEffect(() => {
    if (!dragging) return
    const stop = () => setDragging(false)
    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)
    return () => {
      window.removeEventListener('pointerup', stop)
      window.removeEventListener('pointercancel', stop)
    }
  }, [dragging])
  const p = live.params
  const setP = (patch: Partial<IvParams>) => setLive((cur) => ({ ...cur, params: { ...cur.params, ...patch } }))
  const setSeed = (seed: number) => {
    setSeedText(String(seed))
    setLive((cur) => ({ ...cur, seed }))
  }
  const exact = ivExact(p)
  const sim = useMemo(() => simulateIv(held.params, held.seed), [held])
  const hOls = useMemo(() => histogram(sim.ols), [sim])
  const hIv = useMemo(() => histogram(sim.iv), [sim])
  const mOls = useMemo(() => moments(sim.ols), [sim])
  const mIv = useMemo(() => moments(sim.iv), [sim])
  const noFirstStage = p.pi === 0
  const weak = !noFirstStage && p.pi < 0.1
  const verdict = ivVerdict(exact)
  const approx = p.theta !== 0 ? ' (approximate)' : ''
  const seedValid = /^\s*-?\d+\s*$/.test(seedText)
  const heldSimMatches = held === live
  const maxCount = Math.max(1, ...hOls.counts, ...(noFirstStage ? [] : hIv.counts))
  const step = maxCount <= 10 ? 2 : (niceTicks(0, maxCount, 5)[1] ?? 1)
  const top = Math.ceil((maxCount * 1.12) / step) * step
  const yTicks = ticks(0, top, step)
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    const t = e.target as HTMLInputElement
    if (t.tagName === 'INPUT' && t.type === 'range') setDragging(true)
  }
  const colourTheta = Math.min(1, Math.abs(p.theta) / 0.05)
  return (
    <Fig
      id="i9-1"
      number="9.3"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="IV versus OLS in repeated samples: first-stage strength, ability bias and a direct effect of the instrument."
      note="Each histogram shows 500 estimates from independent samples of the same population. OLS (c1) is tight but centred on the wrong value because ability raises both schooling and earnings; IV (c2) is centred on the true return when the instrument is valid but is far more spread out. A direct effect theta of the instrument moves the IV centre by theta/pi."
    >
      <div onPointerDown={onPointerDown}>
        <ControlGrid max={3}>
          <StrictSliderField name="π" label="π (first stage, years)" value={p.pi} min={0} max={2} step={0.05} unit="years" onChange={(v) => setP({ pi: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="λ" label="λ (ability → schooling)" value={p.lambda} min={0} max={2} step={0.05} onChange={(v) => setP({ lambda: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="γ" label="γ (ability → log earnings)" value={p.gamma} min={-0.3} max={0.3} step={0.01} onChange={(v) => setP({ gamma: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name="θ" label="θ (direct effect of z on log earnings)" value={p.theta} min={-0.05} max={0.05} step={0.001} onChange={(v) => setP({ theta: v })} format={(v) => fixed(v, 3)} />
          <StrictSliderField name="ρ" label="ρ (true return)" value={p.rho} min={0} max={0.2} step={0.005} onChange={(v) => setP({ rho: v })} format={(v) => fixed(v, 3)} />
          <StrictSliderField name="n" label="n (sample size)" value={p.n} min={100} max={10000} step={100} unit="people" onChange={(v) => setP({ n: v })} format={(v) => String(v)} />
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
        {PRESETS.map((pr) => (
          <ActionButton
            key={pr.label}
            onClick={() =>
              setLive((cur) => ({
                ...cur,
                params: { ...I91_DEFAULT, ...pr.patch },
              }))
            }
          >
            {pr.label}
          </ActionButton>
        ))}
        <ResetButton
          onClick={() => {
            setLive(LIVE_DEFAULT)
            setSeedText(String(I91_SEED))
          }}
        />
      </ButtonRow>
      <div className="mt-6">
        <ChartPlot
          x={I91_RANGE}
          y={[0, top]}
          xTicks={(w) => thin(ticks(-0.05, 0.25, 0.05), w, 340)}
          xFormat={(v) => fixed(v, 2)}
          yTicks={yTicks}
          yFormat={(v) => fixed(v, 0)}
          xLabel="Estimated return to schooling"
          yLabel="Number of samples"
          height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.7)))}
          label={`Histograms of ${I91_R} OLS estimates (mean ${mOls ? fixed(mOls.mean, 4) : '—'}) and ${noFirstStage ? 'no IV estimates (no first stage)' : `${sim.iv.length} IV estimates (mean ${mIv ? fixed(mIv.mean, 4) : '—'})`}. True return ${fixed(p.rho, 3)}, plim OLS ${fixed(exact.plimOls, 4)}${exact.plimIv === null ? '' : `, plim IV ${fixed(exact.plimIv, 4)}`}.`}
        >
          {(c) => (
            <g>
              <HistBars c={c} bars={countsToBars(hOls.counts)} series="lib-c1" opacity={0.6} gap={0.4} />
              {noFirstStage ? null : <HistBars c={c} bars={countsToBars(hIv.counts)} series="lib-c2" opacity={0.5} gap={0.4} />}
              <ClipBox c={c}>
                <VRule c={c} x={p.rho} series="lib-ink" dashed={false} width={2} />
                <VRule c={c} x={exact.plimOls} series="lib-c1" width={2} />
                {exact.plimIv === null ? null : <VRule c={c} x={exact.plimIv} series="lib-c2" width={2} />}
              </ClipBox>
              <Lbl c={c} at={[p.rho, top]} dx={p.rho > 0.17 ? -5 : 5} dy={14} anchor={p.rho > 0.17 ? 'end' : 'start'} size={11} bold>
                true ρ
              </Lbl>
            </g>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c1', text: 'OLS estimates (dashed line: plim OLS)' },
            ...(noFirstStage
              ? []
              : [
                  {
                    series: 'lib-c2' as const,
                    text: 'IV estimates (dashed line: plim IV)',
                  },
                ]),
            { series: 'lib-ink', text: 'true ρ (solid line)' },
          ]}
        />
        <div className="mt-6 max-w-md">
          <p className="label-mono mb-2 text-ink-muted">The diagram of f9-1 with the current values</p>
          <IvDiagram
            labels={{
              pi: `π ${fixed(p.pi, 2)}`,
              rho: `ρ ${fixed(p.rho, 3)}`,
              delta: `λ ${fixed(p.lambda, 2)}`,
              gamma: `γ ${fixed(p.gamma, 2)}`,
              theta:
                p.theta !== 0
                  ? {
                      text: `θ ${fixed(p.theta, 3)}`,
                      width: 1.5 + 4.5 * colourTheta,
                    }
                  : undefined,
            }}
            label={`Instrument diagram with current values: first stage pi ${fixed(p.pi, 2)}, ability to schooling lambda ${fixed(p.lambda, 2)}, ability to earnings gamma ${fixed(p.gamma, 2)}, true return rho ${fixed(p.rho, 3)}${p.theta !== 0 ? `, and a red direct arrow from the instrument to earnings with theta ${fixed(p.theta, 3)}` : ', and no direct arrow from the instrument to earnings'}.`}
          />
        </div>
      </div>
      <Lines>
        {noFirstStage ? <p className="text-accent">No first stage: Cov(z, S) = 0, so the IV estimator is not defined (its probability limit is 0/0 when theta = 0, and infinite otherwise).</p> : null}
        {weak ? <p className="text-accent">Weak instrument: IV estimates are extremely dispersed; many fall off the chart.</p> : null}
        <p className={verdict === 'more' ? 'text-accent' : ''}>{verdict === 'both' ? 'Both estimators are unbiased.' : verdict === 'less' ? 'IV is less biased than OLS.' : verdict === 'more' ? 'IV is MORE biased than OLS.' : 'OLS is biased; IV is not defined without a first stage.'}</p>
        {heldSimMatches ? null : <p className="text-ink-muted">Simulation updates when you release the slider.</p>}
      </Lines>
      <p className="label-mono mt-4 text-ink-muted">Exact (population) values</p>
      <StatGrid cols={4} className="mt-2">
        <Stat label="Var(S)" value={fixed(exact.varS, 4)} />
        <Stat label="Cov(S, u)" value={fixed(exact.covSu, 4)} />
        <Stat label="plim OLS" value={fixed(exact.plimOls, 4)} />
        <Stat label="plim IV" value={exact.plimIv === null ? 'not defined' : fixed(exact.plimIv, 4)} />
        <Stat label="OLS bias" value={snum(exact.olsBias, 4)} />
        <Stat label="IV bias θ/π" value={exact.ivBias === null ? 'not defined' : snum(exact.ivBias, 4)} />
        <Stat label="Corr(z, S)" value={fixed(exact.corrZS, 4)} />
        <Stat label={`SE of IV${approx}`} value={exact.seIv === null ? 'not defined' : fixed(exact.seIv, 4)} />
        <Stat label={`SE of OLS${approx}`} value={fixed(exact.seOls, 4)} />
      </StatGrid>
      <p className="label-mono mt-4 text-ink-muted">
        Simulated ({I91_R} samples, seed {held.seed})
      </p>
      <StatGrid cols={4} className="mt-2">
        <Stat label="OLS mean" value={mOls ? fixed(mOls.mean, 4) : '—'} />
        <Stat label="OLS std. dev." value={mOls ? fixed(mOls.sd, 4) : '—'} />
        {noFirstStage ? null : (
          <>
            <Stat label="IV mean" value={mIv ? fixed(mIv.mean, 4) : '—'} />
            <Stat label="IV std. dev." value={mIv ? fixed(mIv.sd, 4) : '—'} />
            <Stat label="IV median" value={mIv ? fixed(mIv.median, 4) : '—'} />
            <Stat label="IV estimates off the chart" value={String(hIv.outside)} />
            <Stat label="Undefined IV samples (skipped)" value={String(sim.undefinedCount)} />
          </>
        )}
      </StatGrid>
    </Fig>
  )
}

/* ───────── f9-3 ───────── */

function F93Fig() {
  const hid = `uc19f93${useId().replace(/:/g, '')}`
  const [oLo, oHi] = interval95(F93.ols.est, F93.ols.se)
  const [iLo, iHi] = interval95(F93.iv.est, F93.iv.se)
  const [fLo, fHi] = interval95(F93.firstStage.est, F93.firstStage.se)
  const rf = impliedReducedForm()
  const rows: {
    name: string
    est: number
    lo: number
    hi: number
    y: number
    series: 'lib-c1' | 'lib-c2'
    side: 'start' | 'end'
  }[] = [
    {
      name: 'OLS',
      est: F93.ols.est,
      lo: oLo,
      hi: oHi,
      y: 1.45,
      series: 'lib-c1',
      side: 'start',
    },
    {
      name: 'IV (nearc4)',
      est: F93.iv.est,
      lo: iLo,
      hi: iHi,
      y: 0.5,
      series: 'lib-c2',
      side: 'end',
    },
  ]
  return (
    <Fig
      id="f9-3"
      number="9.4"
      evidence="SYNTHESIS"
      title="Card's college-proximity instrument: OLS 0.052, IV 0.188, and the first stage and reduced form behind the IV estimate."
      note="Left: the OLS and IV estimates of the return to schooling with 95 percent confidence intervals, from the course's SAS printouts. Right: the IV estimate is the ratio of the (implied) effect of growing up near a college on log wages to its effect on years of schooling."
    >
      <PanelGrid>
        <Panel title="A. Estimates with 95 % intervals">
          <ChartPlot
            x={[0, 0.26]}
            y={[0, 2]}
            xTicks={(w) => thin(ticks(0, 0.25, 0.05), w, 330)}
            xFormat={(v) => fixed(v, 2)}
            yTicks={[]}
            xLabel="Return to a year of schooling"
            height={(w) => Math.round(Math.min(300, Math.max(240, w * 0.6)))}
            label={`OLS estimate ${fixed(F93.ols.est, 4)} with 95 percent interval ${fixed(oLo, 4)} to ${fixed(oHi, 4)}; IV estimate ${fixed(F93.iv.est, 4)} with interval ${fixed(iLo, 4)} to ${fixed(iHi, 4)}.`}
          >
            {(c) => (
              <g>
                <VRule c={c} x={F93.ols.est} series="muted" width={1} />
                {rows.map((r) => (
                  <g key={r.name}>
                    <Seg c={c} a={[r.lo, r.y]} b={[r.hi, r.y]} series={r.series} width={3} />
                    <Seg c={c} a={[r.lo, r.y - 0.1]} b={[r.lo, r.y + 0.1]} series={r.series} width={3} />
                    <Seg c={c} a={[r.hi, r.y - 0.1]} b={[r.hi, r.y + 0.1]} series={r.series} width={3} />
                    <Dot c={c} at={[r.est, r.y]} r={6} series={r.series} />
                    <HaloText x={r.side === 'start' ? c.box.l + 4 : c.box.r - 4} y={c.sy(r.y) - 38} anchor={r.side} size={11} bold>
                      {r.name} {fixed(r.est, 4)}
                    </HaloText>
                    <HaloText x={r.side === 'start' ? c.box.l + 4 : c.box.r - 4} y={c.sy(r.y) - 24} anchor={r.side} size={11}>
                      [{fixed(r.lo, 4)}, {fixed(r.hi, 4)}]
                    </HaloText>
                  </g>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="B. Wald decomposition">
          <ChartPlot x={[0, 1.1]} y={[0, 1]} xTicks={[0, 0.5, 1]} xFormat={(v) => fixed(v, 1)} yTicks={[]} xLabel="Years of schooling" height={() => 130} label={`First stage: ${fixed(F93.firstStage.est, 3)} extra years of schooling near a college, 95 percent interval ${fixed(fLo, 3)} to ${fixed(fHi, 3)}.`}>
            {(c) => (
              <g>
                <rect x={c.sx(0)} y={c.sy(0.7)} width={c.sx(F93.firstStage.est) - c.sx(0)} height={c.sy(0.3) - c.sy(0.7)} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.85 }} />
                <Seg c={c} a={[fLo, 0.5]} b={[fHi, 0.5]} series="lib-ink" width={2} />
                <Seg c={c} a={[fLo, 0.4]} b={[fLo, 0.6]} series="lib-ink" width={2} />
                <Seg c={c} a={[fHi, 0.4]} b={[fHi, 0.6]} series="lib-ink" width={2} />
                <HaloText x={c.box.l + 4} y={c.box.t + 14} size={11} bold>
                  First stage {fixed(F93.firstStage.est, 3)}
                </HaloText>
              </g>
            )}
          </ChartPlot>
          <ChartPlot x={[0, 0.2]} y={[0, 1]} xTicks={[0, 0.05, 0.1, 0.15, 0.2]} xFormat={(v) => fixed(v, 2)} yTicks={[]} xLabel="Log points" height={() => 130} label={`Implied reduced form: ${fixed(rf, 4)} extra log wage near a college (first stage times IV estimate; not printed in the notes).`}>
            {(c) => (
              <g>
                <HatchDef id={hid} series="lib-c4" />
                <rect x={c.sx(0)} y={c.sy(0.7)} width={c.sx(rf) - c.sx(0)} height={c.sy(0.3) - c.sy(0.7)} style={{ fill: `url(#${hid})`, stroke: 'var(--lib-c4)' }} strokeWidth={1.5} />
                <HaloText x={c.box.l + 4} y={c.box.t + 14} size={11} bold>
                  Implied reduced form {fixed(rf, 4)}
                </HaloText>
              </g>
            )}
          </ChartPlot>
          <p className="mt-2 text-sm text-ink">
            <span className="font-mono">
              {fixed(rf, 4)} / {fixed(F93.firstStage.est, 3)} = {fixed(F93.iv.est, 3)}
            </span>
          </p>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          {
            series: 'lib-c1',
            text: 'OLS point and 95 % interval (thin line: the OLS point)',
          },
          { series: 'lib-c2', text: 'IV (nearc4) point and 95 % interval' },
          {
            series: 'lib-c3',
            text: 'First stage: extra years of schooling near a college (bar, ± 1.96 se)',
          },
          {
            series: 'lib-c4',
            text: 'Implied reduced form: extra log wage near a college (hatched: implied, not printed)',
          },
        ]}
      />
      <Reading items={[`n = ${F93.n}; source: recitation SAS printouts. First stage 95 % interval ${fixed(fLo, 3)} to ${fixed(fHi, 3)}. The IV interval is about nine times as wide as the OLS interval.`]} />
    </Fig>
  )
}

/* ───────── i9-2 ───────── */

type EntryKey = 'y1' | 'y0' | 'd1' | 'd0'
const ENTRY_LABEL: Record<EntryKey, string> = {
  y1: 'Mean outcome, z = 1 (ȳ₁)',
  y0: 'Mean outcome, z = 0 (ȳ₀)',
  d1: 'Mean treatment, z = 1 (D̄₁)',
  d0: 'Mean treatment, z = 0 (D̄₀)',
}
const ENTRY_ORDER: EntryKey[] = ['y1', 'y0', 'd1', 'd0']
const ENTRY_LIMIT = 1_000_000
const parseEntry = (t: string): number | null => {
  const s = t.replace(/[,\s]/g, '').replace('−', '-')
  if (s === '') return null
  const v = Number(s)
  return Number.isFinite(v) ? v : null
}

function I92Fig() {
  const [key, setKey] = useState(WALD_PRESETS[0].key)
  const preset: WaldPreset = WALD_PRESETS.find((q) => q.key === key) ?? WALD_PRESETS[0]
  const [texts, setTexts] = useState<Record<EntryKey, string>>(() => textsOf(WALD_PRESETS[0]))
  const [vals, setVals] = useState<Record<EntryKey, number>>(() => ({
    ...WALD_PRESETS[0].inputs,
  }))
  const [d, setD] = useState(0)
  const load = (pr: WaldPreset) => {
    setKey(pr.key)
    setTexts(textsOf(pr))
    setVals({ ...pr.inputs })
    setNotes({})
    setD(0)
  }
  const res = waldEstimate({ ...vals, direct: d })
  const outFmt = (v: number | null): string => (v === null ? '—' : preset.dollars ? fixed(v, 1) : fixed(v, 4))
  const noFs = res.fs === 0
  const tiny = !noFs && Math.abs(res.fs) < 0.01
  const xr = paddedRange(vals.d0, vals.d1)
  const correctedY1 = vals.y0 + res.rf - d
  const yr = paddedRange(Math.min(vals.y0, vals.y1, d !== 0 ? correctedY1 : vals.y0), Math.max(vals.y0, vals.y1, d !== 0 ? correctedY1 : vals.y1))
  const axisFmt = (v: number) =>
    fixed(Number(v.toPrecision(5)), Math.abs(v) >= 1000 ? 0 : Math.abs(v) >= 100 ? 1 : 4)
      .replace(/(\.\d*?)0+$/, '$1')
      .replace(/\.$/, '')
  const dFmt = (v: number) => (preset.dollars ? fixed(v, 0) : fixed(v, 4))
  const lever = useMemo(() => {
    const yLevel = Math.max(Math.abs(vals.y0), Math.abs(vals.y1))
    const dLevel = Math.max(Math.abs(vals.d0), Math.abs(vals.d1))
    const rfShare = yLevel > 0 ? Math.abs(res.rf) / yLevel : 0
    const fsShare = dLevel > 0 ? Math.abs(res.fs) / dLevel : 0
    const waldShare = res.wald !== null && yLevel > 0 && dLevel > 0 ? Math.abs(res.wald) / (yLevel / dLevel) : 0
    return {
      rfShare,
      fsShare,
      waldShare,
      max: Math.max(rfShare, fsShare, waldShare, 1e-9),
    }
  }, [vals, res.rf, res.fs, res.wald])
  const [notes, setNotes] = useState<Partial<Record<EntryKey, string>>>({})
  const setEntry = (k: EntryKey, t: string) => {
    setNotes((cur) => ({ ...cur, [k]: undefined }))
    setTexts((cur) => ({ ...cur, [k]: t }))
    const v = parseEntry(t)
    if (v !== null && Math.abs(v) <= ENTRY_LIMIT) setVals((cur) => ({ ...cur, [k]: v }))
  }
  // On Enter / blur an unusable entry is rejected with a worded message and the last accepted value is restored.
  const commitEntry = (k: EntryKey, t: string) => {
    const v = parseEntry(t)
    if (v !== null && Math.abs(v) <= ENTRY_LIMIT) return
    const kept = String(vals[k])
    setTexts((cur) => ({ ...cur, [k]: kept }))
    setNotes((cur) => ({
      ...cur,
      [k]: v === null ? `Enter a number — kept ${kept}` : `Enter a value between −1,000,000 and 1,000,000 — kept ${kept}`,
    }))
  }
  return (
    <Fig
      id="i9-2"
      number="9.5"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="The Wald estimator for three natural experiments: reduced form divided by first stage, and how much a direct effect would move it."
      note="The two dots are the instrument groups' mean treatment (horizontal) and mean outcome (vertical); the Wald estimate is the slope of the line joining them. A direct effect d of the instrument on the outcome is divided by the same first stage, so it moves the estimate by d/FS."
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Preset">
        {WALD_PRESETS.map((pr) => (
          <ActionButton key={pr.key} onClick={() => load(pr)} pressed={pr.key === key}>
            {pr.label}
          </ActionButton>
        ))}
      </div>
      <p className="mt-2 text-sm text-ink-muted">
        Outcome: {preset.outcome}. Treatment: {preset.treatment}.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-2">
        {ENTRY_ORDER.map((k) => (
          <TextNumberField key={k} label={ENTRY_LABEL[k]} text={texts[k]} onText={(t) => setEntry(k, t)} onCommit={(t) => commitEntry(k, t)} error={parseEntry(texts[k]) === null ? 'Enter a number' : Math.abs(parseEntry(texts[k]) ?? 0) > ENTRY_LIMIT ? 'Value too large (limit 1,000,000)' : (notes[k] ?? null)} />
        ))}
      </div>
      <div className="mt-4">
        <ControlGrid max={1}>
          <StrictSliderField name="Direct effect d" label={`Direct effect d of the instrument on the outcome${preset.dollars ? ' (dollars)' : ''}`} value={d} min={preset.dMin} max={preset.dMax} step={preset.dStep} onChange={setD} format={(v) => (preset.dollars ? fixed(v, 0) : fixed(v, 4))} />
        </ControlGrid>
      </div>
      <ButtonRow label="Reset">
        <ResetButton onClick={() => load(preset)} />
      </ButtonRow>
      <div className="mt-6">
        <ChartPlot
          x={xr}
          y={yr}
          xTicks={(w) =>
            thin(
              niceTicks(xr[0], xr[1], 5).filter((v) => v >= xr[0] && v <= xr[1]),
              w,
              340,
            )
          }
          xFormat={axisFmt}
          yTicks={niceTicks(yr[0], yr[1], 5).filter((v) => v >= yr[0] && v <= yr[1])}
          yFormat={axisFmt}
          xLabel={`Mean treatment (${preset.treatment})`}
          yLabel="Mean outcome"
          height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.7)))}
          label={`Mean outcome against mean treatment for the two instrument groups: z = 0 at (${axisFmt(vals.d0)}, ${axisFmt(vals.y0)}) and z = 1 at (${axisFmt(vals.d1)}, ${axisFmt(vals.y1)}). ${noFs ? 'No first stage: the two groups have the same mean treatment.' : `The line joining them has slope ${outFmt(res.wald)}.`}`}
        >
          {(c) => (
            <g>
              {noFs ? null : (
                <Trace
                  pts={[
                    [vals.d0, vals.y0],
                    [vals.d1, vals.y1],
                  ]}
                  c={c}
                  series="lib-c1"
                  width={3}
                />
              )}
              {noFs || d === 0 ? null : (
                <Trace
                  pts={[
                    [vals.d0, vals.y0],
                    [vals.d1, correctedY1],
                  ]}
                  c={c}
                  series="lib-c4"
                  dashed
                  width={2.5}
                />
              )}
              {noFs || d === 0 ? null : <Dot c={c} at={[vals.d1, correctedY1]} r={5} series="lib-c4" hollow />}
              <Dot c={c} at={[vals.d0, vals.y0]} r={6} series="lib-c2" />
              <Dot c={c} at={[vals.d1, vals.y1]} r={6} series="lib-c3" />
              <Lbl c={c} at={[vals.d0, vals.y0]} dx={vals.d0 <= vals.d1 ? -9 : 9} dy={-9} anchor={vals.d0 <= vals.d1 ? 'end' : 'start'} size={11} series="lib-c2" bold>
                z = 0
              </Lbl>
              <Lbl c={c} at={[vals.d1, vals.y1]} dx={vals.d0 <= vals.d1 ? 9 : -9} dy={-9} anchor={vals.d0 <= vals.d1 ? 'start' : 'end'} size={11} series="lib-c3" bold>
                z = 1
              </Lbl>
            </g>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c2', text: 'Group z = 0' },
            { series: 'lib-c3', text: 'Group z = 1' },
            { series: 'lib-c1', text: 'Line joining the means: slope = Wald' },
            ...(d !== 0 && !noFs
              ? [
                  {
                    series: 'lib-c4' as const,
                    text: 'Corrected slope (RF − d)/FS (dashed)',
                  },
                ]
              : []),
          ]}
        />
      </div>
      <div className="mt-6">
        <p className="label-mono mb-2 text-ink-muted">Lever: reduced form ÷ first stage = Wald</p>
        <HBars
          label={`Reduced form ${outFmt(res.rf)} divided by first stage ${fixed(res.fs, 4)} gives the Wald estimate ${outFmt(res.wald)}.`}
          max={lever.max}
          items={[
            {
              label: `|RF| = ${outFmt(Math.abs(res.rf))} (share of the outcome level)`,
              value: lever.rfShare,
              text: outFmt(res.rf),
              series: 'lib-c2',
            },
            {
              label: `|FS| = ${fixed(Math.abs(res.fs), 4)} (share of the treatment level)`,
              value: lever.fsShare,
              text: fixed(res.fs, 4),
              series: 'lib-c3',
            },
            ...(noFs
              ? []
              : [
                  {
                    label: 'Wald = RF / FS (outcome per unit of treatment, relative to the levels)',
                    value: lever.waldShare,
                    text: outFmt(res.wald),
                    series: 'lib-c1' as const,
                  },
                ]),
          ]}
        />
      </div>
      <Lines>
        {noFs ? <p className="text-accent">No first stage: the instrument does not change the treatment, so the Wald estimator is not defined</p> : null}
        {tiny ? <p className="text-accent">Very small first stage: the estimate is extremely sensitive to any direct effect</p> : null}
        {noFs ? null : (
          <p>
            A direct effect of {dFmt(d)} moves the estimate by d/FS = {res.shift === null ? '—' : outFmt(-res.shift)}.
          </p>
        )}
      </Lines>
      <StatGrid cols={4} className="mt-4">
        <Stat label="Reduced form RF" value={outFmt(res.rf)} />
        <Stat label="First stage FS" value={fixed(res.fs, 4)} />
        {noFs ? null : (
          <>
            <Stat label="Wald RF / FS" value={outFmt(res.wald)} emphasis />
            <Stat label="Corrected Wald (RF − d)/FS" value={outFmt(res.corrected)} />
            <Stat label="Shift −d/FS" value={outFmt(res.shift)} />
            <Stat label="Amplification 1/|FS|" value={fixed(res.amplification as number, 2)} />
            {preset.key === 'draft' ? <Stat label="Relative effect Wald / ȳ₀" value={res.relative === null ? 'relative effect not defined' : `${fixed(res.relative * 100, 1)}%`} /> : null}
          </>
        )}
      </StatGrid>
    </Fig>
  )
}

const textsOf = (pr: WaldPreset): Record<EntryKey, string> => ({
  y1: String(pr.inputs.y1),
  y0: String(pr.inputs.y0),
  d1: String(pr.inputs.d1),
  d0: String(pr.inputs.d0),
})

/* ───────── f9-4 ───────── */

const SEQ = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const

function F94Fig() {
  const rows = useMemo(() => birthRows(), [])
  const gap = rows[3].schooling - rows[0].schooling
  const slot = 1
  return (
    <Fig
      id="f9-4"
      number="9.6"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Why quarter of birth shifts schooling: same school start, different leaving dates."
      note="Each row is a child born in a different quarter of 2000. All start school on the same day, but the sixteenth birthday, when they may legally leave, arrives at different times; children born early in the year can leave with less schooling. This only matters for students who leave at the first opportunity, which is why the first stage is small."
    >
      <ChartPlot
        x={[2000, 2017]}
        y={[0, 4.6]}
        xTicks={(w) => (w < 360 ? [2000, 2004, 2008, 2012, 2016] : w < 520 ? ticks(2000, 2016, 2) : ticks(2000, 2017, 1))}
        xFormat={(v) => String(v)}
        yTicks={[]}
        xLabel="Calendar year"
        padBottom={34}
        height={(w) => Math.round(Math.min(480, Math.max(380, w * 0.9)))}
        label={`Four timelines for children born on 15 February, 15 May, 15 August and 15 November 2000. All enter school on 1 September 2006 (ages ${rows.map((r) => fixed(r.ageAtEntry, 3)).join(', ')}) and reach sixteen on the same dates in 2016; years in school before the sixteenth birthday: ${rows.map((r) => fixed(r.schooling, 3)).join(', ')}. The November child has ${fixed(gap, 2)} years more.`}
      >
        {(c) => {
          const short = narrow(c, 420)
          return (
            <g>
              <VRule c={c} x={SCHOOL_ENTRY} series="muted" width={1.5} />
              <HaloText x={c.sx(SCHOOL_ENTRY) - 4} y={c.box.t + 12} anchor="end" size={11} bold>
                {short ? 'entry 1 Sep 2006' : 'school entry 1 Sep 2006'}
              </HaloText>
              {rows.map((r, i) => {
                const y = 3.55 - i * slot
                return (
                  <g key={r.short}>
                    <HRule c={c} y={y} series="muted" dashed={false} width={1} />
                    <HaloText x={c.box.l + 4} y={c.sy(y) - 22} size={11} bold>
                      {short ? r.short : r.label}
                    </HaloText>
                    <Seg c={c} a={[SCHOOL_ENTRY, y]} b={[r.leave, y]} series={SEQ[i]} width={9} />
                    <Dot c={c} at={[r.birth, y]} r={4.5} series="lib-ink" />
                    <Dot c={c} at={[SCHOOL_ENTRY, y]} r={5} series="lib-ink" hollow />
                    <Dot c={c} at={[r.leave, y]} r={5} series={SEQ[i]} />
                    <HaloText x={c.sx((SCHOOL_ENTRY + r.leave) / 2)} y={c.sy(y) - 10} anchor="middle" size={11} series={SEQ[i]} bold>
                      {fixed(r.schooling, 3)} yrs
                    </HaloText>
                    <HaloText x={c.sx(SCHOOL_ENTRY) - 7} y={c.sy(y) + 15} anchor="end" size={11}>
                      age {fixed(r.ageAtEntry, 3)}
                    </HaloText>
                  </g>
                )
              })}
              <HBracket x1={c.sx(rows[0].leave)} x2={c.sx(rows[3].leave)} y={c.sy(0.3)} dir={-1} series="muted" />
              <HaloText x={c.box.r - 2} y={c.sy(0.3) + 17} anchor="end" size={11} bold>
                {short ? '+0.75 yrs' : '0.75 years more school'}
              </HaloText>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Q1: born 15 Feb (shortest)' },
          { series: 'lib-c2', text: 'Q2: born 15 May' },
          { series: 'lib-c3', text: 'Q3: born 15 Aug' },
          { series: 'lib-c4', text: 'Q4: born 15 Nov (longest)' },
        ]}
      />
      <Reading
        items={[
          'Filled black dot = birth date; open dot = school entry (1 September 2006, the same for every row); coloured dot = sixteenth birthday (15 Feb, 15 May, 15 Aug and 15 Nov 2016). Shaded segment = time in school before the legal leaving date.',
          `The bracket at the bottom spans the Q1 and Q4 sixteenth birthdays: the November child has ${fixed(gap, 2)} years more school before the legal leaving date.`,
          'Stylised rules; actual entry cutoffs and leaving ages varied by state.',
        ]}
      />
    </Fig>
  )
}
