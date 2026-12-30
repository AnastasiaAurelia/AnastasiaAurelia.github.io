import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, LegendItem, StrictSliderField } from '@/components/library/viz-kit'
import { Arr, ChartMarker, ClipBox, EqualWrap, Fig, GroupedBars, HRule, KeyList, Lbl, Lines, Panel, PanelGrid, Seg, Trace, equalHeight, num, pctText, snum } from './shared'
import { APEX, APEX_PRINTED_GROWTH, F11_BARS, F13, I11_DEFAULT, I12_APEX, I12_MARLOW, INDUSTRIES, ISO_ROA, apexGStar, cobweb, fixedPoint, forecast, growth, isoRoaCurve, roaPct, type CommonSize, type GrowthInput } from './math-ch01'

type Pt = [number, number]

/* ───────────────────────── f1-1 ───────────────────────── */

const ASSET_NAMES = ['Current assets', 'Net fixed assets', 'Other long-term assets']
const FUND_NAMES = ['Current liabilities', 'Long-term liabilities', 'Equity']
const ASSET_SHADE = [0.35, 0.6, 0.9]
const FUND_SHADE = [0.35, 0.6, 1]

function CommonSizeBars({ sheet }: { sheet: CommonSize }) {
  const label = `${sheet.title}: assets bar (current assets ${num(sheet.assets[0], 1)}%, net fixed assets ${num(sheet.assets[1], 1)}%, other long-term assets ${num(sheet.assets[2], 1)}%) next to liabilities and equity bar (current liabilities ${num(sheet.funding[0], 1)}%, long-term liabilities ${num(sheet.funding[1], 1)}%, equity ${num(sheet.funding[2], 1)}%); both are 100% of total assets.`
  const bars = [
    { x: 0.65, vals: sheet.assets, series: 'lib-c1' as const, shade: ASSET_SHADE, line1: 'Assets', line2: '' },
    { x: 1.95, vals: sheet.funding, series: 'lib-c2' as const, shade: FUND_SHADE, line1: 'Liabilities', line2: 'and equity' },
  ]
  return (
    <ChartPlot x={[0, 2.6]} y={[0, 100]} xTicks={[]} yTicks={[0, 20, 40, 60, 80, 100]} yLabel="% of total assets" label={label} padBottom={34} height={(w) => Math.min(420, Math.max(320, w * 1.05))}>
      {(c) => (
        <g>
          {bars.map((b) => {
            let cum = 0
            return (
              <g key={b.x}>
                {b.vals.map((v, i) => {
                  const lo = cum
                  cum += v
                  const y0 = c.sy(lo)
                  const y1 = c.sy(cum)
                  return (
                    <g key={i}>
                      <rect x={c.sx(b.x - 0.45)} y={y1} width={c.sx(b.x + 0.45) - c.sx(b.x - 0.45)} height={y0 - y1} style={{ fill: `var(--${b.series})`, fillOpacity: b.shade[i], stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
                      <text x={c.sx(b.x)} y={(y0 + y1) / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3} style={{ fill: 'var(--color-ink)' }}>
                        {num(v, 1)}%
                      </text>
                    </g>
                  )
                })}
                <text x={c.sx(b.x)} y={c.box.b + 32} textAnchor="middle" fontSize={11.5} style={{ fill: 'var(--color-ink)' }}>
                  {b.line1}
                </text>
                {b.line2 ? (
                  <text x={c.sx(b.x)} y={c.box.b + 45} textAnchor="middle" fontSize={11.5} style={{ fill: 'var(--color-ink)' }}>
                    {b.line2}
                  </text>
                ) : null}
              </g>
            )
          })}
          <HRule c={c} y={100} series="muted" />
        </g>
      )}
    </ChartPlot>
  )
}

function F11() {
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="P&G and the US manufacturing sector have almost the same balance sheet shape."
      note="Each bar is one balance sheet divided by its own total assets. The two sides of each pair must have equal height; where the segments are cut on each side is the business and financing choice. Source: LN01 slide 1."
    >
      <PanelGrid>
        {F11_BARS.map((s) => (
          <Panel key={s.title} title={s.title}>
            <CommonSizeBars sheet={s} />
          </Panel>
        ))}
      </PanelGrid>
      <KeyList
        items={[
          ...ASSET_NAMES.map((t, i) => ({ series: 'lib-c1' as const, opacity: ASSET_SHADE[i], text: t })),
          ...FUND_NAMES.map((t, i) => ({ series: 'lib-c2' as const, opacity: FUND_SHADE[i], text: t })),
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f1-2 ───────────────────────── */

/** Label positions (data units) for the points crowded at the left; others take a pixel offset beside the point. */
const LEADER: Record<string, Pt> = { I: [7, 6.5], E: [7, 3.6], G: [7, 2.6], D: [7, 1.8], F: [7, 1.05] }
const BESIDE: Record<string, [number, number]> = { A: [0, -9], B: [9, -5], C: [10, 4], H: [9, -6], J: [9, -7], K: [-9, -6] }
const ISO_LABEL_X: Record<number, number> = { 2.5: 26, 5: 23, 10: 19, 20: 14 }

function F12() {
  const curves = useMemo(() => ISO_ROA.map((r) => ({ roa: r, pts: isoRoaCurve(r) })), [])
  return (
    <Fig
      id="f1-2"
      number="1.2"
      title="Eleven industries on a margin-versus-turnover map, with lines of constant ROA."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="x is profit per dollar of sales, y is sales per dollar of assets, so the product is ROA (return on assets); every point on a dashed curve has the same ROA. Data: LN01 lines 24 and 25 of the printed table, one real firm per industry. The bank point is plotted as printed, though sales for a bank are not comparable to sales for a retailer."
    >
      <ChartPlot
        x={[0, 28]}
        y={[0, 7]}
        xTicks={[0, 4, 8, 12, 16, 20, 24, 28]}
        yTicks={[0, 1, 2, 3, 4, 5, 6, 7]}
        xLabel="Net profit / net sales (%)"
        yLabel="Net sales / total assets (times a year)"
        label="Scatter of eleven industries by profit margin (horizontal, 0 to 28 percent) and asset turnover (vertical, 0 to 7 times a year) with dashed curves of constant return on assets of 2.5, 5, 10 and 20 percent. Meat packer sits at the top left with high turnover and a thin margin; software developer at the right with a fat margin and low turnover."
        height={(w) => Math.min(480, Math.max(340, w * 0.78))}
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              {curves.map((k) => (
                <Trace key={k.roa} pts={k.pts} c={c} series="muted" width={1.25} dashed />
              ))}
            </ClipBox>
            {curves.map((k) => {
              const x = ISO_LABEL_X[k.roa]
              return (
                <Lbl key={k.roa} c={c} at={[x, k.roa / x]} anchor="middle" dy={-6} size={11}>
                  {`ROA ${k.roa}%`}
                </Lbl>
              )
            })}
            {INDUSTRIES.map((p) => {
              const at: Pt = [p.margin, p.turnover]
              const lead = LEADER[p.letter]
              const off = BESIDE[p.letter]
              return (
                <g key={p.letter}>
                  {lead ? <Seg c={c} a={at} b={lead} series="muted" width={1} /> : null}
                  <ChartMarker c={c} at={at} series="lib-c1" size={4.5} title={`${p.letter}: ${p.name}, margin ${p.margin}%, turnover ${p.turnover}, ROA ${num(roaPct(p.margin, p.turnover), 1)}%`} />
                  {lead ? (
                    <Lbl c={c} at={lead} dx={5} dy={4} series="lib-c1" bold size={12}>
                      {p.letter}
                    </Lbl>
                  ) : (
                    <Lbl c={c} at={at} dx={off[0]} dy={off[1]} anchor="middle" series="lib-c1" bold size={12}>
                      {p.letter}
                    </Lbl>
                  )}
                </g>
              )
            })}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Point = one industry (one real firm)</LegendItem>
        <li className="flex items-baseline gap-2">
          <svg width="20" height="8" aria-hidden="true" className="shrink-0">
            <line x1="0" y1="4" x2="20" y2="4" style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} strokeDasharray="5 3" />
          </svg>
          <span>Dashed curve = constant ROA</span>
        </li>
      </ul>
      <ol className="mt-3 grid grid-cols-1 gap-x-6 gap-y-0.5 text-sm leading-snug text-ink @min-[30rem]:grid-cols-2" style={{ listStyle: 'none', paddingLeft: 0 }} aria-label="Industries on the map">
        {INDUSTRIES.map((p) => (
          <li key={p.letter}>
            <span className="font-semibold" style={{ color: 'var(--lib-c1)' }}>
              {p.letter}
            </span>{' '}
            {p.name} <span className="text-ink-muted">(margin {num(p.margin, 1)}%, turnover {num(p.turnover, 3)}, ROA {num(roaPct(p.margin, p.turnover), 1)}%)</span>
          </li>
        ))}
      </ol>
    </Fig>
  )
}

/* ───────────────────────── f1-3 ───────────────────────── */

const staircase = cobweb(F13.c, F13.slope, F13.b0, 690, 3)
const B_STAR = fixedPoint(F13.c, F13.slope)
const ITER = [staircase[1][1], staircase[3][1], staircase[5][1]]

function Cobweb({ lo, hi, ticks, zoom }: { lo: number; hi: number; ticks: number[]; zoom?: boolean }) {
  const lineL: Pt[] = [
    [lo, F13.c + F13.slope * lo],
    [hi, F13.c + F13.slope * hi],
  ]
  const diag: Pt[] = [
    [lo, lo],
    [hi, hi],
  ]
  const label = zoom
    ? 'Zoom on the window 800 to 806 of both axes: the staircase iterates 801.12, 804.52 and 804.63 climb towards the fixed point B star = 804.64, where the line B(n+1) = 777.6 + 0.0336 B(n) meets the 45-degree line.'
    : 'Cobweb diagram of the bank-loan iteration on axes 690 to 820. The line B(n+1) = 777.6 + 0.0336 B(n) is almost flat; the staircase starts at B0 = 700, jumps to 801.12 and reaches the 45-degree line at the fixed point B star = 804.64 after two or three steps.'
  return (
    <EqualWrap maxWidth={zoom ? 460 : 460}>
      <ChartPlot
        x={[lo, hi]}
        y={[lo, hi]}
        xTicks={ticks}
        yTicks={ticks}
        xLabel="B(n)"
        yLabel="B(n+1)"
        label={label}
        height={equalHeight(hi - lo, hi - lo, 76, 60)}
      >
        {(c: ChartCtx) => (
          <g>
            <ClipBox c={c}>
              <Trace pts={diag} c={c} series="muted" width={1.5} />
              <Trace pts={lineL} c={c} series="lib-c1" width={2.5} />
              {staircase.slice(1).map((p, i) => (
                <Arr key={i} c={c} from={staircase[i]} to={p} series="lib-c2" width={1.75} />
              ))}
            </ClipBox>
            <ChartMarker c={c} at={[B_STAR, B_STAR]} series="lib-c4" size={5} />
            {zoom ? (
              <g>
                <Lbl c={c} at={[B_STAR, B_STAR]} dx={-8} dy={-10} anchor="end" series="lib-c4" bold size={12}>
                  B* = 804.64
                </Lbl>
                {[0, 1, 2].map((i) => {
                  const p: Pt = i === 0 ? [ITER[0], ITER[0]] : i === 1 ? [ITER[1], ITER[1]] : [staircase[4][0], ITER[2]]
                  const lp: Pt = [803.3, 801.0 + i * 0.9]
                  return (
                    <g key={i}>
                      <Seg c={c} a={p} b={lp} series="muted" width={1} dotted />
                      <Lbl c={c} at={lp} dx={4} dy={4} size={12}>
                        {`B${i + 1} = ${num(ITER[i], 2)}`}
                      </Lbl>
                    </g>
                  )
                })}
              </g>
            ) : (
              <g>
                <ChartMarker c={c} at={[F13.b0, 690]} series="lib-c2" size={4.5} shape="diamond" />
                <Lbl c={c} at={[F13.b0, 690]} dx={8} dy={-8} series="lib-c2" bold size={12}>
                  start 700
                </Lbl>
                <Lbl c={c} at={[B_STAR, B_STAR]} dx={-10} dy={-12} anchor="end" series="lib-c4" bold size={12}>
                  B* = 804.64
                </Lbl>
                <Lbl c={c} at={[740, 745]} anchor="start" size={11}>
                  45° line B(n+1) = B(n)
                </Lbl>
                <Lbl c={c} at={[740, 812]} anchor="start" series="lib-c1" size={11}>
                  L: B(n+1) = 777.6 + 0.0336 B(n)
                </Lbl>
              </g>
            )}
          </g>
        )}
      </ChartPlot>
    </EqualWrap>
  )
}

function F13Fig() {
  return (
    <Fig
      id="f1-3"
      number="1.3"
      title="The bank-loan plug converges almost immediately."
      note="Each step goes up to the line and across to the diagonal. The line's slope kr = 0.42 × 0.08 = 0.0336 is the factor by which the error shrinks every round. Data are those of Worked example 1.4."
    >
      <PanelGrid>
        <Panel title="Staircase from B₀ = 700">
          <Cobweb lo={690} hi={820} ticks={[700, 730, 760, 790, 820]} />
        </Panel>
        <Panel title="Zoom: both axes 800 to 806">
          <Cobweb lo={800} hi={806} ticks={[800, 801, 802, 803, 804, 805, 806]} zoom />
        </Panel>
      </PanelGrid>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'L: B(n+1) = 777.6 + 0.0336 B(n)' },
          { series: 'muted', text: '45° line B(n+1) = B(n)' },
          { series: 'lib-c2', text: 'staircase: B₀ = 700, then 801.12, 804.52, 804.63' },
          { series: 'lib-c4', text: 'fixed point B* = 777.6 / (1 − 0.0336) = 804.64' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

const I11_PCT = { g: I11_DEFAULT.g * 100, d: I11_DEFAULT.d * 100, m: I11_DEFAULT.m * 100, r: I11_DEFAULT.r * 100, p: I11_DEFAULT.p * 100 }

function I11() {
  const [v, setV] = useState(I11_PCT)
  const f = useMemo(() => forecast({ g: v.g / 100, d: v.d / 100, m: v.m / 100, r: v.r / 100, p: v.p / 100 }), [v])
  const set = (k: keyof typeof I11_PCT) => (x: number) => setV((s) => ({ ...s, [k]: x }))
  const pf = (x: number) => `${x}%`
  const undefinedPlug = f.bStar === null
  const surplus = f.surplus > 0
  return (
    <Fig
      id="i1-1"
      number="1.4"
      kind="Interactive"
      title="Forecast Marlow Supply's bank loan and watch the plug respond."
      note="The sliders change the assumptions of Worked example 1.4. The bank loan is the plug that makes assets equal liabilities plus equity. Year-0 balances, tax and the working-capital percentages stay fixed."
    >
      <ControlGrid max={2}>
        <StrictSliderField name="Sales growth" label="Sales growth g" value={v.g} min={0} max={60} step={1} unit="%" format={pf} onChange={set('g')} />
        <StrictSliderField name="Payout ratio" label="Payout ratio d" value={v.d} min={0} max={100} step={5} unit="%" format={pf} onChange={set('d')} />
        <StrictSliderField name="EBIT margin" label="EBIT margin m (% of sales)" value={v.m} min={5} max={25} step={0.5} unit="%" format={pf} onChange={set('m')} />
        <StrictSliderField name="Interest rate" label="Interest rate r (% per year)" value={v.r} min={0} max={20} step={0.5} unit="%" format={pf} onChange={set('r')} />
        <StrictSliderField name="Payables" label="Payables p (% of sales)" value={v.p} min={0} max={20} step={0.5} unit="%" format={pf} onChange={set('p')} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setV(I11_PCT)} />
      </div>
      {undefinedPlug ? (
        <p className="mt-5 text-sm text-ink" role="status">
          The loan is not defined: 1 − kr is not positive.
        </p>
      ) : (
        <>
          <div className="mt-5">
            <StatGrid cols={3}>
              <Stat label="Total assets A₁" value={num(f.a1, 1)} />
              <Stat label="Spontaneous liabilities SL₁" value={num(f.sl1, 1)} />
              <Stat label="Retention factor k" value={num(f.k, 3)} />
              <Stat label="Bank loan B*" value={num(f.loan, 2)} emphasis sub={surplus ? 'plug is negative: no loan' : undefined} />
              <Stat label="External funding need B* − 700" value={snum(f.need, 2)} sub={f.need > 0 ? 'borrow' : 'excess funds'} />
              <Stat label="Net income" value={num(f.ni, 2)} />
              <Stat label="Closing equity NW₁" value={num(f.nw1, 2)} />
              <Stat label="Leverage A₁/NW₁" value={num(f.leverage, 2)} />
              <Stat label="Year-0 sustainable growth g*" value={pctText(f.gStar, 1)} />
            </StatGrid>
          </div>
          <Lines>
            {surplus ? (
              <p>
                No loan needed: surplus of {num(f.surplus, 2)}; the plug is negative and the forecast should put the surplus into cash or payout.
              </p>
            ) : null}
            <p>
              Balance check: A₁ {surplus ? `+ surplus ${num(f.surplus, 2)} ` : ''}− (SL₁ + {num(f.loan, 2)} + NW₁) = {num(f.check, 2)}
            </p>
            {f.note === 'growth-above' ? <p>Growth well above g*: the plan is more than ten points faster than year-0 sustainable growth.</p> : null}
          </Lines>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[18rem] border-collapse text-sm tabular-nums" aria-label="Iteration of the bank loan from B = 700">
              <caption className="label-mono pb-2 text-left text-ink-muted">Iteration B(n+1) = X − k (EBIT − r B(n)) from B = 700</caption>
              <thead>
                <tr className="border-b border-line-strong text-left">
                  <th className="py-1 pr-4 font-medium">n</th>
                  <th className="py-1 pr-4 text-right font-medium">B(n)</th>
                  <th className="py-1 text-right font-medium">Change</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-line">
                  <td className="py-1 pr-4">0</td>
                  <td className="py-1 pr-4 text-right">700.00</td>
                  <td className="py-1 text-right">—</td>
                </tr>
                {f.iterates.map((b, i) => (
                  <tr key={i} className="border-b border-line">
                    <td className="py-1 pr-4">{i + 1}</td>
                    <td className="py-1 pr-4 text-right">{num(b, 2)}</td>
                    <td className="py-1 text-right">{snum(f.changes[i], 2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </Fig>
  )
}

/* ───────────────────────── i1-2 ───────────────────────── */

const toState = (g: GrowthInput) => ({ m: g.m * 100, t: g.t, lam: g.lam, d: g.d * 100, g: g.g * 100 })
const FACTOR_NAMES = ['1 − d', 'margin m', 'turnover t', 'leverage λ']

function LogBars({ factors, total }: { factors: number[]; total: number }) {
  const cums: number[] = []
  let acc = 0
  for (const x of factors) {
    acc += Math.log(x)
    cums.push(acc)
  }
  const lnTotal = Math.log(total)
  const lo = Math.min(0, ...cums) - 0.3
  const hi = Math.max(0, ...cums) + 0.3
  const grid = [0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50].filter((v) => Math.log(v) >= lo && Math.log(v) <= hi)
  const ticks = grid.length >= 2 ? grid.map(Math.log) : [0]
  const rows = [...factors.map((x, i) => ({ name: FACTOR_NAMES[i], from: i === 0 ? 0 : cums[i - 1], to: cums[i], text: `× ${num(x, x < 0.1 ? 4 : 3)}`, series: i < 2 ? ('lib-c3' as const) : ('lib-c1' as const) })), { name: 'g* = product', from: 0, to: lnTotal, text: pctText(total, 2), series: 'lib-c4' as const }]
  return (
    <ChartPlot
      x={[lo, hi]}
      y={[0, rows.length]}
      xTicks={ticks}
      yTicks={[]}
      xFormat={(t) => {
        const e = Math.exp(t)
        return e < 0.01 ? e.toFixed(3) : e < 1 ? String(Number(e.toFixed(2))) : String(Number(e.toFixed(1)))
      }}
      xLabel="running product (log scale)"
      label={`Log-scale waterfall: starting from 1, the factors 1 − d = ${num(factors[0], 3)}, margin ${num(factors[1], 4)}, turnover ${num(factors[2], 2)} and leverage ${num(factors[3], 2)} multiply to g* = ${pctText(total, 2)}.`}
      height={() => rows.length * 46 + 64}
    >
      {(c) => (
        <g>
          <line x1={c.sx(0)} x2={c.sx(0)} y1={c.box.t} y2={c.box.b} style={{ stroke: 'var(--color-ink-muted)' }} strokeDasharray="3 4" />
          {rows.map((r, i) => {
            const yc = c.sy(rows.length - 1 - i + 0.45)
            const x0 = c.sx(Math.min(r.from, r.to))
            const x1 = c.sx(Math.max(r.from, r.to))
            return (
              <g key={r.name}>
                <rect x={x0} y={yc - 8} width={Math.max(2, x1 - x0)} height={16} style={{ fill: `var(--${r.series})`, fillOpacity: 0.85 }} />
                <text x={c.box.l + 4} y={yc - 13} fontSize={11.5} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3} style={{ fill: 'var(--color-ink)' }}>
                  {r.name}: {r.text}
                </text>
              </g>
            )
          })}
        </g>
      )}
    </ChartPlot>
  )
}

function I12() {
  const [v, setV] = useState(toState(I12_APEX))
  const inp: GrowthInput = { m: v.m / 100, t: v.t, lam: v.lam, d: v.d / 100, g: v.g / 100 }
  const r = useMemo(() => growth(inp), [v]) // eslint-disable-line react-hooks/exhaustive-deps
  const set = (k: keyof typeof v) => (x: number) => setV((s) => ({ ...s, [k]: x }))
  const noGrowth = r.q === null
  const factors = [1 - inp.d, inp.m, inp.t, inp.lam]
  const chart = factors.every((x) => x > 0)
  const gap = r.gap
  return (
    <Fig
      id="i1-2"
      number="1.5"
      kind="Interactive"
      title="What drives sustainable growth: margin, turnover, leverage and payout."
      note="Margin, turnover and leverage are on opening balances. Retained earnings equal g* times opening equity. If g is above g*, the gap must come from new equity or higher leverage."
    >
      <ButtonRow label="Presets">
        <ActionButton onClick={() => setV(toState(I12_APEX))}>Load Apex 1992</ActionButton>
        <ActionButton onClick={() => setV(toState(I12_MARLOW))}>Load Marlow</ActionButton>
      </ButtonRow>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="Profit margin" label="Profit margin m" value={v.m} min={0} max={30} step={0.1} unit="%" format={(x) => `${x}%`} onChange={set('m')} />
          <StrictSliderField name="Asset turnover" label="Asset turnover t (times per year)" value={v.t} min={0.2} max={7} step={0.01} format={(x) => String(Number(x.toFixed(4)))} onChange={set('t')} />
          <StrictSliderField name="Leverage" label="Leverage λ = assets / equity" value={v.lam} min={1} max={6} step={0.01} format={(x) => String(Number(x.toFixed(4)))} onChange={set('lam')} />
          <StrictSliderField name="Payout ratio" label="Payout ratio d" value={v.d} min={0} max={100} step={1} unit="%" format={(x) => `${x}%`} onChange={set('d')} />
          <StrictSliderField name="Planned asset growth" label="Planned asset growth g" value={v.g} min={0} max={40} step={0.5} unit="%" format={(x) => `${x}%`} onChange={set('g')} />
        </ControlGrid>
      </div>
      <div className="mt-3">
        <ResetButton onClick={() => setV(toState(I12_APEX))} />
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="ROE = m t λ" value={pctText(r.roe, 1)} />
          <Stat label="Sustainable growth g*" value={pctText(r.gStar, 1)} emphasis />
          <Stat label="g / g*" value={noGrowth ? 'no sustainable growth' : num(r.q!, 2)} />
          <Stat label="Status" value={r.status} />
          <Stat label="Equity per 100 of assets" value={gap > 0 ? `shortfall of ${num(gap, 2)}` : `surplus of ${num(-gap, 2)}`} sub={`(g − g*) × 100 / λ = ${snum(gap, 2)}`} />
        </StatGrid>
      </div>
      <Lines>
        {noGrowth ? <p>No sustainable growth: g* = 0, so any growth g &gt; 0 must be financed from outside (finance-junkie-like if g &gt; 0).</p> : null}
        {inp.lam === 1 ? <p>No debt: all growth must come from retained earnings.</p> : null}
        <p className="text-ink-muted">The status bands (below 0.75, 0.75 to 1.25, above 1.25 for g / g*) are a display choice of this figure, not a course threshold.</p>
      </Lines>
      <p className="label-mono mt-5 text-ink-muted">Contribution of each factor (log scale)</p>
      {chart ? <LogBars factors={factors} total={r.gStar} /> : <p className="mt-2 text-sm text-ink">A factor is zero, so g* = 0 and a log-scale bar does not exist for it.</p>}
    </Fig>
  )
}

/* ───────────────────────── f1-4 ───────────────────────── */

function F14() {
  const gs = useMemo(() => apexGStar(), [])
  return (
    <Fig
      id="f1-4"
      number="1.6"
      title="Apex grew more slowly than its sustainable rate in three of four years."
      note="Bars show growth of total assets and the sustainable growth rate g* = (1 − payout) × ROE with opening equity, as in the lecture's table. Only 1990 shows asset growth above g*."
    >
      <GroupedBars
        groups={APEX.years.map((y, i) => ({ label: String(y), values: [APEX_PRINTED_GROWTH[i], gs[i]] }))}
        series={['lib-c1', 'lib-c2']}
        yDomain={[0, 18]}
        yTicks={[0, 3, 6, 9, 12, 15, 18]}
        yLabel="growth rate, %"
        label={`Grouped bars of asset growth and sustainable growth g star for 1989 to 1992: asset growth ${APEX_PRINTED_GROWTH.join(', ')} percent, g star ${gs.map((x) => num(x, 1)).join(', ')} percent. Only in 1990 do assets grow faster than g star.`}
        extra={(c, barX) => {
          const x0 = (barX(1, 0) + barX(1, 1)) / 2
          return (
            <g>
              <rect x={x0 - 34} y={c.box.t} width={68} height={c.box.b - c.box.t} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.1 }} />
              <text x={x0} y={c.sy(17.3)} textAnchor="middle" fontSize={11} fontWeight={600} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3} style={{ fill: 'var(--lib-c3)' }}>
                assets &gt; g*
              </text>
            </g>
          )
        }}
      />
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Asset growth (total assets)</LegendItem>
        <LegendItem series="lib-c2">Sustainable growth g*</LegendItem>
        <LegendItem series="lib-c3">Shaded year: assets grew faster than g*</LegendItem>
      </ul>
      <p className="mt-2 text-sm text-ink-muted">g* = (1 − DPS/EPS) × net income / opening net worth. Asset growth is the year-on-year change in total assets.</p>
    </Fig>
  )
}

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11 />
    case 'f1-2':
      return <F12 />
    case 'f1-3':
      return <F13Fig />
    case 'i1-1':
      return <I11 />
    case 'i1-2':
      return <I12 />
    case 'f1-4':
      return <F14 />
    default:
      return null
  }
}
