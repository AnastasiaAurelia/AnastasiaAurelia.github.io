import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, Toggle, lineSwatch } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { Area, Curve, Fig, HaloText, Hint, Panel, STROKE, Seg, Status, CheckField, boxSw, fx, sample, seriesColour, thousands, tidy } from './shared'
import { ClampNotice, TableBox } from './parts'
import {
  F63_ADV,
  F63_POINTS,
  FULL_VARS,
  I61_DEFAULT,
  I61_DEFAULT_MARGIN,
  I61_B,
  I61_LIMITS,
  I62_PRESETS,
  VARS,
  VAR_LABEL,
  VAR_UNIT,
  f61,
  f62,
  f63Bands,
  fitBeer,
  fmtP,
  i61,
  marginCurve,
  type BeerVar,
} from './math-ch06'

const AXIS_LABEL = (v: number) => fx(v, 0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

/* ───────────────────────── i6-1 ───────────────────────── */

function I61Fig() {
  const [n, setN] = useState(I61_DEFAULT.n)
  const [s, setS] = useState(I61_DEFAULT.s)
  const [sdx, setSdx] = useState(I61_DEFAULT.sdx)
  const [conf, setConf] = useState(String(I61_DEFAULT.conf))
  const confN = Number(conf)
  const r = i61(n, s, sdx, confN)
  const ghost = useMemo(() => i61(I61_DEFAULT.n, I61_DEFAULT.s, I61_DEFAULT.sdx, I61_DEFAULT.conf), [])
  const curve = useMemo(() => marginCurve(s, sdx, confN), [s, sdx, confN])
  const ymax = Math.max(...curve.map((p) => p[1]))
  const yTicks = tidy(0, ymax * 1.05, 4)
  const reset = () => {
    setN(I61_DEFAULT.n)
    setS(I61_DEFAULT.s)
    setSdx(I61_DEFAULT.sdx)
    setConf(String(I61_DEFAULT.conf))
  }
  const warn = !r.excludesZero
  const barSeries = warn ? 'var(--color-accent)' : seriesColour('lib-c1')
  return (
    <Fig
      id="i6-1"
      number="6.1"
      kind="Interactive"
      title="How wide is a confidence interval for a slope, and what makes it narrower?"
      note="The bar is the 95% (or chosen) confidence interval for the slope of sales on malt. Only n, noise, spread of x and confidence level change; the centre 1665.0 is held fixed so that you can see width alone. Quadrupling n roughly halves the margin."
    >
      <ControlGrid>
        <ClampNotice min={I61_LIMITS.n[0]} max={I61_LIMITS.n[1]}>
          <SliderField label="Sample size n" value={n} min={I61_LIMITS.n[0]} max={I61_LIMITS.n[1]} step={1} onChange={setN} format={(v) => String(v)} unit="beers" />
        </ClampNotice>
        <ClampNotice min={I61_LIMITS.s[0]} max={I61_LIMITS.s[1]}>
          <SliderField label="Residual standard error s" value={Math.round(s * 10) / 10} min={I61_LIMITS.s[0]} max={I61_LIMITS.s[1]} step={0.5} onChange={setS} format={(v) => v.toFixed(2)} unit="$ thousand" />
        </ClampNotice>
        <ClampNotice min={I61_LIMITS.sdx[0]} max={I61_LIMITS.sdx[1]}>
          <SliderField label="Spread of x (sd_x)" value={sdx} min={I61_LIMITS.sdx[0]} max={I61_LIMITS.sdx[1]} step={0.01} onChange={setSdx} format={(v) => v.toFixed(2)} unit="lb" />
        </ClampNotice>
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Toggle label="Confidence level" value={conf} onChange={setConf} options={[{ value: '0.9', label: '90%' }, { value: '0.95', label: '95%' }, { value: '0.99', label: '99%' }]} />
        <ResetButton onClick={reset} />
      </div>
      {warn ? <Status>Interval includes 0: effect not distinguishable from none</Status> : null}
      <div className="mt-4">
        <Panel title="Confidence interval for the slope of sales on malt">
          <ChartPlot
            x={[-500, 3000]}
            y={[0, 3]}
            xTicks={(w) => (w < 420 ? [-500, 500, 1500, 2500] : [-500, 0, 500, 1000, 1500, 2000, 2500, 3000])}
            xFormat={AXIS_LABEL}
            yTicks={[]}
            xLabel="Sales per pound of malt ($ thousand)"
            height={() => 200}
            label={`Confidence interval for the malt slope: centre ${I61_B.toFixed(1)}, from ${r.lo.toFixed(1)} to ${r.hi.toFixed(1)}. ${warn ? 'The interval includes zero.' : 'The interval excludes zero.'} The default interval is shown faintly for comparison.`}
          >
            {(c: ChartCtx) => (
              <g>
                <line x1={c.sx(0)} x2={c.sx(0)} y1={c.box.t} y2={c.box.b} style={{ stroke: seriesColour('lib-c4') }} strokeWidth={1.75} strokeDasharray="6 4" />
                <HaloText x={c.sx(0) + 5} y={c.box.t + 13} size={11} series="lib-c4">
                  no effect
                </HaloText>
                <g style={{ stroke: seriesColour('lib-c3'), opacity: 0.45 }} strokeWidth={6} strokeLinecap="butt">
                  <line x1={c.sx(ghost.lo)} x2={c.sx(ghost.hi)} y1={c.sy(1.9)} y2={c.sy(1.9)} />
                </g>
                <g style={{ stroke: barSeries }} strokeWidth={3}>
                  <line x1={c.sx(r.lo)} x2={c.sx(r.hi)} y1={c.sy(1.2)} y2={c.sy(1.2)} />
                  <line x1={c.sx(r.lo)} x2={c.sx(r.lo)} y1={c.sy(1.2) - 9} y2={c.sy(1.2) + 9} />
                  <line x1={c.sx(r.hi)} x2={c.sx(r.hi)} y1={c.sy(1.2) - 9} y2={c.sy(1.2) + 9} />
                </g>
                <circle cx={c.sx(I61_B)} cy={c.sy(1.2)} r={5.5} style={{ fill: barSeries, stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
                <line x1={c.sx(I61_B)} x2={c.sx(I61_B)} y1={c.sy(1.2) + 9} y2={c.sy(0.55)} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.25} />
                <HaloText x={c.sx(I61_B)} y={c.sy(0.55) + 14} anchor="middle" size={11}>
                  b = 1665.0
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: <span className="block h-1 w-5" style={{ background: barSeries }} />, label: warn ? 'your interval (includes 0)' : 'your interval' },
          { swatch: <span className="block h-1.5 w-5 opacity-45" style={{ background: 'var(--lib-c3)' }} />, label: 'default interval (n = 50, s = 990.10, sd_x = 0.70, 95%)' },
          { swatch: lineSwatch(STROKE[3], '6 4'), label: 'no effect (0)' },
        ]}
      />
      <div className="mt-4">
        <Panel title="Margin of error against sample size">
          <ChartPlot
            x={[5, 500]}
            y={[0, yTicks[yTicks.length - 1] ?? ymax]}
            xTicks={(w) => (w < 420 ? [5, 250, 500] : [5, 100, 200, 300, 400, 500])}
            yTicks={yTicks}
            yFormat={AXIS_LABEL}
            xLabel="Sample size n (beers)"
            yLabel="Margin ($ thousand)"
            height={() => 230}
            label={`Margin of error against sample size at the current s, sd_x and confidence level. At n = ${n} the margin is ${r.margin.toFixed(2)}.`}
          >
            {(c: ChartCtx) => (
              <g>
                <Curve c={c} pts={curve} series="lib-c2" width={2.5} />
                <circle cx={c.sx(n)} cy={c.sy(Math.min(r.margin, yTicks[yTicks.length - 1] ?? r.margin))} r={5.5} style={{ fill: seriesColour('lib-c2'), stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <div className="mt-4">
        <StatGrid cols={4}>
          <Stat label="S_xx = (n − 1) sd_x²" value={fx(r.sxx, 2)} />
          <Stat label="SE = s / √S_xx" value={fx(r.se, 2)} />
          <Stat label="Degrees of freedom" value={String(r.df)} />
          <Stat label="t*" value={fx(r.tStar, 4)} />
          <Stat label="Margin of error" value={fx(r.margin, 2)} emphasis />
          <Stat label="Interval" value={`[${fx(r.lo, 1)}, ${fx(r.hi, 1)}]`} />
          <Stat label="Excludes 0?" value={r.excludesZero ? 'Yes' : 'No'} />
          <Stat label="Margin ÷ default margin" value={fx(r.margin / I61_DEFAULT_MARGIN, 2)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f6-1 ───────────────────────── */

const sdText = (v: BeerVar, sd: number) => (v === 'advertising' ? `$${thousands(sd)}` : v === 'investment' ? `$${sd.toFixed(2)} million` : v === 'bitterness' ? `${sd.toFixed(2)} pts` : `${sd.toFixed(2)} ${VAR_UNIT[v]}`)

function F61Fig() {
  const rows = useMemo(() => f61(), [])
  return (
    <Fig
      id="f6-1"
      number="6.2"
      title="The 95% confidence intervals for the effect of a one-standard-deviation change in each brewing variable."
      note="Each coefficient is multiplied by the standard deviation of its variable so that variables with different units can be compared. A bar that crosses the zero line means the data cannot rule out no effect."
    >
      <ChartPlot
        x={[-500, 1250]}
        y={[0, 5]}
        xTicks={(w) => [-500, -250, 0, 250, 500, 750, 1000, 1250].filter((_, i) => w >= 420 || i % 2 === 0)}
        xFormat={(v) => fx(v, 0)}
        yTicks={[]}
        xLabel="Change in predicted annual sales per +1 standard deviation ($ thousand)"
        height={() => 330}
        label={`Forest plot of the effect of a one standard deviation change, full model: ${rows.map((r) => `${VAR_LABEL[r.variable]} ${r.c.toFixed(1)} from ${r.lo.toFixed(1)} to ${r.hi.toFixed(1)}`).join('; ')}. Malt and advertising exclude zero.`}
      >
        {(c: ChartCtx) => (
          <g>
            <line x1={c.sx(0)} x2={c.sx(0)} y1={c.box.t} y2={c.box.b} style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.5} strokeDasharray="5 4" />
            {rows.map((r, i) => {
              const y = c.sy(4.5 - i)
              const col = seriesColour(r.excludesZero ? 'lib-c1' : 'lib-c4')
              return (
                <g key={r.variable}>
                  <HaloText x={c.box.l + 4} y={y - 14} size={12}>
                    {`${VAR_LABEL[r.variable]} (sd ${sdText(r.variable, r.sd)})`}
                  </HaloText>
                  <g style={{ stroke: col }} strokeWidth={3}>
                    <line x1={c.sx(r.lo)} x2={c.sx(r.hi)} y1={y} y2={y} />
                    <line x1={c.sx(r.lo)} x2={c.sx(r.lo)} y1={y - 8} y2={y + 8} />
                    <line x1={c.sx(r.hi)} x2={c.sx(r.hi)} y1={y - 8} y2={y + 8} />
                  </g>
                  <circle cx={c.sx(r.c)} cy={y} r={5.5} style={{ fill: col, stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
                </g>
              )
            })}
          </g>
        )}
      </ChartPlot>
      <Legend items={[{ swatch: <span className="block h-1 w-5" style={{ background: 'var(--lib-c1)' }} />, label: 'Interval excludes 0' }, { swatch: <span className="block h-1 w-5" style={{ background: 'var(--lib-c4)' }} />, label: 'Interval includes 0' }]} />
      <div className="mt-3">
        <TableBox label="Effect of one standard deviation, central value and interval">
          <table className="w-full min-w-[22rem] text-left text-sm text-ink">
            <thead>
              <tr className="label-mono text-ink-muted">
                <th className="py-1 pr-3 font-normal">Variable</th>
                <th className="py-1 pr-3 text-right font-normal">Central</th>
                <th className="py-1 text-right font-normal">95% interval</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {rows.map((r) => (
                <tr key={r.variable} className="border-t border-line">
                  <td className="py-1 pr-3 font-sans">{VAR_LABEL[r.variable]}</td>
                  <td className="py-1 pr-3 text-right">{fx(r.c, 1)}</td>
                  <td className="py-1 text-right">{`[${fx(r.lo, 1)}, ${fx(r.hi, 1)}]`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableBox>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f6-2 ───────────────────────── */

function F62Fig() {
  const rows = useMemo(() => f62(), [])
  return (
    <Fig
      id="f6-2"
      number="6.3"
      title="The bitterness coefficient and its 95% interval in five different models."
      note="Each bar is the 95% confidence interval for the bitterness coefficient in the model listed beneath it. When malt is included, bitterness has no detectable effect, because it was acting as a stand-in for malt."
    >
      <ChartPlot
        x={[0.4, 5.6]}
        y={[-1000, 250]}
        xTicks={[1, 2, 3, 4, 5]}
        xFormat={(v) => 'ABCDE'[v - 1] ?? ''}
        yTicks={[-1000, -750, -500, -250, 0, 250]}
        yFormat={(v) => fx(v, 0)}
        xLabel="Model"
        yLabel="Bitterness coefficient ($ thousand per scale point)"
        height={() => 360}
        label={`Bitterness coefficient and 95 percent interval in five models: ${rows.map((r) => `${r.key} ${r.b.toFixed(2)} from ${r.lo.toFixed(2)} to ${r.hi.toFixed(2)}`).join('; ')}. Models A and B exclude zero, C, D and E include it.`}
      >
        {(c: ChartCtx) => (
          <g>
            <line x1={c.box.l} x2={c.box.r} y1={c.sy(0)} y2={c.sy(0)} style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.5} strokeDasharray="5 4" />
            {rows.map((r, i) => {
              const x = c.sx(i + 1)
              const col = seriesColour(r.significant ? 'lib-c1' : 'lib-c4')
              return (
                <g key={r.key}>
                  <g style={{ stroke: col }} strokeWidth={3}>
                    <line x1={x} x2={x} y1={c.sy(r.lo)} y2={c.sy(r.hi)} />
                    <line x1={x - 8} x2={x + 8} y1={c.sy(r.lo)} y2={c.sy(r.lo)} />
                    <line x1={x - 8} x2={x + 8} y1={c.sy(r.hi)} y2={c.sy(r.hi)} />
                  </g>
                  <circle cx={x} cy={c.sy(r.b)} r={5.5} style={{ fill: col, stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
                </g>
              )
            })}
            <HaloText x={c.sx(0.5)} y={c.sy(rows[0].hi) - 20} size={11} series="lib-c1">
              alone: significant
            </HaloText>
            <HaloText x={c.sx(5.55)} y={c.sy(rows[4].hi) - 10} anchor="end" size={11}>
              malt in: no effect
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend items={[{ swatch: <span className="block h-1 w-5" style={{ background: 'var(--lib-c1)' }} />, label: 'Interval excludes 0' }, { swatch: <span className="block h-1 w-5" style={{ background: 'var(--lib-c4)' }} />, label: 'Interval includes 0' }]} />
      <div className="mt-3">
        <TableBox label="Models and bitterness coefficients">
          <table className="w-full min-w-[26rem] text-left text-sm text-ink">
            <thead>
              <tr className="label-mono text-ink-muted">
                <th className="py-1 pr-3 font-normal">Model</th>
                <th className="py-1 pr-3 font-normal">Variables included</th>
                <th className="py-1 pr-3 text-right font-normal">df</th>
                <th className="py-1 pr-3 text-right font-normal">b</th>
                <th className="py-1 text-right font-normal">95% interval</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.key} className="border-t border-line align-top">
                  <td className="py-1 pr-3 font-mono">{r.key}</td>
                  <td className="py-1 pr-3">{r.vars.map((v) => VAR_LABEL[v].toLowerCase()).join(', ')}</td>
                  <td className="py-1 pr-3 text-right font-mono">{r.df}</td>
                  <td className="py-1 pr-3 text-right font-mono">{fx(r.b, 2)}</td>
                  <td className="py-1 text-right font-mono">{`[${fx(r.lo, 2)}, ${fx(r.hi, 2)}]`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </TableBox>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i6-2 ───────────────────────── */

const ALL_ON = [...FULL_VARS] as BeerVar[]
const sameSet = (a: readonly BeerVar[], b: readonly BeerVar[]) => a.length === b.length && a.every((v) => b.includes(v))

function I62Fig() {
  const [chosen, setChosen] = useState<BeerVar[]>(ALL_ON)
  const fit = useMemo(() => fitBeer(chosen), [chosen])
  const toggle = (v: BeerVar, on: boolean) => setChosen((cur) => (on ? VARS.filter((x) => x === v || cur.includes(x)) : cur.filter((x) => x !== v)))
  const dec = (v: BeerVar | null) => (v === 'advertising' ? 5 : 3)
  const forest = fit ? fit.terms.filter((t) => t.perSd) : []
  let lo = 0
  let hi = 0
  forest.forEach((t) => {
    const p = t.perSd as { lo: number; hi: number }
    lo = Math.min(lo, p.lo)
    hi = Math.max(hi, p.hi)
  })
  const span = Math.max(1, hi - lo)
  const xLo = lo - span * 0.08
  const xHi = hi + span * 0.08
  const ticks = tidy(xLo, xHi, 5)
  return (
    <Fig
      id="i6-2"
      number="6.4"
      kind="Interactive"
      title="Build a model: choose the variables and watch the coefficients, intervals and fit change."
      note="Tick variables to refit the regression on all 50 beers. Rows shaded grey have 95% intervals that include 0. Compare the width of the malt interval across models."
    >
      <fieldset className="min-w-0">
        <legend className="mb-2 text-sm text-ink">Variables in the model</legend>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {VARS.map((v) => (
            <CheckField key={v} label={VAR_LABEL[v]} checked={chosen.includes(v)} onChange={(on) => toggle(v, on)} />
          ))}
        </div>
      </fieldset>
      <ButtonRow>
        {Object.entries(I62_PRESETS).map(([name, vars]) => (
          <ActionButton key={name} pressed={sameSet(chosen, vars)} onClick={() => setChosen([...vars])}>
            {name}
          </ActionButton>
        ))}
        <ResetButton onClick={() => setChosen(ALL_ON)} />
      </ButtonRow>
      {!fit ? (
        <Status>Choose at least one variable</Status>
      ) : (
        <>
          <div className="mt-4">
            <StatGrid cols={4}>
              <Stat label="Variables k" value={String(fit.k)} />
              <Stat label="Degrees of freedom" value={String(fit.df)} sub={`50 − ${fit.k} − 1`} />
              <Stat label="R²" value={fx(fit.r2, 4)} emphasis />
              <Stat label="Adjusted R²" value={fx(fit.adjR2, 4)} emphasis />
              <Stat label="Residual standard error s" value={fx(fit.s, 2)} />
              <Stat label="t* (95%)" value={fx(fit.tStar, 4)} />
            </StatGrid>
          </div>
          <div className="mt-4">
            <TableBox label="Coefficient table">
              <table className="w-full min-w-[34rem] text-left text-sm text-ink">
                <thead>
                  <tr className="label-mono text-ink-muted">
                    {['Term', 'b', 'SE', 't', 'p', 'Lower', 'Upper'].map((h, i) => (
                      <th key={h} className={`py-1 pr-3 font-normal ${i ? 'text-right' : ''}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="font-mono">
                  {fit.terms.map((t) => {
                    const d = dec(t.variable)
                    const grey = t.lo <= 0 && t.hi >= 0
                    return (
                      <tr key={t.name} className={`border-t border-line ${grey ? 'bg-line/50 text-ink-muted' : ''}`}>
                        <td className="py-1 pr-3 font-sans">{t.name}</td>
                        <td className="py-1 pr-3 text-right">{fx(t.b, d)}</td>
                        <td className="py-1 pr-3 text-right">{fx(t.se, d)}</td>
                        <td className="py-1 pr-3 text-right">{fx(t.t, 3)}</td>
                        <td className="py-1 pr-3 text-right">{fmtP(t.p)}</td>
                        <td className="py-1 pr-3 text-right">{fx(t.lo, d)}</td>
                        <td className="py-1 pr-3 text-right">{fx(t.hi, d)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </TableBox>
          </div>
          <div className="mt-4">
            <Panel title="Effect of +1 standard deviation, 95% interval">
              <ChartPlot
                x={[xLo, xHi]}
                y={[0, forest.length]}
                xTicks={(w) => ticks.filter((_, i) => w >= 420 || i % 2 === 0)}
                xFormat={(v) => fx(v, 0)}
                yTicks={[]}
                xLabel="Change in predicted sales ($ thousand)"
                height={() => 70 + 46 * forest.length}
                label={`Forest plot of the chosen variables, per one standard deviation: ${forest.map((t) => `${t.name} ${(t.perSd as { c: number }).c.toFixed(1)}`).join('; ')}.`}
              >
                {(c: ChartCtx) => (
                  <g>
                    <line x1={c.sx(0)} x2={c.sx(0)} y1={c.box.t} y2={c.box.b} style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.5} strokeDasharray="5 4" />
                    {forest.map((t, i) => {
                      const p = t.perSd as { c: number; lo: number; hi: number }
                      const y = c.sy(forest.length - i - 0.4)
                      const col = seriesColour(t.lo <= 0 && t.hi >= 0 ? 'lib-c4' : 'lib-c1')
                      return (
                        <g key={t.name}>
                          <HaloText x={c.box.l + 4} y={y - 12} size={12}>
                            {t.name}
                          </HaloText>
                          <g style={{ stroke: col }} strokeWidth={3}>
                            <line x1={c.sx(p.lo)} x2={c.sx(p.hi)} y1={y} y2={y} />
                            <line x1={c.sx(p.lo)} x2={c.sx(p.lo)} y1={y - 7} y2={y + 7} />
                            <line x1={c.sx(p.hi)} x2={c.sx(p.hi)} y1={y - 7} y2={y + 7} />
                          </g>
                          <circle cx={c.sx(p.c)} cy={y} r={5} style={{ fill: col, stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
                        </g>
                      )
                    })}
                  </g>
                )}
              </ChartPlot>
            </Panel>
          </div>
        </>
      )}
      <Hint>Sales in thousand dollars; the intercept row has no standard-deviation effect. p-values below 0.0001 are shown as “&lt; 0.0001”.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f6-3 ───────────────────────── */

function F63Fig() {
  const data = useMemo(() => {
    const xs = sample((x) => x, F63_ADV[0], F63_ADV[1], 60).map(([x]) => x)
    return xs.map((x) => f63Bands(x))
  }, [])
  const at = useMemo(() => f63Bands(170000), [])
  const conf = (d: (typeof data)[number], sign: 1 | -1): [number, number] => [d.adv, d.fit + sign * d.conf]
  const pred = (d: (typeof data)[number], sign: 1 | -1): [number, number] => [d.adv, d.fit + sign * d.pred]
  return (
    <Fig
      id="f6-3"
      number="6.5"
      title="Confidence band for the mean and prediction band for a single new beer."
      note="Malt is held at 7 pounds; advertising varies along the horizontal axis. The inner band is the uncertainty about the average sales of beers with those characteristics; the outer band adds the beer-to-beer variation of an individual beer. Both widen towards the ends of the data."
    >
      <ChartPlot
        x={[130000, 190000]}
        y={[0, 8000]}
        xTicks={(w) => [130000, 140000, 150000, 160000, 170000, 180000, 190000].filter((_, i) => w >= 460 || i % 2 === 0)}
        xFormat={(v) => thousands(v)}
        yTicks={[0, 1000, 2000, 3000, 4000, 5000, 6000, 7000, 8000]}
        yFormat={(v) => thousands(v)}
        xLabel="Advertising ($)"
        yLabel="Sales ($ thousand)"
        height={(w) => Math.round(Math.min(460, Math.max(320, w * 0.72)))}
        label={`Sales against advertising for beers with 7 pounds of malt: ${F63_POINTS.length} beers, the fitted line, the 95 percent confidence band for the mean and the wider 95 percent prediction band. At advertising 170,000 the half-widths are ${at.conf.toFixed(0)} and ${at.pred.toFixed(0)}.`}
      >
        {(c: ChartCtx) => (
          <g>
            <Area c={c} pts={[...data.map((d) => conf(d, 1)), ...[...data].reverse().map((d) => conf(d, -1))]} series="lib-c2" opacity={0.3} />
            <Curve c={c} pts={data.map((d) => pred(d, 1))} series="lib-c4" width={2} dash="6 4" />
            <Curve c={c} pts={data.map((d) => pred(d, -1))} series="lib-c4" width={2} dash="6 4" />
            <Curve c={c} pts={data.map((d) => [d.adv, d.fit] as [number, number])} series="lib-c1" width={2.5} />
            {F63_POINTS.map(([k, adv, sales]) => (
              <circle key={k} cx={c.sx(adv)} cy={c.sy(sales)} r={4} style={{ fill: seriesColour('lib-c3'), fillOpacity: 0.9, stroke: 'var(--color-paper)' }} strokeWidth={1}>
                <title>{`Beer ${k}: advertising ${thousands(adv)}, sales ${thousands(sales)}`}</title>
              </circle>
            ))}
            <Seg c={c} a={[170000, at.fit - at.pred]} b={[170000, at.fit + at.pred]} dash="2 3" width={1.25} />
            <HaloText x={c.sx(170000) + 6} y={c.sy(at.fit + at.pred) - 6} size={11} series="lib-c4">
              {`prediction ± ${thousands(at.pred)}`}
            </HaloText>
            <HaloText x={c.sx(170000) + 6} y={c.sy(at.fit - at.pred) + 15} size={11} series="lib-c2">
              {`mean ± ${thousands(at.conf)}`}
            </HaloText>
            <Seg c={c} a={[170000, at.fit - at.conf]} b={[170000, at.fit - at.pred]} series="lib-c2" width={1.5} />
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: boxSw(2), label: `beers with 7 lb malt (${F63_POINTS.length})` },
          { swatch: lineSwatch(STROKE[0]), label: 'fitted line' },
          { swatch: boxSw(1, true), label: '95% interval for the mean' },
          { swatch: lineSwatch(STROKE[3], '6 4'), label: '95% prediction interval for one new beer' },
        ]}
      />
      <Hint>
        Fitted line at malt 7: sales = −4354.07 + 0.049476 × advertising. Half-widths at advertising 170,000: mean {at.conf.toFixed(1)}, new beer {at.pred.toFixed(1)} ($ thousand).
      </Hint>
    </Fig>
  )
}

export function Ch06Visual({ id }: { id: string }) {
  switch (id) {
    case 'i6-1':
      return <I61Fig />
    case 'f6-1':
      return <F61Fig />
    case 'f6-2':
      return <F62Fig />
    case 'i6-2':
      return <I62Fig />
    case 'f6-3':
      return <F63Fig />
    default:
      return null
  }
}
