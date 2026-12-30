import { useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import { ChartFrame, ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { AxisTriangle } from '../uc11/chart'
import { LineKey } from '../uc11/labels'
import { Arr, ChartMarker, EqualWrap, Fig, HRule, Lbl, Lines, OnOff, Panel, PanelGrid, RectArea, SBar, Seg, Trace, VRule, equalHeight, equalMaxWidth } from './shared'
import { RateTreeChart, type RateDot } from './rate-tree'
import {
  HEDGE_DEFAULTS,
  WATERFALL_DEFAULTS,
  annuityFlows,
  averageLife,
  betAt,
  betPaths,
  betValue,
  bondFlows,
  floater,
  hedgeAt,
  hedgeModel,
  inverseFloater,
  oneStep,
  walkPath,
  waterfall,
  type HedgeParams,
  type WaterfallParams,
} from './math-ch09'
import { mortgageSchedule } from './math-ch08'

type Pt = [number, number]
const f4 = (v: number | null): string => (v === null ? '—' : fmt(v, 4))

/* ───────────────────────── f9-1 ───────────────────────── */

const R_GRID = Array.from({ length: 141 }, (_, i) => i / 10)

function F91Fig() {
  const F: Pt[] = R_GRID.map((r) => [r, floater(r)])
  const I: Pt[] = R_GRID.map((r) => [r, inverseFloater(r)])
  return (
    <Fig
      id="f9-1"
      number="9.1"
      evidence="SYNTHESIS"
      title="A floater and an inverse floater cut from the same pool always add up to the pool's payment."
      note="The pool pays 1,200 dollars a month whatever the index rate. The floater gets 600 plus 100 for every point the rate is above 5 percent, the inverse floater gets the rest; above 11 percent the inverse floater receives nothing and the floater is capped at the whole payment."
    >
      <ChartPlot
        x={[0, 14]}
        y={[0, 1300]}
        xTicks={(w) => (w < 440 ? [0, 2, 4, 6, 8, 10, 12, 14] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14])}
        yTicks={[0, 200, 400, 600, 800, 1000, 1200]}
        xFormat={(v) => `${v}%`}
        yFormat={(v) => v.toLocaleString('en-US')}
        xLabel="index rate r"
        yLabel="monthly payment, dollars"
        label="Monthly payment against the index rate from 0 to 14 percent. The floater rises from 100 dollars at 0 percent to 1,200 at 11 percent and stays flat; the inverse floater falls from 1,100 to 0 at 11 percent and stays at 0; their sum is the pool payment of 1,200 at every rate. Marked values: at 2 percent floater 300 and inverse floater 900, at 5 percent both 600, at 8 percent floater 900 and inverse floater 300."
        height={(w) => Math.min(440, Math.max(300, w * 0.66))}
      >
        {(c) => (
          <g>
            <RectArea c={c} x0={11} y0={0} x1={14} y1={1300} series="muted" opacity={0.12} />
            <Lbl c={c} at={[12.5, 1300]} anchor="middle" dy={30} size={11}>cap / floor</Lbl>
            <Lbl c={c} at={[12.5, 1300]} anchor="middle" dy={43} size={11}>binding</Lbl>
            <HRule c={c} y={600} series="muted" dotted />
            <HRule c={c} y={1200} series="lib-c4" />
            <Trace pts={F} c={c} series="lib-c1" width={2.5} />
            <Trace pts={I} c={c} series="lib-c2" width={2.5} />
            {[2, 5, 8].map((r) => (
              <g key={r}>
                <ChartMarker c={c} at={[r, floater(r)]} series="lib-c1" size={4.5} title={`r = ${r}: floater ${floater(r)}`} />
                {r !== 5 ? <ChartMarker c={c} at={[r, inverseFloater(r)]} series="lib-c2" size={4.5} title={`r = ${r}: inverse floater ${inverseFloater(r)}`} /> : null}
              </g>
            ))}
            <ChartMarker c={c} at={[5, 600]} series="lib-c2" size={3} />
            <Lbl c={c} at={[2, 300]} dx={8} dy={16} series="lib-c1" size={11}>floater 300</Lbl>
            <Lbl c={c} at={[2, 900]} dx={8} dy={-9} series="lib-c2" size={11}>inverse 900</Lbl>
            <Lbl c={c} at={[5, 600]} anchor="middle" dy={-12} size={11}>both 600</Lbl>
            <Lbl c={c} at={[8, 900]} dx={-8} dy={-9} anchor="end" series="lib-c1" size={11}>floater 900</Lbl>
            <Lbl c={c} at={[8, 300]} dx={8} dy={16} series="lib-c2" size={11}>inverse 300</Lbl>
            <Lbl c={c} at={[0.2, 1200]} dy={-6} series="lib-c4" size={11}>pool 1,200</Lbl>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">floater</LegendItem>
        <LegendItem series="lib-c2">inverse floater</LegendItem>
        <LineKey series="lib-c4" style="dashed">pool (sum)</LineKey>
        <LineKey style="dotted">600, the symmetry level</LineKey>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f9-2 ───────────────────────── */

function House() {
  return (
    <svg width="22" height="20" viewBox="0 0 22 20" aria-hidden="true" className="shrink-0">
      <path d="M2 10 L11 2 L20 10 M5 8.5 V18 H17 V8.5" className="fill-none" style={{ stroke: 'var(--lib-c1)' }} strokeWidth={1.75} strokeLinejoin="round" />
      <rect x="9" y="12" width="4" height="6" style={{ fill: 'var(--lib-c1)', fillOpacity: 0.35 }} />
    </svg>
  )
}

const tint = (s: 'lib-c1' | 'lib-c2' | 'lib-c3'): CSSProperties => ({ background: `color-mix(in srgb, var(--${s}) 14%, var(--color-paper))`, borderColor: `var(--${s})` })

function Level({ n, title, children, series }: { n: number; title: ReactNode; children?: ReactNode; series: 'lib-c1' | 'lib-c2' | 'lib-c3' }) {
  return (
    <div className="rounded-sm border-2 px-3 py-2 text-sm leading-snug text-ink" style={tint(series)}>
      <p className="font-semibold">
        <span className="label-mono mr-2 text-ink-muted">{n}</span>
        {title}
      </p>
      {children}
    </div>
  )
}

function Arrow({ up }: { up: boolean }) {
  return (
    <svg width="14" height="18" viewBox="0 0 14 18" role="img" aria-label={up ? 'arrow up' : 'arrow down'} className="inline-block shrink-0 align-middle">
      <path d={up ? 'M7 17 V3 M2 8 L7 2 L12 8' : 'M7 1 V15 M2 10 L7 16 L12 10'} className="fill-none" style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Connector({ right }: { right?: string }) {
  return (
    <div className="grid grid-cols-[1fr_minmax(5.5rem,30%)] items-center gap-2 py-1 text-xs text-ink-muted">
      <p className="text-center">
        <Arrow up /> <span className="font-semibold">backs</span>
      </p>
      <p>
        {right ? <Arrow up={false} /> : null} {right}
      </p>
    </div>
  )
}

function F92Fig() {
  return (
    <Fig
      id="f9-2"
      number="9.2"
      evidence="SYNTHESIS"
      title="The same houses back promises at every level of the mortgage hierarchy."
      note="Read from the bottom: each level's promises are secured by the level below, so the houses ultimately stand behind the mortgages, the pool shares, the CMO tranches and the loans to the leveraged buyers of those tranches."
    >
      <div>
        <p className="sr-only">Five-level hierarchy from the bottom: 1 houses (collateral); 2 homeowners' mortgages, promises to banks and servicers; 3 pass-through pool (Fannie Mae, Freddie Mac) whose shares pay pro rata; 4 CMO tranches, floater, inverse floater and residual, in proportion 400, 400 and 200; 5 leveraged buyers such as hedge funds who buy tranches with 20 equity and 80 borrowed, the lender holding the tranche as collateral. Each level backs the next one up. Payments pass down from level 2 to 3, and cash is split by tranche rules from level 3 to 4. Pyramiding: the same collateral is used again and again. Tranching: one pool, many promises.</p>
        <div className="grid grid-cols-[1.75rem_1fr] gap-x-2">
          <div className="flex items-stretch" aria-hidden="true">
            <div className="flex w-full items-center justify-center rounded-l-sm border-2 border-r-0 border-ink-muted">
              <span className="text-xs text-ink-muted [writing-mode:vertical-rl] rotate-180">pyramiding: same collateral used again and again</span>
            </div>
          </div>
          <div>
            <Level n={5} series="lib-c3" title="Leveraged buyers (hedge funds)">
              <p className="mt-0.5 text-ink-muted">Buy tranches with 20 equity + 80 borrowed; the tranche is held by the lender as collateral.</p>
            </Level>
            <Connector />
            <Level n={4} series="lib-c2" title="CMO tranches">
              <div className="mt-2 flex gap-2">
                {[
                  ['floater', 400],
                  ['inverse floater', 400],
                  ['residual', 200],
                ].map(([name, w]) => (
                  <div key={name} className="min-w-0 rounded-sm border px-2 py-1 text-center" style={{ flex: `${w} 1 0`, background: 'var(--color-paper)', borderColor: 'var(--lib-c2)' }}>
                    {name}
                    <span className="block text-xs text-ink-muted">{w}</span>
                  </div>
                ))}
              </div>
              <div className="mx-1 mt-1 h-2 border-x-2 border-b-2 border-ink-muted" aria-hidden="true" />
              <p className="text-center text-xs text-ink-muted">tranching: one pool, many promises</p>
            </Level>
            <Connector right="cash split by tranche rules" />
            <Level n={3} series="lib-c2" title="Pass-through pool (Fannie Mae, Freddie Mac)">
              <p className="mt-0.5 text-ink-muted">Shares pay pro rata.</p>
            </Level>
            <Connector right="payments passed through" />
            <Level n={2} series="lib-c2" title="Homeowners' mortgages">
              <p className="mt-0.5 text-ink-muted">Promises to banks / servicers.</p>
            </Level>
            <Connector />
            <Level n={1} series="lib-c1" title="Houses (collateral)">
              <div className="mt-1 flex gap-2" aria-hidden="true">
                <House />
                <House />
                <House />
                <House />
              </div>
            </Level>
          </div>
        </div>
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">collateral</LegendItem>
        <LegendItem series="lib-c2">promises</LegendItem>
        <LegendItem series="lib-c3">leveraged financing</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i9-1 ───────────────────────── */

const TRANCHE_SERIES: Record<string, string> = {
  'Excess spread': 'var(--color-ink-muted)',
  Overcollateralization: 'color-mix(in srgb, var(--color-ink-muted) 50%, var(--color-paper))',
  BBB: 'var(--lib-c3)',
  A: 'var(--lib-c2)',
  AA: 'var(--lib-c1)',
  AAA: 'var(--lib-c4)',
}
const thresholdText = (th: number | null, zeroSeverity: boolean): string => (zeroSeverity ? 'never (no losses at zero severity)' : th === null ? 'never' : `f = ${fmt(th, 1)}%`)

function I91Fig() {
  const [p, setP] = useState<WaterfallParams>(WATERFALL_DEFAULTS)
  const set = (k: 'f' | 'lambda' | 'E') => (v: number) => setP((q) => ({ ...q, [k]: v }))
  const w = useMemo(() => waterfall(p), [p])
  const top = w.rows[w.rows.length - 1].detach
  const yMax = Math.ceil((top + 4) / 10) * 10
  const aa = w.rows.find((r) => r.name === 'AA')!
  const aaa = w.rows.find((r) => r.name === 'AAA')!
  return (
    <Fig
      id="i9-1"
      number="9.3"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Run the subprime waterfall: which tranches lose, and when does the AAA get hit?"
      note="Each band is a slice of the deal, from the excess interest at the bottom to the AAA bonds at the top; the line is the pool's total loss, and every band below it is wiped out. The lecture's stress case, 40 percent defaults at 40 percent severity, leaves the AAAs untouched."
    >
      <PanelGrid>
        <Panel title="Capital structure (percent of the pool)">
          <ChartPlot
            x={[0, 3]}
            y={[0, yMax]}
            xTicks={[]}
            yTicks={niceTicks(0, yMax, 6).filter((v) => v <= yMax)}
            yFormat={(v) => `${fmt(v, 0)}`}
            yLabel="percent of pool, from the bottom"
            label={`Capital structure from the bottom: excess spread ${fmt(p.E, 1)}, overcollateralization 2, BBB 5, A 5, AA 7, AAA 81 percent of the pool. Pool loss L is ${fmt(w.L, 2)} percent. ${w.rows.map((r) => `${r.short} loses ${fmt(r.loss, 2)} points`).join('; ')}.`}
            height={(width) => Math.min(430, Math.max(320, width * 0.9))}
          >
            {(c) => {
              const px = (v: number) => c.sy(v)
              const x0 = c.sx(0.35)
              const bw = c.sx(1.6) - c.sx(0.35)
              return (
                <g>
                  {w.rows.map((r) => (
                    <g key={r.name}>
                      <rect x={x0} y={px(r.detach)} width={bw} height={Math.max(0, px(r.attach) - px(r.detach))} style={{ fill: TRANCHE_SERIES[r.name], fillOpacity: 0.2, stroke: TRANCHE_SERIES[r.name] }} strokeWidth={1} />
                      {r.loss > 0 ? <rect x={x0} y={px(r.attach + r.loss)} width={bw} height={Math.max(0, px(r.attach) - px(r.attach + r.loss))} style={{ fill: TRANCHE_SERIES[r.name], fillOpacity: 0.85 }} /> : null}
                      {(px(r.attach) - px(r.detach)) >= 13 ? (
                        <text x={x0 + bw + 8} y={(px(r.attach) + px(r.detach)) / 2 + 4} fontSize={11} className="fill-ink">{r.short}{r.fraction > 0 ? ` (${fmt(r.fraction * 100, 0)}% lost)` : ''}</text>
                      ) : null}
                    </g>
                  ))}
                  <line x1={x0 - 6} x2={x0 + bw + 6} y1={px(w.L)} y2={px(w.L)} style={{ stroke: 'var(--color-accent)' }} strokeWidth={3} />
                  <text x={x0 - 8} y={px(w.L) - 6} textAnchor="start" fontSize={11} fontWeight={700} style={{ fill: 'var(--color-accent)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>pool loss L = {fmt(w.L, 2)}</text>
                </g>
              )
            }}
          </ChartPlot>
        </Panel>
        <Panel title="Tranches">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[22rem] border-collapse text-sm tabular-nums">
              <caption className="sr-only">Attachment, detachment, loss and percent lost for each tranche</caption>
              <thead>
                <tr className="border-b border-line-strong text-ink-muted">
                  <th scope="col" className="py-1 pr-2 text-left font-normal">Tranche</th>
                  <th scope="col" className="py-1 pr-2 text-right font-normal">Attaches</th>
                  <th scope="col" className="py-1 pr-2 text-right font-normal">Detaches</th>
                  <th scope="col" className="py-1 pr-2 text-right font-normal">Loss</th>
                  <th scope="col" className="py-1 text-right font-normal">Lost</th>
                </tr>
              </thead>
              <tbody>
                {[...w.rows].reverse().map((r) => (
                  <tr key={r.name} className="border-b border-line">
                    <th scope="row" className="py-1 pr-2 text-left font-normal">
                      <span aria-hidden="true" className="mr-2 inline-block h-2.5 w-3 rounded-[2px] align-middle" style={{ background: TRANCHE_SERIES[r.name] }} />
                      {r.short}
                    </th>
                    <td className="py-1 pr-2 text-right">{fmt(r.attach, 1)}</td>
                    <td className="py-1 pr-2 text-right">{fmt(r.detach, 1)}</td>
                    <td className="py-1 pr-2 text-right">{fmt(r.loss, 2)}</td>
                    <td className="py-1 text-right">{fmt(r.fraction * 100, 1)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Lines>
            <p>Pool loss L = {fmt(w.L, 2)}%</p>
            <p>AA first loses at {thresholdText(aa.threshold, w.zeroSeverity)}</p>
            <p>AAA first loses at {thresholdText(aaa.threshold, w.zeroSeverity)}</p>
          </Lines>
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <ControlGrid max={3}>
          <StrictSliderField name="f" label="Default rate f" value={p.f} min={0} max={100} step={1} unit="percent" onChange={set('f')} format={(v) => fmt(v, 0)} />
          <StrictSliderField name="λ" label="Severity λ" value={p.lambda} min={0} max={100} step={1} unit="percent" onChange={set('lambda')} format={(v) => fmt(v, 0)} />
          <StrictSliderField name="E" label="Excess spread E" value={p.E} min={0} max={15} step={0.5} unit="percent of pool" onChange={set('E')} format={(v) => fmt(v, 1)} />
        </ControlGrid>
        <div className="mt-4">
          <OnOff label="70 percent refinance first (only 30 percent of borrowers can default)" value={p.refi} onChange={(v) => setP((q) => ({ ...q, refi: v }))} />
        </div>
        <ButtonRow label="Cases and reset">
          <ActionButton onClick={() => setP((q) => ({ ...q, f: 40, lambda: 40, refi: false }))}>Lecture stress case</ActionButton>
          <ActionButton onClick={() => setP((q) => ({ ...q, f: 50, lambda: 60, refi: false }))}>Severe case</ActionButton>
          <ResetButton onClick={() => setP(WATERFALL_DEFAULTS)} />
        </ButtonRow>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f9-3 ───────────────────────── */

function F93Fig() {
  const paths = betPaths()
  const tag = (a: number, b: number): string => {
    const h = betAt(a, b)
    return `−${fmt(h.lose, 1)} / +${fmt(h.win, 1)}`
  }
  const fmtV = (v: number): string => fmt(v, 1).replace(/\.0$/, '')
  return (
    <Fig
      id="f9-3"
      number="9.4"
      title="Hedging a best-of-three bet game by game gives the same total on every path."
      note="Each node shows the marked value of the fan's series bet and the one-game bet placed with the bookie there. Follow any path: the fan bet and the bookie bets add up to 29.6, the value at the start."
    >
      <ChartFrame
        label="Unrecombined tree of the best-of-three with the fan's series bet of plus or minus 100 and Yankee win probability 0.6. Node values: start 29.6, after Y 68, after P minus 28, 1 to 1 twice 20. One-game bookie bets (lose if Yankees win / win if Phillies win): start 38.4 / 57.6, after Y 32 / 48, after P 48 / 72, at 1 to 1 80 / 120. Every one of the six paths totals 29.6."
        height={(w) => Math.round(Math.min(480, Math.max(400, w * 0.85)))}
      >
        {(w, h) => {
          // Narrow containers (phones, high zoom) get their own layout: smaller nodes, bare Y/P edge names and no
          // per-node bet text (those bets are listed in HTML under the figure), so nothing collides at 11 px.
          const narrow = w < 520
          const padL = narrow ? 22 : 28
          const padR = narrow ? 74 : 96
          const nodeR = narrow ? 15 : 19
          const X = (g: number) => padL + (g / 3) * (w - padL - padR)
          const rowH = (h - 68) / 5
          const Y = (r: number) => 28 + r * rowH
          const nodes: Record<string, { x: number; y: number; v: number; tag: string }> = {
            root: { x: X(0), y: Y(2.5), v: betValue(0, 0), tag: tag(0, 0) },
            Y: { x: X(1), y: Y(0.75), v: betValue(1, 0), tag: tag(1, 0) },
            P: { x: X(1), y: Y(4.25), v: betValue(0, 1), tag: tag(0, 1) },
            YP: { x: X(2), y: Y(1.5), v: betValue(1, 1), tag: tag(1, 1) },
            PY: { x: X(2), y: Y(3.5), v: betValue(1, 1), tag: tag(1, 1) },
          }
          const leaves: Record<string, { x: number; y: number; fan: number }> = {
            YY: { x: X(2), y: Y(0), fan: 100 },
            YPY: { x: X(3), y: Y(1), fan: 100 },
            YPP: { x: X(3), y: Y(2), fan: -100 },
            PYY: { x: X(3), y: Y(3), fan: 100 },
            PYP: { x: X(3), y: Y(4), fan: -100 },
            PP: { x: X(2), y: Y(5), fan: -100 },
          }
          const pos = (id: string) => nodes[id] ?? leaves[id]
          const E = (a: string, b: string, up: boolean) => {
            const A = pos(a)
            const B = pos(b)
            const s = up ? 'lib-c1' : 'lib-c2'
            return (
              <g key={`${a}-${b}`}>
                <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} style={{ stroke: `var(--${s})` }} strokeWidth={2} />
                <text x={(A.x + B.x) / 2} y={(A.y + B.y) / 2 + (up ? -6 : 14)} textAnchor="middle" fontSize={11} fontWeight={600} style={{ fill: `var(--${s})` }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
                  {narrow ? (up ? 'Y' : 'P') : up ? 'Y (0.6)' : 'P (0.4)'}
                </text>
              </g>
            )
          }
          return (
            <g>
              {E('root', 'Y', true)}
              {E('root', 'P', false)}
              {E('Y', 'YY', true)}
              {E('Y', 'YP', false)}
              {E('P', 'PY', true)}
              {E('P', 'PP', false)}
              {E('YP', 'YPY', true)}
              {E('YP', 'YPP', false)}
              {E('PY', 'PYY', true)}
              {E('PY', 'PYP', false)}
              {Object.entries(nodes).map(([id, n]) => (
                <g key={id}>
                  <circle cx={n.x} cy={n.y} r={nodeR} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c3)' }} strokeWidth={2} />
                  <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize={narrow ? 11 : 12} fontWeight={700} style={{ fill: 'var(--color-ink)' }}>{fmtV(n.v)}</text>
                  {narrow ? null : <text x={n.x} y={n.y + 33} textAnchor="middle" fontSize={11} className="fill-ink-muted">bet: {n.tag}</text>}
                </g>
              ))}
              {Object.entries(leaves).map(([id, l]) => {
                const tot = paths.find((p) => p.path === id)!.total
                return (
                  <g key={id}>
                    <rect x={l.x - 5} y={l.y - 5} width={10} height={10} style={{ fill: `var(--${l.fan > 0 ? 'lib-c1' : 'lib-c2'})` }} />
                    <text x={l.x + 10} y={l.y - 1} fontSize={11} className="fill-ink-muted">fan {l.fan > 0 ? '+' : '−'}100</text>
                    <text x={l.x + 10} y={l.y + 12} fontSize={11} fontWeight={700} style={{ fill: 'var(--color-ink)' }}>total {fmt(tot, 1)}</text>
                  </g>
                )
              })}
              <g className="fill-ink-muted" fontSize={11} textAnchor="middle">
                {[0, 1, 2, 3].map((g) => (
                  <text key={g} x={X(g)} y={h - 6}>{narrow ? g : `game ${g}`}</text>
                ))}
              </g>
            </g>
          )
        }}
      </ChartFrame>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Y: Yankees win the game (0.6)</LegendItem>
        <LegendItem series="lib-c2">P: Phillies win the game (0.4)</LegendItem>
        <li>circle: marked value V of the fan's bet; bet: −x / +y means lose x if the Yankees win the game, win y if the Phillies win it</li>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted tabular-nums">
        Columns are games played (0 to 3). Bookie bet at each node (−x / +y): start {tag(0, 0)}; after Y {tag(1, 0)}; after P {tag(0, 1)}; at 1 to 1 {tag(1, 1)}.
      </p>
      <ul className="mt-3 space-y-1 text-sm leading-relaxed text-ink tabular-nums">
        {paths.map((p) => (
          <li key={p.path}>
            {p.path}: {p.leaf < 0 ? '−' : ''}100 {p.bets.map((b) => `${b < 0 ? '−' : '+'} ${fmt(Math.abs(b), 1)}`).join(' ')} = {fmt(p.total, 1)}
          </li>
        ))}
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f9-4 ───────────────────────── */

function F94Fig() {
  const m = useMemo(() => hedgeModel(HEDGE_DEFAULTS), [])
  const o = useMemo(() => oneStep(m), [m])
  const ray = 180 / o.longDown
  const short: Pt = [o.shortPayoff, o.shortPayoff]
  const pts: { name: string; at: Pt; note: string }[] = [
    { name: 'one unit of the long bond', at: [o.longUp, o.longDown], note: 'payoffs next year' },
    { name: `one-year bond, ${fmt(o.shortCost, 4)} dollars`, at: short, note: 'same payoff in both states' },
    { name: `${fmt(o.xL, 6)} units of the long bond`, at: o.longPoint, note: 'long-bond holding' },
    { name: 'target obligation', at: o.target, note: 'what the short mortgage position owes' },
  ]
  return (
    <Fig
      id="f9-4"
      number="9.5"
      title="One step of the mortgage hedge: reaching the obligation with a long bond and a one-year bond."
      note="Each point is a pair of payoffs next year, one for each interest-rate state. The short bond moves you along the diagonal, the long bond off it; 0.1704 units of the long bond plus 74.82 dollars in the one-year bond deliver exactly what the short mortgage position owes in both states."
    >
      <EqualWrap maxWidth={equalMaxWidth(180, 180, 400, 76)}>
        <ChartPlot
          x={[0, 180]}
          y={[0, 180]}
          xTicks={[0, 30, 60, 90, 120, 150, 180]}
          yTicks={[0, 30, 60, 90, 120, 150, 180]}
          xFormat={(v) => String(v)}
          yFormat={(v) => String(v)}
          xLabel="up payoff"
          yLabel="down payoff"
          label={`State-payoff plane with equal scales. One unit of the long bond pays (${fmt(o.longUp, 4)}, ${fmt(o.longDown, 4)}). ${fmt(o.shortCost, 4)} dollars in the one-year bond pay (${fmt(o.shortPayoff, 4)}, ${fmt(o.shortPayoff, 4)}) on the 45-degree line. ${fmt(o.xL, 6)} units of the long bond pay (${fmt(o.longPoint[0], 4)}, ${fmt(o.longPoint[1], 4)}). Adding the one-year bond payoff along the diagonal reaches the target (${fmt(o.target[0], 4)}, ${fmt(o.target[1], 4)}).`}
          height={equalHeight(180, 180, 76, 60)}
        >
          {(c) => (
            <g>
              <Seg c={c} a={[0, 0]} b={[180, 180]} series="muted" dashed width={1.5} />
              <Lbl c={c} at={[180, 180]} anchor="end" dx={-4} dy={32} size={11}>one-year bond: same payoff both states</Lbl>
              <Seg c={c} a={[0, 0]} b={[o.longUp * ray, 180]} series="lib-c1" width={1} dotted />
              <Arr c={c} from={[0, 0]} to={o.longPoint} series="lib-c1" width={2.5} />
              <Arr c={c} from={o.longPoint} to={o.target} series="lib-c2" width={2.5} />
              <ChartMarker c={c} at={[o.longUp, o.longDown]} series="lib-c1" size={5} shape="diamond" title="one unit of the long bond" />
              <ChartMarker c={c} at={o.longPoint} series="lib-c1" size={4.5} title="0.1704 units of the long bond" />
              <ChartMarker c={c} at={short} series="lib-c2" size={4.5} shape="square" title="one-year bond payoff" />
              <ChartMarker c={c} at={o.target} series="lib-c3" size={8} title="target obligation" />
              {c.width >= 420 ? (
                <>
                  <Lbl c={c} at={[o.longUp, o.longDown]} anchor="end" dx={-9} dy={-4} series="lib-c1" size={11}>1 unit of long bond</Lbl>
                  <Lbl c={c} at={o.longPoint} dx={9} dy={15} series="lib-c1" size={11}>0.1704 units</Lbl>
                  <Lbl c={c} at={short} dx={10} dy={16} series="lib-c2" size={11}>74.82 dollars short bond</Lbl>
                  <Lbl c={c} at={o.target} dx={12} dy={-4} series="lib-c3" size={11} bold>target</Lbl>
                  <Lbl c={c} at={[100, 42]} size={11}>gap of target {fmt(o.gapTarget, 4)}</Lbl>
                  <Lbl c={c} at={[100, 42]} dy={14} size={11}>gap of long bond {fmt(o.gapLong, 4)}</Lbl>
                  <Lbl c={c} at={[100, 42]} dy={28} size={11} bold>= {fmt(o.xL, 6)} units</Lbl>
                </>
              ) : (
                /* Narrow container: one short tag per point (the list under the figure spells each out, with the gaps). */
                <>
                  <Lbl c={c} at={[o.longUp, o.longDown]} anchor="end" dx={-9} dy={-4} series="lib-c1" size={11}>1 unit</Lbl>
                  <Lbl c={c} at={o.longPoint} dx={9} dy={15} series="lib-c1" size={11}>x_L</Lbl>
                  <Lbl c={c} at={short} dx={10} dy={16} series="lib-c2" size={11}>$74.82</Lbl>
                  <Lbl c={c} at={o.target} anchor="end" dx={-12} dy={-4} series="lib-c3" size={11} bold>target</Lbl>
                </>
              )}
            </g>
          )}
        </ChartPlot>
      </EqualWrap>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">long-bond direction</LegendItem>
        <LegendItem series="lib-c2">one-year bond, along the 45-degree direction</LegendItem>
        <LegendItem series="lib-c3">target obligation</LegendItem>
      </ul>
      <p className="mt-3 text-sm leading-relaxed text-ink-muted tabular-nums">
        Axes: up payoff = payoff if rates rise (up state, r = 7.3284%); down payoff = payoff if rates fall (down state, r = 4.9124%). x_L = {fmt(o.xL, 6)} units of the long bond = gap of target {fmt(o.gapTarget, 4)} ÷ gap of long bond {fmt(o.gapLong, 4)}.
      </p>
      <ul className="mt-3 space-y-1 text-sm leading-relaxed text-ink tabular-nums">
        {pts.map((p) => (
          <li key={p.name}>
            {p.name}: ({fmt(p.at[0], 4)}, {fmt(p.at[1], 4)}) <span className="text-ink-muted">— {p.note}</span>
          </li>
        ))}
      </ul>
      <p className="mt-3 inline-block rounded-sm border border-line-strong px-3 py-2 text-sm text-ink tabular-nums">
        Cost: {fmt(o.xL, 6)} × {fmt(m.Vb[0][0], 4)} + {fmt(o.shortCost, 4)} = {fmt(o.longCost, 4)} + {fmt(o.shortCost, 4)} = {fmt(o.cost, 4)} = V₀
      </p>
    </Fig>
  )
}

/* ───────────────────────── i9-2 ───────────────────────── */

function I92Fig() {
  const [prm, setPrm] = useState<HedgeParams>(HEDGE_DEFAULTS)
  const [moves, setMoves] = useState<number[]>([])
  const set = (k: keyof HedgeParams) => (v: number) => {
    setPrm((q) => ({ ...q, [k]: v }))
    setMoves([])
  }
  const m = useMemo(() => hedgeModel(prm), [prm])
  const walk = useMemo(() => walkPath(m, moves), [m, moves])
  const immediate = m.prepay[0][0]
  const closed = walk.status !== 'continuing'
  const node = !closed ? hedgeAt(m, walk.t, walk.j) : null
  const dots: RateDot[] = useMemo(() => {
    const out: RateDot[] = []
    for (let t = 0; t < m.N; t++) for (let j = 0; j <= t; j++) out.push({ t, rate: m.r[t][j] * 100, exercise: m.prepay[t][j] })
    return out
  }, [m])
  const pathPts = useMemo(() => {
    const pts: { t: number; rate: number }[] = [{ t: 0, rate: m.r[0][0] * 100 }]
    let j = 0
    moves.forEach((mv, i) => {
      j += mv
      const t = i + 1
      pts.push({ t, rate: m.r[t][j] * 100 })
    })
    return pts
  }, [m, moves])
  const cur = pathPts[pathPts.length - 1]
  const go = (mv: number) => setMoves((a) => [...a, mv])
  const toEnd = () => {
    const a = [...moves]
    let w = walkPath(m, a)
    while (w.status === 'continuing') {
      a.push(Math.random() < 0.5 ? 1 : 0)
      w = walkPath(m, a)
    }
    setMoves(a)
  }
  const holdMax = node ? Math.max(Math.abs(node.longDollars), Math.abs(node.shortDollars), node.cu, node.cd, 1) * 1.15 : 1
  const holdMin = node ? Math.min(0, node.longDollars, node.shortDollars) * 1.15 : 0
  const hT = niceTicks(holdMin, holdMax, 4)
  const profit = m.Vn[0][0] - m.V[0][0]
  return (
    <Fig
      id="i9-2"
      number="9.6"
      kind="Interactive"
      title="Walk down the interest-rate tree and keep a short mortgage position perfectly hedged."
      note="The market prices the mortgage as if nobody prepays; you know better, sell it short and keep the difference. At each node you hold just enough of the long bond and the one-year bond to owe nothing extra next year, whatever rates do; the money-added column stays at zero."
    >
      {immediate ? (
        <p className="mb-3 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">the homeowner prepays immediately: nothing to hedge</p>
      ) : null}
      <RateTreeChart
        dots={dots}
        dateMax={m.N}
        path={pathPts}
        current={closed ? undefined : cur}
        label={`Interest-rate tree for the mortgage over ${m.N} dates. Filled nodes are prepayment nodes. The path walked so far has ${moves.length} moves and is at date ${walk.t}, rate ${fmt(cur.rate, 4)} percent; status ${walk.status}.`}
      />
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <li className="flex items-center gap-2">
          <svg width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="4" style={{ fill: 'var(--lib-c3)', stroke: 'var(--lib-c3)' }} /></svg>
          prepay node
        </li>
        <li className="flex items-center gap-2">
          <svg width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="4" style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c1)' }} strokeWidth={1.5} /></svg>
          other node
        </li>
        <LegendItem series="lib-c2">path walked so far (ringed: current node)</LegendItem>
      </ul>
      <div className="mt-4">
        <ControlGrid max={3}>
          <StrictSliderField name="r0" label="Starting rate r0" value={prm.r0} min={1} max={12} step={0.1} unit="percent" onChange={set('r0')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="σ" label="Volatility σ" value={prm.sigma} min={0} max={40} step={1} unit="percent" onChange={set('sigma')} format={(v) => fmt(v, 0)} />
          <StrictSliderField name="M" label="Mortgage rate M" value={prm.M} min={2} max={15} step={0.1} unit="percent" onChange={set('M')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="c" label="Hedge-bond coupon c" value={prm.c} min={0} max={15} step={0.5} unit="percent" onChange={set('c')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="N" label="Maturity N" value={prm.N} min={2} max={30} step={1} unit="years" onChange={set('N')} format={(v) => fmt(v, 0)} />
        </ControlGrid>
        <ButtonRow label="Walk the tree">
          <ActionButton onClick={() => go(1)} disabled={closed || immediate}>rates up</ActionButton>
          <ActionButton onClick={() => go(0)} disabled={closed || immediate}>rates down</ActionButton>
          <ActionButton onClick={toEnd} disabled={closed || immediate}>random path to the end</ActionButton>
          <ActionButton onClick={() => setMoves((a) => a.slice(0, -1))} disabled={moves.length === 0}>back one step</ActionButton>
          <ResetButton
            onClick={() => {
              setPrm(HEDGE_DEFAULTS)
              setMoves([])
            }}
          />
        </ButtonRow>
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="Optimal value V₀" value={fmt(m.V[0][0], 2)} />
          <Stat label="Market (never-prepay) value" value={fmt(m.Vn[0][0], 2)} />
          <Stat label="Profit (market − optimal)" value={fmt(profit, 2)} emphasis />
        </StatGrid>
      </div>
      <p className="label-mono mb-2 mt-5 text-ink-muted">Current node</p>
      <StatGrid cols={3}>
        <Stat label="Rate" value={`${fmt(m.r[walk.t][walk.j] * 100, 4)}%`} />
        <Stat label="Marked value V" value={walk.status === 'matured' ? '0.0000' : f4(m.V[walk.t][walk.j])} />
        <Stat label="Status" value={walk.status === 'continuing' ? 'continuing' : walk.status === 'prepaid' ? 'prepaid: position closed' : 'matured: position closed'} sub={walk.delivered !== null ? `delivered ${fmt(walk.delivered, 4)}` : undefined} emphasis />
        {node ? (
          <>
            <Stat label="Long-bond units x_L" value={f4(node.xL)} />
            <Stat label="Dollars in long bond x_L·Vb" value={fmt(node.longDollars, 2)} />
            <Stat label="Dollars in one-year bond S" value={fmt(node.shortDollars, 2)} />
            <Stat label="Target if rates rise c_u" value={f4(node.cu)} />
            <Stat label="Target if rates fall c_d" value={f4(node.cd)} />
          </>
        ) : null}
        <Stat label="Running total of money added" value={fmt(Math.abs(walk.added) < 5e-9 ? 0 : walk.added, 2)} sub="always 0.00 up to rounding" />
      </StatGrid>
      {node?.noRisk ? (
        <Lines>
          <p>no rate risk: no long-bond hedge needed</p>
        </Lines>
      ) : null}
      {node ? (
        <>
          <p className="label-mono mb-1 mt-4 text-ink-muted">Holdings now (dollars)</p>
          <ChartPlot
            x={[0, 3]}
            y={[hT[0], hT[hT.length - 1]]}
            xTicks={[1, 2]}
            yTicks={hT}
            xFormat={(v) => (v === 1 ? 'long bond' : 'one-year bond')}
            yFormat={(v) => fmt(v, 0)}
            label={`Current holdings: ${fmt(node.longDollars, 2)} dollars in the long bond and ${fmt(node.shortDollars, 2)} dollars in the one-year bond. Targets for next year: ${fmt(node.cu, 4)} if rates rise and ${fmt(node.cd, 4)} if they fall.`}
            height={(w) => Math.min(250, Math.max(190, w * 0.4))}
          >
            {(c) => (
              <g>
                <HRule c={c} y={0} series="lib-ink" dashed={false} width={1.25} />
                <SBar c={c} x={1} w={0.8} to={node.longDollars} series="lib-c1" title={`long bond: ${fmt(node.longDollars, 2)}`} />
                <SBar c={c} x={2} w={0.8} to={node.shortDollars} series="lib-c2" title={`one-year bond: ${fmt(node.shortDollars, 2)}`} />
                <Lbl c={c} at={[1, node.longDollars]} anchor="middle" dy={node.longDollars >= 0 ? -6 : 14} size={11}>{fmt(node.longDollars, 2)}</Lbl>
                <Lbl c={c} at={[2, node.shortDollars]} anchor="middle" dy={node.shortDollars >= 0 ? -6 : 14} size={11}>{fmt(node.shortDollars, 2)}</Lbl>
              </g>
            )}
          </ChartPlot>
        </>
      ) : null}
      <p className="label-mono mb-1 mt-4 text-ink-muted">Ledger of the path</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-sm tabular-nums">
          <caption className="sr-only">Date, rate, payment made, wealth before and after, and money added for every move of the path</caption>
          <thead>
            <tr className="border-b border-line-strong text-ink-muted">
              {['Date', 'Move', 'Rate', 'Payment made', 'Wealth before', 'Wealth after payment', 'Money added'].map((h) => (
                <th key={h} scope="col" className="py-1 pr-3 text-right font-normal first:text-left">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {walk.ledger.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-2 text-ink-muted">No moves yet: press “rates up” or “rates down”.</td>
              </tr>
            ) : (
              walk.ledger.map((row, i) => (
                <tr key={i} className="border-b border-line">
                  <td className="py-1 pr-3 text-left">{row.t} → {row.t + 1}</td>
                  <td className="py-1 pr-3 text-right">{row.move}</td>
                  <td className="py-1 pr-3 text-right">{fmt(row.rate * 100, 4)}%</td>
                  <td className="py-1 pr-3 text-right">{fmt(row.payment, 4)}</td>
                  <td className="py-1 pr-3 text-right">{fmt(row.before, 4)}</td>
                  <td className="py-1 pr-3 text-right">{fmt(row.after, 4)}</td>
                  <td className="py-1 pr-3 text-right">{fmt(Math.abs(row.added) < 5e-9 ? 0 : row.added, 2)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f9-5 ───────────────────────── */

const X8 = mortgageSchedule(0.08, 30).X
const PANELS = [
  { title: 'A: 10-year 9% bond', series: 'lib-c1' as const, flows: bondFlows(9, 10), yMax: 0.52, yTicks: [0, 0.1, 0.2, 0.3, 0.4, 0.5], mid: false },
  { title: 'B: 30-year 9% bond', series: 'lib-c2' as const, flows: bondFlows(9, 30), yMax: 0.15, yTicks: [0, 0.05, 0.1, 0.15], mid: true },
  { title: `C: 30-year level annuity, X = ${fmt(X8, 4)}`, series: 'lib-c3' as const, flows: annuityFlows(X8, 30), yMax: 0.15, yTicks: [0, 0.05, 0.1, 0.15], mid: true },
]

function F95Fig() {
  const res = useMemo(() => PANELS.map((p) => averageLife(p.flows, 0.06)), [])
  return (
    <Fig
      id="f9-5"
      number="9.7"
      title="Average life is the balance point of a bond's present-value weights."
      note="Each bar is the share of the stream's present value paid in that year at 6 percent; the triangle is where the bars balance. The 30-year bond's large final payment is already heavily discounted, and the annuity, with no principal at the end, balances before year 12."
    >
      <div className="space-y-6">
        {PANELS.map((p, k) => {
          const r = res[k]
          const n = p.flows.length
          return (
            <Panel key={p.title} title={`${p.title} — PV ${fmt(r.pv, 4)}, average life ${fmt(r.life, 4)}`}>
              <ChartPlot
                x={[0.4, 30.6]}
                y={[0, p.yMax]}
                xTicks={(w) => (w < 440 ? [1, 10, 20, 30] : [1, 5, 10, 15, 20, 25, 30])}
                yTicks={p.yTicks}
                xFormat={(v) => String(v)}
                yFormat={(v) => fmt(v, 2)}
                xLabel={k === 2 ? 'year t' : undefined}
                yLabel="weight w_t"
                label={`${p.title}: present-value weights by year at 6 percent. First weight ${fmt(r.weights[0], 4)}, last weight ${fmt(r.weights[n - 1], 4)}, present value ${fmt(r.pv, 4)}, average life ${fmt(r.life, 4)} years.`}
                height={(w) => Math.min(250, Math.max(190, w * 0.38))}
              >
                {(c) => (
                  <g>
                    {p.mid ? <VRule c={c} x={15} series="muted" dotted /> : null}
                    {r.weights.map((wt, i) => (
                      <SBar key={i} c={c} x={i + 1} w={0.72} to={wt} series={p.series} title={`year ${i + 1}: ${fmt(wt, 4)}`} />
                    ))}
                    {p.mid ? <Lbl c={c} at={[15, p.yMax]} dx={5} dy={13} size={11}>middle of 30 years</Lbl> : null}
                    <Seg c={c} a={[r.life, 0]} b={[r.life, p.yMax * 0.88]} series="lib-ink" width={1} />
                    <AxisTriangle x={c.sx(r.life)} y={c.sy(0)} series="lib-ink" size={6.5} />
                    <Lbl c={c} at={[r.life, p.yMax * 0.88]} anchor="end" dx={-4} dy={4} size={11} bold>average life {fmt(r.life, 2)}</Lbl>
                  </g>
                )}
              </ChartPlot>
            </Panel>
          )
        })}
      </div>
    </Fig>
  )
}

export function Ch09Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f9-1':
      return <F91Fig />
    case 'f9-2':
      return <F92Fig />
    case 'i9-1':
      return <I91Fig />
    case 'f9-3':
      return <F93Fig />
    case 'f9-4':
      return <F94Fig />
    case 'i9-2':
      return <I92Fig />
    case 'f9-5':
      return <F95Fig />
    default:
      return null
  }
}

