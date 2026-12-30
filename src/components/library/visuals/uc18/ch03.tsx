import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { ACCENT, BalanceColumns, Badge, ChartMarker, ClipBox, Fig, Ghost, HRule, Key, Lbl, OFF, Panel, PanelGrid, Reading, Seg, Trace, VRule, XDrag, narrow, num, sample, ticks, type BCol } from './shared'
import {
  DD_DEFAULT,
  F32_CE,
  F32_LEVELS,
  autarkyPoint,
  autarkyUtility,
  design,
  game,
  indifferenceC2,
  indifferenceRunning,
  resourceC2,
  runBars,
  waitPayoff,
  waitRegions,
  withdrawPayoff,
  type DDParams,
  type Remedy,
} from './math-ch03'

export function Ch03Visual({ id }: { id: string }) {
  switch (id) {
    case 'f3-1':
      return <F31Fig />
    case 'f3-2':
      return <F32Fig />
    case 'f3-3':
      return <F33Fig />
    case 'i3-1':
      return <I31Fig />
    case 'f3-4':
      return <F34Fig />
    case 'i3-2':
      return <I32Fig />
    default:
      return null
  }
}

/* ───────────────────────── f3-1: timeline of the two technologies ───────────────────────── */

function Box({ children, tone, red }: { children: ReactNode; tone?: 'lib-c1' | 'lib-c2'; red?: boolean }) {
  const col = red ? ACCENT : `var(--${tone ?? 'lib-c1'})`
  return (
    <span className="relative z-10 inline-flex min-h-9 min-w-10 items-center justify-center rounded-sm border-2 bg-paper px-2 text-sm font-semibold text-ink" style={{ borderColor: col, background: `color-mix(in oklab, ${col} 18%, var(--color-paper))` }}>
      {children}
    </span>
  )
}

/** A horizontal connector from the centre of this cell for `span` cells, with the arrow tip just before the next box. */
function Link({ span = 1, dashed, tone, label }: { span?: number; dashed?: boolean; tone: 'lib-c1' | 'lib-c2'; label?: string }) {
  return (
    <>
      <span aria-hidden="true" className="absolute left-1/2 top-1/2 z-0 border-t-2" style={{ width: `${span * 100}%`, borderColor: `var(--${tone})`, borderStyle: dashed ? 'dashed' : 'solid' }} />
      <span aria-hidden="true" className="absolute top-1/2 z-0 -translate-y-1/2 text-xs leading-none" style={{ left: `calc(${span * 100 + 50}% - 2.2rem)`, color: `var(--${tone})` }}>
        ▶
      </span>
      {label ? <span className="absolute left-1/2 top-[calc(50%-1.7rem)] z-10 w-full text-center text-sm leading-tight text-ink-muted">{label}</span> : null}
    </>
  )
}

function Cell({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return <div className={`relative flex min-h-16 items-center justify-center ${className}`}>{children}</div>
}

function F31Fig() {
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="Three dates, two technologies: storage is liquid, the long technology pays more but only if you wait."
      note="Each unit invested at t = 0 can be stored (1 at t = 1, and again 1 at t = 2) or put into the long technology (R at t = 2, but only L if liquidated at t = 1). Numbers shown are the chapter's running example, R = 4 and L = 1/4. Agents learn whether they are patient or impatient only at t = 1."
    >
      <div role="group" aria-label="Timeline with three dates. Short technology (storage): 1 at t = 0, 1 at t = 1, 1 at t = 2, stored again 1 for 1. Long technology: 1 at t = 0 becomes R = 4 at t = 2, or only L = 1/4 if liquidated early at t = 1. At t = 0 the endowment of 1 is invested and the type is unknown; at t = 1 the type is revealed privately; at t = 2 patient agents consume." className="text-ink">
        <div className="grid grid-cols-3 border-b-2 border-ink-muted pb-1 text-center">
          {['t = 0', 't = 1', 't = 2'].map((t) => (
            <p key={t} className="label-mono text-ink">
              {t}
            </p>
          ))}
        </div>
        <p className="mt-3 text-sm font-semibold" style={{ color: 'var(--lib-c1)' }}>
          Short technology (storage)
        </p>
        <div className="grid grid-cols-3">
          <Cell>
            <Link tone="lib-c1" />
            <Box tone="lib-c1">1</Box>
          </Cell>
          <Cell>
            <Link tone="lib-c1" dashed label="store again (1 for 1)" />
            <Box tone="lib-c1">1</Box>
          </Cell>
          <Cell>
            <Box tone="lib-c1">1</Box>
          </Cell>
        </div>
        <p className="mt-3 text-sm font-semibold" style={{ color: 'var(--lib-c2)' }}>
          Long technology
        </p>
        <div className="grid grid-cols-3">
          <Cell>
            <Link tone="lib-c2" span={2} />
            <Box tone="lib-c2">1</Box>
          </Cell>
          <Cell>
            <span aria-hidden="true" className="absolute left-1/2 top-1/2 h-1/2 border-l-2 border-dashed" style={{ borderColor: 'var(--lib-c2)' }} />
          </Cell>
          <Cell>
            <Box tone="lib-c2">
              R<span className="ml-1 font-normal text-ink-muted">(= 4)</span>
            </Box>
          </Cell>
        </div>
        <div className="grid grid-cols-3">
          <Cell className="min-h-0" />
          <div className="relative flex flex-col items-center">
            <span aria-hidden="true" className="h-4 border-l-2 border-dashed" style={{ borderColor: 'var(--lib-c2)' }} />
            <Box red>
              L<span className="ml-1 font-normal text-ink-muted">(= 1/4)</span>
            </Box>
            <p className="mt-1 text-center text-sm leading-tight text-ink-muted">liquidate early</p>
          </div>
          <Cell className="min-h-0" />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 border-t-2 border-ink-muted pt-2 text-sm leading-snug text-ink-muted">
          <p>Invest the endowment of 1; type unknown.</p>
          <p>Type revealed privately: impatient (prob. 1 − π) consume now; patient (prob. π) wait.</p>
          <p>Patient agents consume.</p>
        </div>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Storage (short technology)' },
          { series: 'lib-c2', text: 'Long technology; red box: liquidation value L' },
        ]}
      />
      <Reading items={['Solid line: held to maturity. Dashed line: early exit or storing again.']} />
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

function F32Fig() {
  const curve = useMemo(() => sample(autarkyUtility, 0, 1, 200), [])
  return (
    <Fig
      id="f3-2"
      number="3.2"
      title="Alone, Crusoe's expected utility peaks at a small long investment, and still falls short of what a market or a bank delivers."
      note="The curve is the expected utility of an agent on her own who invests I in the long technology (R = 4, L = 1/4, π = 1/2, u(c) = −1/c). It peaks at I = 2/9. The dashed lines show the expected utility of the market and of the optimal bank deposit contract; both lie above the whole curve."
    >
      <ChartPlot
        x={[0, 1]}
        y={[-2.2, -0.4]}
        xTicks={(w) => (w < 380 ? ticks(0, 1, 0.2) : ticks(0, 1, 0.1))}
        yTicks={ticks(-2.2, -0.4, 0.2)}
        yFormat={(v) => num(v, 1)}
        xLabel="Long investment I"
        yLabel="Expected utility U"
        label="Expected utility U of an agent on her own against the long investment I from 0 to 1 (R = 4, L = 1/4, π = 1/2, u = −1/c). The curve is −1 at I = 0, rises to its maximum −0.9 at I = 2/9, is −1 again at I = 1/2 and falls steeply to −2.125 at I = 1. Dashed lines: the market, −0.625 (allocation (1, 4)), and the optimal bank, −0.5625 (allocation (4/3, 8/3)), both above the whole curve. A dotted line at −1 is the narrow bank that stores everything."
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.7)))}
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          return (
            <g>
              <ClipBox c={c}>
                <HRule c={c} y={F32_LEVELS.bank} series="lib-c4" width={2} />
                <HRule c={c} y={F32_LEVELS.market} series="lib-c3" width={2} />
                <HRule c={c} y={F32_LEVELS.narrow} series="muted" dashed={false} dotted width={2} />
                <Trace pts={curve} c={c} series="lib-c1" width={2.75} />
              </ClipBox>
              <Lbl c={c} at={[1, F32_LEVELS.bank]} dx={-4} dy={-7} anchor="end" size={11} series="lib-c4" bold>
                {wide ? 'optimal bank (4/3, 8/3)' : 'bank'}
              </Lbl>
              <Lbl c={c} at={[1, F32_LEVELS.market]} dx={-4} dy={16} anchor="end" size={11} series="lib-c3" bold>
                {wide ? 'market (c1, c2) = (1, 4)' : 'market'}
              </Lbl>
              <Lbl c={c} at={[1, F32_LEVELS.narrow]} dx={-4} dy={-7} anchor="end" size={11}>
                {wide ? 'narrow bank / store everything' : 'narrow'}
              </Lbl>
              <ChartMarker c={c} at={[2 / 9, -0.9]} series="lib-c1" size={5.5} />
              <Lbl c={c} at={[2 / 9, -0.9]} dx={10} dy={20} size={11} series="lib-c1" bold>
                {wide ? 'I^A = 2/9, U = −0.9' : 'max −0.9'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Autarky: U^A(I)' },
          { series: 'lib-c3', text: 'Market, U = −0.625' },
          { series: 'lib-c4', text: 'Optimal bank, U = −0.5625' },
          { series: 'lib-ink', text: 'Narrow bank, U = −1 (dotted)' },
        ]}
      />
      <Reading items={[`Certainty equivalents (the sure consumption with the same utility): autarky ${num(F32_CE.autarky, 3)}, market ${num(F32_CE.market, 1)}, bank ${num(F32_CE.bank, 3)}, narrow bank ${num(F32_CE.narrow, 0)}.`, 'The autarky maximum is I^A = 2/9 with U = −0.9; U^A(1/2) = −1 and U^A(1) = −2.125.']} />
    </Fig>
  )
}

/* ───────────────────────── f3-3 ───────────────────────── */

function F33Fig() {
  const curveB = useMemo(() => sample((c1) => indifferenceRunning(-9 / 16, c1), 0.95, 2.5, 220), [])
  const curveM = useMemo(() => sample((c1) => indifferenceRunning(-5 / 8, c1), 0.82, 2.5, 220), [])
  return (
    <Fig
      id="f3-3"
      number="3.3"
      title="Autarky wastes, the market reaches the resource line, the bank picks the best point on it."
      note="Each point is an allocation: c1 for an agent who turns out impatient, c2 for one who turns out patient. Points below the straight resource line waste goods, like the autarky allocation A. The market M = (1, 4) is on the line; the optimal deposit contract B = (4/3, 8/3) is where the highest indifference curve of expected utility touches the line."
    >
      <ChartPlot
        x={[0, 2.5]}
        y={[0, 8.5]}
        xTicks={ticks(0, 2.5, 0.5)}
        yTicks={ticks(0, 8, 1)}
        xFormat={(v) => num(v, 1)}
        xLabel="c1 (consumption at t = 1)"
        yLabel="c2 (consumption at t = 2)"
        label="Allocations (c1, c2) with R = 4, π = 1/2, L = 1/4. The resource line c2 = 8 − 4 c1 runs from (0, 8) to (2, 0). The 45-degree line c2 = c1 is dashed. The autarky allocations form a short segment from (1, 1) to (0.25, 4) with the chosen point A = (5/6, 5/3) below the resource line. The market point M = (1, 4) and the optimal bank point B = (4/3, 8/3) lie on the resource line. Indifference curves through B (expected utility −9/16) and through M (−5/8) fall from the top left; the one through B just touches the resource line at B and lies above the one through M."
        height={(w) => Math.round(Math.min(440, Math.max(300, w * 0.85)))}
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          return (
            <g>
              <ClipBox c={c}>
                <Trace pts={curveM} c={c} series="lib-c3" width={1.75} opacity={0.65} />
                <Trace pts={curveB} c={c} series="lib-c4" width={1.75} opacity={0.65} />
                <Trace pts={[[0, 0], [2.5, 2.5]]} c={c} series="muted" width={1.5} dashed />
                <Trace pts={[[0, 8], [2, 0]]} c={c} series="lib-c1" width={2.75} />
                <Trace pts={[autarkyPoint(0), autarkyPoint(1)]} c={c} series="muted" width={2.5} />
              </ClipBox>
              <Lbl c={c} at={[0.25, resourceC2(0.25)]} dx={9} dy={-2} size={11} series="lib-c1" bold>
                {wide ? 'resource line' : 'resource'}
              </Lbl>
              <Lbl c={c} at={[2.45, 2.45]} dx={-2} dy={-9} anchor="end" size={11}>
                {wide ? 'full insurance c1 = c2' : 'c1 = c2'}
              </Lbl>
              <ChartMarker c={c} at={[5 / 6, 5 / 3]} series="lib-c2" size={5} />
              <ChartMarker c={c} at={[1, 4]} series="lib-c3" size={5.5} />
              <ChartMarker c={c} at={[4 / 3, 8 / 3]} series="lib-c4" size={5.5} />
              <Lbl c={c} at={[5 / 6, 5 / 3]} dx={-9} dy={4} anchor="end" size={11} series="lib-c2" bold>
                {wide ? 'A (0.83, 1.67)' : 'A'}
              </Lbl>
              <Lbl c={c} at={[1, 4]} dx={9} dy={-6} size={11} series="lib-c3" bold>
                {wide ? 'M (1, 4)' : 'M'}
              </Lbl>
              <Lbl c={c} at={[4 / 3, 8 / 3]} dx={9} dy={-7} size={11} series="lib-c4" bold>
                {wide ? 'B (1.33, 2.67)' : 'B'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Resource constraint (1−π)c1 + πc2/R = 1' },
          { series: 'lib-ink', text: 'Autarky allocations as I varies (grey segment); 45-degree line dashed' },
          { series: 'lib-c2', text: 'A: the autarky choice, (5/6, 5/3)' },
          { series: 'lib-c3', text: 'M: market, (1, 4); indifference curve through M (light)' },
          { series: 'lib-c4', text: 'B: optimal deposit contract, (4/3, 8/3); indifference curve through B (light)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i3-1 ───────────────────────── */

type Param = keyof DDParams

function I31Fig() {
  const [d, setD] = useState<DDParams>(DD_DEFAULT)
  const set = (k: Param) => (v: number) => setD((q) => ({ ...q, [k]: v }))
  const m = useMemo(() => design(d), [d])
  const { autarky: a, opt: o, run } = m
  const xMax = 1.05 / (1 - d.pi)
  const yMax = (1.05 * d.R) / d.pi
  const xt = niceTicks(0, xMax, 5)
  const yt = niceTicks(0, yMax, 5)
  const curve = useMemo(() => sample((c1) => indifferenceC2(m.UB, c1, d), xMax * 0.02, xMax, 300).map(([x, y]) => [x, y > yMax * 4 ? NaN : y] as [number, number]), [m.UB, d, xMax, yMax])
  const resourceEnd: [number, number] = [1 / (1 - d.pi), 0]
  const corner = a.corner === 'store' ? 'corner: store everything (I = 0)' : a.corner === 'invest' ? 'corner: invest everything (I = 1)' : null
  const fHatText = run.runPossible ? num(run.fHat, 3) : '≥ 1 (waiting always best)'
  const reset = () => setD(DD_DEFAULT)
  const fmtU = (U: number, CE: number) => `U = ${num(U, 3)} · CE = ${num(CE, 3)}`
  return (
    <Fig
      id="i3-1"
      number="3.4"
      kind="Interactive"
      title="Design a deposit contract: compare autarky, the market and the optimal bank."
      note="Move the sliders to change the probability of being patient, the long return, the liquidation value and risk aversion. The plot shows the resource line and the three allocations; the readouts compare expected utility and certainty equivalents. With γ = 1 the bank's best contract coincides with the market; with γ > 1 it insures, and the run badge stays red."
    >
      <ControlGrid>
        <StrictSliderField name="π" label="Probability of being patient, π" value={d.pi} min={0.05} max={0.95} step={0.01} onChange={set('pi')} format={(v) => num(v, 2)} />
        <StrictSliderField name="R" label="Long return R" value={d.R} min={1.1} max={6} step={0.05} onChange={set('R')} format={(v) => num(v, 2)} />
        <StrictSliderField name="L" label="Liquidation value L" value={d.L} min={0} max={0.95} step={0.01} onChange={set('L')} format={(v) => num(v, 2)} />
        <StrictSliderField name="γ" label="Risk aversion γ" value={d.gamma} min={0.2} max={6} step={0.1} onChange={set('gamma')} format={(v) => num(v, 1)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-3" aria-live="polite">
        <Badge strong={!run.runPossible}>
          <span aria-hidden="true">{run.runPossible ? '✗ ' : '✓ '}</span>
          {run.runPossible ? 'Run possible' : 'Run-proof'}
        </Badge>
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[0, xMax]}
          y={[0, yMax]}
          xTicks={xt}
          yTicks={yt}
          xFormat={(v) => num(v, 2)}
          xLabel="c1 (consumption at t = 1)"
          yLabel="c2 (consumption at t = 2)"
          label={`Allocations (c1, c2). The resource line runs from (0, ${num(d.R / d.pi, 2)}) to (${num(1 / (1 - d.pi), 2)}, 0). Autarky A = (${num(a.c1, 3)}, ${num(a.c2, 3)}); market M = (1, ${num(d.R, 2)}); optimal bank B = (${num(o.c1, 3)}, ${num(o.c2, 3)}), with the indifference curve through B. ${run.runPossible ? 'A run is possible.' : 'The contract is run-proof.'}`}
          height={(w) => Math.round(Math.min(440, Math.max(300, w * 0.8)))}
        >
          {(c: ChartCtx) => {
            const wide = !narrow(c, 430)
            const top = Math.min(xMax, yMax)
            return (
              <g>
                <ClipBox c={c}>
                  <Trace pts={curve} c={c} series="lib-c4" width={1.75} opacity={0.65} />
                  <Trace pts={[[0, 0], [top, top]]} c={c} series="muted" width={1.5} dashed />
                  <Trace pts={[[0, d.R / d.pi], resourceEnd]} c={c} series="lib-c1" width={2.75} />
                </ClipBox>
                <ChartMarker c={c} at={[a.c1, a.c2]} series={a.corner ? 'muted' : 'lib-c2'} size={5} />
                <ChartMarker c={c} at={[1, d.R]} series="lib-c3" size={5.5} />
                <ChartMarker c={c} at={[o.c1, o.c2]} series="lib-c4" size={5.5} />
                <Lbl c={c} at={[a.c1, a.c2]} dx={-8} dy={-8} anchor="end" size={11} bold>
                  {wide ? `A (${num(a.c1, 2)}, ${num(a.c2, 2)})` : 'A'}
                </Lbl>
                <Lbl c={c} at={[1, d.R]} dx={9} dy={-6} size={11} series="lib-c3" bold>
                  {wide ? `M (1, ${num(d.R, 2)})` : 'M'}
                </Lbl>
                <Lbl c={c} at={[o.c1, o.c2]} dx={9} dy={16} size={11} series="lib-c4" bold>
                  {wide ? `B (${num(o.c1, 2)}, ${num(o.c2, 2)})` : 'B'}
                </Lbl>
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Resource line' },
          { series: 'lib-ink', text: '45-degree line (dashed); A: autarky (grey at a corner)' },
          { series: 'lib-c3', text: 'M: market' },
          { series: 'lib-c4', text: 'B: optimal contract; indifference curve through B' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Autarky: long investment I^A" value={num(a.I, 3)} />
        <Stat label="Autarky: c1^A, c2^A" value={`${num(a.c1, 3)}, ${num(a.c2, 3)}`} />
        <Stat label="Market: (c1, c2) and p = 1/R" value={`(1.000, ${num(d.R, 3)}), p = ${num(m.price, 3)}`} />
        <Stat label="Optimal bank: c1*, c2*" value={`${num(o.c1, 3)}, ${num(o.c2, 3)}`} emphasis />
        <Stat label="Bank: storage (1−π)c1*" value={num(o.storage, 3)} />
        <Stat label="Bank: long investment πc2*/R" value={num(o.long, 3)} />
        <Stat label="Autarky" value={fmtU(m.UA, m.CEA)} sub="expected utility, certainty equivalent" />
        <Stat label="Market" value={fmtU(m.UM, m.CEM)} sub="expected utility, certainty equivalent" />
        <Stat label="Bank" value={fmtU(m.UB, m.CEB)} sub="expected utility, certainty equivalent" emphasis />
        <Stat label="c2*/c1*" value={num(o.ratio, 2)} />
        <Stat label="R/L" value={run.RoverL === null ? 'unbounded (liquidation worthless)' : num(run.RoverL, 2)} />
        <Stat label="Tipping point f̂" value={fHatText} />
        <Stat label="Failure point f̄" value={num(run.fBar, 3)} />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {corner ? <p>Autarky {corner}.</p> : null}
        {d.gamma === 1 ? <p>Log utility: the market allocation is optimal.</p> : null}
        {d.gamma < 1 ? <p>Risk tolerance is high: the bank gives impatient agents less than the market (c1* &lt; 1).</p> : null}
        {d.L === 0 ? <p>Liquidation is worthless: any early withdrawal by a patient depositor breaks the bank.</p> : null}
        {!run.runPossible ? <p>The ratio c2*/c1* is at least R/L, so waiting is best whatever others do.</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f3-4 ───────────────────────── */

function F34Fig() {
  const b = runBars()
  const g = (v: number) => num(v, 3)
  const noRun: BCol[] = [
    { title: 't = 1', left: [{ value: b.noRun.t1Assets, series: 'lib-c1', text: g(b.noRun.t1Assets) }], right: [{ value: b.noRun.t1Claims, series: 'lib-c3', text: g(b.noRun.t1Claims) }], notes: ['impatient half × 4/3'] },
    { title: 't = 2', left: [{ value: b.noRun.t2Assets, series: 'lib-c2', text: g(b.noRun.t2Assets) }], right: [{ value: b.noRun.t2Claims, series: 'lib-c3', text: g(b.noRun.t2Claims) }], notes: ['patient half × 8/3'] },
  ]
  const run: BCol[] = [
    {
      title: 't = 1',
      left: [
        { value: b.run.t1Storage, series: 'lib-c1', text: g(b.run.t1Storage) },
        { value: b.run.t1Liquidation, series: 'lib-c2', hatch: true, text: g(b.run.t1Liquidation), thin: 'left' },
      ],
      right: [{ value: b.run.t1Claims, series: 'lib-c3', text: g(b.run.t1Claims) }],
      notes: ['everyone × 4/3'],
    },
    { title: 't = 2', left: [], right: [], notes: ['nothing left for anyone who waited'] },
  ]
  const common = { y: [0, 1.5] as [number, number], yTicks: ticks(0, 1.5, 0.25), yLabel: 'Goods', leftTag: 'have', rightTag: 'owed', rowHeight: 300 }
  return (
    <Fig
      id="f3-4"
      number="3.5"
      title="The same bank is solvent if depositors wait and bankrupt if they run."
      note="In each column the left bar is what the bank has and the right bar is what depositors demand at that date. If only impatient depositors withdraw (panel A) everything is paid; if all depositors run (panel B) the long investment fetches only 1/12 instead of 4/3, and the bank can pay just 9/16 of its depositors. Nothing about the bank's investments differs between the panels."
    >
      <PanelGrid cols={2}>
        <Panel title="A. No run (good equilibrium)">
          <BalanceColumns
            {...common}
            cols={noRun}
            xExtra={[0, 0]}
            label="No run. At t = 1 the bank has storage 0.667 and impatient depositors, half of them, withdraw 0.667. At t = 2 the long investment pays 1.333 and the patient half withdraws 1.333. Everyone is paid."
          />
        </Panel>
        <Panel title="B. Run (bad equilibrium)">
          <BalanceColumns
            {...common}
            cols={run}
            xExtra={[0.5, 0]}
            label="Run. At t = 1 the bank has storage 0.667 plus a liquidation value of 0.083, 0.750 in all, but all depositors demand 1.333. The shortfall of 0.583 is unpaid: 7/16 of depositors get nothing. At t = 2 there is nothing left for anyone who waited."
            overlay={(c, at) => {
              const i = at(0)
              if (i === null) return null
              const x = i - OFF
              return (
                <g>
                  <Ghost c={c} x={x} from={b.run.t1Assets} to={b.run.t1Claims} />
                  <Lbl c={c} at={[x, (b.run.t1Assets + b.run.t1Claims) / 2]} anchor="middle" dy={-4} size={11} bold>
                    <tspan style={{ fill: ACCENT }}>unpaid</tspan>
                  </Lbl>
                  <Lbl c={c} at={[x, (b.run.t1Assets + b.run.t1Claims) / 2]} anchor="middle" dy={9} size={11} bold>
                    <tspan style={{ fill: ACCENT }}>{g(b.run.shortfall)}</tspan>
                  </Lbl>
                </g>
              )
            }}
          />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Storage' },
          { series: 'lib-c2', text: 'Long investment (full value at t = 2; hatched = liquidation value 1/12 = 0.083)' },
          { series: 'lib-c3', text: 'Withdrawals demanded' },
        ]}
      />
      <Reading items={['Panel B, t = 1: the bank has 0.667 + 0.083 = 0.750 against 1.333 demanded; the dashed red outline is the unpaid 0.583, so 7/16 of depositors are not paid (9/16 are).', 'Left bar ("have") = assets available at that date; right bar ("owed") = withdrawals demanded.']} />
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

const REMEDIES: { value: Remedy; label: string }[] = [
  { value: 'none', label: 'No remedy' },
  { value: 'suspension', label: 'Suspension' },
  { value: 'insurance', label: 'Deposit insurance' },
  { value: 'lolr', label: 'Lender of last resort' },
]

function I32Fig() {
  const [d, setD] = useState<DDParams>(DD_DEFAULT)
  const [f, setF] = useState(0)
  const [remedy, setRemedy] = useState<Remedy>('none')
  const [r, setR] = useState(1.5)
  const set = (k: Param) => (v: number) => setD((q) => ({ ...q, [k]: v }))
  const g = useMemo(() => game(d, remedy, r), [d, remedy, r])
  const top = 1.2 * g.c2
  const bps = useMemo(() => {
    const extra = [g.fBar, Math.min(1, g.c2 / (r * g.c1))].filter((v) => v > 0 && v < 1)
    const grid: number[] = []
    for (let i = 0; i <= 400; i++) grid.push(i / 400)
    return Array.from(new Set([...grid, ...extra, ...extra.map((v) => Math.min(1, v + 1e-9))])).sort((a, b) => a - b)
  }, [g.fBar, g.c2, g.c1, r])
  const W = useMemo(() => bps.map((x) => [x, waitPayoff(g, remedy, r, x) ?? top * 2] as [number, number]), [bps, g, remedy, r, top])
  const V = useMemo(() => bps.map((x) => [x, withdrawPayoff(g, remedy, x)] as [number, number]), [bps, g, remedy])
  const regions = useMemo(() => waitRegions(g, remedy, r), [g, remedy, r])
  const w = waitPayoff(g, remedy, r, f)
  const v = withdrawPayoff(g, remedy, f)
  const verdict = w === null || w >= v - 1e-12 ? 'WAIT' : 'RUN'
  const yt = top <= 4 ? ticks(0, Math.floor(top * 2) / 2, 0.5) : niceTicks(0, top, 6)
  const fHatText = g.fHat === null ? 'none (waiting always best)' : num(g.fHat, 3)
  const reset = () => {
    setD(DD_DEFAULT)
    setF(0)
    setRemedy('none')
    setR(1.5)
  }
  return (
    <Fig
      id="i3-2"
      number="3.6"
      kind="Interactive"
      title="Play the withdrawal game: when does it pay to run, and how do remedies change the answer?"
      note="The horizontal axis is how many of the other patient depositors you expect to withdraw early; the curves are your payoff from waiting (until t = 2) and from withdrawing now. Where waiting lies below withdrawing, running is your best response, so the fear of a run makes the run happen. Switching on a remedy lifts the waiting curve above the withdrawing curve everywhere."
    >
      <ControlGrid>
        <StrictSliderField name="Expected withdrawing fraction f" label="Expected fraction f of other patient depositors who withdraw" value={f} min={0} max={1} step={0.01} onChange={setF} format={(x) => num(x, 2)} />
        <div className={remedy === 'lolr' ? '' : 'opacity-60'}>
          <StrictSliderField name="Lender rate r" label="Lender-of-last-resort rate r" value={r} min={1} max={6} step={0.05} onChange={setR} format={(x) => num(x, 2)} hint={remedy === 'lolr' ? undefined : 'used only with the lender of last resort'} />
        </div>
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Toggle label="Remedy" value={remedy} onChange={(x) => setRemedy(x as Remedy)} options={REMEDIES} />
        <ResetButton onClick={reset} />
      </div>
      <details open className="mt-4 rounded-sm border border-line p-3">
        <summary className="label-mono cursor-pointer text-ink-muted">Advanced: change the economy</summary>
        <div className="mt-3">
          <ControlGrid>
            <StrictSliderField name="π" label="Probability of being patient, π" value={d.pi} min={0.05} max={0.95} step={0.01} onChange={set('pi')} format={(x) => num(x, 2)} />
            <StrictSliderField name="R" label="Long return R" value={d.R} min={1.1} max={6} step={0.05} onChange={set('R')} format={(x) => num(x, 2)} />
            <StrictSliderField name="L" label="Liquidation value L" value={d.L} min={0} max={0.95} step={0.01} onChange={set('L')} format={(x) => num(x, 2)} />
            <StrictSliderField name="γ" label="Risk aversion γ" value={d.gamma} min={0.2} max={6} step={0.1} onChange={set('gamma')} format={(x) => num(x, 1)} />
          </ControlGrid>
        </div>
      </details>
      <div className="mt-4">
        <ChartPlot
          x={[0, 1]}
          y={[0, top]}
          xTicks={(wd) => (wd < 380 ? ticks(0, 1, 0.2) : ticks(0, 1, 0.1))}
          yTicks={yt}
          xFormat={(x) => num(x, 1)}
          xLabel="Expected fraction f of other patient depositors who withdraw"
          yLabel="Payoff"
          label={`Payoff from waiting and from withdrawing against the fraction f of other patient depositors expected to withdraw, under ${REMEDIES.find((o) => o.value === remedy)!.label.toLowerCase()}. Waiting is best where its curve is above the withdrawing curve. At f = ${num(f, 2)}: waiting pays ${w === null ? 'without limit' : num(w, 3)}, withdrawing pays ${num(v, 3)}; verdict ${verdict}. Tipping point: ${fHatText}.`}
          height={(wd) => Math.round(Math.min(420, Math.max(300, wd * 0.72)))}
          padBottom={20}
        >
          {(c: ChartCtx) => {
            const wide = !narrow(c, 430)
            return (
              <g>
                {regions.map((rg, i) => (
                  <rect key={i} x={c.sx(rg.from)} y={c.box.t} width={Math.max(0, c.sx(rg.to) - c.sx(rg.from))} height={c.box.b - c.box.t} style={{ fill: rg.wait ? 'var(--lib-c1)' : ACCENT, fillOpacity: rg.wait ? 0.08 : 0.14 }} />
                ))}
                {regions.map((rg, i) => (c.sx(rg.to) - c.sx(rg.from) >= 52 ? <Lbl key={`t${i}`} c={c} at={[(rg.from + rg.to) / 2, top]} anchor="middle" dy={16} size={11} bold>{rg.wait ? 'WAIT' : 'RUN'}</Lbl> : null))}
                <ClipBox c={c}>
                  <Trace pts={V} c={c} series="lib-c2" width={2.75} />
                  <Trace pts={W} c={c} series="lib-c4" width={2.75} />
                </ClipBox>
                {g.fHat !== null ? (
                  <g>
                    <VRule c={c} x={g.fHat} y0={0} y1={top} series="muted" dashed />
                    <Lbl c={c} at={[g.fHat, top]} dx={4} dy={32} size={11}>
                      {wide ? 'tipping point' : 'tip'}
                    </Lbl>
                  </g>
                ) : null}
                {remedy === 'none' && g.fBar < 1 ? (
                  <g>
                    <VRule c={c} x={g.fBar} y0={0} y1={top} series="muted" dashed />
                    <Lbl c={c} at={[g.fBar, top]} dx={4} dy={48} size={11}>
                      {wide ? 'bank fails' : 'fails'}
                    </Lbl>
                  </g>
                ) : null}
                <Seg c={c} a={[f, 0]} b={[f, top]} series="lib-ink" width={1.25} />
                <ChartMarker c={c} at={[f, Math.min(top, w ?? top)]} series="lib-c4" size={5} />
                <ChartMarker c={c} at={[f, Math.min(top, v)]} series="lib-c2" size={5} />
                <XDrag c={c} domain={[0, 1]} value={f} step={0.01} onChange={setF} y={c.box.b} label="Expectation f" series="lib-ink" format={(x) => `f = ${num(x, 2)}`} />
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c4', text: 'Payoff from waiting W(f)' },
          { series: 'lib-c2', text: 'Payoff from withdrawing V(f)' },
          { series: 'lib-c1', text: 'Light blue background: waiting is best; light red: running is best' },
        ]}
      />
      <div className="mt-3" aria-live="polite">
        <Badge strong={verdict === 'WAIT'}>
          At f = {num(f, 2)}: {verdict}
        </Badge>
      </div>
      <StatGrid cols={3}>
        <Stat label="Deposit c1" value={num(g.c1, 3)} />
        <Stat label="Deposit c2" value={num(g.c2, 3)} />
        <Stat label="Tipping point f̂" value={fHatText} />
        <Stat label="Failure point f̄" value={remedy === 'none' ? num(g.fBar, 3) : 'none (bank never fails)'} />
        <Stat label="Waiting payoff W(f)" value={w === null ? 'unbounded (curve leaves the plot)' : num(w, 3)} />
        <Stat label="Withdrawing payoff V(f)" value={num(v, 3)} />
        <Stat label="Resources in a full run, y + xL" value={num(g.fullRun, 3)} />
        <Stat label="Fraction paid, (y + xL)/c1" value={num(g.fractionPaid, 3)} />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {d.L === 0 ? <p>Liquidation worthless: any early withdrawal by a patient depositor breaks the bank.</p> : null}
        {g.notIC ? <p style={{ color: ACCENT }}>Contract not incentive compatible (c2 ≤ c1).</p> : null}
        {remedy === 'lolr' && r <= 1 ? <p>With r at or below 1 there is no tipping point.</p> : null}
        {remedy === 'lolr' ? (
          <p>Lender of last resort at rate r = {num(r, 2)}: tipping point {fHatText}.</p>
        ) : (
          <p>Lender rate r = {num(r, 2)} (only used when the remedy is the lender of last resort).</p>
        )}
        {remedy === 'none' && g.fBar < 1 ? <p>Beyond f̄ = {num(g.fBar, 3)} the bank runs out of resources and waiting pays 0.</p> : null}
      </div>
    </Fig>
  )
}
