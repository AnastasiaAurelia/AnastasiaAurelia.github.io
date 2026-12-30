import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx, type ChartColour } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { Area, Badge, Check, ChartMarker, ClipBox, Fig, Key, Lbl, Panel, PanelGrid, Reading, Seg, Trace, VRule, XDrag, ACCENT, narrow, num, sample, thin, ticks } from './shared'
import { HT_DEFAULT, abarBank, abarDirect, abarSlope, bandWidth, contractOf, holmstromTirole, regimeOf, splitBars, type HTParams, type HTResult, type Regime } from './math-ch02'

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'f2-1':
      return <F21Fig />
    case 'f2-2':
      return <F22Fig />
    case 'f2-3':
      return <F23Fig />
    case 'f2-4':
      return <F24Fig />
    case 'i2-1':
      return <I21Fig />
    case 'f2-5':
      return <F25Fig />
    default:
      return null
  }
}

/* ───────────────────────── f2-1: T-accounts ───────────────────────── */

interface Cell {
  text: string
  /** Entrepreneur-run projects are tinted. */
  tint?: boolean
  /** Claim tags (same tag on a liability and an asset = one claim). */
  tags?: { n: string; series: 'lib-c2' | 'lib-c3' }[]
}

function Tag({ n, series }: { n: string; series: 'lib-c2' | 'lib-c3' }) {
  return (
    <span className="ml-1.5 inline-flex min-w-[1.35rem] justify-center rounded-full border px-1 text-xs font-semibold leading-snug text-ink" style={{ borderColor: `var(--${series})`, background: `color-mix(in oklab, var(--${series}) 28%, transparent)` }}>
      {n}
    </span>
  )
}

function TAccount({ name, assets, liabs }: { name: string; assets: Cell[]; liabs: Cell[] }) {
  const col = (cells: Cell[], head: string, right?: boolean) => (
    <div className={`min-w-0 ${right ? 'border-l border-line-strong' : ''}`}>
      <p className="label-mono border-b border-line px-2 py-1 text-ink-muted">{head}</p>
      <ul className="space-y-1 p-2">
        {cells.map((c, i) => (
          <li key={i} className="rounded-sm px-1.5 py-1 text-sm leading-snug text-ink" style={c.tint ? { background: 'color-mix(in oklab, var(--lib-c1) 26%, transparent)' } : undefined}>
            {c.text}
            {c.tags?.map((t) => <Tag key={t.n} n={t.n} series={t.series} />)}
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <div role="group" aria-label={`Balance sheet of ${name}`} className="rounded-sm border border-line-strong">
      <p className="border-b border-line-strong px-2 py-1 text-sm font-semibold text-ink">{name}</p>
      <div className="grid grid-cols-2">
        {col(assets, 'Assets')}
        {col(liabs, 'Liabilities', true)}
      </div>
    </div>
  )
}

function F21Fig() {
  const t = (n: string, series: 'lib-c2' | 'lib-c3') => ({ n, series })
  return (
    <Fig
      id="f2-1"
      number="2.1"
      evidence="SYNTHESIS"
      title="From Robinson Crusoe to banks: the same project on three sets of balance sheets."
      note="Each box is a balance sheet: what an agent owns on the left, how it is financed on the right. Numbered tags link a liability of one agent to the same claim held as an asset by another. Robinson needs no finance because owner and manager coincide; delegation creates claims, and a bank adds a layer of claims between households and firms."
    >
      <PanelGrid cols={3}>
        <Panel title="A. Robinson Crusoe">
          <TAccount name="Robinson" assets={[{ text: 'Projects (farm)', tint: true }]} liabs={[{ text: 'Equity' }]} />
        </Panel>
        <Panel title="B. Direct finance">
          <div className="space-y-3">
            <TAccount name="Firm" assets={[{ text: 'Projects', tint: true }]} liabs={[{ text: 'Debt (bonds)', tags: [t('1', 'lib-c2')] }, { text: 'Equity (shares)', tags: [t('2', 'lib-c2')] }]} />
            <TAccount name="Household" assets={[{ text: "Firm's bonds", tags: [t('1', 'lib-c2')] }, { text: "Firm's shares", tags: [t('2', 'lib-c2')] }]} liabs={[{ text: 'Equity' }]} />
          </div>
        </Panel>
        <Panel title="C. Finance via a bank">
          <div className="space-y-3">
            <TAccount name="Bank" assets={[{ text: 'Loans to firms', tags: [t('3', 'lib-c3')] }, { text: 'Other assets' }]} liabs={[{ text: 'Deposits', tags: [t('4', 'lib-c3')] }, { text: 'Equity (bank shares)', tags: [t('5', 'lib-c3')] }]} />
            <TAccount name="Firm" assets={[{ text: 'Projects', tint: true }]} liabs={[{ text: 'Debt (bonds)', tags: [t('1', 'lib-c2')] }, { text: 'Bank loan', tags: [t('3', 'lib-c3')] }, { text: 'Shares', tags: [t('2', 'lib-c2')] }]} />
            <TAccount name="Household" assets={[{ text: "Firm's bonds", tags: [t('1', 'lib-c2')] }, { text: 'Shares of firms and banks', tags: [t('2', 'lib-c2'), t('5', 'lib-c3')] }, { text: 'Bank deposits', tags: [t('4', 'lib-c3')] }]} liabs={[{ text: 'Equity' }]} />
          </div>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <li>
          <Tag n="1" series="lib-c2" /> Firm's debt (bonds) is the household's bond holding. <Tag n="2" series="lib-c2" /> Firm shares are the household's shares.
        </li>
        <li>
          <Tag n="3" series="lib-c3" /> The firm's bank loan is the bank's loan to the firm. <Tag n="4" series="lib-c3" /> Bank deposits are the household's deposits. <Tag n="5" series="lib-c3" /> Bank shares are held by the household.
        </li>
        <li>Tinted cells (blue) are the entrepreneur-run projects. Blue-tagged links are claims between households and firms; the second colour marks claims that run through the bank.</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

function F22Fig() {
  return (
    <Fig
      id="f2-2"
      number="2.2"
      title="The incentive constraint: the entrepreneur works once her share in success reaches B/Δp."
      note="The steep line is the entrepreneur's expected payoff if she works, the flatter lines her payoff if she shirks and enjoys a private benefit. She works only to the right of the crossing, where her share is at least B/Δp = 15/0.3 = 50. Monitoring that cuts the private benefit to 9 moves the crossing left to 30."
    >
      <ChartPlot
        x={[0, 100]}
        y={[0, 90]}
        xTicks={(w) => thin(ticks(0, 100, 10), w, 340)}
        yTicks={ticks(0, 90, 10)}
        xLabel="Entrepreneur's share in success, R_E"
        yLabel="Expected payoff"
        label="Expected payoff of the entrepreneur against her share R_E in success. Working pays 0.9 R_E, a line from (0, 0) to (100, 90). Shirking pays 0.6 R_E + 15, from (0, 15) to (100, 75). Shirking under monitoring pays 0.6 R_E + 9, dashed, from (0, 9) to (100, 69). Working beats shirking from R_E = 50, payoff 45, and beats shirking under monitoring from R_E = 30, payoff 27. Sample points: at R_E = 40 work 36 and shirk 39; at R_E = 60 work 54 and shirk 51. Shares below 50 are the region where she shirks without monitoring."
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.72)))}
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          return (
            <g>
              <Area pts={[[0, 0], [0, 90], [50, 90], [50, 0]]} c={c} series="muted" opacity={0.1} />
              <Area pts={[[50, 0], [50, 90], [100, 90], [100, 0]]} c={c} series="lib-c1" opacity={0.08} />
              <Lbl c={c} at={[25, 86]} anchor="middle" size={11}>
                {wide ? 'shirks (no monitoring)' : 'shirks'}
              </Lbl>
              <Lbl c={c} at={[75, 12]} anchor="middle" size={11}>
                works
              </Lbl>
              <Trace pts={[[0, 0], [100, 90]]} c={c} series="lib-c1" width={2.75} />
              <Trace pts={[[0, 15], [100, 75]]} c={c} series="lib-c2" width={2.75} />
              <Trace pts={[[0, 9], [100, 69]]} c={c} series="lib-c3" width={1.5} dashed />
              <VRule c={c} x={50} y0={0} y1={45} series="lib-c4" dotted />
              <VRule c={c} x={30} y0={0} y1={27} series="lib-c3" dotted />
              <Lbl c={c} at={[100, 90]} dx={-6} dy={13} anchor="end" size={11} series="lib-c1" bold>
                {wide ? 'work: 0.9 R_E' : 'work'}
              </Lbl>
              <Lbl c={c} at={[100, 75]} dx={-6} dy={-7} anchor="end" size={11} series="lib-c2" bold>
                {wide ? 'shirk: 0.6 R_E + 15' : 'shirk'}
              </Lbl>
              <Lbl c={c} at={[100, 69]} dx={-6} dy={15} anchor="end" size={11} series="lib-c3" bold>
                {wide ? 'shirk under monitoring: 0.6 R_E + 9' : 'monitored'}
              </Lbl>
              <ChartMarker c={c} at={[50, 45]} series="lib-c4" size={5.5} />
              <ChartMarker c={c} at={[30, 27]} series="lib-c3" size={5} shape="ring" />
              <Lbl c={c} at={[50, 45]} dx={8} dy={18} size={11} series="lib-c4" bold>
                B/Δp = 50
              </Lbl>
              <Lbl c={c} at={[30, 27]} dx={-8} dy={-9} anchor="end" size={11} series="lib-c3" bold>
                b/Δp = 30
              </Lbl>
              {([[40, 36, 39], [60, 54, 51]] as const).map(([x, w, s]) => (
                <g key={x}>
                  <ChartMarker c={c} at={[x, w]} series="lib-c1" size={3.5} shape="square" />
                  <ChartMarker c={c} at={[x, s]} series="lib-c2" size={3.5} shape="square" />
                  <Lbl c={c} at={[x, Math.max(w, s)]} anchor="middle" dy={-8} size={11}>
                    {String(Math.max(w, s))}
                  </Lbl>
                  <Lbl c={c} at={[x, Math.min(w, s)]} anchor="middle" dy={17} size={11}>
                    {String(Math.min(w, s))}
                  </Lbl>
                </g>
              ))}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Work: 0.9 R_E' },
          { series: 'lib-c2', text: 'Shirk, no monitoring: 0.6 R_E + 15' },
          { series: 'lib-c3', text: 'Shirk under monitoring (dashed): 0.6 R_E + 9' },
          { series: 'lib-c4', text: 'Crossing at R_E = 50 (B/Δp)' },
        ]}
      />
      <Reading items={['Squares: sample points at R_E = 40 (work 36, shirk 39) and R_E = 60 (work 54, shirk 51); the larger payoff is printed above, the smaller below.', 'Hollow circle at 30: where working overtakes shirking under monitoring (b/Δp = 9/0.3 = 30). Light grey region: she shirks without monitoring.']} />
    </Fig>
  )
}

/* ───────────────────────── f2-3 / i2-1 pledgeable-income bars ───────────────────────── */

function PledgeBars({ p, r }: { p: HTParams; r: HTResult }) {
  const s = splitBars(p)
  const showBank = !r.noBank && r.problem === null
  const showDirect = !r.noDirect
  const R = p.R
  const bars: { name: string; y0: number; segs: { from: number; to: number; series: ChartColour; text: string }[] }[] = []
  if (showDirect) bars.push({ name: 'Direct finance', y0: showBank ? 1.75 : 0.9, segs: [{ from: 0, to: s.direct.RE, series: 'lib-c1', text: num(s.direct.RE, 1) }, { from: s.direct.RE, to: R, series: 'lib-c2', text: num(s.direct.small, 1) }] })
  if (showBank) bars.push({ name: 'With a monitoring bank', y0: 0.45, segs: [{ from: 0, to: s.monitored.RE, series: 'lib-c1', text: num(s.monitored.RE, 1) }, { from: s.monitored.RE, to: s.monitored.RE + s.monitored.RB, series: 'lib-c3', text: num(s.monitored.RB, 1) }, { from: s.monitored.RE + s.monitored.RB, to: R, series: 'lib-c2', text: num(s.monitored.small, 1) }] })
  if (bars.length === 0) return <p className="text-sm text-ink-muted">No split to draw: neither direct nor monitored finance is possible with these parameters.</p>
  const bracketFrom = s.monitored.RE + s.monitored.RB
  return (
    <ChartPlot
      x={[0, R]}
      y={[0, 2.7]}
      xTicks={(w) => thin(ticks(0, R, R >= 150 ? 25 : R >= 100 ? 20 : 10).filter((v) => v <= R), w, 340)}
      yTicks={[]}
      xLabel={`Return in success, R = ${num(R, 0)}`}
      label={`Two bars, each splitting the successful project's return of ${num(R, 0)}. ${showDirect ? `Direct finance: the entrepreneur keeps at least ${num(s.direct.RE, 1)} and small investors can be promised up to ${num(s.direct.small, 1)}. ` : 'Direct finance is impossible because pledgeable income is negative. '}${showBank ? `With a monitoring bank: the entrepreneur keeps ${num(s.monitored.RE, 1)}, the bank ${num(s.monitored.RB, 1)} and small investors can be promised up to ${num(s.monitored.small, 1)}, ${num(s.extra, 1)} more than with direct finance.` : ''}`}
      height={(w) => Math.round(Math.min(330, Math.max(250, w * 0.6)))}
    >
      {(c: ChartCtx) => (
        <g>
          {bars.map((b) => (
            <g key={b.name}>
              <Lbl c={c} at={[0, b.y0 + 0.5]} dy={-6} size={12} bold>
                {b.name}
              </Lbl>
              {b.segs.map((sg, i) => {
                const l = c.sx(sg.from)
                const rr = c.sx(sg.to)
                const fits = rr - l >= sg.text.length * 7 + 6
                return (
                  <g key={i}>
                    <rect x={l} y={c.sy(b.y0 + 0.5)} width={Math.max(0, rr - l)} height={c.sy(b.y0) - c.sy(b.y0 + 0.5)} style={{ fill: `var(--${sg.series})`, fillOpacity: 0.8, stroke: `var(--${sg.series})` }} strokeWidth={1.25} />
                    <Lbl c={c} at={[(sg.from + sg.to) / 2, fits ? b.y0 + 0.25 : b.y0]} anchor="middle" dy={fits ? 4 : 15} size={11} bold>
                      {sg.text}
                    </Lbl>
                  </g>
                )
              })}
            </g>
          ))}
          {showBank && showDirect && s.extra > 0 ? (
            <g>
              <Seg c={c} a={[s.direct.RE, 1.75]} b={[s.direct.RE, 0.95]} series="muted" dashed />
              <path d={`M${c.sx(bracketFrom)},${c.sy(1.1) + 6}L${c.sx(bracketFrom)},${c.sy(1.1)}L${c.sx(bracketFrom + s.extra)},${c.sy(1.1)}L${c.sx(bracketFrom + s.extra)},${c.sy(1.1) + 6}`} className="fill-none stroke-ink-muted" strokeWidth={1.5} />
              <Lbl c={c} at={[bracketFrom + s.extra / 2, 1.1]} anchor="middle" dy={-5} size={11} bold>
                +{num(s.extra, 1)}
              </Lbl>
            </g>
          ) : null}
        </g>
      )}
    </ChartPlot>
  )
}

function F23Fig() {
  return (
    <Fig
      id="f2-3"
      number="2.3"
      title="Who can be promised what out of a successful project's 150."
      note="Each bar splits the 150 that a successful cold store earns. The left blocks are the minimum the entrepreneur must keep to stay diligent (and, in the second bar, the minimum the bank must hold to keep monitoring); only the remainder can be promised to small investors. Because b + c = 12 < B = 15, monitoring raises pledgeable income by (15 − 12)/0.3 = 10."
    >
      <PledgeBars p={HT_DEFAULT} r={holmstromTirole(HT_DEFAULT)} />
      <Key
        items={[
          { series: 'lib-c1', text: 'Entrepreneur: R_E ≥ B/Δp = 50 (direct); R_E ≥ b/Δp = 30 (with bank)' },
          { series: 'lib-c3', text: 'Bank: R_B ≥ c/Δp = 10' },
          { series: 'lib-c2', text: 'Small investors: pledgeable P0 ≤ 100 (direct); Pm ≤ 110 (with bank)' },
        ]}
      />
      <Reading items={['Bracket: the extra pledgeable income from monitoring, +10 = (B − b − c)/Δp = (15 − 9 − 3)/0.3, measured against the direct-finance bar (dashed guide at 50).']} />
    </Fig>
  )
}

/* ───────────────────────── net-worth line (f2-4, i2-1) ───────────────────────── */

const REGIME_NAME: Record<Regime, string> = { none: 'not financed', bank: 'bank finance', direct: 'direct finance', bankOnly: 'bank only (corner case)' }
const REGIME_BAND: Record<Regime, string> = { none: 'not financed', bank: 'needs a bank', direct: 'small investors alone', bankOnly: 'bank only' }
const REGIME_SERIES: Record<Regime, ChartColour> = { none: 'muted', bank: 'lib-c3', direct: 'lib-c2', bankOnly: 'lib-c3' }

function intervalsOf(p: HTParams, r: HTResult, top: number): { from: number; to: number; regime: Regime }[] {
  const cuts = Array.from(new Set([0, top, ...[r.Abar, r.AbarBank, p.I - r.IB].filter((v) => Number.isFinite(v)).map((v) => Math.min(top, Math.max(0, v)))])).sort((a, b) => a - b)
  const out: { from: number; to: number; regime: Regime }[] = []
  for (let i = 0; i + 1 < cuts.length; i++) {
    const m = (cuts[i] + cuts[i + 1]) / 2
    const regime = regimeOf(p, r, m)
    const last = out[out.length - 1]
    if (last && last.regime === regime) last.to = cuts[i + 1]
    else out.push({ from: cuts[i], to: cuts[i + 1], regime })
  }
  return out
}

interface LineMarker {
  at: number
  text: string
  anchor: 'start' | 'middle' | 'end'
}

/** The entrepreneur's net-worth line with the regime bands recomputed from the parameters; optional draggable marker. */
function NetWorthLine({ p, r, top, ticksAt, markers, drag }: { p: HTParams; r: HTResult; top: number; ticksAt: number[]; markers?: LineMarker[]; drag?: { value: number; onChange: (v: number) => void } }) {
  const iv = useMemo(() => intervalsOf(p, r, top), [p, r, top])
  const thresholds = [
    { v: r.AbarBank, show: !r.noBank && !r.bandEmpty && r.problem === null, series: 'lib-c4' as const },
    { v: r.Abar, show: !r.noDirect && r.problem !== 'effort', series: 'lib-c4' as const },
  ]
  const summary = iv.map((s) => `${num(s.from, 1)} to ${num(s.to, 1)}: ${REGIME_NAME[s.regime]}`).join('; ')
  return (
    <ChartPlot
      x={[0, top]}
      y={[0, 1]}
      xTicks={ticksAt}
      yTicks={[]}
      xLabel="Entrepreneur's net worth A"
      label={`Net-worth line from 0 to ${num(top, 0)}. Regions: ${summary}.${drag ? ` The marker is at A = ${num(drag.value, 1)}.` : ''}`}
      height={(w) => (w >= 460 ? 215 : 160)}
    >
      {(c: ChartCtx) => {
        const wide = c.width >= 460
        const bandTop = c.sy(0.5)
        const bandH = c.sy(0.12) - bandTop
        const hidden = iv.filter((s) => {
          const wpx = c.sx(s.to) - c.sx(s.from)
          return wpx < REGIME_BAND[s.regime].length * 6.4 + 10
        })
        return (
          <g>
            {iv.map((s, i) => (
              <rect key={i} x={c.sx(s.from)} y={bandTop} width={Math.max(0, c.sx(s.to) - c.sx(s.from))} height={bandH} style={{ fill: `var(--${s.regime === 'none' ? 'color-ink-muted' : REGIME_SERIES[s.regime]})`, fillOpacity: s.regime === 'none' ? 0.18 : 0.5, stroke: 'none' }} />
            ))}
            {wide
              ? iv.map((s, i) => {
                  const wpx = c.sx(s.to) - c.sx(s.from)
                  const name = REGIME_BAND[s.regime]
                  if (wpx >= name.length * 6.4 + 10) {
                    return <Lbl key={i} c={c} at={[(s.from + s.to) / 2, 0.5]} anchor="middle" dy={bandH / 2 + 4} size={11} bold>{name}</Lbl>
                  }
                  const k = hidden.length - 1 - hidden.indexOf(s)
                  const ly = bandTop - 10 - 17 * k
                  const cx = c.sx((s.from + s.to) / 2)
                  return (
                    <g key={i}>
                      <line x1={cx} x2={cx} y1={ly + 3} y2={bandTop} className="stroke-ink-muted" strokeWidth={1} />
                      <text x={c.sx(s.from)} y={ly} fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4} style={{ fill: 'var(--color-ink)' }}>
                        {name}
                      </text>
                    </g>
                  )
                })
              : null}
            {thresholds.map((t, i) => (t.show && t.v <= top ? <VRule key={i} c={c} x={Math.max(0, t.v)} y0={0.12} y1={0.5} series="lib-c4" dashed={false} width={2.5} /> : null))}
            {wide
              ? (markers ?? []).map((m) => (
                  <Lbl key={m.text} c={c} at={[m.at, 0.12]} dx={m.anchor === 'end' ? -3 : m.anchor === 'start' ? 4 : 0} dy={14} anchor={m.anchor} size={11} bold>
                    {m.text}
                  </Lbl>
                ))
              : null}
            {(markers ?? []).map((m) => (
              <ChartMarker key={m.text} c={c} at={[m.at, 0.31]} series="lib-c1" size={5} title={m.text} />
            ))}
            {drag ? <XDrag c={c} domain={[0, top]} value={drag.value} step={0.5} onChange={drag.onChange} y={c.sy(0.31)} label="Net worth A" format={(v) => `A = ${num(v, 1)}`} /> : null}
          </g>
        )
      }}
    </ChartPlot>
  )
}

function F24Fig() {
  const r = holmstromTirole(HT_DEFAULT)
  return (
    <Fig
      id="f2-4"
      number="2.4"
      title="Net worth decides who invests, and how: none, bank finance, or direct finance."
      note="The line is the entrepreneur's own net worth for a project costing 100. Entrepreneurs left of 7 cannot invest at all; between 7 and 20 they can invest only if a bank monitors them; from 20 up small investors alone will finance them. Parameters are those of the cold-store economy."
    >
      <NetWorthLine
        p={HT_DEFAULT}
        r={r}
        top={100}
        ticksAt={[0, 7, 20, 40, 60, 80, 100]}
        markers={[
          { at: 12, text: 'A = 12', anchor: 'end' },
          { at: 15, text: 'A = 15', anchor: 'start' },
          { at: 25, text: 'A = 25', anchor: 'start' },
        ]}
      />
      <Key
        items={[
          { series: 'lib-ink', text: 'Net worth below 7: not financed' },
          { series: 'lib-c3', text: 'Between 7 and 20: bank finance (needs a bank)' },
          { series: 'lib-c2', text: 'From 20 up: direct finance (small investors alone)' },
          { series: 'lib-c4', text: 'Thresholds Ā(γ, β) = 7 and Ā(γ) = 20' },
          { series: 'lib-c1', text: 'Worked examples: A = 12 (Example 2.5, bank region), A = 15 (Example 2.3, financed only with a bank), A = 25 (Example 2.3, direct region)' },
        ]}
      />
      <Reading items={['Width of the bank band: 13 = (1/Δp)[c p_L/β − p_H(b + c − B)/γ] = Ā(γ) − Ā(γ, β) = 20 − 7.']} />
    </Fig>
  )
}

/* ───────────────────────── i2-1 ───────────────────────── */

type Key9 = keyof HTParams

function I21Fig() {
  const [p, setP] = useState<HTParams>(HT_DEFAULT)
  const [A0, setA] = useState(12)
  const set = (k: Key9) => (v: number) => setP((q) => ({ ...q, [k]: v }))
  const A = Math.min(A0, p.I)
  const r = useMemo(() => holmstromTirole(p), [p])
  const regime = regimeOf(p, r, A)
  const contract = contractOf(p, r, regime, A)
  const reset = () => {
    setP(HT_DEFAULT)
    setA(12)
  }
  const anchor = A < p.I * 0.15 ? 'start' : A > p.I * 0.85 ? 'end' : 'middle'
  const regimeText = r.problem === 'effort' ? '—' : REGIME_NAME[regime]
  const out = !r.checks.npv || !r.checks.lowEffort
  return (
    <Fig
      id="i2-1"
      number="2.5"
      kind="Interactive"
      title="Who gets financed? Explore the Holmstrom–Tirole thresholds."
      note="Drag the dot to set the entrepreneur's net worth and move the sliders to change the economy. The coloured bands show who is not financed, who needs a monitoring bank, and who can borrow from small investors alone; the bars show how a successful project's return is split. Defaults are the cold-store economy of the chapter."
    >
      <ControlGrid>
        <StrictSliderField name="Net worth A" label="Net worth A" value={A} min={0} max={p.I} step={0.5} onChange={setA} format={(v) => num(v, 1)} />
        <StrictSliderField name="Project cost I" label="Project cost I" value={p.I} min={50} max={200} step={5} onChange={set('I')} format={(v) => num(v, 0)} />
        <StrictSliderField name="Return in success R" label="Return in success R" value={p.R} min={50} max={300} step={5} onChange={set('R')} format={(v) => num(v, 0)} />
        <StrictSliderField name="p_H" label="Success probability, working, p_H" value={p.pH} min={0.1} max={1} step={0.01} onChange={set('pH')} format={(v) => num(v, 2)} />
        <StrictSliderField name="p_L" label="Success probability, shirking, p_L" value={p.pL} min={0} max={0.99} step={0.01} onChange={set('pL')} format={(v) => num(v, 2)} />
        <StrictSliderField name="B" label="Private benefit, no monitoring, B" value={p.B} min={0} max={40} step={0.5} onChange={set('B')} format={(v) => num(v, 1)} />
        <StrictSliderField name="b" label="Private benefit under monitoring, b" value={p.b} min={0} max={40} step={0.5} onChange={set('b')} format={(v) => num(v, 1)} />
        <StrictSliderField name="c" label="Monitoring cost c" value={p.c} min={0} max={20} step={0.5} onChange={set('c')} format={(v) => num(v, 1)} />
        <StrictSliderField name="γ" label="Safe gross return γ" value={p.gamma} min={1} max={1.5} step={0.005} onChange={set('gamma')} format={(v) => num(v, 3)} />
        <StrictSliderField name="β" label="Bank's outside gross return β" value={p.beta} min={1} max={2} step={0.01} onChange={set('beta')} format={(v) => num(v, 2)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      {r.problem === 'effort' ? (
        <p role="status" className="mt-4 text-sm leading-relaxed" style={{ color: ACCENT }}>
          Effort must raise the success probability: set p_L below p_H.
        </p>
      ) : (
        <>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1" aria-live="polite">
            <span className="label-mono text-ink-muted">Regime</span>
            <Badge strong>{regimeText}</Badge>
          </div>
          <div className="mt-3">
            <NetWorthLine p={p} r={r} top={p.I} ticksAt={niceTicks(0, p.I, 6)} markers={[{ at: A, text: `A = ${num(A, 1)}`, anchor }]} drag={{ value: A, onChange: setA }} />
          </div>
          <div className="mt-4">
            <PledgeBars p={p} r={r} />
          </div>
          <Key
            items={[
              { series: 'lib-ink', text: 'Not financed' },
              { series: 'lib-c3', text: 'Bank finance (needs a bank)' },
              { series: 'lib-c2', text: 'Direct finance; small investors in the bars' },
              { series: 'lib-c4', text: 'Thresholds Ā(γ, β) and Ā(γ)' },
              { series: 'lib-c1', text: 'Entrepreneur: the dot and her share in the bars' },
            ]}
          />
          <StatGrid cols={3}>
            <Stat label="Δp = p_H − p_L" value={num(r.dp, 2)} />
            <Stat label="B/Δp" value={num(r.BoverDp, 2)} />
            <Stat label="Pledgeable income P0" value={num(r.P0, 2)} />
            <Stat label="Threshold Ā(γ)" value={num(r.Abar, 2)} sub={r.directAllQualify ? 'every entrepreneur qualifies' : undefined} emphasis />
            {r.problem === null ? (
              <>
                <Stat label="b/Δp" value={num(r.boverDp, 2)} />
                <Stat label="c/Δp" value={num(r.coverDp, 2)} />
                <Stat label="Pledgeable income with monitoring Pm" value={num(r.Pm, 2)} />
                <Stat label="Bank capital I_B" value={num(r.IB, 2)} />
                <Stat label="Threshold Ā(γ, β)" value={num(r.AbarBank, 2)} sub={r.bankAllQualify ? 'every entrepreneur qualifies' : undefined} emphasis />
                <Stat label="Gap Ā(γ) − Ā(γ, β)" value={num(r.gap, 2)} sub="band of entrepreneurs who need a bank" />
              </>
            ) : null}
          </StatGrid>
          {contract ? (
            <StatGrid cols={3}>
              <Stat label="Small-investor funds" value={num(contract.small, 2)} />
              <Stat label="Small investors' share R_S" value={num(contract.RS, 2)} />
              <Stat label="Bank's share R_B" value={num(contract.RB, 2)} />
              <Stat label="Entrepreneur's share R_E" value={num(contract.RE, 2)} />
              {contract.gain !== null ? <Stat label="Entrepreneur's gain over bonds" value={num(contract.gain, 2)} sub={`exactly ${num(contract.gain, 3)}`} /> : null}
            </StatGrid>
          ) : (
            <p className="mt-3 text-sm text-ink-muted" aria-live="polite">
              At this net worth the entrepreneur is not financed, so there is no contract to show.
            </p>
          )}
          <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted" aria-live="polite">
            <Check ok={r.checks.npv}>
              p_H R &gt; γ I ({num(r.checkNumbers.pHR, 1)} {r.checks.npv ? '>' : '≤'} {num(r.checkNumbers.gI, 1)})
            </Check>
            <Check ok={r.checks.lowEffort}>
              p_L R + B &lt; γ I ({num(r.checkNumbers.pLRB, 1)} {r.checks.lowEffort ? '<' : '≥'} {num(r.checkNumbers.gI, 1)})
            </Check>
            <li className="flex gap-2">
              <span aria-hidden="true">{r.checks.monitoringPays ? '✓' : '✗'}</span>
              <span>
                b + c &lt; B ({num(r.checkNumbers.bc, 1)} {r.checks.monitoringPays ? '<' : '≥'} {num(r.checkNumbers.B, 1)}) — information, not an error
              </span>
            </li>
          </ul>
          <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
            {out ? <p style={{ color: ACCENT }}>Outside the model's standing assumptions.</p> : null}
            {r.problem === 'monitoring' ? <p>Monitoring must reduce the private benefit: set b below B. (Bank readouts are hidden.)</p> : null}
            {r.problem === null && r.freeMonitoring ? <p>Free monitoring: the bank needs no capital.</p> : null}
            {r.noDirect ? <p>No direct finance is possible: pledgeable income is negative.</p> : null}
            {r.problem === null && r.noBank ? <p>Monitoring cannot rescue this project: pledgeable income with monitoring is negative.</p> : null}
            {r.directAllQualify && !r.noDirect ? <p>Ā(γ) is below 0 (true value {num(r.Abar, 2)}): every entrepreneur qualifies; the tick is drawn at 0.</p> : null}
            {r.problem === null && !r.noBank && r.bankAllQualify ? <p>Ā(γ, β) is below 0 (true value {num(r.AbarBank, 2)}): every entrepreneur qualifies; the tick is drawn at 0.</p> : null}
            {r.problem === null && !r.noBank && !r.noDirect && r.bandEmpty ? <p>Here monitoring does not help: the bank band is empty.</p> : null}
            {regime === 'bankOnly' ? (
              <>
                <p>Bank money alone covers the project; see Section 2.11.</p>
                {p.beta >= p.gamma ? <p>Under the chapter's assumptions this entrepreneur would prefer not to invest (Exercise 16).</p> : null}
              </>
            ) : null}
          </div>
        </>
      )}
    </Fig>
  )
}

/* ───────────────────────── f2-5 ───────────────────────── */

function F25Fig() {
  const g0 = 1.06
  const g1 = 1.3
  const c1 = useMemo(() => sample(abarDirect, g0, g1, 120), [])
  const c2 = useMemo(() => sample(abarBank, g0, g1, 120), [])
  const band = [...c1, ...[...c2].reverse()]
  const tan: [number, number][] = [1.1, 1.15].map((g) => [g, 20 + abarSlope(1.125) * (g - 1.125)])
  return (
    <Fig
      id="f2-5"
      number="2.6"
      title="A higher safe return raises both net-worth thresholds."
      note="Each curve gives the minimum net worth needed to finance a cold store, without and with a monitoring bank, as the safe gross return γ varies; all other parameters are fixed. Both thresholds rise with γ because investors' alternative pays more; the shaded band of entrepreneurs who need a bank narrows slightly as γ rises."
    >
      <ChartPlot
        x={[g0, g1]}
        y={[0, 35]}
        xTicks={(w) => thin(ticks(1.06, 1.3, 0.02), w, 480)}
        yTicks={ticks(0, 35, 5)}
        xFormat={(v) => v.toFixed(2)}
        xLabel="Safe gross return γ"
        yLabel="Net-worth threshold"
        label="Two net-worth thresholds against the safe gross return γ from 1.06 to 1.30, for the cold-store project. The direct-finance threshold Ā(γ) = 100 − 90/γ rises from 15.09 at 1.06 through 20 at 1.125 and 28 at 1.25 to 30.77 at 1.30. The threshold with a bank, Ā(γ, β = 1.2) = 95 − 99/γ, rises from 1.60 through 7 at 1.125 and 15.8 at 1.25 to 18.85. The band between them, 5 + 9/γ, narrows from 13.49 to 11.92; it is the band of entrepreneurs who need a bank. A dashed tangent to the upper curve at γ = 1.125 has slope 640/9, about 71.1."
        height={(w) => Math.round(Math.min(400, Math.max(290, w * 0.7)))}
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          return (
            <g>
              <Area pts={band} c={c} series="lib-c3" opacity={0.2} />
              <ClipBox c={c}>
                <Trace pts={c1} c={c} series="lib-c2" width={2.75} />
                <Trace pts={c2} c={c} series="lib-c3" width={2.75} />
                <Trace pts={tan} c={c} series="lib-ink" width={1.75} dashed />
              </ClipBox>
              <Lbl c={c} at={[g1, abarDirect(g1)]} dx={-6} dy={-9} anchor="end" size={11} series="lib-c2" bold>
                {wide ? 'Ā(γ): direct finance' : 'Ā(γ)'}
              </Lbl>
              <Lbl c={c} at={[g1, abarBank(g1)]} dx={-6} dy={16} anchor="end" size={11} series="lib-c3" bold>
                {wide ? 'Ā(γ, β): with a bank' : 'Ā(γ, β)'}
              </Lbl>
              <Lbl c={c} at={[1.2, (abarDirect(1.2) + abarBank(1.2)) / 2]} anchor="middle" dy={4} size={11} bold>
                needs a bank
              </Lbl>
              {[1.125, 1.25].map((g) => (
                <g key={g}>
                  <ChartMarker c={c} at={[g, abarDirect(g)]} series="lib-c4" size={4.5} />
                  <ChartMarker c={c} at={[g, abarBank(g)]} series="lib-c4" size={4.5} />
                  <Lbl c={c} at={[g, abarDirect(g)]} dx={-8} dy={-8} anchor="end" size={11} series="lib-c4" bold>
                    {num(abarDirect(g), 1)}
                  </Lbl>
                  <Lbl c={c} at={[g, abarBank(g)]} dx={8} dy={16} size={11} series="lib-c4" bold>
                    {num(abarBank(g), 1)}
                  </Lbl>
                </g>
              ))}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c2', text: 'Ā(γ) = 100 − 90/γ (direct finance)' },
          { series: 'lib-c3', text: 'Ā(γ, β = 1.2) = 95 − 99/γ (with a bank); shaded band = needs a bank' },
          { series: 'lib-c4', text: 'Markers at γ = 1.125 (20 and 7) and γ = 1.25 (28 and 15.8)' },
          { series: 'lib-ink', text: 'Dashed tangent at γ = 1.125, slope 640/9 ≈ 71.11' },
        ]}
      />
      <Reading items={[`Band width 5 + 9/γ: ${num(bandWidth(1.06), 3)} at γ = 1.06, 13 at 1.125, ${num(bandWidth(1.25), 1)} at 1.25, ${num(bandWidth(1.3), 3)} at 1.30.`]} />
    </Fig>
  )
}
