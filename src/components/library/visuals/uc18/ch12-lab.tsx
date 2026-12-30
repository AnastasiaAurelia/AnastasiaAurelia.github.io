import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { StackBars } from './bars'
import { ACCENT, Area, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Panel, PanelGrid, Trace, VRule, narrow, pnum as num, psnum as snum, sample, ticks } from './shared'
import { BASE_YIELDS, marshallLerner, netExports, nxSlope, yieldImplied, type Yields } from './math-ch12'
import { signedBands } from './math-ch11'

/* ───────────────────────── i12-1 ───────────────────────── */

const BASE_ML = { xi: 0.7, m: 0.5, d: 10 }

export function I121Fig() {
  const [s, setS] = useState(BASE_ML)
  const set = (k: keyof typeof BASE_ML) => (v: number) => setS((q) => ({ ...q, [k]: v }))
  const eps = 1 - s.d / 100
  const sum = s.xi + s.m
  const status = marshallLerner(s.xi, s.m)
  const slope = nxSlope(s.xi, s.m)
  const nx = netExports(eps, s.xi, s.m) ?? 0
  const pts = useMemo(() => sample((e) => netExports(e, s.xi, s.m) ?? NaN, 0.7, 1.3, 120), [s.xi, s.m])
  const ys = pts.map(([, y]) => y)
  const lo = Math.min(0, ...ys)
  const hi = Math.max(0, ...ys)
  const pad = Math.max(1, (hi - lo) * 0.1)
  const dom: [number, number] = [lo - pad, hi + pad]
  const bands = useMemo(() => signedBands(pts, 0), [pts])
  const reset = () => setS(BASE_ML)
  const statusText = status === 'holds' ? 'holds' : status === 'fails' ? 'fails' : 'borderline'
  return (
    <Fig
      id="i12-1"
      number="12.5"
      kind="Interactive"
      title="How big a real depreciation does it take to improve trade?"
      note="Trade is balanced at ε = 1. The sign of the slope there is set by whether ξ + m exceeds 1; the curve shows the exact effect of a larger move."
    >
      <ChartPlot
        x={[0.7, 1.3]}
        y={dom}
        xTicks={(w) => (w < 380 ? [0.7, 1, 1.3] : ticks(0.7, 1.3, 0.1))}
        yTicks={niceTicks(dom[0], dom[1], 5)}
        xFormat={(v) => num(v, 1)}
        yFormat={(v) => num(v, 0)}
        xLabel="real exchange rate ε"
        yLabel="net exports NX"
        height={(w) => Math.round(Math.min(400, Math.max(290, w * 0.65)))}
        label={`Net exports NX(ε) = 100 ε^(−${num(s.xi, 2)}) − 100 ε^(${num(s.m, 2)} − 1) for ε from 0.70 to 1.30, zero at ε = 1. At the chosen real depreciation of ${s.d}% (ε = ${num(eps, 2)}) NX = ${snum(nx, 2)}. The tangent at ε = 1 has slope ${num(slope, 2)}. Marshall-Lerner ${statusText}.`}
      >
        {(c: ChartCtx) => (
          <g>
            {bands.above.map((poly, n) => (
              <Area key={n} pts={poly} c={c} series="lib-c2" opacity={0.18} />
            ))}
            <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
            <VRule c={c} x={1} series="lib-c4" width={1.25} />
            <ClipBox c={c}>
              <Trace pts={[[0.7, slope * (0.7 - 1)], [1.3, slope * (1.3 - 1)]]} c={c} series="lib-c3" width={2} dashed />
              <Trace pts={pts} c={c} series="lib-c1" width={2.75} />
            </ClipBox>
            <ChartMarker c={c} at={[eps, nx]} series="lib-c2" size={6.5} />
            <Lbl c={c} at={[eps, nx]} dx={eps > 1.1 ? -9 : 9} dy={nx > 0 ? -10 : 17} anchor={eps > 1.1 ? 'end' : 'start'} size={11} series="lib-c2" bold>
              {`ε = ${num(eps, 2)}: ${snum(nx, 2)}`}
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'NX(ε) = 100 ε^(−ξ) − 100 ε^(m−1)' },
          { series: 'lib-c2', text: 'Chosen real depreciation (marker); shaded: NX positive' },
          { series: 'lib-c3', text: 'Tangent at ε = 1, slope 100 (1 − ξ − m) (dashed)' },
        ]}
      />
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <SliderField label="Export elasticity xi" value={s.xi} min={0} max={2} step={0.05} format={(v) => num(v, 2)} onChange={set('xi')} />
          <SliderField label="Import elasticity m" value={s.m} min={0} max={2} step={0.05} format={(v) => num(v, 2)} onChange={set('m')} />
          <SliderField label="Real depreciation d" unit="percent" value={s.d} min={0} max={25} step={1} format={(v) => num(v, 0)} onChange={set('d')} />
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-2 text-sm leading-snug" role="status" aria-live="polite" style={status === 'fails' ? { color: ACCENT } : undefined}>
        {status === 'borderline' ? 'borderline: slope zero, depreciation has no first-order effect' : status === 'holds' ? 'Marshall-Lerner holds: a real depreciation raises net exports near ε = 1.' : 'Marshall-Lerner fails: a real depreciation lowers net exports near ε = 1.'}
      </div>
      <StatGrid cols={4}>
        <Stat label="Elasticity sum ξ + m" value={num(sum, 2)} />
        <Stat label="Marshall-Lerner" value={statusText} emphasis />
        <Stat label={`NX at ε = ${num(eps, 2)}`} value={snum(nx, 2)} />
        <Stat label="Slope 100 (1 − ξ − m)" value={num(slope, 2)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── i12-2 ───────────────────────── */

const RATE_MSG = 'rate must exceed -90% (this slider covers 0% to 10%)'

export function I122Fig() {
  const [y, setY] = useState<Yields>(BASE_YIELDS)
  const set = (k: keyof Yields) => (v: number) => setY((q) => ({ ...q, [k]: v }))
  const r = yieldImplied(y)
  const reset = () => setY(BASE_YIELDS)
  const pct = (v: number) => `${snum(v * 100, 2)}%`
  const rate = (label: string, k: 'i1' | 'i1s' | 'y2' | 'y2s') => <StrictSliderField name={label} label={label} unit="%" inputScale={100} value={y[k]} min={0} max={0.1} step={0.001} format={(v) => num(v * 100, 1)} message={RATE_MSG} onChange={set(k)} />
  return (
    <Fig
      id="i12-2"
      number="12.7"
      kind="Interactive"
      title="What expected exchange rates are hidden in two yield curves?"
      note="UIP over n years links yields to the expected exchange rate: higher foreign yields mean the home currency is expected to appreciate."
    >
      <PanelGrid cols={2}>
        <Panel title="Yield curves">
          <ChartPlot
            x={[0.5, 2.5]}
            y={[0, 10]}
            xTicks={[1, 2]}
            yTicks={ticks(0, 10, 2)}
            xFormat={(v) => `${v} yr`}
            yFormat={(v) => `${v}%`}
            xLabel="maturity"
            yLabel="yield per year"
            height={(w) => Math.round(Math.min(330, Math.max(260, w * 0.8)))}
            label={`Yield curves over one and two years. Home: ${num(y.i1 * 100, 1)}% at one year, ${num(y.y2 * 100, 1)}% at two years. Foreign: ${num(y.i1s * 100, 1)}% and ${num(y.y2s * 100, 1)}%.`}
          >
            {(c: ChartCtx) => (
              <g>
                <Trace pts={[[1, y.i1 * 100], [2, y.y2 * 100]]} c={c} series="lib-c1" width={2.75} />
                <Trace pts={[[1, y.i1s * 100], [2, y.y2s * 100]]} c={c} series="lib-c2" width={2.75} dashed />
                {([[1, y.i1, 'lib-c1'], [2, y.y2, 'lib-c1'], [1, y.i1s, 'lib-c2'], [2, y.y2s, 'lib-c2']] as const).map(([t, v, series], n) => (
                  <ChartMarker key={n} c={c} at={[t, v * 100]} series={series} size={5} />
                ))}
                <Lbl c={c} at={[2, y.y2 * 100]} dx={-8} dy={y.y2 >= y.y2s ? -9 : 17} anchor="end" size={11} series="lib-c1" bold>
                  {narrow(c, 330) ? 'home' : `home ${num(y.y2 * 100, 1)}%`}
                </Lbl>
                <Lbl c={c} at={[2, y.y2s * 100]} dx={-8} dy={y.y2s > y.y2 ? -9 : 17} anchor="end" size={11} series="lib-c2" bold>
                  {narrow(c, 330) ? 'foreign' : `foreign ${num(y.y2s * 100, 1)}%`}
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Expected exchange rate path">
          {r ? (
            <StackBars
              bars={[
                { x: 0, cat: 'Today E0', segs: [{ value: y.E0, series: 'lib-c3', text: num(y.E0, 4) }], top: num(y.E0, 4) },
                { x: 1, cat: 'Year 1 E1e', segs: [{ value: r.E1e, series: 'lib-c3', text: num(r.E1e, 4) }], top: `${num(r.E1e, 4)} (${snum(r.year1 * 100, 2)}%)` },
                { x: 2, cat: 'Year 2 E2e', segs: [{ value: r.E2e, series: 'lib-c3', text: num(r.E2e, 4) }], top: `${num(r.E2e, 4)} (${snum(r.year2 * 100, 2)}%)` },
              ]}
              domain={[-0.6, 2.6]}
              y={[0, Math.max(y.E0, r.E1e, r.E2e) * 1.3]}
              yLabel="foreign units per home unit"
              height={290}
              barW={0.7}
              label={`Expected exchange rate path: today ${num(y.E0, 4)}, year 1 ${num(r.E1e, 4)} (${snum(r.year1 * 100, 2)}%), year 2 ${num(r.E2e, 4)} (${snum(r.year2 * 100, 2)}% in the year, ${snum(r.total * 100, 2)}% in total).`}
            />
          ) : null}
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Home yield curve' },
          { series: 'lib-c2', text: 'Foreign yield curve (dashed)' },
          { series: 'lib-c3', text: 'Expected exchange rate path; percent change in brackets' },
        ]}
      />
      <div className="mt-4 space-y-4">
        <ControlGrid>
          {rate('One-year home rate i1', 'i1')}
          {rate('One-year foreign rate i1*', 'i1s')}
          {rate('Two-year home yield y2', 'y2')}
          {rate('Two-year foreign yield y2*', 'y2s')}
          <SliderField label="Today's exchange rate E0" value={y.E0} min={0.1} max={5} step={0.01} format={(v) => num(v, 2)} onChange={set('E0')} />
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      {r ? (
        <div className="mt-2 text-sm leading-snug" role="status" aria-live="polite" style={r.residual > 1e-9 ? { color: ACCENT } : undefined}>
          {r.residual > 1e-9 ? 'inconsistent inputs: E2e/E1e differs from (1 + f*)/(1 + f)' : '✓ consistency check: E2e/E1e = (1 + f*)/(1 + f)'}
        </div>
      ) : (
        <p className="mt-2 text-sm leading-snug" role="status" style={{ color: ACCENT }}>
          rate must exceed -90%
        </p>
      )}
      {r ? (
        <StatGrid cols={3}>
          <Stat label="Expected rate next year E1e" value={num(r.E1e, 4)} />
          <Stat label="Expected rate in two years E2e" value={num(r.E2e, 4)} emphasis />
          <Stat label="Home currency, year 1" value={`${snum(r.year1 * 100, 2)}%`} />
          <Stat label="Home currency, year 2" value={`${snum(r.year2 * 100, 2)}%`} />
          <Stat label="Home currency, total" value={`${snum(r.total * 100, 2)}%`} emphasis />
          <Stat label="Implied forward rate f (home)" value={pct(r.f).replace('+', '')} />
          <Stat label="Implied forward rate f* (foreign)" value={pct(r.fs).replace('+', '')} />
        </StatGrid>
      ) : null}
    </Fig>
  )
}
