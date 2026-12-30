import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { ButtonRow, LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { LineKey } from '../uc11/labels'
import { Arr, ChartMarker, ClipBox, Fig, HRule, Lbl, Lines, Panel, PanelGrid, SBar, Seg, Trace, VRule } from './shared'
import { TreeGrid, type TreeEdgeSpec, type TreeNodeSpec } from './tree-grid'
import {
  OLG_NODES,
  SHARPE_DEFAULTS,
  TOBIN_DEFAULTS,
  capitalMarketLine,
  fracText,
  logGamble,
  marginalSharpe,
  minVarianceT,
  mixCurve,
  mixMean,
  mixSd,
  olgSummary,
  risklessT,
  sharpeAt,
  smlEconomy,
  tobin,
  type SharpeParams,
  type TobinParams,
} from './math-ch10'

type Pt = [number, number]

/* ───────────────────────── f10-1 ───────────────────────── */

const G_CURVE: Pt[] = Array.from({ length: 161 }, (_, i) => [20 + i, Math.log(20 + i)])

function F101Fig() {
  const g = logGamble()
  const yEu = g.expectedUtility
  const brY = (c: { sy: (v: number) => number }) => c.sy(yEu) + 13
  return (
    <Fig
      id="f10-1"
      number="10.1"
      title="A concave utility makes a 50/50 gamble between 50 and 150 dollars worth only 86.60 dollars for certain."
      note="The curve is Bernoulli's logarithmic utility. The chord's midpoint is the expected utility of the 50/50 gamble; the sure amount with the same utility is 86.60 dollars, so this person would give up 13.40 dollars of expected value to remove the risk."
    >
      <ChartPlot
        x={[0, 190]}
        y={[3, 5.3]}
        xTicks={(w) => (w < 420 ? [0, 50, 100, 150] : [0, 25, 50, 75, 100, 125, 150, 175])}
        yTicks={[3, 3.25, 3.5, 3.75, 4, 4.25, 4.5, 4.75, 5, 5.25]}
        yFormat={(v) => v.toFixed(2)}
        xLabel="wealth x (dollars)"
        yLabel="utility ln x"
        padBottom={16}
        label="Utility ln x against wealth from 0 to 190 dollars. A chord joins the gamble outcomes 50 dollars (utility 3.912) and 150 dollars (utility 5.011); its midpoint at wealth 100 has height 4.461, the expected utility. The curve at wealth 100 is higher, 4.605. The curve reaches height 4.461 at wealth 86.60, the certainty equivalent; the gap to the mean 100 is the risk premium 13.40 dollars."
        height={(w) => Math.min(430, Math.max(320, w * 0.72))}
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              <Trace pts={G_CURVE} c={c} series="lib-c1" width={2.75} />
            </ClipBox>
            <VRule c={c} x={100} y0={3} y1={g.uOfMean} series="muted" />
            <Seg c={c} a={[g.ce, yEu]} b={[100, yEu]} series="muted" dashed />
            <Seg c={c} a={[50, g.uA]} b={[150, g.uB]} series="lib-c2" width={2.75} />
            <ChartMarker c={c} at={[50, g.uA]} series="lib-c2" size={4.5} title="outcome 50, utility 3.912" />
            <ChartMarker c={c} at={[150, g.uB]} series="lib-c2" size={4.5} title="outcome 150, utility 5.011" />
            <ChartMarker c={c} at={[100, yEu]} series="lib-c2" shape="diamond" size={4.5} title="expected utility 4.461" />
            <ChartMarker c={c} at={[100, g.uOfMean]} series="lib-c1" size={4.5} title="u(100) = 4.605" />
            <ChartMarker c={c} at={[g.ce, yEu]} series="lib-c1" shape="ring" size={5} title="certainty equivalent 86.60" />
            <Lbl c={c} at={[50, g.uA]} anchor="middle" dy={20} series="lib-c2" size={12}>50</Lbl>
            <Lbl c={c} at={[150, g.uB]} anchor="middle" dy={20} series="lib-c2" size={12}>150</Lbl>
            <Lbl c={c} at={[100, yEu]} dx={11} dy={17} series="lib-c2" size={12}>E[u] = 4.461</Lbl>
            <Lbl c={c} at={[100, g.uOfMean]} dx={11} dy={-9} series="lib-c1" size={12}>u(100) = 4.605</Lbl>
            <Lbl c={c} at={[g.ce, yEu]} dx={-10} dy={-9} anchor="end" series="lib-c1" size={12}>CE = 86.60</Lbl>
            <path d={`M${c.sx(g.ce)},${brY(c) - 4} V${brY(c)} H${c.sx(100)} V${brY(c) - 4}`} className="fill-none" style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2} />
            <Lbl c={c} at={[(g.ce + 100) / 2, yEu]} anchor="middle" dy={31} series="lib-c3" size={12}>risk premium 13.40</Lbl>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LineKey series="lib-c1">utility ln x</LineKey>
        <LineKey series="lib-c2">chord between the two outcomes</LineKey>
        <LineKey series="lib-c3">risk premium = 100 − CE</LineKey>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f10-2 ───────────────────────── */

const MIX_STYLES = [
  { rho: -1, series: 'lib-c1' as const, width: 2.5 },
  { rho: -0.5, series: 'lib-c2' as const, width: 2.5 },
  { rho: 0, series: 'lib-c3' as const, width: 3.5 },
  { rho: 0.5, series: 'lib-c4' as const, width: 2.5 },
]

function F102Fig() {
  const minT = minVarianceT()
  const safeT = risklessT()
  const minPt: Pt = [mixSd(minT, 0), mixMean(minT)]
  const safePt: Pt = [mixSd(safeT, -1), mixMean(safeT)]
  return (
    <Fig
      id="f10-2"
      number="10.2"
      title="Mixing two assets: the curve bows to the left of the straight line unless the correlation is +1."
      note="Each curve shows every mix of the safe asset Y and the risky asset X for one value of their correlation; moving along a curve from Y to X raises the share in X from 0 to 1. Means are the same on every curve; only the risk of the mix depends on the correlation."
    >
      <ChartPlot
        x={[0, 32]}
        y={[5, 13]}
        xTicks={(w) => (w < 420 ? [0, 10, 20, 30] : [0, 5, 10, 15, 20, 25, 30])}
        yTicks={[5, 6, 7, 8, 9, 10, 11, 12, 13]}
        xFormat={(v) => `${v}%`}
        yFormat={(v) => `${v}%`}
        xLabel="standard deviation of the mix"
        yLabel="expected return of the mix"
        label="Expected return against standard deviation for mixes of asset Y (mean 6 percent, sd 10 percent) and asset X (12 percent, 30 percent). Five curves for correlation minus 1, minus 0.5, 0, 0.5 and 1 run from Y to X; the plus-1 case is the straight line. Lower correlation bows the curve further left. At correlation minus 1 the curve touches the vertical axis at the riskless mix, a quarter in X, with return 7.5 percent. For independent assets the minimum-variance mix has a tenth in X, sd 9.49 percent, return 6.6 percent."
        height={(w) => Math.min(460, Math.max(340, w * 0.78))}
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              <Seg c={c} a={[10, 6]} b={[30, 12]} series="muted" width={2} dashed />
              {MIX_STYLES.map((s) => (
                <Trace key={s.rho} pts={mixCurve(s.rho)} c={c} series={s.series} width={s.width} />
              ))}
            </ClipBox>
            {[...MIX_STYLES, { rho: 1, series: 'muted' as const, width: 2 }].map((s) =>
              [0.25, 0.5, 0.75].map((t) => <ChartMarker key={`${s.rho}-${t}`} c={c} at={[mixSd(t, s.rho), mixMean(t)]} series={s.series} size={2.6} title={`ρ = ${s.rho}, ${t * 100}% in X`} />),
            )}
            <ChartMarker c={c} at={[10, 6]} series="lib-ink" size={5} title="Y: 100% in Y" />
            <ChartMarker c={c} at={[30, 12]} series="lib-ink" size={5} title="X: 100% in X" />
            <ChartMarker c={c} at={minPt} series="lib-c3" shape="ring" size={5.5} title="minimum variance for independent assets" />
            <ChartMarker c={c} at={safePt} series="lib-c1" shape="ring" size={5.5} title="riskless mix at correlation −1" />
            <Lbl c={c} at={[10, 6]} dx={-10} dy={5} anchor="end" bold size={13}>Y</Lbl>
            <Lbl c={c} at={[30, 12]} dx={-9} dy={4} anchor="end" bold size={13}>X</Lbl>
            <Seg c={c} a={minPt} b={[minPt[0], 5.55]} series="muted" dotted />
            <Lbl c={c} at={[minPt[0], 5.55]} dx={-4} dy={-2} anchor="start" series="lib-c3" size={12}>minimum variance (independent)</Lbl>
            <Seg c={c} a={safePt} b={[0.9, 10.9]} series="muted" dotted />
            <Lbl c={c} at={[0.9, 10.9]} dx={4} dy={-5} anchor="start" series="lib-c1" size={12}>riskless mix (ρ = −1)</Lbl>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LineKey series="lib-c1">correlation −1</LineKey>
        <LineKey series="lib-c2">−0.5</LineKey>
        <LineKey series="lib-c3">0</LineKey>
        <LineKey series="lib-c4">0.5</LineKey>
        <LineKey style="dashed">1 (straight line)</LineKey>
      </ul>
      <p className="mt-1 text-xs text-ink-muted">Small dots mark 25, 50 and 75 percent in X.</p>
    </Fig>
  )
}

/* ───────────────────────── i10-1 ───────────────────────── */

const pc = (v: number, d = 1): string => `${fmt(100 * v, d)}%`

function I101Fig() {
  const [p, setP] = useState<TobinParams>(TOBIN_DEFAULTS)
  const set = (k: keyof TobinParams) => (v: number) => setP((q) => ({ ...q, [k]: v }))
  const r = useMemo(() => tobin(p), [p])
  const T = r.tangency
  const I = r.investor
  const eff = r.frontier.filter((q) => q.efficient).map((q): Pt => [q.sd, q.mean])
  const ineff = r.frontier.filter((q) => !q.efficient).map((q): Pt => [q.sd, q.mean])
  // join the two branches at the minimum-variance point
  const mv: Pt = [r.minVar.sd, r.minVar.mean]
  const effPts = [mv, ...eff]
  const ineffPts = [mv, ...ineff]
  const cml = (sd: number): number => (T ? capitalMarketLine(p.rf, T.sharpe, sd) : p.rf)
  const bankText = I ? (I.bank >= 0 ? `${fmt(I.bank, 3)}` : `borrowing ${fmt(-I.bank, 3)}`) : '—'
  return (
    <Fig
      id="i10-1"
      number="10.3"
      kind="Interactive"
      title="Tobin's diagram: one fund for everybody, whatever their risk aversion."
      note="Each point is a portfolio's standard deviation (across) and expected return (up). The fund on the tangent line is the same for every investor; changing risk aversion only slides the investor's point along the line, from mostly bank to borrowing to buy more of the fund."
    >
      <ChartPlot
        x={[0, 60]}
        y={[0, 25]}
        xTicks={(w) => (w < 420 ? [0, 20, 40, 60] : [0, 10, 20, 30, 40, 50, 60])}
        yTicks={[0, 5, 10, 15, 20, 25]}
        xFormat={(v) => `${v}%`}
        yFormat={(v) => `${v}%`}
        xLabel="standard deviation"
        yLabel="expected return"
        label={`Expected return against standard deviation. Asset 1 at (${fmt(p.s1, 0)}, ${fmt(p.mu1, 1)}) and asset 2 at (${fmt(p.s2, 0)}, ${fmt(p.mu2, 1)}) percent, the frontier curve through them, and the bank at return ${fmt(p.rf, 2)} percent on the vertical axis. ${T && I ? `The capital market line from the bank touches the frontier at fund T, return ${fmt(T.mean, 2)}, sd ${fmt(T.sd, 2)}, Sharpe ratio ${fmt(T.sharpe, 3)}. The investor sits on the line at sd ${fmt(I.sd, 2)}, return ${fmt(I.mean, 2)}${I.leveraged ? ', leveraged' : ''}.` : 'There is no tangency fund for these inputs.'}`}
        height={(w) => Math.min(460, Math.max(320, w * 0.74))}
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              <Trace pts={ineffPts} c={c} series="lib-c1" width={2} dashed />
              <Trace pts={effPts} c={c} series="lib-c1" width={2.75} />
              {T && I ? <Trace pts={r.indifference} c={c} series="lib-c3" width={1.25} /> : null}
              {T ? <Seg c={c} a={[0, p.rf]} b={[60, cml(60)]} series="lib-c2" width={2.5} /> : null}
            </ClipBox>
            <ChartMarker c={c} at={[p.s1, p.mu1]} series="lib-ink" size={4.5} title="asset 1" />
            <ChartMarker c={c} at={[p.s2, p.mu2]} series="lib-ink" size={4.5} title="asset 2" />
            <ChartMarker c={c} at={mv} series="muted" size={3.2} title="minimum-variance portfolio" />
            <ChartMarker c={c} at={[0, p.rf]} series="lib-ink" shape="square" size={4} title="bank" />
            <Lbl c={c} at={[p.s1, p.mu1]} dx={8} dy={16} size={12}>asset 1</Lbl>
            <Lbl c={c} at={[p.s2, p.mu2]} dx={-8} dy={-9} anchor="end" size={12}>asset 2</Lbl>
            <Lbl c={c} at={[0, p.rf]} dx={9} dy={16} size={12}>bank</Lbl>
            {T && I ? (
              <>
                <ChartMarker c={c} at={[T.sd, T.mean]} series="lib-c2" size={7.5} title="tangency fund T" />
                <Lbl c={c} at={[T.sd, T.mean]} dx={-10} dy={-10} anchor="end" series="lib-c2" size={12}>fund T</Lbl>
                {I.sd > T.sd + 2 && I.sd < 56 ? <Lbl c={c} at={[(T.sd + 60) / 2, cml((T.sd + 60) / 2)]} dx={8} dy={18} series="lib-c2" size={11}>leverage</Lbl> : null}
                {T.sd < 50 && I.sd <= T.sd + 2 ? <Lbl c={c} at={[Math.min(58, T.sd + 14), cml(Math.min(58, T.sd + 14))]} dx={0} dy={18} anchor="middle" series="lib-c2" size={11}>leverage</Lbl> : null}
                <ChartMarker c={c} at={[I.sd, I.mean]} series="lib-c3" size={5.5} title="investor" />
                <Lbl c={c} at={[I.sd, I.mean]} dx={10} dy={I.leveraged ? 18 : 17} series="lib-c3" size={12}>{I.leveraged ? 'you (leveraged)' : 'you'}</Lbl>
              </>
            ) : null}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LineKey series="lib-c1">frontier of the two risky assets (dashed: inefficient branch)</LineKey>
        <LineKey series="lib-c2">capital market line</LineKey>
        <LineKey series="lib-c3">your indifference curve</LineKey>
      </ul>
      <div className="mt-4">
        <ControlGrid max={3}>
          <StrictSliderField name="μ1" label="Mean of asset 1, μ1" value={p.mu1} min={0} max={20} step={0.5} unit="percent" onChange={set('mu1')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="σ1" label="Standard deviation of asset 1, σ1" value={p.s1} min={5} max={50} step={1} unit="percent" onChange={set('s1')} format={(v) => fmt(v, 0)} />
          <StrictSliderField name="μ2" label="Mean of asset 2, μ2" value={p.mu2} min={0} max={25} step={0.5} unit="percent" onChange={set('mu2')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="σ2" label="Standard deviation of asset 2, σ2" value={p.s2} min={5} max={60} step={1} unit="percent" onChange={set('s2')} format={(v) => fmt(v, 0)} />
          <StrictSliderField name="ρ" label="Correlation ρ" value={p.rho} min={-0.95} max={0.95} step={0.05} onChange={set('rho')} format={(v) => fmt(v, 2)} hint="A correlation of +1 or −1 makes the covariance matrix singular, so ρ is limited to ±0.95." />
          <StrictSliderField name="rf" label="Riskless rate, rf" value={p.rf} min={0} max={10} step={0.25} unit="percent" onChange={set('rf')} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="α" label="Risk aversion α (utility E − α Var)" value={p.alpha} min={0.5} max={10} step={0.5} onChange={set('alpha')} format={(v) => fmt(v, 1)} />
        </ControlGrid>
        <ButtonRow label="Reset">
          <ResetButton onClick={() => setP(TOBIN_DEFAULTS)} />
        </ButtonRow>
      </div>
      <p className="mt-4 text-sm font-semibold text-ink">Fund weights do not depend on α.</p>
      {r.message || !T || !I ? (
        <p role="status" className="mt-2 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink">{r.message}</p>
      ) : (
        <>
          <StatGrid cols={3}>
            <Stat label="Fund weights wT1, wT2" value={`${pc(T.w1)}, ${pc(T.w2)}`} />
            <Stat label="Fund return μT" value={`${fmt(T.mean, 2)}%`} />
            <Stat label="Fund sd σT" value={`${fmt(T.sd, 2)}%`} />
            <Stat label="Fund Sharpe ratio" value={fmt(T.sharpe, 3)} sub={`single assets: ${fmt(r.sharpe1, 3)}, ${fmt(r.sharpe2, 3)}`} />
            <Stat label="You: fund t, bank 1 − t" value={`${fmt(I.t, 3)}, ${bankText}`} sub={I.leveraged ? `leveraged: borrowing ${fmt(I.borrowing, 3)} per dollar` : undefined} emphasis />
            <Stat label="You: asset 1, asset 2" value={`${fmt(I.h1, 3)}, ${fmt(I.h2, 3)}`} />
            <Stat label="Your expected return" value={`${fmt(I.mean, 2)}%`} />
            <Stat label="Your sd" value={`${fmt(I.sd, 2)}%`} />
          </StatGrid>
        </>
      )}
      <Lines>
        <p>
          Minimum-variance weights {pc(r.minVar.w1)} / {pc(r.minVar.w2)}; return {fmt(r.minVar.mean, 2)}%, sd {fmt(r.minVar.sd, 2)}%.
        </p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f10-3 ───────────────────────── */

const SML = smlEconomy()

/** Label offsets (dx, dy, anchor) for the two panels. */
const SML_LABELS: Record<string, { a: [number, number, 'start' | 'end' | 'middle']; b: [number, number, 'start' | 'end' | 'middle'] }> = {
  bond: { a: [10, 17, 'start'], b: [9, 4, 'start'] },
  Z: { a: [-13, -9, 'end'], b: [6, -11, 'end'] },
  A: { a: [-8, -9, 'end'], b: [8, 16, 'start'] },
  G: { a: [9, 17, 'start'], b: [-8, -9, 'end'] },
  M: { a: [9, 17, 'start'], b: [9, 4, 'start'] },
  B: { a: [-9, -9, 'end'], b: [9, -6, 'start'] },
  H: { a: [10, 5, 'start'], b: [-10, 4, 'end'] },
}

function F103Fig() {
  const lineEnds: [Pt, Pt] = [
    [-2.5, SML.r0 + SML.slope * -2.5],
    [1.5, SML.r0 + SML.slope * 1.5],
  ]
  const yTicks = [1, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9]
  const common = { y: [1, 1.9] as [number, number], yTicks, yFormat: (v: number) => v.toFixed(1), yLabel: 'expected gross return', height: (w: number) => Math.min(400, Math.max(300, w * 0.85)) }
  return (
    <Fig
      id="f10-3"
      number="10.4"
      title="In the three-state economy every payoff lies on the security market line; variance does not line them up."
      note="Each dot is one payoff priced with the economy's state prices: across is its beta (left panel) or its standard deviation (right panel), up is its expected return per dollar. Only covariance with the market is rewarded: in the left panel all points lie on one line through the bond, in the right panel they are scattered."
    >
      <PanelGrid>
        <Panel title="against beta">
          <ChartPlot
            {...common}
            x={[-2.5, 1.5]}
            xTicks={(w) => (w < 330 ? [-2, -1, 0, 1] : [-2.5, -2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5])}
            xFormat={(v) => String(v)}
            xLabel="beta (covariance with the market ÷ market variance)"
            label={`Expected gross return against beta. The security market line E = ${fmt(SML.r0, 5)} + ${fmt(SML.slope, 5)} beta passes through all points: ${SML.points.map((q) => `${q.label} at beta ${fmt(q.beta, 3)}, return ${fmt(q.expected, 3)}`).join('; ')}. The bond and the start-up Z coincide at beta 0.`}
          >
            {(c) => (
              <g>
                <HRule c={c} y={SML.r0} series="muted" dotted />
                <Lbl c={c} at={[-2.5, SML.r0]} dx={4} dy={-7} size={11}>riskless 1.538</Lbl>
                <ClipBox c={c}>
                  <Seg c={c} a={lineEnds[0]} b={lineEnds[1]} series="lib-c1" width={2.5} />
                </ClipBox>
                {SML.points.map((q) => (
                  <g key={q.key}>
                    {q.key === 'Z' ? <ChartMarker c={c} at={[q.beta, q.expected]} series="lib-c2" shape="ring" size={9} title={`${q.label}: beta ${fmt(q.beta, 3)}, E[R] ${fmt(q.expected, 3)}`} /> : <ChartMarker c={c} at={[q.beta, q.expected]} series="lib-c2" size={4.5} title={`${q.label}: beta ${fmt(q.beta, 3)}, E[R] ${fmt(q.expected, 3)}`} />}
                    <Lbl c={c} at={[q.beta, q.expected]} dx={SML_LABELS[q.key].a[0]} dy={SML_LABELS[q.key].a[1]} anchor={SML_LABELS[q.key].a[2]} series="lib-c2" size={11}>{q.label}</Lbl>
                  </g>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="against standard deviation">
          <ChartPlot
            {...common}
            x={[0, 1.5]}
            xTicks={(w) => (w < 330 ? [0, 0.5, 1, 1.5] : [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5])}
            xFormat={(v) => String(v)}
            xLabel="standard deviation of the return"
            label={`The same points against the standard deviation of the return, with no line: ${SML.points.map((q) => `${q.label} at sd ${fmt(q.sd, 3)}, return ${fmt(q.expected, 3)}`).join('; ')}. They show no pattern.`}
          >
            {(c) => (
              <g>
                <HRule c={c} y={SML.r0} series="muted" dotted />
                {SML.points.map((q) => (
                  <g key={q.key}>
                    <ChartMarker c={c} at={[q.sd, q.expected]} series="lib-c2" size={4.5} title={`${q.label}: sd ${fmt(q.sd, 3)}, E[R] ${fmt(q.expected, 3)}`} />
                    <Lbl c={c} at={[q.sd, q.expected]} dx={SML_LABELS[q.key].b[0]} dy={SML_LABELS[q.key].b[1]} anchor={SML_LABELS[q.key].b[2]} series="lib-c2" size={11}>{q.label}</Lbl>
                  </g>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LineKey series="lib-c1">security market line</LineKey>
        <LineKey style="dotted">riskless gross return R0 = 20/13 = 1.538</LineKey>
        <LegendItem series="lib-c2">payoffs (ring = start-up Z on the bond's point)</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i10-2 ───────────────────────── */

function I102Fig() {
  const [p, setP] = useState<SharpeParams>(SHARPE_DEFAULTS)
  const set = (k: keyof SharpeParams) => (v: number) => setP((q) => ({ ...q, [k]: v }))
  const r = useMemo(() => marginalSharpe(p), [p])
  const ys = r.curve.map((q) => q[1])
  const yTop = Math.max(0.8, Math.ceil((Math.max(r.sStar, r.SM, ...ys) + 1e-9) * 10) / 10)
  const yBot = Math.min(0, Math.floor((Math.min(...ys) - 1e-9) * 10) / 10)
  const yTicks: number[] = []
  const stepY = yTop - yBot > 1.2 ? 0.2 : 0.1
  for (let v = yBot; v <= yTop + 1e-9; v += stepY) yTicks.push(Number(v.toFixed(2)))
  const ws = r.wStar
  const off = ws !== null && (ws < -1 || ws > 2)
  const wDot = ws === null ? null : Math.min(2, Math.max(-1, ws))
  const verdict = r.verdict === 'raises' ? 'Adding a little of this fund raises the Sharpe ratio' : r.verdict === 'lowers' ? 'Adding this fund lowers the Sharpe ratio; any gain requires selling it short' : 'No first-order effect'
  const barTop = Math.max(0.1, r.SH, r.threshold) * 1.25
  const barBot = Math.min(0, r.SH, r.threshold) * 1.25
  return (
    <Fig
      id="i10-2"
      number="10.5"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Does this fund improve my portfolio? The marginal Sharpe ratio."
      note="Across is the amount of the fund added per dollar of the market, up is the resulting Sharpe ratio. The market's own figures stay fixed while you vary the fund; the sign of the slope at zero is the marginal-Sharpe-ratio test of Lecture 24, here made exact by an author-derived formula."
    >
      <PanelGrid>
        <Panel title="Sharpe ratio of market + w of the fund">
          <ChartPlot
            x={[-1, 2]}
            y={[yBot, yTop]}
            xTicks={[-1, -0.5, 0, 0.5, 1, 1.5, 2]}
            yTicks={yTicks}
            xFormat={(v) => String(v)}
            yFormat={(v) => v.toFixed(1)}
            xLabel="fund added per dollar of market, w"
            yLabel="Sharpe ratio"
            label={`Sharpe ratio S(w) of one dollar of market plus w dollars of the fund financed by the bank, for w from −1 to 2. The market alone, at w = 0, has Sharpe ratio ${fmt(r.SM, 4)}. The slope at w = 0 is ${fmt(r.slope, 4)}. ${ws === null ? `The optimal mix shorts the market; the best Sharpe ratio is ${fmt(r.sStar, 4)}.` : `The best mix has w = ${fmt(ws, 3)} and Sharpe ratio ${fmt(r.sStar, 4)}.`}`}
            height={(w) => Math.min(430, Math.max(300, w * 0.8))}
          >
            {(c) => (
              <g>
                <HRule c={c} y={r.SM} series="muted" dotted />
                <Lbl c={c} at={[2, r.SM]} dx={-4} dy={-7} anchor="end" size={11}>market alone</Lbl>
                <ClipBox c={c}>
                  <Trace pts={r.curve} c={c} series="lib-c1" width={2.75} />
                  <Seg c={c} a={[-0.3, r.SM - 0.3 * r.slope]} b={[0.3, r.SM + 0.3 * r.slope]} series="lib-c2" width={3} />
                </ClipBox>
                <ChartMarker c={c} at={[0, r.SM]} series="lib-c2" size={4} title="market alone" />
                {wDot !== null ? (
                  <>
                    <ChartMarker c={c} at={[wDot, off ? sharpeAt(p, wDot) : r.sStar]} series="lib-c3" size={6} title="best mix" />
                    {off ? (
                      <>
                        <Arr c={c} from={[wDot - Math.sign(ws!) * 0.25, sharpeAt(p, wDot)]} to={[wDot, sharpeAt(p, wDot)]} series="lib-c3" />
                        <Lbl c={c} at={[wDot, sharpeAt(p, wDot)]} dx={ws! > 0 ? -10 : 10} dy={-12} anchor={ws! > 0 ? 'end' : 'start'} series="lib-c3" size={12}>off scale</Lbl>
                      </>
                    ) : (
                      <Lbl c={c} at={[wDot, r.sStar]} dx={ws! > 1.2 ? -9 : 9} dy={-10} anchor={ws! > 1.2 ? 'end' : 'start'} series="lib-c3" size={12}>{ws! < 0 ? 'requires shorting the fund' : 'best mix'}</Lbl>
                    )}
                  </>
                ) : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Fund against the threshold">
          <ChartPlot
            x={[0, 3]}
            y={[barBot, barTop]}
            xTicks={[1, 2]}
            yTicks={[barBot, 0, barTop].filter((v, i, a) => a.indexOf(v) === i).map((v) => Number(v.toFixed(2)))}
            xFormat={(v) => (v === 1 ? 'fund S_H' : 'ρ · S_M')}
            yFormat={(v) => v.toFixed(2)}
            label={`Bar chart comparing the fund's own Sharpe ratio ${fmt(r.SH, 4)} with the threshold rho times the market's Sharpe ratio, ${fmt(r.threshold, 4)}. The fund helps when its bar is higher.`}
            height={(w) => Math.min(430, Math.max(300, w * 0.8))}
          >
            {(c) => (
              <g>
                <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                <SBar c={c} x={1} w={0.7} to={r.SH} series="lib-c4" title={`fund S_H = ${fmt(r.SH, 4)}`} />
                <SBar c={c} x={2} w={0.7} to={r.threshold} series="muted" title={`threshold = ${fmt(r.threshold, 4)}`} />
                <Lbl c={c} at={[1, r.SH]} anchor="middle" dy={r.SH >= 0 ? -7 : 16} size={12} series="lib-c4">{fmt(r.SH, 4)}</Lbl>
                <Lbl c={c} at={[2, r.threshold]} anchor="middle" dy={r.threshold >= 0 ? -7 : 16} size={12}>{fmt(r.threshold, 4)}</Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <ControlGrid max={3}>
          <StrictSliderField name="μM" label="Market excess return, μM" value={p.muM} min={1} max={10} step={0.5} unit="percent" onChange={set('muM')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="σM" label="Market sd, σM" value={p.sM} min={5} max={30} step={1} unit="percent" onChange={set('sM')} format={(v) => fmt(v, 0)} />
          <StrictSliderField name="μH" label="Fund excess return, μH" value={p.muH} min={-5} max={15} step={0.5} unit="percent" onChange={set('muH')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="σH" label="Fund sd, σH" value={p.sH} min={1} max={40} step={1} unit="percent" onChange={set('sH')} format={(v) => fmt(v, 0)} />
          <StrictSliderField name="ρ" label="Correlation ρ" value={p.rho} min={-0.95} max={0.95} step={0.05} onChange={set('rho')} format={(v) => fmt(v, 2)} hint="Limited to ±0.95 so that 1 − ρ² stays positive." />
        </ControlGrid>
        <ButtonRow label="Reset">
          <ResetButton onClick={() => setP(SHARPE_DEFAULTS)} />
        </ButtonRow>
      </div>
      <StatGrid cols={3}>
        <Stat label="Market Sharpe ratio S_M" value={fmt(r.SM, 4)} />
        <Stat label="Fund Sharpe ratio S_H" value={fmt(r.SH, 4)} />
        <Stat label="Threshold ρ · S_M" value={fmt(r.threshold, 4)} />
        <Stat label="Slope at zero S′(0)" value={fmt(r.slope, 4)} />
        <Stat label="Optimal w*" value={ws === null ? 'not defined (optimal mix shorts the market)' : fmt(ws, 3)} />
        <Stat label="Best Sharpe ratio S*" value={fmt(r.sStar, 4)} />
      </StatGrid>
      <Lines>
        <p className="font-semibold">{verdict}</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f10-4 ───────────────────────── */

const OLG_POS: Record<string, { col: number; row: number }> = {
  '1': { col: 0, row: 2 },
  '2u': { col: 1, row: 1 },
  '2d': { col: 1, row: 3 },
  '3uu': { col: 2, row: 0 },
  '3m': { col: 2, row: 2 },
  '3dd': { col: 2, row: 4 },
}
const OLG_SERIES: Record<string, 'lib-c1' | 'lib-c2' | 'lib-c3' | 'muted'> = { '1': 'lib-c3', '2u': 'lib-c1', '2d': 'lib-c2', '3uu': 'lib-c1', '3m': 'muted', '3dd': 'lib-c2' }
const OLG_REACHED: Record<string, string> = {
  '1': 'Start',
  '2u': 'After an up move: prob 1/2, Arrow price 3/20',
  '2d': 'After a down move: prob 1/2, Arrow price 3/5',
  '3uu': 'Up, up: prob 1/2, Arrow price 3/20 on each move',
  '3m': 'Up then down or down then up: two paths, each move prob 1/2 (Arrow price 3/20 up, 3/5 down)',
  '3dd': 'Down, down: prob 1/2, Arrow price 3/5 on each move',
}
const upLabel = <>prob 1/2, Arrow price 3/20</>
const downLabel = <>prob 1/2, Arrow price 3/5</>

function F104Fig() {
  const s = olgSummary()
  const nodes: TreeNodeSpec[] = OLG_NODES.map((n) => ({
    id: n.id,
    ...OLG_POS[n.id],
    h: 116,
    series: OLG_SERIES[n.id],
    group: `Date ${n.date}`,
    reached: OLG_REACHED[n.id],
    children: (
      <dl className="grid grid-cols-[auto_auto] justify-between gap-x-2 leading-[1.35]">
        <dt className="col-span-2 mb-0.5 font-semibold">dividend d = {fracText(n.d)}</dt>
        <dt className="text-ink-muted">wage</dt>
        <dd className="text-right tabular-nums">{fracText(n.wage)}</dd>
        <dt className="text-ink-muted">land price</dt>
        <dd className="text-right tabular-nums">{fracText(n.land)}</dd>
        <dt className="text-ink-muted">young eat</dt>
        <dd className="text-right tabular-nums">{fracText(n.young)}</dd>
        <dt className="text-ink-muted">old eat</dt>
        <dd className="text-right tabular-nums">{fracText(n.old)}</dd>
      </dl>
    ),
  }))
  const edges: TreeEdgeSpec[] = [
    { from: '1', to: '2u', series: 'lib-c1', label: upLabel },
    { from: '1', to: '2d', series: 'lib-c2', label: downLabel },
    { from: '2u', to: '3uu', series: 'lib-c1', label: upLabel },
    { from: '2u', to: '3m', series: 'lib-c2', label: downLabel },
    { from: '2d', to: '3m', series: 'lib-c1', label: upLabel },
    { from: '2d', to: '3dd', series: 'lib-c2', label: downLabel },
  ]
  return (
    <Fig
      id="f10-4"
      number="10.6"
      title="Risky land in the overlapping generations economy: lopsided Arrow prices make land earn far more than bonds."
      note="Each box is one date and state of the economy: the land's dividend, the young's wage, the land price, and what the young and the old eat. Probabilities are one half on every branch, but the Arrow prices are not; they are fixed across nodes, which is what makes the infinite tree solvable."
    >
      <TreeGrid
        nodes={nodes}
        edges={edges}
        cols={3}
        rowPx={68}
        label="Recombining tree over three dates from dividend 1. Date 2: dividend 2 after an up move, 1/2 after a down move. Date 3: dividend 4, 1 and 1/4; the middle node d = 1 is reached by two paths. At every node the wage is 3d, the land price 3d/2, the young eat 3d/2 and the old 5d/2. Every up branch has probability 1/2 and Arrow price 3/20, every down branch probability 1/2 and Arrow price 3/5."
      />
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[18rem] border-collapse text-sm tabular-nums">
          <caption className="label-mono mb-1 text-left text-ink-muted">Summary</caption>
          <tbody>
            {[
              ['Bond price 3/20 + 3/5', '3/4'],
              ['Bond gross return 1 + r', '4/3'],
              ['Land return per dollar, up / down', '10/3 / 5/6'],
              ['Land expected gross return', '25/12'],
              ['Equity premium 25/12 − 4/3', `${fracText(s.premium)}`],
              ['Arrow price per unit probability, up / down', `${fmt(s.perProbUp, 1)} / ${fmt(s.perProbDown, 1)}`],
            ].map(([k, v]) => (
              <tr key={k} className="border-b border-line">
                <th scope="row" className="py-1 pr-3 text-left font-normal text-ink-muted">{k}</th>
                <td className="py-1 text-right text-ink">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c3">date 1</LegendItem>
        <LegendItem series="lib-c1">reached by up moves</LegendItem>
        <LegendItem series="lib-c2">reached by down moves</LegendItem>
        <li className="flex items-baseline gap-2">
          <span aria-hidden="true" className="inline-block h-2.5 w-3 shrink-0 rounded-[2px] border border-ink-muted bg-line" />
          <span>recombined node (two paths)</span>
        </li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch10Visual({ id }: { id: string }) {
  switch (id) {
    case 'f10-1':
      return <F101Fig />
    case 'f10-2':
      return <F102Fig />
    case 'i10-1':
      return <I101Fig />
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
