import { useMemo, useState, type ReactNode } from 'react'
import { ChartFrame, ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { TreeDiagram, type TreeNodeSpec } from '@/components/library/tree-kit'
import { ActionButton, ButtonRow, LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { ChartMarker, ClipBox, Fig, HRule, Lbl, Lines, OnOff, Panel, PanelGrid, Seg, Trace, VRule } from './shared'
import { LineKey } from '../uc11/labels'
import {
  BOND_PRICES,
  DISCOUNT_DEFAULTS,
  JOINT_A,
  JOINT_B,
  JOINT_X,
  PORTFOLIO_DEFAULTS,
  WS_NODES,
  defaultTree,
  discountFunction,
  diversifiedSd,
  effectiveRate,
  expDiscount,
  jointStats,
  localSlope,
  onLongDiagonal,
  portfolio,
  powerLaw,
  type Joint,
  type PortfolioParams,
} from './math-ch07'

type Pt = [number, number]
const SERIES_RHO = [
  { rho: 0, series: 'lib-c1' as const },
  { rho: 0.1, series: 'lib-c2' as const },
  { rho: 0.3, series: 'lib-c3' as const },
  { rho: 0.6, series: 'lib-c4' as const },
]
const lg = (v: number): number => Math.log10(v)

/* ───────────────────────── f7-1 ───────────────────────── */

function JointPanel({ joint, name }: { joint: Joint; name: string }) {
  const s = jointStats(joint)
  const label = `${name}: probabilities p(x, y). Row y = 1/3: ${joint.p[0].map((p) => fmt(p, 2)).join(' and ')} for x = −1 and x = 1. Row y = −3: ${joint.p[1].map((p) => fmt(p, 2)).join(' and ')}. Margins for X 0.5 and 0.5, for Y 0.9 and 0.1.`
  return (
    <ChartFrame label={label} height={(w) => Math.round(Math.min(300, Math.max(240, w * 0.62)))}>
      {(w, h) => {
        const l = 52
        const r = 40
        const t = 10
        const b = 52
        const cw = (w - l - r) / 2
        const ch = (h - t - b) / 2
        const rmax = Math.max(8, Math.min(cw, ch) / 2 - 5)
        const cx = (c: number) => l + cw * (c + 0.5)
        const cy = (row: number) => t + ch * (row + 0.5)
        return (
          <g>
            {[0, 1].map((row) =>
              [0, 1].map((c) => {
                const p = joint.p[row][c]
                const long = onLongDiagonal(row, c)
                const series = long ? 'lib-c1' : 'lib-c2'
                const rad = rmax * Math.sqrt(p / 0.5)
                return (
                  <g key={`${row}${c}`}>
                    <rect x={l + cw * c} y={t + ch * row} width={cw} height={ch} style={{ fill: `var(--${series})`, fillOpacity: p === 0 ? 0 : 0.1, stroke: 'var(--color-line-strong, var(--color-ink-muted))' }} strokeWidth={1} strokeDasharray={p === 0 ? '4 3' : undefined} />
                    {p > 0 ? <circle cx={cx(c)} cy={cy(row)} r={Math.max(2, rad)} style={{ fill: `var(--${series})`, fillOpacity: 0.55, stroke: `var(--${series})` }} strokeWidth={1.25} /> : null}
                    <text x={cx(c)} y={cy(row) + 4} textAnchor="middle" fontSize={13} fontWeight={600} style={{ fill: 'var(--color-ink)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
                      {fmt(p, 2)}
                    </text>
                    <text x={l + cw * c + 7} y={t + ch * row + 15} fontSize={13} fontWeight={700} style={{ fill: `var(--${series})` }}>
                      {long ? '+' : '−'}
                    </text>
                  </g>
                )
              }),
            )}
            <line x1={cx(1)} y1={cy(0)} x2={cx(0)} y2={cy(1)} className="stroke-ink-muted" strokeWidth={1.25} strokeDasharray="5 4" />
            <line x1={l + cw} y1={t} x2={l + cw} y2={h - b} className="stroke-line" strokeWidth={2.5} strokeOpacity={0.7} />
            <line x1={l} y1={t + ch} x2={w - r} y2={t + ch} className="stroke-line" strokeWidth={2.5} strokeOpacity={0.7} />
            <g className="fill-ink-muted" fontSize={12}>
              {JOINT_X.map((x, c) => (
                <text key={x} x={cx(c)} y={h - b + 16} textAnchor="middle">
                  x = {x === 1 ? '+1' : '−1'}
                </text>
              ))}
              {['1/3', '−3'].map((y, row) => (
                <text key={y} x={l - 6} y={cy(row) + 4} textAnchor="end">
                  y = {y}
                </text>
              ))}
              {s.marginX.map((m, c) => (
                <text key={c} x={cx(c)} y={h - b + 33} textAnchor="middle" fontWeight={600} style={{ fill: 'var(--color-ink)' }}>
                  {fmt(m, 1)}
                </text>
              ))}
              {s.marginY.map((m, row) => (
                <text key={row} x={w - r + 8} y={cy(row) + 4} fontWeight={600} style={{ fill: 'var(--color-ink)' }}>
                  {fmt(m, 1)}
                </text>
              ))}
              <text x={l + cw} y={h - 4} textAnchor="middle">
                X (margins above)
              </text>
            </g>
          </g>
        )
      }}
    </ChartFrame>
  )
}

function F71Fig() {
  const a = jointStats(JOINT_A)
  const b = jointStats(JOINT_B)
  const cov = (v: number) => (Math.abs(v - 1 / 3) < 1e-9 ? '1/3' : fmt(v, 0))
  return (
    <Fig
      id="f7-1"
      number="7.1"
      title="The same two bets, two different joint distributions: positively linked (A) and independent (B)."
      note="Each cell shows the probability that X and Y take the values on its axes at the same time. Both panels have the same row and column totals; they differ only in how the probability is arranged, which changes the covariance from 1/3 to 0."
    >
      <PanelGrid>
        <Panel title="A: positively linked" footer={<>Cov = {cov(a.cov)}, correlation {cov(a.corr)}</>}>
          <JointPanel joint={JOINT_A} name="Panel A" />
        </Panel>
        <Panel title="B: independent" footer={<>Cov = {cov(b.cov)}, correlation {cov(b.corr)}</>}>
          <JointPanel joint={JOINT_B} name="Panel B" />
        </Panel>
      </PanelGrid>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">long diagonal: product of deviations positive (+)</LegendItem>
        <LegendItem series="lib-c2">off diagonal: negative (−)</LegendItem>
        <LineKey style="dashed">joins the two long-diagonal cells</LineKey>
      </ul>
      <p className="mt-2 text-sm text-ink-muted">
        Disc area is proportional to probability; the grey cross marks the means x = 0 and y = 0 (the y = 0 line lies between the rows). A cell with probability 0 is drawn empty and dashed.
      </p>
    </Fig>
  )
}

/* ───────────────────────── f7-2 ───────────────────────── */

const LOGN_TICKS = [1, 2, 5, 10, 20, 50, 100].map(lg)
const RHO_CURVES = SERIES_RHO.map(({ rho, series }) => ({
  rho,
  series,
  pts: Array.from({ length: 100 }, (_, i) => [lg(i + 1), diversifiedSd(i + 1, rho)] as Pt),
}))

function F72Fig() {
  return (
    <Fig
      id="f7-2"
      number="7.2"
      title="Diversification shrinks risk like one over the square root of N, but only down to a floor set by correlation."
      note="The vertical axis is the standard deviation of an equal-weight portfolio of N assets, each with standard deviation σ and expected return μ; the expected return does not change with N. The dependence on correlation beyond the independent case is an author extension beyond the course."
    >
      <ChartPlot
        x={[0, 2]}
        y={[0, 1.05]}
        xTicks={LOGN_TICKS}
        yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
        xFormat={(v) => String(Math.round(Math.pow(10, v)))}
        yFormat={(v) => fmt(v, 1)}
        xLabel="number of assets N (log scale)"
        yLabel="portfolio sd as a multiple of σ"
        label="Portfolio standard deviation as a multiple of sigma against the number of assets N from 1 to 100 on a log axis, for correlations 0, 0.1, 0.3 and 0.6. All curves start at 1 for N = 1. The correlation 0 curve falls to 0.7071 at N = 2, 0.3162 at N = 10 and 0.1 at N = 100; the others flatten at floors 0.3162, 0.5477 and 0.7746."
        height={(w) => Math.min(400, Math.max(280, w * 0.62))}
      >
        {(c) => (
          <g>
            {RHO_CURVES.filter((k) => k.rho > 0).map((k) => (
              <g key={k.rho}>
                <HRule c={c} y={Math.sqrt(k.rho)} series={k.series} dotted />
                <Lbl c={c} at={[2, Math.sqrt(k.rho)]} anchor="end" dx={-4} dy={15} series={k.series} size={11}>
                  floor {fmt(Math.sqrt(k.rho), 4)}
                </Lbl>
              </g>
            ))}
            {RHO_CURVES.map((k) => (
              <Trace key={k.rho} pts={k.pts} c={c} series={k.series} width={2.25} />
            ))}
            {(
              [
                [2, -9, 4, 'end'],
                [10, -9, 4, 'end'],
                [100, -4, 18, 'end'],
              ] as [number, number, number, 'end'][]
            ).map(([n, dx, dy, anchor]) => (
              <g key={n}>
                <ChartMarker c={c} at={[lg(n), diversifiedSd(n, 0)]} series="lib-c1" size={4.5} title={`N = ${n}: ${fmt(diversifiedSd(n, 0), 4)}`} />
                <Lbl c={c} at={[lg(n), diversifiedSd(n, 0)]} anchor={anchor} dx={dx} dy={dy} series="lib-c1" size={11}>
                  {fmt(diversifiedSd(n, 0), 4)}
                </Lbl>
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        {SERIES_RHO.map(({ rho, series }) => (
          <LegendItem key={rho} series={series}>
            correlation {rho === 0 ? '0' : fmt(rho, 1)}
          </LegendItem>
        ))}
        <LineKey style="dotted">floor: σ times √ρ</LineKey>
      </ul>
      <p className="mt-2 text-sm text-ink-muted">Marked points on the ρ = 0 curve: N = 2 gives 0.7071, N = 10 gives 0.3162, N = 100 gives 0.1000.</p>
    </Fig>
  )
}

/* ───────────────────────── i7-1 ───────────────────────── */

function RangeBar({ mu, sd }: { mu: number; sd: number }) {
  const lo = mu - sd
  const hi = mu + sd
  return (
    <ChartFrame
      label={`Range of one standard deviation around the expected return on a number line from −60 to 80 percent: from ${fmt(lo, 2)} to ${fmt(hi, 2)} percent around ${fmt(mu, 1)} percent.`}
      height={() => 84}
    >
      {(w) => {
        const l = 14
        const r = 14
        const X = (v: number) => l + ((v - -60) / 140) * (w - l - r)
        const ticks = w < 420 ? [-60, -20, 20, 60] : [-60, -40, -20, 0, 20, 40, 60, 80]
        return (
          <g>
            <line x1={l} x2={w - r} y1={44} y2={44} className="stroke-ink-muted" strokeWidth={1.25} />
            {ticks.map((t) => (
              <g key={t}>
                <line x1={X(t)} x2={X(t)} y1={40} y2={48} className="stroke-ink-muted" />
                <text x={X(t)} y={64} textAnchor="middle" fontSize={11} className="fill-ink-muted">
                  {fmt(t, 0)}%
                </text>
              </g>
            ))}
            <rect x={X(lo)} y={34} width={Math.max(2, X(hi) - X(lo))} height={20} rx={2} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.3, stroke: 'var(--lib-c1)' }} strokeWidth={1.5} />
            <line x1={X(mu)} x2={X(mu)} y1={28} y2={60} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.5} />
            <text x={X(mu)} y={20} textAnchor="middle" fontSize={11} fontWeight={600} style={{ fill: 'var(--color-ink)' }}>
              μ ± 1 sd: {fmt(lo, 1)}% to {fmt(hi, 1)}%
            </text>
          </g>
        )
      }}
    </ChartFrame>
  )
}

function I71Fig() {
  const [p, setP] = useState<PortfolioParams>(PORTFOLIO_DEFAULTS)
  const set = (k: keyof PortfolioParams) => (v: number) => setP((q) => ({ ...q, [k]: v }))
  const res = portfolio(p)
  const noRisk = p.sigma === 0
  const curve = useMemo(() => (noRisk ? [] : Array.from({ length: 100 }, (_, i) => [lg(i + 1), p.sigma * diversifiedSd(i + 1, p.rho)] as Pt)), [noRisk, p.sigma, p.rho])
  const yMax = Math.max(1, p.sigma)
  const yT = niceTicks(0, yMax, 5)
  return (
    <Fig
      id="i7-1"
      number="7.3"
      kind="Interactive"
      title="Build a portfolio: how many assets, how correlated, how much risk is left?"
      note="Each asset has the same average return and the same risk; the pairwise correlation is the same for every pair. Moving N changes only how many assets share the money; moving rho changes how much of each asset's risk is common to all of them."
    >
      {noRisk ? (
        <p className="mb-3 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">
          no risk to diversify (σ = 0): the curve is disabled
        </p>
      ) : null}
      <div className={noRisk ? 'opacity-45' : undefined}>
        <ChartPlot
          x={[0, 2]}
          y={[0, yT[yT.length - 1]]}
          xTicks={LOGN_TICKS}
          yTicks={yT}
          xFormat={(v) => String(Math.round(Math.pow(10, v)))}
          yFormat={(v) => `${fmt(v, 0)}%`}
          xLabel="number of assets N (log scale)"
          yLabel="portfolio sd (percent)"
          label={`Portfolio standard deviation against the number of assets from 1 to 100 for sigma ${p.sigma} percent and correlation ${fmt(p.rho, 2)}. With ${p.N} assets the standard deviation is ${fmt(res.sd, 2)} percent; the floor is ${fmt(res.floor, 2)} percent.`}
          height={(w) => Math.min(360, Math.max(250, w * 0.55))}
        >
          {(c) => (
            <g>
              {!noRisk ? (
                <>
                  {p.rho > 0 ? <HRule c={c} y={res.floor} series="lib-c3" dotted /> : null}
                  <Trace pts={curve} c={c} series="lib-c1" width={2.5} />
                  <VRule c={c} x={lg(p.N)} series="muted" dotted />
                  <ChartMarker c={c} at={[lg(p.N), res.sd]} series="lib-c2" size={6} title={`N = ${p.N}: ${fmt(res.sd, 2)}%`} />
                  <Lbl c={c} at={[lg(p.N), res.sd]} anchor={lg(p.N) > 1.2 ? 'end' : 'start'} dx={lg(p.N) > 1.2 ? -9 : 9} dy={-9} series="lib-c2" size={12}>
                    N = {p.N}: {fmt(res.sd, 2)}%
                  </Lbl>
                  {p.rho > 0 ? (
                    <Lbl c={c} at={[2, res.floor]} anchor="end" dx={-4} dy={-6} series="lib-c3" size={11}>
                      floor {fmt(res.floor, 2)}%
                    </Lbl>
                  ) : null}
                </>
              ) : null}
            </g>
          )}
        </ChartPlot>
      </div>
      <p className="label-mono mb-1 mt-4 text-ink-muted">Expected return ± one standard deviation</p>
      <RangeBar mu={p.mu} sd={res.sd} />
      <div className="mt-4">
        <ControlGrid max={2}>
          <StrictSliderField name="N" label="Assets N" value={p.N} min={1} max={100} step={1} unit="assets" onChange={set('N')} format={(v) => fmt(v, 0)} />
          <StrictSliderField name="σ" label="Risk of each asset σ" value={p.sigma} min={5} max={60} step={1} unit="percent" onChange={set('sigma')} format={(v) => fmt(v, 0)} />
          <StrictSliderField name="ρ" label="Pairwise correlation ρ" value={p.rho} min={0} max={0.9} step={0.05} onChange={set('rho')} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="μ" label="Expected return μ" value={p.mu} min={0} max={20} step={0.5} unit="percent" onChange={set('mu')} format={(v) => fmt(v, 1)} />
        </ControlGrid>
        <ButtonRow label="Presets and reset">
          <ActionButton onClick={() => setP((q) => ({ ...q, rho: 0 }))}>Independent (rho 0)</ActionButton>
          <ActionButton onClick={() => setP((q) => ({ ...q, rho: 0.3 }))}>Common factor (rho 0.3)</ActionButton>
          <ResetButton onClick={() => setP(PORTFOLIO_DEFAULTS)} />
        </ButtonRow>
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="Portfolio expected return" value={`${fmt(res.mean, 1)}%`} />
          <Stat label="Portfolio variance (percent squared)" value={fmt(res.variance, 2)} />
          <Stat label="Portfolio standard deviation" value={`${fmt(res.sd, 2)}%`} />
          <Stat label="Reduction versus one asset" value={`${fmt(res.reduction * 100, 1)}%`} sub={p.N === 1 ? 'one asset: no reduction' : noRisk ? 'no risk to diversify' : undefined} />
          <Stat label="Floor σ√ρ" value={`${fmt(res.floor, 2)}%`} sub={p.rho === 0 ? 'fully diversifiable' : undefined} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f7-3 ───────────────────────── */

const WS = Object.fromEntries(WS_NODES.map((n) => [n.id, n])) as Record<string, (typeof WS_NODES)[number]>

function WsMain() {
  return (
    <ChartFrame
      label="Recombining tree of the best-of-three World Series. The Yankees win each game with probability 0.6. Value of a Yankee series win: 0.648 at 0 to 0, 0.84 after a Yankee win, 0.36 after a loss, 0.6 at 1 to 1, 1 at 2 to 0 and 0 at 0 to 2. From 1 to 1 the series ends 2 to 1 (value 1, probability 0.6) or 1 to 2 (value 0, probability 0.4)."
      height={(w) => Math.round(Math.min(330, Math.max(270, w * 0.55)))}
    >
      {(w, h) => {
        // Narrow containers: number-only column labels (the legend names the outcomes), smaller circles.
        const narrow = w < 520
        const padL = narrow ? 24 : 30
        const padR = narrow ? 22 : 28
        const X = (lv: number) => padL + (lv / 3) * (w - padL - padR)
        const rowY = (row: number) => 38 + row * ((h - 76) / 2)
        const pos: Record<string, Pt> = {
          '0-0': [X(0), rowY(1)],
          '1-0': [X(1), rowY(0.5)],
          '0-1': [X(1), rowY(1.5)],
          '2-0': [X(2), rowY(0)],
          '1-1': [X(2), rowY(1)],
          '0-2': [X(2), rowY(2)],
          win: [X(3), rowY(0.5)],
          lose: [X(3), rowY(1.5)],
        }
        const edge = (a: string, b: string, p: string, up: boolean) => {
          const [x1, y1] = pos[a]
          const [x2, y2] = pos[b]
          const col = up ? 'lib-c1' : 'lib-c2'
          const mx = (x1 + x2) / 2
          const my = (y1 + y2) / 2
          return (
            <g key={`${a}${b}`}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: `var(--${col})` }} strokeWidth={2} />
              <text x={mx} y={my + (y2 < y1 ? -6 : y2 > y1 ? 14 : -6)} textAnchor="middle" fontSize={11} fontWeight={600} style={{ fill: `var(--${col})` }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
                {p}
              </text>
            </g>
          )
        }
        const circ = (id: string, series: string) => {
          const [x, y] = pos[id]
          return (
            <g key={id}>
              <circle cx={x} cy={y} r={narrow ? 17 : 21} style={{ fill: `var(--${series})`, fillOpacity: 0.22, stroke: `var(--${series})` }} strokeWidth={1.75} />
              <text x={x} y={y + 4} textAnchor="middle" fontSize={12} fontWeight={700} style={{ fill: 'var(--color-ink)' }}>
                {fmt(WS[id].value, 3)}
              </text>
            </g>
          )
        }
        const sq = (id: string, v: number, series: string) => {
          const [x, y] = pos[id]
          return (
            <g key={id}>
              <rect x={x - 15} y={y - 15} width={30} height={30} rx={2} style={{ fill: `var(--${series})`, fillOpacity: 0.3, stroke: `var(--${series})` }} strokeWidth={1.75} />
              <text x={x} y={y + 4} textAnchor="middle" fontSize={12} fontWeight={700} style={{ fill: 'var(--color-ink)' }}>
                {v}
              </text>
            </g>
          )
        }
        return (
          <g>
            {edge('0-0', '1-0', '0.6', true)}
            {edge('0-0', '0-1', '0.4', false)}
            {edge('1-0', '2-0', '0.6', true)}
            {edge('1-0', '1-1', '0.4', false)}
            {edge('0-1', '1-1', '0.6', true)}
            {edge('0-1', '0-2', '0.4', false)}
            {edge('1-1', 'win', '0.6', true)}
            {edge('1-1', 'lose', '0.4', false)}
            {circ('0-0', 'lib-c3')}
            {circ('1-0', 'lib-c1')}
            {circ('0-1', 'lib-c2')}
            {circ('1-1', 'lib-c4')}
            {sq('2-0', 1, 'lib-c1')}
            {sq('0-2', 0, 'lib-c2')}
            {sq('win', 1, 'lib-c1')}
            {sq('lose', 0, 'lib-c2')}
            <g className="fill-ink-muted" fontSize={11} textAnchor="middle">
              {(narrow ? ['0', '1', '2', '3'] : ['0 to 0', 'after 1 game', 'after 2 games', 'series over']).map((t, i) => (
                <text key={t} x={X(i)} y={h - 22}>
                  {t}
                </text>
              ))}
              {narrow ? (
                <text x={(X(0) + X(3)) / 2} y={h - 8}>
                  games played
                </text>
              ) : (
                <>
                  <text x={X(2)} y={h - 8}>
                    (1 to 1 merges two histories)
                  </text>
                  <text x={X(3)} y={rowY(1) - 36}>
                    2–1: Yankees
                  </text>
                  <text x={X(3)} y={rowY(1) + 42}>
                    1–2: Dodgers
                  </text>
                </>
              )}
            </g>
          </g>
        )
      }}
    </ChartFrame>
  )
}

function WsInset() {
  return (
    <ChartFrame
      label="Unmerged tree of all 8 three-game histories, greyed out. The two histories Yankee win then loss and loss then Yankee win both reach the score 1 to 1 after two games and are joined by a bracket to show that they merge into one node."
      height={() => 196}
    >
      {(w) => {
        const padL = 14
        const labW = 40
        const X = (lv: number) => padL + (lv / 3) * (w - padL - labW - 40)
        const Y = (leaf: number) => 12 + leaf * 21
        const nodes: { lv: number; idx: number; y: number }[] = []
        for (let lv = 0; lv <= 3; lv++) for (let idx = 0; idx < 2 ** lv; idx++) nodes.push({ lv, idx, y: lv === 3 ? Y(idx) : (Y(idx * 2 ** (3 - lv)) + Y((idx + 1) * 2 ** (3 - lv) - 1)) / 2 })
        const find = (lv: number, idx: number) => nodes.find((n) => n.lv === lv && n.idx === idx) as (typeof nodes)[number]
        const hist = (i: number) => [0, 1, 2].map((b) => ((i >> (2 - b)) & 1 ? 'P' : 'Y')).join('')
        const m1 = find(2, 1)
        const m2 = find(2, 2)
        return (
          <g>
            {nodes
              .filter((n) => n.lv > 0)
              .map((n) => {
                const p = find(n.lv - 1, n.idx >> 1)
                return <line key={`${n.lv}${n.idx}`} x1={X(p.lv)} y1={p.y} x2={X(n.lv)} y2={n.y} className="stroke-ink-muted" strokeOpacity={0.45} strokeWidth={1.25} />
              })}
            {nodes.map((n) => (
              <circle key={`c${n.lv}${n.idx}`} cx={X(n.lv)} cy={n.y} r={3.5} className="fill-ink-muted" fillOpacity={0.5} />
            ))}
            {Array.from({ length: 8 }, (_, i) => (
              <text key={i} x={X(3) + 9} y={Y(i) + 4} fontSize={11} className="fill-ink-muted">
                {hist(i)}
              </text>
            ))}
            <path d={`M${X(2) + 9},${m1.y} q8,0 8,8 L${X(2) + 17},${(m1.y + m2.y) / 2 - 4} q0,0 6,4 q-6,4 -6,4 L${X(2) + 17},${m2.y - 8} q0,8 -8,8`} className="fill-none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2} />
            <text x={X(2) - 6} y={(m1.y + m2.y) / 2 + 4} textAnchor="end" fontSize={11} fontWeight={600} style={{ fill: 'var(--lib-c4)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
              1–1 merge
            </text>
          </g>
        )
      }}
    </ChartFrame>
  )
}

function F73Fig() {
  return (
    <Fig
      id="f7-3"
      number="7.4"
      title="The best-of-three World Series as a recombining tree, with the probability of a Yankee series win at every node."
      note="Each circle shows your probability that the Yankees win the series given the current score. The value at every node is the probability-weighted average of the values at the two nodes that can follow it."
    >
      <WsMain />
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c3">start</LegendItem>
        <LegendItem series="lib-c1">after a Yankee win (up branch, 0.6)</LegendItem>
        <LegendItem series="lib-c2">after a loss (down branch, 0.4)</LegendItem>
        <LegendItem series="lib-c4">1 to 1, reached either way</LegendItem>
        <li>columns run by games played (0 to 3); right-hand squares: 1 = Yankees win the series 2–1, 0 = Dodgers win it 1–2; 1 to 1 merges two histories</li>
      </ul>
      <p className="mt-2 text-sm text-ink">V = 0.6 × V(up) + 0.4 × V(down). V(1,1) = 0.6; V(1,0) = 0.6 × 1 + 0.4 × 0.6 = 0.84; V(0,1) = 0.6 × 0.6 + 0.4 × 0 = 0.36; V(0,0) = 0.6 × 0.84 + 0.4 × 0.36 = 0.648.</p>
      <p className="label-mono mb-1 mt-4 text-ink-muted">Without merging: all 8 histories of three games</p>
      <WsInset />
    </Fig>
  )
}

/* ───────────────────────── f7-4 ───────────────────────── */

function F74Fig() {
  const t = defaultTree()
  const nodes: TreeNodeSpec[] = [
    { id: 'root', parent: null },
    { id: 's1', parent: 'root', edge: `${fmt(1 - t.d1, 1)}`, colour: 'lib-c1' },
    { id: 'd1', parent: 'root', edge: `${fmt(t.d1, 1)}`, colour: 'lib-c3', label: `path ${fmt(t.leaf1, 2)}`, note: `CDS ${BOND_PRICES.us1} × ${fmt(t.leaf1, 1)} = ${fmt(t.cds1, 2)}`, labelColour: 'lib-c3' },
    { id: 's2', parent: 's1', edge: `${fmt(1 - t.d2, 1)}`, colour: 'lib-c1', label: `path ${fmt(t.survive, 1)}`, note: 'both bonds pay 1', labelColour: 'lib-c1' },
    { id: 'd2', parent: 's1', edge: `${fmt(t.d2, 1)}`, colour: 'lib-c3', label: `path ${fmt(t.leaf2, 1)}`, note: `CDS ${BOND_PRICES.us2} × ${fmt(t.leaf2, 1)} = ${fmt(t.cds2, 3)}`, labelColour: 'lib-c3' },
  ]
  const Row = ({ cells, head }: { cells: ReactNode[]; head?: boolean }) => (
    <tr className="border-b border-line">
      {cells.map((c, i) => (head ? (
        <th key={i} scope="col" className="py-1 pr-3 text-left font-normal text-ink-muted">{c}</th>
      ) : i === 0 ? (
        <th key={i} scope="row" className="py-1 pr-3 text-left font-normal">{c}</th>
      ) : (
        <td key={i} className="py-1 pr-3 text-right tabular-nums">{c}</td>
      )))}
    </tr>
  )
  return (
    <Fig
      id="f7-4"
      number="7.5"
      title="Reading default probabilities from the prices of American and Argentine zero-coupon bonds."
      note="Dollars shown are prices today of claims paying 1 dollar. The tree assumes that a default in year one also wipes out the two-year bond, so survival to year 2 requires surviving both years."
    >
      <PanelGrid>
        <Panel title="Prices today of a claim paying 1">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[14rem] border-collapse text-sm">
              <caption className="sr-only">Prices of one-year and two-year zero-coupon bonds</caption>
              <thead>
                <Row head cells={['', '1-year', '2-year']} />
              </thead>
              <tbody>
                <tr className="border-b border-line">
                  <th scope="row" className="py-1 pr-3 text-left font-normal" style={{ color: 'var(--lib-c1)' }}>American</th>
                  <td className="py-1 pr-3 text-right tabular-nums">{fmt(BOND_PRICES.us1, 2)}</td>
                  <td className="py-1 text-right tabular-nums">{fmt(BOND_PRICES.us2, 2)}</td>
                </tr>
                <tr className="border-b border-line">
                  <th scope="row" className="py-1 pr-3 text-left font-normal" style={{ color: 'var(--lib-c2)' }}>Argentine</th>
                  <td className="py-1 pr-3 text-right tabular-nums">{fmt(BOND_PRICES.ar1, 2)}</td>
                  <td className="py-1 text-right tabular-nums">{fmt(BOND_PRICES.ar2, 3)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="mt-3 space-y-1 text-sm leading-relaxed text-ink tabular-nums">
            <li>0.54 = 0.9 (1 − d₁) ⇒ d₁ = {fmt(t.d1, 1)}</li>
            <li>0.216 = 0.72 (1 − d₁)(1 − d₂) ⇒ d₂ = {fmt(t.d2, 1)}</li>
            <li>CDS = 0.36 + 0.216</li>
          </ul>
          <p className="mt-3 inline-block rounded-sm border border-accent/60 bg-accent-soft px-3 py-2 text-sm font-semibold text-ink tabular-nums">2-year CDS price = {fmt(t.cds1, 2)} + {fmt(t.cds2, 3)} = {fmt(t.cds, 3)}</p>
          <p className="mt-2 text-sm text-ink-muted">Recovery 0: a default pays nothing on either bond; the CDS pays 1.</p>
        </Panel>
        <Panel title="Two-step default tree for Argentina">
          <TreeDiagram
            nodes={nodes}
            rowHeight={56}
            leafLabelWidth={132}
            columns={[['year 1', 'survive 0.6', 'default 0.4'], ['year 2', 'survive 0.5', 'default 0.5']]}
            label="Default tree for Argentina. Survive year 1 with probability 0.6 or default with probability 0.4 (both bonds pay 0, the credit default swap pays 1, discounted value 0.9 times 0.4 equals 0.36). After surviving, survive year 2 with probability 0.5 (path probability 0.3, both bonds pay 1) or default with probability 0.5 (path probability 0.3, swap value 0.72 times 0.3 equals 0.216). The two-year swap is worth 0.576."
          />
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
            <LegendItem series="lib-c1">survival branch</LegendItem>
            <LegendItem series="lib-c3">default branch</LegendItem>
          </ul>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f7-5 ───────────────────────── */

const LOGT_TICKS = [1, 2, 5, 10, 20, 50, 100, 200, 500].map(lg)
const F75_D = discountFunction(0.04, 1.16, 500)

function F75Fig() {
  const ts = useMemo(() => Array.from({ length: 500 }, (_, i) => i + 1), [])
  const exp = ts.map((t) => [lg(t), lg(expDiscount(0.04, t))] as Pt)
  const unc = ts.map((t) => [lg(t), lg(F75_D[t])] as Pt)
  const ref = ts.map((t) => [lg(t), lg(0.05925 * Math.pow(t / 100, -0.5))] as Pt)
  return (
    <Fig
      id="f7-5"
      number="7.6"
      title="One dollar in t years: constant 4 percent versus a 4 percent rate that doubles-or-halves like a random walk."
      note="Both axes are logarithmic. The two curves are almost identical up to 30 years and then separate. The power-law slope of −1/2 is the limit as t grows; at 500 years the uncertain-rate curve is still steeper than that line."
    >
      <ChartPlot
        x={[0, lg(500) + 0.05]}
        y={[-10, 0.1]}
        xTicks={(w) => (w < 460 ? [1, 10, 100, 500].map(lg) : LOGT_TICKS)}
        yTicks={[-10, -8, -6, -4, -2, 0]}
        xFormat={(v) => String(Math.round(Math.pow(10, v)))}
        yFormat={(v) => (v === 0 ? '1' : `1e${fmt(v, 0)}`)}
        xLabel="years t (log scale)"
        yLabel="D(t), one dollar in t years (log scale)"
        label="Log-log plot of the value today of one dollar paid in t years, for 1 to 500 years. The constant 4 percent curve falls along a steepening straight line; the random-walk-rate curve is nearly identical to 30 years and then lies far above it. At 30 years 0.30832 versus 0.30051, at 100 years 0.01980 versus 0.05925, at 500 years 3.04e-9 versus 0.009639. A dashed reference line of slope minus one half passes through 0.05925 at 100 years."
        height={(w) => Math.min(430, Math.max(300, w * 0.68))}
      >
        {(c) => (
          <ClipBox c={c}>
            <VRule c={c} x={lg(30)} series="muted" dotted />
            <Trace pts={ref} c={c} series="lib-c3" width={1.75} dashed />
            <Trace pts={exp} c={c} series="lib-c1" width={2.5} />
            <Trace pts={unc} c={c} series="lib-c2" width={2.5} />
            {(
              [
                [30, 'lib-c1', 0.30832],
                [30, 'lib-c2', F75_D[30]],
                [100, 'lib-c1', expDiscount(0.04, 100)],
                [100, 'lib-c2', F75_D[100]],
                [500, 'lib-c1', expDiscount(0.04, 500)],
                [500, 'lib-c2', F75_D[500]],
              ] as [number, 'lib-c1' | 'lib-c2', number][]
            ).map(([t, s, v]) => (
              <ChartMarker key={`${t}${s}`} c={c} at={[lg(t), lg(v)]} series={s} size={4} title={`t = ${t}: ${v.toPrecision(4)}`} />
            ))}
            <Lbl c={c} at={[lg(30), -9.7]} dx={5} size={11}>where bond markets stop (30)</Lbl>
            <Lbl c={c} at={[lg(30), lg(0.3)]} dx={8} dy={-8} size={11}>30: 0.3083 vs 0.3005</Lbl>
            <Lbl c={c} at={[lg(100), lg(0.0198)]} dx={-8} dy={18} anchor="end" series="lib-c1" size={11}>100: 0.01980</Lbl>
            <Lbl c={c} at={[lg(100), lg(0.05925)]} dx={-8} dy={-10} anchor="end" series="lib-c2" size={11}>100: 0.05925</Lbl>
            <Lbl c={c} at={[lg(500), lg(3.04e-9)]} dx={-8} dy={-8} anchor="end" series="lib-c1" size={11}>500: 3.04e-9</Lbl>
            <Lbl c={c} at={[lg(500), lg(0.009639)]} dx={-8} dy={-10} anchor="end" series="lib-c2" size={11}>500: 0.009639</Lbl>
            <Seg c={c} a={[lg(500) - 0.01, lg(3.04e-9) + 0.2]} b={[lg(500) - 0.01, lg(0.009639) - 0.15]} series="muted" width={1.25} />
            <Lbl c={c} at={[lg(500), lg(1e-5)]} dx={-6} anchor="end" size={11}>about 3.2 million times larger</Lbl>
          </ClipBox>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">constant 4 percent: 1.04^(−t)</LegendItem>
        <LegendItem series="lib-c2">rate that doubles-or-halves (×/÷ 1.16 a year, 4 percent start)</LegendItem>
        <LineKey series="lib-c3" style="dashed">slope −1/2 (long-run limit), a reference line through (100, 0.05925), not a fit</LineKey>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i7-2 ───────────────────────── */

const sig4 = (v: number): string => {
  if (!Number.isFinite(v)) return '—'
  if (v === 0) return 'less than 1e-300'
  if (v < 1e-300) return 'below 1e-300'
  if (v < 1e-4) return v.toExponential(3)
  return v.toPrecision(4)
}
const pctOf = (v: number | null): string => {
  if (v === null) return '—'
  const p = v * 100
  if (!Number.isFinite(p) || p > 1e6) return 'above 1,000,000 percent'
  return `${fmt(p, 2)}%`
}
interface DiscParams {
  r0: number
  f: number
  T: number
}

function I72Fig() {
  const [p, setP] = useState<DiscParams>(DISCOUNT_DEFAULTS)
  const [showRef, setShowRef] = useState(true)
  const set = (k: keyof DiscParams) => (v: number) => setP((q) => ({ ...q, [k]: v }))
  const r0 = p.r0 / 100
  const D = useMemo(() => discountFunction(r0, p.f, p.T), [r0, p.f, p.T])
  const E = (t: number) => expDiscount(r0, t)
  const same = p.f === 1
  const ts = useMemo(() => Array.from({ length: p.T }, (_, i) => i + 1), [p.T])
  const dPts = ts.map((t) => [lg(t), D[t] > 0 ? lg(D[t]) : NaN] as Pt)
  const ePts = ts.map((t) => [lg(t), E(t) > 0 && Number.isFinite(E(t)) ? lg(E(t)) : NaN] as Pt)
  const anchorT = Math.max(1, Math.floor(p.T / 2))
  const refPts = D[anchorT] > 0 ? ts.map((t) => [lg(t), lg(powerLaw(anchorT, D[anchorT], t))] as Pt) : []
  const dEff = ts.map((t) => [lg(t), (effectiveRate(D[t], t) ?? NaN) * 100] as Pt)
  const eEff = ts.map((t) => [lg(t), p.r0] as Pt)
  const effMax = Math.max(p.r0, ...dEff.map((q) => (Number.isFinite(q[1]) ? q[1] : 0)))
  const effT = niceTicks(0, Math.min(effMax * 1.05, 1e6), 4)
  const xTicks = (w: number): number[] => {
    const all = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].filter((t) => t <= p.T)
    return (w < 460 ? all.filter((t) => [1, 10, 100, 1000].includes(t)) : all).map(lg)
  }
  const xMax = lg(p.T)
  const DT = D[p.T]
  const ET = E(p.T)
  const ratio = DT / ET
  const eDefault = effectiveRate(DT, p.T)
  const slope = localSlope(D, p.T)
  const ratioText = !(ET >= 1e-300) || !Number.isFinite(ratio) ? 'beyond display (E below 1e-300)' : ratio >= 1e6 ? `${fmt(ratio / 1e6, 2)} million` : ratio >= 1000 ? Math.round(ratio).toLocaleString('en-US') : fmt(ratio, 3)
  const first4 = [1, 2, 3, 4].map((t) => D[t].toPrecision(4)).join(', ')
  const lectureWorld = p.r0 === 100 && p.f === 2
  return (
    <Fig
      id="i7-2"
      number="7.7"
      kind="Interactive"
      title="Discount function explorer: constant rate against a random-walk interest rate."
      note="The curve D(t) is the value today of one dollar paid in t years when the one-year rate starts at r0 and then multiplies or divides by f each year with equal chances. The straight line is the constant-rate case. With f above 1 the two agree for short horizons and separate for long ones."
    >
      {same ? (
        <p className="mb-3 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">
          no uncertainty: both curves coincide
        </p>
      ) : null}
      <ChartPlot
        x={[0, Math.max(xMax, 0.3) + 0.02]}
        y={[-12, 0.1]}
        xTicks={xTicks}
        yTicks={[-12, -10, -8, -6, -4, -2, 0]}
        xFormat={(v) => String(Math.round(Math.pow(10, v)))}
        yFormat={(v) => (v === 0 ? '1' : `1e${fmt(v, 0)}`)}
        xLabel="years t (log scale)"
        yLabel="D(t) (log scale)"
        label={`Log-log plot of D(t) for the random-walk rate (start ${fmt(p.r0, 1)} percent, factor ${fmt(p.f, 2)}) and the constant-rate value (1 + r0) to the minus t, for t from 1 to ${p.T}. At ${p.T} years D is ${sig4(DT)} and the constant-rate value is ${sig4(ET)}.`}
        height={(w) => Math.min(400, Math.max(280, w * 0.62))}
      >
        {(c) => (
          <ClipBox c={c}>
            {showRef && refPts.length ? <Trace pts={refPts} c={c} series="lib-c3" width={1.75} dashed /> : null}
            <Trace pts={ePts} c={c} series="lib-c1" width={2.5} />
            <Trace pts={dPts} c={c} series="lib-c2" width={2.5} dashed={same} />
          </ClipBox>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">constant rate E(t) = (1 + r0)^(−t)</LegendItem>
        <LegendItem series="lib-c2">random-walk rate D(t)</LegendItem>
        {showRef ? <LineKey series="lib-c3" style="dashed">slope −1/2 reference through D(T/2)</LineKey> : null}
      </ul>
      <p className="label-mono mb-1 mt-4 text-ink-muted">Effective yearly rate D(t)^(−1/t) − 1 (percent)</p>
      <ChartPlot
        x={[0, Math.max(xMax, 0.3) + 0.02]}
        y={[0, effT[effT.length - 1]]}
        xTicks={xTicks}
        yTicks={effT}
        xFormat={(v) => String(Math.round(Math.pow(10, v)))}
        yFormat={(v) => `${fmt(v, 0)}%`}
        xLabel="years t (log scale)"
        label={`Effective yearly rate against the horizon: the constant-rate model is flat at ${fmt(p.r0, 1)} percent; the random-walk model falls to ${pctOf(eDefault)} at ${p.T} years.`}
        height={(w) => Math.min(260, Math.max(190, w * 0.4))}
      >
        {(c) => (
          <ClipBox c={c}>
            <Trace pts={eEff} c={c} series="lib-c1" width={2.5} />
            <Trace pts={dEff} c={c} series="lib-c2" width={2.5} dashed={same} />
          </ClipBox>
        )}
      </ChartPlot>
      <div className="mt-4">
        <ControlGrid max={3}>
          <StrictSliderField name="r0" label="Starting rate r0" value={p.r0} min={0.5} max={100} step={0.5} unit="% per year" onChange={set('r0')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="f" label="Step factor f" value={p.f} min={1} max={2} step={0.01} onChange={set('f')} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="T" label="Horizon T" value={p.T} min={10} max={1000} step={10} unit="years" onChange={set('T')} format={(v) => fmt(v, 0)} />
        </ControlGrid>
        <div className="mt-4">
          <OnOff label="show reference slope −1/2" value={showRef} onChange={setShowRef} />
        </div>
        <ButtonRow label="Presets and reset">
          <ActionButton onClick={() => setP({ r0: 100, f: 2, T: 10 })}>Lecture example (r0 100 percent, f 2)</ActionButton>
          <ActionButton onClick={() => setP({ r0: 4, f: 1.16, T: p.T })}>Realistic (r0 4 percent, f 1.16)</ActionButton>
          <ResetButton
            onClick={() => {
              setP(DISCOUNT_DEFAULTS)
              setShowRef(true)
            }}
          />
        </ButtonRow>
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label={`D(${p.T})`} value={sig4(DT)} />
          <Stat label={`E(${p.T})`} value={sig4(ET)} />
          <Stat label="Ratio D / E" value={ratioText} />
          <Stat label="Effective yearly rate, random walk" value={pctOf(eDefault)} />
          <Stat label="Effective yearly rate, constant" value={pctOf(r0)} />
          <Stat label="Local log-log slope of D, T/2 to T" value={slope === null ? '—' : fmt(slope, 2)} />
        </StatGrid>
        <Lines>
          <p>
            D(1), D(2), D(3), D(4) = {first4}
            {lectureWorld ? ' (lecture example: 0.5, 0.25, 0.1375, 0.08495)' : ''}
          </p>
          {slope === null ? <p>The slope is not shown because D underflowed to zero at one of the two horizons.</p> : null}
        </Lines>
      </div>
    </Fig>
  )
}

export function Ch07Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f7-1':
      return <F71Fig />
    case 'f7-2':
      return <F72Fig />
    case 'i7-1':
      return <I71Fig />
    case 'f7-3':
      return <F73Fig />
    case 'f7-4':
      return <F74Fig />
    case 'f7-5':
      return <F75Fig />
    case 'i7-2':
      return <I72Fig />
    default:
      return null
  }
}
