import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { ActionButton } from '../uc13/draw'
import { ACCENT, Area, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Panel, RectArea, Trace, VRule, narrow, pnum as num, ticks } from './shared'
import { BASE_DIS, BASE_HOLD, DIS_YEARS, PI_START, SCENARIOS, U_NATURAL, disinflation, holdLimit, holdPath, longRunSlope, pushOf, signedBands, type DisInput, type HoldInput } from './math-ch11'

const chartH = (w: number): number => Math.round(Math.min(330, Math.max(250, w * 0.6)))
const pct = (v: number): string => `${num(v, 2)}%`

/** Vertical domain at least [lo, hi], widened to contain every value, with 5 % breathing room. */
function domainOf(values: number[], lo: number, hi: number): [number, number] {
  const a = Math.min(lo, ...values)
  const b = Math.max(hi, ...values)
  const pad = (b - a) * 0.04
  return [a - (a < lo ? pad : 0), b + (b > hi ? pad : 0)]
}

/* ───────────────────────── i11-1 ───────────────────────── */

export function I111Fig() {
  const [s, setS] = useState<HoldInput>(BASE_HOLD)
  const set = (k: keyof HoldInput) => (v: number) => setS((q) => ({ ...q, [k]: v }))
  const path = useMemo(() => holdPath(s), [s])
  const c = pushOf(s)
  const limit = holdLimit(s)
  const slope = longRunSlope(s)
  const years = path.pi.map((_, t) => t)
  const [lo, hi] = domainOf([...path.pi, ...(limit !== null && s.H > 0 ? [limit] : [])], -2, 12)
  const yTicks = niceTicks(lo, hi, 6)
  const piAtH = path.pi[s.H]
  let limitText: string
  if (limit !== null) limitText = pct(limit)
  else if (c === 0) limitText = 'inflation stays at π0'
  else if (c < 0) limitText = `no finite limit: inflation falls by ${num(Math.abs(c), 2)} points every year`
  else limitText = 'no finite limit: inflation changes by c points every year'
  const label = `Inflation each year for 20 years when unemployment is held at ${num(s.ubar, 1)}% for ${s.H} years, with theta ${num(s.theta, 2)}, alpha ${num(s.alpha, 2)}, natural rate ${num(s.un, 1)}%. Yearly push ${num(c, 2)} points. Inflation is ${pct(piAtH)} at year ${s.H} and ${pct(path.pi[20])} at year 20.${limit !== null ? ` Long-run limit ${pct(limit)}.` : ' No finite long-run limit.'}`
  const reset = () => setS(BASE_HOLD)
  return (
    <Fig
      id="i11-1"
      number="11.3"
      kind="Interactive"
      title="Hold unemployment below the natural rate and watch what expectations do to inflation."
      note="Each year inflation equals theta times last year's inflation minus alpha times the unemployment gap. Policy holds unemployment at ū for H years, then lets it return to the natural rate; with theta = 1 inflation does not come back down by itself."
    >
      <Panel title="Inflation by year">
        <ChartPlot x={[-0.5, 20.5]} y={[lo, hi]} xTicks={(w) => (w < 380 ? ticks(0, 20, 5) : ticks(0, 20, 2))} yTicks={yTicks} xFormat={String} yFormat={(v) => `${num(v, 0)}%`} xLabel="year" yLabel="inflation" height={chartH} label={label}>
          {(ctx: ChartCtx) => (
            <g>
              {s.H > 0 ? <RectArea c={ctx} x0={0.5} y0={lo} x1={Math.min(20.5, s.H + 0.5)} y1={hi} series="lib-c4" opacity={0.18} /> : null}
              <HRule c={ctx} y={0} series="muted" dashed={false} width={1} />
              {limit !== null && s.H > 0 ? <HRule c={ctx} y={limit} series="lib-c2" width={1.75} /> : null}
              <ClipBox c={ctx}>
                <Trace pts={years.map((t) => [t, path.pi[t]] as [number, number])} c={ctx} series="lib-c1" width={2.25} />
              </ClipBox>
              {years.map((t) => (
                <ChartMarker key={t} c={ctx} at={[t, path.pi[t]]} series="lib-c1" size={3.5} />
              ))}
              {s.H > 0 ? (
                <Lbl c={ctx} at={[0.5, hi]} dx={4} dy={13} size={11} bold>
                  {narrow(ctx, 380) ? 'held' : 'u held at ū'}
                </Lbl>
              ) : null}
              {limit !== null && s.H > 0 ? (
                <Lbl c={ctx} at={[20.5, limit]} dx={-4} dy={limit > (lo + hi) / 2 ? 15 : -7} anchor="end" size={11} series="lib-c2" bold>
                  {narrow(ctx, 380) ? pct(limit) : `limit ${pct(limit)}`}
                </Lbl>
              ) : null}
            </g>
          )}
        </ChartPlot>
      </Panel>
      <div className="mt-4" />
      <Panel title="Each year 1 to 20 as a point (unemployment, inflation)">
        <ChartPlot x={[0, 12]} y={[lo, hi]} xTicks={(w) => (w < 380 ? ticks(0, 12, 4) : ticks(0, 12, 2))} yTicks={yTicks} xFormat={(v) => `${v}%`} yFormat={(v) => `${num(v, 0)}%`} xLabel="unemployment rate u" yLabel="inflation" height={chartH} label={`The same years as points in the plane of unemployment and inflation, lighter for early years and darker for later ones. The reference line is the theta = 0 Phillips curve π = −${num(s.alpha, 2)} (u − ${num(s.un, 1)}%); a dashed vertical line marks the natural rate.`}>
          {(ctx: ChartCtx) => (
            <g>
              <HRule c={ctx} y={0} series="muted" dashed={false} width={1} />
              <VRule c={ctx} x={s.un} series="lib-c4" width={1.5} />
              <ClipBox c={ctx}>
                <Trace pts={[[0, -s.alpha * (0 - s.un)], [12, -s.alpha * (12 - s.un)]]} c={ctx} series="lib-c4" width={2} />
              </ClipBox>
              {years.slice(1).map((t) => (
                <circle key={t} cx={ctx.sx(path.u[t])} cy={ctx.sy(path.pi[t])} r={4.5} style={{ fill: seriesColour('lib-c1'), fillOpacity: 0.2 + (0.8 * (t - 1)) / 19, stroke: 'var(--color-paper)' }} strokeWidth={1} />
              ))}
              <Lbl c={ctx} at={[s.un, lo]} dx={4} dy={-6} size={11} bold>
                {narrow(ctx, 380) ? 'u_n' : 'natural rate'}
              </Lbl>
              <Lbl c={ctx} at={[0, -s.alpha * (0 - s.un)]} dx={4} dy={-8} size={11} series="lib-c4" bold>
                {narrow(ctx, 380) ? 'θ = 0' : 'θ = 0 line'}
              </Lbl>
            </g>
          )}
        </ChartPlot>
      </Panel>
      <Key
        items={[
          { series: 'lib-c1', text: 'Inflation by year (lighter dots: early years, darker: later)' },
          { series: 'lib-c2', text: 'Long-run limit c/(1 − θ) when θ < 1' },
          { series: 'lib-c4', text: 'Shaded years: unemployment held at ū; θ = 0 Phillips line and natural rate' },
        ]}
      />
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <SliderField label="Expectations parameter theta" value={s.theta} min={0} max={1} step={0.05} format={(v) => num(v, 2)} onChange={set('theta')} />
          <SliderField label="Slope alpha" value={s.alpha} min={0.1} max={1.5} step={0.05} format={(v) => num(v, 2)} onChange={set('alpha')} />
          <SliderField label="Natural rate u_n" unit="percent" value={s.un} min={2} max={10} step={0.1} format={(v) => num(v, 1)} onChange={set('un')} />
          <SliderField label="Held unemployment rate ū" unit="percent" value={s.ubar} min={1} max={10} step={0.1} format={(v) => num(v, 1)} onChange={set('ubar')} />
          <SliderField label="Years held H" unit="years" value={s.H} min={0} max={20} step={1} format={(v) => num(v, 0)} onChange={set('H')} />
          <SliderField label="Initial inflation pi0" unit="percent" value={s.pi0} min={-2} max={10} step={0.5} format={(v) => num(v, 1)} onChange={set('pi0')} />
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-2 space-y-1 text-sm leading-snug text-ink-muted" role="status" aria-live="polite">
        {s.H === 0 ? <p>No policy applied: inflation only decays at the rate θ.</p> : null}
        {s.ubar === s.un && s.H > 0 ? <p>ū equals the natural rate: the push is zero.</p> : null}
      </div>
      <StatGrid cols={3}>
        <Stat label="Yearly push c = α(u_n − ū)" value={`${num(c, 2)} points`} />
        <Stat label={`Inflation at year ${s.H}`} value={pct(piAtH)} emphasis />
        <Stat label="Inflation at year 20" value={pct(path.pi[20])} />
        <Stat label="Long-run inflation c/(1 − θ)" value={limitText} sub={limit === null && c > 0 ? `c = ${num(c, 2)} points per year` : undefined} />
        <Stat label="Long-run Phillips slope −α/(1 − θ)" value={slope === null ? 'vertical' : num(slope, 2)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── i11-2 ───────────────────────── */

export function I112Fig() {
  const [s, setS] = useState<DisInput>(BASE_DIS)
  const set = (k: keyof DisInput) => (v: number) => setS((q) => ({ ...q, [k]: v }))
  const r = useMemo(() => disinflation(s), [s])
  const years = r.pi.map((_, t) => t)
  const [piLo, piHi] = domainOf([...r.pi, s.gAct], -4, 12)
  const [uLo, uHi] = domainOf(r.u, 0, 12)
  const piPts = years.map((t) => [t, r.pi[t]] as [number, number])
  const uPts = years.map((t) => [t, r.u[t]] as [number, number])
  const bands = useMemo(() => signedBands(uPts, U_NATURAL), [uPts])
  const reset = () => setS(BASE_DIS)
  const label = `Inflation and unemployment for ${DIS_YEARS} years after a disinflation from ${PI_START}% with announced money growth ${num(s.gAnn, 1)}%, credibility ${num(s.c, 2)} and actual money growth ${num(s.gAct, 1)}%. Year 1: expected inflation ${pct(r.piE1)}, inflation ${pct(r.pi[1])}, unemployment ${pct(r.u[1])}. Cumulative excess unemployment ${num(r.cost, 2)} point-years.`
  return (
    <Fig
      id="i11-2"
      number="11.5"
      kind="Interactive"
      title="Inflatia's disinflation laboratory: announcements, credibility and the cost in unemployment."
      note="Wages are set at the start of each year using expected inflation; in year 1 a fraction c of wage setters believe the announcement. The shaded area is the unemployment cost; Theorem 11.5 says its total depends only on year-1 expectations and final inflation."
      evidence="FORMAL MODEL"
    >
      <Panel title="Inflation">
        <ChartPlot x={[-0.5, DIS_YEARS + 0.5]} y={[piLo, piHi]} xTicks={(w) => (w < 380 ? ticks(0, 30, 10) : ticks(0, 30, 5))} yTicks={niceTicks(piLo, piHi, 5)} xFormat={String} yFormat={(v) => `${num(v, 0)}%`} xLabel="year" yLabel="inflation" height={chartH} label={`${label} Upper panel: inflation path, with a dashed line at long-run inflation ${pct(s.gAct)}.`}>
          {(c: ChartCtx) => (
            <g>
              <HRule c={c} y={0} series="muted" dashed={false} width={1} />
              <HRule c={c} y={s.gAct} series="lib-c3" width={1.75} />
              <ClipBox c={c}>
                <Trace pts={piPts} c={c} series="lib-c1" width={2.5} />
              </ClipBox>
              <ChartMarker c={c} at={[1, r.pi[1]]} series="lib-c1" size={4.5} />
              <Lbl c={c} at={[DIS_YEARS + 0.5, s.gAct]} dx={-4} dy={s.gAct > (piLo + piHi) / 2 ? 15 : -7} anchor="end" size={11} series="lib-c3" bold>
                {narrow(c, 380) ? 'g' : 'money growth g'}
              </Lbl>
            </g>
          )}
        </ChartPlot>
      </Panel>
      <div className="mt-4" />
      <Panel title="Unemployment">
        <ChartPlot x={[-0.5, DIS_YEARS + 0.5]} y={[uLo, uHi]} xTicks={(w) => (w < 380 ? ticks(0, 30, 10) : ticks(0, 30, 5))} yTicks={niceTicks(uLo, uHi, 5)} xFormat={String} yFormat={(v) => `${num(v, 0)}%`} xLabel="year" yLabel="unemployment" height={chartH} label={`Lower panel: unemployment path against the natural rate ${U_NATURAL}% (dashed). Shaded: excess unemployment above the natural rate, and below it. Signed total ${num(r.cost, 2)} point-years.`}>
          {(c: ChartCtx) => (
            <g>
              {bands.above.map((poly, n) => (
                <Area key={`a${n}`} pts={poly} c={c} fill={ACCENT} opacity={0.28} />
              ))}
              {bands.below.map((poly, n) => (
                <Area key={`b${n}`} pts={poly} c={c} series="lib-c3" opacity={0.3} />
              ))}
              <HRule c={c} y={U_NATURAL} series="lib-c4" width={1.75} />
              <ClipBox c={c}>
                <Trace pts={uPts} c={c} series="lib-c2" width={2.5} />
              </ClipBox>
              <ChartMarker c={c} at={[1, r.u[1]]} series="lib-c2" size={4.5} />
              <Lbl c={c} at={[DIS_YEARS + 0.5, U_NATURAL]} dx={-4} dy={-7} anchor="end" size={11} series="lib-c4" bold>
                {narrow(c, 380) ? 'u_n' : `u_n = ${U_NATURAL}%`}
              </Lbl>
            </g>
          )}
        </ChartPlot>
      </Panel>
      <Key
        items={[
          { series: 'lib-c1', text: 'Inflation' },
          { series: 'lib-c3', text: 'Long-run inflation = actual money growth (upper); area under u_n (lower)' },
          { series: 'lib-c2', text: 'Unemployment' },
          { series: 'lib-c4', text: 'Natural rate u_n = 7%' },
        ]}
      />
      <p className="mt-1 text-sm leading-snug text-ink-muted">
        <span aria-hidden="true" className="inline-block h-2.5 w-2.5 align-middle" style={{ background: ACCENT, opacity: 0.5 }} /> shaded above u_n: unemployment cost. Below u_n (second shading): a boom.
      </p>
      <div className="mt-4 space-y-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Scenario presets">
          {SCENARIOS.map((sc, n) => (
            <ActionButton key={sc.name} onClick={() => setS((q) => ({ ...q, gAnn: sc.gAnn, c: sc.c, gAct: sc.gAct }))}>
              {`(${['i', 'ii', 'iii', 'iv'][n]}) ${sc.name}`}
            </ActionButton>
          ))}
        </div>
        <ControlGrid>
          <SliderField label="Announced money growth g_ann" unit="percent" value={s.gAnn} min={0} max={15} step={0.5} format={(v) => num(v, 1)} onChange={set('gAnn')} />
          <SliderField label="Credibility c" value={s.c} min={0} max={1} step={0.05} format={(v) => num(v, 2)} onChange={set('c')} />
          <SliderField label="Actual money growth g_act" unit="percent" value={s.gAct} min={0} max={15} step={0.5} format={(v) => num(v, 1)} onChange={set('gAct')} />
          <SliderField label="Slope alpha" value={s.alpha} min={0.2} max={1.5} step={0.05} format={(v) => num(v, 2)} onChange={set('alpha')} />
          <SliderField label="Okun coefficient beta" value={s.beta} min={0.1} max={0.6} step={0.05} format={(v) => num(v, 2)} onChange={set('beta')} />
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      {r.outOfRange ? (
        <p className="mt-2 text-sm leading-snug" role="status" style={{ color: ACCENT }}>
          The linear model has left the range of meaningful unemployment rates; reduce the money-growth surprise or beta
        </p>
      ) : null}
      <StatGrid cols={3}>
        <Stat label="Year-1 expected inflation" value={pct(r.piE1)} />
        <Stat label="Year-1 inflation" value={pct(r.pi[1])} />
        <Stat label="Year-1 unemployment" value={pct(r.u[1])} />
        <Stat label="Cumulative excess unemployment, years 1–30" value={`${num(r.cost, 2)} point-years`} emphasis />
        <Stat label="Theorem 11.5 prediction (πe₁ − π₃₀)/α" value={`${num(r.predicted, 2)} point-years`} />
        <Stat label="Long-run cost (πe₁ − g_act)/α" value={`${num(r.longRun, 2)} point-years`} sub={r.notReached ? 'not reached within 30 years' : undefined} />
      </StatGrid>
    </Fig>
  )
}
