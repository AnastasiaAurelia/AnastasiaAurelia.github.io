import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { Area, Arr, BalanceColumns, Badge, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Panel, PanelGrid, Reading, Seg, Trace, VRule, ACCENT, Ghost, OFF, num, sample, thin, ticks, type BCol } from './shared'
import {
  BASEL_LIMIT,
  F11_SHEETS,
  F12_PANELS,
  F13_EXPOSURES,
  F13_POINTS,
  F14_SHEETS,
  FIRE_K0,
  FIRE_MAX_ROUNDS,
  Z95,
  bankRisk,
  bankSheet,
  criticalKappa,
  criticalReturn,
  fireSale,
  isoExposure,
  loopGain,
  neverFailsBoundary,
  normPdf,
  probText,
  uniformFailure,
} from './math-ch01'

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11Fig />
    case 'f1-2':
      return <F12Fig />
    case 'i1-1':
      return <I11Fig />
    case 'f1-3':
      return <F13Fig />
    case 'f1-4':
      return <F14Fig />
    case 'i1-2':
      return <I12Fig />
    default:
      return null
  }
}

/* ───────────────────────── f1-1 ───────────────────────── */

function F11Fig() {
  const cols: BCol[] = F11_SHEETS.map((s, i) => ({
    title: s.title,
    left: [
      { value: s.safe ?? 0, series: 'lib-c3' },
      { value: s.subprime ?? 0, series: 'lib-c2' },
      { value: s.cash ?? 0, series: 'lib-c4' },
    ],
    right: [
      { value: s.deposits, series: 'lib-c1' },
      { value: s.capital, series: 'lib-c2', outline: true, thin: i === 0 ? undefined : 'right' },
    ],
    foot: [`leverage ${s.leverage.toFixed(1)}`],
  }))
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="A loss of 8 on a 160 balance sheet takes 80 percent of the bank's capital."
      note="Each column is the balance sheet of the same bank at one moment; assets on the left, liabilities on the right. The loss of 8 comes out of capital alone, shrinking it from 10 to 2, and the new capital in the last column sits on the unchanged 150 of deposits."
    >
      <BalanceColumns
        cols={cols}
        y={[0, 170]}
        yTicks={ticks(0, 160, 20)}
        yLabel="Billions of dollars"
        label="Three balance sheets of one bank, billions of dollars. Before: assets 160 (safe 144, subprime 16) against deposits 150 and capital 10, leverage 16.0. After subprime halves: assets 152 (safe 144, subprime 8) against deposits 150 and capital 2, leverage 76.0; the loss of 8 came out of capital alone. After recapitalisation by 2.64: assets 154.64 (safe 144, subprime 8, new cash 2.64) against deposits 150 and capital 4.64, leverage 33.3. A dashed line at 150 marks the deposits in the second and third columns."
        xExtra={[0, 0.5]}
        rowHeight={340}
        overlay={(c, at) => (
          <g>
            {[1, 2].map((g) => {
              const i = at(g)
              return i === null ? null : <Seg key={g} c={c} a={[i - 0.44, 150]} b={[i + 0.44, 150]} series="muted" dashed width={1.25} />
            })}
            {(() => {
              const i = at(1)
              return i === null ? null : (
                <g>
                  <Ghost c={c} x={i + OFF} from={152} to={160} />
                  <Lbl c={c} at={[i + OFF, 160]} dy={-5} anchor="middle" size={11} bold>
                    <tspan style={{ fill: ACCENT }}>loss 8</tspan>
                  </Lbl>
                </g>
              )
            })()}
          </g>
        )}
      />
      <Key
        items={[
          { series: 'lib-c3', text: 'Safe assets' },
          { series: 'lib-c2', text: 'Subprime loans' },
          { series: 'lib-c4', text: 'New cash' },
          { series: 'lib-c1', text: 'Deposits' },
          { series: 'lib-c2', text: 'Capital (bold outline)' },
        ]}
      />
      <Reading
        items={[
          'Dashed line in columns 2 and 3: deposits, 150. Dashed red outline in column 2: the old top of the capital slice; the gap to the new top is the loss, 8.',
          `Basel limit for leverage: 100/3 = ${BASEL_LIMIT.toFixed(1)}; the last column sits at 33.3.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f1-2 ───────────────────────── */

function DensityPanel({ e, name }: { e: number; name: string }) {
  const p = criticalReturn(e)
  const prob = uniformFailure(e)
  return (
    <ChartPlot
      x={[0, 2]}
      y={[0, 0.6]}
      xTicks={ticks(0, 2, 0.5)}
      yTicks={[0, 0.25, 0.5]}
      xLabel="Gross return θ"
      yLabel="Density"
      label={`Panel ${name}: the density of the gross return θ is the constant 0.5 on 0 to 2 with a dashed line at the mean 1. ${p === null ? 'The exposure is 1, so the critical return is 0 and nothing is shaded: the bank never fails.' : `The critical return is p* = ${num(p, 1)}; the area from 0 to p* is shaded and equals a failure probability of ${num(prob * 100, 0)} percent.`}`}
      height={(w) => Math.round(Math.min(300, Math.max(230, w * 0.8)))}
    >
      {(c: ChartCtx) => (
        <g>
          <Area pts={[[0, 0], [0, 0.5], [2, 0.5], [2, 0]]} c={c} series="lib-c1" opacity={0.18} />
          <Trace pts={[[0, 0], [0, 0.5], [2, 0.5], [2, 0]]} c={c} series="lib-c1" width={2.25} />
          {p !== null ? (
            <g>
              <Area pts={[[0, 0], [0, 0.5], [p, 0.5], [p, 0]]} c={c} series="lib-c2" opacity={0.65} />
              <VRule c={c} x={p} y0={0} y1={0.5} series="lib-c2" dashed={false} width={2} />
              <Arr c={c} from={[p + 0.42, 0.34]} to={[p + 0.02, 0.28]} series="lib-c2" width={1.5} />
              <Lbl c={c} at={[p + 0.42, 0.34]} dx={3} dy={-3} size={11} series="lib-c2" bold>
                p* = {num(p, 1)}
              </Lbl>
            </g>
          ) : (
            <Lbl c={c} at={[1, 0.22]} anchor="middle" size={12} bold>
              never fails: p* = 0
            </Lbl>
          )}
          <VRule c={c} x={1} y0={0} y1={0.6} series="muted" dashed />
          <Lbl c={c} at={[2, 0.57]} anchor="end" dx={-4} size={11} series={p === null ? undefined : 'lib-c2'} bold>
            probability {num(prob * 100, 0)}%
          </Lbl>
        </g>
      )}
    </ChartPlot>
  )
}

function F12Fig() {
  return (
    <Fig
      id="f1-2"
      number="1.2"
      title="The probability of failure is an area under the density of the return."
      note="The horizontal axis is the gross return θ on one dollar of risky assets; the flat bar is the density, so areas are probabilities. The bank fails when θ is below the critical return p* = 1 − 1/e, and e = (risky assets)/(capital) is the only thing that changes between panels."
    >
      <PanelGrid cols={3}>
        {F12_PANELS.map((pn) => {
          const p = criticalReturn(pn.e)
          return (
            <Panel
              key={pn.name}
              title={`${pn.name}. e = ${num(pn.e, 2)}`}
              footer={
                <>
                  e = {num(pn.e, 2)}, p* = {p === null ? '0' : num(p, 1)} — {pn.text}
                  {p === null ? '. The bank never fails: the risky assets are fully covered by capital.' : ''}
                </>
              }
            >
              <DensityPanel e={pn.e} name={pn.name} />
            </Panel>
          )
        })}
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Density of θ (0.5 on [0, 2])' },
          { series: 'lib-c2', text: 'Failure region θ < p*' },
          { series: 'lib-ink', text: 'Dashed line: the mean, θ = 1' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

const I11_DEFAULT = { lambda: 10, alpha: 0.5, sigma: 0.08 }

function densityTicks(lo: number, hi: number): number[] {
  const span = hi - lo
  const step = [0.02, 0.05, 0.1, 0.2, 0.5].find((s) => span / s <= 7) ?? 0.5
  const out: number[] = []
  for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + 1e-9; v += step) out.push(Number(v.toFixed(6)))
  return out
}

function I11Fig() {
  const [lambda, setLambda] = useState(I11_DEFAULT.lambda)
  const [alpha, setAlpha] = useState(I11_DEFAULT.alpha)
  const [sigma, setSigma] = useState(I11_DEFAULT.sigma)
  const r = useMemo(() => bankRisk(lambda, alpha, sigma), [lambda, alpha, sigma])
  const sheet = bankSheet(lambda, alpha)
  const lo = 1 - 4 * sigma
  const hi = 1 + 4 * sigma
  const q5 = 1 - Z95 * sigma
  const pStarOff = r.pStar !== null && r.pStar < lo
  const curve = useMemo(() => sample((p) => normPdf(p, 1, sigma), lo, hi, 200), [sigma, lo, hi])
  const top = normPdf(1, 1, sigma) * 1.12
  const shaded = r.pStar === null ? [] : sample((p) => normPdf(p, 1, sigma), lo, Math.min(r.pStar, hi), 120)
  const cols: BCol[] = [
    {
      title: 'Total assets L = 100',
      left: [
        { value: sheet.reserves, series: 'lib-c3' },
        { value: sheet.risky, series: 'lib-c2' },
      ],
      right: [
        { value: sheet.debt, series: 'lib-c1' },
        { value: sheet.K, series: 'lib-c4', outline: true, thin: 'right' },
      ],
      foot: [`leverage ${num(lambda, 1)}`],
    },
  ]
  return (
    <Fig
      id="i1-1"
      number="1.3"
      kind="Interactive"
      title="Set leverage, risky share and volatility, and read the critical return, default probability and value at risk."
      note="The bar chart is the balance sheet drawn to scale; the curve is the distribution of the gross return p on the risky assets. Changing λ or α moves the failure threshold p* but leaves the curve alone; changing σ reshapes the curve but leaves the threshold alone."
    >
      <ControlGrid>
        <StrictSliderField name="Leverage λ" label="Leverage λ" value={lambda} min={1} max={50} step={0.5} unit="times" onChange={setLambda} format={(v) => num(v, 1)} />
        <StrictSliderField name="Risky share α" label="Risky share α" value={alpha} min={0} max={1} step={0.05} onChange={setAlpha} format={(v) => num(v, 2)} />
        <StrictSliderField name="Volatility σ" label="Volatility σ" value={sigma} min={0.01} max={0.2} step={0.005} unit="%" inputScale={100} onChange={setSigma} format={(v) => num(v * 100, 1)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setLambda(I11_DEFAULT.lambda)
            setAlpha(I11_DEFAULT.alpha)
            setSigma(I11_DEFAULT.sigma)
          }}
        />
      </div>
      <div className="@container mt-6">
        <div className="grid grid-cols-1 gap-6 @min-[40rem]:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="min-w-0">
            <BalanceColumns
              cols={cols}
              y={[0, 110]}
              yTicks={ticks(0, 100, 20)}
              yLabel="Balance sheet (L = 100)"
              label={`Balance sheet drawn to scale with total assets 100: reserves ${num(sheet.reserves, 1)} and risky assets ${num(sheet.risky, 1)} against debt ${num(sheet.debt, 1)} and capital ${num(sheet.K, 2)}.`}
              xExtra={[0, 0.9]}
              rowHeight={260}
            />
          </div>
          <div className="min-w-0">
            <ChartPlot
              x={[lo, hi]}
              y={[0, top]}
              xTicks={(w) => thin(densityTicks(lo, hi), w, 300)}
              yTicks={[]}
              xFormat={(v) => num(v, 2)}
              xLabel="Gross return p on the risky assets"
              yLabel="Density"
              label={`Density of the gross return p, Normal with mean 1 and standard deviation ${num(sigma, 3)}. ${r.pStar === null ? 'The bank cannot fail in this model, so no threshold is drawn.' : `The failure threshold is p* = ${num(r.pStar, 3)}${pStarOff ? ', below the plotted range' : ''} and the area to its left, ${probText(r.P)}, is shaded.`} The 5 percent quantile is at ${num(q5, 3)}.`}
              height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.62)))}
            >
              {(c: ChartCtx) => (
                <g>
                  <ClipBox c={c}>
                    {shaded.length > 1 ? <Area pts={[[shaded[0][0], 0], ...shaded, [shaded[shaded.length - 1][0], 0]]} c={c} series="lib-c2" opacity={0.55} /> : null}
                    <Trace pts={curve} c={c} series="lib-c1" width={2.5} />
                  </ClipBox>
                  {r.pStar !== null ? (
                    <g>
                      <VRule c={c} x={Math.max(lo, r.pStar)} y0={0} y1={top} series="lib-c2" dashed={false} width={2} />
                      <Lbl c={c} at={[Math.max(lo, r.pStar), top]} dx={r.pStar > 1 ? -5 : 5} dy={14} anchor={r.pStar > 1 ? 'end' : 'start'} size={11} series="lib-c2" bold>
                        p* {pStarOff ? '< ' : '= '}
                        {num(pStarOff ? lo : r.pStar, 3)}
                      </Lbl>
                    </g>
                  ) : null}
                  <VRule c={c} x={Math.max(lo, q5)} y0={0} y1={top * 0.8} series="lib-c4" dashed width={1.75} />
                  <Lbl c={c} at={[q5, top * 0.8]} dx={5} dy={14} size={11} series="lib-c4" bold>
                    5% quantile
                  </Lbl>
                </g>
              )}
            </ChartPlot>
          </div>
        </div>
      </div>
      <Key
        items={[
          { series: 'lib-c3', text: 'Reserves' },
          { series: 'lib-c2', text: 'Risky assets; failure region θ < p*' },
          { series: 'lib-c1', text: 'Debt; density of p' },
          { series: 'lib-c4', text: 'Capital (bold outline); 5 % quantile' },
        ]}
      />
      <div className="mt-3" aria-live="polite">
        <Badge strong={r.passes}>
          <span aria-hidden="true">{r.passes ? '✓ ' : '✗ '}</span>
          {r.passes ? 'Passes the 5% rule' : 'Fails the 5% rule'}
        </Badge>
      </div>
      <StatGrid cols={3}>
        <Stat label="Exposure e = αλ" value={num(r.e, 2)} />
        <Stat label="Critical return p*" value={r.pStar === null ? 'not applicable (at or below 0)' : num(r.pStar, 3)} />
        <Stat label="Standard deviations to threshold z" value={r.z === null ? '—' : num(r.z, 2)} />
        <Stat label="Default probability P" value={probText(r.P)} emphasis />
        <Stat label="5 % VaR (of total assets)" value={`${num(r.VaR * 100, 2)} %`} />
        <Stat label="Capital (of total assets)" value={`${num(r.capitalShare * 100, 2)} %`} />
        <Stat label="Largest safe λ" value={r.maxLambda === null ? 'no limit' : num(r.maxLambda, 1)} sub="at the current α and σ" />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {r.cannotFail ? <p>Risky assets are fully covered by capital: the bank cannot fail in this model.</p> : null}
        {lambda === 1 ? <p>λ = 1: the bank has no debt (capital equals total assets).</p> : null}
        {pStarOff ? <p>The threshold p* lies below the plotted range, so its probability is tiny.</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f1-3 ───────────────────────── */

function F13Fig() {
  const lambdaMax = 60
  const never: [number, number][] = [...neverFailsBoundary(1, lambdaMax, 120), [lambdaMax, 0], [1, 0]]
  const { us, eu, euRisky } = F13_POINTS
  const curveSeries = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const
  return (
    <Fig
      id="f1-3"
      number="1.4"
      title="Banks on the same curve have the same critical return, however different their leverage."
      evidence="SYNTHESIS"
      note="Each curve joins all pairs (λ, α) with the same exposure e = αλ, hence the same critical return. Moving along a curve changes leverage without changing fragility; moving up from a curve (reclassifying assets as risky) raises fragility without any change in the balance sheet."
    >
      <ChartPlot
        x={[0, lambdaMax]}
        y={[0, 1.08]}
        xTicks={(w) => thin(ticks(0, 60, 10), w, 300)}
        yTicks={ticks(0, 1, 0.25)}
        xLabel="Leverage λ"
        yLabel="Risky share α"
        label="Curves α = e/λ for exposures e = 5, 10, 17.3 and 30 with critical returns 0.800, 0.900, 0.942 and 0.967, each starting at α = 1 when λ = e. The region αλ ≤ 1 below α = 1/λ is shaded: the bank never fails there. Two points lie on the e = 17.3 curve: US-style λ 19.2, α 0.90, and European-style λ 52, α 0.33. A third point, European-style if the bonds count as risky, is at λ 52, α 1.0, reached by a dashed upward arrow; it has e = 52 and p* = 0.981. The α values are illustrative."
        height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.7)))}
      >
        {(c: ChartCtx) => (
          <g>
            <Area pts={never} c={c} series="muted" opacity={0.14} />
            <ClipBox c={c}>
              {F13_EXPOSURES.map((e, i) => (
                <Trace key={e} pts={isoExposure(e, lambdaMax)} c={c} series={curveSeries[i]} width={2.5} />
              ))}
            </ClipBox>
            {F13_EXPOSURES.map((e, i) => (
              <Lbl key={e} c={c} at={[lambdaMax, e / lambdaMax]} dx={-4} dy={-7} anchor="end" size={11} series={curveSeries[i]} bold>
                e = {num(e, e === 17.3 ? 1 : 0)}
              </Lbl>
            ))}
            <Arr c={c} from={[eu.lambda, eu.alpha]} to={[euRisky.lambda, euRisky.alpha - 0.03]} series="lib-ink" dashed width={1.75} />
            <ChartMarker c={c} at={[us.lambda, us.alpha]} series="lib-c3" size={5} />
            <ChartMarker c={c} at={[eu.lambda, eu.alpha]} series="lib-c3" size={5} />
            <ChartMarker c={c} at={[euRisky.lambda, euRisky.alpha]} series="lib-ink" size={5} />
            <Lbl c={c} at={[us.lambda, us.alpha]} dx={9} dy={4} size={11} bold>
              US-style
            </Lbl>
            <Lbl c={c} at={[eu.lambda, eu.alpha]} dx={-9} dy={14} anchor="end" size={11} bold>
              EU-style
            </Lbl>
            <Lbl c={c} at={[euRisky.lambda, euRisky.alpha]} dx={-9} dy={4} anchor="end" size={11} bold>
              EU, bonds risky
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={F13_EXPOSURES.map((e, i) => ({ series: curveSeries[i], text: `e = ${num(e, e === 17.3 ? 1 : 0)}, p* = ${num(criticalReturn(e)!, 3)}` }))}
      />
      <Reading
        items={[
          `US-style: λ ${us.lambda}, α ${us.alpha.toFixed(2)} (on e = 17.3). European-style: λ ${eu.lambda}, α ${eu.alpha.toFixed(2)} (also on e = 17.3).`,
          `European-style if the bonds count as risky: λ ${eu.lambda}, α 1.0 — the dashed arrow jumps up to e = ${eu.lambda}, p* = ${num(criticalReturn(eu.lambda)!, 3)}.`,
          'Light grey region under α = 1/λ: αλ ≤ 1, the bank never fails. α values are illustrative.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f1-4 ───────────────────────── */

function F14Fig() {
  const notes: Record<number, string[]> = {
    2: ['sell 9 of assets, repay 9 of deposits'],
    3: ['raise 1 of capital'],
    4: ['then sell 45 (next column)'],
    5: ['45 of 95 sold (47 percent)'],
  }
  const cols: BCol[] = F14_SHEETS.map((s, i) => ({
    title: s.title,
    left: [{ value: s.assets, series: 'lib-c2' }],
    right: [
      { value: s.deposits, series: 'lib-c1' },
      { value: s.capital, series: 'lib-c4', outline: true },
    ],
    foot: [`leverage ${s.leverage.toFixed(1)}`],
    notes: notes[i],
  }))
  return (
    <Fig
      id="f1-4"
      number="1.5"
      title="To restore leverage 10, a loss of 1 forces either a sale of 9 or a capital raise of 1."
      note="Each column is the same bank's balance sheet at a later moment. Selling assets shrinks both sides of the balance sheet and leaves capital as it was; raising capital grows both sides and leaves the debt as it was. In both cases leverage returns to 10, but the sale puts 9 of assets on a falling market and the capital raise puts none."
    >
      <BalanceColumns
        cols={cols}
        y={[0, 120]}
        yTicks={ticks(0, 120, 20)}
        yLabel="Units of the lecture example"
        label="Six balance sheets of one bank, in the lecture's units, assets on the left and deposits plus capital on the right. Start: assets 110, deposits 99, capital 11, leverage 10.0. After a price fall: assets 109, deposits 99, capital 10, leverage 10.9. Repair by selling: sell 9 of assets and repay 9 of deposits, giving assets 100, deposits 90, capital 10, leverage 10.0, a fire sale. Repair by raising capital: raise 1 of capital, giving assets 110, deposits 99, capital 11, leverage 10.0. Larger shock of 5 percent: assets 95, deposits 90, capital 5, leverage 19.0. Sell 45: assets 50, deposits 45, capital 5, leverage 10.0; 45 of 95, 47 percent, is sold."
        rowHeight={330}
        overlay={(c, at) => (
          <g>
            {(
              [
                [2, 100, 110, '−9'],
                [5, 50, 95, '−45'],
              ] as const
            ).map(([g, from, to, text]) => {
              const i = at(g)
              return i === null ? null : (
                <g key={g}>
                  <Ghost c={c} x={i - OFF} from={from} to={to} label={text} />
                  <Lbl c={c} at={[i - OFF, g === 2 ? 110 : 95]} dy={-6} anchor="middle" size={11} bold>
                    <tspan style={{ fill: ACCENT }}>fire sale</tspan>
                  </Lbl>
                </g>
              )
            })}
          </g>
        )}
      />
      <Key
        items={[
          { series: 'lib-c2', text: 'Assets' },
          { series: 'lib-c1', text: 'Deposits' },
          { series: 'lib-c4', text: 'Capital (bold outline)' },
        ]}
      />
      <Reading
        items={['Dashed red outline: the part of the assets that is sold (9 in the third column, 45 in the sixth).', 'Column 5 to column 6: the larger 5 percent shock takes leverage to 19.0; selling 45 brings it back to 10.0.']}
      />
    </Fig>
  )
}

/* ───────────────────────── i1-2 ───────────────────────── */

const I12_DEFAULT = { shock: 1, lambda: 10, kappa: 0.05 }

function RoundsTable({ rows, finalLabel }: { rows: { round: number; q: number; A: number; D: number; K: number; S: number }[]; finalLabel: string }) {
  return (
    <div className="max-h-[22rem] overflow-auto rounded-sm border border-line">
      <table className="w-full text-left text-sm text-ink-muted tabular-nums">
        <caption className="sr-only">Rounds of the fire-sale loop: price, assets, debt, capital and sale in each round.</caption>
        <thead className="sticky top-0 bg-paper text-ink">
          <tr>
            {['Round', 'Price q', 'Assets A', 'Debt D', 'Capital K', 'Sale S'].map((h) => (
              <th key={h} scope="col" className="px-2 py-1 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i === rows.length - 1 ? 'border-t border-line text-ink' : undefined}>
              <th scope="row" className="px-2 py-0.5 font-medium text-ink">
                {i === rows.length - 1 ? finalLabel : r.round}
              </th>
              <td className="px-2 py-0.5">{num(r.q, 4)}</td>
              <td className="px-2 py-0.5">{num(r.A, 2)}</td>
              <td className="px-2 py-0.5">{num(r.D, 2)}</td>
              <td className="px-2 py-0.5">{num(r.K, 2)}</td>
              <td className="px-2 py-0.5">{i === rows.length - 1 ? '—' : num(r.S, 2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function I12Fig() {
  const [shock, setShock] = useState(I12_DEFAULT.shock)
  const [lambda, setLambda] = useState(I12_DEFAULT.lambda)
  const [kappa, setKappa] = useState(I12_DEFAULT.kappa)
  const res = useMemo(() => fireSale(shock, lambda, kappa), [shock, lambda, kappa])
  const gain = loopGain(lambda, kappa)
  const kc = criticalKappa(lambda)
  const A0 = lambda * FIRE_K0
  const failed = res.status === 'fails'
  const N = Math.max(1, res.rows.length - 1)
  const shrank = res.status === 'settled' && res.final.A < A0 / 2
  const lost = FIRE_K0 - res.final.K
  const status = res.status === 'fails' ? `Bank fails (round ${res.failRound})` : res.status === 'limit' ? `Not settled after ${FIRE_MAX_ROUNDS} rounds` : shrank ? 'Settled but bank shrank by more than 50 percent' : 'Settled'
  const kPts = res.rows.map((r) => [r.round, r.K] as [number, number])
  let cum = 0
  const cumPts = res.rows.map((r) => {
    const p: [number, number] = [r.round, cum]
    cum += r.S
    return p
  })
  const minK = Math.min(0, ...res.rows.map((r) => r.K))
  const kLo = Math.floor(minK / 2) * 2
  const kTicks = ticks(kLo, 12, 2)
  const xt = niceTicks(0, N, 6)
  const qs = res.rows.map((r) => r.q)
  const qLo = Math.min(...qs)
  const sMax = Math.max(1, res.totalSold)
  const sTicks = niceTicks(0, sMax, 4)
  const sTop = Math.max(sMax * 1.05, sTicks[sTicks.length - 1])
  const span = Math.max(1 - qLo, 1e-6)
  const pm = (q: number) => ((q - qLo) / span) * sTop
  const qTicks = Array.from(new Set([qLo, (1 + qLo) / 2, 1].map((v) => v.toFixed(3)))).map(Number)
  const reset = () => {
    setShock(I12_DEFAULT.shock)
    setLambda(I12_DEFAULT.lambda)
    setKappa(I12_DEFAULT.kappa)
  }
  const aria = `Fire-sale loop with shock ${shock}, target leverage ${lambda} and price impact ${kappa}: ${status}. ${res.saleRounds} sale rounds, ${num(res.totalSold, 2)} sold in total${failed ? '' : `, final capital ${num(res.final.K, 2)}`}.`
  return (
    <Fig
      id="i1-2"
      number="1.6"
      kind="Interactive"
      evidence="SYNTHESIS"
      title="Watch a fire sale feed on itself, and find the price impact at which it runs away."
      note="Each round every bank sells enough to return to the target leverage, and the sale lowers the price by κ times the share of holdings sold. Capital, debt and price change each round; the target leverage and κ stay fixed. The model is an illustration of the feedback loop, not a forecast of any market."
    >
      <ControlGrid>
        <StrictSliderField name="Initial shock" label="Initial shock" value={shock} min={0} max={5} step={0.1} unit="value units" onChange={setShock} format={(v) => num(v, 1)} />
        <StrictSliderField name="Target leverage λ" label="Target leverage λ" value={lambda} min={2} max={25} step={0.5} unit="times" onChange={setLambda} format={(v) => num(v, 1)} />
        <StrictSliderField name="Price impact κ" label="Price impact κ (price fall per unit of holdings sold)" value={kappa} min={0} max={0.2} step={0.005} onChange={setKappa} format={(v) => num(v, 3)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-3" aria-live="polite">
        <Badge strong={res.status === 'settled' && !shrank}>{shock === 0 ? 'No shock: nothing to repair' : status}</Badge>
      </div>
      <div className="@container mt-6" aria-label={aria}>
        <div className="grid grid-cols-1 gap-6 @min-[48rem]:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="min-w-0 space-y-6">
            <ChartPlot
              x={[0, N]}
              y={[kLo, 12]}
              xTicks={xt}
              yTicks={kTicks}
              xLabel="Round"
              yLabel="Capital K"
              label={`Capital K of one bank by round. It starts at 11 (dashed line), the shock alone would leave ${num(FIRE_K0 - shock, 1)} (dotted line) and the loop ends at ${failed ? 'failure' : num(res.final.K, 2)} after ${res.saleRounds} sale rounds.`}
              height={(w) => Math.round(Math.min(300, Math.max(220, w * 0.55)))}
            >
              {(c: ChartCtx) => (
                <g>
                  <HRule c={c} y={FIRE_K0} series="muted" dashed width={1.5} />
                  <HRule c={c} y={FIRE_K0 - shock} series="muted" dotted width={1.75} />
                  <Trace pts={kPts} c={c} series="lib-c4" width={2.75} />
                  <ChartMarker c={c} at={kPts[kPts.length - 1]} series="lib-c4" size={4.5} />
                  <Lbl c={c} at={[N, FIRE_K0]} dx={-4} dy={-6} anchor="end" size={11}>
                    initial 11
                  </Lbl>
                  {shock > 0 ? (
                    <Lbl c={c} at={[N, FIRE_K0 - shock]} dx={-4} dy={15} anchor="end" size={11}>
                      shock only {num(FIRE_K0 - shock, 1)}
                    </Lbl>
                  ) : null}
                </g>
              )}
            </ChartPlot>
            <ChartPlot
              x={[0, N]}
              y={[0, sTop]}
              xTicks={xt}
              yTicks={sTicks}
              xLabel="Round"
              yLabel="Cumulative sales"
              padRight={58}
              label={`Cumulative sales (left axis, up to ${num(res.totalSold, 2)}) and the asset price q (right axis, from 1 down to ${num(qLo, 3)}) by round.`}
              height={(w) => Math.round(Math.min(300, Math.max(220, w * 0.55)))}
            >
              {(c: ChartCtx) => (
                <g>
                  <Trace pts={cumPts} c={c} series="lib-c2" width={2.75} />
                  <Trace pts={res.rows.map((r) => [r.round, pm(r.q)] as [number, number])} c={c} series="lib-c1" width={2.75} />
                  <g className="fill-ink-muted text-[11px]">
                    {qTicks.map((q) => (
                      <text key={q} x={c.box.r + 6} y={c.sy(pm(q)) + 4}>
                        {num(q, 3)}
                      </text>
                    ))}
                    <text x={c.box.r + 6} y={c.box.t - 2}>
                      price q
                    </text>
                  </g>
                </g>
              )}
            </ChartPlot>
            <Key
              items={[
                { series: 'lib-c4', text: 'Capital K (dashed: initial 11; dotted: shock only)' },
                { series: 'lib-c2', text: 'Cumulative sales (left axis)' },
                { series: 'lib-c1', text: 'Asset price q (right axis)' },
              ]}
            />
          </div>
          <div className="min-w-0">
            <RoundsTable rows={res.rows} finalLabel={res.status === 'fails' ? 'Fails' : res.status === 'limit' ? 'End' : 'Settled'} />
            <p className="mt-2 text-sm text-ink-muted">Each row is the state at the start of the round; the last row is where the loop stops. The table scrolls after about twelve rounds.</p>
          </div>
        </div>
      </div>
      <StatGrid cols={3}>
        <Stat label="Loop gain r = (λ − 1) κ" value={num(gain, 3)} />
        <Stat label="Critical κ = 1/(λ − 1)" value={kc === null ? '—' : num(kc, 4)} />
        <Stat label="First sale S₀" value={res.rows[0] && res.rows[0].S > 0 ? num(res.rows[0].S, 2) : 'none'} />
        <Stat label="Sale rounds" value={String(res.saleRounds)} />
        <Stat label="Total sold" value={num(res.totalSold, 2)} />
        <Stat label="Final assets" value={failed ? 'n/a' : num(res.final.A, 2)} />
        <Stat label="Final capital" value={failed ? 'n/a' : num(res.final.K, 2)} />
        <Stat label="Total capital lost" value={failed ? 'n/a' : num(lost, 2)} />
        <Stat label="Loss multiplier" value={failed || shock === 0 ? 'n/a' : num(lost / shock, 2)} emphasis />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {shock === 0 ? <p>No shock: nothing to repair.</p> : null}
        {lambda <= 1 ? <p>Leverage must exceed 1.</p> : null}
        {kappa === 0 && shock > 0 ? <p>No price impact (κ = 0): one sale round and a loss multiplier of 1.00.</p> : null}
        {failed ? <p>The bank fails in round {res.failRound}: capital is used up before leverage can be restored.</p> : null}
        {gain >= 1 ? <p>Loop gain at or above 1: sales do not die out unless the market is shallow or the bank is large relative to the sale.</p> : null}
      </div>
    </Fig>
  )
}
