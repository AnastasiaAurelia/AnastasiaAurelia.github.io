import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { BoxClip, CheckField, Fig, HaloText, Hint, STROKE, Seg, Status, boxSw, fx, seriesColour, useSvgId } from './shared'
import { RangeBand, equalHeight } from './parts'
import {
  COEF,
  EXEC_FULL,
  EXEC_YEARS,
  FIVE_OPT,
  FIVE_X,
  FIVE_Y,
  HALF,
  I51_DEFAULT,
  I52_DEFAULT,
  MEAN_PAY,
  PAY,
  RANGES,
  S_EXEC,
  VAR_NAME,
  YEARS,
  ZERO_YEAR_COMPANIES,
  groupMeans,
  lineFit,
  predictPay,
  withinSe,
} from './math-ch05'

const d1 = (v: number) => fx(v, 1)
const sgn = (v: number, digits = 0) => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(digits)}`

/** Chart width is capped so that equal-aspect plots do not grow taller than they need to. */
function Capped({ max = 520, children }: { max?: number; children: ReactNode }) {
  return (
    <div className="mx-auto w-full" style={{ maxWidth: max }}>
      {children}
    </div>
  )
}

/** Points, residual segments and translucent squares for a line y = a + b x on the five-point data. */
function FivePointLayer({ c, a, b, showSquares = true }: { c: ChartCtx; a: number; b: number; showSquares?: boolean }) {
  const fit = lineFit(a, b)
  return (
    <g>
      {FIVE_X.map((x, i) => {
        const y = FIVE_Y[i]
        const f = fit.fitted[i]
        const side = Math.abs(fit.resid[i])
        return (
          <g key={i}>
            {showSquares && side > 0 ? <rect x={c.sx(x)} y={c.sy(Math.max(y, f))} width={c.sx(x + side) - c.sx(x)} height={c.sy(Math.min(y, f)) - c.sy(Math.max(y, f))} style={{ fill: seriesColour('lib-c3'), fillOpacity: 0.22, stroke: seriesColour('lib-c3') }} strokeWidth={1} /> : null}
            <Seg c={c} a={[x, y]} b={[x, f]} series="lib-c3" width={2} />
          </g>
        )
      })}
      {FIVE_X.map((x, i) => (
        <circle key={`p${i}`} cx={c.sx(x)} cy={c.sy(FIVE_Y[i])} r={5} style={{ fill: seriesColour('lib-c1'), stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
      ))}
    </g>
  )
}

/* ───────────────────────── f5-1 ───────────────────────── */

function F51Fig() {
  const clip = useSvgId()
  const fit = lineFit(FIVE_OPT.a, FIVE_OPT.b)
  const text = `SSE = ${fit.squares.map((v) => v.toFixed(2)).join(' + ')} = ${fit.sse.toFixed(2)}`
  return (
    <Fig
      id="f5-1"
      number="5.1"
      title="Least squares picks the line that makes the squares built on the vertical misses as small as possible."
      note="Each coloured square has side equal to one residual, so its area is that residual squared. The least-squares line is the line for which the squares have the smallest total area, 1.90, and it passes through the point of averages."
    >
      <Capped>
        <ChartPlot
          x={[0, 6]}
          y={[0, 7]}
          xTicks={[0, 1, 2, 3, 4, 5, 6]}
          yTicks={[0, 1, 2, 3, 4, 5, 6, 7]}
          xLabel="x"
          yLabel="y"
          height={equalHeight(6, 7)}
          label="Five points (1, 2), (2, 3), (3, 5), (4, 4), (5, 6) with the least-squares line y = 1.3 + 0.9 x. A vertical segment joins each point to the line and a square built on it has area equal to the squared residual: 0.04, 0.01, 1.00, 0.81 and 0.04, total 1.90. The point of averages (3, 4) lies on the line."
        >
          {(c: ChartCtx) => (
            <g>
              <BoxClip c={c} id={clip} />
              <g clipPath={`url(#${clip})`}>
                <Seg c={c} a={[0, FIVE_OPT.a]} b={[6, FIVE_OPT.a + 6 * FIVE_OPT.b]} series="lib-c2" width={2.5} />
                <FivePointLayer c={c} a={FIVE_OPT.a} b={FIVE_OPT.b} />
              </g>
              <circle cx={c.sx(3)} cy={c.sy(4)} r={7} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} strokeWidth={2} />
              <HaloText x={c.sx(3) + 11} y={c.sy(4) + 20} size={11}>
                (mean x, mean y)
              </HaloText>
            </g>
          )}
        </ChartPlot>
      </Capped>
      <Legend items={[{ swatch: boxSw(0), label: 'data' }, { swatch: lineSwatch(STROKE[1]), label: 'y = 1.3 + 0.9 x' }, { swatch: boxSw(2, true), label: 'residual and its square' }]} />
      <p className="mt-3 font-mono text-sm leading-relaxed text-ink [overflow-wrap:anywhere]">{text}</p>
    </Fig>
  )
}

/* ───────────────────────── i5-1 ───────────────────────── */

function I51Fig() {
  const clip = useSvgId()
  const [a, setA] = useState(I51_DEFAULT.a)
  const [b, setB] = useState(I51_DEFAULT.b)
  const [show, setShow] = useState(false)
  const fit = lineFit(a, b)
  const barMax = Math.max(fit.sse, FIVE_OPT.sse)
  return (
    <Fig
      id="i5-1"
      number="5.2"
      kind="Interactive"
      title="Try to beat the least-squares line by choosing the intercept and slope yourself."
      note="You choose a and b; the squares show the misses. The sum of squared errors can never go below 1.90, and it reaches that value only at a = 1.3, b = 0.9."
    >
      <ControlGrid max={2}>
        <SliderField label="Intercept a" value={a} min={-2} max={6} step={0.05} onChange={setA} format={(v) => v.toFixed(2)} unit="y" />
        <SliderField label="Slope b" value={b} min={-1} max={3} step={0.05} onChange={setB} format={(v) => v.toFixed(2)} unit="y per x" />
      </ControlGrid>
      <ButtonRow>
        <CheckField label="Show least squares line" checked={show} onChange={setShow} />
        <ActionButton onClick={() => { setA(FIVE_OPT.a); setB(FIVE_OPT.b) }}>Snap to least squares</ActionButton>
        <ResetButton onClick={() => { setA(I51_DEFAULT.a); setB(I51_DEFAULT.b); setShow(false) }} />
      </ButtonRow>
      <div className="mt-4">
        <Capped>
          <ChartPlot
            x={[0, 6]}
            y={[0, 8]}
            xTicks={[0, 1, 2, 3, 4, 5, 6]}
            yTicks={[0, 1, 2, 3, 4, 5, 6, 7, 8]}
            xLabel="x"
            yLabel="y"
            height={equalHeight(6, 8)}
            label={`Five data points and the line y = ${a.toFixed(2)} + ${b.toFixed(2)} x with squares on the vertical misses. Sum of squared errors ${fit.sse.toFixed(3)}, R squared ${fit.r2.toFixed(3)}.`}
          >
            {(c: ChartCtx) => (
              <g>
                <BoxClip c={c} id={clip} />
                <g clipPath={`url(#${clip})`}>
                  {show ? <Seg c={c} a={[0, FIVE_OPT.a]} b={[6, FIVE_OPT.a + 6 * FIVE_OPT.b]} dash="6 4" width={2} /> : null}
                  <Seg c={c} a={[0, a]} b={[6, a + 6 * b]} series="lib-c2" width={2.5} />
                  <FivePointLayer c={c} a={a} b={b} />
                </g>
              </g>
            )}
          </ChartPlot>
        </Capped>
      </div>
      <Legend
        items={[
          { swatch: boxSw(0), label: 'data' },
          { swatch: lineSwatch(STROKE[1]), label: `your line: y = ${fx(a, 2)} + ${fx(b, 2)} x` },
          { swatch: boxSw(2, true), label: 'residual and its square' },
          ...(show ? [{ swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'least squares: y = 1.3 + 0.9 x' }] : []),
        ]}
      />
      <div className="mt-3 space-y-2" aria-hidden="true">
        {[
          { name: 'your SSE', v: fit.sse, series: 'lib-c2' as const },
          { name: 'minimum 1.90', v: FIVE_OPT.sse, series: 'muted' as const },
        ].map((row) => (
          <div key={row.name} className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-2 text-xs text-ink-muted">
            <span>{row.name}</span>
            <div className="h-3 rounded-[2px] bg-line">
              <div className="h-3 rounded-[2px]" style={{ width: `${Math.max(0.5, (row.v / barMax) * 100)}%`, background: seriesColour(row.series) }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <StatGrid cols={4}>
          <Stat label="SSE" value={fx(fit.sse, 3)} emphasis />
          <Stat label="R²" value={fx(fit.r2, 3)} sub={fit.worseThanMean ? 'worse than predicting the average' : undefined} />
          <Stat label="Sum of residuals" value={fx(fit.sumResid, 3)} />
          <Stat label="SSE minus minimum" value={fx(fit.sseMinusMin, 3)} sub={fit.isOptimum ? 'this is the least-squares line' : undefined} />
        </StatGrid>
      </div>
      {fit.worseThanMean ? <Status>R² is negative: this line does worse than predicting the average of y.</Status> : null}
      {fit.isOptimum ? <Status>This is the least-squares line: no other choice of a and b gives a smaller SSE.</Status> : null}
    </Fig>
  )
}

/* ───────────────────────── f5-2 ───────────────────────── */

function F52Fig() {
  const [b0, b1] = EXEC_YEARS.b
  const zero = new Set(ZERO_YEAR_COMPANIES)
  return (
    <Fig
      id="f5-2"
      number="5.3"
      title="Executive pay rises with years in the position, and a line on years alone already explains 79% of the variation."
      note="Each dot is one company. The line is the least-squares fit using years only; the dashed line is the average pay. Later sections add share-price and sales changes, which raise R² only to 0.832."
    >
      <ChartPlot
        x={[-0.5, 11.5]}
        y={[0, 3200]}
        xTicks={(w) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter((t) => w >= 420 || t % 2 === 0)}
        yTicks={[0, 500, 1000, 1500, 2000, 2500, 3000]}
        yFormat={(v) => v.toLocaleString('en-US')}
        xLabel="Years in position"
        yLabel="Compensation ($ thousand)"
        height={(w) => Math.round(Math.min(440, Math.max(300, w * 0.7)))}
        label={`Scatter of 43 companies: compensation against years in position. Least-squares line y = ${b0.toFixed(2)} + ${b1.toFixed(2)} x with R squared ${EXEC_YEARS.r2.toFixed(3)}; dashed line at the mean pay ${MEAN_PAY.toFixed(1)}. Five new executives with 0 years are highlighted, paid 203 to 308.`}
      >
        {(c: ChartCtx) => (
          <g>
            <Seg c={c} a={[-0.5, MEAN_PAY]} b={[11.5, MEAN_PAY]} dash="6 4" width={1.5} />
            <Seg c={c} a={[0, b0]} b={[11, b0 + 11 * b1]} series="lib-c2" width={2.5} />
            {YEARS.map((y, i) => (zero.has(i + 1) ? null : <circle key={i} cx={c.sx(y)} cy={c.sy(PAY[i])} r={4.5} style={{ fill: seriesColour('lib-c1'), fillOpacity: 0.85, stroke: 'var(--color-paper)' }} strokeWidth={1} />))}
            {YEARS.map((y, i) => (zero.has(i + 1) ? <circle key={`z${i}`} cx={c.sx(y)} cy={c.sy(PAY[i])} r={5.5} style={{ fill: seriesColour('lib-c3'), stroke: 'var(--color-paper)' }} strokeWidth={1.25} /> : null))}
            <Seg c={c} a={[0, 330]} b={[0, 1500]} series="lib-c3" dash="3 3" width={1.25} />
            <HaloText x={c.sx(-0.35)} y={c.sy(1560)} series="lib-c3" size={11}>
              new executives (0 years):
            </HaloText>
            <HaloText x={c.sx(-0.35)} y={c.sy(1560) + 14} series="lib-c3" size={11}>
              pay 203 to 308
            </HaloText>
            <HaloText x={c.sx(11.4)} y={c.sy(330)} anchor="end" size={12} bold>
              {`R² = ${EXEC_YEARS.r2.toFixed(3)} for years alone`}
            </HaloText>
            <HaloText x={c.sx(11.4)} y={c.sy(MEAN_PAY) + 15} anchor="end" size={11}>
              {`mean pay ${MEAN_PAY.toFixed(1)}`}
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend items={[{ swatch: boxSw(0), label: 'company' }, { swatch: boxSw(2), label: 'new executive (0 years)' }, { swatch: lineSwatch(STROKE[1]), label: `y = ${b0.toFixed(2)} + ${b1.toFixed(2)} x` }, { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'average pay' }]} />
    </Fig>
  )
}

/* ───────────────────────── i5-2 ───────────────────────── */

function I52Fig() {
  const [years, setYears] = useState(I52_DEFAULT.years)
  const [stock, setStock] = useState(I52_DEFAULT.stock)
  const [sales, setSales] = useState(I52_DEFAULT.sales)
  const pr = predictPay(years, stock, sales)
  const clip = useSvgId()
  const rows: { name: string; v: number; series: 'lib-c4' | 'lib-c1' | 'lib-c2' | 'lib-c3' }[] = [
    { name: 'intercept', v: pr.intercept, series: 'lib-c4' },
    { name: 'years', v: pr.years, series: 'lib-c1' },
    { name: 'stock change', v: pr.stock, series: 'lib-c2' },
    { name: 'sales change', v: pr.sales, series: 'lib-c3' },
  ]
  const X0 = -500
  const X1 = 4000
  const status: string[] = []
  if (pr.outside.length) status.push(`Extrapolation: input outside the data range (${pr.outside.map((k) => `${VAR_NAME[k]} ${{ years, stock, sales }[k]} is outside ${RANGES[k][0]} to ${RANGES[k][1]}`).join('; ')})`)
  if (pr.negative) status.push('The model predicts negative pay; the linear equation does not apply here')
  const reset = () => {
    setYears(I52_DEFAULT.years)
    setStock(I52_DEFAULT.stock)
    setSales(I52_DEFAULT.sales)
  }
  const arrow = (c: ChartCtx, v: number, y: number) => (v > X1 ? <HaloText x={c.box.r - 2} y={y} anchor="end" size={12} bold>→</HaloText> : v < X0 ? <HaloText x={c.box.l + 2} y={y} size={12} bold>←</HaloText> : null)
  return (
    <Fig
      id="i5-2"
      number="5.4"
      kind="Interactive"
      title="Predict a chief executive's pay from the three clues and see how far the answer can be trusted."
      note="Each bar is one term of the fitted equation; the interval is a rough plus-or-minus two standard errors. Notice that the sales bar is almost invisible, and that going beyond 11 years or beyond the stock-change range leaves the data the model was fitted to."
    >
      <ControlGrid>
        <div>
          <SliderField label="Years in position Y" value={years} min={0} max={25} step={1} onChange={setYears} format={(v) => String(v)} unit="years" />
          <RangeBand min={0} max={25} lo={RANGES.years[0]} hi={RANGES.years[1]} text="Observed range: 0 to 11 years" />
        </div>
        <div>
          <SliderField label="Stock-price change S" value={stock} min={-60} max={200} step={1} onChange={setStock} format={(v) => fx(v, 0)} unit="percent" />
          <RangeBand min={-60} max={200} lo={RANGES.stock[0]} hi={RANGES.stock[1]} text="Observed range: −24 to 109 percent" />
        </div>
        <div>
          <SliderField label="Sales change G" value={sales} min={-120} max={200} step={1} onChange={setSales} format={(v) => fx(v, 0)} unit="percent" />
          <RangeBand min={-120} max={200} lo={RANGES.sales[0]} hi={RANGES.sales[1]} text="Observed range: −73 to 122 percent" />
        </div>
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      {status.length ? status.map((s) => <Status key={s}>{s}</Status>) : <p className="mt-3 text-sm leading-relaxed text-ink-muted">All inputs lie inside the range of the data.</p>}
      <div className="mt-4">
        <ChartPlot
          x={[X0, X1]}
          y={[0, 5]}
          xTicks={(w) => (w < 420 ? [0, 1000, 2000, 3000, 4000] : [-500, 0, 500, 1000, 1500, 2000, 2500, 3000, 3500, 4000])}
          xFormat={(v) => fx(v, 0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
          yTicks={[]}
          xLabel="Pay ($ thousand)"
          height={() => 330}
          label={`Contributions to the predicted pay: intercept ${d1(pr.intercept)}, years ${d1(pr.years)}, stock ${d1(pr.stock)}, sales ${d1(pr.sales)}; total ${d1(pr.total)} with a rough range from ${d1(pr.lo)} to ${d1(pr.hi)} thousand dollars.`}
        >
          {(c: ChartCtx) => (
            <g>
              <BoxClip c={c} id={clip} />
              <g clipPath={`url(#${clip})`}>
                {rows.map((row, i) => {
                  const mid = 4.5 - i
                  const top = c.sy(mid + 0.22)
                  const h = c.sy(mid - 0.22) - top
                  const x0 = c.sx(Math.min(0, row.v))
                  const x1 = c.sx(Math.max(0, row.v))
                  return (
                    <g key={row.name}>
                      <rect x={x0} y={top} width={Math.max(1.5, x1 - x0)} height={h} style={{ fill: seriesColour(row.series) }} />
                    </g>
                  )
                })}
                <line x1={c.sx(pr.lo)} x2={c.sx(pr.hi)} y1={c.sy(0.5)} y2={c.sy(0.5)} style={{ stroke: 'var(--color-ink)' }} strokeWidth={2.5} />
                {[pr.lo, pr.hi].map((v, i) => (
                  <line key={i} x1={c.sx(v)} x2={c.sx(v)} y1={c.sy(0.5) - 7} y2={c.sy(0.5) + 7} style={{ stroke: 'var(--color-ink)' }} strokeWidth={2} />
                ))}
                <rect x={c.sx(pr.total) - 6} y={c.sy(0.5) - 6} width={12} height={12} transform={`rotate(45 ${c.sx(pr.total)} ${c.sy(0.5)})`} style={{ fill: 'var(--color-ink)', stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
              </g>
              <line x1={c.sx(0)} x2={c.sx(0)} y1={c.box.t} y2={c.box.b} style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.5} />
              {rows.map((row, i) => (
                <g key={`l${row.name}`}>
                  <HaloText x={c.box.l + 4} y={c.sy(4.5 - i + 0.22) - 5} size={12}>
                    {`${row.name} ${d1(row.v)}`}
                  </HaloText>
                  {arrow(c, row.v, c.sy(4.5 - i) + 4)}
                </g>
              ))}
              <HaloText x={c.box.l + 4} y={c.sy(0.5 + 0.22) - 12} size={12} bold>
                {`total ${d1(pr.total)} (${d1(pr.lo)} to ${d1(pr.hi)})`}
              </HaloText>
              {arrow(c, pr.hi, c.sy(0.5) + 4)}
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend items={[{ swatch: boxSw(3), label: 'intercept' }, { swatch: boxSw(0), label: 'years' }, { swatch: boxSw(1), label: 'stock change' }, { swatch: boxSw(2), label: 'sales change' }, { swatch: lineSwatch('stroke-ink'), label: `total ± ${d1(HALF)}` }]} />
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="Predicted pay P ($ thousand)" value={d1(pr.total)} emphasis />
          <Stat label="Lower limit P − 2s" value={d1(pr.lo)} />
          <Stat label="Upper limit P + 2s" value={d1(pr.hi)} />
          <Stat label="Intercept" value={d1(pr.intercept)} sub={`b0 = ${COEF.b0}`} />
          <Stat label="Years term" value={d1(pr.years)} sub={`${COEF.years} × ${years}`} />
          <Stat label="Stock term" value={d1(pr.stock)} sub={`${COEF.stock} × ${stock}`} />
          <Stat label="Sales term" value={d1(pr.sales)} sub={`${COEF.sales} × ${sales}`} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f5-3 ───────────────────────── */

function F53Fig() {
  const fitted = EXEC_FULL.fitted
  const inside = withinSe(2)
  const hi = [4, 23]
  const resid = (k: number) => EXEC_FULL.resid[k - 1]
  return (
    <Fig
      id="f5-3"
      number="5.5"
      title="Actual pay against the model's fitted pay: a good overall match, with two firms far above the line."
      note={`A point on the solid diagonal is predicted exactly. The dashed lines mark two standard errors (about ${Math.round(HALF)} thousand dollars) above and below. Two companies lie beyond them; ${inside} of 43 lie inside.`}
    >
      <Capped max={560}>
        <ChartPlot
          x={[0, 3200]}
          y={[0, 3200]}
          xTicks={(w) => [0, 500, 1000, 1500, 2000, 2500, 3000].filter((_, i) => w >= 400 || i % 2 === 0)}
          yTicks={[0, 500, 1000, 1500, 2000, 2500, 3000]}
          xFormat={(v) => v.toLocaleString('en-US')}
          yFormat={(v) => v.toLocaleString('en-US')}
          xLabel="Fitted pay ($ thousand)"
          yLabel="Actual pay ($ thousand)"
          height={equalHeight(3200, 3200)}
          label={`Actual against fitted pay for 43 companies with the line y = x and dashed lines at plus and minus ${HALF.toFixed(2)}. Companies 4 and 23 lie above the upper dashed line, ${resid(4).toFixed(1)} and ${resid(23).toFixed(1)} above the fit; ${inside} of 43 lie between the dashed lines.`}
        >
          {(c: ChartCtx) => (
            <g>
              <Seg c={c} a={[0, HALF]} b={[3200 - HALF, 3200]} dash="6 4" width={1.5} />
              <Seg c={c} a={[HALF, 0]} b={[3200, 3200 - HALF]} dash="6 4" width={1.5} />
              <Seg c={c} a={[0, 0]} b={[3200, 3200]} series="lib-c2" width={2.5} />
              {fitted.map((f, i) => (hi.includes(i + 1) ? null : <circle key={i} cx={c.sx(f)} cy={c.sy(PAY[i])} r={4.5} style={{ fill: seriesColour('lib-c1'), fillOpacity: 0.85, stroke: 'var(--color-paper)' }} strokeWidth={1} />))}
              {hi.map((k) => (
                <circle key={k} cx={c.sx(fitted[k - 1])} cy={c.sy(PAY[k - 1])} r={6} style={{ fill: seriesColour('lib-c3'), stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
              ))}
              <HaloText x={c.sx(fitted[3]) - 10} y={c.sy(PAY[3]) - 8} anchor="end" series="lib-c3" size={11}>
                {`Company 4: ${sgn(resid(4))}`}
              </HaloText>
              <HaloText x={c.sx(fitted[22]) + 10} y={c.sy(PAY[22]) + 16} series="lib-c3" size={11}>
                {`Company 23: ${sgn(resid(23))}`}
              </HaloText>
            </g>
          )}
        </ChartPlot>
      </Capped>
      <Legend items={[{ swatch: boxSw(0), label: 'company' }, { swatch: lineSwatch(STROKE[1]), label: 'y = x (perfect prediction)' }, { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: `y = x ± ${HALF.toFixed(2)} (two standard errors)` }, { swatch: boxSw(2), label: 'beyond two standard errors' }]} />
    </Fig>
  )
}

/* ───────────────────────── f5-4 ───────────────────────── */

function F54Fig() {
  const groups = useMemo(() => groupMeans(), [])
  const resid = EXEC_FULL.resid
  const hi = [4, 23]
  return (
    <Fig
      id="f5-4"
      number="5.6"
      title="The residuals follow a wave across years in the position, which a straight-line model should not leave behind."
      note="Each dot is one company's miss (actual minus fitted). If a straight line were adequate, the group averages would hover near zero; instead they alternate in sign."
    >
      <ChartPlot
        x={[-0.5, 11.5]}
        y={[-800, 1300]}
        xTicks={(w) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter((t) => w >= 420 || t % 2 === 0)}
        yTicks={[-800, -600, -400, -200, 0, 200, 400, 600, 800, 1000, 1200]}
        yFormat={(v) => fx(v, 0)}
        xLabel="Years in position"
        yLabel="Residual ($ thousand)"
        height={(w) => Math.round(Math.min(460, Math.max(320, w * 0.75)))}
        label={`Residuals of the pay model against years in position. Group means: 0 years ${sgn(groups[0].mean)}, 1 to 3 years ${sgn(groups[1].mean)}, 4 to 5 years ${sgn(groups[2].mean)}, 6 to 8 years ${sgn(groups[3].mean)}, 9 to 11 years ${sgn(groups[4].mean)}. Dashed lines at plus and minus ${S_EXEC.toFixed(2)} and ${HALF.toFixed(2)}.`}
      >
        {(c: ChartCtx) => (
          <g>
            {[S_EXEC, -S_EXEC, HALF, -HALF].map((v) => (
              <Seg key={v} c={c} a={[-0.5, v]} b={[11.5, v]} dash="5 4" width={1.25} opacity={0.8} />
            ))}
            <line x1={c.box.l} x2={c.box.r} y1={c.sy(0)} y2={c.sy(0)} style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.75} />
            {resid.map((e, i) => (hi.includes(i + 1) ? null : <circle key={i} cx={c.sx(YEARS[i])} cy={c.sy(e)} r={4} style={{ fill: seriesColour('lib-c1'), fillOpacity: 0.8, stroke: 'var(--color-paper)' }} strokeWidth={1} />))}
            {groups.map((g, i) => (
              <g key={i}>
                <line x1={c.sx(g.lo - 0.4)} x2={c.sx(g.hi + 0.4)} y1={c.sy(g.mean)} y2={c.sy(g.mean)} style={{ stroke: seriesColour('lib-c2') }} strokeWidth={4} strokeLinecap="round" />
                <HaloText x={c.sx((g.lo + g.hi) / 2)} y={c.sy(g.mean) + (g.mean >= 0 ? -9 : 20)} anchor="middle" series="lib-c2" size={11}>
                  {`${sgn(g.mean)} (n = ${g.n})`}
                </HaloText>
              </g>
            ))}
            {hi.map((k) => (
              <g key={k}>
                <circle cx={c.sx(YEARS[k - 1])} cy={c.sy(resid[k - 1])} r={5.5} style={{ fill: seriesColour('lib-c3'), stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
                <HaloText x={c.sx(YEARS[k - 1]) + (k === 4 ? -9 : 9)} y={c.sy(resid[k - 1]) - 8} anchor={k === 4 ? 'end' : 'start'} series="lib-c3" size={11}>
                  {`Company ${k}: ${sgn(resid[k - 1])}`}
                </HaloText>
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <Legend items={[{ swatch: boxSw(0), label: 'residual' }, { swatch: <span className="block h-1 w-5 rounded-full" style={{ background: 'var(--lib-c2)' }} />, label: 'group mean' }, { swatch: lineSwatch('stroke-ink-muted', '5 4'), label: `± ${S_EXEC.toFixed(2)} (one SE) and ± ${HALF.toFixed(2)}` }, { swatch: boxSw(2), label: 'companies 4 and 23' }]} />
      <Hint>Groups: 0 years, 1–3, 4–5, 6–8 and 9–11 years.</Hint>
    </Fig>
  )
}

export function Ch05Visual({ id }: { id: string }) {
  switch (id) {
    case 'f5-1':
      return <F51Fig />
    case 'i5-1':
      return <I51Fig />
    case 'f5-2':
      return <F52Fig />
    case 'i5-2':
      return <I52Fig />
    case 'f5-3':
      return <F53Fig />
    case 'f5-4':
      return <F54Fig />
    default:
      return null
  }
}
