import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, StrictSliderField } from '@/components/library/viz-kit'
import { Area, Dot, Fig, HRule, Key, Lbl, Lines, Panel, PanelGrid, Reading, RectArea, Seg, Trace, VRule, fixed, thin, ticks } from './shared'
import {
  CONVERGENCE_TOL,
  DW_BOUNDS,
  F81_EPS,
  F82_RHOS,
  I81_DEFAULT,
  I81_N_RANGE,
  I81_RHO_RANGE,
  MAX_ROUNDS,
  ar1Series,
  coverageText,
  exampleOls,
  f82Response,
  iterationPath,
  lag1Autocorr,
  ratioVerdict,
  rhoGrid,
  sideRuns,
  slopeError,
  type Design,
  type Method,
  type Path,
} from './math-ch08'

export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81Fig />
    case 'i8-1':
      return <I81Fig />
    case 'f8-2':
      return <F82Fig />
    case 'i8-2':
      return <I82Fig />
    case 'f8-3':
      return <F83Fig />
    default:
      return null
  }
}

/* ───────── f8-1 ───────── */

function ErrorPanel({ u, series, name, runs }: { u: number[]; series: 'lib-c1' | 'lib-c2'; name: string; runs: ReturnType<typeof sideRuns> }) {
  const r1 = lag1Autocorr(u)
  const pts = u.map((v, i) => [i + 1, v] as [number, number])
  return (
    <ChartPlot
      x={[0.5, 30.5]}
      y={[-3, 3]}
      xTicks={(w) => thin([1, 5, 10, 15, 20, 25, 30], w, 340)}
      yTicks={ticks(-3, 3, 1)}
      yFormat={(v) => fixed(v, 0)}
      xLabel="Period t"
      yLabel="Error u"
      height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.62)))}
      label={`${name}: thirty errors between ${fixed(Math.min(...u), 1)} and ${fixed(Math.max(...u), 1)}; sample lag-1 autocorrelation ${fixed(r1, 2)}.${runs.length ? ` Runs of five or more periods on one side of zero: ${runs.map((r) => `${r.sign > 0 ? 'above' : 'below'} zero for t = ${r.from} to ${r.to}`).join('; ')}.` : ''}`}
    >
      {(c) => (
        <g>
          {runs.map((r) => (
            <RectArea key={r.from} c={c} x0={r.from - 0.5} x1={r.to + 0.5} y0={-3} y1={3} series={r.sign > 0 ? 'lib-c2' : 'muted'} opacity={0.14} />
          ))}
          <HRule c={c} y={0} series="muted" dashed={false} width={1.5} />
          <Trace pts={pts} c={c} series={series} width={1.25} />
          {pts.map((p, i) => (
            <Dot key={i} c={c} at={p} r={3} series={series} />
          ))}
          <Lbl c={c} at={[30.5, 3]} dx={-4} dy={14} anchor="end" size={11} bold>
            r₁ = {fixed(r1, 2)}
          </Lbl>
        </g>
      )}
    </ChartPlot>
  )
}

function F81Fig() {
  const right = useMemo(() => ar1Series(F81_EPS, 0.8), [])
  const runs = useMemo(() => sideRuns(right), [right])
  return (
    <Fig
      id="f8-1"
      number="8.1"
      title="The same thirty shocks, with and without memory: independent errors on the left, AR(1) errors with rho = 0.8 on the right."
      note="Both panels use the same thirty shocks. On the left each period's error is the shock; on the right each error is 0.8 times the previous error plus the shock. The memory makes the right series wander in long waves."
    >
      <PanelGrid>
        <Panel title="Independent errors (ρ = 0)">
          <ErrorPanel u={F81_EPS} series="lib-c1" name="Independent errors" runs={[]} />
        </Panel>
        <Panel title="AR(1) errors (ρ = 0.8)">
          <ErrorPanel u={right} series="lib-c2" name="AR(1) errors with rho = 0.8" runs={runs} />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Independent errors u = ε' },
          { series: 'lib-c2', text: 'AR(1) errors u = 0.8 × previous u + ε' },
        ]}
      />
      <Reading items={['Right panel: coloured band = stays above zero for 5 or more periods (t = 5 to 11 and t = 18 to 30); grey band = stays below zero (t = 12 to 17). r₁ is the sample lag-1 autocorrelation.']} />
    </Fig>
  )
}

/* ───────── f8-2 ───────── */

function F82Fig() {
  const hs = Array.from({ length: 12 }, (_, h) => h)
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  return (
    <Fig
      id="f8-2"
      number="8.3"
      title="How long one shock lasts in the error for rho = 0.5, 1 and 1.1."
      note="The horizontal axis is time since a single unit shock; the vertical axis is how much of that shock is still present in the error. Only the series with rho below 1 settles back to zero, which is what makes the process stationary."
    >
      <ChartPlot
        x={[-0.3, 11.5]}
        y={[0, 3.2]}
        xTicks={(w) => thin(ticks(0, 11, 1), w, 420)}
        yTicks={ticks(0, 3, 0.5)}
        yFormat={(v) => fixed(v, 1)}
        xLabel="Periods since the shock h"
        yLabel="Response u_h = ρ^h"
        height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.7)))}
        label="Response of the error to a unit shock at h = 0 for rho = 0.5 (fades to 0.0005 at h = 11), rho = 1 (stays at 1) and rho = 1.1 (grows to 2.85 at h = 11)."
      >
        {(c) => (
          <g>
            <HRule c={c} y={1} series="muted" width={1.25} />
            {F82_RHOS.map((rho, k) => (
              <g key={rho}>
                <Trace pts={hs.map((h) => [h, f82Response(rho, h)] as [number, number])} c={c} series={series[k]} width={2.25} />
                {hs.map((h) => (
                  <Dot key={h} c={c} at={[h, f82Response(rho, h)]} r={3.5} series={series[k]} />
                ))}
              </g>
            ))}
            <Lbl c={c} at={[11, f82Response(1.1, 11)]} dx={-8} dy={-9} anchor="end" size={11} series="lib-c3" bold>
              {fixed(f82Response(1.1, 11), 2)}
            </Lbl>
            <Lbl c={c} at={[1, 0.5]} dx={8} dy={-6} size={11} series="lib-c1" bold>
              0.5
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'ρ = 0.5: fades' },
          { series: 'lib-c2', text: 'ρ = 1: permanent (random walk)' },
          { series: 'lib-c3', text: 'ρ = 1.1: explodes' },
        ]}
      />
    </Fig>
  )
}

/* ───────── i8-1 ───────── */

const I81_MESSAGE = 'Enter n from 10 to 200 and rho from -0.9 to 0.9.'

function I81Fig() {
  const D = I81_DEFAULT
  const [n, setN] = useState<number>(D.n)
  const [rho, setRho] = useState<number>(D.rho)
  const [design, setDesign] = useState<Design>(D.design)
  const grid = useMemo(() => rhoGrid().map((r) => ({ rho: r, ...slopeError(n, r, design) })), [n, design])
  const now = slopeError(n, rho, design)
  const verdict = ratioVerdict(now.ratio)
  const top = Math.max(...grid.map((g) => Math.max(g.trueSd, g.reportedSe))) * 1.08
  const sdTicks = niceTicks(0, top, 4).filter((v) => v <= top)
  const yMax = sdTicks[sdTicks.length - 1] >= top * 0.98 ? sdTicks[sdTicks.length - 1] : top
  const reset = () => {
    setN(D.n)
    setRho(D.rho)
    setDesign(D.design)
  }
  return (
    <Fig
      id="i8-1"
      number="8.2"
      kind="Interactive"
      title="How wrong is the printed standard error? Exact variance of the OLS slope under AR(1) errors."
      note="The curves use exact formulas (no simulation). The reported SE is what a regression program prints on average; the true SD is what the slope actually varies by across samples."
    >
      <ControlGrid max={3}>
        <StrictSliderField name="Sample size n" message={I81_MESSAGE} invalidMessage={I81_MESSAGE} label="Sample size n" value={n} min={I81_N_RANGE[0]} max={I81_N_RANGE[1]} step={1} unit="observations" onChange={setN} format={(v) => String(v)} />
        <StrictSliderField name="Error autocorrelation ρ" message={I81_MESSAGE} invalidMessage={I81_MESSAGE} label="Error autocorrelation ρ" value={rho} min={I81_RHO_RANGE[0]} max={I81_RHO_RANGE[1]} step={0.05} onChange={setRho} format={(v) => fixed(v, 2)} />
        <div className="grid content-start gap-2">
          <span className="text-sm leading-snug text-ink">Regressor design</span>
          <Toggle
            label="Regressor design"
            value={design}
            onChange={(v) => setDesign(v as Design)}
            options={[
              { value: 'trend', label: 'Trend' },
              { value: 'alternating', label: 'Alternating' },
            ]}
          />
        </div>
      </ControlGrid>
      <ButtonRow label="Reset">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-6">
        <PanelGrid>
          <Panel title="Slope SD against ρ">
            <ChartPlot
              x={[-0.9, 0.9]}
              y={[0, yMax]}
              xTicks={(w) => (w < 340 ? [-0.9, 0, 0.9] : [-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9])}
              xFormat={(v) => fixed(v, 1)}
              yTicks={sdTicks.length > 1 ? sdTicks : [0, yMax]}
              yFormat={(v) => fixed(v, 3)}
              xLabel="Error autocorrelation ρ"
              yLabel="Standard deviation"
              height={(w) => Math.round(Math.min(360, Math.max(280, w * 0.7)))}
              label={`True SD of the slope and reported standard error against rho from −0.9 to 0.9 for n = ${n}, ${design} regressor. At rho = ${fixed(rho, 2)}: true SD ${fixed(now.trueSd, 4)}, reported SE ${fixed(now.reportedSe, 4)}.`}
            >
              {(c) => (
                <g>
                  <VRule c={c} x={rho} series="muted" width={1.25} />
                  <Trace pts={grid.map((g) => [g.rho, g.trueSd] as [number, number])} c={c} series="lib-c1" width={2.5} />
                  <Trace pts={grid.map((g) => [g.rho, g.reportedSe] as [number, number])} c={c} series="lib-c2" width={2.5} />
                  <Dot c={c} at={[rho, now.trueSd]} r={5} series="lib-c1" />
                  <Dot c={c} at={[rho, now.reportedSe]} r={5} series="lib-c2" />
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Coverage of the nominal 95 % interval">
            <ChartPlot
              x={[-0.9, 0.9]}
              y={[0, 1]}
              xTicks={(w) => (w < 340 ? [-0.9, 0, 0.9] : [-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9])}
              xFormat={(v) => fixed(v, 1)}
              yTicks={[0, 0.25, 0.5, 0.75, 1]}
              yFormat={(v) => `${Math.round(v * 100)}%`}
              xLabel="Error autocorrelation ρ"
              yLabel="Actual coverage"
              height={(w) => Math.round(Math.min(360, Math.max(280, w * 0.7)))}
              label={`Actual coverage of the nominal 95 percent interval against rho for n = ${n}, ${design} regressor; at rho = ${fixed(rho, 2)} coverage is ${coverageText(now.coverage)}.`}
            >
              {(c) => (
                <g>
                  <HRule c={c} y={0.95} series="muted" width={1.5} />
                  <VRule c={c} x={rho} series="muted" width={1.25} />
                  <Trace pts={grid.map((g) => [g.rho, g.coverage] as [number, number])} c={c} series="lib-c3" width={2.5} />
                  <Dot c={c} at={[rho, now.coverage]} r={5} series="lib-c3" />
                  <Lbl c={c} at={[-0.9, 0.95]} dx={6} dy={-6} size={11}>
                    95 %
                  </Lbl>
                </g>
              )}
            </ChartPlot>
          </Panel>
        </PanelGrid>
        <Key
          items={[
            { series: 'lib-c1', text: 'True SD of the slope' },
            { series: 'lib-c2', text: 'Reported SE (average)' },
            { series: 'lib-c3', text: 'Coverage of the nominal 95 % interval (dashed line = 95 %)' },
          ]}
        />
      </div>
      <Lines>
        <p className={verdict === 'right' ? '' : 'text-accent'}>
          {verdict === 'large' ? 'Printed standard error is too large: tests are conservative.' : verdict === 'small' ? 'Printed standard error is too small: tests over-reject.' : 'Printed standard error is about right.'}
        </p>
      </Lines>
      <StatGrid cols={4} className="mt-4">
        <Stat label="True SD of the slope" value={fixed(now.trueSd, 4)} />
        <Stat label="Reported SE (average)" value={fixed(now.reportedSe, 4)} />
        <Stat label="Ratio true SD / reported SE" value={fixed(now.ratio, 2)} emphasis />
        <Stat label="Coverage of the nominal 95 % interval" value={coverageText(now.coverage)} emphasis />
      </StatGrid>
    </Fig>
  )
}

/* ───────── f8-3 ───────── */

function F83Fig() {
  const ex = useMemo(() => exampleOls(), [])
  const approx = 2 * (1 - ex.rho)
  const gap = approx - ex.dw
  const { dL, dU } = DW_BOUNDS
  const bands: { lo: number; hi: number; series: 'lib-c2' | 'muted' | 'lib-c3'; text: string; side: 'l' | 'r' }[] = [
    { lo: 0, hi: dL, series: 'lib-c2', text: 'reject (+)', side: 'l' },
    { lo: dL, hi: dU, series: 'muted', text: 'unclear', side: 'l' },
    { lo: dU, hi: 4 - dU, series: 'lib-c3', text: 'do not reject', side: 'l' },
    { lo: 4 - dU, hi: 4 - dL, series: 'muted', text: 'unclear', side: 'r' },
    { lo: 4 - dL, hi: 4, series: 'lib-c2', text: 'reject (−)', side: 'r' },
  ]
  const lines: { v: number; text: string; side: 'l' | 'r' }[] = [
    { v: dL, text: 'd_L', side: 'r' },
    { v: dU, text: 'd_U', side: 'r' },
    { v: 4 - dU, text: '4 − d_U', side: 'l' },
    { v: 4 - dL, text: '4 − d_L', side: 'l' },
  ]
  return (
    <Fig
      id="f8-3"
      number="8.5"
      title="The Durbin-Watson statistic as a function of the estimated autocorrelation, with the decision regions for n = 15."
      note="The horizontal axis is the estimated autocorrelation of the residuals and the vertical axis the Durbin-Watson statistic. The bands are the 5 percent decision regions for 15 observations and one regressor; in the two grey bands the test is inconclusive."
    >
      <ChartPlot
        x={[-1, 1]}
        y={[0, 4]}
        xTicks={[-1, -0.5, 0, 0.5, 1]}
        xFormat={(v) => fixed(v, 1)}
        yTicks={ticks(0, 4, 0.5)}
        yFormat={(v) => fixed(v, 1)}
        xLabel="Estimated autocorrelation ρ̂"
        yLabel="Durbin–Watson statistic DW"
        height={(w) => Math.round(Math.min(440, Math.max(340, w * 0.85)))}
        label={`Durbin-Watson statistic DW = 2(1 − rho-hat) from (−1, 4) to (1, 0), with 5 percent decision regions for n = 15 and one regressor: reject for positive autocorrelation below ${dL}, inconclusive from ${dL} to ${dU}, do not reject from ${dU} to ${fixed(4 - dU, 2)}, inconclusive from ${fixed(4 - dU, 2)} to ${fixed(4 - dL, 2)}, reject for negative autocorrelation above ${fixed(4 - dL, 2)}. Worked example: rho-hat ${fixed(ex.rho, 4)}, exact DW ${fixed(ex.dw, 3)}, approximation ${fixed(approx, 3)}.`}
      >
        {(c) => (
          <g>
            {bands.map((b) => (
              <RectArea key={b.lo} c={c} x0={-1} x1={1} y0={b.lo} y1={b.hi} series={b.series} opacity={b.series === 'muted' ? 0.18 : 0.16} />
            ))}
            {lines.map((l) => (
              <HRule key={l.v} c={c} y={l.v} series="muted" width={1.25} />
            ))}
            {lines.map((l) => (
              <Lbl key={`t${l.v}`} c={c} at={[l.side === 'r' ? 1 : -1, l.v]} dx={l.side === 'r' ? -4 : 4} dy={-4} anchor={l.side === 'r' ? 'end' : 'start'} size={11}>
                {l.text}
              </Lbl>
            ))}
            {bands.map((b) => (
              <Lbl key={`b${b.lo}`} c={c} at={[b.side === 'r' ? 1 : -1, (b.lo + b.hi) / 2]} dx={b.side === 'r' ? -4 : 4} dy={4} anchor={b.side === 'r' ? 'end' : 'start'} size={11} bold>
                {b.text}
              </Lbl>
            ))}
            <Trace pts={[[-1, 4], [1, 0]]} c={c} series="lib-c1" width={2.75} />
            <Seg c={c} a={[ex.rho, ex.dw]} b={[ex.rho, approx]} series="lib-ink" width={1.5} />
            <Dot c={c} at={[ex.rho, approx]} r={5.5} series="lib-c1" hollow />
            <Dot c={c} at={[ex.rho, ex.dw]} r={5.5} series="lib-c3" />
            <Lbl c={c} at={[ex.rho, (ex.dw + approx) / 2]} dx={-9} dy={4} anchor="end" size={11} bold>
              end-term gap {fixed(gap, 3)}
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'DW = 2(1 − ρ̂) (approximation)' },
          { series: 'lib-c3', text: 'Worked example (exact DW)' },
        ]}
      />
      <Reading items={[`Worked example: ρ̂ = ${fixed(ex.rho, 4)}, exact DW = ${fixed(ex.dw, 3)} (filled marker); the approximation 2(1 − ${fixed(ex.rho, 4)}) = ${fixed(approx, 3)} (open marker on the line). Bands: reject (+) below ${dL}; unclear ${dL} to ${dU}; do not reject ${dU} to ${fixed(4 - dU, 2)}; unclear ${fixed(4 - dU, 2)} to ${fixed(4 - dL, 2)}; reject (−) above ${fixed(4 - dL, 2)}.`]} />
    </Fig>
  )
}

/* ───────── i8-2 ───────── */

const METHOD_NAME: Record<Method, string> = { co: 'Cochrane–Orcutt', pw: 'Prais–Winsten' }
type MethodChoice = Method | 'both'

function RoundTable({ method, path, k }: { method: Method; path: Path; k: number }) {
  const first = Math.max(0, k - 11)
  const rows = path.rounds.slice(first, k + 1)
  return (
    <div className="mt-3 overflow-x-auto">
      <table className="w-full min-w-[22rem] text-left text-sm text-ink-muted">
        <caption className="pb-1 text-left text-sm text-ink">
          {METHOD_NAME[method]}
          {first > 0 ? ` (rounds ${first} to ${k})` : ''}
        </caption>
        <thead>
          <tr className="border-b border-line">
            {['Round', 'ρ used', 'α', 'β', 'se(β)', 'new ρ'].map((h) => (
              <th key={h} scope="col" className="py-1 pr-3 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.round} aria-current={r.round === k ? 'true' : undefined} className={r.round === k ? 'bg-paper-sunken font-medium text-ink' : ''}>
              <th scope="row" className="py-1 pr-3 font-medium">
                {r.round}
              </th>
              <td className="pr-3 font-mono">{r.rhoUsed === null ? '—' : fixed(r.rhoUsed, 4)}</td>
              <td className="pr-3 font-mono">{fixed(r.alpha, 4)}</td>
              <td className="pr-3 font-mono">{fixed(r.beta, 4)}</td>
              <td className="pr-3 font-mono">{fixed(r.se, 4)}</td>
              <td className="pr-3 font-mono">{fixed(r.rhoNew, 4)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function I82Fig() {
  const [choice, setChoice] = useState<MethodChoice>('both')
  const [k, setK] = useState(0)
  const paths = useMemo<Record<Method, Path>>(() => ({ co: iterationPath('co'), pw: iterationPath('pw') }), [])
  const ols = useMemo(() => exampleOls(), [])
  const methods: Method[] = choice === 'both' ? ['co', 'pw'] : [choice]
  const limit = Math.min(...methods.map((m) => paths[m].rounds.length - 1))
  const invalid = methods.some((m) => paths[m].invalidAt !== null && paths[m].invalidAt! <= k + 1 && k >= paths[m].rounds.length - 1)
  const allConverged = methods.every((m) => paths[m].converged !== null && paths[m].converged! <= k)
  const convergeAt = (): number => {
    const target = Math.max(...methods.map((m) => paths[m].converged ?? paths[m].rounds.length - 1))
    return Math.min(target, limit, MAX_ROUNDS)
  }
  const xMax = Math.max(12, k)
  const rhoVals = methods.flatMap((m) => paths[m].rounds.slice(0, xMax + 1).map((r) => r.rhoNew))
  const betaVals = methods.flatMap((m) => paths[m].rounds.slice(0, xMax + 1).flatMap((r) => [r.beta - r.se, r.beta + r.se]))
  betaVals.push(ols.beta)
  const rLo = Math.min(...rhoVals)
  const rHi = Math.max(...rhoVals)
  const rPad = Math.max(0.01, (rHi - rLo) * 0.15)
  const bLo = Math.min(...betaVals)
  const bHi = Math.max(...betaVals)
  const bPad = Math.max(0.01, (bHi - bLo) * 0.1)
  const rhoRange: [number, number] = [rLo - rPad, rHi + rPad]
  const betaRange: [number, number] = [bLo - bPad, bHi + bPad]
  const xTicks = (w: number) => thin(ticks(0, xMax, xMax <= 12 ? 1 : xMax <= 30 ? 5 : 10), w, 380)
  const colour = { co: 'lib-c1', pw: 'lib-c2' } as const
  const show = (m: Method) => methods.includes(m)
  const reset = () => {
    setK(0)
    setChoice('both')
  }
  return (
    <Fig
      id="i8-2"
      number="8.4"
      kind="Interactive"
      title="Iterate quasi-differenced GLS on the fifteen-observation example and watch rho, the slope and its standard error settle."
      note="Each round uses the previous coefficient estimates to compute original-equation residuals and update rho. The two methods differ only in whether the first observation is kept (rescaled by the square root of 1 minus rho squared)."
    >
      <ControlGrid max={2}>
        <div className="grid content-start gap-2">
          <span className="text-sm leading-snug text-ink">Method</span>
          <Toggle
            label="Method"
            value={choice}
            onChange={(v) => setChoice(v as MethodChoice)}
            options={[
              { value: 'co', label: 'Cochrane-Orcutt (drop first observation)' },
              { value: 'pw', label: 'Prais-Winsten (keep first)' },
              { value: 'both', label: 'Both' },
            ]}
          />
        </div>
        <p className="self-end text-sm text-ink" aria-live="polite">
          Round number: <span className="font-mono">{k}</span>
        </p>
      </ControlGrid>
      <ButtonRow label="Iteration">
        <ActionButton onClick={() => setK((v) => Math.min(v + 1, limit, MAX_ROUNDS))} disabled={k >= limit || k >= MAX_ROUNDS}>
          Step
        </ActionButton>
        <ActionButton onClick={() => setK(convergeAt())} disabled={allConverged && k >= convergeAt()}>
          Run to convergence
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-6">
        <PanelGrid>
          <Panel title="Estimated ρ by round">
            <ChartPlot
              x={[-0.3, xMax + 0.3]}
              y={rhoRange}
              xTicks={xTicks}
              xFormat={(v) => String(v)}
              yTicks={niceTicks(rhoRange[0], rhoRange[1], 4).filter((v) => v >= rhoRange[0] && v <= rhoRange[1])}
              yFormat={(v) => fixed(v, 2)}
              xLabel="Round"
              yLabel="Estimated ρ"
              height={(w) => Math.round(Math.min(340, Math.max(270, w * 0.7)))}
              label={`Estimate of rho by round 0 to ${k}. ${methods.map((m) => `${METHOD_NAME[m]} ${paths[m].rounds[k] ? fixed(paths[m].rounds[k].rhoNew, 4) : '—'}`).join('; ')}.`}
            >
              {(c) => (
                <g>
                  <VRule c={c} x={k} series="muted" dotted width={1.5} />
                  {methods.map((m) => {
                    const pts = paths[m].rounds.slice(0, k + 1).map((r) => [r.round, r.rhoNew] as [number, number])
                    return (
                      <g key={m}>
                        <Trace pts={pts} c={c} series={colour[m]} width={2.25} />
                        {pts.map((p, i) => (
                          <Dot key={i} c={c} at={p} r={i === k ? 5.5 : 3.5} series={colour[m]} />
                        ))}
                      </g>
                    )
                  })}
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Slope β by round, with ± se(β)">
            <ChartPlot
              x={[-0.3, xMax + 0.3]}
              y={betaRange}
              xTicks={xTicks}
              xFormat={(v) => String(v)}
              yTicks={niceTicks(betaRange[0], betaRange[1], 4).filter((v) => v >= betaRange[0] && v <= betaRange[1])}
              yFormat={(v) => fixed(v, 2)}
              xLabel="Round"
              yLabel="Slope β"
              height={(w) => Math.round(Math.min(340, Math.max(270, w * 0.7)))}
              label={`Slope estimate by round 0 to ${k} with a band of plus or minus one standard error; OLS slope ${fixed(ols.beta, 4)} dashed. ${methods.map((m) => `${METHOD_NAME[m]} ${paths[m].rounds[k] ? `${fixed(paths[m].rounds[k].beta, 4)} (se ${fixed(paths[m].rounds[k].se, 4)})` : '—'}`).join('; ')}.`}
            >
              {(c) => (
                <g>
                  <HRule c={c} y={ols.beta} series="lib-c3" width={2} />
                  <VRule c={c} x={k} series="muted" dotted width={1.5} />
                  {methods.map((m) => {
                    const rs = paths[m].rounds.slice(0, k + 1)
                    const band: [number, number][] = [...rs.map((r) => [r.round, r.beta + r.se] as [number, number]), ...rs.map((r) => [r.round, r.beta - r.se] as [number, number]).reverse()]
                    const pts = rs.map((r) => [r.round, r.beta] as [number, number])
                    return (
                      <g key={m}>
                        {rs.length > 1 ? <Area pts={band} c={c} series={colour[m]} opacity={0.14} /> : null}
                        <Trace pts={pts} c={c} series={colour[m]} width={2.25} />
                        {pts.map((p, i) => (
                          <Dot key={i} c={c} at={p} r={i === k ? 5.5 : 3.5} series={colour[m]} />
                        ))}
                      </g>
                    )
                  })}
                </g>
              )}
            </ChartPlot>
          </Panel>
        </PanelGrid>
        <Key
          items={[
            ...(show('co') ? [{ series: 'lib-c1' as const, text: 'Cochrane–Orcutt' }] : []),
            ...(show('pw') ? [{ series: 'lib-c2' as const, text: 'Prais–Winsten' }] : []),
            { series: 'lib-c3', text: `OLS slope ${fixed(ols.beta, 4)} (dashed in the right panel)` },
          ]}
        />
      </div>
      <Lines>
        {invalid ? <p className="text-accent">rho is not below 1: stationary AR(1) model not valid for these data.</p> : null}
        {!invalid && allConverged ? <p>Converged: rho changed by less than {CONVERGENCE_TOL.toFixed(5)}.</p> : null}
      </Lines>
      <StatGrid cols={4} className="mt-4">
        {methods.flatMap((m) => {
          const r = paths[m].rounds[k]
          const tag = choice === 'both' ? `${m === 'co' ? 'C-O' : 'P-W'} ` : ''
          return r
            ? [
                <Stat key={`${m}r`} label={`${tag}ρ`} value={fixed(r.rhoNew, 4)} />,
                <Stat key={`${m}a`} label={`${tag}α`} value={fixed(r.alpha, 4)} />,
                <Stat key={`${m}b`} label={`${tag}β`} value={fixed(r.beta, 4)} emphasis />,
                <Stat key={`${m}s`} label={`${tag}se(β)`} value={fixed(r.se, 4)} />,
              ]
            : []
        })}
      </StatGrid>
      {methods.map((m) => (
        <RoundTable key={m} method={m} path={paths[m]} k={Math.min(k, paths[m].rounds.length - 1)} />
      ))}
    </Fig>
  )
}
