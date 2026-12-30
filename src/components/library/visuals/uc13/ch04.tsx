import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, seriesColour } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { normCdf, normPdf } from '../uc02/math-ch10'
import { Area, ChartMarker, ClipBox, Fig, HRule, KeyList, Lines, Panel, PanelGrid, RectArea, Seg, Trace, VRule, num } from './shared'
import { CatLabels, DoubleArrow, MarkList, isWide, tint, useHatch } from './draw'
import {
  BUYBACK,
  CYCLO,
  CYCLO_DEBTS,
  CYCLO_STATES,
  CYCLO_TODAY,
  I41_DEFAULT,
  I42_DEFAULT,
  RATING_TABLE,
  SABLE,
  SABLE_TODAY,
  buyback,
  capacity,
  capacityAt,
  expectedShield,
  hillValue,
  interestOf,
  interestPieces,
  recap,
  shieldOnly,
  shieldRetained,
  type RecapInput,
} from './math-ch04'

type Pt = [number, number]
const sample = (f: (x: number) => number, a: number, b: number, n = 160): Pt[] => Array.from({ length: n + 1 }, (_, i) => [a + ((b - a) * i) / n, f(a + ((b - a) * i) / n)] as Pt)
const thousands = (v: number): string => v.toLocaleString('en-US')

/* ───────────────────────── f4-1 ───────────────────────── */

function F41Fig() {
  const sable = useMemo(() => sample((d) => hillValue(SABLE, d), 0, 3000, 120), [])
  const cyclo = useMemo(() => sample((d) => hillValue(CYCLO, d), 0, 1500, 60), [])
  const sPeak = hillValue(SABLE, SABLE.dStar)
  const cPeak = hillValue(CYCLO, CYCLO.dStar)
  const cToday = hillValue(CYCLO, CYCLO_TODAY)
  return (
    <Fig
      id="f4-1"
      number="4.1"
      title="The same trade-off theory gives two very different hills: a cash cow peaks at 2,000 of debt, a cyclical manufacturer at 500."
      note="Each curve is firm value as debt rises: the tax shield adds t times D, expected distress cost subtracts theta times D squared. A smaller theta (stable cash flows, redeployable assets) pushes the peak right. The loss from missing the peak is theta times the squared distance, the same on both sides."
    >
      <ChartPlot
        x={[0, 3000]}
        y={[1600, 3500]}
        xTicks={(w) => (w < 400 ? [0, 1000, 2000, 3000] : [0, 500, 1000, 1500, 2000, 2500, 3000])}
        yTicks={[1600, 1800, 2000, 2200, 2400, 2600, 2800, 3000, 3200, 3400]}
        xLabel="Debt D ($ millions)"
        yLabel="Firm value V_L(D) ($ millions)"
        label="Firm value against debt D from 0 to 3,000. Sable's curve peaks at D = 2,000 with value 3,380; Sable today has no debt and value 3,000, a loss of 380. Cyclo's curve, drawn from 0 to 1,500, peaks at D = 500 with value 1,887.5; Cyclo today has debt of 1,200 and value 1,716, a loss of 171.5. Dashed lines show the tax-shield-only values V_U + t D; thin horizontal lines mark V_U = 3,000 and 1,800."
        height={(w) => Math.min(440, Math.max(340, w * 0.75))}
      >
        {(c) => {
          const wide = isWide(c)
          return (
            <g>
              <ClipBox c={c}>
                <HRule c={c} y={3000} series="muted" dotted width={1} />
                <HRule c={c} y={1800} series="muted" dotted width={1} />
                <Trace pts={[[0, shieldOnly(SABLE, 0)], [3000, shieldOnly(SABLE, 3000)]]} c={c} colour={tint('lib-c1', 50)} width={1.75} dashed />
                <Trace pts={[[0, shieldOnly(CYCLO, 0)], [3000, shieldOnly(CYCLO, 3000)]]} c={c} colour={tint('lib-c3', 50)} width={1.75} dashed />
                <Trace pts={sable} c={c} series="lib-c1" width={3} />
                <Trace pts={cyclo} c={c} series="lib-c3" width={3} />
              </ClipBox>
              <HRule c={c} y={sPeak} x0={0} x1={SABLE.dStar} series="muted" dotted width={1} />
              <HRule c={c} y={cPeak} x0={CYCLO.dStar} x1={CYCLO_TODAY} series="muted" dotted width={1} />
              <DoubleArrow c={c} x={SABLE_TODAY} y0={hillValue(SABLE, SABLE_TODAY)} y1={sPeak} series="lib-c4" />
              <DoubleArrow c={c} x={CYCLO_TODAY} y0={cToday} y1={cPeak} series="lib-c4" />
              <ChartMarker c={c} at={[SABLE.dStar, sPeak]} series="lib-c1" size={5.5} />
              <ChartMarker c={c} at={[CYCLO.dStar, cPeak]} series="lib-c3" size={5.5} />
              <ChartMarker c={c} at={[SABLE_TODAY, hillValue(SABLE, SABLE_TODAY)]} series="lib-c1" shape="ring" size={5} />
              <ChartMarker c={c} at={[CYCLO_TODAY, cToday]} series="lib-c3" shape="ring" size={5} />
              <text x={c.sx(SABLE_TODAY) + 9} y={c.sy((3000 + sPeak) / 2) + 4} fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4} style={{ fill: seriesColour('lib-c4') }}>
                loss = 380
              </text>
              <text x={c.sx(CYCLO_TODAY) + 9} y={c.sy((cToday + cPeak) / 2) + 4} fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4} style={{ fill: seriesColour('lib-c4') }}>
                {wide ? 'loss = 171.5' : '171.5'}
              </text>
              {wide ? (
                <text x={c.sx(SABLE.dStar)} y={c.sy(sPeak) - 10} textAnchor="middle" fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4} style={{ fill: seriesColour('lib-c1') }}>
                  Sable optimum
                </text>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'Sable V_L(D), V_U = 3,000' },
          { series: 'lib-c3', text: 'Cyclo V_L(D), V_U = 1,800 (drawn to D = 1,500)' },
          { series: 'muted', text: 'Dashed lines: tax shield only, V_U + t D; dotted: V_U' },
          { series: 'lib-c4', text: 'Double arrow: loss from missing the peak' },
        ]}
      />
      <MarkList
        items={[
          'Filled dot, Sable optimum: D = 2,000, V = 3,380.',
          'Filled dot, Cyclo optimum: D = 500, V = 1,887.5.',
          'Open circle, Sable today: D = 0, V = 3,000; loss = 3,380 − 3,000 = 380.',
          'Open circle, Cyclo today: D = 1,200, V = 1,716; loss = 1,887.5 − 1,716 = 171.5.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f4-2 ───────────────────────── */

function HBars({ rows }: { rows: { label: string; segs: { v: number; series: 'lib-c1' | 'lib-c4'; hatch?: boolean; name: string }[] }[] }) {
  const { id, defs } = useHatch('lib-c4')
  const n = rows.length
  return (
    <ChartPlot
      x={[0, 100]}
      y={[0, n]}
      xTicks={[0, 25, 50, 75, 100]}
      yTicks={[]}
      xLabel="Shares (millions)"
      label={`Stacked bars of shares in millions. ${rows.map((r) => `${r.label}: ${r.segs.map((s) => `${s.name} ${num(s.v, 3)}`).join(', ')}.`).join(' ')}`}
      height={() => 78 * n + 56}
    >
      {(c) => (
        <g>
          {defs}
          {rows.map((r, i) => {
            const yc = n - i - 0.38
            const top = c.sy(yc) - 13
            let acc = 0
            return (
              <g key={i}>
                <text x={c.box.l} y={top - 6} fontSize={11} fontWeight={600} style={{ fill: 'var(--color-ink)' }}>
                  {r.label}
                </text>
                {r.segs.map((s, k) => {
                  const x0 = c.sx(acc)
                  const x1 = c.sx(acc + s.v)
                  acc += s.v
                  const col = seriesColour(s.series)
                  return (
                    <g key={k}>
                      <rect x={x0} y={top} width={Math.max(1, x1 - x0)} height={26} style={{ fill: s.hatch ? `url(#${id})` : col, fillOpacity: s.hatch ? 1 : 0.85, stroke: col }} strokeWidth={1.25} />
                      {x1 - x0 >= 40 ? (
                        <text x={(x0 + x1) / 2} y={top + 17} textAnchor="middle" fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                          {num(s.v, s.v === 100 ? 0 : 2)}
                        </text>
                      ) : null}
                    </g>
                  )
                })}
              </g>
            )
          })}
        </g>
      )}
    </ChartPlot>
  )
}

function F42Fig() {
  const b = buyback(BUYBACK.n0, BUYBACK.p0, BUYBACK.t, BUYBACK.d)
  const labels = ['Old price', 'Tax-shield gain', 'New price']
  return (
    <Fig
      id="f4-2"
      number="4.2"
      title="Following one share through the leveraged buyback: the tax shield lifts the price from $30.00 to $33.80 before a single share is bought."
      note="Left: the price rises by the present value of the tax shield per share, 0.38 times 1,000 divided by 100 million shares. Right: the company retires 1,000/33.80 = 29.586 million shares. If it paid only $30 it would retire 33.333 million shares and the price afterwards would be $35.70, a transfer from sellers to the remaining holders."
    >
      <PanelGrid>
        <Panel title="Price per share ($)">
          <ChartPlot
            x={[-0.5, 2.5]}
            y={[28, 36]}
            xTicks={[]}
            yTicks={[28, 29, 30, 31, 32, 33, 34, 35, 36]}
            yFormat={(v) => `$${v}`}
            padBottom={28}
            label="Waterfall of the share price in dollars: the old price 30.00 plus the tax-shield gain 3.80 equals the price after the announcement and buyback, 33.80. The axis starts at 28."
            height={() => 320}
          >
            {(c) => {
              const w = 0.56
              const bar = (i: number, from: number, to: number, series: 'lib-c1' | 'lib-c2', text: string) => (
                <g key={i}>
                  <rect x={c.sx(i - w / 2)} y={c.sy(to)} width={c.sx(i + w / 2) - c.sx(i - w / 2)} height={c.sy(from) - c.sy(to)} style={{ fill: seriesColour(series), fillOpacity: 0.85, stroke: seriesColour(series) }} strokeWidth={1.25} />
                  <text x={c.sx(i)} y={c.sy(to) - 6} textAnchor="middle" fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                    {text}
                  </text>
                </g>
              )
              return (
                <g>
                  {bar(0, 28, BUYBACK.p0, 'lib-c1', num(BUYBACK.p0, 2))}
                  {bar(1, BUYBACK.p0, b.p1, 'lib-c2', `+${num(b.gain, 2)}`)}
                  {bar(2, 28, b.p1, 'lib-c1', num(b.p1, 2))}
                  <Seg c={c} a={[0 + w / 2, BUYBACK.p0]} b={[1 - w / 2, BUYBACK.p0]} dotted />
                  <Seg c={c} a={[1 + w / 2, b.p1]} b={[2 - w / 2, b.p1]} dotted />
                  <CatLabels c={c} labels={labels} />
                </g>
              )
            }}
          </ChartPlot>
        </Panel>
        <Panel title="Shares (millions)">
          <HBars
            rows={[
              { label: 'Before', segs: [{ v: BUYBACK.n0, series: 'lib-c1', name: 'all shares' }] },
              {
                label: 'After, bought at $33.80',
                segs: [
                  { v: b.left, series: 'lib-c1', name: 'retained' },
                  { v: b.retired, series: 'lib-c4', hatch: true, name: 'retired' },
                ],
              },
              {
                label: 'Buy at $30 (unfair)',
                segs: [
                  { v: b.leftOld, series: 'lib-c1', name: 'retained' },
                  { v: b.retiredOld, series: 'lib-c4', hatch: true, name: 'retired' },
                ],
              },
            ]}
          />
        </Panel>
      </PanelGrid>
      <KeyList
        items={[
          { series: 'lib-c1', opacity: 0.85, text: 'Price bars and retained shares' },
          { series: 'lib-c2', opacity: 0.85, text: 'Tax-shield gain' },
          { series: 'lib-c4', hatch: true, text: 'Retired shares' },
        ]}
      />
      <MarkList
        items={[
          'Gain bar: t D / N0 = 380 / 100 = $3.80 per share, from $30.00 to $33.80.',
          `Buy at $33.80: retained ${num(b.left, 3)}, retired ${num(b.retired, 3)} (= 1,000 / 33.80).`,
          `Buy at $30: retained ${num(b.leftOld, 3)}, retired ${num(b.retiredOld, 3)}; price afterwards $${num(b.priceOld, 2)} (stayers +$${num(b.stayersExtra, 2)} too much).`,
        ]}
      />
      <p className="mt-2 text-sm text-ink-muted">Values in $ per share; shares in millions. The price axis starts at $28.</p>
    </Fig>
  )
}

/* ───────────────────────── i4-1 ───────────────────────── */

const BAND_OPACITY = [0.18, 0.3, 0.45, 0.62, 0.8]

function RatingBar({ ratio, gradeIndex, noDebt }: { ratio: number; gradeIndex: number; noDebt: boolean }) {
  const top = 7.5
  const pos = Math.min(1, ratio / top) * 100
  return (
    <div className="mt-2">
      <div className="relative" role="img" aria-label={`Rating bands by debt over EBIT: AA below 1.5, A 1.5 to 3, BBB 3 to 4.5, BB 4.5 to 6, B 6 and above. Debt over EBIT is ${num(ratio, 2)}${noDebt ? ', no debt' : `, grade ${RATING_TABLE[gradeIndex].grade}`}.`}>
        <div className="flex h-9 overflow-hidden rounded-sm border border-line-strong">
          {RATING_TABLE.map((b, i) => (
            <div key={b.grade} className="flex flex-1 items-center justify-center text-xs font-semibold text-ink" style={{ background: `color-mix(in oklab, var(--lib-c2) ${BAND_OPACITY[i] * 100}%, transparent)`, outline: !noDebt && i === gradeIndex ? '3px solid var(--color-ink)' : undefined, outlineOffset: -3 }}>
              {b.grade}
            </div>
          ))}
        </div>
        {noDebt ? null : <div aria-hidden="true" className="absolute -top-1 bottom-[-4px] w-[3px] -translate-x-1/2 rounded-full" style={{ left: `${pos}%`, background: 'var(--lib-c4)' }} />}
      </div>
      <div className="mt-1 flex text-xs text-ink-muted" aria-hidden="true">
        {['0', '1.5', '3', '4.5', '6', '7.5+'].map((t, i) => (
          <span key={t} className={i === 5 ? 'w-0 flex-1 text-right' : 'w-0 flex-1'}>
            {t}
          </span>
        ))}
      </div>
      <p className="mt-1 text-xs text-ink-muted">Bands by debt D divided by EBIT; the bar is the rating that sets the interest rate.</p>
    </div>
  )
}

function I41Fig() {
  const [p, setP] = useState<RecapInput>(I41_DEFAULT)
  const set = (k: keyof RecapInput) => (x: number) => setP((s) => ({ ...s, [k]: x }))
  const r = useMemo(() => recap(p), [p])
  const pieces = useMemo(() => interestPieces(p.ebit, 3000), [p.ebit])
  const gradeIndex = RATING_TABLE.findIndex((b) => b.grade === r.band.grade)
  const dash = '—'
  const steps = RATING_TABLE.slice(1).map((b) => b.from * p.ebit).filter((d) => d < 3000)
  const row = (label: string, before: string, after: string) => (
    <tr className="border-b border-line">
      <th scope="row" className="py-1 pr-3 text-left font-medium">
        {label}
      </th>
      <td className="py-1 pr-3 text-right">{before}</td>
      <td className="py-1 text-right">{after}</td>
    </tr>
  )
  return (
    <Fig
      id="i4-1"
      number="4.3"
      kind="Interactive"
      title="Resize the recapitalization and watch the price, EPS, rating and coverage move together."
      evidence="SYNTHESIS"
      note="Debt D is borrowed permanently and spent on buying back shares at the post-announcement price. The gain t D is the tax shield only; it ignores expected distress cost. The rating table is the author's stand-in for the case exhibit."
    >
      <div className="space-y-4">
        <ControlGrid max={2}>
          <StrictSliderField name="Debt" label="Debt D" value={p.d} min={0} max={3000} step={50} unit="$ millions" format={(x) => num(x, 0)} onChange={set('d')} />
          <StrictSliderField name="EBIT" label="EBIT" value={p.ebit} min={100} max={800} step={10} unit="$ millions per year" format={(x) => num(x, 0)} onChange={set('ebit')} />
        </ControlGrid>
        <ResetButton onClick={() => setP(I41_DEFAULT)} />
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="Value created t D" value={num(r.valueCreated, 1)} />
          <Stat label="Price P1" value={`$${num(r.p1, 2)}`} emphasis />
          <Stat label="Shares retired (millions)" value={num(r.retired, 2)} />
          <Stat label="Shares left (millions)" value={num(r.left, 2)} />
          <Stat label="EPS" value={`${r.eps < 0 ? '−' : ''}$${num(Math.abs(r.eps), 2)}`} emphasis />
          <Stat label="Interest" value={num(r.interest, 1)} />
          <Stat label="Rating and rate" value={r.noDebt ? dash : `${r.band.grade}, ${num(r.band.rate * 100, 1)}%`} />
          <Stat label="Coverage EBIT / interest" value={r.coverage === null ? dash : `${num(r.coverage, 2)}x`} />
          <Stat label="EBIT fall to breakeven" value={r.breakeven === null ? dash : `${num(r.breakeven * 100, 0)}%`} sub={r.uncovered ? 'already below breakeven' : undefined} />
        </StatGrid>
      </div>
      <Lines>
        {r.noDebt ? <p>No debt: nothing to compare. Before equals after.</p> : null}
        {r.uncovered ? (
          <p className="font-semibold" style={{ color: 'var(--lib-c1)' }}>
            EBIT does not cover interest: coverage below 1.0 ({num(r.coverage ?? 0, 2)}x). No tax saved on the uncovered part; carry-forwards ignored.
          </p>
        ) : null}
      </Lines>
      <div className="mt-4 grid grid-cols-1 gap-6">
        <div className="min-w-0 overflow-x-auto">
          <table className="w-full min-w-[17rem] border-collapse text-sm tabular-nums" aria-label="Pro forma income statement before and after the recapitalization">
            <caption className="label-mono pb-2 text-left text-ink-muted">Pro forma ($ millions; per-share in $)</caption>
            <thead>
              <tr className="border-b border-line-strong text-left">
                <th className="py-1 pr-3 font-medium">Line</th>
                <th className="py-1 pr-3 text-right font-medium">Before</th>
                <th className="py-1 text-right font-medium">After</th>
              </tr>
            </thead>
            <tbody>
              {row('EBIT', num(p.ebit, 1), num(p.ebit, 1))}
              {row('Interest', num(0, 1), num(r.interest, 1))}
              {row('Pre-tax income', num(p.ebit, 1), num(r.pretax, 1))}
              {row('Tax', num(0.38 * p.ebit, 1), num(r.tax, 1))}
              {row('Net income', num(0.62 * p.ebit, 1), num(r.ni, 1))}
              {row('Shares (millions)', num(BUYBACK.n0, 2), num(r.left, 2))}
              {row('EPS', num(r.eps0, 2), num(r.eps, 2))}
              {row('Price', num(BUYBACK.p0, 2), num(r.p1, 2))}
              {row('P/E', r.peBefore === null ? dash : num(r.peBefore, 1), r.pe === null ? dash : num(r.pe, 1))}
            </tbody>
          </table>
        </div>
        <div className="min-w-0">
          <p className="label-mono text-ink-muted">Rating band</p>
          {r.noDebt ? <p className="mt-1 text-sm font-semibold text-ink">No debt: nothing to compare</p> : <p className="mt-1 text-sm font-semibold text-ink">Rating {r.band.grade}: {num(r.band.rate * 100, 1)}% on all of the debt (D/EBIT = {num(p.d / p.ebit, 2)})</p>}
          <RatingBar ratio={p.d / p.ebit} gradeIndex={gradeIndex} noDebt={r.noDebt} />
        </div>
      </div>
      <p className="label-mono mt-5 text-ink-muted">Gain t D (left axis) and interest bill (right axis) against debt</p>
      <ChartPlot
        x={[0, 3000]}
        y={[0, 1200]}
        xTicks={(w) => (w < 400 ? [0, 1000, 2000, 3000] : [0, 500, 1000, 1500, 2000, 2500, 3000])}
        yTicks={[0, 300, 600, 900, 1200]}
        xLabel="Debt D ($ millions)"
        yLabel="Gain t D ($ millions)"
        padRight={46}
        label={`Gain t D, a straight line from 0 to 1,140, and the yearly interest bill against debt from 0 to 3,000 for EBIT ${num(p.ebit, 0)}. Interest steps up at D = ${steps.map((d) => num(d, 0)).join(', ')} where the rating falls. Marker at D = ${num(p.d, 0)}: gain ${num(r.valueCreated, 1)}, interest ${num(r.interest, 1)}.`}
        height={(w) => Math.min(380, Math.max(300, w * 0.62))}
      >
        {(c) => (
          <g>
            {[0, 100, 200, 300, 400].map((v) => (
              <text key={v} x={c.box.r + 6} y={c.sy(v * 3) + 4} fontSize={11} style={{ fill: 'var(--lib-c4)' }}>
                {v}
              </text>
            ))}
            <ClipBox c={c}>
              {steps.map((d) => (
                <VRule key={d} c={c} x={d} series="muted" dotted width={1} />
              ))}
              <Trace pts={[[0, 0], [3000, 1140]]} c={c} series="lib-c2" width={2.5} />
              {pieces.map((pc, i) => (
                <Trace key={i} pts={pc.map(([d, v]) => [d, v * 3] as Pt)} c={c} series="lib-c4" width={2.5} />
              ))}
            </ClipBox>
            <VRule c={c} x={p.d} series="muted" />
            <ChartMarker c={c} at={[p.d, r.valueCreated]} series="lib-c2" size={5} />
            {r.noDebt ? null : <ChartMarker c={c} at={[p.d, Math.min(1200, r.interest * 3)]} series="lib-c4" size={5} />}
          </g>
        )}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c2', text: 'Gain t D (left axis)' },
          { series: 'lib-c4', text: 'Yearly interest, right axis (steps where D/EBIT = 1.5, 3, 4.5, 6)' },
          { series: 'muted', text: `Dotted verticals: ${steps.length ? steps.map((d) => thousands(d)).join(', ') : 'none in range'}` },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f4-3 ───────────────────────── */

function F43Fig() {
  const lines = CYCLO_DEBTS.map((d) => ({ ...d, interest: interestOf(d.debt, d.rate) }))
  const recession = CYCLO_STATES[2]
  const labels = CYCLO_STATES.map((s) => `${s.name} (p = ${s.p})`)
  const dark = 'color-mix(in oklab, var(--lib-c1) 55%, var(--color-ink))'
  return (
    <Fig
      id="f4-3"
      number="4.4"
      title="In a recession, Cyclo's EBIT of 40 covers the interest on 400 of debt but not on 800 or 1,200."
      note="Bars are Cyclo's EBIT in each state of the economy; lines are the yearly interest at three debt levels. A bar below a line means EBIT cannot pay that interest. The yearly tax shield is 35% of the part of interest that EBIT can cover."
    >
      <ChartPlot
        x={[-0.5, 3]}
        y={[0, 340]}
        xTicks={[]}
        yTicks={[0, 40, 80, 120, 160, 200, 240, 280, 320]}
        yLabel="EBIT ($ millions)"
        padBottom={28}
        label="Bars of Cyclo's EBIT by state: boom 300 with probability 0.3, normal 180 with 0.4, recession 40 with 0.3. Horizontal lines show yearly interest of 144 at debt 1,200, 72 at debt 800 and 28 at debt 400. The recession bar is below the 144 line by a shortfall of 104 and below the 72 line by 32; it is above the 28 line."
        height={() => 360}
      >
        {(c) => {
          const w = 0.5
          const short = lines[0].interest - recession.ebit
          return (
            <g>
              {CYCLO_STATES.map((s, i) => (
                <g key={s.name}>
                  <rect x={c.sx(i - w / 2)} y={c.sy(s.ebit)} width={c.sx(i + w / 2) - c.sx(i - w / 2)} height={c.sy(0) - c.sy(s.ebit)} style={{ fill: seriesColour(i === 2 ? 'lib-c4' : 'lib-c1'), fillOpacity: 0.85, stroke: seriesColour(i === 2 ? 'lib-c4' : 'lib-c1') }} strokeWidth={1.25} />
                  <text x={c.sx(i)} y={c.sy(s.ebit) - 6} textAnchor="middle" fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                    {s.ebit}
                  </text>
                </g>
              ))}
              <RectArea c={c} x0={2 - w / 2} x1={2 + w / 2} y0={recession.ebit} y1={lines[0].interest} series="lib-c1" opacity={0.28} />
              <text transform={`translate(${c.sx(2) + 4} ${(c.sy(recession.ebit) + c.sy(lines[0].interest)) / 2}) rotate(-90)`} textAnchor="middle" fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                {`shortfall ${short}`}
              </text>
              <Seg c={c} a={[-0.5, lines[0].interest]} b={[3, lines[0].interest]} series="lib-c3" width={2.5} />
              <Seg c={c} a={[-0.5, lines[1].interest]} b={[3, lines[1].interest]} series="lib-c2" width={2.5} dashed />
              <path d={`M${c.sx(-0.5)},${c.sy(lines[2].interest)}L${c.sx(3)},${c.sy(lines[2].interest)}`} className="fill-none" style={{ stroke: dark }} strokeWidth={2.5} strokeDasharray="2 4" strokeLinecap="round" />
              {lines.map((l, i) => (
                <text key={l.debt} x={c.sx(3) - 2} y={c.sy(l.interest) - 5} textAnchor="end" fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3.5} style={{ fill: i === 0 ? seriesColour('lib-c3') : i === 1 ? seriesColour('lib-c2') : 'var(--color-ink)' }}>
                  {l.interest}
                </text>
              ))}
              <CatLabels c={c} labels={labels} />
            </g>
          )
        }}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', opacity: 0.85, text: 'EBIT, boom and normal' },
          { series: 'lib-c4', opacity: 0.85, text: 'EBIT, recession' },
          { series: 'lib-c3', text: 'Interest at actual debt: 144 (debt 1,200 at 12%)' },
          { series: 'lib-c2', text: 'Interest 72 (debt 800 at 9%), dashed' },
          { series: 'muted', text: 'Interest 28 (debt 400 at 7%), dotted' },
        ]}
      />
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[17rem] border-collapse text-sm tabular-nums" aria-label="Coverage at actual debt by state">
          <thead>
            <tr className="border-b border-line-strong text-left">
              <th className="py-1 pr-3 font-medium">State</th>
              <th className="py-1 pr-3 text-right font-medium">EBIT</th>
              <th className="py-1 pr-3 text-right font-medium">Probability</th>
              <th className="py-1 text-right font-medium">Coverage at actual debt</th>
            </tr>
          </thead>
          <tbody>
            {CYCLO_STATES.map((s) => (
              <tr key={s.name} className="border-b border-line">
                <th scope="row" className="py-1 pr-3 text-left font-medium">
                  {s.name}
                </th>
                <td className="py-1 pr-3 text-right">{s.ebit}</td>
                <td className="py-1 pr-3 text-right">{num(s.p, 1)}</td>
                <td className="py-1 text-right">{num(s.ebit / lines[0].interest, 2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[17rem] border-collapse text-sm tabular-nums" aria-label="Expected yearly shield by debt level">
          <thead>
            <tr className="border-b border-line-strong text-left">
              <th className="py-1 pr-3 font-medium">Debt</th>
              <th className="py-1 pr-3 text-right font-medium">Expected yearly shield</th>
              <th className="py-1 text-right font-medium">Share of nominal shield retained</th>
            </tr>
          </thead>
          <tbody>
            {lines.map((l) => (
              <tr key={l.debt} className="border-b border-line">
                <th scope="row" className="py-1 pr-3 text-left font-medium">
                  {thousands(l.debt)}
                </th>
                <td className="py-1 pr-3 text-right">{num(expectedShield(l.interest), 2)}</td>
                <td className="py-1 text-right">{num(shieldRetained(l.interest) * 100, 1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i4-2 ───────────────────────── */

type CapState = { mu: number; sigma: number; alphaPct: number; rPct: number }

function I42Fig() {
  const [s, setS] = useState<CapState>(I42_DEFAULT)
  const set = (k: keyof CapState) => (x: number) => setS((v) => ({ ...v, [k]: x }))
  const alpha = s.alphaPct / 100
  const r = s.rPct / 100
  const o = useMemo(() => capacity({ mu: s.mu, sigma: s.sigma, alpha, r }), [s.mu, s.sigma, alpha, r])
  const curve = useMemo(() => sample((sg) => capacityAt(sg, s.mu, alpha, r), 0, 300, 150), [s.mu, alpha, r])
  const ghost = useMemo(() => sample((sg) => capacityAt(sg, I42_DEFAULT.mu, I42_DEFAULT.alphaPct / 100, I42_DEFAULT.rPct / 100), 0, 300, 150), [])
  const flat = s.sigma === 0
  const sd = flat ? 25 : s.sigma
  const lo = s.mu - 4 * sd
  const hi = s.mu + 4 * sd
  const pdfTop = normPdf(0) / sd
  const lineX = o.positive ? o.bad : 0
  const pdf = useMemo(() => sample((x) => normPdf((x - s.mu) / sd) / sd, lo, hi, 160), [s.mu, sd, lo, hi])
  const tail = useMemo(() => {
    const end = Math.min(Math.max(lineX, lo), hi)
    const pts = sample((x) => normPdf((x - s.mu) / sd) / sd, lo, end, 80)
    return [[lo, 0] as Pt, ...pts, [end, 0] as Pt]
  }, [s.mu, sd, lo, hi, lineX])
  const over = o.dMax > 6000
  const tailMass = normCdf((lineX - s.mu) / sd)
  const xTicks = niceTicks(lo, hi, 5)
  const dash = '—'
  const alphaMark = (
    <span>
      Tail left of the interest line: {num(tailMass * 100, 1)}% of years{flat ? ' (a single value at the mean when sigma = 0)' : ''}
    </span>
  )
  return (
    <Fig
      id="i4-2"
      number="4.5"
      kind="Interactive"
      title="Debt capacity collapses as cash-flow volatility rises."
      evidence="SYNTHESIS"
      note="The firm is allowed to commit interest only up to its bad-year EBIT, mean minus a multiple of the standard deviation set by alpha. Moving sigma changes the cushion, moving alpha changes how strict the lenders are. This is the author's illustration with a normal distribution, not the course's model."
    >
      <div className="space-y-4">
        <ControlGrid max={2}>
          <StrictSliderField name="Mean EBIT" label="Mean EBIT mu" value={s.mu} min={50} max={800} step={10} unit="$ millions" format={(x) => num(x, 0)} onChange={set('mu')} />
          <StrictSliderField name="Standard deviation" label="Standard deviation sigma" value={s.sigma} min={0} max={300} step={5} unit="$ millions" format={(x) => num(x, 0)} onChange={set('sigma')} />
          <StrictSliderField name="Tolerated probability" label="Tolerated probability alpha" value={s.alphaPct} min={0.5} max={20} step={0.5} unit="%" format={(x) => num(x, 1)} onChange={set('alphaPct')} />
          <StrictSliderField name="Interest rate" label="Interest rate r" value={s.rPct} min={3} max={15} step={0.5} unit="%" format={(x) => num(x, 1)} onChange={set('rPct')} />
        </ControlGrid>
        <ResetButton onClick={() => setS(I42_DEFAULT)} />
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="z = Φ⁻¹(alpha)" value={num(o.z, 3)} />
          <Stat label="Bad-year cash flow mu + z sigma" value={num(o.bad, 1)} />
          <Stat label="Debt capacity" value={num(o.dMax, 0)} emphasis />
          <Stat label="Interest at capacity" value={o.interest === null ? dash : num(o.interest, 1)} />
          <Stat label="Coverage at the mean mu / (r D)" value={o.coverage === null ? dash : `${num(o.coverage, 2)}x`} />
          <Stat label="Tax shield at 38% on capacity" value={o.shield === null ? dash : num(o.shield, 1)} />
          <Stat label="Break-even sigma" value={num(o.breakEvenSigma, 1)} sub="capacity reaches zero here" />
        </StatGrid>
      </div>
      <Lines>
        {!o.positive ? <p className="font-semibold">Debt capacity: 0. At this volatility even a first dollar of debt fails the standard.</p> : null}
        {flat ? <p>No volatility: capacity is mean EBIT divided by the rate ({num(s.mu / r, 0)}).</p> : null}
        {over ? <p>Capacity {num(o.dMax, 0)} is above the 6,000 edge of the left plot; the dot is not drawn.</p> : null}
      </Lines>
      <p className="label-mono mt-5 text-ink-muted">Debt capacity against sigma</p>
      <ChartPlot
        x={[0, 300]}
        y={[0, 6000]}
        xTicks={[0, 50, 100, 150, 200, 250, 300]}
        yTicks={[0, 1000, 2000, 3000, 4000, 5000, 6000]}
        xLabel="Standard deviation sigma ($ millions)"
        yLabel="Capacity D_max ($ millions)"
        label={`Debt capacity against sigma from 0 to 300 for mean ${num(s.mu, 0)}, alpha ${num(s.alphaPct, 1)} percent and rate ${num(s.rPct, 1)} percent. At sigma ${num(s.sigma, 0)} the capacity is ${num(o.dMax, 0)}. A faint dashed curve shows the defaults, where sigma 150 gives 729 and sigma 200 gives 0.`}
        height={(w) => Math.min(340, Math.max(260, w * 0.55))}
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              <Trace pts={ghost} c={c} series="muted" width={1.5} dashed opacity={0.6} />
              <Trace pts={curve} c={c} series="lib-c1" width={3} />
            </ClipBox>
            <ChartMarker c={c} at={[150, capacityAt(150, I42_DEFAULT.mu, I42_DEFAULT.alphaPct / 100, I42_DEFAULT.rPct / 100)]} series="muted" shape="ring" size={4.5} />
            <ChartMarker c={c} at={[200, 0]} series="muted" shape="ring" size={4.5} />
            {over ? null : <ChartMarker c={c} at={[s.sigma, o.dMax]} series="lib-c4" size={6} />}
          </g>
        )}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'Capacity for the current mu, alpha and r' },
          { series: 'lib-c4', text: 'Current sigma' },
          { series: 'muted', text: 'Dashed: defaults; open circles: sigma 150 gives 729, sigma 200 gives 0' },
        ]}
      />
      <p className="label-mono mt-5 text-ink-muted">EBIT distribution and the interest it must cover</p>
      <ChartPlot
        x={[lo, hi]}
        y={[0, pdfTop * 1.15]}
        xTicks={xTicks}
        yTicks={[]}
        xLabel="EBIT ($ millions)"
        yLabel="Density"
        label={`Normal density of EBIT with mean ${num(s.mu, 0)} and standard deviation ${num(s.sigma, 0)}. A vertical line at the interest ${num(lineX, 1)} marks the bad-year cash flow; the area to its left, ${num(tailMass * 100, 1)} percent, is the tolerated probability alpha.`}
        height={(w) => Math.min(300, Math.max(240, w * 0.5))}
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              {flat ? <VRule c={c} x={s.mu} series="lib-c3" dashed={false} width={3} /> : <Trace pts={pdf} c={c} series="lib-c3" width={2.5} />}
              {flat ? null : <Area pts={tail} c={c} series="lib-c4" opacity={0.45} />}
            </ClipBox>
            <VRule c={c} x={lineX} series="lib-c2" dashed={false} width={2.5} />
            <ChartMarker c={c} at={[lineX, 0]} series="lib-c2" size={4.5} />
          </g>
        )}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c3', text: `Density N(${num(s.mu, 0)}, ${num(s.sigma, 0)})` },
          { series: 'lib-c2', text: `Interest line at ${num(lineX, 1)}` },
          { series: 'lib-c4', opacity: 0.5, text: alphaMark },
        ]}
      />
    </Fig>
  )
}

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'f4-1':
      return <F41Fig />
    case 'f4-2':
      return <F42Fig />
    case 'i4-1':
      return <I41Fig />
    case 'f4-3':
      return <F43Fig />
    case 'i4-2':
      return <I42Fig />
    default:
      return null
  }
}
